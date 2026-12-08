(()=>{var Jd=0,Gh=1,jd=2;var ms=1,Kd=2,lr=3,Gi=0,nn=1,De=2,Ke=0,Si=1,Wh=2,Xh=3,qh=4,Fc=5;var In=100,Qd=101,tf=102,ef=103,nf=104,gs=200,sf=201,rf=202,of=203,Yh=204,Zh=205,Co=206,af=207,zo=208,cf=209,lf=210,hf=211,uf=212,df=213,ff=214,ja=0,Ka=1,Qa=2,Zs=3,tc=4,ec=5,nc=6,ic=7,$h=0,pf=1,mf=2,Ln=0,Po=1,Io=2,Lo=3,Do=4,Fo=5,No=6,xs=7;var Jh=300,ys=301,hr=302,Nc=303,Uc=304,Rn=1e3,ni=1001,sc=1002,Ne=1003,gf=1004;var Uo=1005;var gn=1006,Oc=1007;var Zn=1008;var hn=1009,jh=1010,Kh=1011,ur=1012,Bc=1013,$n=1014,Dn=1015,We=1016,Hc=1017,kc=1018,bi=1020,Qh=35902,tu=35899,eu=1021,nu=1022,yn=1023,Mi=1026,Jn=1027,Vc=1028,Gc=1029,Wi=1030,Wc=1031;var Xc=1033,Oo=33776,Bo=33777,Ho=33778,ko=33779,qc=35840,Yc=35841,Zc=35842,$c=35843,Jc=36196,jc=37492,Kc=37496,Qc=37488,tl=37489,Vo=37490,el=37491,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,cl=37814,ll=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,xl=36494,yl=36495,vl=36283,_l=36284,Go=36285,Ml=36286;var Xr=2300,rc=2301,$a=2302,Ih=2303,Lh=2400,Dh=2401,Fh=2402;var xf=3200;var Wo=0,yf=1,Ei="",tn="srgb",qr="srgb-linear",Yr="linear",me="srgb";var Ja=7680;var vf=519,_f=512,Mf=513,Sf=514,iu=515,bf=516,Ef=517,su=518,ru=519,ou=35044,Sl=35048;var au="300 es",An=2e3,$s=2001;function gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Zr("canvas");return i.style.display="block",i}var cd={},Js=null;function $r(...i){let t="THREE."+i.shift();Js?Js("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=wf(i);let t="THREE."+i.shift();if(Js)Js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=wf(i);let t="THREE."+i.shift();if(Js)Js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function os(...i){let t=i.join(" ");t in cd||(cd[t]=!0,Jt(...i))}function Af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rf={[ja]:ja,[Qa]:nc,[tc]:tc,[Zs]:ec,[Ka]:Ka,[nc]:Qa,[ic]:ic,[ec]:Zs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,kr=Math.PI/180,js=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function cu(i,t){return(i%t+t)%t}function yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vp(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function _p(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function Mp(i,t=1){return t-Math.abs(cu(i,t*2)-t)}function Sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Tp(i,t){return i+Math.random()*(t-i)}function wp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(ld=i);let t=ld+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(i){return i*kr}function Cp(i){return i*js}function zp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ip(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(i,t){if(t.constructor===Float32Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uu(i,t){if(t.constructor===Float32Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Xo={DEG2RAD:kr,RAD2DEG:js,generateUUID:Ti,clamp:ce,euclideanModulo:cu,mapLinear:yp,inverseLerp:vp,lerp:Vr,damp:_p,pingpong:Mp,smoothstep:Sp,smootherstep:bp,randInt:Ep,randFloat:Tp,randFloatSpread:wp,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:zp,ceilPowerOfTwo:Pp,floorPowerOfTwo:lu,setQuaternionFromProperEuler:Ip,normalize:uu,denormalize:hu},xu=class xu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xu.prototype.isVector2=!0;var ut=xu,je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||c!==p||l!==f||h!==m){let g=c*p+l*f+h*m+u*y;g<0&&(p=-p,f=-f,m=-m,y=-y,g=-g);let d=1-a;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);d=Math.sin(d*x)/_,a=Math.sin(a*x)/_,c=c*d+p*a,l=l*d+f*a,h=h*d+m*a,u=u*d+y*a}else{c=c*d+p*a,l=l*d+f*a,h=h*d+m*a,u=u*d+y*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*p,t[e+1]=c*m+h*p+l*u-a*f,t[e+2]=l*m+h*f+a*p-c*u,t[e+3]=h*m-a*u-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),p=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=p*h*u+l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u+p*f*m;break;case"YZX":this._x=p*h*u+l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u-p*f*m;break;case"XZY":this._x=p*h*u-l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u+p*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yu=class yu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yu.prototype.isVector3=!0;var A=yu,ah=new A,hd=new je,vu=class vu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],f=n[5],m=n[8],y=s[0],g=s[3],d=s[6],x=s[1],_=s[4],M=s[7],S=s[2],b=s[5],v=s[8];return r[0]=o*y+a*x+c*S,r[3]=o*g+a*_+c*b,r[6]=o*d+a*M+c*v,r[1]=l*y+h*x+u*S,r[4]=l*g+h*_+u*b,r[7]=l*d+h*M+u*v,r[2]=p*y+f*x+m*S,r[5]=p*g+f*_+m*b,r[8]=p*d+f*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,p=a*c-h*r,f=l*r-o*c,m=e*u+n*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=p*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(t,e)),this}rotate(t){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vu.prototype.isMatrix3=!0;var Qt=vu,ch=new Qt,ud=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var he=Lp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Zr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lh(s[o].image)):r.push(lh(s[o]))}else r=lh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Fp=0,hh=new A,xn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=gn,o=Zn,a=yn,c=hn,l=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ti(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Jh;xn.DEFAULT_ANISOTROPY=1;var _u=class _u{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],m=c[9],y=c[2],g=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(f+1)/2,S=(d+1)/2,b=(h+p)/4,v=(u+y)/4,E=(m+g)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-y)/x,this.z=(p-h)/x,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_u.prototype.isVector4=!0;var Ae=_u,ac=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dc=class Dc{constructor(t,e,n,s,r,o,a,c,l,h,u,p,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,p,f,m,y,g)}set(t,e,n,s,r,o,a,c,l,h,u,p,f,m,y,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=m,d[11]=y,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=p-y*l,e[9]=-a*c,e[2]=y-p*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,f=c*u,m=l*h,y=l*u;e[0]=p+y*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,f=c*u,m=l*h,y=l*u;e[0]=p-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,f=o*u,m=a*h,y=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=p*l+y,e[1]=c*u,e[5]=y*l+p,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,f=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=y-p*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=p-y*u}else if(t.order==="XZY"){let p=o*c,f=o*l,m=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Up)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(n,Mn)),Pi.normalize(),va.crossVectors(Mn,Pi),s[0]=Pi.x,s[4]=va.x,s[8]=Mn.x,s[1]=Pi.y,s[5]=va.y,s[9]=Mn.y,s[2]=Pi.z,s[6]=va.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],f=n[13],m=n[2],y=n[6],g=n[10],d=n[14],x=n[3],_=n[7],M=n[11],S=n[15],b=s[0],v=s[4],E=s[8],C=s[12],R=s[1],I=s[5],L=s[9],O=s[13],z=s[2],H=s[6],X=s[10],G=s[14],tt=s[3],V=s[7],J=s[11],it=s[15];return r[0]=o*b+a*R+c*z+l*tt,r[4]=o*v+a*I+c*H+l*V,r[8]=o*E+a*L+c*X+l*J,r[12]=o*C+a*O+c*G+l*it,r[1]=h*b+u*R+p*z+f*tt,r[5]=h*v+u*I+p*H+f*V,r[9]=h*E+u*L+p*X+f*J,r[13]=h*C+u*O+p*G+f*it,r[2]=m*b+y*R+g*z+d*tt,r[6]=m*v+y*I+g*H+d*V,r[10]=m*E+y*L+g*X+d*J,r[14]=m*C+y*O+g*G+d*it,r[3]=x*b+_*R+M*z+S*tt,r[7]=x*v+_*I+M*H+S*V,r[11]=x*E+_*L+M*X+S*J,r[15]=x*C+_*O+M*G+S*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],y=t[7],g=t[11],d=t[15],x=c*f-l*p,_=a*f-l*u,M=a*p-c*u,S=o*f-l*h,b=o*p-c*h,v=o*u-a*h;return e*(y*x-g*_+d*M)-n*(m*x-g*S+d*b)+s*(m*_-y*S+d*v)-r*(m*M-y*b+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],y=t[13],g=t[14],d=t[15],x=e*a-n*o,_=e*c-s*o,M=e*l-r*o,S=n*c-s*a,b=n*l-r*a,v=s*l-r*c,E=h*y-u*m,C=h*g-p*m,R=h*d-f*m,I=u*g-p*y,L=u*d-f*y,O=p*d-f*g,z=x*O-_*L+M*I+S*R-b*C+v*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(a*O-c*L+l*I)*H,t[1]=(s*L-n*O-r*I)*H,t[2]=(y*v-g*b+d*S)*H,t[3]=(p*b-u*v-f*S)*H,t[4]=(c*R-o*O-l*C)*H,t[5]=(e*O-s*R+r*C)*H,t[6]=(g*M-m*v-d*_)*H,t[7]=(h*v-p*M+f*_)*H,t[8]=(o*L-a*R+l*E)*H,t[9]=(n*R-e*L-r*E)*H,t[10]=(m*b-y*M+d*x)*H,t[11]=(u*M-h*b-f*x)*H,t[12]=(a*C-o*I-c*E)*H,t[13]=(e*I-n*C+s*E)*H,t[14]=(y*_-m*S-g*x)*H,t[15]=(h*S-u*_+p*x)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,p=r*l,f=r*h,m=r*u,y=o*h,g=o*u,d=a*u,x=c*l,_=c*h,M=c*u,S=n.x,b=n.y,v=n.z;return s[0]=(1-(y+d))*S,s[1]=(f+M)*S,s[2]=(m-_)*S,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(p+d))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(m+_)*v,s[9]=(g-x)*v,s[10]=(1-(p+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),kn.copy(this);let l=1/o,h=1/a,u=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=An,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),m,y;if(c)m=r/(o-r),y=o*r/(o-r);else if(a===An)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===$s)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),m,y;if(c)m=1/(o-r),y=o/(o-r);else if(a===An)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===$s)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Dc.prototype.isMatrix4=!0;var te=Dc,Cs=new A,kn=new te,Np=new A(0,0,0),Up=new A(1,1,1),Pi=new A,va=new A,Mn=new A,fd=new te,pd=new je,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,md=new A,zs=new je,pi=new te,_a=new A,zr=new A,Bp=new A,Hp=new je,gd=new A(1,0,0),xd=new A(0,1,0),yd=new A(0,0,1),vd={type:"added"},kp={type:"removed"},Ps={type:"childadded",child:null},uh={type:"childremoved",child:null},Ge=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new Xn,n=new je,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Qt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(yd,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(zr,_a,this.up):pi.lookAt(_a,zr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(pi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new A(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),d=this._getHandJoint(l,y);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&p>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=cu(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return he.workingToColorSpace(cn.copy(this),t),Math.round(ce(cn.r*255,0,255))*65536+Math.round(ce(cn.g*255,0,255))*256+Math.round(ce(cn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=tn){he.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ma);let n=Vr(Ii.h,Ma.h,e),s=Vr(Ii.s,Ma.s,e),r=Vr(Ii.l,Ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new St;St.NAMES=Cf;var Kr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Qr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},to=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new A,mi=new A,fh=new A,gi=new A,Is=new A,Ls=new A,_d=new A,ph=new A,mh=new A,gh=new A,xh=new Ae,yh=new Ae,vh=new Ae,vi=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),mi.subVectors(n,e),fh.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(mi),c=Vn.dot(fh),l=mi.dot(mi),h=mi.dot(fh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(l*c-a*h)*p,m=(o*h-a*c)*p;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return xh.setScalar(0),yh.setScalar(0),vh.setScalar(0),xh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),mi.subVectors(t,e),Vn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Vn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ls.subVectors(r,n),ph.subVectors(t,n);let c=Is.dot(ph),l=Ls.dot(ph);if(c<=0&&l<=0)return e.copy(n);mh.subVectors(t,s);let h=Is.dot(mh),u=Ls.dot(mh);if(h>=0&&u<=h)return e.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);gh.subVectors(t,r);let f=Is.dot(gh),m=Ls.dot(gh);if(m>=0&&f<=m)return e.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ls,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return _d.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(_d,a);let d=1/(g+y+p);return o=y*d,a=p*d,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),ba.subVectors(this.max,Pr),Ds.subVectors(t.a,Pr),Fs.subVectors(t.b,Pr),Ns.subVectors(t.c,Pr),Li.subVectors(Fs,Ds),Di.subVectors(Ns,Fs),ns.subVectors(Ds,Ns);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ns.z,ns.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ns.z,0,-ns.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ns.y,ns.x,0];return!_h(e,Ds,Fs,Ns,ba)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,Ds,Fs,Ns,ba))?!1:(Ea.crossVectors(Li,Di),e=[Ea.x,Ea.y,Ea.z],_h(e,Ds,Fs,Ns,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new A,new A,new A,new A,new A,new A,new A,new A],Gn=new A,Sa=new si,Ds=new A,Fs=new A,Ns=new A,Li=new A,Di=new A,ns=new A,Pr=new A,ba=new A,Ea=new A,is=new A;function _h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Be=new A,Ta=new ut,Gp=0,be=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uu(t,this.array)}};var eo=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new si,Ir=new A,Mh=new A,Cn=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Mh)),this.expandByPoint(Ir.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,wn=new te,Sh=new Ge,Us=new A,Sn=new si,Lr=new si,Je=new A,se=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gp(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Sn.min,Lr.min),Sn.expandByPoint(Je),Je.addVectors(Sn.max,Lr.max),Sn.expandByPoint(Je)):(Sn.expandByPoint(Lr.min),Sn.expandByPoint(Lr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),Je.add(Us)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new A,c[C]=new A;let h=new A,u=new A,p=new A,f=new ut,m=new ut,y=new ut,g=new A,d=new A;function x(C,R,I){l[C]=l[R]=l[I]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),u.sub(h),p.sub(h),m.sub(f),y.sub(f);let L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(p,-m.y).multiplyScalar(L),d.copy(p).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(L),a[C].add(g),a[R].add(g),a[I].add(g),c[C].add(d),c[R].add(d),c[I].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,R=_.length;C<R;++C){let I=_[C],L=I.start,O=I.count;for(let z=L,H=L+O;z<H;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new A,S=new A,b=new A,v=new A;function E(C){b.fromBufferAttribute(s,C),v.copy(b);let R=a[C];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),S.crossVectors(v,R);let L=S.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,R=n.count;C<R;++C)l[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),f=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let d=0;d<h;d++)p[m++]=l[f++]}return new be(p,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],f=t(p,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Md(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new A,tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uu(t,this.data.array)}},bh=new A,qp=new A,Yp=new Qt,Wn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bh.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,zn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Si,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Zh,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,Dr=new A,Bs=new A,Hs=new A,ks=new ut,Fr=new ut,zf=new te,wa=new A,Nr=new A,Aa=new A,Sd=new ut,Eh=new ut,bd=new ut,as=class extends Ge{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new tr(n,3,0,!1)),Os.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ra(wa.set(-.5,-.5,0),Hs,o,Bs,s,r),Ra(Nr.set(.5,-.5,0),Hs,o,Bs,s,r),Ra(Aa.set(.5,.5,0),Hs,o,Bs,s,r),Sd.set(0,0),Eh.set(1,0),bd.set(1,1);let a=t.ray.intersectTriangle(wa,Nr,Aa,!1,Dr);if(a===null&&(Ra(Nr.set(-.5,.5,0),Hs,o,Bs,s,r),Eh.set(0,1),a=t.ray.intersectTriangle(wa,Aa,Nr,!1,Dr),a===null))return;let c=t.ray.origin.distanceTo(Dr);c<t.near||c>t.far||e.push({distance:c,point:Dr.clone(),uv:vi.getInterpolation(Dr,wa,Nr,Aa,Sd,Eh,bd,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ra(i,t,e,n,s,r){ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*ks.x-s*ks.y,Fr.y=s*ks.x+r*ks.y):Fr.copy(ks),i.copy(t),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(zf)}var yi=new A,Th=new A,Ca=new A,za=new A,er=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Th.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=za.dot(this.direction),c=-za.dot(Ca),l=za.lengthSq(),h=Math.abs(1-o*o),u,p,f,m;if(h>0)if(u=o*c-a,p=o*a-c,m=r*h,u>=0)if(p>=-m)if(p<=m){let y=1/h;u*=y,p*=y,f=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l):p<=m?(u=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Th).addScaledVector(Ca,p),f}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,d=n.x-o.x,x=n.y-o.y,_=n.z-o.z,M=Math.abs(c),S=Math.abs(l),b=Math.abs(h),v,E,C,R,I,L,O,z,H,X,G,tt;if(M>=S&&M>=b?(C=c,L=u,H=m,tt=d,c>=0?(v=l,E=h,R=p,I=f,O=y,z=g,X=x,G=_):(v=h,E=l,R=f,I=p,O=g,z=y,X=_,G=x)):S>=b?(C=l,L=p,H=y,tt=x,l>=0?(v=h,E=c,R=f,I=u,O=g,z=m,X=_,G=d):(v=c,E=h,R=u,I=f,O=m,z=g,X=d,G=_)):(C=h,L=f,H=g,tt=_,h>=0?(v=c,E=l,R=u,I=p,O=m,z=y,X=d,G=x):(v=l,E=c,R=p,I=u,O=y,z=m,X=x,G=d)),C===0)return null;let V=v/C,J=E/C,it=1/C,yt=R-V*L,$=I-J*L,N=O-V*H,k=z-J*H,K=X-V*tt,ht=G-J*tt,et=K*k-ht*N,vt=yt*ht-$*K,Dt=N*$-k*yt;if(s){if(et<0||vt<0||Dt<0)return null}else if((et<0||vt<0||Dt<0)&&(et>0||vt>0||Dt>0))return null;let ft=et+vt+Dt;if(ft===0)return null;let Ot=it*(et*L+vt*H+Dt*tt);return(ft>0?Ot<0:Ot>0)?null:this.at(Ot/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ed=new te,ss=new er,Pa=new Cn,Td=new A,Ia=new A,La=new A,Da=new A,wh=new A,Fa=new A,wd=new A,Na=new A,oe=class extends Ge{constructor(t=new se,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(wh.fromBufferAttribute(u,t),o?Fa.addScaledVector(wh,h):Fa.addScaledVector(wh.sub(e),h))}e.add(Fa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Pa.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Pa,Td)===null||ss.origin.distanceToSquared(Td)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],d=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,S=_;M<S;M+=3){let b=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=Ua(this,d,t,n,l,h,u,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,d=y;g<d;g+=3){let x=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=Ua(this,o,t,n,l,h,u,x,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],d=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,S=_;M<S;M+=3){let b=M,v=M+1,E=M+2;s=Ua(this,d,t,n,l,h,u,b,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=m,d=y;g<d;g+=3){let x=g,_=g+1,M=g+2;s=Ua(this,o,t,n,l,h,u,x,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $p(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Na);return l<e.near||l>e.far?null:{distance:l,point:Na.clone(),object:i}}function Ua(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ia),i.getVertexPosition(c,La),i.getVertexPosition(l,Da);let h=$p(i,t,e,n,Ia,La,Da,wd);if(h){let u=new A;vi.getBarycoord(wd,Ia,La,Da,u),s&&(h.uv=vi.getInterpolatedAttribute(s,a,c,l,u,new ut)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,c,l,u,new ut)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new A,materialIndex:0};vi.getNormal(Ia,La,Da,p.normal),h.face=p,h.barycoord=u}return h}var qn=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ne,h=Ne,u,p){super(null,o,a,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new te,Ad=new te,Oa=[],Rd=new si,Jp=new te,Ur=new oe,Or=new Cn,cs=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Rd.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Or.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Ad.multiplyMatrices(n,Vs),Ur.matrixWorld=Ad,Ur.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,e.push(c)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(s*this.count),s,this.count,Vc,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Cn,jp=new ut(.5,.5),Ba=new A,Ui=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],f=r[7],m=r[8],y=r[9],g=r[10],d=r[11],x=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,f-h,d-m,S-x).normalize(),s[1].setComponents(l+o,f+h,d+m,S+x).normalize(),s[2].setComponents(l+a,f+u,d+y,S+_).normalize(),s[3].setComponents(l-a,f-u,d-y,S-_).normalize(),n)s[4].setComponents(c,p,g,M).normalize(),s[5].setComponents(l-c,f-p,d-g,S-M).normalize();else if(s[4].setComponents(l-c,f-p,d-g,S-M).normalize(),e===An)s[5].setComponents(l+c,f+p,d+g,S+M).normalize();else if(e===$s)s[5].setComponents(c,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=jp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new te,lc=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ls=class extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hc=new A,uc=new A,zd=new te,Br=new er,Ha=new Cn,Ah=new A,Pd=new A,dc=class extends Ge{constructor(t=new se,e=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)hc.fromBufferAttribute(e,s-1),uc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=hc.distanceTo(uc);t.setAttribute("lineDistance",new Ut(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;zd.copy(s).invert(),Br.copy(t.ray).applyMatrix4(zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let d=h.getX(y),x=h.getX(y+1),_=ka(this,t,Br,c,d,x,y);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(f),d=ka(this,t,Br,c,y,g,m-1);d&&e.push(d)}}else{let f=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=l){let d=ka(this,t,Br,c,y,y+1,y);d&&e.push(d)}if(this.isLineLoop){let y=ka(this,t,Br,c,m-1,f,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ka(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(hc.fromBufferAttribute(a,s),uc.fromBufferAttribute(a,r),e.distanceSqToSegment(hc,uc,Ah,Pd)>n)return;Ah.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ah);if(!(l<t.near||l>t.far))return{distance:l,point:Pd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Id=new A,Ld=new A,ir=class extends dc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Id.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Id.distanceTo(Ld);t.setAttribute("lineDistance",new Ut(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sr=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dd=new te,Nh=new er,Va=new Cn,Ga=new A,so=class extends Ge{constructor(t=new se,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;Dd.copy(s).invert(),Nh.copy(t.ray).applyMatrix4(Dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=p,y=f;m<y;m++){let g=l.getX(m);Ga.fromBufferAttribute(u,g),Fd(Ga,g,c,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=p,y=f;m<y;m++)Ga.fromBufferAttribute(u,m),Fd(Ga,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fd(i,t,e,n,s,r,o){let a=Nh.distanceSqToPoint(i);if(a<e){let c=new A;Nh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends xn{constructor(t=[],e=ys,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oo=class extends xn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends xn{constructor(t,e,n=$n,s,r,o,a=Ne,c=Ne,l,h=Mi,u=1){if(h!==Mi&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ao=class extends Yn{constructor(t,e=$n,n=ys,s,r,o=Ne,a=Ne,c,l=Mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function m(y,g,d,x,_,M,S,b,v,E,C){let R=M/v,I=S/E,L=M/2,O=S/2,z=b/2,H=v+1,X=E+1,G=0,tt=0,V=new A;for(let J=0;J<X;J++){let it=J*I-O;for(let yt=0;yt<H;yt++){let $=yt*R-L;V[y]=$*x,V[g]=it*_,V[d]=z,l.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[d]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(yt/v),u.push(1-J/E),G+=1}}for(let J=0;J<E;J++)for(let it=0;it<v;it++){let yt=p+it+H*J,$=p+it+H*(J+1),N=p+(it+1)+H*(J+1),k=p+(it+1)+H*J;c.push(yt,$,k),c.push($,N,k),tt+=6}a.addGroup(f,tt,C),f+=tt,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hs=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new A,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},en=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,y=[],g=n/2,d=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(f,2));function x(){let M=new A,S=new A,b=0,v=(e-t)/n;for(let E=0;E<=r;E++){let C=[],R=E/r,I=R*(e-t)+t;for(let L=0;L<=s;L++){let O=L/s,z=O*c+a,H=Math.sin(z),X=Math.cos(z);S.x=I*H,S.y=-R*n+g,S.z=I*X,u.push(S.x,S.y,S.z),M.set(H,v,X).normalize(),p.push(M.x,M.y,M.z),f.push(O,1-R),C.push(m++)}y.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let R=y[C][E],I=y[C+1][E],L=y[C+1][E+1],O=y[C][E+1];(t>0||C!==0)&&(h.push(R,I,O),b+=3),(e>0||C!==r-1)&&(h.push(I,L,O),b+=3)}l.addGroup(d,b,0),d+=b}function _(M){let S=m,b=new ut,v=new A,E=0,C=M===!0?t:e,R=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*R,0),p.push(0,R,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let z=L/s*c+a,H=Math.cos(z),X=Math.sin(z);v.x=C*X,v.y=g*R,v.z=C*H,u.push(v.x,v.y,v.z),p.push(0,R,0),b.x=H*.5+.5,b.y=X*.5*R+.5,f.push(b.x,b.y),m++}for(let L=0;L<s;L++){let O=S+L,z=I+L;M===!0?h.push(z,z+1,O):h.push(z+1,z,O),E+=3}l.addGroup(d,E,M===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lo=class i extends en{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fc=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new A,M=new A,S=new A;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],M),f(e[b+2],S),c(_,M,S,x)}function c(x,_,M,S){let b=S+1,v=[];for(let E=0;E<=b;E++){v[E]=[];let C=x.clone().lerp(M,E/b),R=_.clone().lerp(M,E/b),I=b-E;for(let L=0;L<=I;L++)L===0&&E===b?v[E][L]=C:v[E][L]=C.clone().lerp(R,L/I)}for(let E=0;E<b;E++)for(let C=0;C<2*(b-E)-1;C++){let R=Math.floor(C/2);C%2===0?(p(v[E][R+1]),p(v[E+1][R]),p(v[E][R])):(p(v[E][R+1]),p(v[E+1][R+1]),p(v[E+1][R]))}}function l(x){let _=new A;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new A;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=g(x)/2/Math.PI+.5,S=d(x)/Math.PI+.5;o.push(M,1-S)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],M=o[x+2],S=o[x+4],b=Math.max(_,M,S),v=Math.min(_,M,S);b>.9&&v<.1&&(_<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function f(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let x=new A,_=new A,M=new A,S=new A,b=new ut,v=new ut,E=new ut;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),S.copy(x).add(_).add(M).divideScalar(3);let I=g(S);y(b,R+0,x,I),y(v,R+2,_,I),y(E,R+4,M,I)}}function y(x,_,M,S){S<0&&x.x===1&&(o[_]=x.x-1),M.x===0&&M.z===0&&(o[_]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,s=[],r=[],o=[],a=new A,c=new te;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pc=class extends rr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Nd=new A,Ud=new A,Rh=new du,Ch=new du,zh=new du,mc=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),l=Ud);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Rh.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,m,y,g),Ch.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,m,y,g),zh.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Ch.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),zh.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(Rh.calc(c),Ch.calc(c),zh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Kp(i,t){let e=1-i;return e*e*t}function Qp(i,t){return 2*(1-i)*i*t}function tm(i,t){return i*i*t}function Gr(i,t,e,n){return Kp(i,t)+Qp(i,e)+tm(i,n)}function em(i,t){let e=1-i;return e*e*e*t}function nm(i,t){let e=1-i;return 3*e*e*i*t}function im(i,t){return 3*(1-i)*i*i*t}function sm(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return em(i,t)+nm(i,e)+im(i,n)+sm(i,s)}var ho=class extends bn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gc=class extends bn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends bn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends bn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends bn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Od(a,c.x,l.x,h.x,u.x),Od(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Bd=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:mc,CubicBezierCurve:ho,CubicBezierCurve3:gc,EllipseCurve:rr,LineCurve:uo,LineCurve3:xc,QuadraticBezierCurve:fo,QuadraticBezierCurve3:yc,SplineCurve:po}),vc=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends vc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fo(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ho(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new rr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},or=class extends mo{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mo().fromJSON(s))}return this}};function rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=hm(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let p=e;p<s;p+=e){let f=i[p],m=i[p+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return go(r,o,e,a,c,l,0),o}function Pf(i,t,e,n,s){let r;if(s===Mm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hd(o/n|0,i[o],i[o+1],r);return r&&ar(r,r.next)&&(yo(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||Pe(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?am(i,n,s,r):om(i)){t.push(c.i,i.i,l.i),yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=cm(us(i),t),go(i,t,e,n,s,r,2)):o===2&&lm(i,t,e,n,s,r):go(us(i),t,e,n,s,r,1);break}}}function om(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),p=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&Hr(s,a,r,c,o,l,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function am(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,c,l),m=Math.min(h,u,p),y=Math.max(a,c,l),g=Math.max(h,u,p),d=Uh(f,m,t,e,n),x=Uh(y,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=d&&M&&M.z<=x;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Hr(a,h,c,u,l,p,_.x,_.y)&&Pe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Hr(a,h,c,u,l,p,M.x,M.y)&&Pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=d;){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Hr(a,h,c,u,l,p,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Hr(a,h,c,u,l,p,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ar(n,s)&&Lf(n,e,e.next,s)&&xo(n,s)&&xo(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function lm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ym(o,a)){let c=Df(o,a);o=us(o,o.next),c=us(c,c.next),go(o,t,e,n,s,r,0),go(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Pf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(xm(l))}s.sort(um);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dm(i,t){let e=fm(i,t);if(!e)return t;let n=Df(e,i);return us(n,n.next),us(e,e.next)}function fm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&If(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);xo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function pm(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function mm(i,t,e,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gm(s)}function gm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Hr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&If(i,t,e,n,s,r,o,a)}function ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vm(i,t)&&(xo(i,t)&&xo(t,i)&&_m(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||ar(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=Xa(Pe(i,t,e)),r=Xa(Pe(i,t,n)),o=Xa(Pe(e,n,i)),a=Xa(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Wa(i,e,t)||r===0&&Wa(i,n,t)||o===0&&Wa(e,i,n)||a===0&&Wa(e,t,n))}function Wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xa(i){return i>0?1:i<0?-1:0}function vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xo(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function _m(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Df(i,t){let e=Oh(i.i,i.x,i.y),n=Oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hd(i,t,e,n){let s=Oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bh=class{static triangulate(t,e,n=2){return rm(t,e,n)}},Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kd(t),Vd(n,t);let o=t.length;e.forEach(kd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vd(n,e[c]);let a=Bh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ds=class i extends fc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},vo=class i extends se{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new A,p=new ut,f=new A,m=new A,y=new A,g=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,f.x=d*1,f.y=-g,f.z=d*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,f.x=d*1,f.y=-g,f.z=d*0,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(m)}for(let x=0;x<=e;x++){let _=n+x*h*s,M=Math.sin(_),S=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),p.x=x/e,p.y=b/(t.length-1),a.push(p.x,p.y);let v=c[3*b+0]*M,E=c[3*b+1],C=c[3*b+0]*S;l.push(v,E,C)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,S=M,b=M+t.length,v=M+t.length+1,E=M+1;r.push(S,b,E),r.push(v,E,b)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,p=e/c,f=[],m=[],y=[],g=[];for(let d=0;d<h;d++){let x=d*p-o;for(let _=0;_<l;_++){let M=_*u-r;m.push(M,-x,0),y.push(0,0,1),g.push(_/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){let _=x+l*d,M=x+l*(d+1),S=x+1+l*(d+1),b=x+1+l*d;f.push(_,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,p=(e-t)/s,f=new A,m=new ut;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let d=r+g/n*o;f.x=u*Math.cos(d),f.y=u*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let y=0;y<s;y++){let g=y*(n+1);for(let d=0;d<n;d++){let x=d+g,_=x,M=x+n+1,S=x+n+2,b=x+1;a.push(_,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mo=class i extends se{constructor(t=new or([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(o,2));function l(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,m=p.holes;Ys.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,d=m.length;g<d;g++){let x=m[g];Ys.isClockWise(x)===!0&&(m[g]=x.reverse())}let y=Ys.triangulateShape(f,m);for(let g=0,d=m.length;g<d;g++){let x=m[g];f=f.concat(x)}for(let g=0,d=f.length;g<d;g++){let x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,d=y.length;g<d;g++){let x=y[g],_=x[0]+u,M=x[1]+u,S=x[2]+u;n.push(_,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Sm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Oi=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,p=new A,f=[],m=[],y=[],g=[];for(let d=0;d<=n;d++){let x=[],_=d/n,M=o+_*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let C=E/e,R=s+C*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),m.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),g.push(C+v,1-_),x.push(l++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let _=h[d][x+1],M=h[d][x],S=h[d+1][x],b=h[d+1][x+1];(d!==0||o>0)&&f.push(_,M,b),(d!==n-1||c<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pn=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],p=new A,f=new A,m=new A;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let d=0;d<=s;d++){let x=d/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),m.subVectors(f,p).normalize(),h.push(m.x,m.y,m.z),u.push(d/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let d=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,_=(s+1)*(y-1)+g,M=(s+1)*y+g;c.push(d,x,M),c.push(x,_,M)}this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Gd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Fn={clone:vs,merge:un},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cr=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},So=class extends Ie{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bo=class extends zn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var _c=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-n;break;case Fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,c=2*n-e;break;case Fh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,d=-p*g+2*p*y-p*m,x=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*m+1,_=(-1-f)*g+(1.5+f)*y+.5*m,M=f*g-f*y;for(let S=0;S!==a;++S)r[S]=d*o[h+S]+x*o[l+S]+_*o[c+S]+M*o[u+S];return r}},bc=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*u+o[c+p]*h;return r}},Ec=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tc=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*m;return r}let p=a*2,f=t-1;for(let m=0;m!==a;++m){let y=o[l+m],g=o[c+m],d=f*p+m*2,x=u[d],_=u[d+1],M=t*p+m*2,S=h[M],b=h[M+1],v=Am(n,e,x,S,s);r[m]=Ff(v,y,_,b,g)}return r}};function Ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Am(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ff(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=wm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qa(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case Ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qa(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qa(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&xp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[p+m]||y!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=rc;var Hi=class extends En{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Xr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="color";var Ac=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="number";var Rc=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Eo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends En{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Xr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new zc,Pc=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wo=class extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ph=new te,qd=new A,Yd=new A,Ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ya=new A,Za=new je,ei=new A,Ao=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,Za,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ya,Za,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new A,Zd=new ut,$d=new ut,mn=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,$d),e.subVectors($d,Zd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fs=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hh=class extends Ic{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=-90,Xs=1,Vi=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new mn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new mn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new mn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let c=new mn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new mn(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Lc=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ps=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Rm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rm(){this._document.hidden===!1&&this.reset()}var pu="\\[\\]\\.:\\/",Cm=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",zm="[^"+pu.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",mu),Im=/(WCOD+)?/.source.replace("WCOD",zm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Fm=new RegExp("^"+Pm+Im+Lm+Dm+"$"),Nm=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=kh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var Mu=class Mu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mu.prototype.isMatrix2=!0;var Vh=Mu;function gu(i,t,e,n){let s=Um(n);switch(e){case eu:return i*t;case Vc:return i*t/s.components*s.byteLength;case Gc:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case qc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Jc:case jc:case Qc:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Vo:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(i){switch(i){case hn:case jh:return{byteLength:1,components:1};case ur:case Kh:case We:return{byteLength:2,components:1};case Hc:case kc:return{byteLength:2,components:4};case $n:case Bc:case Dn:return{byteLength:4,components:1};case Qh:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function s0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){let m=u[p],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++p,u[p]=y)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dg=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,Hg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform float backgroundBlurriness;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,cy=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,uy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,fy=`#define STANDARD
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
}`,py=`#define TOON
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
}`,my=`#define TOON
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
}`,gy=`uniform float size;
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
}`,xy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,vy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:Zm,aomap_fragment:$m,aomap_pars_fragment:Jm,batching_pars_vertex:jm,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:tg,bsdfs:eg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:og,clipping_planes_vertex:ag,color_fragment:cg,color_pars_fragment:lg,color_pars_vertex:hg,color_vertex:ug,common:dg,defaultnormal_vertex:fg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:xg,colorspace_fragment:yg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:Mg,envmap_pars_fragment:Sg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Dg,envmap_vertex:Eg,fog_vertex:Tg,fog_pars_vertex:wg,fog_fragment:Ag,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:zg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Fg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Ug,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:Hg,lights_fragment_begin:kg,lights_fragment_maps:Vg,lights_fragment_end:Gg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:Yg,logdepthbuf_vertex:Zg,map_fragment:$g,map_pars_fragment:Jg,map_particle_fragment:jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:cx,normal_pars_vertex:lx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:yx,project_vertex:vx,dithering_fragment:_x,dithering_pars_fragment:Mx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Tx,shadowmap_vertex:wx,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:zx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Fx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:Hx,worldpos_vertex:kx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:Zx,depth_frag:$x,distance_vert:Jx,distance_frag:jx,equirect_vert:Kx,equirect_frag:Qx,linedashed_vert:ty,linedashed_frag:ey,meshbasic_vert:ny,meshbasic_frag:iy,meshlambert_vert:sy,meshlambert_frag:ry,meshmatcap_vert:oy,meshmatcap_frag:ay,meshnormal_vert:cy,meshnormal_frag:ly,meshphong_vert:hy,meshphong_frag:uy,meshphysical_vert:dy,meshphysical_frag:fy,meshtoon_vert:py,meshtoon_frag:my,points_vert:gy,points_frag:xy,shadow_vert:yy,shadow_frag:vy,sprite_vert:_y,sprite_frag:My},Pt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},oi={basic:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:un([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:un([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:un([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:un([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:un([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:un([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:un([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:un([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:un([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:un([Pt.common,Pt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:un([Pt.lights,Pt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};oi.physical={uniforms:un([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var El={r:0,b:0,g:0},Sy=new te,r0=new Qt;r0.set(-1,0,0,0,1,0,0,0,1);function by(i,t,e,n,s,r){let o=new St(0),a=s===!0?0:1,c,l,h=null,u=0,p=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let M=x.backgroundBlurriness>0;_=t.get(_,M)}return _}function m(x){let _=!1,M=f(x);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,_){let M=f(_);M&&M.isCubeTexture?(l===void 0&&(l=new oe(new ln(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:vs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(r0),l.material.toneMapped=he.getTransfer(M.colorSpace)!==me,(h!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new oe(new ke(2,2),new Ue({name:"BackgroundMaterial",uniforms:vs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=he.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,p=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB(El,fu(i)),e.buffers.color.setClear(El.r,El.g,El.b,_,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:y,dispose:d}}function Ey(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(I,L,O,z,H){let X=!1,G=u(I,z,O,L);r!==G&&(r=G,l(r.object)),X=f(I,z,O,H),X&&m(I,z,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(I,L,O,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,L,O,z){let H=z.wireframe===!0,X=n[L.id];X===void 0&&(X={},n[L.id]=X);let G=I.isInstancedMesh===!0?I.id:0,tt=X[G];tt===void 0&&(tt={},X[G]=tt);let V=tt[O.id];V===void 0&&(V={},tt[O.id]=V);let J=V[H];return J===void 0&&(J=p(c()),V[H]=J),J}function p(I){let L=[],O=[],z=[];for(let H=0;H<e;H++)L[H]=0,O[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:I,attributes:{},index:null}}function f(I,L,O,z){let H=r.attributes,X=L.attributes,G=0,tt=O.getAttributes();for(let V in tt)if(tt[V].location>=0){let it=H[V],yt=X[V];if(yt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),it===void 0||it.attribute!==yt||yt&&it.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function m(I,L,O,z){let H={},X=L.attributes,G=0,tt=O.getAttributes();for(let V in tt)if(tt[V].location>=0){let it=X[V];it===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));let yt={};yt.attribute=it,it&&it.data&&(yt.data=it.data),H[V]=yt,G++}r.attributes=H,r.attributesNum=G,r.index=z}function y(){let I=r.newAttributes;for(let L=0,O=I.length;L<O;L++)I[L]=0}function g(I){d(I,0)}function d(I,L){let O=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;O[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),H[I]!==L&&(i.vertexAttribDivisor(I,L),H[I]=L)}function x(){let I=r.newAttributes,L=r.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==I[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function _(I,L,O,z,H,X,G){G===!0?i.vertexAttribIPointer(I,L,O,H,X):i.vertexAttribPointer(I,L,O,z,H,X)}function M(I,L,O,z){y();let H=z.attributes,X=O.getAttributes(),G=L.defaultAttributeValues;for(let tt in X){let V=X[tt];if(V.location>=0){let J=H[tt];if(J===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let it=J.normalized,yt=J.itemSize,$=t.get(J);if($===void 0)continue;let N=$.buffer,k=$.type,K=$.bytesPerElement,ht=k===i.INT||k===i.UNSIGNED_INT||J.gpuType===Bc;if(J.isInterleavedBufferAttribute){let et=J.data,vt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,Dt=J.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let ft=0;ft<V.locationSize;ft++)d(V.location+ft,et.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ft=0;ft<V.locationSize;ft++)g(V.location+ft);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ft=0;ft<V.locationSize;ft++)_(V.location+ft,yt/V.locationSize,k,it,vt*K,(Dt+yt/V.locationSize*ft)*K,ht)}else{if(J.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)d(V.location+et,J.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let et=0;et<V.locationSize;et++)g(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,N);for(let et=0;et<V.locationSize;et++)_(V.location+et,yt/V.locationSize,k,it,yt*K,yt/V.locationSize*et*K,ht)}}else if(G!==void 0){let it=G[tt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(V.location,it);break;case 3:i.vertexAttrib3fv(V.location,it);break;case 4:i.vertexAttrib4fv(V.location,it);break;default:i.vertexAttrib1fv(V.location,it)}}}}x()}function S(){C();for(let I in n){let L=n[I];for(let O in L){let z=L[O];for(let H in z){let X=z[H];for(let G in X)h(X[G].object),delete X[G];delete z[H]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let O in L){let z=L[O];for(let H in z){let X=z[H];for(let G in X)h(X[G].object),delete X[G];delete z[H]}}delete n[I.id]}function v(I){for(let L in n){let O=n[L];for(let z in O){let H=O[z];if(H[I.id]===void 0)continue;let X=H[I.id];for(let G in X)h(X[G].object),delete X[G];delete H[I.id]}}}function E(I){for(let L in n){let O=n[L],z=I.isInstancedMesh===!0?I.id:0,H=O[z];if(H!==void 0){for(let X in H){let G=H[X];for(let tt in G)h(G[tt].object),delete G[tt];delete H[X]}delete O[z],Object.keys(O).length===0&&delete n[L]}}}function C(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Ty(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let p=0;for(let f=0;f<h;f++)p+=l[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==hn&&v!==Dn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Ay(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,_=x*4,M=d.clippingState||null;c.value=M,M=h(m,p,_,f);for(let S=0;S!==_;++S)M[S]=e[S];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let d=f+y*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,M=f;_!==y;++_,M+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var _s=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Ke});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Zn&&(e.minFilter=gn),new Vi(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Uf=256,Ry=3,Cy=20,o0=256,a0=16,zy=3,Py=new A,Iy=new St,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new oe(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Py}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,p=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Iy));let g=new Vi(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=p,c.autoClearDepth=f,c.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,lu(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===hr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),n=Math.log2(t)-Ry;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ly(),this._integrationMaterial=Dy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/a0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-zy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(o0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Of(i,t,e){return new _s(i,{minFilter:Zn,generateMipmaps:t,type:We,colorSpace:qr,depthBuffer:e})}function Zo(i,t,e){return new Ue({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:nn,blending:Ke,depthTest:!1,depthWrite:!1})}function Ly(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function Dy(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function Fy(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cy}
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
	`)}function Bf(){return Zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(){return Zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ny(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Nc||f===Uc)if(t.has(p)){let m=t.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let y=new _s(m.height);return y.fromEquirectangularTexture(i,p),t.set(p,y),p.addEventListener("dispose",l),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,m=f===Nc||f===Uc,y=f===ys||f===hr;if(m||y){let g=e.get(p),d=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new fr(i)),g=m?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let x=p.image;return m&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new fr(i)),g=m?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,f){return f===Nc?p.mapping=ys:f===Uc&&(p.mapping=hr),p}function c(p){let f=0,m=6;for(let y=0;y<m;y++)p[y]!==void 0&&f++;return f===m}function l(p){let f=p.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Uy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&os("WebGLRenderer: "+n+" extension not supported."),s}}}function Oy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let x=y!==null?y.array.length:g.array.length/3-1,_=g.count>=65535?no:eo,M=new _(Math.ceil(x/3)*6,1),S=M.array;if(y!==null){let v=y.array;d=y.version;for(let E=0,C=0;E<x;E+=3){let R=v[E+0],I=v[E+1],L=v[E+2];S[C++]=R,S[C++]=I,S[C++]=I,S[C++]=L,S[C++]=L,S[C++]=R}}else{d=g.version;for(let v=0,E=0;v<x;v+=3){let C=v+0,R=v+1,I=v+2;S[E++]=C,S[E++]=R,S[E++]=R,S[E++]=I,S[E++]=I,S[E++]=C}}M.version=d;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function p(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:p,dispose:f}}function By(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function l(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=p[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Hy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ky(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let M=a.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),v=new Jr(b,M,S,u);v.type=Dn,v.needsUpdate=!0;let E=_*4;for(let R=0;R<u;R++){let I=g[R],L=d[R],O=x[R],z=M*S*4*R;for(let H=0;H<I.count;H++){let X=H*E;f===!0&&(s.fromBufferAttribute(I,H),b[z+X+0]=s.x,b[z+X+1]=s.y,b[z+X+2]=s.z,b[z+X+3]=0),m===!0&&(s.fromBufferAttribute(L,H),b[z+X+4]=s.x,b[z+X+5]=s.y,b[z+X+6]=s.z,b[z+X+7]=0),y===!0&&(s.fromBufferAttribute(O,H),b[z+X+8]=s.x,b[z+X+9]=s.y,b[z+X+10]=s.z,b[z+X+11]=O.itemSize===4?s.w:1)}}p={count:u,texture:v,size:new ut(M,S)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Vy(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,p=t.get(l,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Gy={[Po]:"LINEAR_TONE_MAPPING",[Io]:"REINHARD_TONE_MAPPING",[Lo]:"CINEON_TONE_MAPPING",[Do]:"ACES_FILMIC_TONE_MAPPING",[No]:"AGX_TONE_MAPPING",[xs]:"NEUTRAL_TONE_MAPPING",[Fo]:"CUSTOM_TONE_MAPPING"};function Wy(i,t,e,n,s,r){let o=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new se;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let u=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new oe(h,u),f=new fs(-1,1,1,-1,0,1),m=null,y=null,g=!1,d,x=null,_=[],M=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),c!==null&&c.setSize(S,b);for(let v=0;v<_.length;v++){let E=_[v];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let b=o.width,v=o.height;_.length>0&&a===null&&(a=new He(b,v,{type:We,depthBuffer:!1,stencilBuffer:!1}),c=new He(b,v,{type:We,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new Yn(b,v),r===!0&&(l.format=Jn,l.type=bi)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<_.length;C++){let R=_[C];R.setSize&&R.setSize(b,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(S,b){if(g||S.toneMapping===Ln&&_.length===0)return!1;if(x=b,b!==null){let v=b.width,E=b.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Ln,!0},this.hasRenderPass=function(){return M},this.end=function(S,b){S.toneMapping=d,g=!0;let v=o,E=a;for(let C=0;C<_.length;C++){let R=_[C];R.enabled!==!1&&(R.render(S,E,v,b),R.needsSwap!==!1&&(v=E,E=E===a?c:a))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,u.defines={},he.getTransfer(m)===me&&(u.defines.SRGB_TRANSFER="");let C=Gy[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(x),S.render(p,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var c0=new xn,l0=new Yn(1,1),h0=new ao(1),u0=new Jr,d0=new cc,f0=new ro,kf=[],Vf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function $y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),qe(e,n)}}function Jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),qe(e,n)}}function jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),qe(e,n)}}function Ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(l0):r=c0,e.setTexture2D(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||d0,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(h0):r=f0,e.setTextureCube(t||r,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||u0,s)}function h1(i){switch(i){case 5126:return Xy;case 35664:return qy;case 35665:return Yy;case 35666:return Zy;case 35674:return $y;case 35675:return Jy;case 35676:return jy;case 5124:case 35670:return Ky;case 35667:case 35671:return Qy;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}function u1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function f1(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function p1(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function m1(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g1(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function v1(i,t){i.uniform2iv(this.addr,t)}function _1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function S1(i,t){i.uniform1uiv(this.addr,t)}function b1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function T1(i,t){i.uniform4uiv(this.addr,t)}function w1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rl(l0):o=c0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function A1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||d0,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rl(h0):o=f0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function C1(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||u0,r[o])}function z1(i){switch(i){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return _1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return b1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z1(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function qf(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),o=Su.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qf(e,l===void 0?new Eu(a,i,t):new Tu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wu(a),qf(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);P1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I1=37297,L1=0;function D1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Zf=new Qt;function F1(i){he._getMatrix(Zf,he.workingColorSpace,i);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+D1(i.getShaderSource(t),a)}else return r}function N1(i,t){let e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U1={[Po]:"Linear",[Io]:"Reinhard",[Lo]:"Cineon",[Do]:"ACESFilmic",[No]:"AgX",[xs]:"Neutral",[Fo]:"Custom"};function O1(i,t){let e=U1[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new A;function B1(){he.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function k1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yo(i){return i!==""}function Jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(G1,W1)}function W1(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(X1,q1)}function q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Y1={[ms]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Z1(i){return Y1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[hr]:"ENVMAP_MODE_REFRACTION"};function J1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j1={[$h]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function K1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j1[i.combine]||"ENVMAP_BLENDING_NONE"}function Q1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Z1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J1(e),u=K1(e),p=H1(e),f=k1(r),m=s.createProgram(),y,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Yo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Yo).join(`
`),g.length>0&&(g+=`
`)):(y=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),g=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?le.tonemapping_pars_fragment:"",e.toneMapping!==Ln?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Au(o),o=Jf(o,e),o=jf(o,e),a=Au(a),a=Jf(a,e),a=jf(a,e),o=Kf(o),a=Kf(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+y+o,_=d+g+a,M=Yf(s,s.VERTEX_SHADER,x),S=Yf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(S)||"",z=I.trim(),H=L.trim(),X=O.trim(),G=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let V=$f(s,M,"vertex"),J=$f(s,S,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+V+`
`+J)}else z!==""?Jt("WebGLProgram: Program Info Log:",z):(H===""||X==="")&&(tt=!1);tt&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:H,prefix:y},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(S),v=new dr(s,m),E=V1(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,I1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var tv=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(i){return i===Wi||i===Vo||i===Go}function nv(i,t,e,n,s,r){let o=new jr,a=new Ru,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,E,C,R,I,L){let O=R.fog,z=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||H,X),tt=p[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Jt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,it=J!==void 0?J.length:0,yt=0;z.morphAttributes.position!==void 0&&(yt=1),z.morphAttributes.normal!==void 0&&(yt=2),z.morphAttributes.color!==void 0&&(yt=3);let $,N,k,K;if(tt){let zt=oi[tt];$=zt.vertexShader,N=zt.fragmentShader}else{$=v.vertexShader,N=v.fragmentShader;let zt=a.getVertexShaderStage(v),_e=a.getFragmentShaderStage(v);a.update(v,zt,_e),k=zt.id,K=_e.id}let ht=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),vt=I.isInstancedMesh===!0,Dt=I.isBatchedMesh===!0,ft=!!v.map,Ot=!!v.matcap,Ht=!!G,pt=Ht&&G.isPMREMTexture===!0,Bt=!!v.aoMap,Ft=!!v.lightMap,ie=!!v.bumpMap&&v.wireframe===!1,$t=!!v.normalMap,jt=!!v.displacementMap,ne=!!v.emissiveMap,U=!!v.metalnessMap,ot=!!v.roughnessMap,st=v.anisotropy>0,D=v.clearcoat>0,bt=v.diffuseRoughness>0,Rt=v.dispersion>0,Et=v.retroreflectivity>0,lt=v.iridescence>0,Yt=v.sheen>0,It=v.transmission>0,Nt=st&&!!v.anisotropyMap,P=D&&!!v.clearcoatMap,T=D&&!!v.clearcoatNormalMap,W=D&&!!v.clearcoatRoughnessMap,dt=bt&&!!v.diffuseRoughnessMap,at=lt&&!!v.iridescenceMap,xt=lt&&!!v.iridescenceThicknessMap,mt=Yt&&!!v.sheenColorMap,Q=Yt&&!!v.sheenRoughnessMap,rt=!!v.specularMap,_t=!!v.specularColorMap,F=!!v.specularIntensityMap,ct=It&&!!v.transmissionMap,nt=It&&!!v.thicknessMap,wt=!!v.gradientMap,Mt=!!v.alphaMap,Tt=v.alphaTest>0,qt=!!v.alphaHash,ae=!!v.extensions,gt=Ln;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Zt=pt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,re={shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:$,fragmentShader:N,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Dt,batchingColor:Dt&&I._colorsTexture!==null,instancing:vt,instancingColor:vt&&I.instanceColor!==null,instancingMorph:vt&&I.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ft,matcap:Ot,envMap:Ht,envMapMode:Ht&&G.mapping,envMapPMREM:pt,envMapMaxLod:pt?Zt.length-1:null,envMapSize:pt?Zt[0].width:null,aoMap:Bt,lightMap:Ft,bumpMap:ie,normalMap:$t,displacementMap:jt,emissiveMap:ne,normalMapObjectSpace:$t&&v.normalMapType===yf,normalMapTangentSpace:$t&&v.normalMapType===Wo,packedNormalMap:$t&&v.normalMapType===Wo&&ev(v.normalMap.format),metalnessMap:U,roughnessMap:ot,anisotropy:st,anisotropyMap:Nt,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:bt,diffuseRoughnessMap:dt,dispersion:Rt,retroreflection:Et,iridescence:lt,iridescenceMap:at,iridescenceThicknessMap:xt,sheen:Yt,sheenColorMap:mt,sheenRoughnessMap:Q,specularMap:rt,specularColorMap:_t,specularIntensityMap:F,transmission:It,transmissionMap:ct,thicknessMap:nt,gradientMap:wt,opaque:v.transparent===!1&&v.blending===Si&&v.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Tt,alphaHash:qt,combine:v.combine,mapUv:ft&&f(v.map.channel),aoMapUv:Bt&&f(v.aoMap.channel),lightMapUv:Ft&&f(v.lightMap.channel),bumpMapUv:ie&&f(v.bumpMap.channel),normalMapUv:$t&&f(v.normalMap.channel),displacementMapUv:jt&&f(v.displacementMap.channel),emissiveMapUv:ne&&f(v.emissiveMap.channel),metalnessMapUv:U&&f(v.metalnessMap.channel),roughnessMapUv:ot&&f(v.roughnessMap.channel),anisotropyMapUv:Nt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:rt&&f(v.specularMap.channel),specularColorMapUv:_t&&f(v.specularColorMap.channel),specularIntensityMapUv:F&&f(v.specularIntensityMap.channel),transmissionMapUv:ct&&f(v.transmissionMap.channel),thicknessMapUv:nt&&f(v.thicknessMap.channel),alphaMapUv:Mt&&f(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($t||st),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(ft||Mt),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&$t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:yt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:ft&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)E.push(C),E.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(E,v),d(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function d(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let E=p[v.type],C;if(E){let R=oi[E];C=Fn.clone(R.uniforms)}else C=v.uniforms;return C}function _(v,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new Q1(i,E,v,s),l.push(C),h.set(E,C)),C}function M(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:b}}function iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function t0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function e0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,m,y,g,d){let x=i[t];return x===void 0?(x={id:p.id,object:p,geometry:f,material:m,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:d},i[t]=x):(x.id=p.id,x.object=p,x.geometry=f,x.material=m,x.materialVariant=o(p),x.groupOrder=y,x.renderOrder=p.renderOrder,x.z=g,x.group=d),t++,x}function c(p,f,m,y,g,d,x){x.reversedDepth===!0&&(g=-g);let _=a(p,f,m,y,g,d);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):e.push(_)}function l(p,f,m,y,g,d){let x=a(p,f,m,y,g,d);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(p,f){e.length>1&&e.sort(p||sv),n.length>1&&n.sort(f||t0),s.length>1&&s.sort(f||t0)}function u(){for(let p=t,f=i.length;p<f;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new e0,i.set(n,[o])):s>=r.length?(o=new e0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new St};break;case"SpotLight":e={position:new A,direction:new A,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cv=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new ov,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new te,o=new te;function a(l){let h=0,u=0,p=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,m=0,y=0,g=0,d=0,x=0,_=0,M=0,S=0,b=0,v=0,E=0,C=0,R=0;l.sort(lv);for(let L=0,O=l.length;L<O;L++){let z=l[L],H=z.color,X=z.intensity,G=z.distance,tt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Wi?tt=z.shadow.map.texture:tt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=H.r*X,u+=H.g*X,p+=H.b*X;else if(z.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(z.sh.coefficients[V],X);R++}else if(z.isSunLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,it=e.get(z);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[m]=it,n.sunShadowMap[m]=tt;let yt=J.getViewportCount();for(let $=0;$<yt;$++)n.sunShadowMatrix[y+$]=J.getMatrix($),n.sunShadowCascade[y+$]=J._cascadeData[$];y+=yt,m++}n.sun[f]=V,f++}else if(z.isDirectionalLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,it=e.get(z);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize=J.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=z.shadow.matrix,S++}n.directional[g]=V,g++}else if(z.isSpotLight){let V=t.get(z);V.position.setFromMatrixPosition(z.matrixWorld),V.color.copy(H).multiplyScalar(X),V.distance=G,V.coneCos=Math.cos(z.angle),V.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),V.decay=z.decay,n.spot[x]=V;let J=z.shadow;if(z.map&&(n.spotLightMap[E]=z.map,E++,J.updateMatrices(z),z.castShadow&&C++),n.spotLightMatrix[x]=J.matrix,z.castShadow){let it=e.get(z);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize=J.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=tt,v++}x++}else if(z.isRectAreaLight){let V=t.get(z);V.color.copy(H).multiplyScalar(X),V.halfWidth.set(z.width*.5,0,0),V.halfHeight.set(0,z.height*.5,0),n.rectArea[_]=V,_++}else if(z.isPointLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),V.distance=z.distance,V.decay=z.decay,z.castShadow){let J=z.shadow,it=e.get(z);it.shadowIntensity=J.intensity,it.shadowBias=J.bias,it.shadowNormalBias=J.normalBias,it.shadowRadius=J.radius,it.shadowMapSize=J.mapSize,it.shadowCameraNear=J.camera.near,it.shadowCameraFar=J.camera.far,n.pointShadow[d]=it,n.pointShadowMap[d]=tt,n.pointShadowMatrix[d]=z.shadow.matrix,b++}n.point[d]=V,d++}else if(z.isHemisphereLight){let V=t.get(z);V.skyColor.copy(z.color).multiplyScalar(X),V.groundColor.copy(z.groundColor).multiplyScalar(X),n.hemi[M]=V,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==d||I.spotLength!==x||I.rectAreaLength!==_||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=d,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=d,I.spotLength=x,I.rectAreaLength=_,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=R,n.version=cv++)}function c(l,h){let u=0,p=0,f=0,m=0,y=0,g=0,d=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){let M=l[x];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),u++}else if(M.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),p++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),m++}else if(M.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:n}}function n0(i){let t=new hv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new n0(i),t.set(s,[a])):r>=o.length?(a=new n0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],mv=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],i0=new te,qo=new A,bu=new A;function gv(i,t,e){let n=new Ui,s=new ut,r=new ut,o=new Ae,a=new _c,c=new Mc,l={},h=e.maxTextureSize,u={[Gi]:nn,[nn]:Gi,[De]:De},p=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new se;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let d=this.type;this.render=function(b,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Kd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ke),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=d!==this.type;O&&v.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=b.length;z<H;z++){let X=b[z],G=X.shadow;if(G===void 0){Jt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===lr){if(X.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new He(s.x,s.y,{format:Wi,type:We,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Yn(s.x,s.y,Dn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Mi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne}else X.isPointLight?(G.map=new _s(s.x),G.map.depthTexture=new ao(s.x,$n)):(G.map=new He(s.x,s.y),G.map.depthTexture=new Yn(s.x,s.y,$n)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Mi,this.type===ms?(G.map.depthTexture.compareFunction=V?su:iu,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ne,G.map.depthTexture.magFilter=Ne);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,E);let it=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let yt=0;yt<J;yt++){let $=G.getCamera(yt);if(X.isPointLight){let N=G.camera,k=G.matrix,K=X.distance||N.far;K!==N.far&&(N.far=K,N.updateProjectionMatrix()),qo.setFromMatrixPosition(X.matrixWorld),N.position.copy(qo),bu.copy(N.position),bu.add(pv[yt]),N.up.copy(mv[yt]),N.lookAt(bu),N.updateMatrixWorld(),k.makeTranslation(-qo.x,-qo.y,-qo.z),i0.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G._frustum.setFromProjectionMatrix(i0,N.coordinateSystem,N.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(G.map),i.clear());let N=G.getViewport(yt);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),L.viewport(o)}n=G.getFrustum(yt),M(v,E,$,X,it,this.type)}G.isPointLightShadow!==!0&&this.type===lr&&x(G,E),G.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,I)};function x(b,v){let E=t.update(y);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new He(s.x,s.y,{format:Wi,type:We}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,p,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,f,y,null)}function _(b,v,E,C){let R=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,O=v.uuid,z=l[L];z===void 0&&(z={},l[L]=z);let H=z[O];H===void 0&&(H=R.clone(),z[O]=H,v.addEventListener("dispose",S)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,C===lr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=E}return R}function M(b,v,E,C,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===lr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let z=t.update(b),H=b.material;if(Array.isArray(H)){let X=z.groups;for(let G=0,tt=X.length;G<tt;G++){let V=X[G],J=H[V.materialIndex];if(J&&J.visible){let it=_(b,J,C,I);b.onBeforeShadow(i,b,v,E,z,it,V),i.renderBufferDirect(E,null,z,it,b,V),b.onAfterShadow(i,b,v,E,z,it,V)}}}else if(H.visible){let X=_(b,H,C,I);b.onBeforeShadow(i,b,v,E,z,X,null),i.renderBufferDirect(E,null,z,X,b,null),b.onAfterShadow(i,b,v,E,z,X,null)}}let O=b.children;for(let z=0,H=O.length;z<H;z++)M(O[z],v,E,C,R,I)}function S(b){b.target.removeEventListener("dispose",S);for(let E in l){let C=l[E],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function xv(i,t){function e(){let F=!1,ct=new Ae,nt=null,wt=new Ae(0,0,0,0);return{setMask:function(Mt){nt!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),nt=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,Tt,qt,ae,gt){gt===!0&&(Mt*=ae,Tt*=ae,qt*=ae),ct.set(Mt,Tt,qt,ae),wt.equals(ct)===!1&&(i.clearColor(Mt,Tt,qt,ae),wt.copy(ct))},reset:function(){F=!1,nt=null,wt.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,nt=null,wt=null,Mt=null;return{setReversed:function(Tt){if(ct!==Tt){let qt=t.get("EXT_clip_control");Tt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ct=Tt;let ae=Mt;Mt=null,this.setClear(ae)}},getReversed:function(){return ct},setTest:function(Tt){Tt?et(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Tt){nt!==Tt&&!F&&(i.depthMask(Tt),nt=Tt)},setFunc:function(Tt){if(ct&&(Tt=Rf[Tt]),wt!==Tt){switch(Tt){case ja:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){Mt!==Tt&&(Mt=Tt,ct&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){F=!1,nt=null,wt=null,Mt=null,ct=!1}}}function s(){let F=!1,ct=null,nt=null,wt=null,Mt=null,Tt=null,qt=null,ae=null,gt=null;return{setTest:function(Zt){F||(Zt?et(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Zt){ct!==Zt&&!F&&(i.stencilMask(Zt),ct=Zt)},setFunc:function(Zt,re,zt){(nt!==Zt||wt!==re||Mt!==zt)&&(i.stencilFunc(Zt,re,zt),nt=Zt,wt=re,Mt=zt)},setOp:function(Zt,re,zt){(Tt!==Zt||qt!==re||ae!==zt)&&(i.stencilOp(Zt,re,zt),Tt=Zt,qt=re,ae=zt)},setLocked:function(Zt){F=Zt},setClear:function(Zt){gt!==Zt&&(i.clearStencil(Zt),gt=Zt)},reset:function(){F=!1,ct=null,nt=null,wt=null,Mt=null,Tt=null,qt=null,ae=null,gt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},p={},f=new WeakMap,m=[],y=null,g=!1,d=null,x=null,_=null,M=null,S=null,b=null,v=null,E=new St(0,0,0),C=0,R=!1,I=null,L=null,O=null,z=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=tt>=1):V.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=tt>=2);let J=null,it={},yt=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),N=new Ae().fromArray(yt),k=new Ae().fromArray($);function K(F,ct,nt,wt){let Mt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(F,Tt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<nt;qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ct+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Tt}let ht={};ht[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Zs),ie(!1),$t(Gh),et(i.CULL_FACE),Bt(Ke);function et(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function vt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Dt(F,ct){return p[F]!==ct?(i.bindFramebuffer(F,ct),p[F]=ct,F===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ct),F===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function ft(F,ct){let nt=m,wt=!1;if(F){nt=f.get(ct),nt===void 0&&(nt=[],f.set(ct,nt));let Mt=F.textures;if(nt.length!==Mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,qt=Mt.length;Tt<qt;Tt++)nt[Tt]=i.COLOR_ATTACHMENT0+Tt;nt.length=Mt.length,wt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(nt)}function Ot(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let Ht={[In]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};Ht[ef]=i.MIN,Ht[nf]=i.MAX;let pt={[gs]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[Yh]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[zo]:i.DST_COLOR,[Co]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[Zh]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(F,ct,nt,wt,Mt,Tt,qt,ae,gt,Zt){if(F===Ke){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),F!==Fc){if(F!==d||Zt!==R){if((x!==In||S!==In)&&(i.blendEquation(i.FUNC_ADD),x=In,S=In),Zt)switch(F){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}_=null,M=null,b=null,v=null,E.set(0,0,0),C=0,d=F,R=Zt}return}Mt=Mt||ct,Tt=Tt||nt,qt=qt||wt,(ct!==x||Mt!==S)&&(i.blendEquationSeparate(Ht[ct],Ht[Mt]),x=ct,S=Mt),(nt!==_||wt!==M||Tt!==b||qt!==v)&&(i.blendFuncSeparate(pt[nt],pt[wt],pt[Tt],pt[qt]),_=nt,M=wt,b=Tt,v=qt),(ae.equals(E)===!1||gt!==C)&&(i.blendColor(ae.r,ae.g,ae.b,gt),E.copy(ae),C=gt),d=F,R=!1}function Ft(F,ct){F.side===De?vt(i.CULL_FACE):et(i.CULL_FACE);let nt=F.side===nn;ct&&(nt=!nt),ie(nt),F.blending===Si&&F.transparent===!1?Bt(Ke):Bt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;a.setTest(wt),wt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ne(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function $t(F){F!==Jd?(et(i.CULL_FACE),F!==L&&(F===Gh?i.cullFace(i.BACK):F===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),L=F}function jt(F){F!==O&&(G&&i.lineWidth(F),O=F)}function ne(F,ct,nt){F?(et(i.POLYGON_OFFSET_FILL),(z!==ct||H!==nt)&&(z=ct,H=nt,o.getReversed()&&(ct=-ct,nt=-nt),i.polygonOffset(ct,nt))):vt(i.POLYGON_OFFSET_FILL)}function U(F){F?et(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function ot(F){F===void 0&&(F=i.TEXTURE0+X-1),J!==F&&(i.activeTexture(F),J=F)}function st(F,ct,nt){nt===void 0&&(J===null?nt=i.TEXTURE0+X-1:nt=J);let wt=it[nt];wt===void 0&&(wt={type:void 0,texture:void 0},it[nt]=wt),(wt.type!==F||wt.texture!==ct)&&(J!==nt&&(i.activeTexture(nt),J=nt),i.bindTexture(F,ct||ht[F]),wt.type=F,wt.texture=ct)}function D(){let F=it[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Et(){try{i.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function lt(){try{i.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Nt(){try{i.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function W(){try{i.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function dt(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function at(F,ct){u[F]!==ct&&(i.pixelStorei(F,ct),u[F]=ct)}function xt(F){N.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),N.copy(F))}function mt(F){k.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),k.copy(F))}function Q(F,ct){let nt=l.get(ct);nt===void 0&&(nt=new WeakMap,l.set(ct,nt));let wt=nt.get(F);wt===void 0&&(wt=i.getUniformBlockIndex(ct,F.name),i.uniformBlockBinding(ct,wt,wt),nt.set(F,wt))}function rt(F,ct,nt){let Mt=l.get(ct).get(F);c[Mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,nt),c[Mt]=nt)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,it={},p={},c={},f=new WeakMap,m=[],y=null,g=!1,d=null,x=null,_=null,M=null,S=null,b=null,v=null,E=new St(0,0,0),C=0,R=!1,I=null,L=null,O=null,z=null,H=null,N.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:vt,bindFramebuffer:Dt,drawBuffers:ft,useProgram:Ot,setBlending:Bt,setMaterial:Ft,setFlipSided:ie,setCullFace:$t,setLineWidth:jt,setPolygonOffset:ne,setScissorTest:U,activeTexture:ot,bindTexture:st,unbindTexture:D,compressedTexImage2D:bt,compressedTexImage3D:Rt,texImage2D:T,texImage3D:W,pixelStorei:at,getParameter:dt,updateUBOMapping:Q,uniformBlockBinding:rt,texStorage2D:Nt,texStorage3D:P,texSubImage2D:Et,texSubImage3D:lt,compressedTexSubImage2D:Yt,compressedTexSubImage3D:It,scissor:xt,viewport:mt,reset:_t}}function yv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,u=new Set,p,f=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return g?new OffscreenCanvas(P,T):Zr("canvas")}function x(P,T,W){let dt=1,at=Nt(P);if((at.width>W||at.height>W)&&(dt=W/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(dt*at.width),mt=Math.floor(dt*at.height);p===void 0&&(p=d(xt,mt));let Q=T?d(xt,mt):p;return Q.width=xt,Q.height=mt,Q.getContext("2d").drawImage(P,0,0,xt,mt),Jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+xt+"x"+mt+")."),Q}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function _(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,W,dt,at,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let mt;dt&&(mt=t.get("EXT_texture_norm16"),mt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&mt&&(Q=mt.R16_EXT),W===i.SHORT&&mt&&(Q=mt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),T===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&mt&&(Q=mt.RG16_EXT),W===i.SHORT&&mt&&(Q=mt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGB16_EXT),W===i.SHORT&&mt&&(Q=mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let rt=xt?Yr:he.getTransfer(at);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=rt===me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGBA16_EXT),W===i.SHORT&&mt&&(Q=mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(P,T){let W;return P?T===null||T===$n||T===bi?W=i.DEPTH24_STENCIL8:T===Dn?W=i.DEPTH32F_STENCIL8:T===ur&&(W=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===bi?W=i.DEPTH_COMPONENT24:T===Dn?W=i.DEPTH_COMPONENT32F:T===ur&&(W=i.DEPTH_COMPONENT16),W}function E(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ne&&P.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,m.add(T),y.register(P,T,T)}function R(P){let T=n.get(P).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function I(P){O(P.target)}function L(P){z(P.target)}function O(P){P.removeEventListener("dispose",I),R(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function z(P){P.removeEventListener("dispose",L),R(P),tt(P)}function H(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):O(T))}m.clear(),u.clear()}function X(P){let T=n.get(P);if(T.__webglInit===void 0)return;let W=P.source,dt=f.get(W);if(dt){let at=dt[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&G(P),Object.keys(dt).length===0&&f.delete(W)}n.remove(P)}function G(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let W=P.source,dt=f.get(W);delete dt[T.__cacheKey],o.memory.textures--}function tt(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&O(W),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let xt=0;xt<T.__webglFramebuffer[at].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[at][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)i.deleteFramebuffer(T.__webglFramebuffer[at]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let dt=P.textures;for(let at=0,xt=dt.length;at<xt;at++){let mt=n.get(dt[at]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(dt[at])}n.remove(P)}let V=0;function J(){V=0}function it(){return V}function yt(P){V=P}function $(){let P=V;return P>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function k(P,T){let W=n.get(P);if(P.isVideoTexture&&Yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let dt=P.image;if(dt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function K(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ft(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function ht(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ft(W,P,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function et(P,T){let W=n.get(P);if(P.version>0&&W.__version!==P.version){ie(W,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let vt={[Rn]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},Dt={[Ne]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Oc]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ft={[_f]:i.NEVER,[ru]:i.ALWAYS,[Mf]:i.LESS,[iu]:i.LEQUAL,[Sf]:i.EQUAL,[su]:i.GEQUAL,[bf]:i.GREATER,[Ef]:i.NOTEQUAL};function Ot(P,T){if(T.type===Dn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===Oc||T.magFilter===Uo||T.magFilter===Zn||T.minFilter===gn||T.minFilter===Oc||T.minFilter===Uo||T.minFilter===Zn)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,vt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,vt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,vt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Dt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Dt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ne||T.minFilter!==Uo&&T.minFilter!==Zn||T.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ht(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let dt=T.source,at=f.get(dt);at===void 0&&(at={},f.set(dt,at));let xt=N(T);if(xt!==P.__cacheKey){at[xt]===void 0&&(at[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[xt].usedTimes++;let mt=at[P.__cacheKey];mt!==void 0&&(at[P.__cacheKey].usedTimes--,mt.usedTimes===0&&G(T)),P.__cacheKey=xt,P.__webglTexture=at[xt].texture}return W}function pt(P,T,W){return Math.floor(Math.floor(P/W)/T)}function Bt(P,T,W,dt){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,dt,T.data);else{xt.sort((F,ct)=>F.start-ct.start);let mt=0;for(let F=1;F<xt.length;F++){let ct=xt[mt],nt=xt[F],wt=ct.start+ct.count,Mt=pt(nt.start,T.width,4),Tt=pt(ct.start,T.width,4);nt.start<=wt+1&&Mt===Tt&&pt(nt.start+nt.count-1,T.width,4)===Mt?ct.count=Math.max(ct.count,nt.start+nt.count-ct.start):(++mt,xt[mt]=nt)}xt.length=mt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,ct=xt.length;F<ct;F++){let nt=xt[F],wt=Math.floor(nt.start/4),Mt=Math.ceil(nt.count/4),Tt=wt%T.width,qt=Math.floor(wt/T.width),ae=Mt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,qt,ae,gt,W,dt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Ft(P,T,W){let dt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=i.TEXTURE_3D);let at=Ht(P,T),xt=T.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+W);let mt=n.get(xt);if(xt.version!==mt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let gt=he.getPrimaries(he.workingColorSpace),Zt=T.colorSpace===Ei?null:he.getPrimaries(T.colorSpace),re=T.colorSpace===Ei||gt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=x(T.image,!1,s.maxTextureSize);rt=It(T,rt);let _t=r.convert(T.format,T.colorSpace),F=r.convert(T.type),ct=b(T.internalFormat,_t,F,T.normalized,T.colorSpace,T.isVideoTexture);Ot(dt,T);let nt,wt=T.mipmaps,Mt=T.isVideoTexture!==!0,Tt=mt.__version===void 0||at===!0,qt=xt.dataReady,ae=E(T,rt);if(T.isDepthTexture)ct=v(T.format===Jn,T.type),Tt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,ct,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ct,rt.width,rt.height,0,_t,F,null));else if(T.isDataTexture)if(wt.length>0){Mt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ae,ct,wt[0].width,wt[0].height);for(let gt=0,Zt=wt.length;gt<Zt;gt++)nt=wt[gt],Mt?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,nt.width,nt.height,_t,F,nt.data):e.texImage2D(i.TEXTURE_2D,gt,ct,nt.width,nt.height,0,_t,F,nt.data);T.generateMipmaps=!1}else Mt?(Tt&&e.texStorage2D(i.TEXTURE_2D,ae,ct,rt.width,rt.height),qt&&Bt(T,rt,_t,F)):e.texImage2D(i.TEXTURE_2D,0,ct,rt.width,rt.height,0,_t,F,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ct,wt[0].width,wt[0].height,rt.depth);for(let gt=0,Zt=wt.length;gt<Zt;gt++)if(nt=wt[gt],T.format!==yn)if(_t!==null)if(Mt){if(qt)if(T.layerUpdates.size>0){let re=gu(nt.width,nt.height,T.format,T.type);for(let zt of T.layerUpdates){let _e=nt.data.subarray(zt*re/nt.data.BYTES_PER_ELEMENT,(zt+1)*re/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,zt,nt.width,nt.height,1,_t,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,nt.width,nt.height,rt.depth,_t,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,ct,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,nt.width,nt.height,rt.depth,_t,F,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,ct,nt.width,nt.height,rt.depth,0,_t,F,nt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ae,ct,wt[0].width,wt[0].height);for(let gt=0,Zt=wt.length;gt<Zt;gt++)nt=wt[gt],T.format!==yn?_t!==null?Mt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,nt.width,nt.height,_t,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,ct,nt.width,nt.height,0,nt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,nt.width,nt.height,_t,F,nt.data):e.texImage2D(i.TEXTURE_2D,gt,ct,nt.width,nt.height,0,_t,F,nt.data)}else if(T.isDataArrayTexture)if(Mt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ct,rt.width,rt.height,rt.depth),qt)if(T.layerUpdates.size>0){let gt=gu(rt.width,rt.height,T.format,T.type);for(let Zt of T.layerUpdates){let re=rt.data.subarray(Zt*gt/rt.data.BYTES_PER_ELEMENT,(Zt+1)*gt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,rt.width,rt.height,1,_t,F,re)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,F,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,rt.width,rt.height,rt.depth,0,_t,F,rt.data);else if(T.isData3DTexture)Mt?(Tt&&e.texStorage3D(i.TEXTURE_3D,ae,ct,rt.width,rt.height,rt.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,F,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ct,rt.width,rt.height,rt.depth,0,_t,F,rt.data);else if(T.isFramebufferTexture){if(Tt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ae,ct,rt.width,rt.height);else{let gt=rt.width,Zt=rt.height;for(let re=0;re<ae;re++)e.texImage2D(i.TEXTURE_2D,re,ct,gt,Zt,0,_t,F,null),gt>>=1,Zt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),rt.parentNode!==gt){gt.appendChild(rt),u.add(T),gt.onpaint=Zt=>{let re=Zt.changedElements;for(let zt of u)re.includes(zt.image)&&(zt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let re=i.RGBA,zt=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,zt,_e,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(Mt&&Tt){let gt=Nt(wt[0]);e.texStorage2D(i.TEXTURE_2D,ae,ct,gt.width,gt.height)}for(let gt=0,Zt=wt.length;gt<Zt;gt++)nt=wt[gt],Mt?qt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,_t,F,nt):e.texImage2D(i.TEXTURE_2D,gt,ct,_t,F,nt);T.generateMipmaps=!1}else if(Mt){if(Tt){let gt=Nt(rt);e.texStorage2D(i.TEXTURE_2D,ae,ct,gt.width,gt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,F,rt)}else e.texImage2D(i.TEXTURE_2D,0,ct,_t,F,rt);_(T)&&T.mipmapsAutoUpdate===!0&&M(dt),mt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,W){if(T.image.length!==6)return;let dt=Ht(P,T),at=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let xt=n.get(at);if(at.version!==xt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);let mt=he.getPrimaries(he.workingColorSpace),Q=T.colorSpace===Ei?null:he.getPrimaries(T.colorSpace),rt=T.colorSpace===Ei||mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ct=[];for(let zt=0;zt<6;zt++)!_t&&!F?ct[zt]=x(T.image[zt],!0,s.maxCubemapSize):ct[zt]=F?T.image[zt].image:T.image[zt],ct[zt]=It(T,ct[zt]);let nt=ct[0],wt=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),Tt=b(T.internalFormat,wt,Mt,T.normalized,T.colorSpace),qt=T.isVideoTexture!==!0,ae=xt.__version===void 0||dt===!0,gt=at.dataReady,Zt=E(T,nt);Ot(i.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(Tt=v(T.format===Jn,T.type),ae)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,nt.width,nt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Tt,nt.width,nt.height,0,wt,Mt,null)}else if(_t){qt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Tt,nt.width,nt.height);for(let zt=0;zt<6;zt++){re=ct[zt].mipmaps;for(let _e=0;_e<re.length;_e++){let Ze=re[_e];T.format!==yn?wt!==null?qt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e,0,0,Ze.width,Ze.height,wt,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e,Tt,Ze.width,Ze.height,0,Ze.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e,0,0,Ze.width,Ze.height,wt,Mt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e,Tt,Ze.width,Ze.height,0,wt,Mt,Ze.data)}}}else{if(re=T.mipmaps,qt&&ae){re.length>0&&Zt++;let zt=Nt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Tt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(F){qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,ct[zt].width,ct[zt].height,wt,Mt,ct[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Tt,ct[zt].width,ct[zt].height,0,wt,Mt,ct[zt].data);for(let _e=0;_e<re.length;_e++){let Ci=re[_e].image[zt].image;qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e+1,0,0,Ci.width,Ci.height,wt,Mt,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e+1,Tt,Ci.width,Ci.height,0,wt,Mt,Ci.data)}}else{qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,wt,Mt,ct[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Tt,wt,Mt,ct[zt]);for(let _e=0;_e<re.length;_e++){let Ze=re[_e];qt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e+1,0,0,wt,Mt,Ze.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,_e+1,Tt,wt,Mt,Ze.image[zt])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=at.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function $t(P,T,W,dt,at,xt){let mt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),rt=b(W.internalFormat,mt,Q,W.normalized,W.colorSpace),_t=n.get(T),F=n.get(W);if(F.__renderTarget=T,!_t.__hasExternalTextures){let ct=Math.max(1,T.width>>xt),nt=Math.max(1,T.height>>xt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,xt,rt,ct,nt,T.depth,0,mt,Q,null):e.texImage2D(at,xt,rt,ct,nt,0,mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,at,F.__webglTexture,0,Et(T)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,at,F.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let dt=T.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,xt=v(T.stencilBuffer,at),mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(T),xt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,P)}else{let dt=T.textures;for(let at=0;at<dt.length;at++){let xt=dt[at],mt=r.convert(xt.format,xt.colorSpace),Q=r.convert(xt.type),rt=b(xt.internalFormat,mt,Q,xt.normalized,xt.colorSpace);lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(T),rt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(T),rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,rt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(P,T,W){let dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let xt=dt?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),dt?et(T.depthTexture,0):k(T.depthTexture,0);let mt=at.__webglTexture,Q=Et(T),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,_t=T.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,rt,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_t,rt,mt,0);else if(T.depthTexture.format===Jn)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,rt,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_t,rt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(P){let T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=dt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)ne(T.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?ne(T.__webglFramebuffer[0],P,0):ne(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=i.createRenderbuffer(),jt(T.__webglDepthbuffer[dt],P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),jt(T.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,T,W){let dt=n.get(P);T!==void 0&&$t(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&U(P)}function st(P){let T=P.texture,W=n.get(P),dt=n.get(T);P.addEventListener("dispose",L),C(P);let at=P.textures,xt=P.isWebGLCubeRenderTarget===!0,mt=at.length>1;if(mt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=T.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let rt=0;rt<T.mipmaps.length;rt++)W.__webglFramebuffer[Q][rt]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Q=0,rt=at.length;Q<rt;Q++){let _t=n.get(at[Q]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&lt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<at.length;Q++){let rt=at[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let _t=r.convert(rt.format,rt.colorSpace),F=r.convert(rt.type),ct=b(rt.internalFormat,_t,F,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),nt=Et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)$t(W.__webglFramebuffer[Q][rt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,rt);else $t(W.__webglFramebuffer[Q],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Q=0,rt=at.length;Q<rt;Q++){let _t=at[Q],F=n.get(_t),ct=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,F.__webglTexture),Ot(ct,_t),$t(W.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+Q,ct,0),_(_t)&&M(ct)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,dt.__webglTexture),Ot(Q,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)$t(W.__webglFramebuffer[rt],P,T,i.COLOR_ATTACHMENT0,Q,rt);else $t(W.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Q,0);_(T)?M(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&U(P)}function D(P){let T=P.textures;for(let W=0,dt=T.length;W<dt;W++){let at=T[W];if(_(at)&&at.mipmapsAutoUpdate===!0){let xt=S(P),mt=n.get(at).__webglTexture;e.bindTexture(xt,mt),M(xt),e.unbindTexture()}}}let bt=[];function Rt(P){if(P.samples>0){if(lt(P)===!1){let T=P.textures,W=P.width,dt=P.height,at=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(P),Q=T.length>1;if(Q)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[_t]);let F=n.get(T[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,W,dt,0,0,W,dt,at,i.NEAREST),c===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bt.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,mt.__webglColorRenderbuffer[_t]);let F=n.get(T[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Et(P){return Math.min(s.maxSamples,P.samples)}function lt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Yt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function It(P,T){let W=P.colorSpace,dt=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==qr&&W!==Ei&&(he.getTransfer(W)===me?(dt!==yn||at!==hn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),T}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=it,this.setTextureUnits=yt,this.setTexture2D=k,this.setTexture2DArray=K,this.setTexture3D=ht,this.setTextureCube=et,this.rebindTextures=ot,this.setupRenderTarget=st,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=lt,this.dispose=H}function vv(i,t){function e(n,s=Ei){let r,o=he.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===We)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===yn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===Oo||n===Bo||n===Ho||n===ko)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===jc||n===Kc||n===Qc||n===tl||n===Vo||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jc||n===jc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qc)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===xl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===_l||n===Go||n===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:_v,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new zu,d={},x=e.getContextAttributes(),_=null,M=null,S=[],b=[],v=new ut,E=null,C=null,R=new mn;R.viewport=new Ae;let I=new mn;I.viewport=new Ae;let L=[R,I],O=new Lc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let k=S[N];return k===void 0&&(k=new Qs,S[N]=k),k.getTargetRaySpace()},this.getControllerGrip=function(N){let k=S[N];return k===void 0&&(k=new Qs,S[N]=k),k.getGripSpace()},this.getHand=function(N){let k=S[N];return k===void 0&&(k=new Qs,S[N]=k),k.getHandSpace()};function X(N){let k=b.indexOf(N.inputSource);if(k===-1)return;let K=S[k];K!==void 0&&(K.update(N.inputSource,N.frame,l||o),K.dispatchEvent({type:N.type,data:N.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let N=0;N<S.length;N++){let k=b[N];k!==null&&(b[N]=null,S[N].disconnect(k))}z=null,H=null,g.reset();for(let N in d)delete d[N];if(t.setRenderTarget(_),f=null,p=null,u=null,s=null,M=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),C!==null){let N=C.camera;N.fov=C.fov,N.zoom=C.zoom,N.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ht=null,et=null;x.depth&&(et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=x.stencil?Jn:Mi,ht=x.stencil?bi:$n);let vt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new He(p.textureWidth,p.textureHeight,{format:yn,type:hn,depthTexture:new Yn(p.textureWidth,p.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new He(f.framebufferWidth,f.framebufferHeight,{format:yn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(N){for(let k=0;k<N.removed.length;k++){let K=N.removed[k],ht=b.indexOf(K);ht>=0&&(b[ht]=null,S[ht].disconnect(K))}for(let k=0;k<N.added.length;k++){let K=N.added[k],ht=b.indexOf(K);if(ht===-1){for(let vt=0;vt<S.length;vt++)if(vt>=b.length){b.push(K),ht=vt;break}else if(b[vt]===null){b[vt]=K,ht=vt;break}if(ht===-1)break}let et=S[ht];et&&et.connect(K)}}function V(N,k){k===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(k.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let k=N.near,K=N.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(K=g.depthFar)),O.near=I.near=R.near=k,O.far=I.far=R.far=K,(z!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,H=O.far),O.layers.mask=N.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let ht=N.parent,et=O.cameras;V(O,ht);for(let vt=0;vt<et.length;vt++)V(et[vt],ht);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&N.isPerspectiveCamera&&(C={camera:N,fov:N.fov,zoom:N.zoom}),J(N,O,ht)};function J(N,k,K){K===null?N.matrix.copy(k.matrixWorld):(N.matrix.copy(K.matrixWorld),N.matrix.invert(),N.matrix.multiply(k.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(k.projectionMatrix),N.projectionMatrixInverse.copy(k.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=js*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(N){c=N,p!==null&&(p.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(N){return d[N]};let it=null;function yt(N,k){if(h=k.getViewerPose(l||o),m=k,h!==null){let K=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ht=!1;K.length!==O.cameras.length&&(O.cameras.length=0,ht=!0);for(let ft=0;ft<K.length;ft++){let Ot=K[ft],Ht=null;if(f!==null)Ht=f.getViewport(Ot);else{let Bt=u.getViewSubImage(p,Ot);Ht=Bt.viewport,ft===0&&(t.setRenderTargetTextures(M,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(M))}let pt=L[ft];pt===void 0&&(pt=new mn,pt.layers.enable(ft),pt.viewport=new Ae,L[ft]=pt),pt.matrix.fromArray(Ot.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Ot.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),ft===0&&(O.matrix.copy(pt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ht===!0&&O.cameras.push(pt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ft=u.getDepthInformation(K[0]);ft&&ft.isValid&&ft.texture&&g.init(ft,s.renderState)}if(et&&et.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<K.length;ft++){let Ot=K[ft].camera;if(Ot){let Ht=d[Ot];Ht||(Ht=new co,d[Ot]=Ht);let pt=u.getCameraImage(Ot);Ht.sourceTexture=pt}}}}for(let K=0;K<S.length;K++){let ht=b[K],et=S[K];ht!==null&&et!==void 0&&et.update(ht,k,l||o)}it&&it(N,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}let $=new s0;$.setAnimationLoop(yt),this.setAnimationLoop=function(N){it=N},this.dispose=function(){}}},Sv=new te,p0=new Qt;p0.set(-1,0,0,0,1,0,0,0,1);function bv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,fu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,_,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&f(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),y(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,x,_):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===nn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===nn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),_=x.envMap,M=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(p0),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,x,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=_*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function y(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,t,e,n){let s={},r={};function o(x,_){let M=_.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,_){let M=s[x.id];M===void 0&&(m(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(x,S);let b=t.render.frame;r[x.id]!==b&&(l(x),r[x.id]=b)}function c(x){let _=i.createBuffer(),M=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(x){let _=s[x.id],M=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,v=M.length;b<v;b++){let E=M[b];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)h(E[C],b,C,S);else h(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,M,S){if(p(x,_,M,S)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let C=0;C<v.length;C++){let R=v[C],I=y(R,!0);u(R,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function p(x,_,M,S){let b=x.value,v=_+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let E=S[v],C=!1;for(let R=0;R<b.length;R++)f(b[R],E,R)===!0&&(C=!0);return C}return f(b,S,v)}function f(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let S=_[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let _=x.uniforms,M=0,S=16;for(let v=0,E=_.length;v<E;v++){let C=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,I=C.length;R<I;R++){let L=C[R],O=Array.isArray(L.value)?L.value:[L.value],z=Array.isArray(_[v])||Array.isArray(L.value),H=M;for(let G=0,tt=O.length;G<tt;G++){let V=O[G],J=y(V,z),it=M%S,yt=it%J.boundary,$=it+yt;M+=yt,$!==0&&S-$<J.storage&&(M+=S-$),G===0&&(H=M),M+=J.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let b=M%S;return b>0&&(M+=S-b),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let _=x.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function wv(){return ri===null&&(ri=new qn(Tv,16,16,Wi,We),ri.name="DFG_LUT",ri.minFilter=gn,ri.magFilter=gn,ri.wrapS=ni,ri.wrapT=ni,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var wl=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=hn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=f,g=new Set([Xc,Wc,Gc]),d=new Set([hn,$n,ur,bi,Hc,kc]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,O=null,z=null,H=null;this._outputColorSpace=tn;let X=0,G=0,tt=null,V=-1,J=null,it=new Ae,yt=new Ae,$=null,N=new St(0),k=0,K=e.width,ht=e.height,et=1,vt=null,Dt=null,ft=new Ae(0,0,K,ht),Ot=new Ae(0,0,K,ht),Ht=!1,pt=new Ui,Bt=new lc,Ft=!1,ie=!1,$t=new te,jt=new A,ne=new Ae,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return tt===null?et:1}let D=n;function bt(w,B){return e.getContext(w,B)}let Rt,Et,lt,Yt,It,Nt,P,T,W,dt,at,xt,mt,Q,rt,_t,F,ct,nt,wt,Mt,Tt,qt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",zt,!1),D===null){let B="webgl2";if(D=bt(B,w),D===null)throw bt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(w){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Kt("WebGLRenderer: "+w.message),w}function ae(){Rt=new Uy(D),Rt.init(),Mt=new vv(D,Rt),Et=new wy(D,Rt,t,Mt),lt=new xv(D,Rt),Et.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),O=D.createFramebuffer(),z=D.createFramebuffer(),H=D.createFramebuffer(),Yt=new Hy(D),It=new iv,Nt=new yv(D,Rt,lt,It,Et,Mt,Yt),P=new Ny(R),T=new Vm(D),Tt=new Ey(D,T),W=new Oy(D,T,Yt,Tt),dt=new Vy(D,W,T,Tt,Yt),ct=new ky(D,Et,Nt),rt=new Ay(It),at=new nv(R,P,Rt,Et,Tt,rt),xt=new bv(R,It),mt=new rv,Q=new uv(Rt),F=new by(R,P,lt,dt,m,c),_t=new gv(R,dt,Et),qt=new Ev(D,Yt,Et,lt),nt=new Ty(D,Rt,Yt),wt=new By(D,Rt,Yt),Yt.programs=at.programs,R.capabilities=Et,R.extensions=Rt,R.properties=It,R.renderLists=mt,R.shadowMap=_t,R.state=lt,R.info=Yt}y!==hn&&(C=new Wy(y,e.width,e.height,a,s,r));let gt=new Pu(R,D);this.xr=gt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(w){w!==void 0&&(et=w,this.setSize(K,ht,!1))},this.getSize=function(w){return w.set(K,ht)},this.setSize=function(w,B,j=!0){if(gt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=w,ht=B,e.width=Math.floor(w*et),e.height=Math.floor(B*et),j===!0&&(e.style.width=w+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(K*et,ht*et).floor()},this.setDrawingBufferSize=function(w,B,j){K=w,ht=B,et=j,e.width=Math.floor(w*j),e.height=Math.floor(B*j),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(y===hn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(it)},this.getViewport=function(w){return w.copy(ft)},this.setViewport=function(w,B,j,Y){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,B,j,Y),lt.viewport(it.copy(ft).multiplyScalar(st()).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,B,j,Y){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,B,j,Y),lt.scissor(yt.copy(Ot).multiplyScalar(st()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){lt.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){Dt=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,j=!0){let Y=0;if(w){let Z=!1;if(tt!==null){let Ct=tt.texture.format;Z=g.has(Ct)}if(Z){let Ct=tt.texture.type,kt=d.has(Ct),At=F.getClearColor(),Lt=F.getClearAlpha(),Xt=At.r,ee=At.g,ue=At.b;kt?(x[0]=Xt,x[1]=ee,x[2]=ue,x[3]=Lt,D.clearBufferuiv(D.COLOR,0,x)):(_[0]=Xt,_[1]=ee,_[2]=ue,_[3]=Lt,D.clearBufferiv(D.COLOR,0,_))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),F.dispose(),mt.dispose(),Q.dispose(),Nt.dispose(),It.dispose(),P.dispose(),dt.dispose(),W.dispose(),Tt.dispose(),qt.dispose(),at.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Ku),gt.removeEventListener("sessionend",Qu),Qi.stop()};function Zt(w){w.preventDefault(),$r("WebGLRenderer: Context Lost."),I=!0}function re(){$r("WebGLRenderer: Context Restored."),I=!1;let w=Yt.autoReset,B=_t.enabled,j=_t.autoUpdate,Y=_t.needsUpdate,Z=_t.type;ae(),Yt.autoReset=w,_t.enabled=B,_t.autoUpdate=j,_t.needsUpdate=Y,_t.type=Z}function zt(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let B=w.target;B.removeEventListener("dispose",_e),Ze(B)}function Ze(w){Ci(w),It.remove(w)}function Ci(w){let B=It.get(w).programs;B!==void 0&&(B.forEach(function(j){at.releaseProgram(j)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,j,Y,Z,Ct){B===null&&(B=U);let kt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,At=fp(w,B,j,Y,Z);lt.setMaterial(Y,kt);let Lt=j.index,Xt=1;if(Y.wireframe===!0){if(Lt=W.getWireframeAttribute(j),Lt===void 0)return;Xt=2}let ee=j.drawRange,ue=j.attributes.position,Vt=ee.start*Xt,de=(ee.start+ee.count)*Xt;Ct!==null&&(Vt=Math.max(Vt,Ct.start*Xt),de=Math.min(de,(Ct.start+Ct.count)*Xt)),Lt!==null?(Vt=Math.max(Vt,0),de=Math.min(de,Lt.count)):ue!=null&&(Vt=Math.max(Vt,0),de=Math.min(de,ue.count));let Oe=de-Vt;if(Oe<0||Oe===1/0)return;Tt.setup(Z,Y,At,j,Lt);let Te,Ee=nt;if(Lt!==null&&(Te=T.get(Lt),Ee=wt,Ee.setIndex(Te)),Z.isMesh)Y.wireframe===!0?(lt.setLineWidth(Y.wireframeLinewidth*st()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(Z.isLine){let rn=Y.linewidth;rn===void 0&&(rn=1),lt.setLineWidth(rn*st()),Z.isLineSegments?Ee.setMode(D.LINES):Z.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else Z.isPoints?Ee.setMode(D.POINTS):Z.isSprite&&Ee.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let rn=Z._multiDrawStarts,Gt=Z._multiDrawCounts,fn=Z._multiDrawCount,ye=Lt?T.get(Lt).bytesPerElement:1,ts=It.get(Y).currentProgram.getUniforms();for(let on=0;on<fn;on++)ts.setValue(D,"_gl_DrawID",on),Ee.render(rn[on]/ye,Gt[on])}else if(Z.isInstancedMesh)Ee.renderInstances(Vt,Oe,Z.count);else if(j.isInstancedBufferGeometry){let rn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,rn);Ee.renderInstances(Vt,Oe,Gt)}else Ee.render(Vt,Oe)};function ju(w,B,j,Y){L!==null&&w.isNodeMaterial&&L.setObject(Y,w),Ft===!0&&rt.setState(w,j,!1),w.transparent===!0&&w.side===De&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Cr(w,B,Y),w.side=Gi,w.needsUpdate=!0,Cr(w,B,Y),w.side=De):Cr(w,B,Y)}this.compile=function(w,B,j=null){j===null&&(j=w),L!==null&&L.renderStart(w,B,j),b=Q.get(j),b.init(B),E.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),w!==j&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),ie=this.localClippingEnabled,Ft=rt.init(this.clippingPlanes,ie),Ft===!0&&rt.setGlobalState(this.clippingPlanes,B),L!==null&&_t.render(b.state.shadowsArray,j,B);let Y=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ct=Z.material;if(Ct)if(Array.isArray(Ct))for(let kt=0;kt<Ct.length;kt++){let At=Ct[kt];ju(At,j,B,Z),Y.add(At)}else ju(Ct,j,B,Z),Y.add(Ct)}),b=E.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(w,B,j=null){let Y=this.compile(w,B,j);return new Promise(Z=>{function Ct(){if(Y.forEach(function(kt){let Lt=It.get(kt).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(kt)}),Y.size===0){Z(w);return}setTimeout(Ct,10)}Rt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let rh=null;function up(w){rh&&rh(w)}function Ku(){Qi.stop()}function Qu(){Qi.start()}let Qi=new s0;Qi.setAnimationLoop(up),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){rh=w,gt.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},gt.addEventListener("sessionstart",Ku),gt.addEventListener("sessionend",Qu),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(w,B);let j=gt.enabled===!0&&gt.isPresenting===!0,Y=C!==null&&(tt===null||j)&&C.begin(R,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,B,tt),b=Q.get(w,E.length),b.init(B),b.state.textureUnits=Nt.getTextureUnits(),E.push(b),$t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Bt.setFromArrayCamera(B):pt.setFromProjectionMatrix($t,An,B.reversedDepth),ie=this.localClippingEnabled,Ft=rt.init(this.clippingPlanes,ie),S=mt.get(w,v.length),S.init(),v.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let kt=R.xr.getDepthSensingMesh();kt!==null&&oh(kt,B,-1/0,R.sortObjects)}oh(w,B,0,R.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(vt,Dt),ot=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ot&&F.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&rt.beginShadows();let Z=b.state.shadowsArray;if(_t.render(Z,w,B),Ft===!0&&rt.endShadows(),(Y&&C.hasRenderPass())===!1){let kt=S.opaque,At=S.transmissive;if(b.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(At.length>0)for(let Xt=0,ee=Lt.length;Xt<ee;Xt++){let ue=Lt[Xt];ed(kt,At,w,ue)}ot&&F.render(w);for(let Xt=0,ee=Lt.length;Xt<ee;Xt++){let ue=Lt[Xt];td(S,w,ue,ue.viewport)}}else At.length>0&&ed(kt,At,w,B),ot&&F.render(w),td(S,w,B)}tt!==null&&G===0&&(Nt.updateMultisampleRenderTarget(tt),Nt.updateRenderTargetMipmap(tt)),Y&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,B),Tt.resetDefaultState(),V=-1,J=null,E.pop(),E.length>0?(b=E[E.length-1],Nt.setTextureUnits(b.state.textureUnits),Ft===!0&&rt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,L!==null&&L.renderEnd()};function oh(w,B,j,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let kt=B.isArrayCamera?Bt:pt;if(!w.frustumCulled||w.intersectsFrustum(kt)){Y&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4($t);let At=dt.update(w),Lt=w.material;Lt.visible&&S.push(w,At,Lt,j,ne.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let kt=B.isArrayCamera?Bt:pt;if(!w.frustumCulled||w.intersectsFrustum(kt)){let At=dt.update(w),Lt=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ne.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ne.copy(At.boundingSphere.center)),ne.applyMatrix4(w.matrixWorld).applyMatrix4($t)),Array.isArray(Lt)){let Xt=At.groups;for(let ee=0,ue=Xt.length;ee<ue;ee++){let Vt=Xt[ee],de=Lt[Vt.materialIndex];de&&de.visible&&S.push(w,At,de,j,ne.z,Vt,B)}}else Lt.visible&&S.push(w,At,Lt,j,ne.z,null,B)}}}let Ct=w.children;for(let kt=0,At=Ct.length;kt<At;kt++)oh(Ct[kt],B,j,Y)}function td(w,B,j,Y){let{opaque:Z,transmissive:Ct,transparent:kt}=w;b.setupLightsView(j),Ft===!0&&rt.setGlobalState(R.clippingPlanes,j),Y&&lt.viewport(it.copy(Y)),Z.length>0&&xa(Z,B,j),Ct.length>0&&xa(Ct,B,j),kt.length>0&&xa(kt,B,j),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ed(w,B,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Vt=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new He(1,1,{generateMipmaps:!0,type:Vt?We:hn,minFilter:Zn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Ct=b.state.transmissionRenderTarget[Y.id],kt=Y.viewport||it;Ct.setSize(kt.z*R.transmissionResolutionScale,kt.w*R.transmissionResolutionScale);let At=R.getRenderTarget(),Lt=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();R.setRenderTarget(Ct),R.getClearColor(N),k=R.getClearAlpha(),k<1&&R.setClearColor(16777215,.5),R.clear(),ot&&F.render(j);let ee=R.toneMapping;R.toneMapping=Ln;let ue=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),Ft===!0&&rt.setGlobalState(R.clippingPlanes,Y),xa(w,j,Y),Nt.updateMultisampleRenderTarget(Ct),Nt.updateRenderTargetMipmap(Ct),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let de=0,Oe=B.length;de<Oe;de++){let Te=B[de],{object:Ee,geometry:rn,material:Gt,group:fn}=Te;if(Gt.side===De&&Ee.layers.test(Y.layers)){let ye=Gt.side;Gt.side=nn,Gt.needsUpdate=!0,nd(Ee,j,Y,rn,Gt,fn),Gt.side=ye,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Nt.updateMultisampleRenderTarget(Ct),Nt.updateRenderTargetMipmap(Ct))}R.setRenderTarget(At,Lt,Xt),R.setClearColor(N,k),ue!==void 0&&(Y.viewport=ue),R.toneMapping=ee}function xa(w,B,j){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Ct=w.length;Z<Ct;Z++){let kt=w[Z],{object:At,geometry:Lt,group:Xt}=kt,ee=kt.material;ee.allowOverride===!0&&Y!==null&&(ee=Y),At.layers.test(j.layers)&&nd(At,B,j,Lt,ee,Xt)}}function nd(w,B,j,Y,Z,Ct){L!==null&&Z.isNodeMaterial&&L.setObject(w,Z),w.onBeforeRender(R,B,j,Y,Z,Ct),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(R,B,j,Y,w,Ct),Z.transparent===!0&&Z.side===De&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,R.renderBufferDirect(j,B,Y,Z,w,Ct),Z.side=Gi,Z.needsUpdate=!0,R.renderBufferDirect(j,B,Y,Z,w,Ct),Z.side=De):R.renderBufferDirect(j,B,Y,Z,w,Ct),w.onAfterRender(R,B,j,Y,Z,Ct)}function id(w){let B=0;for(let j of w)j.texture!==null&&B++;return B}function Cr(w,B,j){B.isScene!==!0&&(B=U);let Y=It.get(w),Z=b.state.lights,Ct=b.state.shadowsArray,kt=Z.state.version,At=at.getParameters(w,Z.state,Ct,B,j,b.state.lightProbeGridArray),Lt=at.getProgramCacheKey(At),Xt=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=P.get(w.envMap||Y.environment,ee),Y.envMapRotation=Y.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",_e),Xt=new Map,Y.programs=Xt,Y.programVariants=new Map);let ue=Xt.get(Lt);if(ue!==void 0){if(Y.currentProgram===ue&&Y.lightsStateVersion===kt)return rd(w,At),ue}else At.uniforms=at.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,j,At),w.onBeforeCompile(At,R),ue=at.acquireProgram(At,Lt),Xt.set(Lt,ue),Y.uniforms=At.uniforms;let Vt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=rt.uniform),rd(w,At),Y.needsLights=mp(w),Y.lightsStateVersion=kt,Y.needsLights&&(Vt.ambientLightColor.value=Z.state.ambient,Vt.lightProbe.value=Z.state.probe,Vt.sunLights.value=Z.state.sun,Vt.sunLightShadows.value=Z.state.sunShadow,Vt.directionalLights.value=Z.state.directional,Vt.directionalLightShadows.value=Z.state.directionalShadow,Vt.spotLights.value=Z.state.spot,Vt.spotLightShadows.value=Z.state.spotShadow,Vt.rectAreaLights.value=Z.state.rectArea,Vt.ltc_1.value=Z.state.rectAreaLTC1,Vt.ltc_2.value=Z.state.rectAreaLTC2,Vt.pointLights.value=Z.state.point,Vt.pointLightShadows.value=Z.state.pointShadow,Vt.hemisphereLights.value=Z.state.hemi,Vt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Vt.sunShadowCascade.value=Z.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Z.state.spotLightMatrix,Vt.spotLightMap.value=Z.state.spotLightMap,Vt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=id(b.state.lightProbeGridArray),Y.currentProgram=ue,Y.uniformsList=null,ue}function dp(w,B,j,Y,Z){let Ct=It.get(w),kt=Ct.currentProgram.id+","+Y+","+Z,At=Ct.programVariants.get(kt);return At===void 0?(At=Cr(w,B,j),Ct.programVariants.set(kt,At)):(Ct.currentProgram=At,Ct.uniformsList=null,Ct.outputColorSpace=Y,Ct.toneMapping=Z),At}function sd(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=dr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function rd(w,B){let j=It.get(w);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function fp(w,B,j,Y,Z){B.isScene!==!0&&(B=U),Nt.resetTextureUnits();let Ct=B.fog,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,At=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:he.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Xt=P.get(Y.envMap||kt,Lt),ee=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Vt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Oe=!!j.morphAttributes.color,Te=Ln;Y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Te=R.toneMapping);let Ee=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rn=Ee!==void 0?Ee.length:0,Gt=It.get(Y),fn=b.state.lights;if(Ft===!0&&(ie===!0||w!==J)){let ze=w===J&&Y.id===V;rt.setState(Y,w,ze)}let ye=!1,ts=!1;Y.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==fn.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Xt||Y.fog===!0&&Gt.fog!==Ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==ue||Gt.morphTargets!==Vt||Gt.morphNormals!==de||Gt.morphColors!==Oe||Gt.morphTargetsCount!==rn||Gt.numLightProbeGrids!==id(b.state.lightProbeGridArray)?ye=!0:(Gt.outputColorSpace!==At||Gt.toneMapping!==Te)&&(ts=!0):(ye=!0,Gt.__version=Y.version);let on=Gt.currentProgram;(ye===!0||ts===!0)&&(on=ts===!0?dp(Y,B,Z,At,Te):Cr(Y,B,Z),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,on,Gt));let ya=!1,zi=!1,es=!1,pe=on.getUniforms(),Qe=Gt.uniforms;if(lt.useProgram(on.program)&&(ya=!0,zi=!0,es=!0),Y.id!==V&&(V=Y.id,zi=!0),ya||J!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(D,"projectionMatrix",w.projectionMatrix),pe.setValue(D,"viewMatrix",w.matrixWorldInverse);let $e=pe.map.cameraPosition;$e!==void 0&&$e.setValue(D,jt.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pe.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,zi=!0,es=!0)}if(Gt.needsLights&&(fn.state.sunShadowMap.length>0&&pe.setValue(D,"sunShadowMap",fn.state.sunShadowMap,Nt),fn.state.directionalShadowMap.length>0&&pe.setValue(D,"directionalShadowMap",fn.state.directionalShadowMap,Nt),fn.state.spotShadowMap.length>0&&pe.setValue(D,"spotShadowMap",fn.state.spotShadowMap,Nt),fn.state.pointShadowMap.length>0&&pe.setValue(D,"pointShadowMap",fn.state.pointShadowMap,Nt)),Z.isSkinnedMesh){pe.setOptional(D,Z,"bindMatrix"),pe.setOptional(D,Z,"bindMatrixInverse");let ze=Z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),pe.setValue(D,"boneTexture",ze.boneTexture,Nt))}Z.isBatchedMesh&&(pe.setOptional(D,Z,"batchingTexture"),pe.setValue(D,"batchingTexture",Z._matricesTexture,Nt),pe.setOptional(D,Z,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",Z._indirectTexture,Nt),pe.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",Z._colorsTexture,Nt));let Hn=j.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ct.update(Z,j,on),(zi||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,pe.setValue(D,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Qe.envMapIntensity.value=B.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=wv()),zi){if(pe.setValue(D,"toneMappingExposure",R.toneMappingExposure),Gt.needsLights&&pp(Qe,es),Ct&&Y.fog===!0&&xt.refreshFogUniforms(Qe,Ct),xt.refreshMaterialUniforms(Qe,Y,et,ht,b.state.transmissionRenderTarget[w.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let ze=M,$e=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(ze.textures[$e]=fi.texture,ze.min[$e]=fi.boundingBox.min,ze.max[$e]=fi.boundingBox.max,ze.resolution[$e]=fi.resolution,$e++);for(let fi in ze)ze[fi].length=$e;Qe.probesSH.value=ze.textures,Qe.probesMin.value=ze.min,Qe.probesMax.value=ze.max,Qe.probesResolution.value=ze.resolution}dr.upload(D,sd(Gt),Qe,Nt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(dr.upload(D,sd(Gt),Qe,Nt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pe.setValue(D,"center",Z.center),pe.setValue(D,"modelViewMatrix",Z.modelViewMatrix),pe.setValue(D,"normalMatrix",Z.normalMatrix),pe.setValue(D,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let ze=Y.uniformsGroups;for(let $e=0,fi=ze.length;$e<fi;$e++){let ad=ze[$e];qt.update(ad,on),qt.bind(ad,on)}}return on}function pp(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function mp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,B,j){let Y=It.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),It.get(w.texture).__webglTexture=B,It.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let j=It.get(w);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,j=0){tt=w,X=B,G=j;let Y=null,Z=!1,Ct=!1;if(w){let At=It.get(w);if(At.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(D.FRAMEBUFFER,At.__webglFramebuffer),it.copy(w.viewport),yt.copy(w.scissor),$=w.scissorTest,lt.viewport(it),lt.scissor(yt),lt.setScissorTest($),V=-1;return}else if(At.__webglFramebuffer===void 0)Nt.setupRenderTarget(w);else if(At.__hasExternalTextures)Nt.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(At.__boundDepthTexture!==ee){if(ee!==null&&It.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Ct=!0);let Xt=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[B])?Y=Xt[B][j]:Y=Xt[B],Z=!0):w.samples>0&&Nt.useMultisampledRTT(w)===!1?Y=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?Y=Xt[j]:Y=Xt,it.copy(w.viewport),yt.copy(w.scissor),$=w.scissorTest}else it.copy(ft).multiplyScalar(et).floor(),yt.copy(Ot).multiplyScalar(et).floor(),$=Ht;if(j!==0&&(Y=O),lt.bindFramebuffer(D.FRAMEBUFFER,Y)&&lt.drawBuffers(w,Y),lt.viewport(it),lt.scissor(yt),lt.setScissorTest($),Z){let At=It.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,j)}else if(Ct){let At=B;for(let Lt=0;Lt<w.textures.length;Lt++){let Xt=It.get(w.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,Xt.__webglTexture,j,At)}}else if(w!==null&&j!==0){let At=It.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,j)}V=-1};function od(w){let B=It.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Et.textureFormatReadable(w.format),B.__typeReadable=Et.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,j,Y,Z,Ct,kt,At=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&kt!==void 0&&(Lt=Lt[kt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){lt.bindFramebuffer(D.FRAMEBUFFER,Lt);try{let Xt=w.textures[At],ee=Xt.format,ue=Xt.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At);let Vt=od(Xt);if(Vt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&j>=0&&j<=w.height-Z&&D.readPixels(B,j,Y,Z,Mt.convert(ee),Mt.convert(ue),Ct)}finally{let Xt=tt!==null?It.get(tt).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,B,j,Y,Z,Ct,kt,At=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&kt!==void 0&&(Lt=Lt[kt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(B>=0&&B<=w.width-Y&&j>=0&&j<=w.height-Z){lt.bindFramebuffer(D.FRAMEBUFFER,Lt);let Xt=w.textures[At],ee=Xt.format,ue=Xt.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At);let Vt=od(Xt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,de),D.bufferData(D.PIXEL_PACK_BUFFER,Ct.byteLength,D.STREAM_READ),D.readPixels(B,j,Y,Z,Mt.convert(ee),Mt.convert(ue),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Oe=tt!==null?It.get(tt).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,Oe);let Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Af(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,de),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ct),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(de),D.deleteSync(Te),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,j=0){let Y=Math.pow(2,-j),Z=Math.floor(w.image.width*Y),Ct=Math.floor(w.image.height*Y),kt=B!==null?B.x:0,At=B!==null?B.y:0;Nt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,kt,At,Z,Ct),lt.unbindTexture()},this.copyTextureToTexture=function(w,B,j=null,Y=null,Z=0,Ct=0){let kt,At,Lt,Xt,ee,ue,Vt,de,Oe,Te=w.isCompressedTexture?w.mipmaps[Ct]:w.image;if(j!==null)kt=j.max.x-j.min.x,At=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Xt=j.min.x,ee=j.min.y,ue=j.isBox3?j.min.z:0;else{let pe=Math.pow(2,-Z);kt=Math.floor(Te.width*pe),At=Math.floor(Te.height*pe),w.isDataArrayTexture?Lt=Te.depth:w.isData3DTexture?Lt=Math.floor(Te.depth*pe):Lt=1,Xt=0,ee=0,ue=0}Y!==null?(Vt=Y.x,de=Y.y,Oe=Y.z):(Vt=0,de=0,Oe=0);let Ee=Mt.convert(B.format),rn=Mt.convert(B.type),Gt;B.isData3DTexture?(Nt.setTexture3D(B,0),Gt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Nt.setTexture2DArray(B,0),Gt=D.TEXTURE_2D_ARRAY):(Nt.setTexture2D(B,0),Gt=D.TEXTURE_2D),lt.activeTexture(D.TEXTURE0),lt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),lt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),lt.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let fn=lt.getParameter(D.UNPACK_ROW_LENGTH),ye=lt.getParameter(D.UNPACK_IMAGE_HEIGHT),ts=lt.getParameter(D.UNPACK_SKIP_PIXELS),on=lt.getParameter(D.UNPACK_SKIP_ROWS),ya=lt.getParameter(D.UNPACK_SKIP_IMAGES);lt.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),lt.pixelStorei(D.UNPACK_SKIP_ROWS,ee),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,ue);let zi=w.isDataArrayTexture||w.isData3DTexture,es=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let pe=It.get(w),Qe=It.get(B),Hn=It.get(pe.__renderTarget),ze=It.get(Qe.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Hn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let $e=0;$e<Lt;$e++)zi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(w).__webglTexture,Z,ue+$e),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(B).__webglTexture,Ct,Oe+$e)),D.blitFramebuffer(Xt,ee,Xt+kt,ee+At,Vt,de,Vt+kt,de+At,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||It.has(w)){let pe=It.get(w),Qe=It.get(B);lt.bindFramebuffer(D.READ_FRAMEBUFFER,z),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Hn=0;Hn<Lt;Hn++)zi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.__webglTexture,Z,ue+Hn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pe.__webglTexture,Z),es?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,Ct,Oe+Hn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,Ct),Z!==0?D.blitFramebuffer(Xt,ee,Xt+kt,ee+At,Vt,de,Vt+kt,de+At,D.COLOR_BUFFER_BIT,D.NEAREST):es?D.copyTexSubImage3D(Gt,Ct,Vt,de,Oe+Hn,Xt,ee,kt,At):D.copyTexSubImage2D(Gt,Ct,Vt,de,Xt,ee,kt,At);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else es?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Gt,Ct,Vt,de,Oe,kt,At,Lt,Ee,rn,Te.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Gt,Ct,Vt,de,Oe,kt,At,Lt,Ee,Te.data):D.texSubImage3D(Gt,Ct,Vt,de,Oe,kt,At,Lt,Ee,rn,Te):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ct,Vt,de,kt,At,Ee,rn,Te.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ct,Vt,de,Te.width,Te.height,Ee,Te.data):D.texSubImage2D(D.TEXTURE_2D,Ct,Vt,de,kt,At,Ee,rn,Te);lt.pixelStorei(D.UNPACK_ROW_LENGTH,fn),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,ts),lt.pixelStorei(D.UNPACK_SKIP_ROWS,on),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,ya),Ct===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(Gt),lt.unbindTexture()},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&Nt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Nt.setTextureCube(w,0):w.isData3DTexture?Nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Nt.setTexture2DArray(w,0):Nt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){X=0,G=0,tt=null,lt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Av=new fs(-1,1,1,-1,0,1),Iu=class extends se{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},Rv=new Iu,Xi=class{constructor(t){this._mesh=new oe(Rv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Av)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Cl=class extends Tn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fn.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Xi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $o=class extends Tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zl=class extends Tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Pl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cl(mr),this.copyPass.material.blending=Ke,this.timer=new ps}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$o!==void 0&&(o instanceof $o?n=!0:o instanceof zl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Il=class extends Tn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Jo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new te},cameraProjectionMatrixInverse:{value:new te},cameraWorldMatrix:{value:new te},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new A(-1,-1,-1)},sceneBoxMax:{value:new A(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},jo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ll={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function m0(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Cv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new A(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new qn(s,t,t);return r.wrapS=Rn,r.wrapT=Rn,r.needsUpdate=!0,r}function Cv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Ko={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Lu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraProjectionMatrixInverse:{value:new te},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Lu(i,t,e){let n=zv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function zv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new A(Math.cos(r),Math.sin(r),o))}return n}var Dl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,p=c-u,f=l-u,m=t-p,y=e-f,g,d;m>y?(g=1,d=0):(g=0,d=1);let x=m-g+h,_=y-d+h,M=m-1+2*h,S=y-1+2*h,b=c&255,v=l&255,E=this.perm[b+this.perm[v]]%12,C=this.perm[b+g+this.perm[v+d]]%12,R=this.perm[b+1+this.perm[v+1]]%12,I=.5-m*m-y*y;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[E],m,y));let L=.5-x*x-_*_;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[C],x,_));let O=.5-M*M-S*S;return O<0?r=0:(O*=O,r=O*O*this._dot(this.grad3[R],M,S)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),p=Math.floor(n+l),f=1/6,m=(h+u+p)*f,y=h-m,g=u-m,d=p-m,x=t-y,_=e-g,M=n-d,S,b,v,E,C,R;x>=_?_>=M?(S=1,b=0,v=0,E=1,C=1,R=0):x>=M?(S=1,b=0,v=0,E=1,C=0,R=1):(S=0,b=0,v=1,E=1,C=0,R=1):_<M?(S=0,b=0,v=1,E=0,C=1,R=1):x<M?(S=0,b=1,v=0,E=0,C=1,R=1):(S=0,b=1,v=0,E=1,C=1,R=0);let I=x-S+f,L=_-b+f,O=M-v+f,z=x-E+2*f,H=_-C+2*f,X=M-R+2*f,G=x-1+3*f,tt=_-1+3*f,V=M-1+3*f,J=h&255,it=u&255,yt=p&255,$=this.perm[J+this.perm[it+this.perm[yt]]]%12,N=this.perm[J+S+this.perm[it+b+this.perm[yt+v]]]%12,k=this.perm[J+E+this.perm[it+C+this.perm[yt+R]]]%12,K=this.perm[J+1+this.perm[it+1+this.perm[yt+1]]]%12,ht=.6-x*x-_*_-M*M;ht<0?s=0:(ht*=ht,s=ht*ht*this._dot3(this.grad3[$],x,_,M));let et=.6-I*I-L*L-O*O;et<0?r=0:(et*=et,r=et*et*this._dot3(this.grad3[N],I,L,O));let vt=.6-z*z-H*H-X*X;vt<0?o=0:(vt*=vt,o=vt*vt*this._dot3(this.grad3[k],z,H,X));let Dt=.6-G*G-tt*tt-V*V;return Dt<0?a=0:(Dt*=Dt,a=Dt*Dt*this._dot3(this.grad3[K],G,tt,V)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,p,f,m,y=(t+e+n+s)*c,g=Math.floor(t+y),d=Math.floor(e+y),x=Math.floor(n+y),_=Math.floor(s+y),M=(g+d+x+_)*l,S=g-M,b=d-M,v=x-M,E=_-M,C=t-S,R=e-b,I=n-v,L=s-E,O=C>R?32:0,z=C>I?16:0,H=R>I?8:0,X=C>L?4:0,G=R>L?2:0,tt=I>L?1:0,V=O+z+H+X+G+tt,J=o[V][0]>=3?1:0,it=o[V][1]>=3?1:0,yt=o[V][2]>=3?1:0,$=o[V][3]>=3?1:0,N=o[V][0]>=2?1:0,k=o[V][1]>=2?1:0,K=o[V][2]>=2?1:0,ht=o[V][3]>=2?1:0,et=o[V][0]>=1?1:0,vt=o[V][1]>=1?1:0,Dt=o[V][2]>=1?1:0,ft=o[V][3]>=1?1:0,Ot=C-J+l,Ht=R-it+l,pt=I-yt+l,Bt=L-$+l,Ft=C-N+2*l,ie=R-k+2*l,$t=I-K+2*l,jt=L-ht+2*l,ne=C-et+3*l,U=R-vt+3*l,ot=I-Dt+3*l,st=L-ft+3*l,D=C-1+4*l,bt=R-1+4*l,Rt=I-1+4*l,Et=L-1+4*l,lt=g&255,Yt=d&255,It=x&255,Nt=_&255,P=a[lt+a[Yt+a[It+a[Nt]]]]%32,T=a[lt+J+a[Yt+it+a[It+yt+a[Nt+$]]]]%32,W=a[lt+N+a[Yt+k+a[It+K+a[Nt+ht]]]]%32,dt=a[lt+et+a[Yt+vt+a[It+Dt+a[Nt+ft]]]]%32,at=a[lt+1+a[Yt+1+a[It+1+a[Nt+1]]]]%32,xt=.6-C*C-R*R-I*I-L*L;xt<0?h=0:(xt*=xt,h=xt*xt*this._dot4(r[P],C,R,I,L));let mt=.6-Ot*Ot-Ht*Ht-pt*pt-Bt*Bt;mt<0?u=0:(mt*=mt,u=mt*mt*this._dot4(r[T],Ot,Ht,pt,Bt));let Q=.6-Ft*Ft-ie*ie-$t*$t-jt*jt;Q<0?p=0:(Q*=Q,p=Q*Q*this._dot4(r[W],Ft,ie,$t,jt));let rt=.6-ne*ne-U*U-ot*ot-st*st;rt<0?f=0:(rt*=rt,f=rt*rt*this._dot4(r[dt],ne,U,ot,st));let _t=.6-D*D-bt*bt-Rt*Rt-Et*Et;return _t<0?m=0:(_t*=_t,m=_t*_t*this._dot4(r[at],D,bt,Rt,Et)),27*(h+u+p+f+m)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Qo=class i extends Tn{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=m0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new He(this.width,this.height,{type:We,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ue({defines:Object.assign({},Jo.defines),uniforms:Fn.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,blending:Ke,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new bo,this.normalMaterial.blending=Ke,this.pdMaterial=new Ue({defines:Object.assign({},Ko.defines),uniforms:Fn.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ue({defines:Object.assign({},jo.defines),uniforms:Fn.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,blending:Ke}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ue({uniforms:Fn.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zo,blendDst:gs,blendEquation:In,blendSrcAlpha:Co,blendDstAlpha:gs,blendEquationAlpha:In}),this.blendMaterial=new Ue({uniforms:Fn.clone(Ll.uniforms),vertexShader:Ll.vertexShader,fragmentShader:Ll.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fc,blendSrc:zo,blendDst:gs,blendEquation:In,blendSrcAlpha:Co,blendDstAlpha:gs,blendEquationAlpha:In}),this._fsQuad=new Xi(null),this._originalClearColor=new St,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Yn;s.format=Jn,s.type=bi,this.normalRenderTarget=new He(this.width,this.height,{minFilter:Ne,magFilter:Ne,type:We,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Lu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Dl,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new qn(s,t,t,yn,hn);return r.wrapS=Rn,r.wrapT=Rn,r.needsUpdate=!0,r}};Qo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Fl=class extends Tn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fn.clone(ta.uniforms),this.material=new cr({name:ta.name,uniforms:this.uniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._fsQuad=new Xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===No?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Du=class extends Qo{_overrideVisibility(){super._overrideVisibility();let t=this._visibilityCache;this.scene.traverse(e=>{e.userData.noAO&&e.visible&&(e.visible=!1,t.push(e))})}},Nl=class{constructor(t,e,n,{quality:s="high"}={}){this.renderer=t,this.scene=e,this.camera=n,this.quality=s,t.outputColorSpace=tn,t.toneMapping=xs,t.shadowMap.enabled=!0,t.shadowMap.type=ms,this.composer=null,this.ao=null,this._size=new ut,this.setQuality(s)}setQuality(t){if(this.quality=t,t==="high"&&!this.composer)try{this._build()}catch(e){console.warn("post-processing unavailable",e),this.composer=null,this.quality="low"}}_build(){let t=this.renderer,e=t.getDrawingBufferSize(this._size),n=new He(e.x,e.y,{type:We,samples:4}),s=new Pl(t,n);s.setPixelRatio(1),s.setSize(e.x,e.y),s.addPass(new Il(this.scene,this.camera));let r=new Du(this.scene,this.camera,e.x,e.y);r.blendIntensity=.9,r.updateGtaoMaterial({radius:.34,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:12,distanceFallOff:1,screenSpaceRadius:!1}),r.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:2,rings:2,samples:12}),s.addPass(r),s.addPass(new Fl),this.composer=s,this.ao=r}resize(){if(!this.composer)return;let t=this.renderer.getDrawingBufferSize(this._size);this.composer.setSize(t.x,t.y)}render(){this.quality==="high"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}};function g0(i,t,e,{hide:n=[],near:s=.2,far:r=6e3,size:o=256,passes:a=2}={}){let c=n.map(g=>g.visible);n.forEach(g=>{g.visible=!1});let l=t.environment,h=t.fog;t.fog=null;let u=new _s(o,{type:We,generateMipmaps:!1}),p=new Vi(s,r,u);p.position.copy(e);let f=new fr(i),m=i.toneMapping;i.toneMapping=Ln;let y=null;for(let g=0;g<a;g++){p.update(i,t);let d=f.fromCubemap(u.texture).texture;y&&y.dispose(),y=d,t.environment=y}return i.toneMapping=m,t.environment=l,t.fog=h,n.forEach((g,d)=>{g.visible=c[d]}),u.dispose(),f.dispose(),y}var Wt=(i,t,e)=>i<t?t:i>e?e:i;var wi=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var gr=(i,t)=>1-Math.exp(-i/Math.max(1e-4,t));function Le(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ve(i=1){let t=Le(i),e=new Uint8Array(256);for(let a=0;a<256;a++)e[a]=a;for(let a=255;a>0;a--){let c=Math.floor(t()*(a+1)),l=e[a];e[a]=e[c],e[c]=l}let n=new Uint8Array(512);for(let a=0;a<512;a++)n[a]=e[a&255];let s=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],r=.5*(Math.sqrt(3)-1),o=(3-Math.sqrt(3))/6;return function(c,l){let h=(c+l)*r,u=Math.floor(c+h),p=Math.floor(l+h),f=(u+p)*o,m=c-(u-f),y=l-(p-f),g=m>y?1:0,d=m>y?0:1,x=m-g+o,_=y-d+o,M=m-1+2*o,S=y-1+2*o,b=u&255,v=p&255,E=0,C=0,R=0,I=.5-m*m-y*y;if(I>0){let z=s[n[b+n[v]]&7];I*=I,E=I*I*(z[0]*m+z[1]*y)}let L=.5-x*x-_*_;if(L>0){let z=s[n[b+g+n[v+d]]&7];L*=L,C=L*L*(z[0]*x+z[1]*_)}let O=.5-M*M-S*S;if(O>0){let z=s[n[b+1+n[v+1]]&7];O*=O,R=O*O*(z[0]*M+z[1]*S)}return 70*(E+C+R)}}function xr(i,t,e,n=4,s=2,r=.5){let o=1,a=1,c=0,l=0;for(let h=0;h<n;h++)c+=o*i(t*a,e*a),l+=o,o*=r,a*=s;return c/l}function ea(i){let t=Math.max(0,Math.floor(i)),e=Math.floor(t/60);return`${String(e).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function x0(i=7){let t=Le(i),e=-11,n=11,s=10,r=[0,1.45,2.95,4.6,6.05,7.6,9.4],o=r.length-1,a=(n-e)/s,c=[];for(let x=0;x<=o;x++){let _=[];for(let M=0;M<=s;M++){let S=e+M*a,b=r[x],v=M===0||M===s,E=x===0||x===o;v||(S+=(t()-.5)*.9),!E&&x!==3&&(b+=(t()-.5)*.5);let C=x===0?0:t()<.3?.02:t()*.3;x===1&&(C*=.5),C+=Math.max(0,b-4.6)*.16,_.push({x:S,y:b,z:C})}c.push(_)}let l=[],h=[0,0,0,1,1,2,3];for(let x=0;x<o;x++)for(let _=0;_<s;_++){let M=c[x][_],S=c[x][_+1],b=c[x+1][_],v=c[x+1][_+1],E=(_+x)%2===0?[[M,S,v],[M,v,b]]:[[M,S,b],[S,v,b]];for(let C of E){let[R,I,L]=C,O=I.x-R.x,z=I.y-R.y,H=I.z-R.z,X=L.x-R.x,G=L.y-R.y,tt=L.z-R.z,V=z*tt-H*G,J=H*X-O*tt,it=O*G-z*X,yt=Math.hypot(V,J,it)||1;V/=yt,J/=yt,it/=yt,it<0&&(V=-V,J=-J,it=-it),l.push({p:R,q:I,r:L,n:{x:V,y:J,z:it},d:V*R.x+J*R.y+it*R.z,tone:h[Math.floor(t()*h.length)],i:_,j:x})}}let u=(x,_)=>{let M=Wt(Math.floor((x-e)/a),0,s-1),S=0;for(;S<o-1&&_>r[S+1];)S++;return[M,S]},p=(x,_,M)=>{let{p:S,q:b,r:v}=x,E=(_-b.x)*(S.y-b.y)-(S.x-b.x)*(M-b.y),C=(_-v.x)*(b.y-v.y)-(b.x-v.x)*(M-v.y),R=(_-S.x)*(v.y-S.y)-(v.x-S.x)*(M-S.y),I=E<-1e-9||C<-1e-9||R<-1e-9,L=E>1e-9||C>1e-9||R>1e-9;return!(I&&L)},f=new Map;for(let x of l){let _=x.j*100+x.i;f.has(_)||f.set(_,[]),f.get(_).push(x)}function m(x,_){x=Wt(x,e+1e-4,n-1e-4),_=Wt(_,1e-4,r[o]-1e-4);let[M,S]=u(x,_);for(let b=0;b<=1;b++)for(let v of b===0?[0]:[-1,1])for(let E of[0,-1,1]){let C=f.get((S+v)*100+(M+E));if(C){for(let R of C)if(p(R,x,_))return R}}return f.get(S*100+M)[0]}let y=r[o];function g(x,_){if(_>y)return(y-4.6)*.16;let M=m(x,_);return(M.d-M.n.x*x-M.n.y*_)/M.n.z}function d(x,_){return m(x,_).n}return{kind:"gym",z:g,normal:d,tris:l,bounds:{x0:e,x1:n,y0:0,y1:r[o]},top:r[o]}}function y0(i=31){let t=Ve(i),e=Ve(i+11),n=Ve(i+23),s={x0:-3.2,x1:15,y0:0,y1:13.5},r={x0:-7.5,x1:23,y0:-1.2,y1:15.5},o=2.3,a=3.1,c=new Map,l=(f,m)=>{let y=f*4099+m,g=c.get(y);if(!g){let d=Le((f*73856093^m*19349663^i*83492791)>>>0);d(),g={x:(f+.2+.6*d())*o,y:(m+.2+.6*d())*a,a:(d()-.5)*.2,bx:(d()-.5)*.1,by:(d()-.5)*.07},c.set(y,g)}return g};function h(f,m){let y=f+.28*e(f/2.1,m/2.6),g=m+.3*e(f/2.4+7,m/2.2),d=Math.floor(y/o),x=Math.floor(g/a),_=1e9,M=1e9,S=null,b=null;for(let I=x-1;I<=x+1;I++)for(let L=d-1;L<=d+1;L++){let O=l(L,I),z=Math.hypot((y-O.x)*1.25,g-O.y);z<_?(M=_,b=S,_=z,S=O):z<M&&(M=z,b=O)}let v=I=>I.a+I.bx*(f-I.x)+I.by*(m-I.y),E=M-_,C=Wt(E/.22,0,1),R=.5+.5*C*C*(3-2*C);return{h:v(S)*R+v(b)*(1-R),edge:Wt(E/.09,0,1)}}function u(f,m){let y=0;f<-3&&(y-=(-3-f)**2*.9+(-3-f)*.3),m>13.2&&(y-=(m-13.2)**2*1.4);let g=.42*xr(t,f/7,m/7,3),d=h(f,m),x=-.022*(1-d.edge)**2,_=.018*n(f/.5,m/.55)+.008*n(f/.17,m/.19),M=-.085*m;return g+d.h+x+_+M+y}function p(f,m){let g=(u(f+.04,m)-u(f-.04,m))/.08,d=(u(f,m+.04)-u(f,m-.04))/(2*.04),x=Math.hypot(g,d,1);return{x:-g/x,y:-d/x,z:1/x}}return{kind:"crag",z:u,normal:p,bounds:s,mesh:r,top:s.y1,joint:(f,m)=>h(f,m).edge}}var Ai={ochre:"#d6a43e",terracotta:"#d47b42",coral:"#c9705c",mineral:"#6f92bd",moss:"#7d8f4c",chalk:"#e9e4da"},v0=[{id:"gym",name:"The Gym",sub:"Indoor \xB7 morning light"},{id:"crag",name:"Lakeside",sub:"Outdoor \xB7 granite slab"}],Pv={jug:0,edge:0,crimp:0,sloper:0,pinch:0,pocket:0},qi=i=>({...Pv,...i}),ci=[{id:"1-1",pump:.8,loc:"gym",name:"First Light",grade:"5.6",color:"ochre",seed:1101,x:-7.2,top:5.9,stepMin:.32,stepMax:.5,lateral:.3,wander:.25,wanderFreq:.7,footGap:1.3,holds:qi({jug:1}),extras:4,tutorial:!0},{id:"1-2",pump:1.1,loc:"gym",name:"Settle",grade:"5.8",color:"mineral",seed:1207,x:-3.2,top:8.1,stepMin:.36,stepMax:.56,lateral:.35,wander:.35,wanderFreq:.55,footGap:1.35,holds:qi({jug:.55,edge:.35,pinch:.1}),extras:5},{id:"1-3",pump:1.3,loc:"gym",name:"Quiet Hands",grade:"5.9",color:"terracotta",seed:1319,x:.8,top:8.3,stepMin:.4,stepMax:.6,lateral:.42,wander:.45,wanderFreq:.5,footGap:1.4,holds:qi({jug:.25,edge:.35,sloper:.2,pinch:.2}),extras:5},{id:"1-4",pump:1.4,loc:"gym",name:"Small Hours",grade:"5.10a",color:"coral",seed:1423,x:4.8,top:8.4,stepMin:.44,stepMax:.64,lateral:.48,wander:.5,wanderFreq:.6,footGap:1.45,holds:qi({jug:.12,edge:.3,crimp:.33,sloper:.15,pocket:.1}),extras:6},{id:"2-1",pump:1.1,loc:"crag",name:"Lakeside",grade:"5.8",color:"ochre",seed:2111,x:.4,top:9.6,stepMin:.36,stepMax:.56,lateral:.38,wander:.4,wanderFreq:.45,footGap:1.35,holds:qi({jug:.45,edge:.4,sloper:.15}),extras:6},{id:"2-2",pump:1.3,loc:"crag",name:"Long Shadow",grade:"5.9",color:"ochre",seed:2203,x:4.4,top:10.2,stepMin:.4,stepMax:.6,lateral:.45,wander:.55,wanderFreq:.4,footGap:1.4,holds:qi({jug:.2,edge:.35,sloper:.3,pinch:.15}),extras:6},{id:"2-3",pump:1.42,loc:"crag",name:"Stillwater",grade:"5.10b",color:"ochre",seed:2309,x:8.6,top:10.6,stepMin:.44,stepMax:.64,lateral:.5,wander:.6,wanderFreq:.5,footGap:1.45,holds:qi({jug:.1,edge:.3,crimp:.3,sloper:.15,pocket:.15}),extras:7}],K2={id:"npc",loc:"gym",name:"",grade:"",color:"moss",seed:9101,x:8.7,top:6.6,stepMin:.34,stepMax:.5,lateral:.3,wander:.2,wanderFreq:.6,footGap:1.3,holds:qi({jug:.6,edge:.4}),extras:3},Fu=i=>ci.find(t=>t.id===i),_0=i=>{let t=ci.findIndex(e=>e.id===i);return ci[(t+1)%ci.length]};var Yi={routes:{"1-1":{id:"1-1",holds:[{x:-7.355,y:1.7,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.185,rot:.131,v:774,start:!0},{x:-6.955,y:1.8,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.22,rot:.103,v:973,start:!0},{x:-7.582,y:.42,z:.008,n:{x:0,y:-.0187,z:.9998},type:"foot",size:.075,rot:.192,v:672,startFoot:!0},{x:-7.172,y:.36,z:.01,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.089,rot:.027,v:19,startFoot:!0},{x:-7.233,y:2.295,z:.025,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.196,rot:-.094,v:954},{x:-7.033,y:1.056,z:.032,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.072,rot:-1.323,v:321},{x:-7.792,y:1.1,z:.027,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.085,rot:.201,v:491},{x:-6.839,y:2.759,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.182,rot:-.183,v:539},{x:-7.144,y:1.555,z:.039,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.065,rot:1.105,v:610},{x:-7.59,y:1.583,z:.036,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.067,rot:-.745,v:745},{x:-7.05,y:3.203,z:.05,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.213,rot:.121,v:747},{x:-7.314,y:3.541,z:.077,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.187,rot:.14,v:223},{x:-7.62,y:2.027,z:.028,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.085,rot:.93,v:385},{x:-6.857,y:2.029,z:.032,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.079,rot:.655,v:490},{x:-7.11,y:3.931,z:.062,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.204,rot:-.244,v:313},{x:-7.237,y:4.308,z:.063,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.197,rot:-.069,v:309},{x:-7.446,y:2.995,z:.034,n:{x:.0027,y:-.0796,z:.9968},type:"foot",size:.069,rot:.579,v:160},{x:-6.892,y:4.795,z:.101,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.193,rot:-.06,v:473},{x:-7.313,y:5.267,z:.307,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.189,rot:-.228,v:969},{x:-7.012,y:5.614,z:.408,n:{x:-.038,y:-.1732,z:.9842},type:"jug",size:.196,rot:.189,v:90},{x:-7.188,y:5.9,z:.452,n:{x:-.038,y:-.1732,z:.9842},type:"top",size:.256,rot:-.101,v:647,finish:!0},{x:-6.702,y:4.256,z:.023,n:{x:.0762,y:.0237,z:.9968},type:"foot",size:.066,rot:1.164,v:255,extra:!0},{x:-7.242,y:2.744,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.192,rot:.178,v:793,extra:!0},{x:-6.772,y:.692,z:.022,n:{x:.0055,y:-.0341,z:.9994},type:"jug",size:.202,rot:-.215,v:735,extra:!0},{x:-7.863,y:.621,z:.012,n:{x:0,y:-.0187,z:.9998},type:"jug",size:.181,rot:.128,v:731,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LH",11],["RF",1],["LF",12],["RF",13],["RH",14],["LF",4],["RF",7],["LH",15],["LF",16],["RH",17],["RF",10],["LF",11],["LH",18],["RF",14],["RH",19],["LF",15],["LH",20],["RH",20]],start:{LH:0,RH:1,LF:2,RF:3},top:20,seed:1101},"1-2":{id:"1-2",holds:[{x:-3.053,y:1.7,z:.069,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.175,rot:-.134,v:728,start:!0},{x:-2.653,y:1.8,z:.078,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.191,rot:.185,v:285,start:!0},{x:-3.183,y:.42,z:.009,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.083,rot:-1.481,v:284,startFoot:!0},{x:-2.773,y:.36,z:.008,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.065,rot:.14,v:782,startFoot:!0},{x:-3.081,y:2.352,z:.132,n:{x:-.0991,y:-.0144,z:.995},type:"jug",size:.19,rot:.195,v:77},{x:-2.794,y:1.055,z:.013,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.069,rot:.219,v:307},{x:-3.31,y:1.091,z:.02,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.071,rot:-1.37,v:745},{x:-2.706,y:2.886,z:.177,n:{x:-.0991,y:-.0144,z:.995},type:"pinch",size:.136,rot:-.248,v:734},{x:-2.506,y:1.628,z:.055,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.065,rot:.296,v:735},{x:-3.385,y:1.601,z:.059,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.088,rot:.7,v:620},{x:-3.117,y:3.444,z:.151,n:{x:-.0969,y:-.0314,z:.9948},type:"edge",size:.158,rot:.232,v:527},{x:-3.22,y:2.158,z:.115,n:{x:-.0991,y:-.0144,z:.995},type:"foot",size:.081,rot:.765,v:264},{x:-2.356,y:2.151,z:.121,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.076,rot:.196,v:712},{x:-2.833,y:3.93,z:.165,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.198,rot:-.203,v:623},{x:-2.417,y:2.689,z:.191,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.066,rot:.855,v:379},{x:-3.211,y:4.329,z:.124,n:{x:-.0555,y:.0497,z:.9972},type:"edge",size:.177,rot:-.096,v:93},{x:-3.411,y:3.013,z:.109,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.086,rot:-.95,v:166},{x:-3.053,y:4.857,z:.152,n:{x:-.0551,y:-.1268,z:.9904},type:"jug",size:.186,rot:-.212,v:165},{x:-2.711,y:3.567,z:.19,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.089,rot:.502,v:410},{x:-3.517,y:3.62,z:.118,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.081,rot:-1.015,v:48},{x:-3.517,y:5.413,z:.247,n:{x:.0344,y:-.3202,z:.9467},type:"jug",size:.181,rot:.225,v:346},{x:-3.724,y:4.123,z:.106,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.075,rot:-.099,v:608},{x:-3.234,y:5.894,z:.399,n:{x:.0344,y:-.3202,z:.9467},type:"edge",size:.166,rot:-.421,v:843},{x:-3.91,y:4.712,z:.086,n:{x:-.0551,y:-.1268,z:.9904},type:"foot",size:.071,rot:.691,v:120},{x:-3.471,y:6.415,z:.49,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.211,rot:-.213,v:27},{x:-3.931,y:5.183,z:.184,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.071,rot:.004,v:571},{x:-3.325,y:6.803,z:.543,n:{x:.0373,y:-.1504,z:.9879},type:"edge",size:.168,rot:.164,v:368},{x:-3.198,y:5.529,z:.275,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.076,rot:-.679,v:691},{x:-3.945,y:5.706,z:.361,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.072,rot:.729,v:201},{x:-3.654,y:7.362,z:.628,n:{x:.0718,y:-.1007,z:.9923},type:"edge",size:.165,rot:.327,v:889},{x:-4.05,y:6.103,z:.464,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.089,rot:-.324,v:562},{x:-3.431,y:7.752,z:.668,n:{x:.0549,y:-.2497,z:.9668},type:"jug",size:.179,rot:.177,v:35},{x:-4.055,y:6.655,z:.548,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.073,rot:1.352,v:345},{x:-3.541,y:8.1,z:.764,n:{x:.0549,y:-.2497,z:.9668},type:"top",size:.243,rot:.091,v:924,finish:!0},{x:-2.781,y:2.163,z:.126,n:{x:.0087,y:-.1276,z:.9918},type:"edge",size:.169,rot:-.101,v:664,extra:!0},{x:-3.073,y:2.83,z:.14,n:{x:-.0991,y:-.0144,z:.995},type:"edge",size:.152,rot:-.251,v:177,extra:!0},{x:-2.8,y:5.351,z:.23,n:{x:-.0551,y:-.1268,z:.9904},type:"pinch",size:.147,rot:.123,v:289,extra:!0},{x:-4.087,y:7.069,z:.613,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.216,rot:-.072,v:505,extra:!0},{x:-2.473,y:3.985,z:.182,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.18,rot:.086,v:656,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",11],["RF",1],["RF",12],["RH",13],["RF",14],["LF",4],["LH",15],["LF",16],["RF",7],["RH",17],["RF",18],["LF",19],["LH",20],["RF",13],["LF",21],["RH",22],["RF",15],["LF",23],["LH",24],["RF",17],["LF",25],["RH",26],["RF",27],["LF",28],["LH",29],["RF",22],["LF",30],["RH",31],["RF",24],["LF",32],["LH",33],["RH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:1207},"1-3":{id:"1-3",holds:[{x:.182,y:1.7,z:.028,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.206,rot:-.007,v:772,start:!0},{x:.582,y:1.8,z:.061,n:{x:-.0413,y:-.1284,z:.9909},type:"jug",size:.178,rot:.078,v:324,start:!0},{x:.158,y:.42,z:.003,n:{x:0,y:-.0063,z:1},type:"foot",size:.073,rot:-1.135,v:435,startFoot:!0},{x:.568,y:.36,z:.002,n:{x:0,y:-.0063,z:1},type:"foot",size:.077,rot:.181,v:413,startFoot:!0},{x:.305,y:2.279,z:.043,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.187,rot:.044,v:530},{x:.639,y:1.053,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.078,rot:-.161,v:741},{x:-.228,y:1.085,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.066,rot:.748,v:987},{x:.727,y:2.859,z:.096,n:{x:-.1273,y:.0015,z:.9919},type:"pinch",size:.157,rot:-.541,v:847},{x:.592,y:1.543,z:.029,n:{x:-.0386,y:-.057,z:.9976},type:"foot",size:.072,rot:.135,v:780},{x:-.193,y:1.545,z:.01,n:{x:9e-4,y:-.0075,z:1},type:"foot",size:.065,rot:-1.067,v:555},{x:.476,y:3.377,z:.103,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.198,rot:-.085,v:5},{x:.472,y:3.787,z:.17,n:{x:-.1361,y:-.162,z:.9774},type:"edge",size:.14,rot:-.388,v:251},{x:.715,y:2.499,z:.095,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.078,rot:-.74,v:505},{x:.499,y:4.221,z:.195,n:{x:.0333,y:.1253,z:.9916},type:"pinch",size:.127,rot:-.321,v:290},{x:.192,y:2.966,z:.027,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.089,rot:-.26,v:642},{x:1.013,y:4.73,z:.144,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.242,rot:.003,v:254},{x:.802,y:5.32,z:.214,n:{x:-.0088,y:-.034,z:.9994},type:"jug",size:.209,rot:.239,v:736},{x:1.194,y:4.014,z:.198,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.071,rot:1.266,v:820},{x:.972,y:5.72,z:.229,n:{x:-.0088,y:-.034,z:.9994},type:"sloper",size:.202,rot:.261,v:349},{x:1.356,y:4.593,z:.119,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.089,rot:1.259,v:757},{x:.998,y:6.173,z:.284,n:{x:.0041,y:-.2141,z:.9768},type:"edge",size:.149,rot:.66,v:250},{x:.622,y:4.914,z:.178,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.084,rot:.583,v:738},{x:1.411,y:6.63,z:.382,n:{x:.0077,y:-.2091,z:.9779},type:"jug",size:.173,rot:-.184,v:408},{x:1.572,y:5.278,z:.186,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.087,rot:.344,v:324},{x:1.063,y:7.224,z:.512,n:{x:.0077,y:-.2091,z:.9779},type:"jug",size:.179,rot:-.151,v:885},{x:1.51,y:5.902,z:.24,n:{x:-.0088,y:-.034,z:.9994},type:"foot",size:.077,rot:-.505,v:876},{x:1.109,y:7.774,z:.618,n:{x:.0069,y:-.1463,z:.9892},type:"edge",size:.159,rot:-.364,v:299},{x:1.577,y:6.457,z:.344,n:{x:.0077,y:-.2091,z:.9779},type:"foot",size:.082,rot:-.735,v:175},{x:.683,y:6.52,z:.362,n:{x:.0041,y:-.2141,z:.9768},type:"foot",size:.089,rot:.303,v:116},{x:1.19,y:8.3,z:.695,n:{x:.0069,y:-.1463,z:.9892},type:"top",size:.27,rot:-.238,v:755,finish:!0},{x:.874,y:3.219,z:.132,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.201,rot:-.157,v:629,extra:!0},{x:1.736,y:7.404,z:.545,n:{x:.0077,y:-.2091,z:.9779},type:"sloper",size:.253,rot:-.488,v:601,extra:!0},{x:1.831,y:5.558,z:.208,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.235,rot:-.093,v:272,extra:!0},{x:-.039,y:2.542,z:.031,n:{x:.1043,y:-.0127,z:.9945},type:"jug",size:.212,rot:-.096,v:530,extra:!0},{x:.61,y:6.896,z:.444,n:{x:.0041,y:-.2141,z:.9768},type:"jug",size:.173,rot:.009,v:343,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",0],["RH",11],["LF",4],["RF",12],["LH",13],["LF",14],["RF",7],["RH",15],["RF",10],["LF",10],["LH",16],["LF",11],["RF",17],["RH",18],["LF",13],["RF",19],["LH",20],["LF",21],["RH",22],["RF",23],["LF",16],["LH",24],["RF",25],["LF",18],["RH",26],["LF",20],["RF",27],["LF",28],["LH",29],["RF",22],["RH",29]],start:{LH:0,RH:1,LF:2,RF:3},top:29,seed:1319},"1-4":{id:"1-4",holds:[{x:4.333,y:1.7,z:.143,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.18,rot:-.192,v:356,start:!0},{x:4.733,y:1.8,z:.156,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.195,rot:-.212,v:779,start:!0},{x:4.1,y:.42,z:.034,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.074,rot:-1.057,v:793,startFoot:!0},{x:4.51,y:.36,z:.03,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.087,rot:1.213,v:166,startFoot:!0},{x:4.482,y:2.34,z:.216,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.183,rot:-.041,v:577},{x:4.579,y:1.052,z:.086,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.079,rot:-1.432,v:150},{x:4.095,y:1.071,z:.088,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.071,rot:-.096,v:902},{x:4.841,y:2.923,z:.263,n:{x:.1429,y:-.0991,z:.9848},type:"edge",size:.146,rot:.031,v:399},{x:4.655,y:1.579,z:.131,n:{x:-.0079,y:-.1211,z:.9926},type:"foot",size:.079,rot:-.092,v:244},{x:4.024,y:1.631,z:.132,n:{x:-.0079,y:-.1211,z:.9926},type:"foot",size:.088,rot:-.413,v:326},{x:4.764,y:3.395,z:.274,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.16,rot:.384,v:260},{x:4.016,y:2.21,z:.201,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.066,rot:-1.423,v:633},{x:4.957,y:2.219,z:.175,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:.201,v:827},{x:5.001,y:3.84,z:.233,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.155,rot:.294,v:887},{x:4.297,y:2.676,z:.253,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.084,rot:1.126,v:355},{x:5.022,y:2.661,z:.21,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.079,rot:-.047,v:21},{x:5.107,y:4.385,z:.209,n:{x:.106,y:-.0193,z:.9942},type:"jug",size:.198,rot:.112,v:717},{x:4.364,y:3.139,z:.286,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.089,rot:-1.099,v:21},{x:5.22,y:4.89,z:.234,n:{x:.1053,y:-.1139,z:.9879},type:"crimp",size:.112,rot:-.361,v:835},{x:5.073,y:3.574,z:.228,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.068,rot:-.896,v:240},{x:4.968,y:5.388,z:.247,n:{x:-.0231,y:-.0037,z:.9997},type:"edge",size:.171,rot:-.603,v:577},{x:5.192,y:5.835,z:.254,n:{x:-.0231,y:-.0037,z:.9997},type:"crimp",size:.119,rot:-.489,v:598},{x:4.773,y:4.516,z:.244,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.082,rot:1.244,v:982},{x:4.971,y:6.431,z:.35,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.106,rot:-.206,v:673},{x:4.662,y:5.13,z:.239,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.088,rot:-.245,v:801},{x:5.169,y:6.902,z:.469,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.116,rot:.515,v:474},{x:5.531,y:5.572,z:.261,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.065,rot:.795,v:121},{x:4.931,y:7.447,z:.611,n:{x:.024,y:-.2393,z:.9707},type:"edge",size:.175,rot:-.309,v:771},{x:4.778,y:6.084,z:.264,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.079,rot:-.056,v:30},{x:5.355,y:6.202,z:.285,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.073,rot:1.192,v:57},{x:4.836,y:8.034,z:.734,n:{x:-.0015,y:-.1793,z:.9838},type:"edge",size:.141,rot:-.386,v:804},{x:4.663,y:6.731,z:.433,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.084,rot:.278,v:755},{x:5.307,y:6.716,z:.419,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.08,rot:-.112,v:573},{x:4.656,y:8.4,z:.8,n:{x:-.0015,y:-.1793,z:.9838},type:"top",size:.261,rot:.12,v:731,finish:!0},{x:5.118,y:1.936,z:.123,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.067,rot:-.716,v:323,extra:!0},{x:5.531,y:3.386,z:.169,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.077,rot:-.39,v:915,extra:!0},{x:5.34,y:3.092,z:.201,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.066,rot:-1.439,v:321,extra:!0},{x:5.96,y:4.699,z:.133,n:{x:.1053,y:-.1139,z:.9879},type:"foot",size:.079,rot:1.119,v:35,extra:!0},{x:5.666,y:7.568,z:.622,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.084,rot:-.51,v:103,extra:!0},{x:4.605,y:3.913,z:.262,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.086,rot:.046,v:177,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["LF",14],["RF",15],["LH",16],["RF",7],["LF",17],["RH",18],["RF",19],["LF",10],["LH",20],["LF",13],["RF",13],["RH",21],["LF",22],["RF",16],["LH",23],["RF",18],["LF",24],["RH",25],["RF",26],["LF",20],["LH",27],["LF",28],["RF",21],["RF",29],["RH",30],["LF",23],["RF",23],["LF",31],["RF",32],["LH",33],["RH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:1524},"2-1":{id:"2-1",holds:[{x:.468,y:1.7,z:-.346,n:{x:-.0217,y:-.2276,z:.9735},type:"jug",size:.201,rot:-.163,v:837,start:!0},{x:.868,y:1.8,z:-.385,n:{x:-.1025,y:-.0421,z:.9938},type:"jug",size:.207,rot:-.239,v:664,start:!0},{x:.579,y:.42,z:-.314,n:{x:.0809,y:.1273,z:.9886},type:"foot",size:.083,rot:.319,v:881,startFoot:!0},{x:.989,y:.36,z:-.233,n:{x:-.1462,y:.2857,z:.9471},type:"foot",size:.085,rot:.013,v:920,startFoot:!0},{x:.382,y:2.305,z:-.367,n:{x:-.5011,y:-.0773,z:.8619},type:"jug",size:.172,rot:-.136,v:85},{x:.984,y:1.048,z:-.372,n:{x:-.2935,y:.106,z:.9501},type:"foot",size:.086,rot:.325,v:274},{x:-.035,y:1.082,z:-.281,n:{x:.1656,y:.0859,z:.9825},type:"foot",size:.077,rot:-1.016,v:858},{x:.672,y:2.861,z:-.388,n:{x:.2012,y:-.0801,z:.9763},type:"jug",size:.173,rot:.248,v:654},{x:.747,y:1.561,z:-.4,n:{x:-.12,y:-.0177,z:.9926},type:"foot",size:.088,rot:1.429,v:93},{x:-.196,y:1.582,z:-.439,n:{x:.2786,y:.0814,z:.9569},type:"foot",size:.088,rot:-1.372,v:665},{x:.281,y:3.411,z:-.279,n:{x:-.6874,y:-.2942,z:.664},type:"sloper",size:.226,rot:-.367,v:77},{x:.546,y:2.107,z:-.325,n:{x:.2909,y:.1459,z:.9456},type:"foot",size:.079,rot:-.936,v:561},{x:-.371,y:2.161,z:-.393,n:{x:-.0336,y:-.0107,z:.9994},type:"foot",size:.068,rot:-.636,v:701},{x:.401,y:3.95,z:-.259,n:{x:-.057,y:.1573,z:.9859},type:"jug",size:.196,rot:-.024,v:294},{x:-.239,y:2.697,z:-.394,n:{x:.1961,y:-.0989,z:.9756},type:"foot",size:.075,rot:-.873,v:638},{x:.16,y:4.321,z:-.228,n:{x:-.1152,y:-.1095,z:.9873},type:"jug",size:.173,rot:-.248,v:804},{x:.035,y:3.247,z:-.373,n:{x:.0922,y:-.0793,z:.9926},type:"foot",size:.068,rot:.213,v:771},{x:.426,y:4.798,z:-.28,n:{x:.2343,y:.2349,z:.9434},type:"edge",size:.142,rot:.092,v:585},{x:.836,y:3.552,z:-.281,n:{x:.1556,y:-.0445,z:.9868},type:"foot",size:.08,rot:1.143,v:910},{x:.069,y:5.218,z:-.371,n:{x:-.0884,y:.4887,z:.868},type:"sloper",size:.253,rot:-.038,v:178},{x:.745,y:4.052,z:-.279,n:{x:-.0372,y:-.0858,z:.9956},type:"foot",size:.073,rot:.392,v:487},{x:.214,y:5.718,z:-.518,n:{x:-.264,y:.084,z:.9609},type:"jug",size:.202,rot:-.069,v:979},{x:.913,y:4.498,z:-.294,n:{x:.1023,y:.1595,z:.9819},type:"foot",size:.084,rot:1.417,v:961},{x:.057,y:6.253,z:-.495,n:{x:-.2195,y:-.1077,z:.9696},type:"jug",size:.212,rot:-.228,v:106},{x:.755,y:5.013,z:-.415,n:{x:.25,y:.2603,z:.9326},type:"foot",size:.078,rot:1.158,v:291},{x:0,y:6.764,z:-.477,n:{x:-.0777,y:-.0036,z:.997},type:"edge",size:.15,rot:.676,v:559},{x:.508,y:5.55,z:-.506,n:{x:.1056,y:-.1036,z:.989},type:"foot",size:.07,rot:-1.281,v:185},{x:-.144,y:7.266,z:-.554,n:{x:.0281,y:.2039,z:.9786},type:"jug",size:.206,rot:.234,v:618},{x:-.157,y:5.889,z:-.505,n:{x:-.1642,y:-.1904,z:.9679},type:"foot",size:.088,rot:.725,v:656},{x:.184,y:7.665,z:-.602,n:{x:-.1734,y:.3793,z:.9089},type:"edge",size:.153,rot:.677,v:506},{x:-.02,y:8.169,z:-.616,n:{x:.0295,y:-.1779,z:.9836},type:"edge",size:.152,rot:.025,v:485},{x:.482,y:6.943,z:-.473,n:{x:.0352,y:.1745,z:.984},type:"foot",size:.066,rot:-.479,v:942},{x:.302,y:8.708,z:-.654,n:{x:.2044,y:.0965,z:.9741},type:"edge",size:.159,rot:-.152,v:263},{x:.64,y:7.428,z:-.538,n:{x:.0196,y:.3823,z:.9238},type:"foot",size:.078,rot:1.305,v:219},{x:.073,y:9.214,z:-.647,n:{x:-.1385,y:.2021,z:.9695},type:"edge",size:.169,rot:.523,v:327},{x:.755,y:7.978,z:-.662,n:{x:-.0709,y:.1771,z:.9816},type:"foot",size:.073,rot:1.448,v:930},{x:.268,y:9.6,z:-.715,n:{x:-.1471,y:-.0394,z:.9883},type:"top",size:.263,rot:-.2,v:683,finish:!0},{x:1.365,y:.683,z:-.204,n:{x:-.1765,y:.1891,z:.966},type:"sloper",size:.204,rot:-.167,v:209,extra:!0},{x:-.141,y:5.548,z:-.512,n:{x:-.1288,y:.2208,z:.9668},type:"foot",size:.08,rot:-1.331,v:475,extra:!0},{x:1.018,y:2.646,z:-.466,n:{x:.102,y:-.1519,z:.9831},type:"foot",size:.087,rot:.665,v:913,extra:!0},{x:-.215,y:9.038,z:-.661,n:{x:-.0733,y:.1298,z:.9888},type:"foot",size:.069,rot:.325,v:431,extra:!0},{x:-.284,y:5.226,z:-.424,n:{x:-.1373,y:.2736,z:.952},type:"edge",size:.164,rot:-.23,v:186,extra:!0},{x:-.515,y:5.722,z:-.512,n:{x:.0917,y:.102,z:.9905},type:"jug",size:.176,rot:-.133,v:786,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",11],["LF",12],["RH",13],["RF",4],["LF",14],["LH",15],["RF",7],["LF",16],["RH",17],["RF",18],["LF",10],["LH",19],["LF",13],["RF",20],["RH",21],["LF",15],["RF",22],["LH",23],["LF",17],["RF",24],["RH",25],["LF",19],["RF",26],["LH",27],["LF",28],["RF",21],["RH",29],["RF",23],["LF",23],["LH",30],["LF",25],["RF",31],["RH",32],["LF",27],["RF",33],["LH",34],["LF",29],["RF",35],["RH",36],["LH",36]],start:{LH:0,RH:1,LF:2,RF:3},top:36,seed:2212},"2-2":{id:"2-2",holds:[{x:3.735,y:1.7,z:.054,n:{x:.0542,y:-.0852,z:.9949},type:"jug",size:.206,rot:-.23,v:489,start:!0},{x:4.135,y:1.8,z:.08,n:{x:-.1586,y:.0076,z:.9873},type:"jug",size:.179,rot:.032,v:535,start:!0},{x:3.64,y:.42,z:.082,n:{x:.1547,y:.3258,z:.9327},type:"foot",size:.075,rot:-.948,v:908,startFoot:!0},{x:4.05,y:.36,z:.009,n:{x:.2487,y:-.1717,z:.9532},type:"foot",size:.084,rot:1.308,v:161,startFoot:!0},{x:4.059,y:2.289,z:.025,n:{x:-.2234,y:.191,z:.9558},type:"jug",size:.184,rot:-.061,v:12},{x:4.321,y:1.054,z:.031,n:{x:-.1539,y:.0549,z:.9866},type:"foot",size:.066,rot:1.106,v:987},{x:3.563,y:1.08,z:.013,n:{x:.0592,y:.1324,z:.9894},type:"foot",size:.087,rot:1.346,v:320},{x:4.214,y:2.845,z:-.03,n:{x:-.0427,y:.0536,z:.9976},type:"pinch",size:.146,rot:-.14,v:358},{x:4.195,y:1.576,z:.055,n:{x:-.0334,y:-.2299,z:.9726},type:"foot",size:.09,rot:-.117,v:822},{x:3.436,y:1.585,z:.017,n:{x:-.0194,y:-.0083,z:.9998},type:"foot",size:.081,rot:-1.051,v:403},{x:4.027,y:3.398,z:-.133,n:{x:-.0209,y:.1976,z:.9801},type:"jug",size:.185,rot:-.054,v:483},{x:3.532,y:2.139,z:-.002,n:{x:-.1193,y:.1419,z:.9827},type:"foot",size:.069,rot:-1.143,v:460},{x:4.435,y:2.129,z:.121,n:{x:-.3833,y:-.1972,z:.9023},type:"foot",size:.075,rot:.856,v:621},{x:4.245,y:3.839,z:-.336,n:{x:.0316,y:.2651,z:.9637},type:"sloper",size:.228,rot:.658,v:511},{x:3.555,y:2.667,z:-.034,n:{x:.0184,y:.1719,z:.9849},type:"foot",size:.078,rot:-.366,v:603},{x:4.24,y:4.24,z:-.486,n:{x:.1828,y:.2984,z:.9368},type:"sloper",size:.228,rot:.418,v:153},{x:3.716,y:3.138,z:-.094,n:{x:-.1321,y:.3386,z:.9316},type:"foot",size:.069,rot:-.492,v:175},{x:4.664,y:4.683,z:-.566,n:{x:-.1316,y:.3575,z:.9246},type:"jug",size:.2,rot:-.003,v:468},{x:4.535,y:3.514,z:-.297,n:{x:.0383,y:.0325,z:.9987},type:"foot",size:.076,rot:.285,v:487},{x:4.443,y:5.257,z:-.638,n:{x:-.0615,y:.2581,z:.9642},type:"pinch",size:.124,rot:.127,v:111},{x:4.83,y:5.784,z:-.687,n:{x:-.0523,y:.0695,z:.9962},type:"edge",size:.161,rot:-.448,v:324},{x:4.816,y:4.476,z:-.484,n:{x:-.0429,y:.0818,z:.9957},type:"foot",size:.067,rot:-.439,v:154},{x:4.443,y:6.338,z:-.671,n:{x:-.1415,y:-.4718,z:.8703},type:"sloper",size:.234,rot:-.263,v:757},{x:4.297,y:4.888,z:-.579,n:{x:.1866,y:.0484,z:.9812},type:"foot",size:.082,rot:-.598,v:814},{x:5.006,y:6.766,z:-.671,n:{x:.091,y:-.2355,z:.9676},type:"sloper",size:.219,rot:.378,v:585},{x:5.046,y:5.355,z:-.586,n:{x:-.2443,y:.0315,z:.9692},type:"foot",size:.088,rot:-.828,v:944},{x:4.728,y:7.259,z:-.574,n:{x:-.0476,y:.0205,z:.9987},type:"sloper",size:.214,rot:.484,v:661},{x:4.36,y:5.912,z:-.675,n:{x:.1173,y:-.1075,z:.9873},type:"foot",size:.078,rot:-.783,v:762},{x:5.356,y:6.05,z:-.67,n:{x:-.4337,y:-.053,z:.8995},type:"foot",size:.067,rot:-.653,v:589},{x:5.004,y:7.795,z:-.523,n:{x:-.1688,y:-.0722,z:.983},type:"pinch",size:.14,rot:.315,v:209},{x:5.247,y:6.551,z:-.679,n:{x:-.2936,y:-.0402,z:.9551},type:"foot",size:.075,rot:-1.423,v:160},{x:4.557,y:8.201,z:-.611,n:{x:-.2321,y:.0926,z:.9683},type:"pinch",size:.152,rot:-.215,v:922},{x:4.231,y:7.025,z:-.615,n:{x:-.0836,y:-.1248,z:.9887},type:"foot",size:.082,rot:.784,v:70},{x:4.879,y:8.662,z:-.62,n:{x:-.1854,y:.0508,z:.9813},type:"sloper",size:.258,rot:-.506,v:597},{x:4.202,y:7.441,z:-.622,n:{x:-.1575,y:.0717,z:.9849},type:"foot",size:.07,rot:1.343,v:379},{x:4.798,y:9.146,z:-.788,n:{x:-.1501,y:.4754,z:.8669},type:"sloper",size:.212,rot:.399,v:54},{x:4.345,y:7.939,z:-.639,n:{x:-.1764,y:.0425,z:.9834},type:"foot",size:.066,rot:1.007,v:390},{x:5.087,y:9.658,z:-.963,n:{x:-.2197,y:.2758,z:.9358},type:"sloper",size:.233,rot:-.232,v:898},{x:4.943,y:8.44,z:-.589,n:{x:-.0851,y:.2383,z:.9674},type:"foot",size:.078,rot:-.13,v:320},{x:4.346,y:8.425,z:-.689,n:{x:-.0829,y:.0965,z:.9919},type:"foot",size:.084,rot:-1.156,v:282},{x:4.781,y:10.2,z:-1.019,n:{x:.7057,y:.0498,z:.7068},type:"top",size:.27,rot:-.158,v:955,finish:!0},{x:3.547,y:3.745,z:-.352,n:{x:-.1615,y:.2715,z:.9488},type:"foot",size:.081,rot:1.442,v:653,extra:!0},{x:3.901,y:4.361,z:-.549,n:{x:.0929,y:.2999,z:.9494},type:"jug",size:.181,rot:-.212,v:895,extra:!0},{x:5.16,y:5.669,z:-.611,n:{x:-.2798,y:.262,z:.9236},type:"pinch",size:.13,rot:.119,v:991,extra:!0},{x:5.364,y:8.522,z:-.639,n:{x:.1838,y:.2233,z:.9573},type:"foot",size:.067,rot:1.402,v:886,extra:!0},{x:3.127,y:.764,z:.052,n:{x:.2934,y:.0831,z:.9524},type:"sloper",size:.236,rot:-.555,v:636,extra:!0},{x:3.949,y:.769,z:-.01,n:{x:-.0606,y:.0366,z:.9975},type:"foot",size:.076,rot:-.843,v:787,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",4],["LF",14],["LH",15],["RF",7],["LF",16],["RH",17],["RF",18],["LF",10],["LH",19],["LF",13],["RF",13],["RH",20],["LF",15],["RF",21],["LH",22],["LF",23],["RF",17],["RH",24],["RF",25],["LF",19],["LH",26],["LF",27],["RF",28],["RH",29],["LF",22],["RF",30],["LH",31],["LF",32],["RF",24],["RH",33],["RF",26],["LF",34],["LH",35],["RF",29],["LF",36],["RH",37],["RF",38],["LF",31],["LF",39],["LH",40],["RH",40]],start:{LH:0,RH:1,LF:2,RF:3},top:40,seed:2203},"2-3":{id:"2-3",holds:[{x:8.78,y:1.7,z:-.472,n:{x:.0573,y:-.1934,z:.9795},type:"jug",size:.211,rot:-.112,v:269,start:!0},{x:9.18,y:1.8,z:-.432,n:{x:-.2844,y:.0988,z:.9536},type:"jug",size:.206,rot:.078,v:528,start:!0},{x:8.4,y:.42,z:-.292,n:{x:-.0536,y:.1358,z:.9893},type:"foot",size:.074,rot:-.014,v:327,startFoot:!0},{x:8.81,y:.36,z:-.339,n:{x:.0673,y:.1914,z:.9792},type:"foot",size:.078,rot:-.263,v:382,startFoot:!0},{x:8.873,y:2.295,z:-.479,n:{x:-.1272,y:.0848,z:.9883},type:"jug",size:.183,rot:-.003,v:927},{x:8.95,y:1.038,z:-.468,n:{x:-.1145,y:.2469,z:.9622},type:"foot",size:.071,rot:-1.211,v:876},{x:8.322,y:1.089,z:-.437,n:{x:.2081,y:.1089,z:.972},type:"foot",size:.075,rot:-.062,v:886},{x:9.124,y:2.892,z:-.401,n:{x:-.3486,y:.1743,z:.9209},type:"edge",size:.163,rot:-.324,v:951},{x:9.075,y:1.555,z:-.456,n:{x:-.28,y:-.0751,z:.9571},type:"foot",size:.073,rot:-.651,v:927},{x:8.332,y:1.572,z:-.43,n:{x:.3284,y:-.0253,z:.9442},type:"foot",size:.084,rot:.641,v:913},{x:8.969,y:3.479,z:-.209,n:{x:-.1566,y:-.1389,z:.9778},type:"edge",size:.154,rot:.517,v:59},{x:8.319,y:2.174,z:-.46,n:{x:.0796,y:.188,z:.9789},type:"foot",size:.08,rot:.626,v:513},{x:9.264,y:2.144,z:-.405,n:{x:-.1329,y:-.1796,z:.9747},type:"foot",size:.067,rot:.985,v:175},{x:9.226,y:3.959,z:-.177,n:{x:-.268,y:.1822,z:.946},type:"pocket",size:.131,rot:.246,v:334},{x:8.547,y:2.777,z:-.396,n:{x:-.104,y:-.1105,z:.9884},type:"foot",size:.088,rot:-.345,v:591},{x:9.455,y:2.767,z:-.337,n:{x:-.1987,y:-.1072,z:.9742},type:"foot",size:.067,rot:.721,v:292},{x:9.017,y:4.535,z:-.25,n:{x:-.1153,y:-.2419,z:.9634},type:"sloper",size:.233,rot:-.061,v:457},{x:9.243,y:3.243,z:-.363,n:{x:-.13,y:-.1915,z:.9728},type:"foot",size:.08,rot:-.735,v:985},{x:8.588,y:3.222,z:-.343,n:{x:-.1138,y:-.0692,z:.9911},type:"foot",size:.074,rot:.061,v:945},{x:9.078,y:5.088,z:-.221,n:{x:-.3353,y:.1278,z:.9334},type:"jug",size:.19,rot:.179,v:439},{x:8.644,y:3.829,z:-.248,n:{x:-.2195,y:-.0362,z:.9749},type:"foot",size:.083,rot:.973,v:20},{x:9.469,y:3.827,z:-.104,n:{x:-.2714,y:-.0132,z:.9624},type:"foot",size:.087,rot:-.051,v:994},{x:8.825,y:5.53,z:-.441,n:{x:-.1779,y:.4441,z:.8782},type:"pocket",size:.145,rot:-.132,v:252},{x:9.372,y:4.352,z:-.173,n:{x:-.1114,y:.1445,z:.9832},type:"foot",size:.089,rot:-.092,v:419},{x:8.73,y:4.368,z:-.282,n:{x:-.064,y:.022,z:.9977},type:"foot",size:.078,rot:-.35,v:411},{x:8.945,y:6.142,z:-.575,n:{x:-.1328,y:-.0748,z:.9883},type:"edge",size:.172,rot:.496,v:878},{x:8.572,y:4.818,z:-.338,n:{x:-.3008,y:.2868,z:.9095},type:"foot",size:.075,rot:-1.122,v:687},{x:9.126,y:4.825,z:-.171,n:{x:-.3012,y:.1534,z:.9411},type:"foot",size:.071,rot:-.063,v:95},{x:8.449,y:6.726,z:-.576,n:{x:-.1114,y:-.2118,z:.9709},type:"sloper",size:.24,rot:.629,v:921},{x:8.451,y:5.402,z:-.497,n:{x:-.2416,y:.1821,z:.9531},type:"foot",size:.069,rot:-.015,v:346},{x:9.269,y:5.426,z:-.257,n:{x:-.0215,y:.1932,z:.9809},type:"foot",size:.072,rot:-1.266,v:802},{x:8.651,y:7.178,z:-.611,n:{x:.1128,y:.2536,z:.9607},type:"sloper",size:.258,rot:.48,v:721},{x:8.731,y:6.008,z:-.58,n:{x:-.0241,y:-2e-4,z:.9997},type:"foot",size:.077,rot:.176,v:280},{x:9.39,y:6.024,z:-.517,n:{x:-.1107,y:.313,z:.9433},type:"foot",size:.081,rot:-.131,v:118},{x:8.328,y:7.721,z:-.648,n:{x:.0817,y:.0857,z:.993},type:"pocket",size:.144,rot:-.127,v:441},{x:8.731,y:6.468,z:-.61,n:{x:.0762,y:-.0915,z:.9929},type:"foot",size:.073,rot:1.094,v:621},{x:9.241,y:6.443,z:-.642,n:{x:.3277,y:.32,z:.889},type:"foot",size:.086,rot:-1.248,v:722},{x:8.709,y:8.255,z:-.852,n:{x:.0682,y:.2307,z:.9706},type:"edge",size:.178,rot:.483,v:446},{x:9.195,y:7.021,z:-.765,n:{x:.2934,y:.0329,z:.9554},type:"foot",size:.08,rot:-1.009,v:474},{x:8.368,y:7.019,z:-.543,n:{x:-.2097,y:-.1511,z:.966},type:"foot",size:.082,rot:-1.43,v:650},{x:8.396,y:8.734,z:-.927,n:{x:.3896,y:.4015,z:.8289},type:"crimp",size:.105,rot:-.653,v:794},{x:9.038,y:7.539,z:-.736,n:{x:.4336,y:-.0152,z:.901},type:"foot",size:.078,rot:-.04,v:216},{x:8.388,y:9.205,z:-1.001,n:{x:.1882,y:.2376,z:.953},type:"sloper",size:.231,rot:-.311,v:460},{x:9.025,y:8.029,z:-.848,n:{x:.3306,y:.2458,z:.9112},type:"foot",size:.088,rot:.127,v:215},{x:7.899,y:9.659,z:-.803,n:{x:.2144,y:.1082,z:.9708},type:"crimp",size:.108,rot:.022,v:466},{x:8.32,y:8.404,z:-.802,n:{x:-.0237,y:.2533,z:.9671},type:"foot",size:.07,rot:.791,v:836},{x:8.247,y:10.272,z:-.76,n:{x:.1594,y:-.1687,z:.9727},type:"edge",size:.177,rot:.569,v:779},{x:8.048,y:10.6,z:-.737,n:{x:-.2365,y:-.1293,z:.963},type:"top",size:.26,rot:.101,v:189,finish:!0},{x:8.678,y:9.939,z:-.896,n:{x:.3238,y:-.6791,z:.6588},type:"foot",size:.07,rot:.269,v:502,extra:!0},{x:8.637,y:1.99,z:-.457,n:{x:-.0046,y:-.042,z:.9991},type:"crimp",size:.113,rot:.029,v:56,extra:!0},{x:9.622,y:2.045,z:-.309,n:{x:-.1274,y:.1447,z:.9812},type:"pocket",size:.144,rot:-.216,v:837,extra:!0},{x:7.601,y:8.054,z:-.664,n:{x:-.0116,y:.275,z:.9614},type:"edge",size:.156,rot:.426,v:382,extra:!0},{x:9.856,y:3.085,z:-.231,n:{x:-.1603,y:-.2005,z:.9665},type:"pocket",size:.136,rot:.31,v:124,extra:!0},{x:7.548,y:8.407,z:-.707,n:{x:.1439,y:.1394,z:.9797},type:"sloper",size:.231,rot:.334,v:167,extra:!0},{x:9.471,y:2.423,z:-.351,n:{x:-.2212,y:-.0773,z:.9722},type:"foot",size:.088,rot:1.132,v:297,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",4],["LF",14],["RF",15],["LH",16],["RF",17],["LF",18],["RH",19],["LF",10],["RF",10],["LF",20],["RF",21],["LH",22],["RF",23],["LF",24],["RH",25],["RF",16],["LF",26],["RF",27],["LH",28],["LF",29],["RF",19],["RF",30],["RH",31],["LF",32],["RF",33],["LH",34],["LF",35],["RF",36],["RH",37],["RF",38],["LF",28],["LF",39],["LH",40],["LF",31],["RF",41],["RH",42],["LF",34],["RF",43],["LH",44],["LF",45],["RF",37],["RH",46],["RF",40],["LF",40],["LH",47],["RH",47]],start:{LH:0,RH:1,LF:2,RF:3},top:47,seed:2309}},decor:{gym:[{x:-9.73,y:2.69,z:.051,n:{x:.0385,y:.0022,z:.9993},type:"edge",size:.16,rot:.236,v:287,color:"moss"},{x:-10.16,y:3.722,z:.125,n:{x:-.0157,y:-.0192,z:.9997},type:"crimp",size:.118,rot:.324,v:754,color:"moss"},{x:-9.639,y:8.701,z:.801,n:{x:.1117,y:-.0992,z:.9888},type:"crimp",size:.123,rot:.504,v:200,color:"moss"},{x:-9.587,y:1.249,z:.023,n:{x:-.0103,y:-.0064,z:.9999},type:"edge",size:.149,rot:-.527,v:210,color:"moss"},{x:-10.362,y:2.005,z:.043,n:{x:-.0098,y:-.0599,z:.9982},type:"sloper",size:.226,rot:.092,v:491,color:"moss"},{x:-9.165,y:3.384,z:.077,n:{x:.0268,y:-.083,z:.9962},type:"jug",size:.213,rot:-.21,v:660,color:"moss"},{x:-9.276,y:.549,z:.01,n:{x:0,y:-.0187,z:.9998},type:"edge",size:.144,rot:-.016,v:600,color:"moss"},{x:-9.387,y:4.332,z:.149,n:{x:-.0157,y:-.0192,z:.9997},type:"foot",size:.08,rot:1.337,v:223,color:"moss"},{x:-9.163,y:8.693,z:.746,n:{x:.1117,y:-.0992,z:.9888},type:"jug",size:.188,rot:.134,v:187,color:"moss"},{x:-9.15,y:6.09,z:.39,n:{x:-.0691,y:-.1701,z:.983},type:"foot",size:.07,rot:.906,v:863,color:"moss"},{x:-10.385,y:6.865,z:.438,n:{x:.0232,y:-.2346,z:.9718},type:"foot",size:.076,rot:1.085,v:985,color:"moss"},{x:-9.415,y:5.391,z:.25,n:{x:-.0691,y:-.1701,z:.983},type:"sloper",size:.249,rot:-.664,v:334,color:"moss"},{x:-9.532,y:6.655,z:.411,n:{x:-.0787,y:-.0775,z:.9939},type:"edge",size:.157,rot:.224,v:417,color:"moss"},{x:-10.303,y:6.201,z:.315,n:{x:-.0787,y:-.0775,z:.9939},type:"pinch",size:.122,rot:.179,v:998,color:"moss"},{x:-5.54,y:4.959,z:.141,n:{x:0,y:-.3195,z:.9476},type:"edge",size:.165,rot:-.682,v:638,color:"coral"},{x:-5.473,y:6.642,z:.591,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.172,v:862,color:"coral"},{x:-4.913,y:4.799,z:.086,n:{x:.0086,y:-.3128,z:.9498},type:"jug",size:.213,rot:-.033,v:762,color:"coral"},{x:-4.702,y:7.636,z:.721,n:{x:.0278,y:-.1515,z:.9881},type:"edge",size:.149,rot:-.657,v:490,color:"coral"},{x:-5.233,y:7.674,z:.669,n:{x:-.1098,y:-.0248,z:.9936},type:"foot",size:.076,rot:-.474,v:173,color:"coral"},{x:-4.815,y:8.459,z:.806,n:{x:.0472,y:-.0838,z:.9954},type:"jug",size:.189,rot:.023,v:508,color:"coral"},{x:-4.977,y:1.268,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"edge",size:.146,rot:.538,v:123,color:"coral"},{x:-5.65,y:.82,z:.021,n:{x:.0055,y:-.0341,z:.9994},type:"pinch",size:.122,rot:-.596,v:765,color:"coral"},{x:-5.88,y:7.938,z:.658,n:{x:-.1017,y:-.2906,z:.9514},type:"crimp",size:.104,rot:-.073,v:244,color:"coral"},{x:-5.571,y:2.038,z:.028,n:{x:.0059,y:.0142,z:.9999},type:"sloper",size:.237,rot:-.402,v:120,color:"coral"},{x:-5.861,y:7.131,z:.586,n:{x:-.1098,y:-.0248,z:.9936},type:"sloper",size:.227,rot:.072,v:680,color:"coral"},{x:-5.403,y:1.201,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"sloper",size:.216,rot:.061,v:50,color:"coral"},{x:-4.502,y:6.388,z:.524,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.101,v:218,color:"coral"},{x:-4.934,y:2.599,z:.021,n:{x:0,y:.0056,z:1},type:"edge",size:.162,rot:-.466,v:667,color:"coral"},{x:-4.477,y:.446,z:.01,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.07,rot:-1.375,v:384,color:"coral"},{x:-5.413,y:7.063,z:.634,n:{x:-.1098,y:-.0248,z:.9936},type:"jug",size:.216,rot:-.203,v:153,color:"coral"},{x:-1.338,y:7.506,z:.562,n:{x:-.0223,y:-.1227,z:.9922},type:"edge",size:.155,rot:-.068,v:264,color:"moss"},{x:-.541,y:2.954,z:.089,n:{x:.1043,y:-.0127,z:.9945},type:"foot",size:.082,rot:1.389,v:567,color:"moss"},{x:-1.083,y:5.768,z:.291,n:{x:.0647,y:-.0601,z:.9961},type:"pinch",size:.122,rot:.365,v:618,color:"moss"},{x:-1.189,y:2.301,z:.123,n:{x:.0153,y:-.1292,z:.9915},type:"edge",size:.162,rot:.424,v:761,color:"moss"},{x:-1.004,y:7.15,z:.525,n:{x:-.0223,y:-.1227,z:.9922},type:"pinch",size:.129,rot:.402,v:684,color:"moss"},{x:-1.081,y:1.346,z:.009,n:{x:9e-4,y:-.0075,z:1},type:"jug",size:.184,rot:-.067,v:783,color:"moss"},{x:-1.575,y:4.107,z:.207,n:{x:.0078,y:.0395,z:.9992},type:"pinch",size:.153,rot:.263,v:471,color:"moss"},{x:-1.911,y:6.871,z:.471,n:{x:-.0223,y:-.1227,z:.9922},type:"sloper",size:.22,rot:-.421,v:656,color:"moss"},{x:-.551,y:7.78,z:.643,n:{x:-.0177,y:-.2619,z:.9649},type:"crimp",size:.111,rot:.037,v:301,color:"moss"},{x:-1.044,y:6.67,z:.462,n:{x:.0631,y:-.2088,z:.9759},type:"pinch",size:.129,rot:-.144,v:514,color:"moss"},{x:-.704,y:4.403,z:.188,n:{x:.0078,y:.0395,z:.9992},type:"foot",size:.087,rot:-.683,v:991,color:"moss"},{x:-.598,y:2.257,z:.086,n:{x:.1043,y:-.0127,z:.9945},type:"sloper",size:.239,rot:-.464,v:437,color:"moss"},{x:-1.386,y:4.764,z:.206,n:{x:.0078,y:-.1231,z:.9924},type:"crimp",size:.125,rot:.17,v:277,color:"moss"},{x:-1.894,y:4.845,z:.215,n:{x:-.0551,y:-.1268,z:.9904},type:"sloper",size:.256,rot:.076,v:383,color:"moss"},{x:-1.339,y:3.278,z:.183,n:{x:.104,y:-.0675,z:.9923},type:"foot",size:.079,rot:-.521,v:637,color:"moss"},{x:2.559,y:4.986,z:.143,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.158,rot:.117,v:170,color:"mineral"},{x:3.404,y:5.241,z:.23,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.116,rot:-.495,v:521,color:"mineral"},{x:2.879,y:.444,z:.036,n:{x:-.0088,y:-.0662,z:.9978},type:"sloper",size:.213,rot:-.277,v:737,color:"mineral"},{x:2.79,y:3.672,z:.236,n:{x:-.064,y:.1353,z:.9887},type:"edge",size:.149,rot:-.203,v:678,color:"mineral"},{x:2.717,y:1.668,z:.126,n:{x:-.0079,y:-.1211,z:.9926},type:"pinch",size:.155,rot:-.416,v:115,color:"mineral"},{x:2.606,y:.698,z:.051,n:{x:-.0088,y:-.0662,z:.9978},type:"pinch",size:.136,rot:-.636,v:283,color:"mineral"},{x:2.198,y:5.992,z:.248,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.163,rot:.157,v:89,color:"mineral"},{x:3.563,y:6.198,z:.301,n:{x:-.0075,y:-.2443,z:.9697},type:"sloper",size:.251,rot:-.35,v:263,color:"mineral"},{x:3.526,y:.483,z:.04,n:{x:0,y:-.0818,z:.9966},type:"crimp",size:.125,rot:.422,v:713,color:"mineral"},{x:2.997,y:5.045,z:.179,n:{x:-.0641,y:-.1259,z:.99},type:"jug",size:.18,rot:.05,v:101,color:"mineral"},{x:3.543,y:1.59,z:.124,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.216,rot:-.034,v:719,color:"mineral"},{x:2.476,y:8.373,z:.703,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.208,rot:-.29,v:84,color:"mineral"},{x:3.109,y:8.199,z:.699,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.251,rot:.142,v:359,color:"mineral"},{x:3.176,y:4.692,z:.146,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.107,rot:.05,v:666,color:"mineral"},{x:3.553,y:7.682,z:.631,n:{x:-.0386,y:-.1631,z:.9859},type:"foot",size:.071,rot:1.062,v:564,color:"mineral"},{x:6.142,y:2.465,z:.051,n:{x:.0462,y:.0124,z:.9989},type:"foot",size:.067,rot:-.75,v:581,color:"ochre"},{x:6.335,y:6.745,z:.403,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.083,rot:-.078,v:986,color:"ochre"},{x:6.876,y:2.007,z:.044,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.206,rot:-.25,v:994,color:"ochre"},{x:6.115,y:3.049,z:.091,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:1.082,v:694,color:"ochre"},{x:7.36,y:7.168,z:.518,n:{x:-.032,y:-.2118,z:.9768},type:"edge",size:.147,rot:-.126,v:677,color:"ochre"},{x:7.002,y:7.932,z:.673,n:{x:.0205,y:-.206,z:.9783},type:"foot",size:.066,rot:-.647,v:424,color:"ochre"},{x:7.196,y:2.675,z:.039,n:{x:-.0719,y:-.0475,z:.9963},type:"sloper",size:.248,rot:.593,v:241,color:"ochre"},{x:7.516,y:1.698,z:.049,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.212,rot:.035,v:817,color:"ochre"},{x:7.479,y:5.384,z:.206,n:{x:-.05,y:-.1577,z:.9862},type:"crimp",size:.114,rot:-.265,v:578,color:"ochre"},{x:7.302,y:2.238,z:.037,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.159,rot:.197,v:39,color:"ochre"},{x:6.58,y:2.835,z:.027,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.143,rot:-.042,v:574,color:"ochre"},{x:7.348,y:3.705,z:.063,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:-1.174,v:622,color:"ochre"},{x:7.022,y:4.296,z:.054,n:{x:-.0506,y:-.0122,z:.9986},type:"jug",size:.188,rot:.101,v:961,color:"ochre"},{x:7.064,y:5.606,z:.22,n:{x:-.05,y:-.1577,z:.9862},type:"sloper",size:.225,rot:-.36,v:763,color:"ochre"},{x:10.035,y:5.718,z:.399,n:{x:-.0073,y:-.1954,z:.9807},type:"jug",size:.206,rot:-.097,v:338,color:"terracotta"},{x:9.567,y:8.655,z:.804,n:{x:-.0301,y:-.0879,z:.9957},type:"foot",size:.073,rot:1.4,v:490,color:"terracotta"},{x:10.007,y:8.441,z:.783,n:{x:.0363,y:-.1713,z:.9845},type:"jug",size:.192,rot:.182,v:373,color:"terracotta"},{x:9.914,y:4.306,z:.141,n:{x:.0848,y:.0959,z:.9918},type:"pinch",size:.133,rot:.233,v:59,color:"terracotta"},{x:9.9,y:3.634,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"crimp",size:.12,rot:-.568,v:501,color:"terracotta"},{x:10.559,y:.677,z:.056,n:{x:-.0263,y:-.0999,z:.9947},type:"edge",size:.174,rot:-.599,v:485,color:"terracotta"},{x:10.532,y:3.987,z:.119,n:{x:.0848,y:.0959,z:.9918},type:"crimp",size:.118,rot:.639,v:795,color:"terracotta"},{x:9.633,y:1.664,z:.102,n:{x:-.0319,y:-.0152,z:.9994},type:"sloper",size:.217,rot:-.333,v:192,color:"terracotta"},{x:9.895,y:1.393,z:.106,n:{x:-.0319,y:-.0152,z:.9994},type:"edge",size:.166,rot:-.286,v:683,color:"terracotta"},{x:10.225,y:3.206,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"foot",size:.08,rot:.375,v:214,color:"terracotta"}],crag:[{x:7.951,y:7.757,z:-.624,n:{x:-.1199,y:.3254,z:.9379},type:"foot",size:.087,rot:-.52,v:430},{x:6.896,y:11.462,z:-.858,n:{x:-.087,y:.0408,z:.9954},type:"foot",size:.074,rot:.976,v:910},{x:5.173,y:1.081,z:.24,n:{x:-.0973,y:.03,z:.9948},type:"sloper",size:.213,rot:-.58,v:69},{x:3.37,y:7.89,z:-.684,n:{x:.0636,y:.0426,z:.9971},type:"edge",size:.152,rot:.451,v:513},{x:-1.873,y:10.38,z:-1.104,n:{x:-.0509,y:.2131,z:.9757},type:"sloper",size:.251,rot:.178,v:77},{x:1.621,y:10.515,z:-.966,n:{x:.1081,y:.3658,z:.9244},type:"edge",size:.155,rot:.632,v:698},{x:2.153,y:2.539,z:-.323,n:{x:-.3011,y:.0953,z:.9488},type:"sloper",size:.242,rot:-.2,v:681},{x:5.848,y:8.974,z:-.792,n:{x:-.0283,y:-7e-4,z:.9996},type:"foot",size:.067,rot:.107,v:484},{x:2.318,y:3.12,z:-.335,n:{x:.0451,y:-.0323,z:.9985},type:"edge",size:.177,rot:-.063,v:848},{x:1.218,y:3.279,z:-.329,n:{x:.3255,y:-.186,z:.9271},type:"foot",size:.08,rot:1.185,v:834},{x:-.683,y:2.38,z:-.346,n:{x:.2329,y:.1479,z:.9612},type:"foot",size:.086,rot:-.582,v:649},{x:-2.316,y:6.791,z:-.625,n:{x:-.1004,y:.1434,z:.9846},type:"foot",size:.076,rot:.266,v:588},{x:.846,y:10.892,z:-.949,n:{x:.1023,y:.2993,z:.9487},type:"foot",size:.072,rot:-.655,v:386},{x:7.372,y:1.061,z:-.2,n:{x:.6811,y:.4318,z:.5913},type:"sloper",size:.245,rot:-.383,v:811},{x:.81,y:7.103,z:-.5,n:{x:-.0263,y:.0933,z:.9953},type:"foot",size:.089,rot:.644,v:344},{x:12.358,y:4.965,z:-.546,n:{x:-.1115,y:.0871,z:.9899},type:"foot",size:.081,rot:1.371,v:129},{x:12.422,y:3.376,z:-.268,n:{x:-.0638,y:.193,z:.9791},type:"edge",size:.179,rot:.36,v:14},{x:.301,y:1.292,z:-.384,n:{x:.2708,y:-.1502,z:.9508},type:"edge",size:.146,rot:.306,v:680},{x:13.543,y:3.153,z:-.221,n:{x:.2033,y:.0131,z:.979},type:"pocket",size:.131,rot:.288,v:586},{x:5.844,y:12.405,z:-1.017,n:{x:-.1661,y:.3509,z:.9216},type:"edge",size:.145,rot:-.375,v:26},{x:8.749,y:11.732,z:-.895,n:{x:.105,y:-.0997,z:.9895},type:"pocket",size:.129,rot:-.045,v:559},{x:2.816,y:6.698,z:-.646,n:{x:.0928,y:.0058,z:.9957},type:"edge",size:.14,rot:.161,v:901},{x:10.441,y:3.205,z:-.001,n:{x:.0975,y:-.0775,z:.9922},type:"pocket",size:.139,rot:-.047,v:479},{x:9.882,y:5.258,z:-.221,n:{x:.1237,y:.1554,z:.9801},type:"edge",size:.155,rot:.168,v:636},{x:11.382,y:8.893,z:-.948,n:{x:.2233,y:-.2535,z:.9412},type:"edge",size:.147,rot:.604,v:131},{x:1.23,y:3.868,z:-.327,n:{x:.1265,y:.0604,z:.9901},type:"edge",size:.161,rot:.179,v:637},{x:-1.244,y:12.331,z:-.866,n:{x:.1046,y:.0687,z:.9921},type:"edge",size:.17,rot:-.58,v:761},{x:11.577,y:3.016,z:-.029,n:{x:.0731,y:.2185,z:.9731},type:"foot",size:.065,rot:-.421,v:791},{x:4.558,y:.355,z:-.033,n:{x:-.1398,y:.059,z:.9884},type:"pocket",size:.141,rot:-.299,v:722},{x:10.139,y:11.915,z:-1.147,n:{x:-.0451,y:.3569,z:.9331},type:"foot",size:.067,rot:.575,v:409},{x:-1.961,y:1.384,z:-.172,n:{x:.2784,y:.0876,z:.9565},type:"edge",size:.179,rot:.079,v:66},{x:13.102,y:5.954,z:-.604,n:{x:-.3503,y:.2544,z:.9014},type:"edge",size:.151,rot:.575,v:296},{x:-.618,y:3.166,z:-.316,n:{x:.1802,y:.1787,z:.9673},type:"foot",size:.071,rot:-.421,v:827},{x:12.048,y:11.809,z:-1.139,n:{x:-.2401,y:.1059,z:.965},type:"foot",size:.077,rot:-1.114,v:647},{x:9.102,y:12.098,z:-1.033,n:{x:.326,y:.1265,z:.9369},type:"foot",size:.08,rot:.998,v:903},{x:7.208,y:10.151,z:-.77,n:{x:-.029,y:.1967,z:.98},type:"foot",size:.067,rot:-.752,v:624},{x:-.535,y:1.353,z:-.309,n:{x:.2113,y:.1697,z:.9626},type:"pocket",size:.134,rot:-.007,v:75},{x:11.735,y:2.291,z:-.018,n:{x:-.127,y:.1169,z:.985},type:"pocket",size:.137,rot:-.32,v:642},{x:3.841,y:8.662,z:-.747,n:{x:.2062,y:.1527,z:.9665},type:"foot",size:.07,rot:-1.068,v:738},{x:2.707,y:7.244,z:-.609,n:{x:.2682,y:.0302,z:.9629},type:"edge",size:.145,rot:.541,v:70},{x:6.423,y:12.201,z:-.948,n:{x:-.2368,y:.0172,z:.9714},type:"pocket",size:.15,rot:-.429,v:980},{x:4.732,y:1.387,z:.143,n:{x:-.5031,y:0,z:.8642},type:"edge",size:.141,rot:.326,v:671},{x:3.548,y:5.695,z:-.644,n:{x:-.2304,y:-.0442,z:.9721},type:"edge",size:.141,rot:-.442,v:540},{x:-1.408,y:2.327,z:-.211,n:{x:.1429,y:.1569,z:.9772},type:"pocket",size:.13,rot:-.596,v:161},{x:13.325,y:5.153,z:-.421,n:{x:-.1997,y:.1786,z:.9634},type:"sloper",size:.232,rot:.195,v:233},{x:5.159,y:11.178,z:-1.137,n:{x:.0079,y:.1088,z:.994},type:"foot",size:.081,rot:1.374,v:388},{x:-.864,y:6.405,z:-.616,n:{x:.1054,y:.1966,z:.9748},type:"pocket",size:.141,rot:.643,v:633},{x:13.052,y:10.959,z:-.803,n:{x:-.0883,y:.1108,z:.9899},type:"foot",size:.079,rot:.783,v:606},{x:8.751,y:9.165,z:-1.035,n:{x:-.12,y:.2353,z:.9645},type:"foot",size:.07,rot:-.739,v:900},{x:14.401,y:1.54,z:.084,n:{x:.207,y:-.0156,z:.9782},type:"edge",size:.152,rot:-.556,v:368},{x:6.791,y:5.185,z:-.357,n:{x:.1667,y:.1534,z:.974},type:"edge",size:.171,rot:.556,v:834},{x:13.71,y:5.368,z:-.361,n:{x:.0394,y:-.0148,z:.9991},type:"sloper",size:.222,rot:.307,v:504},{x:8.617,y:11.071,z:-.801,n:{x:.1285,y:.1915,z:.973},type:"foot",size:.084,rot:.042,v:996},{x:.124,y:2.62,z:-.43,n:{x:.3487,y:-.1257,z:.9288},type:"foot",size:.07,rot:-.036,v:903},{x:-1.873,y:2.031,z:-.164,n:{x:.0649,y:-.12,z:.9907},type:"edge",size:.158,rot:-.276,v:336},{x:8.324,y:6.328,z:-.62,n:{x:.1118,y:.0289,z:.9933},type:"edge",size:.158,rot:.251,v:812},{x:11.03,y:11.06,z:-.874,n:{x:-.1679,y:.0204,z:.9856},type:"pocket",size:.137,rot:.508,v:69},{x:5.731,y:.406,z:.278,n:{x:-.1925,y:-.0579,z:.9796},type:"edge",size:.149,rot:.511,v:64},{x:12.384,y:6.23,z:-.78,n:{x:.0043,y:.1831,z:.9831},type:"pocket",size:.128,rot:.695,v:85},{x:10.563,y:9.657,z:-.738,n:{x:-.2312,y:-.0217,z:.9727},type:"sloper",size:.253,rot:.653,v:983},{x:2.655,y:6.254,z:-.618,n:{x:.138,y:-.0073,z:.9904},type:"sloper",size:.205,rot:.681,v:711},{x:2.342,y:7.567,z:-.539,n:{x:.2652,y:.0858,z:.9604},type:"edge",size:.151,rot:.071,v:526},{x:12.38,y:9.318,z:-.928,n:{x:-5e-4,y:.074,z:.9973},type:"edge",size:.164,rot:.591,v:941},{x:7.373,y:5.093,z:-.367,n:{x:-.1574,y:.1348,z:.9783},type:"pocket",size:.139,rot:.057,v:286},{x:10.644,y:1.728,z:-.123,n:{x:-.0118,y:-.2449,z:.9695},type:"edge",size:.178,rot:-.525,v:51},{x:10.62,y:2.259,z:-.042,n:{x:-.2017,y:-.2499,z:.947},type:"edge",size:.157,rot:.699,v:977},{x:14.306,y:11.727,z:-1.031,n:{x:-.2463,y:.3277,z:.9121},type:"sloper",size:.208,rot:-.11,v:489},{x:14.055,y:11.03,z:-.823,n:{x:.0515,y:.2327,z:.9712},type:"sloper",size:.209,rot:.362,v:450},{x:6.45,y:5.126,z:-.352,n:{x:-.1415,y:.1083,z:.984},type:"foot",size:.072,rot:-.38,v:187},{x:-.83,y:8.928,z:-.883,n:{x:-.2035,y:.3686,z:.907},type:"sloper",size:.252,rot:-.482,v:491},{x:3.071,y:5.208,z:-.721,n:{x:-.1369,y:.0656,z:.9884},type:"sloper",size:.225,rot:.348,v:201},{x:14.232,y:8.07,z:-.636,n:{x:.0257,y:.2781,z:.9602},type:"edge",size:.162,rot:-.388,v:540},{x:12.806,y:8.033,z:-.769,n:{x:-.0183,y:.0326,z:.9993},type:"foot",size:.081,rot:1.053,v:174},{x:13.547,y:7.637,z:-.744,n:{x:-.1171,y:-.084,z:.9896},type:"foot",size:.067,rot:-.81,v:586},{x:7.988,y:12.375,z:-.883,n:{x:-.0971,y:.0083,z:.9952},type:"edge",size:.151,rot:-.04,v:136},{x:-1.539,y:7.192,z:-.687,n:{x:.1433,y:-.0149,z:.9896},type:"foot",size:.089,rot:-.964,v:307},{x:10.329,y:2.682,z:-.094,n:{x:-.3751,y:-.0173,z:.9268},type:"foot",size:.083,rot:.1,v:855},{x:7.009,y:5.907,z:-.434,n:{x:-.4731,y:-.3873,z:.7913},type:"sloper",size:.226,rot:.195,v:914},{x:13.746,y:6.837,z:-.613,n:{x:-.4622,y:.3141,z:.8293},type:"pocket",size:.13,rot:.314,v:623},{x:-.639,y:4.774,z:-.35,n:{x:.0765,y:.1137,z:.9906},type:"foot",size:.081,rot:1.461,v:140}]},npc:{id:"npc",holds:[{x:8.617,y:1.7,z:.085,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.207,rot:0,v:730,start:!0},{x:9.017,y:1.8,z:.09,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.189,rot:-.197,v:707,start:!0},{x:8.455,y:.42,z:.019,n:{x:0,y:-.0444,z:.999},type:"foot",size:.084,rot:.164,v:923,startFoot:!0},{x:8.865,y:.36,z:.016,n:{x:0,y:-.0444,z:.999},type:"foot",size:.084,rot:-1.172,v:260,startFoot:!0},{x:8.732,y:2.265,z:.124,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.188,rot:-.019,v:255},{x:8.947,y:1.034,z:.05,n:{x:-.0263,y:-.0999,z:.9947},type:"foot",size:.075,rot:-.028,v:109},{x:8.313,y:1.084,z:.048,n:{x:0,y:-.0444,z:.999},type:"foot",size:.082,rot:-1.293,v:585},{x:8.894,y:2.757,z:.157,n:{x:.0056,y:-.069,z:.9976},type:"edge",size:.179,rot:.272,v:832},{x:9.017,y:1.555,z:.081,n:{x:-.0319,y:-.0152,z:.9994},type:"foot",size:.081,rot:-.964,v:805},{x:8.286,y:1.559,z:.064,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.084,rot:-1.326,v:265},{x:8.854,y:3.235,z:.163,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.204,rot:.014,v:43},{x:8.368,y:2.051,z:.094,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.079,rot:.673,v:655},{x:9.066,y:3.71,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"edge",size:.166,rot:.696,v:493},{x:8.394,y:2.52,z:.118,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.078,rot:.679,v:319},{x:8.741,y:4.198,z:.143,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.202,rot:-.014,v:562},{x:8.098,y:3.001,z:.116,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.082,rot:1.081,v:638},{x:8.965,y:4.676,z:.168,n:{x:-.05,y:-.1577,z:.9862},type:"edge",size:.16,rot:.49,v:346},{x:8.276,y:3.496,z:.121,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.085,rot:.008,v:715},{x:8.672,y:5.164,z:.253,n:{x:-.095,y:-.2388,z:.9664},type:"jug",size:.198,rot:-.048,v:870},{x:8.684,y:5.518,z:.342,n:{x:-.095,y:-.2388,z:.9664},type:"edge",size:.143,rot:-.227,v:128},{x:8.223,y:4.181,z:.113,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:.188,v:422},{x:8.539,y:5.994,z:.443,n:{x:-.0073,y:-.1954,z:.9807},type:"edge",size:.175,rot:.561,v:159},{x:8.327,y:4.783,z:.153,n:{x:-.05,y:-.1577,z:.9862},type:"foot",size:.089,rot:-.433,v:515},{x:8.833,y:6.341,z:.496,n:{x:-.0069,y:-.1442,z:.9895},type:"jug",size:.186,rot:.176,v:244},{x:8.622,y:6.6,z:.529,n:{x:-.0846,y:-.1239,z:.9887},type:"top",size:.256,rot:-.198,v:326,finish:!0},{x:9.483,y:3.518,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"edge",size:.141,rot:.379,v:473,extra:!0},{x:9.219,y:4.009,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"jug",size:.202,rot:-.002,v:480,extra:!0},{x:8.519,y:3.111,z:.142,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.083,rot:.745,v:467,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RH",12],["RF",4],["LF",13],["LH",14],["RF",7],["LF",15],["RH",16],["RF",10],["LF",17],["LH",18],["RF",12],["RH",19],["LF",20],["RF",14],["LH",21],["LF",22],["RF",16],["RH",23],["LH",24],["RF",18],["RH",24]],start:{LH:0,RH:1,LF:2,RF:3},top:24,seed:9101}};var Ye=["LH","RH","LF","RF"],Re=i=>i[1]==="H",Ms=i=>i[0]==="L"?-1:1,na=i=>i==="LH"?"RH":"LH";function Nu(i=1){let t=i;return{scale:t,ps:.465*t,sh:.175*t,hh:.085*t,hipDrop:.05*t,upperArm:.29*t,foreArm:.32*t,thigh:.43*t,shin:.42*t,armMax:.6*t,armMin:.2*t,legMax:.835*t,legMin:.38*t,stepMax:.2*t,crossMax:.25*t,crossSlope:.5,hipZ:.23,shoulderZ:.3,ankleUp:.055*t,ankleOut:.125*t,ankleTurn:.075*t}}var Iv={jug:.15,top:.12,edge:.55,sloper:.8,pinch:.65,pocket:.8,crimp:1,foot:1.7};function Uu(i,t,e){let n=t.n,s=Re(i),r=e?Ms(i)*Math.min(.05,t.size*.3):0,o=s?t.size*.42:t.size*.35,a=s?t.size*.18:t.size*.25;return{x:t.x+n.x*o+r,y:t.y+n.y*o+a,z:t.z+n.z*o}}function Lv(i,t,e,n=0){return{x:t.x+e.x*i.ankleOut+n*i.ankleTurn,y:t.y+e.y*i.ankleOut+i.ankleUp,z:t.z+e.z*i.ankleOut}}function Zi(i,t,e,n,s={}){let u=i.armMax*.95,p=i.legMax*.88,f=0,m=0,y=0,g=0,d=0;for(let $ of e){let N=Re($.limb)?.55:1;m+=$.p.x*N,f+=N,Re($.limb)&&(y+=$.p.x,g+=$.p.y,d++)}m=f?m/f:n.x;let x=e.map($=>Ms($.limb)),_=e.map($=>Re($.limb));function M($,N,k){let K=Math.cos(k),ht=Math.sin(k),et=N*1,vt=t.z($,N)+i.hipZ,Dt=$-ht*i.ps,ft=N+K*i.ps,Ot=t.z(Dt,ft)+i.shoulderZ;for(let pt=0;pt<e.length;pt++){let Bt=e[pt].p,Ft=x[pt];if(_[pt]){let ie=Dt+K*Ft*i.sh,$t=ft+ht*Ft*i.sh,jt=Math.hypot(Bt.x-ie,Bt.y-$t,Bt.z-Ot);jt>i.armMax&&(et+=500*(jt-i.armMax)**2),jt<i.armMin&&(et+=500*(i.armMin-jt)**2),jt<u&&(et+=1.5*(u-jt)**2)}else{let ie=$+K*Ft*i.hh+ht*i.hipDrop,$t=N+ht*Ft*i.hh-K*i.hipDrop,jt=Math.hypot(Bt.x-ie,Bt.y-$t,Bt.z-vt);jt>i.legMax&&(et+=500*(jt-i.legMax)**2),jt<i.legMin&&(et+=500*(i.legMin-jt)**2),jt<p&&(et+=3.6*(p-jt)**2);let ne=Bt.y-$t;ne>i.stepMax&&(et+=500*(ne-i.stepMax)**2);let U=-Ft*(Bt.x-ie)-i.crossMax-i.crossSlope*Math.max(0,-ne);U>0&&(et+=500*U*U)}}let Ht=0;if(d){let pt=y/d-$,Bt=g/d-N;Ht=Math.max(-.55,Math.min(.55,Math.atan2(-pt,Math.max(.2,Bt))*.7))}return et+=.5*(k-Ht)**2,et+=1.6*($-m)**2,et}let S=n.x,b=n.y,v=n.th||0,E=M(S,b,v),C=.05,R=1e-4,I=s.iters||160;for(let $=0;$<I;$++){let N=(M(S+R,b,v)-M(S-R,b,v))/(2*R),k=(M(S,b+R,v)-M(S,b-R,v))/(2*R),K=(M(S,b,v+R)-M(S,b,v-R))/(2*R),ht=Math.hypot(N,k,K);if(ht<1e-7)break;let et=S-N/ht*C,vt=b-k/ht*C,Dt=v-K/ht*C,ft=M(et,vt,Dt);if(ft<E)S=et,b=vt,v=Dt,E=ft,C=Math.min(C*1.35,.25);else if(C*=.45,C<2e-5)break}let L=Math.cos(v),O=Math.sin(v),z=t.z(S,b)+i.hipZ,H=S-O*i.ps,X=b+L*i.ps,G=t.z(H,X)+i.shoulderZ,tt=0,V=0,J=0,it={};for(let $=0;$<e.length;$++){let N=e[$].p,k=x[$],K,ht,et;if(_[$]){let vt=H+L*k*i.sh,Dt=X+O*k*i.sh;K=Math.hypot(N.x-vt,N.y-Dt,N.z-G),ht=i.armMax,et=i.armMin}else{let vt=S+L*k*i.hh+O*i.hipDrop,Dt=b+O*k*i.hh-L*i.hipDrop;K=Math.hypot(N.x-vt,N.y-Dt,N.z-z),ht=i.legMax,et=i.legMin,V=Math.max(V,N.y-Dt-i.stepMax),J=Math.max(J,-k*(N.x-vt)-i.crossMax-i.crossSlope*Math.max(0,Dt-N.y))}it[e[$].limb]=K/ht,tt=Math.max(tt,K-ht,et-K)}let yt=Math.max(tt,V,J);return{x:S,y:b,th:v,viol:yt,reachViol:tt,stepViol:V,crossViol:J,ok:yt<.018,ext:it}}function yr(i,t,e){let n=[];for(let s of Ye){let r=t[s];if(r==null||r<0)continue;let o=e[r],a=!1;for(let l of Ye)l!==s&&t[l]===r&&(a=!0);let c=Uu(s,o,a);n.push({limb:s,hold:r,p:Re(s)?c:Lv(i,c,o.n,Ms(s)),toe:c})}return n}function M0(i,t,e,n,s,r,o){let a=e[r];if(!a)return{ok:!1,reason:"none"};if(n[s]===r)return{ok:!1,reason:"same"};for(let p of Ye)if(!(p===s||n[p]!==r)&&Re(p)!==Re(s))return{ok:!1,reason:"occupied"};if(Re(s)&&n[na(s)]==null)return{ok:!1,reason:"nohand"};let c={...n,[s]:r},l=p=>c[p]!=null?e[c[p]].x:null;if(l("LH")!=null&&l("RH")!=null&&l("LH")-l("RH")>.32)return{ok:!1,reason:"cross"};if(l("LF")!=null&&l("RF")!=null&&l("LF")-l("RF")>.26)return{ok:!1,reason:"cross"};if(!Re(s)){let p=Math.min(...["LH","RH"].filter(f=>c[f]!=null).map(f=>e[c[f]].y));if(a.y>p-.35)return{ok:!1,reason:"high"}}let h=yr(i,c,e),u=Zi(i,t,h,o);if(!u.ok){let p=h.filter(g=>Re(g.limb)),f=p.reduce((g,d)=>g+d.p.x,0)/Math.max(1,p.length),m=p.reduce((g,d)=>g+d.p.y,0)/Math.max(1,p.length),y=Zi(i,t,h,{x:f,y:m-.9*i.scale,th:0});y.viol<u.viol&&(u=y)}if(!u.ok){let p="reach";return!Re(s)&&Math.max(u.stepViol,u.crossViol)>=.018&&Zi({...i,stepMax:1/0,crossMax:1/0},t,h,o).ok&&(p=u.crossViol>u.stepViol?"cross":"step"),{ok:!1,reason:p,pose:u}}return{ok:!0,pose:u,assign:c}}function Ou(i,t,e,n,s=0,r=1){let o=0;for(let u of["LF","RF"])e[u]!=null&&o++;let a=["LH","RH"].filter(u=>e[u]!=null);if(!a.length)return-1;let l=(o===2?.45:o===1?.7:1.25)/a.length,h=o===0?.35:0;for(let u of a){let p=t[e[u]],f=Iv[p.type]??.6,m=n&&n.ext&&n.ext[u]!=null?n.ext[u]:.9,y=m<.7?1+(.7-m)*1.6:1;h+=f*l*y}return h*=1-.3*s,.05-.11*h*r}var S0={LH:0,RH:1,LF:0,RF:1},ia=class{constructor({wall:t,holds:e,dims:n,model:s,start:r,topId:o,npc:a=!1,pump:c=1,on:l=()=>{}}){this.pump=c,this.wall=t,this.holds=e,this.dims=n,this.model=s,this.startAssign={...r},this.topId=o,this.npc=a,this.on=l,this.eff={};for(let h of Ye)this.eff[h]={p:new A,n:new A(0,0,1),goal:new A,attached:!0,anim:null};this.focus=new A,this.back=new A(0,0,1),this._v=new A,this._v2=new A,this.pose={pelvis:new A,pelvisUp:new A(0,1,0),chestUp:new A(0,1,0),back:this.back,twist:0,breath:0,look:this.focus,wallZ:(h,u)=>this.wall.z(h,u),hands:[0,1].map(()=>({p:new A,n:new A(0,0,1),attached:!0,reaching:!1})),feet:[0,1].map(()=>({toe:new A,n:new A(0,0,1),attached:!0,reaching:!1}))},this.reset()}reset(t=this.startAssign){this.assign={...t};let e=this.holds[t.LF]||this.holds[t.LH],n=Zi(this.dims,this.wall,yr(this.dims,this.assign,this.holds),{x:e.x+.2,y:e.y+.55,th:0});this.target=n,this.aim={x:n.x,y:n.y,th:n.th},this.shift=null,this.sag=0,this.body={x:n.x,y:n.y,th:n.th,vx:0,vy:0,vth:0},this.mode="climb",this.grip=1,this.chalkBoost=0,this.history=[],this.moves=0,this.slips=0,this.time=0,this.breath=0,this.queued=null,this.twist=0,this.fallT=0,this.tremble=0,this.idleT=0,this.rateCache=null;for(let s of Ye){let r=this.eff[s];r.anim=null,r.attached=this.assign[s]!=null,this.contactFor(s,r.p,r.n),r.goal.copy(r.p)}this.focus.set(n.x,n.y+.9,this.wall.z(n.x,n.y+.9)),this.reach=null,this.reachKey="",this.updateBack(1)}contactFor(t,e,n){let s=this.assign[t];if(s==null)return!1;let r=this.holds[s],o=!1;for(let c of Ye)c!==t&&this.assign[c]===s&&(o=!0);let a=Uu(t,r,o);return e.set(a.x,a.y,a.z),n&&n.set(r.n.x,r.n.y,r.n.z),!0}bodyZ(t,e){let n=this.wall,s=.3;return(n.z(t,e)*2+n.z(t+s,e)+n.z(t-s,e)+n.z(t,e+s)+n.z(t,e-s))/6}shoulderPos(t,e){let{x:n,y:s,th:r}=this.body,o=this.dims,a=Math.cos(r),c=Math.sin(r),l=n-c*o.ps,h=s+a*o.ps,u=l+a*t*o.sh,p=h+c*t*o.sh;return e.set(u,p,this.bodyZ(u,p)+o.shoulderZ)}hipPos(t,e){let{x:n,y:s,th:r}=this.body,o=this.dims,a=Math.cos(r),c=Math.sin(r),l=n+a*t*o.hh,h=s+c*t*o.hh-.05;return e.set(l,h,this.bodyZ(l,h)+o.hipZ)}danglePos(t,e){let n=Ms(t);return Re(t)?(this.shoulderPos(n,e),e.add(this._v2.set(n*.1,-.55,.16))):(this.hipPos(n,e),e.add(this._v2.set(n*.12,-.8,.05)))}effectiveAssign(){let t={};for(let e of Ye)this.assign[e]!=null&&this.eff[e].attached&&(t[e]=this.assign[e]);return t}isBusy(){if(this.mode!=="climb")return!0;for(let t of Ye)if(this.eff[t].anim)return!0;return!1}check(t,e){return M0(this.dims,this.wall,this.holds,this.assign,t,e,this.target)}chooseLimb(t){let e=this.holds[t],n=null,s=1/0,r=this.target.y;for(let o of Ye){if(this.assign[o]===t)continue;let a=this.check(o,t);if(!a.ok)continue;let c=this.holds[this.assign[o]],l=e.y-r,h=0;if(Re(o)){h+=l>.25?0:1.6+(.25-l)*2;let u=this.holds[this.assign[na(o)]];u&&(o==="LH"&&e.x>u.x+.06&&(h+=.7),o==="RH"&&e.x<u.x-.06&&(h+=.7),h+=(c.y-u.y)*.8),this.assign[na(o)]===t&&(h-=.4)}else{h+=l<-.05?0:1.4+l*2;let u=o==="LF"?"RF":"LF",p=this.holds[this.assign[u]];p&&(o==="LF"&&e.x>p.x+.1&&(h+=.5),o==="RF"&&e.x<p.x-.1&&(h+=.5),h+=(c.y-p.y)*.6)}h+=Math.hypot(e.x-c.x,e.y-c.y)*.5,h-=Ou(this.dims,this.holds,a.assign,a.pose,0,this.pump)*4,h<s&&(s=h,n={limb:o,r:a})}return n}requestMove(t,e,n){if(this.mode!=="climb")return{ok:!1,reason:"mode"};if(this.isBusy())return this.queued={limb:t,holdId:e},{ok:!0,queued:!0};let s=n||this.check(t,e);return s.ok?(this.startMove(t,e,s),s):(this.reject(t,e,s.reason),s)}startMove(t,e,n){let s=this.eff[t],r=s.p.clone();this.assign=n.assign,this.target=n.pose,this.rateCache=null,s.attached=!1;let o=new A,a=new A;this.contactFor(t,o,a);let c=r.distanceTo(o),l=Re(t),h={...n.assign};delete h[t];let u=this.aim,p=Zi(this.dims,this.wall,yr(this.dims,h,this.holds),{x:u.x,y:u.y,th:u.th},{iters:90});this.shift={from:{x:u.x,y:u.y,th:u.th},mid:p.viol<.06?p:n.pose,limb:t},s.anim={kind:"move",t:0,delay:l?.26:.2,dur:(l?.44:.36)+c*(l?.5:.42),from:r,to:o,toN:a,lift:l?.1+c*.06:.075,hold:e};let f=this.holds[e];this.focus.set(f.x,f.y,f.z),this.idleT=0,this.on("lift",{limb:t,hold:e})}forceMove(t,e){let n={...this.assign,[t]:e},s=Zi(this.dims,this.wall,yr(this.dims,n,this.holds),this.target);this.startMove(t,e,{ok:!0,assign:n,pose:s})}reject(t,e,n){if(this.isBusy())return;let s=this.eff[t],r=this.holds[e],o=new A(r.x,r.y,r.z),a=s.p.clone();if(!(n==="reach"||n==="high"||n==="step")){this.on("reject",{limb:t,hold:e,reason:n});return}s.attached=!1,s.anim={kind:"reject",t:0,delay:.05,dur:.75,from:a,to:a.clone().lerp(o,.45),toN:s.n.clone(),lift:.08,hold:this.assign[t]},this.focus.copy(o),this.on("reject",{limb:t,hold:e,reason:n})}chalk(t){if(this.isBusy()||this.assign.LH==null||this.assign.RH==null)return!1;let e=t&&Re(t)?t:null;if(!e){let s=o=>this.holds[this.assign[o]].type,r={jug:0,top:0,edge:1,pinch:1.2,sloper:1.5,pocket:1.5,crimp:2,foot:3};e=(r[s("LH")]??1)<=(r[s("RH")]??1)?"RH":"LH"}this.assign[e],this.assign[na(e)];let n=this.eff[e];return n.attached=!1,n.anim={kind:"chalk",t:0,delay:.05,dur:1.55,from:n.p.clone(),toN:n.n.clone(),hold:this.assign[e],dipped:!1},this.rateCache=null,this.on("chalkStart",{limb:e}),!0}slip(){if(this.mode==="climb"){this.mode="fall",this.shift=null,this.fallT=0,this.slips++;for(let t of Ye)this.eff[t].attached=!1,this.eff[t].anim=null;this.fallFrom={x:this.body.x,y:this.body.y},this.body.vy-=.6,this.queued=null,this.on("slip",{})}}recover(){let t=Math.max(0,this.history.length-3),e=this.history.length?this.history[t]:{assign:this.startAssign};this.history.length=t,this.assign={...e.assign},this.target=Zi(this.dims,this.wall,yr(this.dims,this.assign,this.holds),{x:this.body.x,y:this.body.y,th:0}),this.mode="recover",this.shift=null,this.fallT=0,["LH","RH","LF","RF"].forEach((s,r)=>{let o=this.eff[s],a=new A,c=new A;this.contactFor(s,a,c),o.anim={kind:"move",t:0,delay:.25+r*.22,dur:.7,from:o.p.clone(),to:a,toN:c,lift:.08,hold:this.assign[s],silent:r>1}}),this.grip=Math.max(this.grip,.72),this.rateCache=null,this.on("recover",{})}update(t){this.time+=t;let e=this.body;for(let m of Ye){let y=this.eff[m],g=y.anim;if(!g)continue;g.t+=t;let d=Wt((g.t-g.delay)/g.dur,0,1);if(g.kind==="move"||g.kind==="reject"){if(g.kind==="move")y.p.lerpVectors(g.from,g.to,wi(d)).addScaledVector(g.toN,Math.sin(Math.PI*d)*g.lift),Re(m)&&(y.p.y+=Math.sin(Math.PI*d)*.03);else{let x=Math.sin(Math.PI*d);y.p.lerpVectors(g.from,g.to,x).addScaledVector(g.toN,x*g.lift)}d>=1&&(y.anim=null,g.kind==="move"?(y.attached=!0,y.n.copy(g.toN),this.rateCache=null,this.mode==="recover"?Ye.every(x=>this.eff[x].attached)&&(this.mode="climb",this.on("recovered",{})):(this.moves++,this.history.push({assign:{...this.assign}}),Re(m)?e.vy-=.2:e.vy+=.05,this.sag=Re(m)?.03:.016,this.shift&&this.shift.limb===m&&(this.shift=null),this.on("place",{limb:m,hold:g.hold,type:this.holds[g.hold].type,pos:y.p.clone()}),this.topId!=null&&this.assign.LH===this.topId&&this.assign.RH===this.topId&&!this.npc&&(this.mode="top",this.on("top",{})))):(y.attached=!0,this.rateCache=null),this.idleT=0)}else if(g.kind==="chalk"){let x=this.model?this.model.bagPoint(this._v):this._v.set(e.x,e.y,this.bodyZ(e.x,e.y)+.4),_=this._v2;this.contactFor(m,_,null);let M=.3,S=.7;if(d<M)y.p.lerpVectors(_,x,wi(d/M));else if(d<S){let b=(d-M)/(S-M);y.p.copy(x).add(this._v2.set(Math.sin(b*18)*.02,Math.sin(b*9)*.015-.02,0)),g.dipped||(g.dipped=!0,this.on("chalkDip",{limb:m,pos:x.clone()}))}else this.contactFor(m,_,null),y.p.lerpVectors(x,_,wi((d-S)/(1-S)));d>=1&&(y.anim=null,y.attached=!0,this.grip=Math.min(1,this.grip+.2),this.chalkBoost=1,this.rateCache=null,this.on("chalkDone",{limb:m,pos:y.p.clone()}))}}for(let m of Ye){let y=this.eff[m];y.anim||(y.attached?this.contactFor(m,y.goal,null)&&y.p.lerp(y.goal,gr(t,.08)):(this.danglePos(m,y.goal),Re(m)||y.goal.add(this._v2.set(0,-.06,-.12)),y.p.lerp(y.goal,gr(t,this.mode==="fall"?.12:.25))))}let n=this.aim;if(this.shift&&this.eff[this.shift.limb].anim){let m=this.eff[this.shift.limb].anim,y=this.shift,g=wi(Wt(m.t/(m.delay+m.dur*.35),0,1)),d=wi(Wt((m.t-m.delay-m.dur*.3)/(m.dur*.7),0,1)),x=y.from.x+(y.mid.x-y.from.x)*g,_=y.from.y+(y.mid.y-y.from.y)*g,M=y.from.th+(y.mid.th-y.from.th)*g;n.x=x+(this.target.x-x)*d,n.y=_+(this.target.y-_)*d,n.th=M+(this.target.th-M)*d}else n.x=this.target.x,n.y=this.target.y,n.th=this.target.th;this.sag*=Math.exp(-t/.9);let s=n.x,r=n.y-this.sag,o=n.th,a=5.4,c=.74;this.mode==="fall"&&(s=this.fallFrom.x,r=this.fallFrom.y-.45,o=0,a=4.2,c=.32,this.fallT+=t,this.fallT>1.9&&this.recover()),this.mode==="recover"&&(a=3.2,c=.9),this.mode==="top"&&(a=4.5,c=.8);let l=a*a*(s-e.x)-2*c*a*e.vx,h=a*a*(r-e.y)-2*c*a*e.vy,u=a*a*(o-e.th)-2*c*a*e.vth,p=Math.min(t,1/30);if(e.vx+=l*p,e.vy+=h*p,e.vth+=u*p,e.x+=e.vx*p,e.y+=e.vy*p,e.th+=e.vth*p,this.mode==="climb"&&!this.npc){if(!this.rateCache){let y=this.effectiveAssign();this.rateCache={r:Ou(this.dims,this.holds,y,this.target,0,this.pump)}}let m=this.rateCache.r;m<0&&(m*=1-.35*this.chalkBoost),this.grip=Wt(this.grip+m*t,0,1),this.gripRateNow=m,this.grip<=0&&this.slip()}else this.gripRateNow=0;if(this.chalkBoost=Math.max(0,this.chalkBoost-t/14),this.queued&&!this.isBusy()){let m=this.queued;this.queued=null,this.requestMove(m.limb,m.holdId)}if(this.idleT+=t,this.idleT>1.6){let m=this.eff.LH.p,y=this.eff.RH.p;this._v.set((m.x+y.x)/2,Math.max(m.y,y.y)+.35,(m.z+y.z)/2),this.focus.lerp(this._v,gr(t,1.5))}let f=this.npc?.22:.2+(1-this.grip)*.25;this.breath+=t*Math.PI*2*f,this.tremble=!this.npc&&this.mode==="climb"&&this.grip<.25?(.25-this.grip)*4:0,this.updateBack(t),this.updateRender(t)}updateBack(t){let e=this._v.set(0,0,0),n=0;for(let r of Ye){if(this.assign[r]==null)continue;let o=this.holds[this.assign[r]];e.x+=o.n.x,e.y+=o.n.y,e.z+=o.n.z,n++}let s=this.wall.normal(this.body.x,this.body.y);e.x+=s.x*2,e.y+=s.y*2,e.z+=s.z*2,e.y*=.5,e.normalize(),this.back.lerp(e,gr(t,.6)).normalize()}updateRender(t){let e=this.pose,n=this.body,s=this.dims,r=n.x,o=n.y;this.tremble&&(r+=Math.sin(this.time*47)*.004*this.tremble,o+=Math.sin(this.time*39)*.003*this.tremble),e.pelvis.set(r,o,this.bodyZ(r,o)+s.hipZ);let a=n.th*.6;e.pelvisUp.set(-Math.sin(a),Math.cos(a),0);let c=Math.cos(n.th),l=Math.sin(n.th),h=r-l*s.ps,u=o+c*s.ps,p=this.bodyZ(h,u)+s.shoulderZ,f=e.pelvis.x+e.pelvisUp.x*.1,m=e.pelvis.y+e.pelvisUp.y*.1,y=e.pelvis.z;e.chestUp.set(h-f,u-m,p-y).normalize();let g=0;for(let d of["LH","RH"]){let x=this.eff[d].anim;x&&x.kind!=="chalk"&&(g+=-Ms(d)*.2*Math.sin(Math.PI*Wt((x.t-x.delay)/x.dur,0,1))),x&&x.kind==="chalk"&&(g+=Ms(d)*.25*Math.sin(Math.PI*Wt((x.t-x.delay)/x.dur,0,1)))}this.twist+=(g-this.twist)*gr(t,.15),e.twist=this.twist,e.hipTwist=this.twist*.35,e.breath=this.breath;for(let d of["LH","RH"]){let x=this.eff[d],_=e.hands[S0[d]];_.p.copy(x.p),_.n.copy(x.n),_.attached=x.attached,_.reaching=!!x.anim}for(let d of["LF","RF"]){let x=this.eff[d],_=e.feet[S0[d]];_.toe.copy(x.p),_.n.copy(x.n),_.attached=x.attached,_.reaching=!!x.anim}}reachStep(t,e){let n=JSON.stringify(this.assign)+(e||"");if(n!==this.reachKey){this.reachKey=n;let o=[],a=this.target.x,c=this.target.y;this.holds.forEach((l,h)=>{if(!(Math.hypot(l.x-a,l.y-(c+.3))>1.75))for(let u of Ye)e&&u!==e||this.assign[u]!==h&&o.push([u,h])}),this.reach={jobs:o,i:0,map:new Map,done:!1}}let s=this.reach;if(!s||s.done)return s;let r=performance.now();for(;s.i<s.jobs.length&&performance.now()-r<t;){let[o,a]=s.jobs[s.i++];this.check(o,a).ok&&(s.map.has(a)||s.map.set(a,new Set),s.map.get(a).add(o))}return s.i>=s.jobs.length&&(s.done=!0),s}progress(){let t=this.holds[this.topId],e=Math.min(this.holds[this.startAssign.LH].y,this.holds[this.startAssign.RH].y),n=Math.max(this.eff.LH.p.y,this.eff.RH.p.y);return Wt((n-e)/(t.y-e),0,1)}};var Nn=new St,b0=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function $i(i,{segs:t=20,color:e=16777215,capTop:n=!0,capBottom:s=!0,shape:r,exponent:o=2}={}){let a=t+1,c=[],l=[],h=[],u=[],p=typeof e=="function"?e:()=>e;for(let y=0;y<i.length;y++){let g=i[y],d=y/(i.length-1),x=2/(g.e||o);for(let _=0;_<a;_++){let M=_/t*Math.PI*2,S=(g.cx||0)+b0(Math.cos(M),x)*g.rx,b=(g.cz||0)+b0(Math.sin(M),x)*g.rz,v=g.y;r&&([S,v,b]=r(S,v,b,d,M,g)),c.push(S,v,b),h.push(_/t*12,v/.05),Nn.set(p(S,v,b,d,M)),l.push(Nn.r,Nn.g,Nn.b)}}for(let y=0;y<i.length-1;y++)for(let g=0;g<t;g++){let d=y*a+g,x=d+1,_=d+a,M=_+1;u.push(d,_,x,x,_,M)}let f=(y,g)=>{let d=i[y],x=c.length/3,_=d.cx||0,M=d.y+(g?.002:-.002),S=d.cz||0;r&&([_,M,S]=r(_,M,S,g?1:0,0,d)),c.push(_,M,S),h.push(0,M/.05),Nn.set(p(_,M,S,g?1:0,0)),l.push(Nn.r,Nn.g,Nn.b);for(let b=0;b<t;b++){let v=y*a+b,E=v+1;g?u.push(v,x,E):u.push(v,E,x)}};n&&f(i.length-1,!0),s&&f(0,!1);let m=new se;return m.setAttribute("position",new Ut(c,3)),m.setAttribute("color",new Ut(l,3)),m.setAttribute("uv",new Ut(h,2)),m.setIndex(u),m.computeVertexNormals(),Dv(m,i.length,a),m}function Dv(i,t,e){let n=i.attributes.normal;for(let s=0;s<t;s++){let r=s*e,o=s*e+e-1,a=n.getX(r)+n.getX(o),c=n.getY(r)+n.getY(o),l=n.getZ(r)+n.getZ(o),h=Math.hypot(a,c,l)||1;n.setXYZ(r,a/h,c/h,l/h),n.setXYZ(o,a/h,c/h,l/h)}}function Ul(i,t){let e=[];for(let n=0;n<t;n++){let s=n/(t-1),r=i[0].y+(i[i.length-1].y-i[0].y)*s,o=0;for(;o<i.length-2&&i[o+1].y<r;)o++;let a=i[o],c=i[o+1],l=(r-a.y)/(c.y-a.y);l=l*l*(3-2*l)*.5+l*.5;let h=u=>(a[u]||0)+((c[u]||0)-(a[u]||0))*l;e.push({y:r,rx:h("rx"),rz:h("rz"),cx:h("cx"),cz:h("cz")})}return e}var sa=(i,t)=>i.map(e=>({...e,y:e.y*t,rx:e.rx*t,rz:e.rz*t,cx:(e.cx||0)*t,cz:(e.cz||0)*t})),vr=class{constructor({radial:t=12,rows:e=30,profile:n,color:s,flat:r=1,round:o=.06}){this.radial=t,this.rows=e,this.profile=n,this.flat=typeof r=="function"?r:()=>r,this.round=o;let a=t+1,c=e*a;this.pos=new Float32Array(c*3),this.nor=new Float32Array(c*3);let l=new Float32Array(c*3),h=new Float32Array(c*2),u=new Float32Array(c*2),p=[];for(let m=0;m<e;m++){let y=m/(e-1);Nn.set(s?s(y):16777215);for(let g=0;g<a;g++){let d=m*a+g;l[d*3]=Nn.r,l[d*3+1]=Nn.g,l[d*3+2]=Nn.b,h[d*2]=y,h[d*2+1]=g/t,u[d*2]=g/t*6,u[d*2+1]=y*16}}for(let m=0;m<e-1;m++)for(let y=0;y<t;y++){let g=m*a+y,d=g+1,x=g+a,_=x+1;p.push(g,d,x,d,_,x)}let f=new se;this.posAttr=new be(this.pos,3).setUsage(Sl),this.norAttr=new be(this.nor,3).setUsage(Sl),f.setAttribute("position",this.posAttr),f.setAttribute("normal",this.norAttr),f.setAttribute("color",new be(l,3)),f.setAttribute("aGarment",new be(h,2)),f.setAttribute("uv",new be(u,2)),f.setIndex(p),f.boundingSphere=new Cn(new A,10),this.geometry=f,this._c=new A,this._t=new A,this._b=new A,this._n=new A,this._d1=new A,this._d2=new A,this._q0=new A,this._q2=new A,this._h=new A(0,0,1)}update(t,e,n,s){let r=this._d1.subVectors(e,t),o=this._d2.subVectors(n,e),a=r.length(),c=o.length(),l=a+c||1;r.divideScalar(a||1),o.divideScalar(c||1);let h=this._b.crossVectors(r,o);h.lengthSq()<1e-6&&(h.crossVectors(r,s||this._h),h.lengthSq()<1e-6&&h.set(1,0,0)),h.normalize();let u=Math.min(this.round,a*.3,c*.3),p=this._q0.copy(e).addScaledVector(r,-u),f=this._q2.copy(e).addScaledVector(o,u),m=(a-u)/l,y=(a+u)/l,g=this.radial+1,d=this._c,x=this._t,_=this._n;for(let M=0;M<this.rows;M++){let S=M/(this.rows-1),b=S*l;if(S<=m)d.copy(t).addScaledVector(r,b),x.copy(r);else if(S>=y)d.copy(e).addScaledVector(o,b-a),x.copy(o);else{let I=(S-m)/(y-m),L=1-I;d.set(0,0,0).addScaledVector(p,L*L).addScaledVector(e,2*L*I).addScaledVector(f,I*I),x.copy(r).multiplyScalar(L).addScaledVector(o,I).normalize()}_.crossVectors(h,x).normalize();let v=b<a?0:1,E=v===0?b/(a||1):(b-a)/(c||1),C=this.profile(S,v,E),R=this.flat(S);for(let I=0;I<g;I++){let L=I/this.radial*Math.PI*2,O=Math.cos(L),z=Math.sin(L),H=(M*g+I)*3,X=C*O,G=C*R*z;this.pos[H]=d.x+_.x*X+h.x*G,this.pos[H+1]=d.y+_.y*X+h.y*G,this.pos[H+2]=d.z+_.z*X+h.z*G;let tt=O*R,V=z,J=Math.hypot(tt,V)||1;this.nor[H]=(_.x*tt+h.x*V)/J,this.nor[H+1]=(_.y*tt+h.y*V)/J,this.nor[H+2]=(_.z*tt+h.z*V)/J}}this.posAttr.needsUpdate=!0,this.norAttr.needsUpdate=!0}};function _r(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e],a=(t-n)/(r-n),c=a*a*(3-2*a);return s+(o-s)*c}return i[i.length-1][1]}}function Bu(i,t,{radial:e=7,up:n=new A(1,0,0),flat:s=1,capEnd:r=!0}={}){let o=[],a=[],c=new A,l=new A,h=new A,u=new A,p=i.length;for(let f=0;f<p;f++){f===0?c.subVectors(i[1],i[0]):f===p-1?c.subVectors(i[p-1],i[p-2]):c.subVectors(i[f+1],i[f-1]),c.normalize(),l.copy(n).addScaledVector(c,-n.dot(c)).normalize(),h.crossVectors(c,l).normalize();for(let m=0;m<e;m++){let y=m/e*Math.PI*2;u.set(0,0,0).addScaledVector(l,Math.cos(y)*t[f]).addScaledVector(h,Math.sin(y)*t[f]*s),o.push(i[f].x+u.x,i[f].y+u.y,i[f].z+u.z)}}for(let f=0;f<p-1;f++)for(let m=0;m<e;m++){let y=(m+1)%e,g=f*e+m,d=f*e+y,x=g+e,_=d+e;a.push(g,d,x,d,_,x)}if(r){let f=o.length/3,m=i[p-1];c.subVectors(i[p-1],i[p-2]).normalize(),o.push(m.x+c.x*t[p-1]*.7,m.y+c.y*t[p-1]*.7,m.z+c.z*t[p-1]*.7);for(let y=0;y<e;y++)a.push((p-1)*e+y,(p-1)*e+(y+1)%e,f)}return{pos:o,idx:a}}function E0(i){let t=[],e=[],n=0;for(let r of i){for(let o of r.pos)t.push(o);for(let o of r.idx)e.push(n+o);n+=r.pos.length/3}let s=new se;return s.setAttribute("position",new Ut(t,3)),s.setIndex(e),s.computeVertexNormals(),s}var Hu=new Map,Mr=(i,t)=>(Hu.has(i)||Hu.set(i,t()),Hu.get(i));function T0(i,{srgb:t=!1,repeat:e=!0,aniso:n=8}={}){return t&&(i.colorSpace=tn),e&&(i.wrapS=i.wrapT=Rn),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=Zn,i.needsUpdate=!0,i}function li(i,t,e,n){let s=t/n,r=e/n,o=i(t,e),a=i(t-n,e),c=i(t,e-n),l=i(t-n,e-n);return(o*(1-s)+a*s)*(1-r)+(c*(1-s)+l*s)*r}function Ol(i,t,e=1){let n=new Float32Array(i*i);for(let a=0;a<i;a++)for(let c=0;c<i;c++)n[a*i+c]=t(c/i,a/i);let s=new Uint8Array(i*i*4),r=(a,c)=>n[(c+i)%i*i+(a+i)%i];for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=(r(c+1,a)-r(c-1,a))*e,h=(r(c,a+1)-r(c,a-1))*e,u=Math.hypot(l,h,1),p=(a*i+c)*4;s[p]=(-l/u*.5+.5)*255,s[p+1]=(-h/u*.5+.5)*255,s[p+2]=(1/u*.5+.5)*255,s[p+3]=255}let o=new qn(s,i,i,yn);return o.flipY=!1,T0(o)}function hi(i,t,e,n={}){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),T0(new oo(s),{srgb:!0,repeat:!1,...n})}var Ss=(i=1,t=1.6)=>Mr(`grit${i}:${t}`,()=>{let e=Ve(i),n=Ve(i+7),s=256;return Ol(s,(r,o)=>{let a=r*s,c=o*s;return .55*li(e,a/2.2,c/2.2,s/2.2)+.45*li(n,a/5.5,c/5.5,s/5.5)},t)}),ra=(i=1.2)=>Mr(`weave${i}`,()=>{let e=Ve(5);return Ol(128,(n,s)=>{let r=Math.sin(n*Math.PI*2*32),o=Math.sin(s*Math.PI*2*32);return .5*r*o+.5*Math.max(r,o)+.15*li(e,n*128/3,s*128/3,128/3)},i)}),Bl=(i=3,t=.8)=>Mr(`soft${i}:${t}`,()=>{let e=Ve(i),n=Ve(i+3),s=256;return Ol(s,(r,o)=>{let a=r*s,c=o*s;return li(e,a/28,c/28,s/28)+.25*li(n,a/3,c/3,s/3)},t)}),ku=(i="ash")=>Mr(`wood${i}`,()=>{let n={ash:[205,176,138],oak:[176,138,98],dark:[128,98,70]}[i]||[205,176,138],s=Ve(i.length*13+2),r=Ve(41),o=(l,h)=>{let u=li(s,l*6,h*1.5,6)*.06+li(r,l*2,h*.6,2)*.1,p=Math.sin((l+u)*Math.PI*2*34),f=Math.sin((l+u*1.7)*Math.PI*2*91+1.3);return .6*p+.4*f},a=hi(512,512,l=>{let h=l.createImageData(512,512),u=Le(9);for(let p=0;p<512;p++)for(let f=0;f<512;f++){let m=o(f/512,p/512),y=li(r,f/90,p/300,512/90)*.06,g=1+m*.045+y+(u()-.5)*.02,d=(p*512+f)*4;h.data[d]=n[0]*g,h.data[d+1]=n[1]*g,h.data[d+2]=n[2]*g,h.data[d+3]=255}l.putImageData(h,0,0)},{repeat:!0}),c=Ol(256,(l,h)=>o(l,h)*.5,.9);return{map:a,normalMap:c}}),w0=(i=11,t=[198,192,184])=>Mr(`conc${i}${t}`,()=>{let n=Ve(i),s=Ve(i+5);return hi(512,512,r=>{let o=r.createImageData(512,512),a=Le(i);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let u=1+(li(n,l/110,c/110,4.654545454545454)*.05+li(s,l/34,c/34,15.058823529411764)*.03)+(a()-.5)*.025,p=(c*512+l)*4;o.data[p]=t[0]*u,o.data[p+1]=t[1]*u,o.data[p+2]=t[2]*u,o.data[p+3]=255}r.putImageData(o,0,0);for(let c=0;c<260;c++)r.fillStyle=`rgba(90,84,76,${.08+a()*.14})`,r.beginPath(),r.arc(a()*512,a()*512,.5+a()*1.1,0,Math.PI*2),r.fill()},{repeat:!0})}),oa=(i=0,t="255,255,255")=>Mr(`disc${i}${t}`,()=>hi(64,64,(e,n)=>{let s=e.createRadialGradient(n/2,n/2,n*i,n/2,n/2,n/2);s.addColorStop(0,`rgba(${t},1)`),s.addColorStop(.5,`rgba(${t},0.45)`),s.addColorStop(1,`rgba(${t},0)`),e.fillStyle=s,e.fillRect(0,0,n,n)}));var Sr={a:{scale:1,skin:"#d8b196",top:"#6d7050",topStyle:"tank",bottom:"#47484b",bottomStyle:"crop",hair:"#4a3427",hairStyle:"pony",limb:1,shoulders:1,hips:1,waist:1,chest:1,voice:"f"},b:{scale:1.06,skin:"#d2aa8c",top:"#c8bca4",topStyle:"tee",bottom:"#676648",bottomStyle:"shorts",hair:"#3b2a20",hairStyle:"short",limb:1.1,shoulders:1.09,hips:.93,waist:1.08,chest:.3,voice:"m"},c:{scale:1.03,skin:"#c1977a",top:"#8a9173",topStyle:"tee",bottom:"#4b4b4f",bottomStyle:"crop",hair:"#2a2420",hairStyle:"short",limb:1.07,shoulders:1.07,hips:.94,waist:1.06,chest:.3},d:{scale:.98,skin:"#e0bda3",top:"#a48e78",topStyle:"tank",bottom:"#5a5850",bottomStyle:"crop",hair:"#6a4a34",hairStyle:"pony",limb:.97,shoulders:.98,hips:1,waist:1,chest:.9}},A0="#5f5a54",R0="#9c8667",Fv="#b3b095",Nv="#d8d1c0",Uv="#8c8d8c",Ov="#3d3c3b",Bv="#a8804f",Hv="#2a2929",kv={skin:"return -1.0;",cloth:"return 1.0;",tank:`
    float ax = abs(p.x);
    float strap = min(ax - 0.05, 0.44 - p.y);
    float neckF = 0.298 + ax * ax * 11.0;
    float neckB = 0.33 + ax * ax * 7.0;
    float neck = mix(neckF, neckB, smoothstep(-0.025, 0.025, p.z));
    float d = max(neck - p.y, strap);
    // armholes curve in toward the shoulder
    float arm = 0.116 - max(0.0, p.y - 0.266) * 0.22 - ax;
    d = min(d, max(arm, 0.266 - p.y));
    return d;`,tee:`
    float ax = abs(p.x);
    float front = 0.378 + ax * ax * 3.2 - p.y;
    float back = 0.402 - p.y;
    return mix(front, back, smoothstep(-0.02, 0.02, p.z));`,limb:"return (uHem - g.x) * uLen;"},Vv=`
  // the quietest indication of a face: brow shadow, closed eye line, mouth
  float sq(float v) { return v * v; }
  float faceMarks(vec3 p) {
    if (p.z > -0.02) return 0.0;
    float ax = abs(p.x);
    // a closed lid: a shallow downward arc
    float ex = (ax - 0.031) / 0.0105;
    float eye = smoothstep(1.0, 0.75, abs(ex)) * (1.0 - smoothstep(0.0009, 0.0019, abs(p.y - 0.1065 + ex * ex * 0.0022)));
    float bx = (ax - 0.032) / 0.0145;
    float brow = smoothstep(1.0, 0.6, abs(bx)) * (1.0 - smoothstep(0.0012, 0.0028, abs(p.y - 0.1262 + bx * bx * 0.002 - (0.032 - ax) * 0.06)));
    float mx = p.x / 0.0135;
    float mouth = smoothstep(1.0, 0.6, abs(mx)) * (1.0 - smoothstep(0.0006, 0.0016, abs(p.y - 0.0478)));
    return eye * 0.5 + brow * 0.0 + mouth * 0.24;
  }`;function bs(i,{skin:t,cloth:e="#888888",scale:n=1,hem:s=0,len:r=1,face:o=!1,clothNormal:a=!0}={}){let c=new So({color:"#ffffff",roughness:.6,metalness:0,sheen:.35,sheenRoughness:.7,sheenColor:new St("#fff1e4")});a&&i!=="skin"&&(c.normalMap=ra(1),c.normalScale=new ut(.22,.22));let l={uSkin:{value:new St(t)},uCloth:{value:new St(e)},uScale:{value:n},uHem:{value:s},uLen:{value:r}};return c.userData.uniforms=l,c.onBeforeCompile=h=>{Object.assign(h.uniforms,l),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aGarment;
varying vec3 vLocalPos;
varying vec2 vGarment;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocalPos = position;
vGarment = aGarment;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSkin; uniform vec3 uCloth; uniform float uScale; uniform float uHem; uniform float uLen;
        varying vec3 vLocalPos; varying vec2 vGarment;
        float garment(vec3 p, vec2 g) { ${kv[i]} }
        ${o?Vv:""}
        float gMask;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 lp = vLocalPos / uScale;
          float gd = garment(lp, vGarment);
          float aa = max(fwidth(gd), 1e-5);
          gMask = smoothstep(-aa, aa, gd);
          float hemLine = (1.0 - smoothstep(0.0015, 0.0045, abs(gd - 0.005))) * gMask;
          diffuseColor.rgb = mix(uSkin, uCloth * (1.0 - 0.14 * hemLine), gMask);
          ${o?"diffuseColor.rgb *= 1.0 - 0.62 * faceMarks(lp);":""}
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.58, 0.9, gMask);`).replace("#include <normal_fragment_maps>",i==="skin"?"#include <normal_fragment_maps>":`
        #ifdef USE_NORMALMAP
          { vec3 nrm0 = normal;
            #include <normal_fragment_maps>
            normal = normalize(mix(nrm0, normal, gMask)); }
        #endif`)},c.customProgramCacheKey=()=>`body:${i}:${o?1:0}`,c}function Vu(i,t,e,n,s,r,o){let a=Gv.subVectors(t,i),c=a.length(),l=c>1e-6?a.divideScalar(c):a.set(0,-1,0);c=Wt(c,Math.abs(e-n)+.001,e+n-.001);let h=Wt((e*e+c*c-n*n)/(2*e*c),-1,1),u=Math.sqrt(1-h*h),p=Wv.copy(s).addScaledVector(l,-s.dot(l));p.lengthSq()<1e-8&&p.set(0,0,1),p.normalize(),r.copy(i).addScaledVector(l,e*h).addScaledVector(p,e*u),o.copy(i).addScaledVector(l,c)}var Gv=new A,Wv=new A,C0=new te;function Hl(i,t,e,n){return C0.makeBasis(i,t,e),n.setFromRotationMatrix(C0)}var Gu=new A(0,1,0),kl=new A(0,1,0),Xv=new A(0,0,1),Vl=.75,qv=.8,z0=-.1,P0=1.15,Gl=.8,I0=1.75,Yv=new A,br=class{constructor(t="a"){let e=Sr[t]||Sr.a;this.look=e;let n=this.S=e.scale;this.group=new Me,this.group.name="climber";let s=(U,ot=.85,st={})=>new Ie({color:U,roughness:ot,metalness:0,...st}),r=(U=.85)=>new Ie({vertexColors:!0,roughness:U,metalness:0}),o=(U,ot,st=this.group)=>{let D=new oe(U,ot);return D.castShadow=!0,D.receiveShadow=!0,st.add(D),D},a=e.skin,c=bs("skin",{skin:a,scale:n}),l=s(A0,.92),h=s(R0,.9),u=e.limb,p=Math.sqrt(u);this.pelvisG=new Me,this.group.add(this.pelvisG);let f=e.hips,m=e.waist,y=[{y:-.172,rx:.03,rz:.03,cz:.004},{y:-.15,rx:.075*f,rz:.058,cz:.008},{y:-.115,rx:.128*f,rz:.09,cz:.014},{y:-.07,rx:.158*f,rz:.108,cz:.02},{y:-.025,rx:.164*f,rz:.108,cz:.016},{y:.03,rx:.154*f,rz:.098,cz:.007},{y:.085,rx:.132*(f+m)/2,rz:.088,cz:.001},{y:.13,rx:.121*m,rz:.084,cz:0}],g=sa(Ul(y,16),n),d=(U,ot,st)=>{if(st>0){let D=Math.exp(-(((ot/n+.065)/.06)**2))*Math.exp(-(((Math.abs(U)/n-.07)/.06)**2));st+=D*.02*n}return[U,ot,st]},x=bs("cloth",{skin:a,cloth:e.bottom,scale:n});o($i(g,{segs:32,shape:d,exponent:2.25}),x,this.pelvisG);let _=(U,ot=.0075)=>{let st=0;for(;st<g.length-2&&g[st+1].y<U*n;)st++;let D=g[st],bt=g[st+1],Rt=Wt((U*n-D.y)/(bt.y-D.y),0,1);return{y:U*n,rx:D.rx+(bt.rx-D.rx)*Rt+ot*n,rz:D.rz+(bt.rz-D.rz)*Rt+ot*n,cz:D.cz+(bt.cz-D.cz)*Rt}},M=[.036,.04,.0455,.0465,.066,.0855,.0865,.092,.096].map(U=>_(U));for(let U of[0,8])M[U].rx-=.005*n,M[U].rz-=.005*n;o($i(M,{segs:32,capTop:!1,capBottom:!1,exponent:2.25,color:(U,ot)=>ot<.046*n||ot>.086*n?R0:A0}),r(.92),this.pelvisG);let S=_(.066),b=o(new ln(.034*n,.036*n,.008*n),s(Uv,.45,{metalness:.7}),this.pelvisG);b.position.set(-.05*n,.066*n,S.cz-S.rz*.93),b.rotation.y=.32;let v=o(new Pn(.03*n,.0065*n,6,16),h,this.pelvisG);v.scale.set(.5,1.25,1),v.rotation.y=Math.PI/2,v.position.set(0,.012*n,S.cz-S.rz-.012*n);for(let U of[-1,1])for(let ot of[-.035,.05]){let st=o(new Pn(.03*n,.0045*n,5,12,Math.PI),l,this.pelvisG);st.position.set(U*(S.rx*.97),.04*n,ot*n),st.rotation.set(Math.PI,U*(Math.PI/2-ot*4),0),st.scale.set(1,1.2,.5)}let E=new Me;E.position.set(.012*n,-.03*n,S.cz+S.rz+.046*n),E.rotation.x=.1,this.pelvisG.add(E);let C=[[0,-.07],[.03,-.07],[.043,-.058],[.049,-.02],[.048,.03],[.05,.042]].map(([U,ot])=>new ut(U*n,ot*n)),R=new vo(C,22);{let U=R.attributes.uv;for(let ot=0;ot<U.count;ot++)U.setXY(ot,U.getX(ot)*5,U.getY(ot)*2)}o(R,s(Fv,.97,{normalMap:ra(1),normalScale:new ut(.18,.18)}),E);let I=o(new Pn(.048*n,.0075*n,8,22),s(Nv,1),E);I.rotation.x=Math.PI/2,I.position.y=.044*n;let L=o(new hs(.044*n,18),s("#e9e5dc",1),E);L.rotation.x=-Math.PI/2,L.position.y=.034*n,L.castShadow=!1,o(new Pn(.012*n,.003*n,5,10),l,E).position.set(0,.052*n,-.043*n),this.hipLocal=[new A(-.088*n*f,-.05*n,.006*n),new A(.088*n*f,-.05*n,.006*n)],this.tieInLocal=new A(0,-.02*n,S.cz-S.rz-.02*n),this.bagLocal=new A(.012*n,.04*n,S.cz+S.rz+.06*n),this.chestG=new Me,this.group.add(this.chestG);let z=e.shoulders,H=[{y:-.04,rx:.13*m,rz:.091,cz:0},{y:0,rx:.1225*m,rz:.086,cz:0},{y:.08,rx:.126*m,rz:.089,cz:-.004},{y:.16,rx:.138*(m+z)/2,rz:.097,cz:-.009},{y:.24,rx:.15*z,rz:.1,cz:-.011},{y:.3,rx:.158*z,rz:.094,cz:-.006},{y:.345,rx:.157*z,rz:.08,cz:.002},{y:.378,rx:.128*z,rz:.064,cz:.006},{y:.404,rx:.082,rz:.053,cz:.008},{y:.426,rx:.05,rz:.045,cz:.009}],X=e.topStyle==="tee",G=sa(Ul(H,40),n);if(X)for(let U of G)U.y<.392*n&&(U.rx+=.007*n,U.rz+=.007*n);for(let U of G){let ot=U.y/n+.1;if(ot>.135)continue;let st=_(ot,.0035),D=Wt((.135-ot)/.03,0,1);U.rx+=(st.rx-U.rx)*D,U.rz+=(st.rz-U.rz)*D,U.cz+=(st.cz-U.cz)*D}let tt=e.chest,V=(U,ot,st)=>{let D=ot/n,bt=Math.abs(U)/n;if(st<0){let Rt=Math.exp(-(((D-.235)/.055)**2))*Math.exp(-(((bt-.07)/.055)**2));st-=Rt*.02*tt*n}else{let Rt=Math.exp(-(((D-.27)/.07)**2))*Math.exp(-(((bt-.075)/.05)**2));st+=Rt*.008*n,st-=Math.exp(-((bt/.022)**2))*.006*n*Wt((D-.02)/.1,0,1)*Wt((.36-D)/.08,0,1)}return[U,ot,st]},J=bs(e.topStyle,{skin:a,cloth:e.top,scale:n});this.torso=o($i(G,{segs:56,shape:V,exponent:2.3}),J,this.chestG),this.shoulderLocal=[new A(-.161*n*z,.343*n,.006*n),new A(.161*n*z,.343*n,.006*n)];let it=bs("cloth",{skin:a,cloth:e.top,scale:n}),yt=(X?.0515:.0465)*n*u;this.shoulderCaps=[0,1].map(()=>o(new Oi(yt,20,14),X?it:c)),o($i(sa([{y:.372,rx:.056,rz:.05,cz:.012},{y:.405,rx:.05,rz:.047,cz:.012},{y:.445,rx:.046,rz:.045,cz:.011},{y:.5,rx:.045,rz:.044,cz:.008}],n),{segs:20,capTop:!1}),c,this.chestG),this.headG=new Me,this.headG.position.set(0,.47*n,.006*n),this.chestG.add(this.headG);let N=sa(Ul([{y:-.014,rx:.014,rz:.02,cz:-.056},{y:0,rx:.031,rz:.05,cz:-.039},{y:.022,rx:.048,rz:.071,cz:-.02},{y:.055,rx:.0635,rz:.088,cz:-.006},{y:.095,rx:.0735,rz:.096,cz:.003},{y:.135,rx:.076,rz:.098,cz:.008},{y:.172,rx:.071,rz:.089,cz:.01},{y:.198,rx:.056,rz:.07,cz:.01},{y:.215,rx:.031,rz:.04,cz:.01},{y:.222,rx:.008,rz:.01,cz:.01}],34),n),k=(U,ot,st)=>Math.exp(-(((U-ot)/st)**2));o($i(N,{segs:72,shape:(U,ot,st,D,bt,Rt)=>{let Et=ot/n,lt=U/n,Yt=Math.abs(lt),It=Wt(-(st-Rt.cz)/(Rt.rz||1),0,1);if(It>0){let Nt=0;Nt+=.006*It*It,Nt-=.002*k(Et,.128,.014)*k(Yt,.03,.03),Nt+=.0024*k(Et,.108,.012)*k(Yt,.031,.018),Nt-=.003*k(Et,.082,.02)*k(Yt,.044,.02);let P=Wt((.126-Et)/.05,0,1),T=k(lt,0,.0075+.006*P)*(.0035+.0115*P*P)*(Et>.076?Wt((.134-Et)/.012,0,1):k(Et,.076,.009));Nt-=T,Nt-=.0032*k(Et,.05,.008)*k(lt,0,.022),Nt+=.0016*k(Et,.0375,.005)*k(lt,0,.03),Nt-=.004*k(Et,.016,.014)*k(lt,0,.022),st+=Nt*n*It}return[U,ot,st]},exponent:2.08}),bs("skin",{skin:a,scale:n,face:!0}),this.headG);for(let U of[-1,1]){let ot=new Oi(.019*n,12,10);ot.scale(.42,1.3,.85);let st=o(ot,c,this.headG);st.position.set(U*.0745*n,.094*n,.014*n),st.rotation.y=U*.25}let ht=new Ie({vertexColors:!0,roughness:.62,side:De}),et=e.hairStyle==="pony";if(o(Jv(N,n,et?{front:.174,side:.116,back:.034,thick:.0065,tousle:.001,sweep:1}:{front:.178,side:.132,back:.05,thick:.014,tousle:.011,sweep:0},e.hair),ht,this.headG),this.pony=null,et){let U=o(new Pn(.017*n,.0055*n,6,12),s("#2f2d2b",.8),this.headG);U.position.set(0,.138*n,.106*n),U.rotation.x=.9;let ot=new vr({radial:10,rows:18,color:st=>$v(e.hair,.92+.1*Math.sin(st*9)),profile:_r([[0,.02*n],[.22,.031*n],[.6,.027*n],[.9,.014*n],[1,.003*n]]),flat:.72,round:.05});this.ponyMesh=o(ot.geometry,ht),this.ponyMesh.frustumCulled=!1,this.pony={tube:ot,baseLocal:new A(0,.136*n,.114*n),base:new A,mid:new A,tip:new A,pMid:new A,pTip:new A,init:!1}}let vt=_r([[0,.0462],[.2,.0465],[.55,.041],[.9,.035],[1,.034]]),Dt=_r([[0,.034],[.2,.0385],[.6,.031],[1,.0235]]);this.upperArm=.29*n,this.foreArm=.32*n,this.wristAt=.218*n;let ft=this.upperArm+this.wristAt,Ot=.17*n/ft,Ht=bs("limb",{skin:a,cloth:e.top,scale:n,hem:X?Ot:-1,len:ft});this.arms=[0,1].map(()=>{let U=new vr({radial:14,rows:30,round:.05*n,profile:(st,D,bt)=>n*u*(D===0?vt(bt)+(X?.005*(1-Wt((st-Ot+.02)/.02,0,1)):0):Dt(bt)),flat:st=>1-.2*Wt((st-.72)/.28,0,1)}),ot=o(U.geometry,Ht);return ot.frustumCulled=!1,U}),this.hands=[-1,1].map(U=>{let ot=o(jv(n*p*1.04,U),c);return ot.morphTargetInfluences=[0],ot});let pt=_r([[0,.087],[.22,.083],[.62,.068],[1,.053]]),Bt=_r([[0,.053],[.26,.057],[.62,.044],[1,.033]]),Ft=e.bottomStyle==="crop";this.thigh=.43*n,this.shin=.42*n;let ie=this.thigh+this.shin,$t=Ft?(.43+.42*.56)/.85:.43*.66/.85,jt=bs("limb",{skin:a,cloth:e.bottom,scale:n,hem:$t,len:ie});this.legs=[0,1].map(()=>{let U=new vr({radial:16,rows:36,round:.065*n,profile:(st,D,bt)=>{let Rt=D===0?pt(bt):Bt(bt),lt=(1-Wt((st-$t+.012)/.012,0,1))*(Ft?.006:.007+.007*Wt(st/$t,0,1));return n*p*(Rt+lt)}}),ot=o(U.geometry,jt);return ot.frustumCulled=!1,U}),this.legLoops=[0,1].map(()=>{let U=new Pn((pt(.26)+.0062)*n*p,.003*n,6,28);return U.scale(1,1,5.5),o(U,l)}),this.risers=[0,1].map(()=>{let U=new en(.004*n,.004*n,1,5);return U.translate(0,.5,0),o(U,l)});let ne=r(.8);this.shoes=[-1,1].map(U=>{let ot=new Me;this.group.add(ot);let st=o(Kv(n,U),ne,ot);return st.rotation.x=Math.atan2(.06,.178),ot}),this._v=Array.from({length:12},()=>new A),this._q=new je,this._headQ=new je,this._e=new Xn(0,0,0,"YXZ"),this.shoulders=[new A,new A],this.hips=[new A,new A],this.elbows=[new A,new A],this.knees=[new A,new A],this.wrists=[new A,new A],this.handEnds=[new A,new A],this.ankles=[new A,new A],this.curl=[.3,.3],this._headM=new te,this._kneeV=Array.from({length:5},()=>new A),this._kneeWay=[1,1],this.footDirs=[new A,new A],this._plant=[1,1],this._fv=Array.from({length:6},()=>new A)}placeLeg(t,e,n,s,r,o,a,c,l,h,u){let p=this.S,[f,m,y,g,d,x]=this._fv;a?f.set((a(e.toe.x+.25,e.toe.y)-a(e.toe.x-.25,e.toe.y))/(2*.25),0,-1):(f.set(-e.n.x,0,-e.n.z),f.lengthSq()<1e-6&&f.set(-o.x,0,-o.z)),f.normalize(),m.set(-f.z,0,f.x).multiplyScalar(n);let _=(.09-.035*c)*p,M=(I,L=0)=>{let O=Math.sin(I),z=Math.cos(I),H=Math.max(0,O),X=(.125+.021*c-.016*H)*p,G=Math.hypot(X,_),tt=Math.atan2(_,X)+L,V=G*Math.cos(tt),J=G*Math.sin(tt),it=.03*H*p;u.copy(f).multiplyScalar(z).addScaledVector(m,O),x.copy(e.toe).addScaledVector(u,-V).addScaledVector(Gu,J).addScaledVector(m,it*z).addScaledVector(f,-it*O),u.multiplyScalar(V).addScaledVector(Gu,-J).normalize()};M(Vl),this.placeKnee(t,x,n,s,r,o,a,l,h);let S=Vl;d.subVectors(h,t).normalize(),g.subVectors(l,t),g.addScaledVector(d,-g.dot(d));let b=g.length();if(b>1e-5){y.copy(d).multiplyScalar(b).addScaledVector(g,Yv.subVectors(h,l).dot(d)/b);let I=y.dot(m),L=y.dot(f),O=Math.hypot(I,L),z=Wt((O/(y.length()||1)-.15)/.25,0,1)*Wt((L/(O||1)+.35)/.45,0,1);S=Wt(Vl+(Math.atan2(I,L)*qv-Vl)*z,z0,P0)}let v=this.thigh+this.shin-.002,E=()=>x.distanceTo(t)>v,C=I=>{let L=0,O=1;for(let z=0;z<10;z++){let H=(L+O)/2;I(H),E()?L=H:O=H}return O},R=0;if(M(S),E()){d.subVectors(e.toe,t);let I=Wt(Math.atan2(d.dot(m),d.dot(f)),z0,P0);M(I),E()?(S=I,M(S,Gl),R=E()?Gl:Gl*C(L=>M(S,Gl*L))):S+=(I-S)*C(L=>M(S+(I-S)*L)),M(S,R)}this.placeKnee(t,x,n,s,r,o,a,l,h,!0)}placeKnee(t,e,n,s,r,o,a,c,l,h=!1){let[u,p,f,m,y]=this._kneeV;if(u.copy(s).multiplyScalar(n*.55).addScaledVector(o,-1).addScaledVector(r,.2),Vu(t,e,this.thigh,this.shin,u,c,l),!a)return;let g=.085*this.S,d=()=>c.z-a(c.x,c.y);if(d()>=g)return;p.subVectors(l,t).normalize(),y.copy(t).addScaledVector(p,f.subVectors(c,t).dot(p)),f.subVectors(c,y);let x=f.length();if(x<1e-5)return;f.divideScalar(x);let _=Wt(((l.x-t.x)*r.x+(l.y-t.y)*r.y+(l.z-t.z)*r.z)/(.25*this.S)+1,0,1);m.crossVectors(p,f).normalize();let M=m.dot(u.copy(s).multiplyScalar(n*(1-_)).addScaledVector(r,_)),S=n<0?0:1;!h&&Math.abs(M)>.15&&(this._kneeWay[S]=Math.sign(M)),this._kneeWay[S]<0&&m.negate();let b=C=>c.copy(y).addScaledVector(f,x*Math.cos(C)).addScaledVector(m,x*Math.sin(C)),v=0,E=-1;for(let C=1;C<=12;C++){let R=I0*C/12;if(b(R),d()>=g){E=R;break}v=R}if(E<0){b(I0);return}for(let C=0;C<10;C++){let R=(v+E)/2;b(R),d()>=g?E=R:v=R}b(E)}tieIn(t){return t.copy(this.tieInLocal).applyMatrix4(this.pelvisG.matrix)}bagPoint(t){return t.copy(this.bagLocal).applyMatrix4(this.pelvisG.matrix)}figurePose(){this._fig||(this._fig={neck:new A,head:new A,shoulders:this.shoulders,elbows:this.elbows,hands:this.handEnds,hips:this.hips,knees:this.knees,ankles:this.ankles,feet:this.footDirs});let t=this.chestG.matrix;return this._fig.neck.set(0,.36*this.S,0).applyMatrix4(t),this._fig.head.set(0,.59*this.S,0).applyMatrix4(t),this._fig}update(t,e){let n=this.S,[s,r,o,a,c,l,h,u,p,f,m,y]=this._v;r.copy(t.pelvisUp).normalize(),o.copy(t.back).addScaledVector(r,-t.back.dot(r)).normalize(),s.crossVectors(r,o).normalize(),Hl(s,r,o,this.pelvisG.quaternion),t.hipTwist&&this.pelvisG.quaternion.multiply(this._q.setFromAxisAngle(kl,t.hipTwist)),this.pelvisG.position.copy(t.pelvis),this.pelvisG.updateMatrix(),s.set(1,0,0).applyQuaternion(this.pelvisG.quaternion),o.set(0,0,1).applyQuaternion(this.pelvisG.quaternion),c.copy(t.chestUp).normalize(),l.copy(t.back).addScaledVector(c,-t.back.dot(c)).normalize(),a.crossVectors(c,l).normalize(),Hl(a,c,l,this.chestG.quaternion),t.twist&&this.chestG.quaternion.multiply(this._q.setFromAxisAngle(kl,t.twist)),this.chestG.position.copy(t.pelvis).addScaledVector(r,.1*n);let g=Math.sin(t.breath||0);this.chestG.scale.set(1+.007*g,1+.003*g,1+.016*g),this.chestG.updateMatrix(),a.set(1,0,0).applyQuaternion(this.chestG.quaternion),l.set(0,0,1).applyQuaternion(this.chestG.quaternion);for(let d=0;d<2;d++){let x=d===0?-1:1,_=t.hands[d],M=this.shoulders[d].copy(this.shoulderLocal[d]).applyMatrix4(this.chestG.matrix);y.subVectors(_.p,M);let S=y.length()||1,b=Wt(y.dot(c)/S,0,1);M.addScaledVector(c,.034*n*b).addScaledVector(a,-x*.018*n*b);let v=Wt((M.y-_.p.y)/.4,-1,1);p.copy(a).multiplyScalar(x*(.8-.35*Math.max(0,v))).addScaledVector(c,-.6+.9*Math.max(0,v)).addScaledVector(l,.5+.3*Math.max(0,v)),t.elbowPole&&(p.copy(t.elbowPole).x*=x),Vu(M,_.p,this.upperArm,this.foreArm,p,this.elbows[d],this.handEnds[d]);let E=h.subVectors(this.handEnds[d],this.elbows[d]).normalize();this.wrists[d].copy(this.elbows[d]).addScaledVector(E,this.wristAt),this.arms[d].update(M,this.elbows[d],this.wrists[d],l);let C=u.subVectors(this.elbows[d],M).normalize(),R=this.shoulderCaps[d];R.position.copy(M),R.quaternion.setFromUnitVectors(kl,C);let I=this.hands[d],L=u.copy(E);_.attached&&L.lerp(Gu,.4).normalize();let O=_.attached||_.reaching?f.copy(_.n):f.copy(a).multiplyScalar(x).addScaledVector(l,.35);O.addScaledVector(L,-O.dot(L)),O.lengthSq()<1e-6&&O.copy(l),O.normalize();let z=m.crossVectors(L,O).normalize();Hl(z,L,O,I.quaternion),I.position.copy(this.wrists[d]);let H=_.attached?1:_.reaching?.12:.4;this.curl[d]+=(H-this.curl[d])*Math.min(1,e*11),I.morphTargetInfluences[0]=this.curl[d]}for(let d=0;d<2;d++){let x=d===0?-1:1,_=t.feet[d],M=this.hips[d].copy(this.hipLocal[d]).applyMatrix4(this.pelvisG.matrix),S=this.footDirs[d];t.kneePole?(p.copy(t.kneePole).x*=x,Vu(M,_.ankle,this.thigh,this.shin,p,this.knees[d],this.ankles[d]),S.subVectors(_.toe,this.ankles[d]),S.lengthSq()<1e-6&&S.set(0,-.3,-1),S.normalize()):(this._plant[d]+=((_.attached||_.reaching?1:0)-this._plant[d])*Math.min(1,e*10),this.placeLeg(M,_,x,s,r,o,t.wallZ,this._plant[d],this.knees[d],this.ankles[d],S)),this.legs[d].update(M,this.knees[d],this.ankles[d],o);let b=this.legLoops[d],v=h.subVectors(this.knees[d],M).normalize();b.position.copy(M).addScaledVector(v,.112*n),b.quaternion.setFromUnitVectors(Xv,v);let E=this.risers[d],C=u.copy(b.position).addScaledVector(o,.08*n),R=f.set(x*.085*n,.04*n,.1*n).applyMatrix4(this.pelvisG.matrix);E.position.copy(C),m.subVectors(R,C);let I=m.length()||.001;E.quaternion.setFromUnitVectors(kl,m.divideScalar(I)),E.scale.set(1,I,1);let L=this.shoes[d],O=u.set(0,1,0).addScaledVector(S,-S.y).normalize(),z=f.copy(S).negate(),H=m.crossVectors(O,z).normalize();O.crossVectors(z,H).normalize(),Hl(H,O,z,L.quaternion),L.position.copy(this.ankles[d])}if(t.look){let d=h.copy(this.headG.position).applyMatrix4(this.chestG.matrix),x=u.subVectors(t.look,d).applyQuaternion(this._q.copy(this.chestG.quaternion).invert()),_=Wt(-Math.atan2(x.x,-x.z),-.95,.95),M=Wt(Math.atan2(x.y,Math.hypot(x.x,x.z)),-.5,.6);this._headQ.setFromEuler(this._e.set(M,_,0)),this.headG.quaternion.slerp(this._headQ,Math.min(1,e*3.2))}if(this.pony){let d=this.pony;this.headG.updateMatrix();let x=this._headM.multiplyMatrices(this.chestG.matrix,this.headG.matrix);d.base.copy(d.baseLocal).applyMatrix4(x);let _=h.set(0,.1*n,0).applyMatrix4(x);d.init||(d.mid.copy(d.base).add(u.set(0,-.08,.05)),d.tip.copy(d.mid).add(u.set(0,-.12,.01)),d.pMid.copy(d.mid),d.pTip.copy(d.tip),d.init=!0);let M=Math.min(e,1/30);for(let[S,b]of[[d.mid,d.pMid],[d.tip,d.pTip]]){let v=(S.x-b.x)*.92,E=(S.y-b.y)*.92,C=(S.z-b.z)*.92;b.copy(S),S.x+=v,S.y+=E-9.8*M*M,S.z+=C}for(let S=0;S<3;S++){L0(d.base,d.mid,.09*n,!0),L0(d.mid,d.tip,.12*n,!1);for(let b of[d.mid,d.tip]){let v=u.subVectors(b,_);v.length()<.112*n&&b.copy(_).addScaledVector(v.normalize(),.112*n);let C=u.subVectors(b,this.chestG.position).dot(l);C<.085*n&&b.addScaledVector(l,.085*n-C)}}d.tube.update(d.base,d.mid,d.tip,l)}}},Zv=new A;function L0(i,t,e,n){let s=Zv.subVectors(t,i),r=s.length()||1e-6,o=(r-e)/r;n?t.addScaledVector(s,-o):(i.addScaledVector(s,o*.3),t.addScaledVector(s,-o*.7))}var Wl=new St;function $v(i,t){return Wl.set(i),new St(Wl.r*t,Wl.g*t,Wl.b*t)}function Jv(i,t,e,n){let s=d=>{let x=0;for(;x<i.length-2&&i[x+1].y<d;)x++;let _=i[x],M=i[x+1],S=Wt((d-_.y)/(M.y-_.y),0,1);return{rx:_.rx+(M.rx-_.rx)*S,rz:_.rz+(M.rz-_.rz)*S,cz:_.cz+(M.cz-_.cz)*S}},r=i[i.length-1].y,o=30,a=56,c=a+1,l=[],h=[],u=[],p=new St(n),f=e.thick*t*.45;for(let d=0;d<o;d++){let x=Math.pow(d/(o-1),1.35),_=Math.pow(x,1/.85);for(let M=0;M<c;M++){let S=M/a*Math.PI*2,b=-Math.sin(S),v=Math.abs(Math.cos(S)),E=b>0?e.side+(e.front-e.side)*Math.pow(b,1.5):e.side+(e.back-e.side)*Math.pow(-b,1.1);b>0&&(E-=.012*Math.exp(-(((v-.72)/.16)**2))),E*=t;let C=r-(r-E)*x,R=s(C),I=Wt(_/.22,0,1),L=.2+.8*I*I*(3-2*I),O=e.tousle?e.tousle*t*(.5+.5*Math.sin(S*11+_*6)*Math.cos(S*5-_*9))*(1-_*.5)*L:0,z=e.thick*t*(.45+.55*Math.sin(Math.min(1,_*1.3)*Math.PI*.5))*(1-Math.pow(_,6)*.93),H=1.012,X=Math.cos(S)*(R.rx*H+z+O),G=R.cz+Math.sin(S)*(R.rz*H+z+O);l.push(X,C,G);let V=.93+.07*(Math.sin(S*17+_*(e.sweep?1.5:5))*.5+Math.sin(S*41+_*3)*.3);h.push(p.r*V,p.g*V,p.b*V)}}for(let d=0;d<o-1;d++)for(let x=0;x<a;x++){let _=d*c+x,M=_+1,S=_+c,b=S+1;u.push(_,M,S,M,b,S)}let m=l.length/3;l.push(0,r+f+.002*t,s(r).cz),h.push(p.r*.93,p.g*.93,p.b*.93);for(let d=0;d<a;d++)u.push(d,m,d+1);let y=new se;y.setAttribute("position",new Ut(l,3)),y.setAttribute("color",new Ut(h,3)),y.setIndex(u),y.computeVertexNormals();let g=y.attributes.normal;for(let d=0;d<o;d++){let x=d*c,_=x+a,M=g.getX(x)+g.getX(_),S=g.getY(x)+g.getY(_),b=g.getZ(x)+g.getZ(_),v=Math.hypot(M,S,b)||1;g.setXYZ(x,M/v,S/v,b/v),g.setXYZ(_,M/v,S/v,b/v)}return y}function jv(i,t){let e=-t,n=(a,c,l)=>new A(a*i,c*i,l*i),s=a=>{let c=[],l=[{y:0,rx:.0255,rz:.0165},{y:.02,rx:.033,rz:.0175},{y:.05,rx:.04,rz:.016},{y:.08,rx:.0415,rz:.014},{y:.094,rx:.039,rz:.011}].map(y=>({y:y.y*i,rx:y.rx*i,rz:y.rz*i,cz:-a*.004*i*(y.y/.094)})),h=$i(l,{segs:14,exponent:3});c.push({pos:Array.from(h.attributes.position.array),idx:Array.from(h.index.array)});let u=[.029,.0098,-.0092,-.0272],p=[.07,.078,.072,.057],f=[.14,.2,.14],m=[.5,1.25,.75];for(let y=0;y<4;y++){let g=p[y],d=[g*.46,g*.3,g*.24],x=.0088-y*3e-4-(y===3?9e-4:0),_=[],M=[],S=n(e*u[y],.088-Math.abs(y-1.2)*.003,-a*.004),b=0,v=(1-a)*(y-1.5)*-.05*e;_.push(S.clone()),M.push(x*i);for(let E=0;E<3;E++){b+=f[E]+(m[E]-f[E])*a*(y===3?1.06:1);let C=new A(Math.sin(v),Math.cos(b),-Math.sin(b)).normalize(),R=S.clone().addScaledVector(C,d[E]*i*.5);S=S.clone().addScaledVector(C,d[E]*i),_.push(R),M.push((x-E*8e-4)*i),_.push(S.clone()),M.push((x-(E+1)*8e-4+(E<2?4e-4:-4e-4))*i)}c.push(Bu(_,M,{radial:7,up:new A(1,0,0),flat:.9}))}{let y=n(e*.026,.022,-.006-a*.004),g=new A(e*(.78-.3*a),.6+.1*a,-.2-.55*a).normalize(),d=new A(e*(.5-.45*a),.85,-.2-.75*a).normalize(),x=y.clone().addScaledVector(g,.036*i),_=x.clone().addScaledVector(d,.03*i),M=[y,y.clone().lerp(x,.5),x,x.clone().lerp(_,.5),_];c.push(Bu(M,[.0125,.0112,.0102,.0094,.0082].map(S=>S*i),{radial:7,up:new A(0,.3,1).normalize(),flat:.92}))}return E0(c)},r=s(0),o=s(1);return r.morphAttributes.position=[o.attributes.position],r.morphAttributes.normal=[o.attributes.normal],r.morphTargetsRelative=!1,r}function Kv(i,t){let e=[{f:-.076,rx:.019,ry:.024,cy:-.034,cx:0},{f:-.068,rx:.03,ry:.041,cy:-.031,cx:0},{f:-.045,rx:.036,ry:.052,cy:-.026,cx:0},{f:-.012,rx:.039,ry:.052,cy:-.027,cx:0},{f:.02,rx:.041,ry:.045,cy:-.033,cx:0},{f:.055,rx:.043,ry:.038,cy:-.041,cx:.002},{f:.09,rx:.043,ry:.032,cy:-.048,cx:.004},{f:.125,rx:.038,ry:.026,cy:-.055,cx:.008},{f:.152,rx:.028,ry:.019,cy:-.06,cx:.012},{f:.17,rx:.016,ry:.012,cy:-.063,cx:.015},{f:.178,rx:.005,ry:.005,cy:-.064,cx:.016}],n=new Set([4,6]),s=e.map(a=>({y:a.f*i,rx:a.rx*i,rz:a.ry*i,cz:a.cy*i,cx:-t*a.cx*i})),o=$i(s,{segs:24,exponent:2.2,color:(a,c,l,h,u)=>{let p=Math.round(h*(e.length-1)),f=-Math.sin(u);return f>.3||p>=e.length-2?Bv:n.has(p)&&f<-.35?Hv:Ov}});return o.rotateX(-Math.PI/2),o}var Ji=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)},jn=(i,t)=>Math.pow(Math.max(0,i),t),aa=(i,t,e,n,s,r)=>Math.exp(-(((i-e)/s)**2+((t-n)/r)**2)),Yl={jug:{rx:1,ry:.74,depth:.86,bolt:[0,-.2],height(i,t,e){let n=jn(1-e*e,.42),s=aa(i,t,0,.36,.62,.2)*.5,r=aa(i,t,0,.1,.9,.2)*.14;return n*(.86-s+r)*(.82+.18*Ji(-.74,.1,t))}},top:{rx:1,ry:.7,depth:.82,bolt:[0,-.22],height(i,t,e){let n=jn(1-e*e,.4),s=aa(i,t,0,.34,.72,.2)*.48;return n*(.82-s)*(.84+.16*Ji(-.7,.1,t))}},edge:{rx:1,ry:.4,depth:.5,bolt:[0,-.06],height(i,t,e){let n=jn(1-Math.pow(Math.abs(i),2.6),.5),s=Ji(-.4,.22,t)*(1-Ji(.3,.4,t)*.9);return n*s*.5*jn(1-e**6,.5)}},crimp:{rx:1,ry:.3,depth:.32,bolt:[0,-.04],height(i,t,e){let n=jn(1-Math.pow(Math.abs(i),2.4),.5),s=Ji(-.3,.16,t)*(1-Ji(.22,.3,t)*.92);return n*s*.32*jn(1-e**6,.5)}},sloper:{rx:1,ry:.78,depth:.42,bolt:[.1,-.1],height(i,t,e){return jn(1-e*e,.75)*.42*(.9+.1*Ji(-.5,.5,t))}},pinch:{rx:.36,ry:1,depth:.6,bolt:[0,0],height(i,t,e){return jn(1-Math.pow(Math.abs(i)/.36,3),.5)*jn(1-Math.abs(t)**3.2,.5)*.6*(1-.18*aa(i,t,0,0,1,.3))}},pocket:{rx:.95,ry:.82,depth:.52,bolt:[0,-.42],height(i,t,e){return jn(1-e*e,.5)*.52*(1-.82*aa(i,t,0,.08,.34,.24))}},foot:{rx:1,ry:.8,depth:.62,bolt:[0,-.05],height(i,t,e){return jn(1-e*e,.5)*.62*(.8+.2*Ji(-.5,.3,t))}}},Xl=9,ql=26,Wu=new Map;function Qv(i,t,e){let n=`${i}:${t}:${e?1:0}`;if(Wu.has(n))return Wu.get(n);let s=Yl[i]||Yl.jug,r=Le(t*977+i.length*131+(e?7:0)),o=Array.from({length:8},()=>r()*Math.PI*2),a=e?.16:.07,c=_=>1+a*(Math.sin(_*2+o[0])*.5+Math.sin(_*3+o[1])*.35+Math.sin(_*5+o[2])*.15),l=(_,M)=>1+(e?.2:.06)*(Math.sin(_*3.3+o[3])*Math.sin(M*2.9+o[4])+.5*Math.sin(_*6.1+M*4.3+o[5])),h=e?0:.045,u=ql+1,p=[],f=[],m=[],y=(_,M)=>{let S=M/ql*Math.PI*2,b=_*c(S),v=Math.cos(S)*b*s.rx,E=Math.sin(S)*b*s.ry;return[v,E]};for(let _=0;_<=Xl;_++){let M=1-Math.pow(1-_/Xl,1.45);for(let S=0;S<u;S++){let[b,v]=y(M,S),E=Math.max(0,s.height(b,v,M))*l(b,v)+h*(e?0:1);p.push(b,v,E),m.push(E)}}for(let _=0;_<u;_++){let[M,S]=y(1,_);p.push(M*1.012,S*1.012,e?-.03:0),m.push(0)}for(let _=0;_<Xl+1;_++)for(let M=0;M<ql;M++){let S=_*u+M,b=S+1,v=S+u,E=v+1;_===0?f.push(S,v,E):f.push(S,v,b,b,v,E)}let g=new se;g.setAttribute("position",new Ut(p,3)),g.setIndex(f),g.computeVertexNormals();let d=g.attributes.normal;for(let _=0;_<=Xl+1;_++){let M=_*u,S=M+ql,b=d.getX(M)+d.getX(S),v=d.getY(M)+d.getY(S),E=d.getZ(M)+d.getZ(S),C=Math.hypot(b,v,E)||1;d.setXYZ(M,b/C,v/C,E/C),d.setXYZ(S,b/C,v/C,E/C)}for(let _=0;_<u;_++)d.setXYZ(_,0,0,1);let x={pos:g.attributes.position.array,nor:d.array,idx:f,depth:s.depth,bolt:s.bolt,T:s};return Wu.set(n,x),x}var ca=new je,D0=new je,wr=new te,F0=new Qt,la=new A,Xu=new A,ui=new A,Zl=new A(0,0,1),Er=new St,t_=new St("#f1eee7"),Es=new A,Tr=new A;function N0(i,t=wr){la.set(i.n.x,i.n.y,i.n.z).normalize(),ca.setFromUnitVectors(Zl,la),D0.setFromAxisAngle(Zl,i.rot||0),ca.multiply(D0);let e=i.size*.5;return Xu.set(e,e,e),ui.set(i.x,i.y,i.z),t.compose(ui,ca,Xu)}function $l(i,{colorOf:t,chalk:e=.6,rock:n=!1,seed:s=1,material:r}={}){let o=Le(s),a=[],c=[],l=[],h=[],u=[],p=[],f=0;for(let x of i){let _=Qv(x.type,(x.v||0)%5,n);N0(x,wr),F0.getNormalMatrix(wr);let M=.95+o()*.09,S=(x.chalk!=null?x.chalk:e)*(.65+o()*.55)*(x.type==="foot"?.35:1),b=_.pos.length/3;for(let v=0;v<b;v++){let E=_.pos[v*3],C=_.pos[v*3+1],R=_.pos[v*3+2];ui.set(E,C,R).applyMatrix4(wr),Es.set(_.nor[v*3],_.nor[v*3+1],_.nor[v*3+2]).applyMatrix3(F0).normalize(),a.push(ui.x,ui.y,ui.z),c.push(Es.x,Es.y,Es.z),h.push(E*x.size*4,C*x.size*4),Er.set(t(x,ui)).multiplyScalar(M);let I=Wt(Es.y*1.2+.25,0,1),L=Wt(R/_.depth,0,1),O=Wt(S*(.25+I*.9)*(.35+L*.9),0,1);Er.multiplyScalar(.9+.1*L),Er.lerp(t_,O*.5),l.push(Er.r,Er.g,Er.b)}for(let v of _.idx)u.push(f+v);f+=b,!n&&x.type!=="foot"&&p.push(x,_)}let m=new se;m.setAttribute("position",new Ut(a,3)),m.setAttribute("normal",new Ut(c,3)),m.setAttribute("color",new Ut(l,3)),m.setAttribute("uv",new Ut(h,2)),m.setIndex(u);let y=r||new Ie({vertexColors:!0,roughness:.84,metalness:0,normalMap:Ss(2,1.2),normalScale:new ut(.45,.45)}),g=new oe(m,y);g.castShadow=!0,g.receiveShadow=!0;let d=new Me;if(d.add(g),p.length){let x=new en(.0085,.0085,.006,10);x.rotateX(Math.PI/2);let _=new cs(x,new Ie({color:"#3c3b39",roughness:.45,metalness:.6}),p.length/2);for(let M=0;M<p.length;M+=2){let S=p[M],b=p[M+1];N0(S,wr);let[v,E]=b.bolt,C=Math.max(.05,b.T.height(v,E,Math.hypot(v/b.T.rx,E/b.T.ry))+.03);ui.set(v,E,C).applyMatrix4(wr),la.set(S.n.x,S.n.y,S.n.z).normalize(),ca.setFromUnitVectors(Zl,la),_.setMatrixAt(M/2,new te().compose(ui,ca,Xu.set(1,1,1)))}_.receiveShadow=!0,d.add(_)}return d}function qu(i,{lightDir:t,chalk:e=.5,shadow:n=.34,seed:s=3}={}){let r=Le(s),o=new Me;o.userData.noAO=!0;let a=(h,u,p,f,m)=>{if(!h.length)return;let y=[],g=[],d=[],x=[];h.forEach((S,b)=>{let v=Es.set(S.h.n.x,S.h.n.y,S.h.n.z).normalize();Tr.set(0,1,0).addScaledVector(v,-v.y).normalize();let E=la.crossVectors(Tr,v).normalize(),C=ui.set(S.h.x,S.h.y,S.h.z).addScaledVector(v,S.lift).addScaledVector(E,S.ox).addScaledVector(Tr,S.oy),R=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[I,L]of R)y.push(C.x+E.x*I*S.rx+Tr.x*L*S.ry,C.y+E.y*I*S.rx+Tr.y*L*S.ry,C.z+E.z*I*S.rx+Tr.z*L*S.ry),g.push(I*.5+.5,L*.5+.5),d.push(S.a,S.a,S.a);x.push(b*4,b*4+1,b*4+2,b*4,b*4+2,b*4+3)});let _=new se;_.setAttribute("position",new Ut(y,3)),_.setAttribute("uv",new Ut(g,2)),_.setAttribute("color",new Ut(d,3)),_.setIndex(x);let M=new oe(_,new _n({map:u,color:p,transparent:!0,opacity:f,depthWrite:!1,blending:m,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!0}));M.renderOrder=1,o.add(M)},c=[],l=[];for(let h of i){let u=h.size*.5;if(n>0){let p=t?-t.x:.3,f=t?-t.y:-.8,m=Math.hypot(p,f)||1,y=(Yl[h.type]||Yl.jug).depth*u;c.push({h,lift:.0015,ox:p/m*y*.5,oy:f/m*y*.75,rx:u*1.5,ry:u*1.45,a:.65+r()*.3})}e>0&&h.type!=="foot"&&!h.extra&&l.push({h,lift:.002,ox:(r()-.5)*u*.5,oy:u*(.35+r()*.4),rx:u*(1.7+r()*.8),ry:u*(1.3+r()*.6),a:.5+r()*.5})}return a(c,oa(0,"40,34,28"),"#ffffff",n,Si),a(l,oa(0,"255,253,248"),"#ffffff",e*.34,Si),o}function U0(i,t){let e=new Me;e.userData.noAO=!0;let n=new Ie({color:t,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),s=new ke(.085,.019);for(let r of i){if(!r.start&&!r.finish)continue;let o=Es.set(r.n.x,r.n.y,r.n.z).normalize();for(let a of r.finish?[-1,1]:[1]){let c=new oe(s,n),l=r.size*.5+.055;c.position.set(r.x+a*l,r.y-r.size*.32,r.z).addScaledVector(o,.004),c.quaternion.setFromUnitVectors(Zl,o),c.rotateZ(a*.2),c.receiveShadow=!0,e.add(c)}}return e}var ha=new A;function Un(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ha.copy(t),ha[n]=0,ha.normalize();let l=.5*o/(o+a),h=1-ha.angleTo(i)/c;return Math.sign(ha[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ts=class i extends ln{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new A,l=new A,h=new A(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,y=new A,g=.5/o;for(let d=0,x=0;d<u.length;d+=3,x+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,p[d+0]=l.x,p[d+1]=l.y,p[d+2]=l.z,Math.floor(d/m)){case 0:y.set(1,0,0),f[x+0]=Un(y,l,"z","y",r,n),f[x+1]=1-Un(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[x+0]=1-Un(y,l,"z","y",r,n),f[x+1]=1-Un(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[x+0]=1-Un(y,l,"x","z",r,t),f[x+1]=Un(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[x+0]=1-Un(y,l,"x","z",r,t),f[x+1]=1-Un(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[x+0]=1-Un(y,l,"x","y",r,t),f[x+1]=1-Un(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[x+0]=Un(y,l,"x","y",r,t),f[x+1]=1-Un(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function B0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new se;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=O0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][p]);let m=O0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function O0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new be(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let p=0,f=h.count;p<f;p++)for(let m=0;m<e;m++){let y=h.getComponent(p,m);a.setComponent(p+u,m,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var e_=["#d8d2c8","#cbc3b6","#a7abaa","#b9b2a8"],Ar={x0:-11,x1:11,z0:-1.05,z1:18.5,eave:10.25,ridge:13.6,ridgeZ:6.4};function Ce(i,t,e,n=1.2){let s=new ln(i,t,e),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv,l=[i,t,e].indexOf(Math.max(i,t,e));for(let h=0;h<r.count;h++){let u=[r.getX(h),r.getY(h),r.getZ(h)],p=[Math.abs(o.getX(h)),Math.abs(o.getY(h)),Math.abs(o.getZ(h))],f=p.indexOf(Math.max(...p)),m=[0,1,2].filter(d=>d!==f),y=m.includes(l)?l:m[1],g=m.find(d=>d!==y);a.setXY(h,u[g]/n+f*.37,u[y]/n)}return s}function H0(i){let t=new Me;t.name="gym";let e=U=>new Ie({roughness:.9,metalness:0,...U}),n=(U,ot,st=0,D=0,bt=0,{cast:Rt=!1,receive:Et=!0}={})=>{let lt=new oe(U,ot);return lt.position.set(st,D,bt),lt.castShadow=Rt,lt.receiveShadow=Et,t.add(lt),lt},s=Ar,r=s.x1-s.x0,o=s.z1-s.z0,a=0,c=(s.z0+s.z1)/2,l=ku("ash"),h=ku("oak"),u=e({map:l.map,normalMap:l.normalMap,normalScale:new ut(.35,.35),roughness:.72}),p=e({map:h.map,normalMap:h.normalMap,normalScale:new ut(.35,.35),roughness:.75}),f=Bl(3,.5);f.repeat.set(.5,.5);let m=e({color:"#e9e3d9",roughness:.96,normalMap:f,normalScale:new ut(.25,.25)}),y=e({color:"#4d4b48",roughness:.62,metalness:.25}),g=e({color:"#3b3a39",roughness:.8}),d=hi(512,512,(U,ot,st)=>{let D=Le(3);U.fillStyle="#ffffff",U.fillRect(0,0,ot,st);for(let bt=0;bt<16e3;bt++){let Rt=D()<.5?0:255;U.fillStyle=`rgba(${Rt},${Rt},${Rt},${D()*.035})`;let Et=1+D()*1.6;U.fillRect(D()*ot,D()*st,Et,Et)}for(let bt=0;bt<8;bt++)for(let Rt=0;Rt<8;Rt++){let Et=(Rt+bt%2*.5+.25)*(ot/8),lt=(bt+.5)*(st/8);U.fillStyle="rgba(82,76,69,0.5)",U.beginPath(),U.arc(Et,lt,1.55,0,Math.PI*2),U.fill(),U.fillStyle="rgba(255,255,255,0.22)",U.beginPath(),U.arc(Et+.5,lt+.9,.9,0,Math.PI*2),U.fill()}},{repeat:!0}),x=Ss(1,1.4);{let U=[],ot=[],st=[],D=[],bt=[],Rt=new St;for(let T of i.tris){let{p:W,q:dt,r:at}=T;(dt.x-W.x)*(at.y-W.y)-(dt.y-W.y)*(at.x-W.x)<0&&([dt,at]=[at,dt]),Rt.set(e_[T.tone]);for(let mt of[W,dt,at]){U.push(mt.x,mt.y,mt.z),ot.push(T.n.x,T.n.y,T.n.z);let Q=.94+.08*(mt.y/i.top);st.push(Rt.r*Q,Rt.g*Q,Rt.b*Q),D.push(mt.x/1.6,mt.y/1.6)}for(let[mt,Q]of[[W,dt],[dt,at],[at,W]])bt.push(mt.x,mt.y,mt.z+.002,Q.x,Q.y,Q.z+.002)}let Et=new se;Et.setAttribute("position",new Ut(U,3)),Et.setAttribute("normal",new Ut(ot,3)),Et.setAttribute("color",new Ut(st,3)),Et.setAttribute("uv",new Ut(D,2));let lt=e({vertexColors:!0,map:d,normalMap:x,normalScale:new ut(.14,.14),roughness:.94});x.repeat.set(2.5,2.5);let Yt=n(Et,lt);Yt.name="wall";let It=new se;It.setAttribute("position",new Ut(bt,3));let Nt=new ir(It,new ls({color:"#7d766b",transparent:!0,opacity:.38}));t.add(Nt);let P=i.z(0,i.top-.01);n(Ce(r+.4,.14,P+1.25),u,0,i.top+.07,(P-1.2)/2+.02),n(new ke(r+.4,s.eave-i.top+.4),m,0,(s.eave+i.top)/2+.2,s.z0+.03)}let _=w0(11,[203,197,188]),M=e({map:_,roughness:.55,normalMap:Bl(8,.35),normalScale:new ut(.12,.12),envMapIntensity:.7});_.repeat.set(7,6),M.normalMap.repeat.set(5,4);let S=n(new ke(r+4,o+4),M,a,0,c);S.rotation.x=-Math.PI/2;{let U=[];for(let st=s.x0+3.66;st<s.x1;st+=3.66)U.push(st,.002,2.6,st,.002,s.z1);for(let st=6.6;st<s.z1;st+=4)U.push(s.x0,.002,st,s.x1,.002,st);let ot=new se;ot.setAttribute("position",new Ut(U,3)),t.add(new ir(ot,new ls({color:"#8e877c",transparent:!0,opacity:.45})))}let b=Bl(5,.9),v=e({color:"#5b6166",roughness:.86,normalMap:b,normalScale:new ut(.35,.35)}),E=e({color:"#62686c",roughness:.86,normalMap:b,normalScale:new ut(.35,.35)}),C=r/6;for(let U=0;U<6;U++){let ot=s.x0+C/2+U*C;n(new Ts(C-.025,.32,2.5,4,.045),U%2?E:v,ot,.17,1.27,{cast:!0})}n(Ce(r,.14,.06),u,0,.07,2.56);let R=hi(1024,512,(U,ot,st)=>{let D=U.createLinearGradient(0,0,0,st);D.addColorStop(0,"#dfe7ea"),D.addColorStop(.55,"#f0efe8"),D.addColorStop(1,"#e4e3d6"),U.fillStyle=D,U.fillRect(0,0,ot,st);let bt=Le(9);for(let Rt=0;Rt<3;Rt++){let Et=90+Rt*50;for(let lt=0;lt<Et;lt++){let Yt=bt()*ot,It=st*(.42+Rt*.16),Nt=It+bt()*st*.5-Math.sin(Yt*.012+Rt)*st*.08,P=26+bt()*46,T=U.createRadialGradient(Yt,Nt,0,Yt,Nt,P),W=[[178,184,170],[156,166,146],[134,146,124]][Rt],dt=.22+bt()*.18;T.addColorStop(0,`rgba(${W[0]+bt()*14},${W[1]+bt()*14},${W[2]},${dt})`),T.addColorStop(1,`rgba(${W[0]},${W[1]},${W[2]},0)`),U.fillStyle=T,U.fillRect(Yt-P,Nt-P,P*2,P*2)}}}),I=(U,ot)=>{let st=new _n({map:U,side:De});return st.color.setScalar(ot),st},L=n(new ke(o,s.eave-.9),I(R,1.9),s.x0-.08,.9+(s.eave-.9)/2,c,{receive:!1});L.rotation.y=Math.PI/2,n(Ce(.5,.9,o),m,s.x0-.2,.45,c),n(Ce(.42,.05,o),u,s.x0-.02,.925,c);let O=2.2;for(let U=s.z0+.25;U<=s.z1+.01;U+=O*2)n(Ce(.22,s.eave,.34),u,s.x0+.1,s.eave/2,U,{cast:!1});for(let U=s.z0+.25+O;U<=s.z1;U+=O*2)n(Ce(.05,s.eave-.9,.06),y,s.x0+.02,.9+(s.eave-.9)/2,U);for(let U of[3.9,6.9])n(Ce(.05,.06,o),y,s.x0+.02,U,c);let z=n(new ke(o,s.eave),m,s.x1,s.eave/2,c);z.rotation.y=-Math.PI/2,n(Ce(.04,3.2,12.4),g,s.x1-.02,2.1,9.2);for(let U=3.05;U<=15.36;U+=.11)n(Ce(.045,3.2,.06),p,s.x1-.06,2.1,U);n(Ce(.09,.06,12.5),p,s.x1-.05,3.73,9.2);let H=n(new ke(r,s.eave),m,0,s.eave/2,s.z1);H.rotation.y=Math.PI;let X=n(new ke(r-3,3.6),I(R,1.7),0,7.2,s.z1-.05,{receive:!1});X.rotation.y=Math.PI;for(let U=s.x0+1.5;U<=s.x1-1.4;U+=3.8)n(Ce(.06,3.6,.06),y,U,7.2,s.z1-.08);let G=new _n({color:"#f3f5f4",side:De});G.color.multiplyScalar(2.6);let tt=e({map:l.map,color:"#f1e6d6",roughness:.8,side:De}),V=(U,ot,st)=>{let D=Math.hypot(ot-U,s.ridge-s.eave),bt=Math.atan2(s.ridge-s.eave,ot-U),Rt=new ke(r+.4,D),Et=Rt.attributes.uv;for(let Yt=0;Yt<Et.count;Yt++)Et.setXY(Yt,Et.getY(Yt)*D/1.2,Et.getX(Yt)*r/1.2);let lt=n(Rt,st,0,(s.eave+s.ridge)/2,(U+ot)/2,{receive:!1});return lt.rotation.x=Math.PI/2-bt,{len:D,ang:bt}},J=V(s.z0,s.ridgeZ,G),it=V(s.z1,s.ridgeZ,tt);for(let U=s.x0;U<=s.x1+.01;U+=O)for(let[ot,st]of[[s.z0,J],[s.z1,it]]){let D=n(Ce(.16,.46,st.len),u,U,(s.eave+s.ridge)/2-.24,(ot+s.ridgeZ)/2);D.rotation.x=-st.ang}for(let U=s.x0+O;U<s.x1;U+=O*2)n(Ce(.14,.32,o-.2),u,U,s.eave-.05,c);for(let U=1;U<5;U++){let ot=U/5;n(Ce(r,.05,.06),y,0,s.eave+(s.ridge-s.eave)*ot-.03,s.z0+(s.ridgeZ-s.z0)*ot)}for(let U=1;U<6;U++){let ot=U/6;n(Ce(r,.12,.14),u,0,s.eave+(s.ridge-s.eave)*ot-.12,s.z1+(s.ridgeZ-s.z1)*ot)}n(Ce(r,.4,.22),u,0,s.ridge-.34,s.ridgeZ),n(Ce(r,.3,.2),u,0,s.eave-.02,s.z0+.12);let yt=new or;yt.moveTo(s.z0,s.eave),yt.lineTo(s.ridgeZ,s.ridge),yt.lineTo(s.z1,s.eave),yt.lineTo(s.z0,s.eave);let $=new Mo(yt),N=n($,G,s.x0-.06,0,0,{receive:!1});N.rotation.y=-Math.PI/2;let k=n($,e({color:"#e9e3d9",roughness:.96,side:De}),s.x1+.02,0,0);k.rotation.y=-Math.PI/2;let K=e({color:"#565a5c",roughness:.95,normalMap:ra(1),normalScale:new ut(.4,.4)});K.normalMap.repeat.set(6,3);let ht=(U,ot,st=2.4,D=0)=>{let bt=new Me;bt.position.set(U,0,ot),bt.rotation.y=D,t.add(bt);let Rt=(Et,lt,Yt,It,Nt,P=!0)=>{let T=new oe(Et,lt);T.position.set(Yt,It,Nt),T.castShadow=P,T.receiveShadow=!0,bt.add(T)};Rt(Ce(st,.36,.6),u,0,.18,0),Rt(new Ts(st-.06,.09,.54,3,.03),K,0,.405,0),bt.updateMatrixWorld(!0);for(let Et of[...bt.children])Et.applyMatrix4(bt.matrix),t.add(Et);t.remove(bt)};ht(-7.6,6.6,3),ht(7.4,6.2,2.4),ht(-9.6,12.5,2.4,Math.PI/2);let et=["#7d8a66","#6c7a58","#8b9773"].map(U=>e({color:U,roughness:.85})),vt=e({color:"#4f463a",roughness:1}),Dt=e({color:"#75634f",roughness:.95}),ft=(U,ot,st=1,D=1)=>{n(Ce(1*st,.6,1*st),u,U,.3,ot,{cast:!0}),n(new ln(.9*st,.03,.9*st),vt,U,.595,ot);let bt=Le(D*977),Rt=3.1+bt()*1.2,Et=(bt()-.5)*.12,lt=n(new en(.025,.05,Rt,7),Dt,U+Et*Rt*.5,.6+Rt/2,ot,{cast:!0});lt.rotation.z=-Et;for(let Yt=0;Yt<70;Yt++){let It=.45+bt()*.6,Nt=.2+(1-Math.abs(It-.75)*1.6)*.7,P=bt()*Math.PI*2,T=Nt*Math.sqrt(bt()),W=n(new ds(.07+bt()*.1,1),et[Yt%3],U+Et*Rt*It+Math.cos(P)*T,.6+Rt*It,ot+Math.sin(P)*T,{cast:!0});W.scale.set(1,.55+bt()*.25,1),W.rotation.set(bt(),bt()*3,bt())}};ft(-9.9,4.3,1,1),ft(-9.9,9.2,1.1,2),ft(9.9,16.4,1,3),ft(-9.9,16.6,1,4);{let U=s.x1-.25,ot=1.9,st=1.8,D=1.5;n(Ce(.4,.04,st),u,U,D,ot,{cast:!0}),n(Ce(.4,.04,st),u,U,.04,ot);for(let Et of[.52,1])n(Ce(.4,.03,st),u,U,Et,ot);for(let Et of[-st/2,0,st/2])n(Ce(.4,D,.04),u,U,D/2,ot+Et,{cast:!0});let bt=Le(31),Rt=["#8b8f7a","#a79b88","#6c7278","#b9a58a","#7d6f62"].map(Et=>e({color:Et,roughness:1}));for(let Et=0;Et<7;Et++){let lt=Et%3,Yt=Et%2;n(new Ts(.26,.2+bt()*.16,.3+bt()*.3,2,.05),Rt[Et%5],U,[.17,.66,1.14][lt],ot+(Yt?.45:-.45)+(bt()-.5)*.2,{cast:!0})}}let Ot=hi(256,320,(U,ot,st)=>{U.fillStyle="#ece6db",U.fillRect(0,0,ot,st),U.strokeStyle="#6b6660",U.lineWidth=3.5,U.lineJoin="round",U.lineCap="round",U.beginPath(),U.moveTo(74,186),U.lineTo(118,128),U.lineTo(140,156),U.lineTo(158,136),U.lineTo(186,186),U.stroke()});n(Ce(.04,1.5,1.2),p,s.x1-.03,6,9.2);let Ht=n(new ke(1.1,1.4),e({map:Ot,roughness:.95}),s.x1-.055,6,9.2);Ht.rotation.y=-Math.PI/2;let pt=e({color:"#34332f",roughness:.7,side:De});for(let[U,ot]of[[-5.5,11],[0,12.5],[5.5,11]])n(new en(.005,.005,3.2,4),y,U,s.eave-1.6,ot),n(new en(.05,.24,.2,20,1,!0),pt,U,s.eave-3.3,ot,{cast:!1});let Bt=160,Ft=new Float32Array(Bt*3),ie=Le(77);for(let U=0;U<Bt;U++)Ft[U*3]=-10+ie()*20,Ft[U*3+1]=ie()*9,Ft[U*3+2]=.6+ie()*5;let $t=new se;$t.setAttribute("position",new be(Ft,3));let jt=new so($t,new sr({color:"#fffaf0",size:.014,transparent:!0,opacity:.32,depthWrite:!1}));jt.userData.noAO=!0,jt.frustumCulled=!1,n_(t),t.add(jt);function ne(U,ot){for(let st=0;st<Bt;st++)Ft[st*3]+=Math.sin(ot*.13+st)*.01*U,Ft[st*3+1]+=(Math.sin(ot*.07+st*1.7)*.016-.005)*U,Ft[st*3+1]<.4&&(Ft[st*3+1]=9);$t.attributes.position.needsUpdate=!0}return{group:t,update:ne,probe:new A(0,3.6,5.2),env:{background:"#e9e5dd",fog:{color:"#e9e5dd",near:30,far:90},hemi:{sky:"#f6f3ec",ground:"#cdbfa9",intensity:.2},sun:{color:"#fff6ea",intensity:2.3,dir:new A(-.36,.84,.42).normalize(),radius:5},envIntensity:.72,exposure:1}}}function n_(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh||e.name)continue;let n=e.material.uuid+(e.castShadow?"c":"")+(e.receiveShadow?"r":"");t.has(n)||t.set(n,[]),t.get(n).push(e)}for(let e of t.values()){if(e.length<2)continue;let n=e.map(a=>{a.updateMatrix();let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();c.applyMatrix4(a.matrix);for(let l of Object.keys(c.attributes))["position","normal","uv","color"].includes(l)||c.deleteAttribute(l);return c}),s=Object.keys(n[0].attributes).sort().join();if(!n.every(a=>Object.keys(a.attributes).sort().join()===s))continue;let r=B0(n,!1);if(!r)continue;let o=new oe(r,e[0].material);o.castShadow=e[0].castShadow,o.receiveShadow=e[0].receiveShadow;for(let a of e)i.remove(a);i.add(o)}}function k0(i,t,e){let n=new Me,s=new Ie({color:"#56595a",roughness:.55,metalness:.15}),r=new oe(new Ts(.3,.4,.2,3,.05),s);r.castShadow=!0,n.add(r);let o=new oe(new ln(.46,.56,.016),new Ie({color:"#7d7f7f",roughness:.5,metalness:.3}));o.position.z=-.11,o.receiveShadow=!0,n.add(o);let a=new oe(new en(.035,.028,.06,12),s);return a.position.set(0,-.22,0),n.add(a),n.position.set(i,t,e+.13),n}var sn=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function V0(i){let t=new Me;t.name="crag";let e=Ve(101),n=Ve(202),s=Ve(303),r=$=>new Ie({roughness:.95,metalness:0,...$}),o=new St,a={gray:new St("#b3ada3"),warm:new St("#c2b5a1"),cool:new St("#9d9a95"),streak:new St("#77736d"),lichen:new St("#8f977a"),olive:new St("#7c8462"),light:new St("#bdb7ab")},c=($,N,k)=>{let K=xr(e,$/3.5,N/3.5,3)*.5+.5;return k.copy(a.gray).lerp(a.warm,sn(.42,.75,K)).lerp(a.cool,sn(.5,.2,K)*.6),k},l=Ss(4,2.2),h=i.mesh;{let k=new ke(h.x1-h.x0,h.y1-h.y0,300,168);k.translate((h.x0+h.x1)/2,(h.y0+h.y1)/2,0);let K=k.attributes.position,ht=new Float32Array(K.count*3);for(let pt=0;pt<K.count;pt++){let Bt=K.getX(pt),Ft=K.getY(pt),ie=i.z(Bt,Ft);K.setZ(pt,ie),c(Bt,Ft,o);let $t=(i.z(Bt+.4,Ft)+i.z(Bt-.4,Ft)+i.z(Bt,Ft+.4)+i.z(Bt,Ft-.4))/4,jt=Wt((ie-$t)*7,-1,1);o.multiplyScalar(1+jt*.1),ht[pt*3]=o.r,ht[pt*3+1]=o.g,ht[pt*3+2]=o.b}k.setAttribute("color",new be(ht,3)),k.computeVertexNormals();let et=2048,vt=1152,Dt=hi(et,vt,pt=>{let Bt=pt.createImageData(et,vt),Ft=Le(17),ie=(h.x1-h.x0)/et,$t=(h.y1-h.y0)/vt;for(let jt=0;jt<vt;jt++){let ne=h.y1-(jt+.5)*$t;for(let U=0;U<et;U++){let ot=h.x0+(U+.5)*ie,st=1,D=0,bt=0,Rt=i.joint(ot,ne);st*=.7+.3*sn(0,.3,Rt),st*=1+.05*sn(.5,1,Rt)*(1-sn(1,1.0001,Rt));let Et=sn(.3,.8,n(ot*1.9,ne*.14)*.5+.5)*sn(14,5,ne);st*=1-.16*Et,st*=1+.05*s(ot/.6,ne/.6);let lt=Ft();lt<.05?st*=.8:lt>.94&&(st*=1.1),D=.04*(e(ot/1.3,ne/1.3)*.5+.5),bt=sn(.66,.85,s(ot/1.7+4,ne/1.7)*.5+.5)*.07*(Ft()<.6?1:.3);let Yt=(jt*et+U)*4;Bt.data[Yt]=255*Wt(st*(1+D)*(1-bt*.35),0,1),Bt.data[Yt+1]=255*Wt(st*(1-bt*.1),0,1),Bt.data[Yt+2]=255*Wt(st*(1-D)*(1-bt*.6),0,1),Bt.data[Yt+3]=255}}pt.putImageData(Bt,0,0)}),ft=k.attributes.uv,Ot=new Float32Array(ft.count*2);for(let pt=0;pt<ft.count;pt++)ft.setXY(pt,(K.getX(pt)-h.x0)/(h.x1-h.x0),(K.getY(pt)-h.y0)/(h.y1-h.y0)),Ot[pt*2]=K.getX(pt)/.7,Ot[pt*2+1]=K.getY(pt)/.7;k.setAttribute("uv1",new be(Ot,2)),l.channel=1;let Ht=new oe(k,r({vertexColors:!0,map:Dt,normalMap:l,normalScale:new ut(.55,.55),side:De,roughness:.93}));Ht.receiveShadow=!0,Ht.castShadow=!0,t.add(Ht)}let u=Ss(4,2.2).clone();u.channel=0,u.repeat.set(3,3),u.needsUpdate=!0;let p=r({vertexColors:!0,normalMap:u,normalScale:new ut(.55,.55),roughness:.93}),f=new St,m=($,N)=>c(N.x,N.y,f).multiplyScalar(1.03),y=r({vertexColors:!0,flatShading:!0}),g=($,N,k,K,ht,et,vt,Dt=3)=>{let ft=new ds(1,Dt),Ot=ft.attributes.position,Ht=Ve(vt),pt=new Float32Array(Ot.count*3);for(let Ft=0;Ft<Ot.count;Ft++){let ie=Ot.getX(Ft),$t=Ot.getY(Ft),jt=Ot.getZ(Ft),ne=1+.18*Ht(ie*1.7+jt,$t*1.7)+.07*Ht(ie*5,$t*5+jt*3);Ot.setXYZ(Ft,ie*ne*K+$,$t*ne*ht+N,jt*ne*et+k);let U=Ht(ie*3,jt*3)*.5+.5;o.copy(a.gray).lerp(a.cool,U*.6),$t>.5&&o.lerp(a.olive,sn(.5,.95,$t)*.5),pt[Ft*3]=o.r,pt[Ft*3+1]=o.g,pt[Ft*3+2]=o.b}ft.setAttribute("color",new be(pt,3)),ft.computeVertexNormals();let Bt=new oe(ft,y);return Bt.castShadow=!0,Bt.receiveShadow=!0,t.add(Bt),Bt};g(9,-14,-12,17,27,11,5,4),g(-6,-24,-14,9,24,10,6),g(25,-10,-8,10,20,9,7);let d=Le(44);for(let $=0;$<9;$++){let N=-4+d()*24,k=2.5+d()*6,K=.3+d()*.8;g(N,K*.3,k,K*1.3,K*.8,K,50+$,2)}let x=($,N)=>{let k=.12*e($/3,N/3)+.05*n($,N);return k-=Math.max(0,N-8.5)**2*.9,k-=Math.max(0,-4.6-$)**2*.7,k-=Math.max(0,$-21)**2*.5,k};{let $=new ke(42,24,120,70);$.rotateX(-Math.PI/2),$.translate(5,0,9.5);let N=$.attributes.position,k=new Float32Array(N.count*3),K=new St("#858a63"),ht=new St("#a79d7e"),et=new St("#93846c"),vt=new St("#6f7850");for(let ft=0;ft<N.count;ft++){let Ot=N.getX(ft),Ht=N.getZ(ft),pt=x(Ot,Ht);N.setY(ft,pt);let Bt=s(Ot/2.5,Ht/2.5)*.5+.5;o.copy(K).lerp(ht,sn(.4,.8,Bt)).lerp(vt,sn(.35,.1,Bt)*.6),Ht<1.6&&o.lerp(et,sn(1.6,.2,Ht)*.7),pt<-.6&&o.lerp(et,.4),k[ft*3]=o.r,k[ft*3+1]=o.g,k[ft*3+2]=o.b}$.setAttribute("color",new be(k,3)),$.computeVertexNormals();let Dt=new oe($,r({vertexColors:!0}));Dt.receiveShadow=!0,t.add(Dt)}let _={x:-390,z:-430},M=($,N)=>{let k=Math.hypot(($-_.x)*.9,N-_.z),K=-95+Math.max(0,k-200)*.27+22*xr(n,$/160,N/160,3)*sn(195,320,k);K+=Math.max(0,k-640)*.55;let ht=Math.hypot($-6,N+2);return K-=30*sn(140,25,ht),K};{let k=new ke(1800,1800,150,150);k.rotateX(-Math.PI/2),k.translate(-350,0,-380);let K=k.attributes.position,ht=new Float32Array(K.count*3),et=new St("#5f6a49"),vt=new St("#87895f"),Dt=new St("#9b927a"),ft=new St("#8e8b84");for(let Ot=0;Ot<K.count;Ot++){let Ht=K.getX(Ot),pt=K.getZ(Ot),Bt=M(Ht,pt);K.setY(Ot,Bt);let Ft=e(Ht/90,pt/90)*.5+.5;o.copy(et).lerp(vt,sn(.62,.85,Ft)*.6),o.lerp(Dt,sn(-84,-92,Bt)),o.lerp(ft,sn(90,170,Bt)*.7),ht[Ot*3]=o.r,ht[Ot*3+1]=o.g,ht[Ot*3+2]=o.b}k.setAttribute("color",new be(ht,3)),k.computeVertexNormals(),t.add(new oe(k,r({vertexColors:!0})))}{let $=new hs(330,64);$.rotateX(-Math.PI/2);let N=new oe($,new Ie({color:"#7f98a1",roughness:.32,metalness:0,envMapIntensity:.35}));N.position.set(_.x,-92,_.z),N.scale.set(1.15,1,1),t.add(N)}let S=(()=>{let $=[],N=new en(.04,.07,.5,5);N.translate(0,.25,0),$.push([N,"#5a4a3a"]);let k=[[.42,.62,.36],[.31,.52,.68],[.17,.42,.98]];for(let[Dt,ft,Ot]of k){let Ht=new lo(Dt,ft,6,1,!0);Ht.translate(0,Ot,0),$.push([Ht,"#ffffff"])}let K=[],ht=[],et=new St;for(let[Dt,ft]of $){let Ht=Dt.toNonIndexed().attributes.position;et.set(ft);for(let pt=0;pt<Ht.count;pt++){K.push(Ht.getX(pt),Ht.getY(pt),Ht.getZ(pt));let Bt=ft==="#ffffff"?.85+.15*(Ht.getY(pt)%.3)/.3:1;ht.push(et.r*Bt,et.g*Bt,et.b*Bt)}}let vt=new se;return vt.setAttribute("position",new Ut(K,3)),vt.setAttribute("color",new Ut(ht,3)),vt.computeVertexNormals(),vt})(),b=r({vertexColors:!0,flatShading:!0,roughness:.9}),v=["#5b6745","#66724c","#4f5b3e","#707b52","#58653f"].map($=>new St($)),E=($,N)=>{let k=new cs(S,b,$.length),K=new te,ht=new je,et=new A,vt=new A;return $.forEach((Dt,ft)=>{ht.setFromAxisAngle(new A(0,1,0),Dt.r),et.set(Dt.s*.9,Dt.s,Dt.s*.9),K.compose(vt.set(Dt.x,Dt.y,Dt.z),ht,et),k.setMatrixAt(ft,K),k.setColorAt(ft,v[ft%v.length])}),k.castShadow=N,k.receiveShadow=!0,t.add(k),k},C=Le(71),R=[],I=matchMedia("(pointer: coarse)").matches?900:1400;for(let $=0;$<6e3&&R.length<I;$++){let N=-1100+C()*1500,k=-1150+C()*1250;if(Math.hypot(N-6,k+2)<60)continue;let K=M(N,k);K<-86||K>140||e(N/70,k/70)>.45||R.push({x:N,y:K-.5,z:k,s:9+C()*9,r:C()*6})}E(R,!1);let L=[],O=[[-7.5,4],[-9,7],[-10.5,2],[-8.2,-2],[-12,-5],[-6.8,9.5],[21.5,5],[23,1.5],[24,8],[19.5,10.5],[-2,13.5],[4,12.8],[12,13.2],[16,12.4]];for(let[$,N]of O)L.push({x:$,y:x($,N)-.2,z:N,s:5+C()*4.5,r:C()*6});for(let $=0;$<9;$++){let N=-2+C()*22,k=-6-C()*8;L.push({x:N,y:12.2+C()*.5,z:k,s:4+C()*4,r:C()*6})}for(let $=0;$<40;$++){let N=-14-C()*60,k=-20+C()*50,K=Math.min(M(N,k),x(N,k));L.push({x:N,y:K-.3,z:k,s:6+C()*6,r:C()*6})}E(L,!0);let z=($,N,k,K,ht,et=-3,vt=-.05)=>{let Dt=Ve(ht),ft=220,Ot=[],Ht=[];for(let Ft=0;Ft<=ft;Ft++){let ie=et+(vt-et)*(Ft/ft),$t=Math.cos(ie)*$,jt=Math.sin(ie)*$,ne=N+k*(xr(Dt,Ft/26,.5,4)*.6+.55+.35*Math.abs(Dt(Ft/9,3.1)));if(Ot.push($t,-160,jt,$t,ne,jt),Ft<ft){let U=Ft*2;Ht.push(U,U+2,U+1,U+1,U+2,U+3)}}let pt=new se;pt.setAttribute("position",new Ut(Ot,3)),pt.setIndex(Ht),pt.computeVertexNormals();let Bt=new oe(pt,new _n({color:K,side:De,fog:!0}));t.add(Bt)};z(3200,260,520,"#a3aeb3",9),z(2300,150,420,"#8e9a9f",8),z(1450,60,300,"#76837f",7);let H=new oe(new Oi(4500,32,16),new Ue({side:nn,depthWrite:!1,fog:!1,uniforms:{top:{value:new St("#9db2c2")},mid:{value:new St("#d6dcdc")},bottom:{value:new St("#e7e3d9")},sunDir:{value:new A(-.55,.45,-.7).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){ float h = vDir.y; vec3 c = mix(bottom, mid, smoothstep(-0.02, 0.12, h)); c = mix(c, top, smoothstep(0.1, 0.65, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0); c += vec3(1.0,0.96,0.88) * pow(s, 24.0) * 0.18;
        gl_FragColor = vec4(c, 1.0); }`}));H.frustumCulled=!1,t.add(H);let X=hi(256,128,($,N,k)=>{let K=Le(3);for(let ht=0;ht<24;ht++){let et=N*(.2+K()*.6),vt=k*(.45+K()*.2),Dt=18+K()*34,ft=$.createRadialGradient(et,vt,0,et,vt,Dt);ft.addColorStop(0,"rgba(255,255,255,0.35)"),ft.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ft,$.fillRect(0,0,N,k)}}),G=[],tt=Le(19);for(let $=0;$<7;$++){let N=new as(new Ni({map:X,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),k=-2.8+tt()*2.6;N.position.set(Math.cos(k)*2600,380+tt()*420,Math.sin(k)*2600),N.scale.set(1400+tt()*900,500,1),t.add(N),G.push({s:N,a:k,sp:.002+tt()*.003})}let V=[],J=new se;J.setAttribute("position",new Ut([-.5,.1,0,0,0,.05,0,0,-.05,.5,.1,0,0,0,-.05,0,0,.05],3));let it=new _n({color:"#4a4844",side:De});for(let $=0;$<4;$++){let N=new oe(J,it);N.scale.setScalar(.9),t.add(N),V.push({b:N,r:26+$*9,h:22+$*4,sp:.07+$*.015,ph:$*1.7,c:new A(-70-$*10,0,-50-$*6)})}function yt($,N){for(let k of G)k.a+=k.sp*$*.02,k.s.position.x=Math.cos(k.a)*2600,k.s.position.z=Math.sin(k.a)*2600;for(let k of V){let K=N*k.sp+k.ph;k.b.position.set(k.c.x+Math.cos(K)*k.r,k.h+Math.sin(K*.7)*3,k.c.z+Math.sin(K)*k.r),k.b.rotation.y=-K;let ht=Math.sin(N*7+k.ph)>.6?1:.35;k.b.scale.y=.6+ht*.6}}return{group:t,update:yt,groundH:x,rockColor:m,rockMaterial:p,probe:new A(4,5,7),env:{background:"#dfe2df",fogExp:{color:"#dfe1dc",density:62e-5},hemi:{sky:"#d5dde2",ground:"#8e8b6f",intensity:.25},sun:{color:"#fff1dc",intensity:2.7,dir:new A(-.52,.7,.5).normalize(),radius:4},envIntensity:.85,exposure:1}}}var Jl=class{constructor(t){this.tex=oa(0),this.pool=[];for(let e=0;e<48;e++){let n=new as(new Ni({map:this.tex,color:"#f6f3ee",transparent:!0,opacity:0,depthWrite:!1}));n.visible=!1,t.add(n),this.pool.push({s:n,v:new A,life:0,max:1,size:.05})}this.i=0}emit(t,e=5,n=1,s){for(let r=0;r<e;r++){let o=this.pool[this.i++%this.pool.length];o.s.visible=!0,o.s.position.copy(t).add(new A((Math.random()-.5)*.04,(Math.random()-.3)*.04,(Math.random()-.5)*.04)),o.v.set((Math.random()-.5)*.18,.05+Math.random()*.12,Math.random()*.12+.02).multiplyScalar(n),s&&o.v.addScaledVector(s,.08*n),o.life=0,o.max=.9+Math.random()*.8,o.size=(.035+Math.random()*.05)*(.7+n*.3)}}update(t){for(let e of this.pool){if(!e.s.visible)continue;e.life+=t;let n=e.life/e.max;if(n>=1){e.s.visible=!1;continue}e.v.multiplyScalar(1-t*1.8),e.v.y+=t*.02,e.s.position.addScaledVector(e.v,t);let s=e.size*(1+n*2.2);e.s.scale.set(s,s,s),e.s.material.opacity=(1-n)*(1-n)*.55}}},ws=class{constructor(t,{color:e="#8f8878",radius:n=.0055,flat:s=!1}={}){let r=s?new ln(.024,1,.003):new en(n,n,1,6,1,!0);r.translate(0,.5,0),this.mesh=new oe(r,new Ie({color:e,roughness:.85})),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this._d=new A}set(t,e){let n=this._d.subVectors(e,t),s=n.length();this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(new A(0,1,0),n.normalize()),this.mesh.scale.set(1,Math.max(.001,s),1)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},jl=class{constructor(t){this.group=new Me,t.add(this.group),this.geo=new _o(.945,1,56),this.items=new Map,this._z=new A(0,0,1),this._n=new A}clear(){for(let t of this.items.values())this.group.remove(t.mesh);this.items.clear()}update(t,e,n){for(let[r,o]of e){let a=this.items.get(r);if(!a){let c=new oe(this.geo,new _n({transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));c.renderOrder=5;let l=t[r],h=this._n.set(l.n.x,l.n.y,l.n.z).normalize();c.quaternion.setFromUnitVectors(this._z,h),c.position.set(l.x,l.y,l.z).addScaledVector(h,.006),this.group.add(c),a={mesh:c,a:0,s:o.scale||1,base:l.size*.62+.05},this.items.set(r,a)}a.target=o.opacity,a.mesh.material.color.set(o.color||"#fbf9f4"),a.ts=o.scale||1}let s=1-Math.exp(-n/.16);for(let[r,o]of this.items){if(e.has(r)||(o.target=0),o.a+=(o.target-o.a)*s,o.s+=(o.ts-o.s)*s,o.target===0&&o.a<.01){this.group.remove(o.mesh),o.mesh.material.dispose(),this.items.delete(r);continue}o.mesh.material.opacity=o.a;let a=o.base*o.s;o.mesh.scale.set(a,a,a)}}};var G0={f:{f0:205,fs:1.17},m:{f0:112,fs:1}},i_={a:[730,1090,2440,3400],u:[640,1190,2390,3300],e:[500,1400,2450,3400],g:[340,1700,2350,3300]},s_=[80,100,140,250],W0={ah:{at:.03,dur:.29,onset:.008,release:.05,vol:1,press:.4,breath:.1,pitch:[[0,1.4],[.05,1.75],[.17,1.55],[.29,1.2]],vowel:[[0,"a"],[.2,"a"],[.29,"u"]]},grunt:{at:.26,dur:.24,onset:.012,release:.07,vol:1,press:1,breath:.08,creak:1,pitch:[[0,1.15],[.05,1.2],[.15,.85],[.24,.55]],vowel:[[0,"e"],[.24,"u"]]},ugh:{at:.62,dur:.6,onset:.06,release:.22,vol:.85,press:0,breath:.35,h:.08,pitch:[[0,1.2],[.1,1.3],[.4,.95],[.6,.78]],vowel:[[0,"u"],[.35,"u"],[.6,"g"]]}},Kl=class{constructor(){this.ctx=null,this.sound=!0,this.music=!0,this.env="gym",this.nextAmb=0,this.nextNote=0,this.nextChord=0,this.chordIdx=0}init(){if(this.ctx){this.ctx.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.amb=e.createGain(),this.amb.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.music?.32:0,this.mus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(3.2,2.6),this.verbGain=e.createGain(),this.verbGain.gain.value=.5,this.verb.connect(this.verbGain),this.verbGain.connect(this.master),this.noise=this.noiseBuffer(2,"white"),this.brown=this.noiseBuffer(4,"brown"),this.wobble=this.wobbleBuffer(3,30),this.setSound(this.sound),this.startAmbience()}noiseBuffer(t,e){let n=this.ctx,s=n.createBuffer(1,n.sampleRate*t,n.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<r.length;a++){let c=Math.random()*2-1;e==="brown"?(o=(o+.02*c)/1.02,r[a]=o*3.5):r[a]=c}return s}wobbleBuffer(t,e){let n=this.ctx,s=n.createBuffer(1,n.sampleRate*t,n.sampleRate),r=s.getChannelData(0),o=n.sampleRate/e,a=Math.random()*2-1,c=Math.random()*2-1;for(let l=0;l<r.length;l++){let h=l%o/o;l>0&&h*o<1&&(a=c,c=Math.random()*2-1),r[l]=a+(c-a)*(.5-.5*Math.cos(Math.PI*h))}return s}impulse(t,e){let n=this.ctx,s=n.sampleRate*t,r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,e)}return r}setSound(t){if(this.sound=t,!this.ctx)return;let e=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(t?1:0,e,.05),this.amb.gain.setTargetAtTime(t?1:0,e,.3)}setMusic(t){this.music=t,this.ctx&&this.mus.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.8)}setEnv(t){t===this.env&&this.ambNodes||(this.env=t,this.ctx&&this.startAmbience())}suspend(){this.ctx?.suspend?.()}resume(){this.ctx?.resume?.()}startAmbience(){let t=this.ctx;if(this.ambNodes){let s=this.ambNodes;s.g.gain.setTargetAtTime(0,t.currentTime,.5),setTimeout(()=>s.src.forEach(r=>{try{r.stop()}catch{}}),2500)}let e=t.createGain();e.gain.value=0,e.connect(this.amb);let n=[];if(this.env==="gym"){let s=t.createBufferSource();s.buffer=this.brown,s.loop=!0;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=380,s.connect(r),r.connect(e),s.start(),n.push(s),e.gain.setTargetAtTime(.09,t.currentTime,1.5)}else{let s=t.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=420,r.Q.value=.5;let o=t.createOscillator();o.frequency.value=.07;let a=t.createGain();a.gain.value=180,o.connect(a),a.connect(r.frequency);let c=t.createGain();c.gain.value=.05;let l=t.createOscillator();l.frequency.value=.045;let h=t.createGain();h.gain.value=.025,l.connect(h),h.connect(c.gain),s.connect(r),r.connect(c),c.connect(e),s.start(),o.start(),l.start(),n.push(s,o,l);let u=t.createBufferSource();u.buffer=this.brown,u.loop=!0;let p=t.createBiquadFilter();p.type="lowpass",p.frequency.value=900;let f=t.createGain();f.gain.value=.05,u.connect(p),p.connect(f),f.connect(e),u.start(),n.push(u),e.gain.setTargetAtTime(1,t.currentTime,1.5)}this.ambNodes={g:e,src:n}}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;e>this.nextAmb&&(this.env==="gym"?(Math.random()<.6?this.thud(.02+Math.random()*.02,70):this.click(.008),this.nextAmb=e+6+Math.random()*12):(this.bird(),this.nextAmb=e+3+Math.random()*8)),this.music&&this.updateMusic(e)}updateMusic(t){let e=[[146.83,220,329.63,369.99],[123.47,185,293.66,440],[98,146.83,246.94,369.99],[110,164.81,277.18,329.63]];if(t>this.nextChord){let n=e[this.chordIdx++%e.length];for(let s of n)this.pad(s,t,15);this.nextChord=t+13}if(t>this.nextNote){let n=[293.66,329.63,369.99,440,493.88,587.33,659.25],s=n[Math.floor(Math.random()*n.length)];this.piano(s,t+.05,.045),Math.random()<.3&&this.piano(n[Math.floor(Math.random()*n.length)],t+.7,.03),this.nextNote=t+4+Math.random()*6}}pad(t,e,n){let s=this.ctx,r=s.createGain();r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.03,e+4.5),r.gain.setValueAtTime(.03,e+n-5),r.gain.linearRampToValueAtTime(0,e+n);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=1100;for(let[c,l]of[["sine",0],["triangle",4]]){let h=s.createOscillator();h.type=c,h.frequency.value=t,h.detune.value=l,h.connect(o),h.start(e),h.stop(e+n+.1)}o.connect(r),r.connect(this.mus);let a=s.createGain();a.gain.value=.6,r.connect(a),a.connect(this.verb)}piano(t,e,n,s){let r=this.ctx,o=r.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+3.8);for(let[c,l]of[[1,1],[2,.28],[3,.08]]){let h=r.createOscillator();h.type="sine",h.frequency.value=t*c;let u=r.createGain();u.gain.value=l,h.connect(u),u.connect(o),h.start(e),h.stop(e+4)}o.connect(s||this.mus);let a=r.createGain();a.gain.value=.9,o.connect(a),a.connect(this.verb)}burst({at:t=0,dur:e=.1,vol:n=.1,type:s="bandpass",freq:r=1e3,q:o=1,attack:a=.004,freqEnd:c,dest:l,verb:h=.1,pan:u=0}){if(!this.ctx||!this.sound)return;let p=this.ctx,f=p.currentTime+t,m=p.createBufferSource();m.buffer=this.noise;let y=p.createBiquadFilter();y.type=s,y.frequency.value=r,y.Q.value=o,c&&y.frequency.exponentialRampToValueAtTime(c,f+e);let g=p.createGain();g.gain.setValueAtTime(0,f),g.gain.linearRampToValueAtTime(n,f+a),g.gain.exponentialRampToValueAtTime(1e-4,f+e);let d=g;if(p.createStereoPanner&&u){let x=p.createStereoPanner();x.pan.value=u,g.connect(x),d=x}if(m.connect(y),y.connect(g),d.connect(l||this.sfx),h){let x=p.createGain();x.gain.value=h,d.connect(x),x.connect(this.verb)}m.start(f,Math.random()*1.5),m.stop(f+e+.05)}tone({at:t=0,f0:e=120,f1:n=70,dur:s=.1,vol:r=.1,type:o="sine",dest:a,verb:c=0}){if(!this.ctx||!this.sound)return;let l=this.ctx,h=l.currentTime+t,u=l.createOscillator();u.type=o,u.frequency.setValueAtTime(e,h),u.frequency.exponentialRampToValueAtTime(n,h+s);let p=l.createGain();if(p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(r,h+.005),p.gain.exponentialRampToValueAtTime(1e-4,h+s),u.connect(p),p.connect(a||this.sfx),c){let f=l.createGain();f.gain.value=c,p.connect(f),f.connect(this.verb)}u.start(h),u.stop(h+s+.05)}thud(t,e){this.tone({f0:e,f1:e*.55,dur:.35,vol:t,dest:this.amb,verb:.5})}click(t){this.burst({dur:.05,vol:t,freq:2400,q:3,dest:this.amb,verb:.6,pan:Math.random()-.5})}bird(){if(!this.ctx||!this.sound)return;let t=this.ctx,e=2+Math.floor(Math.random()*3),n=2600+Math.random()*1400,s=Math.random()*1.6-.8;for(let r=0;r<e;r++){let o=t.currentTime+r*(.13+Math.random()*.06),a=t.createOscillator();a.frequency.setValueAtTime(n,o),a.frequency.linearRampToValueAtTime(n*(1.15+Math.random()*.2),o+.05),a.frequency.linearRampToValueAtTime(n*.95,o+.1);let c=t.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(.012,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+.11);let l=c;if(t.createStereoPanner){let u=t.createStereoPanner();u.pan.value=s,c.connect(u),l=u}a.connect(c),l.connect(this.amb);let h=t.createGain();h.gain.value=.4,l.connect(h),h.connect(this.verb),a.start(o),a.stop(o+.13)}}handPlace(t=.5){this.tone({f0:130,f1:70,dur:.09,vol:.09}),this.burst({dur:.08,vol:.12+t*.04,freq:900+t*400,q:1.1,verb:.08})}footPlace(){this.burst({dur:.13,vol:.12,freq:520,q:1.8,freqEnd:380,verb:.05}),this.tone({f0:1350,f1:1150,dur:.05,vol:.006,type:"triangle"})}lift(){this.burst({dur:.2,vol:.035,type:"bandpass",freq:2800,q:.7,attack:.05,freqEnd:1800,verb:0})}chalk(){for(let t=0;t<3;t++)setTimeout(()=>this.burst({dur:.14,vol:.055,freq:2600,q:.8,attack:.03,verb:.05}),t*120)}breath(t=!0,e=.03,n=0){this.burst({at:n,dur:t?1.1:.85,vol:e,freq:t?950:700,freqEnd:t?600:1e3,q:.6,attack:t?.15:.3,verb:.05})}slip(t="f",e){if(this.burst({dur:.25,vol:.12,freq:700,q:.8,freqEnd:300}),this.tone({at:.26,f0:90,f1:60,dur:.3,vol:.12}),this.tone({at:.26,f0:95,f1:80,dur:.4,vol:.02,type:"sawtooth"}),!e){let n=Object.keys(W0).filter(s=>s!==this.lastCry);e=n[Math.floor(Math.random()*n.length)]}this.lastCry=e,this.cry(e,t),e!=="ugh"&&this.breath(!0,.05,.7)}cry(t,e="f"){if(!this.ctx||!this.sound)return;let n=this.ctx,s=W0[t],r=G0[e]||G0.f,o=n.currentTime+s.at,a=o+s.dur,c=s.h||0,l=r.f0*(.94+Math.random()*.12),h=a+.4,u=(E,C)=>{let R=n.createBufferSource();R.buffer=this.wobble;let I=n.createGain();return I.gain.value=E,R.connect(I),I.connect(C),R.start(o,Math.random()*(this.wobble.duration-s.dur-.5)),R.stop(h),I},p=n.createOscillator();p.type="sawtooth",p.frequency.setValueAtTime(s.pitch[0][1]*l,o);for(let[E,C]of s.pitch)p.frequency.exponentialRampToValueAtTime(C*l,o+E+.001);let f=u(18,p.detune);s.creak&&(f.gain.setValueAtTime(18,a-.1),f.gain.linearRampToValueAtTime(140,a));let m=n.createBiquadFilter();m.type="highshelf",m.frequency.value=1100,m.gain.value=(s.press||0)*8-(s.breath||0)*14;let y=n.createGain();y.gain.setValueAtTime(0,o),y.gain.setValueAtTime(0,o+c),y.gain.linearRampToValueAtTime(1,o+c+s.onset),y.gain.setTargetAtTime(.75,o+c+s.onset,s.dur*.6),y.gain.setTargetAtTime(0,a-s.release,s.release/3);let g=n.createGain();u(.12,g.gain),p.connect(m),m.connect(g),g.connect(y);let d=n.createBufferSource();d.buffer=this.noise;let x=n.createGain(),_=s.breath||0;x.gain.setValueAtTime(0,o),x.gain.linearRampToValueAtTime(c?.5:_,o+(c||s.onset)),x.gain.linearRampToValueAtTime(_,o+c+s.onset+.03),x.gain.setTargetAtTime(0,a-s.release*.3,s.release*.6),d.connect(x);let M=n.createGain(),S=M;s_.forEach((E,C)=>{let R=n.createBiquadFilter();R.type="lowpass",s.vowel.forEach(([I,L],O)=>{let z=i_[L][C]*r.fs,H=20*Math.log10(z/(E*r.fs));O===0?(R.frequency.setValueAtTime(z,o),R.Q.setValueAtTime(H,o)):(R.frequency.linearRampToValueAtTime(z,o+I),R.Q.linearRampToValueAtTime(H,o+I))}),S.connect(R),S=R}),y.connect(M),x.connect(M);let b=n.createGain();b.gain.value=.016*s.vol,S.connect(b),b.connect(this.sfx);let v=n.createGain();v.gain.value=.12,b.connect(v),v.connect(this.verb),p.start(o),p.stop(h),d.start(o,Math.random()*.5),d.stop(h)}reject(){this.burst({dur:.18,vol:.03,freq:1800,q:.7,attack:.04})}top(){if(this.breath(!0,.05),!this.ctx)return;let t=this.ctx.currentTime+.4;this.sound&&this.piano(293.66,t,.03,this.sfx)}ui(){this.tone({f0:1250,f1:1200,dur:.035,vol:.012})}};var fe=i=>document.getElementById(i),r_="http://www.w3.org/2000/svg",Fe=(i,t={},e)=>{let n=document.createElementNS(r_,i);for(let s in t)n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},Ql=class{constructor(t){this.h=t,this.screens=["title","menu","pause","done"],this.toastTimer=0,this.lastTimer="",this.lastGrip=-1,this.buildFigure(),this.buildRouteLine(),this.buildGrip(),fe("beginBtn").addEventListener("click",()=>t.begin()),fe("pauseBtn").addEventListener("click",()=>t.pause()),fe("resumeBtn").addEventListener("click",()=>t.resume()),fe("restartBtn").addEventListener("click",()=>t.restart()),fe("routesBtn").addEventListener("click",()=>t.routes()),fe("nextBtn").addEventListener("click",()=>t.next()),fe("againBtn").addEventListener("click",()=>t.restart()),fe("doneRoutesBtn").addEventListener("click",()=>t.routes()),fe("chalkBtn").addEventListener("click",()=>t.chalk());for(let n of document.querySelectorAll("#lookSeg button"))n.addEventListener("click",()=>t.look(n.dataset.look));let e=[["optSound","optSound2","sound"],["optMusic","optMusic2","music"],["optHints","optHints2","hints"]];for(let[n,s,r]of e)for(let o of[n,s])fe(o).addEventListener("change",a=>{fe(n).checked=fe(s).checked=a.target.checked,t.setting(r,a.target.checked)})}setSettings(t){fe("optSound").checked=fe("optSound2").checked=t.sound,fe("optMusic").checked=fe("optMusic2").checked=t.music,fe("optHints").checked=fe("optHints2").checked=t.hints;for(let e of document.querySelectorAll("#lookSeg button")){let n=e.dataset.look===t.look;e.classList.toggle("on",n),e.setAttribute("aria-checked",n)}}show(t){for(let e of this.screens)fe(e).classList.toggle("hidden",e!==t)}hud(t){fe("hud").classList.toggle("hidden",!t)}loaded(){fe("loading").classList.add("gone")}fatal(t){let e=fe("loading");e.classList.add("error"),e.innerHTML=`<span>${t}</span>`}buildRouteList(t){let e=fe("routeList");e.innerHTML="";for(let n of v0){let s=document.createElement("div");s.className="loc",s.innerHTML=`<h3>${n.name}</h3><span>${n.sub}</span>`,e.appendChild(s);for(let r of ci.filter(o=>o.loc===n.id)){let o=document.createElement("button");o.className="route";let a=r.loc==="crag"?"#b8ab93":Ai[r.color],c=t[r.id];o.innerHTML=`<i class="dot" style="background:${a}"></i><span class="id">${r.id}</span><span>${r.name}</span><span class="grade">${r.grade}</span><span class="best ${c?"done":""}">${c?ea(c):""}</span>`,o.addEventListener("click",()=>this.h.pick(r.id)),e.appendChild(o)}}}setRoute(t){fe("hudRoute").textContent=`Route ${t.id}`,this.lastTimer=""}buildFigure(){let t=fe("figBody"),e=Fe("mask",{id:"figCut",maskUnits:"userSpaceOnUse",x:-20,y:-20,width:160,height:160},t);Fe("rect",{x:-20,y:-20,width:160,height:160,fill:"#fff"},e);let n=Fe("g",{mask:"url(#figCut)"},t);this.fig={cut:Fe("path",{class:"cut"},e),torso:Fe("path",{class:"torso"}),neck:Fe("line",{class:"neck"}),head:Fe("circle",{class:"head"}),limbs:{}};for(let o of["LH","RH","LF","RF"]){let a=o[1]==="F";this.fig.limbs[o]={line:Fe("polyline",{class:a?"leg":"arm"},n)}}let s=Fe("mask",{id:"figHands",maskUnits:"userSpaceOnUse",x:-20,y:-20,width:160,height:160},t);Fe("rect",{x:-20,y:-20,width:160,height:160,fill:"#fff"},s),this.fig.handCuts=[Fe("circle",{class:"cut",r:3.8},s),Fe("circle",{class:"cut",r:3.8},s)],Fe("g",{mask:"url(#figHands)"},t).append(this.fig.torso,this.fig.neck,this.fig.head);for(let o of["LH","RH","LF","RF"]){let a=this.fig.limbs[o];if(o[1]==="F"){let c=Fe("g",{class:"foot"},t);a.mark=c,a.pill=[Fe("line",{},c),Fe("line",{class:"core"},c)]}else a.mark=Fe("circle",{class:"hand",r:2.3},t)}for(let o of["LH","RH","LF","RF"]){let a=Fe("circle",{r:13,class:"end"},t);a.style.cursor="pointer",a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),this.h.selectLimb(o)}),this.fig.limbs[o].end=a}}updateFigure(t){let r=t.rig,o=z=>[60+(z.x-t.pelvis.x)*41,69-(z.y-t.pelvis.y)*41],a=[-1,1],c=r.shoulders.map(o),l=r.hips.map(o),h=[0,1].map(z=>[c[z],o(r.elbows[z]),o(r.hands[z])]),u=[0,1].map(z=>{let H=o(r.ankles[z]),X=r.feet[z],G=Math.hypot(X.x,X.y),tt=G>.15?X.x/G:a[z]*.35,V=G>.15?-X.y/G:.94,J=2.6+3.2*Math.min(1,G);return[l[z],o(r.knees[z]),H,[H[0]+tt*J,H[1]+V*J]]}),p=o(r.neck),f=o(r.head),m=0;for(let z of[f,...h.flat(),...u.flat()])m=Math.max(m,Math.hypot(z[0]-60,z[1]-60));let y=m>50?50/m:1,g=z=>`${(60+(z[0]-60)*y).toFixed(1)},${(60+(z[1]-60)*y).toFixed(1)}`,d=this.fig,x=(z,H,X)=>[(z[0]+H[0])/2,(z[1]+H[1])/2,X],_=([z,H],[X,G,tt])=>[X+(z-X)*tt,G+(H-G)*tt],M=x(c[0],c[1],.8),S=x(l[0],l[1],.62),b=`M${g(_(c[0],M))}L${g(_(c[1],M))}L${g(_(l[1],S))}L${g(_(l[0],S))}Z`,[v,E]=g(p).split(","),[C,R]=g(f).split(","),[I,L]=g(M).split(",");d.torso.setAttribute("d",b),d.cut.setAttribute("d",b),d.neck.setAttribute("x1",I),d.neck.setAttribute("y1",L),d.neck.setAttribute("x2",v),d.neck.setAttribute("y2",E),d.head.setAttribute("cx",C),d.head.setAttribute("cy",R),d.head.setAttribute("r",(4.6*y).toFixed(2));let O={LH:h[0],RH:h[1],LF:u[0],RF:u[1]};for(let z in d.limbs){let H=d.limbs[z],X=O[z],G=z[1]==="F",tt=t.selected===z,V=!t.attached[z];H.line.setAttribute("points",(G?X.slice(0,3):X).map(g).join(" ")),H.line.classList.toggle("sel",tt);let[J,it]=g(X[X.length-1]).split(",");if(G){let[yt,$]=g(X[2]).split(",");for(let N of H.pill)N.setAttribute("x1",yt),N.setAttribute("y1",$),N.setAttribute("x2",J),N.setAttribute("y2",it)}else{H.mark.setAttribute("cx",J),H.mark.setAttribute("cy",it);let yt=d.handCuts[z==="LH"?0:1];yt.setAttribute("cx",J),yt.setAttribute("cy",it)}H.mark.classList.toggle("sel",tt),H.mark.classList.toggle("free",V),H.end.setAttribute("cx",J),H.end.setAttribute("cy",it),H.end.classList.toggle("sel",tt)}}buildRouteLine(){let t=fe("routeLine");Fe("line",{x1:12,y1:26,x2:12,y2:288},t),this.nodes=[];for(let e=0;e<=5;e++){let n=288-e/5*262;this.nodes.push({c:Fe("circle",{cx:12,cy:n,r:e===0?4.5:3.6},t),f:e/5})}Fe("path",{d:"M12 24 V6 L21 9.5 L12 13",class:"flag"},t),this.me=Fe("circle",{cx:12,cy:288,r:5,class:"me"},t)}updateProgress(t,e){fe("hudProg").style.width=`${(t*100).toFixed(1)}%`,this.me.setAttribute("cy",(288-t*262).toFixed(1));for(let s of this.nodes)s.c.classList.toggle("on",t>=s.f-.001);let n=ea(e);n!==this.lastTimer&&(fe("hudTimer").textContent=n,this.lastTimer=n)}buildGrip(){this.gripRing=fe("gripRing"),this.gripLen=2*Math.PI*Number(this.gripRing.getAttribute("r")),this.gripRing.setAttribute("stroke-dasharray",`${this.gripLen} ${this.gripLen}`)}chalkState({grip:t,nudge:e,dim:n}){let s=fe("chalkBtn");s.classList.toggle("nudge",e),s.classList.toggle("dim",n);let r=Math.round(t*200)/200;r!==this.lastGrip&&(this.lastGrip=r,this.gripRing.setAttribute("stroke-dashoffset",(this.gripLen*(1-r)).toFixed(1)),this.gripRing.classList.toggle("low",r<.3))}toast(t,e=2600){let n=fe("toast");n.textContent=t,n.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("show"),e)}clearToast(){clearTimeout(this.toastTimer),fe("toast").classList.remove("show")}showDone({def:t,time:e,moves:n,best:s}){fe("doneRoute").textContent=`Route ${t.id} \xB7 ${t.name}`,fe("doneTime").textContent=ea(e),fe("doneMoves").textContent=n,fe("doneBest").textContent=s?ea(s):"\u2014",this.show("done")}};var X0="stillpoint.v2",Se={data:{best:{},look:"a",sound:!0,music:!0,hints:!0,tut:0,last:"1-1"},load(){try{Object.assign(this.data,JSON.parse(localStorage.getItem(X0)||"{}"))}catch{}},save(){try{localStorage.setItem(X0,JSON.stringify(this.data))}catch{}}};Se.load();var Rr=new URLSearchParams(location.search);Rr.get("look")&&(Se.data.look=Rr.get("look")==="b"?"b":"a");var Ri=document.getElementById("scene"),ma=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<560,xe=new Ql({begin:()=>{ve.init(),Y0(),ve.ui(),Z0()},pick:i=>{ve.init(),ve.ui(),Ki(i)},pause:()=>sh(),resume:()=>sp(),restart:()=>{ve.ui(),Ki(q.def.id)},routes:()=>{ve.ui(),Z0()},next:()=>{ve.ui(),Ki(_0(q.def.id).id)},chalk:()=>rp(),look:i=>{Se.data.look=i,Se.save(),xe.setSettings(Se.data),ve.ui(),q.def&&Ki(q.def.id,{preview:!1,keepState:!0})},setting:(i,t)=>{Se.data[i]=t,Se.save(),Y0()},selectLimb:i=>{q.state==="climb"&&(Qn(q.selected===i?null:i),ve.ui())}});xe.setSettings(Se.data);var di;try{di=new wl({canvas:Ri,antialias:!0,powerPreference:"high-performance"})}catch(i){throw xe.fatal("Stillpoint needs WebGL, which isn\u2019t available in this browser."),i}var q0=Math.min(window.devicePixelRatio||1,2),da=ma?Math.min(q0,1.75):q0;di.setPixelRatio(da);di.setSize(innerWidth,innerHeight,!1);var vn=new to,On=new mn(40,innerWidth/innerHeight,.1,9e3),fa=new Nl(di,vn,On,{quality:Rr.get("q")||(ma?"low":"high")}),nh=new wo("#ffffff","#888888",1);vn.add(nh);var dn=new Ro("#ffffff",2);dn.castShadow=!0;dn.shadow.mapSize.set(ma?1024:2048,ma?1024:2048);dn.shadow.bias=-3e-4;dn.shadow.normalBias=.025;dn.shadow.radius=4;var ji=dn.shadow.camera;ji.near=1;ji.far=60;vn.add(dn,dn.target);var $u=new A(0,1,0),ve=new Kl;function Y0(){ve.setSound(Se.data.sound),ve.setMusic(Se.data.music)}ve.sound=Se.data.sound;ve.music=Se.data.music;var tp={gym:x0(7),crag:y0(31)},pa={},ga=new Me;ga.userData.noAO=!0;vn.add(ga);var ih=new Jl(ga),ep=new jl(ga);function o_(i){if(pa[i])return pa[i];let t=tp[i],e=i==="gym"?H0(t):V0(t);e.loc=i;let n=e.env.sun.dir;if(i==="gym"){let s=[{holds:Yi.decor.gym,colorOf:o=>Ai[o.color],chalk:.4,seed:5,haze:.25}];for(let o of ci.filter(a=>a.loc==="gym")){let a=Yi.routes[o.id];s.push({holds:a.holds,colorOf:()=>Ai[o.color],chalk:.6,seed:o.seed,haze:.5,tape:Ai[o.color],top:a.holds[a.top]})}let r=Yi.npc;s.push({holds:r.holds,colorOf:()=>Ai.moss,chalk:.55,seed:77,haze:.45,tape:Ai.moss,top:r.holds[r.top]});for(let o of s)e.group.add($l(o.holds,o)),e.group.add(qu(o.holds,{lightDir:n,chalk:o.haze,seed:o.seed})),o.tape&&e.group.add(U0(o.holds,o.tape)),o.top&&e.group.add(k0(o.top.x,t.top-.3,t.z(o.top.x,t.top-.3)));e.people=l_(e,t)}else{e.group.add($l(Yi.decor.crag,{colorOf:e.rockColor,rock:!0,chalk:0,seed:6,material:e.rockMaterial}));for(let s of ci.filter(r=>r.loc==="crag")){let r=Yi.routes[s.id];e.group.add($l(r.holds,{colorOf:e.rockColor,rock:!0,chalk:.7,seed:s.seed,material:e.rockMaterial})),e.group.add(qu(r.holds,{lightDir:n,chalk:.6,shadow:.2,seed:s.seed})),e.group.add(a_(t,r.holds[r.top]))}}return e.group.visible=!1,vn.add(e.group),pa[i]=e,e}function np(i,t){let e=t.x+.12,n=t.y+.75;return new A(e,n,i.z(e,n))}function a_(i,t){let e=new Me,n=np(i,t),s=new Ie({color:"#8d8f91",roughness:.45,metalness:.7});for(let r of[-.12,.12]){let o=i.normal(n.x+r,n.y),a=new oe(new Pn(.03,.006,8,18),s);a.position.set(n.x+r,n.y,i.z(n.x+r,n.y)+.02),a.lookAt(a.position.clone().add(new A(o.x,o.y,o.z))),a.castShadow=!0,e.add(a)}return e}function c_(i){let t=o_(i);for(let n in pa)pa[n].group.visible=n===i;let e=t.env;return vn.background=new St(e.background),vn.fog=e.fog?new Qr(e.fog.color,e.fog.near,e.fog.far):new Kr(e.fogExp.color,e.fogExp.density),nh.color.set(e.hemi.sky),nh.groundColor.set(e.hemi.ground),nh.intensity=e.hemi.intensity,dn.color.set(e.sun.color),dn.intensity=e.sun.intensity,dn.shadow.radius=e.sun.radius??4,$u.copy(e.sun.dir),di.toneMappingExposure=e.exposure,t.envMap||(vn.environment=null,dn.position.copy(t.probe).addScaledVector($u,25),dn.target.position.copy(t.probe),dn.target.updateMatrixWorld(),t.envMap=g0(di,vn,t.probe,{hide:[ga,...q.model?[q.model.group]:[],...t.hideInProbe||[]]})),vn.environment=t.envMap,vn.environmentIntensity=e.envIntensity,ve.setEnv(i),q.E=t,t}function l_(i,t){let e=Yi.npc,n=new br("c");i.group.add(n.group);let s=new ia({wall:t,holds:e.holds,dims:Nu(Sr.c.scale),model:n,start:e.start,topId:e.top,npc:!0}),r=new ws(i.group,{color:"#6f7d86",flat:!0}),o=e.holds[e.top],a=new A(o.x,t.top-.52,t.z(o.x,t.top-.3)+.13),c={i:0,dir:1,wait:2.5,prev:[]},l=new br("d");i.group.add(l.group);let h={pelvis:new A(-8.9,.12,4.3),pelvisUp:new A(0,.96,-.28),chestUp:new A(0,.8,-.6),back:new A(0,.3,1),twist:0,breath:0,look:new A(-8.9,.1,3.2),hands:[-1,1].map(p=>({p:new A(-8.9+p*.11,.2,3.55),n:new A(0,1,0),attached:!1})),feet:[-1,1].map(p=>({toe:new A(-8.9+p*.13,.2,3.38),ankle:new A(-8.9+p*.12,.07,3.5),n:new A(0,0,1),attached:!0})),kneePole:new A(.25,1,.1),elbowPole:new A(.7,-.6,.2)},u=0;return{update(p){if(u+=p,s.update(p),n.update(s.pose,p),n.tieIn(r._tmp||(r._tmp=new A)),r.set(r._tmp,a),!s.isBusy()&&(c.wait-=p,c.wait<=0))if(c.dir>0)if(c.i<e.beta.length){let[m,y]=e.beta[c.i];c.prev[c.i]=s.assign[m],s.forceMove(m,y),c.i++,c.wait=.7+Math.random()*1.6}else c.dir=-1,c.wait=7;else if(c.i>0){c.i--;let[m]=e.beta[c.i];s.forceMove(m,c.prev[c.i]),c.wait=.6+Math.random()*1.2}else c.dir=1,c.wait=9;let f=Math.sin(u*.35)*.5+.5;h.chestUp.set(0,.85-f*.3,-.5-f*.45).normalize();for(let[m,y]of[[0,-1],[1,1]])h.hands[m].p.set(-8.9+y*.12,.24+(1-f)*.12,3.75-f*.3);h.breath+=p*1.3,l.update(h,p)}}}var q={state:"boot",def:null,data:null,wall:null,E:null,C:null,model:null,modelLook:null,timer:0,selected:null,hover:null,previewT:0,doneT:0,strand:null,strand2:null,ticks:null,tutStep:0},ge={pos:new A(0,2.5,9),look:new A(0,2,0),zoom:1,off:new ut,offHold:0,t:0};function h_(i){return q.model&&q.modelLook===i||(q.model&&q.model.group.parent?.remove(q.model.group),q.model=new br(i),q.modelLook=i,vn.add(q.model.group)),q.model}function Ki(i,{preview:t=!0,keepState:e=!1}={}){let n=Fu(i)||ci[0],s=Yi.routes[n.id],r=c_(n.loc),o=tp[n.loc];q.def=n,q.data=s,q.wall=o;let a=Se.data.look,c=h_(a);q.C=new ia({wall:o,holds:s.holds,dims:Nu(Sr[a].scale),model:c,start:s.start,topId:s.top,pump:n.pump||1,on:u_}),c.update(q.C.pose,.016),q.strand?.dispose(),q.strand2?.dispose();let l=s.holds[s.top];if(n.loc==="gym")q.anchor=new A(l.x,o.top-.52,o.z(l.x,o.top-.3)+.13),q.strand=new ws(vn,{color:"#6f7d86",flat:!0}),q.strand2=null;else{let h=np(o,l),u=h.x,p=h.y;q.anchor=new A(u,p-.03,h.z+.05),q.strand=new ws(vn,{color:"#93876f",radius:.0055}),q.strand2=new ws(vn,{color:"#93876f",radius:.0055}),q.strand2.set(q.anchor.clone().add(new A(.05,0,.02)),new A(u+.55,.05,o.z(u+.55,.3)+.55))}q.timer=0,q._ai=0,q.selected=null,q.hover=null,q.matchHinted=!1,ep.clear(),ge.off.set(0,0),ge.zoom=1,xe.setRoute(n),xe.clearToast(),Se.data.last=n.id,Se.save(),!(e&&(q.state==="menu"||q.state==="title"))&&(xe.show(null),xe.hud(!0),t?(q.state="preview",q.previewT=0,xe.toast(`${n.name} \xB7 ${n.grade}`,3200)):ip())}function ip(){q.state="climb",xe.hud(!0),Se.data.tut<1&&(xe.toast("Tap a hold to reach for it.",4200),Se.data.tut=1,Se.save())}function Z0(){q.state="menu",xe.buildRouteList(Se.data.best),xe.hud(!1),xe.show("menu")}function sh(){q.state!=="climb"&&q.state!=="preview"||(q.prevState=q.state,q.state="paused",xe.setSettings(Se.data),xe.show("pause"))}function sp(){q.state==="paused"&&(q.state=q.prevState||"climb",xe.show(null),ve.ui())}function Qn(i){q.selected=i}function rp(){q.state==="climb"&&q.C.chalk(q.selected&&Re(q.selected)?q.selected:null)&&Qn(null)}function u_(i,t){let e=q.C;switch(i){case"lift":ve.lift();break;case"place":{let n={jug:1,top:1,edge:.6,pinch:.5,sloper:.3,pocket:.5,crimp:.2,foot:.1}[t.type]??.5;Re(t.limb)?(ve.handPlace(n),ih.emit(t.pos,3,.5)):ve.footPlace(),e.moves%4===3&&Math.random()<.6&&setTimeout(()=>ve.breath(!0,.022),300),d_(e.moves),!q.matchHinted&&e.topId!=null&&e.assign.LH===e.topId!=(e.assign.RH===e.topId)&&(q.matchHinted=!0,xe.toast("Match both hands on the top hold.",3200));break}case"reject":{ve.reject();let n={reach:"Out of reach from here.",high:"Feet stay below your hands.",step:"Too high a step from here.",occupied:"That hold is taken.",cross:"Too crossed up.",nohand:"Keep one hand on."}[t.reason];n&&xe.toast(n,1800);break}case"chalkDip":ve.chalk(),ih.emit(t.pos,6,.8);break;case"chalkDone":ih.emit(t.pos,3,.4);break;case"slip":ve.slip(Sr[q.modelLook]?.voice),xe.toast("The rope catches you. Breathe.",3200),Qn(null);break;case"top":f_();break}}function d_(i){let t=Se.data;t.tut===1&&i>=3?(xe.toast("To choose a limb yourself, tap a hand or foot first \u2014 or the little figure.",5200),t.tut=2,Se.save()):t.tut===2&&i>=8?(xe.toast("The ring around Chalk is your grip. Big holds and good feet let it recover.",5200),t.tut=3,Se.save()):t.tut===3&&i>=13&&(xe.toast("Tap Chalk to top the ring up before it runs out. Drag to look around.",5200),t.tut=4,Se.save())}function f_(){q.state="topped",q.doneT=0,ve.top();let i=Se.data.best[q.def.id],t=q.timer;(!i||t<i)&&(Se.data.best[q.def.id]=Math.round(t*10)/10),Se.save(),q.result={def:q.def,time:t,moves:q.C.moves,best:i&&i<t?i:null},Qn(null)}var Bn=new Map,ti=null,th=new A;function op(i,t,e){return th.set(i,t,e).project(On),{x:(th.x*.5+.5)*innerWidth,y:(-th.y*.5+.5)*innerHeight,front:th.z<1}}function ap(i,t,e=34){if(!q.data)return null;let n=null,s=1/0,r=q.data.holds,o=cp();for(let a=0;a<r.length;a++){let c=r[a],l=op(c.x+c.n.x*.04,c.y,c.z+c.n.z*.04);if(!l.front)continue;let h=Math.hypot(l.x-i,l.y-t),u=Math.max(e,c.size*.6/o);h<u&&h<s&&(s=h,n=a)}return n}function cp(){return 2*ge.pos.distanceTo(ge.look)*Math.tan(Xo.degToRad(On.fov/2))/innerHeight}function p_(i,t){if(ve.init(),q.state==="preview"){q.previewT=99;return}if(q.state!=="climb")return;let e=q.C,n=ap(i,t);if(n==null){q.selected&&Qn(null);return}let s=Ye.filter(u=>e.assign[u]===n);if(q.selected&&s.includes(q.selected)){Qn(null);return}if(!q.selected&&n===e.topId&&s.length===1&&Re(s[0])){let u=s[0]==="LH"?"RH":"LH",p=e.requestMove(u,n);if(p.ok||p.queued)return}if(!q.selected&&s.length===1){Qn(s[0]),ve.ui();return}if(!q.selected&&s.length===2){Qn(s[1]),ve.ui();return}if(q.selected){let u=e.requestMove(q.selected,n);u.ok?Qn(null):u.reason==="occupied"&&s.length&&Qn(s[0]);return}let r=e.chooseLimb(n);if(r){e.requestMove(r.limb,n,r.r);return}let o=q.data.holds[n],l=(o.y>e.target.y+.1?["LH","RH"]:["LF","RF"]).sort((u,p)=>e.eff[u].p.distanceTo(new A(o.x,o.y,o.z))-e.eff[p].p.distanceTo(new A(o.x,o.y,o.z)))[0],h=e.check(l,n);e.reject(l,n,["occupied","cross","high","step"].includes(h.reason)?h.reason:"reach")}Ri.addEventListener("pointerdown",i=>{if(Ri.setPointerCapture?.(i.pointerId),Bn.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()}),Bn.size===2){let[t,e]=[...Bn.values()];ti={kind:"pinch",d0:Math.hypot(t.x-e.x,t.y-e.y),z0:ge.zoom}}else Bn.size===1&&(ti={kind:"tap"})});Ri.addEventListener("pointermove",i=>{let t=Bn.get(i.pointerId);if(!t){i.pointerType==="mouse"&&q.state==="climb"&&(q.hover=ap(i.clientX,i.clientY,26));return}let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,ti?.kind==="pinch"&&Bn.size>=2){let[s,r]=[...Bn.values()],o=Math.hypot(s.x-r.x,s.y-r.y);ge.zoom=Wt(ti.z0*(ti.d0/Math.max(10,o)),.6,1.7);return}if(ti?.kind==="tap"&&Math.hypot(t.x-t.x0,t.y-t.y0)>10&&(ti.kind="drag"),ti?.kind==="drag"&&(q.state==="climb"||q.state==="topped"||q.state==="paused")){let s=cp();ge.off.x-=e*s,ge.off.y+=n*s,ge.offHold=1.6}});var m_=i=>{let t=Bn.get(i.pointerId);Bn.delete(i.pointerId),t&&(ti?.kind==="tap"&&Bn.size===0&&performance.now()-t.t0<650&&p_(i.clientX,i.clientY),Bn.size===0&&(ti=null))};Ri.addEventListener("pointerup",m_);Ri.addEventListener("pointercancel",i=>{Bn.delete(i.pointerId),ti=null});Ri.addEventListener("pointerleave",()=>{q.hover=null});Ri.addEventListener("wheel",i=>{i.preventDefault(),ge.zoom=Wt(ge.zoom*Math.exp(i.deltaY*.0012),.6,1.7)},{passive:!1});Ri.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());window.addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase();if(q.state==="climb"){let e={q:"LH",e:"RH",a:"LF",d:"RF",1:"LH",2:"RH",3:"LF",4:"RF"};e[t]&&(Qn(q.selected===e[t]?null:e[t]),ve.ui()),(t===" "||t==="c")&&(i.preventDefault(),rp()),(t==="escape"||t==="p")&&sh(),t==="r"&&Ki(q.def.id)}else q.state==="paused"&&(t==="escape"||t==="p")?sp():q.state==="preview"&&(t===" "||t==="enter")?q.previewT=99:q.state==="preview"&&(t==="escape"||t==="p")&&sh()});document.addEventListener("visibilitychange",()=>{document.hidden?(ve.suspend(),q.state==="climb"&&sh()):ve.resume()});window.addEventListener("resize",g_);function g_(){di.setSize(innerWidth,innerHeight,!1),On.aspect=innerWidth/innerHeight,On.updateProjectionMatrix(),fa.resize()}var Kn=new A,Ju=new A,$0={pos:new A,look:new A},As=new A;function x_(){let i=2*Math.tan(Xo.degToRad(On.fov/2));return Math.max(3.6/i,2.7/(i*On.aspect))}function J0(i,t,e,n,s){let r=2/Math.max(.001,n),o=r*s,a=1/(1+o+.48*o*o+.235*o*o*o);As.subVectors(i,e);let c=(t.x+r*As.x)*s,l=(t.y+r*As.y)*s,h=(t.z+r*As.z)*s;t.set((t.x-r*c)*a,(t.y-r*l)*a,(t.z-r*h)*a),i.set(e.x+(As.x+c)*a,e.y+(As.y+l)*a,e.z+(As.z+h)*a)}function lp(i){ge.t+=i;let t=q.C,e=q.wall;if(!t)return;let n=q.def.loc==="gym",s=On.aspect<.8,r=q.data.holds[q.data.start.LH].y-.4,o=q.data.holds[q.data.top].y,a=n&&q.def.x>0?-1:1,c=t.body.x,l=t.body.y+(s?.95:.55),h=x_()*ge.zoom,u=.15*a,p=.25,f=1.1;switch(ge.offHold>0?ge.offHold-=i:ge.off.multiplyScalar(Math.exp(-i/1.4)),q.state){case"preview":{let g=wi(Wt(q.previewT/5.2,0,1));c=q.def.x+(t.body.x-q.def.x)*g,l=o-.5+(l-(o-.5))*g,h*=1.35-.35*g,f=.6;break}case"topped":case"done":{let g=wi(Wt(q.doneT/6,0,1));l+=((r+o)/2+.4-l)*g,h*=1+1.25*g,u+=.2*a*g,p+=.5*g,f=1.8;break}case"title":case"menu":{let g=On.aspect>1.1;c=t.body.x+(g?-a*1.2:0),l=g?2.7:2,h*=g?1.75:1.5,u=a*(.52+Math.sin(ge.t*.035)*.05),p=-.6,f=2.2;break}default:}(q.state==="climb"||q.state==="topped"||q.state==="paused")&&(ge.off.y=Wt(ge.off.y,r-1-l,o+1.2-l),ge.off.x=Wt(ge.off.x,-2.2,2.2),c+=ge.off.x,l+=ge.off.y);let m=e.z(Wt(c,e.bounds.x0,e.bounds.x1),Wt(l,.1,e.top-.1));Ju.set(c,l,m+.15),Kn.set(c+Math.sin(u)*h,l+p,m+Math.cos(u)*h),n?(Kn.x=Wt(Kn.x,Ar.x0+.8,Ar.x1-.8),Kn.z=Math.min(Kn.z,Ar.z1-.8),Kn.y=Wt(Kn.y,.9,Ar.eave-.6)):Kn.y=Math.max(Kn.y,1),q.state!=="paused"&&(J0(ge.pos,$0.pos,Kn,f,i),J0(ge.look,$0.look,Ju,f*.8,i)),On.position.copy(ge.pos),On.lookAt(ge.look),dn.target.position.copy(ge.look),dn.position.copy(ge.look).addScaledVector($u,25);let y=q.state==="climb"||q.state==="paused"||q.state==="preview"?5.5:9;ji.right!==y&&(ji.left=-y,ji.right=y,ji.top=y,ji.bottom=-y,ji.updateProjectionMatrix())}var Yu=new ps,eh=16,j0=0,Zu=0,K0=!0,Q0=new A,ua=new Map;function hp(){requestAnimationFrame(hp),Yu.update();let i=Yu.getDelta(),t=Math.min(i,1/20),e=q.C,n=q.state!=="paused";if(n&&e&&(q.state==="climb"&&(q.timer+=t),q.state==="preview"&&(q.previewT+=t,q.previewT>5.6&&ip()),(q.state==="topped"||q.state==="done")&&(q.doneT+=t,q.state==="topped"&&q.doneT>3.2&&(q.state="done",xe.hud(!1),xe.showDone(q.result))),e.update(t),q.model.update(e.pose,t),q.model.tieIn(Q0),q.strand?.set(Q0,q.anchor)),n&&q.E&&(q.E.update(t,Yu.getElapsed()),q.E.people?.update(t)),ih.update(t),ve.update(t),lp(t),ua.clear(),e&&q.state==="climb"){if(Se.data.hints){let s=e.reachStep(ma?2.5:4,q.selected);if(s&&!e.isBusy())for(let[r]of s.map)ua.set(r,{opacity:q.selected?.5:.3})}q.hover!=null&&ua.set(q.hover,{opacity:.75,scale:1.04}),q.selected&&e.assign[q.selected]!=null&&ua.set(e.assign[q.selected],{color:"#d9b25c",opacity:.9,scale:1.12})}if(q.data&&ep.update(q.data.holds,ua,t),e&&(q.state==="climb"||q.state==="preview"||q.state==="topped"||q.state==="paused")){let s=e.body,r={};for(let o of Ye)r[o]=e.eff[o].attached;xe.updateFigure({pelvis:{x:s.x,y:s.y},rig:q.model.figurePose(),attached:r,selected:q.selected}),xe.updateProgress(e.progress(),q.timer),xe.chalkState({grip:e.grip,nudge:e.grip<.45&&!e.isBusy(),dim:e.isBusy()||e.mode!=="climb"}),q.state==="climb"&&e.grip<.5&&e.gripRateNow<-.01&&!q.lowWarned&&(q.lowWarned=!0,xe.toast("Grip is fading. Find a bigger hold, get your feet on, or chalk up.",3800)),e.grip>.8&&(q.lowWarned=!1)}fa.render(),K0&&(K0=!1,xe.loaded()),j0++,eh+=(i*1e3-eh)*.05,Zu+=i,Zu>2.5&&j0>90&&(Zu=0,eh>26&&!Rr.get("q")&&(da>1?(da=Math.max(1,da-.25),di.setPixelRatio(da),di.setSize(innerWidth,innerHeight,!1),fa.resize()):fa.quality==="high"&&eh>34&&fa.setQuality("low")))}function y_(){let i=Rr.get("route");i&&Fu(i)?(q.state="boot",Ki(i,{preview:Rr.get("skip")!=="1"})):(q.state="title",Ki(Se.data.last||"1-1",{keepState:!0}),xe.show("title"),xe.hud(!1));let t=q.C;lp(0),ge.pos.copy(Kn),ge.look.copy(Ju),hp()}window.stillpoint={get state(){return q.state},get C(){return q.C},G:q,loadRoute:Ki,camera:On,toScreen:op,camState:ge,renderer:di,autoStep(){let i=q.C;if(q.state!=="climb"||i.isBusy())return null;let t=q._ai||0;if(t>=q.data.beta.length)return null;let[e,n]=q.data.beta[t],s=i.requestMove(e,n);return s.ok&&(q._ai=t+1),{i:t,l:e,h:n,ok:s.ok,reason:s.reason}}};try{y_()}catch(i){console.error(i),xe.fatal("Something went wrong starting Stillpoint.")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
