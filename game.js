(()=>{var kd=0,x0=1,Vd=2;var Rs=1,Gd=2,Er=3,ss=0,je=1,Te=2,rn=0,Bi=1,v0=2,_0=3,M0=4,tl=5;var Hn=100,Wd=101,Xd=102,qd=103,Yd=104,zs=200,Zd=201,$d=202,jd=203,S0=204,b0=205,Wo=206,Jd=207,Xo=208,Kd=209,Qd=210,tf=211,ef=212,nf=213,sf=214,yc=0,xc=1,vc=2,cr=3,_c=4,Mc=5,Sc=6,bc=7,E0=0,rf=1,of=2,kn=0,qo=1,Yo=2,Zo=3,$o=4,jo=5,Jo=6,Cs=7;var T0=300,Ps=301,Tr=302,el=303,nl=304,Un=1e3,xi=1001,Ec=1002,Ge=1003,af=1004;var Ko=1005;var En=1006,il=1007;var ci=1008;var xn=1009,w0=1010,A0=1011,wr=1012,sl=1013,li=1014,Vn=1015,Je=1016,rl=1017,ol=1018,Hi=1020,R0=35902,z0=35899,C0=1021,P0=1022,wn=1023,Ni=1026,hi=1027,al=1028,cl=1029,rs=1030,ll=1031;var hl=1033,Qo=33776,ta=33777,ea=33778,na=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,yl=37496,xl=37488,vl=37489,ia=37490,_l=37491,Ml=37808,Sl=37809,bl=37810,El=37811,Tl=37812,wl=37813,Al=37814,Rl=37815,zl=37816,Cl=37817,Pl=37818,Ll=37819,Il=37820,Fl=37821,Dl=36492,Nl=36494,Ul=36495,Ol=36283,Bl=36284,sa=36285,Hl=36286;var ao=2300,Tc=2301,mc=2302,a0=2303,c0=2400,l0=2401,h0=2402;var cf=3200;var ra=0,lf=1,ki="",an="srgb",co="srgb-linear",lo="linear",be="srgb";var gc=7680;var hf=519,uf=512,df=513,ff=514,L0=515,pf=516,mf=517,I0=518,F0=519,D0=35044,kl=35048;var N0="300 es",Nn=2e3,lr=2001;function Cm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=ho("canvas");return i.style.display="block",i}var Qu={},hr=null;function uo(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=yf(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=yf(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ms(...i){let t=i.join(" ");t in Qu||(Qu[t]=!0,ie(...i))}function xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vf={[yc]:yc,[vc]:Sc,[_c]:_c,[cr]:Mc,[xc]:xc,[Sc]:vc,[bc]:bc,[Mc]:cr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,io=Math.PI/180,ur=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function U0(i,t){return(i%t+t)%t}function Lm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Im(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function Fm(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function Dm(i,t=1){return t-Math.abs(U0(i,t*2)-t)}function Nm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bm(i,t){return i+Math.random()*(t-i)}function Hm(i){return i*(.5-Math.random())}function km(i){i!==void 0&&(td=i);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vm(i){return i*io}function Gm(i){return i*ur}function Wm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function O0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(i,t){if(t.constructor===Float32Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function H0(i,t){if(t.constructor===Float32Array)return i;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oa={DEG2RAD:io,RAD2DEG:ur,generateUUID:Vi,clamp:fe,euclideanModulo:U0,mapLinear:Lm,inverseLerp:Im,lerp:so,damp:Fm,pingpong:Dm,smoothstep:Nm,smootherstep:Um,randInt:Om,randFloat:Bm,randFloatSpread:Hm,seededRandom:km,degToRad:Vm,radToDeg:Gm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:O0,setQuaternionFromProperEuler:qm,normalize:H0,denormalize:B0},q0=class q0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};q0.prototype.isVector2=!0;var gt=q0,Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==p||h!==g){let m=l*f+c*p+h*g+d*x;m<0&&(f=-f,p=-p,g=-g,x=-x,m=-m);let u=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);u=Math.sin(u*y)/v,a=Math.sin(a*y)/v,l=l*u+f*a,c=c*u+p*a,h=h*u+g*a,d=d*u+x*a}else{l=l*u+f*a,c=c*u+p*a,h=h*u+g*a,d=d*u+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*f,t[e+1]=l*g+h*f+c*d-a*p,t[e+2]=c*g+h*p+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y0=class Y0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Y0.prototype.isVector3=!0;var w=Y0,Nh=new w,ed=new Pe,Z0=class Z0{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],y=s[1],v=s[4],_=s[7],S=s[2],E=s[5],M=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*m+a*v+l*E,r[6]=o*u+a*_+l*M,r[1]=c*x+h*y+d*S,r[4]=c*m+h*v+d*E,r[7]=c*u+h*_+d*M,r[2]=f*x+p*y+g*S,r[5]=f*m+p*v+g*E,r[8]=f*u+p*_+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(t,e)),this}rotate(t){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-t)),this}translate(t,e){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Z0.prototype.isMatrix3=!0;var ae=Z0,Uh=new ae,nd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let i={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[co]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:be,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var ge=Ym();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=ho("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zm=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var $m=0,Bh=new w,Tn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=En,o=ci,a=wn,l=xn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Vi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==T0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=T0;Tn.DEFAULT_ANISOTROPY=1;var $0=class $0{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,S=(u+1)/2,E=(h+f)/4,M=(d+x)/4,b=(g+m)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=M/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$0.prototype.isVector4=!0;var De=$0,Ac=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qc=class Qc{constructor(t,e,n,s,r,o,a,l,c,h,d,f,p,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,p,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,g=c*h,x=c*d;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,g=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Jm)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(n,Rn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(n,Rn)),Zi.normalize(),Ba.crossVectors(Rn,Zi),s[0]=Zi.x,s[4]=Ba.x,s[8]=Rn.x,s[1]=Zi.y,s[5]=Ba.y,s[9]=Rn.y,s[2]=Zi.z,s[6]=Ba.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],y=n[3],v=n[7],_=n[11],S=n[15],E=s[0],M=s[4],b=s[8],z=s[12],A=s[1],R=s[5],I=s[9],N=s[13],C=s[2],U=s[6],H=s[10],k=s[14],tt=s[3],X=s[7],Q=s[11],ot=s[15];return r[0]=o*E+a*A+l*C+c*tt,r[4]=o*M+a*R+l*U+c*X,r[8]=o*b+a*I+l*H+c*Q,r[12]=o*z+a*N+l*k+c*ot,r[1]=h*E+d*A+f*C+p*tt,r[5]=h*M+d*R+f*U+p*X,r[9]=h*b+d*I+f*H+p*Q,r[13]=h*z+d*N+f*k+p*ot,r[2]=g*E+x*A+m*C+u*tt,r[6]=g*M+x*R+m*U+u*X,r[10]=g*b+x*I+m*H+u*Q,r[14]=g*z+x*N+m*k+u*ot,r[3]=y*E+v*A+_*C+S*tt,r[7]=y*M+v*R+_*U+S*X,r[11]=y*b+v*I+_*H+S*Q,r[15]=y*z+v*N+_*k+S*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],u=t[15],y=l*p-c*f,v=a*p-c*d,_=a*f-l*d,S=o*p-c*h,E=o*f-l*h,M=o*d-a*h;return e*(x*y-m*v+u*_)-n*(g*y-m*S+u*E)+s*(g*v-x*S+u*M)-r*(g*_-x*E+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],u=t[15],y=e*a-n*o,v=e*l-s*o,_=e*c-r*o,S=n*l-s*a,E=n*c-r*a,M=s*c-r*l,b=h*x-d*g,z=h*m-f*g,A=h*u-p*g,R=d*m-f*x,I=d*u-p*x,N=f*u-p*m,C=y*N-v*I+_*R+S*A-E*z+M*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return t[0]=(a*N-l*I+c*R)*U,t[1]=(s*I-n*N-r*R)*U,t[2]=(x*M-m*E+u*S)*U,t[3]=(f*E-d*M-p*S)*U,t[4]=(l*A-o*N-c*z)*U,t[5]=(e*N-s*A+r*z)*U,t[6]=(m*_-g*M-u*v)*U,t[7]=(h*M-f*_+p*v)*U,t[8]=(o*I-a*A+c*b)*U,t[9]=(n*A-e*I-r*b)*U,t[10]=(g*E-x*_+u*y)*U,t[11]=(d*_-h*E-p*y)*U,t[12]=(a*z-o*R-l*b)*U,t[13]=(e*R-n*z+s*b)*U,t[14]=(x*v-g*S-m*y)*U,t[15]=(h*S-d*v+f*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,g=r*d,x=o*h,m=o*d,u=a*d,y=l*c,v=l*h,_=l*d,S=n.x,E=n.y,M=n.z;return s[0]=(1-(x+u))*S,s[1]=(p+_)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(f+u))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+v)*M,s[9]=(m-y)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,h=1/a,d=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Nn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qc.prototype.isMatrix4=!0;var ee=Qc,Gs=new w,ti=new ee,jm=new w(0,0,0),Jm=new w(1,1,1),Zi=new w,Ba=new w,Rn=new w,sd=new ee,rd=new Pe,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,od=new w,Ws=new Pe,zi=new ee,Ha=new w,qr=new w,Qm=new w,tg=new Pe,ad=new w(1,0,0),cd=new w(0,1,0),ld=new w(0,0,1),hd={type:"added"},eg={type:"removed"},Xs={type:"childadded",child:null},Hh={type:"childremoved",child:null},$e=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new cn,n=new Pe,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new ae}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(cd,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(cd,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(qr,Ha,this.up):zi.lookAt(Ha,qr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(zi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eg),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new w(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _e=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},ng={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ka={h:0,s:0,l:0};function kh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=U0(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kh(o,r,t+1/3),this.g=kh(o,r,t),this.b=kh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ge.workingToColorSpace(mn.copy(this),t),Math.round(fe(mn.r*255,0,255))*65536+Math.round(fe(mn.g*255,0,255))*256+Math.round(fe(mn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=an){ge.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(ka);let n=so($i.h,ka.h,e),s=so($i.s,ka.s,e),r=so($i.l,ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Mt;Mt.NAMES=_f;var mo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},go=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yo=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new w,Ci=new w,Vh=new w,Pi=new w,qs=new w,Ys=new w,ud=new w,Gh=new w,Wh=new w,Xh=new w,qh=new De,Yh=new De,Zh=new De,Fi=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ci.subVectors(n,e),Vh.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ci),l=ei.dot(Vh),c=Ci.dot(Ci),h=Ci.dot(Vh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qh.setScalar(0),Yh.setScalar(0),Zh.setScalar(0),qh.fromBufferAttribute(t,e),Yh.fromBufferAttribute(t,n),Zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qh,r.x),o.addScaledVector(Yh,r.y),o.addScaledVector(Zh,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ci.subVectors(t,e),ei.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Gh.subVectors(t,n);let l=qs.dot(Gh),c=Ys.dot(Gh);if(l<=0&&c<=0)return e.copy(n);Wh.subVectors(t,s);let h=qs.dot(Wh),d=Ys.dot(Wh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(qs,o);Xh.subVectors(t,r);let p=qs.dot(Xh),g=Ys.dot(Xh);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ys,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ud.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(ud,a);let u=1/(m+x+f);return o=x*u,a=f*u,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Ga.subVectors(this.max,Yr),Zs.subVectors(t.a,Yr),$s.subVectors(t.b,Yr),js.subVectors(t.c,Yr),ji.subVectors($s,Zs),Ji.subVectors(js,$s),ys.subVectors(Zs,js);let e=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-ys.z,ys.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,ys.z,0,-ys.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-ys.y,ys.x,0];return!$h(e,Zs,$s,js,Ga)||(e=[1,0,0,0,1,0,0,0,1],!$h(e,Zs,$s,js,Ga))?!1:(Wa.crossVectors(ji,Ji),e=[Wa.x,Wa.y,Wa.z],$h(e,Zs,$s,js,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new w,new w,new w,new w,new w,new w,new w,new w],ni=new w,Va=new _i,Zs=new w,$s=new w,js=new w,ji=new w,Ji=new w,ys=new w,Yr=new w,Ga=new w,Wa=new w,xs=new w;function $h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new w,Xa=new gt,ig=0,ye=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=D0,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):H0(t,this.array)}};var xo=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vo=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pt=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},sg=new _i,Zr=new w,jh=new w,On=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(jh)),this.expandByPoint(Zr.copy(t.center).sub(jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rg=0,Dn=new ee,Jh=new $e,Js=new w,zn=new _i,$r=new _i,sn=new w,re=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cm(t)?vo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(zn.min,$r.min),zn.expandByPoint(sn),sn.addVectors(zn.max,$r.max),zn.expandByPoint(sn)):(zn.expandByPoint($r.min),zn.expandByPoint($r.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),sn.add(Js)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new w,l[z]=new w;let h=new w,d=new w,f=new w,p=new gt,g=new gt,x=new gt,m=new w,u=new w;function y(z,A,R){c[z]=c[A]=c[R]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,R),p.fromBufferAttribute(r,z),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),d.sub(h),f.sub(h),g.sub(p),x.sub(p);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(I),u.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(I),a[z].add(m),a[A].add(m),a[R].add(m),l[z].add(u),l[A].add(u),l[R].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let z=0,A=v.length;z<A;++z){let R=v[z],I=R.start,N=R.count;for(let C=I,U=I+N;C<U;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new w,S=new w,E=new w,M=new w;function b(z){E.fromBufferAttribute(s,z),M.copy(E);let A=a[z];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),S.crossVectors(M,A);let I=S.dot(l[z])<0?-1:1;o.setXYZW(z,_.x,_.y,_.z,I)}for(let z=0,A=n.count;z<A;++z)c[z]&&b(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,d=new w;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new ye(f,h,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=D0,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new w,pr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):H0(t,this.data.array)}},Kh=new w,og=new w,ag=new ae,ii=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kh.subVectors(n,e).cross(og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ag.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cg=0,Bn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Bi,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=S0,this.blendDst=b0,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mi=class extends Bn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,jr=new w,Qs=new w,tr=new w,er=new gt,Jr=new gt,Mf=new ee,qa=new w,Kr=new w,Ya=new w,fd=new gt,Qh=new gt,pd=new gt,Ui=class extends $e{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _o(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new pr(n,3,0,!1)),Ks.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),Mf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Za(qa.set(-.5,-.5,0),tr,o,Qs,s,r),Za(Kr.set(.5,-.5,0),tr,o,Qs,s,r),Za(Ya.set(.5,.5,0),tr,o,Qs,s,r),fd.set(0,0),Qh.set(1,0),pd.set(1,1);let a=t.ray.intersectTriangle(qa,Kr,Ya,!1,jr);if(a===null&&(Za(Kr.set(-.5,.5,0),tr,o,Qs,s,r),Qh.set(0,1),a=t.ray.intersectTriangle(qa,Ya,Kr,!1,jr),a===null))return;let l=t.ray.origin.distanceTo(jr);l<t.near||l>t.far||e.push({distance:l,point:jr.clone(),uv:Fi.getInterpolation(jr,qa,Kr,Ya,fd,Qh,pd,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Za(i,t,e,n,s,r){er.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Jr.x=r*er.x-s*er.y,Jr.y=s*er.x+r*er.y):Jr.copy(er),i.copy(t),i.x+=Jr.x,i.y+=Jr.y,i.applyMatrix4(Mf)}var Ii=new w,t0=new w,$a=new w,ja=new w,mr=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){t0.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(t0);let r=t.distanceTo(e)*.5,o=-this.direction.dot($a),a=ja.dot(this.direction),l=-ja.dot($a),c=ja.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(t0).addScaledVector($a,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,p=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,u=n.x-o.x,y=n.y-o.y,v=n.z-o.z,_=Math.abs(l),S=Math.abs(c),E=Math.abs(h),M,b,z,A,R,I,N,C,U,H,k,tt;if(_>=S&&_>=E?(z=l,I=d,U=g,tt=u,l>=0?(M=c,b=h,A=f,R=p,N=x,C=m,H=y,k=v):(M=h,b=c,A=p,R=f,N=m,C=x,H=v,k=y)):S>=E?(z=c,I=f,U=x,tt=y,c>=0?(M=h,b=l,A=p,R=d,N=m,C=g,H=v,k=u):(M=l,b=h,A=d,R=p,N=g,C=m,H=u,k=v)):(z=h,I=p,U=m,tt=v,h>=0?(M=l,b=c,A=d,R=f,N=g,C=x,H=u,k=y):(M=c,b=l,A=f,R=d,N=x,C=g,H=y,k=u)),z===0)return null;let X=M/z,Q=b/z,ot=1/z,_t=A-X*I,kt=R-Q*I,rt=N-X*U,V=C-Q*U,J=H-X*tt,G=k-Q*tt,q=J*V-G*rt,dt=_t*G-kt*J,Y=rt*kt-V*_t;if(s){if(q<0||dt<0||Y<0)return null}else if((q<0||dt<0||Y<0)&&(q>0||dt>0||Y>0))return null;let $=q+dt+Y;if($===0)return null;let j=ot*(q*I+dt*U+Y*tt);return($>0?j<0:j>0)?null:this.at(j/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=E0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},md=new ee,vs=new mr,Ja=new On,gd=new w,Ka=new w,Qa=new w,tc=new w,e0=new w,ec=new w,yd=new w,nc=new w,Qt=class extends $e{constructor(t=new re,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(e0.fromBufferAttribute(d,t),o?ec.addScaledVector(e0,h):ec.addScaledVector(e0.sub(e),h))}e.add(ec)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Ja.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ja,gd)===null||vs.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),vs.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=v;_<S;_+=3){let E=a.getX(_),M=a.getX(_+1),b=a.getX(_+2);s=ic(this,u,t,n,c,h,d,E,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=ic(this,o,t,n,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=v;_<S;_+=3){let E=_,M=_+1,b=_+2;s=ic(this,u,t,n,c,h,d,E,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let y=m,v=m+1,_=m+2;s=ic(this,o,t,n,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lg(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ss,a),l===null)return null;nc.copy(a),nc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nc);return c<e.near||c>e.far?null:{distance:c,point:nc.clone(),object:i}}function ic(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ka),i.getVertexPosition(l,Qa),i.getVertexPosition(c,tc);let h=lg(i,t,e,n,Ka,Qa,tc,yd);if(h){let d=new w;Fi.getBarycoord(yd,Ka,Qa,tc,d),s&&(h.uv=Fi.getInterpolatedAttribute(s,a,l,c,d,new gt)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,d,new gt)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new w,materialIndex:0};Fi.getNormal(Ka,Qa,tc,f.normal),h.face=f,h.barycoord=d}return h}var si=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ge,h=Ge,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new ee,xd=new ee,sc=[],vd=new _i,hg=new ee,Qr=new Qt,to=new On,gn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),vd.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),to.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),xd.multiplyMatrices(n,nr),Qr.matrixWorld=xd,Qr.raycast(t,sc);for(let o=0,a=sc.length;o<a;o++){let l=sc[o];l.instanceId=r,l.object=this,e.push(l)}sc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,al,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_s=new On,ug=new gt(.5,.5),rc=new w,Qi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],u=r[11],y=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,u-g,S-y).normalize(),s[1].setComponents(c+o,p+h,u+g,S+y).normalize(),s[2].setComponents(c+a,p+d,u+x,S+v).normalize(),s[3].setComponents(c-a,p-d,u-x,S-v).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,p-f,u-m,S-_).normalize();else if(s[4].setComponents(c-l,p-f,u-m,S-_).normalize(),e===Nn)s[5].setComponents(c+l,p+f,u+m,S+_).normalize();else if(e===lr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=ug.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rc.x=s.normal.x>0?t.max.x:t.min.x,rc.y=s.normal.y>0?t.max.y:t.min.y,rc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new ee,zc=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(_d,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ss=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cc=new w,Pc=new w,Md=new ee,eo=new mr,oc=new On,n0=new w,Sd=new w,Lc=class extends $e{constructor(t=new re,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Cc.fromBufferAttribute(e,s-1),Pc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Cc.distanceTo(Pc);t.setAttribute("lineDistance",new Pt(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,t.ray.intersectsSphere(oc)===!1)return;Md.copy(s).invert(),eo.copy(t.ray).applyMatrix4(Md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let u=h.getX(x),y=h.getX(x+1),v=ac(this,t,eo,l,u,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),u=ac(this,t,eo,l,x,m,g-1);u&&e.push(u)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let u=ac(this,t,eo,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){let x=ac(this,t,eo,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ac(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Cc.fromBufferAttribute(a,s),Pc.fromBufferAttribute(a,r),e.distanceSqToSegment(Cc,Pc,n0,Sd)>n)return;n0.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(n0);if(!(c<t.near||c>t.far))return{distance:c,point:Sd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new w,Ed=new w,yr=class extends Lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bd.fromBufferAttribute(e,s),Ed.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Ed);t.setAttribute("lineDistance",new Pt(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xr=class extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Td=new ee,u0=new mr,cc=new On,lc=new w,Mo=class extends $e{constructor(t=new re,e=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(s),cc.radius+=r,t.ray.intersectsSphere(cc)===!1)return;Td.copy(s).invert(),u0.copy(t.ray).applyMatrix4(Td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);lc.fromBufferAttribute(d,m),wd(lc,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,x=p;g<x;g++)lc.fromBufferAttribute(d,g),wd(lc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(i,t,e,n,s,r,o){let a=u0.distanceSqToPoint(i);if(a<e){let l=new w;u0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends Tn{constructor(t=[],e=Ps,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bo=class extends Tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Tn{constructor(t,e,n=li,s,r,o,a=Ge,l=Ge,c,h=Ni,d=1){if(h!==Ni&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Eo=class extends ri{constructor(t,e=li,n=Ps,s,r,o=Ge,a=Ge,l,c=Ni){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},To=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class i extends re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function g(x,m,u,y,v,_,S,E,M,b,z){let A=_/M,R=S/b,I=_/2,N=S/2,C=E/2,U=M+1,H=b+1,k=0,tt=0,X=new w;for(let Q=0;Q<H;Q++){let ot=Q*R-N;for(let _t=0;_t<U;_t++){let kt=_t*A-I;X[x]=kt*y,X[m]=ot*v,X[u]=C,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[u]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(_t/M),d.push(1-Q/b),k+=1}}for(let Q=0;Q<b;Q++)for(let ot=0;ot<M;ot++){let _t=f+ot+U*Q,kt=f+ot+U*(Q+1),rt=f+(ot+1)+U*(Q+1),V=f+(ot+1)+U*Q;l.push(_t,kt,V),l.push(kt,rt,V),tt+=6}a.addGroup(p,tt,z),p+=tt,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wo=class i extends re{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,p=2*d+f,g=n*2+r,x=s+1,m=new w,u=new w;for(let y=0;y<=g;y++){let v=0,_=0,S=0,E=0;if(y<=n){let z=y/n,A=z*Math.PI/2;_=-h-t*Math.cos(A),S=t*Math.sin(A),E=-t*Math.cos(A),v=z*d}else if(y<=n+r){let z=(y-n)/r;_=-h+z*e,S=t,E=0,v=d+z*f}else{let z=(y-n-r)/n,A=z*Math.PI/2;_=h+t*Math.sin(A),S=t*Math.cos(A),E=t*Math.sin(A),v=d+f+z*d}let M=Math.max(0,Math.min(1,v/p)),b=0;y===0?b=.5/s:y===g&&(b=-.5/s);for(let z=0;z<=s;z++){let A=z/s,R=A*Math.PI*2,I=Math.sin(R),N=Math.cos(R);u.x=-S*N,u.y=_,u.z=S*I,a.push(u.x,u.y,u.z),m.set(-S*N,E,S*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,M)}if(y>0){let z=(y-1)*x;for(let A=0;A<s;A++){let R=z+A,I=z+A+1,N=y*x+A,C=y*x+A+1;o.push(R,I,N),o.push(I,C,N)}}}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bs=class i extends re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new w,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class i extends re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,x=[],m=n/2,u=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(p,2));function y(){let _=new w,S=new w,E=0,M=(e-t)/n;for(let b=0;b<=r;b++){let z=[],A=b/r,R=A*(e-t)+t;for(let I=0;I<=s;I++){let N=I/s,C=N*l+a,U=Math.sin(C),H=Math.cos(C);S.x=R*U,S.y=-A*n+m,S.z=R*H,d.push(S.x,S.y,S.z),_.set(U,M,H).normalize(),f.push(_.x,_.y,_.z),p.push(N,1-A),z.push(g++)}x.push(z)}for(let b=0;b<s;b++)for(let z=0;z<r;z++){let A=x[z][b],R=x[z+1][b],I=x[z+1][b+1],N=x[z][b+1];(t>0||z!==0)&&(h.push(A,R,N),E+=3),(e>0||z!==r-1)&&(h.push(R,I,N),E+=3)}c.addGroup(u,E,0),u+=E}function v(_){let S=g,E=new gt,M=new w,b=0,z=_===!0?t:e,A=_===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*A,0),f.push(0,A,0),p.push(.5,.5),g++;let R=g;for(let I=0;I<=s;I++){let C=I/s*l+a,U=Math.cos(C),H=Math.sin(C);M.x=z*H,M.y=m*A,M.z=z*U,d.push(M.x,M.y,M.z),f.push(0,A,0),E.x=U*.5+.5,E.y=H*.5*A+.5,p.push(E.x,E.y),g++}for(let I=0;I<s;I++){let N=S+I,C=R+I;_===!0?h.push(C,C+1,N):h.push(C+1,C,N),b+=3}c.addGroup(u,b,_===!0?1:2),u+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ic=class i extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new w,_=new w,S=new w;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],_),p(e[E+2],S),l(v,_,S,y)}function l(y,v,_,S){let E=S+1,M=[];for(let b=0;b<=E;b++){M[b]=[];let z=y.clone().lerp(_,b/E),A=v.clone().lerp(_,b/E),R=E-b;for(let I=0;I<=R;I++)I===0&&b===E?M[b][I]=z:M[b][I]=z.clone().lerp(A,I/R)}for(let b=0;b<E;b++)for(let z=0;z<2*(E-b)-1;z++){let A=Math.floor(z/2);z%2===0?(f(M[b][A+1]),f(M[b+1][A]),f(M[b][A])):(f(M[b][A+1]),f(M[b+1][A+1]),f(M[b+1][A]))}}function c(y){let v=new w;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new w;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,S=u(y)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],S=o[y+4],E=Math.max(v,_,S),M=Math.min(v,_,S);E>.9&&M<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new w,v=new w,_=new w,S=new w,E=new gt,M=new gt,b=new gt;for(let z=0,A=0;z<r.length;z+=9,A+=6){y.set(r[z+0],r[z+1],r[z+2]),v.set(r[z+3],r[z+4],r[z+5]),_.set(r[z+6],r[z+7],r[z+8]),E.set(o[A+0],o[A+1]),M.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),S.copy(y).add(v).add(_).divideScalar(3);let R=m(S);x(E,A+0,y,R),x(M,A+2,v,R),x(b,A+4,_,R)}}function x(y,v,_,S){S<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new w,s=[],r=[],o=[],a=new w,l=new ee;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vr=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends vr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function k0(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ad=new w,Rd=new w,i0=new k0,s0=new k0,r0=new k0,Oi=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Rd.subVectors(s[0],s[1]).add(s[0]),c=Rd);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),i0.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,m),s0.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,m),r0.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(i0.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),s0.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),r0.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(i0.calc(l),s0.calc(l),r0.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function dg(i,t){let e=1-i;return e*e*t}function fg(i,t){return 2*(1-i)*i*t}function pg(i,t){return i*i*t}function ro(i,t,e,n){return dg(i,t)+fg(i,e)+pg(i,n)}function mg(i,t){let e=1-i;return e*e*e*t}function gg(i,t){let e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function xg(i,t){return i*i*i*t}function oo(i,t,e,n,s){return mg(i,t)+gg(i,e)+yg(i,n)+xg(i,s)}var Ao=class extends Cn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends Cn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Cn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends Cn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends Cn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends Cn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(zd(a,l.x,c.x,h.x,d.x),zd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Cd=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Oi,CubicBezierCurve:Ao,CubicBezierCurve3:Dc,EllipseCurve:vr,LineCurve:Ro,LineCurve3:Nc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Uc,SplineCurve:Co}),Oc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Po=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ro(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zo(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ao(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new vr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class extends Po{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Po().fromJSON(s))}return this}};function vg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Eg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Lo(r,o,e,a,l,c,0),o}function Sf(i,t,e,n,s){let r;if(s===Dg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Pd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Pd(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(Fo(r),r=r.next),r}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||Be(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mg(i,n,s,r):_g(i)){t.push(l.i,i.i,c.i),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Sg(Ts(i),t),Lo(i,t,e,n,s,r,2)):o===2&&bg(i,t,e,n,s,r):Lo(Ts(i),t,e,n,s,r,1);break}}}function _g(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=p&&no(s,a,r,l,o,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,d,f),x=Math.max(a,l,c),m=Math.max(h,d,f),u=d0(p,g,t,e,n),y=d0(x,m,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=u&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&no(a,h,l,d,c,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&no(a,h,l,d,c,f,_.x,_.y)&&Be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=u;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&no(a,h,l,d,c,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&no(a,h,l,d,c,f,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Sg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&Ef(n,e,e.next,s)&&Io(n,s)&&Io(s,n)&&(t.push(n.i,e.i,s.i),Fo(e),Fo(e.next),e=i=s),e=e.next}while(e!==i);return Ts(e)}function bg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lg(o,a)){let l=Tf(o,a);o=Ts(o,o.next),l=Ts(l,l.next),Lo(o,t,e,n,s,r,0),Lo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Eg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Sf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Pg(c))}s.sort(Tg);for(let r=0;r<s.length;r++)e=wg(s[r],e);return e}function Tg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wg(i,t){let e=Ag(i,t);if(!e)return t;let n=Tf(e,i);return Ts(n,n.next),Ts(e,e.next)}function Ag(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Io(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Rg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Rg(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function zg(i,t,e,n){let s=i;do s.z===0&&(s.z=d0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cg(s)}function Cg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function d0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function no(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,s,r,o,a)}function Lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ig(i,t)&&(Io(i,t)&&Io(t,i)&&Fg(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Mr(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=uc(Be(i,t,e)),r=uc(Be(i,t,n)),o=uc(Be(e,n,i)),a=uc(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&hc(i,e,t)||r===0&&hc(i,n,t)||o===0&&hc(e,i,n)||a===0&&hc(e,t,n))}function hc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function uc(i){return i>0?1:i<0?-1:0}function Ig(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Io(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tf(i,t){let e=f0(i.i,i.x,i.y),n=f0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pd(i,t,e,n){let s=f0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function f0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var p0=class{static triangulate(t,e,n=2){return vg(t,e,n)}},ar=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ld(t),Id(n,t);let o=t.length;e.forEach(Ld);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Id(n,e[l]);let a=p0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ld(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Si=class i extends Ic{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sr=class i extends re{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new w,f=new gt,p=new w,g=new w,x=new w,m=0,u=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,u=t[y+1].y-t[y].y,p.x=u*1,p.y=-m,p.z=u*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,u=t[y+1].y-t[y].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=e;y++){let v=n+y*h*s,_=Math.sin(v),S=Math.cos(v);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*_,d.y=t[E].y,d.z=t[E].x*S,o.push(d.x,d.y,d.z),f.x=y/e,f.y=E/(t.length-1),a.push(f.x,f.y);let M=l[3*E+0]*_,b=l[3*E+1],z=l[3*E+0]*S;c.push(M,b,z)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,S=_,E=_+t.length,M=_+t.length+1,b=_+1;r.push(S,E,b),r.push(M,b,E)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Le=class i extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let y=u*f-o;for(let v=0;v<c;v++){let _=v*d-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let v=y+c*u,_=y+c*(u+1),S=y+1+c*(u+1),E=y+1+c*u;p.push(v,_,E),p.push(_,S,E)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Do=class i extends re{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,p=new w,g=new gt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;p.x=d*Math.cos(u),p.y=d*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let y=u+m,v=y,_=y+n+1,S=y+n+2,E=y+1;a.push(v,_,E),a.push(_,S,E)}}this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},No=class i extends re{constructor(t=new _r([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;ar.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,u=g.length;m<u;m++){let y=g[m];ar.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=ar.triangulateShape(p,g);for(let m=0,u=g.length;m<u;m++){let y=g[m];p=p.concat(y)}for(let m=0,u=p.length;m<u;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,u=x.length;m<u;m++){let y=x[m],v=y[0]+d,_=y[1]+d,S=y[2]+d;n.push(v,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ng(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ng(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var oi=class i extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new w,f=new w,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let y=[],v=u/n,_=o+v*a,S=t*Math.cos(_),E=Math.sqrt(t*t-S*S),M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let z=b/e,A=s+z*r;d.x=-E*Math.cos(A),d.y=S,d.z=E*Math.sin(A),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(z+M,1-v),y.push(c++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let v=h[u][y+1],_=h[u][y],S=h[u+1][y],E=h[u+1][y+1];(u!==0||o>0)&&p.push(v,_,E),(u!==n-1||l<Math.PI)&&p.push(_,S,E)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ai=class i extends re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new w,p=new w,g=new w;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let u=0;u<=s;u++){let y=u/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),g.subVectors(p,f).normalize(),h.push(g.x,g.y,g.z),d.push(u/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let u=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(u,y,_),l.push(y,v,_)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fd(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function V0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Gn={clone:Ls,merge:vn},Og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Og,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},br=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Uo=class extends Re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Oo=class extends Bn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Bc=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case l0:r=t,a=2*e-n;break;case h0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case l0:o=t,l=2*n-e;break;case h0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let S=0;S!==a;++S)r[S]=u*o[h+S]+y*o[c+S]+v*o[l+S]+_*o[d+S];return r}},Vc=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Gc=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wc=class extends ts{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let f=a*2,p=t-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],u=p*f+g*2,y=d[u],v=d[u+1],_=t*f+g*2,S=h[_],E=h[_+1],M=kg(n,e,y,S,s);r[g]=wf(M,x,v,E,m)}return r}};function wf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function kg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dc(t.settings)&&(n.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break;case a0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return a0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dc(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dc(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Pm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Tc;var es=class extends Pn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ao;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Pn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ao;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="vector";var $c=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new $c,jc=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ko=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},o0=new ee,Ud=new w,Od=new w,Jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){o0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(o0,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(o0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=new w,pc=new Pe,yi=new w,Vo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fc,pc,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(fc,pc,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,pc,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new w,Bd=new gt,Hd=new gt,bn=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,Hd),e.subVectors(Hd,Bd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ws=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},m0=class extends Jc{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new m0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sr=-90,rr=1,is=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new bn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new bn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new bn(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new bn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new bn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},As=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Vg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Vg(){this._document.hidden===!1&&this.reset()}var G0="\\[\\]\\.:\\/",Gg=new RegExp("["+G0+"]","g"),W0="[^"+G0+"]",Wg="[^"+G0.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",W0),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",W0),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",W0),$g=new RegExp("^"+Xg+qg+Yg+Zg+"$"),jg=["material","materials","bones","map"],g0=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=g0;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var j0=class j0{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};j0.prototype.isMatrix2=!0;var y0=j0;function X0(i,t,e,n){let s=Jg(n);switch(e){case C0:return i*t;case al:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case P0:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case fl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:case xl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:case ia:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(i){switch(i){case xn:case w0:return{byteLength:1,components:1};case wr:case A0:case Je:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case li:case sl:case Vn:return{byteLength:4,components:1};case R0:case z0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $f(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function n1(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l1=`#ifdef USE_AOMAP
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
#endif`,h1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G1=`#ifdef USE_GRADIENTMAP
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
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z1=`#ifdef USE_ENVMAP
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
#endif`,$1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q1=`PhysicalMaterial material;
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
#endif`,ty=`uniform sampler2D dfgLUT;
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
}`,ey=`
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,zx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:i1,alphahash_pars_fragment:s1,alphamap_fragment:r1,alphamap_pars_fragment:o1,alphatest_fragment:a1,alphatest_pars_fragment:c1,aomap_fragment:l1,aomap_pars_fragment:h1,batching_pars_vertex:u1,batching_vertex:d1,begin_vertex:f1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:y1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:M1,color_fragment:S1,color_pars_fragment:b1,color_pars_vertex:E1,color_vertex:T1,common:w1,defaultnormal_vertex:A1,displacementmap_pars_vertex:R1,displacementmap_vertex:z1,emissivemap_fragment:C1,emissivemap_pars_fragment:P1,colorspace_fragment:L1,colorspace_pars_fragment:I1,envmap_fragment:F1,envmap_common_pars_fragment:D1,envmap_pars_fragment:N1,envmap_pars_vertex:U1,envmap_physical_pars_fragment:Z1,envmap_vertex:O1,fog_vertex:B1,fog_pars_vertex:H1,fog_fragment:k1,fog_pars_fragment:V1,gradientmap_pars_fragment:G1,lightmap_pars_fragment:W1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:q1,lights_pars_begin:Y1,lights_toon_fragment:$1,lights_toon_pars_fragment:j1,lights_phong_fragment:J1,lights_phong_pars_fragment:K1,lights_physical_fragment:Q1,lights_physical_pars_fragment:ty,lights_fragment_begin:ey,lights_fragment_maps:ny,lights_fragment_end:iy,lightprobes_pars_fragment:sy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:cy,map_fragment:ly,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:dy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:yy,morphtarget_pars_vertex:xy,morphtarget_vertex:vy,normal_fragment_begin:_y,normal_fragment_maps:My,normal_pars_fragment:Sy,normal_pars_vertex:by,normal_vertex:Ey,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Ry,iridescence_pars_fragment:zy,opaque_fragment:Cy,packing:Py,premultiplied_alpha_fragment:Ly,project_vertex:Iy,dithering_fragment:Fy,dithering_pars_fragment:Dy,roughnessmap_fragment:Ny,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:Hy,shadowmask_pars_fragment:ky,skinbase_vertex:Vy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:qy,specularmap_pars_fragment:Yy,tonemapping_fragment:Zy,tonemapping_pars_fragment:$y,transmission_fragment:jy,transmission_pars_fragment:Jy,uv_pars_fragment:Ky,uv_pars_vertex:Qy,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:cx,depth_frag:lx,distance_vert:hx,distance_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:yx,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:_x,meshmatcap_frag:Mx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:Ex,meshphong_frag:Tx,meshphysical_vert:wx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:zx,points_vert:Cx,points_frag:Px,shadow_vert:Lx,shadow_frag:Ix,sprite_vert:Fx,sprite_frag:Dx},Gt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ei={basic:{uniforms:vn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:vn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:vn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:vn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:vn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:vn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:vn([Gt.points,Gt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:vn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:vn([Gt.common,Gt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:vn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:vn([Gt.sprite,Gt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:vn([Gt.common,Gt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:vn([Gt.lights,Gt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ei.physical={uniforms:vn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Gl={r:0,b:0,g:0},Nx=new ee,jf=new ae;jf.set(-1,0,0,0,1,0,0,0,1);function Ux(i,t,e,n,s,r){let o=new Mt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=t.get(v,_)}return v}function g(y){let v=!1,_=p(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let _=p(v);_&&_.isCubeTexture?(c===void 0&&(c=new Qt(new yn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Ls(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jf),c.material.toneMapped=ge.getTransfer(_.colorSpace)!==be,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Qt(new Le(2,2),new He({name:"BackgroundMaterial",uniforms:Ls(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ge.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(Gl,V0(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,v,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:x,dispose:u}}function Ox(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,I,N,C,U){let H=!1,k=d(R,C,N,I);r!==k&&(r=k,c(r.object)),H=p(R,C,N,U),H&&g(R,C,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(R,I,N,C),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,I,N,C){let U=C.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let k=R.isInstancedMesh===!0?R.id:0,tt=H[k];tt===void 0&&(tt={},H[k]=tt);let X=tt[N.id];X===void 0&&(X={},tt[N.id]=X);let Q=X[U];return Q===void 0&&(Q=f(l()),X[U]=Q),Q}function f(R){let I=[],N=[],C=[];for(let U=0;U<e;U++)I[U]=0,N[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,I,N,C){let U=r.attributes,H=I.attributes,k=0,tt=N.getAttributes();for(let X in tt)if(tt[X].location>=0){let ot=U[X],_t=H[X];if(_t===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function g(R,I,N,C){let U={},H=I.attributes,k=0,tt=N.getAttributes();for(let X in tt)if(tt[X].location>=0){let ot=H[X];ot===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ot=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ot=R.instanceColor));let _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),U[X]=_t,k++}r.attributes=U,r.attributesNum=k,r.index=C}function x(){let R=r.newAttributes;for(let I=0,N=R.length;I<N;I++)R[I]=0}function m(R){u(R,0)}function u(R,I){let N=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;N[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),U[R]!==I&&(i.vertexAttribDivisor(R,I),U[R]=I)}function y(){let R=r.newAttributes,I=r.enabledAttributes;for(let N=0,C=I.length;N<C;N++)I[N]!==R[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function v(R,I,N,C,U,H,k){k===!0?i.vertexAttribIPointer(R,I,N,U,H):i.vertexAttribPointer(R,I,N,C,U,H)}function _(R,I,N,C){x();let U=C.attributes,H=N.getAttributes(),k=I.defaultAttributeValues;for(let tt in H){let X=H[tt];if(X.location>=0){let Q=U[tt];if(Q===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let ot=Q.normalized,_t=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;let rt=kt.buffer,V=kt.type,J=kt.bytesPerElement,G=V===i.INT||V===i.UNSIGNED_INT||Q.gpuType===sl;if(Q.isInterleavedBufferAttribute){let q=Q.data,dt=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Y=Q.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)u(X.location+$,q.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<X.locationSize;$++)m(X.location+$);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let $=0;$<X.locationSize;$++)v(X.location+$,_t/X.locationSize,V,ot,dt*J,(Y+_t/X.locationSize*$)*J,G)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<X.locationSize;q++)u(X.location+q,Q.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<X.locationSize;q++)m(X.location+q);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let q=0;q<X.locationSize;q++)v(X.location+q,_t/X.locationSize,V,ot,_t*J,_t/X.locationSize*q*J,G)}}else if(k!==void 0){let ot=k[tt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(X.location,ot);break;case 3:i.vertexAttrib3fv(X.location,ot);break;case 4:i.vertexAttrib4fv(X.location,ot);break;default:i.vertexAttrib1fv(X.location,ot)}}}}y()}function S(){z();for(let R in n){let I=n[R];for(let N in I){let C=I[N];for(let U in C){let H=C[U];for(let k in H)h(H[k].object),delete H[k];delete C[U]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let N in I){let C=I[N];for(let U in C){let H=C[U];for(let k in H)h(H[k].object),delete H[k];delete C[U]}}delete n[R.id]}function M(R){for(let I in n){let N=n[I];for(let C in N){let U=N[C];if(U[R.id]===void 0)continue;let H=U[R.id];for(let k in H)h(H[k].object),delete H[k];delete U[R.id]}}}function b(R){for(let I in n){let N=n[I],C=R.isInstancedMesh===!0?R.id:0,U=N[C];if(U!==void 0){for(let H in U){let k=U[H];for(let tt in k)h(k[tt].object),delete k[tt];delete U[H]}delete N[C],Object.keys(N).length===0&&delete n[I]}}}function z(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Bx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==wn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let b=M===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==xn&&M!==Vn&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:E}}function kx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,_=u.clippingState||null;l.value=_,_=h(g,f,v,p);for(let S=0;S!==v;++S)_[S]=e[S];u.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Is=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:rn});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=En),new is(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rf=256,Vx=3,Gx=20,Jf=256,Kf=16,Wx=3,Xx=new w,qx=new Mt,Rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new is(1,10,null),this._boxMesh=new Qt(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qx));let m=new is(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,O0(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Tr?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),n=Math.log2(t)-Vx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function zf(i,t,e){return new Is(i,{minFilter:ci,generateMipmaps:t,type:Je,colorSpace:co,depthBuffer:e})}function la(i,t,e){return new He({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:je,blending:rn,depthTest:!1,depthWrite:!1})}function Yx(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function Zx(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function $x(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function Cf(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===el||p===nl)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Is(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===el||p===nl,x=p===Ps||p===Tr;if(g||x){let m=e.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return n===null&&(n=new Rr(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Rr(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,p){return p===el?f.mapping=Ps:p===nl&&(f.mapping=Tr),f}function l(f){let p=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function Kx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,u=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?vo:xo,_=new v(Math.ceil(y/3)*6,1),S=_.array;if(x!==null){let M=x.array;u=x.version;for(let b=0,z=0;b<y;b+=3){let A=M[b+0],R=M[b+1],I=M[b+2];S[z++]=A,S[z++]=R,S[z++]=R,S[z++]=I,S[z++]=I,S[z++]=A}}else{u=m.version;for(let M=0,b=0;M<y;M+=3){let z=M+0,A=M+1,R=M+2;S[b++]=z,S[b++]=A,S[b++]=A,S[b++]=R,S[b++]=R,S[b++]=z}}_.version=u;let E=r.get(g);E&&t.remove(E),r.set(g,_)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Qx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ev(i,t,e){let n=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let z=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*S*4*d),M=new fo(E,_,S,d);M.type=Vn,M.needsUpdate=!0;let b=v*4;for(let A=0;A<d;A++){let R=m[A],I=u[A],N=y[A],C=_*S*4*A;for(let U=0;U<R.count;U++){let H=U*b;p===!0&&(s.fromBufferAttribute(R,U),E[C+H+0]=s.x,E[C+H+1]=s.y,E[C+H+2]=s.z,E[C+H+3]=0),g===!0&&(s.fromBufferAttribute(I,U),E[C+H+4]=s.x,E[C+H+5]=s.y,E[C+H+6]=s.z,E[C+H+7]=0),x===!0&&(s.fromBufferAttribute(N,U),E[C+H+8]=s.x,E[C+H+9]=s.y,E[C+H+10]=s.z,E[C+H+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:M,size:new gt(_,S)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function nv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var iv={[qo]:"LINEAR_TONE_MAPPING",[Yo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Jo]:"AGX_TONE_MAPPING",[Cs]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function sv(i,t,e,n,s,r){let o=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new re;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(h,d),p=new ws(-1,1,1,-1,0,1),g=null,x=null,m=!1,u,y=null,v=[],_=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let M=0;M<v.length;M++){let b=v[M];b.setSize&&b.setSize(S,E)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let E=o.width,M=o.height;v.length>0&&a===null&&(a=new qe(E,M,{type:Je,depthBuffer:!1,stencilBuffer:!1}),l=new qe(E,M,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(z=>z.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ri(E,M),r===!0&&(c.format=hi,c.type=Hi)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let z=0;z<v.length;z++){let A=v[z];A.setSize&&A.setSize(E,M),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,E){if(m||S.toneMapping===kn&&v.length===0)return!1;if(y=E,E!==null){let M=E.width,b=E.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return _===!1&&S.setRenderTarget(o),u=S.toneMapping,S.toneMapping=kn,!0},this.hasRenderPass=function(){return _},this.end=function(S,E){S.toneMapping=u,m=!0;let M=o,b=a;for(let z=0;z<v.length;z++){let A=v[z];A.enabled!==!1&&(A.render(S,b,M,E),A.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},ge.getTransfer(g)===be&&(d.defines.SRGB_TRANSFER="");let z=iv[x];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(y),S.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Qf=new Tn,tp=new ri(1,1),ep=new Eo(1),np=new fo,ip=new Rc,sp=new So,Lf=[],If=[],Ff=new Float32Array(16),Df=new Float32Array(9),Nf=new Float32Array(4);function zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ql(i,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Qe(e,n)}}function hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),Qe(e,n)}}function uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),Qe(e,n)}}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function gv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=F0,i.needsUpdate=!0),i}function _v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(tp):r=Qf,e.setTexture2D(t||r,s)}function Mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function Sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(ep):r=sp,e.setTextureCube(t||r,s)}function bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function Ev(i){switch(i){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return yv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}function Tv(i,t){i.uniform1fv(this.addr,t)}function wv(i,t){let e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function Av(i,t){let e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function Rv(i,t){let e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function zv(i,t){let e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cv(i,t){let e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pv(i,t){let e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lv(i,t){i.uniform1iv(this.addr,t)}function Iv(i,t){i.uniform2iv(this.addr,t)}function Fv(i,t){i.uniform3iv(this.addr,t)}function Dv(i,t){i.uniform4iv(this.addr,t)}function Nv(i,t){i.uniform1uiv(this.addr,t)}function Uv(i,t){i.uniform2uiv(this.addr,t)}function Ov(i,t){i.uniform3uiv(this.addr,t)}function Bv(i,t){i.uniform4uiv(this.addr,t)}function Hv(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yl(tp):o=Qf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function kv(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ip,r[o])}function Vv(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yl(ep):o=sp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Gv(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||np,r[o])}function Wv(i){switch(i){case 5126:return Tv;case 35664:return wv;case 35665:return Av;case 35666:return Rv;case 35674:return zv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Iv;case 35668:case 35672:return Fv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Uv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var Q0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ev(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},J0=/(\w+)(\])?(\[|\.)?/g;function Uf(i,t){i.seq.push(t),i.map[t.id]=t}function Xv(i,t,e){let n=i.name,s=n.length;for(J0.lastIndex=0;;){let r=J0.exec(n),o=J0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uf(e,c===void 0?new Q0(a,i,t):new tu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new eu(a),Uf(e,d)),e=d}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qv=37297,Yv=0;function Zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bf=new ae;function $v(i){ge._getMatrix(Bf,ge.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Zv(i.getShaderSource(t),a)}else return r}function jv(i,t){let e=$v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[qo]:"Linear",[Yo]:"Reinhard",[Zo]:"Cineon",[$o]:"ACESFilmic",[Jo]:"AgX",[Cs]:"Neutral",[jo]:"Custom"};function Kv(i,t){let e=Jv[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new w;function Qv(){ge.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function e2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(i2,s2)}function s2(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(r2,o2)}function o2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var a2={[Rs]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function c2(i){return a2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l2={[Tr]:"ENVMAP_MODE_REFRACTION"};function h2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u2={[E0]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function d2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u2[i.combine]||"ENVMAP_BLENDING_NONE"}function f2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h2(e),d=d2(e),f=t2(e),p=e2(r),g=s.createProgram(),x,m,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),m.length>0&&(m+=`
`)):(x=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?pe.tonemapping_pars_fragment:"",e.toneMapping!==kn?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,jv("linearToOutputTexel",e.outputColorSpace),Qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=nu(o),o=kf(o,e),o=Vf(o,e),a=nu(a),a=kf(a,e),a=Vf(a,e),o=Gf(o),a=Gf(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=u+x+o,v=u+m+a,_=Of(s,s.VERTEX_SHADER,y),S=Of(s,s.FRAGMENT_SHADER,v);s.attachShader(g,_),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",C=R.trim(),U=I.trim(),H=N.trim(),k=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,S);else{let X=Hf(s,_,"vertex"),Q=Hf(s,S,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+X+`
`+Q)}else C!==""?ie("WebGLProgram: Program Info Log:",C):(U===""||H==="")&&(tt=!1);tt&&(A.diagnostics={runnable:k,programLog:C,vertexShader:{log:U,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(_),s.deleteShader(S),M=new Ar(s,g),b=n2(s,g)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,qv)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var p2=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=p2++,this.code=t,this.usedTimes=0}};function m2(i){return i===rs||i===ia||i===sa}function g2(i,t,e,n,s,r){let o=new po,a=new iu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,z,A,R,I){let N=A.fog,C=R.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=t.get(M.envMap||U,H),tt=f[M.type],X=n.precision;M.precision!==null&&(X=n.getMaxPrecision(M.precision),X!==M.precision&&ie("WebGLProgram.getParameters:",M.precision,"not supported, using",X,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ot=Q!==void 0?Q.length:0,_t=0;C.morphAttributes.position!==void 0&&(_t=1),C.morphAttributes.normal!==void 0&&(_t=2),C.morphAttributes.color!==void 0&&(_t=3);let kt,rt,V,J;if(tt){let Vt=Ei[tt];kt=Vt.vertexShader,rt=Vt.fragmentShader}else{kt=M.vertexShader,rt=M.fragmentShader;let Vt=a.getVertexShaderStage(M),Ae=a.getFragmentShaderStage(M);a.update(M,Vt,Ae),V=Vt.id,J=Ae.id}let G=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),dt=R.isInstancedMesh===!0,Y=R.isBatchedMesh===!0,$=!!M.map,j=!!M.matcap,et=!!k,lt=et&&k.isPMREMTexture===!0,Tt=!!M.aoMap,xt=!!M.lightMap,Lt=!!M.bumpMap&&M.wireframe===!1,bt=!!M.normalMap,Rt=!!M.displacementMap,mt=!!M.emissiveMap,wt=!!M.metalnessMap,D=!!M.roughnessMap,Z=M.anisotropy>0,L=M.clearcoat>0,ut=M.diffuseRoughness>0,yt=M.dispersion>0,Et=M.retroreflectivity>0,it=M.iridescence>0,Xt=M.sheen>0,zt=M.transmission>0,qt=Z&&!!M.anisotropyMap,F=L&&!!M.clearcoatMap,T=L&&!!M.clearcoatNormalMap,K=L&&!!M.clearcoatRoughnessMap,St=ut&&!!M.diffuseRoughnessMap,ft=it&&!!M.iridescenceMap,At=it&&!!M.iridescenceThicknessMap,Ft=Xt&&!!M.sheenColorMap,ct=Xt&&!!M.sheenRoughnessMap,ht=!!M.specularMap,It=!!M.specularColorMap,B=!!M.specularIntensityMap,vt=zt&&!!M.transmissionMap,pt=zt&&!!M.thicknessMap,Ot=!!M.gradientMap,Dt=!!M.alphaMap,Ut=M.alphaTest>0,Kt=!!M.alphaHash,de=!!M.extensions,Ct=kn;M.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let te=lt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ue={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:kt,fragmentShader:rt,defines:M.defines,customVertexShaderID:V,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:X,batching:Y,batchingColor:Y&&R._colorsTexture!==null,instancing:dt,instancingColor:dt&&R.instanceColor!==null,instancingMorph:dt&&R.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:$,matcap:j,envMap:et,envMapMode:et&&k.mapping,envMapPMREM:lt,envMapMaxLod:lt?te.length-1:null,envMapSize:lt?te[0].width:null,aoMap:Tt,lightMap:xt,bumpMap:Lt,normalMap:bt,displacementMap:Rt,emissiveMap:mt,normalMapObjectSpace:bt&&M.normalMapType===lf,normalMapTangentSpace:bt&&M.normalMapType===ra,packedNormalMap:bt&&M.normalMapType===ra&&m2(M.normalMap.format),metalnessMap:wt,roughnessMap:D,anisotropy:Z,anisotropyMap:qt,clearcoat:L,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:ut,diffuseRoughnessMap:St,dispersion:yt,retroreflection:Et,iridescence:it,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:Xt,sheenColorMap:Ft,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:It,specularIntensityMap:B,transmission:zt,transmissionMap:vt,thicknessMap:pt,gradientMap:Ot,opaque:M.transparent===!1&&M.blending===Bi&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ut,alphaHash:Kt,combine:M.combine,mapUv:$&&p(M.map.channel),aoMapUv:Tt&&p(M.aoMap.channel),lightMapUv:xt&&p(M.lightMap.channel),bumpMapUv:Lt&&p(M.bumpMap.channel),normalMapUv:bt&&p(M.normalMap.channel),displacementMapUv:Rt&&p(M.displacementMap.channel),emissiveMapUv:mt&&p(M.emissiveMap.channel),metalnessMapUv:wt&&p(M.metalnessMap.channel),roughnessMapUv:D&&p(M.roughnessMap.channel),anisotropyMapUv:qt&&p(M.anisotropyMap.channel),clearcoatMapUv:F&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:At&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(M.sheenRoughnessMap.channel),specularMapUv:ht&&p(M.specularMap.channel),specularColorMapUv:It&&p(M.specularColorMap.channel),specularIntensityMapUv:B&&p(M.specularIntensityMap.channel),transmissionMapUv:vt&&p(M.transmissionMap.channel),thicknessMapUv:pt&&p(M.thicknessMap.channel),alphaMapUv:Dt&&p(M.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(bt||Z),vertexNormals:!!C.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&($||Dt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||C.attributes.normal===void 0&&bt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:$&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===be,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:de&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&M.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function x(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let z in M.defines)b.push(z),b.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(m(b,M),u(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function u(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let b=f[M.type],z;if(b){let A=Ei[b];z=Gn.clone(A.uniforms)}else z=M.uniforms;return z}function v(M,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new f2(i,b,M,s),c.push(z),h.set(b,z)),z}function _(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:E}}function y2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function x2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,x,m,u){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:u},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=g,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=u),t++,y}function l(f,p,g,x,m,u,y){y.reversedDepth===!0&&(m=-m);let v=a(f,p,g,x,m,u);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(f,p,g,x,m,u){let y=a(f,p,g,x,m,u);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,p){e.length>1&&e.sort(f||x2),n.length>1&&n.sort(p||Xf),s.length>1&&s.sort(p||Xf)}function d(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function v2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new w,color:new Mt};break;case"SpotLight":e={position:new w,direction:new w,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function M2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S2=0;function b2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E2(i){let t=new _2,e=M2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new ee,o=new ee;function a(c){let h=0,d=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,y=0,v=0,_=0,S=0,E=0,M=0,b=0,z=0,A=0;c.sort(b2);for(let I=0,N=c.length;I<N;I++){let C=c[I],U=C.color,H=C.intensity,k=C.distance,tt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===rs?tt=C.shadow.map.texture:tt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=U.r*H,d+=U.g*H,f+=U.b*H;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],H);A++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,ot=e.get(C);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=ot,n.sunShadowMap[g]=tt;let _t=Q.getViewportCount();for(let kt=0;kt<_t;kt++)n.sunShadowMatrix[x+kt]=Q.getMatrix(kt),n.sunShadowCascade[x+kt]=Q._cascadeData[kt];x+=_t,g++}n.sun[p]=X,p++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,ot=e.get(C);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(H),X.distance=k,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[y]=X;let Q=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&z++),n.spotLightMatrix[y]=Q.matrix,C.castShadow){let ot=e.get(C);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,n.spotShadow[y]=ot,n.spotShadowMap[y]=tt,M++}y++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(U).multiplyScalar(H),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=X,v++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let Q=C.shadow,ot=e.get(C);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,ot.shadowCameraNear=Q.camera.near,ot.shadowCameraFar=Q.camera.far,n.pointShadow[u]=ot,n.pointShadowMap[u]=tt,n.pointShadowMatrix[u]=C.shadow.matrix,E++}n.point[u]=X,u++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(H),X.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[_]=X,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==u||R.spotLength!==y||R.rectAreaLength!==v||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==S||R.numPointShadows!==E||R.numSpotShadows!==M||R.numSpotMaps!==b||R.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=u,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-z,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=A,R.sunLength=p,R.directionalLength=m,R.pointLength=u,R.spotLength=y,R.rectAreaLength=v,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=S,R.numPointShadows=E,R.numSpotShadows=M,R.numSpotMaps=b,R.numLightProbes=A,n.version=S2++)}function l(c,h){let d=0,f=0,p=0,g=0,x=0,m=0,u=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let _=c[y];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(u),d++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),f++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),g++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(u),o.identity(),r.copy(_.matrixWorld),r.premultiply(u),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(u),p++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(u),m++}}}return{setup:a,setupView:l,state:n}}function Yf(i){let t=new E2(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Yf(i),t.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A2=`uniform sampler2D shadow_pass;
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
}`,R2=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],z2=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Zf=new ee,aa=new w,K0=new w;function C2(i,t,e){let n=new Qi,s=new gt,r=new gt,o=new De,a=new Bc,l=new Hc,c={},h=e.maxTextureSize,d={[ss]:je,[je]:ss,[Te]:Te},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:w2,fragmentShader:A2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new re;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let u=this.type;this.render=function(E,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Gd&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let z=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(rn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=u!==this.type;N&&M.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=E.length;C<U;C++){let H=E[C],k=H.shadow;if(k===void 0){ie("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Er){if(H.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qe(s.x,s.y,{format:rs,type:Je,minFilter:En,magFilter:En,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new ri(s.x,s.y,Vn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge}else H.isPointLight?(k.map=new Is(s.x),k.map.depthTexture=new Eo(s.x,li)):(k.map=new qe(s.x,s.y),k.map.depthTexture=new ri(s.x,s.y,li)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Ni,this.type===Rs?(k.map.depthTexture.compareFunction=X?I0:L0,k.map.depthTexture.minFilter=En,k.map.depthTexture.magFilter=En):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,b);let ot=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let _t=0;_t<Q;_t++){let kt=k.getCamera(_t);if(H.isPointLight){let rt=k.camera,V=k.matrix,J=H.distance||rt.far;J!==rt.far&&(rt.far=J,rt.updateProjectionMatrix()),aa.setFromMatrixPosition(H.matrixWorld),rt.position.copy(aa),K0.copy(rt.position),K0.add(R2[_t]),rt.up.copy(z2[_t]),rt.lookAt(K0),rt.updateMatrixWorld(),V.makeTranslation(-aa.x,-aa.y,-aa.z),Zf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zf,rt.coordinateSystem,rt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(k.map),i.clear());let rt=k.getViewport(_t);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),I.viewport(o)}n=k.getFrustum(_t),_(M,b,kt,H,ot,this.type)}k.isPointLightShadow!==!0&&this.type===Er&&y(k,b),k.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(z,A,R)};function y(E,M){let b=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new qe(s.x,s.y,{format:rs,type:Je}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,b,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,b,p,x,null)}function v(E,M,b,z){let A=null,R=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let I=A.uuid,N=M.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let U=C[N];U===void 0&&(U=A.clone(),C[N]=U,M.addEventListener("dispose",S)),A=U}if(A.visible=M.visible,A.wireframe=M.wireframe,z===Er?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:d[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=b}return A}function _(E,M,b,z,A,R){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Er)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=t.update(E),U=E.material;if(Array.isArray(U)){let H=C.groups;for(let k=0,tt=H.length;k<tt;k++){let X=H[k],Q=U[X.materialIndex];if(Q&&Q.visible){let ot=v(E,Q,z,R);E.onBeforeShadow(i,E,M,b,C,ot,X),i.renderBufferDirect(b,null,C,ot,E,X),E.onAfterShadow(i,E,M,b,C,ot,X)}}}else if(U.visible){let H=v(E,U,z,R);E.onBeforeShadow(i,E,M,b,C,H,null),i.renderBufferDirect(b,null,C,H,E,null),E.onAfterShadow(i,E,M,b,C,H,null)}}let N=E.children;for(let C=0,U=N.length;C<U;C++)_(N[C],M,b,z,A,R)}function S(E){E.target.removeEventListener("dispose",S);for(let b in c){let z=c[b],A=E.target.uuid;A in z&&(z[A].dispose(),delete z[A])}}}function P2(i,t){function e(){let B=!1,vt=new De,pt=null,Ot=new De(0,0,0,0);return{setMask:function(Dt){pt!==Dt&&!B&&(i.colorMask(Dt,Dt,Dt,Dt),pt=Dt)},setLocked:function(Dt){B=Dt},setClear:function(Dt,Ut,Kt,de,Ct){Ct===!0&&(Dt*=de,Ut*=de,Kt*=de),vt.set(Dt,Ut,Kt,de),Ot.equals(vt)===!1&&(i.clearColor(Dt,Ut,Kt,de),Ot.copy(vt))},reset:function(){B=!1,pt=null,Ot.set(-1,0,0,0)}}}function n(){let B=!1,vt=!1,pt=null,Ot=null,Dt=null;return{setReversed:function(Ut){if(vt!==Ut){let Kt=t.get("EXT_clip_control");Ut?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),vt=Ut;let de=Dt;Dt=null,this.setClear(de)}},getReversed:function(){return vt},setTest:function(Ut){Ut?q(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Ut){pt!==Ut&&!B&&(i.depthMask(Ut),pt=Ut)},setFunc:function(Ut){if(vt&&(Ut=vf[Ut]),Ot!==Ut){switch(Ut){case yc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case _c:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=Ut}},setLocked:function(Ut){B=Ut},setClear:function(Ut){Dt!==Ut&&(Dt=Ut,vt&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){B=!1,pt=null,Ot=null,Dt=null,vt=!1}}}function s(){let B=!1,vt=null,pt=null,Ot=null,Dt=null,Ut=null,Kt=null,de=null,Ct=null;return{setTest:function(te){B||(te?q(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(te){vt!==te&&!B&&(i.stencilMask(te),vt=te)},setFunc:function(te,ue,Vt){(pt!==te||Ot!==ue||Dt!==Vt)&&(i.stencilFunc(te,ue,Vt),pt=te,Ot=ue,Dt=Vt)},setOp:function(te,ue,Vt){(Ut!==te||Kt!==ue||de!==Vt)&&(i.stencilOp(te,ue,Vt),Ut=te,Kt=ue,de=Vt)},setLocked:function(te){B=te},setClear:function(te){Ct!==te&&(i.clearStencil(te),Ct=te)},reset:function(){B=!1,vt=null,pt=null,Ot=null,Dt=null,Ut=null,Kt=null,de=null,Ct=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},p=new WeakMap,g=[],x=null,m=!1,u=null,y=null,v=null,_=null,S=null,E=null,M=null,b=new Mt(0,0,0),z=0,A=!1,R=null,I=null,N=null,C=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=tt>=2);let Q=null,ot={},_t=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),rt=new De().fromArray(_t),V=new De().fromArray(kt);function J(B,vt,pt,Ot){let Dt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(B,Ut),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<pt;Kt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(vt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ut}let G={};G[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(cr),Lt(!1),bt(x0),q(i.CULL_FACE),Tt(rn);function q(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function dt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Y(B,vt){return f[B]!==vt?(i.bindFramebuffer(B,vt),f[B]=vt,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function $(B,vt){let pt=g,Ot=!1;if(B){pt=p.get(vt),pt===void 0&&(pt=[],p.set(vt,pt));let Dt=B.textures;if(pt.length!==Dt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Kt=Dt.length;Ut<Kt;Ut++)pt[Ut]=i.COLOR_ATTACHMENT0+Ut;pt.length=Dt.length,Ot=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(pt)}function j(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let et={[Hn]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};et[qd]=i.MIN,et[Yd]=i.MAX;let lt={[zs]:i.ZERO,[Zd]:i.ONE,[$d]:i.SRC_COLOR,[S0]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Xo]:i.DST_COLOR,[Wo]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[b0]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(B,vt,pt,Ot,Dt,Ut,Kt,de,Ct,te){if(B===rn){m===!0&&(dt(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),B!==tl){if(B!==u||te!==A){if((y!==Hn||S!==Hn)&&(i.blendEquation(i.FUNC_ADD),y=Hn,S=Hn),te)switch(B){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case v0:i.blendFunc(i.ONE,i.ONE);break;case _0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case M0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",B);break}else switch(B){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case v0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _0:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case M0:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",B);break}v=null,_=null,E=null,M=null,b.set(0,0,0),z=0,u=B,A=te}return}Dt=Dt||vt,Ut=Ut||pt,Kt=Kt||Ot,(vt!==y||Dt!==S)&&(i.blendEquationSeparate(et[vt],et[Dt]),y=vt,S=Dt),(pt!==v||Ot!==_||Ut!==E||Kt!==M)&&(i.blendFuncSeparate(lt[pt],lt[Ot],lt[Ut],lt[Kt]),v=pt,_=Ot,E=Ut,M=Kt),(de.equals(b)===!1||Ct!==z)&&(i.blendColor(de.r,de.g,de.b,Ct),b.copy(de),z=Ct),u=B,A=!1}function xt(B,vt){B.side===Te?dt(i.CULL_FACE):q(i.CULL_FACE);let pt=B.side===je;vt&&(pt=!pt),Lt(pt),B.blending===Bi&&B.transparent===!1?Tt(rn):Tt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ot=B.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),mt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(B){R!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),R=B)}function bt(B){B!==kd?(q(i.CULL_FACE),B!==I&&(B===x0?i.cullFace(i.BACK):B===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),I=B}function Rt(B){B!==N&&(k&&i.lineWidth(B),N=B)}function mt(B,vt,pt){B?(q(i.POLYGON_OFFSET_FILL),(C!==vt||U!==pt)&&(C=vt,U=pt,o.getReversed()&&(vt=-vt,pt=-pt),i.polygonOffset(vt,pt))):dt(i.POLYGON_OFFSET_FILL)}function wt(B){B?q(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function D(B){B===void 0&&(B=i.TEXTURE0+H-1),Q!==B&&(i.activeTexture(B),Q=B)}function Z(B,vt,pt){pt===void 0&&(Q===null?pt=i.TEXTURE0+H-1:pt=Q);let Ot=ot[pt];Ot===void 0&&(Ot={type:void 0,texture:void 0},ot[pt]=Ot),(Ot.type!==B||Ot.texture!==vt)&&(Q!==pt&&(i.activeTexture(pt),Q=pt),i.bindTexture(B,vt||G[B]),Ot.type=B,Ot.texture=vt)}function L(){let B=ot[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function Et(){try{i.texSubImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function it(){try{i.texSubImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function qt(){try{i.texStorage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function F(){try{i.texStorage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function K(){try{i.texImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function St(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function ft(B,vt){d[B]!==vt&&(i.pixelStorei(B,vt),d[B]=vt)}function At(B){rt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),rt.copy(B))}function Ft(B){V.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function ct(B,vt){let pt=c.get(vt);pt===void 0&&(pt=new WeakMap,c.set(vt,pt));let Ot=pt.get(B);Ot===void 0&&(Ot=i.getUniformBlockIndex(vt,B.name),i.uniformBlockBinding(vt,Ot,Ot),pt.set(B,Ot))}function ht(B,vt,pt){let Dt=c.get(vt).get(B);l[Dt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,pt),l[Dt]=pt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ot={},f={},l={},p=new WeakMap,g=[],x=null,m=!1,u=null,y=null,v=null,_=null,S=null,E=null,M=null,b=new Mt(0,0,0),z=0,A=!1,R=null,I=null,N=null,C=null,U=null,rt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:dt,bindFramebuffer:Y,drawBuffers:$,useProgram:j,setBlending:Tt,setMaterial:xt,setFlipSided:Lt,setCullFace:bt,setLineWidth:Rt,setPolygonOffset:mt,setScissorTest:wt,activeTexture:D,bindTexture:Z,unbindTexture:L,compressedTexImage2D:ut,compressedTexImage3D:yt,texImage2D:T,texImage3D:K,pixelStorei:ft,getParameter:St,updateUBOMapping:ct,uniformBlockBinding:ht,texStorage2D:qt,texStorage3D:F,texSubImage2D:Et,texSubImage3D:it,compressedTexSubImage2D:Xt,compressedTexSubImage3D:zt,scissor:At,viewport:Ft,reset:It}}function L2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,f,p=new WeakMap,g=new Set,x=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(F,T){return m?new OffscreenCanvas(F,T):ho("canvas")}function y(F,T,K){let St=1,ft=qt(F);if((ft.width>K||ft.height>K)&&(St=K/Math.max(ft.width,ft.height)),St<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let At=Math.floor(St*ft.width),Ft=Math.floor(St*ft.height);f===void 0&&(f=u(At,Ft));let ct=T?u(At,Ft):f;return ct.width=At,ct.height=Ft,ct.getContext("2d").drawImage(F,0,0,At,Ft),ie("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+At+"x"+Ft+")."),ct}else return"data"in F&&ie("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),F;return F}function v(F){return F.generateMipmaps}function _(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,T,K,St,ft,At=!1){if(F!==null){if(i[F]!==void 0)return i[F];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ft;St&&(Ft=t.get("EXT_texture_norm16"),Ft||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=T;if(T===i.RED&&(K===i.FLOAT&&(ct=i.R32F),K===i.HALF_FLOAT&&(ct=i.R16F),K===i.UNSIGNED_BYTE&&(ct=i.R8),K===i.UNSIGNED_SHORT&&Ft&&(ct=Ft.R16_EXT),K===i.SHORT&&Ft&&(ct=Ft.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.R8UI),K===i.UNSIGNED_SHORT&&(ct=i.R16UI),K===i.UNSIGNED_INT&&(ct=i.R32UI),K===i.BYTE&&(ct=i.R8I),K===i.SHORT&&(ct=i.R16I),K===i.INT&&(ct=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ct=i.RG32F),K===i.HALF_FLOAT&&(ct=i.RG16F),K===i.UNSIGNED_BYTE&&(ct=i.RG8),K===i.UNSIGNED_SHORT&&Ft&&(ct=Ft.RG16_EXT),K===i.SHORT&&Ft&&(ct=Ft.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RG8UI),K===i.UNSIGNED_SHORT&&(ct=i.RG16UI),K===i.UNSIGNED_INT&&(ct=i.RG32UI),K===i.BYTE&&(ct=i.RG8I),K===i.SHORT&&(ct=i.RG16I),K===i.INT&&(ct=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),K===i.UNSIGNED_INT&&(ct=i.RGB32UI),K===i.BYTE&&(ct=i.RGB8I),K===i.SHORT&&(ct=i.RGB16I),K===i.INT&&(ct=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),K===i.UNSIGNED_INT&&(ct=i.RGBA32UI),K===i.BYTE&&(ct=i.RGBA8I),K===i.SHORT&&(ct=i.RGBA16I),K===i.INT&&(ct=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&Ft&&(ct=Ft.RGB16_EXT),K===i.SHORT&&Ft&&(ct=Ft.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),T===i.RGBA){let ht=At?lo:ge.getTransfer(ft);K===i.FLOAT&&(ct=i.RGBA32F),K===i.HALF_FLOAT&&(ct=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ct=ht===be?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ft&&(ct=Ft.RGBA16_EXT),K===i.SHORT&&Ft&&(ct=Ft.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function M(F,T){let K;return F?T===null||T===li||T===Hi?K=i.DEPTH24_STENCIL8:T===Vn?K=i.DEPTH32F_STENCIL8:T===wr&&(K=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===li||T===Hi?K=i.DEPTH_COMPONENT24:T===Vn?K=i.DEPTH_COMPONENT32F:T===wr&&(K=i.DEPTH_COMPONENT16),K}function b(F,T){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ge&&F.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function z(F){let T=new WeakRef(F);n.get(F).__ref=T,g.add(T),x.register(F,T,T)}function A(F){let T=n.get(F).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function R(F){N(F.target)}function I(F){C(F.target)}function N(F){F.removeEventListener("dispose",R),A(F),H(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&d.delete(F)}function C(F){F.removeEventListener("dispose",I),A(F),tt(F)}function U(){for(let F of g){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):N(T))}g.clear(),d.clear()}function H(F){let T=n.get(F);if(T.__webglInit===void 0)return;let K=F.source,St=p.get(K);if(St){let ft=St[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&k(F),Object.keys(St).length===0&&p.delete(K)}n.remove(F)}function k(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let K=F.source,St=p.get(K);delete St[T.__cacheKey],o.memory.textures--}function tt(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&N(K),F.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let At=0;At<T.__webglFramebuffer[ft].length;At++)i.deleteFramebuffer(T.__webglFramebuffer[ft][At]);else i.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ft]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=F.textures;for(let ft=0,At=St.length;ft<At;ft++){let Ft=n.get(St[ft]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(St[ft])}n.remove(F)}let X=0;function Q(){X=0}function ot(){return X}function _t(F){X=F}function kt(){let F=X;return F>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,F}function rt(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function V(F,T){let K=n.get(F);if(F.isVideoTexture&&Xt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let St=F.image;if(St===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(K,F,T);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function J(F,T){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){xt(K,F,T);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function G(F,T){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){xt(K,F,T);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function q(F,T){let K=n.get(F);if(F.version>0&&K.__version!==F.version){Lt(K,F,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let dt={[Un]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},Y={[Ge]:i.NEAREST,[af]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},$={[uf]:i.NEVER,[F0]:i.ALWAYS,[df]:i.LESS,[L0]:i.LEQUAL,[ff]:i.EQUAL,[I0]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function j(F,T){if(T.type===Vn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===En||T.magFilter===il||T.magFilter===Ko||T.magFilter===ci||T.minFilter===En||T.minFilter===il||T.minFilter===Ko||T.minFilter===ci)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,dt[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,dt[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,dt[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Y[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==Ko&&T.minFilter!==ci||T.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function et(F,T){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",R),z(T));let St=T.source,ft=p.get(St);ft===void 0&&(ft={},p.set(St,ft));let At=rt(T);if(At!==F.__cacheKey){ft[At]===void 0&&(ft[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ft[At].usedTimes++;let Ft=ft[F.__cacheKey];Ft!==void 0&&(ft[F.__cacheKey].usedTimes--,Ft.usedTimes===0&&k(T)),F.__cacheKey=At,F.__webglTexture=ft[At].texture}return K}function lt(F,T,K){return Math.floor(Math.floor(F/K)/T)}function Tt(F,T,K,St){let At=F.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,St,T.data);else{At.sort((B,vt)=>B.start-vt.start);let Ft=0;for(let B=1;B<At.length;B++){let vt=At[Ft],pt=At[B],Ot=vt.start+vt.count,Dt=lt(pt.start,T.width,4),Ut=lt(vt.start,T.width,4);pt.start<=Ot+1&&Dt===Ut&&lt(pt.start+pt.count-1,T.width,4)===Dt?vt.count=Math.max(vt.count,pt.start+pt.count-vt.start):(++Ft,At[Ft]=pt)}At.length=Ft+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,vt=At.length;B<vt;B++){let pt=At[B],Ot=Math.floor(pt.start/4),Dt=Math.ceil(pt.count/4),Ut=Ot%T.width,Kt=Math.floor(Ot/T.width),de=Dt,Ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Kt,de,Ct,K,St,T.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function xt(F,T,K){let St=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=i.TEXTURE_3D);let ft=et(F,T),At=T.source;e.bindTexture(St,F.__webglTexture,i.TEXTURE0+K);let Ft=n.get(At);if(At.version!==Ft.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ct=ge.getPrimaries(ge.workingColorSpace),te=T.colorSpace===ki?null:ge.getPrimaries(T.colorSpace),ue=T.colorSpace===ki||Ct===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ht=y(T.image,!1,s.maxTextureSize);ht=zt(T,ht);let It=r.convert(T.format,T.colorSpace),B=r.convert(T.type),vt=E(T.internalFormat,It,B,T.normalized,T.colorSpace,T.isVideoTexture);j(St,T);let pt,Ot=T.mipmaps,Dt=T.isVideoTexture!==!0,Ut=Ft.__version===void 0||ft===!0,Kt=At.dataReady,de=b(T,ht);if(T.isDepthTexture)vt=M(T.format===hi,T.type),Ut&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,vt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,vt,ht.width,ht.height,0,It,B,null));else if(T.isDataTexture)if(Ot.length>0){Dt&&Ut&&e.texStorage2D(i.TEXTURE_2D,de,vt,Ot[0].width,Ot[0].height);for(let Ct=0,te=Ot.length;Ct<te;Ct++)pt=Ot[Ct],Dt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,pt.width,pt.height,It,B,pt.data):e.texImage2D(i.TEXTURE_2D,Ct,vt,pt.width,pt.height,0,It,B,pt.data);T.generateMipmaps=!1}else Dt?(Ut&&e.texStorage2D(i.TEXTURE_2D,de,vt,ht.width,ht.height),Kt&&Tt(T,ht,It,B)):e.texImage2D(i.TEXTURE_2D,0,vt,ht.width,ht.height,0,It,B,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Dt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,vt,Ot[0].width,Ot[0].height,ht.depth);for(let Ct=0,te=Ot.length;Ct<te;Ct++)if(pt=Ot[Ct],T.format!==wn)if(It!==null)if(Dt){if(Kt)if(T.layerUpdates.size>0){let ue=X0(pt.width,pt.height,T.format,T.type);for(let Vt of T.layerUpdates){let Ae=pt.data.subarray(Vt*ue/pt.data.BYTES_PER_ELEMENT,(Vt+1)*ue/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Vt,pt.width,pt.height,1,It,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,ht.depth,It,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,vt,pt.width,pt.height,ht.depth,0,pt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,pt.width,pt.height,ht.depth,It,B,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,vt,pt.width,pt.height,ht.depth,0,It,B,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Dt&&Ut&&e.texStorage2D(i.TEXTURE_2D,de,vt,Ot[0].width,Ot[0].height);for(let Ct=0,te=Ot.length;Ct<te;Ct++)pt=Ot[Ct],T.format!==wn?It!==null?Dt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,pt.width,pt.height,It,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,vt,pt.width,pt.height,0,pt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,pt.width,pt.height,It,B,pt.data):e.texImage2D(i.TEXTURE_2D,Ct,vt,pt.width,pt.height,0,It,B,pt.data)}else if(T.isDataArrayTexture)if(Dt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,vt,ht.width,ht.height,ht.depth),Kt)if(T.layerUpdates.size>0){let Ct=X0(ht.width,ht.height,T.format,T.type);for(let te of T.layerUpdates){let ue=ht.data.subarray(te*Ct/ht.data.BYTES_PER_ELEMENT,(te+1)*Ct/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ht.width,ht.height,1,It,B,ue)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,It,B,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,ht.width,ht.height,ht.depth,0,It,B,ht.data);else if(T.isData3DTexture)Dt?(Ut&&e.texStorage3D(i.TEXTURE_3D,de,vt,ht.width,ht.height,ht.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,It,B,ht.data)):e.texImage3D(i.TEXTURE_3D,0,vt,ht.width,ht.height,ht.depth,0,It,B,ht.data);else if(T.isFramebufferTexture){if(Ut)if(Dt)e.texStorage2D(i.TEXTURE_2D,de,vt,ht.width,ht.height);else{let Ct=ht.width,te=ht.height;for(let ue=0;ue<de;ue++)e.texImage2D(i.TEXTURE_2D,ue,vt,Ct,te,0,It,B,null),Ct>>=1,te>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Ct=i.canvas;if(Ct.hasAttribute("layoutsubtree")||Ct.setAttribute("layoutsubtree","true"),ht.parentNode!==Ct){Ct.appendChild(ht),d.add(T),Ct.onpaint=te=>{let ue=te.changedElements;for(let Vt of d)ue.includes(Vt.image)&&(Vt.needsUpdate=!0)},Ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let ue=i.RGBA,Vt=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ue,Vt,Ae,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Dt&&Ut){let Ct=qt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,de,vt,Ct.width,Ct.height)}for(let Ct=0,te=Ot.length;Ct<te;Ct++)pt=Ot[Ct],Dt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,It,B,pt):e.texImage2D(i.TEXTURE_2D,Ct,vt,It,B,pt);T.generateMipmaps=!1}else if(Dt){if(Ut){let Ct=qt(ht);e.texStorage2D(i.TEXTURE_2D,de,vt,Ct.width,Ct.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,B,ht)}else e.texImage2D(i.TEXTURE_2D,0,vt,It,B,ht);v(T)&&T.mipmapsAutoUpdate===!0&&_(St),Ft.__version=At.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Lt(F,T,K){if(T.image.length!==6)return;let St=et(F,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let At=n.get(ft);if(ft.version!==At.__version||St===!0){e.activeTexture(i.TEXTURE0+K);let Ft=ge.getPrimaries(ge.workingColorSpace),ct=T.colorSpace===ki?null:ge.getPrimaries(T.colorSpace),ht=T.colorSpace===ki||Ft===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let Vt=0;Vt<6;Vt++)!It&&!B?vt[Vt]=y(T.image[Vt],!0,s.maxCubemapSize):vt[Vt]=B?T.image[Vt].image:T.image[Vt],vt[Vt]=zt(T,vt[Vt]);let pt=vt[0],Ot=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),Ut=E(T.internalFormat,Ot,Dt,T.normalized,T.colorSpace),Kt=T.isVideoTexture!==!0,de=At.__version===void 0||St===!0,Ct=ft.dataReady,te=b(T,pt);j(i.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(Ut=M(T.format===hi,T.type),de)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,pt.width,pt.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,pt.width,pt.height,0,Ot,Dt,null)}else if(It){Kt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ut,pt.width,pt.height);for(let Vt=0;Vt<6;Vt++){ue=vt[Vt].mipmaps;for(let Ae=0;Ae<ue.length;Ae++){let en=ue[Ae];T.format!==wn?Ot!==null?Kt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae,0,0,en.width,en.height,Ot,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae,Ut,en.width,en.height,0,en.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae,0,0,en.width,en.height,Ot,Dt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae,Ut,en.width,en.height,0,Ot,Dt,en.data)}}}else{if(ue=T.mipmaps,Kt&&de){ue.length>0&&te++;let Vt=qt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ut,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(B){Kt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,vt[Vt].width,vt[Vt].height,Ot,Dt,vt[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,vt[Vt].width,vt[Vt].height,0,Ot,Dt,vt[Vt].data);for(let Ae=0;Ae<ue.length;Ae++){let qi=ue[Ae].image[Vt].image;Kt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae+1,0,0,qi.width,qi.height,Ot,Dt,qi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae+1,Ut,qi.width,qi.height,0,Ot,Dt,qi.data)}}else{Kt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ot,Dt,vt[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Ut,Ot,Dt,vt[Vt]);for(let Ae=0;Ae<ue.length;Ae++){let en=ue[Ae];Kt?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae+1,0,0,Ot,Dt,en.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Ae+1,Ut,Ot,Dt,en.image[Vt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),At.__version=ft.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function bt(F,T,K,St,ft,At){let Ft=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),ht=E(K.internalFormat,Ft,ct,K.normalized,K.colorSpace),It=n.get(T),B=n.get(K);if(B.__renderTarget=T,!It.__hasExternalTextures){let vt=Math.max(1,T.width>>At),pt=Math.max(1,T.height>>At);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,At,ht,vt,pt,T.depth,0,Ft,ct,null):e.texImage2D(ft,At,ht,vt,pt,0,Ft,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ft,B.__webglTexture,0,Et(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,ft,B.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(F,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let St=T.depthTexture,ft=St&&St.isDepthTexture?St.type:null,At=M(T.stencilBuffer,ft),Ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(T),At,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(T),At,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,At,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,F)}else{let St=T.textures;for(let ft=0;ft<St.length;ft++){let At=St[ft],Ft=r.convert(At.format,At.colorSpace),ct=r.convert(At.type),ht=E(At.internalFormat,Ft,ct,At.normalized,At.colorSpace);it(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(T),ht,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(F,T,K){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(T.depthTexture);ft.__renderTarget=T;let At=St?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||At.width!==T.width||At.height!==T.height)&&(At.width=T.width,At.height=T.height,T.depthTexture.needsUpdate=!0),St?q(T.depthTexture,0):V(T.depthTexture,0);let Ft=ft.__webglTexture,ct=Et(T),ht=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,It=T.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ni)it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,ht,Ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,It,ht,Ft,0);else if(T.depthTexture.format===hi)it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,ht,Ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,It,ht,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(F){let T=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let St=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",ft)};St.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=St}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let St=0;St<6;St++)mt(T.__webglFramebuffer[St],F,St);else F.texture.mipmaps.length>0?mt(T.__webglFramebuffer[0],F,0):mt(T.__webglFramebuffer,F,0);else if(K){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=i.createRenderbuffer(),Rt(T.__webglDepthbuffer[St],F,!1);else{let ft=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=T.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,At)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Rt(T.__webglDepthbuffer,F,!1);else{let ft=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function D(F,T,K){let St=n.get(F);T!==void 0&&bt(St.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&wt(F)}function Z(F){let T=F.texture,K=n.get(F),St=n.get(T);F.addEventListener("dispose",I),z(F);let ft=F.textures,At=F.isWebGLCubeRenderTarget===!0,Ft=ft.length>1;if(Ft||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=T.version,o.memory.textures++),At){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let ht=0;ht<T.mipmaps.length;ht++)K.__webglFramebuffer[ct][ht]=i.createFramebuffer()}else K.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)K.__webglFramebuffer[ct]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let ct=0,ht=ft.length;ct<ht;ct++){let It=n.get(ft[ct]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&it(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<ft.length;ct++){let ht=ft[ct];K.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let It=r.convert(ht.format,ht.colorSpace),B=r.convert(ht.type),vt=E(ht.internalFormat,It,B,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),pt=Et(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,vt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),j(i.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)bt(K.__webglFramebuffer[ct][ht],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else bt(K.__webglFramebuffer[ct],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);v(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let ct=0,ht=ft.length;ct<ht;ct++){let It=ft[ct],B=n.get(It),vt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(vt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,B.__webglTexture),j(vt,It),bt(K.__webglFramebuffer,F,It,i.COLOR_ATTACHMENT0+ct,vt,0),v(It)&&_(vt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,St.__webglTexture),j(ct,T),T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)bt(K.__webglFramebuffer[ht],F,T,i.COLOR_ATTACHMENT0,ct,ht);else bt(K.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,ct,0);v(T)?_(ct):T.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&wt(F)}function L(F){let T=F.textures;for(let K=0,St=T.length;K<St;K++){let ft=T[K];if(v(ft)&&ft.mipmapsAutoUpdate===!0){let At=S(F),Ft=n.get(ft).__webglTexture;e.bindTexture(At,Ft),_(At),e.unbindTexture()}}}let ut=[];function yt(F){if(F.samples>0){if(it(F)===!1){let T=F.textures,K=F.width,St=F.height,ft=i.COLOR_BUFFER_BIT,At=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(F),ct=T.length>1;if(ct)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let It=0;It<T.length;It++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[It]);let B=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,K,St,0,0,K,St,ft,i.NEAREST),l===!0&&(ut.length=0,ut.push(i.COLOR_ATTACHMENT0+It),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ut.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[It]);let B=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Et(F){return Math.min(s.maxSamples,F.samples)}function it(F){let T=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xt(F){let T=o.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function zt(F,T){let K=F.colorSpace,St=F.format,ft=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==co&&K!==ki&&(ge.getTransfer(K)===be?(St!==wn||ft!==xn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",K)),T}function qt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Q,this.getTextureUnits=ot,this.setTextureUnits=_t,this.setTexture2D=V,this.setTexture2DArray=J,this.setTexture3D=G,this.setTextureCube=q,this.rebindTextures=D,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=it,this.dispose=U}function I2(i,t){function e(n,s=ki){let r,o=ge.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===R0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===z0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===w0)return i.BYTE;if(n===A0)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Je)return i.HALF_FLOAT;if(n===C0)return i.ALPHA;if(n===P0)return i.RGB;if(n===wn)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===yl||n===xl||n===vl||n===ia||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===bl||n===El||n===Tl||n===wl||n===Al||n===Rl||n===zl||n===Cl||n===Pl||n===Ll||n===Il||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===sa||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D2=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new To(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:F2,fragmentShader:D2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new ru,u={},y=e.getContextAttributes(),v=null,_=null,S=[],E=[],M=new gt,b=null,z=null,A=new bn;A.viewport=new De;let R=new bn;R.viewport=new De;let I=[A,R],N=new Kc,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let V=S[rt];return V===void 0&&(V=new fr,S[rt]=V),V.getTargetRaySpace()},this.getControllerGrip=function(rt){let V=S[rt];return V===void 0&&(V=new fr,S[rt]=V),V.getGripSpace()},this.getHand=function(rt){let V=S[rt];return V===void 0&&(V=new fr,S[rt]=V),V.getHandSpace()};function H(rt){let V=E.indexOf(rt.inputSource);if(V===-1)return;let J=S[V];J!==void 0&&(J.update(rt.inputSource,rt.frame,c||o),J.dispatchEvent({type:rt.type,data:rt.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",tt);for(let rt=0;rt<S.length;rt++){let V=E[rt];V!==null&&(E[rt]=null,S[rt].disconnect(V))}C=null,U=null,m.reset();for(let rt in u)delete u[rt];if(t.setRenderTarget(v),p=null,f=null,d=null,s=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),z!==null){let rt=z.camera;rt.fov=z.fov,rt.zoom=z.zoom,rt.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,G=null,q=null;y.depth&&(q=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?hi:Ni,G=y.stencil?Hi:li);let dt={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new qe(f.textureWidth,f.textureHeight,{format:wn,type:xn,depthTexture:new ri(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new qe(p.framebufferWidth,p.framebufferHeight,{format:wn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(rt){for(let V=0;V<rt.removed.length;V++){let J=rt.removed[V],G=E.indexOf(J);G>=0&&(E[G]=null,S[G].disconnect(J))}for(let V=0;V<rt.added.length;V++){let J=rt.added[V],G=E.indexOf(J);if(G===-1){for(let dt=0;dt<S.length;dt++)if(dt>=E.length){E.push(J),G=dt;break}else if(E[dt]===null){E[dt]=J,G=dt;break}if(G===-1)break}let q=S[G];q&&q.connect(J)}}function X(rt,V){V===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(V.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let V=rt.near,J=rt.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(J=m.depthFar)),N.near=R.near=A.near=V,N.far=R.far=A.far=J,(C!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,U=N.far),N.layers.mask=rt.layers.mask|6,A.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let G=rt.parent,q=N.cameras;X(N,G);for(let dt=0;dt<q.length;dt++)X(q[dt],G);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),z===null&&rt.isPerspectiveCamera&&(z={camera:rt,fov:rt.fov,zoom:rt.zoom}),Q(rt,N,G)};function Q(rt,V,J){J===null?rt.matrix.copy(V.matrixWorld):(rt.matrix.copy(J.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(V.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(V.projectionMatrix),rt.projectionMatrixInverse.copy(V.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=ur*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(rt){return u[rt]};let ot=null;function _t(rt,V){if(h=V.getViewerPose(c||o),g=V,h!==null){let J=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let G=!1;J.length!==N.cameras.length&&(N.cameras.length=0,G=!0);for(let $=0;$<J.length;$++){let j=J[$],et=null;if(p!==null)et=p.getViewport(j);else{let Tt=d.getViewSubImage(f,j);et=Tt.viewport,$===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let lt=I[$];lt===void 0&&(lt=new bn,lt.layers.enable($),lt.viewport=new De,I[$]=lt),lt.matrix.fromArray(j.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(j.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(et.x,et.y,et.width,et.height),$===0&&(N.matrix.copy(lt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),G===!0&&N.cameras.push(lt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let $=d.getDepthInformation(J[0]);$&&$.isValid&&$.texture&&m.init($,s.renderState)}if(q&&q.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let $=0;$<J.length;$++){let j=J[$].camera;if(j){let et=u[j];et||(et=new To,u[j]=et);let lt=d.getCameraImage(j);et.sourceTexture=lt}}}}for(let J=0;J<S.length;J++){let G=E[J],q=S[J];G!==null&&q!==void 0&&q.update(G,V,c||o)}ot&&ot(rt,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let kt=new $f;kt.setAnimationLoop(_t),this.setAnimationLoop=function(rt){ot=rt},this.dispose=function(){}}},N2=new ee,rp=new ae;rp.set(-1,0,0,0,1,0,0,0,1);function U2(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,V0(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,v,_){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===je&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===je&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=t.get(u),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rp),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===je&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O2(i,t,e,n){let s={},r={};function o(y,v){let _=v.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,v){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let v=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,M=_.length;E<M;E++){let b=_[E];if(Array.isArray(b))for(let z=0,A=b.length;z<A;z++)h(b[z],E,z,S);else h(b,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,_,S){if(f(y,v,_,S)===!0){let E=y.__offset,M=y.value;if(Array.isArray(M)){let b=0;for(let z=0;z<M.length;z++){let A=M[z],R=x(A,!0);d(A,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function d(y,v,_){typeof y=="number"||typeof y=="boolean"?v[_]=y:y.isMatrix3?(v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-_),_):y.toArray(v,_)}function f(y,v,_,S){let E=y.value,M=v+"_"+_;if(Array.isArray(E)){S[M]===void 0&&(S[M]=[]);let b=S[M],z=!1;for(let A=0;A<E.length;A++)p(E[A],b,A)===!0&&(z=!0);return z}return p(E,S,M)}function p(y,v,_){if(v[_]===void 0)return typeof y=="number"||typeof y=="boolean"?v[_]=y:ArrayBuffer.isView(y)?v[_]=y.slice():v[_]=y.clone(),!0;{let S=v[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let v=y.uniforms,_=0,S=16;for(let M=0,b=v.length;M<b;M++){let z=Array.isArray(v[M])?v[M]:[v[M]];for(let A=0,R=z.length;A<R;A++){let I=z[A],N=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(v[M])||Array.isArray(I.value),U=_;for(let k=0,tt=N.length;k<tt;k++){let X=N[k],Q=x(X,C),ot=_%S,_t=ot%Q.boundary,kt=ot+_t;_+=_t,kt!==0&&S-kt<Q.storage&&(_+=S-kt),k===0&&(U=_),_+=Q.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((_-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let E=_%S;return E>0&&(_+=S-E),y.__size=_,y.__cache={},this}function x(y,v){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:u}}var B2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function H2(){return bi===null&&(bi=new si(B2,16,16,rs,Je),bi.name="DFG_LUT",bi.minFilter=En,bi.magFilter=En,bi.wrapS=xi,bi.wrapT=xi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Xl=class{constructor(t={}){let{canvas:e=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=p,m=new Set([hl,ll,cl]),u=new Set([xn,li,wr,Hi,rl,ol]),y=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,E=null,M=[],b=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,I=null,N=null,C=null,U=null;this._outputColorSpace=an;let H=0,k=0,tt=null,X=-1,Q=null,ot=new De,_t=new De,kt=null,rt=new Mt(0),V=0,J=e.width,G=e.height,q=1,dt=null,Y=null,$=new De(0,0,J,G),j=new De(0,0,J,G),et=!1,lt=new Qi,Tt=new zc,xt=!1,Lt=!1,bt=new ee,Rt=new w,mt=new De,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function Z(){return tt===null?q:1}let L=n;function ut(P,W){return e.getContext(P,W)}let yt,Et,it,Xt,zt,qt,F,T,K,St,ft,At,Ft,ct,ht,It,B,vt,pt,Ot,Dt,Ut,Kt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),L===null){let W="webgl2";if(L=ut(W,P),L===null)throw ut(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(P){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),oe("WebGLRenderer: "+P.message),P}function de(){yt=new Jx(L),yt.init(),Dt=new I2(L,yt),Et=new Hx(L,yt,t,Dt),it=new P2(L,yt),Et.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),N=L.createFramebuffer(),C=L.createFramebuffer(),U=L.createFramebuffer(),Xt=new tv(L),zt=new y2,qt=new L2(L,yt,it,zt,Et,Dt,Xt),F=new jx(A),T=new n1(L),Ut=new Ox(L,T),K=new Kx(L,T,Xt,Ut),St=new nv(L,K,T,Ut,Xt),vt=new ev(L,Et,qt),ht=new kx(zt),ft=new g2(A,F,yt,Et,Ut,ht),At=new U2(A,zt),Ft=new v2,ct=new T2(yt),B=new Ux(A,F,it,St,g,l),It=new C2(A,St,Et),Kt=new O2(L,Xt,Et,it),pt=new Bx(L,yt,Xt),Ot=new Qx(L,yt,Xt),Xt.programs=ft.programs,A.capabilities=Et,A.extensions=yt,A.properties=zt,A.renderLists=Ft,A.shadowMap=It,A.state=it,A.info=Xt}x!==xn&&(z=new sv(x,e.width,e.height,a,s,r));let Ct=new ou(A,L);this.xr=Ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=yt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=yt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(P){P!==void 0&&(q=P,this.setSize(J,G,!1))},this.getSize=function(P){return P.set(J,G)},this.setSize=function(P,W,at=!0){if(Ct.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,G=W,e.width=Math.floor(P*q),e.height=Math.floor(W*q),at===!0&&(e.style.width=P+"px",e.style.height=W+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(J*q,G*q).floor()},this.setDrawingBufferSize=function(P,W,at){J=P,G=W,q=at,e.width=Math.floor(P*at),e.height=Math.floor(W*at),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(x===xn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ot)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,W,at,nt){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,W,at,nt),it.viewport(ot.copy($).multiplyScalar(Z()).round())},this.getScissor=function(P){return P.copy(j)},this.setScissor=function(P,W,at,nt){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,W,at,nt),it.scissor(_t.copy(j).multiplyScalar(Z()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(P){it.setScissorTest(et=P)},this.setOpaqueSort=function(P){dt=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,at=!0){let nt=0;if(P){let st=!1;if(tt!==null){let Ht=tt.texture.format;st=m.has(Ht)}if(st){let Ht=tt.texture.type,Yt=u.has(Ht),Bt=B.getClearColor(),Wt=B.getClearAlpha(),jt=Bt.r,ce=Bt.g,xe=Bt.b;Yt?(y[0]=jt,y[1]=ce,y[2]=xe,y[3]=Wt,L.clearBufferuiv(L.COLOR,0,y)):(v[0]=jt,v[1]=ce,v[2]=xe,v[3]=Wt,L.clearBufferiv(L.COLOR,0,v))}else nt|=L.COLOR_BUFFER_BIT}W&&(nt|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(nt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&L.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),B.dispose(),Ft.dispose(),ct.dispose(),qt.dispose(),zt.dispose(),F.dispose(),St.dispose(),K.dispose(),Ut.dispose(),Kt.dispose(),ft.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Gu),Ct.removeEventListener("sessionend",Wu),ps.stop()};function te(P){P.preventDefault(),uo("WebGLRenderer: Context Lost."),R=!0}function ue(){uo("WebGLRenderer: Context Restored."),R=!1;let P=Xt.autoReset,W=It.enabled,at=It.autoUpdate,nt=It.needsUpdate,st=It.type;de(),Xt.autoReset=P,It.enabled=W,It.autoUpdate=at,It.needsUpdate=nt,It.type=st}function Vt(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ae(P){let W=P.target;W.removeEventListener("dispose",Ae),en(W)}function en(P){qi(P),zt.remove(P)}function qi(P){let W=zt.get(P).programs;W!==void 0&&(W.forEach(function(at){ft.releaseProgram(at)}),P.isShaderMaterial&&ft.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,at,nt,st,Ht){W===null&&(W=wt);let Yt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Bt=Am(P,W,at,nt,st);it.setMaterial(nt,Yt);let Wt=at.index,jt=1;if(nt.wireframe===!0){if(Wt=K.getWireframeAttribute(at),Wt===void 0)return;jt=2}let ce=at.drawRange,xe=at.attributes.position,Zt=ce.start*jt,ve=(ce.start+ce.count)*jt;Ht!==null&&(Zt=Math.max(Zt,Ht.start*jt),ve=Math.min(ve,(Ht.start+Ht.count)*jt)),Wt!==null?(Zt=Math.max(Zt,0),ve=Math.min(ve,Wt.count)):xe!=null&&(Zt=Math.max(Zt,0),ve=Math.min(ve,xe.count));let We=ve-Zt;if(We<0||We===1/0)return;Ut.setup(st,nt,Bt,at,Wt);let Ie,Ce=pt;if(Wt!==null&&(Ie=T.get(Wt),Ce=Ot,Ce.setIndex(Ie)),st.isMesh)nt.wireframe===!0?(it.setLineWidth(nt.wireframeLinewidth*Z()),Ce.setMode(L.LINES)):Ce.setMode(L.TRIANGLES);else if(st.isLine){let dn=nt.linewidth;dn===void 0&&(dn=1),it.setLineWidth(dn*Z()),st.isLineSegments?Ce.setMode(L.LINES):st.isLineLoop?Ce.setMode(L.LINE_LOOP):Ce.setMode(L.LINE_STRIP)}else st.isPoints?Ce.setMode(L.POINTS):st.isSprite&&Ce.setMode(L.TRIANGLES);if(st.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let dn=st._multiDrawStarts,$t=st._multiDrawCounts,Mn=st._multiDrawCount,Ee=Wt?T.get(Wt).bytesPerElement:1,ms=zt.get(nt).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)ms.setValue(L,"_gl_DrawID",fn),Ce.render(dn[fn]/Ee,$t[fn])}else if(st.isInstancedMesh)Ce.renderInstances(Zt,We,st.count);else if(at.isInstancedBufferGeometry){let dn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,$t=Math.min(at.instanceCount,dn);Ce.renderInstances(Zt,We,$t)}else Ce.render(Zt,We)};function Vu(P,W,at,nt){I!==null&&P.isNodeMaterial&&I.setObject(nt,P),xt===!0&&ht.setState(P,at,!1),P.transparent===!0&&P.side===Te&&P.forceSinglePass===!1?(P.side=je,P.needsUpdate=!0,Xr(P,W,nt),P.side=ss,P.needsUpdate=!0,Xr(P,W,nt),P.side=Te):Xr(P,W,nt)}this.compile=function(P,W,at=null){at===null&&(at=P),I!==null&&I.renderStart(P,W,at),E=ct.get(at),E.init(W),b.push(E),at.traverseVisible(function(st){st.isLight&&st.layers.test(W.layers)&&(E.pushLight(st),st.castShadow&&E.pushShadow(st))}),P!==at&&P.traverseVisible(function(st){st.isLight&&st.layers.test(W.layers)&&(E.pushLight(st),st.castShadow&&E.pushShadow(st))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Lt=this.localClippingEnabled,xt=ht.init(this.clippingPlanes,Lt),xt===!0&&ht.setGlobalState(this.clippingPlanes,W),I!==null&&It.render(E.state.shadowsArray,at,W);let nt=new Set;return P.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Ht=st.material;if(Ht)if(Array.isArray(Ht))for(let Yt=0;Yt<Ht.length;Yt++){let Bt=Ht[Yt];Vu(Bt,at,W,st),nt.add(Bt)}else Vu(Ht,at,W,st),nt.add(Ht)}),E=b.pop(),I!==null&&I.renderEnd(),nt},this.compileAsync=function(P,W,at=null){let nt=this.compile(P,W,at);return new Promise(st=>{function Ht(){if(nt.forEach(function(Yt){let Wt=zt.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&nt.delete(Yt)}),nt.size===0){st(P);return}setTimeout(Ht,10)}yt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Fh=null;function Tm(P){Fh&&Fh(P)}function Gu(){ps.stop()}function Wu(){ps.start()}let ps=new $f;ps.setAnimationLoop(Tm),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(P){Fh=P,Ct.setAnimationLoop(P),P===null?ps.stop():ps.start()},Ct.addEventListener("sessionstart",Gu),Ct.addEventListener("sessionend",Wu),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(P,W);let at=Ct.enabled===!0&&Ct.isPresenting===!0,nt=z!==null&&(tt===null||at)&&z.begin(A,tt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(W),W=Ct.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,W,tt),E=ct.get(P,b.length),E.init(W),E.state.textureUnits=qt.getTextureUnits(),b.push(E),bt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Tt.setFromArrayCamera(W):lt.setFromProjectionMatrix(bt,Nn,W.reversedDepth),Lt=this.localClippingEnabled,xt=ht.init(this.clippingPlanes,Lt),S=Ft.get(P,M.length),S.init(),M.push(S),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Yt=A.xr.getDepthSensingMesh();Yt!==null&&Dh(Yt,W,-1/0,A.sortObjects)}Dh(P,W,0,A.sortObjects),S.finish(),I!==null&&I.updateLights(E.state.lightsArray),A.sortObjects===!0&&S.sort(dt,Y),D=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,D&&B.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),xt===!0&&ht.beginShadows();let st=E.state.shadowsArray;if(It.render(st,P,W),xt===!0&&ht.endShadows(),(nt&&z.hasRenderPass())===!1){let Yt=S.opaque,Bt=S.transmissive;if(E.setupLights(),W.isArrayCamera){let Wt=W.cameras;if(Bt.length>0)for(let jt=0,ce=Wt.length;jt<ce;jt++){let xe=Wt[jt];qu(Yt,Bt,P,xe)}D&&B.render(P);for(let jt=0,ce=Wt.length;jt<ce;jt++){let xe=Wt[jt];Xu(S,P,xe,xe.viewport)}}else Bt.length>0&&qu(Yt,Bt,P,W),D&&B.render(P),Xu(S,P,W)}tt!==null&&k===0&&(qt.updateMultisampleRenderTarget(tt),qt.updateRenderTargetMipmap(tt)),nt&&z.end(A),P.isScene===!0&&P.onAfterRender(A,P,W),Ut.resetDefaultState(),X=-1,Q=null,b.pop(),b.length>0?(E=b[b.length-1],qt.setTextureUnits(E.state.textureUnits),xt===!0&&ht.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,I!==null&&I.renderEnd()};function Dh(P,W,at,nt){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let Yt=W.isArrayCamera?Tt:lt;if(!P.frustumCulled||P.intersectsFrustum(Yt)){nt&&mt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(bt);let Bt=St.update(P),Wt=P.material;Wt.visible&&S.push(P,Bt,Wt,at,mt.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let Yt=W.isArrayCamera?Tt:lt;if(!P.frustumCulled||P.intersectsFrustum(Yt)){let Bt=St.update(P),Wt=P.material;if(nt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),mt.copy(P.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),mt.copy(Bt.boundingSphere.center)),mt.applyMatrix4(P.matrixWorld).applyMatrix4(bt)),Array.isArray(Wt)){let jt=Bt.groups;for(let ce=0,xe=jt.length;ce<xe;ce++){let Zt=jt[ce],ve=Wt[Zt.materialIndex];ve&&ve.visible&&S.push(P,Bt,ve,at,mt.z,Zt,W)}}else Wt.visible&&S.push(P,Bt,Wt,at,mt.z,null,W)}}}let Ht=P.children;for(let Yt=0,Bt=Ht.length;Yt<Bt;Yt++)Dh(Ht[Yt],W,at,nt)}function Xu(P,W,at,nt){let{opaque:st,transmissive:Ht,transparent:Yt}=P;E.setupLightsView(at),xt===!0&&ht.setGlobalState(A.clippingPlanes,at),nt&&it.viewport(ot.copy(nt)),st.length>0&&Ua(st,W,at),Ht.length>0&&Ua(Ht,W,at),Yt.length>0&&Ua(Yt,W,at),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function qu(P,W,at,nt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[nt.id]===void 0){let Zt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[nt.id]=new qe(1,1,{generateMipmaps:!0,type:Zt?Je:xn,minFilter:ci,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ht=E.state.transmissionRenderTarget[nt.id],Yt=nt.viewport||ot;Ht.setSize(Yt.z*A.transmissionResolutionScale,Yt.w*A.transmissionResolutionScale);let Bt=A.getRenderTarget(),Wt=A.getActiveCubeFace(),jt=A.getActiveMipmapLevel();A.setRenderTarget(Ht),A.getClearColor(rt),V=A.getClearAlpha(),V<1&&A.setClearColor(16777215,.5),A.clear(),D&&B.render(at);let ce=A.toneMapping;A.toneMapping=kn;let xe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),E.setupLightsView(nt),xt===!0&&ht.setGlobalState(A.clippingPlanes,nt),Ua(P,at,nt),qt.updateMultisampleRenderTarget(Ht),qt.updateRenderTargetMipmap(Ht),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ve=0,We=W.length;ve<We;ve++){let Ie=W[ve],{object:Ce,geometry:dn,material:$t,group:Mn}=Ie;if($t.side===Te&&Ce.layers.test(nt.layers)){let Ee=$t.side;$t.side=je,$t.needsUpdate=!0,Yu(Ce,at,nt,dn,$t,Mn),$t.side=Ee,$t.needsUpdate=!0,Zt=!0}}Zt===!0&&(qt.updateMultisampleRenderTarget(Ht),qt.updateRenderTargetMipmap(Ht))}A.setRenderTarget(Bt,Wt,jt),A.setClearColor(rt,V),xe!==void 0&&(nt.viewport=xe),A.toneMapping=ce}function Ua(P,W,at){let nt=W.isScene===!0?W.overrideMaterial:null;for(let st=0,Ht=P.length;st<Ht;st++){let Yt=P[st],{object:Bt,geometry:Wt,group:jt}=Yt,ce=Yt.material;ce.allowOverride===!0&&nt!==null&&(ce=nt),Bt.layers.test(at.layers)&&Yu(Bt,W,at,Wt,ce,jt)}}function Yu(P,W,at,nt,st,Ht){I!==null&&st.isNodeMaterial&&I.setObject(P,st),P.onBeforeRender(A,W,at,nt,st,Ht),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),st.onBeforeRender(A,W,at,nt,P,Ht),st.transparent===!0&&st.side===Te&&st.forceSinglePass===!1?(st.side=je,st.needsUpdate=!0,A.renderBufferDirect(at,W,nt,st,P,Ht),st.side=ss,st.needsUpdate=!0,A.renderBufferDirect(at,W,nt,st,P,Ht),st.side=Te):A.renderBufferDirect(at,W,nt,st,P,Ht),P.onAfterRender(A,W,at,nt,st,Ht)}function Zu(P){let W=0;for(let at of P)at.texture!==null&&W++;return W}function Xr(P,W,at){W.isScene!==!0&&(W=wt);let nt=zt.get(P),st=E.state.lights,Ht=E.state.shadowsArray,Yt=st.state.version,Bt=ft.getParameters(P,st.state,Ht,W,at,E.state.lightProbeGridArray),Wt=ft.getProgramCacheKey(Bt),jt=nt.programs;nt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,nt.fog=W.fog;let ce=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;nt.envMap=F.get(P.envMap||nt.environment,ce),nt.envMapRotation=nt.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",Ae),jt=new Map,nt.programs=jt,nt.programVariants=new Map);let xe=jt.get(Wt);if(xe!==void 0){if(nt.currentProgram===xe&&nt.lightsStateVersion===Yt)return ju(P,Bt),xe}else Bt.uniforms=ft.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,at,Bt),P.onBeforeCompile(Bt,A),xe=ft.acquireProgram(Bt,Wt),jt.set(Wt,xe),nt.uniforms=Bt.uniforms;let Zt=nt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Zt.clippingPlanes=ht.uniform),ju(P,Bt),nt.needsLights=zm(P),nt.lightsStateVersion=Yt,nt.needsLights&&(Zt.ambientLightColor.value=st.state.ambient,Zt.lightProbe.value=st.state.probe,Zt.sunLights.value=st.state.sun,Zt.sunLightShadows.value=st.state.sunShadow,Zt.directionalLights.value=st.state.directional,Zt.directionalLightShadows.value=st.state.directionalShadow,Zt.spotLights.value=st.state.spot,Zt.spotLightShadows.value=st.state.spotShadow,Zt.rectAreaLights.value=st.state.rectArea,Zt.ltc_1.value=st.state.rectAreaLTC1,Zt.ltc_2.value=st.state.rectAreaLTC2,Zt.pointLights.value=st.state.point,Zt.pointLightShadows.value=st.state.pointShadow,Zt.hemisphereLights.value=st.state.hemi,Zt.sunShadowMatrix.value=st.state.sunShadowMatrix,Zt.sunShadowCascade.value=st.state.sunShadowCascade,Zt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Zt.spotLightMatrix.value=st.state.spotLightMatrix,Zt.spotLightMap.value=st.state.spotLightMap,Zt.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=Zu(E.state.lightProbeGridArray),nt.currentProgram=xe,nt.uniformsList=null,xe}function wm(P,W,at,nt,st){let Ht=zt.get(P),Yt=Ht.currentProgram.id+","+nt+","+st,Bt=Ht.programVariants.get(Yt);return Bt===void 0?(Bt=Xr(P,W,at),Ht.programVariants.set(Yt,Bt)):(Ht.currentProgram=Bt,Ht.uniformsList=null,Ht.outputColorSpace=nt,Ht.toneMapping=st),Bt}function $u(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Ar.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function ju(P,W){let at=zt.get(P);at.outputColorSpace=W.outputColorSpace,at.batching=W.batching,at.batchingColor=W.batchingColor,at.instancing=W.instancing,at.instancingColor=W.instancingColor,at.instancingMorph=W.instancingMorph,at.skinning=W.skinning,at.morphTargets=W.morphTargets,at.morphNormals=W.morphNormals,at.morphColors=W.morphColors,at.morphTargetsCount=W.morphTargetsCount,at.numClippingPlanes=W.numClippingPlanes,at.numIntersection=W.numClipIntersection,at.vertexAlphas=W.vertexAlphas,at.vertexTangents=W.vertexTangents,at.toneMapping=W.toneMapping}function Am(P,W,at,nt,st){W.isScene!==!0&&(W=wt),qt.resetTextureUnits();let Ht=W.fog,Yt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?W.environment:null,Bt=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ge.workingColorSpace,Wt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,jt=F.get(nt.envMap||Yt,Wt),ce=nt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,xe=!!at.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Zt=!!at.morphAttributes.position,ve=!!at.morphAttributes.normal,We=!!at.morphAttributes.color,Ie=kn;nt.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Ce=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,dn=Ce!==void 0?Ce.length:0,$t=zt.get(nt),Mn=E.state.lights;if(xt===!0&&(Lt===!0||P!==Q)){let Oe=P===Q&&nt.id===X;ht.setState(nt,P,Oe)}let Ee=!1,ms=!1;nt.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==Mn.state.version||st.isBatchedMesh&&$t.batching===!1||!st.isBatchedMesh&&$t.batching===!0||st.isBatchedMesh&&$t.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&$t.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&$t.instancing===!1||!st.isInstancedMesh&&$t.instancing===!0||st.isSkinnedMesh&&$t.skinning===!1||!st.isSkinnedMesh&&$t.skinning===!0||st.isInstancedMesh&&$t.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&$t.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&$t.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&$t.instancingMorph===!1&&st.morphTexture!==null||$t.envMap!==jt||nt.fog===!0&&$t.fog!==Ht||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ht.numPlanes||$t.numIntersection!==ht.numIntersection)||$t.vertexAlphas!==ce||$t.vertexTangents!==xe||$t.morphTargets!==Zt||$t.morphNormals!==ve||$t.morphColors!==We||$t.morphTargetsCount!==dn||$t.numLightProbeGrids!==Zu(E.state.lightProbeGridArray)?Ee=!0:($t.outputColorSpace!==Bt||$t.toneMapping!==Ie)&&(ms=!0):(Ee=!0,$t.__version=nt.version);let fn=$t.currentProgram;(Ee===!0||ms===!0)&&(fn=ms===!0?wm(nt,W,st,Bt,Ie):Xr(nt,W,st),I&&nt.isNodeMaterial&&I.onUpdateProgram(nt,fn,$t));let Oa=!1,Yi=!1,gs=!1,Se=fn.getUniforms(),on=$t.uniforms;if(it.useProgram(fn.program)&&(Oa=!0,Yi=!0,gs=!0),nt.id!==X&&(X=nt.id,Yi=!0),Oa||Q!==P){it.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Se.setValue(L,"projectionMatrix",P.projectionMatrix),Se.setValue(L,"viewMatrix",P.matrixWorldInverse);let nn=Se.map.cameraPosition;nn!==void 0&&nn.setValue(L,Rt.setFromMatrixPosition(P.matrixWorld)),Et.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Se.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),Q!==P&&(Q=P,Yi=!0,gs=!0)}if($t.needsLights&&(Mn.state.sunShadowMap.length>0&&Se.setValue(L,"sunShadowMap",Mn.state.sunShadowMap,qt),Mn.state.directionalShadowMap.length>0&&Se.setValue(L,"directionalShadowMap",Mn.state.directionalShadowMap,qt),Mn.state.spotShadowMap.length>0&&Se.setValue(L,"spotShadowMap",Mn.state.spotShadowMap,qt),Mn.state.pointShadowMap.length>0&&Se.setValue(L,"pointShadowMap",Mn.state.pointShadowMap,qt)),st.isSkinnedMesh){Se.setOptional(L,st,"bindMatrix"),Se.setOptional(L,st,"bindMatrixInverse");let Oe=st.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Se.setValue(L,"boneTexture",Oe.boneTexture,qt))}st.isBatchedMesh&&(Se.setOptional(L,st,"batchingTexture"),Se.setValue(L,"batchingTexture",st._matricesTexture,qt),Se.setOptional(L,st,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",st._indirectTexture,qt),Se.setOptional(L,st,"batchingColorTexture"),st._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",st._colorsTexture,qt));let Qn=at.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&vt.update(st,at,fn),(Yi||$t.receiveShadow!==st.receiveShadow)&&($t.receiveShadow=st.receiveShadow,Se.setValue(L,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&W.environment!==null&&(on.envMapIntensity.value=W.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=H2()),Yi){if(Se.setValue(L,"toneMappingExposure",A.toneMappingExposure),$t.needsLights&&Rm(on,gs),Ht&&nt.fog===!0&&At.refreshFogUniforms(on,Ht),At.refreshMaterialUniforms(on,nt,q,G,E.state.transmissionRenderTarget[P.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Oe=_,nn=0;for(let Ri of E.state.lightProbeGridArray)Ri.texture!==null&&(Oe.textures[nn]=Ri.texture,Oe.min[nn]=Ri.boundingBox.min,Oe.max[nn]=Ri.boundingBox.max,Oe.resolution[nn]=Ri.resolution,nn++);for(let Ri in Oe)Oe[Ri].length=nn;on.probesSH.value=Oe.textures,on.probesMin.value=Oe.min,on.probesMax.value=Oe.max,on.probesResolution.value=Oe.resolution}Ar.upload(L,$u($t),on,qt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ar.upload(L,$u($t),on,qt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Se.setValue(L,"center",st.center),Se.setValue(L,"modelViewMatrix",st.modelViewMatrix),Se.setValue(L,"normalMatrix",st.normalMatrix),Se.setValue(L,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let Oe=nt.uniformsGroups;for(let nn=0,Ri=Oe.length;nn<Ri;nn++){let Ku=Oe[nn];Kt.update(Ku,fn),Kt.bind(Ku,fn)}}return fn}function Rm(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function zm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(P,W,at){let nt=zt.get(P);nt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),zt.get(P.texture).__webglTexture=W,zt.get(P.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:at,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let at=zt.get(P);at.__webglFramebuffer=W,at.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,at=0){tt=P,H=W,k=at;let nt=null,st=!1,Ht=!1;if(P){let Bt=zt.get(P);if(Bt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(L.FRAMEBUFFER,Bt.__webglFramebuffer),ot.copy(P.viewport),_t.copy(P.scissor),kt=P.scissorTest,it.viewport(ot),it.scissor(_t),it.setScissorTest(kt),X=-1;return}else if(Bt.__webglFramebuffer===void 0)qt.setupRenderTarget(P);else if(Bt.__hasExternalTextures)qt.rebindTextures(P,zt.get(P.texture).__webglTexture,zt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ce=P.depthTexture;if(Bt.__boundDepthTexture!==ce){if(ce!==null&&zt.has(ce)&&(P.width!==ce.image.width||P.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(P)}}let Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ht=!0);let jt=zt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(jt[W])?nt=jt[W][at]:nt=jt[W],st=!0):P.samples>0&&qt.useMultisampledRTT(P)===!1?nt=zt.get(P).__webglMultisampledFramebuffer:Array.isArray(jt)?nt=jt[at]:nt=jt,ot.copy(P.viewport),_t.copy(P.scissor),kt=P.scissorTest}else ot.copy($).multiplyScalar(q).floor(),_t.copy(j).multiplyScalar(q).floor(),kt=et;if(at!==0&&(nt=N),it.bindFramebuffer(L.FRAMEBUFFER,nt)&&it.drawBuffers(P,nt),it.viewport(ot),it.scissor(_t),it.setScissorTest(kt),st){let Bt=zt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,at)}else if(Ht){let Bt=W;for(let Wt=0;Wt<P.textures.length;Wt++){let jt=zt.get(P.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,jt.__webglTexture,at,Bt)}}else if(P!==null&&at!==0){let Bt=zt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bt.__webglTexture,at)}X=-1};function Ju(P){let W=zt.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Et.textureFormatReadable(P.format),W.__typeReadable=Et.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,at,nt,st,Ht,Yt,Bt=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){it.bindFramebuffer(L.FRAMEBUFFER,Wt);try{let jt=P.textures[Bt],ce=jt.format,xe=jt.type;P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Bt);let Zt=Ju(jt);if(Zt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-nt&&at>=0&&at<=P.height-st&&L.readPixels(W,at,nt,st,Dt.convert(ce),Dt.convert(xe),Ht)}finally{let jt=tt!==null?zt.get(tt).__webglFramebuffer:null;it.bindFramebuffer(L.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,W,at,nt,st,Ht,Yt,Bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(W>=0&&W<=P.width-nt&&at>=0&&at<=P.height-st){it.bindFramebuffer(L.FRAMEBUFFER,Wt);let jt=P.textures[Bt],ce=jt.format,xe=jt.type;P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Bt);let Zt=Ju(jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ve),L.bufferData(L.PIXEL_PACK_BUFFER,Ht.byteLength,L.STREAM_READ),L.readPixels(W,at,nt,st,Dt.convert(ce),Dt.convert(xe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let We=tt!==null?zt.get(tt).__webglFramebuffer:null;it.bindFramebuffer(L.FRAMEBUFFER,We);let Ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xf(L,Ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ht),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ve),L.deleteSync(Ie),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,at=0){let nt=Math.pow(2,-at),st=Math.floor(P.image.width*nt),Ht=Math.floor(P.image.height*nt),Yt=W!==null?W.x:0,Bt=W!==null?W.y:0;qt.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,at,0,0,Yt,Bt,st,Ht),it.unbindTexture()},this.copyTextureToTexture=function(P,W,at=null,nt=null,st=0,Ht=0){let Yt,Bt,Wt,jt,ce,xe,Zt,ve,We,Ie=P.isCompressedTexture?P.mipmaps[Ht]:P.image;if(at!==null)Yt=at.max.x-at.min.x,Bt=at.max.y-at.min.y,Wt=at.isBox3?at.max.z-at.min.z:1,jt=at.min.x,ce=at.min.y,xe=at.isBox3?at.min.z:0;else{let Se=Math.pow(2,-st);Yt=Math.floor(Ie.width*Se),Bt=Math.floor(Ie.height*Se),P.isDataArrayTexture?Wt=Ie.depth:P.isData3DTexture?Wt=Math.floor(Ie.depth*Se):Wt=1,jt=0,ce=0,xe=0}nt!==null?(Zt=nt.x,ve=nt.y,We=nt.z):(Zt=0,ve=0,We=0);let Ce=Dt.convert(W.format),dn=Dt.convert(W.type),$t;W.isData3DTexture?(qt.setTexture3D(W,0),$t=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qt.setTexture2DArray(W,0),$t=L.TEXTURE_2D_ARRAY):(qt.setTexture2D(W,0),$t=L.TEXTURE_2D),it.activeTexture(L.TEXTURE0),it.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),it.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),it.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let Mn=it.getParameter(L.UNPACK_ROW_LENGTH),Ee=it.getParameter(L.UNPACK_IMAGE_HEIGHT),ms=it.getParameter(L.UNPACK_SKIP_PIXELS),fn=it.getParameter(L.UNPACK_SKIP_ROWS),Oa=it.getParameter(L.UNPACK_SKIP_IMAGES);it.pixelStorei(L.UNPACK_ROW_LENGTH,Ie.width),it.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ie.height),it.pixelStorei(L.UNPACK_SKIP_PIXELS,jt),it.pixelStorei(L.UNPACK_SKIP_ROWS,ce),it.pixelStorei(L.UNPACK_SKIP_IMAGES,xe);let Yi=P.isDataArrayTexture||P.isData3DTexture,gs=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Se=zt.get(P),on=zt.get(W),Qn=zt.get(Se.__renderTarget),Oe=zt.get(on.__renderTarget);it.bindFramebuffer(L.READ_FRAMEBUFFER,Qn.__webglFramebuffer),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let nn=0;nn<Wt;nn++)Yi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(P).__webglTexture,st,xe+nn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(W).__webglTexture,Ht,We+nn)),L.blitFramebuffer(jt,ce,jt+Yt,ce+Bt,Zt,ve,Zt+Yt,ve+Bt,L.DEPTH_BUFFER_BIT,L.NEAREST);it.bindFramebuffer(L.READ_FRAMEBUFFER,null),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(st!==0||P.isRenderTargetTexture||zt.has(P)){let Se=zt.get(P),on=zt.get(W);it.bindFramebuffer(L.READ_FRAMEBUFFER,C),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,U);for(let Qn=0;Qn<Wt;Qn++)Yi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.__webglTexture,st,xe+Qn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,st),gs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,Ht,We+Qn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,Ht),st!==0?L.blitFramebuffer(jt,ce,jt+Yt,ce+Bt,Zt,ve,Zt+Yt,ve+Bt,L.COLOR_BUFFER_BIT,L.NEAREST):gs?L.copyTexSubImage3D($t,Ht,Zt,ve,We+Qn,jt,ce,Yt,Bt):L.copyTexSubImage2D($t,Ht,Zt,ve,jt,ce,Yt,Bt);it.bindFramebuffer(L.READ_FRAMEBUFFER,null),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gs?P.isDataTexture||P.isData3DTexture?L.texSubImage3D($t,Ht,Zt,ve,We,Yt,Bt,Wt,Ce,dn,Ie.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D($t,Ht,Zt,ve,We,Yt,Bt,Wt,Ce,Ie.data):L.texSubImage3D($t,Ht,Zt,ve,We,Yt,Bt,Wt,Ce,dn,Ie):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ht,Zt,ve,Yt,Bt,Ce,dn,Ie.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ht,Zt,ve,Ie.width,Ie.height,Ce,Ie.data):L.texSubImage2D(L.TEXTURE_2D,Ht,Zt,ve,Yt,Bt,Ce,dn,Ie);it.pixelStorei(L.UNPACK_ROW_LENGTH,Mn),it.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee),it.pixelStorei(L.UNPACK_SKIP_PIXELS,ms),it.pixelStorei(L.UNPACK_SKIP_ROWS,fn),it.pixelStorei(L.UNPACK_SKIP_IMAGES,Oa),Ht===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&L.generateMipmap($t),it.unbindTexture()},this.initRenderTarget=function(P){zt.get(P).__webglFramebuffer===void 0&&qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?qt.setTextureCube(P,0):P.isData3DTexture?qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?qt.setTexture2DArray(P,0):qt.setTexture2D(P,0),it.unbindTexture()},this.resetState=function(){H=0,k=0,tt=null,it.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},k2=new ws(-1,1,1,-1,0,1),au=class extends re{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}},V2=new au,os=class{constructor(t){this._mesh=new Qt(V2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,k2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zl=class extends Ln{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gn.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new os(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ha=class extends Ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$l=class extends Ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var jl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zl(Cr),this.copyPass.material.blending=rn,this.timer=new As}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ha!==void 0&&(o instanceof ha?n=!0:o instanceof $l&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jl=class extends Ln{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var ua={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ee},cameraProjectionMatrixInverse:{value:new ee},cameraWorldMatrix:{value:new ee},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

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
		}`},da={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Kl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function op(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=G2(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new w(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new si(s,t,t);return r.wrapS=Un,r.wrapT=Un,r.needsUpdate=!0,r}function G2(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var fa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:cu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraProjectionMatrixInverse:{value:new ee},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function cu(i,t,e){let n=W2(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function W2(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new w(Math.cos(r),Math.sin(r),o))}return n}var Ql=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,f=l-d,p=c-d,g=t-f,x=e-p,m,u;g>x?(m=1,u=0):(m=0,u=1);let y=g-m+h,v=x-u+h,_=g-1+2*h,S=x-1+2*h,E=l&255,M=c&255,b=this.perm[E+this.perm[M]]%12,z=this.perm[E+m+this.perm[M+u]]%12,A=this.perm[E+1+this.perm[M+1]]%12,R=.5-g*g-x*x;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[b],g,x));let I=.5-y*y-v*v;I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[z],y,v));let N=.5-_*_-S*S;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[A],_,S)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),f=Math.floor(n+c),p=1/6,g=(h+d+f)*p,x=h-g,m=d-g,u=f-g,y=t-x,v=e-m,_=n-u,S,E,M,b,z,A;y>=v?v>=_?(S=1,E=0,M=0,b=1,z=1,A=0):y>=_?(S=1,E=0,M=0,b=1,z=0,A=1):(S=0,E=0,M=1,b=1,z=0,A=1):v<_?(S=0,E=0,M=1,b=0,z=1,A=1):y<_?(S=0,E=1,M=0,b=0,z=1,A=1):(S=0,E=1,M=0,b=1,z=1,A=0);let R=y-S+p,I=v-E+p,N=_-M+p,C=y-b+2*p,U=v-z+2*p,H=_-A+2*p,k=y-1+3*p,tt=v-1+3*p,X=_-1+3*p,Q=h&255,ot=d&255,_t=f&255,kt=this.perm[Q+this.perm[ot+this.perm[_t]]]%12,rt=this.perm[Q+S+this.perm[ot+E+this.perm[_t+M]]]%12,V=this.perm[Q+b+this.perm[ot+z+this.perm[_t+A]]]%12,J=this.perm[Q+1+this.perm[ot+1+this.perm[_t+1]]]%12,G=.6-y*y-v*v-_*_;G<0?s=0:(G*=G,s=G*G*this._dot3(this.grad3[kt],y,v,_));let q=.6-R*R-I*I-N*N;q<0?r=0:(q*=q,r=q*q*this._dot3(this.grad3[rt],R,I,N));let dt=.6-C*C-U*U-H*H;dt<0?o=0:(dt*=dt,o=dt*dt*this._dot3(this.grad3[V],C,U,H));let Y=.6-k*k-tt*tt-X*X;return Y<0?a=0:(Y*=Y,a=Y*Y*this._dot3(this.grad3[J],k,tt,X)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,f,p,g,x=(t+e+n+s)*l,m=Math.floor(t+x),u=Math.floor(e+x),y=Math.floor(n+x),v=Math.floor(s+x),_=(m+u+y+v)*c,S=m-_,E=u-_,M=y-_,b=v-_,z=t-S,A=e-E,R=n-M,I=s-b,N=z>A?32:0,C=z>R?16:0,U=A>R?8:0,H=z>I?4:0,k=A>I?2:0,tt=R>I?1:0,X=N+C+U+H+k+tt,Q=o[X][0]>=3?1:0,ot=o[X][1]>=3?1:0,_t=o[X][2]>=3?1:0,kt=o[X][3]>=3?1:0,rt=o[X][0]>=2?1:0,V=o[X][1]>=2?1:0,J=o[X][2]>=2?1:0,G=o[X][3]>=2?1:0,q=o[X][0]>=1?1:0,dt=o[X][1]>=1?1:0,Y=o[X][2]>=1?1:0,$=o[X][3]>=1?1:0,j=z-Q+c,et=A-ot+c,lt=R-_t+c,Tt=I-kt+c,xt=z-rt+2*c,Lt=A-V+2*c,bt=R-J+2*c,Rt=I-G+2*c,mt=z-q+3*c,wt=A-dt+3*c,D=R-Y+3*c,Z=I-$+3*c,L=z-1+4*c,ut=A-1+4*c,yt=R-1+4*c,Et=I-1+4*c,it=m&255,Xt=u&255,zt=y&255,qt=v&255,F=a[it+a[Xt+a[zt+a[qt]]]]%32,T=a[it+Q+a[Xt+ot+a[zt+_t+a[qt+kt]]]]%32,K=a[it+rt+a[Xt+V+a[zt+J+a[qt+G]]]]%32,St=a[it+q+a[Xt+dt+a[zt+Y+a[qt+$]]]]%32,ft=a[it+1+a[Xt+1+a[zt+1+a[qt+1]]]]%32,At=.6-z*z-A*A-R*R-I*I;At<0?h=0:(At*=At,h=At*At*this._dot4(r[F],z,A,R,I));let Ft=.6-j*j-et*et-lt*lt-Tt*Tt;Ft<0?d=0:(Ft*=Ft,d=Ft*Ft*this._dot4(r[T],j,et,lt,Tt));let ct=.6-xt*xt-Lt*Lt-bt*bt-Rt*Rt;ct<0?f=0:(ct*=ct,f=ct*ct*this._dot4(r[K],xt,Lt,bt,Rt));let ht=.6-mt*mt-wt*wt-D*D-Z*Z;ht<0?p=0:(ht*=ht,p=ht*ht*this._dot4(r[St],mt,wt,D,Z));let It=.6-L*L-ut*ut-yt*yt-Et*Et;return It<0?g=0:(It*=It,g=It*It*this._dot4(r[ft],L,ut,yt,Et)),27*(h+d+f+p+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var pa=class i extends Ln{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=op(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new qe(this.width,this.height,{type:Je,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new He({defines:Object.assign({},ua.defines),uniforms:Gn.clone(ua.uniforms),vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader,blending:rn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Oo,this.normalMaterial.blending=rn,this.pdMaterial=new He({defines:Object.assign({},fa.defines),uniforms:Gn.clone(fa.uniforms),vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new He({defines:Object.assign({},da.defines),uniforms:Gn.clone(da.uniforms),vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,blending:rn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new He({uniforms:Gn.clone(Cr.uniforms),vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Xo,blendDst:zs,blendEquation:Hn,blendSrcAlpha:Wo,blendDstAlpha:zs,blendEquationAlpha:Hn}),this.blendMaterial=new He({uniforms:Gn.clone(Kl.uniforms),vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:tl,blendSrc:Xo,blendDst:zs,blendEquation:Hn,blendSrcAlpha:Wo,blendDstAlpha:zs,blendEquationAlpha:Hn}),this._fsQuad=new os(null),this._originalClearColor=new Mt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ri;s.format=hi,s.type=Hi,this.normalRenderTarget=new qe(this.width,this.height,{minFilter:Ge,magFilter:Ge,type:Je,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=cu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=rn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=rn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=rn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=rn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=rn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Ql,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new si(s,t,t,wn,xn);return r.wrapS=Un,r.wrapT=Un,r.needsUpdate=!0,r}};pa.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var th=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gn.clone(ma.uniforms),this.material=new br({name:ma.name,uniforms:this.uniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader}),this._fsQuad=new os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lu=class extends pa{_overrideVisibility(){super._overrideVisibility();let t=this._visibilityCache;this.scene.traverse(e=>{e.userData.noAO&&e.visible&&(e.visible=!1,t.push(e))})}},eh=class{constructor(t,e,n,{quality:s="high"}={}){this.renderer=t,this.scene=e,this.camera=n,this.quality=s,t.outputColorSpace=an,t.toneMapping=Cs,t.shadowMap.enabled=!0,t.shadowMap.type=Rs,this.composer=null,this.ao=null,this._size=new gt,this.setQuality(s)}setQuality(t){if(this.quality=t,t==="high"&&!this.composer)try{this._build()}catch(e){console.warn("post-processing unavailable",e),this.composer=null,this.quality="low"}}_build(){let t=this.renderer,e=t.getDrawingBufferSize(this._size),n=new qe(e.x,e.y,{type:Je,samples:4}),s=new jl(t,n);s.setPixelRatio(1),s.setSize(e.x,e.y),s.addPass(new Jl(this.scene,this.camera));let r=new lu(this.scene,this.camera,e.x,e.y);r.blendIntensity=.9,r.updateGtaoMaterial({radius:.34,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:12,distanceFallOff:1,screenSpaceRadius:!1}),r.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:2,rings:2,samples:12}),s.addPass(r),s.addPass(new th),this.composer=s,this.ao=r}resize(){if(!this.composer)return;let t=this.renderer.getDrawingBufferSize(this._size);this.composer.setSize(t.x,t.y)}render(){this.quality==="high"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}};function ap(i,t,e,{hide:n=[],near:s=.2,far:r=6e3,size:o=256,passes:a=2}={}){let l=n.map(m=>m.visible);n.forEach(m=>{m.visible=!1});let c=t.environment,h=t.fog;t.fog=null;let d=new Is(o,{type:Je,generateMipmaps:!1}),f=new is(s,r,d);f.position.copy(e);let p=new Rr(i),g=i.toneMapping;i.toneMapping=kn;let x=null;for(let m=0;m<a;m++){f.update(i,t);let u=p.fromCubemap(d.texture).texture;x&&x.dispose(),x=u,t.environment=x}return i.toneMapping=g,t.environment=c,t.fog=h,n.forEach((m,u)=>{m.visible=l[u]}),d.dispose(),p.dispose(),x}var Nt=(i,t,e)=>i<t?t:i>e?e:i;var hu=i=>i*i*(3-2*i),In=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Pr=(i,t)=>1-Math.exp(-i/Math.max(1e-4,t));function Fs(){return typeof window>"u"?!1:matchMedia("(pointer: coarse)").matches?!0:navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||navigator.userAgent)}function se(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function me(i=1){let t=se(i),e=new Uint8Array(256);for(let a=0;a<256;a++)e[a]=a;for(let a=255;a>0;a--){let l=Math.floor(t()*(a+1)),c=e[a];e[a]=e[l],e[l]=c}let n=new Uint8Array(512);for(let a=0;a<512;a++)n[a]=e[a&255];let s=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],r=.5*(Math.sqrt(3)-1),o=(3-Math.sqrt(3))/6;return function(l,c){let h=(l+c)*r,d=Math.floor(l+h),f=Math.floor(c+h),p=(d+f)*o,g=l-(d-p),x=c-(f-p),m=g>x?1:0,u=g>x?0:1,y=g-m+o,v=x-u+o,_=g-1+2*o,S=x-1+2*o,E=d&255,M=f&255,b=0,z=0,A=0,R=.5-g*g-x*x;if(R>0){let C=s[n[E+n[M]]&7];R*=R,b=R*R*(C[0]*g+C[1]*x)}let I=.5-y*y-v*v;if(I>0){let C=s[n[E+m+n[M+u]]&7];I*=I,z=I*I*(C[0]*y+C[1]*v)}let N=.5-_*_-S*S;if(N>0){let C=s[n[E+1+n[M+1]]&7];N*=N,A=N*N*(C[0]*_+C[1]*S)}return 70*(b+z+A)}}function hn(i,t,e,n=4,s=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<n;h++)l+=o*i(t*a,e*a),c+=o,o*=r,a*=s;return l/c}function ga(i){let t=Math.max(0,Math.floor(i)),e=Math.floor(t/60);return`${String(e).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function cp(i=7){let t=se(i),e=-11,n=11,s=10,r=[0,1.45,2.95,4.6,6.05,7.6,9.4],o=r.length-1,a=(n-e)/s,l=[];for(let y=0;y<=o;y++){let v=[];for(let _=0;_<=s;_++){let S=e+_*a,E=r[y],M=_===0||_===s,b=y===0||y===o;M||(S+=(t()-.5)*.9),!b&&y!==3&&(E+=(t()-.5)*.5);let z=y===0?0:t()<.3?.02:t()*.3;y===1&&(z*=.5),z+=Math.max(0,E-4.6)*.16,v.push({x:S,y:E,z})}l.push(v)}let c=[],h=[0,0,0,1,1,2,3];for(let y=0;y<o;y++)for(let v=0;v<s;v++){let _=l[y][v],S=l[y][v+1],E=l[y+1][v],M=l[y+1][v+1],b=(v+y)%2===0?[[_,S,M],[_,M,E]]:[[_,S,E],[S,M,E]];for(let z of b){let[A,R,I]=z,N=R.x-A.x,C=R.y-A.y,U=R.z-A.z,H=I.x-A.x,k=I.y-A.y,tt=I.z-A.z,X=C*tt-U*k,Q=U*H-N*tt,ot=N*k-C*H,_t=Math.hypot(X,Q,ot)||1;X/=_t,Q/=_t,ot/=_t,ot<0&&(X=-X,Q=-Q,ot=-ot),c.push({p:A,q:R,r:I,n:{x:X,y:Q,z:ot},d:X*A.x+Q*A.y+ot*A.z,tone:h[Math.floor(t()*h.length)],i:v,j:y})}}let d=(y,v)=>{let _=Nt(Math.floor((y-e)/a),0,s-1),S=0;for(;S<o-1&&v>r[S+1];)S++;return[_,S]},f=(y,v,_)=>{let{p:S,q:E,r:M}=y,b=(v-E.x)*(S.y-E.y)-(S.x-E.x)*(_-E.y),z=(v-M.x)*(E.y-M.y)-(E.x-M.x)*(_-M.y),A=(v-S.x)*(M.y-S.y)-(M.x-S.x)*(_-S.y),R=b<-1e-9||z<-1e-9||A<-1e-9,I=b>1e-9||z>1e-9||A>1e-9;return!(R&&I)},p=new Map;for(let y of c){let v=y.j*100+y.i;p.has(v)||p.set(v,[]),p.get(v).push(y)}function g(y,v){y=Nt(y,e+1e-4,n-1e-4),v=Nt(v,1e-4,r[o]-1e-4);let[_,S]=d(y,v);for(let E=0;E<=1;E++)for(let M of E===0?[0]:[-1,1])for(let b of[0,-1,1]){let z=p.get((S+M)*100+(_+b));if(z){for(let A of z)if(f(A,y,v))return A}}return p.get(S*100+_)[0]}let x=r[o];function m(y,v){if(v>x)return(x-4.6)*.16;let _=g(y,v);return(_.d-_.n.x*y-_.n.y*v)/_.n.z}function u(y,v){return g(y,v).n}return{kind:"gym",z:m,normal:u,tris:c,bounds:{x0:e,x1:n,y0:0,y1:r[o]},top:r[o]}}function lp(i=31){let t=me(i),e=me(i+11),n=me(i+23),s={x0:-3.2,x1:15,y0:0,y1:13.5},r={x0:-7.5,x1:23,y0:-1.2,y1:15.5},o=2.3,a=3.1,l=new Map,c=(p,g)=>{let x=p*4099+g,m=l.get(x);if(!m){let u=se((p*73856093^g*19349663^i*83492791)>>>0);u(),m={x:(p+.2+.6*u())*o,y:(g+.2+.6*u())*a,a:(u()-.5)*.2,bx:(u()-.5)*.1,by:(u()-.5)*.07},l.set(x,m)}return m};function h(p,g){let x=p+.28*e(p/2.1,g/2.6),m=g+.3*e(p/2.4+7,g/2.2),u=Math.floor(x/o),y=Math.floor(m/a),v=1e9,_=1e9,S=null,E=null;for(let R=y-1;R<=y+1;R++)for(let I=u-1;I<=u+1;I++){let N=c(I,R),C=Math.hypot((x-N.x)*1.25,m-N.y);C<v?(_=v,E=S,v=C,S=N):C<_&&(_=C,E=N)}let M=R=>R.a+R.bx*(p-R.x)+R.by*(g-R.y),b=_-v,z=Nt(b/.22,0,1),A=.5+.5*z*z*(3-2*z);return{h:M(S)*A+M(E)*(1-A),edge:Nt(b/.09,0,1)}}function d(p,g){let x=0;p<-3&&(x-=(-3-p)**2*.9+(-3-p)*.3),g>13.2&&(x-=(g-13.2)**2*1.4);let m=.42*hn(t,p/7,g/7,3),u=h(p,g),y=-.022*(1-u.edge)**2,v=.018*n(p/.5,g/.55)+.008*n(p/.17,g/.19),_=-.085*g;return m+u.h+y+v+_+x}function f(p,g){let m=(d(p+.04,g)-d(p-.04,g))/.08,u=(d(p,g+.04)-d(p,g-.04))/(2*.04),y=Math.hypot(m,u,1);return{x:-m/y,y:-u/y,z:1/y}}return{kind:"crag",z:d,normal:f,bounds:s,mesh:r,top:s.y1,joint:(p,g)=>h(p,g).edge}}function hp(i=53){let t=me(i),e=me(i+7),n=me(i+19),s={x0:-2.6,x1:15.6,y0:0,y1:12.6},r={x0:-7.5,x1:22.5,y0:-1.2,y1:15.2},o=se(i*7+1),a=[];for(let m=-2;m<18;){let u=.55+o()*1.05;a.push({y0:m,y1:m+u,p:(o()-.5)*.15,round:.025+o()*.045,tone:o()}),m+=u}let l=m=>.16*e(m/7,.5)+.04*e(m/1.8,3.3),c=a[0].y0,h=.01,d=new Uint8Array(Math.ceil((a[a.length-1].y1-c)/h)+1);for(let m=0,u=0;m<d.length;m++){for(;u<a.length-1&&c+m*h>=a[u].y1;)u++;d[m]=u}function f(m,u){let y=u-l(m),v=d[Nt(Math.floor((y-c)/h),0,d.length-1)];for(;v<a.length-1&&y>=a[v].y1;)v++;for(;v>0&&y<a[v].y0;)v--;let _=a[v],S=_.y1-_.y0,E=Nt((y-_.y0)/S,0,1);return{k:v,b:_,t:E,d:Math.min(E,1-E)*S,up:E>.5}}let p=(m,u)=>a[m].p+.045*n(u/2.6,m*1.7);function g(m,u){let{k:y,b:v,t:_,d:S,up:E}=f(m,u),M=Nt(y+(E?1:-1),0,a.length-1),b=Nt(S/.16,0,1),z=p(y,m)+(p(M,m)-p(y,m))*.5*(1-b*b*(3-2*b)),A=v.round*Math.sin(Math.PI*_),R=Nt(S/.07,0,1),I=-.032*(1-R*R*(3-2*R)),N=.38*hn(t,m/6.5,u/8,3),C=.012*n(m/.45,u/.5)+.005*n(m/.15,u/.17),U=0;return m<-2.3&&(U-=(-2.3-m)**2*.95+(-2.3-m)*.3),u>12.3&&(U-=(u-12.3)**2*1.3),N+z+A+I+C-.035*u+U}function x(m,u){let v=(g(m+.04,u)-g(m-.04,u))/.08,_=(g(m,u+.04)-g(m,u-.04))/(2*.04),S=Math.hypot(v,_,1);return{x:-v/S,y:-_/S,z:1/S}}return{kind:"canyon",z:g,normal:x,bounds:s,mesh:r,top:s.y1,bedAt:f}}var Wi={ochre:"#d6a43e",terracotta:"#d47b42",coral:"#c9705c",mineral:"#6f92bd",moss:"#7d8f4c",chalk:"#e9e4da"},up=[{id:"gym",name:"The Gym",sub:"Indoor \xB7 morning light"},{id:"crag",name:"Lakeside",sub:"Outdoor \xB7 granite slab",dot:"#b8ab93"},{id:"canyon",name:"Red Canyon",sub:"Outdoor \xB7 sandstone at sunset",dot:"#c98f68"}],X2={jug:0,edge:0,crimp:0,sloper:0,pinch:0,pocket:0},Xn=i=>({...X2,...i}),Gi=[{id:"1-1",pump:.8,loc:"gym",name:"First Light",grade:"5.6",color:"ochre",seed:1101,x:-7.2,top:5.9,stepMin:.32,stepMax:.5,lateral:.3,wander:.25,wanderFreq:.7,footGap:1.3,holds:Xn({jug:1}),extras:4,tutorial:!0},{id:"1-2",pump:1.1,loc:"gym",name:"Settle",grade:"5.8",color:"mineral",seed:1207,x:-3.2,top:8.1,stepMin:.36,stepMax:.56,lateral:.35,wander:.35,wanderFreq:.55,footGap:1.35,holds:Xn({jug:.55,edge:.35,pinch:.1}),extras:5},{id:"1-3",pump:1.3,loc:"gym",name:"Quiet Hands",grade:"5.9",color:"terracotta",seed:1319,x:.8,top:8.3,stepMin:.4,stepMax:.6,lateral:.42,wander:.45,wanderFreq:.5,footGap:1.4,holds:Xn({jug:.25,edge:.35,sloper:.2,pinch:.2}),extras:5},{id:"1-4",pump:1.4,loc:"gym",name:"Small Hours",grade:"5.10a",color:"coral",seed:1423,x:4.8,top:8.4,stepMin:.44,stepMax:.64,lateral:.48,wander:.5,wanderFreq:.6,footGap:1.45,holds:Xn({jug:.12,edge:.3,crimp:.33,sloper:.15,pocket:.1}),extras:6},{id:"2-1",pump:1.1,loc:"crag",name:"Lakeside",grade:"5.8",color:"ochre",seed:2111,x:.4,top:9.6,stepMin:.36,stepMax:.56,lateral:.38,wander:.4,wanderFreq:.45,footGap:1.35,holds:Xn({jug:.45,edge:.4,sloper:.15}),extras:6},{id:"2-2",pump:1.3,loc:"crag",name:"Long Shadow",grade:"5.9",color:"ochre",seed:2203,x:4.4,top:10.2,stepMin:.4,stepMax:.6,lateral:.45,wander:.55,wanderFreq:.4,footGap:1.4,holds:Xn({jug:.2,edge:.35,sloper:.3,pinch:.15}),extras:6},{id:"2-3",pump:1.42,loc:"crag",name:"Stillwater",grade:"5.10b",color:"ochre",seed:2309,x:8.6,top:10.6,stepMin:.44,stepMax:.64,lateral:.5,wander:.6,wanderFreq:.5,footGap:1.45,holds:Xn({jug:.1,edge:.3,crimp:.3,sloper:.15,pocket:.15}),extras:7},{id:"3-1",pump:.95,loc:"canyon",name:"Warm Stone",grade:"5.7",color:"ochre",seed:3107,x:.7,top:7.9,stepMin:.34,stepMax:.52,lateral:.32,wander:.3,wanderFreq:.6,footGap:1.32,holds:Xn({jug:.7,edge:.3}),extras:5},{id:"3-2",pump:1.2,loc:"canyon",name:"Ember",grade:"5.9",color:"ochre",seed:3211,x:4.6,top:9.4,stepMin:.4,stepMax:.6,lateral:.42,wander:.45,wanderFreq:.5,footGap:1.4,holds:Xn({jug:.25,edge:.4,pocket:.2,sloper:.15}),extras:6},{id:"3-3",pump:1.35,loc:"canyon",name:"Afterglow",grade:"5.10a",color:"ochre",seed:3307,x:8.6,top:10.2,stepMin:.42,stepMax:.62,lateral:.46,wander:.5,wanderFreq:.45,footGap:1.42,holds:Xn({jug:.15,edge:.35,crimp:.2,pocket:.2,sloper:.1}),extras:6},{id:"3-4",pump:1.5,loc:"canyon",name:"Last Light",grade:"5.10c",color:"ochre",seed:3413,x:12.6,top:10.8,stepMin:.46,stepMax:.66,lateral:.52,wander:.6,wanderFreq:.5,footGap:1.48,holds:Xn({jug:.08,edge:.3,crimp:.32,sloper:.15,pocket:.15}),extras:7}],_b={id:"npc",loc:"gym",name:"",grade:"",color:"moss",seed:9101,x:8.7,top:6.6,stepMin:.34,stepMax:.5,lateral:.3,wander:.2,wanderFreq:.6,footGap:1.3,holds:Xn({jug:.6,edge:.4}),extras:3};function nh(i){let t=/^5\.(\d+)([a-d]?)$/.exec(i||"");if(!t)return"";let e=+t[1]+(t[2]?"abcd".indexOf(t[2])*.25:0);return e<=7?"Easy":e<10?"Medium":e<=10.25?"Hard":"Very hard"}var uu=i=>Gi.find(t=>t.id===i),du=i=>{let t=Gi.findIndex(e=>e.id===i);return Gi[t+1]||null};var as={routes:{"1-1":{id:"1-1",holds:[{x:-7.355,y:1.7,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.185,rot:.131,v:774,start:!0},{x:-6.955,y:1.8,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.22,rot:.103,v:973,start:!0},{x:-7.582,y:.42,z:.008,n:{x:0,y:-.0187,z:.9998},type:"foot",size:.075,rot:.192,v:672,startFoot:!0},{x:-7.172,y:.36,z:.01,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.089,rot:.027,v:19,startFoot:!0},{x:-7.233,y:2.295,z:.025,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.196,rot:-.094,v:954},{x:-7.033,y:1.056,z:.032,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.072,rot:-1.323,v:321},{x:-7.792,y:1.1,z:.027,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.085,rot:.201,v:491},{x:-6.839,y:2.759,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.182,rot:-.183,v:539},{x:-7.144,y:1.555,z:.039,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.065,rot:1.105,v:610},{x:-7.59,y:1.583,z:.036,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.067,rot:-.745,v:745},{x:-7.05,y:3.203,z:.05,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.213,rot:.121,v:747},{x:-7.314,y:3.541,z:.077,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.187,rot:.14,v:223},{x:-7.62,y:2.027,z:.028,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.085,rot:.93,v:385},{x:-6.857,y:2.029,z:.032,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.079,rot:.655,v:490},{x:-7.11,y:3.931,z:.062,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.204,rot:-.244,v:313},{x:-7.237,y:4.308,z:.063,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.197,rot:-.069,v:309},{x:-7.446,y:2.995,z:.034,n:{x:.0027,y:-.0796,z:.9968},type:"foot",size:.069,rot:.579,v:160},{x:-6.892,y:4.795,z:.101,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.193,rot:-.06,v:473},{x:-7.313,y:5.267,z:.307,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.189,rot:-.228,v:969},{x:-7.012,y:5.614,z:.408,n:{x:-.038,y:-.1732,z:.9842},type:"jug",size:.196,rot:.189,v:90},{x:-7.188,y:5.9,z:.452,n:{x:-.038,y:-.1732,z:.9842},type:"top",size:.256,rot:-.101,v:647,finish:!0},{x:-6.702,y:4.256,z:.023,n:{x:.0762,y:.0237,z:.9968},type:"foot",size:.066,rot:1.164,v:255,extra:!0},{x:-7.242,y:2.744,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.192,rot:.178,v:793,extra:!0},{x:-6.772,y:.692,z:.022,n:{x:.0055,y:-.0341,z:.9994},type:"jug",size:.202,rot:-.215,v:735,extra:!0},{x:-7.863,y:.621,z:.012,n:{x:0,y:-.0187,z:.9998},type:"jug",size:.181,rot:.128,v:731,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LH",11],["RF",1],["LF",12],["RF",13],["RH",14],["LF",4],["RF",7],["LH",15],["LF",16],["RH",17],["RF",10],["LF",11],["LH",18],["RF",14],["RH",19],["LF",15],["LH",20],["RH",20]],start:{LH:0,RH:1,LF:2,RF:3},top:20,seed:1101},"1-2":{id:"1-2",holds:[{x:-3.053,y:1.7,z:.069,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.175,rot:-.134,v:728,start:!0},{x:-2.653,y:1.8,z:.078,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.191,rot:.185,v:285,start:!0},{x:-3.183,y:.42,z:.009,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.083,rot:-1.481,v:284,startFoot:!0},{x:-2.773,y:.36,z:.008,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.065,rot:.14,v:782,startFoot:!0},{x:-3.081,y:2.352,z:.132,n:{x:-.0991,y:-.0144,z:.995},type:"jug",size:.19,rot:.195,v:77},{x:-2.794,y:1.055,z:.013,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.069,rot:.219,v:307},{x:-3.31,y:1.091,z:.02,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.071,rot:-1.37,v:745},{x:-2.706,y:2.886,z:.177,n:{x:-.0991,y:-.0144,z:.995},type:"pinch",size:.136,rot:-.248,v:734},{x:-2.506,y:1.628,z:.055,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.065,rot:.296,v:735},{x:-3.385,y:1.601,z:.059,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.088,rot:.7,v:620},{x:-3.117,y:3.444,z:.151,n:{x:-.0969,y:-.0314,z:.9948},type:"edge",size:.158,rot:.232,v:527},{x:-3.22,y:2.158,z:.115,n:{x:-.0991,y:-.0144,z:.995},type:"foot",size:.081,rot:.765,v:264},{x:-2.356,y:2.151,z:.121,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.076,rot:.196,v:712},{x:-2.833,y:3.93,z:.165,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.198,rot:-.203,v:623},{x:-2.417,y:2.689,z:.191,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.066,rot:.855,v:379},{x:-3.211,y:4.329,z:.124,n:{x:-.0555,y:.0497,z:.9972},type:"edge",size:.177,rot:-.096,v:93},{x:-3.411,y:3.013,z:.109,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.086,rot:-.95,v:166},{x:-3.053,y:4.857,z:.152,n:{x:-.0551,y:-.1268,z:.9904},type:"jug",size:.186,rot:-.212,v:165},{x:-2.711,y:3.567,z:.19,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.089,rot:.502,v:410},{x:-3.517,y:3.62,z:.118,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.081,rot:-1.015,v:48},{x:-3.517,y:5.413,z:.247,n:{x:.0344,y:-.3202,z:.9467},type:"jug",size:.181,rot:.225,v:346},{x:-3.724,y:4.123,z:.106,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.075,rot:-.099,v:608},{x:-3.234,y:5.894,z:.399,n:{x:.0344,y:-.3202,z:.9467},type:"edge",size:.166,rot:-.421,v:843},{x:-3.91,y:4.712,z:.086,n:{x:-.0551,y:-.1268,z:.9904},type:"foot",size:.071,rot:.691,v:120},{x:-3.471,y:6.415,z:.49,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.211,rot:-.213,v:27},{x:-3.931,y:5.183,z:.184,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.071,rot:.004,v:571},{x:-3.325,y:6.803,z:.543,n:{x:.0373,y:-.1504,z:.9879},type:"edge",size:.168,rot:.164,v:368},{x:-3.198,y:5.529,z:.275,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.076,rot:-.679,v:691},{x:-3.945,y:5.706,z:.361,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.072,rot:.729,v:201},{x:-3.654,y:7.362,z:.628,n:{x:.0718,y:-.1007,z:.9923},type:"edge",size:.165,rot:.327,v:889},{x:-4.05,y:6.103,z:.464,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.089,rot:-.324,v:562},{x:-3.431,y:7.752,z:.668,n:{x:.0549,y:-.2497,z:.9668},type:"jug",size:.179,rot:.177,v:35},{x:-4.055,y:6.655,z:.548,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.073,rot:1.352,v:345},{x:-3.541,y:8.1,z:.764,n:{x:.0549,y:-.2497,z:.9668},type:"top",size:.243,rot:.091,v:924,finish:!0},{x:-2.781,y:2.163,z:.126,n:{x:.0087,y:-.1276,z:.9918},type:"edge",size:.169,rot:-.101,v:664,extra:!0},{x:-3.073,y:2.83,z:.14,n:{x:-.0991,y:-.0144,z:.995},type:"edge",size:.152,rot:-.251,v:177,extra:!0},{x:-2.8,y:5.351,z:.23,n:{x:-.0551,y:-.1268,z:.9904},type:"pinch",size:.147,rot:.123,v:289,extra:!0},{x:-4.087,y:7.069,z:.613,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.216,rot:-.072,v:505,extra:!0},{x:-2.473,y:3.985,z:.182,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.18,rot:.086,v:656,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",11],["RF",1],["RF",12],["RH",13],["RF",14],["LF",4],["LH",15],["LF",16],["RF",7],["RH",17],["RF",18],["LF",19],["LH",20],["RF",13],["LF",21],["RH",22],["RF",15],["LF",23],["LH",24],["RF",17],["LF",25],["RH",26],["RF",27],["LF",28],["LH",29],["RF",22],["LF",30],["RH",31],["RF",24],["LF",32],["LH",33],["RH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:1207},"1-3":{id:"1-3",holds:[{x:.182,y:1.7,z:.028,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.206,rot:-.007,v:772,start:!0},{x:.582,y:1.8,z:.061,n:{x:-.0413,y:-.1284,z:.9909},type:"jug",size:.178,rot:.078,v:324,start:!0},{x:.158,y:.42,z:.003,n:{x:0,y:-.0063,z:1},type:"foot",size:.073,rot:-1.135,v:435,startFoot:!0},{x:.568,y:.36,z:.002,n:{x:0,y:-.0063,z:1},type:"foot",size:.077,rot:.181,v:413,startFoot:!0},{x:.305,y:2.279,z:.043,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.187,rot:.044,v:530},{x:.639,y:1.053,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.078,rot:-.161,v:741},{x:-.228,y:1.085,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.066,rot:.748,v:987},{x:.727,y:2.859,z:.096,n:{x:-.1273,y:.0015,z:.9919},type:"pinch",size:.157,rot:-.541,v:847},{x:.592,y:1.543,z:.029,n:{x:-.0386,y:-.057,z:.9976},type:"foot",size:.072,rot:.135,v:780},{x:-.193,y:1.545,z:.01,n:{x:9e-4,y:-.0075,z:1},type:"foot",size:.065,rot:-1.067,v:555},{x:.476,y:3.377,z:.103,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.198,rot:-.085,v:5},{x:.472,y:3.787,z:.17,n:{x:-.1361,y:-.162,z:.9774},type:"edge",size:.14,rot:-.388,v:251},{x:.715,y:2.499,z:.095,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.078,rot:-.74,v:505},{x:.499,y:4.221,z:.195,n:{x:.0333,y:.1253,z:.9916},type:"pinch",size:.127,rot:-.321,v:290},{x:.192,y:2.966,z:.027,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.089,rot:-.26,v:642},{x:1.013,y:4.73,z:.144,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.242,rot:.003,v:254},{x:.802,y:5.32,z:.214,n:{x:-.0088,y:-.034,z:.9994},type:"jug",size:.209,rot:.239,v:736},{x:1.194,y:4.014,z:.198,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.071,rot:1.266,v:820},{x:.972,y:5.72,z:.229,n:{x:-.0088,y:-.034,z:.9994},type:"sloper",size:.202,rot:.261,v:349},{x:1.356,y:4.593,z:.119,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.089,rot:1.259,v:757},{x:.998,y:6.173,z:.284,n:{x:.0041,y:-.2141,z:.9768},type:"edge",size:.149,rot:.66,v:250},{x:.622,y:4.914,z:.178,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.084,rot:.583,v:738},{x:1.411,y:6.63,z:.382,n:{x:.0077,y:-.2091,z:.9779},type:"jug",size:.173,rot:-.184,v:408},{x:1.572,y:5.278,z:.186,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.087,rot:.344,v:324},{x:1.063,y:7.224,z:.512,n:{x:.0077,y:-.2091,z:.9779},type:"jug",size:.179,rot:-.151,v:885},{x:1.51,y:5.902,z:.24,n:{x:-.0088,y:-.034,z:.9994},type:"foot",size:.077,rot:-.505,v:876},{x:1.109,y:7.774,z:.618,n:{x:.0069,y:-.1463,z:.9892},type:"edge",size:.159,rot:-.364,v:299},{x:1.577,y:6.457,z:.344,n:{x:.0077,y:-.2091,z:.9779},type:"foot",size:.082,rot:-.735,v:175},{x:.683,y:6.52,z:.362,n:{x:.0041,y:-.2141,z:.9768},type:"foot",size:.089,rot:.303,v:116},{x:1.19,y:8.3,z:.695,n:{x:.0069,y:-.1463,z:.9892},type:"top",size:.27,rot:-.238,v:755,finish:!0},{x:.874,y:3.219,z:.132,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.201,rot:-.157,v:629,extra:!0},{x:1.736,y:7.404,z:.545,n:{x:.0077,y:-.2091,z:.9779},type:"sloper",size:.253,rot:-.488,v:601,extra:!0},{x:1.831,y:5.558,z:.208,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.235,rot:-.093,v:272,extra:!0},{x:-.039,y:2.542,z:.031,n:{x:.1043,y:-.0127,z:.9945},type:"jug",size:.212,rot:-.096,v:530,extra:!0},{x:.61,y:6.896,z:.444,n:{x:.0041,y:-.2141,z:.9768},type:"jug",size:.173,rot:.009,v:343,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",0],["RH",11],["LF",4],["RF",12],["LH",13],["LF",14],["RF",7],["RH",15],["RF",10],["LF",10],["LH",16],["LF",11],["RF",17],["RH",18],["LF",13],["RF",19],["LH",20],["LF",21],["RH",22],["RF",23],["LF",16],["LH",24],["RF",25],["LF",18],["RH",26],["LF",20],["RF",27],["LF",28],["LH",29],["RF",22],["RH",29]],start:{LH:0,RH:1,LF:2,RF:3},top:29,seed:1319},"1-4":{id:"1-4",holds:[{x:4.333,y:1.7,z:.143,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.18,rot:-.192,v:356,start:!0},{x:4.733,y:1.8,z:.156,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.195,rot:-.212,v:779,start:!0},{x:4.1,y:.42,z:.034,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.074,rot:-1.057,v:793,startFoot:!0},{x:4.51,y:.36,z:.03,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.087,rot:1.213,v:166,startFoot:!0},{x:4.482,y:2.34,z:.216,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.183,rot:-.041,v:577},{x:4.579,y:1.052,z:.086,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.079,rot:-1.432,v:150},{x:4.095,y:1.071,z:.088,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.071,rot:-.096,v:902},{x:4.841,y:2.923,z:.263,n:{x:.1429,y:-.0991,z:.9848},type:"edge",size:.146,rot:.031,v:399},{x:4.655,y:1.579,z:.131,n:{x:-.0079,y:-.1211,z:.9926},type:"foot",size:.079,rot:-.092,v:244},{x:4.024,y:1.631,z:.132,n:{x:-.0079,y:-.1211,z:.9926},type:"foot",size:.088,rot:-.413,v:326},{x:4.764,y:3.395,z:.274,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.16,rot:.384,v:260},{x:4.016,y:2.21,z:.201,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.066,rot:-1.423,v:633},{x:4.957,y:2.219,z:.175,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:.201,v:827},{x:5.001,y:3.84,z:.233,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.155,rot:.294,v:887},{x:4.297,y:2.676,z:.253,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.084,rot:1.126,v:355},{x:5.022,y:2.661,z:.21,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.079,rot:-.047,v:21},{x:5.107,y:4.385,z:.209,n:{x:.106,y:-.0193,z:.9942},type:"jug",size:.198,rot:.112,v:717},{x:4.364,y:3.139,z:.286,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.089,rot:-1.099,v:21},{x:5.22,y:4.89,z:.234,n:{x:.1053,y:-.1139,z:.9879},type:"crimp",size:.112,rot:-.361,v:835},{x:5.073,y:3.574,z:.228,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.068,rot:-.896,v:240},{x:4.968,y:5.388,z:.247,n:{x:-.0231,y:-.0037,z:.9997},type:"edge",size:.171,rot:-.603,v:577},{x:5.192,y:5.835,z:.254,n:{x:-.0231,y:-.0037,z:.9997},type:"crimp",size:.119,rot:-.489,v:598},{x:4.773,y:4.516,z:.244,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.082,rot:1.244,v:982},{x:4.971,y:6.431,z:.35,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.106,rot:-.206,v:673},{x:4.662,y:5.13,z:.239,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.088,rot:-.245,v:801},{x:5.169,y:6.902,z:.469,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.116,rot:.515,v:474},{x:5.531,y:5.572,z:.261,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.065,rot:.795,v:121},{x:4.931,y:7.447,z:.611,n:{x:.024,y:-.2393,z:.9707},type:"edge",size:.175,rot:-.309,v:771},{x:4.778,y:6.084,z:.264,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.079,rot:-.056,v:30},{x:5.355,y:6.202,z:.285,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.073,rot:1.192,v:57},{x:4.836,y:8.034,z:.734,n:{x:-.0015,y:-.1793,z:.9838},type:"edge",size:.141,rot:-.386,v:804},{x:4.663,y:6.731,z:.433,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.084,rot:.278,v:755},{x:5.307,y:6.716,z:.419,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.08,rot:-.112,v:573},{x:4.656,y:8.4,z:.8,n:{x:-.0015,y:-.1793,z:.9838},type:"top",size:.261,rot:.12,v:731,finish:!0},{x:5.118,y:1.936,z:.123,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.067,rot:-.716,v:323,extra:!0},{x:5.531,y:3.386,z:.169,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.077,rot:-.39,v:915,extra:!0},{x:5.34,y:3.092,z:.201,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.066,rot:-1.439,v:321,extra:!0},{x:5.96,y:4.699,z:.133,n:{x:.1053,y:-.1139,z:.9879},type:"foot",size:.079,rot:1.119,v:35,extra:!0},{x:5.666,y:7.568,z:.622,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.084,rot:-.51,v:103,extra:!0},{x:4.605,y:3.913,z:.262,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.086,rot:.046,v:177,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["LF",14],["RF",15],["LH",16],["RF",7],["LF",17],["RH",18],["RF",19],["LF",10],["LH",20],["LF",13],["RF",13],["RH",21],["LF",22],["RF",16],["LH",23],["RF",18],["LF",24],["RH",25],["RF",26],["LF",20],["LH",27],["LF",28],["RF",21],["RF",29],["RH",30],["LF",23],["RF",23],["LF",31],["RF",32],["LH",33],["RH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:1524},"2-1":{id:"2-1",holds:[{x:.468,y:1.7,z:-.346,n:{x:-.0217,y:-.2276,z:.9735},type:"jug",size:.201,rot:-.163,v:837,start:!0},{x:.868,y:1.8,z:-.385,n:{x:-.1025,y:-.0421,z:.9938},type:"jug",size:.207,rot:-.239,v:664,start:!0},{x:.579,y:.42,z:-.314,n:{x:.0809,y:.1273,z:.9886},type:"foot",size:.083,rot:.319,v:881,startFoot:!0},{x:.989,y:.36,z:-.233,n:{x:-.1462,y:.2857,z:.9471},type:"foot",size:.085,rot:.013,v:920,startFoot:!0},{x:.382,y:2.305,z:-.367,n:{x:-.5011,y:-.0773,z:.8619},type:"jug",size:.172,rot:-.136,v:85},{x:.984,y:1.048,z:-.372,n:{x:-.2935,y:.106,z:.9501},type:"foot",size:.086,rot:.325,v:274},{x:-.035,y:1.082,z:-.281,n:{x:.1656,y:.0859,z:.9825},type:"foot",size:.077,rot:-1.016,v:858},{x:.672,y:2.861,z:-.388,n:{x:.2012,y:-.0801,z:.9763},type:"jug",size:.173,rot:.248,v:654},{x:.747,y:1.561,z:-.4,n:{x:-.12,y:-.0177,z:.9926},type:"foot",size:.088,rot:1.429,v:93},{x:-.196,y:1.582,z:-.439,n:{x:.2786,y:.0814,z:.9569},type:"foot",size:.088,rot:-1.372,v:665},{x:.281,y:3.411,z:-.279,n:{x:-.6874,y:-.2942,z:.664},type:"sloper",size:.226,rot:-.367,v:77},{x:.546,y:2.107,z:-.325,n:{x:.2909,y:.1459,z:.9456},type:"foot",size:.079,rot:-.936,v:561},{x:-.371,y:2.161,z:-.393,n:{x:-.0336,y:-.0107,z:.9994},type:"foot",size:.068,rot:-.636,v:701},{x:.401,y:3.95,z:-.259,n:{x:-.057,y:.1573,z:.9859},type:"jug",size:.196,rot:-.024,v:294},{x:-.239,y:2.697,z:-.394,n:{x:.1961,y:-.0989,z:.9756},type:"foot",size:.075,rot:-.873,v:638},{x:.16,y:4.321,z:-.228,n:{x:-.1152,y:-.1095,z:.9873},type:"jug",size:.173,rot:-.248,v:804},{x:.035,y:3.247,z:-.373,n:{x:.0922,y:-.0793,z:.9926},type:"foot",size:.068,rot:.213,v:771},{x:.426,y:4.798,z:-.28,n:{x:.2343,y:.2349,z:.9434},type:"edge",size:.142,rot:.092,v:585},{x:.836,y:3.552,z:-.281,n:{x:.1556,y:-.0445,z:.9868},type:"foot",size:.08,rot:1.143,v:910},{x:.069,y:5.218,z:-.371,n:{x:-.0884,y:.4887,z:.868},type:"sloper",size:.253,rot:-.038,v:178},{x:.745,y:4.052,z:-.279,n:{x:-.0372,y:-.0858,z:.9956},type:"foot",size:.073,rot:.392,v:487},{x:.214,y:5.718,z:-.518,n:{x:-.264,y:.084,z:.9609},type:"jug",size:.202,rot:-.069,v:979},{x:.913,y:4.498,z:-.294,n:{x:.1023,y:.1595,z:.9819},type:"foot",size:.084,rot:1.417,v:961},{x:.057,y:6.253,z:-.495,n:{x:-.2195,y:-.1077,z:.9696},type:"jug",size:.212,rot:-.228,v:106},{x:.755,y:5.013,z:-.415,n:{x:.25,y:.2603,z:.9326},type:"foot",size:.078,rot:1.158,v:291},{x:0,y:6.764,z:-.477,n:{x:-.0777,y:-.0036,z:.997},type:"edge",size:.15,rot:.676,v:559},{x:.508,y:5.55,z:-.506,n:{x:.1056,y:-.1036,z:.989},type:"foot",size:.07,rot:-1.281,v:185},{x:-.144,y:7.266,z:-.554,n:{x:.0281,y:.2039,z:.9786},type:"jug",size:.206,rot:.234,v:618},{x:-.157,y:5.889,z:-.505,n:{x:-.1642,y:-.1904,z:.9679},type:"foot",size:.088,rot:.725,v:656},{x:.184,y:7.665,z:-.602,n:{x:-.1734,y:.3793,z:.9089},type:"edge",size:.153,rot:.677,v:506},{x:-.02,y:8.169,z:-.616,n:{x:.0295,y:-.1779,z:.9836},type:"edge",size:.152,rot:.025,v:485},{x:.482,y:6.943,z:-.473,n:{x:.0352,y:.1745,z:.984},type:"foot",size:.066,rot:-.479,v:942},{x:.302,y:8.708,z:-.654,n:{x:.2044,y:.0965,z:.9741},type:"edge",size:.159,rot:-.152,v:263},{x:.64,y:7.428,z:-.538,n:{x:.0196,y:.3823,z:.9238},type:"foot",size:.078,rot:1.305,v:219},{x:.073,y:9.214,z:-.647,n:{x:-.1385,y:.2021,z:.9695},type:"edge",size:.169,rot:.523,v:327},{x:.755,y:7.978,z:-.662,n:{x:-.0709,y:.1771,z:.9816},type:"foot",size:.073,rot:1.448,v:930},{x:.268,y:9.6,z:-.715,n:{x:-.1471,y:-.0394,z:.9883},type:"top",size:.263,rot:-.2,v:683,finish:!0},{x:1.365,y:.683,z:-.204,n:{x:-.1765,y:.1891,z:.966},type:"sloper",size:.204,rot:-.167,v:209,extra:!0},{x:-.141,y:5.548,z:-.512,n:{x:-.1288,y:.2208,z:.9668},type:"foot",size:.08,rot:-1.331,v:475,extra:!0},{x:1.018,y:2.646,z:-.466,n:{x:.102,y:-.1519,z:.9831},type:"foot",size:.087,rot:.665,v:913,extra:!0},{x:-.215,y:9.038,z:-.661,n:{x:-.0733,y:.1298,z:.9888},type:"foot",size:.069,rot:.325,v:431,extra:!0},{x:-.284,y:5.226,z:-.424,n:{x:-.1373,y:.2736,z:.952},type:"edge",size:.164,rot:-.23,v:186,extra:!0},{x:-.515,y:5.722,z:-.512,n:{x:.0917,y:.102,z:.9905},type:"jug",size:.176,rot:-.133,v:786,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",11],["LF",12],["RH",13],["RF",4],["LF",14],["LH",15],["RF",7],["LF",16],["RH",17],["RF",18],["LF",10],["LH",19],["LF",13],["RF",20],["RH",21],["LF",15],["RF",22],["LH",23],["LF",17],["RF",24],["RH",25],["LF",19],["RF",26],["LH",27],["LF",28],["RF",21],["RH",29],["RF",23],["LF",23],["LH",30],["LF",25],["RF",31],["RH",32],["LF",27],["RF",33],["LH",34],["LF",29],["RF",35],["RH",36],["LH",36]],start:{LH:0,RH:1,LF:2,RF:3},top:36,seed:2212},"2-2":{id:"2-2",holds:[{x:3.735,y:1.7,z:.054,n:{x:.0542,y:-.0852,z:.9949},type:"jug",size:.206,rot:-.23,v:489,start:!0},{x:4.135,y:1.8,z:.08,n:{x:-.1586,y:.0076,z:.9873},type:"jug",size:.179,rot:.032,v:535,start:!0},{x:3.64,y:.42,z:.082,n:{x:.1547,y:.3258,z:.9327},type:"foot",size:.075,rot:-.948,v:908,startFoot:!0},{x:4.05,y:.36,z:.009,n:{x:.2487,y:-.1717,z:.9532},type:"foot",size:.084,rot:1.308,v:161,startFoot:!0},{x:4.059,y:2.289,z:.025,n:{x:-.2234,y:.191,z:.9558},type:"jug",size:.184,rot:-.061,v:12},{x:4.321,y:1.054,z:.031,n:{x:-.1539,y:.0549,z:.9866},type:"foot",size:.066,rot:1.106,v:987},{x:3.563,y:1.08,z:.013,n:{x:.0592,y:.1324,z:.9894},type:"foot",size:.087,rot:1.346,v:320},{x:4.214,y:2.845,z:-.03,n:{x:-.0427,y:.0536,z:.9976},type:"pinch",size:.146,rot:-.14,v:358},{x:4.195,y:1.576,z:.055,n:{x:-.0334,y:-.2299,z:.9726},type:"foot",size:.09,rot:-.117,v:822},{x:3.436,y:1.585,z:.017,n:{x:-.0194,y:-.0083,z:.9998},type:"foot",size:.081,rot:-1.051,v:403},{x:4.027,y:3.398,z:-.133,n:{x:-.0209,y:.1976,z:.9801},type:"jug",size:.185,rot:-.054,v:483},{x:3.532,y:2.139,z:-.002,n:{x:-.1193,y:.1419,z:.9827},type:"foot",size:.069,rot:-1.143,v:460},{x:4.435,y:2.129,z:.121,n:{x:-.3833,y:-.1972,z:.9023},type:"foot",size:.075,rot:.856,v:621},{x:4.245,y:3.839,z:-.336,n:{x:.0316,y:.2651,z:.9637},type:"sloper",size:.228,rot:.658,v:511},{x:3.555,y:2.667,z:-.034,n:{x:.0184,y:.1719,z:.9849},type:"foot",size:.078,rot:-.366,v:603},{x:4.24,y:4.24,z:-.486,n:{x:.1828,y:.2984,z:.9368},type:"sloper",size:.228,rot:.418,v:153},{x:3.716,y:3.138,z:-.094,n:{x:-.1321,y:.3386,z:.9316},type:"foot",size:.069,rot:-.492,v:175},{x:4.664,y:4.683,z:-.566,n:{x:-.1316,y:.3575,z:.9246},type:"jug",size:.2,rot:-.003,v:468},{x:4.535,y:3.514,z:-.297,n:{x:.0383,y:.0325,z:.9987},type:"foot",size:.076,rot:.285,v:487},{x:4.443,y:5.257,z:-.638,n:{x:-.0615,y:.2581,z:.9642},type:"pinch",size:.124,rot:.127,v:111},{x:4.83,y:5.784,z:-.687,n:{x:-.0523,y:.0695,z:.9962},type:"edge",size:.161,rot:-.448,v:324},{x:4.816,y:4.476,z:-.484,n:{x:-.0429,y:.0818,z:.9957},type:"foot",size:.067,rot:-.439,v:154},{x:4.443,y:6.338,z:-.671,n:{x:-.1415,y:-.4718,z:.8703},type:"sloper",size:.234,rot:-.263,v:757},{x:4.297,y:4.888,z:-.579,n:{x:.1866,y:.0484,z:.9812},type:"foot",size:.082,rot:-.598,v:814},{x:5.006,y:6.766,z:-.671,n:{x:.091,y:-.2355,z:.9676},type:"sloper",size:.219,rot:.378,v:585},{x:5.046,y:5.355,z:-.586,n:{x:-.2443,y:.0315,z:.9692},type:"foot",size:.088,rot:-.828,v:944},{x:4.728,y:7.259,z:-.574,n:{x:-.0476,y:.0205,z:.9987},type:"sloper",size:.214,rot:.484,v:661},{x:4.36,y:5.912,z:-.675,n:{x:.1173,y:-.1075,z:.9873},type:"foot",size:.078,rot:-.783,v:762},{x:5.356,y:6.05,z:-.67,n:{x:-.4337,y:-.053,z:.8995},type:"foot",size:.067,rot:-.653,v:589},{x:5.004,y:7.795,z:-.523,n:{x:-.1688,y:-.0722,z:.983},type:"pinch",size:.14,rot:.315,v:209},{x:5.247,y:6.551,z:-.679,n:{x:-.2936,y:-.0402,z:.9551},type:"foot",size:.075,rot:-1.423,v:160},{x:4.557,y:8.201,z:-.611,n:{x:-.2321,y:.0926,z:.9683},type:"pinch",size:.152,rot:-.215,v:922},{x:4.231,y:7.025,z:-.615,n:{x:-.0836,y:-.1248,z:.9887},type:"foot",size:.082,rot:.784,v:70},{x:4.879,y:8.662,z:-.62,n:{x:-.1854,y:.0508,z:.9813},type:"sloper",size:.258,rot:-.506,v:597},{x:4.202,y:7.441,z:-.622,n:{x:-.1575,y:.0717,z:.9849},type:"foot",size:.07,rot:1.343,v:379},{x:4.798,y:9.146,z:-.788,n:{x:-.1501,y:.4754,z:.8669},type:"sloper",size:.212,rot:.399,v:54},{x:4.345,y:7.939,z:-.639,n:{x:-.1764,y:.0425,z:.9834},type:"foot",size:.066,rot:1.007,v:390},{x:5.087,y:9.658,z:-.963,n:{x:-.2197,y:.2758,z:.9358},type:"sloper",size:.233,rot:-.232,v:898},{x:4.943,y:8.44,z:-.589,n:{x:-.0851,y:.2383,z:.9674},type:"foot",size:.078,rot:-.13,v:320},{x:4.346,y:8.425,z:-.689,n:{x:-.0829,y:.0965,z:.9919},type:"foot",size:.084,rot:-1.156,v:282},{x:4.781,y:10.2,z:-1.019,n:{x:.7057,y:.0498,z:.7068},type:"top",size:.27,rot:-.158,v:955,finish:!0},{x:3.547,y:3.745,z:-.352,n:{x:-.1615,y:.2715,z:.9488},type:"foot",size:.081,rot:1.442,v:653,extra:!0},{x:3.901,y:4.361,z:-.549,n:{x:.0929,y:.2999,z:.9494},type:"jug",size:.181,rot:-.212,v:895,extra:!0},{x:5.16,y:5.669,z:-.611,n:{x:-.2798,y:.262,z:.9236},type:"pinch",size:.13,rot:.119,v:991,extra:!0},{x:5.364,y:8.522,z:-.639,n:{x:.1838,y:.2233,z:.9573},type:"foot",size:.067,rot:1.402,v:886,extra:!0},{x:3.127,y:.764,z:.052,n:{x:.2934,y:.0831,z:.9524},type:"sloper",size:.236,rot:-.555,v:636,extra:!0},{x:3.949,y:.769,z:-.01,n:{x:-.0606,y:.0366,z:.9975},type:"foot",size:.076,rot:-.843,v:787,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",4],["LF",14],["LH",15],["RF",7],["LF",16],["RH",17],["RF",18],["LF",10],["LH",19],["LF",13],["RF",13],["RH",20],["LF",15],["RF",21],["LH",22],["LF",23],["RF",17],["RH",24],["RF",25],["LF",19],["LH",26],["LF",27],["RF",28],["RH",29],["LF",22],["RF",30],["LH",31],["LF",32],["RF",24],["RH",33],["RF",26],["LF",34],["LH",35],["RF",29],["LF",36],["RH",37],["RF",38],["LF",31],["LF",39],["LH",40],["RH",40]],start:{LH:0,RH:1,LF:2,RF:3},top:40,seed:2203},"2-3":{id:"2-3",holds:[{x:8.78,y:1.7,z:-.472,n:{x:.0573,y:-.1934,z:.9795},type:"jug",size:.211,rot:-.112,v:269,start:!0},{x:9.18,y:1.8,z:-.432,n:{x:-.2844,y:.0988,z:.9536},type:"jug",size:.206,rot:.078,v:528,start:!0},{x:8.4,y:.42,z:-.292,n:{x:-.0536,y:.1358,z:.9893},type:"foot",size:.074,rot:-.014,v:327,startFoot:!0},{x:8.81,y:.36,z:-.339,n:{x:.0673,y:.1914,z:.9792},type:"foot",size:.078,rot:-.263,v:382,startFoot:!0},{x:8.873,y:2.295,z:-.479,n:{x:-.1272,y:.0848,z:.9883},type:"jug",size:.183,rot:-.003,v:927},{x:8.95,y:1.038,z:-.468,n:{x:-.1145,y:.2469,z:.9622},type:"foot",size:.071,rot:-1.211,v:876},{x:8.322,y:1.089,z:-.437,n:{x:.2081,y:.1089,z:.972},type:"foot",size:.075,rot:-.062,v:886},{x:9.124,y:2.892,z:-.401,n:{x:-.3486,y:.1743,z:.9209},type:"edge",size:.163,rot:-.324,v:951},{x:9.075,y:1.555,z:-.456,n:{x:-.28,y:-.0751,z:.9571},type:"foot",size:.073,rot:-.651,v:927},{x:8.332,y:1.572,z:-.43,n:{x:.3284,y:-.0253,z:.9442},type:"foot",size:.084,rot:.641,v:913},{x:8.969,y:3.479,z:-.209,n:{x:-.1566,y:-.1389,z:.9778},type:"edge",size:.154,rot:.517,v:59},{x:8.319,y:2.174,z:-.46,n:{x:.0796,y:.188,z:.9789},type:"foot",size:.08,rot:.626,v:513},{x:9.264,y:2.144,z:-.405,n:{x:-.1329,y:-.1796,z:.9747},type:"foot",size:.067,rot:.985,v:175},{x:9.226,y:3.959,z:-.177,n:{x:-.268,y:.1822,z:.946},type:"pocket",size:.131,rot:.246,v:334},{x:8.547,y:2.777,z:-.396,n:{x:-.104,y:-.1105,z:.9884},type:"foot",size:.088,rot:-.345,v:591},{x:9.455,y:2.767,z:-.337,n:{x:-.1987,y:-.1072,z:.9742},type:"foot",size:.067,rot:.721,v:292},{x:9.017,y:4.535,z:-.25,n:{x:-.1153,y:-.2419,z:.9634},type:"sloper",size:.233,rot:-.061,v:457},{x:9.243,y:3.243,z:-.363,n:{x:-.13,y:-.1915,z:.9728},type:"foot",size:.08,rot:-.735,v:985},{x:8.588,y:3.222,z:-.343,n:{x:-.1138,y:-.0692,z:.9911},type:"foot",size:.074,rot:.061,v:945},{x:9.078,y:5.088,z:-.221,n:{x:-.3353,y:.1278,z:.9334},type:"jug",size:.19,rot:.179,v:439},{x:8.644,y:3.829,z:-.248,n:{x:-.2195,y:-.0362,z:.9749},type:"foot",size:.083,rot:.973,v:20},{x:9.469,y:3.827,z:-.104,n:{x:-.2714,y:-.0132,z:.9624},type:"foot",size:.087,rot:-.051,v:994},{x:8.825,y:5.53,z:-.441,n:{x:-.1779,y:.4441,z:.8782},type:"pocket",size:.145,rot:-.132,v:252},{x:9.372,y:4.352,z:-.173,n:{x:-.1114,y:.1445,z:.9832},type:"foot",size:.089,rot:-.092,v:419},{x:8.73,y:4.368,z:-.282,n:{x:-.064,y:.022,z:.9977},type:"foot",size:.078,rot:-.35,v:411},{x:8.945,y:6.142,z:-.575,n:{x:-.1328,y:-.0748,z:.9883},type:"edge",size:.172,rot:.496,v:878},{x:8.572,y:4.818,z:-.338,n:{x:-.3008,y:.2868,z:.9095},type:"foot",size:.075,rot:-1.122,v:687},{x:9.126,y:4.825,z:-.171,n:{x:-.3012,y:.1534,z:.9411},type:"foot",size:.071,rot:-.063,v:95},{x:8.449,y:6.726,z:-.576,n:{x:-.1114,y:-.2118,z:.9709},type:"sloper",size:.24,rot:.629,v:921},{x:8.451,y:5.402,z:-.497,n:{x:-.2416,y:.1821,z:.9531},type:"foot",size:.069,rot:-.015,v:346},{x:9.269,y:5.426,z:-.257,n:{x:-.0215,y:.1932,z:.9809},type:"foot",size:.072,rot:-1.266,v:802},{x:8.651,y:7.178,z:-.611,n:{x:.1128,y:.2536,z:.9607},type:"sloper",size:.258,rot:.48,v:721},{x:8.731,y:6.008,z:-.58,n:{x:-.0241,y:-2e-4,z:.9997},type:"foot",size:.077,rot:.176,v:280},{x:9.39,y:6.024,z:-.517,n:{x:-.1107,y:.313,z:.9433},type:"foot",size:.081,rot:-.131,v:118},{x:8.328,y:7.721,z:-.648,n:{x:.0817,y:.0857,z:.993},type:"pocket",size:.144,rot:-.127,v:441},{x:8.731,y:6.468,z:-.61,n:{x:.0762,y:-.0915,z:.9929},type:"foot",size:.073,rot:1.094,v:621},{x:9.241,y:6.443,z:-.642,n:{x:.3277,y:.32,z:.889},type:"foot",size:.086,rot:-1.248,v:722},{x:8.709,y:8.255,z:-.852,n:{x:.0682,y:.2307,z:.9706},type:"edge",size:.178,rot:.483,v:446},{x:9.195,y:7.021,z:-.765,n:{x:.2934,y:.0329,z:.9554},type:"foot",size:.08,rot:-1.009,v:474},{x:8.368,y:7.019,z:-.543,n:{x:-.2097,y:-.1511,z:.966},type:"foot",size:.082,rot:-1.43,v:650},{x:8.396,y:8.734,z:-.927,n:{x:.3896,y:.4015,z:.8289},type:"crimp",size:.105,rot:-.653,v:794},{x:9.038,y:7.539,z:-.736,n:{x:.4336,y:-.0152,z:.901},type:"foot",size:.078,rot:-.04,v:216},{x:8.388,y:9.205,z:-1.001,n:{x:.1882,y:.2376,z:.953},type:"sloper",size:.231,rot:-.311,v:460},{x:9.025,y:8.029,z:-.848,n:{x:.3306,y:.2458,z:.9112},type:"foot",size:.088,rot:.127,v:215},{x:7.899,y:9.659,z:-.803,n:{x:.2144,y:.1082,z:.9708},type:"crimp",size:.108,rot:.022,v:466},{x:8.32,y:8.404,z:-.802,n:{x:-.0237,y:.2533,z:.9671},type:"foot",size:.07,rot:.791,v:836},{x:8.247,y:10.272,z:-.76,n:{x:.1594,y:-.1687,z:.9727},type:"edge",size:.177,rot:.569,v:779},{x:8.048,y:10.6,z:-.737,n:{x:-.2365,y:-.1293,z:.963},type:"top",size:.26,rot:.101,v:189,finish:!0},{x:8.678,y:9.939,z:-.896,n:{x:.3238,y:-.6791,z:.6588},type:"foot",size:.07,rot:.269,v:502,extra:!0},{x:8.637,y:1.99,z:-.457,n:{x:-.0046,y:-.042,z:.9991},type:"crimp",size:.113,rot:.029,v:56,extra:!0},{x:9.622,y:2.045,z:-.309,n:{x:-.1274,y:.1447,z:.9812},type:"pocket",size:.144,rot:-.216,v:837,extra:!0},{x:7.601,y:8.054,z:-.664,n:{x:-.0116,y:.275,z:.9614},type:"edge",size:.156,rot:.426,v:382,extra:!0},{x:9.856,y:3.085,z:-.231,n:{x:-.1603,y:-.2005,z:.9665},type:"pocket",size:.136,rot:.31,v:124,extra:!0},{x:7.548,y:8.407,z:-.707,n:{x:.1439,y:.1394,z:.9797},type:"sloper",size:.231,rot:.334,v:167,extra:!0},{x:9.471,y:2.423,z:-.351,n:{x:-.2212,y:-.0773,z:.9722},type:"foot",size:.088,rot:1.132,v:297,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",4],["LF",14],["RF",15],["LH",16],["RF",17],["LF",18],["RH",19],["LF",10],["RF",10],["LF",20],["RF",21],["LH",22],["RF",23],["LF",24],["RH",25],["RF",16],["LF",26],["RF",27],["LH",28],["LF",29],["RF",19],["RF",30],["RH",31],["LF",32],["RF",33],["LH",34],["LF",35],["RF",36],["RH",37],["RF",38],["LF",28],["LF",39],["LH",40],["LF",31],["RF",41],["RH",42],["LF",34],["RF",43],["LH",44],["LF",45],["RF",37],["RH",46],["RF",40],["LF",40],["LH",47],["RH",47]],start:{LH:0,RH:1,LF:2,RF:3},top:47,seed:2309},"3-1":{id:"3-1",holds:[{x:.718,y:1.7,z:.004,n:{x:.0799,y:.1411,z:.9868},type:"jug",size:.178,rot:-.186,v:417,start:!0},{x:1.118,y:1.8,z:-.09,n:{x:.2213,y:.3805,z:.8979},type:"jug",size:.193,rot:.201,v:559,start:!0},{x:.492,y:.42,z:-.02,n:{x:.2896,y:-.1151,z:.9502},type:"foot",size:.066,rot:-.711,v:157,startFoot:!0},{x:.902,y:.36,z:-.126,n:{x:.0644,y:-.1462,z:.9872},type:"foot",size:.09,rot:-.715,v:223,startFoot:!0},{x:.768,y:2.247,z:-.174,n:{x:.1567,y:-.0383,z:.9869},type:"jug",size:.201,rot:-.099,v:509},{x:.998,y:1.052,z:-.094,n:{x:.0837,y:-.5554,z:.8273},type:"foot",size:.07,rot:1.435,v:211},{x:.405,y:1.093,z:.022,n:{x:.2157,y:-.3381,z:.916},type:"foot",size:.067,rot:-.721,v:336},{x:1.182,y:2.736,z:-.194,n:{x:.1142,y:-.0921,z:.9892},type:"jug",size:.206,rot:-.182,v:621},{x:1.156,y:1.539,z:-.039,n:{x:.1929,y:.1024,z:.9759},type:"foot",size:.076,rot:-.411,v:38},{x:.262,y:1.511,z:.086,n:{x:.1327,y:.1033,z:.9858},type:"foot",size:.067,rot:-1.013,v:57},{x:.858,y:3.254,z:-.191,n:{x:.0236,y:.2479,z:.9685},type:"jug",size:.21,rot:-.041,v:588},{x:1.11,y:3.595,z:-.213,n:{x:-.0424,y:-.2674,z:.9627},type:"jug",size:.172,rot:-.181,v:852},{x:.92,y:2.014,z:-.176,n:{x:.1838,y:.3829,z:.9053},type:"foot",size:.077,rot:.469,v:912},{x:1.58,y:2.025,z:-.267,n:{x:-.0722,y:.1359,z:.9881},type:"foot",size:.089,rot:-.482,v:104},{x:1.201,y:3.971,z:-.22,n:{x:.0389,y:.1761,z:.9836},type:"edge",size:.156,rot:.32,v:617},{x:.97,y:2.67,z:-.158,n:{x:.2234,y:-.0341,z:.9741},type:"foot",size:.09,rot:.224,v:230},{x:1.662,y:2.704,z:-.263,n:{x:-.161,y:-.0231,z:.9867},type:"foot",size:.077,rot:-1.273,v:282},{x:.754,y:4.45,z:-.33,n:{x:5e-4,y:-.5115,z:.8593},type:"jug",size:.173,rot:.238,v:16},{x:1.391,y:3.26,z:-.246,n:{x:.1334,y:.0996,z:.9861},type:"foot",size:.081,rot:-1.024,v:726},{x:.976,y:4.961,z:-.289,n:{x:-.0172,y:-.0913,z:.9957},type:"jug",size:.201,rot:.06,v:62},{x:1.541,y:3.719,z:-.236,n:{x:.1619,y:.1068,z:.981},type:"foot",size:.066,rot:-1.113,v:805},{x:.583,y:5.434,z:-.283,n:{x:.0789,y:.0698,z:.9944},type:"jug",size:.173,rot:.067,v:30},{x:.932,y:4.232,z:-.28,n:{x:-.0828,y:.3598,z:.9293},type:"foot",size:.084,rot:-1.487,v:654},{x:.774,y:5.913,z:-.267,n:{x:-.1246,y:-.1469,z:.9813},type:"edge",size:.145,rot:-.341,v:94},{x:1.414,y:4.659,z:-.281,n:{x:-.0715,y:.0573,z:.9958},type:"foot",size:.086,rot:.923,v:491},{x:.586,y:6.266,z:-.239,n:{x:-.0028,y:.0216,z:.9998},type:"jug",size:.208,rot:-.191,v:897},{x:.669,y:6.759,z:-.256,n:{x:-.1186,y:.2287,z:.9662},type:"edge",size:.153,rot:.086,v:699},{x:1.266,y:5.553,z:-.245,n:{x:-.133,y:.0238,z:.9908},type:"foot",size:.088,rot:-.31,v:441},{x:.33,y:7.216,z:-.395,n:{x:.0201,y:-.1988,z:.9798},type:"jug",size:.216,rot:.077,v:344},{x:.5,y:7.62,z:-.406,n:{x:.1143,y:-.0324,z:.9929},type:"jug",size:.215,rot:.147,v:930},{x:.406,y:7.9,z:-.338,n:{x:.1931,y:-.1567,z:.9686},type:"top",size:.247,rot:-.207,v:242,finish:!0},{x:.067,y:5.595,z:-.297,n:{x:-.1383,y:.0911,z:.9862},type:"jug",size:.212,rot:.202,v:882,extra:!0},{x:.655,y:4.916,z:-.299,n:{x:.0861,y:-.0603,z:.9945},type:"foot",size:.067,rot:-.108,v:526,extra:!0},{x:.501,y:5.744,z:-.326,n:{x:.0682,y:.0346,z:.9971},type:"foot",size:.081,rot:.159,v:94,extra:!0},{x:.978,y:7.14,z:-.3,n:{x:-.1874,y:.1482,z:.971},type:"jug",size:.171,rot:.012,v:154,extra:!0},{x:.471,y:3.662,z:-.181,n:{x:.0023,y:.0256,z:.9997},type:"jug",size:.204,rot:.155,v:590,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",0],["LH",11],["RF",1],["LF",12],["RF",13],["RH",14],["LF",15],["RF",16],["LH",17],["LF",10],["RF",18],["RH",19],["LF",11],["RF",20],["LH",21],["LF",22],["RF",14],["RH",23],["RF",24],["LH",25],["LF",17],["LF",19],["RF",19],["RH",26],["LF",21],["RF",27],["LH",28],["LF",23],["RF",23],["RH",29],["LH",30],["LF",25],["RF",26],["RH",30]],start:{LH:0,RH:1,LF:2,RF:3},top:30,seed:3107},"3-2":{id:"3-2",holds:[{x:4.845,y:1.7,z:-.112,n:{x:-.0872,y:-.0881,z:.9923},type:"jug",size:.185,rot:.241,v:988,start:!0},{x:5.245,y:1.8,z:-.07,n:{x:-.0775,y:-.0951,z:.9924},type:"jug",size:.207,rot:.031,v:484,start:!0},{x:4.696,y:.42,z:.02,n:{x:-.1229,y:.0029,z:.9924},type:"foot",size:.078,rot:-.38,v:937,startFoot:!0},{x:5.106,y:.36,z:-.002,n:{x:-.0315,y:-.1396,z:.9897},type:"foot",size:.079,rot:.397,v:922,startFoot:!0},{x:5.04,y:2.29,z:-.178,n:{x:-.1296,y:-.0788,z:.9884},type:"jug",size:.176,rot:.231,v:57},{x:5.346,y:1.02,z:-.05,n:{x:-.0047,y:.1587,z:.9873},type:"foot",size:.09,rot:-.421,v:237},{x:4.5,y:1.082,z:-.124,n:{x:.112,y:.5925,z:.7978},type:"foot",size:.085,rot:-1.018,v:248},{x:5.194,y:2.866,z:-.132,n:{x:-.2564,y:-.0661,z:.9643},type:"jug",size:.189,rot:-.196,v:112},{x:5.194,y:1.586,z:-.081,n:{x:-.1326,y:-.0194,z:.991},type:"foot",size:.073,rot:-1.018,v:713},{x:4.522,y:1.564,z:-.088,n:{x:.148,y:-.0459,z:.9879},type:"foot",size:.078,rot:-1.002,v:207},{x:4.739,y:3.428,z:-.1,n:{x:-.1224,y:-.1035,z:.9871},type:"sloper",size:.249,rot:-.679,v:748},{x:4.467,y:2.135,z:-.189,n:{x:.0069,y:.1196,z:.9928},type:"foot",size:.084,rot:-1.072,v:490},{x:5.366,y:3.844,z:.03,n:{x:.0355,y:-.2857,z:.9577},type:"pocket",size:.147,rot:.509,v:721},{x:4.631,y:4.258,z:.044,n:{x:-.3197,y:.0683,z:.945},type:"sloper",size:.207,rot:.343,v:63},{x:4.597,y:2.98,z:-.182,n:{x:.066,y:-.0826,z:.9944},type:"foot",size:.078,rot:.866,v:780},{x:4.895,y:4.782,z:.108,n:{x:-.0371,y:-.0639,z:.9973},type:"sloper",size:.24,rot:-.694,v:17},{x:4.981,y:3.528,z:-.084,n:{x:.0111,y:-.2319,z:.9727},type:"foot",size:.067,rot:-.026,v:58},{x:4.39,y:3.543,z:-.134,n:{x:-.0488,y:.2586,z:.9647},type:"foot",size:.08,rot:1.103,v:209},{x:4.453,y:5.24,z:.022,n:{x:-.3121,y:.0701,z:.9474},type:"edge",size:.161,rot:.336,v:305},{x:4.779,y:4.051,z:.078,n:{x:-.1165,y:-.0824,z:.9898},type:"foot",size:.078,rot:-1.26,v:338},{x:3.839,y:4.081,z:-.096,n:{x:-.0671,y:.0748,z:.9949},type:"foot",size:.073,rot:.047,v:310},{x:4.516,y:5.813,z:-.056,n:{x:-.1144,y:.411,z:.9044},type:"edge",size:.15,rot:-.696,v:5},{x:3.988,y:4.511,z:-.133,n:{x:-.1465,y:-.2096,z:.9668},type:"foot",size:.085,rot:-.039,v:542},{x:4.248,y:6.257,z:-.051,n:{x:-.0484,y:-.023,z:.9986},type:"jug",size:.199,rot:-.131,v:974},{x:4.569,y:4.932,z:.076,n:{x:-.3012,y:-.0354,z:.9529},type:"foot",size:.084,rot:1.339,v:743},{x:3.612,y:5.061,z:-.185,n:{x:-.2474,y:.086,z:.9651},type:"foot",size:.088,rot:-1.007,v:216},{x:4.43,y:6.751,z:-.099,n:{x:.1736,y:.1792,z:.9684},type:"sloper",size:.244,rot:.359,v:800},{x:3.663,y:5.544,z:-.139,n:{x:-.2758,y:-.0298,z:.9608},type:"foot",size:.066,rot:.179,v:278},{x:4.083,y:7.17,z:-.222,n:{x:.0968,y:.0917,z:.9911},type:"sloper",size:.214,rot:-.017,v:780},{x:3.774,y:6.044,z:-.093,n:{x:-.2374,y:-.1425,z:.9609},type:"foot",size:.09,rot:-.129,v:663},{x:4.362,y:7.755,z:-.285,n:{x:.1189,y:.1952,z:.9735},type:"edge",size:.158,rot:-.371,v:914},{x:3.824,y:6.455,z:-.052,n:{x:-.1355,y:.0259,z:.9904},type:"foot",size:.088,rot:-.733,v:131},{x:3.922,y:8.242,z:-.322,n:{x:-.2159,y:.1559,z:.9639},type:"edge",size:.14,rot:.688,v:725},{x:3.813,y:7.046,z:-.224,n:{x:-.0893,y:.4357,z:.8956},type:"foot",size:.077,rot:.084,v:304},{x:4.402,y:8.726,z:-.383,n:{x:.1225,y:.2535,z:.9596},type:"edge",size:.164,rot:-.041,v:581},{x:4.429,y:7.435,z:-.267,n:{x:.0156,y:-.0562,z:.9983},type:"foot",size:.084,rot:1.187,v:179},{x:3.741,y:7.521,z:-.248,n:{x:-.2044,y:.1778,z:.9626},type:"foot",size:.07,rot:-.836,v:520},{x:3.846,y:9.146,z:-.612,n:{x:-.072,y:.112,z:.9911},type:"pocket",size:.138,rot:-.355,v:47},{x:4.213,y:9.4,z:-.587,n:{x:-.1678,y:.1302,z:.9772},type:"top",size:.268,rot:.122,v:443,finish:!0},{x:5.646,y:2.59,z:-.02,n:{x:-.1064,y:-.0535,z:.9929},type:"foot",size:.087,rot:.515,v:323,extra:!0},{x:4.817,y:6.659,z:-.093,n:{x:-.0169,y:.1863,z:.9824},type:"edge",size:.162,rot:-.395,v:829,extra:!0},{x:4.855,y:8.812,z:-.414,n:{x:-.0789,y:.3593,z:.9299},type:"foot",size:.078,rot:.494,v:415,extra:!0},{x:5.109,y:5.272,z:.108,n:{x:-.1059,y:.0719,z:.9918},type:"foot",size:.072,rot:1.289,v:185,extra:!0},{x:5.317,y:2.543,z:-.114,n:{x:-.192,y:-.0388,z:.9806},type:"edge",size:.144,rot:.177,v:307,extra:!0},{x:4.868,y:5.702,z:.02,n:{x:-.0485,y:.196,z:.9794},type:"foot",size:.069,rot:1.22,v:843,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",11],["RF",1],["RH",12],["RF",4],["LF",4],["LH",13],["LF",14],["RF",7],["RH",15],["RF",16],["LF",17],["LH",18],["RF",19],["LF",20],["RH",21],["RF",13],["LF",22],["LH",23],["RF",24],["LF",25],["RH",26],["RF",18],["LF",27],["LH",28],["RF",21],["LF",29],["RH",30],["RF",23],["LF",31],["LH",32],["RF",26],["LF",33],["RH",34],["RF",35],["LF",36],["LH",37],["RF",30],["RH",38],["LF",32],["LH",38]],start:{LH:0,RH:1,LF:2,RF:3},top:38,seed:3211},"3-3":{id:"3-3",holds:[{x:7.917,y:1.7,z:.091,n:{x:.1331,y:.2203,z:.9663},type:"jug",size:.204,rot:.146,v:832,start:!0},{x:8.317,y:1.8,z:.024,n:{x:.104,y:.3033,z:.9472},type:"jug",size:.173,rot:.17,v:309,start:!0},{x:8.067,y:.42,z:.237,n:{x:.1944,y:.0089,z:.9809},type:"foot",size:.067,rot:-.515,v:360,startFoot:!0},{x:8.477,y:.36,z:.163,n:{x:.257,y:-.1973,z:.946},type:"foot",size:.073,rot:.456,v:561,startFoot:!0},{x:8.205,y:2.348,z:.049,n:{x:.1583,y:-.1773,z:.9714},type:"jug",size:.214,rot:.101,v:304},{x:8.545,y:1.053,z:.089,n:{x:.1404,y:-.2337,z:.9621},type:"foot",size:.079,rot:.761,v:886},{x:7.768,y:1.073,z:.109,n:{x:-.0196,y:-.0173,z:.9997},type:"foot",size:.086,rot:-.083,v:411},{x:8.243,y:2.925,z:.082,n:{x:.0369,y:-.0262,z:.999},type:"sloper",size:.223,rot:.531,v:789},{x:8.557,y:1.614,z:.051,n:{x:.0402,y:.101,z:.9941},type:"foot",size:.084,rot:.434,v:910},{x:7.676,y:1.633,z:.105,n:{x:-.0947,y:.1302,z:.9869},type:"foot",size:.083,rot:-.005,v:365},{x:8.047,y:3.513,z:.024,n:{x:.0776,y:-.3979,z:.9142},type:"edge",size:.172,rot:-.139,v:15},{x:7.709,y:2.218,z:.062,n:{x:-.0599,y:-.1641,z:.9846},type:"foot",size:.073,rot:.777,v:595},{x:8.42,y:2.202,z:.002,n:{x:.1454,y:-.2327,z:.9616},type:"foot",size:.09,rot:-.942,v:306},{x:8.42,y:3.947,z:-.05,n:{x:.1935,y:.2147,z:.9573},type:"jug",size:.204,rot:.196,v:869},{x:8.56,y:2.8,z:.008,n:{x:.1703,y:.1034,z:.98},type:"foot",size:.089,rot:-1.002,v:763},{x:7.749,y:2.803,z:.121,n:{x:-.0532,y:.1162,z:.9918},type:"foot",size:.08,rot:1.336,v:217},{x:8.141,y:4.494,z:-.08,n:{x:-.038,y:-.3356,z:.9412},type:"edge",size:.163,rot:-.225,v:771},{x:8.436,y:3.241,z:.024,n:{x:.279,y:.1658,z:.9459},type:"foot",size:.083,rot:-.731,v:283},{x:7.648,y:3.243,z:.024,n:{x:-.154,y:.2786,z:.948},type:"foot",size:.083,rot:-.1,v:294},{x:8.46,y:5.034,z:-.069,n:{x:.2047,y:-.0246,z:.9785},type:"edge",size:.16,rot:-.642,v:948},{x:7.553,y:3.782,z:-.045,n:{x:-.1231,y:.0243,z:.9921},type:"foot",size:.075,rot:-.037,v:120},{x:8.195,y:5.473,z:-.091,n:{x:.286,y:.1082,z:.9521},type:"edge",size:.163,rot:.634,v:894},{x:7.657,y:4.308,z:-.099,n:{x:-.1062,y:.0103,z:.9943},type:"foot",size:.07,rot:-.024,v:948},{x:8.656,y:5.941,z:-.124,n:{x:-3e-4,y:-.2325,z:.9726},type:"jug",size:.205,rot:-.074,v:287},{x:8.678,y:4.633,z:-.098,n:{x:.0924,y:-.1705,z:.981},type:"foot",size:.07,rot:.551,v:70},{x:8.609,y:6.409,z:-.05,n:{x:.1076,y:-.1152,z:.9875},type:"pocket",size:.135,rot:-.234,v:962},{x:8.913,y:6.873,z:-.062,n:{x:-.0612,y:.0865,z:.9944},type:"pocket",size:.14,rot:.335,v:551},{x:9.193,y:5.687,z:-.178,n:{x:-.1044,y:.0696,z:.9921},type:"foot",size:.082,rot:.063,v:829},{x:8.699,y:7.392,z:-.094,n:{x:-.0541,y:-.0638,z:.9965},type:"crimp",size:.128,rot:.059,v:36},{x:9.453,y:6.165,z:-.197,n:{x:.1883,y:-.1547,z:.9699},type:"foot",size:.065,rot:.034,v:973},{x:9.238,y:7.88,z:-.085,n:{x:-.0745,y:-.3652,z:.928},type:"edge",size:.164,rot:-.627,v:787},{x:9.553,y:6.659,z:-.076,n:{x:.0548,y:-.3238,z:.9445},type:"foot",size:.07,rot:-.727,v:288},{x:8.942,y:8.347,z:-.05,n:{x:3e-4,y:.0964,z:.9953},type:"pocket",size:.137,rot:-.594,v:134},{x:9.576,y:7.153,z:-.105,n:{x:-.0646,y:-.3323,z:.9409},type:"foot",size:.087,rot:.861,v:546},{x:9.102,y:8.877,z:-.101,n:{x:-.0541,y:.3014,z:.952},type:"crimp",size:.123,rot:.016,v:143},{x:9.362,y:7.621,z:-.082,n:{x:.0097,y:.0832,z:.9965},type:"foot",size:.085,rot:1.308,v:998},{x:8.969,y:9.298,z:-.143,n:{x:-.0318,y:.225,z:.9738},type:"edge",size:.147,rot:.252,v:218},{x:8.753,y:8.086,z:-.052,n:{x:.1369,y:-.0961,z:.9859},type:"foot",size:.09,rot:.274,v:800},{x:9.266,y:9.746,z:-.288,n:{x:.1463,y:-.3166,z:.9372},type:"edge",size:.166,rot:-.447,v:503},{x:9.505,y:8.56,z:.004,n:{x:.0807,y:-.0675,z:.9945},type:"foot",size:.073,rot:1.391,v:321},{x:9.06,y:10.2,z:-.315,n:{x:-.1406,y:.0158,z:.9899},type:"top",size:.255,rot:.244,v:988,finish:!0},{x:9.593,y:8.165,z:-.011,n:{x:.1917,y:-.085,z:.9778},type:"edge",size:.147,rot:.53,v:506,extra:!0},{x:9.713,y:9.481,z:-.261,n:{x:-.0806,y:.217,z:.9728},type:"sloper",size:.203,rot:.099,v:97,extra:!0},{x:8.145,y:5.106,z:-.04,n:{x:.1261,y:.163,z:.9785},type:"crimp",size:.121,rot:.176,v:225,extra:!0},{x:8.939,y:4.358,z:-.146,n:{x:.0694,y:.1317,z:.9888},type:"edge",size:.149,rot:-.586,v:482,extra:!0},{x:8.415,y:8.191,z:-.042,n:{x:.049,y:-.0624,z:.9968},type:"foot",size:.075,rot:.52,v:846,extra:!0},{x:8.562,y:9.419,z:-.232,n:{x:-.145,y:.3551,z:.9235},type:"foot",size:.079,rot:-.401,v:457,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",14],["LF",15],["LH",16],["RF",17],["LF",18],["RH",19],["RF",10],["LF",20],["LH",21],["RF",13],["LF",22],["RH",23],["RF",24],["LF",16],["LH",25],["LF",19],["RF",19],["RH",26],["LF",21],["RF",27],["LH",28],["LF",23],["RF",29],["RH",30],["LF",25],["RF",31],["LH",32],["LF",26],["RF",33],["RH",34],["LF",28],["RF",35],["LH",36],["LF",37],["RF",30],["RH",38],["RF",39],["LF",32],["LH",40],["RH",40]],start:{LH:0,RH:1,LF:2,RF:3},top:40,seed:3610},"3-4":{id:"3-4",holds:[{x:12.056,y:1.7,z:-.241,n:{x:.0656,y:.2876,z:.9555},type:"jug",size:.194,rot:.118,v:39,start:!0},{x:12.456,y:1.8,z:-.266,n:{x:-.171,y:.0644,z:.9832},type:"jug",size:.201,rot:-.133,v:480,start:!0},{x:12.426,y:.42,z:-.019,n:{x:-.0117,y:.0621,z:.998},type:"foot",size:.069,rot:-1.187,v:656,startFoot:!0},{x:12.836,y:.36,z:.035,n:{x:-.0251,y:-.0719,z:.9971},type:"foot",size:.071,rot:-.611,v:117,startFoot:!0},{x:12.791,y:2.272,z:-.308,n:{x:-.1712,y:.0277,z:.9848},type:"jug",size:.212,rot:.001,v:149},{x:12.879,y:.963,z:-.119,n:{x:-.0421,y:.5128,z:.8575},type:"foot",size:.067,rot:-.275,v:21},{x:12.138,y:.997,z:-.13,n:{x:.1693,y:.4395,z:.8822},type:"foot",size:.089,rot:1.358,v:399},{x:12.041,y:2.83,z:-.405,n:{x:.0768,y:-.0123,z:.997},type:"pocket",size:.149,rot:-.051,v:980},{x:12.742,y:1.561,z:-.198,n:{x:-.2537,y:.0596,z:.9654},type:"foot",size:.084,rot:-1.211,v:90},{x:11.774,y:1.539,z:-.138,n:{x:.253,y:.1861,z:.9494},type:"foot",size:.076,rot:-.017,v:991},{x:12.18,y:3.448,z:-.348,n:{x:-.23,y:-.2953,z:.9273},type:"edge",size:.166,rot:-.326,v:661},{x:11.778,y:2.116,z:-.342,n:{x:.0121,y:.0551,z:.9984},type:"foot",size:.072,rot:-.912,v:339},{x:12.262,y:3.931,z:-.151,n:{x:.0053,y:-.3977,z:.9175},type:"crimp",size:.129,rot:-.489,v:918},{x:11.878,y:2.675,z:-.411,n:{x:.0085,y:-.1106,z:.9938},type:"foot",size:.068,rot:-.865,v:568},{x:12.709,y:2.744,z:-.349,n:{x:-.0962,y:-.0829,z:.9919},type:"foot",size:.084,rot:-1.188,v:851},{x:12.258,y:4.545,z:-.128,n:{x:.1578,y:-.123,z:.9798},type:"crimp",size:.119,rot:-.56,v:620},{x:12.554,y:3.23,z:-.325,n:{x:-.2781,y:-.1433,z:.9498},type:"foot",size:.068,rot:.355,v:520},{x:11.809,y:3.23,z:-.388,n:{x:.1252,y:-.1071,z:.9863},type:"foot",size:.079,rot:1.265,v:682},{x:11.894,y:5.028,z:-.038,n:{x:.0068,y:.0978,z:.9952},type:"edge",size:.153,rot:.405,v:692},{x:11.968,y:3.832,z:-.176,n:{x:-.0624,y:-.4144,z:.9079},type:"foot",size:.071,rot:-.343,v:745},{x:12.743,y:3.832,z:-.223,n:{x:.0757,y:-.2376,z:.9684},type:"foot",size:.073,rot:1.106,v:558},{x:12.405,y:5.633,z:-.049,n:{x:-.0435,y:.109,z:.9931},type:"sloper",size:.211,rot:.496,v:895},{x:12.291,y:4.282,z:-.105,n:{x:.1173,y:.0565,z:.9915},type:"foot",size:.088,rot:.279,v:824},{x:12.806,y:4.309,z:-.164,n:{x:.1536,y:.0202,z:.9879},type:"foot",size:.081,rot:-.229,v:212},{x:12.35,y:6.18,z:-.082,n:{x:.0423,y:-.0205,z:.9989},type:"edge",size:.157,rot:-.077,v:272},{x:12.703,y:4.925,z:-.039,n:{x:.0522,y:-.0246,z:.9983},type:"foot",size:.083,rot:-.017,v:594},{x:12.203,y:4.868,z:-.045,n:{x:-.0398,y:-.0357,z:.9986},type:"foot",size:.067,rot:.894,v:39},{x:12.73,y:6.765,z:-.104,n:{x:-.0639,y:.0589,z:.9962},type:"edge",size:.143,rot:-.163,v:463},{x:12.24,y:5.471,z:-.054,n:{x:-.0707,y:-.0093,z:.9975},type:"foot",size:.085,rot:-.716,v:826},{x:13.04,y:5.474,z:-.09,n:{x:.0925,y:.0873,z:.9919},type:"foot",size:.078,rot:-.653,v:309},{x:12.633,y:7.227,z:-.213,n:{x:.0366,y:.0778,z:.9963},type:"edge",size:.15,rot:-.486,v:735},{x:13.009,y:6.04,z:-.124,n:{x:.1289,y:-.031,z:.9912},type:"foot",size:.077,rot:.779,v:41},{x:12.188,y:6.004,z:-.073,n:{x:.1067,y:-.0193,z:.9941},type:"foot",size:.073,rot:.158,v:14},{x:12.804,y:7.771,z:-.363,n:{x:.0067,y:.5021,z:.8648},type:"edge",size:.157,rot:.045,v:257},{x:12.831,y:6.526,z:-.1,n:{x:.0576,y:.0075,z:.9983},type:"foot",size:.079,rot:-1.038,v:702},{x:12.006,y:6.506,z:-.094,n:{x:-.0959,y:.1825,z:.9785},type:"foot",size:.067,rot:-.557,v:157},{x:12.746,y:8.309,z:-.358,n:{x:-.1046,y:.0521,z:.9931},type:"edge",size:.14,rot:-.385,v:280},{x:12.315,y:7.049,z:-.176,n:{x:-.0428,y:.2428,z:.9691},type:"foot",size:.078,rot:.447,v:394},{x:13.097,y:7.042,z:-.219,n:{x:.2195,y:.5934,z:.7744},type:"foot",size:.074,rot:-.57,v:70},{x:13.151,y:8.827,z:-.41,n:{x:.1376,y:.0373,z:.9898},type:"pocket",size:.13,rot:-.415,v:526},{x:12.644,y:7.606,z:-.286,n:{x:.1167,y:.2389,z:.964},type:"foot",size:.087,rot:1.126,v:316},{x:12.935,y:9.289,z:-.356,n:{x:.217,y:-.0585,z:.9744},type:"crimp",size:.124,rot:-.36,v:96},{x:13.353,y:9.826,z:-.324,n:{x:.0591,y:-.1957,z:.9789},type:"edge",size:.161,rot:.093,v:492},{x:13.208,y:8.393,z:-.341,n:{x:-.009,y:.0849,z:.9964},type:"foot",size:.07,rot:-1.108,v:323},{x:13.032,y:10.322,z:-.233,n:{x:-.0365,y:-.0833,z:.9959},type:"pocket",size:.149,rot:-.412,v:13},{x:12.649,y:9.006,z:-.354,n:{x:-.0188,y:.1554,z:.9877},type:"foot",size:.071,rot:-.699,v:466},{x:13.146,y:10.8,z:-.258,n:{x:-.123,y:.2003,z:.972},type:"top",size:.267,rot:.106,v:226,finish:!0},{x:13.337,y:9.124,z:-.469,n:{x:.0296,y:-.0982,z:.9947},type:"foot",size:.065,rot:-1.046,v:644},{x:13.902,y:8.643,z:-.411,n:{x:-.1131,y:.2402,z:.9641},type:"edge",size:.146,rot:.109,v:629,extra:!0},{x:13.557,y:7.926,z:-.329,n:{x:-.0421,y:-.0295,z:.9987},type:"foot",size:.066,rot:.624,v:792,extra:!0},{x:11.435,y:4.494,z:-.09,n:{x:-.0608,y:-.1001,z:.9931},type:"edge",size:.15,rot:-.058,v:517,extra:!0},{x:11.461,y:1.854,z:-.169,n:{x:.2862,y:.2909,z:.9129},type:"foot",size:.075,rot:-1.224,v:102,extra:!0},{x:11.591,y:5.993,z:-.097,n:{x:-.0459,y:-.0905,z:.9948},type:"crimp",size:.11,rot:.461,v:656,extra:!0},{x:13.807,y:9.739,z:-.348,n:{x:.1476,y:-.4953,z:.8561},type:"edge",size:.168,rot:.681,v:950,extra:!0},{x:12.459,y:.965,z:-.144,n:{x:.0108,y:.4542,z:.8908},type:"foot",size:.088,rot:.563,v:72,extra:!0}],beta:[["RH",4],["RF",5],["LF",6],["LH",7],["RF",8],["LF",9],["RH",10],["LF",0],["RF",1],["LF",11],["LH",12],["RF",4],["LF",13],["RF",14],["RH",15],["LF",7],["RF",16],["LF",17],["LH",18],["LF",10],["RF",10],["LF",19],["RF",20],["RH",21],["LF",22],["RF",23],["LH",24],["LF",15],["RF",25],["LF",26],["RH",27],["LF",28],["RF",29],["LH",30],["LF",21],["RF",31],["LF",32],["RH",33],["LF",24],["RF",34],["LF",35],["LH",36],["LF",37],["RF",38],["RH",39],["RF",30],["LF",30],["LF",40],["LH",41],["RF",33],["LF",33],["RH",42],["LF",36],["RF",43],["LH",44],["LF",45],["RF",39],["LH",46],["RF",47],["RH",46]],start:{LH:0,RH:1,LF:2,RF:3},top:46,seed:4423}},decor:{gym:[{x:-9.73,y:2.69,z:.051,n:{x:.0385,y:.0022,z:.9993},type:"edge",size:.16,rot:.236,v:287,color:"moss"},{x:-10.16,y:3.722,z:.125,n:{x:-.0157,y:-.0192,z:.9997},type:"crimp",size:.118,rot:.324,v:754,color:"moss"},{x:-9.639,y:8.701,z:.801,n:{x:.1117,y:-.0992,z:.9888},type:"crimp",size:.123,rot:.504,v:200,color:"moss"},{x:-9.587,y:1.249,z:.023,n:{x:-.0103,y:-.0064,z:.9999},type:"edge",size:.149,rot:-.527,v:210,color:"moss"},{x:-10.362,y:2.005,z:.043,n:{x:-.0098,y:-.0599,z:.9982},type:"sloper",size:.226,rot:.092,v:491,color:"moss"},{x:-9.165,y:3.384,z:.077,n:{x:.0268,y:-.083,z:.9962},type:"jug",size:.213,rot:-.21,v:660,color:"moss"},{x:-9.276,y:.549,z:.01,n:{x:0,y:-.0187,z:.9998},type:"edge",size:.144,rot:-.016,v:600,color:"moss"},{x:-9.387,y:4.332,z:.149,n:{x:-.0157,y:-.0192,z:.9997},type:"foot",size:.08,rot:1.337,v:223,color:"moss"},{x:-9.163,y:8.693,z:.746,n:{x:.1117,y:-.0992,z:.9888},type:"jug",size:.188,rot:.134,v:187,color:"moss"},{x:-9.15,y:6.09,z:.39,n:{x:-.0691,y:-.1701,z:.983},type:"foot",size:.07,rot:.906,v:863,color:"moss"},{x:-10.385,y:6.865,z:.438,n:{x:.0232,y:-.2346,z:.9718},type:"foot",size:.076,rot:1.085,v:985,color:"moss"},{x:-9.415,y:5.391,z:.25,n:{x:-.0691,y:-.1701,z:.983},type:"sloper",size:.249,rot:-.664,v:334,color:"moss"},{x:-9.532,y:6.655,z:.411,n:{x:-.0787,y:-.0775,z:.9939},type:"edge",size:.157,rot:.224,v:417,color:"moss"},{x:-10.303,y:6.201,z:.315,n:{x:-.0787,y:-.0775,z:.9939},type:"pinch",size:.122,rot:.179,v:998,color:"moss"},{x:-5.54,y:4.959,z:.141,n:{x:0,y:-.3195,z:.9476},type:"edge",size:.165,rot:-.682,v:638,color:"coral"},{x:-5.473,y:6.642,z:.591,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.172,v:862,color:"coral"},{x:-4.913,y:4.799,z:.086,n:{x:.0086,y:-.3128,z:.9498},type:"jug",size:.213,rot:-.033,v:762,color:"coral"},{x:-4.702,y:7.636,z:.721,n:{x:.0278,y:-.1515,z:.9881},type:"edge",size:.149,rot:-.657,v:490,color:"coral"},{x:-5.233,y:7.674,z:.669,n:{x:-.1098,y:-.0248,z:.9936},type:"foot",size:.076,rot:-.474,v:173,color:"coral"},{x:-4.815,y:8.459,z:.806,n:{x:.0472,y:-.0838,z:.9954},type:"jug",size:.189,rot:.023,v:508,color:"coral"},{x:-4.977,y:1.268,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"edge",size:.146,rot:.538,v:123,color:"coral"},{x:-5.65,y:.82,z:.021,n:{x:.0055,y:-.0341,z:.9994},type:"pinch",size:.122,rot:-.596,v:765,color:"coral"},{x:-5.88,y:7.938,z:.658,n:{x:-.1017,y:-.2906,z:.9514},type:"crimp",size:.104,rot:-.073,v:244,color:"coral"},{x:-5.571,y:2.038,z:.028,n:{x:.0059,y:.0142,z:.9999},type:"sloper",size:.237,rot:-.402,v:120,color:"coral"},{x:-5.861,y:7.131,z:.586,n:{x:-.1098,y:-.0248,z:.9936},type:"sloper",size:.227,rot:.072,v:680,color:"coral"},{x:-5.403,y:1.201,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"sloper",size:.216,rot:.061,v:50,color:"coral"},{x:-4.502,y:6.388,z:.524,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.101,v:218,color:"coral"},{x:-4.934,y:2.599,z:.021,n:{x:0,y:.0056,z:1},type:"edge",size:.162,rot:-.466,v:667,color:"coral"},{x:-4.477,y:.446,z:.01,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.07,rot:-1.375,v:384,color:"coral"},{x:-5.413,y:7.063,z:.634,n:{x:-.1098,y:-.0248,z:.9936},type:"jug",size:.216,rot:-.203,v:153,color:"coral"},{x:-1.338,y:7.506,z:.562,n:{x:-.0223,y:-.1227,z:.9922},type:"edge",size:.155,rot:-.068,v:264,color:"moss"},{x:-.541,y:2.954,z:.089,n:{x:.1043,y:-.0127,z:.9945},type:"foot",size:.082,rot:1.389,v:567,color:"moss"},{x:-1.083,y:5.768,z:.291,n:{x:.0647,y:-.0601,z:.9961},type:"pinch",size:.122,rot:.365,v:618,color:"moss"},{x:-1.189,y:2.301,z:.123,n:{x:.0153,y:-.1292,z:.9915},type:"edge",size:.162,rot:.424,v:761,color:"moss"},{x:-1.004,y:7.15,z:.525,n:{x:-.0223,y:-.1227,z:.9922},type:"pinch",size:.129,rot:.402,v:684,color:"moss"},{x:-1.081,y:1.346,z:.009,n:{x:9e-4,y:-.0075,z:1},type:"jug",size:.184,rot:-.067,v:783,color:"moss"},{x:-1.575,y:4.107,z:.207,n:{x:.0078,y:.0395,z:.9992},type:"pinch",size:.153,rot:.263,v:471,color:"moss"},{x:-1.911,y:6.871,z:.471,n:{x:-.0223,y:-.1227,z:.9922},type:"sloper",size:.22,rot:-.421,v:656,color:"moss"},{x:-.551,y:7.78,z:.643,n:{x:-.0177,y:-.2619,z:.9649},type:"crimp",size:.111,rot:.037,v:301,color:"moss"},{x:-1.044,y:6.67,z:.462,n:{x:.0631,y:-.2088,z:.9759},type:"pinch",size:.129,rot:-.144,v:514,color:"moss"},{x:-.704,y:4.403,z:.188,n:{x:.0078,y:.0395,z:.9992},type:"foot",size:.087,rot:-.683,v:991,color:"moss"},{x:-.598,y:2.257,z:.086,n:{x:.1043,y:-.0127,z:.9945},type:"sloper",size:.239,rot:-.464,v:437,color:"moss"},{x:-1.386,y:4.764,z:.206,n:{x:.0078,y:-.1231,z:.9924},type:"crimp",size:.125,rot:.17,v:277,color:"moss"},{x:-1.894,y:4.845,z:.215,n:{x:-.0551,y:-.1268,z:.9904},type:"sloper",size:.256,rot:.076,v:383,color:"moss"},{x:-1.339,y:3.278,z:.183,n:{x:.104,y:-.0675,z:.9923},type:"foot",size:.079,rot:-.521,v:637,color:"moss"},{x:2.559,y:4.986,z:.143,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.158,rot:.117,v:170,color:"mineral"},{x:3.404,y:5.241,z:.23,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.116,rot:-.495,v:521,color:"mineral"},{x:2.879,y:.444,z:.036,n:{x:-.0088,y:-.0662,z:.9978},type:"sloper",size:.213,rot:-.277,v:737,color:"mineral"},{x:2.79,y:3.672,z:.236,n:{x:-.064,y:.1353,z:.9887},type:"edge",size:.149,rot:-.203,v:678,color:"mineral"},{x:2.717,y:1.668,z:.126,n:{x:-.0079,y:-.1211,z:.9926},type:"pinch",size:.155,rot:-.416,v:115,color:"mineral"},{x:2.606,y:.698,z:.051,n:{x:-.0088,y:-.0662,z:.9978},type:"pinch",size:.136,rot:-.636,v:283,color:"mineral"},{x:2.198,y:5.992,z:.248,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.163,rot:.157,v:89,color:"mineral"},{x:3.563,y:6.198,z:.301,n:{x:-.0075,y:-.2443,z:.9697},type:"sloper",size:.251,rot:-.35,v:263,color:"mineral"},{x:3.526,y:.483,z:.04,n:{x:0,y:-.0818,z:.9966},type:"crimp",size:.125,rot:.422,v:713,color:"mineral"},{x:2.997,y:5.045,z:.179,n:{x:-.0641,y:-.1259,z:.99},type:"jug",size:.18,rot:.05,v:101,color:"mineral"},{x:3.543,y:1.59,z:.124,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.216,rot:-.034,v:719,color:"mineral"},{x:2.476,y:8.373,z:.703,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.208,rot:-.29,v:84,color:"mineral"},{x:3.109,y:8.199,z:.699,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.251,rot:.142,v:359,color:"mineral"},{x:3.176,y:4.692,z:.146,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.107,rot:.05,v:666,color:"mineral"},{x:3.553,y:7.682,z:.631,n:{x:-.0386,y:-.1631,z:.9859},type:"foot",size:.071,rot:1.062,v:564,color:"mineral"},{x:6.142,y:2.465,z:.051,n:{x:.0462,y:.0124,z:.9989},type:"foot",size:.067,rot:-.75,v:581,color:"ochre"},{x:6.335,y:6.745,z:.403,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.083,rot:-.078,v:986,color:"ochre"},{x:6.876,y:2.007,z:.044,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.206,rot:-.25,v:994,color:"ochre"},{x:6.115,y:3.049,z:.091,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:1.082,v:694,color:"ochre"},{x:7.36,y:7.168,z:.518,n:{x:-.032,y:-.2118,z:.9768},type:"edge",size:.147,rot:-.126,v:677,color:"ochre"},{x:7.002,y:7.932,z:.673,n:{x:.0205,y:-.206,z:.9783},type:"foot",size:.066,rot:-.647,v:424,color:"ochre"},{x:7.196,y:2.675,z:.039,n:{x:-.0719,y:-.0475,z:.9963},type:"sloper",size:.248,rot:.593,v:241,color:"ochre"},{x:7.516,y:1.698,z:.049,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.212,rot:.035,v:817,color:"ochre"},{x:7.479,y:5.384,z:.206,n:{x:-.05,y:-.1577,z:.9862},type:"crimp",size:.114,rot:-.265,v:578,color:"ochre"},{x:7.302,y:2.238,z:.037,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.159,rot:.197,v:39,color:"ochre"},{x:6.58,y:2.835,z:.027,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.143,rot:-.042,v:574,color:"ochre"},{x:7.348,y:3.705,z:.063,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:-1.174,v:622,color:"ochre"},{x:7.022,y:4.296,z:.054,n:{x:-.0506,y:-.0122,z:.9986},type:"jug",size:.188,rot:.101,v:961,color:"ochre"},{x:7.064,y:5.606,z:.22,n:{x:-.05,y:-.1577,z:.9862},type:"sloper",size:.225,rot:-.36,v:763,color:"ochre"},{x:10.035,y:5.718,z:.399,n:{x:-.0073,y:-.1954,z:.9807},type:"jug",size:.206,rot:-.097,v:338,color:"terracotta"},{x:9.567,y:8.655,z:.804,n:{x:-.0301,y:-.0879,z:.9957},type:"foot",size:.073,rot:1.4,v:490,color:"terracotta"},{x:10.007,y:8.441,z:.783,n:{x:.0363,y:-.1713,z:.9845},type:"jug",size:.192,rot:.182,v:373,color:"terracotta"},{x:9.914,y:4.306,z:.141,n:{x:.0848,y:.0959,z:.9918},type:"pinch",size:.133,rot:.233,v:59,color:"terracotta"},{x:9.9,y:3.634,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"crimp",size:.12,rot:-.568,v:501,color:"terracotta"},{x:10.559,y:.677,z:.056,n:{x:-.0263,y:-.0999,z:.9947},type:"edge",size:.174,rot:-.599,v:485,color:"terracotta"},{x:10.532,y:3.987,z:.119,n:{x:.0848,y:.0959,z:.9918},type:"crimp",size:.118,rot:.639,v:795,color:"terracotta"},{x:9.633,y:1.664,z:.102,n:{x:-.0319,y:-.0152,z:.9994},type:"sloper",size:.217,rot:-.333,v:192,color:"terracotta"},{x:9.895,y:1.393,z:.106,n:{x:-.0319,y:-.0152,z:.9994},type:"edge",size:.166,rot:-.286,v:683,color:"terracotta"},{x:10.225,y:3.206,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"foot",size:.08,rot:.375,v:214,color:"terracotta"}],crag:[{x:7.951,y:7.757,z:-.624,n:{x:-.1199,y:.3254,z:.9379},type:"foot",size:.087,rot:-.52,v:430},{x:6.896,y:11.462,z:-.858,n:{x:-.087,y:.0408,z:.9954},type:"foot",size:.074,rot:.976,v:910},{x:5.173,y:1.081,z:.24,n:{x:-.0973,y:.03,z:.9948},type:"sloper",size:.213,rot:-.58,v:69},{x:3.37,y:7.89,z:-.684,n:{x:.0636,y:.0426,z:.9971},type:"edge",size:.152,rot:.451,v:513},{x:-1.873,y:10.38,z:-1.104,n:{x:-.0509,y:.2131,z:.9757},type:"sloper",size:.251,rot:.178,v:77},{x:1.621,y:10.515,z:-.966,n:{x:.1081,y:.3658,z:.9244},type:"edge",size:.155,rot:.632,v:698},{x:2.153,y:2.539,z:-.323,n:{x:-.3011,y:.0953,z:.9488},type:"sloper",size:.242,rot:-.2,v:681},{x:5.848,y:8.974,z:-.792,n:{x:-.0283,y:-7e-4,z:.9996},type:"foot",size:.067,rot:.107,v:484},{x:2.318,y:3.12,z:-.335,n:{x:.0451,y:-.0323,z:.9985},type:"edge",size:.177,rot:-.063,v:848},{x:1.218,y:3.279,z:-.329,n:{x:.3255,y:-.186,z:.9271},type:"foot",size:.08,rot:1.185,v:834},{x:-.683,y:2.38,z:-.346,n:{x:.2329,y:.1479,z:.9612},type:"foot",size:.086,rot:-.582,v:649},{x:-2.316,y:6.791,z:-.625,n:{x:-.1004,y:.1434,z:.9846},type:"foot",size:.076,rot:.266,v:588},{x:.846,y:10.892,z:-.949,n:{x:.1023,y:.2993,z:.9487},type:"foot",size:.072,rot:-.655,v:386},{x:7.372,y:1.061,z:-.2,n:{x:.6811,y:.4318,z:.5913},type:"sloper",size:.245,rot:-.383,v:811},{x:.81,y:7.103,z:-.5,n:{x:-.0263,y:.0933,z:.9953},type:"foot",size:.089,rot:.644,v:344},{x:12.358,y:4.965,z:-.546,n:{x:-.1115,y:.0871,z:.9899},type:"foot",size:.081,rot:1.371,v:129},{x:12.422,y:3.376,z:-.268,n:{x:-.0638,y:.193,z:.9791},type:"edge",size:.179,rot:.36,v:14},{x:.301,y:1.292,z:-.384,n:{x:.2708,y:-.1502,z:.9508},type:"edge",size:.146,rot:.306,v:680},{x:13.543,y:3.153,z:-.221,n:{x:.2033,y:.0131,z:.979},type:"pocket",size:.131,rot:.288,v:586},{x:5.844,y:12.405,z:-1.017,n:{x:-.1661,y:.3509,z:.9216},type:"edge",size:.145,rot:-.375,v:26},{x:8.749,y:11.732,z:-.895,n:{x:.105,y:-.0997,z:.9895},type:"pocket",size:.129,rot:-.045,v:559},{x:2.816,y:6.698,z:-.646,n:{x:.0928,y:.0058,z:.9957},type:"edge",size:.14,rot:.161,v:901},{x:10.441,y:3.205,z:-.001,n:{x:.0975,y:-.0775,z:.9922},type:"pocket",size:.139,rot:-.047,v:479},{x:9.882,y:5.258,z:-.221,n:{x:.1237,y:.1554,z:.9801},type:"edge",size:.155,rot:.168,v:636},{x:11.382,y:8.893,z:-.948,n:{x:.2233,y:-.2535,z:.9412},type:"edge",size:.147,rot:.604,v:131},{x:1.23,y:3.868,z:-.327,n:{x:.1265,y:.0604,z:.9901},type:"edge",size:.161,rot:.179,v:637},{x:-1.244,y:12.331,z:-.866,n:{x:.1046,y:.0687,z:.9921},type:"edge",size:.17,rot:-.58,v:761},{x:11.577,y:3.016,z:-.029,n:{x:.0731,y:.2185,z:.9731},type:"foot",size:.065,rot:-.421,v:791},{x:4.558,y:.355,z:-.033,n:{x:-.1398,y:.059,z:.9884},type:"pocket",size:.141,rot:-.299,v:722},{x:10.139,y:11.915,z:-1.147,n:{x:-.0451,y:.3569,z:.9331},type:"foot",size:.067,rot:.575,v:409},{x:-1.961,y:1.384,z:-.172,n:{x:.2784,y:.0876,z:.9565},type:"edge",size:.179,rot:.079,v:66},{x:13.102,y:5.954,z:-.604,n:{x:-.3503,y:.2544,z:.9014},type:"edge",size:.151,rot:.575,v:296},{x:-.618,y:3.166,z:-.316,n:{x:.1802,y:.1787,z:.9673},type:"foot",size:.071,rot:-.421,v:827},{x:12.048,y:11.809,z:-1.139,n:{x:-.2401,y:.1059,z:.965},type:"foot",size:.077,rot:-1.114,v:647},{x:9.102,y:12.098,z:-1.033,n:{x:.326,y:.1265,z:.9369},type:"foot",size:.08,rot:.998,v:903},{x:7.208,y:10.151,z:-.77,n:{x:-.029,y:.1967,z:.98},type:"foot",size:.067,rot:-.752,v:624},{x:-.535,y:1.353,z:-.309,n:{x:.2113,y:.1697,z:.9626},type:"pocket",size:.134,rot:-.007,v:75},{x:11.735,y:2.291,z:-.018,n:{x:-.127,y:.1169,z:.985},type:"pocket",size:.137,rot:-.32,v:642},{x:3.841,y:8.662,z:-.747,n:{x:.2062,y:.1527,z:.9665},type:"foot",size:.07,rot:-1.068,v:738},{x:2.707,y:7.244,z:-.609,n:{x:.2682,y:.0302,z:.9629},type:"edge",size:.145,rot:.541,v:70},{x:6.423,y:12.201,z:-.948,n:{x:-.2368,y:.0172,z:.9714},type:"pocket",size:.15,rot:-.429,v:980},{x:4.732,y:1.387,z:.143,n:{x:-.5031,y:0,z:.8642},type:"edge",size:.141,rot:.326,v:671},{x:3.548,y:5.695,z:-.644,n:{x:-.2304,y:-.0442,z:.9721},type:"edge",size:.141,rot:-.442,v:540},{x:-1.408,y:2.327,z:-.211,n:{x:.1429,y:.1569,z:.9772},type:"pocket",size:.13,rot:-.596,v:161},{x:13.325,y:5.153,z:-.421,n:{x:-.1997,y:.1786,z:.9634},type:"sloper",size:.232,rot:.195,v:233},{x:5.159,y:11.178,z:-1.137,n:{x:.0079,y:.1088,z:.994},type:"foot",size:.081,rot:1.374,v:388},{x:-.864,y:6.405,z:-.616,n:{x:.1054,y:.1966,z:.9748},type:"pocket",size:.141,rot:.643,v:633},{x:13.052,y:10.959,z:-.803,n:{x:-.0883,y:.1108,z:.9899},type:"foot",size:.079,rot:.783,v:606},{x:8.751,y:9.165,z:-1.035,n:{x:-.12,y:.2353,z:.9645},type:"foot",size:.07,rot:-.739,v:900},{x:14.401,y:1.54,z:.084,n:{x:.207,y:-.0156,z:.9782},type:"edge",size:.152,rot:-.556,v:368},{x:6.791,y:5.185,z:-.357,n:{x:.1667,y:.1534,z:.974},type:"edge",size:.171,rot:.556,v:834},{x:13.71,y:5.368,z:-.361,n:{x:.0394,y:-.0148,z:.9991},type:"sloper",size:.222,rot:.307,v:504},{x:8.617,y:11.071,z:-.801,n:{x:.1285,y:.1915,z:.973},type:"foot",size:.084,rot:.042,v:996},{x:.124,y:2.62,z:-.43,n:{x:.3487,y:-.1257,z:.9288},type:"foot",size:.07,rot:-.036,v:903},{x:-1.873,y:2.031,z:-.164,n:{x:.0649,y:-.12,z:.9907},type:"edge",size:.158,rot:-.276,v:336},{x:8.324,y:6.328,z:-.62,n:{x:.1118,y:.0289,z:.9933},type:"edge",size:.158,rot:.251,v:812},{x:11.03,y:11.06,z:-.874,n:{x:-.1679,y:.0204,z:.9856},type:"pocket",size:.137,rot:.508,v:69},{x:5.731,y:.406,z:.278,n:{x:-.1925,y:-.0579,z:.9796},type:"edge",size:.149,rot:.511,v:64},{x:12.384,y:6.23,z:-.78,n:{x:.0043,y:.1831,z:.9831},type:"pocket",size:.128,rot:.695,v:85},{x:10.563,y:9.657,z:-.738,n:{x:-.2312,y:-.0217,z:.9727},type:"sloper",size:.253,rot:.653,v:983},{x:2.655,y:6.254,z:-.618,n:{x:.138,y:-.0073,z:.9904},type:"sloper",size:.205,rot:.681,v:711},{x:2.342,y:7.567,z:-.539,n:{x:.2652,y:.0858,z:.9604},type:"edge",size:.151,rot:.071,v:526},{x:12.38,y:9.318,z:-.928,n:{x:-5e-4,y:.074,z:.9973},type:"edge",size:.164,rot:.591,v:941},{x:7.373,y:5.093,z:-.367,n:{x:-.1574,y:.1348,z:.9783},type:"pocket",size:.139,rot:.057,v:286},{x:10.644,y:1.728,z:-.123,n:{x:-.0118,y:-.2449,z:.9695},type:"edge",size:.178,rot:-.525,v:51},{x:10.62,y:2.259,z:-.042,n:{x:-.2017,y:-.2499,z:.947},type:"edge",size:.157,rot:.699,v:977},{x:14.306,y:11.727,z:-1.031,n:{x:-.2463,y:.3277,z:.9121},type:"sloper",size:.208,rot:-.11,v:489},{x:14.055,y:11.03,z:-.823,n:{x:.0515,y:.2327,z:.9712},type:"sloper",size:.209,rot:.362,v:450},{x:6.45,y:5.126,z:-.352,n:{x:-.1415,y:.1083,z:.984},type:"foot",size:.072,rot:-.38,v:187},{x:-.83,y:8.928,z:-.883,n:{x:-.2035,y:.3686,z:.907},type:"sloper",size:.252,rot:-.482,v:491},{x:3.071,y:5.208,z:-.721,n:{x:-.1369,y:.0656,z:.9884},type:"sloper",size:.225,rot:.348,v:201},{x:14.232,y:8.07,z:-.636,n:{x:.0257,y:.2781,z:.9602},type:"edge",size:.162,rot:-.388,v:540},{x:12.806,y:8.033,z:-.769,n:{x:-.0183,y:.0326,z:.9993},type:"foot",size:.081,rot:1.053,v:174},{x:13.547,y:7.637,z:-.744,n:{x:-.1171,y:-.084,z:.9896},type:"foot",size:.067,rot:-.81,v:586},{x:7.988,y:12.375,z:-.883,n:{x:-.0971,y:.0083,z:.9952},type:"edge",size:.151,rot:-.04,v:136},{x:-1.539,y:7.192,z:-.687,n:{x:.1433,y:-.0149,z:.9896},type:"foot",size:.089,rot:-.964,v:307},{x:10.329,y:2.682,z:-.094,n:{x:-.3751,y:-.0173,z:.9268},type:"foot",size:.083,rot:.1,v:855},{x:7.009,y:5.907,z:-.434,n:{x:-.4731,y:-.3873,z:.7913},type:"sloper",size:.226,rot:.195,v:914},{x:13.746,y:6.837,z:-.613,n:{x:-.4622,y:.3141,z:.8293},type:"pocket",size:.13,rot:.314,v:623},{x:-.639,y:4.774,z:-.35,n:{x:.0765,y:.1137,z:.9906},type:"foot",size:.081,rot:1.461,v:140}],canyon:[{x:7.864,y:10.635,z:-.506,n:{x:-.16,y:.0727,z:.9844},type:"sloper",size:.203,rot:.031,v:278},{x:-.462,y:4.642,z:-.19,n:{x:.2139,y:.0979,z:.9719},type:"edge",size:.177,rot:.327,v:295},{x:9.722,y:2.085,z:-.235,n:{x:.1003,y:-.1652,z:.9811},type:"pocket",size:.122,rot:.296,v:5},{x:14.98,y:1.899,z:.024,n:{x:.0206,y:.4502,z:.8927},type:"pocket",size:.122,rot:.63,v:146},{x:14.254,y:7.324,z:-.44,n:{x:.1291,y:-.1839,z:.9744},type:"edge",size:.173,rot:.342,v:284},{x:.857,y:8.218,z:-.328,n:{x:.0719,y:-.0568,z:.9958},type:"foot",size:.071,rot:-.232,v:999},{x:1.77,y:7.803,z:-.301,n:{x:.1287,y:-.2771,z:.9522},type:"pocket",size:.13,rot:-.013,v:82},{x:5.743,y:8.813,z:-.399,n:{x:.0144,y:.3657,z:.9306},type:"foot",size:.066,rot:.691,v:205},{x:14.722,y:4.259,z:-.222,n:{x:-.2944,y:.2896,z:.9107},type:"edge",size:.175,rot:.259,v:721},{x:10.244,y:2.921,z:-.217,n:{x:-.1749,y:.0927,z:.9802},type:"edge",size:.14,rot:-.609,v:155},{x:14.105,y:5.35,z:-.187,n:{x:-.1964,y:-.015,z:.9804},type:"edge",size:.148,rot:-.329,v:41},{x:7.924,y:5.883,z:-.088,n:{x:-.018,y:-.1637,z:.9863},type:"pocket",size:.124,rot:.062,v:773},{x:6.202,y:6.47,z:-.121,n:{x:-.1264,y:-.0471,z:.9909},type:"edge",size:.18,rot:-.671,v:345},{x:.458,y:11.628,z:-.283,n:{x:-.0841,y:.2965,z:.9513},type:"sloper",size:.221,rot:-.519,v:288},{x:10.753,y:6.068,z:-.179,n:{x:-.0112,y:.1826,z:.9831},type:"edge",size:.178,rot:-.308,v:16},{x:6.935,y:3.284,z:-.032,n:{x:.2222,y:.2805,z:.9338},type:"sloper",size:.255,rot:-.336,v:491},{x:7.812,y:9.249,z:-.346,n:{x:-.0486,y:.2371,z:.9703},type:"foot",size:.085,rot:-1.104,v:867},{x:-.753,y:9.588,z:-.397,n:{x:.111,y:.2969,z:.9484},type:"pocket",size:.128,rot:-.6,v:841},{x:.616,y:9.2,z:-.444,n:{x:.0909,y:.0793,z:.9927},type:"foot",size:.075,rot:-.205,v:13},{x:14.005,y:2.954,z:-.287,n:{x:-.1686,y:.1927,z:.9667},type:"edge",size:.154,rot:-.016,v:895},{x:6.968,y:8.501,z:-.258,n:{x:-.1957,y:.0519,z:.9793},type:"sloper",size:.25,rot:-.189,v:185},{x:11.325,y:.571,z:-.012,n:{x:-.0666,y:-.0465,z:.9967},type:"sloper",size:.236,rot:.508,v:639},{x:10.657,y:7.345,z:-.173,n:{x:.0946,y:-.0742,z:.9928},type:"foot",size:.084,rot:-1.381,v:721},{x:11.085,y:.818,z:-.007,n:{x:-.0419,y:.1201,z:.9919},type:"foot",size:.084,rot:1.461,v:106},{x:-.695,y:4.32,z:-.147,n:{x:.2396,y:.1621,z:.9572},type:"pocket",size:.148,rot:.243,v:821},{x:5.787,y:6.156,z:-.158,n:{x:.011,y:-.0976,z:.9952},type:"foot",size:.08,rot:1.358,v:688},{x:-.917,y:10.029,z:-.317,n:{x:.0674,y:.1386,z:.988},type:"foot",size:.079,rot:.248,v:256},{x:7.828,y:6.434,z:.006,n:{x:.1064,y:-.0369,z:.9936},type:"edge",size:.169,rot:.682,v:509},{x:-.813,y:3.45,z:-.113,n:{x:.3049,y:.336,z:.8912},type:"pocket",size:.138,rot:.674,v:345},{x:3.202,y:3.906,z:-.19,n:{x:.0581,y:.068,z:.996},type:"edge",size:.162,rot:.661,v:634},{x:8.623,y:11.028,z:-.429,n:{x:.0775,y:-.5297,z:.8446},type:"edge",size:.155,rot:-.181,v:864},{x:11.976,y:7.51,z:-.211,n:{x:.0122,y:.1931,z:.9811},type:"sloper",size:.249,rot:.318,v:39},{x:7.15,y:7.151,z:-.059,n:{x:-.0161,y:-.3505,z:.9364},type:"edge",size:.14,rot:.378,v:263},{x:4.643,y:10.196,z:-.422,n:{x:.0182,y:-.2102,z:.9775},type:"foot",size:.071,rot:.823,v:544},{x:-1.07,y:6.54,z:-.284,n:{x:.3249,y:.1485,z:.934},type:"foot",size:.088,rot:-.438,v:329},{x:-.193,y:7.021,z:-.455,n:{x:-.1428,y:.3777,z:.9149},type:"foot",size:.077,rot:1.191,v:913},{x:14.462,y:9.482,z:-.47,n:{x:.0516,y:-.1549,z:.9866},type:"sloper",size:.202,rot:.078,v:133},{x:5.932,y:9.234,z:-.523,n:{x:-.0519,y:-.0942,z:.9942},type:"edge",size:.146,rot:-.268,v:241},{x:-.253,y:2.398,z:-.053,n:{x:.1717,y:-.0108,z:.9851},type:"pocket",size:.147,rot:-.302,v:608},{x:.22,y:4.415,z:-.342,n:{x:.1718,y:.3301,z:.9282},type:"edge",size:.148,rot:.056,v:978},{x:10.354,y:3.381,z:-.264,n:{x:-.1717,y:.0955,z:.9805},type:"edge",size:.175,rot:.594,v:151},{x:5.605,y:2.928,z:-.019,n:{x:-.2592,y:.069,z:.9633},type:"edge",size:.155,rot:.147,v:562},{x:2.946,y:8.477,z:-.362,n:{x:.0757,y:.2545,z:.9641},type:"edge",size:.16,rot:.188,v:74},{x:3.466,y:8.544,z:-.406,n:{x:.0273,y:.289,z:.9569},type:"foot",size:.068,rot:.987,v:538},{x:14.984,y:3.025,z:-.064,n:{x:-.1734,y:-.0896,z:.9808},type:"edge",size:.18,rot:.546,v:338},{x:-1.271,y:4.179,z:-.023,n:{x:.0841,y:.1658,z:.9826},type:"pocket",size:.132,rot:-.169,v:694},{x:8.392,y:10.313,z:-.402,n:{x:-.052,y:.183,z:.9817},type:"sloper",size:.227,rot:.275,v:937},{x:6.992,y:5.606,z:.018,n:{x:-.0716,y:.2414,z:.9678},type:"pocket",size:.13,rot:-.018,v:946},{x:6.325,y:4.322,z:-.011,n:{x:.0809,y:.0828,z:.9933},type:"pocket",size:.125,rot:.227,v:556},{x:15.09,y:5.194,z:.043,n:{x:-.1698,y:.2064,z:.9636},type:"sloper",size:.239,rot:.359,v:574},{x:7.866,y:.723,z:.195,n:{x:-.1351,y:.3192,z:.938},type:"foot",size:.088,rot:-1.12,v:61},{x:10.957,y:2.656,z:-.263,n:{x:.2938,y:-.0711,z:.9532},type:"edge",size:.17,rot:.017,v:514},{x:8.855,y:5.548,z:-.165,n:{x:.0431,y:.2075,z:.9773},type:"foot",size:.067,rot:.366,v:623},{x:3.112,y:7.761,z:-.35,n:{x:.1136,y:-.3553,z:.9278},type:"edge",size:.147,rot:.624,v:184},{x:10.52,y:11.652,z:-.417,n:{x:-.0353,y:.2375,z:.9707},type:"edge",size:.175,rot:-.18,v:84},{x:-2.011,y:9.743,z:-.321,n:{x:.0483,y:.0151,z:.9987},type:"sloper",size:.251,rot:.311,v:987},{x:1.758,y:6.46,z:-.11,n:{x:-.1173,y:.0158,z:.993},type:"sloper",size:.201,rot:-.095,v:126},{x:-.218,y:9.207,z:-.453,n:{x:-.0688,y:-.0973,z:.9929},type:"foot",size:.083,rot:.667,v:414},{x:13.583,y:4.949,z:-.184,n:{x:.2067,y:-.1267,z:.9702},type:"edge",size:.146,rot:-.559,v:17},{x:-.448,y:5.477,z:-.296,n:{x:.0059,y:.1335,z:.991},type:"edge",size:.157,rot:.262,v:517},{x:4.632,y:8.321,z:-.284,n:{x:-.1511,y:.1522,z:.9767},type:"pocket",size:.127,rot:-.302,v:778},{x:4.006,y:10.356,z:-.372,n:{x:-.029,y:-.1688,z:.9852},type:"edge",size:.154,rot:.338,v:848},{x:8.15,y:9.395,z:-.32,n:{x:-.1233,y:.3971,z:.9095},type:"pocket",size:.126,rot:-.51,v:167},{x:10.212,y:8.613,z:-.088,n:{x:.25,y:-.0298,z:.9678},type:"foot",size:.077,rot:-.992,v:166},{x:2.189,y:7.3,z:-.293,n:{x:.1496,y:.0022,z:.9887},type:"pocket",size:.136,rot:.074,v:165},{x:9.029,y:.967,z:.018,n:{x:.1155,y:.4184,z:.9009},type:"pocket",size:.121,rot:-.434,v:212},{x:-.625,y:.4,z:.292,n:{x:-.057,y:-.0647,z:.9963},type:"sloper",size:.253,rot:.482,v:44},{x:6.475,y:.921,z:-.017,n:{x:-.1718,y:.3174,z:.9326},type:"edge",size:.154,rot:.305,v:967},{x:2.564,y:4.081,z:-.293,n:{x:-.1085,y:.1212,z:.9867},type:"sloper",size:.235,rot:-.395,v:416},{x:2.6,y:4.721,z:-.27,n:{x:-.0115,y:-.088,z:.9961},type:"foot",size:.088,rot:-1.315,v:503},{x:11.626,y:9.495,z:-.254,n:{x:.0122,y:.0938,z:.9955},type:"pocket",size:.146,rot:-.255,v:678},{x:11.104,y:1.395,z:-.045,n:{x:.0988,y:-.0579,z:.9934},type:"pocket",size:.134,rot:-.668,v:152},{x:3.396,y:2.075,z:-.227,n:{x:-.0733,y:.0212,z:.9971},type:"edge",size:.167,rot:.491,v:279},{x:14.813,y:2.432,z:-.028,n:{x:-.0711,y:.116,z:.9907},type:"foot",size:.083,rot:1.277,v:59},{x:.11,y:9.571,z:-.449,n:{x:-.0224,y:.1907,z:.9814},type:"foot",size:.065,rot:1.185,v:420},{x:11.471,y:7.19,z:-.227,n:{x:-.1076,y:-.2513,z:.9619},type:"sloper",size:.224,rot:.092,v:655},{x:8.687,y:8.783,z:-.097,n:{x:.0286,y:.2711,z:.9621},type:"edge",size:.142,rot:.075,v:386},{x:-.549,y:8.641,z:-.322,n:{x:.1083,y:.2542,z:.9611},type:"foot",size:.087,rot:.956,v:220},{x:6.457,y:3.174,z:.056,n:{x:.0199,y:.1657,z:.986},type:"sloper",size:.235,rot:.144,v:407},{x:-1.049,y:7.995,z:-.274,n:{x:.0681,y:-.1386,z:.988},type:"pocket",size:.124,rot:-.482,v:993},{x:1.898,y:4.591,z:-.319,n:{x:.1541,y:-.111,z:.9818},type:"foot",size:.068,rot:.606,v:311},{x:2.032,y:11.461,z:-.266,n:{x:-.069,y:.1385,z:.988},type:"foot",size:.085,rot:-.404,v:129},{x:7.406,y:2.464,z:.05,n:{x:-.2524,y:-.0176,z:.9675},type:"foot",size:.09,rot:-.151,v:35},{x:6.975,y:1.074,z:-.012,n:{x:-.1804,y:.3601,z:.9153},type:"foot",size:.072,rot:-.244,v:106},{x:-2.068,y:4.618,z:.019,n:{x:.0011,y:-.1234,z:.9924},type:"pocket",size:.141,rot:-.461,v:979},{x:15.171,y:9.699,z:-.387,n:{x:-.0143,y:-.6414,z:.7671},type:"pocket",size:.125,rot:-.464,v:943},{x:15.025,y:10.903,z:-.271,n:{x:.2687,y:.0276,z:.9628},type:"foot",size:.065,rot:.278,v:905},{x:4.054,y:9.815,z:-.512,n:{x:.0583,y:-.5122,z:.8569},type:"foot",size:.071,rot:.432,v:38},{x:2.011,y:10.734,z:-.347,n:{x:.0241,y:.0305,z:.9992},type:"foot",size:.075,rot:-1.387,v:741},{x:-.118,y:10.806,z:-.426,n:{x:.0781,y:.065,z:.9948},type:"pocket",size:.144,rot:-.072,v:84}]},npc:{id:"npc",holds:[{x:8.617,y:1.7,z:.085,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.207,rot:0,v:730,start:!0},{x:9.017,y:1.8,z:.09,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.189,rot:-.197,v:707,start:!0},{x:8.455,y:.42,z:.019,n:{x:0,y:-.0444,z:.999},type:"foot",size:.084,rot:.164,v:923,startFoot:!0},{x:8.865,y:.36,z:.016,n:{x:0,y:-.0444,z:.999},type:"foot",size:.084,rot:-1.172,v:260,startFoot:!0},{x:8.732,y:2.265,z:.124,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.188,rot:-.019,v:255},{x:8.947,y:1.034,z:.05,n:{x:-.0263,y:-.0999,z:.9947},type:"foot",size:.075,rot:-.028,v:109},{x:8.313,y:1.084,z:.048,n:{x:0,y:-.0444,z:.999},type:"foot",size:.082,rot:-1.293,v:585},{x:8.894,y:2.757,z:.157,n:{x:.0056,y:-.069,z:.9976},type:"edge",size:.179,rot:.272,v:832},{x:9.017,y:1.555,z:.081,n:{x:-.0319,y:-.0152,z:.9994},type:"foot",size:.081,rot:-.964,v:805},{x:8.286,y:1.559,z:.064,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.084,rot:-1.326,v:265},{x:8.854,y:3.235,z:.163,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.204,rot:.014,v:43},{x:8.368,y:2.051,z:.094,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.079,rot:.673,v:655},{x:9.066,y:3.71,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"edge",size:.166,rot:.696,v:493},{x:8.394,y:2.52,z:.118,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.078,rot:.679,v:319},{x:8.741,y:4.198,z:.143,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.202,rot:-.014,v:562},{x:8.098,y:3.001,z:.116,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.082,rot:1.081,v:638},{x:8.965,y:4.676,z:.168,n:{x:-.05,y:-.1577,z:.9862},type:"edge",size:.16,rot:.49,v:346},{x:8.276,y:3.496,z:.121,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.085,rot:.008,v:715},{x:8.672,y:5.164,z:.253,n:{x:-.095,y:-.2388,z:.9664},type:"jug",size:.198,rot:-.048,v:870},{x:8.684,y:5.518,z:.342,n:{x:-.095,y:-.2388,z:.9664},type:"edge",size:.143,rot:-.227,v:128},{x:8.223,y:4.181,z:.113,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:.188,v:422},{x:8.539,y:5.994,z:.443,n:{x:-.0073,y:-.1954,z:.9807},type:"edge",size:.175,rot:.561,v:159},{x:8.327,y:4.783,z:.153,n:{x:-.05,y:-.1577,z:.9862},type:"foot",size:.089,rot:-.433,v:515},{x:8.833,y:6.341,z:.496,n:{x:-.0069,y:-.1442,z:.9895},type:"jug",size:.186,rot:.176,v:244},{x:8.622,y:6.6,z:.529,n:{x:-.0846,y:-.1239,z:.9887},type:"top",size:.256,rot:-.198,v:326,finish:!0},{x:9.483,y:3.518,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"edge",size:.141,rot:.379,v:473,extra:!0},{x:9.219,y:4.009,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"jug",size:.202,rot:-.002,v:480,extra:!0},{x:8.519,y:3.111,z:.142,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.083,rot:.745,v:467,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RH",12],["RF",4],["LF",13],["LH",14],["RF",7],["LF",15],["RH",16],["RF",10],["LF",17],["LH",18],["RF",12],["RH",19],["LF",20],["RF",14],["LH",21],["LF",22],["RF",16],["RH",23],["LH",24],["RF",18],["RH",24]],start:{LH:0,RH:1,LF:2,RF:3},top:24,seed:9101}};var tn=["LH","RH","LF","RF"],we=i=>i[1]==="H",ls=i=>i[0]==="L"?-1:1,ya=i=>i==="LH"?"RH":"LH";function fu(i=1){let t=i;return{scale:t,ps:.465*t,sh:.175*t,hh:.085*t,hipDrop:.05*t,upperArm:.29*t,foreArm:.32*t,thigh:.43*t,shin:.42*t,armMax:.6*t,armMin:.2*t,legMax:.835*t,legMin:.38*t,stepMax:.2*t,crossMax:.05*t,crossSlope:.5,hipZ:.23,shoulderZ:.3,ankleUp:.055*t,ankleOut:.125*t,ankleTurn:.075*t}}var q2={jug:.15,top:.12,edge:.55,sloper:.8,pinch:.65,pocket:.8,crimp:1,foot:1.7};function pu(i,t,e){let n=t.n,s=we(i),r=e?ls(i)*Math.min(.05,t.size*.3):0,o=s?t.size*.42:t.size*.35,a=s?t.size*.18:t.size*.25;return{x:t.x+n.x*o+r,y:t.y+n.y*o+a,z:t.z+n.z*o}}function Y2(i,t,e,n=0){return{x:t.x+e.x*i.ankleOut+n*i.ankleTurn,y:t.y+e.y*i.ankleOut+i.ankleUp,z:t.z+e.z*i.ankleOut}}var Lr=[{kTh:6,lean:.5,leanMax:.35,kLow:12,kIn:12},{kTh:2,lean:.6,leanMax:.45,kLow:4,kIn:4},{kTh:.5,lean:.7,leanMax:.55,kLow:0,kIn:0}],Z2=.12,dp=.1;function cs(i,t,e,n,s={}){let r=Lr.length-1,o=ih(i,t,e,n,{...s,posture:Lr[r]});if(!o.ok)return o;for(let a=0;a<r;a++){let l=ih(i,t,e,n,{...s,posture:Lr[a]});if(l.ok)return l}return o}function ih(i,t,e,n,s={}){let{kTh:h,lean:d,leanMax:f,kLow:p,kIn:g}=s.posture||Lr[0],x=i.armMax*.95,m=i.legMax*.88,u=0,y=0,v=0,_=0,S=0;for(let G of e){let q=we(G.limb)?.55:1;y+=G.p.x*q,u+=q,we(G.limb)&&(v+=G.p.x,_+=G.p.y,S++)}y=u?y/u:n.x;let E=e.map(G=>ls(G.limb)),M=e.map(G=>we(G.limb));function b(G,q,dt){let Y=Math.cos(dt),$=Math.sin(dt),j=q*1,et=t.z(G,q)+i.hipZ,lt=G-$*i.ps,Tt=q+Y*i.ps,xt=t.z(lt,Tt)+i.shoulderZ;for(let bt=0;bt<e.length;bt++){let Rt=e[bt].p,mt=E[bt];if(M[bt]){let wt=lt+Y*mt*i.sh,D=Tt+$*mt*i.sh,Z=Math.hypot(Rt.x-wt,Rt.y-D,Rt.z-xt);Z>i.armMax&&(j+=500*(Z-i.armMax)**2),Z<i.armMin&&(j+=500*(i.armMin-Z)**2),Z<x&&(j+=1.5*(x-Z)**2),p&&D-Rt.y>dp*i.scale&&(j+=p*(D-Rt.y-dp*i.scale)**2)}else{let wt=G+Y*mt*i.hh+$*i.hipDrop,D=q+$*mt*i.hh-Y*i.hipDrop,Z=Math.hypot(Rt.x-wt,Rt.y-D,Rt.z-et);Z>i.legMax&&(j+=500*(Z-i.legMax)**2),Z<i.legMin&&(j+=500*(i.legMin-Z)**2),Z<m&&(j+=3.6*(m-Z)**2);let L=Rt.y-D;L>i.stepMax&&(j+=500*(L-i.stepMax)**2);let ut=-mt*(Rt.x-wt),yt=ut-i.crossMax-i.crossSlope*Math.max(0,-L);yt>0&&(j+=500*yt*yt),g&&ut>0&&(j+=g*ut*ut)}}let Lt=0;if(S){let bt=v/S-G,Rt=_/S-q;Lt=Math.max(-f,Math.min(f,Math.atan2(-bt,Math.max(.2,Rt))*d))}return j+=h*(dt-Lt)**2,j+=1.6*(G-y)**2,j}let z=n.x,A=n.y,R=n.th||0,I=b(z,A,R),N=.05,C=1e-4,U=s.iters||160;for(let G=0;G<U;G++){let q=(b(z+C,A,R)-b(z-C,A,R))/(2*C),dt=(b(z,A+C,R)-b(z,A-C,R))/(2*C),Y=(b(z,A,R+C)-b(z,A,R-C))/(2*C),$=Math.hypot(q,dt,Y);if($<1e-7)break;let j=z-q/$*N,et=A-dt/$*N,lt=R-Y/$*N,Tt=b(j,et,lt);if(Tt<I)z=j,A=et,R=lt,I=Tt,N=Math.min(N*1.35,.25);else if(N*=.45,N<2e-5)break}let H=Math.cos(R),k=Math.sin(R),tt=t.z(z,A)+i.hipZ,X=z-k*i.ps,Q=A+H*i.ps,ot=t.z(X,Q)+i.shoulderZ,_t=0,kt=0,rt=0,V={};for(let G=0;G<e.length;G++){let q=e[G].p,dt=E[G],Y,$,j;if(M[G]){let et=X+H*dt*i.sh,lt=Q+k*dt*i.sh;Y=Math.hypot(q.x-et,q.y-lt,q.z-ot),$=i.armMax,j=i.armMin}else{let et=z+H*dt*i.hh+k*i.hipDrop,lt=A+k*dt*i.hh-H*i.hipDrop;Y=Math.hypot(q.x-et,q.y-lt,q.z-tt),$=i.legMax,j=i.legMin,kt=Math.max(kt,q.y-lt-i.stepMax),rt=Math.max(rt,-dt*(q.x-et)-i.crossMax-i.crossSlope*Math.max(0,lt-q.y))}V[e[G].limb]=Y/$,_t=Math.max(_t,Y-$,j-Y)}let J=Math.max(_t,kt,rt);return{x:z,y:A,th:R,viol:J,reachViol:_t,stepViol:kt,crossViol:rt,ok:J<.018,ext:V}}function Ds(i,t,e){let n=[];for(let s of tn){let r=t[s];if(r==null||r<0)continue;let o=e[r],a=!1;for(let c of tn)c!==s&&t[c]===r&&(a=!0);let l=pu(s,o,a);n.push({limb:s,hold:r,p:we(s)?l:Y2(i,l,o.n,ls(s)),toe:l})}return n}function fp(i,t,e,n,s,r,o){let a=e[r];if(!a)return{ok:!1,reason:"none"};if(n[s]===r)return{ok:!1,reason:"same"};for(let f of tn)if(!(f===s||n[f]!==r)&&we(f)!==we(s))return{ok:!1,reason:"occupied"};if(we(s)&&n[ya(s)]==null)return{ok:!1,reason:"nohand"};let l={...n,[s]:r},c=f=>l[f]!=null?e[l[f]].x:null;if(c("LH")!=null&&c("RH")!=null&&c("LH")-c("RH")>.32)return{ok:!1,reason:"cross"};if(c("LF")!=null&&c("RF")!=null&&c("LF")-c("RF")>.1)return{ok:!1,reason:"cross"};if(!we(s)){let f=Math.min(...["LH","RH"].filter(p=>l[p]!=null).map(p=>e[l[p]].y));if(a.y>f-.35)return{ok:!1,reason:"high"}}let h=Ds(i,l,e),d=cs(i,t,h,o);if(!d.ok){let f=h.filter(m=>we(m.limb)),p=f.reduce((m,u)=>m+u.p.x,0)/Math.max(1,f.length),g=f.reduce((m,u)=>m+u.p.y,0)/Math.max(1,f.length),x=cs(i,t,h,{x:p,y:g-.9*i.scale,th:0});x.viol<d.viol&&(d=x)}if(!d.ok){let f={posture:Lr[Lr.length-1]},p=ih(i,t,Ds(i,n,e),o,f),g=ih(i,t,h,p,f);g.viol<d.viol&&(d=g)}if(!d.ok){let f="reach";return!we(s)&&Math.max(d.stepViol,d.crossViol)>=.018&&cs({...i,stepMax:1/0,crossMax:1/0},t,h,o).ok&&(f=d.crossViol>d.stepViol?"cross":"step"),{ok:!1,reason:f,pose:d}}return we(s)&&a.y<d.y+Z2*i.scale?{ok:!1,reason:"low",pose:d}:{ok:!0,pose:d,assign:l}}function mu(i,t,e,n,s=0,r=1){let o=0;for(let d of["LF","RF"])e[d]!=null&&o++;let a=["LH","RH"].filter(d=>e[d]!=null);if(!a.length)return-1;let c=(o===2?.45:o===1?.7:1.25)/a.length,h=o===0?.35:0;for(let d of a){let f=t[e[d]],p=q2[f.type]??.6,g=n&&n.ext&&n.ext[d]!=null?n.ext[d]:.9,x=g<.7?1+(.7-g)*1.6:1;h+=p*c*x}return h*=1-.3*s,.05-.11*h*r}var pp={LH:0,RH:1,LF:0,RF:1},xa=class{constructor({wall:t,holds:e,dims:n,model:s,start:r,topId:o,npc:a=!1,pump:l=1,on:c=()=>{}}){this.pump=l,this.wall=t,this.holds=e,this.dims=n,this.model=s,this.startAssign={...r},this.topId=o,this.npc=a,this.on=c,this.eff={};for(let h of tn)this.eff[h]={p:new w,n:new w(0,0,1),goal:new w,attached:!0,anim:null};this.focus=new w,this.back=new w(0,0,1),this._v=new w,this._v2=new w,this.pose={pelvis:new w,pelvisUp:new w(0,1,0),chestUp:new w(0,1,0),back:this.back,twist:0,breath:0,look:this.focus,wallZ:(h,d)=>this.wall.z(h,d),hands:[0,1].map(()=>({p:new w,n:new w(0,0,1),attached:!0,reaching:!1})),feet:[0,1].map(()=>({toe:new w,n:new w(0,0,1),attached:!0,reaching:!1}))},this.reset()}reset(t=this.startAssign){this.assign={...t};let e=this.holds[t.LF]||this.holds[t.LH],n=cs(this.dims,this.wall,Ds(this.dims,this.assign,this.holds),{x:e.x+.2,y:e.y+.55,th:0});this.target=n,this.aim={x:n.x,y:n.y,th:n.th},this.shift=null,this.sag=0,this.body={x:n.x,y:n.y,th:n.th,vx:0,vy:0,vth:0},this.mode="climb",this.grip=1,this.chalkBoost=0,this.history=[],this.moves=0,this.slips=0,this.time=0,this.breath=0,this.queued=null,this.twist=0,this.fallT=0,this.tremble=0,this.idleT=0,this.rateCache=null;for(let s of tn){let r=this.eff[s];r.anim=null,r.attached=this.assign[s]!=null,this.contactFor(s,r.p,r.n),r.goal.copy(r.p)}this.focus.set(n.x,n.y+.9,this.wall.z(n.x,n.y+.9)),this.reach=null,this.reachKey="",this.updateBack(1)}contactFor(t,e,n){let s=this.assign[t];if(s==null)return!1;let r=this.holds[s],o=!1;for(let l of tn)l!==t&&this.assign[l]===s&&(o=!0);let a=pu(t,r,o);return e.set(a.x,a.y,a.z),n&&n.set(r.n.x,r.n.y,r.n.z),!0}bodyZ(t,e){let n=this.wall,s=.3;return(n.z(t,e)*2+n.z(t+s,e)+n.z(t-s,e)+n.z(t,e+s)+n.z(t,e-s))/6}shoulderPos(t,e,n=this.body){let{x:s,y:r,th:o}=n,a=this.dims,l=Math.cos(o),c=Math.sin(o),h=s-c*a.ps,d=r+l*a.ps,f=h+l*t*a.sh,p=d+c*t*a.sh;return e.set(f,p,this.bodyZ(f,p)+a.shoulderZ)}hipPos(t,e,n=this.body){let{x:s,y:r,th:o}=n,a=this.dims,l=Math.cos(o),c=Math.sin(o),h=s+l*t*a.hh,d=r+c*t*a.hh-.05;return e.set(h,d,this.bodyZ(h,d)+a.hipZ)}pathAt(t,e,n,s){return s.lerpVectors(e.from,e.to,In(n)).addScaledVector(e.toN,Math.sin(Math.PI*n)*e.lift),we(t)&&(s.y+=Math.sin(Math.PI*n)*.03),s}planDetour(t,e){let n=we(t),s=ls(t),r=this.dims,o=this.body,a=this.target,l=(n?.27:.42)*r.scale,c=this.shift&&this.shift.limb===t?this.shift:null,[h,d]=this.mode==="recover"?[3.2,.9]:[5.4,.74],f=new w,p=new w,g={x:o.x,y:o.y,th:o.th},x=o.vx,m=o.vy,u=o.vth,y=this.sag,v=1/0,_=.5,S=0,E=0,M=0,b=1/60,z=e.delay+e.dur*.9;for(let U=b;U<=z;U+=b){let H=a.x,k=a.y,tt=a.th;if(c){let ot=In(Nt(U/(e.delay+e.dur*.35),0,1)),_t=In(Nt((U-e.delay-e.dur*.3)/(e.dur*.7),0,1)),kt=c.from.x+(c.mid.x-c.from.x)*ot,rt=c.from.y+(c.mid.y-c.from.y)*ot,V=c.from.th+(c.mid.th-c.from.th)*ot;H=kt+(a.x-kt)*_t,k=rt+(a.y-rt)*_t,tt=V+(a.th-V)*_t}y*=Math.exp(-b/.9),x+=(h*h*(H-g.x)-2*d*h*x)*b,m+=(h*h*(k-y-g.y)-2*d*h*m)*b,u+=(h*h*(tt-g.th)-2*d*h*u)*b,g.x+=x*b,g.y+=m*b,g.th+=u*b;let X=(U-e.delay)/e.dur;if(X<.1)continue;n?this.shoulderPos(s,p,g):this.hipPos(s,p,g),this.pathAt(t,e,X,f);let Q=f.distanceTo(p);Q<v&&(v=Q,_=X,S=f.x-p.x,E=f.y-p.y,M=f.z-p.z)}if(v>=l)return;let A=Math.hypot(S,E),R=Math.sqrt(Math.max(0,l*l-M*M)),I=S/A,N=E/A,C=R-A;if(!(A>.04*r.scale)){let U=e.to.x-e.from.x,H=e.to.y-e.from.y,k=Math.hypot(U,H)||1;I=-H/k,N=U/k,(n?I*s:-N)<0&&(I=-I,N=-N),C=R}e.detour=new w(I*C,N*C,0),e.peak=Nt(_,.2,.8)}danglePos(t,e){let n=ls(t);return we(t)?(this.shoulderPos(n,e),e.add(this._v2.set(n*.1,-.55,.16))):(this.hipPos(n,e),e.add(this._v2.set(n*.12,-.8,.05)))}effectiveAssign(){let t={};for(let e of tn)this.assign[e]!=null&&this.eff[e].attached&&(t[e]=this.assign[e]);return t}isBusy(){if(this.mode!=="climb")return!0;for(let t of tn)if(this.eff[t].anim)return!0;return!1}check(t,e){return fp(this.dims,this.wall,this.holds,this.assign,t,e,this.target)}chooseLimb(t){let e=this.holds[t],n=null,s=1/0,r=this.target.y;for(let o of tn){if(this.assign[o]===t)continue;let a=this.check(o,t);if(!a.ok)continue;let l=this.holds[this.assign[o]],c=e.y-r,h=0;if(we(o)){h+=c>.25?0:1.6+(.25-c)*2;let d=this.holds[this.assign[ya(o)]];d&&(o==="LH"&&e.x>d.x+.06&&(h+=.7),o==="RH"&&e.x<d.x-.06&&(h+=.7),h+=(l.y-d.y)*.8),this.assign[ya(o)]===t&&(h-=.4)}else{h+=c<-.05?0:1.4+c*2;let d=o==="LF"?"RF":"LF",f=this.holds[this.assign[d]];f&&(o==="LF"&&e.x>f.x+.1&&(h+=.5),o==="RF"&&e.x<f.x-.1&&(h+=.5),h+=(l.y-f.y)*.6)}h+=Math.hypot(e.x-l.x,e.y-l.y)*.5,h-=mu(this.dims,this.holds,a.assign,a.pose,0,this.pump)*4,h<s&&(s=h,n={limb:o,r:a})}return n}requestMove(t,e,n){if(this.mode!=="climb")return{ok:!1,reason:"mode"};if(this.isBusy())return this.queued={limb:t,holdId:e},{ok:!0,queued:!0};let s=n||this.check(t,e);return s.ok?(this.startMove(t,e,s),s):(this.reject(t,e,s.reason),s)}startMove(t,e,n){let s=this.eff[t],r=s.p.clone();this.assign=n.assign,this.target=n.pose,this.rateCache=null,s.attached=!1;let o=new w,a=new w;this.contactFor(t,o,a);let l=r.distanceTo(o),c=we(t),h={...n.assign};delete h[t];let d=this.aim,f=cs(this.dims,this.wall,Ds(this.dims,h,this.holds),{x:d.x,y:d.y,th:d.th},{iters:90});this.shift={from:{x:d.x,y:d.y,th:d.th},mid:f.viol<.06?f:n.pose,limb:t},s.anim={kind:"move",t:0,delay:c?.26:.2,dur:(c?.44:.36)+l*(c?.5:.42),from:r,to:o,toN:a,lift:c?.1+l*.06:.075,hold:e},this.planDetour(t,s.anim);let p=this.holds[e];this.focus.set(p.x,p.y,p.z),this.idleT=0,this.on("lift",{limb:t,hold:e})}forceMove(t,e){let n={...this.assign,[t]:e},s=cs(this.dims,this.wall,Ds(this.dims,n,this.holds),this.target);this.startMove(t,e,{ok:!0,assign:n,pose:s})}reject(t,e,n){if(this.isBusy())return;let s=this.eff[t],r=this.holds[e],o=new w(r.x,r.y,r.z),a=s.p.clone();if(!(n==="reach"||n==="high"||n==="step")){this.on("reject",{limb:t,hold:e,reason:n});return}s.attached=!1;let c=a.distanceTo(o),h=(we(t)?.26:.18)*this.dims.scale,d=a.clone().lerp(o,c>1e-6?Math.min(.45,h/c):0);s.anim={kind:"reject",t:0,delay:.05,dur:.75,from:a,to:d,toN:s.n.clone(),lift:.08,hold:this.assign[t]},this.focus.copy(o),this.on("reject",{limb:t,hold:e,reason:n})}chalk(t){if(this.isBusy()||this.assign.LH==null||this.assign.RH==null)return!1;let e=t&&we(t)?t:null;if(!e){let s=o=>this.holds[this.assign[o]].type,r={jug:0,top:0,edge:1,pinch:1.2,sloper:1.5,pocket:1.5,crimp:2,foot:3};e=(r[s("LH")]??1)<=(r[s("RH")]??1)?"RH":"LH"}this.assign[e],this.assign[ya(e)];let n=this.eff[e];return n.attached=!1,n.anim={kind:"chalk",t:0,delay:.05,dur:1.55,from:n.p.clone(),toN:n.n.clone(),hold:this.assign[e],dipped:!1},this.rateCache=null,this.on("chalkStart",{limb:e}),!0}pods(t){if(this.isBusy()||this.mode!=="climb"||this.assign.LH==null||this.assign.RH==null)return!1;let e=t&&we(t)?t:null;if(!e){let s=o=>this.holds[this.assign[o]].type,r={jug:0,top:0,edge:1,pinch:1.2,sloper:1.5,pocket:1.5,crimp:2,foot:3};e=(r[s("LH")]??1)<=(r[s("RH")]??1)?"RH":"LH"}let n=this.eff[e];return n.attached=!1,n.anim={kind:"pods",t:0,delay:.05,dur:1.35,from:n.p.clone(),toN:n.n.clone(),hold:this.assign[e],touched:!1},this.rateCache=null,this.on("lift",{limb:e}),!0}slip(){if(this.mode==="climb"){this.mode="fall",this.shift=null,this.fallT=0,this.slips++;for(let t of tn)this.eff[t].attached=!1,this.eff[t].anim=null;this.fallFrom={x:this.body.x,y:this.body.y},this.body.vy-=.6,this.queued=null,this.on("slip",{})}}recover(){let t=Math.max(0,this.history.length-3),e=this.history.length?this.history[t]:{assign:this.startAssign};this.history.length=t,this.assign={...e.assign},this.target=cs(this.dims,this.wall,Ds(this.dims,this.assign,this.holds),{x:this.body.x,y:this.body.y,th:0}),this.mode="recover",this.shift=null,this.fallT=0,["LH","RH","LF","RF"].forEach((s,r)=>{let o=this.eff[s],a=new w,l=new w;this.contactFor(s,a,l),o.anim={kind:"move",t:0,delay:.25+r*.22,dur:.7,from:o.p.clone(),to:a,toN:l,lift:.08,hold:this.assign[s],silent:r>1},this.planDetour(s,o.anim)}),this.grip=Math.max(this.grip,.72),this.rateCache=null,this.on("recover",{})}update(t){this.time+=t;let e=this.body;for(let g of tn){let x=this.eff[g],m=x.anim;if(!m)continue;m.t+=t;let u=Nt((m.t-m.delay)/m.dur,0,1);if(m.kind==="move"||m.kind==="reject"){if(m.kind==="move"){if(this.pathAt(g,m,u,x.p),m.detour){let y=u<m.peak?.5*u/m.peak:.5+.5*(u-m.peak)/(1-m.peak);x.p.addScaledVector(m.detour,Math.sin(Math.PI*y))}}else{let y=Math.sin(Math.PI*u);x.p.lerpVectors(m.from,m.to,y).addScaledVector(m.toN,y*m.lift)}u>=1&&(x.anim=null,m.kind==="move"?(x.attached=!0,x.n.copy(m.toN),this.rateCache=null,this.mode==="recover"?tn.every(y=>this.eff[y].attached)&&(this.mode="climb",this.on("recovered",{})):(this.moves++,this.history.push({assign:{...this.assign}}),we(g)?e.vy-=.2:e.vy+=.05,this.sag=we(g)?.03:.016,this.shift&&this.shift.limb===g&&(this.shift=null),this.on("place",{limb:g,hold:m.hold,type:this.holds[m.hold].type,pos:x.p.clone(),reach:m.from.distanceTo(m.to)}),this.topId!=null&&this.assign.LH===this.topId&&this.assign.RH===this.topId&&!this.npc&&(this.mode="top",this.on("top",{})))):(x.attached=!0,this.rateCache=null),this.idleT=0)}else if(m.kind==="pods"){let y=this.model?this.model.earPoint(g==="LH"?-1:1,this._v):this._v.set(e.x,e.y+.6,this.bodyZ(e.x,e.y)+.3),v=this._v2;this.contactFor(g,v,null);let _=.38,S=.62;u<_?x.p.lerpVectors(v,y,In(u/_)):u<S?(x.p.copy(y),m.touched||(m.touched=!0,this.on("podsTouch",{limb:g}))):x.p.lerpVectors(y,v,In((u-S)/(1-S))),u>=1&&(x.anim=null,x.attached=!0,this.rateCache=null,this.on("place",{limb:g,type:this.holds[m.hold].type,pos:x.p.clone()}))}else if(m.kind==="chalk"){let y=this.model?this.model.bagPoint(this._v):this._v.set(e.x,e.y,this.bodyZ(e.x,e.y)+.4),v=this._v2;this.contactFor(g,v,null);let _=.3,S=.7;if(u<_)x.p.lerpVectors(v,y,In(u/_));else if(u<S){let E=(u-_)/(S-_);x.p.copy(y).add(this._v2.set(Math.sin(E*18)*.02,Math.sin(E*9)*.015-.02,0)),m.dipped||(m.dipped=!0,this.on("chalkDip",{limb:g,pos:y.clone()}))}else this.contactFor(g,v,null),x.p.lerpVectors(y,v,In((u-S)/(1-S)));u>=1&&(x.anim=null,x.attached=!0,this.grip=Math.min(1,this.grip+.2),this.chalkBoost=1,this.rateCache=null,this.on("chalkDone",{limb:g,pos:x.p.clone()}))}}for(let g of tn){let x=this.eff[g];x.anim||(x.attached?this.contactFor(g,x.goal,null)&&x.p.lerp(x.goal,Pr(t,.08)):(this.danglePos(g,x.goal),we(g)||x.goal.add(this._v2.set(0,-.06,-.12)),x.p.lerp(x.goal,Pr(t,this.mode==="fall"?.12:.25))))}let n=this.aim;if(this.shift&&this.eff[this.shift.limb].anim){let g=this.eff[this.shift.limb].anim,x=this.shift,m=In(Nt(g.t/(g.delay+g.dur*.35),0,1)),u=In(Nt((g.t-g.delay-g.dur*.3)/(g.dur*.7),0,1)),y=x.from.x+(x.mid.x-x.from.x)*m,v=x.from.y+(x.mid.y-x.from.y)*m,_=x.from.th+(x.mid.th-x.from.th)*m;n.x=y+(this.target.x-y)*u,n.y=v+(this.target.y-v)*u,n.th=_+(this.target.th-_)*u}else n.x=this.target.x,n.y=this.target.y,n.th=this.target.th;this.sag*=Math.exp(-t/.9);let s=n.x,r=n.y-this.sag,o=n.th,a=5.4,l=.74;this.mode==="fall"&&(s=this.fallFrom.x,r=this.fallFrom.y-.45,o=0,a=4.2,l=.32,this.fallT+=t,this.fallT>1.9&&this.recover()),this.mode==="recover"&&(a=3.2,l=.9),this.mode==="top"&&(a=4.5,l=.8);let c=a*a*(s-e.x)-2*l*a*e.vx,h=a*a*(r-e.y)-2*l*a*e.vy,d=a*a*(o-e.th)-2*l*a*e.vth,f=Math.min(t,1/30);if(e.vx+=c*f,e.vy+=h*f,e.vth+=d*f,e.x+=e.vx*f,e.y+=e.vy*f,e.th+=e.vth*f,this.mode==="climb"&&!this.npc){if(!this.rateCache){let x=this.effectiveAssign();this.rateCache={r:mu(this.dims,this.holds,x,this.target,0,this.pump)}}let g=this.rateCache.r;g<0&&(g*=1-.35*this.chalkBoost),this.grip=Nt(this.grip+g*t,0,1),this.gripRateNow=g,this.grip<=0&&this.slip()}else this.gripRateNow=0;if(this.chalkBoost=Math.max(0,this.chalkBoost-t/14),this.queued&&!this.isBusy()){let g=this.queued;this.queued=null,this.requestMove(g.limb,g.holdId)}if(this.idleT+=t,this.idleT>1.6){let g=this.eff.LH.p,x=this.eff.RH.p;this._v.set((g.x+x.x)/2,Math.max(g.y,x.y)+.35,(g.z+x.z)/2),this.focus.lerp(this._v,Pr(t,1.5))}let p=this.npc?.22:.2+(1-this.grip)*.25;this.breath+=t*Math.PI*2*p,this.tremble=!this.npc&&this.mode==="climb"&&this.grip<.25?(.25-this.grip)*4:0,this.updateBack(t),this.updateRender(t)}updateBack(t){let e=this._v.set(0,0,0),n=0;for(let r of tn){if(this.assign[r]==null)continue;let o=this.holds[this.assign[r]];e.x+=o.n.x,e.y+=o.n.y,e.z+=o.n.z,n++}let s=this.wall.normal(this.body.x,this.body.y);e.x+=s.x*2,e.y+=s.y*2,e.z+=s.z*2,e.y*=.5,e.normalize(),this.back.lerp(e,Pr(t,.6)).normalize()}updateRender(t){let e=this.pose,n=this.body,s=this.dims,r=n.x,o=n.y;this.tremble&&(r+=Math.sin(this.time*47)*.004*this.tremble,o+=Math.sin(this.time*39)*.003*this.tremble),e.pelvis.set(r,o,this.bodyZ(r,o)+s.hipZ);let a=n.th*.6;e.pelvisUp.set(-Math.sin(a),Math.cos(a),0);let l=Math.cos(n.th),c=Math.sin(n.th),h=r-c*s.ps,d=o+l*s.ps,f=this.bodyZ(h,d)+s.shoulderZ,p=e.pelvis.x+e.pelvisUp.x*.1,g=e.pelvis.y+e.pelvisUp.y*.1,x=e.pelvis.z;e.chestUp.set(h-p,d-g,f-x).normalize();let m=0;for(let u of["LH","RH"]){let y=this.eff[u].anim;y&&y.kind!=="chalk"&&(m+=-ls(u)*.2*Math.sin(Math.PI*Nt((y.t-y.delay)/y.dur,0,1))),y&&y.kind==="chalk"&&(m+=ls(u)*.25*Math.sin(Math.PI*Nt((y.t-y.delay)/y.dur,0,1)))}this.twist+=(m-this.twist)*Pr(t,.15),e.twist=this.twist,e.hipTwist=this.twist*.35,e.breath=this.breath;for(let u of["LH","RH"]){let y=this.eff[u],v=e.hands[pp[u]];v.p.copy(y.p),v.n.copy(y.n),v.attached=y.attached,v.reaching=!!y.anim}for(let u of["LF","RF"]){let y=this.eff[u],v=e.feet[pp[u]];v.toe.copy(y.p),v.n.copy(y.n),v.attached=y.attached,v.reaching=!!y.anim}}reachStep(t,e){let n=JSON.stringify(this.assign)+(e||"");if(n!==this.reachKey){this.reachKey=n;let o=[],a=this.target.x,l=this.target.y;this.holds.forEach((c,h)=>{if(!(Math.hypot(c.x-a,c.y-(l+.3))>1.75))for(let d of tn)e&&d!==e||this.assign[d]!==h&&o.push([d,h])}),this.reach={jobs:o,i:0,map:new Map,done:!1}}let s=this.reach;if(!s||s.done)return s;let r=performance.now();for(;s.i<s.jobs.length&&performance.now()-r<t;){let[o,a]=s.jobs[s.i++];this.check(o,a).ok&&(s.map.has(a)||s.map.set(a,new Set),s.map.get(a).add(o))}return s.i>=s.jobs.length&&(s.done=!0),s}progress(){let t=this.holds[this.topId],e=Math.min(this.holds[this.startAssign.LH].y,this.holds[this.startAssign.RH].y),n=Math.max(this.eff.LH.p.y,this.eff.RH.p.y);return Nt((n-e)/(t.y-e),0,1)}};var qn=new Mt,mp=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function hs(i,{segs:t=20,color:e=16777215,capTop:n=!0,capBottom:s=!0,shape:r,exponent:o=2}={}){let a=t+1,l=[],c=[],h=[],d=[],f=typeof e=="function"?e:()=>e;for(let x=0;x<i.length;x++){let m=i[x],u=x/(i.length-1),y=2/(m.e||o);for(let v=0;v<a;v++){let _=v/t*Math.PI*2,S=(m.cx||0)+mp(Math.cos(_),y)*m.rx,E=(m.cz||0)+mp(Math.sin(_),y)*m.rz,M=m.y;r&&([S,M,E]=r(S,M,E,u,_,m)),l.push(S,M,E),h.push(v/t*12,M/.05),qn.set(f(S,M,E,u,_)),c.push(qn.r,qn.g,qn.b)}}for(let x=0;x<i.length-1;x++)for(let m=0;m<t;m++){let u=x*a+m,y=u+1,v=u+a,_=v+1;d.push(u,v,y,y,v,_)}let p=(x,m)=>{let u=i[x],y=l.length/3,v=u.cx||0,_=u.y+(m?.002:-.002),S=u.cz||0;r&&([v,_,S]=r(v,_,S,m?1:0,0,u)),l.push(v,_,S),h.push(0,_/.05),qn.set(f(v,_,S,m?1:0,0)),c.push(qn.r,qn.g,qn.b);for(let E=0;E<t;E++){let M=x*a+E,b=M+1;m?d.push(M,y,b):d.push(M,b,y)}};n&&p(i.length-1,!0),s&&p(0,!1);let g=new re;return g.setAttribute("position",new Pt(l,3)),g.setAttribute("color",new Pt(c,3)),g.setAttribute("uv",new Pt(h,2)),g.setIndex(d),g.computeVertexNormals(),$2(g,i.length,a),g}function $2(i,t,e){let n=i.attributes.normal;for(let s=0;s<t;s++){let r=s*e,o=s*e+e-1,a=n.getX(r)+n.getX(o),l=n.getY(r)+n.getY(o),c=n.getZ(r)+n.getZ(o),h=Math.hypot(a,l,c)||1;n.setXYZ(r,a/h,l/h,c/h),n.setXYZ(o,a/h,l/h,c/h)}}function sh(i,t){let e=[];for(let n=0;n<t;n++){let s=n/(t-1),r=i[0].y+(i[i.length-1].y-i[0].y)*s,o=0;for(;o<i.length-2&&i[o+1].y<r;)o++;let a=i[o],l=i[o+1],c=(r-a.y)/(l.y-a.y);c=c*c*(3-2*c)*.5+c*.5;let h=d=>(a[d]||0)+((l[d]||0)-(a[d]||0))*c;e.push({y:r,rx:h("rx"),rz:h("rz"),cx:h("cx"),cz:h("cz")})}return e}var va=(i,t)=>i.map(e=>({...e,y:e.y*t,rx:e.rx*t,rz:e.rz*t,cx:(e.cx||0)*t,cz:(e.cz||0)*t})),Ir=class{constructor({radial:t=12,rows:e=30,profile:n,color:s,flat:r=1,round:o=.06}){this.radial=t,this.rows=e,this.profile=n,this.flat=typeof r=="function"?r:()=>r,this.round=o;let a=t+1,l=e*a;this.pos=new Float32Array(l*3),this.nor=new Float32Array(l*3);let c=new Float32Array(l*3),h=new Float32Array(l*2),d=new Float32Array(l*2),f=[];for(let g=0;g<e;g++){let x=g/(e-1);qn.set(s?s(x):16777215);for(let m=0;m<a;m++){let u=g*a+m;c[u*3]=qn.r,c[u*3+1]=qn.g,c[u*3+2]=qn.b,h[u*2]=x,h[u*2+1]=m/t,d[u*2]=m/t*6,d[u*2+1]=x*16}}for(let g=0;g<e-1;g++)for(let x=0;x<t;x++){let m=g*a+x,u=m+1,y=m+a,v=y+1;f.push(m,u,y,u,v,y)}let p=new re;this.posAttr=new ye(this.pos,3).setUsage(kl),this.norAttr=new ye(this.nor,3).setUsage(kl),p.setAttribute("position",this.posAttr),p.setAttribute("normal",this.norAttr),p.setAttribute("color",new ye(c,3)),p.setAttribute("aGarment",new ye(h,2)),p.setAttribute("uv",new ye(d,2)),p.setIndex(f),p.boundingSphere=new On(new w,10),this.geometry=p,this._c=new w,this._t=new w,this._b=new w,this._n=new w,this._d1=new w,this._d2=new w,this._q0=new w,this._q2=new w,this._h=new w(0,0,1)}update(t,e,n,s){let r=this._d1.subVectors(e,t),o=this._d2.subVectors(n,e),a=r.length(),l=o.length(),c=a+l||1;r.divideScalar(a||1),o.divideScalar(l||1);let h=this._b.crossVectors(r,o);h.lengthSq()<1e-6&&(h.crossVectors(r,s||this._h),h.lengthSq()<1e-6&&h.set(1,0,0)),h.normalize();let d=Math.min(this.round,a*.3,l*.3),f=this._q0.copy(e).addScaledVector(r,-d),p=this._q2.copy(e).addScaledVector(o,d),g=(a-d)/c,x=(a+d)/c,m=this.radial+1,u=this._c,y=this._t,v=this._n;for(let _=0;_<this.rows;_++){let S=_/(this.rows-1),E=S*c;if(S<=g)u.copy(t).addScaledVector(r,E),y.copy(r);else if(S>=x)u.copy(e).addScaledVector(o,E-a),y.copy(o);else{let R=(S-g)/(x-g),I=1-R;u.set(0,0,0).addScaledVector(f,I*I).addScaledVector(e,2*I*R).addScaledVector(p,R*R),y.copy(r).multiplyScalar(I).addScaledVector(o,R).normalize()}v.crossVectors(h,y).normalize();let M=E<a?0:1,b=M===0?E/(a||1):(E-a)/(l||1),z=this.profile(S,M,b),A=this.flat(S);for(let R=0;R<m;R++){let I=R/this.radial*Math.PI*2,N=Math.cos(I),C=Math.sin(I),U=(_*m+R)*3,H=z*N,k=z*A*C;this.pos[U]=u.x+v.x*H+h.x*k,this.pos[U+1]=u.y+v.y*H+h.y*k,this.pos[U+2]=u.z+v.z*H+h.z*k;let tt=N*A,X=C,Q=Math.hypot(tt,X)||1;this.nor[U]=(v.x*tt+h.x*X)/Q,this.nor[U+1]=(v.y*tt+h.y*X)/Q,this.nor[U+2]=(v.z*tt+h.z*X)/Q}}this.posAttr.needsUpdate=!0,this.norAttr.needsUpdate=!0}};function Fr(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e],a=(t-n)/(r-n),l=a*a*(3-2*a);return s+(o-s)*l}return i[i.length-1][1]}}function gu(i,t,{radial:e=7,up:n=new w(1,0,0),flat:s=1,capEnd:r=!0}={}){let o=[],a=[],l=new w,c=new w,h=new w,d=new w,f=i.length;for(let p=0;p<f;p++){p===0?l.subVectors(i[1],i[0]):p===f-1?l.subVectors(i[f-1],i[f-2]):l.subVectors(i[p+1],i[p-1]),l.normalize(),c.copy(n).addScaledVector(l,-n.dot(l)).normalize(),h.crossVectors(l,c).normalize();for(let g=0;g<e;g++){let x=g/e*Math.PI*2;d.set(0,0,0).addScaledVector(c,Math.cos(x)*t[p]).addScaledVector(h,Math.sin(x)*t[p]*s),o.push(i[p].x+d.x,i[p].y+d.y,i[p].z+d.z)}}for(let p=0;p<f-1;p++)for(let g=0;g<e;g++){let x=(g+1)%e,m=p*e+g,u=p*e+x,y=m+e,v=u+e;a.push(m,u,y,u,v,y)}if(r){let p=o.length/3,g=i[f-1];l.subVectors(i[f-1],i[f-2]).normalize(),o.push(g.x+l.x*t[f-1]*.7,g.y+l.y*t[f-1]*.7,g.z+l.z*t[f-1]*.7);for(let x=0;x<e;x++)a.push((f-1)*e+x,(f-1)*e+(x+1)%e,p)}return{pos:o,idx:a}}function gp(i){let t=[],e=[],n=0;for(let r of i){for(let o of r.pos)t.push(o);for(let o of r.idx)e.push(n+o);n+=r.pos.length/3}let s=new re;return s.setAttribute("position",new Pt(t,3)),s.setIndex(e),s.computeVertexNormals(),s}var yu=new Map,Dr=(i,t)=>(yu.has(i)||yu.set(i,t()),yu.get(i));function yp(i,{srgb:t=!1,repeat:e=!0,aniso:n=8}={}){return t&&(i.colorSpace=an),e&&(i.wrapS=i.wrapT=Un),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=ci,i.needsUpdate=!0,i}function Ti(i,t,e,n){let s=t/n,r=e/n,o=i(t,e),a=i(t-n,e),l=i(t,e-n),c=i(t-n,e-n);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r}function ui(i,t,e=1){let n=new Float32Array(i*i);for(let a=0;a<i;a++)for(let l=0;l<i;l++)n[a*i+l]=t(l/i,a/i);let s=new Uint8Array(i*i*4),r=(a,l)=>n[(l+i)%i*i+(a+i)%i];for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=(r(l+1,a)-r(l-1,a))*e,h=(r(l,a+1)-r(l,a-1))*e,d=Math.hypot(c,h,1),f=(a*i+l)*4;s[f]=(-c/d*.5+.5)*255,s[f+1]=(-h/d*.5+.5)*255,s[f+2]=(1/d*.5+.5)*255,s[f+3]=255}let o=new si(s,i,i,wn);return o.flipY=!1,yp(o)}function ke(i,t,e,n={}){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),yp(new bo(s),{srgb:!0,repeat:!1,...n})}var Yn=(i=1,t=1.6)=>Dr(`grit${i}:${t}`,()=>{let e=me(i),n=me(i+7),s=256;return ui(s,(r,o)=>{let a=r*s,l=o*s;return .55*Ti(e,a/2.2,l/2.2,s/2.2)+.45*Ti(n,a/5.5,l/5.5,s/5.5)},t)}),_a=(i=1.2)=>Dr(`weave${i}`,()=>{let e=me(5);return ui(128,(n,s)=>{let r=Math.sin(n*Math.PI*2*32),o=Math.sin(s*Math.PI*2*32);return .5*r*o+.5*Math.max(r,o)+.15*Ti(e,n*128/3,s*128/3,128/3)},i)}),rh=(i=3,t=.8)=>Dr(`soft${i}:${t}`,()=>{let e=me(i),n=me(i+3),s=256;return ui(s,(r,o)=>{let a=r*s,l=o*s;return Ti(e,a/28,l/28,s/28)+.25*Ti(n,a/3,l/3,s/3)},t)}),xu=(i="ash")=>Dr(`wood${i}`,()=>{let n={ash:[205,176,138],oak:[176,138,98],dark:[128,98,70]}[i]||[205,176,138],s=me(i.length*13+2),r=me(41),o=(c,h)=>{let d=Ti(s,c*6,h*1.5,6)*.06+Ti(r,c*2,h*.6,2)*.1,f=Math.sin((c+d)*Math.PI*2*34),p=Math.sin((c+d*1.7)*Math.PI*2*91+1.3);return .6*f+.4*p},a=ke(512,512,c=>{let h=c.createImageData(512,512),d=se(9);for(let f=0;f<512;f++)for(let p=0;p<512;p++){let g=o(p/512,f/512),x=Ti(r,p/90,f/300,512/90)*.06,m=1+g*.045+x+(d()-.5)*.02,u=(f*512+p)*4;h.data[u]=n[0]*m,h.data[u+1]=n[1]*m,h.data[u+2]=n[2]*m,h.data[u+3]=255}c.putImageData(h,0,0)},{repeat:!0}),l=ui(256,(c,h)=>o(c,h)*.5,.9);return{map:a,normalMap:l}}),xp=(i=11,t=[198,192,184])=>Dr(`conc${i}${t}`,()=>{let n=me(i),s=me(i+5);return ke(512,512,r=>{let o=r.createImageData(512,512),a=se(i);for(let l=0;l<512;l++)for(let c=0;c<512;c++){let d=1+(Ti(n,c/110,l/110,4.654545454545454)*.05+Ti(s,c/34,l/34,15.058823529411764)*.03)+(a()-.5)*.025,f=(l*512+c)*4;o.data[f]=t[0]*d,o.data[f+1]=t[1]*d,o.data[f+2]=t[2]*d,o.data[f+3]=255}r.putImageData(o,0,0);for(let l=0;l<260;l++)r.fillStyle=`rgba(90,84,76,${.08+a()*.14})`,r.beginPath(),r.arc(a()*512,a()*512,.5+a()*1.1,0,Math.PI*2),r.fill()},{repeat:!0})}),Ma=(i=0,t="255,255,255")=>Dr(`disc${i}${t}`,()=>ke(64,64,(e,n)=>{let s=e.createRadialGradient(n/2,n/2,n*i,n/2,n/2,n/2);s.addColorStop(0,`rgba(${t},1)`),s.addColorStop(.5,`rgba(${t},0.45)`),s.addColorStop(1,`rgba(${t},0)`),e.fillStyle=s,e.fillRect(0,0,n,n)}));var Us={a:{scale:1,skin:"#dfbfa8",top:"#6d7050",topStyle:"tank",bottom:"#47484b",bottomStyle:"crop",hair:"#4a3427",hairStyle:"pony",limb:1,shoulders:1,hips:1,waist:1,chest:1,voice:"f"},b:{scale:1.06,skin:"#dab89f",top:"#c8bca4",topStyle:"tee",bottom:"#676648",bottomStyle:"shorts",hair:"#3b2a20",hairStyle:"short",limb:1.1,shoulders:1.09,hips:.93,waist:1.08,chest:.3,voice:"m"},c:{scale:1.03,skin:"#c1977a",top:"#8a9173",topStyle:"tee",bottom:"#4b4b4f",bottomStyle:"crop",hair:"#2a2420",hairStyle:"short",limb:1.07,shoulders:1.07,hips:.94,waist:1.06,chest:.3},d:{scale:.98,skin:"#e0bda3",top:"#a48e78",topStyle:"tank",bottom:"#5a5850",bottomStyle:"crop",hair:"#6a4a34",hairStyle:"pony",limb:.97,shoulders:.98,hips:1,waist:1,chest:.9}},vu="#5f5a54",_u="#9c8667",j2="#aaa688",J2="#ddd8c8",K2="#8c8d8c",Q2="#3d3c3b",t_="#a8804f",e_="#b89263",n_={skin:"return -1.0;",cloth:"return 1.0;",tank:`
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
    return mix(front, back, smoothstep(-0.02, 0.02, p.z));`,limb:"return (uHem - g.x) * uLen;"};function Nr(i,{skin:t,cloth:e="#888888",scale:n=1,hem:s=0,len:r=1,clothNormal:o=!0}={}){let a=new Uo({color:"#ffffff",roughness:.6,metalness:0,sheen:.35,sheenRoughness:.7,sheenColor:new Mt("#fff1e4")});o&&i!=="skin"&&(a.normalMap=_a(1),a.normalScale=new gt(.22,.22));let l={uSkin:{value:new Mt(t)},uCloth:{value:new Mt(e)},uScale:{value:n},uHem:{value:s},uLen:{value:r}};return a.userData.uniforms=l,a.onBeforeCompile=c=>{Object.assign(c.uniforms,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aGarment;
varying vec3 vLocalPos;
varying vec2 vGarment;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocalPos = position;
vGarment = aGarment;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSkin; uniform vec3 uCloth; uniform float uScale; uniform float uHem; uniform float uLen;
        varying vec3 vLocalPos; varying vec2 vGarment;
        float garment(vec3 p, vec2 g) { ${n_[i]} }
        float gMask;`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec3 lp = vLocalPos / uScale;
          float gd = garment(lp, vGarment);
          float aa = max(fwidth(gd), 1e-5);
          gMask = smoothstep(-aa, aa, gd);
          float hemLine = (1.0 - smoothstep(0.0015, 0.0045, abs(gd - 0.005))) * gMask;
          diffuseColor.rgb = mix(uSkin, uCloth * (1.0 - 0.14 * hemLine), gMask);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.58, 0.9, gMask);`).replace("#include <normal_fragment_maps>",i==="skin"?"#include <normal_fragment_maps>":`
        #ifdef USE_NORMALMAP
          { vec3 nrm0 = normal;
            #include <normal_fragment_maps>
            normal = normalize(mix(nrm0, normal, gMask)); }
        #endif`)},a.customProgramCacheKey=()=>`body:${i}`,a}function Mu(i,t,e,n,s,r,o){let a=i_.subVectors(t,i),l=a.length(),c=l>1e-6?a.divideScalar(l):a.set(0,-1,0);l=Nt(l,Math.abs(e-n)+.001,e+n-.001);let h=Nt((e*e+l*l-n*n)/(2*e*l),-1,1),d=Math.sqrt(1-h*h),f=s_.copy(s).addScaledVector(c,-s.dot(c));f.lengthSq()<1e-8&&f.set(0,0,1),f.normalize(),r.copy(i).addScaledVector(c,e*h).addScaledVector(f,e*d),o.copy(i).addScaledVector(c,l)}var i_=new w,s_=new w,vp=new ee;function oh(i,t,e,n){return vp.makeBasis(i,t,e),n.setFromRotationMatrix(vp)}var Su=new w(0,1,0),ah=new w(0,1,0),r_=new w(0,0,1),ch=.75,o_=.8,_p=-.1,Mp=1.15,lh=.8,Ns=1.75,Sp=.8,bp=-.6,a_=3,c_=2.5,l_=.2,h_=.04,u_=.15,d_=.55,f_=new w,Ur=class{constructor(t="a"){let e=Us[t]||Us.a;this.look=e;let n=this.S=e.scale;this.group=new _e,this.group.name="climber";let s=(D,Z=.85,L={})=>new Re({color:D,roughness:Z,metalness:0,...L}),r=(D=.85)=>new Re({vertexColors:!0,roughness:D,metalness:0}),o=(D,Z,L=this.group)=>{let ut=new Qt(D,Z);return ut.castShadow=!0,ut.receiveShadow=!0,L.add(ut),ut},a=e.skin,l=Nr("skin",{skin:a,scale:n}),c=s(vu,.92),h=s(_u,.9),d=e.limb,f=Math.sqrt(d);this.pelvisG=new _e,this.group.add(this.pelvisG);let p=e.hips,g=e.waist,x=[{y:-.172,rx:.03,rz:.03,cz:.004},{y:-.15,rx:.075*p,rz:.058,cz:.008},{y:-.115,rx:.128*p,rz:.09,cz:.014},{y:-.07,rx:.158*p,rz:.108,cz:.02},{y:-.025,rx:.164*p,rz:.108,cz:.016},{y:.03,rx:.154*p,rz:.098,cz:.007},{y:.085,rx:.132*(p+g)/2,rz:.088,cz:.001},{y:.13,rx:.121*g,rz:.084,cz:0}],m=va(sh(x,16),n),u=(D,Z,L)=>{if(L>0){let ut=Math.exp(-(((Z/n+.065)/.06)**2))*Math.exp(-(((Math.abs(D)/n-.07)/.06)**2));L+=ut*.02*n}return[D,Z,L]},y=Nr("cloth",{skin:a,cloth:e.bottom,scale:n});o(hs(m,{segs:32,shape:u,exponent:2.25}),y,this.pelvisG);let v=(D,Z=.0075)=>{let L=0;for(;L<m.length-2&&m[L+1].y<D*n;)L++;let ut=m[L],yt=m[L+1],Et=Nt((D*n-ut.y)/(yt.y-ut.y),0,1);return{y:D*n,rx:ut.rx+(yt.rx-ut.rx)*Et+Z*n,rz:ut.rz+(yt.rz-ut.rz)*Et+Z*n,cz:ut.cz+(yt.cz-ut.cz)*Et}},_=[.026,.03,.0375,.0385,.066,.0955,.0965,.104,.108].map(D=>v(D));for(let D of[0,8])_[D].rx-=.005*n,_[D].rz-=.005*n;o(hs(_,{segs:32,capTop:!1,capBottom:!1,exponent:2.25,color:(D,Z)=>Z<.038*n||Z>.096*n?_u:vu}),r(.92),this.pelvisG);let S=v(.066),E=o(new yn(.034*n,.036*n,.008*n),s(K2,.45,{metalness:.7}),this.pelvisG);E.position.set(-.05*n,.066*n,S.cz-S.rz*.93),E.rotation.y=.32;let M=o(new ai(.03*n,.0065*n,6,16),h,this.pelvisG);M.scale.set(.5,1.25,1),M.rotation.y=Math.PI/2,M.position.set(0,.012*n,S.cz-S.rz-.012*n);for(let D of[-1,1])for(let Z of[-.035,.05]){let L=o(new ai(.03*n,.0045*n,5,12,Math.PI),c,this.pelvisG);L.position.set(D*(S.rx*.97),.04*n,Z*n),L.rotation.set(Math.PI,D*(Math.PI/2-Z*4),0),L.scale.set(1,1.2,.5)}let b=new _e;b.position.set(.012*n,-.03*n,S.cz+S.rz+.046*n),b.rotation.x=.1,this.pelvisG.add(b);let z=[[0,-.07],[.03,-.07],[.043,-.058],[.049,-.02],[.048,.03],[.05,.042]].map(([D,Z])=>new gt(D*n,Z*n)),A=new Sr(z,22);{let D=A.attributes.uv;for(let Z=0;Z<D.count;Z++)D.setXY(Z,D.getX(Z)*5,D.getY(Z)*2)}o(A,s(j2,.97,{normalMap:_a(1),normalScale:new gt(.18,.18)}),b);let R=o(new ai(.048*n,.0075*n,8,22),s(J2,1),b);R.rotation.x=Math.PI/2,R.position.y=.044*n;let I=o(new bs(.044*n,18),s("#e9e5dc",1),b);I.rotation.x=-Math.PI/2,I.position.y=.034*n,I.castShadow=!1,o(new ai(.012*n,.003*n,5,10),c,b).position.set(0,.052*n,-.043*n),this.hipLocal=[new w(-.088*n*p,-.05*n,.006*n),new w(.088*n*p,-.05*n,.006*n)],this.tieInLocal=new w(0,-.02*n,S.cz-S.rz-.02*n),this.bagLocal=new w(.012*n,.04*n,S.cz+S.rz+.06*n),this.chestG=new _e,this.group.add(this.chestG);let C=e.shoulders,U=[{y:-.04,rx:.13*g,rz:.091,cz:0},{y:0,rx:.1225*g,rz:.086,cz:0},{y:.08,rx:.126*g,rz:.089,cz:-.004},{y:.16,rx:.138*(g+C)/2,rz:.097,cz:-.009},{y:.24,rx:.15*C,rz:.1,cz:-.011},{y:.3,rx:.158*C,rz:.094,cz:-.006},{y:.345,rx:.157*C,rz:.08,cz:.002},{y:.378,rx:.128*C,rz:.064,cz:.006},{y:.404,rx:.082,rz:.053,cz:.008},{y:.426,rx:.05,rz:.045,cz:.009}],H=e.topStyle==="tee",k=va(sh(U,40),n);if(H)for(let D of k)D.y<.392*n&&(D.rx+=.007*n,D.rz+=.007*n);for(let D of k){let Z=D.y/n+.1;if(Z>.135)continue;let L=v(Z,.0035),ut=Nt((.135-Z)/.03,0,1);D.rx+=(L.rx-D.rx)*ut,D.rz+=(L.rz-D.rz)*ut,D.cz+=(L.cz-D.cz)*ut}let tt=e.chest,X=(D,Z,L)=>{let ut=Z/n,yt=Math.abs(D)/n;if(L<0){let Et=Math.exp(-(((ut-.235)/.055)**2))*Math.exp(-(((yt-.07)/.055)**2));L-=Et*.02*tt*n}else{let Et=Math.exp(-(((ut-.27)/.07)**2))*Math.exp(-(((yt-.075)/.05)**2));L+=Et*.008*n,L-=Math.exp(-((yt/.022)**2))*.006*n*Nt((ut-.02)/.1,0,1)*Nt((.36-ut)/.08,0,1)}return[D,Z,L]},Q=Nr(e.topStyle,{skin:a,cloth:e.top,scale:n});this.torso=o(hs(k,{segs:56,shape:X,exponent:2.3}),Q,this.chestG),this.shoulderLocal=[new w(-.161*n*C,.343*n,.006*n),new w(.161*n*C,.343*n,.006*n)];let ot=Nr("cloth",{skin:a,cloth:e.top,scale:n}),_t=(H?.0495:.0465)*n*d;this.shoulderCaps=[0,1].map(()=>o(new oi(_t,20,14),H?ot:l)),o(hs(va([{y:.372,rx:.056,rz:.05,cz:.012},{y:.405,rx:.05,rz:.047,cz:.012},{y:.445,rx:.046,rz:.045,cz:.011},{y:.5,rx:.045,rz:.044,cz:.008}],n),{segs:20,capTop:!1}),l,this.chestG),this.headG=new _e,this.headG.position.set(0,.47*n,.006*n),this.chestG.add(this.headG);let rt=va(sh([{y:-.014,rx:.014,rz:.02,cz:-.056},{y:0,rx:.031,rz:.05,cz:-.039},{y:.022,rx:.048,rz:.071,cz:-.02},{y:.055,rx:.0635,rz:.088,cz:-.006},{y:.095,rx:.0735,rz:.096,cz:.003},{y:.135,rx:.076,rz:.098,cz:.008},{y:.172,rx:.071,rz:.089,cz:.01},{y:.198,rx:.056,rz:.07,cz:.01},{y:.215,rx:.031,rz:.04,cz:.01},{y:.222,rx:.008,rz:.01,cz:.01}],34),n),V=(D,Z,L)=>Math.exp(-(((D-Z)/L)**2));o(hs(rt,{segs:72,shape:(D,Z,L,ut,yt,Et)=>{let it=Z/n,Xt=D/n,zt=Math.abs(Xt),qt=Nt(-(L-Et.cz)/(Et.rz||1),0,1);if(qt>0){let F=0;F+=.006*qt*qt,F-=.002*V(it,.128,.014)*V(zt,.03,.03),F+=.0024*V(it,.108,.012)*V(zt,.031,.018),F-=.003*V(it,.082,.02)*V(zt,.044,.02);let T=Nt((.126-it)/.05,0,1),K=V(Xt,0,.0075+.006*T)*(.0035+.0115*T*T)*(it>.076?Nt((.134-it)/.012,0,1):V(it,.076,.009));F-=K,F-=.0032*V(it,.05,.008)*V(Xt,0,.022),F+=.0016*V(it,.0375,.005)*V(Xt,0,.03),F-=.004*V(it,.016,.014)*V(Xt,0,.022),L+=F*n*qt}return[D,Z,L]},exponent:2.08}),l,this.headG);for(let D of[-1,1]){let Z=new oi(.019*n,12,10);Z.scale(.42,1.3,.85);let L=o(Z,l,this.headG);L.position.set(D*.0745*n,.094*n,.014*n),L.rotation.y=D*.25}this.pods=new _e,this.pods.visible=!1,this.headG.add(this.pods);let G=new Re({color:"#f4f3ef",roughness:.28,metalness:0});for(let D of[-1,1]){let Z=new _e;Z.position.set(D*.0815*n,.091*n,.012*n);let L=new Qt(new oi(.0105*n,14,10),G);L.scale.set(.75,1,1);let ut=new Qt(new wo(.0036*n,.026*n,4,8),G);ut.position.set(D*.001*n,-.018*n,-.0025*n),ut.rotation.x=.14,Z.add(L,ut),this.pods.add(Z)}this.earLocal=[-1,1].map(D=>new w(D*.1*n,.088*n,.02*n)),this._earM=new ee;let q=new Re({vertexColors:!0,roughness:.62,side:Te}),dt=e.hairStyle==="pony";if(o(g_(rt,n,dt?{front:.174,side:.112,back:.034,thick:.013,tousle:.003,sweep:1,fringe:.03}:{front:.176,side:.13,back:.05,thick:.018,tousle:.015,sweep:0,fringe:.01},e.hair),q,this.headG),this.pony=null,dt){let D=o(new ai(.017*n,.0055*n,6,12),s("#2f2d2b",.8),this.headG);D.position.set(0,.138*n,.106*n),D.rotation.x=.9;let Z=new Ir({radial:10,rows:18,color:L=>m_(e.hair,.92+.1*Math.sin(L*9)),profile:Fr([[0,.022*n],[.22,.039*n],[.6,.034*n],[.9,.018*n],[1,.004*n]]),flat:.72,round:.05});this.ponyMesh=o(Z.geometry,q),this.ponyMesh.frustumCulled=!1,this.pony={tube:Z,baseLocal:new w(0,.136*n,.114*n),base:new w,mid:new w,tip:new w,pMid:new w,pTip:new w,init:!1}}let Y=Fr([[0,.0462],[.2,.0465],[.55,.041],[.9,.035],[1,.034]]),$=Fr([[0,.034],[.2,.0385],[.6,.031],[1,.0235]]);this.upperArm=.29*n,this.foreArm=.32*n,this.wristAt=.218*n;let j=this.upperArm+this.wristAt,et=.17*n/j,lt=Nr("limb",{skin:a,cloth:e.top,scale:n,hem:H?et:-1,len:j});this.arms=[0,1].map(()=>{let D=new Ir({radial:14,rows:30,round:.05*n,profile:(L,ut,yt)=>n*d*(ut===0?Y(yt)+(H?.005*(1-Nt((L-et+.02)/.02,0,1)):0):$(yt)),flat:L=>1-.2*Nt((L-.72)/.28,0,1)}),Z=o(D.geometry,lt);return Z.frustumCulled=!1,D}),this.hands=[-1,1].map(D=>{let Z=o(y_(n*f*1.04,D),l);return Z.morphTargetInfluences=[0],Z});let Tt=Fr([[0,.087],[.22,.083],[.62,.068],[1,.053]]),xt=Fr([[0,.053],[.26,.057],[.62,.044],[1,.033]]),Lt=e.bottomStyle==="crop";this.thigh=.43*n,this.shin=.42*n;let bt=this.thigh+this.shin,Rt=Lt?(.43+.42*.56)/.85:.43*.66/.85,mt=Nr("limb",{skin:a,cloth:e.bottom,scale:n,hem:Rt,len:bt});this.legs=[0,1].map(()=>{let D=new Ir({radial:16,rows:36,round:.065*n,profile:(L,ut,yt)=>{let Et=ut===0?Tt(yt):xt(yt),Xt=(1-Nt((L-Rt+.012)/.012,0,1))*(Lt?.006:.007+.007*Nt(L/Rt,0,1));return n*f*(Et+Xt)}}),Z=o(D.geometry,mt);return Z.frustumCulled=!1,D}),this.legLoops=[0,1].map(()=>{let D=(Tt(.26)+(Lt?.006:.0098)+.0045)*n*f,Z=.019*n,L=.006*n,ut=new Sr([[D-L,-Z],[D,-Z*.8],[D,-Z*.55],[D,Z*.55],[D,Z*.8],[D-L,Z]].map(([Xt,zt])=>new gt(Xt,zt)),28),yt=[],Et=new Mt,it=ut.attributes.position;for(let Xt=0;Xt<it.count;Xt++)Et.set(Math.abs(it.getY(Xt))>Z*.6?_u:vu),yt.push(Et.r,Et.g,Et.b);return ut.setAttribute("color",new Pt(yt,3)),ut.rotateX(Math.PI/2),o(ut,r(.92))}),this.risers=[0,1].map(()=>{let D=new Ye(.0055*n,.0055*n,1,6);return D.translate(0,.5,0),o(D,c)});let wt=r(.8);this.shoes=[-1,1].map(D=>{let Z=new _e;this.group.add(Z);let L=o(x_(n,D),wt,Z);return L.rotation.x=Math.atan2(.06,.178),Z}),this._v=Array.from({length:12},()=>new w),this._q=new Pe,this._headQ=new Pe,this._e=new cn(0,0,0,"YXZ"),this.shoulders=[new w,new w],this.hips=[new w,new w],this.elbows=[new w,new w],this.knees=[new w,new w],this.wrists=[new w,new w],this.handEnds=[new w,new w],this.ankles=[new w,new w],this.curl=[.3,.3],this._headM=new ee,this._kneeV=Array.from({length:2},()=>new w),this._bend=Array.from({length:4},()=>({dir:new w,goal:new w,axis:new w,root:new w,way:1,live:!1})),this._bendV=Array.from({length:6},()=>new w),this._turns=[{a:0,ok:!1},{a:0,ok:!1}],this._dt=0,this.footDirs=[new w,new w],this._plant=[1,1],this._fv=Array.from({length:6},()=>new w)}placeLeg(t,e,n,s,r,o,a,l,c,h,d){let f=this.S,[p,g,x,m,u,y]=this._fv;a?p.set((a(e.toe.x+.25,e.toe.y)-a(e.toe.x-.25,e.toe.y))/(2*.25),0,-1):(p.set(-e.n.x,0,-e.n.z),p.lengthSq()<1e-6&&p.set(-o.x,0,-o.z)),p.normalize(),g.set(-p.z,0,p.x).multiplyScalar(n);let v=(.09-.035*l)*f,_=(R,I=0)=>{let N=Math.sin(R),C=Math.cos(R),U=Math.max(0,N),H=(.125+.021*l-.016*U)*f,k=Math.hypot(H,v),tt=Math.atan2(v,H)+I,X=k*Math.cos(tt),Q=k*Math.sin(tt),ot=.03*U*f;d.copy(p).multiplyScalar(C).addScaledVector(g,N),y.copy(e.toe).addScaledVector(d,-X).addScaledVector(Su,Q).addScaledVector(g,ot*C).addScaledVector(p,-ot*N),d.multiplyScalar(X).addScaledVector(Su,-Q).normalize()};_(ch),this.placeKnee(t,y,n,s,r,o,a,c,h,!1);let S=ch;u.subVectors(h,t).normalize(),m.subVectors(c,t),m.addScaledVector(u,-m.dot(u));let E=m.length();if(E>1e-5){x.copy(u).multiplyScalar(E).addScaledVector(m,f_.subVectors(h,c).dot(u)/E);let R=x.dot(g),I=x.dot(p),N=Math.hypot(R,I),C=Nt((N/(x.length()||1)-.15)/.25,0,1)*Nt((I/(N||1)+.35)/.45,0,1);S=Nt(ch+(Math.atan2(R,I)*o_-ch)*C,_p,Mp)}let M=this.thigh+this.shin-.002,b=()=>y.distanceTo(t)>M,z=R=>{let I=0,N=1;for(let C=0;C<10;C++){let U=(I+N)/2;R(U),b()?I=U:N=U}return N},A=0;if(_(S),b()){u.subVectors(e.toe,t);let R=Nt(Math.atan2(u.dot(g),u.dot(p)),_p,Mp);_(R),b()?(S=R,_(S,lh),A=b()?lh:lh*z(I=>_(S,lh*I))):S+=(R-S)*z(I=>_(S+(R-S)*I)),_(S,A)}this.placeKnee(t,y,n,s,r,o,a,c,h,!0)}placeKnee(t,e,n,s,r,o,a,l,c,h){let[d,f]=this._kneeV;d.copy(s).multiplyScalar(n*.55).addScaledVector(o,-1).addScaledVector(r,.2),f.subVectors(e,t),f.crossVectors(o,f).multiplyScalar(n),this.bend(n<0?0:1,t,e,this.thigh,this.shin,d,f,a,.085*this.S,l,c,h,!1)}placeArm(t,e,n,s,r,o,a,l,c){let h=t===0?-1:1,[d,f]=this._kneeV;d.subVectors(n,e).normalize();let p=d.dot(s)*h,g=d.dot(r),x=d.dot(o),m=(Sp*p+bp*g)/Math.max(1-x,.05);d.copy(s).multiplyScalar(h*(Sp-m*p)).addScaledVector(r,bp-m*g).addScaledVector(o,m*(1-x)),f.copy(s).multiplyScalar(h).addScaledVector(o,.5),this.bend(2+t,e,n,this.upperArm,this.foreArm,d,f,a,.05*this.S,l,c,!0,!0)}bend(t,e,n,s,r,o,a,l,c,h,d,f,p){let g=this._bend[t],[x,m,u,y,v,_]=this._bendV,S=!g.live||!(this._dt>0)||g.root.distanceToSquared(e)>.04;_.subVectors(n,e);let E=_.length(),M=.25*(s+r);!S&&E<M&&(_.addScaledVector(g.axis,2*(M-E)),_.setLength(E).add(e),n=_),Mu(e,n,s,r,o,h,d),x.subVectors(d,e).normalize(),y.copy(e).addScaledVector(x,m.subVectors(h,e).dot(x)),m.subVectors(h,y);let b=m.length();if(b<1e-5){f&&(g.live=!1);return}m.divideScalar(b),u.crossVectors(x,m);let z=H=>h.copy(y).addScaledVector(m,b*Math.cos(H)).addScaledVector(u,b*Math.sin(H)),A=H=>(z(H),h.z-l(h.x,h.y)-c),R=0,I=g.way,N=H=>(v.copy(H).addScaledVector(x,-H.dot(x)),v.lengthSq()>1e-6?Math.atan2(v.dot(u),v.dot(m)):NaN),C=S?NaN:N(g.goal);if(l&&p){let H=u.dot(a);(S||Math.abs(H)>.3*a.length())&&(I=Math.sign(H)||1);let k=_t=>{let kt=Math.min(0,A(I*_t))/h_;return 1-Math.cos(_t)+kt*kt},tt=this._turns[0],X=(_t,kt)=>{let rt=.15;for(let V=0;V<9;V++){let J=Math.min(Ns,_t+rt),G=Math.max(0,_t-rt),q=J>_t?k(J):1/0,dt=G<_t?k(G):1/0;q<kt&&q<=dt?(_t=J,kt=q):dt<kt?(_t=G,kt=dt):rt*=.5}tt.a=_t,tt.c=kt},Q=0,ot=k(0);if(ot>0){for(let _t=1;_t<=8;_t++){let kt=Ns*_t/8,rt=k(kt);rt<ot&&(ot=rt,Q=kt)}X(Q,ot),Q=tt.a,ot=tt.c}if(R=Q,C===C&&I===g.way){let _t=Nt(I*C,0,Ns);X(_t,k(_t)),tt.c-ot<u_&&(R=tt.a)}R*=I}else if(l){let H=u.dot(a);Math.abs(H)>.05*a.length()&&(I=Math.sign(H)),A(0)<0&&(R=this.clearTurn(A,I,this._turns[0]).a)}let U=R;if(!S){let H=tt=>p?tt-Math.round(tt/(2*Math.PI))*2*Math.PI:tt,k=N(g.dir);if(k===k){let tt=C===C?Math.abs(H(R-C)):1/0,Q=(l&&!p&&A(k)<-c?c_:1)*(p?d_:1)*a_*this._dt/Math.max(b,.05)+(tt<l_?tt:0);R=k+Nt(H(R-k),-Q,Q)}}if(z(R),f){let H=Math.cos(U),k=Math.sin(U);g.axis.copy(x),g.goal.copy(m).multiplyScalar(H).addScaledVector(u,k),g.dir.subVectors(h,y).divideScalar(b),g.root.copy(e),g.way=I,g.live=!0}}clearTurn(t,e,n){let s=0,r=-1,o=0,a=t(0);for(let x=1;x<=12;x++){let m=Ns*x/12,u=t(e*m);if(u>=0){r=m;break}u>a&&(a=u,o=m),s=m}if(r>=0){for(let x=0;x<10;x++){let m=(s+r)/2;t(e*m)>=0?r=m:s=m}return n.a=e*r,n.ok=!0,n}let l=.381966,c=Math.max(0,o-Ns/12),h=Math.min(Ns,o+Ns/12),d=c+l*(h-c),f=h-l*(h-c),p=t(e*d),g=t(e*f);for(let x=0;x<12;x++)p>g?(h=f,f=d,g=p,d=c+l*(h-c),p=t(e*d)):(c=d,d=f,p=g,f=h-l*(h-c),g=t(e*f));return n.a=e*(d+f)/2,n.ok=!1,n}tieIn(t){return t.copy(this.tieInLocal).applyMatrix4(this.pelvisG.matrix)}bagPoint(t){return t.copy(this.bagLocal).applyMatrix4(this.pelvisG.matrix)}earPoint(t,e){this.headG.updateMatrix();let n=this._earM.multiplyMatrices(this.chestG.matrix,this.headG.matrix);return e.copy(this.earLocal[t<0?0:1]).applyMatrix4(n)}setPods(t){this.pods.visible=t}figurePose(){this._fig||(this._fig={neck:new w,head:new w,shoulders:this.shoulders,elbows:this.elbows,hands:this.handEnds,hips:this.hips,knees:this.knees,ankles:this.ankles,feet:this.footDirs});let t=this.chestG.matrix;return this._fig.neck.set(0,.36*this.S,0).applyMatrix4(t),this._fig.head.set(0,.59*this.S,0).applyMatrix4(t),this._fig}update(t,e){let n=this.S;this._dt=e;let[s,r,o,a,l,c,h,d,f,p,g,x]=this._v;r.copy(t.pelvisUp).normalize(),o.copy(t.back).addScaledVector(r,-t.back.dot(r)).normalize(),s.crossVectors(r,o).normalize(),oh(s,r,o,this.pelvisG.quaternion),t.hipTwist&&this.pelvisG.quaternion.multiply(this._q.setFromAxisAngle(ah,t.hipTwist)),this.pelvisG.position.copy(t.pelvis),this.pelvisG.updateMatrix(),s.set(1,0,0).applyQuaternion(this.pelvisG.quaternion),o.set(0,0,1).applyQuaternion(this.pelvisG.quaternion),l.copy(t.chestUp).normalize(),c.copy(t.back).addScaledVector(l,-t.back.dot(l)).normalize(),a.crossVectors(l,c).normalize(),oh(a,l,c,this.chestG.quaternion),t.twist&&this.chestG.quaternion.multiply(this._q.setFromAxisAngle(ah,t.twist)),this.chestG.position.copy(t.pelvis).addScaledVector(r,.1*n);let m=Math.sin(t.breath||0);this.chestG.scale.set(1+.007*m,1+.003*m,1+.016*m),this.chestG.updateMatrix(),a.set(1,0,0).applyQuaternion(this.chestG.quaternion),c.set(0,0,1).applyQuaternion(this.chestG.quaternion);for(let u=0;u<2;u++){let y=u===0?-1:1,v=t.hands[u],_=this.shoulders[u].copy(this.shoulderLocal[u]).applyMatrix4(this.chestG.matrix);x.subVectors(v.p,_);let S=x.length()||1,E=Nt(x.dot(l)/S,0,1);_.addScaledVector(l,.034*n*E).addScaledVector(a,-y*.018*n*E),t.elbowPole?(f.copy(t.elbowPole).x*=y,Mu(_,v.p,this.upperArm,this.foreArm,f,this.elbows[u],this.handEnds[u]),this._bend[2+u].live=!1):this.placeArm(u,_,v.p,a,l,c,t.wallZ,this.elbows[u],this.handEnds[u]);let M=h.subVectors(this.handEnds[u],this.elbows[u]).normalize();this.wrists[u].copy(this.elbows[u]).addScaledVector(M,this.wristAt),this.arms[u].update(_,this.elbows[u],this.wrists[u],c);let b=d.subVectors(this.elbows[u],_).normalize(),z=this.shoulderCaps[u];z.position.copy(_),z.quaternion.setFromUnitVectors(ah,b);let A=this.hands[u],R=d.copy(M);v.attached&&R.lerp(Su,.4).normalize();let I=v.attached||v.reaching?p.copy(v.n):p.copy(a).multiplyScalar(y).addScaledVector(c,.35);I.addScaledVector(R,-I.dot(R)),I.lengthSq()<1e-6&&I.copy(c),I.normalize();let N=g.crossVectors(R,I).normalize();oh(N,R,I,A.quaternion),A.position.copy(this.wrists[u]);let C=v.attached?1:v.reaching?.12:.4;this.curl[u]+=(C-this.curl[u])*Math.min(1,e*11),A.morphTargetInfluences[0]=this.curl[u]}for(let u=0;u<2;u++){let y=u===0?-1:1,v=t.feet[u],_=this.hips[u].copy(this.hipLocal[u]).applyMatrix4(this.pelvisG.matrix),S=this.footDirs[u];t.kneePole?(f.copy(t.kneePole).x*=y,Mu(_,v.ankle,this.thigh,this.shin,f,this.knees[u],this.ankles[u]),this._bend[u].live=!1,S.subVectors(v.toe,this.ankles[u]),S.lengthSq()<1e-6&&S.set(0,-.3,-1),S.normalize()):(this._plant[u]+=((v.attached||v.reaching?1:0)-this._plant[u])*Math.min(1,e*10),this.placeLeg(_,v,y,s,r,o,t.wallZ,this._plant[u],this.knees[u],this.ankles[u],S)),this.legs[u].update(_,this.knees[u],this.ankles[u],o);let E=this.legLoops[u],M=h.subVectors(this.knees[u],_).normalize();E.position.copy(_).addScaledVector(M,.112*n),E.quaternion.setFromUnitVectors(r_,M);let b=this.risers[u],z=d.copy(E.position).addScaledVector(o,.08*n),A=p.set(y*.085*n,.04*n,.1*n).applyMatrix4(this.pelvisG.matrix);b.position.copy(z),g.subVectors(A,z);let R=g.length()||.001;b.quaternion.setFromUnitVectors(ah,g.divideScalar(R)),b.scale.set(1,R,1);let I=this.shoes[u],N=d.set(0,1,0).addScaledVector(S,-S.y).normalize(),C=p.copy(S).negate(),U=g.crossVectors(N,C).normalize();N.crossVectors(C,U).normalize(),oh(U,N,C,I.quaternion),I.position.copy(this.ankles[u])}if(t.look){let u=h.copy(this.headG.position).applyMatrix4(this.chestG.matrix),y=d.subVectors(t.look,u).applyQuaternion(this._q.copy(this.chestG.quaternion).invert()),v=Nt(-Math.atan2(y.x,-y.z),-.95,.95),_=Nt(Math.atan2(y.y,Math.hypot(y.x,y.z)),-.5,.6);this._headQ.setFromEuler(this._e.set(_,v,0)),this.headG.quaternion.slerp(this._headQ,Math.min(1,e*3.2))}if(this.pony){let u=this.pony;this.headG.updateMatrix();let y=this._headM.multiplyMatrices(this.chestG.matrix,this.headG.matrix);u.base.copy(u.baseLocal).applyMatrix4(y);let v=h.set(0,.1*n,0).applyMatrix4(y);u.init||(u.mid.copy(u.base).add(d.set(0,-.08,.05)),u.tip.copy(u.mid).add(d.set(0,-.12,.01)),u.pMid.copy(u.mid),u.pTip.copy(u.tip),u.init=!0);let _=Math.min(e,1/30);for(let[S,E]of[[u.mid,u.pMid],[u.tip,u.pTip]]){let M=(S.x-E.x)*.92,b=(S.y-E.y)*.92,z=(S.z-E.z)*.92;E.copy(S),S.x+=M,S.y+=b-9.8*_*_,S.z+=z}for(let S=0;S<3;S++){Ep(u.base,u.mid,.09*n,!0),Ep(u.mid,u.tip,.12*n,!1);for(let E of[u.mid,u.tip]){let M=d.subVectors(E,v);M.length()<.112*n&&E.copy(v).addScaledVector(M.normalize(),.112*n);let z=d.subVectors(E,this.chestG.position).dot(c);z<.085*n&&E.addScaledVector(c,.085*n-z)}}u.tube.update(u.base,u.mid,u.tip,c)}}},p_=new w;function Ep(i,t,e,n){let s=p_.subVectors(t,i),r=s.length()||1e-6,o=(r-e)/r;n?t.addScaledVector(s,-o):(i.addScaledVector(s,o*.3),t.addScaledVector(s,-o*.7))}var hh=new Mt;function m_(i,t){return hh.set(i),new Mt(hh.r*t,hh.g*t,hh.b*t)}function g_(i,t,e,n){let s=u=>{let y=0;for(;y<i.length-2&&i[y+1].y<u;)y++;let v=i[y],_=i[y+1],S=Nt((u-v.y)/(_.y-v.y),0,1);return{rx:v.rx+(_.rx-v.rx)*S,rz:v.rz+(_.rz-v.rz)*S,cz:v.cz+(_.cz-v.cz)*S}},r=i[i.length-1].y,o=30,a=56,l=a+1,c=[],h=[],d=[],f=new Mt(n),p=e.thick*t*.45;for(let u=0;u<o;u++){let y=Math.pow(u/(o-1),1.35),v=Math.pow(y,1/.85);for(let _=0;_<l;_++){let S=_/a*Math.PI*2,E=-Math.sin(S),M=Math.abs(Math.cos(S)),b=E>0?e.side+(e.front-e.side)*Math.pow(E,1.5):e.side+(e.back-e.side)*Math.pow(-E,1.1);E>0&&(b-=.012*Math.exp(-(((M-.72)/.16)**2))),E>0&&e.fringe&&(b-=e.fringe*Math.pow(E,.7)*(.25+.75*Nt(.5+Math.cos(S)*1.4,0,1))),b*=t;let z=r-(r-b)*y,A=s(z),R=Nt(v/.22,0,1),I=.2+.8*R*R*(3-2*R),N=e.tousle?e.tousle*t*(.5+.5*Math.sin(S*11+v*6)*Math.cos(S*5-v*9))*(1-v*.5)*I:0,C=e.thick*t*(.45+.55*Math.sin(Math.min(1,v*1.3)*Math.PI*.5))*(1-Math.pow(v,6)*.93),U=1.012,H=Math.cos(S)*(A.rx*U+C+N),k=A.cz+Math.sin(S)*(A.rz*U+C+N);c.push(H,z,k);let X=.93+.07*(Math.sin(S*17+v*(e.sweep?1.5:5))*.5+Math.sin(S*41+v*3)*.3);h.push(f.r*X,f.g*X,f.b*X)}}for(let u=0;u<o-1;u++)for(let y=0;y<a;y++){let v=u*l+y,_=v+1,S=v+l,E=S+1;d.push(v,_,S,_,E,S)}let g=c.length/3;c.push(0,r+p+.002*t,s(r).cz),h.push(f.r*.93,f.g*.93,f.b*.93);for(let u=0;u<a;u++)d.push(u,g,u+1);let x=new re;x.setAttribute("position",new Pt(c,3)),x.setAttribute("color",new Pt(h,3)),x.setIndex(d),x.computeVertexNormals();let m=x.attributes.normal;for(let u=0;u<o;u++){let y=u*l,v=y+a,_=m.getX(y)+m.getX(v),S=m.getY(y)+m.getY(v),E=m.getZ(y)+m.getZ(v),M=Math.hypot(_,S,E)||1;m.setXYZ(y,_/M,S/M,E/M),m.setXYZ(v,_/M,S/M,E/M)}return x}function y_(i,t){let e=-t,n=(a,l,c)=>new w(a*i,l*i,c*i),s=a=>{let l=[],c=[{y:0,rx:.0255,rz:.0165},{y:.02,rx:.033,rz:.0175},{y:.05,rx:.04,rz:.016},{y:.08,rx:.0415,rz:.014},{y:.094,rx:.039,rz:.011}].map(x=>({y:x.y*i,rx:x.rx*i,rz:x.rz*i,cz:-a*.004*i*(x.y/.094)})),h=hs(c,{segs:14,exponent:3});l.push({pos:Array.from(h.attributes.position.array),idx:Array.from(h.index.array)});let d=[.029,.0098,-.0092,-.0272],f=[.07,.078,.072,.057],p=[.14,.2,.14],g=[.5,1.25,.75];for(let x=0;x<4;x++){let m=f[x],u=[m*.46,m*.3,m*.24],y=.0088-x*3e-4-(x===3?9e-4:0),v=[],_=[],S=n(e*d[x],.088-Math.abs(x-1.2)*.003,-a*.004),E=0,M=(1-a)*(x-1.5)*-.05*e;v.push(S.clone()),_.push(y*i);for(let b=0;b<3;b++){E+=p[b]+(g[b]-p[b])*a*(x===3?1.06:1);let z=new w(Math.sin(M),Math.cos(E),-Math.sin(E)).normalize(),A=S.clone().addScaledVector(z,u[b]*i*.5);S=S.clone().addScaledVector(z,u[b]*i),v.push(A),_.push((y-b*8e-4)*i),v.push(S.clone()),_.push((y-(b+1)*8e-4+(b<2?4e-4:-4e-4))*i)}l.push(gu(v,_,{radial:7,up:new w(1,0,0),flat:.9}))}{let x=n(e*.026,.022,-.006-a*.004),m=new w(e*(.78-.3*a),.6+.1*a,-.2-.55*a).normalize(),u=new w(e*(.5-.45*a),.85,-.2-.75*a).normalize(),y=x.clone().addScaledVector(m,.036*i),v=y.clone().addScaledVector(u,.03*i),_=[x,x.clone().lerp(y,.5),y,y.clone().lerp(v,.5),v];l.push(gu(_,[.0125,.0112,.0102,.0094,.0082].map(S=>S*i),{radial:7,up:new w(0,.3,1).normalize(),flat:.92}))}return gp(l)},r=s(0),o=s(1);return r.morphAttributes.position=[o.attributes.position],r.morphAttributes.normal=[o.attributes.normal],r.morphTargetsRelative=!1,r}function x_(i,t){let e=[{f:-.076,rx:.019,ry:.024,cy:-.034,cx:0},{f:-.068,rx:.03,ry:.041,cy:-.031,cx:0},{f:-.045,rx:.036,ry:.052,cy:-.026,cx:0},{f:-.012,rx:.039,ry:.052,cy:-.027,cx:0},{f:.02,rx:.041,ry:.045,cy:-.033,cx:0},{f:.055,rx:.043,ry:.038,cy:-.041,cx:.002},{f:.09,rx:.043,ry:.032,cy:-.048,cx:.004},{f:.125,rx:.038,ry:.026,cy:-.055,cx:.008},{f:.152,rx:.028,ry:.019,cy:-.06,cx:.012},{f:.17,rx:.016,ry:.012,cy:-.063,cx:.015},{f:.178,rx:.005,ry:.005,cy:-.064,cx:.016}],n=new Set([4,6]),s=e.map(a=>({y:a.f*i,rx:a.rx*i,rz:a.ry*i,cz:a.cy*i,cx:-t*a.cx*i})),o=hs(s,{segs:24,exponent:2.2,color:(a,l,c,h,d)=>{let f=Math.round(h*(e.length-1)),p=-Math.sin(d);return p>.3||f>=e.length-2?t_:n.has(f)&&p<-.35?e_:Q2}});return o.rotateX(-Math.PI/2),o}var us=(i,t,e)=>{let n=Nt((e-i)/(t-i),0,1);return n*n*(3-2*n)},di=(i,t)=>Math.pow(Math.max(0,i),t),Sa=(i,t,e,n,s,r)=>Math.exp(-(((i-e)/s)**2+((t-n)/r)**2)),fh={jug:{rx:1,ry:.74,depth:.86,bolt:[0,-.2],height(i,t,e){let n=di(1-e*e,.42),s=Sa(i,t,0,.36,.62,.2)*.5,r=Sa(i,t,0,.1,.9,.2)*.14;return n*(.86-s+r)*(.82+.18*us(-.74,.1,t))}},top:{rx:1,ry:.7,depth:.82,bolt:[0,-.22],height(i,t,e){let n=di(1-e*e,.4),s=Sa(i,t,0,.34,.72,.2)*.48;return n*(.82-s)*(.84+.16*us(-.7,.1,t))}},edge:{rx:1,ry:.4,depth:.5,bolt:[0,-.06],height(i,t,e){let n=di(1-Math.pow(Math.abs(i),2.6),.5),s=us(-.4,.22,t)*(1-us(.3,.4,t)*.9);return n*s*.5*di(1-e**6,.5)}},crimp:{rx:1,ry:.3,depth:.32,bolt:[0,-.04],height(i,t,e){let n=di(1-Math.pow(Math.abs(i),2.4),.5),s=us(-.3,.16,t)*(1-us(.22,.3,t)*.92);return n*s*.32*di(1-e**6,.5)}},sloper:{rx:1,ry:.78,depth:.42,bolt:[.1,-.1],height(i,t,e){return di(1-e*e,.75)*.42*(.9+.1*us(-.5,.5,t))}},pinch:{rx:.36,ry:1,depth:.6,bolt:[0,0],height(i,t,e){return di(1-Math.pow(Math.abs(i)/.36,3),.5)*di(1-Math.abs(t)**3.2,.5)*.6*(1-.18*Sa(i,t,0,0,1,.3))}},pocket:{rx:.95,ry:.82,depth:.52,bolt:[0,-.42],height(i,t,e){return di(1-e*e,.5)*.52*(1-.82*Sa(i,t,0,.08,.34,.24))}},foot:{rx:1,ry:.8,depth:.62,bolt:[0,-.05],height(i,t,e){return di(1-e*e,.5)*.62*(.8+.2*us(-.5,.3,t))}}},uh=9,dh=26,bu=new Map;function v_(i,t,e){let n=`${i}:${t}:${e?1:0}`;if(bu.has(n))return bu.get(n);let s=fh[i]||fh.jug,r=se(t*977+i.length*131+(e?7:0)),o=Array.from({length:8},()=>r()*Math.PI*2),a=e?.16:.07,l=v=>1+a*(Math.sin(v*2+o[0])*.5+Math.sin(v*3+o[1])*.35+Math.sin(v*5+o[2])*.15),c=(v,_)=>1+(e?.2:.06)*(Math.sin(v*3.3+o[3])*Math.sin(_*2.9+o[4])+.5*Math.sin(v*6.1+_*4.3+o[5])),h=e?0:.045,d=dh+1,f=[],p=[],g=[],x=(v,_)=>{let S=_/dh*Math.PI*2,E=v*l(S),M=Math.cos(S)*E*s.rx,b=Math.sin(S)*E*s.ry;return[M,b]};for(let v=0;v<=uh;v++){let _=1-Math.pow(1-v/uh,1.45);for(let S=0;S<d;S++){let[E,M]=x(_,S),b=Math.max(0,s.height(E,M,_))*c(E,M)+h*(e?0:1);f.push(E,M,b),g.push(b)}}for(let v=0;v<d;v++){let[_,S]=x(1,v);f.push(_*1.012,S*1.012,e?-.03:0),g.push(0)}for(let v=0;v<uh+1;v++)for(let _=0;_<dh;_++){let S=v*d+_,E=S+1,M=S+d,b=M+1;v===0?p.push(S,M,b):p.push(S,M,E,E,M,b)}let m=new re;m.setAttribute("position",new Pt(f,3)),m.setIndex(p),m.computeVertexNormals();let u=m.attributes.normal;for(let v=0;v<=uh+1;v++){let _=v*d,S=_+dh,E=u.getX(_)+u.getX(S),M=u.getY(_)+u.getY(S),b=u.getZ(_)+u.getZ(S),z=Math.hypot(E,M,b)||1;u.setXYZ(_,E/z,M/z,b/z),u.setXYZ(S,E/z,M/z,b/z)}for(let v=0;v<d;v++)u.setXYZ(v,0,0,1);let y={pos:m.attributes.position.array,nor:u.array,idx:p,depth:s.depth,bolt:s.bolt,T:s};return bu.set(n,y),y}var ba=new Pe,Tp=new Pe,Hr=new ee,wp=new ae,Ea=new w,Eu=new w,wi=new w,ph=new w(0,0,1),Or=new Mt,__=new Mt("#f1eee7"),Os=new w,Br=new w;function Ap(i,t=Hr){Ea.set(i.n.x,i.n.y,i.n.z).normalize(),ba.setFromUnitVectors(ph,Ea),Tp.setFromAxisAngle(ph,i.rot||0),ba.multiply(Tp);let e=i.size*.5;return Eu.set(e,e,e),wi.set(i.x,i.y,i.z),t.compose(wi,ba,Eu)}function mh(i,{colorOf:t,chalk:e=.6,rock:n=!1,seed:s=1,material:r}={}){let o=se(s),a=[],l=[],c=[],h=[],d=[],f=[],p=0;for(let y of i){let v=v_(y.type,(y.v||0)%5,n);Ap(y,Hr),wp.getNormalMatrix(Hr);let _=.95+o()*.09,S=(y.chalk!=null?y.chalk:e)*(.65+o()*.55)*(y.type==="foot"?.35:1),E=v.pos.length/3;for(let M=0;M<E;M++){let b=v.pos[M*3],z=v.pos[M*3+1],A=v.pos[M*3+2];wi.set(b,z,A).applyMatrix4(Hr),Os.set(v.nor[M*3],v.nor[M*3+1],v.nor[M*3+2]).applyMatrix3(wp).normalize(),a.push(wi.x,wi.y,wi.z),l.push(Os.x,Os.y,Os.z),h.push(b*y.size*4,z*y.size*4),Or.set(t(y,wi)).multiplyScalar(_);let R=Nt(Os.y*1.2+.25,0,1),I=Nt(A/v.depth,0,1),N=Nt(S*(.25+R*.9)*(.35+I*.9),0,1);Or.multiplyScalar(.9+.1*I),Or.lerp(__,N*.5),c.push(Or.r,Or.g,Or.b)}for(let M of v.idx)d.push(p+M);p+=E,!n&&y.type!=="foot"&&f.push(y,v)}let g=new re;g.setAttribute("position",new Pt(a,3)),g.setAttribute("normal",new Pt(l,3)),g.setAttribute("color",new Pt(c,3)),g.setAttribute("uv",new Pt(h,2)),g.setIndex(d);let x=r||new Re({vertexColors:!0,roughness:.84,metalness:0,normalMap:Yn(2,1.2),normalScale:new gt(.45,.45)}),m=new Qt(g,x);m.castShadow=!0,m.receiveShadow=!0;let u=new _e;if(u.add(m),f.length){let y=new Ye(.0085,.0085,.006,10);y.rotateX(Math.PI/2);let v=new gn(y,new Re({color:"#3c3b39",roughness:.45,metalness:.6}),f.length/2);for(let _=0;_<f.length;_+=2){let S=f[_],E=f[_+1];Ap(S,Hr);let[M,b]=E.bolt,z=Math.max(.05,E.T.height(M,b,Math.hypot(M/E.T.rx,b/E.T.ry))+.03);wi.set(M,b,z).applyMatrix4(Hr),Ea.set(S.n.x,S.n.y,S.n.z).normalize(),ba.setFromUnitVectors(ph,Ea),v.setMatrixAt(_/2,new ee().compose(wi,ba,Eu.set(1,1,1)))}v.receiveShadow=!0,u.add(v)}return u}function Tu(i,{lightDir:t,chalk:e=.5,shadow:n=.34,seed:s=3}={}){let r=se(s),o=new _e;o.userData.noAO=!0;let a=(h,d,f,p,g)=>{if(!h.length)return;let x=[],m=[],u=[],y=[];h.forEach((S,E)=>{let M=Os.set(S.h.n.x,S.h.n.y,S.h.n.z).normalize();Br.set(0,1,0).addScaledVector(M,-M.y).normalize();let b=Ea.crossVectors(Br,M).normalize(),z=wi.set(S.h.x,S.h.y,S.h.z).addScaledVector(M,S.lift).addScaledVector(b,S.ox).addScaledVector(Br,S.oy),A=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[R,I]of A)x.push(z.x+b.x*R*S.rx+Br.x*I*S.ry,z.y+b.y*R*S.rx+Br.y*I*S.ry,z.z+b.z*R*S.rx+Br.z*I*S.ry),m.push(R*.5+.5,I*.5+.5),u.push(S.a,S.a,S.a);y.push(E*4,E*4+1,E*4+2,E*4,E*4+2,E*4+3)});let v=new re;v.setAttribute("position",new Pt(x,3)),v.setAttribute("uv",new Pt(m,2)),v.setAttribute("color",new Pt(u,3)),v.setIndex(y);let _=new Qt(v,new ln({map:d,color:f,transparent:!0,opacity:p,depthWrite:!1,blending:g,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!0}));_.renderOrder=1,o.add(_)},l=[],c=[];for(let h of i){let d=h.size*.5;if(n>0){let f=t?-t.x:.3,p=t?-t.y:-.8,g=Math.hypot(f,p)||1,x=(fh[h.type]||fh.jug).depth*d;l.push({h,lift:.0015,ox:f/g*x*.5,oy:p/g*x*.75,rx:d*1.5,ry:d*1.45,a:.65+r()*.3})}e>0&&h.type!=="foot"&&!h.extra&&c.push({h,lift:.002,ox:(r()-.5)*d*.5,oy:d*(.35+r()*.4),rx:d*(1.7+r()*.8),ry:d*(1.3+r()*.6),a:.5+r()*.5})}return a(l,Ma(0,"40,34,28"),"#ffffff",n,Bi),a(c,Ma(0,"255,253,248"),"#ffffff",e*.34,Bi),o}function Rp(i,t){let e=new _e;e.userData.noAO=!0;let n=new Re({color:t,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),s=new Le(.085,.019);for(let r of i){if(!r.start&&!r.finish)continue;let o=Os.set(r.n.x,r.n.y,r.n.z).normalize();for(let a of r.finish?[-1,1]:[1]){let l=new Qt(s,n),c=r.size*.5+.055;l.position.set(r.x+a*c,r.y-r.size*.32,r.z).addScaledVector(o,.004),l.quaternion.setFromUnitVectors(ph,o),l.rotateZ(a*.2),l.receiveShadow=!0,e.add(l)}}return e}var Ta=new w;function Zn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ta.copy(t),Ta[n]=0,Ta.normalize();let c=.5*o/(o+a),h=1-Ta.angleTo(i)/l;return Math.sign(Ta[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Bs=class i extends yn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new w,c=new w,h=new w(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,x=new w,m=.5/o;for(let u=0,y=0;u<d.length;u+=3,y+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*r,d[u+1]=h.y*Math.sign(l.y)+c.y*r,d[u+2]=h.z*Math.sign(l.z)+c.z*r,f[u+0]=c.x,f[u+1]=c.y,f[u+2]=c.z,Math.floor(u/g)){case 0:x.set(1,0,0),p[y+0]=Zn(x,c,"z","y",r,n),p[y+1]=1-Zn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[y+0]=1-Zn(x,c,"z","y",r,n),p[y+1]=1-Zn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[y+0]=1-Zn(x,c,"x","z",r,t),p[y+1]=Zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-Zn(x,c,"x","z",r,t),p[y+1]=1-Zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-Zn(x,c,"x","y",r,t),p[y+1]=1-Zn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[y+0]=Zn(x,c,"x","y",r,t),p[y+1]=1-Zn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Pp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new re;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=zp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let g=zp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function zp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ye(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+d,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function gh(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],f=t*.5,p=Math.log10(1/t),g=Math.pow(10,p),x=f*g;for(let u=0;u<r;u++){let y=n?n.getX(u):u,v="";for(let _=0,S=a.length;_<S;_++){let E=a[_],M=i.getAttribute(E),b=M.itemSize;for(let z=0;z<b;z++)v+=`${Math.trunc(M[d[z]](y)*g+x)},`}v in e?h.push(e[v]):(l.push(y),e[v]=o,h.push(o),o++)}let m=i.clone();for(let u in i.attributes)m.setAttribute(u,Cp(i.attributes[u],l,c));for(let u in i.morphAttributes)m.morphAttributes[u]=i.morphAttributes[u].map(y=>Cp(y,l,c));return m.setIndex(h),m}function Cp(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var wu=new Map,Xi=(i,t)=>(wu.has(i)||wu.set(i,t()),wu.get(i)),M_=()=>Xi("leaf",()=>ke(128,256,(i,t,e)=>{i.clearRect(0,0,t,e);let n=t/2,s=()=>{i.beginPath(),i.moveTo(n,e*.98),i.bezierCurveTo(t*.02,e*.78,t*0,e*.3,n,e*.02),i.bezierCurveTo(t*1,e*.3,t*.98,e*.78,n,e*.98),i.closePath()};s();let r=i.createLinearGradient(0,0,t,0);r.addColorStop(0,"#c9c9c9"),r.addColorStop(.5,"#f4f4f4"),r.addColorStop(1,"#d2d2d2"),i.fillStyle=r,i.fill(),i.save(),s(),i.clip(),i.strokeStyle="rgba(255,255,255,0.75)",i.lineWidth=3,i.beginPath(),i.moveTo(n,e*.97),i.quadraticCurveTo(n+2,e*.5,n,e*.04),i.stroke(),i.lineWidth=1.3,i.strokeStyle="rgba(255,255,255,0.45)";for(let o=1;o<9;o++){let a=e*(.9-o*.095);for(let l of[-1,1])i.beginPath(),i.moveTo(n,a),i.quadraticCurveTo(n+l*t*.22,a-e*.03,n+l*t*.42,a-e*.09),i.stroke()}i.restore()},{repeat:!1})),yh=(i=5)=>Xi(`bark${i}`,()=>{let t=me(i);return ui(128,(e,n)=>{let s=e*12;return Math.abs(t(s,n*1.5))*1.4+t(s*3,n*14)*.25},3.2)}),Lp=()=>Xi("needle",()=>{let i=me(17);return ui(128,(t,e)=>{let n=(t*48+e*22)%1,s=(t*48-e*22+.5)%1;return(.5-Math.min(Math.abs(n-.5),Math.abs(s-.5)+.08))*1.2+i(t*40,e*40)*.3},2.6)}),Ip=()=>Xi("grassDetail",()=>{let i=me(23),t=se(23),e=ke(256,256,(s,r,o)=>{let a=s.createImageData(r,o);for(let l=0;l<o;l++)for(let c=0;c<r;c++){let h=(l*r+c)*4,f=205+(hn(i,c/18,l/18,3)*.5+.5)*40+(t()-.5)*40;a.data[h]=f,a.data[h+1]=f+4,a.data[h+2]=f-8,a.data[h+3]=255}s.putImageData(a,0,0);for(let l=0;l<1400;l++){let c=t()*r,h=t()*o,d=3+t()*6,f=-Math.PI/2+(t()-.5)*1.2;s.strokeStyle=t()<.6?`rgba(70,80,45,${.25+t()*.3})`:`rgba(255,248,220,${.2+t()*.25})`,s.lineWidth=.8+t()*.8,s.beginPath(),s.moveTo(c,h),s.lineTo(c+Math.cos(f)*d,h+Math.sin(f)*d),s.stroke()}},{repeat:!0}),n=ui(128,(s,r)=>i(s*30,r*30)*.5+i(s*90,r*90)*.25,2);return{map:e,normal:n}}),Fp=()=>Xi("meadow",()=>{let i=me(41),t=se(41);return ke(256,256,(n,s,r)=>{let o=n.createImageData(s,r),a=4;for(let l=0;l<r;l++)for(let c=0;c<s;c++){let h=c/s,d=l/r,f=(m,u)=>hn(i,m*a,u*a,4),p=(f(h,d)*(1-h)+f(h-1,d)*h)*(1-d)+(f(h,d-1)*(1-h)+f(h-1,d-1)*h)*d,g=(l*s+c)*4,x=196+p*75+(t()-.5)*16;o.data[g]=x*1.02,o.data[g+1]=x,o.data[g+2]=x*.9,o.data[g+3]=255}n.putImageData(o,0,0);for(let l=0;l<140;l++){let c=t()*s,h=t()*r,d=1+t()*1.8,f=.12+t()*.18;for(let[p,g]of[[0,0],[s,0],[-s,0],[0,r],[0,-r]]){let x=n.createRadialGradient(c+p,h+g,0,c+p,h+g,d*1.6);x.addColorStop(0,`rgba(60,68,44,${f})`),x.addColorStop(1,"rgba(60,68,44,0)"),n.fillStyle=x,n.beginPath(),n.arc(c+p,h+g,d*1.6,0,Math.PI*2),n.fill()}}},{repeat:!0})}),Dp=()=>Xi("tuft",()=>ke(128,128,(i,t,e)=>{i.clearRect(0,0,t,e);let n=se(31);for(let s=0;s<26;s++){let r=t*(.2+n()*.6),o=(n()-.5)*t*.5,a=e*(.05+n()*.45),l=2+n()*3,c=170+n()*80;i.fillStyle=`rgb(${c},${c},${c*.92})`,i.beginPath(),i.moveTo(r-l,e),i.quadraticCurveTo(r+o*.3,e*.6,r+o,a),i.quadraticCurveTo(r+o*.3+l*.5,e*.6,r+l,e),i.closePath(),i.fill()}},{repeat:!1}));function Au(i,t,e,n){let s=i.computeFrenetFrames(t,!1),r=[],o=[],a=[],l=[],c=new w,h=new w;for(let f=0;f<=t;f++){let p=f/t;i.getPointAt(p,c);let g=s.normals[f],x=s.binormals[f],m=n(p);for(let u=0;u<=e;u++){let y=u/e*Math.PI*2;h.copy(g).multiplyScalar(Math.cos(y)).addScaledVector(x,Math.sin(y)),r.push(c.x+h.x*m,c.y+h.y*m,c.z+h.z*m),o.push(h.x,h.y,h.z),a.push(u/e,p*i.getLength()*2)}}for(let f=0;f<t;f++)for(let p=0;p<e;p++){let g=f*(e+1)+p,x=g+e+1;l.push(g,x,g+1,x,x+1,g+1)}let d=new re;return d.setAttribute("position",new Pt(r,3)),d.setAttribute("normal",new Pt(o,3)),d.setAttribute("uv",new Pt(a,2)),d.setIndex(l),d}function Np(){let i=new Le(1,1,2,4);i.translate(0,.5,0);let t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e);t.setZ(e,-.18*s*s+.12*n*n)}return i.computeVertexNormals(),i}function Up({x:i,y0:t,z:e,height:n=3.4,seed:s=1,barkMat:r,leafTints:o}){let a=se(s*7919),l=new _e,c=new gt((a()-.5)*.25,(a()-.5)*.25),h=[];for(let M=0;M<=5;M++){let b=M/5,z=Math.sin(b*3.1+s)*.06;h.push(new w(i+c.x*b*n+z,t+b*n,e+c.y*b*n+z*.6))}let d=new Oi(h),f=new Qt(Au(d,24,9,M=>.055*(1-M*.75)),r);f.castShadow=!0,f.receiveShadow=!0,l.add(f);let p=[],g=6+Math.floor(a()*3);for(let M=0;M<g;M++){let b=.42+M/g*.5+a()*.04,z=d.getPointAt(b),A=M*2.4+a()*.8,R=(.55+a()*.5)*(1.1-b*.5),I=new w(Math.cos(A),0,Math.sin(A)),N=[z,z.clone().addScaledVector(I,R*.35).add(new w(0,R*.35,0)),z.clone().addScaledVector(I,R*.75).add(new w(0,R*.5,0)),z.clone().addScaledVector(I,R).add(new w(0,R*.38,0))],C=new Oi(N),U=new Qt(Au(C,10,6,H=>.022*(1-H*.7)),r);U.castShadow=!0,l.add(U),p.push(C)}p.push(new Oi(h.slice(2)));let x=[];for(let M of p){let b=230+Math.floor(a()*60);for(let z=0;z<b;z++){let A=.25+Math.pow(a(),.7)*.75,R=M.getPointAt(Math.min(1,A)),I=.12+A*.24;x.push(R.add(new w((a()-.5)*2*I,(a()-.6)*I*1.4,(a()-.5)*2*I)))}}let m=new Re({map:M_(),alphaTest:.5,side:Te,roughness:.62,metalness:0}),u=new gn(Np(),m,x.length),y=new ee,v=new Pe,_=new cn,S=new w,E=new Mt;return x.forEach((M,b)=>{let z=Math.atan2(M.x-i,M.z-e);_.set(-.6-a()*1.6,z+(a()-.5)*1.6,(a()-.5)*.8,"YXZ"),v.setFromEuler(_);let A=.1+a()*.06;S.set(A*.5,A,A),y.compose(M,v,S),u.setMatrixAt(b,y),E.copy(o[Math.floor(a()*o.length)]).multiplyScalar(.85+a()*.3),u.setColorAt(b,E)}),u.castShadow=!0,u.receiveShadow=!0,u.userData.noAO=!0,l.add(u),l}function Op({tiers:i=10,radial:t=20,seed:e=3}={}){let n=se(e),s=[],r=new Ye(.018,.05,1,8,1);r.translate(0,.5,0),s.push({g:r,kind:"trunk"});for(let d=0;d<i;d++){let f=d/(i-1),p=.16+f*.8,g=.44*Math.pow(1-f,.85)+.05,x=.2+(1-f)*.12,m=new Es(g,x,t,3,!0);m.translate(0,p,0);let u=m.attributes.position;for(let y=0;y<u.count;y++){let v=u.getX(y),_=u.getY(y),S=u.getZ(y),E=Math.hypot(v,S);if(E<1e-4)continue;let M=E/g,b=Math.atan2(S,v),z=1+(.22*Math.sin(b*t*.5+d*1.7)+(n()-.5)*.3)*M;u.setXYZ(y,v*z,_-M*M*.05*(1+n()),S*z)}s.push({g:m,kind:"bough",y:p,h:x})}let o=[],a=[],l=[],c=[];for(let{g:d,kind:f,y:p,h:g}of s){let x=d.toNonIndexed();x.computeVertexNormals();let m=x.attributes.position,u=x.attributes.normal,y=x.attributes.uv;for(let v=0;v<m.count;v++){o.push(m.getX(v),m.getY(v),m.getZ(v));let _=m.getX(v),S=m.getZ(v),E=Math.hypot(_,S)||1;if(f==="bough"){let M=u.getX(v)*.5+_/E*.5,b=u.getY(v)*.5+.5,z=u.getZ(v)*.5+S/E*.5,A=Math.hypot(M,b,z);a.push(M/A,b/A,z/A)}else a.push(u.getX(v),u.getY(v),u.getZ(v));if(l.push(y.getX(v)*4,y.getY(v)*2),f==="trunk")c.push(.42,.34,.27);else{let M=Math.min(1,Math.max(0,(p+g/2-m.getY(v))/g)),b=.62+.38*Math.min(1,E/.3)-M*.18;c.push(b,b,b)}}}let h=new re;return h.setAttribute("position",new Pt(o,3)),h.setAttribute("normal",new Pt(a,3)),h.setAttribute("uv",new Pt(l,2)),h.setAttribute("color",new Pt(c,3)),h}function Bp(){let i=[0,Math.PI/3,2*Math.PI/3].map(o=>{let a=new Le(1.1,1);return a.translate(0,.5,0),a.rotateY(o),a}),t=[],e=[],n=[],s=0;for(let o of i)t.push(...o.attributes.position.array),e.push(...o.attributes.uv.array),n.push(...o.index.array.map(a=>a+s)),s+=o.attributes.position.count;let r=new re;return r.setAttribute("position",new Pt(t,3)),r.setAttribute("uv",new Pt(e,2)),r.setAttribute("normal",new Pt(new Array(s).fill(0).flatMap(()=>[0,1,0]),3)),r.setIndex(n),r}var Hp=()=>Xi("sprig",()=>ke(128,256,(i,t,e)=>{i.clearRect(0,0,t,e);let n=se(53),s=(o,a,l,c,h)=>{let d=Math.max(3,Math.round(Math.hypot(l-o,c-a)/7));for(let f=0;f<=d;f++){let p=f/d,g=o+(l-o)*p,x=a+(c-a)*p,m=h*(1-p*.55),u=185+n()*70;i.fillStyle=`rgb(${u},${u},${u*.95})`,i.beginPath(),i.ellipse(g,x,m,m*1.5,Math.atan2(c-a,l-o)+Math.PI/2,0,Math.PI*2),i.fill()}},r=t/2;s(r,e*.98,r+4,e*.04,9);for(let o=0;o<9;o++){let a=e*(.85-o*.085),l=o%2?1:-1,c=t*(.32-o*.018);s(r+2,a,r+l*c,a-e*.08,6.5)}},{repeat:!1})),kp=()=>Xi("sage",()=>ke(128,128,(i,t,e)=>{i.clearRect(0,0,t,e);let n=se(61);for(let s=0;s<34;s++){let r=-Math.PI/2+(n()-.5)*2.2,o=e*(.35+n()*.55),a=t/2+(n()-.5)*10,l=e,c=a+Math.cos(r)*o,h=l+Math.sin(r)*o,d=190+n()*65;i.strokeStyle=`rgb(${d},${d},${d*.93})`,i.lineWidth=2.2+n()*2.4,i.lineCap="round",i.beginPath(),i.moveTo(a,l),i.quadraticCurveTo((a+c)/2+(n()-.5)*12,(l+h)/2,c,h),i.stroke()}},{repeat:!1})),Vp=()=>Xi("sandDetail",()=>{let i=me(29),t=se(29),e=ke(256,256,(s,r,o)=>{let a=s.createImageData(r,o);for(let l=0;l<o;l++)for(let c=0;c<r;c++){let h=(l*r+c)*4,f=218+(hn(i,c/22,l/22,3)*.5+.5)*28+(t()-.5)*14;a.data[h]=f,a.data[h+1]=f-3,a.data[h+2]=f-9,a.data[h+3]=255}s.putImageData(a,0,0);for(let l=0;l<900;l++){let c=t()*r,h=t()*o,d=.6+t()*1.4;s.fillStyle=t()<.7?`rgba(120,70,45,${.2+t()*.3})`:`rgba(255,245,230,${.3+t()*.3})`,s.beginPath(),s.arc(c,h,d,0,Math.PI*2),s.fill()}},{repeat:!0}),n=ui(128,(s,r)=>.3*Math.sin((r*6+.5*i(s*3,r*3))*Math.PI*2)+.12*i(s*40,r*40),1.2);return{map:e,normal:n}});function Gp(i=1){let t=se(i*4049),e=[],n=[],s=(a,l,c)=>new w(a,l,c),r=(a,l,c,h,d)=>{let f=[a.clone()],p=l.clone().normalize(),g=a.clone();for(let m=1;m<=4;m++)p.x+=(t()-.5)*.7,p.z+=(t()-.5)*.7,p.y+=.15,p.normalize(),g=g.clone().addScaledVector(p,c/4),f.push(g);let x=new Oi(f);if(e.push(Au(x,10,6,m=>h*(1-m*.65))),d<2){let m=d===0?3:2;for(let u=0;u<m;u++){let y=.45+t()*.5,v=x.getPointAt(y),_=t()*Math.PI*2;r(v,s(Math.cos(_),.6+t()*.6,Math.sin(_)),c*(.55+t()*.2),h*.6,d+1)}}if(d>=1){let m=d===1?50:85;for(let u=0;u<m;u++){let y=.35+t()*.65,v=x.getPointAt(y),_=s(t()-.5,(t()-.3)*.8,t()-.5).multiplyScalar(.2),S=v.add(_);n.push({p:S,out:s(S.x+(t()-.5)*.4,Math.max(.1,S.y-.3)+(t()-.3)*.6,S.z+(t()-.5)*.4).normalize(),size:.1+t()*.08,w:.75})}}};return r(s(0,0,0),s((t()-.5)*.5,1,(t()-.5)*.5),.55,.06,0),{wood:e.length>1?S_(e):e[0],sprigs:n}}function S_(i){let t=[],e=[],n=[],s=[],r=0;for(let a of i){t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array),n.push(...a.attributes.uv.array);for(let l of a.index.array)s.push(l+r);r+=a.attributes.position.count}let o=new re;return o.setAttribute("position",new Pt(t,3)),o.setAttribute("normal",new Pt(e,3)),o.setAttribute("uv",new Pt(n,2)),o.setIndex(s),o}function Ru(i,t,{roughness:e=.85,sway:n=null}={}){let s=new Re({map:i,alphaTest:.45,side:Te,roughness:e,metalness:0});n&&xh(s,n);let r=new gn(Np(),s,t.length),o=new ee,a=new Pe,l=new Pe,c=new w,h=new w(0,1,0),d=new w,f=se(t.length);return t.forEach((p,g)=>{a.setFromUnitVectors(h,p.out),l.setFromAxisAngle(d.set(0,1,0),f()*6.28),a.multiply(l),c.set(p.size*(p.w||.6),p.size,p.size),o.compose(p.p,a,c),r.setMatrixAt(g,o),r.setColorAt(g,p.color)}),r.castShadow=!0,r.receiveShadow=!0,r.userData.noAO=!0,r}var wa={value:0};function xh(i,{amp:t=.1,freq:e=1.3,bend:n=2}={}){let s=r=>r.toFixed(3);return i.onBeforeCompile=r=>{r.uniforms.uWindT=wa,r.vertexShader=`uniform float uWindT;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 root = vec3(0.0);
        #ifdef USE_INSTANCING
          root = instanceMatrix[3].xyz;
        #endif
        root = (modelMatrix * vec4(root, 1.0)).xyz;
        float w = pow(clamp(position.y, 0.0, 1.5), ${s(n)});
        float ph = root.x * 0.35 + root.z * 0.27;
        float gust = 0.55 + 0.45 * sin(uWindT * 0.31 - root.x * 0.045 + root.z * 0.02);
        float s = sin(uWindT * ${s(e)} + ph) * 0.7 + sin(uWindT * ${s(e*2.3)} + ph * 1.7) * 0.3;
        transformed.x += s * gust * w * ${s(t)};
        transformed.z += cos(uWindT * ${s(e*.8)} + ph) * gust * w * ${s(t*.45)};
      }`)},i.customProgramCacheKey=()=>`sway:${t}:${e}:${n}`,i}var b_=["#d8d2c8","#cbc3b6","#a7abaa","#b9b2a8"],kr={x0:-11,x1:11,z0:-1.05,z1:18.5,eave:10.25,ridge:13.6,ridgeZ:6.4};function Ne(i,t,e,n=1.2){let s=new yn(i,t,e),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv,c=[i,t,e].indexOf(Math.max(i,t,e));for(let h=0;h<r.count;h++){let d=[r.getX(h),r.getY(h),r.getZ(h)],f=[Math.abs(o.getX(h)),Math.abs(o.getY(h)),Math.abs(o.getZ(h))],p=f.indexOf(Math.max(...f)),g=[0,1,2].filter(u=>u!==p),x=g.includes(c)?c:g[1],m=g.find(u=>u!==x);a.setXY(h,d[m]/n+p*.37,d[x]/n)}return s}function Wp(i){let t=new _e;t.name="gym";let e=D=>new Re({roughness:.9,metalness:0,...D}),n=(D,Z,L=0,ut=0,yt=0,{cast:Et=!1,receive:it=!0}={})=>{let Xt=new Qt(D,Z);return Xt.position.set(L,ut,yt),Xt.castShadow=Et,Xt.receiveShadow=it,t.add(Xt),Xt},s=kr,r=s.x1-s.x0,o=s.z1-s.z0,a=0,l=(s.z0+s.z1)/2,c=xu("ash"),h=xu("oak"),d=e({map:c.map,normalMap:c.normalMap,normalScale:new gt(.35,.35),roughness:.72}),f=e({map:h.map,normalMap:h.normalMap,normalScale:new gt(.35,.35),roughness:.75}),p=rh(3,.5);p.repeat.set(.5,.5);let g=e({color:"#e9e3d9",roughness:.96,normalMap:p,normalScale:new gt(.25,.25)}),x=e({color:"#4d4b48",roughness:.62,metalness:.25}),m=e({color:"#3b3a39",roughness:.8}),u=ke(512,512,(D,Z,L)=>{let ut=se(3);D.fillStyle="#ffffff",D.fillRect(0,0,Z,L);for(let yt=0;yt<16e3;yt++){let Et=ut()<.5?0:255;D.fillStyle=`rgba(${Et},${Et},${Et},${ut()*.035})`;let it=1+ut()*1.6;D.fillRect(ut()*Z,ut()*L,it,it)}for(let yt=0;yt<8;yt++)for(let Et=0;Et<8;Et++){let it=(Et+yt%2*.5+.25)*(Z/8),Xt=(yt+.5)*(L/8);D.fillStyle="rgba(82,76,69,0.5)",D.beginPath(),D.arc(it,Xt,1.55,0,Math.PI*2),D.fill(),D.fillStyle="rgba(255,255,255,0.22)",D.beginPath(),D.arc(it+.5,Xt+.9,.9,0,Math.PI*2),D.fill()}},{repeat:!0}),y=Yn(1,1.4);{let D=[],Z=[],L=[],ut=[],yt=[],Et=new Mt;for(let K of i.tris){let{p:St,q:ft,r:At}=K;(ft.x-St.x)*(At.y-St.y)-(ft.y-St.y)*(At.x-St.x)<0&&([ft,At]=[At,ft]),Et.set(b_[K.tone]);for(let ct of[St,ft,At]){D.push(ct.x,ct.y,ct.z),Z.push(K.n.x,K.n.y,K.n.z);let ht=.94+.08*(ct.y/i.top);L.push(Et.r*ht,Et.g*ht,Et.b*ht),ut.push(ct.x/1.6,ct.y/1.6)}for(let[ct,ht]of[[St,ft],[ft,At],[At,St]])yt.push(ct.x,ct.y,ct.z+.002,ht.x,ht.y,ht.z+.002)}let it=new re;it.setAttribute("position",new Pt(D,3)),it.setAttribute("normal",new Pt(Z,3)),it.setAttribute("color",new Pt(L,3)),it.setAttribute("uv",new Pt(ut,2));let Xt=e({vertexColors:!0,map:u,normalMap:y,normalScale:new gt(.14,.14),roughness:.94});y.repeat.set(2.5,2.5);let zt=n(it,Xt);zt.name="wall";let qt=new re;qt.setAttribute("position",new Pt(yt,3));let F=new yr(qt,new Ss({color:"#7d766b",transparent:!0,opacity:.38}));t.add(F);let T=i.z(0,i.top-.01);n(Ne(r+.4,.14,T+1.25),d,0,i.top+.07,(T-1.2)/2+.02),n(new Le(r+.4,s.eave-i.top+.4),g,0,(s.eave+i.top)/2+.2,s.z0+.03)}let v=xp(11,[203,197,188]),_=e({map:v,roughness:.55,normalMap:rh(8,.35),normalScale:new gt(.12,.12),envMapIntensity:.7});v.repeat.set(7,6),_.normalMap.repeat.set(5,4);let S=n(new Le(r+4,o+4),_,a,0,l);S.rotation.x=-Math.PI/2;{let D=[];for(let L=s.x0+3.66;L<s.x1;L+=3.66)D.push(L,.002,2.6,L,.002,s.z1);for(let L=6.6;L<s.z1;L+=4)D.push(s.x0,.002,L,s.x1,.002,L);let Z=new re;Z.setAttribute("position",new Pt(D,3)),t.add(new yr(Z,new Ss({color:"#8e877c",transparent:!0,opacity:.45})))}let E=rh(5,.9),M=e({color:"#5b6166",roughness:.86,normalMap:E,normalScale:new gt(.35,.35)}),b=e({color:"#62686c",roughness:.86,normalMap:E,normalScale:new gt(.35,.35)}),z=r/6;for(let D=0;D<6;D++){let Z=s.x0+z/2+D*z;n(new Bs(z-.025,.32,2.5,4,.045),D%2?b:M,Z,.17,1.27,{cast:!0})}n(Ne(r,.14,.06),d,0,.07,2.56);let A=ke(1024,512,(D,Z,L)=>{let ut=D.createLinearGradient(0,0,0,L);ut.addColorStop(0,"#dfe7ea"),ut.addColorStop(.55,"#f0efe8"),ut.addColorStop(1,"#e4e3d6"),D.fillStyle=ut,D.fillRect(0,0,Z,L);let yt=se(9);for(let Et=0;Et<3;Et++){let it=90+Et*50;for(let Xt=0;Xt<it;Xt++){let zt=yt()*Z,qt=L*(.42+Et*.16),F=qt+yt()*L*.5-Math.sin(zt*.012+Et)*L*.08,T=26+yt()*46,K=D.createRadialGradient(zt,F,0,zt,F,T),St=[[178,184,170],[156,166,146],[134,146,124]][Et],ft=.22+yt()*.18;K.addColorStop(0,`rgba(${St[0]+yt()*14},${St[1]+yt()*14},${St[2]},${ft})`),K.addColorStop(1,`rgba(${St[0]},${St[1]},${St[2]},0)`),D.fillStyle=K,D.fillRect(zt-T,F-T,T*2,T*2)}}}),R=(D,Z)=>{let L=new ln({map:D,side:Te});return L.color.setScalar(Z),L},I=n(new Le(o,s.eave-.9),R(A,1.9),s.x0-.08,.9+(s.eave-.9)/2,l,{receive:!1});I.rotation.y=Math.PI/2,n(Ne(.5,.9,o),g,s.x0-.2,.45,l),n(Ne(.42,.05,o),d,s.x0-.02,.925,l);let N=2.2;for(let D=s.z0+.25;D<=s.z1+.01;D+=N*2)n(Ne(.22,s.eave,.34),d,s.x0+.1,s.eave/2,D,{cast:!1});for(let D=s.z0+.25+N;D<=s.z1;D+=N*2)n(Ne(.05,s.eave-.9,.06),x,s.x0+.02,.9+(s.eave-.9)/2,D);for(let D of[3.9,6.9])n(Ne(.05,.06,o),x,s.x0+.02,D,l);let C=n(new Le(o,s.eave),g,s.x1,s.eave/2,l);C.rotation.y=-Math.PI/2,n(Ne(.04,3.2,12.4),m,s.x1-.02,2.1,9.2);for(let D=3.05;D<=15.36;D+=.11)n(Ne(.045,3.2,.06),f,s.x1-.06,2.1,D);n(Ne(.09,.06,12.5),f,s.x1-.05,3.73,9.2);let U=n(new Le(r,s.eave),g,0,s.eave/2,s.z1);U.rotation.y=Math.PI;let H=n(new Le(r-3,3.6),R(A,1.7),0,7.2,s.z1-.05,{receive:!1});H.rotation.y=Math.PI;for(let D=s.x0+1.5;D<=s.x1-1.4;D+=3.8)n(Ne(.06,3.6,.06),x,D,7.2,s.z1-.08);let k=new ln({color:"#f3f5f4",side:Te});k.color.multiplyScalar(2.6);let tt=e({map:c.map,color:"#f1e6d6",roughness:.8,side:Te}),X=(D,Z,L)=>{let ut=Math.hypot(Z-D,s.ridge-s.eave),yt=Math.atan2(s.ridge-s.eave,Z-D),Et=new Le(r+.4,ut),it=Et.attributes.uv;for(let zt=0;zt<it.count;zt++)it.setXY(zt,it.getY(zt)*ut/1.2,it.getX(zt)*r/1.2);let Xt=n(Et,L,0,(s.eave+s.ridge)/2,(D+Z)/2,{receive:!1});return Xt.rotation.x=Math.PI/2-yt,{len:ut,ang:yt}},Q=X(s.z0,s.ridgeZ,k),ot=X(s.z1,s.ridgeZ,tt);for(let D=s.x0;D<=s.x1+.01;D+=N)for(let[Z,L]of[[s.z0,Q],[s.z1,ot]]){let ut=n(Ne(.16,.46,L.len),d,D,(s.eave+s.ridge)/2-.24,(Z+s.ridgeZ)/2);ut.rotation.x=-L.ang}for(let D=s.x0+N;D<s.x1;D+=N*2)n(Ne(.14,.32,o-.2),d,D,s.eave-.05,l);for(let D=1;D<5;D++){let Z=D/5;n(Ne(r,.05,.06),x,0,s.eave+(s.ridge-s.eave)*Z-.03,s.z0+(s.ridgeZ-s.z0)*Z)}for(let D=1;D<6;D++){let Z=D/6;n(Ne(r,.12,.14),d,0,s.eave+(s.ridge-s.eave)*Z-.12,s.z1+(s.ridgeZ-s.z1)*Z)}n(Ne(r,.4,.22),d,0,s.ridge-.34,s.ridgeZ),n(Ne(r,.3,.2),d,0,s.eave-.02,s.z0+.12);let _t=new _r;_t.moveTo(s.z0,s.eave),_t.lineTo(s.ridgeZ,s.ridge),_t.lineTo(s.z1,s.eave),_t.lineTo(s.z0,s.eave);let kt=new No(_t),rt=n(kt,k,s.x0-.06,0,0,{receive:!1});rt.rotation.y=-Math.PI/2;let V=n(kt,e({color:"#e9e3d9",roughness:.96,side:Te}),s.x1+.02,0,0);V.rotation.y=-Math.PI/2;let J=e({color:"#565a5c",roughness:.95,normalMap:_a(1),normalScale:new gt(.4,.4)});J.normalMap.repeat.set(6,3);let G=(D,Z,L=2.4,ut=0)=>{let yt=new _e;yt.position.set(D,0,Z),yt.rotation.y=ut,t.add(yt);let Et=(it,Xt,zt,qt,F,T=!0)=>{let K=new Qt(it,Xt);K.position.set(zt,qt,F),K.castShadow=T,K.receiveShadow=!0,yt.add(K)};Et(Ne(L,.36,.6),d,0,.18,0),Et(new Bs(L-.06,.09,.54,3,.03),J,0,.405,0),yt.updateMatrixWorld(!0);for(let it of[...yt.children])it.applyMatrix4(yt.matrix),t.add(it);t.remove(yt)};G(-7.6,6.6,3),G(7.4,6.2,2.4),G(-9.6,12.5,2.4,Math.PI/2);let q=["#5b7a40","#4c6a36","#6b8a4c","#56713d","#7a9558"].map(D=>new Mt(D)),dt=e({color:"#4f463a",roughness:1,normalMap:Yn(9,2.4),normalScale:new gt(.8,.8)}),Y=yh(5).clone();Y.repeat.set(1,3),Y.needsUpdate=!0;let $=e({color:"#7a6a58",roughness:.95,normalMap:Y,normalScale:new gt(1.1,1.1)}),j=(D,Z,L=1,ut=1)=>{n(Ne(1*L,.6,1*L),d,D,.3,Z,{cast:!0}),n(new yn(.9*L,.03,.9*L),dt,D,.595,Z);let yt=se(ut*977);t.add(Up({x:D,y0:.6,z:Z,height:3+yt()*1.1,seed:ut,barkMat:$,leafTints:q}))};j(-9.9,4.3,1,1),j(-9.9,9.2,1.1,2),j(9.9,16.4,1,3),j(-9.9,16.6,1,4);{let D=s.x1-.25,Z=1.9,L=1.8,ut=1.5;n(Ne(.4,.04,L),d,D,ut,Z,{cast:!0}),n(Ne(.4,.04,L),d,D,.04,Z);for(let it of[.52,1])n(Ne(.4,.03,L),d,D,it,Z);for(let it of[-L/2,0,L/2])n(Ne(.4,ut,.04),d,D,ut/2,Z+it,{cast:!0});let yt=se(31),Et=["#8b8f7a","#a79b88","#6c7278","#b9a58a","#7d6f62"].map(it=>e({color:it,roughness:1}));for(let it=0;it<7;it++){let Xt=it%3,zt=it%2;n(new Bs(.26,.2+yt()*.16,.3+yt()*.3,2,.05),Et[it%5],D,[.17,.66,1.14][Xt],Z+(zt?.45:-.45)+(yt()-.5)*.2,{cast:!0})}}let et=ke(256,320,(D,Z,L)=>{D.fillStyle="#ece6db",D.fillRect(0,0,Z,L),D.strokeStyle="#6b6660",D.lineWidth=3.5,D.lineJoin="round",D.lineCap="round",D.beginPath(),D.moveTo(74,186),D.lineTo(118,128),D.lineTo(140,156),D.lineTo(158,136),D.lineTo(186,186),D.stroke()});n(Ne(.04,1.5,1.2),f,s.x1-.03,6,9.2);let lt=n(new Le(1.1,1.4),e({map:et,roughness:.95}),s.x1-.055,6,9.2);lt.rotation.y=-Math.PI/2;let Tt=e({color:"#34332f",roughness:.7,side:Te});for(let[D,Z]of[[-5.5,11],[0,12.5],[5.5,11]])n(new Ye(.005,.005,3.2,4),x,D,s.eave-1.6,Z),n(new Ye(.05,.24,.2,20,1,!0),Tt,D,s.eave-3.3,Z,{cast:!1});let xt=160,Lt=new Float32Array(xt*3),bt=se(77);for(let D=0;D<xt;D++)Lt[D*3]=-10+bt()*20,Lt[D*3+1]=bt()*9,Lt[D*3+2]=.6+bt()*5;let Rt=new re;Rt.setAttribute("position",new ye(Lt,3));let mt=new Mo(Rt,new xr({color:"#fffaf0",size:.014,transparent:!0,opacity:.32,depthWrite:!1}));mt.userData.noAO=!0,mt.frustumCulled=!1,E_(t),t.add(mt);function wt(D,Z){for(let L=0;L<xt;L++)Lt[L*3]+=Math.sin(Z*.13+L)*.01*D,Lt[L*3+1]+=(Math.sin(Z*.07+L*1.7)*.016-.005)*D,Lt[L*3+1]<.4&&(Lt[L*3+1]=9);Rt.attributes.position.needsUpdate=!0}return{group:t,update:wt,probe:new w(0,3.6,5.2),env:{background:"#e9e5dd",fog:{color:"#e9e5dd",near:30,far:90},hemi:{sky:"#f6f3ec",ground:"#cdbfa9",intensity:.2},sun:{color:"#fff6ea",intensity:2.3,dir:new w(-.36,.84,.42).normalize(),radius:5},envIntensity:.72,exposure:1}}}function E_(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh||e.name)continue;let n=e.material.uuid+(e.castShadow?"c":"")+(e.receiveShadow?"r":"");t.has(n)||t.set(n,[]),t.get(n).push(e)}for(let e of t.values()){if(e.length<2)continue;let n=e.map(a=>{a.updateMatrix();let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();l.applyMatrix4(a.matrix);for(let c of Object.keys(l.attributes))["position","normal","uv","color"].includes(c)||l.deleteAttribute(c);return l}),s=Object.keys(n[0].attributes).sort().join();if(!n.every(a=>Object.keys(a.attributes).sort().join()===s))continue;let r=Pp(n,!1);if(!r)continue;let o=new Qt(r,e[0].material);o.castShadow=e[0].castShadow,o.receiveShadow=e[0].receiveShadow;for(let a of e)i.remove(a);i.add(o)}}function Xp(i,t,e){let n=new _e,s=new Re({color:"#56595a",roughness:.55,metalness:.15}),r=new Qt(new Bs(.3,.4,.2,3,.05),s);r.castShadow=!0,n.add(r);let o=new Qt(new yn(.46,.56,.016),new Re({color:"#7d7f7f",roughness:.5,metalness:.3}));o.position.z=-.11,o.receiveShadow=!0,n.add(o);let a=new Qt(new Ye(.035,.028,.06,12),s);return a.position.set(0,-.22,0),n.add(a),n.position.set(i,t,e+.13),n}var un=(i,t,e)=>{let n=Nt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function qp(i){let t=new _e;t.name="crag";let e=me(101),n=me(202),s=me(303),r=Y=>new Re({roughness:.95,metalness:0,...Y}),o=new Mt,a={gray:new Mt("#b3ada3"),warm:new Mt("#c2b5a1"),cool:new Mt("#9d9a95"),streak:new Mt("#77736d"),lichen:new Mt("#8f977a"),olive:new Mt("#7c8462"),light:new Mt("#bdb7ab")},l=(Y,$,j)=>{let et=hn(e,Y/3.5,$/3.5,3)*.5+.5;return j.copy(a.gray).lerp(a.warm,un(.42,.75,et)).lerp(a.cool,un(.5,.2,et)*.6),j},c=Yn(4,2.2),h=i.mesh;{let j=new Le(h.x1-h.x0,h.y1-h.y0,300,168);j.translate((h.x0+h.x1)/2,(h.y0+h.y1)/2,0);let et=j.attributes.position,lt=new Float32Array(et.count*3);for(let wt=0;wt<et.count;wt++){let D=et.getX(wt),Z=et.getY(wt),L=i.z(D,Z);et.setZ(wt,L),l(D,Z,o);let ut=(i.z(D+.4,Z)+i.z(D-.4,Z)+i.z(D,Z+.4)+i.z(D,Z-.4))/4,yt=Nt((L-ut)*7,-1,1);o.multiplyScalar(1+yt*.1),lt[wt*3]=o.r,lt[wt*3+1]=o.g,lt[wt*3+2]=o.b}j.setAttribute("color",new ye(lt,3)),j.computeVertexNormals();let Tt=2048,xt=1152,Lt=ke(Tt,xt,wt=>{let D=wt.createImageData(Tt,xt),Z=se(17),L=(h.x1-h.x0)/Tt,ut=(h.y1-h.y0)/xt;for(let yt=0;yt<xt;yt++){let Et=h.y1-(yt+.5)*ut;for(let it=0;it<Tt;it++){let Xt=h.x0+(it+.5)*L,zt=1,qt=0,F=0,T=i.joint(Xt,Et);zt*=.7+.3*un(0,.3,T),zt*=1+.05*un(.5,1,T)*(1-un(1,1.0001,T));let K=un(.3,.8,n(Xt*1.9,Et*.14)*.5+.5)*un(14,5,Et);zt*=1-.16*K,zt*=1+.05*s(Xt/.6,Et/.6);let St=Z();St<.05?zt*=.8:St>.94&&(zt*=1.1),qt=.04*(e(Xt/1.3,Et/1.3)*.5+.5),F=un(.66,.85,s(Xt/1.7+4,Et/1.7)*.5+.5)*.07*(Z()<.6?1:.3);let ft=(yt*Tt+it)*4;D.data[ft]=255*Nt(zt*(1+qt)*(1-F*.35),0,1),D.data[ft+1]=255*Nt(zt*(1-F*.1),0,1),D.data[ft+2]=255*Nt(zt*(1-qt)*(1-F*.6),0,1),D.data[ft+3]=255}}wt.putImageData(D,0,0)}),bt=j.attributes.uv,Rt=new Float32Array(bt.count*2);for(let wt=0;wt<bt.count;wt++)bt.setXY(wt,(et.getX(wt)-h.x0)/(h.x1-h.x0),(et.getY(wt)-h.y0)/(h.y1-h.y0)),Rt[wt*2]=et.getX(wt)/.7,Rt[wt*2+1]=et.getY(wt)/.7;j.setAttribute("uv1",new ye(Rt,2)),c.channel=1;let mt=new Qt(j,r({vertexColors:!0,map:Lt,normalMap:c,normalScale:new gt(.55,.55),side:Te,roughness:.93}));mt.receiveShadow=!0,mt.castShadow=!0,t.add(mt)}let d=Yn(4,2.2).clone();d.channel=0,d.repeat.set(3,3),d.needsUpdate=!0;let f=r({vertexColors:!0,normalMap:d,normalScale:new gt(.55,.55),roughness:.93}),p=new Mt,g=(Y,$)=>l($.x,$.y,p).multiplyScalar(1.03),x=r({vertexColors:!0,flatShading:!0}),m=(Y,$,j,et,lt,Tt,xt,Lt=3,bt=x)=>{let Rt=new Si(1,Lt);Rt.deleteAttribute("normal"),Rt.deleteAttribute("uv"),Rt=gh(Rt);let mt=Rt.attributes.position,wt=me(xt),D=new Float32Array(mt.count*3);for(let ut=0;ut<mt.count;ut++){let yt=mt.getX(ut),Et=mt.getY(ut),it=mt.getZ(ut),Xt=1+.18*wt(yt*1.7+it,Et*1.7)+.07*wt(yt*5,Et*5+it*3);mt.setXYZ(ut,yt*Xt*et+Y,Et*Xt*lt+$,it*Xt*Tt+j);let zt=wt(yt*3,it*3)*.5+.5;o.copy(a.gray).lerp(a.cool,zt*.6),Et>.5&&o.lerp(a.olive,un(.5,.95,Et)*.5),D[ut*3]=o.r,D[ut*3+1]=o.g,D[ut*3+2]=o.b}Rt.setAttribute("color",new ye(D,3));let Z=new Float32Array(mt.count*2);for(let ut=0;ut<mt.count;ut++)Z[ut*2]=(mt.getX(ut)+mt.getZ(ut))/1.5,Z[ut*2+1]=mt.getY(ut)/1.5;Rt.setAttribute("uv",new ye(Z,2)),Rt.computeVertexNormals();let L=new Qt(Rt,bt);return L.castShadow=!0,L.receiveShadow=!0,t.add(L),L};m(9,-14,-12,17,27,11,5,4),m(-6,-24,-14,9,24,10,6),m(25,-10,-8,10,20,9,7);let u=Yn(4,2.2).clone();u.repeat.set(1,1),u.needsUpdate=!0;let y=r({vertexColors:!0,normalMap:u,normalScale:new gt(.8,.8),roughness:.93}),v=se(44);for(let Y=0;Y<9;Y++){let $=-4+v()*24,j=2.5+v()*6,et=.3+v()*.8;m($,et*.3,j,et*1.3,et*.8,et,50+Y,8,y)}let _=(Y,$)=>{let j=.12*e(Y/3,$/3)+.05*n(Y,$);return j-=Math.max(0,$-8.5)**2*.9,j-=Math.max(0,-4.6-Y)**2*.7,j-=Math.max(0,Y-21)**2*.5,j};{let Y=new Le(42,24,120,70);Y.rotateX(-Math.PI/2),Y.translate(5,0,9.5);let $=Y.attributes.position,j=new Float32Array($.count*3),et=new Mt("#858a63"),lt=new Mt("#a79d7e"),Tt=new Mt("#93846c"),xt=new Mt("#6f7850");for(let wt=0;wt<$.count;wt++){let D=$.getX(wt),Z=$.getZ(wt),L=_(D,Z);$.setY(wt,L);let ut=s(D/2.5,Z/2.5)*.5+.5;o.copy(et).lerp(lt,un(.4,.8,ut)).lerp(xt,un(.35,.1,ut)*.6),Z<1.6&&o.lerp(Tt,un(1.6,.2,Z)*.7),L<-.6&&o.lerp(Tt,.4),j[wt*3]=o.r,j[wt*3+1]=o.g,j[wt*3+2]=o.b}Y.setAttribute("color",new ye(j,3)),Y.computeVertexNormals();let Lt=Ip(),bt=Lt.map.clone(),Rt=Lt.normal.clone();bt.repeat.set(42/1.4,24/1.4),Rt.repeat.copy(bt.repeat),bt.needsUpdate=Rt.needsUpdate=!0;let mt=new Qt(Y,r({vertexColors:!0,map:bt,normalMap:Rt,normalScale:new gt(.6,.6)}));mt.receiveShadow=!0,t.add(mt)}{let Y=se(88),$=Fs()?1400:2800,j=new gn(Bp(),xh(r({map:Dp(),alphaTest:.45,side:Te,roughness:1}),{amp:.22,freq:1.9,bend:1.6}),$),et=["#a1a573","#929b66","#b1ab82","#bdb38e","#878f5c"].map(L=>new Mt(L)),lt=new ee,Tt=new Pe,xt=new w,Lt=new w,bt=new Mt,Rt=0;for(let L=0;L<$*4&&Rt<$;L++){let ut=-9+Y()*31,yt=.9+Math.pow(Y(),.8)*12,Et=_(ut,yt);if(Et<-.7||yt<2&&Y()<.7||s(ut/2.5,yt/2.5)>.55&&Y()<.6)continue;let it=.09+Y()*.17;Tt.setFromAxisAngle(Lt.set(0,1,0),Y()*6.28),lt.compose(Lt.set(ut,Et-.02,yt),Tt,xt.set(it*(.9+Y()*.6),it,it*(.9+Y()*.6))),j.setMatrixAt(Rt,lt),j.setColorAt(Rt,bt.copy(et[Math.floor(Y()*et.length)]).multiplyScalar(.85+Y()*.25)),Rt++}j.count=Rt,j.receiveShadow=!0,j.userData.noAO=!0,t.add(j);let mt=260,wt=new Si(1,1),D=new gn(wt,r({normalMap:u,normalScale:new gt(.6,.6),roughness:.95}),mt),Z=["#a39f97","#8f8b84","#b3ada3","#7f7b74"].map(L=>new Mt(L));for(let L=0;L<mt;L++){let ut=-8+Y()*29,yt=.8+Y()*11,Et=.02+Math.pow(Y(),2.2)*.12;Tt.setFromEuler(new cn(Y()*3,Y()*3,Y()*3)),lt.compose(Lt.set(ut,_(ut,yt)+Et*.2,yt),Tt,xt.set(Et*(1+Y()*.6),Et*.6,Et)),D.setMatrixAt(L,lt),D.setColorAt(L,bt.copy(Z[L%Z.length]))}D.castShadow=!0,D.receiveShadow=!0,t.add(D)}let S={x:-390,z:-430},E=(Y,$)=>{let j=Math.hypot((Y-S.x)*.9,$-S.z),et=-95+Math.max(0,j-200)*.27+22*hn(n,Y/160,$/160,3)*un(195,320,j);et+=Math.max(0,j-640)*.55;let lt=Math.hypot(Y-6,$+2);return et-=30*un(140,25,lt),et};{let j=new Le(1800,1800,150,150);j.rotateX(-Math.PI/2),j.translate(-350,0,-380);let et=j.attributes.position,lt=new Float32Array(et.count*3),Tt=new Mt("#5f6a49"),xt=new Mt("#87895f"),Lt=new Mt("#9b927a"),bt=new Mt("#8e8b84");for(let mt=0;mt<et.count;mt++){let wt=et.getX(mt),D=et.getZ(mt),Z=E(wt,D);et.setY(mt,Z);let L=e(wt/90,D/90)*.5+.5;o.copy(Tt).lerp(xt,un(.62,.85,L)*.6),o.lerp(Lt,un(-84,-92,Z)),o.lerp(bt,un(90,170,Z)*.7),lt[mt*3]=o.r,lt[mt*3+1]=o.g,lt[mt*3+2]=o.b}j.setAttribute("color",new ye(lt,3)),j.computeVertexNormals();let Rt=Fp().clone();Rt.repeat.set(1800/40,1800/40),Rt.needsUpdate=!0,t.add(new Qt(j,r({vertexColors:!0,map:Rt})))}{let Y=new bs(330,64);Y.rotateX(-Math.PI/2);let $=new Qt(Y,new Re({color:"#7f98a1",roughness:.32,metalness:0,envMapIntensity:.35}));$.position.set(S.x,-92,S.z),$.scale.set(1.15,1,1),t.add($)}let M=(()=>{let Y=[],$=new Ye(.04,.07,.5,5);$.translate(0,.25,0),Y.push([$,"#5a4a3a"]);let j=[[.42,.62,.36],[.31,.52,.68],[.17,.42,.98]];for(let[Lt,bt,Rt]of j){let mt=new Es(Lt,bt,6,1,!0);mt.translate(0,Rt,0),Y.push([mt,"#ffffff"])}let et=[],lt=[],Tt=new Mt;for(let[Lt,bt]of Y){let mt=Lt.toNonIndexed().attributes.position;Tt.set(bt);for(let wt=0;wt<mt.count;wt++){et.push(mt.getX(wt),mt.getY(wt),mt.getZ(wt));let D=bt==="#ffffff"?.85+.15*(mt.getY(wt)%.3)/.3:1;lt.push(Tt.r*D,Tt.g*D,Tt.b*D)}}let xt=new re;return xt.setAttribute("position",new Pt(et,3)),xt.setAttribute("color",new Pt(lt,3)),xt.computeVertexNormals(),xt})(),b=r({vertexColors:!0,flatShading:!0,roughness:.9}),z=["#5b6745","#66724c","#4f5b3e","#707b52","#58653f"].map(Y=>new Mt(Y)),A=new Mt,R=Op({tiers:11,radial:22,seed:5}),I=Lp().clone();I.repeat.set(3,2),I.needsUpdate=!0;let N=xh(r({vertexColors:!0,normalMap:I,normalScale:new gt(.9,.9),roughness:.92,side:Te}),{amp:.022,freq:.9,bend:2.2}),C=(Y,$,j=M,et=b,lt=1)=>{let Tt=new gn(j,et,Y.length),xt=new ee,Lt=new Pe,bt=new w,Rt=new w;return Y.forEach((mt,wt)=>{Lt.setFromAxisAngle(new w(0,1,0),mt.r),bt.set(mt.s*.9,mt.s,mt.s*.9),xt.compose(Rt.set(mt.x,mt.y,mt.z),Lt,bt),Tt.setMatrixAt(wt,xt),Tt.setColorAt(wt,A.copy(z[wt%z.length]).multiplyScalar(lt))}),Tt.castShadow=$,Tt.receiveShadow=!0,t.add(Tt),Tt},U=se(71),H=[],k=Fs()?900:1400;for(let Y=0;Y<6e3&&H.length<k;Y++){let $=-1100+U()*1500,j=-1150+U()*1250;if(Math.hypot($-6,j+2)<60)continue;let et=E($,j);et<-86||et>140||e($/70,j/70)>.45||H.push({x:$,y:et-.5,z:j,s:9+U()*9,r:U()*6})}let tt=[],X=[[-7.5,4],[-9,7],[-10.5,2],[-8.2,-2],[-12,-5],[-6.8,9.5],[21.5,5],[23,1.5],[24,8],[19.5,10.5],[-2,13.5],[4,12.8],[12,13.2],[16,12.4]];for(let[Y,$]of X)tt.push({x:Y,y:_(Y,$)-.2,z:$,s:5+U()*4.5,r:U()*6});for(let Y=0;Y<9;Y++){let $=-2+U()*22,j=-6-U()*8;tt.push({x:$,y:12.2+U()*.5,z:j,s:4+U()*4,r:U()*6})}for(let Y=0;Y<40;Y++){let $=-14-U()*60,j=-20+U()*50,et=Math.min(E($,j),_($,j));tt.push({x:$,y:et-.3,z:j,s:6+U()*6,r:U()*6})}C(tt,!0,R,N,1.25);let Q=Y=>Math.hypot(Y.x-6,Y.z+2)<260;C(H.filter(Q),!1,R,N,1.2),C(H.filter(Y=>!Q(Y)),!1);let ot=(Y,$,j,et,lt,Tt=-3,xt=-.05)=>{let Lt=me(lt),bt=220,Rt=[],mt=[];for(let Z=0;Z<=bt;Z++){let L=Tt+(xt-Tt)*(Z/bt),ut=Math.cos(L)*Y,yt=Math.sin(L)*Y,Et=$+j*(hn(Lt,Z/26,.5,4)*.6+.55+.35*Math.abs(Lt(Z/9,3.1)));if(Rt.push(ut,-160,yt,ut,Et,yt),Z<bt){let it=Z*2;mt.push(it,it+2,it+1,it+1,it+2,it+3)}}let wt=new re;wt.setAttribute("position",new Pt(Rt,3)),wt.setIndex(mt),wt.computeVertexNormals();let D=new Qt(wt,new ln({color:et,side:Te,fog:!0}));D.userData.noAO=!0,t.add(D)};ot(3200,260,520,"#a3aeb3",9),ot(2300,150,420,"#8e9a9f",8),ot(1450,60,300,"#76837f",7);let _t=new Qt(new oi(4500,32,16),new He({side:je,depthWrite:!1,fog:!1,uniforms:{top:{value:new Mt("#9db2c2")},mid:{value:new Mt("#d6dcdc")},bottom:{value:new Mt("#e7e3d9")},sunDir:{value:new w(-.55,.45,-.7).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){ float h = vDir.y; vec3 c = mix(bottom, mid, smoothstep(-0.02, 0.12, h)); c = mix(c, top, smoothstep(0.1, 0.65, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0); c += vec3(1.0,0.96,0.88) * pow(s, 24.0) * 0.18;
        gl_FragColor = vec4(c, 1.0); }`}));_t.frustumCulled=!1,_t.userData.noAO=!0,t.add(_t);let kt=ke(256,128,(Y,$,j)=>{let et=se(3);for(let lt=0;lt<24;lt++){let Tt=$*(.2+et()*.6),xt=j*(.45+et()*.2),Lt=18+et()*34,bt=Y.createRadialGradient(Tt,xt,0,Tt,xt,Lt);bt.addColorStop(0,"rgba(255,255,255,0.35)"),bt.addColorStop(1,"rgba(255,255,255,0)"),Y.fillStyle=bt,Y.fillRect(0,0,$,j)}}),rt=[],V=se(19);for(let Y=0;Y<7;Y++){let $=new Ui(new Mi({map:kt,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),j=-2.8+V()*2.6;$.position.set(Math.cos(j)*2600,380+V()*420,Math.sin(j)*2600),$.scale.set(1400+V()*900,500,1),$.userData.noAO=!0,t.add($),rt.push({s:$,a:j,sp:.002+V()*.003})}let J=[],G=new re;G.setAttribute("position",new Pt([-.5,.1,0,0,0,.05,0,0,-.05,.5,.1,0,0,0,-.05,0,0,.05],3));let q=new ln({color:"#4a4844",side:Te});for(let Y=0;Y<4;Y++){let $=new Qt(G,q);$.scale.setScalar(.9),$.userData.noAO=!0,t.add($),J.push({b:$,r:26+Y*9,h:22+Y*4,sp:.07+Y*.015,ph:Y*1.7,c:new w(-70-Y*10,0,-50-Y*6)})}function dt(Y,$){wa.value=$;for(let j of rt)j.a+=j.sp*Y*.02,j.s.position.x=Math.cos(j.a)*2600,j.s.position.z=Math.sin(j.a)*2600;for(let j of J){let et=$*j.sp+j.ph;j.b.position.set(j.c.x+Math.cos(et)*j.r,j.h+Math.sin(et*.7)*3,j.c.z+Math.sin(et)*j.r),j.b.rotation.y=-et;let lt=Math.sin($*7+j.ph)>.6?1:.35;j.b.scale.y=.6+lt*.6}}return{group:t,update:dt,groundH:_,rockColor:g,rockMaterial:f,probe:new w(4,5,7),env:{background:"#dfe2df",fogExp:{color:"#dfe1dc",density:62e-5},hemi:{sky:"#d5dde2",ground:"#8e8b6f",intensity:.25},sun:{color:"#fff1dc",intensity:2.7,dir:new w(-.52,.7,.5).normalize(),radius:4},envIntensity:.85,exposure:1}}}var Ze=(i,t,e)=>{let n=Nt((e-i)/(t-i),0,1);return n*n*(3-2*n)},vh=Fs,ds=["#c39a7d","#cda888","#b88a6f","#d3b597","#bf9377","#ad7c64","#c9a183"].map(i=>new Mt(i)),Yp=new w(-.8,.33,.5).normalize();function Zp(i){let t=new _e;t.name="canyon";let e=me(111),n=me(222),s=me(333),r=V=>new Re({roughness:.95,metalness:0,...V}),o=new Mt,a=new Mt,l=new Mt("#5b3f33"),c=(V,J,G)=>{let q=i.bedAt(V,J),dt=Math.floor(q.b.tone*ds.length);G.copy(ds[dt]);let Y=Nt(dt+(q.up?1:-1),0,ds.length-1);G.lerp(ds[Y],.25*(1-Ze(0,.25,q.d)));let $=hn(e,V/3.2,J/2.4,3);return G.multiplyScalar(1+.07*$),G.lerp(a.set("#d9b996"),Ze(1.2,0,J)*.35),G},h=Yn(4,2.6),d=i.mesh;{let V=vh()?240:300,J=vh()?150:180,G=new Le(d.x1-d.x0,d.y1-d.y0,V,J);G.translate((d.x0+d.x1)/2,(d.y0+d.y1)/2,0);let q=G.attributes.position,dt=new Float32Array(q.count*3);for(let xt=0;xt<q.count;xt++){let Lt=q.getX(xt),bt=q.getY(xt),Rt=i.z(Lt,bt);q.setZ(xt,Rt),c(Lt,bt,o);let mt=(i.z(Lt+.35,bt)+i.z(Lt-.35,bt)+i.z(Lt,bt+.35)+i.z(Lt,bt-.35))/4,wt=Nt((Rt-mt)*7,-1,1);o.multiplyScalar(1+wt*.12),dt[xt*3]=o.r,dt[xt*3+1]=o.g,dt[xt*3+2]=o.b}G.setAttribute("color",new ye(dt,3)),G.computeVertexNormals();let Y=vh()?1280:1792,$=Math.round(Y*(d.y1-d.y0)/(d.x1-d.x0)),j=ke(Y,$,xt=>{let Lt=xt.createImageData(Y,$),bt=se(29),Rt=(d.x1-d.x0)/Y,mt=(d.y1-d.y0)/$;for(let wt=0;wt<$;wt++){let D=d.y1-(wt+.5)*mt;for(let Z=0;Z<Y;Z++){let L=d.x0+(Z+.5)*Rt,ut=i.bedAt(L,D),yt=1,Et=0,it=.1+.18*(e(L/1.6,ut.k*3.1)*.5+.5);yt*=1-it*(1-Ze(0,.06,ut.d)),ut.up||(yt*=1+.06*(1-Ze(.05,.14,ut.d))*Ze(.02,.05,ut.d));let Xt=Ze(.05,.45,e(L/4.5,7.7)*.5+.5-.25);Et=Ze(.5,.88,n(L*1.25,D*.1)*.5+.5)*(.25+.75*Ze(3,12,D))*Xt*.55;let qt=Math.sin((L*.7+ut.t*(ut.k%2?5:-5)+ut.k*1.9)*5.5);yt*=1-.035*Ze(.86,1,qt)*Ze(.1,.3,ut.d),yt*=1+.06*s(L/.7,D/.6);let F=bt();F<.06?yt*=.86:F>.95&&(yt*=1.08);let T=(wt*Y+Z)*4;Lt.data[T]=255*Nt(yt*(1-Et)+Et*.36*yt,0,1),Lt.data[T+1]=255*Nt(yt*(1-Et)+Et*.27*yt,0,1),Lt.data[T+2]=255*Nt(yt*(1-Et)+Et*.24*yt,0,1),Lt.data[T+3]=255}}xt.putImageData(Lt,0,0)}),et=G.attributes.uv,lt=new Float32Array(et.count*2);for(let xt=0;xt<et.count;xt++)et.setXY(xt,(q.getX(xt)-d.x0)/(d.x1-d.x0),(q.getY(xt)-d.y0)/(d.y1-d.y0)),lt[xt*2]=q.getX(xt)/.8,lt[xt*2+1]=q.getY(xt)/.8;G.setAttribute("uv1",new ye(lt,2)),h.channel=1;let Tt=new Qt(G,r({vertexColors:!0,map:j,normalMap:h,normalScale:new gt(.6,.6),roughness:.96}));Tt.receiveShadow=!0,Tt.castShadow=!0,t.add(Tt)}let f=Yn(4,2.6).clone();f.channel=0,f.repeat.set(3,3),f.needsUpdate=!0;let p=r({vertexColors:!0,normalMap:f,normalScale:new gt(.6,.6),roughness:.95}),g=new Mt,x=(V,J)=>c(J.x,J.y,g).multiplyScalar(1.02),m=(V,J,G)=>{let q=Math.floor(V/1.15+.08*e(V*.3,J));return G.copy(ds[(q%ds.length+ds.length)%ds.length])},u=2.3,y=ke(256,256,(V,J,G)=>{let q=se(83);V.fillStyle="#ece4da",V.fillRect(0,0,J,G);for(let dt=0;dt<G;dt++){let Y=dt/G*2%1,$=1-.07*Math.sin(Y*Math.PI*2+1)-.32*Math.max(0,1-Y/.05)-.12*Math.max(0,(Y-.93)/.07);V.fillStyle=`rgba(90,60,40,${Math.max(0,1-$)})`,V.fillRect(0,dt,J,1)}V.lineWidth=1;for(let dt=0;dt<2;dt++)for(let Y=0;Y<16;Y++){let $=dt*G/2+10+q()*(G/2-20),j=q()*J,et=40+q()*90,lt=(q()-.5)*18;V.strokeStyle=`rgba(110,70,45,${.06+q()*.08})`;for(let Tt of[0,-J,J])V.beginPath(),V.moveTo(j+Tt,$),V.lineTo(j+Tt+et,$+lt),V.stroke()}for(let dt=0;dt<1600;dt++)V.fillStyle=q()<.6?`rgba(110,65,40,${.1+q()*.15})`:`rgba(255,248,235,${.15+q()*.2})`,V.fillRect(q()*J,q()*G,1+q(),1+q())},{repeat:!0}),v=ui(256,(V,J)=>{let G=J*2%1;return-(Math.max(0,1-G/.05)*.9+Math.max(0,(G-.95)/.05)*.4)+.07*Math.sin(G*Math.PI*2)},4),_=r({vertexColors:!0,map:y,normalMap:v,normalScale:new gt(.9,.9),roughness:.95}),S=(V,J,G,q,dt,Y,$,j=3,et=0)=>{let lt=new Si(1,j);lt.deleteAttribute("normal"),lt.deleteAttribute("uv"),lt=gh(lt);let Tt=lt.attributes.position,xt=me($),Lt=new Float32Array(Tt.count*3);for(let mt=0;mt<Tt.count;mt++){let wt=Tt.getX(mt),D=Tt.getY(mt),Z=Tt.getZ(mt),L=1+.14*xt(wt*1.6+Z,D*1.6)+.05*xt(wt*5,D*5+Z*3);et&&D>1-et&&(D=1-et+(D-1+et)*.15),wt*=L*q,D*=L*dt,Z*=L*Y,Tt.setXYZ(mt,wt+V,D+J,Z+G),m(D+J,$,o),o.multiplyScalar(.92+.1*xt(wt*.3,Z*.3)),Lt[mt*3]=o.r,Lt[mt*3+1]=o.g,Lt[mt*3+2]=o.b}lt.setAttribute("color",new ye(Lt,3));let bt=new Float32Array(Tt.count*2);for(let mt=0;mt<Tt.count;mt++)bt[mt*2]=(Tt.getX(mt)+Tt.getZ(mt))/u,bt[mt*2+1]=Tt.getY(mt)/u;lt.setAttribute("uv",new ye(bt,2)),lt.computeVertexNormals();let Rt=new Qt(lt,_);return Rt.castShadow=!0,Rt.receiveShadow=!0,t.add(Rt),Rt};S(8,-14,-12,18.5,28.5,11.5,5,22),S(-4,-11,-15,10,25,10,9,16),S(-5.8,-8,-9,4.6,21,7.5,10,22),S(-7,-24,-15,9,25,10,6,14),S(26,-9,-7,11,21,10,7,16,.2),S(31,-10,9,8,19,11,8,14);let E=se(48);for(let V=0;V<8;V++){let J=-3+E()*23,G=2.6+E()*6,q=.3+E()*.75;S(J,q*.25,G,q*1.4,q*.7,q*1.1,60+V,7,.3)}let M=(V,J)=>{let G=.1*e(V/3,J/3)+.04*n(V,J);return G-=Math.max(0,J-8.5)**2*.9,G-=Math.max(0,-4.6-V)**2*.7,G-=Math.max(0,V-21)**2*.5,G};{let V=new Le(42,24,120,70);V.rotateX(-Math.PI/2),V.translate(5,0,9.5);let J=V.attributes.position,G=new Float32Array(J.count*3),q=new Mt("#d9b48b"),dt=new Mt("#c98d63"),Y=new Mt("#e2c39e"),$=new Mt("#c18560");for(let xt=0;xt<J.count;xt++){let Lt=J.getX(xt),bt=J.getZ(xt),Rt=M(Lt,bt);J.setY(xt,Rt);let mt=s(Lt/2.2,bt/2.2)*.5+.5;o.copy(q).lerp(dt,Ze(.45,.8,mt)*.7).lerp(Y,Ze(.3,.1,mt)*.6),Rt<-.5&&o.lerp($,.5),G[xt*3]=o.r,G[xt*3+1]=o.g,G[xt*3+2]=o.b}V.setAttribute("color",new ye(G,3)),V.computeVertexNormals();let j=Vp(),et=j.map.clone(),lt=j.normal.clone();et.repeat.set(42/1.6,24/1.6),lt.repeat.copy(et.repeat),et.needsUpdate=lt.needsUpdate=!0;let Tt=new Qt(V,r({vertexColors:!0,map:et,normalMap:lt,normalScale:new gt(.3,.3)}));Tt.receiveShadow=!0,t.add(Tt)}{let V=se(57),J=240,G=new gn(new Si(1,1),r({normalMap:f,normalScale:new gt(.6,.6),roughness:.95}),J),q=["#b9845e","#a8704c","#caa07a","#9b6447"].map(et=>new Mt(et)),dt=new ee,Y=new Pe,$=new w,j=new w;for(let et=0;et<J;et++){let lt=-6+V()*28,Tt=1+V()*9,xt=.015+Math.pow(V(),2.6)*.08;Y.setFromEuler(new cn(V()*3,V()*3,V()*3)),dt.compose(j.set(lt,M(lt,Tt)-xt*.1,Tt),Y,$.set(xt*(1+V()*.8),xt*.4,xt*(.8+V()*.5))),G.setMatrixAt(et,dt),G.setColorAt(et,q[et%q.length])}G.castShadow=!0,G.receiveShadow=!0,t.add(G)}let b={x:-380,z:-420},z=(V,J)=>{let G=Math.hypot((V-b.x)*.9,J-b.z),q=-110+Math.min(110,Math.max(0,G-260)*.14)+14*hn(n,V/140,J/140,3),dt=Math.hypot(V-6,J+2);return q-=30*Ze(140,25,dt),q};{let G=new Le(1800,1800,150,150);G.rotateX(-Math.PI/2),G.translate(-350,0,-380);let q=G.attributes.position,dt=new Float32Array(q.count*3),Y=new Mt("#d0a57c"),$=new Mt("#a79a72"),j=new Mt("#b9744e"),et=new Mt("#e0c5a2");for(let lt=0;lt<q.count;lt++){let Tt=q.getX(lt),xt=q.getZ(lt),Lt=z(Tt,xt);q.setY(lt,Lt);let bt=e(Tt/80,xt/80)*.5+.5;o.copy(Y).lerp($,Ze(.55,.8,bt)*.6).lerp(j,Ze(.35,.15,bt)*.5);let Rt=Math.abs(s(Tt/260,xt/260)+.1);o.lerp(et,Ze(.06,0,Rt)*.7),dt[lt*3]=o.r,dt[lt*3+1]=o.g,dt[lt*3+2]=o.b}G.setAttribute("color",new ye(dt,3)),G.computeVertexNormals(),t.add(new Qt(G,r({vertexColors:!0})))}{let V=se(91),J=[],G=[];for(let dt=0;dt<200&&G.length<14;dt++){let Y=-2.9+V()*2.5,$=320+V()*1100,j=Math.cos(Y)*$,et=Math.sin(Y)*$;G.some(lt=>Math.hypot(lt.x-j,lt.z-et)<160)||G.push({x:j,z:et,r:40+V()*($>800?220:120),h:50+V()*130})}for(let[dt,Y]of G.entries()){let $=me(300+dt),j=new Ye(1,1,1,72,10,!1),et=j.attributes.position,lt=new Float32Array(et.count*3),Tt=Y.r<90;for(let xt=0;xt<et.count;xt++){let Lt=et.getX(xt),bt=et.getY(xt)+.5,Rt=et.getZ(xt),mt=Math.atan2(Rt,Lt),wt=1+.55*Ze(.35,0,bt)+(Tt?.2*Ze(.6,.3,bt):0),D=(1+.22*$(Math.cos(mt)*2,Math.sin(mt)*2)+.1*$(Math.cos(mt)*9,Math.sin(mt)*9+bt*.5)+.04*$(Math.cos(mt)*25,bt*6))*wt,Z=Math.hypot(Lt,Rt)*D*Y.r;et.setXYZ(xt,Math.cos(mt)*Z+Y.x,z(Y.x,Y.z)-6+bt*Y.h,Math.sin(mt)*Z+Y.z),m(bt*Y.h*.08,dt,o),bt>.97&&o.lerp(a.set("#a89a74"),.5),lt[xt*3]=o.r,lt[xt*3+1]=o.g,lt[xt*3+2]=o.b}j.setAttribute("color",new ye(lt,3)),j.computeVertexNormals(),J.push(j)}let q=r({vertexColors:!0});for(let dt of J)t.add(new Qt(dt,q))}let A=new Si(.5,2);A.scale(1,.62,1),A.translate(0,.18,0);let R=["#959a78","#8a9070","#a1a382","#878c6c"].map(V=>new Mt(V)),I=se(73),N=[];for(let[V,J]of[[-7.6,4.2],[-9.4,1.5],[-8.4,8.6],[20.8,4.6],[22.6,1.2],[19.6,9.8],[-1.5,12.8],[13.4,13]])N.push({x:V,y:M(V,J)-.1,z:J,s:2.4+I()*1.6,r:I()*6});for(let V=0;V<8;V++){let J=-2+I()*22,G=-6-I()*7;N.push({x:J,y:13.2+I()*.4,z:G,s:2.2+I()*1.8,r:I()*6})}for(let V=0;V<26;V++){let J=-14-I()*60,G=-20+I()*50;N.push({x:J,y:Math.min(z(J,G),M(J,G))-.2,z:G,s:2.5+I()*2.5,r:I()*6})}{let V=[1,2,3].map(xt=>Gp(xt)),J=yh(7).clone();J.repeat.set(1,2),J.needsUpdate=!0;let G=r({color:"#9a8a78",roughness:.95,normalMap:J,normalScale:new gt(.8,.8)}),q=[],dt=["#5d6a4a","#55634a","#64704e","#4f5d45","#6a7553"].map(xt=>new Mt(xt)),Y=new ee,$=new Pe,j=new w,et=new w,lt=new w(0,1,0),Tt=se(19);V.forEach((xt,Lt)=>{let bt=N.filter((mt,wt)=>wt%3===Lt),Rt=new gn(xt.wood,G,bt.length);bt.forEach((mt,wt)=>{$.setFromAxisAngle(lt,mt.r),Y.compose(et.set(mt.x,mt.y,mt.z),$,j.set(mt.s,mt.s,mt.s)),Rt.setMatrixAt(wt,Y);for(let D of xt.sprigs)q.push({p:D.p.clone().applyMatrix4(Y),out:D.out.clone().applyQuaternion($),size:D.size*mt.s,color:dt[Math.floor(Tt()*dt.length)].clone().multiplyScalar(.85+Tt()*.3)})}),Rt.castShadow=!0,Rt.receiveShadow=!0,t.add(Rt)}),t.add(Ru(Hp(),q,{sway:{amp:.16,freq:1.1,bend:1.5}}))}let C=[];for(let V=0;V<400&&C.length<70;V++){let J=-6+I()*28,G=2.2+I()*7.5;if(Math.abs(J-6)<9&&G<5)continue;let q=M(J,G);q<-.4||C.push({x:J,y:q-.05,z:G,s:.35+I()*.5,w:1+I()*.4,r:I()*6})}{let V=[],J=se(23),G=new w;for(let q of C){let dt=q.s*.55,Y=Math.round(30+q.s*40);for(let $=0;$<Y;$++){let j=J()*Math.PI*2,et=Math.acos(J()*.85);G.set(Math.sin(et)*Math.cos(j),Math.cos(et)*.8+.2,Math.sin(et)*Math.sin(j)).normalize(),V.push({p:new w(q.x+Math.cos(j)*dt*.35*J(),q.y+.02,q.z+Math.sin(j)*dt*.35*J()),out:G.clone(),size:dt*(.7+J()*.6),w:1,color:R[Math.floor(J()*R.length)].clone().multiplyScalar(1.05+J()*.2)})}}t.add(Ru(kp(),V,{roughness:.75,sway:{amp:.2,freq:1.6,bend:1.4}}))}let U=[];for(let V=0;V<5e3&&U.length<(vh()?600:1e3);V++){let J=-1100+I()*1500,G=-1150+I()*1250;if(Math.hypot(J-6,G+2)<70)continue;let q=z(J,G);q>40||e(J/60,G/60)>.2||U.push({x:J,y:q-.8,z:G,s:4+I()*5,w:1.5,r:I()*6})}{let V=r({roughness:1}),J=["#8f8a68","#86835f","#9a9270","#7f7d5c"].map(et=>new Mt(et)),G=new gn(A,V,U.length),q=new ee,dt=new Pe,Y=new w,$=new w,j=new w(0,1,0);U.forEach((et,lt)=>{dt.setFromAxisAngle(j,et.r),q.compose($.set(et.x,et.y,et.z),dt,Y.set(et.s*et.w,et.s*.6,et.s*et.w)),G.setMatrixAt(lt,q),G.setColorAt(lt,J[lt%J.length])}),G.receiveShadow=!0,t.add(G)}let H=(V,J,G,q,dt,Y=-3,$=-.05)=>{let j=me(dt),et=260,lt=[],Tt=[];for(let bt=0;bt<=et;bt++){let Rt=Y+($-Y)*(bt/et),mt=Math.cos(Rt)*V,wt=Math.sin(Rt)*V,D=hn(j,bt/30,.5,3),Z=J+G*(Ze(-.12,.05,D)*.8+.2*Ze(.2,.32,D)+.06*j(bt/3,2));if(lt.push(mt,-160,wt,mt,Z,wt),bt<et){let L=bt*2;Tt.push(L,L+2,L+1,L+1,L+2,L+3)}}let xt=new re;xt.setAttribute("position",new Pt(lt,3)),xt.setIndex(Tt),xt.computeVertexNormals();let Lt=new Qt(xt,new ln({color:q,side:Te,fog:!0}));Lt.userData.noAO=!0,t.add(Lt)};H(3300,120,380,"#c4a79c",19),H(2400,60,300,"#b69488",18),H(1500,-20,200,"#a9857a",17);let k=new Qt(new oi(4500,32,16),new He({side:je,depthWrite:!1,fog:!1,uniforms:{zenith:{value:new Mt("#87a2c2")},horizon:{value:new Mt("#efcca5")},glow:{value:new Mt("#ffb066")},belt:{value:new Mt("#e7b3a6")},shade:{value:new Mt("#a6a7bd")},sunDir:{value:Yp.clone()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 zenith; uniform vec3 horizon; uniform vec3 glow; uniform vec3 belt; uniform vec3 shade; uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          float s = dot(d, sunDir);
          vec3 c = mix(horizon, zenith, smoothstep(0.0, 0.6, h));
          float anti = smoothstep(0.1, -0.7, s);
          c = mix(c, belt, anti * smoothstep(0.02, 0.09, h) * (1.0 - smoothstep(0.12, 0.34, h)) * 0.75);
          c = mix(c, shade, anti * (1.0 - smoothstep(-0.01, 0.06, h)) * 0.6);
          float g = max(s, 0.0);
          c += glow * (pow(g, 5.0) * 0.32 + pow(g, 48.0) * 0.5) * (1.0 - 0.6 * smoothstep(0.0, 0.5, h));
          c = mix(c, vec3(1.0, 0.95, 0.82), smoothstep(0.99955, 0.9998, s));
          gl_FragColor = vec4(c, 1.0); }`}));k.frustumCulled=!1,k.userData.noAO=!0,t.add(k);let tt=ke(256,128,(V,J,G)=>{let q=se(8);for(let dt=0;dt<22;dt++){let Y=J*(.15+q()*.7),$=G*(.45+q()*.15),j=14+q()*30,et=V.createRadialGradient(Y,$,0,Y,$,j);et.addColorStop(0,"rgba(255,236,220,0.4)"),et.addColorStop(1,"rgba(255,236,220,0)"),V.fillStyle=et,V.fillRect(0,0,J,G)}}),X=[],Q=se(23);for(let V=0;V<6;V++){let J=new Ui(new Mi({map:tt,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,color:V%2?"#f6d3c4":"#f9e0c8"})),G=-2.8+Q()*2.6;J.position.set(Math.cos(G)*2600,420+Q()*480,Math.sin(G)*2600),J.scale.set(1500+Q()*900,420,1),J.userData.noAO=!0,t.add(J),X.push({s:J,a:G,sp:.002+Q()*.003})}let ot=[],_t=new re;_t.setAttribute("position",new Pt([-.5,.1,0,0,0,.06,0,0,-.06,.5,.1,0,0,0,-.06,0,0,.06],3));let kt=new ln({color:"#2d2a28",side:Te});for(let V=0;V<2;V++){let J=new Qt(_t,kt);J.scale.setScalar(1.4),J.userData.noAO=!0,t.add(J),ot.push({b:J,r:22+V*7,h:26+V*5,sp:.06+V*.012,ph:V*2.4,c:new w(-60-V*14,0,-40-V*8)})}function rt(V,J){wa.value=J;for(let G of X)G.a+=G.sp*V*.02,G.s.position.x=Math.cos(G.a)*2600,G.s.position.z=Math.sin(G.a)*2600;for(let G of ot){let q=J*G.sp+G.ph;G.b.position.set(G.c.x+Math.cos(q)*G.r,G.h+Math.sin(q*.6)*4,G.c.z+Math.sin(q)*G.r),G.b.rotation.y=-q;let dt=Math.sin(J*4+G.ph)>.85&&Math.sin(J*.4+G.ph)>0?1:.45;G.b.scale.y=.8+dt*.6}}return{group:t,update:rt,groundH:M,rockColor:x,rockMaterial:p,probe:new w(4,5,7),env:{background:"#e6cdb2",fogExp:{color:"#e5c7a8",density:58e-5},hemi:{sky:"#c4cfdc",ground:"#b9845a",intensity:.3},sun:{color:"#ffd9ae",intensity:2.8,dir:Yp.clone(),radius:4},envIntensity:.8,exposure:.98}}}var _h=class{constructor(t){this.tex=Ma(0),this.pool=[];for(let e=0;e<48;e++){let n=new Ui(new Mi({map:this.tex,color:"#f6f3ee",transparent:!0,opacity:0,depthWrite:!1}));n.visible=!1,t.add(n),this.pool.push({s:n,v:new w,life:0,max:1,size:.05})}this.i=0}emit(t,e=5,n=1,s){for(let r=0;r<e;r++){let o=this.pool[this.i++%this.pool.length];o.s.visible=!0,o.s.position.copy(t).add(new w((Math.random()-.5)*.04,(Math.random()-.3)*.04,(Math.random()-.5)*.04)),o.v.set((Math.random()-.5)*.18,.05+Math.random()*.12,Math.random()*.12+.02).multiplyScalar(n),s&&o.v.addScaledVector(s,.08*n),o.life=0,o.max=.9+Math.random()*.8,o.size=(.035+Math.random()*.05)*(.7+n*.3)}}update(t){for(let e of this.pool){if(!e.s.visible)continue;e.life+=t;let n=e.life/e.max;if(n>=1){e.s.visible=!1;continue}e.v.multiplyScalar(1-t*1.8),e.v.y+=t*.02,e.s.position.addScaledVector(e.v,t);let s=e.size*(1+n*2.2);e.s.scale.set(s,s,s),e.s.material.opacity=(1-n)*(1-n)*.55}}},Hs=class{constructor(t,{color:e="#8f8878",radius:n=.0055,flat:s=!1}={}){let r=s?new yn(.024,1,.003):new Ye(n,n,1,6,1,!0);r.translate(0,.5,0),this.mesh=new Qt(r,new Re({color:e,roughness:.85})),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this._d=new w}set(t,e){let n=this._d.subVectors(e,t),s=n.length();this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(new w(0,1,0),n.normalize()),this.mesh.scale.set(1,Math.max(.001,s),1)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Mh=class{constructor(t){this.group=new _e,t.add(this.group),this.geo=new Do(.945,1,56),this.items=new Map,this._z=new w(0,0,1),this._n=new w}clear(){for(let t of this.items.values())this.group.remove(t.mesh);this.items.clear()}update(t,e,n){for(let[r,o]of e){let a=this.items.get(r);if(!a){let l=new Qt(this.geo,new ln({transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));l.renderOrder=5;let c=t[r],h=this._n.set(c.n.x,c.n.y,c.n.z).normalize();l.quaternion.setFromUnitVectors(this._z,h),l.position.set(c.x,c.y,c.z).addScaledVector(h,.006),this.group.add(l),a={mesh:l,a:0,s:o.scale||1,base:c.size*.62+.05},this.items.set(r,a)}a.target=o.opacity,a.mesh.material.color.set(o.color||"#fbf9f4"),a.ts=o.scale||1}let s=1-Math.exp(-n/.16);for(let[r,o]of this.items){if(e.has(r)||(o.target=0),o.a+=(o.target-o.a)*s,o.s+=(o.ts-o.s)*s,o.target===0&&o.a<.01){this.group.remove(o.mesh),o.mesh.material.dispose(),this.items.delete(r);continue}o.mesh.material.opacity=o.a;let a=o.base*o.s;o.mesh.scale.set(a,a,a)}}};var zu={ah:{at:.02,vol:.16,n:{f:1,m:2}},grunt:{at:.24,vol:.16,n:{f:3,m:3}},ugh:{at:.62,vol:.14,n:{f:2,m:1}}},$p={at:0,vol:.07,n:{f:4,m:4}},Sh=class{constructor(){this.ctx=null,this.sound=!0,this.music=!0,this.podsIn=!1,this.env="gym",this.nextAmb=0,this.nextNote=0,this.nextChord=0,this.chordIdx=0}init(){if(this.ctx){this.ctx.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.world=e.createBiquadFilter(),this.world.type="lowpass",this.world.frequency.value=2e4,this.worldGain=e.createGain(),this.world.connect(this.worldGain),this.worldGain.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(this.world),this.amb=e.createGain(),this.amb.connect(this.world),this.mus=e.createGain(),this.mus.gain.value=this.music&&!this.podsIn?.32:0,this.mus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(3.2,2.6),this.verbGain=e.createGain(),this.verbGain.gain.value=.5,this.verb.connect(this.verbGain),this.verbGain.connect(this.world),this.noise=this.noiseBuffer(2,"white"),this.brown=this.noiseBuffer(4,"brown"),this.loadCries(),this.setSound(this.sound),this.startAmbience()}loadCries(){this.cries={f:{},m:{}};for(let t of["f","m"])for(let[e,n]of Object.entries({...zu,effort:$p})){let s=this.cries[t][e]=[];for(let r=1;r<=n.n[t];r++)fetch(`audio/${t}-${e}-${r}.mp3`).then(o=>o.ok?o.arrayBuffer():Promise.reject(new Error(o.status))).then(o=>new Promise((a,l)=>this.ctx.decodeAudioData(o,a,l))).then(o=>s.push(o)).catch(()=>{})}}noiseBuffer(t,e){let n=this.ctx,s=n.createBuffer(1,n.sampleRate*t,n.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<r.length;a++){let l=Math.random()*2-1;e==="brown"?(o=(o+.02*l)/1.02,r[a]=o*3.5):r[a]=l}return s}impulse(t,e){let n=this.ctx,s=n.sampleRate*t,r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<s;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/s,e)}return r}setSound(t){if(this.sound=t,!this.ctx)return;let e=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(t?1:0,e,.05),this.amb.gain.setTargetAtTime(t?1:0,e,.3)}setMusic(t){this.music=t,this.ctx&&this.mus.gain.setTargetAtTime(t&&!this.podsIn?.32:0,this.ctx.currentTime,.8)}setPods(t){if(this.podsIn=t,!this.ctx)return;let e=this.ctx.currentTime;this.world.frequency.setTargetAtTime(t?1300:2e4,e,t?.2:.35),this.worldGain.gain.setTargetAtTime(t?.55:1,e,.3),this.mus.gain.setTargetAtTime(this.music&&!t?.32:0,e,t?.4:1.2)}podClick(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.burst({dur:.05,vol:.05,freq:1700,q:1.4,dest:this.master,verb:0}),(t?[880,1318.5]:[1318.5,880]).forEach((s,r)=>{let o=this.ctx.createOscillator();o.frequency.value=s;let a=this.ctx.createGain(),l=e+.12+r*.13;a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(.018,l+.01),a.gain.exponentialRampToValueAtTime(1e-4,l+.5),o.connect(a),a.connect(this.master),o.start(l),o.stop(l+.55)})}setEnv(t){t===this.env&&this.ambNodes||(this.env=t,this.ctx&&this.startAmbience())}suspend(){this.ctx?.suspend?.()}resume(){this.ctx?.resume?.()}startAmbience(){let t=this.ctx;if(this.ambNodes){let s=this.ambNodes;s.g.gain.setTargetAtTime(0,t.currentTime,.5),setTimeout(()=>s.src.forEach(r=>{try{r.stop()}catch{}}),2500)}let e=t.createGain();e.gain.value=0,e.connect(this.amb);let n=[];if(this.env==="gym"){let s=t.createBufferSource();s.buffer=this.brown,s.loop=!0;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=380,s.connect(r),r.connect(e),s.start(),n.push(s),e.gain.setTargetAtTime(.09,t.currentTime,1.5)}else if(this.env==="canyon"){let s=t.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=300,r.Q.value=.6;let o=t.createOscillator();o.frequency.value=.05;let a=t.createGain();a.gain.value=120,o.connect(a),a.connect(r.frequency);let l=t.createGain();l.gain.value=.035;let c=t.createOscillator();c.frequency.value=.033;let h=t.createGain();h.gain.value=.02,c.connect(h),h.connect(l.gain),s.connect(r),r.connect(l),l.connect(e),s.start(),o.start(),c.start(),n.push(s,o,c);for(let[d,f,p,g]of[[4350,26,.9,-.5],[4780,31,.71,.45]]){let x=t.createOscillator();x.frequency.value=d;let m=t.createGain();m.gain.value=.5;let u=t.createOscillator();u.type="square",u.frequency.value=f;let y=t.createGain();y.gain.value=.5,u.connect(y),y.connect(m.gain);let v=t.createGain();v.gain.value=.5;let _=t.createOscillator();_.type="square",_.frequency.value=p;let S=t.createGain();S.gain.value=.5,_.connect(S),S.connect(v.gain);let E=t.createBiquadFilter();E.type="bandpass",E.frequency.value=d,E.Q.value=4;let M=t.createGain();M.gain.value=.0035,x.connect(m),m.connect(v),v.connect(E),E.connect(M);let b=M;if(t.createStereoPanner){let z=t.createStereoPanner();z.pan.value=g,M.connect(z),b=z}b.connect(e),x.start(),u.start(),_.start(),n.push(x,u,_)}e.gain.setTargetAtTime(1,t.currentTime,1.5)}else{let s=t.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=420,r.Q.value=.5;let o=t.createOscillator();o.frequency.value=.07;let a=t.createGain();a.gain.value=180,o.connect(a),a.connect(r.frequency);let l=t.createGain();l.gain.value=.05;let c=t.createOscillator();c.frequency.value=.045;let h=t.createGain();h.gain.value=.025,c.connect(h),h.connect(l.gain),s.connect(r),r.connect(l),l.connect(e),s.start(),o.start(),c.start(),n.push(s,o,c);let d=t.createBufferSource();d.buffer=this.brown,d.loop=!0;let f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=900;let p=t.createGain();p.gain.value=.05,d.connect(f),f.connect(p),p.connect(e),d.start(),n.push(d),e.gain.setTargetAtTime(1,t.currentTime,1.5)}this.ambNodes={g:e,src:n}}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;e>this.nextAmb&&(this.env==="gym"?(Math.random()<.6?this.thud(.02+Math.random()*.02,70):this.click(.008),this.nextAmb=e+6+Math.random()*12):this.env==="canyon"?(this.wren(),this.nextAmb=e+14+Math.random()*18):(this.bird(),this.nextAmb=e+3+Math.random()*8)),this.music&&!this.podsIn&&this.updateMusic(e)}updateMusic(t){let e=[[146.83,220,329.63,369.99],[123.47,185,293.66,440],[98,146.83,246.94,369.99],[110,164.81,277.18,329.63]];if(t>this.nextChord){let n=e[this.chordIdx++%e.length];for(let s of n)this.pad(s,t,15);this.nextChord=t+13}if(t>this.nextNote){let n=[293.66,329.63,369.99,440,493.88,587.33,659.25],s=n[Math.floor(Math.random()*n.length)];this.piano(s,t+.05,.045),Math.random()<.3&&this.piano(n[Math.floor(Math.random()*n.length)],t+.7,.03),this.nextNote=t+4+Math.random()*6}}pad(t,e,n){let s=this.ctx,r=s.createGain();r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.03,e+4.5),r.gain.setValueAtTime(.03,e+n-5),r.gain.linearRampToValueAtTime(0,e+n);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=1100;for(let[l,c]of[["sine",0],["triangle",4]]){let h=s.createOscillator();h.type=l,h.frequency.value=t,h.detune.value=c,h.connect(o),h.start(e),h.stop(e+n+.1)}o.connect(r),r.connect(this.mus);let a=s.createGain();a.gain.value=.6,r.connect(a),a.connect(this.verb)}piano(t,e,n,s){let r=this.ctx,o=r.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+3.8);for(let[l,c]of[[1,1],[2,.28],[3,.08]]){let h=r.createOscillator();h.type="sine",h.frequency.value=t*l;let d=r.createGain();d.gain.value=c,h.connect(d),d.connect(o),h.start(e),h.stop(e+4)}o.connect(s||this.mus);let a=r.createGain();a.gain.value=.9,o.connect(a),a.connect(this.verb)}burst({at:t=0,dur:e=.1,vol:n=.1,type:s="bandpass",freq:r=1e3,q:o=1,attack:a=.004,freqEnd:l,dest:c,verb:h=.1,pan:d=0}){if(!this.ctx||!this.sound)return;let f=this.ctx,p=f.currentTime+t,g=f.createBufferSource();g.buffer=this.noise;let x=f.createBiquadFilter();x.type=s,x.frequency.value=r,x.Q.value=o,l&&x.frequency.exponentialRampToValueAtTime(l,p+e);let m=f.createGain();m.gain.setValueAtTime(0,p),m.gain.linearRampToValueAtTime(n,p+a),m.gain.exponentialRampToValueAtTime(1e-4,p+e);let u=m;if(f.createStereoPanner&&d){let y=f.createStereoPanner();y.pan.value=d,m.connect(y),u=y}if(g.connect(x),x.connect(m),u.connect(c||this.sfx),h){let y=f.createGain();y.gain.value=h,u.connect(y),y.connect(this.verb)}g.start(p,Math.random()*1.5),g.stop(p+e+.05)}tone({at:t=0,f0:e=120,f1:n=70,dur:s=.1,vol:r=.1,type:o="sine",dest:a,verb:l=0}){if(!this.ctx||!this.sound)return;let c=this.ctx,h=c.currentTime+t,d=c.createOscillator();d.type=o,d.frequency.setValueAtTime(e,h),d.frequency.exponentialRampToValueAtTime(n,h+s);let f=c.createGain();if(f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(r,h+.005),f.gain.exponentialRampToValueAtTime(1e-4,h+s),d.connect(f),f.connect(a||this.sfx),l){let p=c.createGain();p.gain.value=l,f.connect(p),p.connect(this.verb)}d.start(h),d.stop(h+s+.05)}thud(t,e){this.tone({f0:e,f1:e*.55,dur:.35,vol:t,dest:this.amb,verb:.5})}click(t){this.burst({dur:.05,vol:t,freq:2400,q:3,dest:this.amb,verb:.6,pan:Math.random()-.5})}bird(){if(!this.ctx||!this.sound)return;let t=this.ctx,e=2+Math.floor(Math.random()*3),n=2600+Math.random()*1400,s=Math.random()*1.6-.8;for(let r=0;r<e;r++){let o=t.currentTime+r*(.13+Math.random()*.06),a=t.createOscillator();a.frequency.setValueAtTime(n,o),a.frequency.linearRampToValueAtTime(n*(1.15+Math.random()*.2),o+.05),a.frequency.linearRampToValueAtTime(n*.95,o+.1);let l=t.createGain();l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(.012,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+.11);let c=l;if(t.createStereoPanner){let d=t.createStereoPanner();d.pan.value=s,l.connect(d),c=d}a.connect(l),c.connect(this.amb);let h=t.createGain();h.gain.value=.4,c.connect(h),h.connect(this.verb),a.start(o),a.stop(o+.13)}}wren(){if(!this.ctx||!this.sound)return;let t=this.ctx,e=8+Math.floor(Math.random()*4),n=Math.random()*1.4-.7,s=t.currentTime+.05,r=3600+Math.random()*400;for(let o=0;o<e;o++){let a=o/(e-1),l=t.createOscillator();l.frequency.setValueAtTime(r*1.04,s),l.frequency.exponentialRampToValueAtTime(r*.94,s+.085);let c=t.createGain(),h=.011*(1-.35*a);c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(h,s+.012),c.gain.exponentialRampToValueAtTime(1e-4,s+.1);let d=c;if(t.createStereoPanner){let p=t.createStereoPanner();p.pan.value=n,c.connect(p),d=p}l.connect(c),d.connect(this.amb);let f=t.createGain();f.gain.value=.6,d.connect(f),f.connect(this.verb),l.start(s),l.stop(s+.12),s+=.13-.03*Math.sin(Math.PI*a)+(a>.8?.06:0),r*=.915}}handPlace(t=.5){this.tone({f0:130,f1:70,dur:.09,vol:.09}),this.burst({dur:.08,vol:.12+t*.04,freq:900+t*400,q:1.1,verb:.08})}footPlace(){this.burst({dur:.13,vol:.12,freq:520,q:1.8,freqEnd:380,verb:.05}),this.tone({f0:1350,f1:1150,dur:.05,vol:.006,type:"triangle"})}lift(){this.burst({dur:.2,vol:.035,type:"bandpass",freq:2800,q:.7,attack:.05,freqEnd:1800,verb:0})}chalk(){for(let t=0;t<3;t++)setTimeout(()=>this.burst({dur:.14,vol:.055,freq:2600,q:.8,attack:.03,verb:.05}),t*120)}breath(t=!0,e=.03,n=0){this.burst({at:n,dur:t?1.1:.85,vol:e,freq:t?950:700,freqEnd:t?600:1e3,q:.6,attack:t?.15:.3,verb:.05})}slip(t="f",e){if(this.burst({dur:.25,vol:.12,freq:700,q:.8,freqEnd:300}),this.burst({at:.1,dur:.18,vol:.03,freq:1400,q:.7,attack:.06,freqEnd:700,verb:.05}),this.burst({at:.26,dur:.3,vol:.15,freq:380,q:1,attack:.01,freqEnd:180,verb:.12}),!e){let s=Object.keys(zu).filter(r=>r!==this.lastCry);e=s[Math.floor(Math.random()*s.length)]}this.lastCry=e,(!this.cry(t,e)||e!=="ugh")&&this.breath(!0,.05,.7)}effort(t="f"){return this.cry(t,"effort")}cry(t,e){if(!this.ctx||!this.sound)return!1;let n=this.cries?.[t]?.[e];if(!n?.length)return!1;let s=n[Math.floor(Math.random()*n.length)];s===this.lastClip&&n.length>1&&(s=n[(n.indexOf(s)+1)%n.length]),this.lastClip=s;let r=this.ctx,o=zu[e]||$p,a=r.currentTime+o.at,l=r.createBufferSource();l.buffer=s,l.playbackRate.value=.97+Math.random()*.06;let c=r.createGain();c.gain.value=o.vol,l.connect(c),c.connect(this.sfx);let h=r.createGain();return h.gain.value=.1,c.connect(h),h.connect(this.verb),l.start(a),!0}reject(){this.burst({dur:.18,vol:.03,freq:1800,q:.7,attack:.04})}top(){if(this.breath(!0,.05),!this.ctx)return;let t=this.ctx.currentTime+.4;this.sound&&this.piano(293.66,t,.03,this.sfx)}ui(){this.tone({f0:1250,f1:1200,dur:.035,vol:.012})}};var bh=class{constructor(t,e=()=>{}){this.sound=t,this.onChange=e,this.tracks=[],this.i=0,this.playing=!1,this.wanted=!0,this.el=new Audio,this.el.preload="none",this.el.addEventListener("ended",()=>this.step(1)),this.el.addEventListener("error",()=>{this.playing&&this.tracks.length>1&&this.step(1)}),this.token=0,this.media()}async load(){try{let t=await fetch("music/playlist.json",{cache:"no-cache"}),e=t.ok?await t.json():{};this.tracks=(e.tracks||[]).filter(n=>n&&n.file)}catch{this.tracks=[]}return this.onChange(),this.tracks.length}get available(){return this.tracks.length>0}get title(){return this.tracks[this.i]?.title||""}wire(){let t=this.sound.ctx;if(!(this.gain||!t))try{let e=t.createMediaElementSource(this.el);this.gain=t.createGain(),this.gain.gain.value=0,e.connect(this.gain),this.gain.connect(this.sound.master)}catch{this.gain=null}}level(t,e=.35){this.gain?this.gain.gain.setTargetAtTime(t*.85,this.sound.ctx.currentTime,e):this.el.volume=t}select(t){let e=this.tracks.length;e&&(this.i=(t%e+e)%e,this.el.src=this.tracks[this.i].file,this.media())}play({silent:t=!1}={}){if(!this.available)return;this.wire(),this.el.src||this.select(this.i),this.token++,this.level(t?0:1,t?.01:.35);let e=this.el.play();e&&e.catch&&e.catch(()=>{this.playing=!1,this.onChange()}),this.playing=!0,this.onChange()}fadeIn(){this.playing&&this.level(1,.5)}pause(){if(!this.playing)return;this.playing=!1;let t=++this.token;this.level(0,.12),setTimeout(()=>{t===this.token&&this.el.pause()},450),this.onChange()}toggle(){this.wanted=!this.playing,this.playing?this.pause():this.play()}step(t){if(!this.available)return;if(t<0&&this.el.currentTime>3){this.el.currentTime=0;return}let e=this.playing;this.select(this.i+t),e&&(this.token++,this.el.play().catch(()=>{})),this.onChange()}media(){let t=navigator.mediaSession;if(t)try{let e=this.tracks[this.i];if(e&&window.MediaMetadata){let n=e.art?[{src:new URL(e.art,location.href).href,type:/\.png$/i.test(e.art)?"image/png":"image/jpeg"}]:[];t.metadata=new MediaMetadata({title:e.title||"",artist:"Stillpoint",artwork:n})}this._handlers||(this._handlers=!0,t.setActionHandler("play",()=>{this.wanted=!0,this.play()}),t.setActionHandler("pause",()=>{this.wanted=!1,this.pause()}),t.setActionHandler("nexttrack",()=>this.step(1)),t.setActionHandler("previoustrack",()=>this.step(-1)))}catch{}}};var fi=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Ai=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ue=(i,t=1)=>`rgba(${i.map(Math.round).join(",")},${t})`,Vr=fi("#b2c1cb"),Aa=fi("#dcdad2"),jp=fi("#f2d8bd"),Jp=fi("#fde6c8"),Cu=fi("#ebdfcf"),Kp=fi("#fff6ea"),Qp=fi("#7d909a"),Pu=fi("#344038"),Eh=fi("#4b4d4a"),tm=fi("#8a857c"),Lu="http://www.w3.org/2000/svg",Th=class{constructor(t){let e=this.root=document.createElement("div");e.className="vista",e.setAttribute("aria-hidden","true"),this.base=document.createElement("canvas"),this.glints=[0,1].map(s=>{let r=document.createElement("canvas");return r.className=`glint g${s}`,r}),this.mists=[0,1].map(s=>{let r=document.createElement("i");return r.className=`mist m${s}`,r});let n=document.createElementNS(Lu,"svg");n.setAttribute("class","birds"),n.setAttribute("viewBox","0 0 120 40");for(let[s,r,o]of[[10,18,1],[34,10,.8],[52,24,.7]]){let a=document.createElementNS(Lu,"g");a.setAttribute("transform",`translate(${s} ${r}) scale(${o})`);let l=document.createElementNS(Lu,"path");l.setAttribute("d","M-8 0 Q-4 -4.5 0 0 Q4 -4.5 8 0"),l.style.animationDelay=`${-s/40}s`,a.appendChild(l),n.appendChild(a)}e.append(this.base,...this.glints,...this.mists,n),t.prepend(e),this.host=t,this.key="",addEventListener("resize",()=>{clearTimeout(this.rt),this.rt=setTimeout(()=>{t.classList.contains("hidden")||this.paint()},180)})}paint(){let t=innerWidth,e=innerHeight,n=Math.min(window.devicePixelRatio||1,2),s=`${t}x${e}@${n}`;if(s===this.key)return;this.key=s;let r=t/e<.85,o=e*(r?.64:.65),a={x:t*(r?.56:.62),y:o-e*.268},l=u=>{u.width=Math.round(t*n),u.height=Math.round(e*n);let y=u.getContext("2d");return y.setTransform(n,0,0,n,0,0),y},c=l(this.base),h=se(7),d=c.createLinearGradient(0,0,0,o);d.addColorStop(0,Ue(Vr)),d.addColorStop(.5,Ue(Aa)),d.addColorStop(1,Ue(jp)),c.fillStyle=d,c.fillRect(0,0,t,o+1);let f=(u,y)=>{let v=c.createRadialGradient(a.x,a.y,0,a.x,a.y,u);v.addColorStop(0,Ue(Jp,y)),v.addColorStop(1,Ue(Jp,0)),c.fillStyle=v,c.fillRect(0,0,t,o)};f(e*.62,.55),f(e*.16,.5);for(let u=0;u<6;u++){let y=a.y-e*(.06+h()*.3),v=h()*t,_=t*(.12+h()*.2)+e*.08,S=Nt(1-Math.hypot(v-a.x,(y-a.y)*2)/(e*.9),0,1);for(let E=0;E<4;E++){let M=e*(.008+h()*.014),b=v+(h()-.5)*_,z=y+(h()-.5)*M*1.4,A=_*(.35+h()*.5);c.save(),c.translate(b,z),c.scale(A/M,1);let R=c.createRadialGradient(0,0,0,0,0,M);R.addColorStop(0,Ue(Kp,.12+S*.2)),R.addColorStop(1,Ue(Kp,0)),c.fillStyle=R,c.fillRect(-M,-M,M*2,M*2),c.restore()}}{let u=e*.02,y=c.createRadialGradient(a.x,a.y,u,a.x,a.y,u*5);y.addColorStop(0,"rgba(250,222,180,0.55)"),y.addColorStop(1,"rgba(250,222,180,0)"),c.fillStyle=y,c.fillRect(a.x-u*5,a.y-u*5,u*10,u*10),y=c.createRadialGradient(a.x,a.y,u*.75,a.x,a.y,u*1.15),y.addColorStop(0,"rgba(255,248,234,1)"),y.addColorStop(1,"rgba(255,244,226,0)"),c.fillStyle=y,c.beginPath(),c.arc(a.x,a.y,u*1.15,0,Math.PI*2),c.fill()}let p=[{base:.235,amp:.13,period:.5,col:"#aeb7bc",peaky:.75,seed:3},{base:.165,amp:.095,period:.38,col:"#9ca7aa",peaky:.6,seed:4},{base:.105,amp:.07,period:.3,col:"#89958f",peaky:.45,seed:5,trees:.008},{base:.055,amp:.045,period:.24,col:"#6f7d72",peaky:.3,seed:6,trees:.013},{base:.014,amp:.026,period:.18,col:"#55625a",peaky:.15,seed:8,trees:.022}],g=[];p.forEach((u,y)=>{let v=me(u.seed),_=o-u.base*e,S=u.amp*e,E=u.period*e,M=fi(u.col),b=C=>r?1:.6+.5*hu(Nt(C/t,0,1)),z=C=>{let U=0,H=1,k=1/E,tt=0;for(let ot=0;ot<4;ot++)U+=H*Math.pow(1-Math.abs(v(C*k,.37+ot*7.1)),2),tt+=H,H*=.42,k*=2.2;U/=tt;let X=hn(v,C/(E*.55),4.1,3)*.5+.5,Q=.55+.45*(v(C/(E*2.6),2.2)*.5+.5);return _-S*b(C)*Q*(u.peaky*U+(1-u.peaky)*X)},A=2,R=[];for(let C=-A;C<=t+A;C+=A)R.push([C,z(C)]);g.push({pts:R,y:z}),c.beginPath(),c.moveTo(-A,o+2);for(let[C,U]of R)c.lineTo(C,U);c.lineTo(t+A,o+2),c.closePath();let I=_-S,N=c.createLinearGradient(0,I,0,_+e*.02);if(N.addColorStop(0,Ue(M)),N.addColorStop(1,Ue(Ai(M,Cu,.42))),c.fillStyle=N,c.fill(),u.trees){let C=se(u.seed*31);c.fillStyle=Ue(M);for(let U=-4;U<t+4;U+=1.6+C()*3.2){if(v(U/(E*.6),9.3)>.25)continue;let H=u.trees*e*(.6+C()*.7),k=H*.32,tt=z(U)+H*.25;c.beginPath(),c.moveTo(U-k,tt),c.lineTo(U,tt-H),c.lineTo(U+k,tt),c.fill()}}if(y<p.length-1){let C=e*(.03+.012*(p.length-y)),U=c.createLinearGradient(0,_-C,0,_+C*.3);U.addColorStop(0,Ue(Cu,0)),U.addColorStop(1,Ue(Cu,.6)),c.fillStyle=U,c.fillRect(0,_-C,t,o-_+C+1)}});let x=Math.min(o,e-o);{let y=document.createElement("canvas");y.width=Math.max(1,Math.round(t/5)),y.height=Math.max(1,Math.round(x/5)),y.getContext("2d").drawImage(this.base,0,(o-x)*n,t*n,x*n,0,0,y.width,y.height),d=c.createLinearGradient(0,o,0,e),d.addColorStop(0,Ue(Ai(jp,Aa,.5))),d.addColorStop(.45,Ue(Ai(Aa,Vr,.6))),d.addColorStop(1,Ue(Ai(Vr,Qp,.55))),c.fillStyle=d,c.fillRect(0,o,t,e-o),c.save(),c.beginPath(),c.rect(0,o,t,e-o),c.clip(),c.translate(0,2*o),c.scale(1,-1),c.globalAlpha=.62,c.imageSmoothingEnabled=!0,c.drawImage(y,0,o-x,t,x),c.restore(),d=c.createLinearGradient(0,o,0,e),d.addColorStop(0,Ue(Ai(Aa,Vr,.5),0)),d.addColorStop(Nt(x*.95/(e-o),.2,.95),Ue(Ai(Aa,Vr,.65),.82)),d.addColorStop(1,Ue(Ai(Vr,Qp,.45),.85)),c.fillStyle=d,c.fillRect(0,o,t,e-o)}for(let u=o+1.5;u<e;){let y=(u-o)/(e-o),v=2+Math.floor(h()*3);for(let _=0;_<v;_++){let S=h()*t,E=(8+h()*60)*(1+y*3),M=h()<.62;c.strokeStyle=M?`rgba(255,250,242,${.1+h()*.16})`:`rgba(58,68,72,${.04+h()*.05})`,c.lineWidth=.6+y*1.1,c.beginPath(),c.moveTo(S,u),c.lineTo(S+E,u),c.stroke()}u+=1.2+y*y*16+h()*2}c.fillStyle="rgba(255,250,240,0.55)";for(let u=0;u<t;u+=3+h()*20)c.fillRect(u,o-.4,2+h()*26,.9);{let u=Math.min(e*.9,t*1.25),y=t,v=e,_=me(21),S=y-u*.64,E=y-u*.27,M=R=>{let I=Nt((R-S)/(E-S),0,1),N=v+2-u*.215*Math.pow(hu(I),.7);return R>E&&(N-=(R-E)/(y-E)*u*.035),N+u*(.005*_(R/(u*.05),1.5)+.002*_(R/(u*.012),4.5))*Nt(I*3,0,1)},b=[];for(let R=S;R<=y+2;R+=2)b.push([R,M(R)]);c.beginPath(),c.moveTo(S,v+2);for(let[R,I]of b)c.lineTo(R,I);c.lineTo(y+2,v+2),c.closePath(),d=c.createLinearGradient(S,v-u*.22,y-u*.25,v),d.addColorStop(0,Ue(Ai(Eh,tm,.5))),d.addColorStop(.4,Ue(Eh)),d.addColorStop(1,Ue(Ai(Eh,Pu,.55))),c.fillStyle=d,c.fill(),c.save(),c.clip(),c.lineCap="round",c.strokeStyle=Ue(tm,.6),c.lineWidth=Math.max(1,u*.0045),c.beginPath(),b.forEach(([R,I],N)=>N?c.lineTo(R,I+.6):c.moveTo(R,I+.6)),c.stroke();let z=se(12);c.strokeStyle=Ue(Ai(Eh,Pu,.7),.55),c.lineWidth=Math.max(.8,u*.0022);for(let R=0;R<5;R++){let I=S+u*(.12+R*.1+z()*.05),N=M(I)+u*.01,C=I;c.beginPath(),c.moveTo(C,N);for(let U=0;U<5;U++)C+=u*(.004+z()*.012),N+=u*(.02+z()*.025),c.lineTo(C,N);c.stroke()}c.restore();let A=(R,I,N,C)=>{let U=se(C);c.fillStyle=Ue(Pu),c.fillRect(R-N*.012,I-N*.2,N*.024,N*.22);let H=11;c.beginPath(),c.moveTo(R,I-N);for(let k=1;k<=H;k++){let tt=k/H,X=N*.2*Math.pow(tt,.85)*(.75+U()*.5);c.lineTo(R+X,I-N+tt*N*.84),c.lineTo(R+X*.35,I-N+tt*N*.84-N*.012)}for(let k=H;k>=1;k--){let tt=k/H,X=N*.2*Math.pow(tt,.85)*(.75+U()*.5);c.lineTo(R-X*.35,I-N+tt*N*.84-N*.012),c.lineTo(R-X,I-N+tt*N*.84)}c.closePath(),c.fill()};A(y-u*.07,M(y-u*.07)+u*.004,u*.42,5),A(y-u*.15,M(y-u*.15)+u*.004,u*.27,9)}{let u=document.createElement("canvas");u.width=u.height=128;let y=u.getContext("2d"),v=y.createImageData(128,128);for(let _=0;_<v.data.length;_+=4){let S=h()<.5?0:255;v.data[_]=v.data[_+1]=v.data[_+2]=S,v.data[_+3]=h()*16}y.putImageData(v,0,0),c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle=c.createPattern(u,"repeat"),c.fillRect(0,0,this.base.width,this.base.height),c.restore()}this.glints.forEach((u,y)=>{let v=l(u),_=se(40+y);for(let S=o+2;S<o+e*.3;S+=1.5+_()*3){let E=(S-o)/(e*.3);if(_()>.75-E*.4)continue;let M=e*(.012+E*.06),b=a.x+(_()+_()-1)*M;v.fillStyle=`rgba(255,251,240,${(.75-E*.6)*(.5+_()*.5)})`,v.fillRect(b,S,2+_()*(6+E*18),.6+E*1.4)}}),[p[1],p[3]].forEach((u,y)=>{let v=this.mists[y],_=e*(.07-y*.02);v.style.top=`${o-u.base*e-_*.62}px`,v.style.height=`${_}px`});let m=this.root.querySelector(".birds");m.style.top=`${o*(r?.42:.3)}px`}};var Jt=i=>document.getElementById(i),T_="http://www.w3.org/2000/svg",Ve=(i,t={},e)=>{let n=document.createElementNS(T_,i);for(let s in t)n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},wh=class{constructor(t){this.h=t,this.screens=["title","menu","pause","done"],this.toastTimer=0,this.lastTimer="",this.lastGrip=-1,this.buildFigure(),this.buildRouteLine(),this.buildGrip(),this.vista=new Th(Jt("title")),Jt("beginBtn").addEventListener("click",()=>t.begin()),Jt("pauseBtn").addEventListener("click",()=>t.pause()),Jt("routePill").addEventListener("click",()=>t.routes()),Jt("podsBtn").addEventListener("click",()=>t.pods()),Jt("npPrev").addEventListener("click",()=>t.song(-1)),Jt("npNext").addEventListener("click",()=>t.song(1)),Jt("npPlay").addEventListener("click",()=>t.song(0)),Jt("resumeBtn").addEventListener("click",()=>t.resume()),Jt("restartBtn").addEventListener("click",()=>t.restart()),Jt("homeBtn").addEventListener("click",()=>t.home()),Jt("routesBtn").addEventListener("click",()=>t.routes()),Jt("nextBtn").addEventListener("click",()=>t.next()),Jt("againBtn").addEventListener("click",()=>t.restart()),Jt("doneRoutesBtn").addEventListener("click",()=>t.routes()),Jt("chalkBtn").addEventListener("click",()=>t.chalk());for(let e of document.querySelectorAll("#lookSeg button"))e.addEventListener("click",()=>t.look(e.dataset.look));for(let e of document.querySelectorAll("input[data-opt]"))e.addEventListener("change",()=>t.setting(e.dataset.opt,e.checked));this.sheet=null,Jt("howBtn").addEventListener("click",()=>this.openSheet("how")),Jt("pauseHowBtn").addEventListener("click",()=>this.openSheet("how")),Jt("setBtn").addEventListener("click",()=>this.openSheet("set")),Jt("pauseSetBtn").addEventListener("click",()=>this.openSheet("set")),Jt("tipsAgainBtn").addEventListener("click",()=>{t.tipsAgain(),this.showTips()}),Jt("aboutBtn").addEventListener("click",()=>this.openSheet("about"));for(let e of document.querySelectorAll("[data-about]"))e.addEventListener("click",()=>this.openSheet("about"));for(let e of document.querySelectorAll(".sheet"))e.addEventListener("click",n=>{(n.target===e||n.target.closest("[data-close]"))&&this.closeSheet()});Jt("routeList").addEventListener("scroll",()=>this.listFade(),{passive:!0}),window.addEventListener("resize",()=>{this.listFade(),this.fitTitle()}),document.fonts?.ready.then(()=>this.fitTitle())}setSettings(t){this.s=t;for(let e of document.querySelectorAll("input[data-opt]"))e.checked=!!t[e.dataset.opt];for(let e of document.querySelectorAll("#lookSeg button")){let n=e.dataset.look===t.look;e.classList.toggle("on",n),e.setAttribute("aria-checked",n)}}openSheet(t){this.closeSheet(!0);let e=Jt(`${t}Sheet`);this.sheet=e,this.sheetFrom=document.activeElement,t==="how"&&this.showTips(),e.classList.remove("hidden"),e.querySelector(".sheet-body").scrollTop=0,e.querySelector(".sheet-panel").focus({preventScroll:!0}),this.h.tap()}closeSheet(t){this.sheet&&(this.sheet.classList.add("hidden"),this.sheet=null,this.sheetFrom&&document.contains(this.sheetFrom)&&this.sheetFrom.focus?.({preventScroll:!0}),this.sheetFrom=null,t||this.h.tap())}get sheetOpen(){return!!this.sheet}showTips(){let t=Jt("tipsAgainBtn"),e=!!this.s&&this.s.tut===0;t.disabled=e,t.textContent=e?"Tips are on for your next climb":"Show me the tips again"}listFade(){let t=Jt("routeList");t.classList.toggle("more",t.scrollTop+t.clientHeight<t.scrollHeight-4)}fitTitle(){let t=Jt("npTitle"),e=t.parentElement,n=e.getBoundingClientRect().width-12,s=n>0?Math.ceil(t.getBoundingClientRect().width-n):0,r=s>3?`${t.textContent}|${s}`:"";r!==this.panKey&&(this.panKey=r,e.classList.remove("pan"),r&&(e.style.setProperty("--pan-x",`${-s}px`),e.style.setProperty("--pan-t",`${Math.max(3,s/24/.64).toFixed(2)}s`),e.offsetWidth,e.classList.add("pan")))}show(t,{over:e=!1}={}){if(this.closeSheet(!0),t==="menu"){Jt("homeBtn").setAttribute("aria-label",e?"Back to your climb":"Back to the start");let s=Jt("routeList"),r=e&&s.querySelector(".route.now");requestAnimationFrame(()=>{if(r){let o=r.getBoundingClientRect(),a=s.getBoundingClientRect();s.scrollTop+=o.top-a.top-(s.clientHeight-o.height)/2}this.listFade()})}for(let s of this.screens)s!=="title"&&Jt(s).classList.toggle("hidden",s!==t);let n=Jt("title");t==="title"?(clearTimeout(this.leaveT),n.classList.remove("leaving","hidden"),this.vista.paint()):!n.classList.contains("hidden")&&!n.classList.contains("leaving")&&(n.classList.add("leaving"),this.leaveT=setTimeout(()=>n.classList.add("hidden"),900))}hud(t){let e=Jt("hud");!t&&e.contains(document.activeElement)&&document.activeElement.blur(),e.classList.toggle("hidden",!t),e.setAttribute("aria-hidden",String(!t)),this.fitTitle()}setPods({available:t,on:e,playing:n,title:s}){let r=Jt("podsBtn");r.classList.toggle("hidden",!t),r.classList.toggle("on",e),r.setAttribute("aria-pressed",e),r.setAttribute("aria-label",e?"Take the earbuds out":"Put the earbuds in"),Jt("nowPlaying").classList.toggle("hidden",!t||!e),Jt("podsTip").classList.toggle("hidden",!t),Jt("npTitle").textContent=s,this.fitTitle(),Jt("npPlay").classList.toggle("paused",!n),Jt("npPlay").setAttribute("aria-label",n?"Pause the music":"Play the music")}loaded(){let t=Jt("loading"),e=()=>{t.classList.contains("error")||t.classList.add("gone")},n=document.fonts;!n||n.status==="loaded"?e():Promise.race([n.ready,new Promise(s=>setTimeout(s,800))]).then(e)}fatal(t){let e=Jt("loading");e.classList.add("error"),e.innerHTML=`<span>${t}</span>`}lost(t){let e=Jt("loading");e.classList.remove("gone"),e.classList.add("error"),e.innerHTML="<span>Your device needed its graphics memory back.<br>Tap to carry on.</span>",e.addEventListener("click",t,{once:!0})}buildRouteList(t,e=null){let n=Jt("routeList");n.innerHTML="";for(let s of up){let r=document.createElement("div");r.className="loc",r.innerHTML=`<h3>${s.name}</h3><span>${s.sub}</span>`,n.appendChild(r);for(let o of Gi.filter(a=>a.loc===s.id)){let a=document.createElement("button");a.className=o.id===e?"route now":"route",o.id===e&&a.setAttribute("aria-current","true");let l=s.dot||Wi[o.color],c=t[o.id];a.innerHTML=`<i class="dot" style="background:${l}"></i><span class="id">${o.id}</span><span>${o.name}</span><span class="grade"><span class="lvl">${nh(o.grade)}</span><span class="yds">${o.grade}</span></span><span class="best ${c?"done":""}">${c?ga(c):""}</span>`,a.addEventListener("click",()=>this.h.pick(o.id)),n.appendChild(a)}}}setRoute(t){Jt("hudRoute").textContent=`Route ${t.id}`,Jt("pauseRoute").textContent=`Route ${t.id} \xB7 ${t.name}`,this.lastTimer=""}buildFigure(){let t=Jt("figBody"),e=Ve("mask",{id:"figCut",maskUnits:"userSpaceOnUse",x:-20,y:-20,width:160,height:160},t);Ve("rect",{x:-20,y:-20,width:160,height:160,fill:"#fff"},e);let n=Ve("g",{mask:"url(#figCut)"},t);this.fig={cut:Ve("path",{class:"cut"},e),torso:Ve("path",{class:"torso"}),neck:Ve("line",{class:"neck"}),head:Ve("circle",{class:"head"}),limbs:{}};for(let o of["LH","RH","LF","RF"]){let a=o[1]==="F";this.fig.limbs[o]={line:Ve("polyline",{class:a?"leg":"arm"},n)}}let s=Ve("mask",{id:"figHands",maskUnits:"userSpaceOnUse",x:-20,y:-20,width:160,height:160},t);Ve("rect",{x:-20,y:-20,width:160,height:160,fill:"#fff"},s),this.fig.handCuts=[Ve("circle",{class:"cut",r:3.8},s),Ve("circle",{class:"cut",r:3.8},s)],Ve("g",{mask:"url(#figHands)"},t).append(this.fig.torso,this.fig.neck,this.fig.head);for(let o of["LH","RH","LF","RF"]){let a=this.fig.limbs[o];if(o[1]==="F"){let l=Ve("g",{class:"foot"},t);a.mark=l,a.pill=[Ve("line",{},l),Ve("line",{class:"core"},l)]}else a.mark=Ve("circle",{class:"hand",r:2.3},t)}for(let o of["LH","RH","LF","RF"]){let a=Ve("circle",{r:13,class:"end"},t);a.style.cursor="pointer",a.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),this.h.selectLimb(o)}),this.fig.limbs[o].end=a}}updateFigure(t){let r=t.rig,o=C=>[60+(C.x-t.pelvis.x)*41,69-(C.y-t.pelvis.y)*41],a=[-1,1],l=r.shoulders.map(o),c=r.hips.map(o),h=[0,1].map(C=>[l[C],o(r.elbows[C]),o(r.hands[C])]),d=[0,1].map(C=>{let U=o(r.ankles[C]),H=r.feet[C],k=Math.hypot(H.x,H.y),tt=k>.15?H.x/k:a[C]*.35,X=k>.15?-H.y/k:.94,Q=2.6+3.2*Math.min(1,k);return[c[C],o(r.knees[C]),U,[U[0]+tt*Q,U[1]+X*Q]]}),f=o(r.neck),p=o(r.head),g=0;for(let C of[p,...h.flat(),...d.flat()])g=Math.max(g,Math.hypot(C[0]-60,C[1]-60));let x=g>50?50/g:1,m=C=>`${(60+(C[0]-60)*x).toFixed(1)},${(60+(C[1]-60)*x).toFixed(1)}`,u=this.fig,y=(C,U,H)=>[(C[0]+U[0])/2,(C[1]+U[1])/2,H],v=([C,U],[H,k,tt])=>[H+(C-H)*tt,k+(U-k)*tt],_=y(l[0],l[1],.8),S=y(c[0],c[1],.62),E=`M${m(v(l[0],_))}L${m(v(l[1],_))}L${m(v(c[1],S))}L${m(v(c[0],S))}Z`,[M,b]=m(f).split(","),[z,A]=m(p).split(","),[R,I]=m(_).split(",");u.torso.setAttribute("d",E),u.cut.setAttribute("d",E),u.neck.setAttribute("x1",R),u.neck.setAttribute("y1",I),u.neck.setAttribute("x2",M),u.neck.setAttribute("y2",b),u.head.setAttribute("cx",z),u.head.setAttribute("cy",A),u.head.setAttribute("r",(4.6*x).toFixed(2));let N={LH:h[0],RH:h[1],LF:d[0],RF:d[1]};for(let C in u.limbs){let U=u.limbs[C],H=N[C],k=C[1]==="F",tt=t.selected===C,X=!t.attached[C];U.line.setAttribute("points",(k?H.slice(0,3):H).map(m).join(" ")),U.line.classList.toggle("sel",tt);let[Q,ot]=m(H[H.length-1]).split(",");if(k){let[_t,kt]=m(H[2]).split(",");for(let rt of U.pill)rt.setAttribute("x1",_t),rt.setAttribute("y1",kt),rt.setAttribute("x2",Q),rt.setAttribute("y2",ot)}else{U.mark.setAttribute("cx",Q),U.mark.setAttribute("cy",ot);let _t=u.handCuts[C==="LH"?0:1];_t.setAttribute("cx",Q),_t.setAttribute("cy",ot)}U.mark.classList.toggle("sel",tt),U.mark.classList.toggle("free",X),U.end.setAttribute("cx",Q),U.end.setAttribute("cy",ot),U.end.classList.toggle("sel",tt)}}buildRouteLine(){let t=Jt("routeLine");Ve("line",{x1:12,y1:26,x2:12,y2:288},t),this.nodes=[];for(let e=0;e<=5;e++){let n=288-e/5*262;this.nodes.push({c:Ve("circle",{cx:12,cy:n,r:e===0?4.5:3.6},t),f:e/5})}Ve("path",{d:"M12 24 V6 L21 9.5 L12 13",class:"flag"},t),this.me=Ve("circle",{cx:12,cy:288,r:5,class:"me"},t)}updateProgress(t,e){Jt("hudProg").style.width=`${(t*100).toFixed(1)}%`,this.me.setAttribute("cy",(288-t*262).toFixed(1));for(let s of this.nodes)s.c.classList.toggle("on",t>=s.f-.001);let n=ga(e);n!==this.lastTimer&&(Jt("hudTimer").textContent=n,this.lastTimer=n)}buildGrip(){this.gripRing=Jt("gripRing"),this.gripLen=2*Math.PI*Number(this.gripRing.getAttribute("r")),this.gripRing.setAttribute("stroke-dasharray",`${this.gripLen} ${this.gripLen}`)}chalkState({grip:t,nudge:e,dim:n}){let s=Jt("chalkBtn");s.classList.toggle("nudge",e),s.classList.toggle("dim",n);let r=Math.round(t*200)/200;r!==this.lastGrip&&(this.lastGrip=r,this.gripRing.setAttribute("stroke-dashoffset",(this.gripLen*(1-r)).toFixed(1)),this.gripRing.classList.toggle("low",r<.3))}toast(t,e=2600){let n=Jt("toast");n.textContent=t,n.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("show"),e)}clearToast(){clearTimeout(this.toastTimer),Jt("toast").classList.remove("show")}showDone({def:t,time:e,moves:n,best:s,next:r}){Jt("doneRoute").textContent=`Route ${t.id} \xB7 ${t.name}`,Jt("doneTime").textContent=ga(e),Jt("doneMoves").textContent=n,Jt("doneBest").textContent=s?ga(s):"\u2014",Jt("nextBtn").classList.toggle("hidden",!r),Jt("againBtn").classList.toggle("ghost",!!r),this.show("done")}};var em="stillpoint.v2",he={data:{best:{},look:"a",sound:!0,music:!0,hints:!0,tut:0,last:"1-1"},load(){try{Object.assign(this.data,JSON.parse(localStorage.getItem(em)||"{}"))}catch{}},save(){try{localStorage.setItem(em,JSON.stringify(this.data))}catch{}}};he.load();var Gr=new URLSearchParams(location.search);Gr.get("look")&&(he.data.look=Gr.get("look")==="b"?"b":"a");var gi=document.getElementById("scene"),Wr=Fs()||Math.min(innerWidth,innerHeight)<560,ne=new wh({begin:()=>{le.init(),Ou(),le.ui(),Ia()},pick:i=>{le.init(),le.ui(),O.picking&&i===O.def?.id?Ph():Fn(i)},pause:()=>Pa(),resume:()=>vm(),restart:()=>{le.ui(),Fn(O.def.id)},routes:()=>{le.ui(),Hu()},home:()=>{le.ui(),O.picking?Ph():xm()},next:()=>{let i=du(O.def.id);le.ui(),i?Fn(i.id):Ia()},chalk:()=>_m(),look:i=>{he.data.look=i,he.save(),ne.setSettings(he.data),le.ui(),O.def&&Fn(O.def.id,{preview:!1,keepState:!0})},setting:(i,t)=>{he.data[i]=t,he.save(),Ou()},selectLimb:i=>{O.state==="climb"&&(jn(O.selected===i?null:i),le.ui())},pods:()=>um(),song:i=>{le.init(),le.ui(),i===0?ze.toggle():ze.step(i)},tipsAgain:()=>{he.data.tut=0,he.save(),le.ui()},tap:()=>le.ui()});ne.setSettings(he.data);var mi;try{mi=new Xl({canvas:gi,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ne.fatal("Stillpoint needs WebGL, which isn\u2019t available in this browser."),i}var w_=Wr?32e5:6e6,nm=Math.min(window.devicePixelRatio||1,2),Nu=Wr?Math.min(nm,1.75):nm;function Bu(){let i=Math.sqrt(w_/(innerWidth*innerHeight));mi.setPixelRatio(Math.max(Math.min(1,Nu),Math.min(Nu,i)))}Bu();mi.setSize(innerWidth,innerHeight,!1);var im=!1;gi.addEventListener("webglcontextlost",()=>{im=!0,setTimeout(()=>{im&&ne.lost(()=>location.reload())},1500)});gi.addEventListener("webglcontextrestored",()=>location.reload());var An=new yo,Jn=new bn(40,innerWidth/innerHeight,.1,9e3),za=new eh(mi,An,Jn,{quality:Gr.get("q")||(Wr?"low":"high")}),zh=new ko("#ffffff","#888888",1);An.add(zh);var _n=new Go("#ffffff",2);_n.castShadow=!0;_n.shadow.mapSize.set(Wr?1024:2048,Wr?1024:2048);_n.shadow.bias=-3e-4;_n.shadow.normalBias=.025;_n.shadow.radius=4;var fs=_n.shadow.camera;fs.near=1;fs.far=60;An.add(_n,_n.target);var Uu=new w(0,1,0),le=new Sh;function Ou(){le.setSound(he.data.sound),le.setMusic(he.data.music)}le.sound=he.data.sound;le.music=he.data.music;var ze=new bh(le,()=>Fa());ze.i=he.data.track||0;ze.load().then(i=>{ze.i>=i&&(ze.i=0)});function Fa(){ne.setPods({available:ze.available,on:O.pods,playing:ze.playing,title:ze.title}),ze.available&&he.data.track!==ze.i&&(he.data.track=ze.i,he.save())}function um(){if(!ze.available||O.podsPending)return;le.init(),Ou(),O.pods=!O.pods,O.pods&&ze.wanted&&ze.play({silent:!0});let i=O.C;O.state==="climb"&&i&&i.pods(O.selected&&we(O.selected)?O.selected:null)?(O.podsPending=!0,jn(null)):La(),Fa()}function La(){O.podsPending=!1,O.model?.setPods(O.pods),le.podClick(O.pods),le.setPods(O.pods),O.pods?ze.fadeIn():ze.pause(),Fa()}function dm(){O.podsPending&&La(),ze.playing&&ze.pause(),le.setPods(!1)}var fm={gym:cp(7),crag:lp(31),canyon:hp(53)},Ca={},Da=new _e;Da.userData.noAO=!0;An.add(Da);var Ch=new _h(Da),pm=new Mh(Da);function A_(i){if(Ca[i])return Ca[i];let t=fm[i],e=(i==="gym"?Wp:i==="crag"?qp:Zp)(t);e.loc=i;let n=e.env.sun.dir;if(i==="gym"){let s=[{holds:as.decor.gym,colorOf:o=>Wi[o.color],chalk:.4,seed:5,haze:.25}];for(let o of Gi.filter(a=>a.loc==="gym")){let a=as.routes[o.id];s.push({holds:a.holds,colorOf:()=>Wi[o.color],chalk:.6,seed:o.seed,haze:.5,tape:Wi[o.color],top:a.holds[a.top]})}let r=as.npc;s.push({holds:r.holds,colorOf:()=>Wi.moss,chalk:.55,seed:77,haze:.45,tape:Wi.moss,top:r.holds[r.top]});for(let o of s)e.group.add(mh(o.holds,o)),e.group.add(Tu(o.holds,{lightDir:n,chalk:o.haze,seed:o.seed})),o.tape&&e.group.add(Rp(o.holds,o.tape)),o.top&&e.group.add(Xp(o.top.x,t.top-.3,t.z(o.top.x,t.top-.3)));e.people=C_(e,t)}else{e.group.add(mh(as.decor[i],{colorOf:e.rockColor,rock:!0,chalk:0,seed:6,material:e.rockMaterial}));for(let s of Gi.filter(r=>r.loc===i)){let r=as.routes[s.id];e.group.add(mh(r.holds,{colorOf:e.rockColor,rock:!0,chalk:.7,seed:s.seed,material:e.rockMaterial})),e.group.add(Tu(r.holds,{lightDir:n,chalk:.6,shadow:.2,seed:s.seed})),e.group.add(R_(t,r.holds[r.top]))}}return e.group.visible=!1,An.add(e.group),Ca[i]=e,e}function mm(i,t){let e=t.x+.12,n=t.y+.75;return new w(e,n,i.z(e,n))}function R_(i,t){let e=new _e,n=mm(i,t),s=new Re({color:"#8d8f91",roughness:.45,metalness:.7});for(let r of[-.12,.12]){let o=i.normal(n.x+r,n.y),a=new Qt(new ai(.03,.006,8,18),s);a.position.set(n.x+r,n.y,i.z(n.x+r,n.y)+.02),a.lookAt(a.position.clone().add(new w(o.x,o.y,o.z))),a.castShadow=!0,e.add(a)}return e}function z_(i){let t=A_(i);for(let n in Ca)Ca[n].group.visible=n===i;let e=t.env;return An.background=new Mt(e.background),An.fog=e.fog?new go(e.fog.color,e.fog.near,e.fog.far):new mo(e.fogExp.color,e.fogExp.density),zh.color.set(e.hemi.sky),zh.groundColor.set(e.hemi.ground),zh.intensity=e.hemi.intensity,_n.color.set(e.sun.color),_n.intensity=e.sun.intensity,_n.shadow.radius=e.sun.radius??4,Uu.copy(e.sun.dir),mi.toneMappingExposure=e.exposure,t.envMap||(An.environment=null,_n.position.copy(t.probe).addScaledVector(Uu,25),_n.target.position.copy(t.probe),_n.target.updateMatrixWorld(),t.envMap=ap(mi,An,t.probe,{hide:[Da,...O.model?[O.model.group]:[],...t.hideInProbe||[]]})),An.environment=t.envMap,An.environmentIntensity=e.envIntensity,le.setEnv(i),O.E=t,t}function C_(i,t){let e=as.npc,n=new Ur("c");i.group.add(n.group);let s=new xa({wall:t,holds:e.holds,dims:fu(Us.c.scale),model:n,start:e.start,topId:e.top,npc:!0}),r=new Hs(i.group,{color:"#6f7d86",flat:!0}),o=e.holds[e.top],a=new w(o.x,t.top-.52,t.z(o.x,t.top-.3)+.13),l={i:0,dir:1,wait:2.5,prev:[]},c=new Ur("d");i.group.add(c.group);let h={pelvis:new w(-8.9,.12,4.3),pelvisUp:new w(0,.96,-.28),chestUp:new w(0,.8,-.6),back:new w(0,.3,1),twist:0,breath:0,look:new w(-8.9,.1,3.2),hands:[-1,1].map(f=>({p:new w(-8.9+f*.11,.2,3.55),n:new w(0,1,0),attached:!1})),feet:[-1,1].map(f=>({toe:new w(-8.9+f*.13,.2,3.38),ankle:new w(-8.9+f*.12,.07,3.5),n:new w(0,0,1),attached:!0})),kneePole:new w(.25,1,.1),elbowPole:new w(.7,-.6,.2)},d=0;return{update(f){if(d+=f,s.update(f),n.update(s.pose,f),n.tieIn(r._tmp||(r._tmp=new w)),r.set(r._tmp,a),!s.isBusy()&&(l.wait-=f,l.wait<=0))if(l.dir>0)if(l.i<e.beta.length){let[g,x]=e.beta[l.i];l.prev[l.i]=s.assign[g],s.forceMove(g,x),l.i++,l.wait=.7+Math.random()*1.6}else l.dir=-1,l.wait=7;else if(l.i>0){l.i--;let[g]=e.beta[l.i];s.forceMove(g,l.prev[l.i]),l.wait=.6+Math.random()*1.2}else l.dir=1,l.wait=9;let p=Math.sin(d*.35)*.5+.5;h.chestUp.set(0,.85-p*.3,-.5-p*.45).normalize();for(let[g,x]of[[0,-1],[1,1]])h.hands[g].p.set(-8.9+x*.12,.24+(1-p)*.12,3.75-p*.3);h.breath+=f*1.3,c.update(h,f)}}}var O={state:"boot",def:null,data:null,wall:null,E:null,C:null,model:null,modelLook:null,timer:0,selected:null,hover:null,previewT:0,doneT:0,strand:null,strand2:null,ticks:null,tutStep:0,pods:!1,podsPending:!1,picking:!1},Me={pos:new w(0,2.5,9),look:new w(0,2,0),zoom:1,off:new gt,offHold:0,t:0};function P_(i){return O.model&&O.modelLook===i||(O.model&&O.model.group.parent?.remove(O.model.group),O.model=new Ur(i),O.modelLook=i,An.add(O.model.group)),O.model}function Fn(i,{preview:t=!0,keepState:e=!1,hist:n=!0}={}){let s=uu(i)||Gi[0],r=as.routes[s.id],o=z_(s.loc),a=fm[s.loc];O.def=s,O.data=r,O.wall=a;let l=he.data.look;O.podsPending&&La();let c=P_(l);c.setPods(O.pods),O.C=new xa({wall:a,holds:r.holds,dims:fu(Us[l].scale),model:c,start:r.start,topId:r.top,pump:s.pump||1,on:F_}),O.effortAt=-99,c.update(O.C.pose,.016),O.strand?.dispose(),O.strand2?.dispose();let h=r.holds[r.top];if(s.loc==="gym")O.anchor=new w(h.x,a.top-.52,a.z(h.x,a.top-.3)+.13),O.strand=new Hs(An,{color:"#6f7d86",flat:!0}),O.strand2=null;else{let d=mm(a,h),f=d.x,p=d.y;O.anchor=new w(f,p-.03,d.z+.05),O.strand=new Hs(An,{color:"#93876f",radius:.0055}),O.strand2=new Hs(An,{color:"#93876f",radius:.0055}),O.strand2.set(O.anchor.clone().add(new w(.05,0,.02)),new w(f+.55,.05,a.z(f+.55,.3)+.55))}if(O.timer=0,O._ai=0,O.selected=null,O.hover=null,O.matchHinted=!1,pm.clear(),Me.off.set(0,0),Me.zoom=1,ne.setRoute(s),ne.clearToast(),he.data.last=s.id,he.save(),!(e&&(O.state==="menu"||O.state==="title"))){if(e&&O.state==="paused"){O.prevState="climb";return}O.picking=!1,n&&Na("climb"),ne.show(null),ne.hud(!0),O.pods&&(le.setPods(!0),ze.wanted&&!ze.playing&&ze.play()),Fa(),t?(O.state="preview",O.previewT=0,ne.toast(`${s.name} \xB7 ${nh(s.grade)} ${s.grade}`,3200)):gm()}}function gm(){O.state="climb",ne.hud(!0),he.data.tut<1&&(ne.toast("Tap a hold to reach for it.",4200),he.data.tut=1,he.save())}function Ia(){dm(),O.picking=!1,O.state="menu",ne.buildRouteList(he.data.best),ne.hud(!1),ne.show("menu"),Na("routes")}function ym(){let i=O.state==="paused"?O.prevState:O.state;return!!O.C&&(i==="climb"||i==="preview")}function Hu(){if(!O.picking){if(!ym()){Ia();return}O.state!=="paused"&&(O.prevState=O.state),O.state="paused",O.picking=!0,ne.buildRouteList(he.data.best,O.def.id),ne.hud(!1),ne.show("menu",{over:!0}),Na("pick")}}function Ph(){O.picking&&(O.picking=!1,O.state=O.prevState==="preview"?"preview":"climb",ne.show(null),ne.hud(!0),Na("climb"),Fa())}function xm(){dm(),O.picking=!1,O.state="title",ne.hud(!1),ne.show("title"),Na("title")}var sm={title:0,routes:1,climb:2,pick:3},rm=i=>i==="menu"?"routes":O.picking?"pick":i==="title"||i==="boot"?"title":"climb",ku=()=>history.state||{place:"title"};function Na(i){try{let t=ku();if(t.place===i)return;sm[i]>sm[t.place]?history.pushState({place:i,below:t.place},""):t.below===i?history.back():history.replaceState(i==="title"?null:{place:i,below:"title"},"")}catch{}}window.addEventListener("popstate",()=>{let i=ku().place;if(i!==rm(O.state)){if(ne.sheetOpen){ne.closeSheet();try{history.pushState({place:rm(O.state),below:i},"")}catch{}return}le.ui(),i==="title"?xm():i==="routes"?Ia():i==="pick"?ym()?Hu():Fn(he.data.last):O.picking?Ph():Fn(he.data.last)}});function Pa(){O.state!=="climb"&&O.state!=="preview"&&O.state!=="topped"||(O.prevState=O.state,O.state="paused",ne.setSettings(he.data),ne.show("pause"))}function vm(){if(O.picking){Ph(),le.ui();return}O.state==="paused"&&(O.state=O.prevState||"climb",ne.show(null),le.ui())}function jn(i){O.selected=i}function _m(){O.state==="climb"&&O.C.chalk(O.selected&&we(O.selected)?O.selected:null)&&jn(null)}var L_={crimp:1,pocket:.8,sloper:.8,pinch:.6,edge:.3};function I_(i){let t=O.C;return!we(i.limb)||i.hold==null||i.hold===t.topId||(L_[i.type]||0)*.6+Nt((i.reach-1)/.2,0,1)*.5+Nt((.7-t.grip)/.3,0,1)*.6<.5||t.moves-O.effortAt<8||Math.random()>.8?!1:(O.effortAt=t.moves,le.effort(Us[O.modelLook]?.voice))}function F_(i,t){let e=O.C;switch(i){case"lift":le.lift();break;case"place":{let n={jug:1,top:1,edge:.6,pinch:.5,sloper:.3,pocket:.5,crimp:.2,foot:.1}[t.type]??.5;we(t.limb)?(le.handPlace(n),Ch.emit(t.pos,3,.5)):le.footPlace(),!I_(t)&&e.moves%4===3&&Math.random()<.6&&setTimeout(()=>le.breath(!0,.022),300),D_(e.moves),!O.matchHinted&&e.topId!=null&&e.assign.LH===e.topId!=(e.assign.RH===e.topId)&&(O.matchHinted=!0,ne.toast("Match both hands on the top hold.",3200));break}case"reject":{le.reject();let n={reach:"Out of reach from here.",high:"Feet stay below your hands.",step:"Too high a step from here.",occupied:"That hold is taken.",cross:"Too crossed up.",nohand:"Keep one hand on.",low:"Too low for a hand from here."}[t.reason];n&&ne.toast(n,1800);break}case"chalkDip":le.chalk(),Ch.emit(t.pos,6,.8);break;case"chalkDone":Ch.emit(t.pos,3,.4);break;case"slip":O.effortAt=e.moves,le.slip(Us[O.modelLook]?.voice),ne.toast("The rope catches you. Breathe.",3200),jn(null),O.podsPending&&La();break;case"podsTouch":La();break;case"top":N_();break}}function D_(i){let t=he.data;t.tut===1&&i>=3?(ne.toast("To choose a limb yourself, tap a hand or foot first \u2014 or the little figure.",5200),t.tut=2,he.save()):t.tut===2&&i>=8?(ne.toast("The ring around Chalk is your grip. Big holds and good feet let it recover.",5200),t.tut=3,he.save()):t.tut===3&&i>=13?(ne.toast("Tap Chalk to top the ring up before it runs out. Drag to look around.",5200),t.tut=4,he.save()):t.tut===4&&i>=19&&ze.available&&(O.pods||ne.toast("Tap the earbuds at the top to put them in and play some songs.",5200),t.tut=5,he.save())}function N_(){O.state="topped",O.doneT=0,le.top();let i=he.data.best[O.def.id],t=O.timer;(!i||t<i)&&(he.data.best[O.def.id]=Math.round(t*10)/10),he.save(),O.result={def:O.def,time:t,moves:O.C.moves,best:i&&i<t?i:null,next:du(O.def.id)},jn(null)}var Kn=new Map,pi=null,Ah=new w;function Mm(i,t,e){return Ah.set(i,t,e).project(Jn),{x:(Ah.x*.5+.5)*innerWidth,y:(-Ah.y*.5+.5)*innerHeight,front:Ah.z<1}}function Sm(i,t,e=34){if(!O.data)return null;let n=null,s=1/0,r=O.data.holds,o=bm();for(let a=0;a<r.length;a++){let l=r[a],c=Mm(l.x+l.n.x*.04,l.y,l.z+l.n.z*.04);if(!c.front)continue;let h=Math.hypot(c.x-i,c.y-t),d=Math.max(e,l.size*.6/o);h<d&&h<s&&(s=h,n=a)}return n}function bm(){return 2*Me.pos.distanceTo(Me.look)*Math.tan(oa.degToRad(Jn.fov/2))/innerHeight}function U_(i,t){if(le.init(),O.state==="preview"){O.previewT=99;return}if(O.state!=="climb")return;let e=O.C,n=Sm(i,t);if(n==null){O.selected&&jn(null);return}let s=tn.filter(d=>e.assign[d]===n);if(O.selected&&s.includes(O.selected)){jn(null);return}if(!O.selected&&n===e.topId&&s.length===1&&we(s[0])){let d=s[0]==="LH"?"RH":"LH",f=e.requestMove(d,n);if(f.ok||f.queued)return}if(!O.selected&&s.length===1){jn(s[0]),le.ui();return}if(!O.selected&&s.length===2){jn(s[1]),le.ui();return}if(O.selected){let d=e.requestMove(O.selected,n);d.ok?jn(null):d.reason==="occupied"&&s.length&&jn(s[0]);return}let r=e.chooseLimb(n);if(r){e.requestMove(r.limb,n,r.r);return}let o=O.data.holds[n],c=(o.y>e.target.y+.1?["LH","RH"]:["LF","RF"]).sort((d,f)=>e.eff[d].p.distanceTo(new w(o.x,o.y,o.z))-e.eff[f].p.distanceTo(new w(o.x,o.y,o.z)))[0],h=e.check(c,n);e.reject(c,n,["occupied","cross","high","step","low"].includes(h.reason)?h.reason:"reach")}gi.addEventListener("pointerdown",i=>{if(gi.setPointerCapture?.(i.pointerId),Kn.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()}),Kn.size===2){let[t,e]=[...Kn.values()];pi={kind:"pinch",d0:Math.hypot(t.x-e.x,t.y-e.y),z0:Me.zoom}}else Kn.size===1&&(pi={kind:"tap"})});gi.addEventListener("pointermove",i=>{let t=Kn.get(i.pointerId);if(!t){i.pointerType==="mouse"&&O.state==="climb"&&(O.hover=Sm(i.clientX,i.clientY,26));return}let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,pi?.kind==="pinch"&&Kn.size>=2){let[s,r]=[...Kn.values()],o=Math.hypot(s.x-r.x,s.y-r.y);Me.zoom=Nt(pi.z0*(pi.d0/Math.max(10,o)),.6,1.7);return}if(pi?.kind==="tap"&&Math.hypot(t.x-t.x0,t.y-t.y0)>10&&(pi.kind="drag"),pi?.kind==="drag"&&(O.state==="climb"||O.state==="topped"||O.state==="paused")){let s=bm();Me.off.x-=e*s,Me.off.y+=n*s,Me.offHold=1.6}});var O_=i=>{let t=Kn.get(i.pointerId);Kn.delete(i.pointerId),t&&(pi?.kind==="tap"&&Kn.size===0&&performance.now()-t.t0<650&&U_(i.clientX,i.clientY),Kn.size===0&&(pi=null))};gi.addEventListener("pointerup",O_);gi.addEventListener("pointercancel",i=>{Kn.delete(i.pointerId),pi=null});gi.addEventListener("pointerleave",()=>{O.hover=null});gi.addEventListener("wheel",i=>{i.preventDefault(),Me.zoom=Nt(Me.zoom*Math.exp(i.deltaY*.0012),.6,1.7)},{passive:!1});gi.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());window.addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase(),e=(t==="enter"||t===" ")&&i.target.closest?.("button, summary, input");if(ne.sheetOpen){t==="escape"&&ne.closeSheet();return}if(O.state==="title")(t==="enter"||t===" ")&&!e&&(i.preventDefault(),ne.h.begin());else if(O.state==="menu")t==="escape"&&ne.h.home();else if(O.state==="done")t==="enter"&&!e?(O.result.next?ne.h.next:ne.h.routes)():t==="r"?ne.h.restart():t==="escape"&&ne.h.routes();else if(O.state==="topped")(t==="escape"||t==="p")&&Pa();else if(O.state==="climb"){let n={q:"LH",e:"RH",a:"LF",d:"RF",1:"LH",2:"RH",3:"LF",4:"RF"};n[t]&&(jn(O.selected===n[t]?null:n[t]),le.ui()),(t===" "||t==="c")&&(i.preventDefault(),_m()),(t==="escape"||t==="p")&&Pa(),t==="r"&&Fn(O.def.id),t==="m"&&um()}else O.state==="paused"&&(t==="escape"||t==="p")?vm():O.state==="preview"&&(t===" "||t==="enter")?O.previewT=99:O.state==="preview"&&(t==="escape"||t==="p")&&Pa()});document.addEventListener("visibilitychange",()=>{document.hidden?(le.suspend(),O.state==="climb"&&Pa(),O.musicHeld=ze.playing,ze.playing&&ze.el.pause()):(le.resume(),O.musicHeld&&ze.playing&&ze.el.play().catch(()=>{}))});window.addEventListener("resize",B_);function B_(){Bu(),mi.setSize(innerWidth,innerHeight,!1),Jn.aspect=innerWidth/innerHeight,Jn.updateProjectionMatrix(),za.resize()}var $n=new w,Lh=new w,om={pos:new w,look:new w},ks=new w;function H_(){let i=2*Math.tan(oa.degToRad(Jn.fov/2));return Math.max(3.6/i,2.7/(i*Jn.aspect))}function am(i,t,e,n,s){let r=2/Math.max(.001,n),o=r*s,a=1/(1+o+.48*o*o+.235*o*o*o);ks.subVectors(i,e);let l=(t.x+r*ks.x)*s,c=(t.y+r*ks.y)*s,h=(t.z+r*ks.z)*s;t.set((t.x-r*l)*a,(t.y-r*c)*a,(t.z-r*h)*a),i.set(e.x+(ks.x+l)*a,e.y+(ks.y+c)*a,e.z+(ks.z+h)*a)}function Ih(i){Me.t+=i;let t=O.C,e=O.wall;if(!t)return;let n=O.def.loc==="gym",s=Jn.aspect<.8,r=O.data.holds[O.data.start.LH].y-.4,o=O.data.holds[O.data.top].y,a=n&&O.def.x>0?-1:1,l=t.body.x,c=t.body.y+(s?.95:.55),h=H_()*Me.zoom,d=.15*a,f=.25,p=1.1;switch(Me.offHold>0?Me.offHold-=i:Me.off.multiplyScalar(Math.exp(-i/1.4)),O.state){case"preview":{let m=In(Nt(O.previewT/5.2,0,1));l=O.def.x+(t.body.x-O.def.x)*m,c=o-.5+(c-(o-.5))*m,h*=1.35-.35*m,p=.6;break}case"topped":case"done":{let m=In(Nt(O.doneT/6,0,1));c+=((r+o)/2+.4-c)*m,h*=1+1.25*m,d+=.2*a*m,f+=.5*m,p=1.8;break}case"title":case"menu":{let m=Jn.aspect>1.1;l=t.body.x+(m?-a*1.2:0),c=m?2.7:2,h*=m?1.75:1.5,d=a*(.52+Math.sin(Me.t*.035)*.05),f=-.6,p=2.2;break}default:}(O.state==="climb"||O.state==="topped"||O.state==="paused")&&(Me.off.y=Nt(Me.off.y,r-1-c,o+1.2-c),Me.off.x=Nt(Me.off.x,-2.2,2.2),l+=Me.off.x,c+=Me.off.y);let g=e.z(Nt(l,e.bounds.x0,e.bounds.x1),Nt(c,.1,e.top-.1));Lh.set(l,c,g+.15),$n.set(l+Math.sin(d)*h,c+f,g+Math.cos(d)*h),n?($n.x=Nt($n.x,kr.x0+.8,kr.x1-.8),$n.z=Math.min($n.z,kr.z1-.8),$n.y=Nt($n.y,.9,kr.eave-.6)):$n.y=Math.max($n.y,1),O.state!=="paused"&&(am(Me.pos,om.pos,$n,p,i),am(Me.look,om.look,Lh,p*.8,i)),Jn.position.copy(Me.pos),Jn.lookAt(Me.look),_n.target.position.copy(Me.look),_n.position.copy(Me.look).addScaledVector(Uu,25);let x=O.state==="climb"||O.state==="paused"||O.state==="preview"?5.5:9;fs.right!==x&&(fs.left=-x,fs.right=x,fs.top=x,fs.bottom=-x,fs.updateProjectionMatrix())}var Iu=new As,Rh=16,cm=0,Fu=0,Du=!0,lm=new w,Ra=new Map;function Em(){requestAnimationFrame(Em),Iu.update();let i=Iu.getDelta(),t=Math.min(i,1/20),e=O.C;if(O.state==="title"&&!Du){Ih(Math.min(i,1/20));return}let n=O.state!=="paused";if(n&&e&&(O.state==="climb"&&(O.timer+=t),O.state==="preview"&&(O.previewT+=t,O.previewT>5.6&&gm()),(O.state==="topped"||O.state==="done")&&(O.doneT+=t,O.state==="topped"&&O.doneT>3.2&&(O.state="done",ne.hud(!1),ne.showDone(O.result))),e.update(t),O.model.update(e.pose,t),O.model.tieIn(lm),O.strand?.set(lm,O.anchor)),n&&O.E&&(O.E.update(t,Iu.getElapsed()),O.E.people?.update(t)),Ch.update(t),le.update(t),Ih(t),Ra.clear(),e&&O.state==="climb"){if(he.data.hints){let s=e.reachStep(Wr?2.5:4,O.selected);if(s&&!e.isBusy())for(let[r]of s.map)Ra.set(r,{opacity:O.selected?.5:.3})}O.hover!=null&&Ra.set(O.hover,{opacity:.75,scale:1.04}),O.selected&&e.assign[O.selected]!=null&&Ra.set(e.assign[O.selected],{color:"#d9b25c",opacity:.9,scale:1.12})}if(O.data&&pm.update(O.data.holds,Ra,t),e&&(O.state==="climb"||O.state==="preview"||O.state==="topped"||O.state==="paused")){let s=e.body,r={};for(let o of tn)r[o]=e.eff[o].attached;ne.updateFigure({pelvis:{x:s.x,y:s.y},rig:O.model.figurePose(),attached:r,selected:O.selected}),ne.updateProgress(e.progress(),O.timer),ne.chalkState({grip:e.grip,nudge:e.grip<.45&&!e.isBusy(),dim:e.isBusy()||e.mode!=="climb"}),O.state==="climb"&&e.grip<.5&&e.gripRateNow<-.01&&!O.lowWarned&&(O.lowWarned=!0,ne.toast("Grip is fading. Find a bigger hold, get your feet on, or chalk up.",3800)),e.grip>.8&&(O.lowWarned=!1)}cm++,Rh+=(Math.min(i*1e3,100)-Rh)*.05,Fu+=i,Fu>2.5&&cm>90&&(Fu=0,Rh>26&&!Gr.get("q")&&(mi.getPixelRatio()>1?(Nu=Math.max(1,mi.getPixelRatio()-.25),Bu(),mi.setSize(innerWidth,innerHeight,!1),za.resize()):za.quality==="high"&&Rh>34&&za.setQuality("low"))),za.render(),Du&&(Du=!1,ne.loaded())}function k_(){let i=Gr.get("route"),t="title";try{t=ku().place}catch{}if(i&&uu(i))O.state="boot",Fn(i,{preview:Gr.get("skip")!=="1"});else if(t==="climb")O.state="boot",Fn(he.data.last||"1-1");else if(t==="pick")O.state="boot",Fn(he.data.last||"1-1",{preview:!1,hist:!1}),Hu();else if(t==="routes")O.state="title",Fn(he.data.last||"1-1",{keepState:!0}),Ia();else{O.state="title",ne.show("title"),ne.hud(!1),ne.loaded(),requestAnimationFrame(()=>setTimeout(()=>{try{Fn(he.data.last||"1-1",{keepState:!0}),hm()}catch(e){console.error(e),ne.fatal("Something went wrong starting Stillpoint.")}},0));return}hm()}function hm(){Ih(0),Me.pos.copy($n),Me.look.copy(Lh),Em()}window.stillpoint={get state(){return O.state},get C(){return O.C},G:O,loadRoute:Fn,camera:Jn,toScreen:Mm,camState:Me,renderer:mi,player:ze,snapCamera(){Ih(0),Me.pos.copy($n),Me.look.copy(Lh)},autoStep(){let i=O.C;if(O.state!=="climb"||i.isBusy())return null;let t=O._ai||0;if(t>=O.data.beta.length)return null;let[e,n]=O.data.beta[t],s=i.requestMove(e,n);return s.ok&&(O._ai=t+1),{i:t,l:e,h:n,ok:s.ok,reason:s.reason}}};try{k_()}catch(i){console.error(i),ne.fatal("Something went wrong starting Stillpoint.")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
