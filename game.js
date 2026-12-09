(()=>{var Ad=0,uu=1,Rd=2;var Es=1,zd=2,gr=3,es=0,$e=1,Le=2,sn=0,Ni=1,du=2,fu=3,pu=4,$c=5;var Bn=100,Cd=101,Pd=102,Ld=103,Id=104,Ts=200,Fd=201,Dd=202,Nd=203,mu=204,gu=205,Uo=206,Ud=207,Oo=208,Od=209,Bd=210,Hd=211,kd=212,Vd=213,Gd=214,uc=0,dc=1,fc=2,er=3,pc=4,mc=5,gc=6,yc=7,yu=0,Wd=1,Xd=2,Hn=0,Bo=1,Ho=2,ko=3,Vo=4,Go=5,Wo=6,ws=7;var xu=300,As=301,yr=302,jc=303,Jc=304,Dn=1e3,pi=1001,xc=1002,ke=1003,qd=1004;var Xo=1005;var _n=1006,Kc=1007;var oi=1008;var pn=1009,vu=1010,_u=1011,xr=1012,Qc=1013,ai=1014,kn=1015,je=1016,tl=1017,el=1018,Ui=1020,Mu=35902,Su=35899,bu=1021,Eu=1022,Sn=1023,Ii=1026,ci=1027,nl=1028,il=1029,ns=1030,sl=1031;var rl=1033,qo=33776,Yo=33777,Zo=33778,$o=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,dl=37496,fl=37488,pl=37489,jo=37490,ml=37491,gl=37808,yl=37809,xl=37810,vl=37811,_l=37812,Ml=37813,Sl=37814,bl=37815,El=37816,Tl=37817,wl=37818,Al=37819,Rl=37820,zl=37821,Cl=36492,Pl=36494,Ll=36495,Il=36283,Fl=36284,Jo=36285,Dl=36286;var Kr=2300,vc=2301,lc=2302,tu=2303,eu=2400,nu=2401,iu=2402;var Yd=3200;var Ko=0,Zd=1,Oi="",on="srgb",Qr="srgb-linear",to="linear",be="srgb";var hc=7680;var $d=519,jd=512,Jd=513,Kd=514,Tu=515,Qd=516,tf=517,wu=518,Au=519,Ru=35044,Nl=35048;var zu="300 es",Fn=2e3,nr=2001;function tm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=eo("canvas");return i.style.display="block",i}var B0={},ir=null;function no(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=nf(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=nf(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xs(...i){let t=i.join(" ");t in B0||(B0[t]=!0,te(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[uc]:uc,[fc]:gc,[pc]:pc,[er]:mc,[dc]:dc,[gc]:fc,[yc]:yc,[mc]:er},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],H0=1234567,Zr=Math.PI/180,sr=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function nm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function im(i,t,e){return i!==t?(e-i)/(t-i):0}function $r(i,t,e){return(1-e)*i+e*t}function sm(i,t,e,n){return $r(i,t,1-Math.exp(-e*n))}function rm(i,t=1){return t-Math.abs(Cu(i,t*2)-t)}function om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lm(i,t){return i+Math.random()*(t-i)}function hm(i){return i*(.5-Math.random())}function um(i){i!==void 0&&(H0=i);let t=H0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(i){return i*Zr}function fm(i){return i*sr}function pm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,t){if(t.constructor===Float32Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qo={DEG2RAD:Zr,RAD2DEG:sr,generateUUID:Bi,clamp:de,euclideanModulo:Cu,mapLinear:nm,inverseLerp:im,lerp:$r,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:cm,randFloat:lm,randFloatSpread:hm,seededRandom:um,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:gm,normalize:Iu,denormalize:Lu},Bu=class Bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bu.prototype.isVector2=!0;var yt=Bu,We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==p||c!==f||h!==g){let m=l*p+c*f+h*g+d*x;m<0&&(p=-p,f=-f,g=-g,x=-x,m=-m);let u=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);u=Math.sin(u*y)/v,a=Math.sin(a*y)/v,l=l*u+p*a,c=c*u+f*a,h=h*u+g*a,d=d*u+x*a}else{l=l*u+p*a,c=c*u+f*a,h=h*u+g*a,d=d*u+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*p,t[e+1]=l*g+h*p+c*d-a*f,t[e+2]=c*g+h*f+a*p-l*d,t[e+3]=h*g-a*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*f*g,this._y=c*f*d-p*h*g,this._z=c*h*g+p*f*d,this._w=c*h*d-p*f*g;break;case"YXZ":this._x=p*h*d+c*f*g,this._y=c*f*d-p*h*g,this._z=c*h*g-p*f*d,this._w=c*h*d+p*f*g;break;case"ZXY":this._x=p*h*d-c*f*g,this._y=c*f*d+p*h*g,this._z=c*h*g+p*f*d,this._w=c*h*d-p*f*g;break;case"ZYX":this._x=p*h*d-c*f*g,this._y=c*f*d+p*h*g,this._z=c*h*g-p*f*d,this._w=c*h*d+p*f*g;break;case"YZX":this._x=p*h*d+c*f*g,this._y=c*f*d+p*h*g,this._z=c*h*g-p*f*d,this._w=c*h*d-p*f*g;break;case"XZY":this._x=p*h*d-c*f*g,this._y=c*f*d-p*h*g,this._z=c*h*g+p*f*d,this._w=c*h*d+p*f*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(k0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(k0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var w=Hu,zh=new w,k0=new We,ku=class ku{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],g=n[8],x=s[0],m=s[3],u=s[6],y=s[1],v=s[4],_=s[7],S=s[2],b=s[5],M=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*m+a*v+l*b,r[6]=o*u+a*_+l*M,r[1]=c*x+h*y+d*S,r[4]=c*m+h*v+d*b,r[7]=c*u+h*_+d*M,r[2]=p*x+f*y+g*S,r[5]=p*m+f*v+g*b,r[8]=p*u+f*_+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*d+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var re=ku,Ch=new re,V0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:to,toXYZ:V0,fromXYZ:G0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:be,toXYZ:V0,fromXYZ:G0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var me=ym();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=eo("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var vm=0,Lh=new w,Mn=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=_n,o=oi,a=Sn,l=pn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Bi(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=xu;Mn.DEFAULT_ANISOTROPY=1;var Vu=class Vu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,S=(u+1)/2,b=(h+p)/4,M=(d+x)/4,E=(g+m)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=M/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vu.prototype.isVector4=!0;var Ie=Vu,Mc=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zc=class Zc{constructor(t,e,n,s,r,o,a,l,c,h,d,p,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,p,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,p,f,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*d,g=c*h,x=c*d;e[0]=p+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*d,g=c*h,x=c*d;e[0]=p-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,Mm)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Xi.crossVectors(n,En),Xi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Xi.crossVectors(n,En)),Xi.normalize(),Ia.crossVectors(En,Xi),s[0]=Xi.x,s[4]=Ia.x,s[8]=En.x,s[1]=Xi.y,s[5]=Ia.y,s[9]=En.y,s[2]=Xi.z,s[6]=Ia.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],u=n[14],y=n[3],v=n[7],_=n[11],S=n[15],b=s[0],M=s[4],E=s[8],C=s[12],z=s[1],P=s[5],L=s[9],D=s[13],A=s[2],N=s[6],W=s[10],H=s[14],J=s[3],V=s[7],et=s[11],st=s[15];return r[0]=o*b+a*z+l*A+c*J,r[4]=o*M+a*P+l*N+c*V,r[8]=o*E+a*L+l*W+c*et,r[12]=o*C+a*D+l*H+c*st,r[1]=h*b+d*z+p*A+f*J,r[5]=h*M+d*P+p*N+f*V,r[9]=h*E+d*L+p*W+f*et,r[13]=h*C+d*D+p*H+f*st,r[2]=g*b+x*z+m*A+u*J,r[6]=g*M+x*P+m*N+u*V,r[10]=g*E+x*L+m*W+u*et,r[14]=g*C+x*D+m*H+u*st,r[3]=y*b+v*z+_*A+S*J,r[7]=y*M+v*P+_*N+S*V,r[11]=y*E+v*L+_*W+S*et,r[15]=y*C+v*D+_*H+S*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],u=t[15],y=l*f-c*p,v=a*f-c*d,_=a*p-l*d,S=o*f-c*h,b=o*p-l*h,M=o*d-a*h;return e*(x*y-m*v+u*_)-n*(g*y-m*S+u*b)+s*(g*v-x*S+u*M)-r*(g*_-x*b+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],u=t[15],y=e*a-n*o,v=e*l-s*o,_=e*c-r*o,S=n*l-s*a,b=n*c-r*a,M=s*c-r*l,E=h*x-d*g,C=h*m-p*g,z=h*u-f*g,P=d*m-p*x,L=d*u-f*x,D=p*u-f*m,A=y*D-v*L+_*P+S*z-b*C+M*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(a*D-l*L+c*P)*N,t[1]=(s*L-n*D-r*P)*N,t[2]=(x*M-m*b+u*S)*N,t[3]=(p*b-d*M-f*S)*N,t[4]=(l*z-o*D-c*C)*N,t[5]=(e*D-s*z+r*C)*N,t[6]=(m*_-g*M-u*v)*N,t[7]=(h*M-p*_+f*v)*N,t[8]=(o*L-a*z+c*E)*N,t[9]=(n*z-e*L-r*E)*N,t[10]=(g*b-x*_+u*y)*N,t[11]=(d*_-h*b-f*y)*N,t[12]=(a*C-o*P-l*E)*N,t[13]=(e*P-n*C+s*E)*N,t[14]=(x*v-g*S-m*y)*N,t[15]=(h*S-d*v+p*y)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,f=r*h,g=r*d,x=o*h,m=o*d,u=a*d,y=l*c,v=l*h,_=l*d,S=n.x,b=n.y,M=n.z;return s[0]=(1-(x+u))*S,s[1]=(f+_)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(p+u))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+v)*M,s[9]=(m-y)*M,s[10]=(1-(p+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,h=1/a,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Fn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===nr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Fn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===nr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zc.prototype.isMatrix4=!0;var se=Zc,Ns=new w,Jn=new se,_m=new w(0,0,0),Mm=new w(1,1,1),Xi=new w,Ia=new w,En=new w,W0=new se,X0=new We,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return W0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(W0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return X0.setFromEuler(this),this.setFromQuaternion(X0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,q0=new w,Us=new We,wi=new se,Fa=new w,Ur=new w,bm=new w,Em=new We,Y0=new w(1,0,0),Z0=new w(0,1,0),$0=new w(0,0,1),j0={type:"added"},Tm={type:"removed"},Os={type:"childadded",child:null},Ih={type:"childremoved",child:null},Ze=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new w,e=new ei,n=new We,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new re}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Y0,t)}rotateY(t){return this.rotateOnAxis(Z0,t)}rotateZ(t){return this.rotateOnAxis($0,t)}translateOnAxis(t,e){return q0.copy(t).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Y0,t)}translateY(t){return this.translateOnAxis(Z0,t)}translateZ(t){return this.translateOnAxis($0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ur,Fa,this.up):wi.lookAt(Fa,Ur,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(wi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(j0),Os.child=t,this.dispatchEvent(Os),Os.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(j0),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new w(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Fh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Cu(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fh(o,r,t+1/3),this.g=Fh(o,r,t),this.b=Fh(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return me.workingToColorSpace(dn.copy(this),t),Math.round(de(dn.r*255,0,255))*65536+Math.round(de(dn.g*255,0,255))*256+Math.round(de(dn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=on){me.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Da);let n=$r(qi.h,Da.h,e),s=$r(qi.s,Da.s,e),r=$r(qi.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Mt;Mt.NAMES=of;var ro=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ao=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new w,Ai=new w,Dh=new w,Ri=new w,Bs=new w,Hs=new w,J0=new w,Nh=new w,Uh=new w,Oh=new w,Bh=new Ie,Hh=new Ie,kh=new Ie,Pi=class i{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ai.subVectors(n,e),Dh.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ai),l=Kn.dot(Dh),c=Ai.dot(Ai),h=Ai.dot(Dh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bh.setScalar(0),Hh.setScalar(0),kh.setScalar(0),Bh.fromBufferAttribute(t,e),Hh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(Hh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ai.subVectors(t,e),Kn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Kn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),Hs.subVectors(r,n),Nh.subVectors(t,n);let l=Bs.dot(Nh),c=Hs.dot(Nh);if(l<=0&&c<=0)return e.copy(n);Uh.subVectors(t,s);let h=Bs.dot(Uh),d=Hs.dot(Uh);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);Oh.subVectors(t,r);let f=Bs.dot(Oh),g=Hs.dot(Oh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Hs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return J0.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(J0,a);let u=1/(m+x+p);return o=x*u,a=p*u,e.copy(n).addScaledVector(Bs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Ua.subVectors(this.max,Or),ks.subVectors(t.a,Or),Vs.subVectors(t.b,Or),Gs.subVectors(t.c,Or),Yi.subVectors(Vs,ks),Zi.subVectors(Gs,Vs),ps.subVectors(ks,Gs);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return!Vh(e,ks,Vs,Gs,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Vh(e,ks,Vs,Gs,Ua))?!1:(Oa.crossVectors(Yi,Zi),e=[Oa.x,Oa.y,Oa.z],Vh(e,ks,Vs,Gs,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new w,new w,new w,new w,new w,new w,new w,new w],Qn=new w,Na=new gi,ks=new w,Vs=new w,Gs=new w,Yi=new w,Zi=new w,ps=new w,Or=new w,Ua=new w,Oa=new w,ms=new w;function Vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ge=new w,Ba=new yt,Am=0,xe=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Am++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var co=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rm=new gi,Br=new w,Gh=new w,Nn=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Gh)),this.expandByPoint(Br.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zm=0,In=new se,Wh=new Ze,Ws=new w,Tn=new gi,Hr=new gi,nn=new w,oe=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?lo:co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Wh.lookAt(t),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Tn.min,Hr.min),Tn.expandByPoint(nn),nn.addVectors(Tn.max,Hr.max),Tn.expandByPoint(nn)):(Tn.expandByPoint(Hr.min),Tn.expandByPoint(Hr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),nn.add(Ws)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new w,l[C]=new w;let h=new w,d=new w,p=new w,f=new yt,g=new yt,x=new yt,m=new w,u=new w;function y(C,z,P){c[C]=c[z]=c[P]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,z),p.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,z),x.fromBufferAttribute(r,P),d.sub(h),p.sub(h),g.sub(f),x.sub(f);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(L),u.copy(p).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(L),a[C].add(m),a[z].add(m),a[P].add(m),l[C].add(u),l[z].add(u),l[P].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,z=v.length;C<z;++C){let P=v[C],L=P.start,D=P.count;for(let A=L,N=L+D;A<N;A+=3)y(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new w,S=new w,b=new w,M=new w;function E(C){b.fromBufferAttribute(s,C),M.copy(b);let z=a[C];_.copy(z),_.sub(b.multiplyScalar(b.dot(z))).normalize(),S.crossVectors(M,z);let L=S.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,z=n.count;C<z;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,d=new w;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let u=0;u<h;u++)p[g++]=c[f++]}return new xe(p,h,d)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=K0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=K0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function K0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new w,ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.data.array)}},Xh=new w,Cm=new w,Pm=new re,ti=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xh.subVectors(n,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pm.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lm=0,Un=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ni,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=gu,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,kr=new w,qs=new w,Ys=new w,Zs=new yt,Vr=new yt,af=new se,Ha=new w,Gr=new w,ka=new w,Q0=new yt,qh=new yt,td=new yt,Fi=class extends Ze{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ho(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new ar(n,3,0,!1)),Xs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(Ha.set(-.5,-.5,0),Ys,o,qs,s,r),Va(Gr.set(.5,-.5,0),Ys,o,qs,s,r),Va(ka.set(.5,.5,0),Ys,o,qs,s,r),Q0.set(0,0),qh.set(1,0),td.set(1,1);let a=t.ray.intersectTriangle(Ha,Gr,ka,!1,kr);if(a===null&&(Va(Gr.set(-.5,.5,0),Ys,o,qs,s,r),qh.set(0,1),a=t.ray.intersectTriangle(Ha,ka,Gr,!1,kr),a===null))return;let l=t.ray.origin.distanceTo(kr);l<t.near||l>t.far||e.push({distance:l,point:kr.clone(),uv:Pi.getInterpolation(kr,Ha,Gr,ka,Q0,qh,td,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Va(i,t,e,n,s,r){Zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*Zs.x-s*Zs.y,Vr.y=s*Zs.x+r*Zs.y):Vr.copy(Zs),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(af)}var Ci=new w,Yh=new w,Ga=new w,Wa=new w,cr=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yh.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ga),a=Wa.dot(this.direction),l=-Wa.dot(Ga),c=Wa.lengthSq(),h=Math.abs(1-o*o),d,p,f,g;if(h>0)if(d=o*l-a,p=o*a-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let x=1/h;d*=x,p*=x,f=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yh).addScaledVector(Ga,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,p=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,u=n.x-o.x,y=n.y-o.y,v=n.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h),M,E,C,z,P,L,D,A,N,W,H,J;if(_>=S&&_>=b?(C=l,L=d,N=g,J=u,l>=0?(M=c,E=h,z=p,P=f,D=x,A=m,W=y,H=v):(M=h,E=c,z=f,P=p,D=m,A=x,W=v,H=y)):S>=b?(C=c,L=p,N=x,J=y,c>=0?(M=h,E=l,z=f,P=d,D=m,A=g,W=v,H=u):(M=l,E=h,z=d,P=f,D=g,A=m,W=u,H=v)):(C=h,L=f,N=m,J=v,h>=0?(M=l,E=c,z=d,P=p,D=g,A=x,W=u,H=y):(M=c,E=l,z=p,P=d,D=x,A=g,W=y,H=u)),C===0)return null;let V=M/C,et=E/C,st=1/C,vt=z-V*L,K=P-et*L,O=D-V*N,q=A-et*N,ot=W-V*J,X=H-et*J,k=ot*q-X*O,Y=vt*X-K*ot,ht=O*K-q*vt;if(s){if(k<0||Y<0||ht<0)return null}else if((k<0||Y<0||ht<0)&&(k>0||Y>0||ht>0))return null;let it=k+Y+ht;if(it===0)return null;let _t=st*(k*L+Y*N+ht*J);return(it>0?_t<0:_t>0)?null:this.at(_t/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new se,gs=new cr,Xa=new Nn,nd=new w,qa=new w,Ya=new w,Za=new w,Zh=new w,$a=new w,id=new w,ja=new w,ne=class extends Ze{constructor(t=new oe,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Zh.fromBufferAttribute(d,t),o?$a.addScaledVector(Zh,h):$a.addScaledVector(Zh.sub(e),h))}e.add($a)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Xa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Xa,nd)===null||gs.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(ed.copy(r).invert(),gs.copy(t.ray).applyMatrix4(ed),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],u=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=v;_<S;_+=3){let b=a.getX(_),M=a.getX(_+1),E=a.getX(_+2);s=Ja(this,u,t,n,c,h,d,b,M,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,u=x;m<u;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Ja(this,o,t,n,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],u=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=v;_<S;_+=3){let b=_,M=_+1,E=_+2;s=Ja(this,u,t,n,c,h,d,b,M,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,u=x;m<u;m+=3){let y=m,v=m+1,_=m+2;s=Ja(this,o,t,n,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Im(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;ja.copy(a),ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:i}}function Ja(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qa),i.getVertexPosition(l,Ya),i.getVertexPosition(c,Za);let h=Im(i,t,e,n,qa,Ya,Za,id);if(h){let d=new w;Pi.getBarycoord(id,qa,Ya,Za,d),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,d,new yt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,d,new yt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new w,materialIndex:0};Pi.getNormal(qa,Ya,Za,p.normal),h.face=p,h.barycoord=d}return h}var ni=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ke,h=ke,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new se,sd=new se,Ka=[],rd=new gi,Fm=new se,Wr=new ne,Xr=new Nn,Di=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),rd.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Xr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),sd.multiplyMatrices(n,$s),Wr.matrixWorld=sd,Wr.raycast(t,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,e.push(l)}Ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,nl,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new Nn,Dm=new yt(.5,.5),Qa=new w,ji=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],f=r[7],g=r[8],x=r[9],m=r[10],u=r[11],y=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,u-g,S-y).normalize(),s[1].setComponents(c+o,f+h,u+g,S+y).normalize(),s[2].setComponents(c+a,f+d,u+x,S+v).normalize(),s[3].setComponents(c-a,f-d,u-x,S-v).normalize(),n)s[4].setComponents(l,p,m,_).normalize(),s[5].setComponents(c-l,f-p,u-m,S-_).normalize();else if(s[4].setComponents(c-l,f-p,u-m,S-_).normalize(),e===Fn)s[5].setComponents(c+l,f+p,u+m,S+_).normalize();else if(e===nr)s[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Dm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new se,bc=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vs=class extends Un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ec=new w,Tc=new w,ad=new se,qr=new cr,tc=new Nn,$h=new w,cd=new w,wc=class extends Ze{constructor(t=new oe,e=new vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ec.fromBufferAttribute(e,s-1),Tc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ec.distanceTo(Tc);t.setAttribute("lineDistance",new Bt(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;ad.copy(s).invert(),qr.copy(t.ray).applyMatrix4(ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let u=h.getX(x),y=h.getX(x+1),v=ec(this,t,qr,l,u,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),u=ec(this,t,qr,l,x,m,g-1);u&&e.push(u)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let u=ec(this,t,qr,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){let x=ec(this,t,qr,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ec(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ec.fromBufferAttribute(a,s),Tc.fromBufferAttribute(a,r),e.distanceSqToSegment(Ec,Tc,$h,cd)>n)return;$h.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($h);if(!(c<t.near||c>t.far))return{distance:c,point:cd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ld=new w,hd=new w,hr=class extends wc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ld.distanceTo(hd);t.setAttribute("lineDistance",new Bt(n,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new se,su=new cr,nc=new Nn,ic=new w,uo=class extends Ze{constructor(t=new oe,e=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,t.ray.intersectsSphere(nc)===!1)return;ud.copy(s).invert(),su.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,x=f;g<x;g++){let m=c.getX(g);ic.fromBufferAttribute(d,m),dd(ic,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=p,x=f;g<x;g++)ic.fromBufferAttribute(d,g),dd(ic,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dd(i,t,e,n,s,r,o){let a=su.distanceSqToPoint(i);if(a<e){let l=new w;su.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends Mn{constructor(t=[],e=As,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},po=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Mn{constructor(t,e,n=ai,s,r,o,a=ke,l=ke,c,h=Ii,d=1){if(h!==Ii&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends ii{constructor(t,e=ai,n=As,s,r,o=ke,a=ke,l,c=Ii){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(d,2));function g(x,m,u,y,v,_,S,b,M,E,C){let z=_/M,P=S/E,L=_/2,D=S/2,A=b/2,N=M+1,W=E+1,H=0,J=0,V=new w;for(let et=0;et<W;et++){let st=et*P-D;for(let vt=0;vt<N;vt++){let K=vt*z-L;V[x]=K*y,V[m]=st*v,V[u]=A,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[u]=b>0?1:-1,h.push(V.x,V.y,V.z),d.push(vt/M),d.push(1-et/E),H+=1}}for(let et=0;et<E;et++)for(let st=0;st<M;st++){let vt=p+st+N*et,K=p+st+N*(et+1),O=p+(st+1)+N*(et+1),q=p+(st+1)+N*et;l.push(vt,K,q),l.push(K,O,q),J+=6}a.addGroup(f,J,C),f+=J,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yo=class i extends oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,p=e,f=2*d+p,g=n*2+r,x=s+1,m=new w,u=new w;for(let y=0;y<=g;y++){let v=0,_=0,S=0,b=0;if(y<=n){let C=y/n,z=C*Math.PI/2;_=-h-t*Math.cos(z),S=t*Math.sin(z),b=-t*Math.cos(z),v=C*d}else if(y<=n+r){let C=(y-n)/r;_=-h+C*e,S=t,b=0,v=d+C*p}else{let C=(y-n-r)/n,z=C*Math.PI/2;_=h+t*Math.sin(z),S=t*Math.cos(z),b=t*Math.sin(z),v=d+p+C*d}let M=Math.max(0,Math.min(1,v/f)),E=0;y===0?E=.5/s:y===g&&(E=-.5/s);for(let C=0;C<=s;C++){let z=C/s,P=z*Math.PI*2,L=Math.sin(P),D=Math.cos(P);u.x=-S*D,u.y=_,u.z=S*L,a.push(u.x,u.y,u.z),m.set(-S*D,b,S*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(z+E,M)}if(y>0){let C=(y-1)*x;for(let z=0;z<s;z++){let P=C+z,L=C+z+1,D=y*x+z,A=y*x+z+1;o.push(P,L,D),o.push(L,A,D)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_s=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new w,h=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qe=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],f=[],g=0,x=[],m=n/2,u=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(f,2));function y(){let _=new w,S=new w,b=0,M=(e-t)/n;for(let E=0;E<=r;E++){let C=[],z=E/r,P=z*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,A=D*l+a,N=Math.sin(A),W=Math.cos(A);S.x=P*N,S.y=-z*n+m,S.z=P*W,d.push(S.x,S.y,S.z),_.set(N,M,W).normalize(),p.push(_.x,_.y,_.z),f.push(D,1-z),C.push(g++)}x.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let z=x[C][E],P=x[C+1][E],L=x[C+1][E+1],D=x[C][E+1];(t>0||C!==0)&&(h.push(z,P,D),b+=3),(e>0||C!==r-1)&&(h.push(P,L,D),b+=3)}c.addGroup(u,b,0),u+=b}function v(_){let S=g,b=new yt,M=new w,E=0,C=_===!0?t:e,z=_===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*z,0),p.push(0,z,0),f.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let A=L/s*l+a,N=Math.cos(A),W=Math.sin(A);M.x=C*W,M.y=m*z,M.z=C*N,d.push(M.x,M.y,M.z),p.push(0,z,0),b.x=N*.5+.5,b.y=W*.5*z+.5,f.push(b.x,b.y),g++}for(let L=0;L<s;L++){let D=S+L,A=P+L;_===!0?h.push(A,A+1,D):h.push(A+1,A,D),E+=3}c.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class i extends qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ac=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new w,_=new w,S=new w;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],_),f(e[b+2],S),l(v,_,S,y)}function l(y,v,_,S){let b=S+1,M=[];for(let E=0;E<=b;E++){M[E]=[];let C=y.clone().lerp(_,E/b),z=v.clone().lerp(_,E/b),P=b-E;for(let L=0;L<=P;L++)L===0&&E===b?M[E][L]=C:M[E][L]=C.clone().lerp(z,L/P)}for(let E=0;E<b;E++)for(let C=0;C<2*(b-E)-1;C++){let z=Math.floor(C/2);C%2===0?(p(M[E][z+1]),p(M[E+1][z]),p(M[E][z])):(p(M[E][z+1]),p(M[E+1][z+1]),p(M[E+1][z]))}}function c(y){let v=new w;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new w;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,S=u(y)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],S=o[y+4],b=Math.max(v,_,S),M=Math.min(v,_,S);b>.9&&M<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new w,v=new w,_=new w,S=new w,b=new yt,M=new yt,E=new yt;for(let C=0,z=0;C<r.length;C+=9,z+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),b.set(o[z+0],o[z+1]),M.set(o[z+2],o[z+3]),E.set(o[z+4],o[z+5]),S.copy(y).add(v).add(_).divideScalar(3);let P=m(S);x(b,z+0,y,P),x(M,z+2,v,P),x(E,z+4,_,P)}}function x(y,v,_,S){S<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new w,s=[],r=[],o=[],a=new w,l=new se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fd=new w,pd=new w,jh=new Fu,Jh=new Fu,Kh=new Fu,zc=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),c=pd);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jh.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,g,x,m),Jh.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,g,x,m),Kh.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Jh.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Kh.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(jh.calc(l),Jh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Nm(i,t){let e=1-i;return e*e*t}function Um(i,t){return 2*(1-i)*i*t}function Om(i,t){return i*i*t}function jr(i,t,e,n){return Nm(i,t)+Um(i,e)+Om(i,n)}function Bm(i,t){let e=1-i;return e*e*e*t}function Hm(i,t){let e=1-i;return 3*e*e*i*t}function km(i,t){return 3*(1-i)*i*i*t}function Vm(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return Bm(i,t)+Hm(i,e)+km(i,n)+Vm(i,s)}var vo=class extends wn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends wn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends wn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends wn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends wn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends wn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(md(a,l.x,c.x,h.x,d.x),md(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},gd=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:zc,CubicBezierCurve:vo,CubicBezierCurve3:Cc,EllipseCurve:dr,LineCurve:_o,LineCurve3:Pc,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:Lc,SplineCurve:So}),Ic=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bo=class extends Ic{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _o(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Mo(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new vo(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new dr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fr=class extends bo{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bo().fromJSON(s))}return this}};function Gm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let p=e;p<s;p+=e){let f=i[p],g=i[p+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Eo(r,o,e,a,l,c,0),o}function cf(i,t,e,n,s){let r;if(s===rg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=yd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=yd(o/n|0,i[o],i[o+1],r);return r&&pr(r,r.next)&&(wo(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Qm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xm(i,n,s,r):Wm(i)){t.push(l.i,i.i,c.i),wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qm(Ms(i),t),Eo(i,t,e,n,s,r,2)):o===2&&Ym(i,t,e,n,s,r):Eo(Ms(i),t,e,n,s,r,1);break}}}function Wm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=d&&g.y<=f&&Yr(s,a,r,l,o,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,f=Math.min(a,l,c),g=Math.min(h,d,p),x=Math.max(a,l,c),m=Math.max(h,d,p),u=ru(f,g,t,e,n),y=ru(x,m,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=u&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yr(a,h,l,d,c,p,v.x,v.y)&&Oe(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Yr(a,h,l,d,c,p,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=u;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yr(a,h,l,d,c,p,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Yr(a,h,l,d,c,p,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function qm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&hf(n,e,e.next,s)&&To(n,s)&&To(s,n)&&(t.push(n.i,e.i,s.i),wo(e),wo(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function Ym(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let l=uf(o,a);o=Ms(o,o.next),l=Ms(l,l.next),Eo(o,t,e,n,s,r,0),Eo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort($m);for(let r=0;r<s.length;r++)e=jm(s[r],e);return e}function $m(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jm(i,t){let e=Jm(i,t);if(!e)return t;let n=uf(e,i);return Ms(n,n.next),Ms(e,e.next)}function Jm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);To(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Km(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Km(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Qm(i,t,e,n){let s=i;do s.z===0&&(s.z=ru(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ru(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lf(i,t,e,n,s,r,o,a)}function ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ig(i,t)&&(To(i,t)&&To(t,i)&&sg(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||pr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function hf(i,t,e,n){let s=rc(Oe(i,t,e)),r=rc(Oe(i,t,n)),o=rc(Oe(e,n,i)),a=rc(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&sc(i,e,t)||r===0&&sc(i,n,t)||o===0&&sc(e,i,n)||a===0&&sc(e,t,n))}function sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rc(i){return i>0?1:i<0?-1:0}function ig(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function To(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uf(i,t){let e=ou(i.i,i.x,i.y),n=ou(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yd(i,t,e,n){let s=ou(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ou(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var au=class{static triangulate(t,e,n=2){return Gm(t,e,n)}},tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xd(t),vd(n,t);let o=t.length;e.forEach(xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vd(n,e[l]);let a=au.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var si=class i extends Ac{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ao=class i extends oe{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new w,p=new yt,f=new w,g=new w,x=new w,m=0,u=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,u=t[y+1].y-t[y].y,f.x=u*1,f.y=-m,f.z=u*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,u=t[y+1].y-t[y].y,f.x=u*1,f.y=-m,f.z=u*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let v=n+y*h*s,_=Math.sin(v),S=Math.cos(v);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*S,o.push(d.x,d.y,d.z),p.x=y/e,p.y=b/(t.length-1),a.push(p.x,p.y);let M=l[3*b+0]*_,E=l[3*b+1],C=l[3*b+0]*S;c.push(M,E,C)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,S=_,b=_+t.length,M=_+t.length+1,E=_+1;r.push(S,b,E),r.push(M,E,b)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fe=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,f=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let y=u*p-o;for(let v=0;v<c;v++){let _=v*d-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let v=y+c*u,_=y+c*(u+1),S=y+1+c*(u+1),b=y+1+c*u;f.push(v,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ro=class i extends oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/s,f=new w,g=new yt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*o;f.x=d*Math.cos(u),f.y=d*Math.sin(u),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=p}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let y=u+m,v=y,_=y+n+1,S=y+n+2,b=y+1;a.push(v,_,b),a.push(_,S,b)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zo=class i extends oe{constructor(t=new fr([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function c(h){let d=s.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;tr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,u=g.length;m<u;m++){let y=g[m];tr.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=tr.triangulateShape(f,g);for(let m=0,u=g.length;m<u;m++){let y=g[m];f=f.concat(y)}for(let m=0,u=f.length;m<u;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,u=x.length;m<u;m++){let y=x[m],v=y[0]+d,_=y[1]+d,S=y[2]+d;n.push(v,_,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return og(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function og(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ri=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new w,p=new w,f=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let y=[],v=u/n,_=o+v*a,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S),M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let C=E/e,z=s+C*r;d.x=-b*Math.cos(z),d.y=S,d.z=b*Math.sin(z),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(C+M,1-v),y.push(c++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let v=h[u][y+1],_=h[u][y],S=h[u+1][y],b=h[u+1][y+1];(u!==0||o>0)&&f.push(v,_,b),(u!==n-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new w,f=new w,g=new w;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let u=0;u<=s;u++){let y=u/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),d.push(u/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let u=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(u,y,_),l.push(y,v,_)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_d(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function _d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Vn={clone:Rs,merge:mn},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mr=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Po=class extends Un{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Fc=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=t,a=2*e-n;break;case iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=t,l=2*n-e;break;case iu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-p*m+2*p*x-p*g,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let S=0;S!==a;++S)r[S]=u*o[h+S]+y*o[c+S]+v*o[l+S]+_*o[d+S];return r}},Uc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},Oc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bc=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let p=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],u=f*p+g*2,y=d[u],v=d[u+1],_=t*p+g*2,S=h[_],b=h[_+1],M=ug(n,e,y,S,s);r[g]=df(M,x,v,b,m)}return r}};function df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ug(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=df(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oc(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case vc:e=this.InterpolantFactoryMethodLinear;break;case lc:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oc(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oc(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&em(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=vc;var Ki=class extends An{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="color";var kc=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};kc.prototype.ValueTypeName="number";var Vc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends An{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fo=class extends Io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qh=new se,bd=new w,Ed=new w,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(bd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ac=new w,cc=new We,fi=new w,Do=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ac,cc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,cc,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ac,cc,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,cc,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new w,Td=new yt,wd=new yt,vn=class extends Do{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Td,wd),e.subVectors(wd,Td)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ss=class extends Do{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cu=class extends qc{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,Ks=1,ts=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new vn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new vn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new vn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new vn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new vn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yc=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},bs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=dg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dg(){this._document.hidden===!1&&this.reset()}var Nu="\\[\\]\\.:\\/",fg=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",pg="[^"+Nu.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),gg=/(WCOD+)?/.source.replace("WCOD",pg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),vg=new RegExp("^"+mg+gg+yg+xg+"$"),_g=["material","materials","bones","map"],lu=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=lu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r2=new Float32Array(1);var Gu=class Gu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var hu=Gu;function Ou(i,t,e,n){let s=Mg(n);switch(e){case bu:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case jo:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jo:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mg(i){switch(i){case pn:case vu:return{byteLength:1,components:1};case xr:case _u:case je:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case ai:case Qc:case kn:return{byteLength:4,components:1};case Mu:case Su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Df(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){let g=d[p],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,p1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b1=`PhysicalMaterial material;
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
#endif`,E1=`uniform sampler2D dfgLUT;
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
}`,T1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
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
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ay=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Iy=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,By=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,Vy=`#define LAMBERT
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,Yy=`#define NORMAL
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
}`,Zy=`#define PHONG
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
}`,$y=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,Qy=`#define TOON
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
}`,tx=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:zg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Ig,aomap_pars_fragment:Fg,batching_pars_vertex:Dg,batching_vertex:Ng,begin_vertex:Ug,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:Hg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:$g,common:jg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:t1,emissivemap_pars_fragment:e1,colorspace_fragment:n1,colorspace_pars_fragment:i1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:x1,envmap_vertex:c1,fog_vertex:l1,fog_pars_vertex:h1,fog_fragment:u1,fog_pars_fragment:d1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:p1,lights_lambert_fragment:m1,lights_lambert_pars_fragment:g1,lights_pars_begin:y1,lights_toon_fragment:v1,lights_toon_pars_fragment:_1,lights_phong_fragment:M1,lights_phong_pars_fragment:S1,lights_physical_fragment:b1,lights_physical_pars_fragment:E1,lights_fragment_begin:T1,lights_fragment_maps:w1,lights_fragment_end:A1,lightprobes_pars_fragment:R1,logdepthbuf_fragment:z1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:P1,logdepthbuf_vertex:L1,map_fragment:I1,map_pars_fragment:F1,map_particle_fragment:D1,map_particle_pars_fragment:N1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:O1,morphinstance_vertex:B1,morphcolor_vertex:H1,morphnormal_vertex:k1,morphtarget_pars_vertex:V1,morphtarget_vertex:G1,normal_fragment_begin:W1,normal_fragment_maps:X1,normal_pars_fragment:q1,normal_pars_vertex:Y1,normal_vertex:Z1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:J1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:Q1,opaque_fragment:ty,packing:ey,premultiplied_alpha_fragment:ny,project_vertex:iy,dithering_fragment:sy,dithering_pars_fragment:ry,roughnessmap_fragment:oy,roughnessmap_pars_fragment:ay,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:ly,shadowmap_vertex:hy,shadowmask_pars_fragment:uy,skinbase_vertex:dy,skinning_pars_vertex:fy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:yy,tonemapping_fragment:xy,tonemapping_pars_fragment:vy,transmission_fragment:_y,transmission_pars_fragment:My,uv_pars_fragment:Sy,uv_pars_vertex:by,uv_vertex:Ey,worldpos_vertex:Ty,background_vert:wy,background_frag:Ay,backgroundCube_vert:Ry,backgroundCube_frag:zy,cube_vert:Cy,cube_frag:Py,depth_vert:Ly,depth_frag:Iy,distance_vert:Fy,distance_frag:Dy,equirect_vert:Ny,equirect_frag:Uy,linedashed_vert:Oy,linedashed_frag:By,meshbasic_vert:Hy,meshbasic_frag:ky,meshlambert_vert:Vy,meshlambert_frag:Gy,meshmatcap_vert:Wy,meshmatcap_frag:Xy,meshnormal_vert:qy,meshnormal_frag:Yy,meshphong_vert:Zy,meshphong_frag:$y,meshphysical_vert:jy,meshphysical_frag:Jy,meshtoon_vert:Ky,meshtoon_frag:Qy,points_vert:tx,points_frag:ex,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Vt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},vi={basic:{uniforms:mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:mn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:mn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:mn([Vt.points,Vt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:mn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:mn([Vt.common,Vt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:mn([Vt.sprite,Vt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:mn([Vt.common,Vt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:mn([Vt.lights,Vt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};vi.physical={uniforms:mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Ol={r:0,b:0,g:0},ox=new se,Nf=new re;Nf.set(-1,0,0,0,1,0,0,0,1);function ax(i,t,e,n,s,r){let o=new Mt(0),a=s===!0?0:1,l,c,h=null,d=0,p=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let _=y.backgroundBlurriness>0;v=t.get(v,_)}return v}function g(y){let v=!1,_=f(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let _=f(v);_&&_.isCubeTexture?(c===void 0&&(c=new ne(new fn(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Rs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=me.getTransfer(_.colorSpace)!==be,(h!==_||d!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ne(new Fe(2,2),new Be({name:"BackgroundMaterial",uniforms:Rs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(Ol,Du(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,v,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:x,dispose:u}}function cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(P,L,D,A,N){let W=!1,H=d(P,A,D,L);r!==H&&(r=H,c(r.object)),W=f(P,A,D,N),W&&g(P,A,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(P,L,D,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,L,D,A){let N=A.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let H=P.isInstancedMesh===!0?P.id:0,J=W[H];J===void 0&&(J={},W[H]=J);let V=J[D.id];V===void 0&&(V={},J[D.id]=V);let et=V[N];return et===void 0&&(et=p(l()),V[N]=et),et}function p(P){let L=[],D=[],A=[];for(let N=0;N<e;N++)L[N]=0,D[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:A,object:P,attributes:{},index:null}}function f(P,L,D,A){let N=r.attributes,W=L.attributes,H=0,J=D.getAttributes();for(let V in J)if(J[V].location>=0){let st=N[V],vt=W[V];if(vt===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(vt=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(vt=P.instanceColor)),st===void 0||st.attribute!==vt||vt&&st.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==A}function g(P,L,D,A){let N={},W=L.attributes,H=0,J=D.getAttributes();for(let V in J)if(J[V].location>=0){let st=W[V];st===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let vt={};vt.attribute=st,st&&st.data&&(vt.data=st.data),N[V]=vt,H++}r.attributes=N,r.attributesNum=H,r.index=A}function x(){let P=r.newAttributes;for(let L=0,D=P.length;L<D;L++)P[L]=0}function m(P){u(P,0)}function u(P,L){let D=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;D[P]=1,A[P]===0&&(i.enableVertexAttribArray(P),A[P]=1),N[P]!==L&&(i.vertexAttribDivisor(P,L),N[P]=L)}function y(){let P=r.newAttributes,L=r.enabledAttributes;for(let D=0,A=L.length;D<A;D++)L[D]!==P[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function v(P,L,D,A,N,W,H){H===!0?i.vertexAttribIPointer(P,L,D,N,W):i.vertexAttribPointer(P,L,D,A,N,W)}function _(P,L,D,A){x();let N=A.attributes,W=D.getAttributes(),H=L.defaultAttributeValues;for(let J in W){let V=W[J];if(V.location>=0){let et=N[J];if(et===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),et!==void 0){let st=et.normalized,vt=et.itemSize,K=t.get(et);if(K===void 0)continue;let O=K.buffer,q=K.type,ot=K.bytesPerElement,X=q===i.INT||q===i.UNSIGNED_INT||et.gpuType===Qc;if(et.isInterleavedBufferAttribute){let k=et.data,Y=k.isInterleavedBuffer===!0?k.stride:k.itemSize,ht=et.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)u(V.location+it,k.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let it=0;it<V.locationSize;it++)m(V.location+it);i.bindBuffer(i.ARRAY_BUFFER,O);for(let it=0;it<V.locationSize;it++)v(V.location+it,vt/V.locationSize,q,st,Y*ot,(ht+vt/V.locationSize*it)*ot,X)}else{if(et.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)u(V.location+k,et.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let k=0;k<V.locationSize;k++)m(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,O);for(let k=0;k<V.locationSize;k++)v(V.location+k,vt/V.locationSize,q,st,vt*ot,vt/V.locationSize*k*ot,X)}}else if(H!==void 0){let st=H[J];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(V.location,st);break;case 3:i.vertexAttrib3fv(V.location,st);break;case 4:i.vertexAttrib4fv(V.location,st);break;default:i.vertexAttrib1fv(V.location,st)}}}}y()}function S(){C();for(let P in n){let L=n[P];for(let D in L){let A=L[D];for(let N in A){let W=A[N];for(let H in W)h(W[H].object),delete W[H];delete A[N]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let D in L){let A=L[D];for(let N in A){let W=A[N];for(let H in W)h(W[H].object),delete W[H];delete A[N]}}delete n[P.id]}function M(P){for(let L in n){let D=n[L];for(let A in D){let N=D[A];if(N[P.id]===void 0)continue;let W=N[P.id];for(let H in W)h(W[H].object),delete W[H];delete N[P.id]}}}function E(P){for(let L in n){let D=n[L],A=P.isInstancedMesh===!0?P.id:0,N=D[A];if(N!==void 0){for(let W in N){let H=N[W];for(let J in H)h(H[J].object),delete H[J];delete N[W]}delete D[A],Object.keys(D).length===0&&delete n[L]}}}function C(){z(),o=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:z,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function lx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Sn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==pn&&M!==kn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:b}}function ux(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,_=u.clippingState||null;l.value=_,_=h(g,p,v,f);for(let S=0;S!==v;++S)_[S]=e[S];u.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let u=f+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var zs=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:sn});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=_n),new ts(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pf=256,dx=3,fx=20,Uf=256,Of=16,px=3,mx=new w,gx=new Mt,_r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new ne(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(gx));let m=new ts(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Pu(t))}_fromTexture(t,e){t.mapping===As||t.mapping===yr?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mf(t,!1,!1),n=Math.log2(t)-dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yx(),this._integrationMaterial=xx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-px)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function mf(i,t,e){return new zs(i,{minFilter:oi,generateMipmaps:t,type:je,colorSpace:Qr,depthBuffer:e})}function na(i,t,e){return new Be({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:$e,blending:sn,depthTest:!1,depthWrite:!1})}function yx(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function xx(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function vx(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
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
	`)}function gf(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _x(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===jc||f===Jc)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let x=new zs(g.height);return x.fromEquirectangularTexture(i,p),t.set(p,x),p.addEventListener("dispose",c),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===jc||f===Jc,x=f===As||f===yr;if(g||x){let m=e.get(p),u=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new _r(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let y=p.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new _r(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,f){return f===jc?p.mapping=As:f===Jc&&(p.mapping=yr),p}function l(p){let f=0,g=6;for(let x=0;x<g;x++)p[x]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Mx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xs("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,u=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?lo:co,_=new v(Math.ceil(y/3)*6,1),S=_.array;if(x!==null){let M=x.array;u=x.version;for(let E=0,C=0;E<y;E+=3){let z=M[E+0],P=M[E+1],L=M[E+2];S[C++]=z,S[C++]=P,S[C++]=P,S[C++]=L,S[C++]=L,S[C++]=z}}else{u=m.version;for(let M=0,E=0;M<y;M+=3){let C=M+0,z=M+1,P=M+2;S[E++]=C,S[E++]=z,S[E++]=z,S[E++]=P,S[E++]=P,S[E++]=C}}_.version=u;let b=r.get(g);b&&t.remove(b),r.set(g,_)}function p(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function bx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,d*o,f),e.update(p,n,f))}function h(d,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=p[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let C=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*d),M=new io(b,_,S,d);M.type=kn,M.needsUpdate=!0;let E=v*4;for(let z=0;z<d;z++){let P=m[z],L=u[z],D=y[z],A=_*S*4*z;for(let N=0;N<P.count;N++){let W=N*E;f===!0&&(s.fromBufferAttribute(P,N),b[A+W+0]=s.x,b[A+W+1]=s.y,b[A+W+2]=s.z,b[A+W+3]=0),g===!0&&(s.fromBufferAttribute(L,N),b[A+W+4]=s.x,b[A+W+5]=s.y,b[A+W+6]=s.z,b[A+W+7]=0),x===!0&&(s.fromBufferAttribute(D,N),b[A+W+8]=s.x,b[A+W+9]=s.y,b[A+W+10]=s.z,b[A+W+11]=D.itemSize===4?s.w:1)}}p={count:d,texture:M,size:new yt(_,S)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function wx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ax={[Bo]:"LINEAR_TONE_MAPPING",[Ho]:"REINHARD_TONE_MAPPING",[ko]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[Wo]:"AGX_TONE_MAPPING",[ws]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function Rx(i,t,e,n,s,r){let o=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new oe;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let d=new mr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ne(h,d),f=new Ss(-1,1,1,-1,0,1),g=null,x=null,m=!1,u,y=null,v=[],_=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let M=0;M<v.length;M++){let E=v[M];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let b=o.width,M=o.height;v.length>0&&a===null&&(a=new Xe(b,M,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(b,M,{type:je,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(C=>C.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ii(b,M),r===!0&&(c.format=ci,c.type=Ui)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let C=0;C<v.length;C++){let z=v[C];z.setSize&&z.setSize(b,M),E&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===Hn&&v.length===0)return!1;if(y=b,b!==null){let M=b.width,E=b.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return _===!1&&S.setRenderTarget(o),u=S.toneMapping,S.toneMapping=Hn,!0},this.hasRenderPass=function(){return _},this.end=function(S,b){S.toneMapping=u,m=!0;let M=o,E=a;for(let C=0;C<v.length;C++){let z=v[C];z.enabled!==!1&&(z.render(S,E,M,b),z.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},me.getTransfer(g)===be&&(d.defines.SRGB_TRANSFER="");let C=Ax[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(y),S.render(p,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Bf=new Mn,Hf=new ii(1,1),kf=new mo(1),Vf=new io,Gf=new Sc,Wf=new fo,xf=[],vf=[],_f=new Float32Array(16),Mf=new Float32Array(9),Sf=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function kl(i,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),Ke(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),Ke(e,n)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),Ke(e,n)}}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=Au,i.needsUpdate=!0),i}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(Hf):r=Bf,e.setTexture2D(t||r,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(kf):r=Wf,e.setTextureCube(t||r,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vf,s)}function Zx(i){switch(i){case 5126:return zx;case 35664:return Cx;case 35665:return Px;case 35666:return Lx;case 35674:return Ix;case 35675:return Fx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return Hx;case 36294:return kx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function $x(i,t){i.uniform1fv(this.addr,t)}function jx(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function Jx(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function Kx(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function Qx(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tv(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ev(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nv(i,t){i.uniform1iv(this.addr,t)}function iv(i,t){i.uniform2iv(this.addr,t)}function sv(i,t){i.uniform3iv(this.addr,t)}function rv(i,t){i.uniform4iv(this.addr,t)}function ov(i,t){i.uniform1uiv(this.addr,t)}function av(i,t){i.uniform2uiv(this.addr,t)}function cv(i,t){i.uniform3uiv(this.addr,t)}function lv(i,t){i.uniform4uiv(this.addr,t)}function hv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vl(Hf):o=Bf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function uv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gf,r[o])}function dv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vl(kf):o=Wf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function fv(i,t,e){let n=this.cache,s=t.length,r=kl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vf,r[o])}function pv(i){switch(i){case 5126:return $x;case 35664:return jx;case 35665:return Jx;case 35666:return Kx;case 35674:return Qx;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function bf(i,t){i.seq.push(t),i.map[t.id]=t}function mv(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bf(e,c===void 0?new qu(a,i,t):new Yu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Zu(a),bf(e,d)),e=d}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);mv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gv=37297,yv=0;function xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tf=new re;function vv(i){me._getMatrix(Tf,me.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xv(i.getShaderSource(t),a)}else return r}function _v(i,t){let e=vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mv={[Bo]:"Linear",[Ho]:"Reinhard",[ko]:"Cineon",[Vo]:"ACESFilmic",[Wo]:"AgX",[ws]:"Neutral",[Go]:"Custom"};function Sv(i,t){let e=Mv[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new w;function bv(){me.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Tv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ea(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(Av,Rv)}function Rv(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(zv,Cv)}function Cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Pv={[Es]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Lv(i){return Pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[yr]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dv={[yu]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[i.combine]||"ENVMAP_BLENDING_NONE"}function Uv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Lv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fv(e),d=Nv(e),p=Ev(e),f=Tv(r),g=s.createProgram(),x,m,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ea).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(x=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?fe.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,_v("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),o=$u(o),o=Af(o,e),o=Rf(o,e),a=$u(a),a=Af(a,e),a=Rf(a,e),o=zf(o),a=zf(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=u+x+o,v=u+m+a,_=Ef(s,s.VERTEX_SHADER,y),S=Ef(s,s.FRAGMENT_SHADER,v);s.attachShader(g,_),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(z){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(S)||"",A=P.trim(),N=L.trim(),W=D.trim(),H=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,S);else{let V=wf(s,_,"vertex"),et=wf(s,S,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+A+`
`+V+`
`+et)}else A!==""?te("WebGLProgram: Program Info Log:",A):(N===""||W==="")&&(J=!1);J&&(z.diagnostics={runnable:H,programLog:A,vertexShader:{log:N,prefix:x},fragmentShader:{log:W,prefix:m}})}s.deleteShader(_),s.deleteShader(S),M=new vr(s,g),E=wv(s,g)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,gv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var Ov=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ju(t),e.set(t,n)),n}},Ju=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function Bv(i){return i===ns||i===jo||i===Jo}function Hv(i,t,e,n,s,r){let o=new so,a=new ju,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,E,C,z,P,L){let D=z.fog,A=P.geometry,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=t.get(M.envMap||N,W),J=p[M.type],V=n.precision;M.precision!==null&&(V=n.getMaxPrecision(M.precision),V!==M.precision&&te("WebGLProgram.getParameters:",M.precision,"not supported, using",V,"instead."));let et=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,st=et!==void 0?et.length:0,vt=0;A.morphAttributes.position!==void 0&&(vt=1),A.morphAttributes.normal!==void 0&&(vt=2),A.morphAttributes.color!==void 0&&(vt=3);let K,O,q,ot;if(J){let kt=vi[J];K=kt.vertexShader,O=kt.fragmentShader}else{K=M.vertexShader,O=M.fragmentShader;let kt=a.getVertexShaderStage(M),Te=a.getFragmentShaderStage(M);a.update(M,kt,Te),q=kt.id,ot=Te.id}let X=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),Y=P.isInstancedMesh===!0,ht=P.isBatchedMesh===!0,it=!!M.map,_t=!!M.matcap,Et=!!H,ft=Et&&H.isPMREMTexture===!0,gt=!!M.aoMap,bt=!!M.lightMap,Ut=!!M.bumpMap&&M.wireframe===!1,St=!!M.normalMap,Lt=!!M.displacementMap,Ht=!!M.emissiveMap,$=!!M.metalnessMap,j=!!M.roughnessMap,tt=M.anisotropy>0,F=M.clearcoat>0,mt=M.diffuseRoughness>0,Tt=M.dispersion>0,At=M.retroreflectivity>0,ct=M.iridescence>0,qt=M.sheen>0,Gt=M.transmission>0,Xt=tt&&!!M.anisotropyMap,I=F&&!!M.clearcoatMap,T=F&&!!M.clearcoatNormalMap,Z=F&&!!M.clearcoatRoughnessMap,xt=mt&&!!M.diffuseRoughnessMap,dt=ct&&!!M.iridescenceMap,zt=ct&&!!M.iridescenceThicknessMap,wt=qt&&!!M.sheenColorMap,at=qt&&!!M.sheenRoughnessMap,ut=!!M.specularMap,Ct=!!M.specularColorMap,B=!!M.specularIntensityMap,pt=Gt&&!!M.transmissionMap,lt=Gt&&!!M.thicknessMap,Ft=!!M.gradientMap,Pt=!!M.alphaMap,It=M.alphaTest>0,Jt=!!M.alphaHash,ue=!!M.extensions,Rt=Hn;M.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let Qt=ft?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,he={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:O,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:ot,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:V,batching:ht,batchingColor:ht&&P._colorsTexture!==null,instancing:Y,instancingColor:Y&&P.instanceColor!==null,instancingMorph:Y&&P.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:it,matcap:_t,envMap:Et,envMapMode:Et&&H.mapping,envMapPMREM:ft,envMapMaxLod:ft?Qt.length-1:null,envMapSize:ft?Qt[0].width:null,aoMap:gt,lightMap:bt,bumpMap:Ut,normalMap:St,displacementMap:Lt,emissiveMap:Ht,normalMapObjectSpace:St&&M.normalMapType===Zd,normalMapTangentSpace:St&&M.normalMapType===Ko,packedNormalMap:St&&M.normalMapType===Ko&&Bv(M.normalMap.format),metalnessMap:$,roughnessMap:j,anisotropy:tt,anisotropyMap:Xt,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:mt,diffuseRoughnessMap:xt,dispersion:Tt,retroreflection:At,iridescence:ct,iridescenceMap:dt,iridescenceThicknessMap:zt,sheen:qt,sheenColorMap:wt,sheenRoughnessMap:at,specularMap:ut,specularColorMap:Ct,specularIntensityMap:B,transmission:Gt,transmissionMap:pt,thicknessMap:lt,gradientMap:Ft,opaque:M.transparent===!1&&M.blending===Ni&&M.alphaToCoverage===!1,alphaMap:Pt,alphaTest:It,alphaHash:Jt,combine:M.combine,mapUv:it&&f(M.map.channel),aoMapUv:gt&&f(M.aoMap.channel),lightMapUv:bt&&f(M.lightMap.channel),bumpMapUv:Ut&&f(M.bumpMap.channel),normalMapUv:St&&f(M.normalMap.channel),displacementMapUv:Lt&&f(M.displacementMap.channel),emissiveMapUv:Ht&&f(M.emissiveMap.channel),metalnessMapUv:$&&f(M.metalnessMap.channel),roughnessMapUv:j&&f(M.roughnessMap.channel),anisotropyMapUv:Xt&&f(M.anisotropyMap.channel),clearcoatMapUv:I&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(M.sheenRoughnessMap.channel),specularMapUv:ut&&f(M.specularMap.channel),specularColorMapUv:Ct&&f(M.specularColorMap.channel),specularIntensityMapUv:B&&f(M.specularIntensityMap.channel),transmissionMapUv:pt&&f(M.transmissionMap.channel),thicknessMapUv:lt&&f(M.thicknessMap.channel),alphaMapUv:Pt&&f(M.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(St||tt),vertexNormals:!!A.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!A.attributes.uv&&(it||Pt),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||A.attributes.normal===void 0&&St===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:vt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===be,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Le,flipSided:M.side===$e,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function x(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(m(E,M),u(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function u(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let E=p[M.type],C;if(E){let z=vi[E];C=Vn.clone(z.uniforms)}else C=M.uniforms;return C}function v(M,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new Uv(i,E,M,s),c.push(C),h.set(E,C)),C}function _(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function kv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,x,m,u){let y=i[t];return y===void 0?(y={id:p.id,object:p,geometry:f,material:g,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:m,group:u},i[t]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=g,y.materialVariant=o(p),y.groupOrder=x,y.renderOrder=p.renderOrder,y.z=m,y.group=u),t++,y}function l(p,f,g,x,m,u,y){y.reversedDepth===!0&&(m=-m);let v=a(p,f,g,x,m,u);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(p,f,g,x,m,u){let y=a(p,f,g,x,m,u);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(p,f){e.length>1&&e.sort(p||Vv),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function d(){for(let p=t,f=i.length;p<f;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lf,i.set(n,[o])):s>=r.length?(o=new Lf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new w,color:new Mt};break;case"SpotLight":e={position:new w,direction:new w,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qv=0;function Yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zv(i){let t=new Wv,e=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);let s=new w,r=new se,o=new se;function a(c){let h=0,d=0,p=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,x=0,m=0,u=0,y=0,v=0,_=0,S=0,b=0,M=0,E=0,C=0,z=0;c.sort(Yv);for(let L=0,D=c.length;L<D;L++){let A=c[L],N=A.color,W=A.intensity,H=A.distance,J=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ns?J=A.shadow.map.texture:J=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=N.r*W,d+=N.g*W,p+=N.b*W;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],W);z++}else if(A.isSunLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let et=A.shadow,st=e.get(A);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=J;let vt=et.getViewportCount();for(let K=0;K<vt;K++)n.sunShadowMatrix[x+K]=et.getMatrix(K),n.sunShadowCascade[x+K]=et._cascadeData[K];x+=vt,g++}n.sun[f]=V,f++}else if(A.isDirectionalLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let et=A.shadow,st=e.get(A);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=A.shadow.matrix,S++}n.directional[m]=V,m++}else if(A.isSpotLight){let V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(N).multiplyScalar(W),V.distance=H,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[y]=V;let et=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,et.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[y]=et.matrix,A.castShadow){let st=e.get(A);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=J,M++}y++}else if(A.isRectAreaLight){let V=t.get(A);V.color.copy(N).multiplyScalar(W),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=V,v++}else if(A.isPointLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let et=A.shadow,st=e.get(A);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,n.pointShadow[u]=st,n.pointShadowMap[u]=J,n.pointShadowMatrix[u]=A.shadow.matrix,b++}n.point[u]=V,u++}else if(A.isHemisphereLight){let V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(W),V.groundColor.copy(A.groundColor).multiplyScalar(W),n.hemi[_]=V,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==u||P.spotLength!==y||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==M||P.numSpotMaps!==E||P.numLightProbes!==z)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=u,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=z,P.sunLength=f,P.directionalLength=m,P.pointLength=u,P.spotLength=y,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=M,P.numSpotMaps=E,P.numLightProbes=z,n.version=qv++)}function l(c,h){let d=0,p=0,f=0,g=0,x=0,m=0,u=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let _=c[y];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(u),d++}else if(_.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),p++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),g++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(u),o.identity(),r.copy(_.matrixWorld),r.premultiply(u),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(u),f++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(u),m++}}}return{setup:a,setupView:l,state:n}}function If(i){let t=new Zv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $v(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`,Kv=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],Qv=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Ff=new se,ta=new w,Xu=new w;function t_(i,t,e){let n=new ji,s=new yt,r=new yt,o=new Ie,a=new Fc,l=new Dc,c={},h=e.maxTextureSize,d={[es]:$e,[$e]:es,[Le]:Le},p=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:jv,fragmentShader:Jv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let u=this.type;this.render=function(b,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===zd&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=i.getRenderTarget(),z=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(sn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=u!==this.type;D&&M.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=b.length;A<N;A++){let W=b[A],H=W.shadow;if(H===void 0){te("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===gr){if(W.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Xe(s.x,s.y,{format:ns,type:je,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new ii(s.x,s.y,kn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ke,H.map.depthTexture.magFilter=ke}else W.isPointLight?(H.map=new zs(s.x),H.map.depthTexture=new mo(s.x,ai)):(H.map=new Xe(s.x,s.y),H.map.depthTexture=new ii(s.x,s.y,ai)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Ii,this.type===Es?(H.map.depthTexture.compareFunction=V?wu:Tu,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ke,H.map.depthTexture.magFilter=ke);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,E);let st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let vt=0;vt<et;vt++){let K=H.getCamera(vt);if(W.isPointLight){let O=H.camera,q=H.matrix,ot=W.distance||O.far;ot!==O.far&&(O.far=ot,O.updateProjectionMatrix()),ta.setFromMatrixPosition(W.matrixWorld),O.position.copy(ta),Xu.copy(O.position),Xu.add(Kv[vt]),O.up.copy(Qv[vt]),O.lookAt(Xu),O.updateMatrixWorld(),q.makeTranslation(-ta.x,-ta.y,-ta.z),Ff.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ff,O.coordinateSystem,O.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(H.map),i.clear());let O=H.getViewport(vt);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),L.viewport(o)}n=H.getFrustum(vt),_(M,E,K,W,st,this.type)}H.isPointLightShadow!==!0&&this.type===gr&&y(H,E),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(C,z,P)};function y(b,M){let E=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xe(s.x,s.y,{format:ns,type:je}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,E,p,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,E,f,x,null)}function v(b,M,E,C){let z=null,P=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)z=P;else if(z=E.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let L=z.uuid,D=M.uuid,A=c[L];A===void 0&&(A={},c[L]=A);let N=A[D];N===void 0&&(N=z.clone(),A[D]=N,M.addEventListener("dispose",S)),z=N}if(z.visible=M.visible,z.wireframe=M.wireframe,C===gr?z.side=M.shadowSide!==null?M.shadowSide:M.side:z.side=M.shadowSide!==null?M.shadowSide:d[M.side],z.alphaMap=M.alphaMap,z.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,z.map=M.map,z.clipShadows=M.clipShadows,z.clippingPlanes=M.clippingPlanes,z.clipIntersection=M.clipIntersection,z.displacementMap=M.displacementMap,z.displacementScale=M.displacementScale,z.displacementBias=M.displacementBias,z.wireframeLinewidth=M.wireframeLinewidth,z.linewidth=M.linewidth,E.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let L=i.properties.get(z);L.light=E}return z}function _(b,M,E,C,z,P){if(b.visible===!1)return;if(b.layers.test(z)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===gr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let A=t.update(b),N=b.material;if(Array.isArray(N)){let W=A.groups;for(let H=0,J=W.length;H<J;H++){let V=W[H],et=N[V.materialIndex];if(et&&et.visible){let st=v(b,et,C,P);b.onBeforeShadow(i,b,M,E,A,st,V),i.renderBufferDirect(E,null,A,st,b,V),b.onAfterShadow(i,b,M,E,A,st,V)}}}else if(N.visible){let W=v(b,N,C,P);b.onBeforeShadow(i,b,M,E,A,W,null),i.renderBufferDirect(E,null,A,W,b,null),b.onAfterShadow(i,b,M,E,A,W,null)}}let D=b.children;for(let A=0,N=D.length;A<N;A++)_(D[A],M,E,C,z,P)}function S(b){b.target.removeEventListener("dispose",S);for(let E in c){let C=c[E],z=b.target.uuid;z in C&&(C[z].dispose(),delete C[z])}}}function e_(i,t){function e(){let B=!1,pt=new Ie,lt=null,Ft=new Ie(0,0,0,0);return{setMask:function(Pt){lt!==Pt&&!B&&(i.colorMask(Pt,Pt,Pt,Pt),lt=Pt)},setLocked:function(Pt){B=Pt},setClear:function(Pt,It,Jt,ue,Rt){Rt===!0&&(Pt*=ue,It*=ue,Jt*=ue),pt.set(Pt,It,Jt,ue),Ft.equals(pt)===!1&&(i.clearColor(Pt,It,Jt,ue),Ft.copy(pt))},reset:function(){B=!1,lt=null,Ft.set(-1,0,0,0)}}}function n(){let B=!1,pt=!1,lt=null,Ft=null,Pt=null;return{setReversed:function(It){if(pt!==It){let Jt=t.get("EXT_clip_control");It?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),pt=It;let ue=Pt;Pt=null,this.setClear(ue)}},getReversed:function(){return pt},setTest:function(It){It?k(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(It){lt!==It&&!B&&(i.depthMask(It),lt=It)},setFunc:function(It){if(pt&&(It=rf[It]),Ft!==It){switch(It){case uc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=It}},setLocked:function(It){B=It},setClear:function(It){Pt!==It&&(Pt=It,pt&&(It=1-It),i.clearDepth(It))},reset:function(){B=!1,lt=null,Ft=null,Pt=null,pt=!1}}}function s(){let B=!1,pt=null,lt=null,Ft=null,Pt=null,It=null,Jt=null,ue=null,Rt=null;return{setTest:function(Qt){B||(Qt?k(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Qt){pt!==Qt&&!B&&(i.stencilMask(Qt),pt=Qt)},setFunc:function(Qt,he,kt){(lt!==Qt||Ft!==he||Pt!==kt)&&(i.stencilFunc(Qt,he,kt),lt=Qt,Ft=he,Pt=kt)},setOp:function(Qt,he,kt){(It!==Qt||Jt!==he||ue!==kt)&&(i.stencilOp(Qt,he,kt),It=Qt,Jt=he,ue=kt)},setLocked:function(Qt){B=Qt},setClear:function(Qt){Rt!==Qt&&(i.clearStencil(Qt),Rt=Qt)},reset:function(){B=!1,pt=null,lt=null,Ft=null,Pt=null,It=null,Jt=null,ue=null,Rt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},p={},f=new WeakMap,g=[],x=null,m=!1,u=null,y=null,v=null,_=null,S=null,b=null,M=null,E=new Mt(0,0,0),C=0,z=!1,P=null,L=null,D=null,A=null,N=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=J>=2);let et=null,st={},vt=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),O=new Ie().fromArray(vt),q=new Ie().fromArray(K);function ot(B,pt,lt,Ft){let Pt=new Uint8Array(4),It=i.createTexture();i.bindTexture(B,It),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<lt;Jt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(pt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return It}let X={};X[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(er),Ut(!1),St(uu),k(i.CULL_FACE),gt(sn);function k(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Y(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ht(B,pt){return p[B]!==pt?(i.bindFramebuffer(B,pt),p[B]=pt,B===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=pt),B===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function it(B,pt){let lt=g,Ft=!1;if(B){lt=f.get(pt),lt===void 0&&(lt=[],f.set(pt,lt));let Pt=B.textures;if(lt.length!==Pt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Jt=Pt.length;It<Jt;It++)lt[It]=i.COLOR_ATTACHMENT0+It;lt.length=Pt.length,Ft=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(lt)}function _t(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Et={[Bn]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};Et[Ld]=i.MIN,Et[Id]=i.MAX;let ft={[Ts]:i.ZERO,[Fd]:i.ONE,[Dd]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Oo]:i.DST_COLOR,[Uo]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[gu]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[kd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(B,pt,lt,Ft,Pt,It,Jt,ue,Rt,Qt){if(B===sn){m===!0&&(Y(i.BLEND),m=!1);return}if(m===!1&&(k(i.BLEND),m=!0),B!==$c){if(B!==u||Qt!==z){if((y!==Bn||S!==Bn)&&(i.blendEquation(i.FUNC_ADD),y=Bn,S=Bn),Qt)switch(B){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",B);break}else switch(B){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",B);break}v=null,_=null,b=null,M=null,E.set(0,0,0),C=0,u=B,z=Qt}return}Pt=Pt||pt,It=It||lt,Jt=Jt||Ft,(pt!==y||Pt!==S)&&(i.blendEquationSeparate(Et[pt],Et[Pt]),y=pt,S=Pt),(lt!==v||Ft!==_||It!==b||Jt!==M)&&(i.blendFuncSeparate(ft[lt],ft[Ft],ft[It],ft[Jt]),v=lt,_=Ft,b=It,M=Jt),(ue.equals(E)===!1||Rt!==C)&&(i.blendColor(ue.r,ue.g,ue.b,Rt),E.copy(ue),C=Rt),u=B,z=!1}function bt(B,pt){B.side===Le?Y(i.CULL_FACE):k(i.CULL_FACE);let lt=B.side===$e;pt&&(lt=!lt),Ut(lt),B.blending===Ni&&B.transparent===!1?gt(sn):gt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ft=B.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(B){P!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),P=B)}function St(B){B!==Ad?(k(i.CULL_FACE),B!==L&&(B===uu?i.cullFace(i.BACK):B===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),L=B}function Lt(B){B!==D&&(H&&i.lineWidth(B),D=B)}function Ht(B,pt,lt){B?(k(i.POLYGON_OFFSET_FILL),(A!==pt||N!==lt)&&(A=pt,N=lt,o.getReversed()&&(pt=-pt,lt=-lt),i.polygonOffset(pt,lt))):Y(i.POLYGON_OFFSET_FILL)}function $(B){B?k(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function j(B){B===void 0&&(B=i.TEXTURE0+W-1),et!==B&&(i.activeTexture(B),et=B)}function tt(B,pt,lt){lt===void 0&&(et===null?lt=i.TEXTURE0+W-1:lt=et);let Ft=st[lt];Ft===void 0&&(Ft={type:void 0,texture:void 0},st[lt]=Ft),(Ft.type!==B||Ft.texture!==pt)&&(et!==lt&&(i.activeTexture(lt),et=lt),i.bindTexture(B,pt||X[B]),Ft.type=B,Ft.texture=pt)}function F(){let B=st[et];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function At(){try{i.texSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function ct(){try{i.texSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function Xt(){try{i.texStorage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function I(){try{i.texStorage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Z(){try{i.texImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function xt(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function dt(B,pt){d[B]!==pt&&(i.pixelStorei(B,pt),d[B]=pt)}function zt(B){O.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),O.copy(B))}function wt(B){q.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),q.copy(B))}function at(B,pt){let lt=c.get(pt);lt===void 0&&(lt=new WeakMap,c.set(pt,lt));let Ft=lt.get(B);Ft===void 0&&(Ft=i.getUniformBlockIndex(pt,B.name),i.uniformBlockBinding(pt,Ft,Ft),lt.set(B,Ft))}function ut(B,pt,lt){let Pt=c.get(pt).get(B);l[Pt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,lt),l[Pt]=lt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,st={},p={},l={},f=new WeakMap,g=[],x=null,m=!1,u=null,y=null,v=null,_=null,S=null,b=null,M=null,E=new Mt(0,0,0),C=0,z=!1,P=null,L=null,D=null,A=null,N=null,O.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:Y,bindFramebuffer:ht,drawBuffers:it,useProgram:_t,setBlending:gt,setMaterial:bt,setFlipSided:Ut,setCullFace:St,setLineWidth:Lt,setPolygonOffset:Ht,setScissorTest:$,activeTexture:j,bindTexture:tt,unbindTexture:F,compressedTexImage2D:mt,compressedTexImage3D:Tt,texImage2D:T,texImage3D:Z,pixelStorei:dt,getParameter:xt,updateUBOMapping:at,uniformBlockBinding:ut,texStorage2D:Xt,texStorage3D:I,texSubImage2D:At,texSubImage3D:ct,compressedTexSubImage2D:qt,compressedTexSubImage3D:Gt,scissor:zt,viewport:wt,reset:Ct}}function n_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,d=new Set,p,f=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,T){return m?new OffscreenCanvas(I,T):eo("canvas")}function y(I,T,Z){let xt=1,dt=Xt(I);if((dt.width>Z||dt.height>Z)&&(xt=Z/Math.max(dt.width,dt.height)),xt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let zt=Math.floor(xt*dt.width),wt=Math.floor(xt*dt.height);p===void 0&&(p=u(zt,wt));let at=T?u(zt,wt):p;return at.width=zt,at.height=wt,at.getContext("2d").drawImage(I,0,0,zt,wt),te("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+zt+"x"+wt+")."),at}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function v(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,T,Z,xt,dt,zt=!1){if(I!==null){if(i[I]!==void 0)return i[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let wt;xt&&(wt=t.get("EXT_texture_norm16"),wt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8),Z===i.UNSIGNED_SHORT&&wt&&(at=wt.R16_EXT),Z===i.SHORT&&wt&&(at=wt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8),Z===i.UNSIGNED_SHORT&&wt&&(at=wt.RG16_EXT),Z===i.SHORT&&wt&&(at=wt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RG8UI),Z===i.UNSIGNED_SHORT&&(at=i.RG16UI),Z===i.UNSIGNED_INT&&(at=i.RG32UI),Z===i.BYTE&&(at=i.RG8I),Z===i.SHORT&&(at=i.RG16I),Z===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Z===i.UNSIGNED_INT&&(at=i.RGB32UI),Z===i.BYTE&&(at=i.RGB8I),Z===i.SHORT&&(at=i.RGB16I),Z===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Z===i.UNSIGNED_INT&&(at=i.RGBA32UI),Z===i.BYTE&&(at=i.RGBA8I),Z===i.SHORT&&(at=i.RGBA16I),Z===i.INT&&(at=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&wt&&(at=wt.RGB16_EXT),Z===i.SHORT&&wt&&(at=wt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),T===i.RGBA){let ut=zt?to:me.getTransfer(dt);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=ut===be?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&wt&&(at=wt.RGBA16_EXT),Z===i.SHORT&&wt&&(at=wt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function M(I,T){let Z;return I?T===null||T===ai||T===Ui?Z=i.DEPTH24_STENCIL8:T===kn?Z=i.DEPTH32F_STENCIL8:T===xr&&(Z=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===Ui?Z=i.DEPTH_COMPONENT24:T===kn?Z=i.DEPTH_COMPONENT32F:T===xr&&(Z=i.DEPTH_COMPONENT16),Z}function E(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==ke&&I.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);n.get(I).__ref=T,g.add(T),x.register(I,T,T)}function z(I){let T=n.get(I).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function P(I){D(I.target)}function L(I){A(I.target)}function D(I){I.removeEventListener("dispose",P),z(I),W(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function A(I){I.removeEventListener("dispose",L),z(I),J(I)}function N(){for(let I of g){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?A(T):D(T))}g.clear(),d.clear()}function W(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Z=I.source,xt=f.get(Z);if(xt){let dt=xt[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&H(I),Object.keys(xt).length===0&&f.delete(Z)}n.remove(I)}function H(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Z=I.source,xt=f.get(Z);delete xt[T.__cacheKey],o.memory.textures--}function J(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&D(Z),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let zt=0;zt<T.__webglFramebuffer[dt].length;zt++)i.deleteFramebuffer(T.__webglFramebuffer[dt][zt]);else i.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[dt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xt=I.textures;for(let dt=0,zt=xt.length;dt<zt;dt++){let wt=n.get(xt[dt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(xt[dt])}n.remove(I)}let V=0;function et(){V=0}function st(){return V}function vt(I){V=I}function K(){let I=V;return I>=s.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function O(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function q(I,T){let Z=n.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let xt=I.image;if(xt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function ot(I,T){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){bt(Z,I,T);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function X(I,T){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){bt(Z,I,T);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function k(I,T){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Ut(Z,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let Y={[Dn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},ht={[ke]:i.NEAREST,[qd]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},it={[jd]:i.NEVER,[Au]:i.ALWAYS,[Jd]:i.LESS,[Tu]:i.LEQUAL,[Kd]:i.EQUAL,[wu]:i.GEQUAL,[Qd]:i.GREATER,[tf]:i.NOTEQUAL};function _t(I,T){if(T.type===kn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===Kc||T.magFilter===Xo||T.magFilter===oi||T.minFilter===_n||T.minFilter===Kc||T.minFilter===Xo||T.minFilter===oi)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ht[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ht[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,it[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==Xo&&T.minFilter!==oi||T.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Et(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),C(T));let xt=T.source,dt=f.get(xt);dt===void 0&&(dt={},f.set(xt,dt));let zt=O(T);if(zt!==I.__cacheKey){dt[zt]===void 0&&(dt[zt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[zt].usedTimes++;let wt=dt[I.__cacheKey];wt!==void 0&&(dt[I.__cacheKey].usedTimes--,wt.usedTimes===0&&H(T)),I.__cacheKey=zt,I.__webglTexture=dt[zt].texture}return Z}function ft(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function gt(I,T,Z,xt){let zt=I.updateRanges;if(zt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,xt,T.data);else{zt.sort((B,pt)=>B.start-pt.start);let wt=0;for(let B=1;B<zt.length;B++){let pt=zt[wt],lt=zt[B],Ft=pt.start+pt.count,Pt=ft(lt.start,T.width,4),It=ft(pt.start,T.width,4);lt.start<=Ft+1&&Pt===It&&ft(lt.start+lt.count-1,T.width,4)===Pt?pt.count=Math.max(pt.count,lt.start+lt.count-pt.start):(++wt,zt[wt]=lt)}zt.length=wt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,pt=zt.length;B<pt;B++){let lt=zt[B],Ft=Math.floor(lt.start/4),Pt=Math.ceil(lt.count/4),It=Ft%T.width,Jt=Math.floor(Ft/T.width),ue=Pt,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,It,Jt,ue,Rt,Z,xt,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function bt(I,T,Z){let xt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xt=i.TEXTURE_3D);let dt=Et(I,T),zt=T.source;e.bindTexture(xt,I.__webglTexture,i.TEXTURE0+Z);let wt=n.get(zt);if(zt.version!==wt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Rt=me.getPrimaries(me.workingColorSpace),Qt=T.colorSpace===Oi?null:me.getPrimaries(T.colorSpace),he=T.colorSpace===Oi||Rt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=y(T.image,!1,s.maxTextureSize);ut=Gt(T,ut);let Ct=r.convert(T.format,T.colorSpace),B=r.convert(T.type),pt=b(T.internalFormat,Ct,B,T.normalized,T.colorSpace,T.isVideoTexture);_t(xt,T);let lt,Ft=T.mipmaps,Pt=T.isVideoTexture!==!0,It=wt.__version===void 0||dt===!0,Jt=zt.dataReady,ue=E(T,ut);if(T.isDepthTexture)pt=M(T.format===ci,T.type),It&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,pt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,pt,ut.width,ut.height,0,Ct,B,null));else if(T.isDataTexture)if(Ft.length>0){Pt&&It&&e.texStorage2D(i.TEXTURE_2D,ue,pt,Ft[0].width,Ft[0].height);for(let Rt=0,Qt=Ft.length;Rt<Qt;Rt++)lt=Ft[Rt],Pt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,lt.width,lt.height,Ct,B,lt.data):e.texImage2D(i.TEXTURE_2D,Rt,pt,lt.width,lt.height,0,Ct,B,lt.data);T.generateMipmaps=!1}else Pt?(It&&e.texStorage2D(i.TEXTURE_2D,ue,pt,ut.width,ut.height),Jt&&gt(T,ut,Ct,B)):e.texImage2D(i.TEXTURE_2D,0,pt,ut.width,ut.height,0,Ct,B,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Pt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,pt,Ft[0].width,Ft[0].height,ut.depth);for(let Rt=0,Qt=Ft.length;Rt<Qt;Rt++)if(lt=Ft[Rt],T.format!==Sn)if(Ct!==null)if(Pt){if(Jt)if(T.layerUpdates.size>0){let he=Ou(lt.width,lt.height,T.format,T.type);for(let kt of T.layerUpdates){let Te=lt.data.subarray(kt*he/lt.data.BYTES_PER_ELEMENT,(kt+1)*he/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,kt,lt.width,lt.height,1,Ct,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,lt.width,lt.height,ut.depth,Ct,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,pt,lt.width,lt.height,ut.depth,0,lt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,lt.width,lt.height,ut.depth,Ct,B,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,pt,lt.width,lt.height,ut.depth,0,Ct,B,lt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Pt&&It&&e.texStorage2D(i.TEXTURE_2D,ue,pt,Ft[0].width,Ft[0].height);for(let Rt=0,Qt=Ft.length;Rt<Qt;Rt++)lt=Ft[Rt],T.format!==Sn?Ct!==null?Pt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,pt,lt.width,lt.height,0,lt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,lt.width,lt.height,Ct,B,lt.data):e.texImage2D(i.TEXTURE_2D,Rt,pt,lt.width,lt.height,0,Ct,B,lt.data)}else if(T.isDataArrayTexture)if(Pt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,pt,ut.width,ut.height,ut.depth),Jt)if(T.layerUpdates.size>0){let Rt=Ou(ut.width,ut.height,T.format,T.type);for(let Qt of T.layerUpdates){let he=ut.data.subarray(Qt*Rt/ut.data.BYTES_PER_ELEMENT,(Qt+1)*Rt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,ut.width,ut.height,1,Ct,B,he)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,B,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,ut.width,ut.height,ut.depth,0,Ct,B,ut.data);else if(T.isData3DTexture)Pt?(It&&e.texStorage3D(i.TEXTURE_3D,ue,pt,ut.width,ut.height,ut.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,B,ut.data)):e.texImage3D(i.TEXTURE_3D,0,pt,ut.width,ut.height,ut.depth,0,Ct,B,ut.data);else if(T.isFramebufferTexture){if(It)if(Pt)e.texStorage2D(i.TEXTURE_2D,ue,pt,ut.width,ut.height);else{let Rt=ut.width,Qt=ut.height;for(let he=0;he<ue;he++)e.texImage2D(i.TEXTURE_2D,he,pt,Rt,Qt,0,Ct,B,null),Rt>>=1,Qt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Rt=i.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),ut.parentNode!==Rt){Rt.appendChild(ut),d.add(T),Rt.onpaint=Qt=>{let he=Qt.changedElements;for(let kt of d)he.includes(kt.image)&&(kt.needsUpdate=!0)},Rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{let he=i.RGBA,kt=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,he,kt,Te,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Pt&&It){let Rt=Xt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,ue,pt,Rt.width,Rt.height)}for(let Rt=0,Qt=Ft.length;Rt<Qt;Rt++)lt=Ft[Rt],Pt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Ct,B,lt):e.texImage2D(i.TEXTURE_2D,Rt,pt,Ct,B,lt);T.generateMipmaps=!1}else if(Pt){if(It){let Rt=Xt(ut);e.texStorage2D(i.TEXTURE_2D,ue,pt,Rt.width,Rt.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,B,ut)}else e.texImage2D(i.TEXTURE_2D,0,pt,Ct,B,ut);v(T)&&T.mipmapsAutoUpdate===!0&&_(xt),wt.__version=zt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ut(I,T,Z){if(T.image.length!==6)return;let xt=Et(I,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let zt=n.get(dt);if(dt.version!==zt.__version||xt===!0){e.activeTexture(i.TEXTURE0+Z);let wt=me.getPrimaries(me.workingColorSpace),at=T.colorSpace===Oi?null:me.getPrimaries(T.colorSpace),ut=T.colorSpace===Oi||wt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let kt=0;kt<6;kt++)!Ct&&!B?pt[kt]=y(T.image[kt],!0,s.maxCubemapSize):pt[kt]=B?T.image[kt].image:T.image[kt],pt[kt]=Gt(T,pt[kt]);let lt=pt[0],Ft=r.convert(T.format,T.colorSpace),Pt=r.convert(T.type),It=b(T.internalFormat,Ft,Pt,T.normalized,T.colorSpace),Jt=T.isVideoTexture!==!0,ue=zt.__version===void 0||xt===!0,Rt=dt.dataReady,Qt=E(T,lt);_t(i.TEXTURE_CUBE_MAP,T);let he;if(T.isDepthTexture){if(It=M(T.format===ci,T.type),ue)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,lt.width,lt.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,It,lt.width,lt.height,0,Ft,Pt,null)}else if(Ct){Jt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,It,lt.width,lt.height);for(let kt=0;kt<6;kt++){he=pt[kt].mipmaps;for(let Te=0;Te<he.length;Te++){let tn=he[Te];T.format!==Sn?Ft!==null?Jt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,0,0,tn.width,tn.height,Ft,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,It,tn.width,tn.height,0,tn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,0,0,tn.width,tn.height,Ft,Pt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te,It,tn.width,tn.height,0,Ft,Pt,tn.data)}}}else{if(he=T.mipmaps,Jt&&ue){he.length>0&&Qt++;let kt=Xt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,It,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(B){Jt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,pt[kt].width,pt[kt].height,Ft,Pt,pt[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,It,pt[kt].width,pt[kt].height,0,Ft,Pt,pt[kt].data);for(let Te=0;Te<he.length;Te++){let Gi=he[Te].image[kt].image;Jt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,0,0,Gi.width,Gi.height,Ft,Pt,Gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,It,Gi.width,Gi.height,0,Ft,Pt,Gi.data)}}else{Jt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,Ft,Pt,pt[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,It,Ft,Pt,pt[kt]);for(let Te=0;Te<he.length;Te++){let tn=he[Te];Jt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,0,0,Ft,Pt,tn.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Te+1,It,Ft,Pt,tn.image[kt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),zt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function St(I,T,Z,xt,dt,zt){let wt=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),ut=b(Z.internalFormat,wt,at,Z.normalized,Z.colorSpace),Ct=n.get(T),B=n.get(Z);if(B.__renderTarget=T,!Ct.__hasExternalTextures){let pt=Math.max(1,T.width>>zt),lt=Math.max(1,T.height>>zt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,zt,ut,pt,lt,T.depth,0,wt,at,null):e.texImage2D(dt,zt,ut,pt,lt,0,wt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,dt,B.__webglTexture,0,At(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,dt,B.__webglTexture,zt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(I,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let xt=T.depthTexture,dt=xt&&xt.isDepthTexture?xt.type:null,zt=M(T.stencilBuffer,dt),wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(T),zt,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(T),zt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,zt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,I)}else{let xt=T.textures;for(let dt=0;dt<xt.length;dt++){let zt=xt[dt],wt=r.convert(zt.format,zt.colorSpace),at=r.convert(zt.type),ut=b(zt.internalFormat,wt,at,zt.normalized,zt.colorSpace);ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(T),ut,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(T),ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(I,T,Z){let xt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(T.depthTexture);dt.__renderTarget=T;let zt=xt?T.depthTexture.image[0]:T.depthTexture.image;(!dt.__webglTexture||zt.width!==T.width||zt.height!==T.height)&&(zt.width=T.width,zt.height=T.height,T.depthTexture.needsUpdate=!0),xt?k(T.depthTexture,0):q(T.depthTexture,0);let wt=dt.__webglTexture,at=At(T),ut=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ct=T.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ii)ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,wt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,wt,0);else if(T.depthTexture.format===ci)ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,wt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(I){let T=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let xt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xt){let dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xt.removeEventListener("dispose",dt)};xt.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=xt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let xt=0;xt<6;xt++)Ht(T.__webglFramebuffer[xt],I,xt);else I.texture.mipmaps.length>0?Ht(T.__webglFramebuffer[0],I,0):Ht(T.__webglFramebuffer,I,0);else if(Z){T.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xt]),T.__webglDepthbuffer[xt]===void 0)T.__webglDepthbuffer[xt]=i.createRenderbuffer(),Lt(T.__webglDepthbuffer[xt],I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=T.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,zt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Lt(T.__webglDepthbuffer,I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,zt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(I,T,Z){let xt=n.get(I);T!==void 0&&St(xt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&$(I)}function tt(I){let T=I.texture,Z=n.get(I),xt=n.get(T);I.addEventListener("dispose",L),C(I);let dt=I.textures,zt=I.isWebGLCubeRenderTarget===!0,wt=dt.length>1;if(wt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=T.version,o.memory.textures++),zt){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let ut=0;ut<T.mipmaps.length;ut++)Z.__webglFramebuffer[at][ut]=i.createFramebuffer()}else Z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)Z.__webglFramebuffer[at]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let at=0,ut=dt.length;at<ut;at++){let Ct=n.get(dt[at]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ct(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<dt.length;at++){let ut=dt[at];Z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let Ct=r.convert(ut.format,ut.colorSpace),B=r.convert(ut.type),pt=b(ut.internalFormat,Ct,B,ut.normalized,ut.colorSpace,I.isXRRenderTarget===!0),lt=At(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(zt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),_t(i.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)St(Z.__webglFramebuffer[at][ut],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else St(Z.__webglFramebuffer[at],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);v(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let at=0,ut=dt.length;at<ut;at++){let Ct=dt[at],B=n.get(Ct),pt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,B.__webglTexture),_t(pt,Ct),St(Z.__webglFramebuffer,I,Ct,i.COLOR_ATTACHMENT0+at,pt,0),v(Ct)&&_(pt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,xt.__webglTexture),_t(at,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)St(Z.__webglFramebuffer[ut],I,T,i.COLOR_ATTACHMENT0,at,ut);else St(Z.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,at,0);v(T)?_(at):T.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&$(I)}function F(I){let T=I.textures;for(let Z=0,xt=T.length;Z<xt;Z++){let dt=T[Z];if(v(dt)&&dt.mipmapsAutoUpdate===!0){let zt=S(I),wt=n.get(dt).__webglTexture;e.bindTexture(zt,wt),_(zt),e.unbindTexture()}}}let mt=[];function Tt(I){if(I.samples>0){if(ct(I)===!1){let T=I.textures,Z=I.width,xt=I.height,dt=i.COLOR_BUFFER_BIT,zt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(I),at=T.length>1;if(at)for(let Ct=0;Ct<T.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ct=0;Ct<T.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ct]);let B=n.get(T[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Z,xt,0,0,Z,xt,dt,i.NEAREST),l===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&mt.push(zt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Ct=0;Ct<T.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ct]);let B=n.get(T[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function At(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Gt(I,T){let Z=I.colorSpace,xt=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Qr&&Z!==Oi&&(me.getTransfer(Z)===be?(xt!==Sn||dt!==pn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Z)),T}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=et,this.getTextureUnits=st,this.setTextureUnits=vt,this.setTexture2D=q,this.setTexture2DArray=ot,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=j,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ct,this.dispose=N}function i_(i,t){function e(n,s=Oi){let r,o=me.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vu)return i.BYTE;if(n===_u)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===Sn)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===$o)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===jo||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===yl||n===xl||n===vl||n===_l||n===Ml||n===Sl||n===bl||n===El||n===Tl||n===wl||n===Al||n===Rl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Fl||n===Jo||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ku,u={},y=e.getContextAttributes(),v=null,_=null,S=[],b=[],M=new yt,E=null,C=null,z=new vn;z.viewport=new Ie;let P=new vn;P.viewport=new Ie;let L=[z,P],D=new Yc,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=S[O];return q===void 0&&(q=new or,S[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=S[O];return q===void 0&&(q=new or,S[O]=q),q.getGripSpace()},this.getHand=function(O){let q=S[O];return q===void 0&&(q=new or,S[O]=q),q.getHandSpace()};function W(O){let q=b.indexOf(O.inputSource);if(q===-1)return;let ot=S[q];ot!==void 0&&(ot.update(O.inputSource,O.frame,c||o),ot.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let O=0;O<S.length;O++){let q=b[O];q!==null&&(b[O]=null,S[O].disconnect(q))}A=null,N=null,m.reset();for(let O in u)delete u[O];if(t.setRenderTarget(v),f=null,p=null,d=null,s=null,_=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),C!==null){let O=C.camera;O.fov=C.fov,O.zoom=C.zoom,O.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,X=null,k=null;y.depth&&(k=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?ci:Ii,X=y.stencil?Ui:ai);let Y={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Y),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Xe(p.textureWidth,p.textureHeight,{format:Sn,type:pn,depthTexture:new ii(p.textureWidth,p.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Xe(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(O){for(let q=0;q<O.removed.length;q++){let ot=O.removed[q],X=b.indexOf(ot);X>=0&&(b[X]=null,S[X].disconnect(ot))}for(let q=0;q<O.added.length;q++){let ot=O.added[q],X=b.indexOf(ot);if(X===-1){for(let Y=0;Y<S.length;Y++)if(Y>=b.length){b.push(ot),X=Y;break}else if(b[Y]===null){b[Y]=ot,X=Y;break}if(X===-1)break}let k=S[X];k&&k.connect(ot)}}function V(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let q=O.near,ot=O.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),D.near=P.near=z.near=q,D.far=P.far=z.far=ot,(A!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),A=D.near,N=D.far),D.layers.mask=O.layers.mask|6,z.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let X=O.parent,k=D.cameras;V(D,X);for(let Y=0;Y<k.length;Y++)V(k[Y],X);D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse),C===null&&O.isPerspectiveCamera&&(C={camera:O,fov:O.fov,zoom:O.zoom}),et(O,D,X)};function et(O,q,ot){ot===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(ot.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=sr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(O){l=O,p!==null&&(p.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(O){return u[O]};let st=null;function vt(O,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let X=!1;ot.length!==D.cameras.length&&(D.cameras.length=0,X=!0);for(let it=0;it<ot.length;it++){let _t=ot[it],Et=null;if(f!==null)Et=f.getViewport(_t);else{let gt=d.getViewSubImage(p,_t);Et=gt.viewport,it===0&&(t.setRenderTargetTextures(_,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(_))}let ft=L[it];ft===void 0&&(ft=new vn,ft.layers.enable(it),ft.viewport=new Ie,L[it]=ft),ft.matrix.fromArray(_t.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(_t.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Et.x,Et.y,Et.width,Et.height),it===0&&(D.matrix.copy(ft.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),X===!0&&D.cameras.push(ft)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let it=d.getDepthInformation(ot[0]);it&&it.isValid&&it.texture&&m.init(it,s.renderState)}if(k&&k.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let it=0;it<ot.length;it++){let _t=ot[it].camera;if(_t){let Et=u[_t];Et||(Et=new go,u[_t]=Et);let ft=d.getCameraImage(_t);Et.sourceTexture=ft}}}}for(let ot=0;ot<S.length;ot++){let X=b[ot],k=S[ot];X!==null&&k!==void 0&&k.update(X,q,c||o)}st&&st(O,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let K=new Df;K.setAnimationLoop(vt),this.setAnimationLoop=function(O){st=O},this.dispose=function(){}}},o_=new se,Xf=new re;Xf.set(-1,0,0,0,1,0,0,0,1);function a_(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Du(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,v,_){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===$e&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===$e&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=t.get(u),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xf),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,y){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===$e&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c_(i,t,e,n){let s={},r={};function o(y,v){let _=v.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,v){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let v=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,M=_.length;b<M;b++){let E=_[b];if(Array.isArray(E))for(let C=0,z=E.length;C<z;C++)h(E[C],b,C,S);else h(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,_,S){if(p(y,v,_,S)===!0){let b=y.__offset,M=y.value;if(Array.isArray(M)){let E=0;for(let C=0;C<M.length;C++){let z=M[C],P=x(z,!0);d(z,y.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,v,_){typeof y=="number"||typeof y=="boolean"?v[_]=y:y.isMatrix3?(v[_]=y.elements[0],v[_+1]=y.elements[1],v[_+2]=y.elements[2],v[_+3]=0,v[_+4]=y.elements[3],v[_+5]=y.elements[4],v[_+6]=y.elements[5],v[_+7]=0,v[_+8]=y.elements[6],v[_+9]=y.elements[7],v[_+10]=y.elements[8],v[_+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-_),_):y.toArray(v,_)}function p(y,v,_,S){let b=y.value,M=v+"_"+_;if(Array.isArray(b)){S[M]===void 0&&(S[M]=[]);let E=S[M],C=!1;for(let z=0;z<b.length;z++)f(b[z],E,z)===!0&&(C=!0);return C}return f(b,S,M)}function f(y,v,_){if(v[_]===void 0)return typeof y=="number"||typeof y=="boolean"?v[_]=y:ArrayBuffer.isView(y)?v[_]=y.slice():v[_]=y.clone(),!0;{let S=v[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let v=y.uniforms,_=0,S=16;for(let M=0,E=v.length;M<E;M++){let C=Array.isArray(v[M])?v[M]:[v[M]];for(let z=0,P=C.length;z<P;z++){let L=C[z],D=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(v[M])||Array.isArray(L.value),N=_;for(let H=0,J=D.length;H<J;H++){let V=D[H],et=x(V,A),st=_%S,vt=st%et.boundary,K=st+vt;_+=vt,K!==0&&S-K<et.storage&&(_+=S-K),H===0&&(N=_),_+=et.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((_-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function x(y,v){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:u}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function h_(){return xi===null&&(xi=new ni(l_,16,16,ns,je),xi.name="DFG_LUT",xi.minFilter=_n,xi.magFilter=_n,xi.wrapS=pi,xi.wrapT=pi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Hl=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,m=new Set([rl,sl,il]),u=new Set([pn,ai,xr,Ui,tl,el]),y=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,b=null,M=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,P=!1,L=null,D=null,A=null,N=null;this._outputColorSpace=on;let W=0,H=0,J=null,V=-1,et=null,st=new Ie,vt=new Ie,K=null,O=new Mt(0),q=0,ot=e.width,X=e.height,k=1,Y=null,ht=null,it=new Ie(0,0,ot,X),_t=new Ie(0,0,ot,X),Et=!1,ft=new ji,gt=new bc,bt=!1,Ut=!1,St=new se,Lt=new w,Ht=new Ie,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function tt(){return J===null?k:1}let F=n;function mt(R,G){return e.getContext(R,G)}let Tt,At,ct,qt,Gt,Xt,I,T,Z,xt,dt,zt,wt,at,ut,Ct,B,pt,lt,Ft,Pt,It,Jt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",kt,!1),F===null){let G="webgl2";if(F=mt(G,R),F===null)throw mt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(R){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ie("WebGLRenderer: "+R.message),R}function ue(){Tt=new Mx(F),Tt.init(),Pt=new i_(F,Tt),At=new hx(F,Tt,t,Pt),ct=new e_(F,Tt),At.reversedDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),D=F.createFramebuffer(),A=F.createFramebuffer(),N=F.createFramebuffer(),qt=new Ex(F),Gt=new kv,Xt=new n_(F,Tt,ct,Gt,At,Pt,qt),I=new _x(z),T=new wg(F),It=new cx(F,T),Z=new Sx(F,T,qt,It),xt=new wx(F,Z,T,It,qt),pt=new Tx(F,At,Xt),ut=new ux(Gt),dt=new Hv(z,I,Tt,At,It,ut),zt=new a_(z,Gt),wt=new Gv,at=new $v(Tt),B=new ax(z,I,ct,xt,g,l),Ct=new t_(z,xt,At),Jt=new c_(F,qt,At,ct),lt=new lx(F,Tt,qt),Ft=new bx(F,Tt,qt),qt.programs=dt.programs,z.capabilities=At,z.extensions=Tt,z.properties=Gt,z.renderLists=wt,z.shadowMap=Ct,z.state=ct,z.info=qt}x!==pn&&(C=new Rx(x,e.width,e.height,a,s,r));let Rt=new Qu(z,F);this.xr=Rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(ot,X,!1))},this.getSize=function(R){return R.set(ot,X)},this.setSize=function(R,G,rt=!0){if(Rt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=R,X=G,e.width=Math.floor(R*k),e.height=Math.floor(G*k),rt===!0&&(e.style.width=R+"px",e.style.height=G+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ot*k,X*k).floor()},this.setDrawingBufferSize=function(R,G,rt){ot=R,X=G,k=rt,e.width=Math.floor(R*rt),e.height=Math.floor(G*rt),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(x===pn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(st)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,G,rt,Q){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,G,rt,Q),ct.viewport(st.copy(it).multiplyScalar(tt()).round())},this.getScissor=function(R){return R.copy(_t)},this.setScissor=function(R,G,rt,Q){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,G,rt,Q),ct.scissor(vt.copy(_t).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(R){ct.setScissorTest(Et=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,rt=!0){let Q=0;if(R){let nt=!1;if(J!==null){let Ot=J.texture.format;nt=m.has(Ot)}if(nt){let Ot=J.texture.type,Yt=u.has(Ot),Nt=B.getClearColor(),Wt=B.getClearAlpha(),jt=Nt.r,ae=Nt.g,ge=Nt.b;Yt?(y[0]=jt,y[1]=ae,y[2]=ge,y[3]=Wt,F.clearBufferuiv(F.COLOR,0,y)):(v[0]=jt,v[1]=ae,v[2]=ge,v[3]=Wt,F.clearBufferiv(F.COLOR,0,v))}else Q|=F.COLOR_BUFFER_BIT}G&&(Q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),B.dispose(),wt.dispose(),at.dispose(),Xt.dispose(),Gt.dispose(),I.dispose(),xt.dispose(),Z.dispose(),It.dispose(),Jt.dispose(),dt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",z0),Rt.removeEventListener("sessionend",C0),us.stop()};function Qt(R){R.preventDefault(),no("WebGLRenderer: Context Lost."),P=!0}function he(){no("WebGLRenderer: Context Restored."),P=!1;let R=qt.autoReset,G=Ct.enabled,rt=Ct.autoUpdate,Q=Ct.needsUpdate,nt=Ct.type;ue(),qt.autoReset=R,Ct.enabled=G,Ct.autoUpdate=rt,Ct.needsUpdate=Q,Ct.type=nt}function kt(R){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Te(R){let G=R.target;G.removeEventListener("dispose",Te),tn(G)}function tn(R){Gi(R),Gt.remove(R)}function Gi(R){let G=Gt.get(R).programs;G!==void 0&&(G.forEach(function(rt){dt.releaseProgram(rt)}),R.isShaderMaterial&&dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,rt,Q,nt,Ot){G===null&&(G=$);let Yt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Nt=Jp(R,G,rt,Q,nt);ct.setMaterial(Q,Yt);let Wt=rt.index,jt=1;if(Q.wireframe===!0){if(Wt=Z.getWireframeAttribute(rt),Wt===void 0)return;jt=2}let ae=rt.drawRange,ge=rt.attributes.position,Zt=ae.start*jt,ye=(ae.start+ae.count)*jt;Ot!==null&&(Zt=Math.max(Zt,Ot.start*jt),ye=Math.min(ye,(Ot.start+Ot.count)*jt)),Wt!==null?(Zt=Math.max(Zt,0),ye=Math.min(ye,Wt.count)):ge!=null&&(Zt=Math.max(Zt,0),ye=Math.min(ye,ge.count));let Ve=ye-Zt;if(Ve<0||Ve===1/0)return;It.setup(nt,Q,Nt,rt,Wt);let ze,Ae=lt;if(Wt!==null&&(ze=T.get(Wt),Ae=Ft,Ae.setIndex(ze)),nt.isMesh)Q.wireframe===!0?(ct.setLineWidth(Q.wireframeLinewidth*tt()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(nt.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),ct.setLineWidth(ln*tt()),nt.isLineSegments?Ae.setMode(F.LINES):nt.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else nt.isPoints?Ae.setMode(F.POINTS):nt.isSprite&&Ae.setMode(F.TRIANGLES);if(nt.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let ln=nt._multiDrawStarts,$t=nt._multiDrawCounts,yn=nt._multiDrawCount,Ee=Wt?T.get(Wt).bytesPerElement:1,ds=Gt.get(Q).currentProgram.getUniforms();for(let hn=0;hn<yn;hn++)ds.setValue(F,"_gl_DrawID",hn),Ae.render(ln[hn]/Ee,$t[hn])}else if(nt.isInstancedMesh)Ae.renderInstances(Zt,Ve,nt.count);else if(rt.isInstancedBufferGeometry){let ln=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$t=Math.min(rt.instanceCount,ln);Ae.renderInstances(Zt,Ve,$t)}else Ae.render(Zt,Ve)};function R0(R,G,rt,Q){L!==null&&R.isNodeMaterial&&L.setObject(Q,R),bt===!0&&ut.setState(R,rt,!1),R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=$e,R.needsUpdate=!0,Nr(R,G,Q),R.side=es,R.needsUpdate=!0,Nr(R,G,Q),R.side=Le):Nr(R,G,Q)}this.compile=function(R,G,rt=null){rt===null&&(rt=R),L!==null&&L.renderStart(R,G,rt),b=at.get(rt),b.init(G),E.push(b),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(G.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),R!==rt&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(G.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Ut=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Ut),bt===!0&&ut.setGlobalState(this.clippingPlanes,G),L!==null&&Ct.render(b.state.shadowsArray,rt,G);let Q=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ot=nt.material;if(Ot)if(Array.isArray(Ot))for(let Yt=0;Yt<Ot.length;Yt++){let Nt=Ot[Yt];R0(Nt,rt,G,nt),Q.add(Nt)}else R0(Ot,rt,G,nt),Q.add(Ot)}),b=E.pop(),L!==null&&L.renderEnd(),Q},this.compileAsync=function(R,G,rt=null){let Q=this.compile(R,G,rt);return new Promise(nt=>{function Ot(){if(Q.forEach(function(Yt){let Wt=Gt.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&Q.delete(Yt)}),Q.size===0){nt(R);return}setTimeout(Ot,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Ah=null;function $p(R){Ah&&Ah(R)}function z0(){us.stop()}function C0(){us.start()}let us=new Df;us.setAnimationLoop($p),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(R){Ah=R,Rt.setAnimationLoop(R),R===null?us.stop():us.start()},Rt.addEventListener("sessionstart",z0),Rt.addEventListener("sessionend",C0),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(R,G);let rt=Rt.enabled===!0&&Rt.isPresenting===!0,Q=C!==null&&(J===null||rt)&&C.begin(z,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(G),G=Rt.getCamera()),R.isScene===!0&&R.onBeforeRender(z,R,G,J),b=at.get(R,E.length),b.init(G),b.state.textureUnits=Xt.getTextureUnits(),E.push(b),St.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?gt.setFromArrayCamera(G):ft.setFromProjectionMatrix(St,Fn,G.reversedDepth),Ut=this.localClippingEnabled,bt=ut.init(this.clippingPlanes,Ut),S=wt.get(R,M.length),S.init(),M.push(S),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Yt=z.xr.getDepthSensingMesh();Yt!==null&&Rh(Yt,G,-1/0,z.sortObjects)}Rh(R,G,0,z.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),z.sortObjects===!0&&S.sort(Y,ht),j=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,j&&B.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ut.beginShadows();let nt=b.state.shadowsArray;if(Ct.render(nt,R,G),bt===!0&&ut.endShadows(),(Q&&C.hasRenderPass())===!1){let Yt=S.opaque,Nt=S.transmissive;if(b.setupLights(),G.isArrayCamera){let Wt=G.cameras;if(Nt.length>0)for(let jt=0,ae=Wt.length;jt<ae;jt++){let ge=Wt[jt];L0(Yt,Nt,R,ge)}j&&B.render(R);for(let jt=0,ae=Wt.length;jt<ae;jt++){let ge=Wt[jt];P0(S,R,ge,ge.viewport)}}else Nt.length>0&&L0(Yt,Nt,R,G),j&&B.render(R),P0(S,R,G)}J!==null&&H===0&&(Xt.updateMultisampleRenderTarget(J),Xt.updateRenderTargetMipmap(J)),Q&&C.end(z),R.isScene===!0&&R.onAfterRender(z,R,G),It.resetDefaultState(),V=-1,et=null,E.pop(),E.length>0?(b=E[E.length-1],Xt.setTextureUnits(b.state.textureUnits),bt===!0&&ut.setGlobalState(z.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,L!==null&&L.renderEnd()};function Rh(R,G,rt,Q){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Yt=G.isArrayCamera?gt:ft;if(!R.frustumCulled||R.intersectsFrustum(Yt)){Q&&Ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Nt=xt.update(R),Wt=R.material;Wt.visible&&S.push(R,Nt,Wt,rt,Ht.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Yt=G.isArrayCamera?gt:ft;if(!R.frustumCulled||R.intersectsFrustum(Yt)){let Nt=xt.update(R),Wt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ht.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ht.copy(Nt.boundingSphere.center)),Ht.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Wt)){let jt=Nt.groups;for(let ae=0,ge=jt.length;ae<ge;ae++){let Zt=jt[ae],ye=Wt[Zt.materialIndex];ye&&ye.visible&&S.push(R,Nt,ye,rt,Ht.z,Zt,G)}}else Wt.visible&&S.push(R,Nt,Wt,rt,Ht.z,null,G)}}}let Ot=R.children;for(let Yt=0,Nt=Ot.length;Yt<Nt;Yt++)Rh(Ot[Yt],G,rt,Q)}function P0(R,G,rt,Q){let{opaque:nt,transmissive:Ot,transparent:Yt}=R;b.setupLightsView(rt),bt===!0&&ut.setGlobalState(z.clippingPlanes,rt),Q&&ct.viewport(st.copy(Q)),nt.length>0&&Pa(nt,G,rt),Ot.length>0&&Pa(Ot,G,rt),Yt.length>0&&Pa(Yt,G,rt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function L0(R,G,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Zt=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Xe(1,1,{generateMipmaps:!0,type:Zt?je:pn,minFilter:oi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Ot=b.state.transmissionRenderTarget[Q.id],Yt=Q.viewport||st;Ot.setSize(Yt.z*z.transmissionResolutionScale,Yt.w*z.transmissionResolutionScale);let Nt=z.getRenderTarget(),Wt=z.getActiveCubeFace(),jt=z.getActiveMipmapLevel();z.setRenderTarget(Ot),z.getClearColor(O),q=z.getClearAlpha(),q<1&&z.setClearColor(16777215,.5),z.clear(),j&&B.render(rt);let ae=z.toneMapping;z.toneMapping=Hn;let ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),bt===!0&&ut.setGlobalState(z.clippingPlanes,Q),Pa(R,rt,Q),Xt.updateMultisampleRenderTarget(Ot),Xt.updateRenderTargetMipmap(Ot),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ye=0,Ve=G.length;ye<Ve;ye++){let ze=G[ye],{object:Ae,geometry:ln,material:$t,group:yn}=ze;if($t.side===Le&&Ae.layers.test(Q.layers)){let Ee=$t.side;$t.side=$e,$t.needsUpdate=!0,I0(Ae,rt,Q,ln,$t,yn),$t.side=Ee,$t.needsUpdate=!0,Zt=!0}}Zt===!0&&(Xt.updateMultisampleRenderTarget(Ot),Xt.updateRenderTargetMipmap(Ot))}z.setRenderTarget(Nt,Wt,jt),z.setClearColor(O,q),ge!==void 0&&(Q.viewport=ge),z.toneMapping=ae}function Pa(R,G,rt){let Q=G.isScene===!0?G.overrideMaterial:null;for(let nt=0,Ot=R.length;nt<Ot;nt++){let Yt=R[nt],{object:Nt,geometry:Wt,group:jt}=Yt,ae=Yt.material;ae.allowOverride===!0&&Q!==null&&(ae=Q),Nt.layers.test(rt.layers)&&I0(Nt,G,rt,Wt,ae,jt)}}function I0(R,G,rt,Q,nt,Ot){L!==null&&nt.isNodeMaterial&&L.setObject(R,nt),R.onBeforeRender(z,G,rt,Q,nt,Ot),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(z,G,rt,Q,R,Ot),nt.transparent===!0&&nt.side===Le&&nt.forceSinglePass===!1?(nt.side=$e,nt.needsUpdate=!0,z.renderBufferDirect(rt,G,Q,nt,R,Ot),nt.side=es,nt.needsUpdate=!0,z.renderBufferDirect(rt,G,Q,nt,R,Ot),nt.side=Le):z.renderBufferDirect(rt,G,Q,nt,R,Ot),R.onAfterRender(z,G,rt,Q,nt,Ot)}function F0(R){let G=0;for(let rt of R)rt.texture!==null&&G++;return G}function Nr(R,G,rt){G.isScene!==!0&&(G=$);let Q=Gt.get(R),nt=b.state.lights,Ot=b.state.shadowsArray,Yt=nt.state.version,Nt=dt.getParameters(R,nt.state,Ot,G,rt,b.state.lightProbeGridArray),Wt=dt.getProgramCacheKey(Nt),jt=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,Q.fog=G.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=I.get(R.envMap||Q.environment,ae),Q.envMapRotation=Q.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",Te),jt=new Map,Q.programs=jt,Q.programVariants=new Map);let ge=jt.get(Wt);if(ge!==void 0){if(Q.currentProgram===ge&&Q.lightsStateVersion===Yt)return N0(R,Nt),ge}else Nt.uniforms=dt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,rt,Nt),R.onBeforeCompile(Nt,z),ge=dt.acquireProgram(Nt,Wt),jt.set(Wt,ge),Q.uniforms=Nt.uniforms;let Zt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=ut.uniform),N0(R,Nt),Q.needsLights=Qp(R),Q.lightsStateVersion=Yt,Q.needsLights&&(Zt.ambientLightColor.value=nt.state.ambient,Zt.lightProbe.value=nt.state.probe,Zt.sunLights.value=nt.state.sun,Zt.sunLightShadows.value=nt.state.sunShadow,Zt.directionalLights.value=nt.state.directional,Zt.directionalLightShadows.value=nt.state.directionalShadow,Zt.spotLights.value=nt.state.spot,Zt.spotLightShadows.value=nt.state.spotShadow,Zt.rectAreaLights.value=nt.state.rectArea,Zt.ltc_1.value=nt.state.rectAreaLTC1,Zt.ltc_2.value=nt.state.rectAreaLTC2,Zt.pointLights.value=nt.state.point,Zt.pointLightShadows.value=nt.state.pointShadow,Zt.hemisphereLights.value=nt.state.hemi,Zt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Zt.sunShadowCascade.value=nt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=nt.state.spotLightMatrix,Zt.spotLightMap.value=nt.state.spotLightMap,Zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=F0(b.state.lightProbeGridArray),Q.currentProgram=ge,Q.uniformsList=null,ge}function jp(R,G,rt,Q,nt){let Ot=Gt.get(R),Yt=Ot.currentProgram.id+","+Q+","+nt,Nt=Ot.programVariants.get(Yt);return Nt===void 0?(Nt=Nr(R,G,rt),Ot.programVariants.set(Yt,Nt)):(Ot.currentProgram=Nt,Ot.uniformsList=null,Ot.outputColorSpace=Q,Ot.toneMapping=nt),Nt}function D0(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=vr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function N0(R,G){let rt=Gt.get(R);rt.outputColorSpace=G.outputColorSpace,rt.batching=G.batching,rt.batchingColor=G.batchingColor,rt.instancing=G.instancing,rt.instancingColor=G.instancingColor,rt.instancingMorph=G.instancingMorph,rt.skinning=G.skinning,rt.morphTargets=G.morphTargets,rt.morphNormals=G.morphNormals,rt.morphColors=G.morphColors,rt.morphTargetsCount=G.morphTargetsCount,rt.numClippingPlanes=G.numClippingPlanes,rt.numIntersection=G.numClipIntersection,rt.vertexAlphas=G.vertexAlphas,rt.vertexTangents=G.vertexTangents,rt.toneMapping=G.toneMapping}function Jp(R,G,rt,Q,nt){G.isScene!==!0&&(G=$),Xt.resetTextureUnits();let Ot=G.fog,Yt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,Nt=J===null?z.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:me.workingColorSpace,Wt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,jt=I.get(Q.envMap||Yt,Wt),ae=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ge=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Zt=!!rt.morphAttributes.position,ye=!!rt.morphAttributes.normal,Ve=!!rt.morphAttributes.color,ze=Hn;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ze=z.toneMapping);let Ae=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ln=Ae!==void 0?Ae.length:0,$t=Gt.get(Q),yn=b.state.lights;if(bt===!0&&(Ut===!0||R!==et)){let Ue=R===et&&Q.id===V;ut.setState(Q,R,Ue)}let Ee=!1,ds=!1;Q.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==yn.state.version||nt.isBatchedMesh&&$t.batching===!1||!nt.isBatchedMesh&&$t.batching===!0||nt.isBatchedMesh&&$t.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&$t.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&$t.instancing===!1||!nt.isInstancedMesh&&$t.instancing===!0||nt.isSkinnedMesh&&$t.skinning===!1||!nt.isSkinnedMesh&&$t.skinning===!0||nt.isInstancedMesh&&$t.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&$t.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&$t.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&$t.instancingMorph===!1&&nt.morphTexture!==null||$t.envMap!==jt||Q.fog===!0&&$t.fog!==Ot||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ut.numPlanes||$t.numIntersection!==ut.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==ge||$t.morphTargets!==Zt||$t.morphNormals!==ye||$t.morphColors!==Ve||$t.morphTargetsCount!==ln||$t.numLightProbeGrids!==F0(b.state.lightProbeGridArray)?Ee=!0:($t.outputColorSpace!==Nt||$t.toneMapping!==ze)&&(ds=!0):(Ee=!0,$t.__version=Q.version);let hn=$t.currentProgram;(Ee===!0||ds===!0)&&(hn=ds===!0?jp(Q,G,nt,Nt,ze):Nr(Q,G,nt),L&&Q.isNodeMaterial&&L.onUpdateProgram(Q,hn,$t));let La=!1,Wi=!1,fs=!1,_e=hn.getUniforms(),rn=$t.uniforms;if(ct.useProgram(hn.program)&&(La=!0,Wi=!0,fs=!0),Q.id!==V&&(V=Q.id,Wi=!0),La||et!==R){ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(F,"projectionMatrix",R.projectionMatrix),_e.setValue(F,"viewMatrix",R.matrixWorldInverse);let en=_e.map.cameraPosition;en!==void 0&&en.setValue(F,Lt.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_e.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),et!==R&&(et=R,Wi=!0,fs=!0)}if($t.needsLights&&(yn.state.sunShadowMap.length>0&&_e.setValue(F,"sunShadowMap",yn.state.sunShadowMap,Xt),yn.state.directionalShadowMap.length>0&&_e.setValue(F,"directionalShadowMap",yn.state.directionalShadowMap,Xt),yn.state.spotShadowMap.length>0&&_e.setValue(F,"spotShadowMap",yn.state.spotShadowMap,Xt),yn.state.pointShadowMap.length>0&&_e.setValue(F,"pointShadowMap",yn.state.pointShadowMap,Xt)),nt.isSkinnedMesh){_e.setOptional(F,nt,"bindMatrix"),_e.setOptional(F,nt,"bindMatrixInverse");let Ue=nt.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(F,"boneTexture",Ue.boneTexture,Xt))}nt.isBatchedMesh&&(_e.setOptional(F,nt,"batchingTexture"),_e.setValue(F,"batchingTexture",nt._matricesTexture,Xt),_e.setOptional(F,nt,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",nt._indirectTexture,Xt),_e.setOptional(F,nt,"batchingColorTexture"),nt._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",nt._colorsTexture,Xt));let jn=rt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&pt.update(nt,rt,hn),(Wi||$t.receiveShadow!==nt.receiveShadow)&&($t.receiveShadow=nt.receiveShadow,_e.setValue(F,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&G.environment!==null&&(rn.envMapIntensity.value=G.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=h_()),Wi){if(_e.setValue(F,"toneMappingExposure",z.toneMappingExposure),$t.needsLights&&Kp(rn,fs),Ot&&Q.fog===!0&&zt.refreshFogUniforms(rn,Ot),zt.refreshMaterialUniforms(rn,Q,k,X,b.state.transmissionRenderTarget[R.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Ue=_,en=0;for(let Ti of b.state.lightProbeGridArray)Ti.texture!==null&&(Ue.textures[en]=Ti.texture,Ue.min[en]=Ti.boundingBox.min,Ue.max[en]=Ti.boundingBox.max,Ue.resolution[en]=Ti.resolution,en++);for(let Ti in Ue)Ue[Ti].length=en;rn.probesSH.value=Ue.textures,rn.probesMin.value=Ue.min,rn.probesMax.value=Ue.max,rn.probesResolution.value=Ue.resolution}vr.upload(F,D0($t),rn,Xt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(vr.upload(F,D0($t),rn,Xt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_e.setValue(F,"center",nt.center),_e.setValue(F,"modelViewMatrix",nt.modelViewMatrix),_e.setValue(F,"normalMatrix",nt.normalMatrix),_e.setValue(F,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let Ue=Q.uniformsGroups;for(let en=0,Ti=Ue.length;en<Ti;en++){let O0=Ue[en];Jt.update(O0,hn),Jt.bind(O0,hn)}}return hn}function Kp(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Qp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,G,rt){let Q=Gt.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=G,Gt.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let rt=Gt.get(R);rt.__webglFramebuffer=G,rt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,rt=0){J=R,W=G,H=rt;let Q=null,nt=!1,Ot=!1;if(R){let Nt=Gt.get(R);if(Nt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,Nt.__webglFramebuffer),st.copy(R.viewport),vt.copy(R.scissor),K=R.scissorTest,ct.viewport(st),ct.scissor(vt),ct.setScissorTest(K),V=-1;return}else if(Nt.__webglFramebuffer===void 0)Xt.setupRenderTarget(R);else if(Nt.__hasExternalTextures)Xt.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Nt.__boundDepthTexture!==ae){if(ae!==null&&Gt.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let jt=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?Q=jt[G][rt]:Q=jt[G],nt=!0):R.samples>0&&Xt.useMultisampledRTT(R)===!1?Q=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(jt)?Q=jt[rt]:Q=jt,st.copy(R.viewport),vt.copy(R.scissor),K=R.scissorTest}else st.copy(it).multiplyScalar(k).floor(),vt.copy(_t).multiplyScalar(k).floor(),K=Et;if(rt!==0&&(Q=D),ct.bindFramebuffer(F.FRAMEBUFFER,Q)&&ct.drawBuffers(R,Q),ct.viewport(st),ct.scissor(vt),ct.setScissorTest(K),nt){let Nt=Gt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Nt.__webglTexture,rt)}else if(Ot){let Nt=G;for(let Wt=0;Wt<R.textures.length;Wt++){let jt=Gt.get(R.textures[Wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Wt,jt.__webglTexture,rt,Nt)}}else if(R!==null&&rt!==0){let Nt=Gt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,rt)}V=-1};function U0(R){let G=Gt.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=At.textureFormatReadable(R.format),G.__typeReadable=At.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,rt,Q,nt,Ot,Yt,Nt=0){if(!(R&&R.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){ct.bindFramebuffer(F.FRAMEBUFFER,Wt);try{let jt=R.textures[Nt],ae=jt.format,ge=jt.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt);let Zt=U0(jt);if(Zt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Q&&rt>=0&&rt<=R.height-nt&&F.readPixels(G,rt,Q,nt,Pt.convert(ae),Pt.convert(ge),Ot)}finally{let jt=J!==null?Gt.get(J).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(R,G,rt,Q,nt,Ot,Yt,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(G>=0&&G<=R.width-Q&&rt>=0&&rt<=R.height-nt){ct.bindFramebuffer(F.FRAMEBUFFER,Wt);let jt=R.textures[Nt],ae=jt.format,ge=jt.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Nt);let Zt=U0(jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,Ot.byteLength,F.STREAM_READ),F.readPixels(G,rt,Q,nt,Pt.convert(ae),Pt.convert(ge),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ve=J!==null?Gt.get(J).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Ve);let ze=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await sf(F,ze,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ot),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ye),F.deleteSync(ze),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,rt=0){let Q=Math.pow(2,-rt),nt=Math.floor(R.image.width*Q),Ot=Math.floor(R.image.height*Q),Yt=G!==null?G.x:0,Nt=G!==null?G.y:0;Xt.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,rt,0,0,Yt,Nt,nt,Ot),ct.unbindTexture()},this.copyTextureToTexture=function(R,G,rt=null,Q=null,nt=0,Ot=0){let Yt,Nt,Wt,jt,ae,ge,Zt,ye,Ve,ze=R.isCompressedTexture?R.mipmaps[Ot]:R.image;if(rt!==null)Yt=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,jt=rt.min.x,ae=rt.min.y,ge=rt.isBox3?rt.min.z:0;else{let _e=Math.pow(2,-nt);Yt=Math.floor(ze.width*_e),Nt=Math.floor(ze.height*_e),R.isDataArrayTexture?Wt=ze.depth:R.isData3DTexture?Wt=Math.floor(ze.depth*_e):Wt=1,jt=0,ae=0,ge=0}Q!==null?(Zt=Q.x,ye=Q.y,Ve=Q.z):(Zt=0,ye=0,Ve=0);let Ae=Pt.convert(G.format),ln=Pt.convert(G.type),$t;G.isData3DTexture?(Xt.setTexture3D(G,0),$t=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Xt.setTexture2DArray(G,0),$t=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(G,0),$t=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let yn=ct.getParameter(F.UNPACK_ROW_LENGTH),Ee=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),ds=ct.getParameter(F.UNPACK_SKIP_PIXELS),hn=ct.getParameter(F.UNPACK_SKIP_ROWS),La=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,ze.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ze.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),ct.pixelStorei(F.UNPACK_SKIP_ROWS,ae),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,ge);let Wi=R.isDataArrayTexture||R.isData3DTexture,fs=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let _e=Gt.get(R),rn=Gt.get(G),jn=Gt.get(_e.__renderTarget),Ue=Gt.get(rn.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,jn.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let en=0;en<Wt;en++)Wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,nt,ge+en),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(G).__webglTexture,Ot,Ve+en)),F.blitFramebuffer(jt,ae,jt+Yt,ae+Nt,Zt,ye,Zt+Yt,ye+Nt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||Gt.has(R)){let _e=Gt.get(R),rn=Gt.get(G);ct.bindFramebuffer(F.READ_FRAMEBUFFER,A),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,N);for(let jn=0;jn<Wt;jn++)Wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,nt,ge+jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,nt),fs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,Ot,Ve+jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,Ot),nt!==0?F.blitFramebuffer(jt,ae,jt+Yt,ae+Nt,Zt,ye,Zt+Yt,ye+Nt,F.COLOR_BUFFER_BIT,F.NEAREST):fs?F.copyTexSubImage3D($t,Ot,Zt,ye,Ve+jn,jt,ae,Yt,Nt):F.copyTexSubImage2D($t,Ot,Zt,ye,jt,ae,Yt,Nt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fs?R.isDataTexture||R.isData3DTexture?F.texSubImage3D($t,Ot,Zt,ye,Ve,Yt,Nt,Wt,Ae,ln,ze.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D($t,Ot,Zt,ye,Ve,Yt,Nt,Wt,Ae,ze.data):F.texSubImage3D($t,Ot,Zt,ye,Ve,Yt,Nt,Wt,Ae,ln,ze):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ot,Zt,ye,Yt,Nt,Ae,ln,ze.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ot,Zt,ye,ze.width,ze.height,Ae,ze.data):F.texSubImage2D(F.TEXTURE_2D,Ot,Zt,ye,Yt,Nt,Ae,ln,ze);ct.pixelStorei(F.UNPACK_ROW_LENGTH,yn),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,ds),ct.pixelStorei(F.UNPACK_SKIP_ROWS,hn),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,La),Ot===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap($t),ct.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&Xt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xt.setTextureCube(R,0):R.isData3DTexture?Xt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xt.setTexture2DArray(R,0):Xt.setTexture2D(R,0),ct.unbindTexture()},this.resetState=function(){W=0,H=0,J=null,ct.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Sr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},u_=new Ss(-1,1,1,-1,0,1),t0=class extends oe{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},d_=new t0,is=class{constructor(t){this._mesh=new ne(d_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gl=class extends Rn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vn.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new is(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ia=class extends Rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wl=class extends Rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gl(Sr),this.copyPass.material.blending=sn,this.timer=new bs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ia!==void 0&&(o instanceof ia?n=!0:o instanceof Wl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ql=class extends Rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var sa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new yt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new se},cameraProjectionMatrixInverse:{value:new se},cameraWorldMatrix:{value:new se},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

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
		}`},ra={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Yl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function qf(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=f_(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new w(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ni(s,t,t);return r.wrapS=Dn,r.wrapT=Dn,r.needsUpdate=!0,r}function f_(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var oa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:e0(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new yt},cameraProjectionMatrixInverse:{value:new se},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function e0(i,t,e){let n=p_(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function p_(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new w(Math.cos(r),Math.sin(r),o))}return n}var Zl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,p=l-d,f=c-d,g=t-p,x=e-f,m,u;g>x?(m=1,u=0):(m=0,u=1);let y=g-m+h,v=x-u+h,_=g-1+2*h,S=x-1+2*h,b=l&255,M=c&255,E=this.perm[b+this.perm[M]]%12,C=this.perm[b+m+this.perm[M+u]]%12,z=this.perm[b+1+this.perm[M+1]]%12,P=.5-g*g-x*x;P<0?n=0:(P*=P,n=P*P*this._dot(this.grad3[E],g,x));let L=.5-y*y-v*v;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[C],y,v));let D=.5-_*_-S*S;return D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[z],_,S)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),p=Math.floor(n+c),f=1/6,g=(h+d+p)*f,x=h-g,m=d-g,u=p-g,y=t-x,v=e-m,_=n-u,S,b,M,E,C,z;y>=v?v>=_?(S=1,b=0,M=0,E=1,C=1,z=0):y>=_?(S=1,b=0,M=0,E=1,C=0,z=1):(S=0,b=0,M=1,E=1,C=0,z=1):v<_?(S=0,b=0,M=1,E=0,C=1,z=1):y<_?(S=0,b=1,M=0,E=0,C=1,z=1):(S=0,b=1,M=0,E=1,C=1,z=0);let P=y-S+f,L=v-b+f,D=_-M+f,A=y-E+2*f,N=v-C+2*f,W=_-z+2*f,H=y-1+3*f,J=v-1+3*f,V=_-1+3*f,et=h&255,st=d&255,vt=p&255,K=this.perm[et+this.perm[st+this.perm[vt]]]%12,O=this.perm[et+S+this.perm[st+b+this.perm[vt+M]]]%12,q=this.perm[et+E+this.perm[st+C+this.perm[vt+z]]]%12,ot=this.perm[et+1+this.perm[st+1+this.perm[vt+1]]]%12,X=.6-y*y-v*v-_*_;X<0?s=0:(X*=X,s=X*X*this._dot3(this.grad3[K],y,v,_));let k=.6-P*P-L*L-D*D;k<0?r=0:(k*=k,r=k*k*this._dot3(this.grad3[O],P,L,D));let Y=.6-A*A-N*N-W*W;Y<0?o=0:(Y*=Y,o=Y*Y*this._dot3(this.grad3[q],A,N,W));let ht=.6-H*H-J*J-V*V;return ht<0?a=0:(ht*=ht,a=ht*ht*this._dot3(this.grad3[ot],H,J,V)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,p,f,g,x=(t+e+n+s)*l,m=Math.floor(t+x),u=Math.floor(e+x),y=Math.floor(n+x),v=Math.floor(s+x),_=(m+u+y+v)*c,S=m-_,b=u-_,M=y-_,E=v-_,C=t-S,z=e-b,P=n-M,L=s-E,D=C>z?32:0,A=C>P?16:0,N=z>P?8:0,W=C>L?4:0,H=z>L?2:0,J=P>L?1:0,V=D+A+N+W+H+J,et=o[V][0]>=3?1:0,st=o[V][1]>=3?1:0,vt=o[V][2]>=3?1:0,K=o[V][3]>=3?1:0,O=o[V][0]>=2?1:0,q=o[V][1]>=2?1:0,ot=o[V][2]>=2?1:0,X=o[V][3]>=2?1:0,k=o[V][0]>=1?1:0,Y=o[V][1]>=1?1:0,ht=o[V][2]>=1?1:0,it=o[V][3]>=1?1:0,_t=C-et+c,Et=z-st+c,ft=P-vt+c,gt=L-K+c,bt=C-O+2*c,Ut=z-q+2*c,St=P-ot+2*c,Lt=L-X+2*c,Ht=C-k+3*c,$=z-Y+3*c,j=P-ht+3*c,tt=L-it+3*c,F=C-1+4*c,mt=z-1+4*c,Tt=P-1+4*c,At=L-1+4*c,ct=m&255,qt=u&255,Gt=y&255,Xt=v&255,I=a[ct+a[qt+a[Gt+a[Xt]]]]%32,T=a[ct+et+a[qt+st+a[Gt+vt+a[Xt+K]]]]%32,Z=a[ct+O+a[qt+q+a[Gt+ot+a[Xt+X]]]]%32,xt=a[ct+k+a[qt+Y+a[Gt+ht+a[Xt+it]]]]%32,dt=a[ct+1+a[qt+1+a[Gt+1+a[Xt+1]]]]%32,zt=.6-C*C-z*z-P*P-L*L;zt<0?h=0:(zt*=zt,h=zt*zt*this._dot4(r[I],C,z,P,L));let wt=.6-_t*_t-Et*Et-ft*ft-gt*gt;wt<0?d=0:(wt*=wt,d=wt*wt*this._dot4(r[T],_t,Et,ft,gt));let at=.6-bt*bt-Ut*Ut-St*St-Lt*Lt;at<0?p=0:(at*=at,p=at*at*this._dot4(r[Z],bt,Ut,St,Lt));let ut=.6-Ht*Ht-$*$-j*j-tt*tt;ut<0?f=0:(ut*=ut,f=ut*ut*this._dot4(r[xt],Ht,$,j,tt));let Ct=.6-F*F-mt*mt-Tt*Tt-At*At;return Ct<0?g=0:(Ct*=Ct,g=Ct*Ct*this._dot4(r[dt],F,mt,Tt,At)),27*(h+d+p+f+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var aa=class i extends Rn{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=qf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xe(this.width,this.height,{type:je,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Be({defines:Object.assign({},sa.defines),uniforms:Vn.clone(sa.uniforms),vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Po,this.normalMaterial.blending=sn,this.pdMaterial=new Be({defines:Object.assign({},oa.defines),uniforms:Vn.clone(oa.uniforms),vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Be({defines:Object.assign({},ra.defines),uniforms:Vn.clone(ra.uniforms),vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,blending:sn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Be({uniforms:Vn.clone(Sr.uniforms),vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Oo,blendDst:Ts,blendEquation:Bn,blendSrcAlpha:Uo,blendDstAlpha:Ts,blendEquationAlpha:Bn}),this.blendMaterial=new Be({uniforms:Vn.clone(Yl.uniforms),vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:$c,blendSrc:Oo,blendDst:Ts,blendEquation:Bn,blendSrcAlpha:Uo,blendDstAlpha:Ts,blendEquationAlpha:Bn}),this._fsQuad=new is(null),this._originalClearColor=new Mt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ii;s.format=ci,s.type=Ui,this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:ke,magFilter:ke,type:je,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=e0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Zl,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new ni(s,t,t,Sn,pn);return r.wrapS=Dn,r.wrapT=Dn,r.needsUpdate=!0,r}};aa.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $l=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vn.clone(ca.uniforms),this.material=new mr({name:ca.name,uniforms:this.uniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader}),this._fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var n0=class extends aa{_overrideVisibility(){super._overrideVisibility();let t=this._visibilityCache;this.scene.traverse(e=>{e.userData.noAO&&e.visible&&(e.visible=!1,t.push(e))})}},jl=class{constructor(t,e,n,{quality:s="high"}={}){this.renderer=t,this.scene=e,this.camera=n,this.quality=s,t.outputColorSpace=on,t.toneMapping=ws,t.shadowMap.enabled=!0,t.shadowMap.type=Es,this.composer=null,this.ao=null,this._size=new yt,this.setQuality(s)}setQuality(t){if(this.quality=t,t==="high"&&!this.composer)try{this._build()}catch(e){console.warn("post-processing unavailable",e),this.composer=null,this.quality="low"}}_build(){let t=this.renderer,e=t.getDrawingBufferSize(this._size),n=new Xe(e.x,e.y,{type:je,samples:4}),s=new Xl(t,n);s.setPixelRatio(1),s.setSize(e.x,e.y),s.addPass(new ql(this.scene,this.camera));let r=new n0(this.scene,this.camera,e.x,e.y);r.blendIntensity=.9,r.updateGtaoMaterial({radius:.34,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:12,distanceFallOff:1,screenSpaceRadius:!1}),r.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:2,rings:2,samples:12}),s.addPass(r),s.addPass(new $l),this.composer=s,this.ao=r}resize(){if(!this.composer)return;let t=this.renderer.getDrawingBufferSize(this._size);this.composer.setSize(t.x,t.y)}render(){this.quality==="high"&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}};function Yf(i,t,e,{hide:n=[],near:s=.2,far:r=6e3,size:o=256,passes:a=2}={}){let l=n.map(m=>m.visible);n.forEach(m=>{m.visible=!1});let c=t.environment,h=t.fog;t.fog=null;let d=new zs(o,{type:je,generateMipmaps:!1}),p=new ts(s,r,d);p.position.copy(e);let f=new _r(i),g=i.toneMapping;i.toneMapping=Hn;let x=null;for(let m=0;m<a;m++){p.update(i,t);let u=f.fromCubemap(d.texture).texture;x&&x.dispose(),x=u,t.environment=x}return i.toneMapping=g,t.environment=c,t.fog=h,n.forEach((m,u)=>{m.visible=l[u]}),d.dispose(),f.dispose(),x}var Dt=(i,t,e)=>i<t?t:i>e?e:i;var i0=i=>i*i*(3-2*i),zn=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var br=(i,t)=>1-Math.exp(-i/Math.max(1e-4,t));function pe(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Se(i=1){let t=pe(i),e=new Uint8Array(256);for(let a=0;a<256;a++)e[a]=a;for(let a=255;a>0;a--){let l=Math.floor(t()*(a+1)),c=e[a];e[a]=e[l],e[l]=c}let n=new Uint8Array(512);for(let a=0;a<512;a++)n[a]=e[a&255];let s=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],r=.5*(Math.sqrt(3)-1),o=(3-Math.sqrt(3))/6;return function(l,c){let h=(l+c)*r,d=Math.floor(l+h),p=Math.floor(c+h),f=(d+p)*o,g=l-(d-f),x=c-(p-f),m=g>x?1:0,u=g>x?0:1,y=g-m+o,v=x-u+o,_=g-1+2*o,S=x-1+2*o,b=d&255,M=p&255,E=0,C=0,z=0,P=.5-g*g-x*x;if(P>0){let A=s[n[b+n[M]]&7];P*=P,E=P*P*(A[0]*g+A[1]*x)}let L=.5-y*y-v*v;if(L>0){let A=s[n[b+m+n[M+u]]&7];L*=L,C=L*L*(A[0]*y+A[1]*v)}let D=.5-_*_-S*S;if(D>0){let A=s[n[b+1+n[M+1]]&7];D*=D,z=D*D*(A[0]*_+A[1]*S)}return 70*(E+C+z)}}function Cn(i,t,e,n=4,s=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<n;h++)l+=o*i(t*a,e*a),c+=o,o*=r,a*=s;return l/c}function la(i){let t=Math.max(0,Math.floor(i)),e=Math.floor(t/60);return`${String(e).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function Zf(i=7){let t=pe(i),e=-11,n=11,s=10,r=[0,1.45,2.95,4.6,6.05,7.6,9.4],o=r.length-1,a=(n-e)/s,l=[];for(let y=0;y<=o;y++){let v=[];for(let _=0;_<=s;_++){let S=e+_*a,b=r[y],M=_===0||_===s,E=y===0||y===o;M||(S+=(t()-.5)*.9),!E&&y!==3&&(b+=(t()-.5)*.5);let C=y===0?0:t()<.3?.02:t()*.3;y===1&&(C*=.5),C+=Math.max(0,b-4.6)*.16,v.push({x:S,y:b,z:C})}l.push(v)}let c=[],h=[0,0,0,1,1,2,3];for(let y=0;y<o;y++)for(let v=0;v<s;v++){let _=l[y][v],S=l[y][v+1],b=l[y+1][v],M=l[y+1][v+1],E=(v+y)%2===0?[[_,S,M],[_,M,b]]:[[_,S,b],[S,M,b]];for(let C of E){let[z,P,L]=C,D=P.x-z.x,A=P.y-z.y,N=P.z-z.z,W=L.x-z.x,H=L.y-z.y,J=L.z-z.z,V=A*J-N*H,et=N*W-D*J,st=D*H-A*W,vt=Math.hypot(V,et,st)||1;V/=vt,et/=vt,st/=vt,st<0&&(V=-V,et=-et,st=-st),c.push({p:z,q:P,r:L,n:{x:V,y:et,z:st},d:V*z.x+et*z.y+st*z.z,tone:h[Math.floor(t()*h.length)],i:v,j:y})}}let d=(y,v)=>{let _=Dt(Math.floor((y-e)/a),0,s-1),S=0;for(;S<o-1&&v>r[S+1];)S++;return[_,S]},p=(y,v,_)=>{let{p:S,q:b,r:M}=y,E=(v-b.x)*(S.y-b.y)-(S.x-b.x)*(_-b.y),C=(v-M.x)*(b.y-M.y)-(b.x-M.x)*(_-M.y),z=(v-S.x)*(M.y-S.y)-(M.x-S.x)*(_-S.y),P=E<-1e-9||C<-1e-9||z<-1e-9,L=E>1e-9||C>1e-9||z>1e-9;return!(P&&L)},f=new Map;for(let y of c){let v=y.j*100+y.i;f.has(v)||f.set(v,[]),f.get(v).push(y)}function g(y,v){y=Dt(y,e+1e-4,n-1e-4),v=Dt(v,1e-4,r[o]-1e-4);let[_,S]=d(y,v);for(let b=0;b<=1;b++)for(let M of b===0?[0]:[-1,1])for(let E of[0,-1,1]){let C=f.get((S+M)*100+(_+E));if(C){for(let z of C)if(p(z,y,v))return z}}return f.get(S*100+_)[0]}let x=r[o];function m(y,v){if(v>x)return(x-4.6)*.16;let _=g(y,v);return(_.d-_.n.x*y-_.n.y*v)/_.n.z}function u(y,v){return g(y,v).n}return{kind:"gym",z:m,normal:u,tris:c,bounds:{x0:e,x1:n,y0:0,y1:r[o]},top:r[o]}}function $f(i=31){let t=Se(i),e=Se(i+11),n=Se(i+23),s={x0:-3.2,x1:15,y0:0,y1:13.5},r={x0:-7.5,x1:23,y0:-1.2,y1:15.5},o=2.3,a=3.1,l=new Map,c=(f,g)=>{let x=f*4099+g,m=l.get(x);if(!m){let u=pe((f*73856093^g*19349663^i*83492791)>>>0);u(),m={x:(f+.2+.6*u())*o,y:(g+.2+.6*u())*a,a:(u()-.5)*.2,bx:(u()-.5)*.1,by:(u()-.5)*.07},l.set(x,m)}return m};function h(f,g){let x=f+.28*e(f/2.1,g/2.6),m=g+.3*e(f/2.4+7,g/2.2),u=Math.floor(x/o),y=Math.floor(m/a),v=1e9,_=1e9,S=null,b=null;for(let P=y-1;P<=y+1;P++)for(let L=u-1;L<=u+1;L++){let D=c(L,P),A=Math.hypot((x-D.x)*1.25,m-D.y);A<v?(_=v,b=S,v=A,S=D):A<_&&(_=A,b=D)}let M=P=>P.a+P.bx*(f-P.x)+P.by*(g-P.y),E=_-v,C=Dt(E/.22,0,1),z=.5+.5*C*C*(3-2*C);return{h:M(S)*z+M(b)*(1-z),edge:Dt(E/.09,0,1)}}function d(f,g){let x=0;f<-3&&(x-=(-3-f)**2*.9+(-3-f)*.3),g>13.2&&(x-=(g-13.2)**2*1.4);let m=.42*Cn(t,f/7,g/7,3),u=h(f,g),y=-.022*(1-u.edge)**2,v=.018*n(f/.5,g/.55)+.008*n(f/.17,g/.19),_=-.085*g;return m+u.h+y+v+_+x}function p(f,g){let m=(d(f+.04,g)-d(f-.04,g))/.08,u=(d(f,g+.04)-d(f,g-.04))/(2*.04),y=Math.hypot(m,u,1);return{x:-m/y,y:-u/y,z:1/y}}return{kind:"crag",z:d,normal:p,bounds:s,mesh:r,top:s.y1,joint:(f,g)=>h(f,g).edge}}function jf(i=53){let t=Se(i),e=Se(i+7),n=Se(i+19),s={x0:-2.6,x1:15.6,y0:0,y1:12.6},r={x0:-7.5,x1:22.5,y0:-1.2,y1:15.2},o=pe(i*7+1),a=[];for(let m=-2;m<18;){let u=.55+o()*1.05;a.push({y0:m,y1:m+u,p:(o()-.5)*.15,round:.025+o()*.045,tone:o()}),m+=u}let l=m=>.16*e(m/7,.5)+.04*e(m/1.8,3.3),c=a[0].y0,h=.01,d=new Uint8Array(Math.ceil((a[a.length-1].y1-c)/h)+1);for(let m=0,u=0;m<d.length;m++){for(;u<a.length-1&&c+m*h>=a[u].y1;)u++;d[m]=u}function p(m,u){let y=u-l(m),v=d[Dt(Math.floor((y-c)/h),0,d.length-1)];for(;v<a.length-1&&y>=a[v].y1;)v++;for(;v>0&&y<a[v].y0;)v--;let _=a[v],S=_.y1-_.y0,b=Dt((y-_.y0)/S,0,1);return{k:v,b:_,t:b,d:Math.min(b,1-b)*S,up:b>.5}}let f=(m,u)=>a[m].p+.045*n(u/2.6,m*1.7);function g(m,u){let{k:y,b:v,t:_,d:S,up:b}=p(m,u),M=Dt(y+(b?1:-1),0,a.length-1),E=Dt(S/.16,0,1),C=f(y,m)+(f(M,m)-f(y,m))*.5*(1-E*E*(3-2*E)),z=v.round*Math.sin(Math.PI*_),P=Dt(S/.07,0,1),L=-.032*(1-P*P*(3-2*P)),D=.38*Cn(t,m/6.5,u/8,3),A=.012*n(m/.45,u/.5)+.005*n(m/.15,u/.17),N=0;return m<-2.3&&(N-=(-2.3-m)**2*.95+(-2.3-m)*.3),u>12.3&&(N-=(u-12.3)**2*1.3),D+C+z+L+A-.035*u+N}function x(m,u){let v=(g(m+.04,u)-g(m-.04,u))/.08,_=(g(m,u+.04)-g(m,u-.04))/(2*.04),S=Math.hypot(v,_,1);return{x:-v/S,y:-_/S,z:1/S}}return{kind:"canyon",z:g,normal:x,bounds:s,mesh:r,top:s.y1,bedAt:p}}var ki={ochre:"#d6a43e",terracotta:"#d47b42",coral:"#c9705c",mineral:"#6f92bd",moss:"#7d8f4c",chalk:"#e9e4da"},Jf=[{id:"gym",name:"The Gym",sub:"Indoor \xB7 morning light"},{id:"crag",name:"Lakeside",sub:"Outdoor \xB7 granite slab",dot:"#b8ab93"},{id:"canyon",name:"Red Canyon",sub:"Outdoor \xB7 sandstone at sunset",dot:"#c98f68"}],m_={jug:0,edge:0,crimp:0,sloper:0,pinch:0,pocket:0},Gn=i=>({...m_,...i}),Hi=[{id:"1-1",pump:.8,loc:"gym",name:"First Light",grade:"5.6",color:"ochre",seed:1101,x:-7.2,top:5.9,stepMin:.32,stepMax:.5,lateral:.3,wander:.25,wanderFreq:.7,footGap:1.3,holds:Gn({jug:1}),extras:4,tutorial:!0},{id:"1-2",pump:1.1,loc:"gym",name:"Settle",grade:"5.8",color:"mineral",seed:1207,x:-3.2,top:8.1,stepMin:.36,stepMax:.56,lateral:.35,wander:.35,wanderFreq:.55,footGap:1.35,holds:Gn({jug:.55,edge:.35,pinch:.1}),extras:5},{id:"1-3",pump:1.3,loc:"gym",name:"Quiet Hands",grade:"5.9",color:"terracotta",seed:1319,x:.8,top:8.3,stepMin:.4,stepMax:.6,lateral:.42,wander:.45,wanderFreq:.5,footGap:1.4,holds:Gn({jug:.25,edge:.35,sloper:.2,pinch:.2}),extras:5},{id:"1-4",pump:1.4,loc:"gym",name:"Small Hours",grade:"5.10a",color:"coral",seed:1423,x:4.8,top:8.4,stepMin:.44,stepMax:.64,lateral:.48,wander:.5,wanderFreq:.6,footGap:1.45,holds:Gn({jug:.12,edge:.3,crimp:.33,sloper:.15,pocket:.1}),extras:6},{id:"2-1",pump:1.1,loc:"crag",name:"Lakeside",grade:"5.8",color:"ochre",seed:2111,x:.4,top:9.6,stepMin:.36,stepMax:.56,lateral:.38,wander:.4,wanderFreq:.45,footGap:1.35,holds:Gn({jug:.45,edge:.4,sloper:.15}),extras:6},{id:"2-2",pump:1.3,loc:"crag",name:"Long Shadow",grade:"5.9",color:"ochre",seed:2203,x:4.4,top:10.2,stepMin:.4,stepMax:.6,lateral:.45,wander:.55,wanderFreq:.4,footGap:1.4,holds:Gn({jug:.2,edge:.35,sloper:.3,pinch:.15}),extras:6},{id:"2-3",pump:1.42,loc:"crag",name:"Stillwater",grade:"5.10b",color:"ochre",seed:2309,x:8.6,top:10.6,stepMin:.44,stepMax:.64,lateral:.5,wander:.6,wanderFreq:.5,footGap:1.45,holds:Gn({jug:.1,edge:.3,crimp:.3,sloper:.15,pocket:.15}),extras:7},{id:"3-1",pump:.95,loc:"canyon",name:"Warm Stone",grade:"5.7",color:"ochre",seed:3107,x:.7,top:7.9,stepMin:.34,stepMax:.52,lateral:.32,wander:.3,wanderFreq:.6,footGap:1.32,holds:Gn({jug:.7,edge:.3}),extras:5},{id:"3-2",pump:1.2,loc:"canyon",name:"Ember",grade:"5.9",color:"ochre",seed:3211,x:4.6,top:9.4,stepMin:.4,stepMax:.6,lateral:.42,wander:.45,wanderFreq:.5,footGap:1.4,holds:Gn({jug:.25,edge:.4,pocket:.2,sloper:.15}),extras:6},{id:"3-3",pump:1.35,loc:"canyon",name:"Afterglow",grade:"5.10a",color:"ochre",seed:3307,x:8.6,top:10.2,stepMin:.42,stepMax:.62,lateral:.46,wander:.5,wanderFreq:.45,footGap:1.42,holds:Gn({jug:.15,edge:.35,crimp:.2,pocket:.2,sloper:.1}),extras:6},{id:"3-4",pump:1.5,loc:"canyon",name:"Last Light",grade:"5.10c",color:"ochre",seed:3413,x:12.6,top:10.8,stepMin:.46,stepMax:.66,lateral:.52,wander:.6,wanderFreq:.5,footGap:1.48,holds:Gn({jug:.08,edge:.3,crimp:.32,sloper:.15,pocket:.15}),extras:7}],US={id:"npc",loc:"gym",name:"",grade:"",color:"moss",seed:9101,x:8.7,top:6.6,stepMin:.34,stepMax:.5,lateral:.3,wander:.2,wanderFreq:.6,footGap:1.3,holds:Gn({jug:.6,edge:.4}),extras:3};function Jl(i){let t=/^5\.(\d+)([a-d]?)$/.exec(i||"");if(!t)return"";let e=+t[1]+(t[2]?"abcd".indexOf(t[2])*.25:0);return e<=7?"Easy":e<10?"Medium":e<=10.25?"Hard":"Very hard"}var s0=i=>Hi.find(t=>t.id===i),r0=i=>{let t=Hi.findIndex(e=>e.id===i);return Hi[t+1]||null};var ss={routes:{"1-1":{id:"1-1",holds:[{x:-7.355,y:1.7,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.185,rot:.131,v:774,start:!0},{x:-6.955,y:1.8,z:.035,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.22,rot:.103,v:973,start:!0},{x:-7.582,y:.42,z:.008,n:{x:0,y:-.0187,z:.9998},type:"foot",size:.075,rot:.192,v:672,startFoot:!0},{x:-7.172,y:.36,z:.01,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.089,rot:.027,v:19,startFoot:!0},{x:-7.233,y:2.295,z:.025,n:{x:-.0045,y:.0176,z:.9998},type:"jug",size:.196,rot:-.094,v:954},{x:-7.033,y:1.056,z:.032,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.072,rot:-1.323,v:321},{x:-7.792,y:1.1,z:.027,n:{x:-.0093,y:-.0311,z:.9995},type:"foot",size:.085,rot:.201,v:491},{x:-6.839,y:2.759,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.182,rot:-.183,v:539},{x:-7.144,y:1.555,z:.039,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.065,rot:1.105,v:610},{x:-7.59,y:1.583,z:.036,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.067,rot:-.745,v:745},{x:-7.05,y:3.203,z:.05,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.213,rot:.121,v:747},{x:-7.314,y:3.541,z:.077,n:{x:.0027,y:-.0796,z:.9968},type:"jug",size:.187,rot:.14,v:223},{x:-7.62,y:2.027,z:.028,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.085,rot:.93,v:385},{x:-6.857,y:2.029,z:.032,n:{x:-.0045,y:.0176,z:.9998},type:"foot",size:.079,rot:.655,v:490},{x:-7.11,y:3.931,z:.062,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.204,rot:-.244,v:313},{x:-7.237,y:4.308,z:.063,n:{x:.0762,y:.0237,z:.9968},type:"jug",size:.197,rot:-.069,v:309},{x:-7.446,y:2.995,z:.034,n:{x:.0027,y:-.0796,z:.9968},type:"foot",size:.069,rot:.579,v:160},{x:-6.892,y:4.795,z:.101,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.193,rot:-.06,v:473},{x:-7.313,y:5.267,z:.307,n:{x:.0716,y:-.3446,z:.936},type:"jug",size:.189,rot:-.228,v:969},{x:-7.012,y:5.614,z:.408,n:{x:-.038,y:-.1732,z:.9842},type:"jug",size:.196,rot:.189,v:90},{x:-7.188,y:5.9,z:.452,n:{x:-.038,y:-.1732,z:.9842},type:"top",size:.256,rot:-.101,v:647,finish:!0},{x:-6.702,y:4.256,z:.023,n:{x:.0762,y:.0237,z:.9968},type:"foot",size:.066,rot:1.164,v:255,extra:!0},{x:-7.242,y:2.744,z:.021,n:{x:-3e-4,y:.0081,z:1},type:"jug",size:.192,rot:.178,v:793,extra:!0},{x:-6.772,y:.692,z:.022,n:{x:.0055,y:-.0341,z:.9994},type:"jug",size:.202,rot:-.215,v:735,extra:!0},{x:-7.863,y:.621,z:.012,n:{x:0,y:-.0187,z:.9998},type:"jug",size:.181,rot:.128,v:731,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LH",11],["RF",1],["LF",12],["RF",13],["RH",14],["LF",4],["RF",7],["LH",15],["LF",16],["RH",17],["RF",10],["LF",11],["LH",18],["RF",14],["RH",19],["LF",15],["LH",20],["RH",20]],start:{LH:0,RH:1,LF:2,RF:3},top:20,seed:1101},"1-2":{id:"1-2",holds:[{x:-3.053,y:1.7,z:.069,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.175,rot:-.134,v:728,start:!0},{x:-2.653,y:1.8,z:.078,n:{x:.0087,y:-.1276,z:.9918},type:"jug",size:.191,rot:.185,v:285,start:!0},{x:-3.183,y:.42,z:.009,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.083,rot:-1.481,v:284,startFoot:!0},{x:-2.773,y:.36,z:.008,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.065,rot:.14,v:782,startFoot:!0},{x:-3.081,y:2.352,z:.132,n:{x:-.0991,y:-.0144,z:.995},type:"jug",size:.19,rot:.195,v:77},{x:-2.794,y:1.055,z:.013,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.069,rot:.219,v:307},{x:-3.31,y:1.091,z:.02,n:{x:.0128,y:-.0028,z:.9999},type:"foot",size:.071,rot:-1.37,v:745},{x:-2.706,y:2.886,z:.177,n:{x:-.0991,y:-.0144,z:.995},type:"pinch",size:.136,rot:-.248,v:734},{x:-2.506,y:1.628,z:.055,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.065,rot:.296,v:735},{x:-3.385,y:1.601,z:.059,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.088,rot:.7,v:620},{x:-3.117,y:3.444,z:.151,n:{x:-.0969,y:-.0314,z:.9948},type:"edge",size:.158,rot:.232,v:527},{x:-3.22,y:2.158,z:.115,n:{x:-.0991,y:-.0144,z:.995},type:"foot",size:.081,rot:.765,v:264},{x:-2.356,y:2.151,z:.121,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.076,rot:.196,v:712},{x:-2.833,y:3.93,z:.165,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.198,rot:-.203,v:623},{x:-2.417,y:2.689,z:.191,n:{x:.0087,y:-.1276,z:.9918},type:"foot",size:.066,rot:.855,v:379},{x:-3.211,y:4.329,z:.124,n:{x:-.0555,y:.0497,z:.9972},type:"edge",size:.177,rot:-.096,v:93},{x:-3.411,y:3.013,z:.109,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.086,rot:-.95,v:166},{x:-3.053,y:4.857,z:.152,n:{x:-.0551,y:-.1268,z:.9904},type:"jug",size:.186,rot:-.212,v:165},{x:-2.711,y:3.567,z:.19,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.089,rot:.502,v:410},{x:-3.517,y:3.62,z:.118,n:{x:-.0969,y:-.0314,z:.9948},type:"foot",size:.081,rot:-1.015,v:48},{x:-3.517,y:5.413,z:.247,n:{x:.0344,y:-.3202,z:.9467},type:"jug",size:.181,rot:.225,v:346},{x:-3.724,y:4.123,z:.106,n:{x:-.0555,y:.0497,z:.9972},type:"foot",size:.075,rot:-.099,v:608},{x:-3.234,y:5.894,z:.399,n:{x:.0344,y:-.3202,z:.9467},type:"edge",size:.166,rot:-.421,v:843},{x:-3.91,y:4.712,z:.086,n:{x:-.0551,y:-.1268,z:.9904},type:"foot",size:.071,rot:.691,v:120},{x:-3.471,y:6.415,z:.49,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.211,rot:-.213,v:27},{x:-3.931,y:5.183,z:.184,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.071,rot:.004,v:571},{x:-3.325,y:6.803,z:.543,n:{x:.0373,y:-.1504,z:.9879},type:"edge",size:.168,rot:.164,v:368},{x:-3.198,y:5.529,z:.275,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.076,rot:-.679,v:691},{x:-3.945,y:5.706,z:.361,n:{x:.0344,y:-.3202,z:.9467},type:"foot",size:.072,rot:.729,v:201},{x:-3.654,y:7.362,z:.628,n:{x:.0718,y:-.1007,z:.9923},type:"edge",size:.165,rot:.327,v:889},{x:-4.05,y:6.103,z:.464,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.089,rot:-.324,v:562},{x:-3.431,y:7.752,z:.668,n:{x:.0549,y:-.2497,z:.9668},type:"jug",size:.179,rot:.177,v:35},{x:-4.055,y:6.655,z:.548,n:{x:.0373,y:-.1504,z:.9879},type:"foot",size:.073,rot:1.352,v:345},{x:-3.541,y:8.1,z:.764,n:{x:.0549,y:-.2497,z:.9668},type:"top",size:.243,rot:.091,v:924,finish:!0},{x:-2.781,y:2.163,z:.126,n:{x:.0087,y:-.1276,z:.9918},type:"edge",size:.169,rot:-.101,v:664,extra:!0},{x:-3.073,y:2.83,z:.14,n:{x:-.0991,y:-.0144,z:.995},type:"edge",size:.152,rot:-.251,v:177,extra:!0},{x:-2.8,y:5.351,z:.23,n:{x:-.0551,y:-.1268,z:.9904},type:"pinch",size:.147,rot:.123,v:289,extra:!0},{x:-4.087,y:7.069,z:.613,n:{x:.0373,y:-.1504,z:.9879},type:"jug",size:.216,rot:-.072,v:505,extra:!0},{x:-2.473,y:3.985,z:.182,n:{x:-.0555,y:.0497,z:.9972},type:"jug",size:.18,rot:.086,v:656,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",11],["RF",1],["RF",12],["RH",13],["RF",14],["LF",4],["LH",15],["LF",16],["RF",7],["RH",17],["RF",18],["LF",19],["LH",20],["RF",13],["LF",21],["RH",22],["RF",15],["LF",23],["LH",24],["RF",17],["LF",25],["RH",26],["RF",27],["LF",28],["LH",29],["RF",22],["LF",30],["RH",31],["RF",24],["LF",32],["LH",33],["RH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:1207},"1-3":{id:"1-3",holds:[{x:.182,y:1.7,z:.028,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.206,rot:-.007,v:772,start:!0},{x:.582,y:1.8,z:.061,n:{x:-.0413,y:-.1284,z:.9909},type:"jug",size:.178,rot:.078,v:324,start:!0},{x:.158,y:.42,z:.003,n:{x:0,y:-.0063,z:1},type:"foot",size:.073,rot:-1.135,v:435,startFoot:!0},{x:.568,y:.36,z:.002,n:{x:0,y:-.0063,z:1},type:"foot",size:.077,rot:.181,v:413,startFoot:!0},{x:.305,y:2.279,z:.043,n:{x:-.1273,y:.0015,z:.9919},type:"jug",size:.187,rot:.044,v:530},{x:.639,y:1.053,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.078,rot:-.161,v:741},{x:-.228,y:1.085,z:.007,n:{x:0,y:-.0063,z:1},type:"foot",size:.066,rot:.748,v:987},{x:.727,y:2.859,z:.096,n:{x:-.1273,y:.0015,z:.9919},type:"pinch",size:.157,rot:-.541,v:847},{x:.592,y:1.543,z:.029,n:{x:-.0386,y:-.057,z:.9976},type:"foot",size:.072,rot:.135,v:780},{x:-.193,y:1.545,z:.01,n:{x:9e-4,y:-.0075,z:1},type:"foot",size:.065,rot:-1.067,v:555},{x:.476,y:3.377,z:.103,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.198,rot:-.085,v:5},{x:.472,y:3.787,z:.17,n:{x:-.1361,y:-.162,z:.9774},type:"edge",size:.14,rot:-.388,v:251},{x:.715,y:2.499,z:.095,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.078,rot:-.74,v:505},{x:.499,y:4.221,z:.195,n:{x:.0333,y:.1253,z:.9916},type:"pinch",size:.127,rot:-.321,v:290},{x:.192,y:2.966,z:.027,n:{x:-.1273,y:.0015,z:.9919},type:"foot",size:.089,rot:-.26,v:642},{x:1.013,y:4.73,z:.144,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.242,rot:.003,v:254},{x:.802,y:5.32,z:.214,n:{x:-.0088,y:-.034,z:.9994},type:"jug",size:.209,rot:.239,v:736},{x:1.194,y:4.014,z:.198,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.071,rot:1.266,v:820},{x:.972,y:5.72,z:.229,n:{x:-.0088,y:-.034,z:.9994},type:"sloper",size:.202,rot:.261,v:349},{x:1.356,y:4.593,z:.119,n:{x:.0333,y:.1253,z:.9916},type:"foot",size:.089,rot:1.259,v:757},{x:.998,y:6.173,z:.284,n:{x:.0041,y:-.2141,z:.9768},type:"edge",size:.149,rot:.66,v:250},{x:.622,y:4.914,z:.178,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.084,rot:.583,v:738},{x:1.411,y:6.63,z:.382,n:{x:.0077,y:-.2091,z:.9779},type:"jug",size:.173,rot:-.184,v:408},{x:1.572,y:5.278,z:.186,n:{x:.0333,y:-.1094,z:.9934},type:"foot",size:.087,rot:.344,v:324},{x:1.063,y:7.224,z:.512,n:{x:.0077,y:-.2091,z:.9779},type:"jug",size:.179,rot:-.151,v:885},{x:1.51,y:5.902,z:.24,n:{x:-.0088,y:-.034,z:.9994},type:"foot",size:.077,rot:-.505,v:876},{x:1.109,y:7.774,z:.618,n:{x:.0069,y:-.1463,z:.9892},type:"edge",size:.159,rot:-.364,v:299},{x:1.577,y:6.457,z:.344,n:{x:.0077,y:-.2091,z:.9779},type:"foot",size:.082,rot:-.735,v:175},{x:.683,y:6.52,z:.362,n:{x:.0041,y:-.2141,z:.9768},type:"foot",size:.089,rot:.303,v:116},{x:1.19,y:8.3,z:.695,n:{x:.0069,y:-.1463,z:.9892},type:"top",size:.27,rot:-.238,v:755,finish:!0},{x:.874,y:3.219,z:.132,n:{x:-.1361,y:-.162,z:.9774},type:"jug",size:.201,rot:-.157,v:629,extra:!0},{x:1.736,y:7.404,z:.545,n:{x:.0077,y:-.2091,z:.9779},type:"sloper",size:.253,rot:-.488,v:601,extra:!0},{x:1.831,y:5.558,z:.208,n:{x:.0333,y:-.1094,z:.9934},type:"sloper",size:.235,rot:-.093,v:272,extra:!0},{x:-.039,y:2.542,z:.031,n:{x:.1043,y:-.0127,z:.9945},type:"jug",size:.212,rot:-.096,v:530,extra:!0},{x:.61,y:6.896,z:.444,n:{x:.0041,y:-.2141,z:.9768},type:"jug",size:.173,rot:.009,v:343,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",0],["RH",11],["LF",4],["RF",12],["LH",13],["LF",14],["RF",7],["RH",15],["RF",10],["LF",10],["LH",16],["LF",11],["RF",17],["RH",18],["LF",13],["RF",19],["LH",20],["LF",21],["RH",22],["RF",23],["LF",16],["LH",24],["RF",25],["LF",18],["RH",26],["LF",20],["RF",27],["LF",28],["LH",29],["RF",22],["RH",29]],start:{LH:0,RH:1,LF:2,RF:3},top:29,seed:1319},"1-4":{id:"1-4",holds:[{x:4.333,y:1.7,z:.143,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.18,rot:-.192,v:356,start:!0},{x:4.733,y:1.8,z:.156,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.195,rot:-.212,v:779,start:!0},{x:4.1,y:.42,z:.034,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.074,rot:-1.057,v:793,startFoot:!0},{x:4.51,y:.36,z:.03,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.087,rot:1.213,v:166,startFoot:!0},{x:4.482,y:2.34,z:.216,n:{x:-.0021,y:-.1113,z:.9938},type:"jug",size:.183,rot:-.041,v:577},{x:4.579,y:1.052,z:.086,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.079,rot:-1.432,v:150},{x:4.095,y:1.071,z:.088,n:{x:0,y:-.0818,z:.9966},type:"foot",size:.071,rot:-.096,v:902},{x:4.841,y:2.923,z:.263,n:{x:.1429,y:-.0991,z:.9848},type:"edge",size:.146,rot:.031,v:399},{x:4.655,y:1.579,z:.131,n:{x:-.0079,y:-.1211,z:.9926},type:"foot",size:.079,rot:-.092,v:244},{x:4.024,y:1.631,z:.132,n:{x:-.0079,y:-.1211,z:.9926},type:"foot",size:.088,rot:-.413,v:326},{x:4.764,y:3.395,z:.274,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.16,rot:.384,v:260},{x:4.016,y:2.21,z:.201,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.066,rot:-1.423,v:633},{x:4.957,y:2.219,z:.175,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:.201,v:827},{x:5.001,y:3.84,z:.233,n:{x:.1369,y:.0187,z:.9904},type:"edge",size:.155,rot:.294,v:887},{x:4.297,y:2.676,z:.253,n:{x:-.0021,y:-.1113,z:.9938},type:"foot",size:.084,rot:1.126,v:355},{x:5.022,y:2.661,z:.21,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.079,rot:-.047,v:21},{x:5.107,y:4.385,z:.209,n:{x:.106,y:-.0193,z:.9942},type:"jug",size:.198,rot:.112,v:717},{x:4.364,y:3.139,z:.286,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.089,rot:-1.099,v:21},{x:5.22,y:4.89,z:.234,n:{x:.1053,y:-.1139,z:.9879},type:"crimp",size:.112,rot:-.361,v:835},{x:5.073,y:3.574,z:.228,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.068,rot:-.896,v:240},{x:4.968,y:5.388,z:.247,n:{x:-.0231,y:-.0037,z:.9997},type:"edge",size:.171,rot:-.603,v:577},{x:5.192,y:5.835,z:.254,n:{x:-.0231,y:-.0037,z:.9997},type:"crimp",size:.119,rot:-.489,v:598},{x:4.773,y:4.516,z:.244,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.082,rot:1.244,v:982},{x:4.971,y:6.431,z:.35,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.106,rot:-.206,v:673},{x:4.662,y:5.13,z:.239,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.088,rot:-.245,v:801},{x:5.169,y:6.902,z:.469,n:{x:.0155,y:-.2507,z:.9679},type:"crimp",size:.116,rot:.515,v:474},{x:5.531,y:5.572,z:.261,n:{x:-.0231,y:-.0037,z:.9997},type:"foot",size:.065,rot:.795,v:121},{x:4.931,y:7.447,z:.611,n:{x:.024,y:-.2393,z:.9707},type:"edge",size:.175,rot:-.309,v:771},{x:4.778,y:6.084,z:.264,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.079,rot:-.056,v:30},{x:5.355,y:6.202,z:.285,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.073,rot:1.192,v:57},{x:4.836,y:8.034,z:.734,n:{x:-.0015,y:-.1793,z:.9838},type:"edge",size:.141,rot:-.386,v:804},{x:4.663,y:6.731,z:.433,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.084,rot:.278,v:755},{x:5.307,y:6.716,z:.419,n:{x:.0155,y:-.2507,z:.9679},type:"foot",size:.08,rot:-.112,v:573},{x:4.656,y:8.4,z:.8,n:{x:-.0015,y:-.1793,z:.9838},type:"top",size:.261,rot:.12,v:731,finish:!0},{x:5.118,y:1.936,z:.123,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.067,rot:-.716,v:323,extra:!0},{x:5.531,y:3.386,z:.169,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.077,rot:-.39,v:915,extra:!0},{x:5.34,y:3.092,z:.201,n:{x:.1369,y:.0187,z:.9904},type:"foot",size:.066,rot:-1.439,v:321,extra:!0},{x:5.96,y:4.699,z:.133,n:{x:.1053,y:-.1139,z:.9879},type:"foot",size:.079,rot:1.119,v:35,extra:!0},{x:5.666,y:7.568,z:.622,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.084,rot:-.51,v:103,extra:!0},{x:4.605,y:3.913,z:.262,n:{x:-5e-4,y:.0305,z:.9995},type:"foot",size:.086,rot:.046,v:177,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["LF",14],["RF",15],["LH",16],["RF",7],["LF",17],["RH",18],["RF",19],["LF",10],["LH",20],["LF",13],["RF",13],["RH",21],["LF",22],["RF",16],["LH",23],["RF",18],["LF",24],["RH",25],["RF",26],["LF",20],["LH",27],["LF",28],["RF",21],["RF",29],["RH",30],["LF",23],["RF",23],["LF",31],["RF",32],["LH",33],["RH",33]],start:{LH:0,RH:1,LF:2,RF:3},top:33,seed:1524},"2-1":{id:"2-1",holds:[{x:.468,y:1.7,z:-.346,n:{x:-.0217,y:-.2276,z:.9735},type:"jug",size:.201,rot:-.163,v:837,start:!0},{x:.868,y:1.8,z:-.385,n:{x:-.1025,y:-.0421,z:.9938},type:"jug",size:.207,rot:-.239,v:664,start:!0},{x:.579,y:.42,z:-.314,n:{x:.0809,y:.1273,z:.9886},type:"foot",size:.083,rot:.319,v:881,startFoot:!0},{x:.989,y:.36,z:-.233,n:{x:-.1462,y:.2857,z:.9471},type:"foot",size:.085,rot:.013,v:920,startFoot:!0},{x:.382,y:2.305,z:-.367,n:{x:-.5011,y:-.0773,z:.8619},type:"jug",size:.172,rot:-.136,v:85},{x:.984,y:1.048,z:-.372,n:{x:-.2935,y:.106,z:.9501},type:"foot",size:.086,rot:.325,v:274},{x:-.035,y:1.082,z:-.281,n:{x:.1656,y:.0859,z:.9825},type:"foot",size:.077,rot:-1.016,v:858},{x:.672,y:2.861,z:-.388,n:{x:.2012,y:-.0801,z:.9763},type:"jug",size:.173,rot:.248,v:654},{x:.747,y:1.561,z:-.4,n:{x:-.12,y:-.0177,z:.9926},type:"foot",size:.088,rot:1.429,v:93},{x:-.196,y:1.582,z:-.439,n:{x:.2786,y:.0814,z:.9569},type:"foot",size:.088,rot:-1.372,v:665},{x:.281,y:3.411,z:-.279,n:{x:-.6874,y:-.2942,z:.664},type:"sloper",size:.226,rot:-.367,v:77},{x:.546,y:2.107,z:-.325,n:{x:.2909,y:.1459,z:.9456},type:"foot",size:.079,rot:-.936,v:561},{x:-.371,y:2.161,z:-.393,n:{x:-.0336,y:-.0107,z:.9994},type:"foot",size:.068,rot:-.636,v:701},{x:.401,y:3.95,z:-.259,n:{x:-.057,y:.1573,z:.9859},type:"jug",size:.196,rot:-.024,v:294},{x:-.239,y:2.697,z:-.394,n:{x:.1961,y:-.0989,z:.9756},type:"foot",size:.075,rot:-.873,v:638},{x:.16,y:4.321,z:-.228,n:{x:-.1152,y:-.1095,z:.9873},type:"jug",size:.173,rot:-.248,v:804},{x:.035,y:3.247,z:-.373,n:{x:.0922,y:-.0793,z:.9926},type:"foot",size:.068,rot:.213,v:771},{x:.426,y:4.798,z:-.28,n:{x:.2343,y:.2349,z:.9434},type:"edge",size:.142,rot:.092,v:585},{x:.836,y:3.552,z:-.281,n:{x:.1556,y:-.0445,z:.9868},type:"foot",size:.08,rot:1.143,v:910},{x:.069,y:5.218,z:-.371,n:{x:-.0884,y:.4887,z:.868},type:"sloper",size:.253,rot:-.038,v:178},{x:.745,y:4.052,z:-.279,n:{x:-.0372,y:-.0858,z:.9956},type:"foot",size:.073,rot:.392,v:487},{x:.214,y:5.718,z:-.518,n:{x:-.264,y:.084,z:.9609},type:"jug",size:.202,rot:-.069,v:979},{x:.913,y:4.498,z:-.294,n:{x:.1023,y:.1595,z:.9819},type:"foot",size:.084,rot:1.417,v:961},{x:.057,y:6.253,z:-.495,n:{x:-.2195,y:-.1077,z:.9696},type:"jug",size:.212,rot:-.228,v:106},{x:.755,y:5.013,z:-.415,n:{x:.25,y:.2603,z:.9326},type:"foot",size:.078,rot:1.158,v:291},{x:0,y:6.764,z:-.477,n:{x:-.0777,y:-.0036,z:.997},type:"edge",size:.15,rot:.676,v:559},{x:.508,y:5.55,z:-.506,n:{x:.1056,y:-.1036,z:.989},type:"foot",size:.07,rot:-1.281,v:185},{x:-.144,y:7.266,z:-.554,n:{x:.0281,y:.2039,z:.9786},type:"jug",size:.206,rot:.234,v:618},{x:-.157,y:5.889,z:-.505,n:{x:-.1642,y:-.1904,z:.9679},type:"foot",size:.088,rot:.725,v:656},{x:.184,y:7.665,z:-.602,n:{x:-.1734,y:.3793,z:.9089},type:"edge",size:.153,rot:.677,v:506},{x:-.02,y:8.169,z:-.616,n:{x:.0295,y:-.1779,z:.9836},type:"edge",size:.152,rot:.025,v:485},{x:.482,y:6.943,z:-.473,n:{x:.0352,y:.1745,z:.984},type:"foot",size:.066,rot:-.479,v:942},{x:.302,y:8.708,z:-.654,n:{x:.2044,y:.0965,z:.9741},type:"edge",size:.159,rot:-.152,v:263},{x:.64,y:7.428,z:-.538,n:{x:.0196,y:.3823,z:.9238},type:"foot",size:.078,rot:1.305,v:219},{x:.073,y:9.214,z:-.647,n:{x:-.1385,y:.2021,z:.9695},type:"edge",size:.169,rot:.523,v:327},{x:.755,y:7.978,z:-.662,n:{x:-.0709,y:.1771,z:.9816},type:"foot",size:.073,rot:1.448,v:930},{x:.268,y:9.6,z:-.715,n:{x:-.1471,y:-.0394,z:.9883},type:"top",size:.263,rot:-.2,v:683,finish:!0},{x:1.365,y:.683,z:-.204,n:{x:-.1765,y:.1891,z:.966},type:"sloper",size:.204,rot:-.167,v:209,extra:!0},{x:-.141,y:5.548,z:-.512,n:{x:-.1288,y:.2208,z:.9668},type:"foot",size:.08,rot:-1.331,v:475,extra:!0},{x:1.018,y:2.646,z:-.466,n:{x:.102,y:-.1519,z:.9831},type:"foot",size:.087,rot:.665,v:913,extra:!0},{x:-.215,y:9.038,z:-.661,n:{x:-.0733,y:.1298,z:.9888},type:"foot",size:.069,rot:.325,v:431,extra:!0},{x:-.284,y:5.226,z:-.424,n:{x:-.1373,y:.2736,z:.952},type:"edge",size:.164,rot:-.23,v:186,extra:!0},{x:-.515,y:5.722,z:-.512,n:{x:.0917,y:.102,z:.9905},type:"jug",size:.176,rot:-.133,v:786,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",11],["LF",12],["RH",13],["RF",4],["LF",14],["LH",15],["RF",7],["LF",16],["RH",17],["RF",18],["LF",10],["LH",19],["LF",13],["RF",20],["RH",21],["LF",15],["RF",22],["LH",23],["LF",17],["RF",24],["RH",25],["LF",19],["RF",26],["LH",27],["LF",28],["RF",21],["RH",29],["RF",23],["LF",23],["LH",30],["LF",25],["RF",31],["RH",32],["LF",27],["RF",33],["LH",34],["LF",29],["RF",35],["RH",36],["LH",36]],start:{LH:0,RH:1,LF:2,RF:3},top:36,seed:2212},"2-2":{id:"2-2",holds:[{x:3.735,y:1.7,z:.054,n:{x:.0542,y:-.0852,z:.9949},type:"jug",size:.206,rot:-.23,v:489,start:!0},{x:4.135,y:1.8,z:.08,n:{x:-.1586,y:.0076,z:.9873},type:"jug",size:.179,rot:.032,v:535,start:!0},{x:3.64,y:.42,z:.082,n:{x:.1547,y:.3258,z:.9327},type:"foot",size:.075,rot:-.948,v:908,startFoot:!0},{x:4.05,y:.36,z:.009,n:{x:.2487,y:-.1717,z:.9532},type:"foot",size:.084,rot:1.308,v:161,startFoot:!0},{x:4.059,y:2.289,z:.025,n:{x:-.2234,y:.191,z:.9558},type:"jug",size:.184,rot:-.061,v:12},{x:4.321,y:1.054,z:.031,n:{x:-.1539,y:.0549,z:.9866},type:"foot",size:.066,rot:1.106,v:987},{x:3.563,y:1.08,z:.013,n:{x:.0592,y:.1324,z:.9894},type:"foot",size:.087,rot:1.346,v:320},{x:4.214,y:2.845,z:-.03,n:{x:-.0427,y:.0536,z:.9976},type:"pinch",size:.146,rot:-.14,v:358},{x:4.195,y:1.576,z:.055,n:{x:-.0334,y:-.2299,z:.9726},type:"foot",size:.09,rot:-.117,v:822},{x:3.436,y:1.585,z:.017,n:{x:-.0194,y:-.0083,z:.9998},type:"foot",size:.081,rot:-1.051,v:403},{x:4.027,y:3.398,z:-.133,n:{x:-.0209,y:.1976,z:.9801},type:"jug",size:.185,rot:-.054,v:483},{x:3.532,y:2.139,z:-.002,n:{x:-.1193,y:.1419,z:.9827},type:"foot",size:.069,rot:-1.143,v:460},{x:4.435,y:2.129,z:.121,n:{x:-.3833,y:-.1972,z:.9023},type:"foot",size:.075,rot:.856,v:621},{x:4.245,y:3.839,z:-.336,n:{x:.0316,y:.2651,z:.9637},type:"sloper",size:.228,rot:.658,v:511},{x:3.555,y:2.667,z:-.034,n:{x:.0184,y:.1719,z:.9849},type:"foot",size:.078,rot:-.366,v:603},{x:4.24,y:4.24,z:-.486,n:{x:.1828,y:.2984,z:.9368},type:"sloper",size:.228,rot:.418,v:153},{x:3.716,y:3.138,z:-.094,n:{x:-.1321,y:.3386,z:.9316},type:"foot",size:.069,rot:-.492,v:175},{x:4.664,y:4.683,z:-.566,n:{x:-.1316,y:.3575,z:.9246},type:"jug",size:.2,rot:-.003,v:468},{x:4.535,y:3.514,z:-.297,n:{x:.0383,y:.0325,z:.9987},type:"foot",size:.076,rot:.285,v:487},{x:4.443,y:5.257,z:-.638,n:{x:-.0615,y:.2581,z:.9642},type:"pinch",size:.124,rot:.127,v:111},{x:4.83,y:5.784,z:-.687,n:{x:-.0523,y:.0695,z:.9962},type:"edge",size:.161,rot:-.448,v:324},{x:4.816,y:4.476,z:-.484,n:{x:-.0429,y:.0818,z:.9957},type:"foot",size:.067,rot:-.439,v:154},{x:4.443,y:6.338,z:-.671,n:{x:-.1415,y:-.4718,z:.8703},type:"sloper",size:.234,rot:-.263,v:757},{x:4.297,y:4.888,z:-.579,n:{x:.1866,y:.0484,z:.9812},type:"foot",size:.082,rot:-.598,v:814},{x:5.006,y:6.766,z:-.671,n:{x:.091,y:-.2355,z:.9676},type:"sloper",size:.219,rot:.378,v:585},{x:5.046,y:5.355,z:-.586,n:{x:-.2443,y:.0315,z:.9692},type:"foot",size:.088,rot:-.828,v:944},{x:4.728,y:7.259,z:-.574,n:{x:-.0476,y:.0205,z:.9987},type:"sloper",size:.214,rot:.484,v:661},{x:4.36,y:5.912,z:-.675,n:{x:.1173,y:-.1075,z:.9873},type:"foot",size:.078,rot:-.783,v:762},{x:5.356,y:6.05,z:-.67,n:{x:-.4337,y:-.053,z:.8995},type:"foot",size:.067,rot:-.653,v:589},{x:5.004,y:7.795,z:-.523,n:{x:-.1688,y:-.0722,z:.983},type:"pinch",size:.14,rot:.315,v:209},{x:5.247,y:6.551,z:-.679,n:{x:-.2936,y:-.0402,z:.9551},type:"foot",size:.075,rot:-1.423,v:160},{x:4.557,y:8.201,z:-.611,n:{x:-.2321,y:.0926,z:.9683},type:"pinch",size:.152,rot:-.215,v:922},{x:4.231,y:7.025,z:-.615,n:{x:-.0836,y:-.1248,z:.9887},type:"foot",size:.082,rot:.784,v:70},{x:4.879,y:8.662,z:-.62,n:{x:-.1854,y:.0508,z:.9813},type:"sloper",size:.258,rot:-.506,v:597},{x:4.202,y:7.441,z:-.622,n:{x:-.1575,y:.0717,z:.9849},type:"foot",size:.07,rot:1.343,v:379},{x:4.798,y:9.146,z:-.788,n:{x:-.1501,y:.4754,z:.8669},type:"sloper",size:.212,rot:.399,v:54},{x:4.345,y:7.939,z:-.639,n:{x:-.1764,y:.0425,z:.9834},type:"foot",size:.066,rot:1.007,v:390},{x:5.087,y:9.658,z:-.963,n:{x:-.2197,y:.2758,z:.9358},type:"sloper",size:.233,rot:-.232,v:898},{x:4.943,y:8.44,z:-.589,n:{x:-.0851,y:.2383,z:.9674},type:"foot",size:.078,rot:-.13,v:320},{x:4.346,y:8.425,z:-.689,n:{x:-.0829,y:.0965,z:.9919},type:"foot",size:.084,rot:-1.156,v:282},{x:4.781,y:10.2,z:-1.019,n:{x:.7057,y:.0498,z:.7068},type:"top",size:.27,rot:-.158,v:955,finish:!0},{x:3.547,y:3.745,z:-.352,n:{x:-.1615,y:.2715,z:.9488},type:"foot",size:.081,rot:1.442,v:653,extra:!0},{x:3.901,y:4.361,z:-.549,n:{x:.0929,y:.2999,z:.9494},type:"jug",size:.181,rot:-.212,v:895,extra:!0},{x:5.16,y:5.669,z:-.611,n:{x:-.2798,y:.262,z:.9236},type:"pinch",size:.13,rot:.119,v:991,extra:!0},{x:5.364,y:8.522,z:-.639,n:{x:.1838,y:.2233,z:.9573},type:"foot",size:.067,rot:1.402,v:886,extra:!0},{x:3.127,y:.764,z:.052,n:{x:.2934,y:.0831,z:.9524},type:"sloper",size:.236,rot:-.555,v:636,extra:!0},{x:3.949,y:.769,z:-.01,n:{x:-.0606,y:.0366,z:.9975},type:"foot",size:.076,rot:-.843,v:787,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",4],["LF",14],["LH",15],["RF",7],["LF",16],["RH",17],["RF",18],["LF",10],["LH",19],["LF",13],["RF",13],["RH",20],["LF",15],["RF",21],["LH",22],["LF",23],["RF",17],["RH",24],["RF",25],["LF",19],["LH",26],["LF",27],["RF",28],["RH",29],["LF",22],["RF",30],["LH",31],["LF",32],["RF",24],["RH",33],["RF",26],["LF",34],["LH",35],["RF",29],["LF",36],["RH",37],["RF",38],["LF",31],["LF",39],["LH",40],["RH",40]],start:{LH:0,RH:1,LF:2,RF:3},top:40,seed:2203},"2-3":{id:"2-3",holds:[{x:8.78,y:1.7,z:-.472,n:{x:.0573,y:-.1934,z:.9795},type:"jug",size:.211,rot:-.112,v:269,start:!0},{x:9.18,y:1.8,z:-.432,n:{x:-.2844,y:.0988,z:.9536},type:"jug",size:.206,rot:.078,v:528,start:!0},{x:8.4,y:.42,z:-.292,n:{x:-.0536,y:.1358,z:.9893},type:"foot",size:.074,rot:-.014,v:327,startFoot:!0},{x:8.81,y:.36,z:-.339,n:{x:.0673,y:.1914,z:.9792},type:"foot",size:.078,rot:-.263,v:382,startFoot:!0},{x:8.873,y:2.295,z:-.479,n:{x:-.1272,y:.0848,z:.9883},type:"jug",size:.183,rot:-.003,v:927},{x:8.95,y:1.038,z:-.468,n:{x:-.1145,y:.2469,z:.9622},type:"foot",size:.071,rot:-1.211,v:876},{x:8.322,y:1.089,z:-.437,n:{x:.2081,y:.1089,z:.972},type:"foot",size:.075,rot:-.062,v:886},{x:9.124,y:2.892,z:-.401,n:{x:-.3486,y:.1743,z:.9209},type:"edge",size:.163,rot:-.324,v:951},{x:9.075,y:1.555,z:-.456,n:{x:-.28,y:-.0751,z:.9571},type:"foot",size:.073,rot:-.651,v:927},{x:8.332,y:1.572,z:-.43,n:{x:.3284,y:-.0253,z:.9442},type:"foot",size:.084,rot:.641,v:913},{x:8.969,y:3.479,z:-.209,n:{x:-.1566,y:-.1389,z:.9778},type:"edge",size:.154,rot:.517,v:59},{x:8.319,y:2.174,z:-.46,n:{x:.0796,y:.188,z:.9789},type:"foot",size:.08,rot:.626,v:513},{x:9.264,y:2.144,z:-.405,n:{x:-.1329,y:-.1796,z:.9747},type:"foot",size:.067,rot:.985,v:175},{x:9.226,y:3.959,z:-.177,n:{x:-.268,y:.1822,z:.946},type:"pocket",size:.131,rot:.246,v:334},{x:8.547,y:2.777,z:-.396,n:{x:-.104,y:-.1105,z:.9884},type:"foot",size:.088,rot:-.345,v:591},{x:9.455,y:2.767,z:-.337,n:{x:-.1987,y:-.1072,z:.9742},type:"foot",size:.067,rot:.721,v:292},{x:9.017,y:4.535,z:-.25,n:{x:-.1153,y:-.2419,z:.9634},type:"sloper",size:.233,rot:-.061,v:457},{x:9.243,y:3.243,z:-.363,n:{x:-.13,y:-.1915,z:.9728},type:"foot",size:.08,rot:-.735,v:985},{x:8.588,y:3.222,z:-.343,n:{x:-.1138,y:-.0692,z:.9911},type:"foot",size:.074,rot:.061,v:945},{x:9.078,y:5.088,z:-.221,n:{x:-.3353,y:.1278,z:.9334},type:"jug",size:.19,rot:.179,v:439},{x:8.644,y:3.829,z:-.248,n:{x:-.2195,y:-.0362,z:.9749},type:"foot",size:.083,rot:.973,v:20},{x:9.469,y:3.827,z:-.104,n:{x:-.2714,y:-.0132,z:.9624},type:"foot",size:.087,rot:-.051,v:994},{x:8.825,y:5.53,z:-.441,n:{x:-.1779,y:.4441,z:.8782},type:"pocket",size:.145,rot:-.132,v:252},{x:9.372,y:4.352,z:-.173,n:{x:-.1114,y:.1445,z:.9832},type:"foot",size:.089,rot:-.092,v:419},{x:8.73,y:4.368,z:-.282,n:{x:-.064,y:.022,z:.9977},type:"foot",size:.078,rot:-.35,v:411},{x:8.945,y:6.142,z:-.575,n:{x:-.1328,y:-.0748,z:.9883},type:"edge",size:.172,rot:.496,v:878},{x:8.572,y:4.818,z:-.338,n:{x:-.3008,y:.2868,z:.9095},type:"foot",size:.075,rot:-1.122,v:687},{x:9.126,y:4.825,z:-.171,n:{x:-.3012,y:.1534,z:.9411},type:"foot",size:.071,rot:-.063,v:95},{x:8.449,y:6.726,z:-.576,n:{x:-.1114,y:-.2118,z:.9709},type:"sloper",size:.24,rot:.629,v:921},{x:8.451,y:5.402,z:-.497,n:{x:-.2416,y:.1821,z:.9531},type:"foot",size:.069,rot:-.015,v:346},{x:9.269,y:5.426,z:-.257,n:{x:-.0215,y:.1932,z:.9809},type:"foot",size:.072,rot:-1.266,v:802},{x:8.651,y:7.178,z:-.611,n:{x:.1128,y:.2536,z:.9607},type:"sloper",size:.258,rot:.48,v:721},{x:8.731,y:6.008,z:-.58,n:{x:-.0241,y:-2e-4,z:.9997},type:"foot",size:.077,rot:.176,v:280},{x:9.39,y:6.024,z:-.517,n:{x:-.1107,y:.313,z:.9433},type:"foot",size:.081,rot:-.131,v:118},{x:8.328,y:7.721,z:-.648,n:{x:.0817,y:.0857,z:.993},type:"pocket",size:.144,rot:-.127,v:441},{x:8.731,y:6.468,z:-.61,n:{x:.0762,y:-.0915,z:.9929},type:"foot",size:.073,rot:1.094,v:621},{x:9.241,y:6.443,z:-.642,n:{x:.3277,y:.32,z:.889},type:"foot",size:.086,rot:-1.248,v:722},{x:8.709,y:8.255,z:-.852,n:{x:.0682,y:.2307,z:.9706},type:"edge",size:.178,rot:.483,v:446},{x:9.195,y:7.021,z:-.765,n:{x:.2934,y:.0329,z:.9554},type:"foot",size:.08,rot:-1.009,v:474},{x:8.368,y:7.019,z:-.543,n:{x:-.2097,y:-.1511,z:.966},type:"foot",size:.082,rot:-1.43,v:650},{x:8.396,y:8.734,z:-.927,n:{x:.3896,y:.4015,z:.8289},type:"crimp",size:.105,rot:-.653,v:794},{x:9.038,y:7.539,z:-.736,n:{x:.4336,y:-.0152,z:.901},type:"foot",size:.078,rot:-.04,v:216},{x:8.388,y:9.205,z:-1.001,n:{x:.1882,y:.2376,z:.953},type:"sloper",size:.231,rot:-.311,v:460},{x:9.025,y:8.029,z:-.848,n:{x:.3306,y:.2458,z:.9112},type:"foot",size:.088,rot:.127,v:215},{x:7.899,y:9.659,z:-.803,n:{x:.2144,y:.1082,z:.9708},type:"crimp",size:.108,rot:.022,v:466},{x:8.32,y:8.404,z:-.802,n:{x:-.0237,y:.2533,z:.9671},type:"foot",size:.07,rot:.791,v:836},{x:8.247,y:10.272,z:-.76,n:{x:.1594,y:-.1687,z:.9727},type:"edge",size:.177,rot:.569,v:779},{x:8.048,y:10.6,z:-.737,n:{x:-.2365,y:-.1293,z:.963},type:"top",size:.26,rot:.101,v:189,finish:!0},{x:8.678,y:9.939,z:-.896,n:{x:.3238,y:-.6791,z:.6588},type:"foot",size:.07,rot:.269,v:502,extra:!0},{x:8.637,y:1.99,z:-.457,n:{x:-.0046,y:-.042,z:.9991},type:"crimp",size:.113,rot:.029,v:56,extra:!0},{x:9.622,y:2.045,z:-.309,n:{x:-.1274,y:.1447,z:.9812},type:"pocket",size:.144,rot:-.216,v:837,extra:!0},{x:7.601,y:8.054,z:-.664,n:{x:-.0116,y:.275,z:.9614},type:"edge",size:.156,rot:.426,v:382,extra:!0},{x:9.856,y:3.085,z:-.231,n:{x:-.1603,y:-.2005,z:.9665},type:"pocket",size:.136,rot:.31,v:124,extra:!0},{x:7.548,y:8.407,z:-.707,n:{x:.1439,y:.1394,z:.9797},type:"sloper",size:.231,rot:.334,v:167,extra:!0},{x:9.471,y:2.423,z:-.351,n:{x:-.2212,y:-.0773,z:.9722},type:"foot",size:.088,rot:1.132,v:297,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",4],["LF",14],["RF",15],["LH",16],["RF",17],["LF",18],["RH",19],["LF",10],["RF",10],["LF",20],["RF",21],["LH",22],["RF",23],["LF",24],["RH",25],["RF",16],["LF",26],["RF",27],["LH",28],["LF",29],["RF",19],["RF",30],["RH",31],["LF",32],["RF",33],["LH",34],["LF",35],["RF",36],["RH",37],["RF",38],["LF",28],["LF",39],["LH",40],["LF",31],["RF",41],["RH",42],["LF",34],["RF",43],["LH",44],["LF",45],["RF",37],["RH",46],["RF",40],["LF",40],["LH",47],["RH",47]],start:{LH:0,RH:1,LF:2,RF:3},top:47,seed:2309},"3-1":{id:"3-1",holds:[{x:.718,y:1.7,z:.004,n:{x:.0799,y:.1411,z:.9868},type:"jug",size:.178,rot:-.186,v:417,start:!0},{x:1.118,y:1.8,z:-.09,n:{x:.2213,y:.3805,z:.8979},type:"jug",size:.193,rot:.201,v:559,start:!0},{x:.492,y:.42,z:-.02,n:{x:.2896,y:-.1151,z:.9502},type:"foot",size:.066,rot:-.711,v:157,startFoot:!0},{x:.902,y:.36,z:-.126,n:{x:.0644,y:-.1462,z:.9872},type:"foot",size:.09,rot:-.715,v:223,startFoot:!0},{x:.768,y:2.247,z:-.174,n:{x:.1567,y:-.0383,z:.9869},type:"jug",size:.201,rot:-.099,v:509},{x:.998,y:1.052,z:-.094,n:{x:.0837,y:-.5554,z:.8273},type:"foot",size:.07,rot:1.435,v:211},{x:.405,y:1.093,z:.022,n:{x:.2157,y:-.3381,z:.916},type:"foot",size:.067,rot:-.721,v:336},{x:1.182,y:2.736,z:-.194,n:{x:.1142,y:-.0921,z:.9892},type:"jug",size:.206,rot:-.182,v:621},{x:1.156,y:1.539,z:-.039,n:{x:.1929,y:.1024,z:.9759},type:"foot",size:.076,rot:-.411,v:38},{x:.262,y:1.511,z:.086,n:{x:.1327,y:.1033,z:.9858},type:"foot",size:.067,rot:-1.013,v:57},{x:.858,y:3.254,z:-.191,n:{x:.0236,y:.2479,z:.9685},type:"jug",size:.21,rot:-.041,v:588},{x:1.11,y:3.595,z:-.213,n:{x:-.0424,y:-.2674,z:.9627},type:"jug",size:.172,rot:-.181,v:852},{x:.92,y:2.014,z:-.176,n:{x:.1838,y:.3829,z:.9053},type:"foot",size:.077,rot:.469,v:912},{x:1.58,y:2.025,z:-.267,n:{x:-.0722,y:.1359,z:.9881},type:"foot",size:.089,rot:-.482,v:104},{x:1.201,y:3.971,z:-.22,n:{x:.0389,y:.1761,z:.9836},type:"edge",size:.156,rot:.32,v:617},{x:.97,y:2.67,z:-.158,n:{x:.2234,y:-.0341,z:.9741},type:"foot",size:.09,rot:.224,v:230},{x:1.662,y:2.704,z:-.263,n:{x:-.161,y:-.0231,z:.9867},type:"foot",size:.077,rot:-1.273,v:282},{x:.754,y:4.45,z:-.33,n:{x:5e-4,y:-.5115,z:.8593},type:"jug",size:.173,rot:.238,v:16},{x:1.391,y:3.26,z:-.246,n:{x:.1334,y:.0996,z:.9861},type:"foot",size:.081,rot:-1.024,v:726},{x:.976,y:4.961,z:-.289,n:{x:-.0172,y:-.0913,z:.9957},type:"jug",size:.201,rot:.06,v:62},{x:1.541,y:3.719,z:-.236,n:{x:.1619,y:.1068,z:.981},type:"foot",size:.066,rot:-1.113,v:805},{x:.583,y:5.434,z:-.283,n:{x:.0789,y:.0698,z:.9944},type:"jug",size:.173,rot:.067,v:30},{x:.932,y:4.232,z:-.28,n:{x:-.0828,y:.3598,z:.9293},type:"foot",size:.084,rot:-1.487,v:654},{x:.774,y:5.913,z:-.267,n:{x:-.1246,y:-.1469,z:.9813},type:"edge",size:.145,rot:-.341,v:94},{x:1.414,y:4.659,z:-.281,n:{x:-.0715,y:.0573,z:.9958},type:"foot",size:.086,rot:.923,v:491},{x:.586,y:6.266,z:-.239,n:{x:-.0028,y:.0216,z:.9998},type:"jug",size:.208,rot:-.191,v:897},{x:.669,y:6.759,z:-.256,n:{x:-.1186,y:.2287,z:.9662},type:"edge",size:.153,rot:.086,v:699},{x:1.266,y:5.553,z:-.245,n:{x:-.133,y:.0238,z:.9908},type:"foot",size:.088,rot:-.31,v:441},{x:.33,y:7.216,z:-.395,n:{x:.0201,y:-.1988,z:.9798},type:"jug",size:.216,rot:.077,v:344},{x:.5,y:7.62,z:-.406,n:{x:.1143,y:-.0324,z:.9929},type:"jug",size:.215,rot:.147,v:930},{x:.406,y:7.9,z:-.338,n:{x:.1931,y:-.1567,z:.9686},type:"top",size:.247,rot:-.207,v:242,finish:!0},{x:.067,y:5.595,z:-.297,n:{x:-.1383,y:.0911,z:.9862},type:"jug",size:.212,rot:.202,v:882,extra:!0},{x:.655,y:4.916,z:-.299,n:{x:.0861,y:-.0603,z:.9945},type:"foot",size:.067,rot:-.108,v:526,extra:!0},{x:.501,y:5.744,z:-.326,n:{x:.0682,y:.0346,z:.9971},type:"foot",size:.081,rot:.159,v:94,extra:!0},{x:.978,y:7.14,z:-.3,n:{x:-.1874,y:.1482,z:.971},type:"jug",size:.171,rot:.012,v:154,extra:!0},{x:.471,y:3.662,z:-.181,n:{x:.0023,y:.0256,z:.9997},type:"jug",size:.204,rot:.155,v:590,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",0],["LH",11],["RF",1],["LF",12],["RF",13],["RH",14],["LF",15],["RF",16],["LH",17],["LF",10],["RF",18],["RH",19],["LF",11],["RF",20],["LH",21],["LF",22],["RF",14],["RH",23],["RF",24],["LH",25],["LF",17],["LF",19],["RF",19],["RH",26],["LF",21],["RF",27],["LH",28],["LF",23],["RF",23],["RH",29],["LH",30],["LF",25],["RF",26],["RH",30]],start:{LH:0,RH:1,LF:2,RF:3},top:30,seed:3107},"3-2":{id:"3-2",holds:[{x:4.845,y:1.7,z:-.112,n:{x:-.0872,y:-.0881,z:.9923},type:"jug",size:.185,rot:.241,v:988,start:!0},{x:5.245,y:1.8,z:-.07,n:{x:-.0775,y:-.0951,z:.9924},type:"jug",size:.207,rot:.031,v:484,start:!0},{x:4.696,y:.42,z:.02,n:{x:-.1229,y:.0029,z:.9924},type:"foot",size:.078,rot:-.38,v:937,startFoot:!0},{x:5.106,y:.36,z:-.002,n:{x:-.0315,y:-.1396,z:.9897},type:"foot",size:.079,rot:.397,v:922,startFoot:!0},{x:5.04,y:2.29,z:-.178,n:{x:-.1296,y:-.0788,z:.9884},type:"jug",size:.176,rot:.231,v:57},{x:5.346,y:1.02,z:-.05,n:{x:-.0047,y:.1587,z:.9873},type:"foot",size:.09,rot:-.421,v:237},{x:4.5,y:1.082,z:-.124,n:{x:.112,y:.5925,z:.7978},type:"foot",size:.085,rot:-1.018,v:248},{x:5.194,y:2.866,z:-.132,n:{x:-.2564,y:-.0661,z:.9643},type:"jug",size:.189,rot:-.196,v:112},{x:5.194,y:1.586,z:-.081,n:{x:-.1326,y:-.0194,z:.991},type:"foot",size:.073,rot:-1.018,v:713},{x:4.522,y:1.564,z:-.088,n:{x:.148,y:-.0459,z:.9879},type:"foot",size:.078,rot:-1.002,v:207},{x:4.739,y:3.428,z:-.1,n:{x:-.1224,y:-.1035,z:.9871},type:"sloper",size:.249,rot:-.679,v:748},{x:4.467,y:2.135,z:-.189,n:{x:.0069,y:.1196,z:.9928},type:"foot",size:.084,rot:-1.072,v:490},{x:5.366,y:3.844,z:.03,n:{x:.0355,y:-.2857,z:.9577},type:"pocket",size:.147,rot:.509,v:721},{x:4.631,y:4.258,z:.044,n:{x:-.3197,y:.0683,z:.945},type:"sloper",size:.207,rot:.343,v:63},{x:4.597,y:2.98,z:-.182,n:{x:.066,y:-.0826,z:.9944},type:"foot",size:.078,rot:.866,v:780},{x:4.895,y:4.782,z:.108,n:{x:-.0371,y:-.0639,z:.9973},type:"sloper",size:.24,rot:-.694,v:17},{x:4.981,y:3.528,z:-.084,n:{x:.0111,y:-.2319,z:.9727},type:"foot",size:.067,rot:-.026,v:58},{x:4.39,y:3.543,z:-.134,n:{x:-.0488,y:.2586,z:.9647},type:"foot",size:.08,rot:1.103,v:209},{x:4.453,y:5.24,z:.022,n:{x:-.3121,y:.0701,z:.9474},type:"edge",size:.161,rot:.336,v:305},{x:4.779,y:4.051,z:.078,n:{x:-.1165,y:-.0824,z:.9898},type:"foot",size:.078,rot:-1.26,v:338},{x:3.839,y:4.081,z:-.096,n:{x:-.0671,y:.0748,z:.9949},type:"foot",size:.073,rot:.047,v:310},{x:4.516,y:5.813,z:-.056,n:{x:-.1144,y:.411,z:.9044},type:"edge",size:.15,rot:-.696,v:5},{x:3.988,y:4.511,z:-.133,n:{x:-.1465,y:-.2096,z:.9668},type:"foot",size:.085,rot:-.039,v:542},{x:4.248,y:6.257,z:-.051,n:{x:-.0484,y:-.023,z:.9986},type:"jug",size:.199,rot:-.131,v:974},{x:4.569,y:4.932,z:.076,n:{x:-.3012,y:-.0354,z:.9529},type:"foot",size:.084,rot:1.339,v:743},{x:3.612,y:5.061,z:-.185,n:{x:-.2474,y:.086,z:.9651},type:"foot",size:.088,rot:-1.007,v:216},{x:4.43,y:6.751,z:-.099,n:{x:.1736,y:.1792,z:.9684},type:"sloper",size:.244,rot:.359,v:800},{x:3.663,y:5.544,z:-.139,n:{x:-.2758,y:-.0298,z:.9608},type:"foot",size:.066,rot:.179,v:278},{x:4.083,y:7.17,z:-.222,n:{x:.0968,y:.0917,z:.9911},type:"sloper",size:.214,rot:-.017,v:780},{x:3.774,y:6.044,z:-.093,n:{x:-.2374,y:-.1425,z:.9609},type:"foot",size:.09,rot:-.129,v:663},{x:4.362,y:7.755,z:-.285,n:{x:.1189,y:.1952,z:.9735},type:"edge",size:.158,rot:-.371,v:914},{x:3.824,y:6.455,z:-.052,n:{x:-.1355,y:.0259,z:.9904},type:"foot",size:.088,rot:-.733,v:131},{x:3.922,y:8.242,z:-.322,n:{x:-.2159,y:.1559,z:.9639},type:"edge",size:.14,rot:.688,v:725},{x:3.813,y:7.046,z:-.224,n:{x:-.0893,y:.4357,z:.8956},type:"foot",size:.077,rot:.084,v:304},{x:4.402,y:8.726,z:-.383,n:{x:.1225,y:.2535,z:.9596},type:"edge",size:.164,rot:-.041,v:581},{x:4.429,y:7.435,z:-.267,n:{x:.0156,y:-.0562,z:.9983},type:"foot",size:.084,rot:1.187,v:179},{x:3.741,y:7.521,z:-.248,n:{x:-.2044,y:.1778,z:.9626},type:"foot",size:.07,rot:-.836,v:520},{x:3.846,y:9.146,z:-.612,n:{x:-.072,y:.112,z:.9911},type:"pocket",size:.138,rot:-.355,v:47},{x:4.213,y:9.4,z:-.587,n:{x:-.1678,y:.1302,z:.9772},type:"top",size:.268,rot:.122,v:443,finish:!0},{x:5.646,y:2.59,z:-.02,n:{x:-.1064,y:-.0535,z:.9929},type:"foot",size:.087,rot:.515,v:323,extra:!0},{x:4.817,y:6.659,z:-.093,n:{x:-.0169,y:.1863,z:.9824},type:"edge",size:.162,rot:-.395,v:829,extra:!0},{x:4.855,y:8.812,z:-.414,n:{x:-.0789,y:.3593,z:.9299},type:"foot",size:.078,rot:.494,v:415,extra:!0},{x:5.109,y:5.272,z:.108,n:{x:-.1059,y:.0719,z:.9918},type:"foot",size:.072,rot:1.289,v:185,extra:!0},{x:5.317,y:2.543,z:-.114,n:{x:-.192,y:-.0388,z:.9806},type:"edge",size:.144,rot:.177,v:307,extra:!0},{x:4.868,y:5.702,z:.02,n:{x:-.0485,y:.196,z:.9794},type:"foot",size:.069,rot:1.22,v:843,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["LF",11],["RF",1],["RH",12],["RF",4],["LF",4],["LH",13],["LF",14],["RF",7],["RH",15],["RF",16],["LF",17],["LH",18],["RF",19],["LF",20],["RH",21],["RF",13],["LF",22],["LH",23],["RF",24],["LF",25],["RH",26],["RF",18],["LF",27],["LH",28],["RF",21],["LF",29],["RH",30],["RF",23],["LF",31],["LH",32],["RF",26],["LF",33],["RH",34],["RF",35],["LF",36],["LH",37],["RF",30],["RH",38],["LF",32],["LH",38]],start:{LH:0,RH:1,LF:2,RF:3},top:38,seed:3211},"3-3":{id:"3-3",holds:[{x:7.917,y:1.7,z:.091,n:{x:.1331,y:.2203,z:.9663},type:"jug",size:.204,rot:.146,v:832,start:!0},{x:8.317,y:1.8,z:.024,n:{x:.104,y:.3033,z:.9472},type:"jug",size:.173,rot:.17,v:309,start:!0},{x:8.067,y:.42,z:.237,n:{x:.1944,y:.0089,z:.9809},type:"foot",size:.067,rot:-.515,v:360,startFoot:!0},{x:8.477,y:.36,z:.163,n:{x:.257,y:-.1973,z:.946},type:"foot",size:.073,rot:.456,v:561,startFoot:!0},{x:8.205,y:2.348,z:.049,n:{x:.1583,y:-.1773,z:.9714},type:"jug",size:.214,rot:.101,v:304},{x:8.545,y:1.053,z:.089,n:{x:.1404,y:-.2337,z:.9621},type:"foot",size:.079,rot:.761,v:886},{x:7.768,y:1.073,z:.109,n:{x:-.0196,y:-.0173,z:.9997},type:"foot",size:.086,rot:-.083,v:411},{x:8.243,y:2.925,z:.082,n:{x:.0369,y:-.0262,z:.999},type:"sloper",size:.223,rot:.531,v:789},{x:8.557,y:1.614,z:.051,n:{x:.0402,y:.101,z:.9941},type:"foot",size:.084,rot:.434,v:910},{x:7.676,y:1.633,z:.105,n:{x:-.0947,y:.1302,z:.9869},type:"foot",size:.083,rot:-.005,v:365},{x:8.047,y:3.513,z:.024,n:{x:.0776,y:-.3979,z:.9142},type:"edge",size:.172,rot:-.139,v:15},{x:7.709,y:2.218,z:.062,n:{x:-.0599,y:-.1641,z:.9846},type:"foot",size:.073,rot:.777,v:595},{x:8.42,y:2.202,z:.002,n:{x:.1454,y:-.2327,z:.9616},type:"foot",size:.09,rot:-.942,v:306},{x:8.42,y:3.947,z:-.05,n:{x:.1935,y:.2147,z:.9573},type:"jug",size:.204,rot:.196,v:869},{x:8.56,y:2.8,z:.008,n:{x:.1703,y:.1034,z:.98},type:"foot",size:.089,rot:-1.002,v:763},{x:7.749,y:2.803,z:.121,n:{x:-.0532,y:.1162,z:.9918},type:"foot",size:.08,rot:1.336,v:217},{x:8.141,y:4.494,z:-.08,n:{x:-.038,y:-.3356,z:.9412},type:"edge",size:.163,rot:-.225,v:771},{x:8.436,y:3.241,z:.024,n:{x:.279,y:.1658,z:.9459},type:"foot",size:.083,rot:-.731,v:283},{x:7.648,y:3.243,z:.024,n:{x:-.154,y:.2786,z:.948},type:"foot",size:.083,rot:-.1,v:294},{x:8.46,y:5.034,z:-.069,n:{x:.2047,y:-.0246,z:.9785},type:"edge",size:.16,rot:-.642,v:948},{x:7.553,y:3.782,z:-.045,n:{x:-.1231,y:.0243,z:.9921},type:"foot",size:.075,rot:-.037,v:120},{x:8.195,y:5.473,z:-.091,n:{x:.286,y:.1082,z:.9521},type:"edge",size:.163,rot:.634,v:894},{x:7.657,y:4.308,z:-.099,n:{x:-.1062,y:.0103,z:.9943},type:"foot",size:.07,rot:-.024,v:948},{x:8.656,y:5.941,z:-.124,n:{x:-3e-4,y:-.2325,z:.9726},type:"jug",size:.205,rot:-.074,v:287},{x:8.678,y:4.633,z:-.098,n:{x:.0924,y:-.1705,z:.981},type:"foot",size:.07,rot:.551,v:70},{x:8.609,y:6.409,z:-.05,n:{x:.1076,y:-.1152,z:.9875},type:"pocket",size:.135,rot:-.234,v:962},{x:8.913,y:6.873,z:-.062,n:{x:-.0612,y:.0865,z:.9944},type:"pocket",size:.14,rot:.335,v:551},{x:9.193,y:5.687,z:-.178,n:{x:-.1044,y:.0696,z:.9921},type:"foot",size:.082,rot:.063,v:829},{x:8.699,y:7.392,z:-.094,n:{x:-.0541,y:-.0638,z:.9965},type:"crimp",size:.128,rot:.059,v:36},{x:9.453,y:6.165,z:-.197,n:{x:.1883,y:-.1547,z:.9699},type:"foot",size:.065,rot:.034,v:973},{x:9.238,y:7.88,z:-.085,n:{x:-.0745,y:-.3652,z:.928},type:"edge",size:.164,rot:-.627,v:787},{x:9.553,y:6.659,z:-.076,n:{x:.0548,y:-.3238,z:.9445},type:"foot",size:.07,rot:-.727,v:288},{x:8.942,y:8.347,z:-.05,n:{x:3e-4,y:.0964,z:.9953},type:"pocket",size:.137,rot:-.594,v:134},{x:9.576,y:7.153,z:-.105,n:{x:-.0646,y:-.3323,z:.9409},type:"foot",size:.087,rot:.861,v:546},{x:9.102,y:8.877,z:-.101,n:{x:-.0541,y:.3014,z:.952},type:"crimp",size:.123,rot:.016,v:143},{x:9.362,y:7.621,z:-.082,n:{x:.0097,y:.0832,z:.9965},type:"foot",size:.085,rot:1.308,v:998},{x:8.969,y:9.298,z:-.143,n:{x:-.0318,y:.225,z:.9738},type:"edge",size:.147,rot:.252,v:218},{x:8.753,y:8.086,z:-.052,n:{x:.1369,y:-.0961,z:.9859},type:"foot",size:.09,rot:.274,v:800},{x:9.266,y:9.746,z:-.288,n:{x:.1463,y:-.3166,z:.9372},type:"edge",size:.166,rot:-.447,v:503},{x:9.505,y:8.56,z:.004,n:{x:.0807,y:-.0675,z:.9945},type:"foot",size:.073,rot:1.391,v:321},{x:9.06,y:10.2,z:-.315,n:{x:-.1406,y:.0158,z:.9899},type:"top",size:.255,rot:.244,v:988,finish:!0},{x:9.593,y:8.165,z:-.011,n:{x:.1917,y:-.085,z:.9778},type:"edge",size:.147,rot:.53,v:506,extra:!0},{x:9.713,y:9.481,z:-.261,n:{x:-.0806,y:.217,z:.9728},type:"sloper",size:.203,rot:.099,v:97,extra:!0},{x:8.145,y:5.106,z:-.04,n:{x:.1261,y:.163,z:.9785},type:"crimp",size:.121,rot:.176,v:225,extra:!0},{x:8.939,y:4.358,z:-.146,n:{x:.0694,y:.1317,z:.9888},type:"edge",size:.149,rot:-.586,v:482,extra:!0},{x:8.415,y:8.191,z:-.042,n:{x:.049,y:-.0624,z:.9968},type:"foot",size:.075,rot:.52,v:846,extra:!0},{x:8.562,y:9.419,z:-.232,n:{x:-.145,y:.3551,z:.9235},type:"foot",size:.079,rot:-.401,v:457,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RF",12],["RH",13],["RF",14],["LF",15],["LH",16],["RF",17],["LF",18],["RH",19],["RF",10],["LF",20],["LH",21],["RF",13],["LF",22],["RH",23],["RF",24],["LF",16],["LH",25],["LF",19],["RF",19],["RH",26],["LF",21],["RF",27],["LH",28],["LF",23],["RF",29],["RH",30],["LF",25],["RF",31],["LH",32],["LF",26],["RF",33],["RH",34],["LF",28],["RF",35],["LH",36],["LF",37],["RF",30],["RH",38],["RF",39],["LF",32],["LH",40],["RH",40]],start:{LH:0,RH:1,LF:2,RF:3},top:40,seed:3610},"3-4":{id:"3-4",holds:[{x:12.056,y:1.7,z:-.241,n:{x:.0656,y:.2876,z:.9555},type:"jug",size:.194,rot:.118,v:39,start:!0},{x:12.456,y:1.8,z:-.266,n:{x:-.171,y:.0644,z:.9832},type:"jug",size:.201,rot:-.133,v:480,start:!0},{x:12.426,y:.42,z:-.019,n:{x:-.0117,y:.0621,z:.998},type:"foot",size:.069,rot:-1.187,v:656,startFoot:!0},{x:12.836,y:.36,z:.035,n:{x:-.0251,y:-.0719,z:.9971},type:"foot",size:.071,rot:-.611,v:117,startFoot:!0},{x:12.791,y:2.272,z:-.308,n:{x:-.1712,y:.0277,z:.9848},type:"jug",size:.212,rot:.001,v:149},{x:12.879,y:.963,z:-.119,n:{x:-.0421,y:.5128,z:.8575},type:"foot",size:.067,rot:-.275,v:21},{x:12.138,y:.997,z:-.13,n:{x:.1693,y:.4395,z:.8822},type:"foot",size:.089,rot:1.358,v:399},{x:12.041,y:2.83,z:-.405,n:{x:.0768,y:-.0123,z:.997},type:"pocket",size:.149,rot:-.051,v:980},{x:12.742,y:1.561,z:-.198,n:{x:-.2537,y:.0596,z:.9654},type:"foot",size:.084,rot:-1.211,v:90},{x:11.774,y:1.539,z:-.138,n:{x:.253,y:.1861,z:.9494},type:"foot",size:.076,rot:-.017,v:991},{x:12.18,y:3.448,z:-.348,n:{x:-.23,y:-.2953,z:.9273},type:"edge",size:.166,rot:-.326,v:661},{x:11.778,y:2.116,z:-.342,n:{x:.0121,y:.0551,z:.9984},type:"foot",size:.072,rot:-.912,v:339},{x:12.262,y:3.931,z:-.151,n:{x:.0053,y:-.3977,z:.9175},type:"crimp",size:.129,rot:-.489,v:918},{x:11.878,y:2.675,z:-.411,n:{x:.0085,y:-.1106,z:.9938},type:"foot",size:.068,rot:-.865,v:568},{x:12.709,y:2.744,z:-.349,n:{x:-.0962,y:-.0829,z:.9919},type:"foot",size:.084,rot:-1.188,v:851},{x:12.258,y:4.545,z:-.128,n:{x:.1578,y:-.123,z:.9798},type:"crimp",size:.119,rot:-.56,v:620},{x:12.554,y:3.23,z:-.325,n:{x:-.2781,y:-.1433,z:.9498},type:"foot",size:.068,rot:.355,v:520},{x:11.809,y:3.23,z:-.388,n:{x:.1252,y:-.1071,z:.9863},type:"foot",size:.079,rot:1.265,v:682},{x:11.894,y:5.028,z:-.038,n:{x:.0068,y:.0978,z:.9952},type:"edge",size:.153,rot:.405,v:692},{x:11.968,y:3.832,z:-.176,n:{x:-.0624,y:-.4144,z:.9079},type:"foot",size:.071,rot:-.343,v:745},{x:12.743,y:3.832,z:-.223,n:{x:.0757,y:-.2376,z:.9684},type:"foot",size:.073,rot:1.106,v:558},{x:12.405,y:5.633,z:-.049,n:{x:-.0435,y:.109,z:.9931},type:"sloper",size:.211,rot:.496,v:895},{x:12.291,y:4.282,z:-.105,n:{x:.1173,y:.0565,z:.9915},type:"foot",size:.088,rot:.279,v:824},{x:12.806,y:4.309,z:-.164,n:{x:.1536,y:.0202,z:.9879},type:"foot",size:.081,rot:-.229,v:212},{x:12.35,y:6.18,z:-.082,n:{x:.0423,y:-.0205,z:.9989},type:"edge",size:.157,rot:-.077,v:272},{x:12.703,y:4.925,z:-.039,n:{x:.0522,y:-.0246,z:.9983},type:"foot",size:.083,rot:-.017,v:594},{x:12.203,y:4.868,z:-.045,n:{x:-.0398,y:-.0357,z:.9986},type:"foot",size:.067,rot:.894,v:39},{x:12.73,y:6.765,z:-.104,n:{x:-.0639,y:.0589,z:.9962},type:"edge",size:.143,rot:-.163,v:463},{x:12.24,y:5.471,z:-.054,n:{x:-.0707,y:-.0093,z:.9975},type:"foot",size:.085,rot:-.716,v:826},{x:13.04,y:5.474,z:-.09,n:{x:.0925,y:.0873,z:.9919},type:"foot",size:.078,rot:-.653,v:309},{x:12.633,y:7.227,z:-.213,n:{x:.0366,y:.0778,z:.9963},type:"edge",size:.15,rot:-.486,v:735},{x:13.009,y:6.04,z:-.124,n:{x:.1289,y:-.031,z:.9912},type:"foot",size:.077,rot:.779,v:41},{x:12.188,y:6.004,z:-.073,n:{x:.1067,y:-.0193,z:.9941},type:"foot",size:.073,rot:.158,v:14},{x:12.804,y:7.771,z:-.363,n:{x:.0067,y:.5021,z:.8648},type:"edge",size:.157,rot:.045,v:257},{x:12.831,y:6.526,z:-.1,n:{x:.0576,y:.0075,z:.9983},type:"foot",size:.079,rot:-1.038,v:702},{x:12.006,y:6.506,z:-.094,n:{x:-.0959,y:.1825,z:.9785},type:"foot",size:.067,rot:-.557,v:157},{x:12.746,y:8.309,z:-.358,n:{x:-.1046,y:.0521,z:.9931},type:"edge",size:.14,rot:-.385,v:280},{x:12.315,y:7.049,z:-.176,n:{x:-.0428,y:.2428,z:.9691},type:"foot",size:.078,rot:.447,v:394},{x:13.097,y:7.042,z:-.219,n:{x:.2195,y:.5934,z:.7744},type:"foot",size:.074,rot:-.57,v:70},{x:13.151,y:8.827,z:-.41,n:{x:.1376,y:.0373,z:.9898},type:"pocket",size:.13,rot:-.415,v:526},{x:12.644,y:7.606,z:-.286,n:{x:.1167,y:.2389,z:.964},type:"foot",size:.087,rot:1.126,v:316},{x:12.935,y:9.289,z:-.356,n:{x:.217,y:-.0585,z:.9744},type:"crimp",size:.124,rot:-.36,v:96},{x:13.353,y:9.826,z:-.324,n:{x:.0591,y:-.1957,z:.9789},type:"edge",size:.161,rot:.093,v:492},{x:13.208,y:8.393,z:-.341,n:{x:-.009,y:.0849,z:.9964},type:"foot",size:.07,rot:-1.108,v:323},{x:13.032,y:10.322,z:-.233,n:{x:-.0365,y:-.0833,z:.9959},type:"pocket",size:.149,rot:-.412,v:13},{x:12.649,y:9.006,z:-.354,n:{x:-.0188,y:.1554,z:.9877},type:"foot",size:.071,rot:-.699,v:466},{x:13.146,y:10.8,z:-.258,n:{x:-.123,y:.2003,z:.972},type:"top",size:.267,rot:.106,v:226,finish:!0},{x:13.337,y:9.124,z:-.469,n:{x:.0296,y:-.0982,z:.9947},type:"foot",size:.065,rot:-1.046,v:644},{x:13.902,y:8.643,z:-.411,n:{x:-.1131,y:.2402,z:.9641},type:"edge",size:.146,rot:.109,v:629,extra:!0},{x:13.557,y:7.926,z:-.329,n:{x:-.0421,y:-.0295,z:.9987},type:"foot",size:.066,rot:.624,v:792,extra:!0},{x:11.435,y:4.494,z:-.09,n:{x:-.0608,y:-.1001,z:.9931},type:"edge",size:.15,rot:-.058,v:517,extra:!0},{x:11.461,y:1.854,z:-.169,n:{x:.2862,y:.2909,z:.9129},type:"foot",size:.075,rot:-1.224,v:102,extra:!0},{x:11.591,y:5.993,z:-.097,n:{x:-.0459,y:-.0905,z:.9948},type:"crimp",size:.11,rot:.461,v:656,extra:!0},{x:13.807,y:9.739,z:-.348,n:{x:.1476,y:-.4953,z:.8561},type:"edge",size:.168,rot:.681,v:950,extra:!0},{x:12.459,y:.965,z:-.144,n:{x:.0108,y:.4542,z:.8908},type:"foot",size:.088,rot:.563,v:72,extra:!0}],beta:[["RH",4],["RF",5],["LF",6],["LH",7],["RF",8],["LF",9],["RH",10],["LF",0],["RF",1],["LF",11],["LH",12],["RF",4],["LF",13],["RF",14],["RH",15],["LF",7],["RF",16],["LF",17],["LH",18],["LF",10],["RF",10],["LF",19],["RF",20],["RH",21],["LF",22],["RF",23],["LH",24],["LF",15],["RF",25],["LF",26],["RH",27],["LF",28],["RF",29],["LH",30],["LF",21],["RF",31],["LF",32],["RH",33],["LF",24],["RF",34],["LF",35],["LH",36],["LF",37],["RF",38],["RH",39],["RF",30],["LF",30],["LF",40],["LH",41],["RF",33],["LF",33],["RH",42],["LF",36],["RF",43],["LH",44],["LF",45],["RF",39],["LH",46],["RF",47],["RH",46]],start:{LH:0,RH:1,LF:2,RF:3},top:46,seed:4423}},decor:{gym:[{x:-9.73,y:2.69,z:.051,n:{x:.0385,y:.0022,z:.9993},type:"edge",size:.16,rot:.236,v:287,color:"moss"},{x:-10.16,y:3.722,z:.125,n:{x:-.0157,y:-.0192,z:.9997},type:"crimp",size:.118,rot:.324,v:754,color:"moss"},{x:-9.639,y:8.701,z:.801,n:{x:.1117,y:-.0992,z:.9888},type:"crimp",size:.123,rot:.504,v:200,color:"moss"},{x:-9.587,y:1.249,z:.023,n:{x:-.0103,y:-.0064,z:.9999},type:"edge",size:.149,rot:-.527,v:210,color:"moss"},{x:-10.362,y:2.005,z:.043,n:{x:-.0098,y:-.0599,z:.9982},type:"sloper",size:.226,rot:.092,v:491,color:"moss"},{x:-9.165,y:3.384,z:.077,n:{x:.0268,y:-.083,z:.9962},type:"jug",size:.213,rot:-.21,v:660,color:"moss"},{x:-9.276,y:.549,z:.01,n:{x:0,y:-.0187,z:.9998},type:"edge",size:.144,rot:-.016,v:600,color:"moss"},{x:-9.387,y:4.332,z:.149,n:{x:-.0157,y:-.0192,z:.9997},type:"foot",size:.08,rot:1.337,v:223,color:"moss"},{x:-9.163,y:8.693,z:.746,n:{x:.1117,y:-.0992,z:.9888},type:"jug",size:.188,rot:.134,v:187,color:"moss"},{x:-9.15,y:6.09,z:.39,n:{x:-.0691,y:-.1701,z:.983},type:"foot",size:.07,rot:.906,v:863,color:"moss"},{x:-10.385,y:6.865,z:.438,n:{x:.0232,y:-.2346,z:.9718},type:"foot",size:.076,rot:1.085,v:985,color:"moss"},{x:-9.415,y:5.391,z:.25,n:{x:-.0691,y:-.1701,z:.983},type:"sloper",size:.249,rot:-.664,v:334,color:"moss"},{x:-9.532,y:6.655,z:.411,n:{x:-.0787,y:-.0775,z:.9939},type:"edge",size:.157,rot:.224,v:417,color:"moss"},{x:-10.303,y:6.201,z:.315,n:{x:-.0787,y:-.0775,z:.9939},type:"pinch",size:.122,rot:.179,v:998,color:"moss"},{x:-5.54,y:4.959,z:.141,n:{x:0,y:-.3195,z:.9476},type:"edge",size:.165,rot:-.682,v:638,color:"coral"},{x:-5.473,y:6.642,z:.591,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.172,v:862,color:"coral"},{x:-4.913,y:4.799,z:.086,n:{x:.0086,y:-.3128,z:.9498},type:"jug",size:.213,rot:-.033,v:762,color:"coral"},{x:-4.702,y:7.636,z:.721,n:{x:.0278,y:-.1515,z:.9881},type:"edge",size:.149,rot:-.657,v:490,color:"coral"},{x:-5.233,y:7.674,z:.669,n:{x:-.1098,y:-.0248,z:.9936},type:"foot",size:.076,rot:-.474,v:173,color:"coral"},{x:-4.815,y:8.459,z:.806,n:{x:.0472,y:-.0838,z:.9954},type:"jug",size:.189,rot:.023,v:508,color:"coral"},{x:-4.977,y:1.268,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"edge",size:.146,rot:.538,v:123,color:"coral"},{x:-5.65,y:.82,z:.021,n:{x:.0055,y:-.0341,z:.9994},type:"pinch",size:.122,rot:-.596,v:765,color:"coral"},{x:-5.88,y:7.938,z:.658,n:{x:-.1017,y:-.2906,z:.9514},type:"crimp",size:.104,rot:-.073,v:244,color:"coral"},{x:-5.571,y:2.038,z:.028,n:{x:.0059,y:.0142,z:.9999},type:"sloper",size:.237,rot:-.402,v:120,color:"coral"},{x:-5.861,y:7.131,z:.586,n:{x:-.1098,y:-.0248,z:.9936},type:"sloper",size:.227,rot:.072,v:680,color:"coral"},{x:-5.403,y:1.201,z:.032,n:{x:.0055,y:-.0341,z:.9994},type:"sloper",size:.216,rot:.061,v:50,color:"coral"},{x:-4.502,y:6.388,z:.524,n:{x:.0278,y:-.1515,z:.9881},type:"jug",size:.205,rot:.101,v:218,color:"coral"},{x:-4.934,y:2.599,z:.021,n:{x:0,y:.0056,z:1},type:"edge",size:.162,rot:-.466,v:667,color:"coral"},{x:-4.477,y:.446,z:.01,n:{x:0,y:-.0216,z:.9998},type:"foot",size:.07,rot:-1.375,v:384,color:"coral"},{x:-5.413,y:7.063,z:.634,n:{x:-.1098,y:-.0248,z:.9936},type:"jug",size:.216,rot:-.203,v:153,color:"coral"},{x:-1.338,y:7.506,z:.562,n:{x:-.0223,y:-.1227,z:.9922},type:"edge",size:.155,rot:-.068,v:264,color:"moss"},{x:-.541,y:2.954,z:.089,n:{x:.1043,y:-.0127,z:.9945},type:"foot",size:.082,rot:1.389,v:567,color:"moss"},{x:-1.083,y:5.768,z:.291,n:{x:.0647,y:-.0601,z:.9961},type:"pinch",size:.122,rot:.365,v:618,color:"moss"},{x:-1.189,y:2.301,z:.123,n:{x:.0153,y:-.1292,z:.9915},type:"edge",size:.162,rot:.424,v:761,color:"moss"},{x:-1.004,y:7.15,z:.525,n:{x:-.0223,y:-.1227,z:.9922},type:"pinch",size:.129,rot:.402,v:684,color:"moss"},{x:-1.081,y:1.346,z:.009,n:{x:9e-4,y:-.0075,z:1},type:"jug",size:.184,rot:-.067,v:783,color:"moss"},{x:-1.575,y:4.107,z:.207,n:{x:.0078,y:.0395,z:.9992},type:"pinch",size:.153,rot:.263,v:471,color:"moss"},{x:-1.911,y:6.871,z:.471,n:{x:-.0223,y:-.1227,z:.9922},type:"sloper",size:.22,rot:-.421,v:656,color:"moss"},{x:-.551,y:7.78,z:.643,n:{x:-.0177,y:-.2619,z:.9649},type:"crimp",size:.111,rot:.037,v:301,color:"moss"},{x:-1.044,y:6.67,z:.462,n:{x:.0631,y:-.2088,z:.9759},type:"pinch",size:.129,rot:-.144,v:514,color:"moss"},{x:-.704,y:4.403,z:.188,n:{x:.0078,y:.0395,z:.9992},type:"foot",size:.087,rot:-.683,v:991,color:"moss"},{x:-.598,y:2.257,z:.086,n:{x:.1043,y:-.0127,z:.9945},type:"sloper",size:.239,rot:-.464,v:437,color:"moss"},{x:-1.386,y:4.764,z:.206,n:{x:.0078,y:-.1231,z:.9924},type:"crimp",size:.125,rot:.17,v:277,color:"moss"},{x:-1.894,y:4.845,z:.215,n:{x:-.0551,y:-.1268,z:.9904},type:"sloper",size:.256,rot:.076,v:383,color:"moss"},{x:-1.339,y:3.278,z:.183,n:{x:.104,y:-.0675,z:.9923},type:"foot",size:.079,rot:-.521,v:637,color:"moss"},{x:2.559,y:4.986,z:.143,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.158,rot:.117,v:170,color:"mineral"},{x:3.404,y:5.241,z:.23,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.116,rot:-.495,v:521,color:"mineral"},{x:2.879,y:.444,z:.036,n:{x:-.0088,y:-.0662,z:.9978},type:"sloper",size:.213,rot:-.277,v:737,color:"mineral"},{x:2.79,y:3.672,z:.236,n:{x:-.064,y:.1353,z:.9887},type:"edge",size:.149,rot:-.203,v:678,color:"mineral"},{x:2.717,y:1.668,z:.126,n:{x:-.0079,y:-.1211,z:.9926},type:"pinch",size:.155,rot:-.416,v:115,color:"mineral"},{x:2.606,y:.698,z:.051,n:{x:-.0088,y:-.0662,z:.9978},type:"pinch",size:.136,rot:-.636,v:283,color:"mineral"},{x:2.198,y:5.992,z:.248,n:{x:-.0641,y:-.1259,z:.99},type:"edge",size:.163,rot:.157,v:89,color:"mineral"},{x:3.563,y:6.198,z:.301,n:{x:-.0075,y:-.2443,z:.9697},type:"sloper",size:.251,rot:-.35,v:263,color:"mineral"},{x:3.526,y:.483,z:.04,n:{x:0,y:-.0818,z:.9966},type:"crimp",size:.125,rot:.422,v:713,color:"mineral"},{x:2.997,y:5.045,z:.179,n:{x:-.0641,y:-.1259,z:.99},type:"jug",size:.18,rot:.05,v:101,color:"mineral"},{x:3.543,y:1.59,z:.124,n:{x:-.0079,y:-.1211,z:.9926},type:"jug",size:.216,rot:-.034,v:719,color:"mineral"},{x:2.476,y:8.373,z:.703,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.208,rot:-.29,v:84,color:"mineral"},{x:3.109,y:8.199,z:.699,n:{x:-.0386,y:-.1631,z:.9859},type:"sloper",size:.251,rot:.142,v:359,color:"mineral"},{x:3.176,y:4.692,z:.146,n:{x:-.0641,y:-.1259,z:.99},type:"crimp",size:.107,rot:.05,v:666,color:"mineral"},{x:3.553,y:7.682,z:.631,n:{x:-.0386,y:-.1631,z:.9859},type:"foot",size:.071,rot:1.062,v:564,color:"mineral"},{x:6.142,y:2.465,z:.051,n:{x:.0462,y:.0124,z:.9989},type:"foot",size:.067,rot:-.75,v:581,color:"ochre"},{x:6.335,y:6.745,z:.403,n:{x:.024,y:-.2393,z:.9707},type:"foot",size:.083,rot:-.078,v:986,color:"ochre"},{x:6.876,y:2.007,z:.044,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.206,rot:-.25,v:994,color:"ochre"},{x:6.115,y:3.049,z:.091,n:{x:.1429,y:-.0991,z:.9848},type:"foot",size:.085,rot:1.082,v:694,color:"ochre"},{x:7.36,y:7.168,z:.518,n:{x:-.032,y:-.2118,z:.9768},type:"edge",size:.147,rot:-.126,v:677,color:"ochre"},{x:7.002,y:7.932,z:.673,n:{x:.0205,y:-.206,z:.9783},type:"foot",size:.066,rot:-.647,v:424,color:"ochre"},{x:7.196,y:2.675,z:.039,n:{x:-.0719,y:-.0475,z:.9963},type:"sloper",size:.248,rot:.593,v:241,color:"ochre"},{x:7.516,y:1.698,z:.049,n:{x:.0043,y:.0229,z:.9997},type:"jug",size:.212,rot:.035,v:817,color:"ochre"},{x:7.479,y:5.384,z:.206,n:{x:-.05,y:-.1577,z:.9862},type:"crimp",size:.114,rot:-.265,v:578,color:"ochre"},{x:7.302,y:2.238,z:.037,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.159,rot:.197,v:39,color:"ochre"},{x:6.58,y:2.835,z:.027,n:{x:.0043,y:.0229,z:.9997},type:"edge",size:.143,rot:-.042,v:574,color:"ochre"},{x:7.348,y:3.705,z:.063,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:-1.174,v:622,color:"ochre"},{x:7.022,y:4.296,z:.054,n:{x:-.0506,y:-.0122,z:.9986},type:"jug",size:.188,rot:.101,v:961,color:"ochre"},{x:7.064,y:5.606,z:.22,n:{x:-.05,y:-.1577,z:.9862},type:"sloper",size:.225,rot:-.36,v:763,color:"ochre"},{x:10.035,y:5.718,z:.399,n:{x:-.0073,y:-.1954,z:.9807},type:"jug",size:.206,rot:-.097,v:338,color:"terracotta"},{x:9.567,y:8.655,z:.804,n:{x:-.0301,y:-.0879,z:.9957},type:"foot",size:.073,rot:1.4,v:490,color:"terracotta"},{x:10.007,y:8.441,z:.783,n:{x:.0363,y:-.1713,z:.9845},type:"jug",size:.192,rot:.182,v:373,color:"terracotta"},{x:9.914,y:4.306,z:.141,n:{x:.0848,y:.0959,z:.9918},type:"pinch",size:.133,rot:.233,v:59,color:"terracotta"},{x:9.9,y:3.634,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"crimp",size:.12,rot:-.568,v:501,color:"terracotta"},{x:10.559,y:.677,z:.056,n:{x:-.0263,y:-.0999,z:.9947},type:"edge",size:.174,rot:-.599,v:485,color:"terracotta"},{x:10.532,y:3.987,z:.119,n:{x:.0848,y:.0959,z:.9918},type:"crimp",size:.118,rot:.639,v:795,color:"terracotta"},{x:9.633,y:1.664,z:.102,n:{x:-.0319,y:-.0152,z:.9994},type:"sloper",size:.217,rot:-.333,v:192,color:"terracotta"},{x:9.895,y:1.393,z:.106,n:{x:-.0319,y:-.0152,z:.9994},type:"edge",size:.166,rot:-.286,v:683,color:"terracotta"},{x:10.225,y:3.206,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"foot",size:.08,rot:.375,v:214,color:"terracotta"}],crag:[{x:7.951,y:7.757,z:-.624,n:{x:-.1199,y:.3254,z:.9379},type:"foot",size:.087,rot:-.52,v:430},{x:6.896,y:11.462,z:-.858,n:{x:-.087,y:.0408,z:.9954},type:"foot",size:.074,rot:.976,v:910},{x:5.173,y:1.081,z:.24,n:{x:-.0973,y:.03,z:.9948},type:"sloper",size:.213,rot:-.58,v:69},{x:3.37,y:7.89,z:-.684,n:{x:.0636,y:.0426,z:.9971},type:"edge",size:.152,rot:.451,v:513},{x:-1.873,y:10.38,z:-1.104,n:{x:-.0509,y:.2131,z:.9757},type:"sloper",size:.251,rot:.178,v:77},{x:1.621,y:10.515,z:-.966,n:{x:.1081,y:.3658,z:.9244},type:"edge",size:.155,rot:.632,v:698},{x:2.153,y:2.539,z:-.323,n:{x:-.3011,y:.0953,z:.9488},type:"sloper",size:.242,rot:-.2,v:681},{x:5.848,y:8.974,z:-.792,n:{x:-.0283,y:-7e-4,z:.9996},type:"foot",size:.067,rot:.107,v:484},{x:2.318,y:3.12,z:-.335,n:{x:.0451,y:-.0323,z:.9985},type:"edge",size:.177,rot:-.063,v:848},{x:1.218,y:3.279,z:-.329,n:{x:.3255,y:-.186,z:.9271},type:"foot",size:.08,rot:1.185,v:834},{x:-.683,y:2.38,z:-.346,n:{x:.2329,y:.1479,z:.9612},type:"foot",size:.086,rot:-.582,v:649},{x:-2.316,y:6.791,z:-.625,n:{x:-.1004,y:.1434,z:.9846},type:"foot",size:.076,rot:.266,v:588},{x:.846,y:10.892,z:-.949,n:{x:.1023,y:.2993,z:.9487},type:"foot",size:.072,rot:-.655,v:386},{x:7.372,y:1.061,z:-.2,n:{x:.6811,y:.4318,z:.5913},type:"sloper",size:.245,rot:-.383,v:811},{x:.81,y:7.103,z:-.5,n:{x:-.0263,y:.0933,z:.9953},type:"foot",size:.089,rot:.644,v:344},{x:12.358,y:4.965,z:-.546,n:{x:-.1115,y:.0871,z:.9899},type:"foot",size:.081,rot:1.371,v:129},{x:12.422,y:3.376,z:-.268,n:{x:-.0638,y:.193,z:.9791},type:"edge",size:.179,rot:.36,v:14},{x:.301,y:1.292,z:-.384,n:{x:.2708,y:-.1502,z:.9508},type:"edge",size:.146,rot:.306,v:680},{x:13.543,y:3.153,z:-.221,n:{x:.2033,y:.0131,z:.979},type:"pocket",size:.131,rot:.288,v:586},{x:5.844,y:12.405,z:-1.017,n:{x:-.1661,y:.3509,z:.9216},type:"edge",size:.145,rot:-.375,v:26},{x:8.749,y:11.732,z:-.895,n:{x:.105,y:-.0997,z:.9895},type:"pocket",size:.129,rot:-.045,v:559},{x:2.816,y:6.698,z:-.646,n:{x:.0928,y:.0058,z:.9957},type:"edge",size:.14,rot:.161,v:901},{x:10.441,y:3.205,z:-.001,n:{x:.0975,y:-.0775,z:.9922},type:"pocket",size:.139,rot:-.047,v:479},{x:9.882,y:5.258,z:-.221,n:{x:.1237,y:.1554,z:.9801},type:"edge",size:.155,rot:.168,v:636},{x:11.382,y:8.893,z:-.948,n:{x:.2233,y:-.2535,z:.9412},type:"edge",size:.147,rot:.604,v:131},{x:1.23,y:3.868,z:-.327,n:{x:.1265,y:.0604,z:.9901},type:"edge",size:.161,rot:.179,v:637},{x:-1.244,y:12.331,z:-.866,n:{x:.1046,y:.0687,z:.9921},type:"edge",size:.17,rot:-.58,v:761},{x:11.577,y:3.016,z:-.029,n:{x:.0731,y:.2185,z:.9731},type:"foot",size:.065,rot:-.421,v:791},{x:4.558,y:.355,z:-.033,n:{x:-.1398,y:.059,z:.9884},type:"pocket",size:.141,rot:-.299,v:722},{x:10.139,y:11.915,z:-1.147,n:{x:-.0451,y:.3569,z:.9331},type:"foot",size:.067,rot:.575,v:409},{x:-1.961,y:1.384,z:-.172,n:{x:.2784,y:.0876,z:.9565},type:"edge",size:.179,rot:.079,v:66},{x:13.102,y:5.954,z:-.604,n:{x:-.3503,y:.2544,z:.9014},type:"edge",size:.151,rot:.575,v:296},{x:-.618,y:3.166,z:-.316,n:{x:.1802,y:.1787,z:.9673},type:"foot",size:.071,rot:-.421,v:827},{x:12.048,y:11.809,z:-1.139,n:{x:-.2401,y:.1059,z:.965},type:"foot",size:.077,rot:-1.114,v:647},{x:9.102,y:12.098,z:-1.033,n:{x:.326,y:.1265,z:.9369},type:"foot",size:.08,rot:.998,v:903},{x:7.208,y:10.151,z:-.77,n:{x:-.029,y:.1967,z:.98},type:"foot",size:.067,rot:-.752,v:624},{x:-.535,y:1.353,z:-.309,n:{x:.2113,y:.1697,z:.9626},type:"pocket",size:.134,rot:-.007,v:75},{x:11.735,y:2.291,z:-.018,n:{x:-.127,y:.1169,z:.985},type:"pocket",size:.137,rot:-.32,v:642},{x:3.841,y:8.662,z:-.747,n:{x:.2062,y:.1527,z:.9665},type:"foot",size:.07,rot:-1.068,v:738},{x:2.707,y:7.244,z:-.609,n:{x:.2682,y:.0302,z:.9629},type:"edge",size:.145,rot:.541,v:70},{x:6.423,y:12.201,z:-.948,n:{x:-.2368,y:.0172,z:.9714},type:"pocket",size:.15,rot:-.429,v:980},{x:4.732,y:1.387,z:.143,n:{x:-.5031,y:0,z:.8642},type:"edge",size:.141,rot:.326,v:671},{x:3.548,y:5.695,z:-.644,n:{x:-.2304,y:-.0442,z:.9721},type:"edge",size:.141,rot:-.442,v:540},{x:-1.408,y:2.327,z:-.211,n:{x:.1429,y:.1569,z:.9772},type:"pocket",size:.13,rot:-.596,v:161},{x:13.325,y:5.153,z:-.421,n:{x:-.1997,y:.1786,z:.9634},type:"sloper",size:.232,rot:.195,v:233},{x:5.159,y:11.178,z:-1.137,n:{x:.0079,y:.1088,z:.994},type:"foot",size:.081,rot:1.374,v:388},{x:-.864,y:6.405,z:-.616,n:{x:.1054,y:.1966,z:.9748},type:"pocket",size:.141,rot:.643,v:633},{x:13.052,y:10.959,z:-.803,n:{x:-.0883,y:.1108,z:.9899},type:"foot",size:.079,rot:.783,v:606},{x:8.751,y:9.165,z:-1.035,n:{x:-.12,y:.2353,z:.9645},type:"foot",size:.07,rot:-.739,v:900},{x:14.401,y:1.54,z:.084,n:{x:.207,y:-.0156,z:.9782},type:"edge",size:.152,rot:-.556,v:368},{x:6.791,y:5.185,z:-.357,n:{x:.1667,y:.1534,z:.974},type:"edge",size:.171,rot:.556,v:834},{x:13.71,y:5.368,z:-.361,n:{x:.0394,y:-.0148,z:.9991},type:"sloper",size:.222,rot:.307,v:504},{x:8.617,y:11.071,z:-.801,n:{x:.1285,y:.1915,z:.973},type:"foot",size:.084,rot:.042,v:996},{x:.124,y:2.62,z:-.43,n:{x:.3487,y:-.1257,z:.9288},type:"foot",size:.07,rot:-.036,v:903},{x:-1.873,y:2.031,z:-.164,n:{x:.0649,y:-.12,z:.9907},type:"edge",size:.158,rot:-.276,v:336},{x:8.324,y:6.328,z:-.62,n:{x:.1118,y:.0289,z:.9933},type:"edge",size:.158,rot:.251,v:812},{x:11.03,y:11.06,z:-.874,n:{x:-.1679,y:.0204,z:.9856},type:"pocket",size:.137,rot:.508,v:69},{x:5.731,y:.406,z:.278,n:{x:-.1925,y:-.0579,z:.9796},type:"edge",size:.149,rot:.511,v:64},{x:12.384,y:6.23,z:-.78,n:{x:.0043,y:.1831,z:.9831},type:"pocket",size:.128,rot:.695,v:85},{x:10.563,y:9.657,z:-.738,n:{x:-.2312,y:-.0217,z:.9727},type:"sloper",size:.253,rot:.653,v:983},{x:2.655,y:6.254,z:-.618,n:{x:.138,y:-.0073,z:.9904},type:"sloper",size:.205,rot:.681,v:711},{x:2.342,y:7.567,z:-.539,n:{x:.2652,y:.0858,z:.9604},type:"edge",size:.151,rot:.071,v:526},{x:12.38,y:9.318,z:-.928,n:{x:-5e-4,y:.074,z:.9973},type:"edge",size:.164,rot:.591,v:941},{x:7.373,y:5.093,z:-.367,n:{x:-.1574,y:.1348,z:.9783},type:"pocket",size:.139,rot:.057,v:286},{x:10.644,y:1.728,z:-.123,n:{x:-.0118,y:-.2449,z:.9695},type:"edge",size:.178,rot:-.525,v:51},{x:10.62,y:2.259,z:-.042,n:{x:-.2017,y:-.2499,z:.947},type:"edge",size:.157,rot:.699,v:977},{x:14.306,y:11.727,z:-1.031,n:{x:-.2463,y:.3277,z:.9121},type:"sloper",size:.208,rot:-.11,v:489},{x:14.055,y:11.03,z:-.823,n:{x:.0515,y:.2327,z:.9712},type:"sloper",size:.209,rot:.362,v:450},{x:6.45,y:5.126,z:-.352,n:{x:-.1415,y:.1083,z:.984},type:"foot",size:.072,rot:-.38,v:187},{x:-.83,y:8.928,z:-.883,n:{x:-.2035,y:.3686,z:.907},type:"sloper",size:.252,rot:-.482,v:491},{x:3.071,y:5.208,z:-.721,n:{x:-.1369,y:.0656,z:.9884},type:"sloper",size:.225,rot:.348,v:201},{x:14.232,y:8.07,z:-.636,n:{x:.0257,y:.2781,z:.9602},type:"edge",size:.162,rot:-.388,v:540},{x:12.806,y:8.033,z:-.769,n:{x:-.0183,y:.0326,z:.9993},type:"foot",size:.081,rot:1.053,v:174},{x:13.547,y:7.637,z:-.744,n:{x:-.1171,y:-.084,z:.9896},type:"foot",size:.067,rot:-.81,v:586},{x:7.988,y:12.375,z:-.883,n:{x:-.0971,y:.0083,z:.9952},type:"edge",size:.151,rot:-.04,v:136},{x:-1.539,y:7.192,z:-.687,n:{x:.1433,y:-.0149,z:.9896},type:"foot",size:.089,rot:-.964,v:307},{x:10.329,y:2.682,z:-.094,n:{x:-.3751,y:-.0173,z:.9268},type:"foot",size:.083,rot:.1,v:855},{x:7.009,y:5.907,z:-.434,n:{x:-.4731,y:-.3873,z:.7913},type:"sloper",size:.226,rot:.195,v:914},{x:13.746,y:6.837,z:-.613,n:{x:-.4622,y:.3141,z:.8293},type:"pocket",size:.13,rot:.314,v:623},{x:-.639,y:4.774,z:-.35,n:{x:.0765,y:.1137,z:.9906},type:"foot",size:.081,rot:1.461,v:140}],canyon:[{x:7.864,y:10.635,z:-.506,n:{x:-.16,y:.0727,z:.9844},type:"sloper",size:.203,rot:.031,v:278},{x:-.462,y:4.642,z:-.19,n:{x:.2139,y:.0979,z:.9719},type:"edge",size:.177,rot:.327,v:295},{x:9.722,y:2.085,z:-.235,n:{x:.1003,y:-.1652,z:.9811},type:"pocket",size:.122,rot:.296,v:5},{x:14.98,y:1.899,z:.024,n:{x:.0206,y:.4502,z:.8927},type:"pocket",size:.122,rot:.63,v:146},{x:14.254,y:7.324,z:-.44,n:{x:.1291,y:-.1839,z:.9744},type:"edge",size:.173,rot:.342,v:284},{x:.857,y:8.218,z:-.328,n:{x:.0719,y:-.0568,z:.9958},type:"foot",size:.071,rot:-.232,v:999},{x:1.77,y:7.803,z:-.301,n:{x:.1287,y:-.2771,z:.9522},type:"pocket",size:.13,rot:-.013,v:82},{x:5.743,y:8.813,z:-.399,n:{x:.0144,y:.3657,z:.9306},type:"foot",size:.066,rot:.691,v:205},{x:14.722,y:4.259,z:-.222,n:{x:-.2944,y:.2896,z:.9107},type:"edge",size:.175,rot:.259,v:721},{x:10.244,y:2.921,z:-.217,n:{x:-.1749,y:.0927,z:.9802},type:"edge",size:.14,rot:-.609,v:155},{x:14.105,y:5.35,z:-.187,n:{x:-.1964,y:-.015,z:.9804},type:"edge",size:.148,rot:-.329,v:41},{x:7.924,y:5.883,z:-.088,n:{x:-.018,y:-.1637,z:.9863},type:"pocket",size:.124,rot:.062,v:773},{x:6.202,y:6.47,z:-.121,n:{x:-.1264,y:-.0471,z:.9909},type:"edge",size:.18,rot:-.671,v:345},{x:.458,y:11.628,z:-.283,n:{x:-.0841,y:.2965,z:.9513},type:"sloper",size:.221,rot:-.519,v:288},{x:10.753,y:6.068,z:-.179,n:{x:-.0112,y:.1826,z:.9831},type:"edge",size:.178,rot:-.308,v:16},{x:6.935,y:3.284,z:-.032,n:{x:.2222,y:.2805,z:.9338},type:"sloper",size:.255,rot:-.336,v:491},{x:7.812,y:9.249,z:-.346,n:{x:-.0486,y:.2371,z:.9703},type:"foot",size:.085,rot:-1.104,v:867},{x:-.753,y:9.588,z:-.397,n:{x:.111,y:.2969,z:.9484},type:"pocket",size:.128,rot:-.6,v:841},{x:.616,y:9.2,z:-.444,n:{x:.0909,y:.0793,z:.9927},type:"foot",size:.075,rot:-.205,v:13},{x:14.005,y:2.954,z:-.287,n:{x:-.1686,y:.1927,z:.9667},type:"edge",size:.154,rot:-.016,v:895},{x:6.968,y:8.501,z:-.258,n:{x:-.1957,y:.0519,z:.9793},type:"sloper",size:.25,rot:-.189,v:185},{x:11.325,y:.571,z:-.012,n:{x:-.0666,y:-.0465,z:.9967},type:"sloper",size:.236,rot:.508,v:639},{x:10.657,y:7.345,z:-.173,n:{x:.0946,y:-.0742,z:.9928},type:"foot",size:.084,rot:-1.381,v:721},{x:11.085,y:.818,z:-.007,n:{x:-.0419,y:.1201,z:.9919},type:"foot",size:.084,rot:1.461,v:106},{x:-.695,y:4.32,z:-.147,n:{x:.2396,y:.1621,z:.9572},type:"pocket",size:.148,rot:.243,v:821},{x:5.787,y:6.156,z:-.158,n:{x:.011,y:-.0976,z:.9952},type:"foot",size:.08,rot:1.358,v:688},{x:-.917,y:10.029,z:-.317,n:{x:.0674,y:.1386,z:.988},type:"foot",size:.079,rot:.248,v:256},{x:7.828,y:6.434,z:.006,n:{x:.1064,y:-.0369,z:.9936},type:"edge",size:.169,rot:.682,v:509},{x:-.813,y:3.45,z:-.113,n:{x:.3049,y:.336,z:.8912},type:"pocket",size:.138,rot:.674,v:345},{x:3.202,y:3.906,z:-.19,n:{x:.0581,y:.068,z:.996},type:"edge",size:.162,rot:.661,v:634},{x:8.623,y:11.028,z:-.429,n:{x:.0775,y:-.5297,z:.8446},type:"edge",size:.155,rot:-.181,v:864},{x:11.976,y:7.51,z:-.211,n:{x:.0122,y:.1931,z:.9811},type:"sloper",size:.249,rot:.318,v:39},{x:7.15,y:7.151,z:-.059,n:{x:-.0161,y:-.3505,z:.9364},type:"edge",size:.14,rot:.378,v:263},{x:4.643,y:10.196,z:-.422,n:{x:.0182,y:-.2102,z:.9775},type:"foot",size:.071,rot:.823,v:544},{x:-1.07,y:6.54,z:-.284,n:{x:.3249,y:.1485,z:.934},type:"foot",size:.088,rot:-.438,v:329},{x:-.193,y:7.021,z:-.455,n:{x:-.1428,y:.3777,z:.9149},type:"foot",size:.077,rot:1.191,v:913},{x:14.462,y:9.482,z:-.47,n:{x:.0516,y:-.1549,z:.9866},type:"sloper",size:.202,rot:.078,v:133},{x:5.932,y:9.234,z:-.523,n:{x:-.0519,y:-.0942,z:.9942},type:"edge",size:.146,rot:-.268,v:241},{x:-.253,y:2.398,z:-.053,n:{x:.1717,y:-.0108,z:.9851},type:"pocket",size:.147,rot:-.302,v:608},{x:.22,y:4.415,z:-.342,n:{x:.1718,y:.3301,z:.9282},type:"edge",size:.148,rot:.056,v:978},{x:10.354,y:3.381,z:-.264,n:{x:-.1717,y:.0955,z:.9805},type:"edge",size:.175,rot:.594,v:151},{x:5.605,y:2.928,z:-.019,n:{x:-.2592,y:.069,z:.9633},type:"edge",size:.155,rot:.147,v:562},{x:2.946,y:8.477,z:-.362,n:{x:.0757,y:.2545,z:.9641},type:"edge",size:.16,rot:.188,v:74},{x:3.466,y:8.544,z:-.406,n:{x:.0273,y:.289,z:.9569},type:"foot",size:.068,rot:.987,v:538},{x:14.984,y:3.025,z:-.064,n:{x:-.1734,y:-.0896,z:.9808},type:"edge",size:.18,rot:.546,v:338},{x:-1.271,y:4.179,z:-.023,n:{x:.0841,y:.1658,z:.9826},type:"pocket",size:.132,rot:-.169,v:694},{x:8.392,y:10.313,z:-.402,n:{x:-.052,y:.183,z:.9817},type:"sloper",size:.227,rot:.275,v:937},{x:6.992,y:5.606,z:.018,n:{x:-.0716,y:.2414,z:.9678},type:"pocket",size:.13,rot:-.018,v:946},{x:6.325,y:4.322,z:-.011,n:{x:.0809,y:.0828,z:.9933},type:"pocket",size:.125,rot:.227,v:556},{x:15.09,y:5.194,z:.043,n:{x:-.1698,y:.2064,z:.9636},type:"sloper",size:.239,rot:.359,v:574},{x:7.866,y:.723,z:.195,n:{x:-.1351,y:.3192,z:.938},type:"foot",size:.088,rot:-1.12,v:61},{x:10.957,y:2.656,z:-.263,n:{x:.2938,y:-.0711,z:.9532},type:"edge",size:.17,rot:.017,v:514},{x:8.855,y:5.548,z:-.165,n:{x:.0431,y:.2075,z:.9773},type:"foot",size:.067,rot:.366,v:623},{x:3.112,y:7.761,z:-.35,n:{x:.1136,y:-.3553,z:.9278},type:"edge",size:.147,rot:.624,v:184},{x:10.52,y:11.652,z:-.417,n:{x:-.0353,y:.2375,z:.9707},type:"edge",size:.175,rot:-.18,v:84},{x:-2.011,y:9.743,z:-.321,n:{x:.0483,y:.0151,z:.9987},type:"sloper",size:.251,rot:.311,v:987},{x:1.758,y:6.46,z:-.11,n:{x:-.1173,y:.0158,z:.993},type:"sloper",size:.201,rot:-.095,v:126},{x:-.218,y:9.207,z:-.453,n:{x:-.0688,y:-.0973,z:.9929},type:"foot",size:.083,rot:.667,v:414},{x:13.583,y:4.949,z:-.184,n:{x:.2067,y:-.1267,z:.9702},type:"edge",size:.146,rot:-.559,v:17},{x:-.448,y:5.477,z:-.296,n:{x:.0059,y:.1335,z:.991},type:"edge",size:.157,rot:.262,v:517},{x:4.632,y:8.321,z:-.284,n:{x:-.1511,y:.1522,z:.9767},type:"pocket",size:.127,rot:-.302,v:778},{x:4.006,y:10.356,z:-.372,n:{x:-.029,y:-.1688,z:.9852},type:"edge",size:.154,rot:.338,v:848},{x:8.15,y:9.395,z:-.32,n:{x:-.1233,y:.3971,z:.9095},type:"pocket",size:.126,rot:-.51,v:167},{x:10.212,y:8.613,z:-.088,n:{x:.25,y:-.0298,z:.9678},type:"foot",size:.077,rot:-.992,v:166},{x:2.189,y:7.3,z:-.293,n:{x:.1496,y:.0022,z:.9887},type:"pocket",size:.136,rot:.074,v:165},{x:9.029,y:.967,z:.018,n:{x:.1155,y:.4184,z:.9009},type:"pocket",size:.121,rot:-.434,v:212},{x:-.625,y:.4,z:.292,n:{x:-.057,y:-.0647,z:.9963},type:"sloper",size:.253,rot:.482,v:44},{x:6.475,y:.921,z:-.017,n:{x:-.1718,y:.3174,z:.9326},type:"edge",size:.154,rot:.305,v:967},{x:2.564,y:4.081,z:-.293,n:{x:-.1085,y:.1212,z:.9867},type:"sloper",size:.235,rot:-.395,v:416},{x:2.6,y:4.721,z:-.27,n:{x:-.0115,y:-.088,z:.9961},type:"foot",size:.088,rot:-1.315,v:503},{x:11.626,y:9.495,z:-.254,n:{x:.0122,y:.0938,z:.9955},type:"pocket",size:.146,rot:-.255,v:678},{x:11.104,y:1.395,z:-.045,n:{x:.0988,y:-.0579,z:.9934},type:"pocket",size:.134,rot:-.668,v:152},{x:3.396,y:2.075,z:-.227,n:{x:-.0733,y:.0212,z:.9971},type:"edge",size:.167,rot:.491,v:279},{x:14.813,y:2.432,z:-.028,n:{x:-.0711,y:.116,z:.9907},type:"foot",size:.083,rot:1.277,v:59},{x:.11,y:9.571,z:-.449,n:{x:-.0224,y:.1907,z:.9814},type:"foot",size:.065,rot:1.185,v:420},{x:11.471,y:7.19,z:-.227,n:{x:-.1076,y:-.2513,z:.9619},type:"sloper",size:.224,rot:.092,v:655},{x:8.687,y:8.783,z:-.097,n:{x:.0286,y:.2711,z:.9621},type:"edge",size:.142,rot:.075,v:386},{x:-.549,y:8.641,z:-.322,n:{x:.1083,y:.2542,z:.9611},type:"foot",size:.087,rot:.956,v:220},{x:6.457,y:3.174,z:.056,n:{x:.0199,y:.1657,z:.986},type:"sloper",size:.235,rot:.144,v:407},{x:-1.049,y:7.995,z:-.274,n:{x:.0681,y:-.1386,z:.988},type:"pocket",size:.124,rot:-.482,v:993},{x:1.898,y:4.591,z:-.319,n:{x:.1541,y:-.111,z:.9818},type:"foot",size:.068,rot:.606,v:311},{x:2.032,y:11.461,z:-.266,n:{x:-.069,y:.1385,z:.988},type:"foot",size:.085,rot:-.404,v:129},{x:7.406,y:2.464,z:.05,n:{x:-.2524,y:-.0176,z:.9675},type:"foot",size:.09,rot:-.151,v:35},{x:6.975,y:1.074,z:-.012,n:{x:-.1804,y:.3601,z:.9153},type:"foot",size:.072,rot:-.244,v:106},{x:-2.068,y:4.618,z:.019,n:{x:.0011,y:-.1234,z:.9924},type:"pocket",size:.141,rot:-.461,v:979},{x:15.171,y:9.699,z:-.387,n:{x:-.0143,y:-.6414,z:.7671},type:"pocket",size:.125,rot:-.464,v:943},{x:15.025,y:10.903,z:-.271,n:{x:.2687,y:.0276,z:.9628},type:"foot",size:.065,rot:.278,v:905},{x:4.054,y:9.815,z:-.512,n:{x:.0583,y:-.5122,z:.8569},type:"foot",size:.071,rot:.432,v:38},{x:2.011,y:10.734,z:-.347,n:{x:.0241,y:.0305,z:.9992},type:"foot",size:.075,rot:-1.387,v:741},{x:-.118,y:10.806,z:-.426,n:{x:.0781,y:.065,z:.9948},type:"pocket",size:.144,rot:-.072,v:84}]},npc:{id:"npc",holds:[{x:8.617,y:1.7,z:.085,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.207,rot:0,v:730,start:!0},{x:9.017,y:1.8,z:.09,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.189,rot:-.197,v:707,start:!0},{x:8.455,y:.42,z:.019,n:{x:0,y:-.0444,z:.999},type:"foot",size:.084,rot:.164,v:923,startFoot:!0},{x:8.865,y:.36,z:.016,n:{x:0,y:-.0444,z:.999},type:"foot",size:.084,rot:-1.172,v:260,startFoot:!0},{x:8.732,y:2.265,z:.124,n:{x:.0056,y:-.069,z:.9976},type:"jug",size:.188,rot:-.019,v:255},{x:8.947,y:1.034,z:.05,n:{x:-.0263,y:-.0999,z:.9947},type:"foot",size:.075,rot:-.028,v:109},{x:8.313,y:1.084,z:.048,n:{x:0,y:-.0444,z:.999},type:"foot",size:.082,rot:-1.293,v:585},{x:8.894,y:2.757,z:.157,n:{x:.0056,y:-.069,z:.9976},type:"edge",size:.179,rot:.272,v:832},{x:9.017,y:1.555,z:.081,n:{x:-.0319,y:-.0152,z:.9994},type:"foot",size:.081,rot:-.964,v:805},{x:8.286,y:1.559,z:.064,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.084,rot:-1.326,v:265},{x:8.854,y:3.235,z:.163,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.204,rot:.014,v:43},{x:8.368,y:2.051,z:.094,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.079,rot:.673,v:655},{x:9.066,y:3.71,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"edge",size:.166,rot:.696,v:493},{x:8.394,y:2.52,z:.118,n:{x:-.0719,y:-.0475,z:.9963},type:"foot",size:.078,rot:.679,v:319},{x:8.741,y:4.198,z:.143,n:{x:-.0651,y:.0131,z:.9978},type:"jug",size:.202,rot:-.014,v:562},{x:8.098,y:3.001,z:.116,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.082,rot:1.081,v:638},{x:8.965,y:4.676,z:.168,n:{x:-.05,y:-.1577,z:.9862},type:"edge",size:.16,rot:.49,v:346},{x:8.276,y:3.496,z:.121,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.085,rot:.008,v:715},{x:8.672,y:5.164,z:.253,n:{x:-.095,y:-.2388,z:.9664},type:"jug",size:.198,rot:-.048,v:870},{x:8.684,y:5.518,z:.342,n:{x:-.095,y:-.2388,z:.9664},type:"edge",size:.143,rot:-.227,v:128},{x:8.223,y:4.181,z:.113,n:{x:-.0506,y:-.0122,z:.9986},type:"foot",size:.074,rot:.188,v:422},{x:8.539,y:5.994,z:.443,n:{x:-.0073,y:-.1954,z:.9807},type:"edge",size:.175,rot:.561,v:159},{x:8.327,y:4.783,z:.153,n:{x:-.05,y:-.1577,z:.9862},type:"foot",size:.089,rot:-.433,v:515},{x:8.833,y:6.341,z:.496,n:{x:-.0069,y:-.1442,z:.9895},type:"jug",size:.186,rot:.176,v:244},{x:8.622,y:6.6,z:.529,n:{x:-.0846,y:-.1239,z:.9887},type:"top",size:.256,rot:-.198,v:326,finish:!0},{x:9.483,y:3.518,z:.167,n:{x:-8e-4,y:-.0028,z:1},type:"edge",size:.141,rot:.379,v:473,extra:!0},{x:9.219,y:4.009,z:.168,n:{x:-8e-4,y:-.0028,z:1},type:"jug",size:.202,rot:-.002,v:480,extra:!0},{x:8.519,y:3.111,z:.142,n:{x:-.0651,y:.0131,z:.9978},type:"foot",size:.083,rot:.745,v:467,extra:!0}],beta:[["LH",4],["RF",5],["LF",6],["RH",7],["RF",8],["LF",9],["LH",10],["RF",1],["LF",11],["RH",12],["RF",4],["LF",13],["LH",14],["RF",7],["LF",15],["RH",16],["RF",10],["LF",17],["LH",18],["RF",12],["RH",19],["LF",20],["RF",14],["LH",21],["LF",22],["RF",16],["RH",23],["LH",24],["RF",18],["RH",24]],start:{LH:0,RH:1,LF:2,RF:3},top:24,seed:9101}};var Qe=["LH","RH","LF","RF"],Re=i=>i[1]==="H",os=i=>i[0]==="L"?-1:1,ha=i=>i==="LH"?"RH":"LH";function o0(i=1){let t=i;return{scale:t,ps:.465*t,sh:.175*t,hh:.085*t,hipDrop:.05*t,upperArm:.29*t,foreArm:.32*t,thigh:.43*t,shin:.42*t,armMax:.6*t,armMin:.2*t,legMax:.835*t,legMin:.38*t,stepMax:.2*t,crossMax:.25*t,crossSlope:.5,hipZ:.23,shoulderZ:.3,ankleUp:.055*t,ankleOut:.125*t,ankleTurn:.075*t}}var g_={jug:.15,top:.12,edge:.55,sloper:.8,pinch:.65,pocket:.8,crimp:1,foot:1.7};function a0(i,t,e){let n=t.n,s=Re(i),r=e?os(i)*Math.min(.05,t.size*.3):0,o=s?t.size*.42:t.size*.35,a=s?t.size*.18:t.size*.25;return{x:t.x+n.x*o+r,y:t.y+n.y*o+a,z:t.z+n.z*o}}function y_(i,t,e,n=0){return{x:t.x+e.x*i.ankleOut+n*i.ankleTurn,y:t.y+e.y*i.ankleOut+i.ankleUp,z:t.z+e.z*i.ankleOut}}function rs(i,t,e,n,s={}){let d=i.armMax*.95,p=i.legMax*.88,f=0,g=0,x=0,m=0,u=0;for(let K of e){let O=Re(K.limb)?.55:1;g+=K.p.x*O,f+=O,Re(K.limb)&&(x+=K.p.x,m+=K.p.y,u++)}g=f?g/f:n.x;let y=e.map(K=>os(K.limb)),v=e.map(K=>Re(K.limb));function _(K,O,q){let ot=Math.cos(q),X=Math.sin(q),k=O*1,Y=t.z(K,O)+i.hipZ,ht=K-X*i.ps,it=O+ot*i.ps,_t=t.z(ht,it)+i.shoulderZ;for(let ft=0;ft<e.length;ft++){let gt=e[ft].p,bt=y[ft];if(v[ft]){let Ut=ht+ot*bt*i.sh,St=it+X*bt*i.sh,Lt=Math.hypot(gt.x-Ut,gt.y-St,gt.z-_t);Lt>i.armMax&&(k+=500*(Lt-i.armMax)**2),Lt<i.armMin&&(k+=500*(i.armMin-Lt)**2),Lt<d&&(k+=1.5*(d-Lt)**2)}else{let Ut=K+ot*bt*i.hh+X*i.hipDrop,St=O+X*bt*i.hh-ot*i.hipDrop,Lt=Math.hypot(gt.x-Ut,gt.y-St,gt.z-Y);Lt>i.legMax&&(k+=500*(Lt-i.legMax)**2),Lt<i.legMin&&(k+=500*(i.legMin-Lt)**2),Lt<p&&(k+=3.6*(p-Lt)**2);let Ht=gt.y-St;Ht>i.stepMax&&(k+=500*(Ht-i.stepMax)**2);let $=-bt*(gt.x-Ut)-i.crossMax-i.crossSlope*Math.max(0,-Ht);$>0&&(k+=500*$*$)}}let Et=0;if(u){let ft=x/u-K,gt=m/u-O;Et=Math.max(-.55,Math.min(.55,Math.atan2(-ft,Math.max(.2,gt))*.7))}return k+=.5*(q-Et)**2,k+=1.6*(K-g)**2,k}let S=n.x,b=n.y,M=n.th||0,E=_(S,b,M),C=.05,z=1e-4,P=s.iters||160;for(let K=0;K<P;K++){let O=(_(S+z,b,M)-_(S-z,b,M))/(2*z),q=(_(S,b+z,M)-_(S,b-z,M))/(2*z),ot=(_(S,b,M+z)-_(S,b,M-z))/(2*z),X=Math.hypot(O,q,ot);if(X<1e-7)break;let k=S-O/X*C,Y=b-q/X*C,ht=M-ot/X*C,it=_(k,Y,ht);if(it<E)S=k,b=Y,M=ht,E=it,C=Math.min(C*1.35,.25);else if(C*=.45,C<2e-5)break}let L=Math.cos(M),D=Math.sin(M),A=t.z(S,b)+i.hipZ,N=S-D*i.ps,W=b+L*i.ps,H=t.z(N,W)+i.shoulderZ,J=0,V=0,et=0,st={};for(let K=0;K<e.length;K++){let O=e[K].p,q=y[K],ot,X,k;if(v[K]){let Y=N+L*q*i.sh,ht=W+D*q*i.sh;ot=Math.hypot(O.x-Y,O.y-ht,O.z-H),X=i.armMax,k=i.armMin}else{let Y=S+L*q*i.hh+D*i.hipDrop,ht=b+D*q*i.hh-L*i.hipDrop;ot=Math.hypot(O.x-Y,O.y-ht,O.z-A),X=i.legMax,k=i.legMin,V=Math.max(V,O.y-ht-i.stepMax),et=Math.max(et,-q*(O.x-Y)-i.crossMax-i.crossSlope*Math.max(0,ht-O.y))}st[e[K].limb]=ot/X,J=Math.max(J,ot-X,k-ot)}let vt=Math.max(J,V,et);return{x:S,y:b,th:M,viol:vt,reachViol:J,stepViol:V,crossViol:et,ok:vt<.018,ext:st}}function Er(i,t,e){let n=[];for(let s of Qe){let r=t[s];if(r==null||r<0)continue;let o=e[r],a=!1;for(let c of Qe)c!==s&&t[c]===r&&(a=!0);let l=a0(s,o,a);n.push({limb:s,hold:r,p:Re(s)?l:y_(i,l,o.n,os(s)),toe:l})}return n}function Kf(i,t,e,n,s,r,o){let a=e[r];if(!a)return{ok:!1,reason:"none"};if(n[s]===r)return{ok:!1,reason:"same"};for(let p of Qe)if(!(p===s||n[p]!==r)&&Re(p)!==Re(s))return{ok:!1,reason:"occupied"};if(Re(s)&&n[ha(s)]==null)return{ok:!1,reason:"nohand"};let l={...n,[s]:r},c=p=>l[p]!=null?e[l[p]].x:null;if(c("LH")!=null&&c("RH")!=null&&c("LH")-c("RH")>.32)return{ok:!1,reason:"cross"};if(c("LF")!=null&&c("RF")!=null&&c("LF")-c("RF")>.26)return{ok:!1,reason:"cross"};if(!Re(s)){let p=Math.min(...["LH","RH"].filter(f=>l[f]!=null).map(f=>e[l[f]].y));if(a.y>p-.35)return{ok:!1,reason:"high"}}let h=Er(i,l,e),d=rs(i,t,h,o);if(!d.ok){let p=h.filter(m=>Re(m.limb)),f=p.reduce((m,u)=>m+u.p.x,0)/Math.max(1,p.length),g=p.reduce((m,u)=>m+u.p.y,0)/Math.max(1,p.length),x=rs(i,t,h,{x:f,y:g-.9*i.scale,th:0});x.viol<d.viol&&(d=x)}if(!d.ok){let p="reach";return!Re(s)&&Math.max(d.stepViol,d.crossViol)>=.018&&rs({...i,stepMax:1/0,crossMax:1/0},t,h,o).ok&&(p=d.crossViol>d.stepViol?"cross":"step"),{ok:!1,reason:p,pose:d}}return{ok:!0,pose:d,assign:l}}function c0(i,t,e,n,s=0,r=1){let o=0;for(let d of["LF","RF"])e[d]!=null&&o++;let a=["LH","RH"].filter(d=>e[d]!=null);if(!a.length)return-1;let c=(o===2?.45:o===1?.7:1.25)/a.length,h=o===0?.35:0;for(let d of a){let p=t[e[d]],f=g_[p.type]??.6,g=n&&n.ext&&n.ext[d]!=null?n.ext[d]:.9,x=g<.7?1+(.7-g)*1.6:1;h+=f*c*x}return h*=1-.3*s,.05-.11*h*r}var Qf={LH:0,RH:1,LF:0,RF:1},ua=class{constructor({wall:t,holds:e,dims:n,model:s,start:r,topId:o,npc:a=!1,pump:l=1,on:c=()=>{}}){this.pump=l,this.wall=t,this.holds=e,this.dims=n,this.model=s,this.startAssign={...r},this.topId=o,this.npc=a,this.on=c,this.eff={};for(let h of Qe)this.eff[h]={p:new w,n:new w(0,0,1),goal:new w,attached:!0,anim:null};this.focus=new w,this.back=new w(0,0,1),this._v=new w,this._v2=new w,this.pose={pelvis:new w,pelvisUp:new w(0,1,0),chestUp:new w(0,1,0),back:this.back,twist:0,breath:0,look:this.focus,wallZ:(h,d)=>this.wall.z(h,d),hands:[0,1].map(()=>({p:new w,n:new w(0,0,1),attached:!0,reaching:!1})),feet:[0,1].map(()=>({toe:new w,n:new w(0,0,1),attached:!0,reaching:!1}))},this.reset()}reset(t=this.startAssign){this.assign={...t};let e=this.holds[t.LF]||this.holds[t.LH],n=rs(this.dims,this.wall,Er(this.dims,this.assign,this.holds),{x:e.x+.2,y:e.y+.55,th:0});this.target=n,this.aim={x:n.x,y:n.y,th:n.th},this.shift=null,this.sag=0,this.body={x:n.x,y:n.y,th:n.th,vx:0,vy:0,vth:0},this.mode="climb",this.grip=1,this.chalkBoost=0,this.history=[],this.moves=0,this.slips=0,this.time=0,this.breath=0,this.queued=null,this.twist=0,this.fallT=0,this.tremble=0,this.idleT=0,this.rateCache=null;for(let s of Qe){let r=this.eff[s];r.anim=null,r.attached=this.assign[s]!=null,this.contactFor(s,r.p,r.n),r.goal.copy(r.p)}this.focus.set(n.x,n.y+.9,this.wall.z(n.x,n.y+.9)),this.reach=null,this.reachKey="",this.updateBack(1)}contactFor(t,e,n){let s=this.assign[t];if(s==null)return!1;let r=this.holds[s],o=!1;for(let l of Qe)l!==t&&this.assign[l]===s&&(o=!0);let a=a0(t,r,o);return e.set(a.x,a.y,a.z),n&&n.set(r.n.x,r.n.y,r.n.z),!0}bodyZ(t,e){let n=this.wall,s=.3;return(n.z(t,e)*2+n.z(t+s,e)+n.z(t-s,e)+n.z(t,e+s)+n.z(t,e-s))/6}shoulderPos(t,e,n=this.body){let{x:s,y:r,th:o}=n,a=this.dims,l=Math.cos(o),c=Math.sin(o),h=s-c*a.ps,d=r+l*a.ps,p=h+l*t*a.sh,f=d+c*t*a.sh;return e.set(p,f,this.bodyZ(p,f)+a.shoulderZ)}hipPos(t,e,n=this.body){let{x:s,y:r,th:o}=n,a=this.dims,l=Math.cos(o),c=Math.sin(o),h=s+l*t*a.hh,d=r+c*t*a.hh-.05;return e.set(h,d,this.bodyZ(h,d)+a.hipZ)}pathAt(t,e,n,s){return s.lerpVectors(e.from,e.to,zn(n)).addScaledVector(e.toN,Math.sin(Math.PI*n)*e.lift),Re(t)&&(s.y+=Math.sin(Math.PI*n)*.03),s}planDetour(t,e){let n=Re(t),s=os(t),r=this.dims,o=this.body,a=this.target,l=(n?.27:.42)*r.scale,c=this.shift&&this.shift.limb===t?this.shift:null,[h,d]=this.mode==="recover"?[3.2,.9]:[5.4,.74],p=new w,f=new w,g={x:o.x,y:o.y,th:o.th},x=o.vx,m=o.vy,u=o.vth,y=this.sag,v=1/0,_=.5,S=0,b=0,M=0,E=1/60,C=e.delay+e.dur*.9;for(let N=E;N<=C;N+=E){let W=a.x,H=a.y,J=a.th;if(c){let st=zn(Dt(N/(e.delay+e.dur*.35),0,1)),vt=zn(Dt((N-e.delay-e.dur*.3)/(e.dur*.7),0,1)),K=c.from.x+(c.mid.x-c.from.x)*st,O=c.from.y+(c.mid.y-c.from.y)*st,q=c.from.th+(c.mid.th-c.from.th)*st;W=K+(a.x-K)*vt,H=O+(a.y-O)*vt,J=q+(a.th-q)*vt}y*=Math.exp(-E/.9),x+=(h*h*(W-g.x)-2*d*h*x)*E,m+=(h*h*(H-y-g.y)-2*d*h*m)*E,u+=(h*h*(J-g.th)-2*d*h*u)*E,g.x+=x*E,g.y+=m*E,g.th+=u*E;let V=(N-e.delay)/e.dur;if(V<.1)continue;n?this.shoulderPos(s,f,g):this.hipPos(s,f,g),this.pathAt(t,e,V,p);let et=p.distanceTo(f);et<v&&(v=et,_=V,S=p.x-f.x,b=p.y-f.y,M=p.z-f.z)}if(v>=l)return;let z=Math.hypot(S,b),P=Math.sqrt(Math.max(0,l*l-M*M)),L=S/z,D=b/z,A=P-z;z>.04*r.scale||(L=0,D=-1,A=P+b),e.detour=new w(L*A,D*A,0),e.peak=Dt(_,.2,.8)}danglePos(t,e){let n=os(t);return Re(t)?(this.shoulderPos(n,e),e.add(this._v2.set(n*.1,-.55,.16))):(this.hipPos(n,e),e.add(this._v2.set(n*.12,-.8,.05)))}effectiveAssign(){let t={};for(let e of Qe)this.assign[e]!=null&&this.eff[e].attached&&(t[e]=this.assign[e]);return t}isBusy(){if(this.mode!=="climb")return!0;for(let t of Qe)if(this.eff[t].anim)return!0;return!1}check(t,e){return Kf(this.dims,this.wall,this.holds,this.assign,t,e,this.target)}chooseLimb(t){let e=this.holds[t],n=null,s=1/0,r=this.target.y;for(let o of Qe){if(this.assign[o]===t)continue;let a=this.check(o,t);if(!a.ok)continue;let l=this.holds[this.assign[o]],c=e.y-r,h=0;if(Re(o)){h+=c>.25?0:1.6+(.25-c)*2;let d=this.holds[this.assign[ha(o)]];d&&(o==="LH"&&e.x>d.x+.06&&(h+=.7),o==="RH"&&e.x<d.x-.06&&(h+=.7),h+=(l.y-d.y)*.8),this.assign[ha(o)]===t&&(h-=.4)}else{h+=c<-.05?0:1.4+c*2;let d=o==="LF"?"RF":"LF",p=this.holds[this.assign[d]];p&&(o==="LF"&&e.x>p.x+.1&&(h+=.5),o==="RF"&&e.x<p.x-.1&&(h+=.5),h+=(l.y-p.y)*.6)}h+=Math.hypot(e.x-l.x,e.y-l.y)*.5,h-=c0(this.dims,this.holds,a.assign,a.pose,0,this.pump)*4,h<s&&(s=h,n={limb:o,r:a})}return n}requestMove(t,e,n){if(this.mode!=="climb")return{ok:!1,reason:"mode"};if(this.isBusy())return this.queued={limb:t,holdId:e},{ok:!0,queued:!0};let s=n||this.check(t,e);return s.ok?(this.startMove(t,e,s),s):(this.reject(t,e,s.reason),s)}startMove(t,e,n){let s=this.eff[t],r=s.p.clone();this.assign=n.assign,this.target=n.pose,this.rateCache=null,s.attached=!1;let o=new w,a=new w;this.contactFor(t,o,a);let l=r.distanceTo(o),c=Re(t),h={...n.assign};delete h[t];let d=this.aim,p=rs(this.dims,this.wall,Er(this.dims,h,this.holds),{x:d.x,y:d.y,th:d.th},{iters:90});this.shift={from:{x:d.x,y:d.y,th:d.th},mid:p.viol<.06?p:n.pose,limb:t},s.anim={kind:"move",t:0,delay:c?.26:.2,dur:(c?.44:.36)+l*(c?.5:.42),from:r,to:o,toN:a,lift:c?.1+l*.06:.075,hold:e},this.planDetour(t,s.anim);let f=this.holds[e];this.focus.set(f.x,f.y,f.z),this.idleT=0,this.on("lift",{limb:t,hold:e})}forceMove(t,e){let n={...this.assign,[t]:e},s=rs(this.dims,this.wall,Er(this.dims,n,this.holds),this.target);this.startMove(t,e,{ok:!0,assign:n,pose:s})}reject(t,e,n){if(this.isBusy())return;let s=this.eff[t],r=this.holds[e],o=new w(r.x,r.y,r.z),a=s.p.clone();if(!(n==="reach"||n==="high"||n==="step")){this.on("reject",{limb:t,hold:e,reason:n});return}s.attached=!1,s.anim={kind:"reject",t:0,delay:.05,dur:.75,from:a,to:a.clone().lerp(o,.45),toN:s.n.clone(),lift:.08,hold:this.assign[t]},this.focus.copy(o),this.on("reject",{limb:t,hold:e,reason:n})}chalk(t){if(this.isBusy()||this.assign.LH==null||this.assign.RH==null)return!1;let e=t&&Re(t)?t:null;if(!e){let s=o=>this.holds[this.assign[o]].type,r={jug:0,top:0,edge:1,pinch:1.2,sloper:1.5,pocket:1.5,crimp:2,foot:3};e=(r[s("LH")]??1)<=(r[s("RH")]??1)?"RH":"LH"}this.assign[e],this.assign[ha(e)];let n=this.eff[e];return n.attached=!1,n.anim={kind:"chalk",t:0,delay:.05,dur:1.55,from:n.p.clone(),toN:n.n.clone(),hold:this.assign[e],dipped:!1},this.rateCache=null,this.on("chalkStart",{limb:e}),!0}pods(t){if(this.isBusy()||this.mode!=="climb"||this.assign.LH==null||this.assign.RH==null)return!1;let e=t&&Re(t)?t:null;if(!e){let s=o=>this.holds[this.assign[o]].type,r={jug:0,top:0,edge:1,pinch:1.2,sloper:1.5,pocket:1.5,crimp:2,foot:3};e=(r[s("LH")]??1)<=(r[s("RH")]??1)?"RH":"LH"}let n=this.eff[e];return n.attached=!1,n.anim={kind:"pods",t:0,delay:.05,dur:1.35,from:n.p.clone(),toN:n.n.clone(),hold:this.assign[e],touched:!1},this.rateCache=null,this.on("lift",{limb:e}),!0}slip(){if(this.mode==="climb"){this.mode="fall",this.shift=null,this.fallT=0,this.slips++;for(let t of Qe)this.eff[t].attached=!1,this.eff[t].anim=null;this.fallFrom={x:this.body.x,y:this.body.y},this.body.vy-=.6,this.queued=null,this.on("slip",{})}}recover(){let t=Math.max(0,this.history.length-3),e=this.history.length?this.history[t]:{assign:this.startAssign};this.history.length=t,this.assign={...e.assign},this.target=rs(this.dims,this.wall,Er(this.dims,this.assign,this.holds),{x:this.body.x,y:this.body.y,th:0}),this.mode="recover",this.shift=null,this.fallT=0,["LH","RH","LF","RF"].forEach((s,r)=>{let o=this.eff[s],a=new w,l=new w;this.contactFor(s,a,l),o.anim={kind:"move",t:0,delay:.25+r*.22,dur:.7,from:o.p.clone(),to:a,toN:l,lift:.08,hold:this.assign[s],silent:r>1},this.planDetour(s,o.anim)}),this.grip=Math.max(this.grip,.72),this.rateCache=null,this.on("recover",{})}update(t){this.time+=t;let e=this.body;for(let g of Qe){let x=this.eff[g],m=x.anim;if(!m)continue;m.t+=t;let u=Dt((m.t-m.delay)/m.dur,0,1);if(m.kind==="move"||m.kind==="reject"){if(m.kind==="move"){if(this.pathAt(g,m,u,x.p),m.detour){let y=u<m.peak?.5*u/m.peak:.5+.5*(u-m.peak)/(1-m.peak);x.p.addScaledVector(m.detour,Math.sin(Math.PI*y))}}else{let y=Math.sin(Math.PI*u);x.p.lerpVectors(m.from,m.to,y).addScaledVector(m.toN,y*m.lift)}u>=1&&(x.anim=null,m.kind==="move"?(x.attached=!0,x.n.copy(m.toN),this.rateCache=null,this.mode==="recover"?Qe.every(y=>this.eff[y].attached)&&(this.mode="climb",this.on("recovered",{})):(this.moves++,this.history.push({assign:{...this.assign}}),Re(g)?e.vy-=.2:e.vy+=.05,this.sag=Re(g)?.03:.016,this.shift&&this.shift.limb===g&&(this.shift=null),this.on("place",{limb:g,hold:m.hold,type:this.holds[m.hold].type,pos:x.p.clone()}),this.topId!=null&&this.assign.LH===this.topId&&this.assign.RH===this.topId&&!this.npc&&(this.mode="top",this.on("top",{})))):(x.attached=!0,this.rateCache=null),this.idleT=0)}else if(m.kind==="pods"){let y=this.model?this.model.earPoint(g==="LH"?-1:1,this._v):this._v.set(e.x,e.y+.6,this.bodyZ(e.x,e.y)+.3),v=this._v2;this.contactFor(g,v,null);let _=.38,S=.62;u<_?x.p.lerpVectors(v,y,zn(u/_)):u<S?(x.p.copy(y),m.touched||(m.touched=!0,this.on("podsTouch",{limb:g}))):x.p.lerpVectors(y,v,zn((u-S)/(1-S))),u>=1&&(x.anim=null,x.attached=!0,this.rateCache=null,this.on("place",{limb:g,type:this.holds[m.hold].type,pos:x.p.clone()}))}else if(m.kind==="chalk"){let y=this.model?this.model.bagPoint(this._v):this._v.set(e.x,e.y,this.bodyZ(e.x,e.y)+.4),v=this._v2;this.contactFor(g,v,null);let _=.3,S=.7;if(u<_)x.p.lerpVectors(v,y,zn(u/_));else if(u<S){let b=(u-_)/(S-_);x.p.copy(y).add(this._v2.set(Math.sin(b*18)*.02,Math.sin(b*9)*.015-.02,0)),m.dipped||(m.dipped=!0,this.on("chalkDip",{limb:g,pos:y.clone()}))}else this.contactFor(g,v,null),x.p.lerpVectors(y,v,zn((u-S)/(1-S)));u>=1&&(x.anim=null,x.attached=!0,this.grip=Math.min(1,this.grip+.2),this.chalkBoost=1,this.rateCache=null,this.on("chalkDone",{limb:g,pos:x.p.clone()}))}}for(let g of Qe){let x=this.eff[g];x.anim||(x.attached?this.contactFor(g,x.goal,null)&&x.p.lerp(x.goal,br(t,.08)):(this.danglePos(g,x.goal),Re(g)||x.goal.add(this._v2.set(0,-.06,-.12)),x.p.lerp(x.goal,br(t,this.mode==="fall"?.12:.25))))}let n=this.aim;if(this.shift&&this.eff[this.shift.limb].anim){let g=this.eff[this.shift.limb].anim,x=this.shift,m=zn(Dt(g.t/(g.delay+g.dur*.35),0,1)),u=zn(Dt((g.t-g.delay-g.dur*.3)/(g.dur*.7),0,1)),y=x.from.x+(x.mid.x-x.from.x)*m,v=x.from.y+(x.mid.y-x.from.y)*m,_=x.from.th+(x.mid.th-x.from.th)*m;n.x=y+(this.target.x-y)*u,n.y=v+(this.target.y-v)*u,n.th=_+(this.target.th-_)*u}else n.x=this.target.x,n.y=this.target.y,n.th=this.target.th;this.sag*=Math.exp(-t/.9);let s=n.x,r=n.y-this.sag,o=n.th,a=5.4,l=.74;this.mode==="fall"&&(s=this.fallFrom.x,r=this.fallFrom.y-.45,o=0,a=4.2,l=.32,this.fallT+=t,this.fallT>1.9&&this.recover()),this.mode==="recover"&&(a=3.2,l=.9),this.mode==="top"&&(a=4.5,l=.8);let c=a*a*(s-e.x)-2*l*a*e.vx,h=a*a*(r-e.y)-2*l*a*e.vy,d=a*a*(o-e.th)-2*l*a*e.vth,p=Math.min(t,1/30);if(e.vx+=c*p,e.vy+=h*p,e.vth+=d*p,e.x+=e.vx*p,e.y+=e.vy*p,e.th+=e.vth*p,this.mode==="climb"&&!this.npc){if(!this.rateCache){let x=this.effectiveAssign();this.rateCache={r:c0(this.dims,this.holds,x,this.target,0,this.pump)}}let g=this.rateCache.r;g<0&&(g*=1-.35*this.chalkBoost),this.grip=Dt(this.grip+g*t,0,1),this.gripRateNow=g,this.grip<=0&&this.slip()}else this.gripRateNow=0;if(this.chalkBoost=Math.max(0,this.chalkBoost-t/14),this.queued&&!this.isBusy()){let g=this.queued;this.queued=null,this.requestMove(g.limb,g.holdId)}if(this.idleT+=t,this.idleT>1.6){let g=this.eff.LH.p,x=this.eff.RH.p;this._v.set((g.x+x.x)/2,Math.max(g.y,x.y)+.35,(g.z+x.z)/2),this.focus.lerp(this._v,br(t,1.5))}let f=this.npc?.22:.2+(1-this.grip)*.25;this.breath+=t*Math.PI*2*f,this.tremble=!this.npc&&this.mode==="climb"&&this.grip<.25?(.25-this.grip)*4:0,this.updateBack(t),this.updateRender(t)}updateBack(t){let e=this._v.set(0,0,0),n=0;for(let r of Qe){if(this.assign[r]==null)continue;let o=this.holds[this.assign[r]];e.x+=o.n.x,e.y+=o.n.y,e.z+=o.n.z,n++}let s=this.wall.normal(this.body.x,this.body.y);e.x+=s.x*2,e.y+=s.y*2,e.z+=s.z*2,e.y*=.5,e.normalize(),this.back.lerp(e,br(t,.6)).normalize()}updateRender(t){let e=this.pose,n=this.body,s=this.dims,r=n.x,o=n.y;this.tremble&&(r+=Math.sin(this.time*47)*.004*this.tremble,o+=Math.sin(this.time*39)*.003*this.tremble),e.pelvis.set(r,o,this.bodyZ(r,o)+s.hipZ);let a=n.th*.6;e.pelvisUp.set(-Math.sin(a),Math.cos(a),0);let l=Math.cos(n.th),c=Math.sin(n.th),h=r-c*s.ps,d=o+l*s.ps,p=this.bodyZ(h,d)+s.shoulderZ,f=e.pelvis.x+e.pelvisUp.x*.1,g=e.pelvis.y+e.pelvisUp.y*.1,x=e.pelvis.z;e.chestUp.set(h-f,d-g,p-x).normalize();let m=0;for(let u of["LH","RH"]){let y=this.eff[u].anim;y&&y.kind!=="chalk"&&(m+=-os(u)*.2*Math.sin(Math.PI*Dt((y.t-y.delay)/y.dur,0,1))),y&&y.kind==="chalk"&&(m+=os(u)*.25*Math.sin(Math.PI*Dt((y.t-y.delay)/y.dur,0,1)))}this.twist+=(m-this.twist)*br(t,.15),e.twist=this.twist,e.hipTwist=this.twist*.35,e.breath=this.breath;for(let u of["LH","RH"]){let y=this.eff[u],v=e.hands[Qf[u]];v.p.copy(y.p),v.n.copy(y.n),v.attached=y.attached,v.reaching=!!y.anim}for(let u of["LF","RF"]){let y=this.eff[u],v=e.feet[Qf[u]];v.toe.copy(y.p),v.n.copy(y.n),v.attached=y.attached,v.reaching=!!y.anim}}reachStep(t,e){let n=JSON.stringify(this.assign)+(e||"");if(n!==this.reachKey){this.reachKey=n;let o=[],a=this.target.x,l=this.target.y;this.holds.forEach((c,h)=>{if(!(Math.hypot(c.x-a,c.y-(l+.3))>1.75))for(let d of Qe)e&&d!==e||this.assign[d]!==h&&o.push([d,h])}),this.reach={jobs:o,i:0,map:new Map,done:!1}}let s=this.reach;if(!s||s.done)return s;let r=performance.now();for(;s.i<s.jobs.length&&performance.now()-r<t;){let[o,a]=s.jobs[s.i++];this.check(o,a).ok&&(s.map.has(a)||s.map.set(a,new Set),s.map.get(a).add(o))}return s.i>=s.jobs.length&&(s.done=!0),s}progress(){let t=this.holds[this.topId],e=Math.min(this.holds[this.startAssign.LH].y,this.holds[this.startAssign.RH].y),n=Math.max(this.eff.LH.p.y,this.eff.RH.p.y);return Dt((n-e)/(t.y-e),0,1)}};var Wn=new Mt,tp=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function as(i,{segs:t=20,color:e=16777215,capTop:n=!0,capBottom:s=!0,shape:r,exponent:o=2}={}){let a=t+1,l=[],c=[],h=[],d=[],p=typeof e=="function"?e:()=>e;for(let x=0;x<i.length;x++){let m=i[x],u=x/(i.length-1),y=2/(m.e||o);for(let v=0;v<a;v++){let _=v/t*Math.PI*2,S=(m.cx||0)+tp(Math.cos(_),y)*m.rx,b=(m.cz||0)+tp(Math.sin(_),y)*m.rz,M=m.y;r&&([S,M,b]=r(S,M,b,u,_,m)),l.push(S,M,b),h.push(v/t*12,M/.05),Wn.set(p(S,M,b,u,_)),c.push(Wn.r,Wn.g,Wn.b)}}for(let x=0;x<i.length-1;x++)for(let m=0;m<t;m++){let u=x*a+m,y=u+1,v=u+a,_=v+1;d.push(u,v,y,y,v,_)}let f=(x,m)=>{let u=i[x],y=l.length/3,v=u.cx||0,_=u.y+(m?.002:-.002),S=u.cz||0;r&&([v,_,S]=r(v,_,S,m?1:0,0,u)),l.push(v,_,S),h.push(0,_/.05),Wn.set(p(v,_,S,m?1:0,0)),c.push(Wn.r,Wn.g,Wn.b);for(let b=0;b<t;b++){let M=x*a+b,E=M+1;m?d.push(M,y,E):d.push(M,E,y)}};n&&f(i.length-1,!0),s&&f(0,!1);let g=new oe;return g.setAttribute("position",new Bt(l,3)),g.setAttribute("color",new Bt(c,3)),g.setAttribute("uv",new Bt(h,2)),g.setIndex(d),g.computeVertexNormals(),x_(g,i.length,a),g}function x_(i,t,e){let n=i.attributes.normal;for(let s=0;s<t;s++){let r=s*e,o=s*e+e-1,a=n.getX(r)+n.getX(o),l=n.getY(r)+n.getY(o),c=n.getZ(r)+n.getZ(o),h=Math.hypot(a,l,c)||1;n.setXYZ(r,a/h,l/h,c/h),n.setXYZ(o,a/h,l/h,c/h)}}function Kl(i,t){let e=[];for(let n=0;n<t;n++){let s=n/(t-1),r=i[0].y+(i[i.length-1].y-i[0].y)*s,o=0;for(;o<i.length-2&&i[o+1].y<r;)o++;let a=i[o],l=i[o+1],c=(r-a.y)/(l.y-a.y);c=c*c*(3-2*c)*.5+c*.5;let h=d=>(a[d]||0)+((l[d]||0)-(a[d]||0))*c;e.push({y:r,rx:h("rx"),rz:h("rz"),cx:h("cx"),cz:h("cz")})}return e}var da=(i,t)=>i.map(e=>({...e,y:e.y*t,rx:e.rx*t,rz:e.rz*t,cx:(e.cx||0)*t,cz:(e.cz||0)*t})),Tr=class{constructor({radial:t=12,rows:e=30,profile:n,color:s,flat:r=1,round:o=.06}){this.radial=t,this.rows=e,this.profile=n,this.flat=typeof r=="function"?r:()=>r,this.round=o;let a=t+1,l=e*a;this.pos=new Float32Array(l*3),this.nor=new Float32Array(l*3);let c=new Float32Array(l*3),h=new Float32Array(l*2),d=new Float32Array(l*2),p=[];for(let g=0;g<e;g++){let x=g/(e-1);Wn.set(s?s(x):16777215);for(let m=0;m<a;m++){let u=g*a+m;c[u*3]=Wn.r,c[u*3+1]=Wn.g,c[u*3+2]=Wn.b,h[u*2]=x,h[u*2+1]=m/t,d[u*2]=m/t*6,d[u*2+1]=x*16}}for(let g=0;g<e-1;g++)for(let x=0;x<t;x++){let m=g*a+x,u=m+1,y=m+a,v=y+1;p.push(m,u,y,u,v,y)}let f=new oe;this.posAttr=new xe(this.pos,3).setUsage(Nl),this.norAttr=new xe(this.nor,3).setUsage(Nl),f.setAttribute("position",this.posAttr),f.setAttribute("normal",this.norAttr),f.setAttribute("color",new xe(c,3)),f.setAttribute("aGarment",new xe(h,2)),f.setAttribute("uv",new xe(d,2)),f.setIndex(p),f.boundingSphere=new Nn(new w,10),this.geometry=f,this._c=new w,this._t=new w,this._b=new w,this._n=new w,this._d1=new w,this._d2=new w,this._q0=new w,this._q2=new w,this._h=new w(0,0,1)}update(t,e,n,s){let r=this._d1.subVectors(e,t),o=this._d2.subVectors(n,e),a=r.length(),l=o.length(),c=a+l||1;r.divideScalar(a||1),o.divideScalar(l||1);let h=this._b.crossVectors(r,o);h.lengthSq()<1e-6&&(h.crossVectors(r,s||this._h),h.lengthSq()<1e-6&&h.set(1,0,0)),h.normalize();let d=Math.min(this.round,a*.3,l*.3),p=this._q0.copy(e).addScaledVector(r,-d),f=this._q2.copy(e).addScaledVector(o,d),g=(a-d)/c,x=(a+d)/c,m=this.radial+1,u=this._c,y=this._t,v=this._n;for(let _=0;_<this.rows;_++){let S=_/(this.rows-1),b=S*c;if(S<=g)u.copy(t).addScaledVector(r,b),y.copy(r);else if(S>=x)u.copy(e).addScaledVector(o,b-a),y.copy(o);else{let P=(S-g)/(x-g),L=1-P;u.set(0,0,0).addScaledVector(p,L*L).addScaledVector(e,2*L*P).addScaledVector(f,P*P),y.copy(r).multiplyScalar(L).addScaledVector(o,P).normalize()}v.crossVectors(h,y).normalize();let M=b<a?0:1,E=M===0?b/(a||1):(b-a)/(l||1),C=this.profile(S,M,E),z=this.flat(S);for(let P=0;P<m;P++){let L=P/this.radial*Math.PI*2,D=Math.cos(L),A=Math.sin(L),N=(_*m+P)*3,W=C*D,H=C*z*A;this.pos[N]=u.x+v.x*W+h.x*H,this.pos[N+1]=u.y+v.y*W+h.y*H,this.pos[N+2]=u.z+v.z*W+h.z*H;let J=D*z,V=A,et=Math.hypot(J,V)||1;this.nor[N]=(v.x*J+h.x*V)/et,this.nor[N+1]=(v.y*J+h.y*V)/et,this.nor[N+2]=(v.z*J+h.z*V)/et}}this.posAttr.needsUpdate=!0,this.norAttr.needsUpdate=!0}};function wr(i){return t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e],a=(t-n)/(r-n),l=a*a*(3-2*a);return s+(o-s)*l}return i[i.length-1][1]}}function l0(i,t,{radial:e=7,up:n=new w(1,0,0),flat:s=1,capEnd:r=!0}={}){let o=[],a=[],l=new w,c=new w,h=new w,d=new w,p=i.length;for(let f=0;f<p;f++){f===0?l.subVectors(i[1],i[0]):f===p-1?l.subVectors(i[p-1],i[p-2]):l.subVectors(i[f+1],i[f-1]),l.normalize(),c.copy(n).addScaledVector(l,-n.dot(l)).normalize(),h.crossVectors(l,c).normalize();for(let g=0;g<e;g++){let x=g/e*Math.PI*2;d.set(0,0,0).addScaledVector(c,Math.cos(x)*t[f]).addScaledVector(h,Math.sin(x)*t[f]*s),o.push(i[f].x+d.x,i[f].y+d.y,i[f].z+d.z)}}for(let f=0;f<p-1;f++)for(let g=0;g<e;g++){let x=(g+1)%e,m=f*e+g,u=f*e+x,y=m+e,v=u+e;a.push(m,u,y,u,v,y)}if(r){let f=o.length/3,g=i[p-1];l.subVectors(i[p-1],i[p-2]).normalize(),o.push(g.x+l.x*t[p-1]*.7,g.y+l.y*t[p-1]*.7,g.z+l.z*t[p-1]*.7);for(let x=0;x<e;x++)a.push((p-1)*e+x,(p-1)*e+(x+1)%e,f)}return{pos:o,idx:a}}function ep(i){let t=[],e=[],n=0;for(let r of i){for(let o of r.pos)t.push(o);for(let o of r.idx)e.push(n+o);n+=r.pos.length/3}let s=new oe;return s.setAttribute("position",new Bt(t,3)),s.setIndex(e),s.computeVertexNormals(),s}var h0=new Map,Ar=(i,t)=>(h0.has(i)||h0.set(i,t()),h0.get(i));function np(i,{srgb:t=!1,repeat:e=!0,aniso:n=8}={}){return t&&(i.colorSpace=on),e&&(i.wrapS=i.wrapT=Dn),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=oi,i.needsUpdate=!0,i}function _i(i,t,e,n){let s=t/n,r=e/n,o=i(t,e),a=i(t-n,e),l=i(t,e-n),c=i(t-n,e-n);return(o*(1-s)+a*s)*(1-r)+(l*(1-s)+c*s)*r}function Ql(i,t,e=1){let n=new Float32Array(i*i);for(let a=0;a<i;a++)for(let l=0;l<i;l++)n[a*i+l]=t(l/i,a/i);let s=new Uint8Array(i*i*4),r=(a,l)=>n[(l+i)%i*i+(a+i)%i];for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=(r(l+1,a)-r(l-1,a))*e,h=(r(l,a+1)-r(l,a-1))*e,d=Math.hypot(c,h,1),p=(a*i+l)*4;s[p]=(-c/d*.5+.5)*255,s[p+1]=(-h/d*.5+.5)*255,s[p+2]=(1/d*.5+.5)*255,s[p+3]=255}let o=new ni(s,i,i,Sn);return o.flipY=!1,np(o)}function Pn(i,t,e,n={}){let s=document.createElement("canvas");return s.width=i,s.height=t,e(s.getContext("2d"),i,t),np(new po(s),{srgb:!0,repeat:!1,...n})}var Mi=(i=1,t=1.6)=>Ar(`grit${i}:${t}`,()=>{let e=Se(i),n=Se(i+7),s=256;return Ql(s,(r,o)=>{let a=r*s,l=o*s;return .55*_i(e,a/2.2,l/2.2,s/2.2)+.45*_i(n,a/5.5,l/5.5,s/5.5)},t)}),fa=(i=1.2)=>Ar(`weave${i}`,()=>{let e=Se(5);return Ql(128,(n,s)=>{let r=Math.sin(n*Math.PI*2*32),o=Math.sin(s*Math.PI*2*32);return .5*r*o+.5*Math.max(r,o)+.15*_i(e,n*128/3,s*128/3,128/3)},i)}),th=(i=3,t=.8)=>Ar(`soft${i}:${t}`,()=>{let e=Se(i),n=Se(i+3),s=256;return Ql(s,(r,o)=>{let a=r*s,l=o*s;return _i(e,a/28,l/28,s/28)+.25*_i(n,a/3,l/3,s/3)},t)}),u0=(i="ash")=>Ar(`wood${i}`,()=>{let n={ash:[205,176,138],oak:[176,138,98],dark:[128,98,70]}[i]||[205,176,138],s=Se(i.length*13+2),r=Se(41),o=(c,h)=>{let d=_i(s,c*6,h*1.5,6)*.06+_i(r,c*2,h*.6,2)*.1,p=Math.sin((c+d)*Math.PI*2*34),f=Math.sin((c+d*1.7)*Math.PI*2*91+1.3);return .6*p+.4*f},a=Pn(512,512,c=>{let h=c.createImageData(512,512),d=pe(9);for(let p=0;p<512;p++)for(let f=0;f<512;f++){let g=o(f/512,p/512),x=_i(r,f/90,p/300,512/90)*.06,m=1+g*.045+x+(d()-.5)*.02,u=(p*512+f)*4;h.data[u]=n[0]*m,h.data[u+1]=n[1]*m,h.data[u+2]=n[2]*m,h.data[u+3]=255}c.putImageData(h,0,0)},{repeat:!0}),l=Ql(256,(c,h)=>o(c,h)*.5,.9);return{map:a,normalMap:l}}),ip=(i=11,t=[198,192,184])=>Ar(`conc${i}${t}`,()=>{let n=Se(i),s=Se(i+5);return Pn(512,512,r=>{let o=r.createImageData(512,512),a=pe(i);for(let l=0;l<512;l++)for(let c=0;c<512;c++){let d=1+(_i(n,c/110,l/110,4.654545454545454)*.05+_i(s,c/34,l/34,15.058823529411764)*.03)+(a()-.5)*.025,p=(l*512+c)*4;o.data[p]=t[0]*d,o.data[p+1]=t[1]*d,o.data[p+2]=t[2]*d,o.data[p+3]=255}r.putImageData(o,0,0);for(let l=0;l<260;l++)r.fillStyle=`rgba(90,84,76,${.08+a()*.14})`,r.beginPath(),r.arc(a()*512,a()*512,.5+a()*1.1,0,Math.PI*2),r.fill()},{repeat:!0})}),pa=(i=0,t="255,255,255")=>Ar(`disc${i}${t}`,()=>Pn(64,64,(e,n)=>{let s=e.createRadialGradient(n/2,n/2,n*i,n/2,n/2,n/2);s.addColorStop(0,`rgba(${t},1)`),s.addColorStop(.5,`rgba(${t},0.45)`),s.addColorStop(1,`rgba(${t},0)`),e.fillStyle=s,e.fillRect(0,0,n,n)}));var Rr={a:{scale:1,skin:"#d8b196",top:"#6d7050",topStyle:"tank",bottom:"#47484b",bottomStyle:"crop",hair:"#4a3427",hairStyle:"pony",limb:1,shoulders:1,hips:1,waist:1,chest:1,voice:"f"},b:{scale:1.06,skin:"#d2aa8c",top:"#c8bca4",topStyle:"tee",bottom:"#676648",bottomStyle:"shorts",hair:"#3b2a20",hairStyle:"short",limb:1.1,shoulders:1.09,hips:.93,waist:1.08,chest:.3,voice:"m"},c:{scale:1.03,skin:"#c1977a",top:"#8a9173",topStyle:"tee",bottom:"#4b4b4f",bottomStyle:"crop",hair:"#2a2420",hairStyle:"short",limb:1.07,shoulders:1.07,hips:.94,waist:1.06,chest:.3},d:{scale:.98,skin:"#e0bda3",top:"#a48e78",topStyle:"tank",bottom:"#5a5850",bottomStyle:"crop",hair:"#6a4a34",hairStyle:"pony",limb:.97,shoulders:.98,hips:1,waist:1,chest:.9}},sp="#5f5a54",rp="#9c8667",v_="#b3b095",__="#d8d1c0",M_="#8c8d8c",S_="#3d3c3b",b_="#a8804f",E_="#2a2929",T_={skin:"return -1.0;",cloth:"return 1.0;",tank:`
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
    return mix(front, back, smoothstep(-0.02, 0.02, p.z));`,limb:"return (uHem - g.x) * uLen;"},w_=`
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
  }`;function Cs(i,{skin:t,cloth:e="#888888",scale:n=1,hem:s=0,len:r=1,face:o=!1,clothNormal:a=!0}={}){let l=new Co({color:"#ffffff",roughness:.6,metalness:0,sheen:.35,sheenRoughness:.7,sheenColor:new Mt("#fff1e4")});a&&i!=="skin"&&(l.normalMap=fa(1),l.normalScale=new yt(.22,.22));let c={uSkin:{value:new Mt(t)},uCloth:{value:new Mt(e)},uScale:{value:n},uHem:{value:s},uLen:{value:r}};return l.userData.uniforms=c,l.onBeforeCompile=h=>{Object.assign(h.uniforms,c),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aGarment;
varying vec3 vLocalPos;
varying vec2 vGarment;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLocalPos = position;
vGarment = aGarment;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSkin; uniform vec3 uCloth; uniform float uScale; uniform float uHem; uniform float uLen;
        varying vec3 vLocalPos; varying vec2 vGarment;
        float garment(vec3 p, vec2 g) { ${T_[i]} }
        ${o?w_:""}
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
        #endif`)},l.customProgramCacheKey=()=>`body:${i}:${o?1:0}`,l}function d0(i,t,e,n,s,r,o){let a=A_.subVectors(t,i),l=a.length(),c=l>1e-6?a.divideScalar(l):a.set(0,-1,0);l=Dt(l,Math.abs(e-n)+.001,e+n-.001);let h=Dt((e*e+l*l-n*n)/(2*e*l),-1,1),d=Math.sqrt(1-h*h),p=R_.copy(s).addScaledVector(c,-s.dot(c));p.lengthSq()<1e-8&&p.set(0,0,1),p.normalize(),r.copy(i).addScaledVector(c,e*h).addScaledVector(p,e*d),o.copy(i).addScaledVector(c,l)}var A_=new w,R_=new w,op=new se;function eh(i,t,e,n){return op.makeBasis(i,t,e),n.setFromRotationMatrix(op)}var f0=new w(0,1,0),nh=new w(0,1,0),z_=new w(0,0,1),ih=.75,C_=.8,ap=-.1,cp=1.15,sh=.8,rh=1.75,P_=3,L_=2.5,I_=.2,F_=.3,D_=new w,zr=class{constructor(t="a"){let e=Rr[t]||Rr.a;this.look=e;let n=this.S=e.scale;this.group=new Me,this.group.name="climber";let s=(j,tt=.85,F={})=>new Ce({color:j,roughness:tt,metalness:0,...F}),r=(j=.85)=>new Ce({vertexColors:!0,roughness:j,metalness:0}),o=(j,tt,F=this.group)=>{let mt=new ne(j,tt);return mt.castShadow=!0,mt.receiveShadow=!0,F.add(mt),mt},a=e.skin,l=Cs("skin",{skin:a,scale:n}),c=s(sp,.92),h=s(rp,.9),d=e.limb,p=Math.sqrt(d);this.pelvisG=new Me,this.group.add(this.pelvisG);let f=e.hips,g=e.waist,x=[{y:-.172,rx:.03,rz:.03,cz:.004},{y:-.15,rx:.075*f,rz:.058,cz:.008},{y:-.115,rx:.128*f,rz:.09,cz:.014},{y:-.07,rx:.158*f,rz:.108,cz:.02},{y:-.025,rx:.164*f,rz:.108,cz:.016},{y:.03,rx:.154*f,rz:.098,cz:.007},{y:.085,rx:.132*(f+g)/2,rz:.088,cz:.001},{y:.13,rx:.121*g,rz:.084,cz:0}],m=da(Kl(x,16),n),u=(j,tt,F)=>{if(F>0){let mt=Math.exp(-(((tt/n+.065)/.06)**2))*Math.exp(-(((Math.abs(j)/n-.07)/.06)**2));F+=mt*.02*n}return[j,tt,F]},y=Cs("cloth",{skin:a,cloth:e.bottom,scale:n});o(as(m,{segs:32,shape:u,exponent:2.25}),y,this.pelvisG);let v=(j,tt=.0075)=>{let F=0;for(;F<m.length-2&&m[F+1].y<j*n;)F++;let mt=m[F],Tt=m[F+1],At=Dt((j*n-mt.y)/(Tt.y-mt.y),0,1);return{y:j*n,rx:mt.rx+(Tt.rx-mt.rx)*At+tt*n,rz:mt.rz+(Tt.rz-mt.rz)*At+tt*n,cz:mt.cz+(Tt.cz-mt.cz)*At}},_=[.036,.04,.0455,.0465,.066,.0855,.0865,.092,.096].map(j=>v(j));for(let j of[0,8])_[j].rx-=.005*n,_[j].rz-=.005*n;o(as(_,{segs:32,capTop:!1,capBottom:!1,exponent:2.25,color:(j,tt)=>tt<.046*n||tt>.086*n?rp:sp}),r(.92),this.pelvisG);let S=v(.066),b=o(new fn(.034*n,.036*n,.008*n),s(M_,.45,{metalness:.7}),this.pelvisG);b.position.set(-.05*n,.066*n,S.cz-S.rz*.93),b.rotation.y=.32;let M=o(new On(.03*n,.0065*n,6,16),h,this.pelvisG);M.scale.set(.5,1.25,1),M.rotation.y=Math.PI/2,M.position.set(0,.012*n,S.cz-S.rz-.012*n);for(let j of[-1,1])for(let tt of[-.035,.05]){let F=o(new On(.03*n,.0045*n,5,12,Math.PI),c,this.pelvisG);F.position.set(j*(S.rx*.97),.04*n,tt*n),F.rotation.set(Math.PI,j*(Math.PI/2-tt*4),0),F.scale.set(1,1.2,.5)}let E=new Me;E.position.set(.012*n,-.03*n,S.cz+S.rz+.046*n),E.rotation.x=.1,this.pelvisG.add(E);let C=[[0,-.07],[.03,-.07],[.043,-.058],[.049,-.02],[.048,.03],[.05,.042]].map(([j,tt])=>new yt(j*n,tt*n)),z=new Ao(C,22);{let j=z.attributes.uv;for(let tt=0;tt<j.count;tt++)j.setXY(tt,j.getX(tt)*5,j.getY(tt)*2)}o(z,s(v_,.97,{normalMap:fa(1),normalScale:new yt(.18,.18)}),E);let P=o(new On(.048*n,.0075*n,8,22),s(__,1),E);P.rotation.x=Math.PI/2,P.position.y=.044*n;let L=o(new _s(.044*n,18),s("#e9e5dc",1),E);L.rotation.x=-Math.PI/2,L.position.y=.034*n,L.castShadow=!1,o(new On(.012*n,.003*n,5,10),c,E).position.set(0,.052*n,-.043*n),this.hipLocal=[new w(-.088*n*f,-.05*n,.006*n),new w(.088*n*f,-.05*n,.006*n)],this.tieInLocal=new w(0,-.02*n,S.cz-S.rz-.02*n),this.bagLocal=new w(.012*n,.04*n,S.cz+S.rz+.06*n),this.chestG=new Me,this.group.add(this.chestG);let A=e.shoulders,N=[{y:-.04,rx:.13*g,rz:.091,cz:0},{y:0,rx:.1225*g,rz:.086,cz:0},{y:.08,rx:.126*g,rz:.089,cz:-.004},{y:.16,rx:.138*(g+A)/2,rz:.097,cz:-.009},{y:.24,rx:.15*A,rz:.1,cz:-.011},{y:.3,rx:.158*A,rz:.094,cz:-.006},{y:.345,rx:.157*A,rz:.08,cz:.002},{y:.378,rx:.128*A,rz:.064,cz:.006},{y:.404,rx:.082,rz:.053,cz:.008},{y:.426,rx:.05,rz:.045,cz:.009}],W=e.topStyle==="tee",H=da(Kl(N,40),n);if(W)for(let j of H)j.y<.392*n&&(j.rx+=.007*n,j.rz+=.007*n);for(let j of H){let tt=j.y/n+.1;if(tt>.135)continue;let F=v(tt,.0035),mt=Dt((.135-tt)/.03,0,1);j.rx+=(F.rx-j.rx)*mt,j.rz+=(F.rz-j.rz)*mt,j.cz+=(F.cz-j.cz)*mt}let J=e.chest,V=(j,tt,F)=>{let mt=tt/n,Tt=Math.abs(j)/n;if(F<0){let At=Math.exp(-(((mt-.235)/.055)**2))*Math.exp(-(((Tt-.07)/.055)**2));F-=At*.02*J*n}else{let At=Math.exp(-(((mt-.27)/.07)**2))*Math.exp(-(((Tt-.075)/.05)**2));F+=At*.008*n,F-=Math.exp(-((Tt/.022)**2))*.006*n*Dt((mt-.02)/.1,0,1)*Dt((.36-mt)/.08,0,1)}return[j,tt,F]},et=Cs(e.topStyle,{skin:a,cloth:e.top,scale:n});this.torso=o(as(H,{segs:56,shape:V,exponent:2.3}),et,this.chestG),this.shoulderLocal=[new w(-.161*n*A,.343*n,.006*n),new w(.161*n*A,.343*n,.006*n)];let st=Cs("cloth",{skin:a,cloth:e.top,scale:n}),vt=(W?.0515:.0465)*n*d;this.shoulderCaps=[0,1].map(()=>o(new ri(vt,20,14),W?st:l)),o(as(da([{y:.372,rx:.056,rz:.05,cz:.012},{y:.405,rx:.05,rz:.047,cz:.012},{y:.445,rx:.046,rz:.045,cz:.011},{y:.5,rx:.045,rz:.044,cz:.008}],n),{segs:20,capTop:!1}),l,this.chestG),this.headG=new Me,this.headG.position.set(0,.47*n,.006*n),this.chestG.add(this.headG);let O=da(Kl([{y:-.014,rx:.014,rz:.02,cz:-.056},{y:0,rx:.031,rz:.05,cz:-.039},{y:.022,rx:.048,rz:.071,cz:-.02},{y:.055,rx:.0635,rz:.088,cz:-.006},{y:.095,rx:.0735,rz:.096,cz:.003},{y:.135,rx:.076,rz:.098,cz:.008},{y:.172,rx:.071,rz:.089,cz:.01},{y:.198,rx:.056,rz:.07,cz:.01},{y:.215,rx:.031,rz:.04,cz:.01},{y:.222,rx:.008,rz:.01,cz:.01}],34),n),q=(j,tt,F)=>Math.exp(-(((j-tt)/F)**2));o(as(O,{segs:72,shape:(j,tt,F,mt,Tt,At)=>{let ct=tt/n,qt=j/n,Gt=Math.abs(qt),Xt=Dt(-(F-At.cz)/(At.rz||1),0,1);if(Xt>0){let I=0;I+=.006*Xt*Xt,I-=.002*q(ct,.128,.014)*q(Gt,.03,.03),I+=.0024*q(ct,.108,.012)*q(Gt,.031,.018),I-=.003*q(ct,.082,.02)*q(Gt,.044,.02);let T=Dt((.126-ct)/.05,0,1),Z=q(qt,0,.0075+.006*T)*(.0035+.0115*T*T)*(ct>.076?Dt((.134-ct)/.012,0,1):q(ct,.076,.009));I-=Z,I-=.0032*q(ct,.05,.008)*q(qt,0,.022),I+=.0016*q(ct,.0375,.005)*q(qt,0,.03),I-=.004*q(ct,.016,.014)*q(qt,0,.022),F+=I*n*Xt}return[j,tt,F]},exponent:2.08}),Cs("skin",{skin:a,scale:n,face:!0}),this.headG);for(let j of[-1,1]){let tt=new ri(.019*n,12,10);tt.scale(.42,1.3,.85);let F=o(tt,l,this.headG);F.position.set(j*.0745*n,.094*n,.014*n),F.rotation.y=j*.25}this.pods=new Me,this.pods.visible=!1,this.headG.add(this.pods);let X=new Ce({color:"#f4f3ef",roughness:.28,metalness:0});for(let j of[-1,1]){let tt=new Me;tt.position.set(j*.0815*n,.091*n,.012*n);let F=new ne(new ri(.0105*n,14,10),X);F.scale.set(.75,1,1);let mt=new ne(new yo(.0036*n,.026*n,4,8),X);mt.position.set(j*.001*n,-.018*n,-.0025*n),mt.rotation.x=.14,tt.add(F,mt),this.pods.add(tt)}this.earLocal=[-1,1].map(j=>new w(j*.1*n,.088*n,.02*n)),this._earM=new se;let k=new Ce({vertexColors:!0,roughness:.62,side:Le}),Y=e.hairStyle==="pony";if(o(O_(O,n,Y?{front:.174,side:.116,back:.034,thick:.0065,tousle:.001,sweep:1}:{front:.178,side:.132,back:.05,thick:.014,tousle:.011,sweep:0},e.hair),k,this.headG),this.pony=null,Y){let j=o(new On(.017*n,.0055*n,6,12),s("#2f2d2b",.8),this.headG);j.position.set(0,.138*n,.106*n),j.rotation.x=.9;let tt=new Tr({radial:10,rows:18,color:F=>U_(e.hair,.92+.1*Math.sin(F*9)),profile:wr([[0,.02*n],[.22,.031*n],[.6,.027*n],[.9,.014*n],[1,.003*n]]),flat:.72,round:.05});this.ponyMesh=o(tt.geometry,k),this.ponyMesh.frustumCulled=!1,this.pony={tube:tt,baseLocal:new w(0,.136*n,.114*n),base:new w,mid:new w,tip:new w,pMid:new w,pTip:new w,init:!1}}let ht=wr([[0,.0462],[.2,.0465],[.55,.041],[.9,.035],[1,.034]]),it=wr([[0,.034],[.2,.0385],[.6,.031],[1,.0235]]);this.upperArm=.29*n,this.foreArm=.32*n,this.wristAt=.218*n;let _t=this.upperArm+this.wristAt,Et=.17*n/_t,ft=Cs("limb",{skin:a,cloth:e.top,scale:n,hem:W?Et:-1,len:_t});this.arms=[0,1].map(()=>{let j=new Tr({radial:14,rows:30,round:.05*n,profile:(F,mt,Tt)=>n*d*(mt===0?ht(Tt)+(W?.005*(1-Dt((F-Et+.02)/.02,0,1)):0):it(Tt)),flat:F=>1-.2*Dt((F-.72)/.28,0,1)}),tt=o(j.geometry,ft);return tt.frustumCulled=!1,j}),this.hands=[-1,1].map(j=>{let tt=o(B_(n*p*1.04,j),l);return tt.morphTargetInfluences=[0],tt});let gt=wr([[0,.087],[.22,.083],[.62,.068],[1,.053]]),bt=wr([[0,.053],[.26,.057],[.62,.044],[1,.033]]),Ut=e.bottomStyle==="crop";this.thigh=.43*n,this.shin=.42*n;let St=this.thigh+this.shin,Lt=Ut?(.43+.42*.56)/.85:.43*.66/.85,Ht=Cs("limb",{skin:a,cloth:e.bottom,scale:n,hem:Lt,len:St});this.legs=[0,1].map(()=>{let j=new Tr({radial:16,rows:36,round:.065*n,profile:(F,mt,Tt)=>{let At=mt===0?gt(Tt):bt(Tt),qt=(1-Dt((F-Lt+.012)/.012,0,1))*(Ut?.006:.007+.007*Dt(F/Lt,0,1));return n*p*(At+qt)}}),tt=o(j.geometry,Ht);return tt.frustumCulled=!1,j}),this.legLoops=[0,1].map(()=>{let j=new On((gt(.26)+.0062)*n*p,.003*n,6,28);return j.scale(1,1,5.5),o(j,c)}),this.risers=[0,1].map(()=>{let j=new qe(.004*n,.004*n,1,5);return j.translate(0,.5,0),o(j,c)});let $=r(.8);this.shoes=[-1,1].map(j=>{let tt=new Me;this.group.add(tt);let F=o(H_(n,j),$,tt);return F.rotation.x=Math.atan2(.06,.178),tt}),this._v=Array.from({length:12},()=>new w),this._q=new We,this._headQ=new We,this._e=new ei(0,0,0,"YXZ"),this.shoulders=[new w,new w],this.hips=[new w,new w],this.elbows=[new w,new w],this.knees=[new w,new w],this.wrists=[new w,new w],this.handEnds=[new w,new w],this.ankles=[new w,new w],this.curl=[.3,.3],this._headM=new se,this._kneeV=Array.from({length:2},()=>new w),this._bend=Array.from({length:4},()=>({dir:new w,goal:new w,axis:new w,root:new w,way:1,sweep:0,live:!1})),this._bendV=Array.from({length:6},()=>new w),this._turns=[{a:0,ok:!1},{a:0,ok:!1}],this._dt=0,this.footDirs=[new w,new w],this._plant=[1,1],this._fv=Array.from({length:6},()=>new w)}placeLeg(t,e,n,s,r,o,a,l,c,h,d){let p=this.S,[f,g,x,m,u,y]=this._fv;a?f.set((a(e.toe.x+.25,e.toe.y)-a(e.toe.x-.25,e.toe.y))/(2*.25),0,-1):(f.set(-e.n.x,0,-e.n.z),f.lengthSq()<1e-6&&f.set(-o.x,0,-o.z)),f.normalize(),g.set(-f.z,0,f.x).multiplyScalar(n);let v=(.09-.035*l)*p,_=(P,L=0)=>{let D=Math.sin(P),A=Math.cos(P),N=Math.max(0,D),W=(.125+.021*l-.016*N)*p,H=Math.hypot(W,v),J=Math.atan2(v,W)+L,V=H*Math.cos(J),et=H*Math.sin(J),st=.03*N*p;d.copy(f).multiplyScalar(A).addScaledVector(g,D),y.copy(e.toe).addScaledVector(d,-V).addScaledVector(f0,et).addScaledVector(g,st*A).addScaledVector(f,-st*D),d.multiplyScalar(V).addScaledVector(f0,-et).normalize()};_(ih),this.placeKnee(t,y,n,s,r,o,a,c,h,!1);let S=ih;u.subVectors(h,t).normalize(),m.subVectors(c,t),m.addScaledVector(u,-m.dot(u));let b=m.length();if(b>1e-5){x.copy(u).multiplyScalar(b).addScaledVector(m,D_.subVectors(h,c).dot(u)/b);let P=x.dot(g),L=x.dot(f),D=Math.hypot(P,L),A=Dt((D/(x.length()||1)-.15)/.25,0,1)*Dt((L/(D||1)+.35)/.45,0,1);S=Dt(ih+(Math.atan2(P,L)*C_-ih)*A,ap,cp)}let M=this.thigh+this.shin-.002,E=()=>y.distanceTo(t)>M,C=P=>{let L=0,D=1;for(let A=0;A<10;A++){let N=(L+D)/2;P(N),E()?L=N:D=N}return D},z=0;if(_(S),E()){u.subVectors(e.toe,t);let P=Dt(Math.atan2(u.dot(g),u.dot(f)),ap,cp);_(P),E()?(S=P,_(S,sh),z=E()?sh:sh*C(L=>_(S,sh*L))):S+=(P-S)*C(L=>_(S+(P-S)*L)),_(S,z)}this.placeKnee(t,y,n,s,r,o,a,c,h,!0)}placeKnee(t,e,n,s,r,o,a,l,c,h){let[d,p]=this._kneeV;d.copy(s).multiplyScalar(n*.55).addScaledVector(o,-1).addScaledVector(r,.2);let f=Dt(((e.x-t.x)*r.x+(e.y-t.y)*r.y+(e.z-t.z)*r.z)/(.25*this.S)+1,0,1);p.copy(s).multiplyScalar(n*(1-f)).addScaledVector(r,f),this.bend(n<0?0:1,t,e,this.thigh,this.shin,d,p,a,.085*this.S,l,c,h,!1)}placeArm(t,e,n,s,r,o,a,l,c){let h=t===0?-1:1,[d,p]=this._kneeV,f=Math.max(0,Dt((e.y-n.y)/.4,-1,1));d.copy(s).multiplyScalar(h*(.8-.35*f)).addScaledVector(r,-.6+.9*f).addScaledVector(o,.5+.3*f),p.copy(s).multiplyScalar(h*.5).sub(r),this.bend(2+t,e,n,this.upperArm,this.foreArm,d,p,a,.06*this.S,l,c,!0,!0)}bend(t,e,n,s,r,o,a,l,c,h,d,p,f){let g=this._bend[t],[x,m,u,y,v,_]=this._bendV,S=!g.live||!(this._dt>0)||g.root.distanceToSquared(e)>.04;_.subVectors(n,e);let b=_.length(),M=.25*(s+r);!S&&b<M&&(_.addScaledVector(g.axis,2*(M-b)),_.setLength(b).add(e),n=_),d0(e,n,s,r,o,h,d),x.subVectors(d,e).normalize(),y.copy(e).addScaledVector(x,m.subVectors(h,e).dot(x)),m.subVectors(h,y);let E=m.length();if(E<1e-5){p&&(g.live=!1);return}m.divideScalar(E),u.crossVectors(x,m);let C=N=>h.copy(y).addScaledVector(m,E*Math.cos(N)).addScaledVector(u,E*Math.sin(N)),z=N=>(C(N),h.z-l(h.x,h.y)-c),P=0,L=g.way,D=0;if(l){let N=u.dot(a),W=Math.abs(N)>.15*a.length()?Math.sign(N):L;if(z(0)>=0)L=W;else{let H=this.clearTurn(z,1,this._turns[0]),J=this.clearTurn(z,-1,this._turns[1]);(S||W!==L&&H.ok&&J.ok&&H.a-J.a<F_)&&(L=W),!(L>0?H:J).ok&&(L>0?J:H).ok&&(L=-L),P=(L>0?H:J).a}}let A=P;if(!S){let N=V=>(v.copy(V).addScaledVector(x,-V.dot(x)),v.lengthSq()>1e-6?Math.atan2(v.dot(u),v.dot(m)):NaN),W=V=>f?V-Math.round(V/(2*Math.PI))*2*Math.PI:V,H=N(g.dir),J=N(g.goal);if(H===H){let V=J===J?Math.abs(W(P-J)):1/0,st=(l&&z(H)<-c?L_:1)*P_*this._dt/Math.max(E,.05)+(V<I_?V:0),vt=W(P-H);if(f&&Math.abs(vt)>st){let K=vt-Math.sign(vt)*2*Math.PI;if(g.sweep&&Math.sign(vt)!==g.sweep&&([vt,K]=[K,vt]),l){let O=this.pathClear(z,H,vt),q=this.pathClear(z,H,K);O<0&&q>O+.01&&(vt=K)}D=Math.sign(vt)}P=H+Dt(vt,-st,st)}}if(C(P),p){let N=Math.cos(A),W=Math.sin(A);g.axis.copy(x),g.goal.copy(m).multiplyScalar(N).addScaledVector(u,W),g.dir.subVectors(h,y).divideScalar(E),g.root.copy(e),g.way=L,g.sweep=D,g.live=!0}}pathClear(t,e,n){let s=1/0;for(let r=1;r<=8;r++)s=Math.min(s,t(e+n*r/8));return s}clearTurn(t,e,n){let s=0,r=-1,o=0,a=t(0);for(let x=1;x<=12;x++){let m=rh*x/12,u=t(e*m);if(u>=0){r=m;break}u>a&&(a=u,o=m),s=m}if(r>=0){for(let x=0;x<10;x++){let m=(s+r)/2;t(e*m)>=0?r=m:s=m}return n.a=e*r,n.ok=!0,n}let l=.381966,c=Math.max(0,o-rh/12),h=Math.min(rh,o+rh/12),d=c+l*(h-c),p=h-l*(h-c),f=t(e*d),g=t(e*p);for(let x=0;x<12;x++)f>g?(h=p,p=d,g=f,d=c+l*(h-c),f=t(e*d)):(c=d,d=p,f=g,p=h-l*(h-c),g=t(e*p));return n.a=e*(d+p)/2,n.ok=!1,n}tieIn(t){return t.copy(this.tieInLocal).applyMatrix4(this.pelvisG.matrix)}bagPoint(t){return t.copy(this.bagLocal).applyMatrix4(this.pelvisG.matrix)}earPoint(t,e){this.headG.updateMatrix();let n=this._earM.multiplyMatrices(this.chestG.matrix,this.headG.matrix);return e.copy(this.earLocal[t<0?0:1]).applyMatrix4(n)}setPods(t){this.pods.visible=t}figurePose(){this._fig||(this._fig={neck:new w,head:new w,shoulders:this.shoulders,elbows:this.elbows,hands:this.handEnds,hips:this.hips,knees:this.knees,ankles:this.ankles,feet:this.footDirs});let t=this.chestG.matrix;return this._fig.neck.set(0,.36*this.S,0).applyMatrix4(t),this._fig.head.set(0,.59*this.S,0).applyMatrix4(t),this._fig}update(t,e){let n=this.S;this._dt=e;let[s,r,o,a,l,c,h,d,p,f,g,x]=this._v;r.copy(t.pelvisUp).normalize(),o.copy(t.back).addScaledVector(r,-t.back.dot(r)).normalize(),s.crossVectors(r,o).normalize(),eh(s,r,o,this.pelvisG.quaternion),t.hipTwist&&this.pelvisG.quaternion.multiply(this._q.setFromAxisAngle(nh,t.hipTwist)),this.pelvisG.position.copy(t.pelvis),this.pelvisG.updateMatrix(),s.set(1,0,0).applyQuaternion(this.pelvisG.quaternion),o.set(0,0,1).applyQuaternion(this.pelvisG.quaternion),l.copy(t.chestUp).normalize(),c.copy(t.back).addScaledVector(l,-t.back.dot(l)).normalize(),a.crossVectors(l,c).normalize(),eh(a,l,c,this.chestG.quaternion),t.twist&&this.chestG.quaternion.multiply(this._q.setFromAxisAngle(nh,t.twist)),this.chestG.position.copy(t.pelvis).addScaledVector(r,.1*n);let m=Math.sin(t.breath||0);this.chestG.scale.set(1+.007*m,1+.003*m,1+.016*m),this.chestG.updateMatrix(),a.set(1,0,0).applyQuaternion(this.chestG.quaternion),c.set(0,0,1).applyQuaternion(this.chestG.quaternion);for(let u=0;u<2;u++){let y=u===0?-1:1,v=t.hands[u],_=this.shoulders[u].copy(this.shoulderLocal[u]).applyMatrix4(this.chestG.matrix);x.subVectors(v.p,_);let S=x.length()||1,b=Dt(x.dot(l)/S,0,1);_.addScaledVector(l,.034*n*b).addScaledVector(a,-y*.018*n*b),t.elbowPole?(p.copy(t.elbowPole).x*=y,d0(_,v.p,this.upperArm,this.foreArm,p,this.elbows[u],this.handEnds[u]),this._bend[2+u].live=!1):this.placeArm(u,_,v.p,a,l,c,t.wallZ,this.elbows[u],this.handEnds[u]);let M=h.subVectors(this.handEnds[u],this.elbows[u]).normalize();this.wrists[u].copy(this.elbows[u]).addScaledVector(M,this.wristAt),this.arms[u].update(_,this.elbows[u],this.wrists[u],c);let E=d.subVectors(this.elbows[u],_).normalize(),C=this.shoulderCaps[u];C.position.copy(_),C.quaternion.setFromUnitVectors(nh,E);let z=this.hands[u],P=d.copy(M);v.attached&&P.lerp(f0,.4).normalize();let L=v.attached||v.reaching?f.copy(v.n):f.copy(a).multiplyScalar(y).addScaledVector(c,.35);L.addScaledVector(P,-L.dot(P)),L.lengthSq()<1e-6&&L.copy(c),L.normalize();let D=g.crossVectors(P,L).normalize();eh(D,P,L,z.quaternion),z.position.copy(this.wrists[u]);let A=v.attached?1:v.reaching?.12:.4;this.curl[u]+=(A-this.curl[u])*Math.min(1,e*11),z.morphTargetInfluences[0]=this.curl[u]}for(let u=0;u<2;u++){let y=u===0?-1:1,v=t.feet[u],_=this.hips[u].copy(this.hipLocal[u]).applyMatrix4(this.pelvisG.matrix),S=this.footDirs[u];t.kneePole?(p.copy(t.kneePole).x*=y,d0(_,v.ankle,this.thigh,this.shin,p,this.knees[u],this.ankles[u]),this._bend[u].live=!1,S.subVectors(v.toe,this.ankles[u]),S.lengthSq()<1e-6&&S.set(0,-.3,-1),S.normalize()):(this._plant[u]+=((v.attached||v.reaching?1:0)-this._plant[u])*Math.min(1,e*10),this.placeLeg(_,v,y,s,r,o,t.wallZ,this._plant[u],this.knees[u],this.ankles[u],S)),this.legs[u].update(_,this.knees[u],this.ankles[u],o);let b=this.legLoops[u],M=h.subVectors(this.knees[u],_).normalize();b.position.copy(_).addScaledVector(M,.112*n),b.quaternion.setFromUnitVectors(z_,M);let E=this.risers[u],C=d.copy(b.position).addScaledVector(o,.08*n),z=f.set(y*.085*n,.04*n,.1*n).applyMatrix4(this.pelvisG.matrix);E.position.copy(C),g.subVectors(z,C);let P=g.length()||.001;E.quaternion.setFromUnitVectors(nh,g.divideScalar(P)),E.scale.set(1,P,1);let L=this.shoes[u],D=d.set(0,1,0).addScaledVector(S,-S.y).normalize(),A=f.copy(S).negate(),N=g.crossVectors(D,A).normalize();D.crossVectors(A,N).normalize(),eh(N,D,A,L.quaternion),L.position.copy(this.ankles[u])}if(t.look){let u=h.copy(this.headG.position).applyMatrix4(this.chestG.matrix),y=d.subVectors(t.look,u).applyQuaternion(this._q.copy(this.chestG.quaternion).invert()),v=Dt(-Math.atan2(y.x,-y.z),-.95,.95),_=Dt(Math.atan2(y.y,Math.hypot(y.x,y.z)),-.5,.6);this._headQ.setFromEuler(this._e.set(_,v,0)),this.headG.quaternion.slerp(this._headQ,Math.min(1,e*3.2))}if(this.pony){let u=this.pony;this.headG.updateMatrix();let y=this._headM.multiplyMatrices(this.chestG.matrix,this.headG.matrix);u.base.copy(u.baseLocal).applyMatrix4(y);let v=h.set(0,.1*n,0).applyMatrix4(y);u.init||(u.mid.copy(u.base).add(d.set(0,-.08,.05)),u.tip.copy(u.mid).add(d.set(0,-.12,.01)),u.pMid.copy(u.mid),u.pTip.copy(u.tip),u.init=!0);let _=Math.min(e,1/30);for(let[S,b]of[[u.mid,u.pMid],[u.tip,u.pTip]]){let M=(S.x-b.x)*.92,E=(S.y-b.y)*.92,C=(S.z-b.z)*.92;b.copy(S),S.x+=M,S.y+=E-9.8*_*_,S.z+=C}for(let S=0;S<3;S++){lp(u.base,u.mid,.09*n,!0),lp(u.mid,u.tip,.12*n,!1);for(let b of[u.mid,u.tip]){let M=d.subVectors(b,v);M.length()<.112*n&&b.copy(v).addScaledVector(M.normalize(),.112*n);let C=d.subVectors(b,this.chestG.position).dot(c);C<.085*n&&b.addScaledVector(c,.085*n-C)}}u.tube.update(u.base,u.mid,u.tip,c)}}},N_=new w;function lp(i,t,e,n){let s=N_.subVectors(t,i),r=s.length()||1e-6,o=(r-e)/r;n?t.addScaledVector(s,-o):(i.addScaledVector(s,o*.3),t.addScaledVector(s,-o*.7))}var oh=new Mt;function U_(i,t){return oh.set(i),new Mt(oh.r*t,oh.g*t,oh.b*t)}function O_(i,t,e,n){let s=u=>{let y=0;for(;y<i.length-2&&i[y+1].y<u;)y++;let v=i[y],_=i[y+1],S=Dt((u-v.y)/(_.y-v.y),0,1);return{rx:v.rx+(_.rx-v.rx)*S,rz:v.rz+(_.rz-v.rz)*S,cz:v.cz+(_.cz-v.cz)*S}},r=i[i.length-1].y,o=30,a=56,l=a+1,c=[],h=[],d=[],p=new Mt(n),f=e.thick*t*.45;for(let u=0;u<o;u++){let y=Math.pow(u/(o-1),1.35),v=Math.pow(y,1/.85);for(let _=0;_<l;_++){let S=_/a*Math.PI*2,b=-Math.sin(S),M=Math.abs(Math.cos(S)),E=b>0?e.side+(e.front-e.side)*Math.pow(b,1.5):e.side+(e.back-e.side)*Math.pow(-b,1.1);b>0&&(E-=.012*Math.exp(-(((M-.72)/.16)**2))),E*=t;let C=r-(r-E)*y,z=s(C),P=Dt(v/.22,0,1),L=.2+.8*P*P*(3-2*P),D=e.tousle?e.tousle*t*(.5+.5*Math.sin(S*11+v*6)*Math.cos(S*5-v*9))*(1-v*.5)*L:0,A=e.thick*t*(.45+.55*Math.sin(Math.min(1,v*1.3)*Math.PI*.5))*(1-Math.pow(v,6)*.93),N=1.012,W=Math.cos(S)*(z.rx*N+A+D),H=z.cz+Math.sin(S)*(z.rz*N+A+D);c.push(W,C,H);let V=.93+.07*(Math.sin(S*17+v*(e.sweep?1.5:5))*.5+Math.sin(S*41+v*3)*.3);h.push(p.r*V,p.g*V,p.b*V)}}for(let u=0;u<o-1;u++)for(let y=0;y<a;y++){let v=u*l+y,_=v+1,S=v+l,b=S+1;d.push(v,_,S,_,b,S)}let g=c.length/3;c.push(0,r+f+.002*t,s(r).cz),h.push(p.r*.93,p.g*.93,p.b*.93);for(let u=0;u<a;u++)d.push(u,g,u+1);let x=new oe;x.setAttribute("position",new Bt(c,3)),x.setAttribute("color",new Bt(h,3)),x.setIndex(d),x.computeVertexNormals();let m=x.attributes.normal;for(let u=0;u<o;u++){let y=u*l,v=y+a,_=m.getX(y)+m.getX(v),S=m.getY(y)+m.getY(v),b=m.getZ(y)+m.getZ(v),M=Math.hypot(_,S,b)||1;m.setXYZ(y,_/M,S/M,b/M),m.setXYZ(v,_/M,S/M,b/M)}return x}function B_(i,t){let e=-t,n=(a,l,c)=>new w(a*i,l*i,c*i),s=a=>{let l=[],c=[{y:0,rx:.0255,rz:.0165},{y:.02,rx:.033,rz:.0175},{y:.05,rx:.04,rz:.016},{y:.08,rx:.0415,rz:.014},{y:.094,rx:.039,rz:.011}].map(x=>({y:x.y*i,rx:x.rx*i,rz:x.rz*i,cz:-a*.004*i*(x.y/.094)})),h=as(c,{segs:14,exponent:3});l.push({pos:Array.from(h.attributes.position.array),idx:Array.from(h.index.array)});let d=[.029,.0098,-.0092,-.0272],p=[.07,.078,.072,.057],f=[.14,.2,.14],g=[.5,1.25,.75];for(let x=0;x<4;x++){let m=p[x],u=[m*.46,m*.3,m*.24],y=.0088-x*3e-4-(x===3?9e-4:0),v=[],_=[],S=n(e*d[x],.088-Math.abs(x-1.2)*.003,-a*.004),b=0,M=(1-a)*(x-1.5)*-.05*e;v.push(S.clone()),_.push(y*i);for(let E=0;E<3;E++){b+=f[E]+(g[E]-f[E])*a*(x===3?1.06:1);let C=new w(Math.sin(M),Math.cos(b),-Math.sin(b)).normalize(),z=S.clone().addScaledVector(C,u[E]*i*.5);S=S.clone().addScaledVector(C,u[E]*i),v.push(z),_.push((y-E*8e-4)*i),v.push(S.clone()),_.push((y-(E+1)*8e-4+(E<2?4e-4:-4e-4))*i)}l.push(l0(v,_,{radial:7,up:new w(1,0,0),flat:.9}))}{let x=n(e*.026,.022,-.006-a*.004),m=new w(e*(.78-.3*a),.6+.1*a,-.2-.55*a).normalize(),u=new w(e*(.5-.45*a),.85,-.2-.75*a).normalize(),y=x.clone().addScaledVector(m,.036*i),v=y.clone().addScaledVector(u,.03*i),_=[x,x.clone().lerp(y,.5),y,y.clone().lerp(v,.5),v];l.push(l0(_,[.0125,.0112,.0102,.0094,.0082].map(S=>S*i),{radial:7,up:new w(0,.3,1).normalize(),flat:.92}))}return ep(l)},r=s(0),o=s(1);return r.morphAttributes.position=[o.attributes.position],r.morphAttributes.normal=[o.attributes.normal],r.morphTargetsRelative=!1,r}function H_(i,t){let e=[{f:-.076,rx:.019,ry:.024,cy:-.034,cx:0},{f:-.068,rx:.03,ry:.041,cy:-.031,cx:0},{f:-.045,rx:.036,ry:.052,cy:-.026,cx:0},{f:-.012,rx:.039,ry:.052,cy:-.027,cx:0},{f:.02,rx:.041,ry:.045,cy:-.033,cx:0},{f:.055,rx:.043,ry:.038,cy:-.041,cx:.002},{f:.09,rx:.043,ry:.032,cy:-.048,cx:.004},{f:.125,rx:.038,ry:.026,cy:-.055,cx:.008},{f:.152,rx:.028,ry:.019,cy:-.06,cx:.012},{f:.17,rx:.016,ry:.012,cy:-.063,cx:.015},{f:.178,rx:.005,ry:.005,cy:-.064,cx:.016}],n=new Set([4,6]),s=e.map(a=>({y:a.f*i,rx:a.rx*i,rz:a.ry*i,cz:a.cy*i,cx:-t*a.cx*i})),o=as(s,{segs:24,exponent:2.2,color:(a,l,c,h,d)=>{let p=Math.round(h*(e.length-1)),f=-Math.sin(d);return f>.3||p>=e.length-2?b_:n.has(p)&&f<-.35?E_:S_}});return o.rotateX(-Math.PI/2),o}var cs=(i,t,e)=>{let n=Dt((e-i)/(t-i),0,1);return n*n*(3-2*n)},hi=(i,t)=>Math.pow(Math.max(0,i),t),ma=(i,t,e,n,s,r)=>Math.exp(-(((i-e)/s)**2+((t-n)/r)**2)),lh={jug:{rx:1,ry:.74,depth:.86,bolt:[0,-.2],height(i,t,e){let n=hi(1-e*e,.42),s=ma(i,t,0,.36,.62,.2)*.5,r=ma(i,t,0,.1,.9,.2)*.14;return n*(.86-s+r)*(.82+.18*cs(-.74,.1,t))}},top:{rx:1,ry:.7,depth:.82,bolt:[0,-.22],height(i,t,e){let n=hi(1-e*e,.4),s=ma(i,t,0,.34,.72,.2)*.48;return n*(.82-s)*(.84+.16*cs(-.7,.1,t))}},edge:{rx:1,ry:.4,depth:.5,bolt:[0,-.06],height(i,t,e){let n=hi(1-Math.pow(Math.abs(i),2.6),.5),s=cs(-.4,.22,t)*(1-cs(.3,.4,t)*.9);return n*s*.5*hi(1-e**6,.5)}},crimp:{rx:1,ry:.3,depth:.32,bolt:[0,-.04],height(i,t,e){let n=hi(1-Math.pow(Math.abs(i),2.4),.5),s=cs(-.3,.16,t)*(1-cs(.22,.3,t)*.92);return n*s*.32*hi(1-e**6,.5)}},sloper:{rx:1,ry:.78,depth:.42,bolt:[.1,-.1],height(i,t,e){return hi(1-e*e,.75)*.42*(.9+.1*cs(-.5,.5,t))}},pinch:{rx:.36,ry:1,depth:.6,bolt:[0,0],height(i,t,e){return hi(1-Math.pow(Math.abs(i)/.36,3),.5)*hi(1-Math.abs(t)**3.2,.5)*.6*(1-.18*ma(i,t,0,0,1,.3))}},pocket:{rx:.95,ry:.82,depth:.52,bolt:[0,-.42],height(i,t,e){return hi(1-e*e,.5)*.52*(1-.82*ma(i,t,0,.08,.34,.24))}},foot:{rx:1,ry:.8,depth:.62,bolt:[0,-.05],height(i,t,e){return hi(1-e*e,.5)*.62*(.8+.2*cs(-.5,.3,t))}}},ah=9,ch=26,p0=new Map;function k_(i,t,e){let n=`${i}:${t}:${e?1:0}`;if(p0.has(n))return p0.get(n);let s=lh[i]||lh.jug,r=pe(t*977+i.length*131+(e?7:0)),o=Array.from({length:8},()=>r()*Math.PI*2),a=e?.16:.07,l=v=>1+a*(Math.sin(v*2+o[0])*.5+Math.sin(v*3+o[1])*.35+Math.sin(v*5+o[2])*.15),c=(v,_)=>1+(e?.2:.06)*(Math.sin(v*3.3+o[3])*Math.sin(_*2.9+o[4])+.5*Math.sin(v*6.1+_*4.3+o[5])),h=e?0:.045,d=ch+1,p=[],f=[],g=[],x=(v,_)=>{let S=_/ch*Math.PI*2,b=v*l(S),M=Math.cos(S)*b*s.rx,E=Math.sin(S)*b*s.ry;return[M,E]};for(let v=0;v<=ah;v++){let _=1-Math.pow(1-v/ah,1.45);for(let S=0;S<d;S++){let[b,M]=x(_,S),E=Math.max(0,s.height(b,M,_))*c(b,M)+h*(e?0:1);p.push(b,M,E),g.push(E)}}for(let v=0;v<d;v++){let[_,S]=x(1,v);p.push(_*1.012,S*1.012,e?-.03:0),g.push(0)}for(let v=0;v<ah+1;v++)for(let _=0;_<ch;_++){let S=v*d+_,b=S+1,M=S+d,E=M+1;v===0?f.push(S,M,E):f.push(S,M,b,b,M,E)}let m=new oe;m.setAttribute("position",new Bt(p,3)),m.setIndex(f),m.computeVertexNormals();let u=m.attributes.normal;for(let v=0;v<=ah+1;v++){let _=v*d,S=_+ch,b=u.getX(_)+u.getX(S),M=u.getY(_)+u.getY(S),E=u.getZ(_)+u.getZ(S),C=Math.hypot(b,M,E)||1;u.setXYZ(_,b/C,M/C,E/C),u.setXYZ(S,b/C,M/C,E/C)}for(let v=0;v<d;v++)u.setXYZ(v,0,0,1);let y={pos:m.attributes.position.array,nor:u.array,idx:f,depth:s.depth,bolt:s.bolt,T:s};return p0.set(n,y),y}var ga=new We,hp=new We,Lr=new se,up=new re,ya=new w,m0=new w,Si=new w,hh=new w(0,0,1),Cr=new Mt,V_=new Mt("#f1eee7"),Ps=new w,Pr=new w;function dp(i,t=Lr){ya.set(i.n.x,i.n.y,i.n.z).normalize(),ga.setFromUnitVectors(hh,ya),hp.setFromAxisAngle(hh,i.rot||0),ga.multiply(hp);let e=i.size*.5;return m0.set(e,e,e),Si.set(i.x,i.y,i.z),t.compose(Si,ga,m0)}function uh(i,{colorOf:t,chalk:e=.6,rock:n=!1,seed:s=1,material:r}={}){let o=pe(s),a=[],l=[],c=[],h=[],d=[],p=[],f=0;for(let y of i){let v=k_(y.type,(y.v||0)%5,n);dp(y,Lr),up.getNormalMatrix(Lr);let _=.95+o()*.09,S=(y.chalk!=null?y.chalk:e)*(.65+o()*.55)*(y.type==="foot"?.35:1),b=v.pos.length/3;for(let M=0;M<b;M++){let E=v.pos[M*3],C=v.pos[M*3+1],z=v.pos[M*3+2];Si.set(E,C,z).applyMatrix4(Lr),Ps.set(v.nor[M*3],v.nor[M*3+1],v.nor[M*3+2]).applyMatrix3(up).normalize(),a.push(Si.x,Si.y,Si.z),l.push(Ps.x,Ps.y,Ps.z),h.push(E*y.size*4,C*y.size*4),Cr.set(t(y,Si)).multiplyScalar(_);let P=Dt(Ps.y*1.2+.25,0,1),L=Dt(z/v.depth,0,1),D=Dt(S*(.25+P*.9)*(.35+L*.9),0,1);Cr.multiplyScalar(.9+.1*L),Cr.lerp(V_,D*.5),c.push(Cr.r,Cr.g,Cr.b)}for(let M of v.idx)d.push(f+M);f+=b,!n&&y.type!=="foot"&&p.push(y,v)}let g=new oe;g.setAttribute("position",new Bt(a,3)),g.setAttribute("normal",new Bt(l,3)),g.setAttribute("color",new Bt(c,3)),g.setAttribute("uv",new Bt(h,2)),g.setIndex(d);let x=r||new Ce({vertexColors:!0,roughness:.84,metalness:0,normalMap:Mi(2,1.2),normalScale:new yt(.45,.45)}),m=new ne(g,x);m.castShadow=!0,m.receiveShadow=!0;let u=new Me;if(u.add(m),p.length){let y=new qe(.0085,.0085,.006,10);y.rotateX(Math.PI/2);let v=new Di(y,new Ce({color:"#3c3b39",roughness:.45,metalness:.6}),p.length/2);for(let _=0;_<p.length;_+=2){let S=p[_],b=p[_+1];dp(S,Lr);let[M,E]=b.bolt,C=Math.max(.05,b.T.height(M,E,Math.hypot(M/b.T.rx,E/b.T.ry))+.03);Si.set(M,E,C).applyMatrix4(Lr),ya.set(S.n.x,S.n.y,S.n.z).normalize(),ga.setFromUnitVectors(hh,ya),v.setMatrixAt(_/2,new se().compose(Si,ga,m0.set(1,1,1)))}v.receiveShadow=!0,u.add(v)}return u}function g0(i,{lightDir:t,chalk:e=.5,shadow:n=.34,seed:s=3}={}){let r=pe(s),o=new Me;o.userData.noAO=!0;let a=(h,d,p,f,g)=>{if(!h.length)return;let x=[],m=[],u=[],y=[];h.forEach((S,b)=>{let M=Ps.set(S.h.n.x,S.h.n.y,S.h.n.z).normalize();Pr.set(0,1,0).addScaledVector(M,-M.y).normalize();let E=ya.crossVectors(Pr,M).normalize(),C=Si.set(S.h.x,S.h.y,S.h.z).addScaledVector(M,S.lift).addScaledVector(E,S.ox).addScaledVector(Pr,S.oy),z=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[P,L]of z)x.push(C.x+E.x*P*S.rx+Pr.x*L*S.ry,C.y+E.y*P*S.rx+Pr.y*L*S.ry,C.z+E.z*P*S.rx+Pr.z*L*S.ry),m.push(P*.5+.5,L*.5+.5),u.push(S.a,S.a,S.a);y.push(b*4,b*4+1,b*4+2,b*4,b*4+2,b*4+3)});let v=new oe;v.setAttribute("position",new Bt(x,3)),v.setAttribute("uv",new Bt(m,2)),v.setAttribute("color",new Bt(u,3)),v.setIndex(y);let _=new ne(v,new an({map:d,color:p,transparent:!0,opacity:f,depthWrite:!1,blending:g,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!0}));_.renderOrder=1,o.add(_)},l=[],c=[];for(let h of i){let d=h.size*.5;if(n>0){let p=t?-t.x:.3,f=t?-t.y:-.8,g=Math.hypot(p,f)||1,x=(lh[h.type]||lh.jug).depth*d;l.push({h,lift:.0015,ox:p/g*x*.5,oy:f/g*x*.75,rx:d*1.5,ry:d*1.45,a:.65+r()*.3})}e>0&&h.type!=="foot"&&!h.extra&&c.push({h,lift:.002,ox:(r()-.5)*d*.5,oy:d*(.35+r()*.4),rx:d*(1.7+r()*.8),ry:d*(1.3+r()*.6),a:.5+r()*.5})}return a(l,pa(0,"40,34,28"),"#ffffff",n,Ni),a(c,pa(0,"255,253,248"),"#ffffff",e*.34,Ni),o}function fp(i,t){let e=new Me;e.userData.noAO=!0;let n=new Ce({color:t,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),s=new Fe(.085,.019);for(let r of i){if(!r.start&&!r.finish)continue;let o=Ps.set(r.n.x,r.n.y,r.n.z).normalize();for(let a of r.finish?[-1,1]:[1]){let l=new ne(s,n),c=r.size*.5+.055;l.position.set(r.x+a*c,r.y-r.size*.32,r.z).addScaledVector(o,.004),l.quaternion.setFromUnitVectors(hh,o),l.rotateZ(a*.2),l.receiveShadow=!0,e.add(l)}}return e}var xa=new w;function Xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;xa.copy(t),xa[n]=0,xa.normalize();let c=.5*o/(o+a),h=1-xa.angleTo(i)/l;return Math.sign(xa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ls=class i extends fn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new w,c=new w,h=new w(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new w,m=.5/o;for(let u=0,y=0;u<d.length;u+=3,y+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*r,d[u+1]=h.y*Math.sign(l.y)+c.y*r,d[u+2]=h.z*Math.sign(l.z)+c.z*r,p[u+0]=c.x,p[u+1]=c.y,p[u+2]=c.z,Math.floor(u/g)){case 0:x.set(1,0,0),f[y+0]=Xn(x,c,"z","y",r,n),f[y+1]=1-Xn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-Xn(x,c,"z","y",r,n),f[y+1]=1-Xn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-Xn(x,c,"x","z",r,t),f[y+1]=Xn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Xn(x,c,"x","z",r,t),f[y+1]=1-Xn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Xn(x,c,"x","y",r,t),f[y+1]=1-Xn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=Xn(x,c,"x","y",r,t),f[y+1]=1-Xn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function mp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new oe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],p=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=pp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let g=pp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function pp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){let x=h.getComponent(p,g);a.setComponent(p+d,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var G_=["#d8d2c8","#cbc3b6","#a7abaa","#b9b2a8"],Ir={x0:-11,x1:11,z0:-1.05,z1:18.5,eave:10.25,ridge:13.6,ridgeZ:6.4};function De(i,t,e,n=1.2){let s=new fn(i,t,e),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.uv,c=[i,t,e].indexOf(Math.max(i,t,e));for(let h=0;h<r.count;h++){let d=[r.getX(h),r.getY(h),r.getZ(h)],p=[Math.abs(o.getX(h)),Math.abs(o.getY(h)),Math.abs(o.getZ(h))],f=p.indexOf(Math.max(...p)),g=[0,1,2].filter(u=>u!==f),x=g.includes(c)?c:g[1],m=g.find(u=>u!==x);a.setXY(h,d[m]/n+f*.37,d[x]/n)}return s}function gp(i){let t=new Me;t.name="gym";let e=$=>new Ce({roughness:.9,metalness:0,...$}),n=($,j,tt=0,F=0,mt=0,{cast:Tt=!1,receive:At=!0}={})=>{let ct=new ne($,j);return ct.position.set(tt,F,mt),ct.castShadow=Tt,ct.receiveShadow=At,t.add(ct),ct},s=Ir,r=s.x1-s.x0,o=s.z1-s.z0,a=0,l=(s.z0+s.z1)/2,c=u0("ash"),h=u0("oak"),d=e({map:c.map,normalMap:c.normalMap,normalScale:new yt(.35,.35),roughness:.72}),p=e({map:h.map,normalMap:h.normalMap,normalScale:new yt(.35,.35),roughness:.75}),f=th(3,.5);f.repeat.set(.5,.5);let g=e({color:"#e9e3d9",roughness:.96,normalMap:f,normalScale:new yt(.25,.25)}),x=e({color:"#4d4b48",roughness:.62,metalness:.25}),m=e({color:"#3b3a39",roughness:.8}),u=Pn(512,512,($,j,tt)=>{let F=pe(3);$.fillStyle="#ffffff",$.fillRect(0,0,j,tt);for(let mt=0;mt<16e3;mt++){let Tt=F()<.5?0:255;$.fillStyle=`rgba(${Tt},${Tt},${Tt},${F()*.035})`;let At=1+F()*1.6;$.fillRect(F()*j,F()*tt,At,At)}for(let mt=0;mt<8;mt++)for(let Tt=0;Tt<8;Tt++){let At=(Tt+mt%2*.5+.25)*(j/8),ct=(mt+.5)*(tt/8);$.fillStyle="rgba(82,76,69,0.5)",$.beginPath(),$.arc(At,ct,1.55,0,Math.PI*2),$.fill(),$.fillStyle="rgba(255,255,255,0.22)",$.beginPath(),$.arc(At+.5,ct+.9,.9,0,Math.PI*2),$.fill()}},{repeat:!0}),y=Mi(1,1.4);{let $=[],j=[],tt=[],F=[],mt=[],Tt=new Mt;for(let T of i.tris){let{p:Z,q:xt,r:dt}=T;(xt.x-Z.x)*(dt.y-Z.y)-(xt.y-Z.y)*(dt.x-Z.x)<0&&([xt,dt]=[dt,xt]),Tt.set(G_[T.tone]);for(let wt of[Z,xt,dt]){$.push(wt.x,wt.y,wt.z),j.push(T.n.x,T.n.y,T.n.z);let at=.94+.08*(wt.y/i.top);tt.push(Tt.r*at,Tt.g*at,Tt.b*at),F.push(wt.x/1.6,wt.y/1.6)}for(let[wt,at]of[[Z,xt],[xt,dt],[dt,Z]])mt.push(wt.x,wt.y,wt.z+.002,at.x,at.y,at.z+.002)}let At=new oe;At.setAttribute("position",new Bt($,3)),At.setAttribute("normal",new Bt(j,3)),At.setAttribute("color",new Bt(tt,3)),At.setAttribute("uv",new Bt(F,2));let ct=e({vertexColors:!0,map:u,normalMap:y,normalScale:new yt(.14,.14),roughness:.94});y.repeat.set(2.5,2.5);let qt=n(At,ct);qt.name="wall";let Gt=new oe;Gt.setAttribute("position",new Bt(mt,3));let Xt=new hr(Gt,new vs({color:"#7d766b",transparent:!0,opacity:.38}));t.add(Xt);let I=i.z(0,i.top-.01);n(De(r+.4,.14,I+1.25),d,0,i.top+.07,(I-1.2)/2+.02),n(new Fe(r+.4,s.eave-i.top+.4),g,0,(s.eave+i.top)/2+.2,s.z0+.03)}let v=ip(11,[203,197,188]),_=e({map:v,roughness:.55,normalMap:th(8,.35),normalScale:new yt(.12,.12),envMapIntensity:.7});v.repeat.set(7,6),_.normalMap.repeat.set(5,4);let S=n(new Fe(r+4,o+4),_,a,0,l);S.rotation.x=-Math.PI/2;{let $=[];for(let tt=s.x0+3.66;tt<s.x1;tt+=3.66)$.push(tt,.002,2.6,tt,.002,s.z1);for(let tt=6.6;tt<s.z1;tt+=4)$.push(s.x0,.002,tt,s.x1,.002,tt);let j=new oe;j.setAttribute("position",new Bt($,3)),t.add(new hr(j,new vs({color:"#8e877c",transparent:!0,opacity:.45})))}let b=th(5,.9),M=e({color:"#5b6166",roughness:.86,normalMap:b,normalScale:new yt(.35,.35)}),E=e({color:"#62686c",roughness:.86,normalMap:b,normalScale:new yt(.35,.35)}),C=r/6;for(let $=0;$<6;$++){let j=s.x0+C/2+$*C;n(new Ls(C-.025,.32,2.5,4,.045),$%2?E:M,j,.17,1.27,{cast:!0})}n(De(r,.14,.06),d,0,.07,2.56);let z=Pn(1024,512,($,j,tt)=>{let F=$.createLinearGradient(0,0,0,tt);F.addColorStop(0,"#dfe7ea"),F.addColorStop(.55,"#f0efe8"),F.addColorStop(1,"#e4e3d6"),$.fillStyle=F,$.fillRect(0,0,j,tt);let mt=pe(9);for(let Tt=0;Tt<3;Tt++){let At=90+Tt*50;for(let ct=0;ct<At;ct++){let qt=mt()*j,Gt=tt*(.42+Tt*.16),Xt=Gt+mt()*tt*.5-Math.sin(qt*.012+Tt)*tt*.08,I=26+mt()*46,T=$.createRadialGradient(qt,Xt,0,qt,Xt,I),Z=[[178,184,170],[156,166,146],[134,146,124]][Tt],xt=.22+mt()*.18;T.addColorStop(0,`rgba(${Z[0]+mt()*14},${Z[1]+mt()*14},${Z[2]},${xt})`),T.addColorStop(1,`rgba(${Z[0]},${Z[1]},${Z[2]},0)`),$.fillStyle=T,$.fillRect(qt-I,Xt-I,I*2,I*2)}}}),P=($,j)=>{let tt=new an({map:$,side:Le});return tt.color.setScalar(j),tt},L=n(new Fe(o,s.eave-.9),P(z,1.9),s.x0-.08,.9+(s.eave-.9)/2,l,{receive:!1});L.rotation.y=Math.PI/2,n(De(.5,.9,o),g,s.x0-.2,.45,l),n(De(.42,.05,o),d,s.x0-.02,.925,l);let D=2.2;for(let $=s.z0+.25;$<=s.z1+.01;$+=D*2)n(De(.22,s.eave,.34),d,s.x0+.1,s.eave/2,$,{cast:!1});for(let $=s.z0+.25+D;$<=s.z1;$+=D*2)n(De(.05,s.eave-.9,.06),x,s.x0+.02,.9+(s.eave-.9)/2,$);for(let $ of[3.9,6.9])n(De(.05,.06,o),x,s.x0+.02,$,l);let A=n(new Fe(o,s.eave),g,s.x1,s.eave/2,l);A.rotation.y=-Math.PI/2,n(De(.04,3.2,12.4),m,s.x1-.02,2.1,9.2);for(let $=3.05;$<=15.36;$+=.11)n(De(.045,3.2,.06),p,s.x1-.06,2.1,$);n(De(.09,.06,12.5),p,s.x1-.05,3.73,9.2);let N=n(new Fe(r,s.eave),g,0,s.eave/2,s.z1);N.rotation.y=Math.PI;let W=n(new Fe(r-3,3.6),P(z,1.7),0,7.2,s.z1-.05,{receive:!1});W.rotation.y=Math.PI;for(let $=s.x0+1.5;$<=s.x1-1.4;$+=3.8)n(De(.06,3.6,.06),x,$,7.2,s.z1-.08);let H=new an({color:"#f3f5f4",side:Le});H.color.multiplyScalar(2.6);let J=e({map:c.map,color:"#f1e6d6",roughness:.8,side:Le}),V=($,j,tt)=>{let F=Math.hypot(j-$,s.ridge-s.eave),mt=Math.atan2(s.ridge-s.eave,j-$),Tt=new Fe(r+.4,F),At=Tt.attributes.uv;for(let qt=0;qt<At.count;qt++)At.setXY(qt,At.getY(qt)*F/1.2,At.getX(qt)*r/1.2);let ct=n(Tt,tt,0,(s.eave+s.ridge)/2,($+j)/2,{receive:!1});return ct.rotation.x=Math.PI/2-mt,{len:F,ang:mt}},et=V(s.z0,s.ridgeZ,H),st=V(s.z1,s.ridgeZ,J);for(let $=s.x0;$<=s.x1+.01;$+=D)for(let[j,tt]of[[s.z0,et],[s.z1,st]]){let F=n(De(.16,.46,tt.len),d,$,(s.eave+s.ridge)/2-.24,(j+s.ridgeZ)/2);F.rotation.x=-tt.ang}for(let $=s.x0+D;$<s.x1;$+=D*2)n(De(.14,.32,o-.2),d,$,s.eave-.05,l);for(let $=1;$<5;$++){let j=$/5;n(De(r,.05,.06),x,0,s.eave+(s.ridge-s.eave)*j-.03,s.z0+(s.ridgeZ-s.z0)*j)}for(let $=1;$<6;$++){let j=$/6;n(De(r,.12,.14),d,0,s.eave+(s.ridge-s.eave)*j-.12,s.z1+(s.ridgeZ-s.z1)*j)}n(De(r,.4,.22),d,0,s.ridge-.34,s.ridgeZ),n(De(r,.3,.2),d,0,s.eave-.02,s.z0+.12);let vt=new fr;vt.moveTo(s.z0,s.eave),vt.lineTo(s.ridgeZ,s.ridge),vt.lineTo(s.z1,s.eave),vt.lineTo(s.z0,s.eave);let K=new zo(vt),O=n(K,H,s.x0-.06,0,0,{receive:!1});O.rotation.y=-Math.PI/2;let q=n(K,e({color:"#e9e3d9",roughness:.96,side:Le}),s.x1+.02,0,0);q.rotation.y=-Math.PI/2;let ot=e({color:"#565a5c",roughness:.95,normalMap:fa(1),normalScale:new yt(.4,.4)});ot.normalMap.repeat.set(6,3);let X=($,j,tt=2.4,F=0)=>{let mt=new Me;mt.position.set($,0,j),mt.rotation.y=F,t.add(mt);let Tt=(At,ct,qt,Gt,Xt,I=!0)=>{let T=new ne(At,ct);T.position.set(qt,Gt,Xt),T.castShadow=I,T.receiveShadow=!0,mt.add(T)};Tt(De(tt,.36,.6),d,0,.18,0),Tt(new Ls(tt-.06,.09,.54,3,.03),ot,0,.405,0),mt.updateMatrixWorld(!0);for(let At of[...mt.children])At.applyMatrix4(mt.matrix),t.add(At);t.remove(mt)};X(-7.6,6.6,3),X(7.4,6.2,2.4),X(-9.6,12.5,2.4,Math.PI/2);let k=["#7d8a66","#6c7a58","#8b9773"].map($=>e({color:$,roughness:.85})),Y=e({color:"#4f463a",roughness:1}),ht=e({color:"#75634f",roughness:.95}),it=($,j,tt=1,F=1)=>{n(De(1*tt,.6,1*tt),d,$,.3,j,{cast:!0}),n(new fn(.9*tt,.03,.9*tt),Y,$,.595,j);let mt=pe(F*977),Tt=3.1+mt()*1.2,At=(mt()-.5)*.12,ct=n(new qe(.025,.05,Tt,7),ht,$+At*Tt*.5,.6+Tt/2,j,{cast:!0});ct.rotation.z=-At;for(let qt=0;qt<70;qt++){let Gt=.45+mt()*.6,Xt=.2+(1-Math.abs(Gt-.75)*1.6)*.7,I=mt()*Math.PI*2,T=Xt*Math.sqrt(mt()),Z=n(new si(.07+mt()*.1,1),k[qt%3],$+At*Tt*Gt+Math.cos(I)*T,.6+Tt*Gt,j+Math.sin(I)*T,{cast:!0});Z.scale.set(1,.55+mt()*.25,1),Z.rotation.set(mt(),mt()*3,mt())}};it(-9.9,4.3,1,1),it(-9.9,9.2,1.1,2),it(9.9,16.4,1,3),it(-9.9,16.6,1,4);{let $=s.x1-.25,j=1.9,tt=1.8,F=1.5;n(De(.4,.04,tt),d,$,F,j,{cast:!0}),n(De(.4,.04,tt),d,$,.04,j);for(let At of[.52,1])n(De(.4,.03,tt),d,$,At,j);for(let At of[-tt/2,0,tt/2])n(De(.4,F,.04),d,$,F/2,j+At,{cast:!0});let mt=pe(31),Tt=["#8b8f7a","#a79b88","#6c7278","#b9a58a","#7d6f62"].map(At=>e({color:At,roughness:1}));for(let At=0;At<7;At++){let ct=At%3,qt=At%2;n(new Ls(.26,.2+mt()*.16,.3+mt()*.3,2,.05),Tt[At%5],$,[.17,.66,1.14][ct],j+(qt?.45:-.45)+(mt()-.5)*.2,{cast:!0})}}let _t=Pn(256,320,($,j,tt)=>{$.fillStyle="#ece6db",$.fillRect(0,0,j,tt),$.strokeStyle="#6b6660",$.lineWidth=3.5,$.lineJoin="round",$.lineCap="round",$.beginPath(),$.moveTo(74,186),$.lineTo(118,128),$.lineTo(140,156),$.lineTo(158,136),$.lineTo(186,186),$.stroke()});n(De(.04,1.5,1.2),p,s.x1-.03,6,9.2);let Et=n(new Fe(1.1,1.4),e({map:_t,roughness:.95}),s.x1-.055,6,9.2);Et.rotation.y=-Math.PI/2;let ft=e({color:"#34332f",roughness:.7,side:Le});for(let[$,j]of[[-5.5,11],[0,12.5],[5.5,11]])n(new qe(.005,.005,3.2,4),x,$,s.eave-1.6,j),n(new qe(.05,.24,.2,20,1,!0),ft,$,s.eave-3.3,j,{cast:!1});let gt=160,bt=new Float32Array(gt*3),Ut=pe(77);for(let $=0;$<gt;$++)bt[$*3]=-10+Ut()*20,bt[$*3+1]=Ut()*9,bt[$*3+2]=.6+Ut()*5;let St=new oe;St.setAttribute("position",new xe(bt,3));let Lt=new uo(St,new ur({color:"#fffaf0",size:.014,transparent:!0,opacity:.32,depthWrite:!1}));Lt.userData.noAO=!0,Lt.frustumCulled=!1,W_(t),t.add(Lt);function Ht($,j){for(let tt=0;tt<gt;tt++)bt[tt*3]+=Math.sin(j*.13+tt)*.01*$,bt[tt*3+1]+=(Math.sin(j*.07+tt*1.7)*.016-.005)*$,bt[tt*3+1]<.4&&(bt[tt*3+1]=9);St.attributes.position.needsUpdate=!0}return{group:t,update:Ht,probe:new w(0,3.6,5.2),env:{background:"#e9e5dd",fog:{color:"#e9e5dd",near:30,far:90},hemi:{sky:"#f6f3ec",ground:"#cdbfa9",intensity:.2},sun:{color:"#fff6ea",intensity:2.3,dir:new w(-.36,.84,.42).normalize(),radius:5},envIntensity:.72,exposure:1}}}function W_(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh||e.name)continue;let n=e.material.uuid+(e.castShadow?"c":"")+(e.receiveShadow?"r":"");t.has(n)||t.set(n,[]),t.get(n).push(e)}for(let e of t.values()){if(e.length<2)continue;let n=e.map(a=>{a.updateMatrix();let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();l.applyMatrix4(a.matrix);for(let c of Object.keys(l.attributes))["position","normal","uv","color"].includes(c)||l.deleteAttribute(c);return l}),s=Object.keys(n[0].attributes).sort().join();if(!n.every(a=>Object.keys(a.attributes).sort().join()===s))continue;let r=mp(n,!1);if(!r)continue;let o=new ne(r,e[0].material);o.castShadow=e[0].castShadow,o.receiveShadow=e[0].receiveShadow;for(let a of e)i.remove(a);i.add(o)}}function yp(i,t,e){let n=new Me,s=new Ce({color:"#56595a",roughness:.55,metalness:.15}),r=new ne(new Ls(.3,.4,.2,3,.05),s);r.castShadow=!0,n.add(r);let o=new ne(new fn(.46,.56,.016),new Ce({color:"#7d7f7f",roughness:.5,metalness:.3}));o.position.z=-.11,o.receiveShadow=!0,n.add(o);let a=new ne(new qe(.035,.028,.06,12),s);return a.position.set(0,-.22,0),n.add(a),n.position.set(i,t,e+.13),n}var cn=(i,t,e)=>{let n=Dt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function xp(i){let t=new Me;t.name="crag";let e=Se(101),n=Se(202),s=Se(303),r=K=>new Ce({roughness:.95,metalness:0,...K}),o=new Mt,a={gray:new Mt("#b3ada3"),warm:new Mt("#c2b5a1"),cool:new Mt("#9d9a95"),streak:new Mt("#77736d"),lichen:new Mt("#8f977a"),olive:new Mt("#7c8462"),light:new Mt("#bdb7ab")},l=(K,O,q)=>{let ot=Cn(e,K/3.5,O/3.5,3)*.5+.5;return q.copy(a.gray).lerp(a.warm,cn(.42,.75,ot)).lerp(a.cool,cn(.5,.2,ot)*.6),q},c=Mi(4,2.2),h=i.mesh;{let q=new Fe(h.x1-h.x0,h.y1-h.y0,300,168);q.translate((h.x0+h.x1)/2,(h.y0+h.y1)/2,0);let ot=q.attributes.position,X=new Float32Array(ot.count*3);for(let ft=0;ft<ot.count;ft++){let gt=ot.getX(ft),bt=ot.getY(ft),Ut=i.z(gt,bt);ot.setZ(ft,Ut),l(gt,bt,o);let St=(i.z(gt+.4,bt)+i.z(gt-.4,bt)+i.z(gt,bt+.4)+i.z(gt,bt-.4))/4,Lt=Dt((Ut-St)*7,-1,1);o.multiplyScalar(1+Lt*.1),X[ft*3]=o.r,X[ft*3+1]=o.g,X[ft*3+2]=o.b}q.setAttribute("color",new xe(X,3)),q.computeVertexNormals();let k=2048,Y=1152,ht=Pn(k,Y,ft=>{let gt=ft.createImageData(k,Y),bt=pe(17),Ut=(h.x1-h.x0)/k,St=(h.y1-h.y0)/Y;for(let Lt=0;Lt<Y;Lt++){let Ht=h.y1-(Lt+.5)*St;for(let $=0;$<k;$++){let j=h.x0+($+.5)*Ut,tt=1,F=0,mt=0,Tt=i.joint(j,Ht);tt*=.7+.3*cn(0,.3,Tt),tt*=1+.05*cn(.5,1,Tt)*(1-cn(1,1.0001,Tt));let At=cn(.3,.8,n(j*1.9,Ht*.14)*.5+.5)*cn(14,5,Ht);tt*=1-.16*At,tt*=1+.05*s(j/.6,Ht/.6);let ct=bt();ct<.05?tt*=.8:ct>.94&&(tt*=1.1),F=.04*(e(j/1.3,Ht/1.3)*.5+.5),mt=cn(.66,.85,s(j/1.7+4,Ht/1.7)*.5+.5)*.07*(bt()<.6?1:.3);let qt=(Lt*k+$)*4;gt.data[qt]=255*Dt(tt*(1+F)*(1-mt*.35),0,1),gt.data[qt+1]=255*Dt(tt*(1-mt*.1),0,1),gt.data[qt+2]=255*Dt(tt*(1-F)*(1-mt*.6),0,1),gt.data[qt+3]=255}}ft.putImageData(gt,0,0)}),it=q.attributes.uv,_t=new Float32Array(it.count*2);for(let ft=0;ft<it.count;ft++)it.setXY(ft,(ot.getX(ft)-h.x0)/(h.x1-h.x0),(ot.getY(ft)-h.y0)/(h.y1-h.y0)),_t[ft*2]=ot.getX(ft)/.7,_t[ft*2+1]=ot.getY(ft)/.7;q.setAttribute("uv1",new xe(_t,2)),c.channel=1;let Et=new ne(q,r({vertexColors:!0,map:ht,normalMap:c,normalScale:new yt(.55,.55),side:Le,roughness:.93}));Et.receiveShadow=!0,Et.castShadow=!0,t.add(Et)}let d=Mi(4,2.2).clone();d.channel=0,d.repeat.set(3,3),d.needsUpdate=!0;let p=r({vertexColors:!0,normalMap:d,normalScale:new yt(.55,.55),roughness:.93}),f=new Mt,g=(K,O)=>l(O.x,O.y,f).multiplyScalar(1.03),x=r({vertexColors:!0,flatShading:!0}),m=(K,O,q,ot,X,k,Y,ht=3)=>{let it=new si(1,ht),_t=it.attributes.position,Et=Se(Y),ft=new Float32Array(_t.count*3);for(let bt=0;bt<_t.count;bt++){let Ut=_t.getX(bt),St=_t.getY(bt),Lt=_t.getZ(bt),Ht=1+.18*Et(Ut*1.7+Lt,St*1.7)+.07*Et(Ut*5,St*5+Lt*3);_t.setXYZ(bt,Ut*Ht*ot+K,St*Ht*X+O,Lt*Ht*k+q);let $=Et(Ut*3,Lt*3)*.5+.5;o.copy(a.gray).lerp(a.cool,$*.6),St>.5&&o.lerp(a.olive,cn(.5,.95,St)*.5),ft[bt*3]=o.r,ft[bt*3+1]=o.g,ft[bt*3+2]=o.b}it.setAttribute("color",new xe(ft,3)),it.computeVertexNormals();let gt=new ne(it,x);return gt.castShadow=!0,gt.receiveShadow=!0,t.add(gt),gt};m(9,-14,-12,17,27,11,5,4),m(-6,-24,-14,9,24,10,6),m(25,-10,-8,10,20,9,7);let u=pe(44);for(let K=0;K<9;K++){let O=-4+u()*24,q=2.5+u()*6,ot=.3+u()*.8;m(O,ot*.3,q,ot*1.3,ot*.8,ot,50+K,2)}let y=(K,O)=>{let q=.12*e(K/3,O/3)+.05*n(K,O);return q-=Math.max(0,O-8.5)**2*.9,q-=Math.max(0,-4.6-K)**2*.7,q-=Math.max(0,K-21)**2*.5,q};{let K=new Fe(42,24,120,70);K.rotateX(-Math.PI/2),K.translate(5,0,9.5);let O=K.attributes.position,q=new Float32Array(O.count*3),ot=new Mt("#858a63"),X=new Mt("#a79d7e"),k=new Mt("#93846c"),Y=new Mt("#6f7850");for(let it=0;it<O.count;it++){let _t=O.getX(it),Et=O.getZ(it),ft=y(_t,Et);O.setY(it,ft);let gt=s(_t/2.5,Et/2.5)*.5+.5;o.copy(ot).lerp(X,cn(.4,.8,gt)).lerp(Y,cn(.35,.1,gt)*.6),Et<1.6&&o.lerp(k,cn(1.6,.2,Et)*.7),ft<-.6&&o.lerp(k,.4),q[it*3]=o.r,q[it*3+1]=o.g,q[it*3+2]=o.b}K.setAttribute("color",new xe(q,3)),K.computeVertexNormals();let ht=new ne(K,r({vertexColors:!0}));ht.receiveShadow=!0,t.add(ht)}let v={x:-390,z:-430},_=(K,O)=>{let q=Math.hypot((K-v.x)*.9,O-v.z),ot=-95+Math.max(0,q-200)*.27+22*Cn(n,K/160,O/160,3)*cn(195,320,q);ot+=Math.max(0,q-640)*.55;let X=Math.hypot(K-6,O+2);return ot-=30*cn(140,25,X),ot};{let q=new Fe(1800,1800,150,150);q.rotateX(-Math.PI/2),q.translate(-350,0,-380);let ot=q.attributes.position,X=new Float32Array(ot.count*3),k=new Mt("#5f6a49"),Y=new Mt("#87895f"),ht=new Mt("#9b927a"),it=new Mt("#8e8b84");for(let _t=0;_t<ot.count;_t++){let Et=ot.getX(_t),ft=ot.getZ(_t),gt=_(Et,ft);ot.setY(_t,gt);let bt=e(Et/90,ft/90)*.5+.5;o.copy(k).lerp(Y,cn(.62,.85,bt)*.6),o.lerp(ht,cn(-84,-92,gt)),o.lerp(it,cn(90,170,gt)*.7),X[_t*3]=o.r,X[_t*3+1]=o.g,X[_t*3+2]=o.b}q.setAttribute("color",new xe(X,3)),q.computeVertexNormals(),t.add(new ne(q,r({vertexColors:!0})))}{let K=new _s(330,64);K.rotateX(-Math.PI/2);let O=new ne(K,new Ce({color:"#7f98a1",roughness:.32,metalness:0,envMapIntensity:.35}));O.position.set(v.x,-92,v.z),O.scale.set(1.15,1,1),t.add(O)}let S=(()=>{let K=[],O=new qe(.04,.07,.5,5);O.translate(0,.25,0),K.push([O,"#5a4a3a"]);let q=[[.42,.62,.36],[.31,.52,.68],[.17,.42,.98]];for(let[ht,it,_t]of q){let Et=new xo(ht,it,6,1,!0);Et.translate(0,_t,0),K.push([Et,"#ffffff"])}let ot=[],X=[],k=new Mt;for(let[ht,it]of K){let Et=ht.toNonIndexed().attributes.position;k.set(it);for(let ft=0;ft<Et.count;ft++){ot.push(Et.getX(ft),Et.getY(ft),Et.getZ(ft));let gt=it==="#ffffff"?.85+.15*(Et.getY(ft)%.3)/.3:1;X.push(k.r*gt,k.g*gt,k.b*gt)}}let Y=new oe;return Y.setAttribute("position",new Bt(ot,3)),Y.setAttribute("color",new Bt(X,3)),Y.computeVertexNormals(),Y})(),b=r({vertexColors:!0,flatShading:!0,roughness:.9}),M=["#5b6745","#66724c","#4f5b3e","#707b52","#58653f"].map(K=>new Mt(K)),E=(K,O)=>{let q=new Di(S,b,K.length),ot=new se,X=new We,k=new w,Y=new w;return K.forEach((ht,it)=>{X.setFromAxisAngle(new w(0,1,0),ht.r),k.set(ht.s*.9,ht.s,ht.s*.9),ot.compose(Y.set(ht.x,ht.y,ht.z),X,k),q.setMatrixAt(it,ot),q.setColorAt(it,M[it%M.length])}),q.castShadow=O,q.receiveShadow=!0,t.add(q),q},C=pe(71),z=[],P=matchMedia("(pointer: coarse)").matches?900:1400;for(let K=0;K<6e3&&z.length<P;K++){let O=-1100+C()*1500,q=-1150+C()*1250;if(Math.hypot(O-6,q+2)<60)continue;let ot=_(O,q);ot<-86||ot>140||e(O/70,q/70)>.45||z.push({x:O,y:ot-.5,z:q,s:9+C()*9,r:C()*6})}E(z,!1);let L=[],D=[[-7.5,4],[-9,7],[-10.5,2],[-8.2,-2],[-12,-5],[-6.8,9.5],[21.5,5],[23,1.5],[24,8],[19.5,10.5],[-2,13.5],[4,12.8],[12,13.2],[16,12.4]];for(let[K,O]of D)L.push({x:K,y:y(K,O)-.2,z:O,s:5+C()*4.5,r:C()*6});for(let K=0;K<9;K++){let O=-2+C()*22,q=-6-C()*8;L.push({x:O,y:12.2+C()*.5,z:q,s:4+C()*4,r:C()*6})}for(let K=0;K<40;K++){let O=-14-C()*60,q=-20+C()*50,ot=Math.min(_(O,q),y(O,q));L.push({x:O,y:ot-.3,z:q,s:6+C()*6,r:C()*6})}E(L,!0);let A=(K,O,q,ot,X,k=-3,Y=-.05)=>{let ht=Se(X),it=220,_t=[],Et=[];for(let bt=0;bt<=it;bt++){let Ut=k+(Y-k)*(bt/it),St=Math.cos(Ut)*K,Lt=Math.sin(Ut)*K,Ht=O+q*(Cn(ht,bt/26,.5,4)*.6+.55+.35*Math.abs(ht(bt/9,3.1)));if(_t.push(St,-160,Lt,St,Ht,Lt),bt<it){let $=bt*2;Et.push($,$+2,$+1,$+1,$+2,$+3)}}let ft=new oe;ft.setAttribute("position",new Bt(_t,3)),ft.setIndex(Et),ft.computeVertexNormals();let gt=new ne(ft,new an({color:ot,side:Le,fog:!0}));gt.userData.noAO=!0,t.add(gt)};A(3200,260,520,"#a3aeb3",9),A(2300,150,420,"#8e9a9f",8),A(1450,60,300,"#76837f",7);let N=new ne(new ri(4500,32,16),new Be({side:$e,depthWrite:!1,fog:!1,uniforms:{top:{value:new Mt("#9db2c2")},mid:{value:new Mt("#d6dcdc")},bottom:{value:new Mt("#e7e3d9")},sunDir:{value:new w(-.55,.45,-.7).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){ float h = vDir.y; vec3 c = mix(bottom, mid, smoothstep(-0.02, 0.12, h)); c = mix(c, top, smoothstep(0.1, 0.65, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0); c += vec3(1.0,0.96,0.88) * pow(s, 24.0) * 0.18;
        gl_FragColor = vec4(c, 1.0); }`}));N.frustumCulled=!1,N.userData.noAO=!0,t.add(N);let W=Pn(256,128,(K,O,q)=>{let ot=pe(3);for(let X=0;X<24;X++){let k=O*(.2+ot()*.6),Y=q*(.45+ot()*.2),ht=18+ot()*34,it=K.createRadialGradient(k,Y,0,k,Y,ht);it.addColorStop(0,"rgba(255,255,255,0.35)"),it.addColorStop(1,"rgba(255,255,255,0)"),K.fillStyle=it,K.fillRect(0,0,O,q)}}),H=[],J=pe(19);for(let K=0;K<7;K++){let O=new Fi(new yi({map:W,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),q=-2.8+J()*2.6;O.position.set(Math.cos(q)*2600,380+J()*420,Math.sin(q)*2600),O.scale.set(1400+J()*900,500,1),O.userData.noAO=!0,t.add(O),H.push({s:O,a:q,sp:.002+J()*.003})}let V=[],et=new oe;et.setAttribute("position",new Bt([-.5,.1,0,0,0,.05,0,0,-.05,.5,.1,0,0,0,-.05,0,0,.05],3));let st=new an({color:"#4a4844",side:Le});for(let K=0;K<4;K++){let O=new ne(et,st);O.scale.setScalar(.9),O.userData.noAO=!0,t.add(O),V.push({b:O,r:26+K*9,h:22+K*4,sp:.07+K*.015,ph:K*1.7,c:new w(-70-K*10,0,-50-K*6)})}function vt(K,O){for(let q of H)q.a+=q.sp*K*.02,q.s.position.x=Math.cos(q.a)*2600,q.s.position.z=Math.sin(q.a)*2600;for(let q of V){let ot=O*q.sp+q.ph;q.b.position.set(q.c.x+Math.cos(ot)*q.r,q.h+Math.sin(ot*.7)*3,q.c.z+Math.sin(ot)*q.r),q.b.rotation.y=-ot;let X=Math.sin(O*7+q.ph)>.6?1:.35;q.b.scale.y=.6+X*.6}}return{group:t,update:vt,groundH:y,rockColor:g,rockMaterial:p,probe:new w(4,5,7),env:{background:"#dfe2df",fogExp:{color:"#dfe1dc",density:62e-5},hemi:{sky:"#d5dde2",ground:"#8e8b6f",intensity:.25},sun:{color:"#fff1dc",intensity:2.7,dir:new w(-.52,.7,.5).normalize(),radius:4},envIntensity:.85,exposure:1}}}var Ye=(i,t,e)=>{let n=Dt((e-i)/(t-i),0,1);return n*n*(3-2*n)},dh=()=>matchMedia("(pointer: coarse)").matches,ls=["#c39a7d","#cda888","#b88a6f","#d3b597","#bf9377","#ad7c64","#c9a183"].map(i=>new Mt(i)),vp=new w(-.8,.33,.5).normalize();function _p(i){let t=new Me;t.name="canyon";let e=Se(111),n=Se(222),s=Se(333),r=X=>new Ce({roughness:.95,metalness:0,...X}),o=new Mt,a=new Mt,l=new Mt("#5b3f33"),c=(X,k,Y)=>{let ht=i.bedAt(X,k),it=Math.floor(ht.b.tone*ls.length);Y.copy(ls[it]);let _t=Dt(it+(ht.up?1:-1),0,ls.length-1);Y.lerp(ls[_t],.25*(1-Ye(0,.25,ht.d)));let Et=Cn(e,X/3.2,k/2.4,3);return Y.multiplyScalar(1+.07*Et),Y.lerp(a.set("#d9b996"),Ye(1.2,0,k)*.35),Y},h=Mi(4,2.6),d=i.mesh;{let X=dh()?240:300,k=dh()?150:180,Y=new Fe(d.x1-d.x0,d.y1-d.y0,X,k);Y.translate((d.x0+d.x1)/2,(d.y0+d.y1)/2,0);let ht=Y.attributes.position,it=new Float32Array(ht.count*3);for(let St=0;St<ht.count;St++){let Lt=ht.getX(St),Ht=ht.getY(St),$=i.z(Lt,Ht);ht.setZ(St,$),c(Lt,Ht,o);let j=(i.z(Lt+.35,Ht)+i.z(Lt-.35,Ht)+i.z(Lt,Ht+.35)+i.z(Lt,Ht-.35))/4,tt=Dt(($-j)*7,-1,1);o.multiplyScalar(1+tt*.12),it[St*3]=o.r,it[St*3+1]=o.g,it[St*3+2]=o.b}Y.setAttribute("color",new xe(it,3)),Y.computeVertexNormals();let _t=dh()?1280:1792,Et=Math.round(_t*(d.y1-d.y0)/(d.x1-d.x0)),ft=Pn(_t,Et,St=>{let Lt=St.createImageData(_t,Et),Ht=pe(29),$=(d.x1-d.x0)/_t,j=(d.y1-d.y0)/Et;for(let tt=0;tt<Et;tt++){let F=d.y1-(tt+.5)*j;for(let mt=0;mt<_t;mt++){let Tt=d.x0+(mt+.5)*$,At=i.bedAt(Tt,F),ct=1,qt=0,Gt=.1+.18*(e(Tt/1.6,At.k*3.1)*.5+.5);ct*=1-Gt*(1-Ye(0,.06,At.d)),At.up||(ct*=1+.06*(1-Ye(.05,.14,At.d))*Ye(.02,.05,At.d));let Xt=Ye(.05,.45,e(Tt/4.5,7.7)*.5+.5-.25);qt=Ye(.5,.88,n(Tt*1.25,F*.1)*.5+.5)*(.25+.75*Ye(3,12,F))*Xt*.55;let T=Math.sin((Tt*.7+At.t*(At.k%2?5:-5)+At.k*1.9)*5.5);ct*=1-.035*Ye(.86,1,T)*Ye(.1,.3,At.d),ct*=1+.06*s(Tt/.7,F/.6);let Z=Ht();Z<.06?ct*=.86:Z>.95&&(ct*=1.08);let xt=(tt*_t+mt)*4;Lt.data[xt]=255*Dt(ct*(1-qt)+qt*.36*ct,0,1),Lt.data[xt+1]=255*Dt(ct*(1-qt)+qt*.27*ct,0,1),Lt.data[xt+2]=255*Dt(ct*(1-qt)+qt*.24*ct,0,1),Lt.data[xt+3]=255}}St.putImageData(Lt,0,0)}),gt=Y.attributes.uv,bt=new Float32Array(gt.count*2);for(let St=0;St<gt.count;St++)gt.setXY(St,(ht.getX(St)-d.x0)/(d.x1-d.x0),(ht.getY(St)-d.y0)/(d.y1-d.y0)),bt[St*2]=ht.getX(St)/.8,bt[St*2+1]=ht.getY(St)/.8;Y.setAttribute("uv1",new xe(bt,2)),h.channel=1;let Ut=new ne(Y,r({vertexColors:!0,map:ft,normalMap:h,normalScale:new yt(.6,.6),roughness:.96}));Ut.receiveShadow=!0,Ut.castShadow=!0,t.add(Ut)}let p=Mi(4,2.6).clone();p.channel=0,p.repeat.set(3,3),p.needsUpdate=!0;let f=r({vertexColors:!0,normalMap:p,normalScale:new yt(.6,.6),roughness:.95}),g=new Mt,x=(X,k)=>c(k.x,k.y,g).multiplyScalar(1.02),m=(X,k,Y)=>{let ht=Math.floor((X+.6*e(X*.3,k))/1.15);return Y.copy(ls[(ht%ls.length+ls.length)%ls.length])},u=r({vertexColors:!0,flatShading:!0}),y=(X,k,Y,ht,it,_t,Et,ft=3,gt=0)=>{let bt=new si(1,ft),Ut=bt.attributes.position,St=Se(Et),Lt=new Float32Array(Ut.count*3);for(let $=0;$<Ut.count;$++){let j=Ut.getX($),tt=Ut.getY($),F=Ut.getZ($),mt=1+.14*St(j*1.6+F,tt*1.6)+.05*St(j*5,tt*5+F*3);gt&&tt>1-gt&&(tt=1-gt+(tt-1+gt)*.15),j*=mt*ht,tt*=mt*it,F*=mt*_t,Ut.setXYZ($,j+X,tt+k,F+Y),m(tt+k,Et,o),o.multiplyScalar(.92+.1*St(j*.3,F*.3)),Lt[$*3]=o.r,Lt[$*3+1]=o.g,Lt[$*3+2]=o.b}bt.setAttribute("color",new xe(Lt,3)),bt.computeVertexNormals();let Ht=new ne(bt,u);return Ht.castShadow=!0,Ht.receiveShadow=!0,t.add(Ht),Ht};y(8,-14,-12,18.5,28.5,11.5,5,4),y(-4,-11,-15,10,25,10,9),y(-5.8,-8,-9,4.6,21,7.5,10,4),y(-7,-24,-15,9,25,10,6),y(26,-9,-7,11,21,10,7,3,.2),y(31,-10,9,8,19,11,8);let v=pe(48);for(let X=0;X<8;X++){let k=-3+v()*23,Y=2.6+v()*6,ht=.3+v()*.75;y(k,ht*.25,Y,ht*1.4,ht*.7,ht*1.1,60+X,3,.3)}let _=(X,k)=>{let Y=.1*e(X/3,k/3)+.04*n(X,k);return Y-=Math.max(0,k-8.5)**2*.9,Y-=Math.max(0,-4.6-X)**2*.7,Y-=Math.max(0,X-21)**2*.5,Y};{let X=new Fe(42,24,120,70);X.rotateX(-Math.PI/2),X.translate(5,0,9.5);let k=X.attributes.position,Y=new Float32Array(k.count*3),ht=new Mt("#d9b48b"),it=new Mt("#c98d63"),_t=new Mt("#e2c39e"),Et=new Mt("#c18560");for(let gt=0;gt<k.count;gt++){let bt=k.getX(gt),Ut=k.getZ(gt),St=_(bt,Ut);k.setY(gt,St);let Lt=s(bt/2.2,Ut/2.2)*.5+.5;o.copy(ht).lerp(it,Ye(.45,.8,Lt)*.7).lerp(_t,Ye(.3,.1,Lt)*.6),St<-.5&&o.lerp(Et,.5),Y[gt*3]=o.r,Y[gt*3+1]=o.g,Y[gt*3+2]=o.b}X.setAttribute("color",new xe(Y,3)),X.computeVertexNormals();let ft=new ne(X,r({vertexColors:!0}));ft.receiveShadow=!0,t.add(ft)}let S={x:-380,z:-420},b=(X,k)=>{let Y=Math.hypot((X-S.x)*.9,k-S.z),ht=-110+Math.min(110,Math.max(0,Y-260)*.14)+14*Cn(n,X/140,k/140,3),it=Math.hypot(X-6,k+2);return ht-=30*Ye(140,25,it),ht};{let Y=new Fe(1800,1800,150,150);Y.rotateX(-Math.PI/2),Y.translate(-350,0,-380);let ht=Y.attributes.position,it=new Float32Array(ht.count*3),_t=new Mt("#d0a57c"),Et=new Mt("#a79a72"),ft=new Mt("#b9744e"),gt=new Mt("#e0c5a2");for(let bt=0;bt<ht.count;bt++){let Ut=ht.getX(bt),St=ht.getZ(bt),Lt=b(Ut,St);ht.setY(bt,Lt);let Ht=e(Ut/80,St/80)*.5+.5;o.copy(_t).lerp(Et,Ye(.55,.8,Ht)*.6).lerp(ft,Ye(.35,.15,Ht)*.5);let $=Math.abs(s(Ut/260,St/260)+.1);o.lerp(gt,Ye(.06,0,$)*.7),it[bt*3]=o.r,it[bt*3+1]=o.g,it[bt*3+2]=o.b}Y.setAttribute("color",new xe(it,3)),Y.computeVertexNormals(),t.add(new ne(Y,r({vertexColors:!0})))}{let X=pe(91),k=[],Y=[];for(let it=0;it<200&&Y.length<14;it++){let _t=-2.9+X()*2.5,Et=320+X()*1100,ft=Math.cos(_t)*Et,gt=Math.sin(_t)*Et;Y.some(bt=>Math.hypot(bt.x-ft,bt.z-gt)<160)||Y.push({x:ft,z:gt,r:40+X()*(Et>800?220:120),h:50+X()*130})}for(let[it,_t]of Y.entries()){let Et=Se(300+it),ft=new qe(1,1,1,72,10,!1),gt=ft.attributes.position,bt=new Float32Array(gt.count*3),Ut=_t.r<90;for(let St=0;St<gt.count;St++){let Lt=gt.getX(St),Ht=gt.getY(St)+.5,$=gt.getZ(St),j=Math.atan2($,Lt),tt=1+.55*Ye(.35,0,Ht)+(Ut?.2*Ye(.6,.3,Ht):0),F=(1+.22*Et(Math.cos(j)*2,Math.sin(j)*2)+.1*Et(Math.cos(j)*9,Math.sin(j)*9+Ht*.5)+.04*Et(Math.cos(j)*25,Ht*6))*tt,mt=Math.hypot(Lt,$)*F*_t.r;gt.setXYZ(St,Math.cos(j)*mt+_t.x,b(_t.x,_t.z)-6+Ht*_t.h,Math.sin(j)*mt+_t.z),m(Ht*_t.h*.08,it,o),Ht>.97&&o.lerp(a.set("#a89a74"),.5),bt[St*3]=o.r,bt[St*3+1]=o.g,bt[St*3+2]=o.b}ft.setAttribute("color",new xe(bt,3)),ft.computeVertexNormals(),k.push(ft)}let ht=r({vertexColors:!0});for(let it of k)t.add(new ne(it,ht))}let M=(X,k)=>{let Y=pe(k),ht=[],it=[],_t=new Mt;for(let[ft,gt]of X){let Ut=(ft.index?ft.toNonIndexed():ft).attributes.position;_t.set(gt);for(let St=0;St<Ut.count;St++){ht.push(Ut.getX(St),Ut.getY(St),Ut.getZ(St));let Lt=.85+.2*Y();it.push(_t.r*Lt,_t.g*Lt,_t.b*Lt)}}let Et=new oe;return Et.setAttribute("position",new Bt(ht,3)),Et.setAttribute("color",new Bt(it,3)),Et.computeVertexNormals(),Et},E=(()=>{let X=[],k=new qe(.035,.08,.55,5);k.rotateZ(.25),k.translate(.05,.27,0),X.push([k,"#6b5440"]);let Y=pe(5);for(let ht=0;ht<6;ht++){let it=new si(.2+Y()*.16,0);it.scale(1,.8,1),it.translate((Y()-.5)*.5,.45+Y()*.45,(Y()-.5)*.4),X.push([it,"#ffffff"])}return M(X,3)})(),C=(()=>{let X=new si(.5,1);return X.scale(1,.62,1),X.translate(0,.18,0),M([[X,"#ffffff"]],4)})(),z=r({vertexColors:!0,flatShading:!0,roughness:.92}),P=(X,k,Y,ht)=>{let it=new Di(X,z,k.length),_t=new se,Et=new We,ft=new w,gt=new w,bt=new w(0,1,0);k.forEach((Ut,St)=>{Et.setFromAxisAngle(bt,Ut.r),ft.set(Ut.s*(Ut.w||1),Ut.s,Ut.s*(Ut.w||1)),_t.compose(gt.set(Ut.x,Ut.y,Ut.z),Et,ft),it.setMatrixAt(St,_t),it.setColorAt(St,Y[St%Y.length])}),it.castShadow=ht,it.receiveShadow=!0,t.add(it)},L=["#56603f","#4c5638","#5f6a45","#515b3b"].map(X=>new Mt(X)),D=["#959a78","#8a9070","#a1a382","#878c6c"].map(X=>new Mt(X)),A=pe(73),N=[];for(let[X,k]of[[-7.6,4.2],[-9.4,1.5],[-8.4,8.6],[20.8,4.6],[22.6,1.2],[19.6,9.8],[-1.5,12.8],[13.4,13]])N.push({x:X,y:_(X,k)-.1,z:k,s:2.4+A()*1.6,r:A()*6});for(let X=0;X<8;X++){let k=-2+A()*22,Y=-6-A()*7;N.push({x:k,y:13.2+A()*.4,z:Y,s:2.2+A()*1.8,r:A()*6})}for(let X=0;X<26;X++){let k=-14-A()*60,Y=-20+A()*50;N.push({x:k,y:Math.min(b(k,Y),_(k,Y))-.2,z:Y,s:2.5+A()*2.5,r:A()*6})}P(E,N,L,!0);let W=[];for(let X=0;X<400&&W.length<70;X++){let k=-6+A()*28,Y=2.2+A()*7.5;if(Math.abs(k-6)<9&&Y<5)continue;let ht=_(k,Y);ht<-.4||W.push({x:k,y:ht-.05,z:Y,s:.35+A()*.5,w:1+A()*.4,r:A()*6})}P(C,W,D,!0);let H=[];for(let X=0;X<5e3&&H.length<(dh()?600:1e3);X++){let k=-1100+A()*1500,Y=-1150+A()*1250;if(Math.hypot(k-6,Y+2)<70)continue;let ht=b(k,Y);ht>40||e(k/60,Y/60)>.2||H.push({x:k,y:ht-.5,z:Y,s:5+A()*6,w:1.3,r:A()*6})}P(C,H,L,!1);let J=(X,k,Y,ht,it,_t=-3,Et=-.05)=>{let ft=Se(it),gt=260,bt=[],Ut=[];for(let Ht=0;Ht<=gt;Ht++){let $=_t+(Et-_t)*(Ht/gt),j=Math.cos($)*X,tt=Math.sin($)*X,F=Cn(ft,Ht/30,.5,3),mt=k+Y*(Ye(-.12,.05,F)*.8+.2*Ye(.2,.32,F)+.06*ft(Ht/3,2));if(bt.push(j,-160,tt,j,mt,tt),Ht<gt){let Tt=Ht*2;Ut.push(Tt,Tt+2,Tt+1,Tt+1,Tt+2,Tt+3)}}let St=new oe;St.setAttribute("position",new Bt(bt,3)),St.setIndex(Ut),St.computeVertexNormals();let Lt=new ne(St,new an({color:ht,side:Le,fog:!0}));Lt.userData.noAO=!0,t.add(Lt)};J(3300,120,380,"#c4a79c",19),J(2400,60,300,"#b69488",18),J(1500,-20,200,"#a9857a",17);let V=new ne(new ri(4500,32,16),new Be({side:$e,depthWrite:!1,fog:!1,uniforms:{zenith:{value:new Mt("#87a2c2")},horizon:{value:new Mt("#efcca5")},glow:{value:new Mt("#ffb066")},belt:{value:new Mt("#e7b3a6")},shade:{value:new Mt("#a6a7bd")},sunDir:{value:vp.clone()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 zenith; uniform vec3 horizon; uniform vec3 glow; uniform vec3 belt; uniform vec3 shade; uniform vec3 sunDir; varying vec3 vDir;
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
          gl_FragColor = vec4(c, 1.0); }`}));V.frustumCulled=!1,V.userData.noAO=!0,t.add(V);let et=Pn(256,128,(X,k,Y)=>{let ht=pe(8);for(let it=0;it<22;it++){let _t=k*(.15+ht()*.7),Et=Y*(.45+ht()*.15),ft=14+ht()*30,gt=X.createRadialGradient(_t,Et,0,_t,Et,ft);gt.addColorStop(0,"rgba(255,236,220,0.4)"),gt.addColorStop(1,"rgba(255,236,220,0)"),X.fillStyle=gt,X.fillRect(0,0,k,Y)}}),st=[],vt=pe(23);for(let X=0;X<6;X++){let k=new Fi(new yi({map:et,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,color:X%2?"#f6d3c4":"#f9e0c8"})),Y=-2.8+vt()*2.6;k.position.set(Math.cos(Y)*2600,420+vt()*480,Math.sin(Y)*2600),k.scale.set(1500+vt()*900,420,1),k.userData.noAO=!0,t.add(k),st.push({s:k,a:Y,sp:.002+vt()*.003})}let K=[],O=new oe;O.setAttribute("position",new Bt([-.5,.1,0,0,0,.06,0,0,-.06,.5,.1,0,0,0,-.06,0,0,.06],3));let q=new an({color:"#2d2a28",side:Le});for(let X=0;X<2;X++){let k=new ne(O,q);k.scale.setScalar(1.4),k.userData.noAO=!0,t.add(k),K.push({b:k,r:22+X*7,h:26+X*5,sp:.06+X*.012,ph:X*2.4,c:new w(-60-X*14,0,-40-X*8)})}function ot(X,k){for(let Y of st)Y.a+=Y.sp*X*.02,Y.s.position.x=Math.cos(Y.a)*2600,Y.s.position.z=Math.sin(Y.a)*2600;for(let Y of K){let ht=k*Y.sp+Y.ph;Y.b.position.set(Y.c.x+Math.cos(ht)*Y.r,Y.h+Math.sin(ht*.6)*4,Y.c.z+Math.sin(ht)*Y.r),Y.b.rotation.y=-ht;let it=Math.sin(k*4+Y.ph)>.85&&Math.sin(k*.4+Y.ph)>0?1:.45;Y.b.scale.y=.8+it*.6}}return{group:t,update:ot,groundH:_,rockColor:x,rockMaterial:f,probe:new w(4,5,7),env:{background:"#e6cdb2",fogExp:{color:"#e5c7a8",density:58e-5},hemi:{sky:"#c4cfdc",ground:"#b9845a",intensity:.3},sun:{color:"#ffd9ae",intensity:2.8,dir:vp.clone(),radius:4},envIntensity:.8,exposure:.98}}}var fh=class{constructor(t){this.tex=pa(0),this.pool=[];for(let e=0;e<48;e++){let n=new Fi(new yi({map:this.tex,color:"#f6f3ee",transparent:!0,opacity:0,depthWrite:!1}));n.visible=!1,t.add(n),this.pool.push({s:n,v:new w,life:0,max:1,size:.05})}this.i=0}emit(t,e=5,n=1,s){for(let r=0;r<e;r++){let o=this.pool[this.i++%this.pool.length];o.s.visible=!0,o.s.position.copy(t).add(new w((Math.random()-.5)*.04,(Math.random()-.3)*.04,(Math.random()-.5)*.04)),o.v.set((Math.random()-.5)*.18,.05+Math.random()*.12,Math.random()*.12+.02).multiplyScalar(n),s&&o.v.addScaledVector(s,.08*n),o.life=0,o.max=.9+Math.random()*.8,o.size=(.035+Math.random()*.05)*(.7+n*.3)}}update(t){for(let e of this.pool){if(!e.s.visible)continue;e.life+=t;let n=e.life/e.max;if(n>=1){e.s.visible=!1;continue}e.v.multiplyScalar(1-t*1.8),e.v.y+=t*.02,e.s.position.addScaledVector(e.v,t);let s=e.size*(1+n*2.2);e.s.scale.set(s,s,s),e.s.material.opacity=(1-n)*(1-n)*.55}}},Is=class{constructor(t,{color:e="#8f8878",radius:n=.0055,flat:s=!1}={}){let r=s?new fn(.024,1,.003):new qe(n,n,1,6,1,!0);r.translate(0,.5,0),this.mesh=new ne(r,new Ce({color:e,roughness:.85})),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this._d=new w}set(t,e){let n=this._d.subVectors(e,t),s=n.length();this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(new w(0,1,0),n.normalize()),this.mesh.scale.set(1,Math.max(.001,s),1)}dispose(){this.mesh.parent?.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},ph=class{constructor(t){this.group=new Me,t.add(this.group),this.geo=new Ro(.945,1,56),this.items=new Map,this._z=new w(0,0,1),this._n=new w}clear(){for(let t of this.items.values())this.group.remove(t.mesh);this.items.clear()}update(t,e,n){for(let[r,o]of e){let a=this.items.get(r);if(!a){let l=new ne(this.geo,new an({transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));l.renderOrder=5;let c=t[r],h=this._n.set(c.n.x,c.n.y,c.n.z).normalize();l.quaternion.setFromUnitVectors(this._z,h),l.position.set(c.x,c.y,c.z).addScaledVector(h,.006),this.group.add(l),a={mesh:l,a:0,s:o.scale||1,base:c.size*.62+.05},this.items.set(r,a)}a.target=o.opacity,a.mesh.material.color.set(o.color||"#fbf9f4"),a.ts=o.scale||1}let s=1-Math.exp(-n/.16);for(let[r,o]of this.items){if(e.has(r)||(o.target=0),o.a+=(o.target-o.a)*s,o.s+=(o.ts-o.s)*s,o.target===0&&o.a<.01){this.group.remove(o.mesh),o.mesh.material.dispose(),this.items.delete(r);continue}o.mesh.material.opacity=o.a;let a=o.base*o.s;o.mesh.scale.set(a,a,a)}}};var y0={ah:{at:.02,vol:.16,n:{f:1,m:2}},grunt:{at:.24,vol:.16,n:{f:3,m:3}},ugh:{at:.62,vol:.14,n:{f:2,m:1}}},mh=class{constructor(){this.ctx=null,this.sound=!0,this.music=!0,this.podsIn=!1,this.env="gym",this.nextAmb=0,this.nextNote=0,this.nextChord=0,this.chordIdx=0}init(){if(this.ctx){this.ctx.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.world=e.createBiquadFilter(),this.world.type="lowpass",this.world.frequency.value=2e4,this.worldGain=e.createGain(),this.world.connect(this.worldGain),this.worldGain.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(this.world),this.amb=e.createGain(),this.amb.connect(this.world),this.mus=e.createGain(),this.mus.gain.value=this.music&&!this.podsIn?.32:0,this.mus.connect(this.master),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(3.2,2.6),this.verbGain=e.createGain(),this.verbGain.gain.value=.5,this.verb.connect(this.verbGain),this.verbGain.connect(this.world),this.noise=this.noiseBuffer(2,"white"),this.brown=this.noiseBuffer(4,"brown"),this.loadCries(),this.setSound(this.sound),this.startAmbience()}loadCries(){this.cries={f:{},m:{}};for(let t of["f","m"])for(let[e,n]of Object.entries(y0)){let s=this.cries[t][e]=[];for(let r=1;r<=n.n[t];r++)fetch(`audio/${t}-${e}-${r}.mp3`).then(o=>o.ok?o.arrayBuffer():Promise.reject(new Error(o.status))).then(o=>new Promise((a,l)=>this.ctx.decodeAudioData(o,a,l))).then(o=>s.push(o)).catch(()=>{})}}noiseBuffer(t,e){let n=this.ctx,s=n.createBuffer(1,n.sampleRate*t,n.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<r.length;a++){let l=Math.random()*2-1;e==="brown"?(o=(o+.02*l)/1.02,r[a]=o*3.5):r[a]=l}return s}impulse(t,e){let n=this.ctx,s=n.sampleRate*t,r=n.createBuffer(2,s,n.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<s;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/s,e)}return r}setSound(t){if(this.sound=t,!this.ctx)return;let e=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(t?1:0,e,.05),this.amb.gain.setTargetAtTime(t?1:0,e,.3)}setMusic(t){this.music=t,this.ctx&&this.mus.gain.setTargetAtTime(t&&!this.podsIn?.32:0,this.ctx.currentTime,.8)}setPods(t){if(this.podsIn=t,!this.ctx)return;let e=this.ctx.currentTime;this.world.frequency.setTargetAtTime(t?1300:2e4,e,t?.2:.35),this.worldGain.gain.setTargetAtTime(t?.55:1,e,.3),this.mus.gain.setTargetAtTime(this.music&&!t?.32:0,e,t?.4:1.2)}podClick(t){if(!this.ctx)return;let e=this.ctx.currentTime;this.burst({dur:.05,vol:.05,freq:1700,q:1.4,dest:this.master,verb:0}),(t?[880,1318.5]:[1318.5,880]).forEach((s,r)=>{let o=this.ctx.createOscillator();o.frequency.value=s;let a=this.ctx.createGain(),l=e+.12+r*.13;a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(.018,l+.01),a.gain.exponentialRampToValueAtTime(1e-4,l+.5),o.connect(a),a.connect(this.master),o.start(l),o.stop(l+.55)})}setEnv(t){t===this.env&&this.ambNodes||(this.env=t,this.ctx&&this.startAmbience())}suspend(){this.ctx?.suspend?.()}resume(){this.ctx?.resume?.()}startAmbience(){let t=this.ctx;if(this.ambNodes){let s=this.ambNodes;s.g.gain.setTargetAtTime(0,t.currentTime,.5),setTimeout(()=>s.src.forEach(r=>{try{r.stop()}catch{}}),2500)}let e=t.createGain();e.gain.value=0,e.connect(this.amb);let n=[];if(this.env==="gym"){let s=t.createBufferSource();s.buffer=this.brown,s.loop=!0;let r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=380,s.connect(r),r.connect(e),s.start(),n.push(s),e.gain.setTargetAtTime(.09,t.currentTime,1.5)}else if(this.env==="canyon"){let s=t.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=300,r.Q.value=.6;let o=t.createOscillator();o.frequency.value=.05;let a=t.createGain();a.gain.value=120,o.connect(a),a.connect(r.frequency);let l=t.createGain();l.gain.value=.035;let c=t.createOscillator();c.frequency.value=.033;let h=t.createGain();h.gain.value=.02,c.connect(h),h.connect(l.gain),s.connect(r),r.connect(l),l.connect(e),s.start(),o.start(),c.start(),n.push(s,o,c);for(let[d,p,f,g]of[[4350,26,.9,-.5],[4780,31,.71,.45]]){let x=t.createOscillator();x.frequency.value=d;let m=t.createGain();m.gain.value=.5;let u=t.createOscillator();u.type="square",u.frequency.value=p;let y=t.createGain();y.gain.value=.5,u.connect(y),y.connect(m.gain);let v=t.createGain();v.gain.value=.5;let _=t.createOscillator();_.type="square",_.frequency.value=f;let S=t.createGain();S.gain.value=.5,_.connect(S),S.connect(v.gain);let b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=d,b.Q.value=4;let M=t.createGain();M.gain.value=.0035,x.connect(m),m.connect(v),v.connect(b),b.connect(M);let E=M;if(t.createStereoPanner){let C=t.createStereoPanner();C.pan.value=g,M.connect(C),E=C}E.connect(e),x.start(),u.start(),_.start(),n.push(x,u,_)}e.gain.setTargetAtTime(1,t.currentTime,1.5)}else{let s=t.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=420,r.Q.value=.5;let o=t.createOscillator();o.frequency.value=.07;let a=t.createGain();a.gain.value=180,o.connect(a),a.connect(r.frequency);let l=t.createGain();l.gain.value=.05;let c=t.createOscillator();c.frequency.value=.045;let h=t.createGain();h.gain.value=.025,c.connect(h),h.connect(l.gain),s.connect(r),r.connect(l),l.connect(e),s.start(),o.start(),c.start(),n.push(s,o,c);let d=t.createBufferSource();d.buffer=this.brown,d.loop=!0;let p=t.createBiquadFilter();p.type="lowpass",p.frequency.value=900;let f=t.createGain();f.gain.value=.05,d.connect(p),p.connect(f),f.connect(e),d.start(),n.push(d),e.gain.setTargetAtTime(1,t.currentTime,1.5)}this.ambNodes={g:e,src:n}}update(t){if(!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime;e>this.nextAmb&&(this.env==="gym"?(Math.random()<.6?this.thud(.02+Math.random()*.02,70):this.click(.008),this.nextAmb=e+6+Math.random()*12):this.env==="canyon"?(this.wren(),this.nextAmb=e+14+Math.random()*18):(this.bird(),this.nextAmb=e+3+Math.random()*8)),this.music&&!this.podsIn&&this.updateMusic(e)}updateMusic(t){let e=[[146.83,220,329.63,369.99],[123.47,185,293.66,440],[98,146.83,246.94,369.99],[110,164.81,277.18,329.63]];if(t>this.nextChord){let n=e[this.chordIdx++%e.length];for(let s of n)this.pad(s,t,15);this.nextChord=t+13}if(t>this.nextNote){let n=[293.66,329.63,369.99,440,493.88,587.33,659.25],s=n[Math.floor(Math.random()*n.length)];this.piano(s,t+.05,.045),Math.random()<.3&&this.piano(n[Math.floor(Math.random()*n.length)],t+.7,.03),this.nextNote=t+4+Math.random()*6}}pad(t,e,n){let s=this.ctx,r=s.createGain();r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.03,e+4.5),r.gain.setValueAtTime(.03,e+n-5),r.gain.linearRampToValueAtTime(0,e+n);let o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=1100;for(let[l,c]of[["sine",0],["triangle",4]]){let h=s.createOscillator();h.type=l,h.frequency.value=t,h.detune.value=c,h.connect(o),h.start(e),h.stop(e+n+.1)}o.connect(r),r.connect(this.mus);let a=s.createGain();a.gain.value=.6,r.connect(a),a.connect(this.verb)}piano(t,e,n,s){let r=this.ctx,o=r.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+3.8);for(let[l,c]of[[1,1],[2,.28],[3,.08]]){let h=r.createOscillator();h.type="sine",h.frequency.value=t*l;let d=r.createGain();d.gain.value=c,h.connect(d),d.connect(o),h.start(e),h.stop(e+4)}o.connect(s||this.mus);let a=r.createGain();a.gain.value=.9,o.connect(a),a.connect(this.verb)}burst({at:t=0,dur:e=.1,vol:n=.1,type:s="bandpass",freq:r=1e3,q:o=1,attack:a=.004,freqEnd:l,dest:c,verb:h=.1,pan:d=0}){if(!this.ctx||!this.sound)return;let p=this.ctx,f=p.currentTime+t,g=p.createBufferSource();g.buffer=this.noise;let x=p.createBiquadFilter();x.type=s,x.frequency.value=r,x.Q.value=o,l&&x.frequency.exponentialRampToValueAtTime(l,f+e);let m=p.createGain();m.gain.setValueAtTime(0,f),m.gain.linearRampToValueAtTime(n,f+a),m.gain.exponentialRampToValueAtTime(1e-4,f+e);let u=m;if(p.createStereoPanner&&d){let y=p.createStereoPanner();y.pan.value=d,m.connect(y),u=y}if(g.connect(x),x.connect(m),u.connect(c||this.sfx),h){let y=p.createGain();y.gain.value=h,u.connect(y),y.connect(this.verb)}g.start(f,Math.random()*1.5),g.stop(f+e+.05)}tone({at:t=0,f0:e=120,f1:n=70,dur:s=.1,vol:r=.1,type:o="sine",dest:a,verb:l=0}){if(!this.ctx||!this.sound)return;let c=this.ctx,h=c.currentTime+t,d=c.createOscillator();d.type=o,d.frequency.setValueAtTime(e,h),d.frequency.exponentialRampToValueAtTime(n,h+s);let p=c.createGain();if(p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(r,h+.005),p.gain.exponentialRampToValueAtTime(1e-4,h+s),d.connect(p),p.connect(a||this.sfx),l){let f=c.createGain();f.gain.value=l,p.connect(f),f.connect(this.verb)}d.start(h),d.stop(h+s+.05)}thud(t,e){this.tone({f0:e,f1:e*.55,dur:.35,vol:t,dest:this.amb,verb:.5})}click(t){this.burst({dur:.05,vol:t,freq:2400,q:3,dest:this.amb,verb:.6,pan:Math.random()-.5})}bird(){if(!this.ctx||!this.sound)return;let t=this.ctx,e=2+Math.floor(Math.random()*3),n=2600+Math.random()*1400,s=Math.random()*1.6-.8;for(let r=0;r<e;r++){let o=t.currentTime+r*(.13+Math.random()*.06),a=t.createOscillator();a.frequency.setValueAtTime(n,o),a.frequency.linearRampToValueAtTime(n*(1.15+Math.random()*.2),o+.05),a.frequency.linearRampToValueAtTime(n*.95,o+.1);let l=t.createGain();l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(.012,o+.01),l.gain.exponentialRampToValueAtTime(1e-4,o+.11);let c=l;if(t.createStereoPanner){let d=t.createStereoPanner();d.pan.value=s,l.connect(d),c=d}a.connect(l),c.connect(this.amb);let h=t.createGain();h.gain.value=.4,c.connect(h),h.connect(this.verb),a.start(o),a.stop(o+.13)}}wren(){if(!this.ctx||!this.sound)return;let t=this.ctx,e=8+Math.floor(Math.random()*4),n=Math.random()*1.4-.7,s=t.currentTime+.05,r=3600+Math.random()*400;for(let o=0;o<e;o++){let a=o/(e-1),l=t.createOscillator();l.frequency.setValueAtTime(r*1.04,s),l.frequency.exponentialRampToValueAtTime(r*.94,s+.085);let c=t.createGain(),h=.011*(1-.35*a);c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(h,s+.012),c.gain.exponentialRampToValueAtTime(1e-4,s+.1);let d=c;if(t.createStereoPanner){let f=t.createStereoPanner();f.pan.value=n,c.connect(f),d=f}l.connect(c),d.connect(this.amb);let p=t.createGain();p.gain.value=.6,d.connect(p),p.connect(this.verb),l.start(s),l.stop(s+.12),s+=.13-.03*Math.sin(Math.PI*a)+(a>.8?.06:0),r*=.915}}handPlace(t=.5){this.tone({f0:130,f1:70,dur:.09,vol:.09}),this.burst({dur:.08,vol:.12+t*.04,freq:900+t*400,q:1.1,verb:.08})}footPlace(){this.burst({dur:.13,vol:.12,freq:520,q:1.8,freqEnd:380,verb:.05}),this.tone({f0:1350,f1:1150,dur:.05,vol:.006,type:"triangle"})}lift(){this.burst({dur:.2,vol:.035,type:"bandpass",freq:2800,q:.7,attack:.05,freqEnd:1800,verb:0})}chalk(){for(let t=0;t<3;t++)setTimeout(()=>this.burst({dur:.14,vol:.055,freq:2600,q:.8,attack:.03,verb:.05}),t*120)}breath(t=!0,e=.03,n=0){this.burst({at:n,dur:t?1.1:.85,vol:e,freq:t?950:700,freqEnd:t?600:1e3,q:.6,attack:t?.15:.3,verb:.05})}slip(t="f",e){if(this.burst({dur:.25,vol:.12,freq:700,q:.8,freqEnd:300}),this.burst({at:.1,dur:.18,vol:.03,freq:1400,q:.7,attack:.06,freqEnd:700,verb:.05}),this.burst({at:.26,dur:.3,vol:.15,freq:380,q:1,attack:.01,freqEnd:180,verb:.12}),!e){let s=Object.keys(y0).filter(r=>r!==this.lastCry);e=s[Math.floor(Math.random()*s.length)]}this.lastCry=e,(!this.cry(t,e)||e!=="ugh")&&this.breath(!0,.05,.7)}cry(t,e){if(!this.ctx||!this.sound)return!1;let n=this.cries?.[t]?.[e];if(!n?.length)return!1;let s=n[Math.floor(Math.random()*n.length)];s===this.lastClip&&n.length>1&&(s=n[(n.indexOf(s)+1)%n.length]),this.lastClip=s;let r=this.ctx,o=y0[e],a=r.currentTime+o.at,l=r.createBufferSource();l.buffer=s,l.playbackRate.value=.97+Math.random()*.06;let c=r.createGain();c.gain.value=o.vol,l.connect(c),c.connect(this.sfx);let h=r.createGain();return h.gain.value=.1,c.connect(h),h.connect(this.verb),l.start(a),!0}reject(){this.burst({dur:.18,vol:.03,freq:1800,q:.7,attack:.04})}top(){if(this.breath(!0,.05),!this.ctx)return;let t=this.ctx.currentTime+.4;this.sound&&this.piano(293.66,t,.03,this.sfx)}ui(){this.tone({f0:1250,f1:1200,dur:.035,vol:.012})}};var gh=class{constructor(t,e=()=>{}){this.sound=t,this.onChange=e,this.tracks=[],this.i=0,this.playing=!1,this.wanted=!0,this.el=new Audio,this.el.preload="none",this.el.addEventListener("ended",()=>this.step(1)),this.el.addEventListener("error",()=>{this.playing&&this.tracks.length>1&&this.step(1)}),this.token=0,this.media()}async load(){try{let t=await fetch("music/playlist.json",{cache:"no-cache"}),e=t.ok?await t.json():{};this.tracks=(e.tracks||[]).filter(n=>n&&n.file)}catch{this.tracks=[]}return this.onChange(),this.tracks.length}get available(){return this.tracks.length>0}get title(){return this.tracks[this.i]?.title||""}wire(){let t=this.sound.ctx;if(!(this.gain||!t))try{let e=t.createMediaElementSource(this.el);this.gain=t.createGain(),this.gain.gain.value=0,e.connect(this.gain),this.gain.connect(this.sound.master)}catch{this.gain=null}}level(t,e=.35){this.gain?this.gain.gain.setTargetAtTime(t*.85,this.sound.ctx.currentTime,e):this.el.volume=t}select(t){let e=this.tracks.length;e&&(this.i=(t%e+e)%e,this.el.src=this.tracks[this.i].file,this.media())}play({silent:t=!1}={}){if(!this.available)return;this.wire(),this.el.src||this.select(this.i),this.token++,this.level(t?0:1,t?.01:.35);let e=this.el.play();e&&e.catch&&e.catch(()=>{this.playing=!1,this.onChange()}),this.playing=!0,this.onChange()}fadeIn(){this.playing&&this.level(1,.5)}pause(){if(!this.playing)return;this.playing=!1;let t=++this.token;this.level(0,.12),setTimeout(()=>{t===this.token&&this.el.pause()},450),this.onChange()}toggle(){this.wanted=!this.playing,this.playing?this.pause():this.play()}step(t){if(!this.available)return;if(t<0&&this.el.currentTime>3){this.el.currentTime=0;return}let e=this.playing;this.select(this.i+t),e&&(this.token++,this.el.play().catch(()=>{})),this.onChange()}media(){let t=navigator.mediaSession;if(t)try{let e=this.tracks[this.i];if(e&&window.MediaMetadata){let n=e.art?[{src:new URL(e.art,location.href).href,type:/\.png$/i.test(e.art)?"image/png":"image/jpeg"}]:[];t.metadata=new MediaMetadata({title:e.title||"",artist:"Stillpoint",artwork:n})}this._handlers||(this._handlers=!0,t.setActionHandler("play",()=>{this.wanted=!0,this.play()}),t.setActionHandler("pause",()=>{this.wanted=!1,this.pause()}),t.setActionHandler("nexttrack",()=>this.step(1)),t.setActionHandler("previoustrack",()=>this.step(-1)))}catch{}}};var ui=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),bi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ne=(i,t=1)=>`rgba(${i.map(Math.round).join(",")},${t})`,Fr=ui("#b2c1cb"),va=ui("#dcdad2"),Mp=ui("#f2d8bd"),Sp=ui("#fde6c8"),x0=ui("#ebdfcf"),bp=ui("#fff6ea"),Ep=ui("#7d909a"),v0=ui("#344038"),yh=ui("#4b4d4a"),Tp=ui("#8a857c"),_0="http://www.w3.org/2000/svg",xh=class{constructor(t){let e=this.root=document.createElement("div");e.className="vista",e.setAttribute("aria-hidden","true"),this.base=document.createElement("canvas"),this.glints=[0,1].map(s=>{let r=document.createElement("canvas");return r.className=`glint g${s}`,r}),this.mists=[0,1].map(s=>{let r=document.createElement("i");return r.className=`mist m${s}`,r});let n=document.createElementNS(_0,"svg");n.setAttribute("class","birds"),n.setAttribute("viewBox","0 0 120 40");for(let[s,r,o]of[[10,18,1],[34,10,.8],[52,24,.7]]){let a=document.createElementNS(_0,"g");a.setAttribute("transform",`translate(${s} ${r}) scale(${o})`);let l=document.createElementNS(_0,"path");l.setAttribute("d","M-8 0 Q-4 -4.5 0 0 Q4 -4.5 8 0"),l.style.animationDelay=`${-s/40}s`,a.appendChild(l),n.appendChild(a)}e.append(this.base,...this.glints,...this.mists,n),t.prepend(e),this.host=t,this.key="",addEventListener("resize",()=>{clearTimeout(this.rt),this.rt=setTimeout(()=>{t.classList.contains("hidden")||this.paint()},180)})}paint(){let t=innerWidth,e=innerHeight,n=Math.min(window.devicePixelRatio||1,2),s=`${t}x${e}@${n}`;if(s===this.key)return;this.key=s;let r=t/e<.85,o=e*(r?.64:.65),a={x:t*(r?.56:.62),y:o-e*.268},l=u=>{u.width=Math.round(t*n),u.height=Math.round(e*n);let y=u.getContext("2d");return y.setTransform(n,0,0,n,0,0),y},c=l(this.base),h=pe(7),d=c.createLinearGradient(0,0,0,o);d.addColorStop(0,Ne(Fr)),d.addColorStop(.5,Ne(va)),d.addColorStop(1,Ne(Mp)),c.fillStyle=d,c.fillRect(0,0,t,o+1);let p=(u,y)=>{let v=c.createRadialGradient(a.x,a.y,0,a.x,a.y,u);v.addColorStop(0,Ne(Sp,y)),v.addColorStop(1,Ne(Sp,0)),c.fillStyle=v,c.fillRect(0,0,t,o)};p(e*.62,.55),p(e*.16,.5);for(let u=0;u<6;u++){let y=a.y-e*(.06+h()*.3),v=h()*t,_=t*(.12+h()*.2)+e*.08,S=Dt(1-Math.hypot(v-a.x,(y-a.y)*2)/(e*.9),0,1);for(let b=0;b<4;b++){let M=e*(.008+h()*.014),E=v+(h()-.5)*_,C=y+(h()-.5)*M*1.4,z=_*(.35+h()*.5);c.save(),c.translate(E,C),c.scale(z/M,1);let P=c.createRadialGradient(0,0,0,0,0,M);P.addColorStop(0,Ne(bp,.12+S*.2)),P.addColorStop(1,Ne(bp,0)),c.fillStyle=P,c.fillRect(-M,-M,M*2,M*2),c.restore()}}{let u=e*.02,y=c.createRadialGradient(a.x,a.y,u,a.x,a.y,u*5);y.addColorStop(0,"rgba(250,222,180,0.55)"),y.addColorStop(1,"rgba(250,222,180,0)"),c.fillStyle=y,c.fillRect(a.x-u*5,a.y-u*5,u*10,u*10),y=c.createRadialGradient(a.x,a.y,u*.75,a.x,a.y,u*1.15),y.addColorStop(0,"rgba(255,248,234,1)"),y.addColorStop(1,"rgba(255,244,226,0)"),c.fillStyle=y,c.beginPath(),c.arc(a.x,a.y,u*1.15,0,Math.PI*2),c.fill()}let f=[{base:.235,amp:.13,period:.5,col:"#aeb7bc",peaky:.75,seed:3},{base:.165,amp:.095,period:.38,col:"#9ca7aa",peaky:.6,seed:4},{base:.105,amp:.07,period:.3,col:"#89958f",peaky:.45,seed:5,trees:.008},{base:.055,amp:.045,period:.24,col:"#6f7d72",peaky:.3,seed:6,trees:.013},{base:.014,amp:.026,period:.18,col:"#55625a",peaky:.15,seed:8,trees:.022}],g=[];f.forEach((u,y)=>{let v=Se(u.seed),_=o-u.base*e,S=u.amp*e,b=u.period*e,M=ui(u.col),E=A=>r?1:.6+.5*i0(Dt(A/t,0,1)),C=A=>{let N=0,W=1,H=1/b,J=0;for(let st=0;st<4;st++)N+=W*Math.pow(1-Math.abs(v(A*H,.37+st*7.1)),2),J+=W,W*=.42,H*=2.2;N/=J;let V=Cn(v,A/(b*.55),4.1,3)*.5+.5,et=.55+.45*(v(A/(b*2.6),2.2)*.5+.5);return _-S*E(A)*et*(u.peaky*N+(1-u.peaky)*V)},z=2,P=[];for(let A=-z;A<=t+z;A+=z)P.push([A,C(A)]);g.push({pts:P,y:C}),c.beginPath(),c.moveTo(-z,o+2);for(let[A,N]of P)c.lineTo(A,N);c.lineTo(t+z,o+2),c.closePath();let L=_-S,D=c.createLinearGradient(0,L,0,_+e*.02);if(D.addColorStop(0,Ne(M)),D.addColorStop(1,Ne(bi(M,x0,.42))),c.fillStyle=D,c.fill(),u.trees){let A=pe(u.seed*31);c.fillStyle=Ne(M);for(let N=-4;N<t+4;N+=1.6+A()*3.2){if(v(N/(b*.6),9.3)>.25)continue;let W=u.trees*e*(.6+A()*.7),H=W*.32,J=C(N)+W*.25;c.beginPath(),c.moveTo(N-H,J),c.lineTo(N,J-W),c.lineTo(N+H,J),c.fill()}}if(y<f.length-1){let A=e*(.03+.012*(f.length-y)),N=c.createLinearGradient(0,_-A,0,_+A*.3);N.addColorStop(0,Ne(x0,0)),N.addColorStop(1,Ne(x0,.6)),c.fillStyle=N,c.fillRect(0,_-A,t,o-_+A+1)}});let x=Math.min(o,e-o);{let y=document.createElement("canvas");y.width=Math.max(1,Math.round(t/5)),y.height=Math.max(1,Math.round(x/5)),y.getContext("2d").drawImage(this.base,0,(o-x)*n,t*n,x*n,0,0,y.width,y.height),d=c.createLinearGradient(0,o,0,e),d.addColorStop(0,Ne(bi(Mp,va,.5))),d.addColorStop(.45,Ne(bi(va,Fr,.6))),d.addColorStop(1,Ne(bi(Fr,Ep,.55))),c.fillStyle=d,c.fillRect(0,o,t,e-o),c.save(),c.beginPath(),c.rect(0,o,t,e-o),c.clip(),c.translate(0,2*o),c.scale(1,-1),c.globalAlpha=.62,c.imageSmoothingEnabled=!0,c.drawImage(y,0,o-x,t,x),c.restore(),d=c.createLinearGradient(0,o,0,e),d.addColorStop(0,Ne(bi(va,Fr,.5),0)),d.addColorStop(Dt(x*.95/(e-o),.2,.95),Ne(bi(va,Fr,.65),.82)),d.addColorStop(1,Ne(bi(Fr,Ep,.45),.85)),c.fillStyle=d,c.fillRect(0,o,t,e-o)}for(let u=o+1.5;u<e;){let y=(u-o)/(e-o),v=2+Math.floor(h()*3);for(let _=0;_<v;_++){let S=h()*t,b=(8+h()*60)*(1+y*3),M=h()<.62;c.strokeStyle=M?`rgba(255,250,242,${.1+h()*.16})`:`rgba(58,68,72,${.04+h()*.05})`,c.lineWidth=.6+y*1.1,c.beginPath(),c.moveTo(S,u),c.lineTo(S+b,u),c.stroke()}u+=1.2+y*y*16+h()*2}c.fillStyle="rgba(255,250,240,0.55)";for(let u=0;u<t;u+=3+h()*20)c.fillRect(u,o-.4,2+h()*26,.9);{let u=Math.min(e*.9,t*1.25),y=t,v=e,_=Se(21),S=y-u*.64,b=y-u*.27,M=P=>{let L=Dt((P-S)/(b-S),0,1),D=v+2-u*.215*Math.pow(i0(L),.7);return P>b&&(D-=(P-b)/(y-b)*u*.035),D+u*(.005*_(P/(u*.05),1.5)+.002*_(P/(u*.012),4.5))*Dt(L*3,0,1)},E=[];for(let P=S;P<=y+2;P+=2)E.push([P,M(P)]);c.beginPath(),c.moveTo(S,v+2);for(let[P,L]of E)c.lineTo(P,L);c.lineTo(y+2,v+2),c.closePath(),d=c.createLinearGradient(S,v-u*.22,y-u*.25,v),d.addColorStop(0,Ne(bi(yh,Tp,.5))),d.addColorStop(.4,Ne(yh)),d.addColorStop(1,Ne(bi(yh,v0,.55))),c.fillStyle=d,c.fill(),c.save(),c.clip(),c.lineCap="round",c.strokeStyle=Ne(Tp,.6),c.lineWidth=Math.max(1,u*.0045),c.beginPath(),E.forEach(([P,L],D)=>D?c.lineTo(P,L+.6):c.moveTo(P,L+.6)),c.stroke();let C=pe(12);c.strokeStyle=Ne(bi(yh,v0,.7),.55),c.lineWidth=Math.max(.8,u*.0022);for(let P=0;P<5;P++){let L=S+u*(.12+P*.1+C()*.05),D=M(L)+u*.01,A=L;c.beginPath(),c.moveTo(A,D);for(let N=0;N<5;N++)A+=u*(.004+C()*.012),D+=u*(.02+C()*.025),c.lineTo(A,D);c.stroke()}c.restore();let z=(P,L,D,A)=>{let N=pe(A);c.fillStyle=Ne(v0),c.fillRect(P-D*.012,L-D*.2,D*.024,D*.22);let W=11;c.beginPath(),c.moveTo(P,L-D);for(let H=1;H<=W;H++){let J=H/W,V=D*.2*Math.pow(J,.85)*(.75+N()*.5);c.lineTo(P+V,L-D+J*D*.84),c.lineTo(P+V*.35,L-D+J*D*.84-D*.012)}for(let H=W;H>=1;H--){let J=H/W,V=D*.2*Math.pow(J,.85)*(.75+N()*.5);c.lineTo(P-V*.35,L-D+J*D*.84-D*.012),c.lineTo(P-V,L-D+J*D*.84)}c.closePath(),c.fill()};z(y-u*.07,M(y-u*.07)+u*.004,u*.42,5),z(y-u*.15,M(y-u*.15)+u*.004,u*.27,9)}{let u=document.createElement("canvas");u.width=u.height=128;let y=u.getContext("2d"),v=y.createImageData(128,128);for(let _=0;_<v.data.length;_+=4){let S=h()<.5?0:255;v.data[_]=v.data[_+1]=v.data[_+2]=S,v.data[_+3]=h()*16}y.putImageData(v,0,0),c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle=c.createPattern(u,"repeat"),c.fillRect(0,0,this.base.width,this.base.height),c.restore()}this.glints.forEach((u,y)=>{let v=l(u),_=pe(40+y);for(let S=o+2;S<o+e*.3;S+=1.5+_()*3){let b=(S-o)/(e*.3);if(_()>.75-b*.4)continue;let M=e*(.012+b*.06),E=a.x+(_()+_()-1)*M;v.fillStyle=`rgba(255,251,240,${(.75-b*.6)*(.5+_()*.5)})`,v.fillRect(E,S,2+_()*(6+b*18),.6+b*1.4)}}),[f[1],f[3]].forEach((u,y)=>{let v=this.mists[y],_=e*(.07-y*.02);v.style.top=`${o-u.base*e-_*.62}px`,v.style.height=`${_}px`});let m=this.root.querySelector(".birds");m.style.top=`${o*(r?.42:.3)}px`}};var Kt=i=>document.getElementById(i),X_="http://www.w3.org/2000/svg",He=(i,t={},e)=>{let n=document.createElementNS(X_,i);for(let s in t)n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},vh=class{constructor(t){this.h=t,this.screens=["title","menu","pause","done"],this.toastTimer=0,this.lastTimer="",this.lastGrip=-1,this.buildFigure(),this.buildRouteLine(),this.buildGrip(),this.vista=new xh(Kt("title")),Kt("beginBtn").addEventListener("click",()=>t.begin()),Kt("pauseBtn").addEventListener("click",()=>t.pause()),Kt("routePill").addEventListener("click",()=>t.routes()),Kt("podsBtn").addEventListener("click",()=>t.pods()),Kt("npPrev").addEventListener("click",()=>t.song(-1)),Kt("npNext").addEventListener("click",()=>t.song(1)),Kt("npPlay").addEventListener("click",()=>t.song(0)),Kt("resumeBtn").addEventListener("click",()=>t.resume()),Kt("restartBtn").addEventListener("click",()=>t.restart()),Kt("homeBtn").addEventListener("click",()=>t.home()),Kt("routesBtn").addEventListener("click",()=>t.routes()),Kt("nextBtn").addEventListener("click",()=>t.next()),Kt("againBtn").addEventListener("click",()=>t.restart()),Kt("doneRoutesBtn").addEventListener("click",()=>t.routes()),Kt("chalkBtn").addEventListener("click",()=>t.chalk());for(let n of document.querySelectorAll("#lookSeg button"))n.addEventListener("click",()=>t.look(n.dataset.look));let e=[...document.querySelectorAll("input[data-opt]")];for(let n of e)n.addEventListener("change",()=>{for(let s of e)s.dataset.opt===n.dataset.opt&&(s.checked=n.checked);t.setting(n.dataset.opt,n.checked)});this.sheet=null,Kt("howBtn").addEventListener("click",()=>this.openSheet("how")),Kt("pauseHowBtn").addEventListener("click",()=>this.openSheet("how")),Kt("setBtn").addEventListener("click",()=>this.openSheet("set")),Kt("tipsAgainBtn").addEventListener("click",()=>{t.tipsAgain(),this.showTips()});for(let n of document.querySelectorAll(".sheet"))n.addEventListener("click",s=>{(s.target===n||s.target.closest("[data-close]"))&&this.closeSheet()});Kt("routeList").addEventListener("scroll",()=>this.listFade(),{passive:!0}),window.addEventListener("resize",()=>{this.listFade(),this.fitTitle()}),document.fonts?.ready.then(()=>this.fitTitle())}setSettings(t){this.s=t;for(let e of document.querySelectorAll("input[data-opt]"))e.checked=!!t[e.dataset.opt];for(let e of document.querySelectorAll("#lookSeg button")){let n=e.dataset.look===t.look;e.classList.toggle("on",n),e.setAttribute("aria-checked",n)}}openSheet(t){this.closeSheet(!0);let e=Kt(`${t}Sheet`);this.sheet=e,this.sheetFrom=document.activeElement,t==="how"&&this.showTips(),e.classList.remove("hidden"),e.querySelector(".sheet-body").scrollTop=0,e.querySelector(".sheet-panel").focus({preventScroll:!0}),this.h.tap()}closeSheet(t){this.sheet&&(this.sheet.classList.add("hidden"),this.sheet=null,this.sheetFrom&&document.contains(this.sheetFrom)&&this.sheetFrom.focus?.({preventScroll:!0}),this.sheetFrom=null,t||this.h.tap())}get sheetOpen(){return!!this.sheet}showTips(){let t=Kt("tipsAgainBtn"),e=!!this.s&&this.s.tut===0;t.disabled=e,t.textContent=e?"Tips are on for your next climb":"Show me the tips again"}listFade(){let t=Kt("routeList");t.classList.toggle("more",t.scrollTop+t.clientHeight<t.scrollHeight-4)}fitTitle(){let t=Kt("npTitle"),e=t.parentElement,n=e.getBoundingClientRect().width-12,s=n>0?Math.ceil(t.getBoundingClientRect().width-n):0,r=s>3?`${t.textContent}|${s}`:"";r!==this.panKey&&(this.panKey=r,e.classList.remove("pan"),r&&(e.style.setProperty("--pan-x",`${-s}px`),e.style.setProperty("--pan-t",`${Math.max(3,s/24/.64).toFixed(2)}s`),e.offsetWidth,e.classList.add("pan")))}show(t,{over:e=!1}={}){if(this.closeSheet(!0),t==="menu"){Kt("homeBtn").setAttribute("aria-label",e?"Back to your climb":"Back to the start");let s=Kt("routeList"),r=e&&s.querySelector(".route.now");requestAnimationFrame(()=>{if(r){let o=r.getBoundingClientRect(),a=s.getBoundingClientRect();s.scrollTop+=o.top-a.top-(s.clientHeight-o.height)/2}this.listFade()})}for(let s of this.screens)s!=="title"&&Kt(s).classList.toggle("hidden",s!==t);let n=Kt("title");t==="title"?(clearTimeout(this.leaveT),n.classList.remove("leaving","hidden"),this.vista.paint()):!n.classList.contains("hidden")&&!n.classList.contains("leaving")&&(n.classList.add("leaving"),this.leaveT=setTimeout(()=>n.classList.add("hidden"),900))}hud(t){Kt("hud").classList.toggle("hidden",!t),this.fitTitle()}setPods({available:t,on:e,playing:n,title:s}){let r=Kt("podsBtn");r.classList.toggle("hidden",!t),r.classList.toggle("on",e),r.setAttribute("aria-pressed",e),r.setAttribute("aria-label",e?"Take the earbuds out":"Put the earbuds in"),Kt("nowPlaying").classList.toggle("hidden",!t||!e),Kt("podsTip").classList.toggle("hidden",!t),Kt("npTitle").textContent=s,this.fitTitle(),Kt("npPlay").classList.toggle("paused",!n),Kt("npPlay").setAttribute("aria-label",n?"Pause the music":"Play the music")}loaded(){Kt("loading").classList.add("gone")}fatal(t){let e=Kt("loading");e.classList.add("error"),e.innerHTML=`<span>${t}</span>`}buildRouteList(t,e=null){let n=Kt("routeList");n.innerHTML="";for(let s of Jf){let r=document.createElement("div");r.className="loc",r.innerHTML=`<h3>${s.name}</h3><span>${s.sub}</span>`,n.appendChild(r);for(let o of Hi.filter(a=>a.loc===s.id)){let a=document.createElement("button");a.className=o.id===e?"route now":"route",o.id===e&&a.setAttribute("aria-current","true");let l=s.dot||ki[o.color],c=t[o.id];a.innerHTML=`<i class="dot" style="background:${l}"></i><span class="id">${o.id}</span><span>${o.name}</span><span class="grade"><span class="lvl">${Jl(o.grade)}</span><span class="yds">${o.grade}</span></span><span class="best ${c?"done":""}">${c?la(c):""}</span>`,a.addEventListener("click",()=>this.h.pick(o.id)),n.appendChild(a)}}}setRoute(t){Kt("hudRoute").textContent=`Route ${t.id}`,Kt("pauseRoute").textContent=`Route ${t.id} \xB7 ${t.name}`,this.lastTimer=""}buildFigure(){let t=Kt("figBody"),e=He("mask",{id:"figCut",maskUnits:"userSpaceOnUse",x:-20,y:-20,width:160,height:160},t);He("rect",{x:-20,y:-20,width:160,height:160,fill:"#fff"},e);let n=He("g",{mask:"url(#figCut)"},t);this.fig={cut:He("path",{class:"cut"},e),torso:He("path",{class:"torso"}),neck:He("line",{class:"neck"}),head:He("circle",{class:"head"}),limbs:{}};for(let o of["LH","RH","LF","RF"]){let a=o[1]==="F";this.fig.limbs[o]={line:He("polyline",{class:a?"leg":"arm"},n)}}let s=He("mask",{id:"figHands",maskUnits:"userSpaceOnUse",x:-20,y:-20,width:160,height:160},t);He("rect",{x:-20,y:-20,width:160,height:160,fill:"#fff"},s),this.fig.handCuts=[He("circle",{class:"cut",r:3.8},s),He("circle",{class:"cut",r:3.8},s)],He("g",{mask:"url(#figHands)"},t).append(this.fig.torso,this.fig.neck,this.fig.head);for(let o of["LH","RH","LF","RF"]){let a=this.fig.limbs[o];if(o[1]==="F"){let l=He("g",{class:"foot"},t);a.mark=l,a.pill=[He("line",{},l),He("line",{class:"core"},l)]}else a.mark=He("circle",{class:"hand",r:2.3},t)}for(let o of["LH","RH","LF","RF"]){let a=He("circle",{r:13,class:"end"},t);a.style.cursor="pointer",a.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),this.h.selectLimb(o)}),this.fig.limbs[o].end=a}}updateFigure(t){let r=t.rig,o=A=>[60+(A.x-t.pelvis.x)*41,69-(A.y-t.pelvis.y)*41],a=[-1,1],l=r.shoulders.map(o),c=r.hips.map(o),h=[0,1].map(A=>[l[A],o(r.elbows[A]),o(r.hands[A])]),d=[0,1].map(A=>{let N=o(r.ankles[A]),W=r.feet[A],H=Math.hypot(W.x,W.y),J=H>.15?W.x/H:a[A]*.35,V=H>.15?-W.y/H:.94,et=2.6+3.2*Math.min(1,H);return[c[A],o(r.knees[A]),N,[N[0]+J*et,N[1]+V*et]]}),p=o(r.neck),f=o(r.head),g=0;for(let A of[f,...h.flat(),...d.flat()])g=Math.max(g,Math.hypot(A[0]-60,A[1]-60));let x=g>50?50/g:1,m=A=>`${(60+(A[0]-60)*x).toFixed(1)},${(60+(A[1]-60)*x).toFixed(1)}`,u=this.fig,y=(A,N,W)=>[(A[0]+N[0])/2,(A[1]+N[1])/2,W],v=([A,N],[W,H,J])=>[W+(A-W)*J,H+(N-H)*J],_=y(l[0],l[1],.8),S=y(c[0],c[1],.62),b=`M${m(v(l[0],_))}L${m(v(l[1],_))}L${m(v(c[1],S))}L${m(v(c[0],S))}Z`,[M,E]=m(p).split(","),[C,z]=m(f).split(","),[P,L]=m(_).split(",");u.torso.setAttribute("d",b),u.cut.setAttribute("d",b),u.neck.setAttribute("x1",P),u.neck.setAttribute("y1",L),u.neck.setAttribute("x2",M),u.neck.setAttribute("y2",E),u.head.setAttribute("cx",C),u.head.setAttribute("cy",z),u.head.setAttribute("r",(4.6*x).toFixed(2));let D={LH:h[0],RH:h[1],LF:d[0],RF:d[1]};for(let A in u.limbs){let N=u.limbs[A],W=D[A],H=A[1]==="F",J=t.selected===A,V=!t.attached[A];N.line.setAttribute("points",(H?W.slice(0,3):W).map(m).join(" ")),N.line.classList.toggle("sel",J);let[et,st]=m(W[W.length-1]).split(",");if(H){let[vt,K]=m(W[2]).split(",");for(let O of N.pill)O.setAttribute("x1",vt),O.setAttribute("y1",K),O.setAttribute("x2",et),O.setAttribute("y2",st)}else{N.mark.setAttribute("cx",et),N.mark.setAttribute("cy",st);let vt=u.handCuts[A==="LH"?0:1];vt.setAttribute("cx",et),vt.setAttribute("cy",st)}N.mark.classList.toggle("sel",J),N.mark.classList.toggle("free",V),N.end.setAttribute("cx",et),N.end.setAttribute("cy",st),N.end.classList.toggle("sel",J)}}buildRouteLine(){let t=Kt("routeLine");He("line",{x1:12,y1:26,x2:12,y2:288},t),this.nodes=[];for(let e=0;e<=5;e++){let n=288-e/5*262;this.nodes.push({c:He("circle",{cx:12,cy:n,r:e===0?4.5:3.6},t),f:e/5})}He("path",{d:"M12 24 V6 L21 9.5 L12 13",class:"flag"},t),this.me=He("circle",{cx:12,cy:288,r:5,class:"me"},t)}updateProgress(t,e){Kt("hudProg").style.width=`${(t*100).toFixed(1)}%`,this.me.setAttribute("cy",(288-t*262).toFixed(1));for(let s of this.nodes)s.c.classList.toggle("on",t>=s.f-.001);let n=la(e);n!==this.lastTimer&&(Kt("hudTimer").textContent=n,this.lastTimer=n)}buildGrip(){this.gripRing=Kt("gripRing"),this.gripLen=2*Math.PI*Number(this.gripRing.getAttribute("r")),this.gripRing.setAttribute("stroke-dasharray",`${this.gripLen} ${this.gripLen}`)}chalkState({grip:t,nudge:e,dim:n}){let s=Kt("chalkBtn");s.classList.toggle("nudge",e),s.classList.toggle("dim",n);let r=Math.round(t*200)/200;r!==this.lastGrip&&(this.lastGrip=r,this.gripRing.setAttribute("stroke-dashoffset",(this.gripLen*(1-r)).toFixed(1)),this.gripRing.classList.toggle("low",r<.3))}toast(t,e=2600){let n=Kt("toast");n.textContent=t,n.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("show"),e)}clearToast(){clearTimeout(this.toastTimer),Kt("toast").classList.remove("show")}showDone({def:t,time:e,moves:n,best:s,next:r}){Kt("doneRoute").textContent=`Route ${t.id} \xB7 ${t.name}`,Kt("doneTime").textContent=la(e),Kt("doneMoves").textContent=n,Kt("doneBest").textContent=s?la(s):"\u2014",Kt("nextBtn").classList.toggle("hidden",!r),Kt("againBtn").classList.toggle("ghost",!!r),this.show("done")}};var wp="stillpoint.v2",le={data:{best:{},look:"a",sound:!0,music:!0,hints:!0,tut:0,last:"1-1"},load(){try{Object.assign(this.data,JSON.parse(localStorage.getItem(wp)||"{}"))}catch{}},save(){try{localStorage.setItem(wp,JSON.stringify(this.data))}catch{}}};le.load();var Dr=new URLSearchParams(location.search);Dr.get("look")&&(le.data.look=Dr.get("look")==="b"?"b":"a");var Vi=document.getElementById("scene"),Ta=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<560,ee=new vh({begin:()=>{ce.init(),T0(),ce.ui(),Aa()},pick:i=>{ce.init(),ce.ui(),U.picking&&i===U.def?.id?Eh():Ln(i)},pause:()=>Ea(),resume:()=>Gp(),restart:()=>{ce.ui(),Ln(U.def.id)},routes:()=>{ce.ui(),w0()},home:()=>{ce.ui(),U.picking?Eh():Vp()},next:()=>{let i=r0(U.def.id);ce.ui(),i?Ln(i.id):Aa()},chalk:()=>Wp(),look:i=>{le.data.look=i,le.save(),ee.setSettings(le.data),ce.ui(),U.def&&Ln(U.def.id,{preview:!1,keepState:!0})},setting:(i,t)=>{le.data[i]=t,le.save(),T0()},selectLimb:i=>{U.state==="climb"&&(Yn(U.selected===i?null:i),ce.ui())},pods:()=>Dp(),song:i=>{ce.init(),ce.ui(),i===0?we.toggle():we.step(i)},tipsAgain:()=>{le.data.tut=0,le.save(),ce.ui()},tap:()=>ce.ui()});ee.setSettings(le.data);var Ei;try{Ei=new Hl({canvas:Vi,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ee.fatal("Stillpoint needs WebGL, which isn\u2019t available in this browser."),i}var Ap=Math.min(window.devicePixelRatio||1,2),Ma=Ta?Math.min(Ap,1.75):Ap;Ei.setPixelRatio(Ma);Ei.setSize(innerWidth,innerHeight,!1);var bn=new ao,Zn=new vn(40,innerWidth/innerHeight,.1,9e3),Sa=new jl(Ei,bn,Zn,{quality:Dr.get("q")||(Ta?"low":"high")}),Sh=new Fo("#ffffff","#888888",1);bn.add(Sh);var gn=new No("#ffffff",2);gn.castShadow=!0;gn.shadow.mapSize.set(Ta?1024:2048,Ta?1024:2048);gn.shadow.bias=-3e-4;gn.shadow.normalBias=.025;gn.shadow.radius=4;var hs=gn.shadow.camera;hs.near=1;hs.far=60;bn.add(gn,gn.target);var E0=new w(0,1,0),ce=new mh;function T0(){ce.setSound(le.data.sound),ce.setMusic(le.data.music)}ce.sound=le.data.sound;ce.music=le.data.music;var we=new gh(ce,()=>Ra());we.i=le.data.track||0;we.load().then(i=>{we.i>=i&&(we.i=0)});function Ra(){ee.setPods({available:we.available,on:U.pods,playing:we.playing,title:we.title}),we.available&&le.data.track!==we.i&&(le.data.track=we.i,le.save())}function Dp(){if(!we.available||U.podsPending)return;ce.init(),T0(),U.pods=!U.pods,U.pods&&we.wanted&&we.play({silent:!0});let i=U.C;U.state==="climb"&&i&&i.pods(U.selected&&Re(U.selected)?U.selected:null)?(U.podsPending=!0,Yn(null)):wa(),Ra()}function wa(){U.podsPending=!1,U.model?.setPods(U.pods),ce.podClick(U.pods),ce.setPods(U.pods),U.pods?we.fadeIn():we.pause(),Ra()}function Np(){U.podsPending&&wa(),we.playing&&we.pause(),ce.setPods(!1)}var Up={gym:Zf(7),crag:$f(31),canyon:jf(53)},ba={},za=new Me;za.userData.noAO=!0;bn.add(za);var bh=new fh(za),Op=new ph(za);function q_(i){if(ba[i])return ba[i];let t=Up[i],e=(i==="gym"?gp:i==="crag"?xp:_p)(t);e.loc=i;let n=e.env.sun.dir;if(i==="gym"){let s=[{holds:ss.decor.gym,colorOf:o=>ki[o.color],chalk:.4,seed:5,haze:.25}];for(let o of Hi.filter(a=>a.loc==="gym")){let a=ss.routes[o.id];s.push({holds:a.holds,colorOf:()=>ki[o.color],chalk:.6,seed:o.seed,haze:.5,tape:ki[o.color],top:a.holds[a.top]})}let r=ss.npc;s.push({holds:r.holds,colorOf:()=>ki.moss,chalk:.55,seed:77,haze:.45,tape:ki.moss,top:r.holds[r.top]});for(let o of s)e.group.add(uh(o.holds,o)),e.group.add(g0(o.holds,{lightDir:n,chalk:o.haze,seed:o.seed})),o.tape&&e.group.add(fp(o.holds,o.tape)),o.top&&e.group.add(yp(o.top.x,t.top-.3,t.z(o.top.x,t.top-.3)));e.people=$_(e,t)}else{e.group.add(uh(ss.decor[i],{colorOf:e.rockColor,rock:!0,chalk:0,seed:6,material:e.rockMaterial}));for(let s of Hi.filter(r=>r.loc===i)){let r=ss.routes[s.id];e.group.add(uh(r.holds,{colorOf:e.rockColor,rock:!0,chalk:.7,seed:s.seed,material:e.rockMaterial})),e.group.add(g0(r.holds,{lightDir:n,chalk:.6,shadow:.2,seed:s.seed})),e.group.add(Y_(t,r.holds[r.top]))}}return e.group.visible=!1,bn.add(e.group),ba[i]=e,e}function Bp(i,t){let e=t.x+.12,n=t.y+.75;return new w(e,n,i.z(e,n))}function Y_(i,t){let e=new Me,n=Bp(i,t),s=new Ce({color:"#8d8f91",roughness:.45,metalness:.7});for(let r of[-.12,.12]){let o=i.normal(n.x+r,n.y),a=new ne(new On(.03,.006,8,18),s);a.position.set(n.x+r,n.y,i.z(n.x+r,n.y)+.02),a.lookAt(a.position.clone().add(new w(o.x,o.y,o.z))),a.castShadow=!0,e.add(a)}return e}function Z_(i){let t=q_(i);for(let n in ba)ba[n].group.visible=n===i;let e=t.env;return bn.background=new Mt(e.background),bn.fog=e.fog?new oo(e.fog.color,e.fog.near,e.fog.far):new ro(e.fogExp.color,e.fogExp.density),Sh.color.set(e.hemi.sky),Sh.groundColor.set(e.hemi.ground),Sh.intensity=e.hemi.intensity,gn.color.set(e.sun.color),gn.intensity=e.sun.intensity,gn.shadow.radius=e.sun.radius??4,E0.copy(e.sun.dir),Ei.toneMappingExposure=e.exposure,t.envMap||(bn.environment=null,gn.position.copy(t.probe).addScaledVector(E0,25),gn.target.position.copy(t.probe),gn.target.updateMatrixWorld(),t.envMap=Yf(Ei,bn,t.probe,{hide:[za,...U.model?[U.model.group]:[],...t.hideInProbe||[]]})),bn.environment=t.envMap,bn.environmentIntensity=e.envIntensity,ce.setEnv(i),U.E=t,t}function $_(i,t){let e=ss.npc,n=new zr("c");i.group.add(n.group);let s=new ua({wall:t,holds:e.holds,dims:o0(Rr.c.scale),model:n,start:e.start,topId:e.top,npc:!0}),r=new Is(i.group,{color:"#6f7d86",flat:!0}),o=e.holds[e.top],a=new w(o.x,t.top-.52,t.z(o.x,t.top-.3)+.13),l={i:0,dir:1,wait:2.5,prev:[]},c=new zr("d");i.group.add(c.group);let h={pelvis:new w(-8.9,.12,4.3),pelvisUp:new w(0,.96,-.28),chestUp:new w(0,.8,-.6),back:new w(0,.3,1),twist:0,breath:0,look:new w(-8.9,.1,3.2),hands:[-1,1].map(p=>({p:new w(-8.9+p*.11,.2,3.55),n:new w(0,1,0),attached:!1})),feet:[-1,1].map(p=>({toe:new w(-8.9+p*.13,.2,3.38),ankle:new w(-8.9+p*.12,.07,3.5),n:new w(0,0,1),attached:!0})),kneePole:new w(.25,1,.1),elbowPole:new w(.7,-.6,.2)},d=0;return{update(p){if(d+=p,s.update(p),n.update(s.pose,p),n.tieIn(r._tmp||(r._tmp=new w)),r.set(r._tmp,a),!s.isBusy()&&(l.wait-=p,l.wait<=0))if(l.dir>0)if(l.i<e.beta.length){let[g,x]=e.beta[l.i];l.prev[l.i]=s.assign[g],s.forceMove(g,x),l.i++,l.wait=.7+Math.random()*1.6}else l.dir=-1,l.wait=7;else if(l.i>0){l.i--;let[g]=e.beta[l.i];s.forceMove(g,l.prev[l.i]),l.wait=.6+Math.random()*1.2}else l.dir=1,l.wait=9;let f=Math.sin(d*.35)*.5+.5;h.chestUp.set(0,.85-f*.3,-.5-f*.45).normalize();for(let[g,x]of[[0,-1],[1,1]])h.hands[g].p.set(-8.9+x*.12,.24+(1-f)*.12,3.75-f*.3);h.breath+=p*1.3,c.update(h,p)}}}var U={state:"boot",def:null,data:null,wall:null,E:null,C:null,model:null,modelLook:null,timer:0,selected:null,hover:null,previewT:0,doneT:0,strand:null,strand2:null,ticks:null,tutStep:0,pods:!1,podsPending:!1,picking:!1},ve={pos:new w(0,2.5,9),look:new w(0,2,0),zoom:1,off:new yt,offHold:0,t:0};function j_(i){return U.model&&U.modelLook===i||(U.model&&U.model.group.parent?.remove(U.model.group),U.model=new zr(i),U.modelLook=i,bn.add(U.model.group)),U.model}function Ln(i,{preview:t=!0,keepState:e=!1,hist:n=!0}={}){let s=s0(i)||Hi[0],r=ss.routes[s.id],o=Z_(s.loc),a=Up[s.loc];U.def=s,U.data=r,U.wall=a;let l=le.data.look;U.podsPending&&wa();let c=j_(l);c.setPods(U.pods),U.C=new ua({wall:a,holds:r.holds,dims:o0(Rr[l].scale),model:c,start:r.start,topId:r.top,pump:s.pump||1,on:J_}),c.update(U.C.pose,.016),U.strand?.dispose(),U.strand2?.dispose();let h=r.holds[r.top];if(s.loc==="gym")U.anchor=new w(h.x,a.top-.52,a.z(h.x,a.top-.3)+.13),U.strand=new Is(bn,{color:"#6f7d86",flat:!0}),U.strand2=null;else{let d=Bp(a,h),p=d.x,f=d.y;U.anchor=new w(p,f-.03,d.z+.05),U.strand=new Is(bn,{color:"#93876f",radius:.0055}),U.strand2=new Is(bn,{color:"#93876f",radius:.0055}),U.strand2.set(U.anchor.clone().add(new w(.05,0,.02)),new w(p+.55,.05,a.z(p+.55,.3)+.55))}if(U.timer=0,U._ai=0,U.selected=null,U.hover=null,U.matchHinted=!1,Op.clear(),ve.off.set(0,0),ve.zoom=1,ee.setRoute(s),ee.clearToast(),le.data.last=s.id,le.save(),!(e&&(U.state==="menu"||U.state==="title"))){if(e&&U.picking){U.prevState="climb";return}U.picking=!1,n&&Ca("climb"),ee.show(null),ee.hud(!0),U.pods&&(ce.setPods(!0),we.wanted&&!we.playing&&we.play()),Ra(),t?(U.state="preview",U.previewT=0,ee.toast(`${s.name} \xB7 ${Jl(s.grade)} ${s.grade}`,3200)):Hp()}}function Hp(){U.state="climb",ee.hud(!0),le.data.tut<1&&(ee.toast("Tap a hold to reach for it.",4200),le.data.tut=1,le.save())}function Aa(){Np(),U.picking=!1,U.state="menu",ee.buildRouteList(le.data.best),ee.hud(!1),ee.show("menu"),Ca("routes")}function kp(){let i=U.state==="paused"?U.prevState:U.state;return!!U.C&&(i==="climb"||i==="preview")}function w0(){if(!U.picking){if(!kp()){Aa();return}U.state!=="paused"&&(U.prevState=U.state),U.state="paused",U.picking=!0,ee.buildRouteList(le.data.best,U.def.id),ee.hud(!1),ee.show("menu",{over:!0}),Ca("pick")}}function Eh(){U.picking&&(U.picking=!1,U.state=U.prevState==="preview"?"preview":"climb",ee.show(null),ee.hud(!0),Ca("climb"),Ra())}function Vp(){Np(),U.picking=!1,U.state="title",ee.hud(!1),ee.show("title"),Ca("title")}var Rp={title:0,routes:1,climb:2,pick:3},zp=i=>i==="menu"?"routes":U.picking?"pick":i==="title"||i==="boot"?"title":"climb",A0=()=>history.state||{place:"title"};function Ca(i){try{let t=A0();if(t.place===i)return;Rp[i]>Rp[t.place]?history.pushState({place:i,below:t.place},""):t.below===i?history.back():history.replaceState(i==="title"?null:{place:i,below:"title"},"")}catch{}}window.addEventListener("popstate",()=>{let i=A0().place;if(i!==zp(U.state)){if(ee.sheetOpen){ee.closeSheet();try{history.pushState({place:zp(U.state),below:i},"")}catch{}return}ce.ui(),i==="title"?Vp():i==="routes"?Aa():i==="pick"?kp()?w0():Ln(le.data.last):U.picking?Eh():Ln(le.data.last)}});function Ea(){U.state!=="climb"&&U.state!=="preview"&&U.state!=="topped"||(U.prevState=U.state,U.state="paused",ee.setSettings(le.data),ee.show("pause"))}function Gp(){if(U.picking){Eh(),ce.ui();return}U.state==="paused"&&(U.state=U.prevState||"climb",ee.show(null),ce.ui())}function Yn(i){U.selected=i}function Wp(){U.state==="climb"&&U.C.chalk(U.selected&&Re(U.selected)?U.selected:null)&&Yn(null)}function J_(i,t){let e=U.C;switch(i){case"lift":ce.lift();break;case"place":{let n={jug:1,top:1,edge:.6,pinch:.5,sloper:.3,pocket:.5,crimp:.2,foot:.1}[t.type]??.5;Re(t.limb)?(ce.handPlace(n),bh.emit(t.pos,3,.5)):ce.footPlace(),e.moves%4===3&&Math.random()<.6&&setTimeout(()=>ce.breath(!0,.022),300),K_(e.moves),!U.matchHinted&&e.topId!=null&&e.assign.LH===e.topId!=(e.assign.RH===e.topId)&&(U.matchHinted=!0,ee.toast("Match both hands on the top hold.",3200));break}case"reject":{ce.reject();let n={reach:"Out of reach from here.",high:"Feet stay below your hands.",step:"Too high a step from here.",occupied:"That hold is taken.",cross:"Too crossed up.",nohand:"Keep one hand on."}[t.reason];n&&ee.toast(n,1800);break}case"chalkDip":ce.chalk(),bh.emit(t.pos,6,.8);break;case"chalkDone":bh.emit(t.pos,3,.4);break;case"slip":ce.slip(Rr[U.modelLook]?.voice),ee.toast("The rope catches you. Breathe.",3200),Yn(null),U.podsPending&&wa();break;case"podsTouch":wa();break;case"top":Q_();break}}function K_(i){let t=le.data;t.tut===1&&i>=3?(ee.toast("To choose a limb yourself, tap a hand or foot first \u2014 or the little figure.",5200),t.tut=2,le.save()):t.tut===2&&i>=8?(ee.toast("The ring around Chalk is your grip. Big holds and good feet let it recover.",5200),t.tut=3,le.save()):t.tut===3&&i>=13?(ee.toast("Tap Chalk to top the ring up before it runs out. Drag to look around.",5200),t.tut=4,le.save()):t.tut===4&&i>=19&&we.available&&(U.pods||ee.toast("Tap the earbuds at the top to put them in and play some songs.",5200),t.tut=5,le.save())}function Q_(){U.state="topped",U.doneT=0,ce.top();let i=le.data.best[U.def.id],t=U.timer;(!i||t<i)&&(le.data.best[U.def.id]=Math.round(t*10)/10),le.save(),U.result={def:U.def,time:t,moves:U.C.moves,best:i&&i<t?i:null,next:r0(U.def.id)},Yn(null)}var $n=new Map,di=null,_h=new w;function Xp(i,t,e){return _h.set(i,t,e).project(Zn),{x:(_h.x*.5+.5)*innerWidth,y:(-_h.y*.5+.5)*innerHeight,front:_h.z<1}}function qp(i,t,e=34){if(!U.data)return null;let n=null,s=1/0,r=U.data.holds,o=Yp();for(let a=0;a<r.length;a++){let l=r[a],c=Xp(l.x+l.n.x*.04,l.y,l.z+l.n.z*.04);if(!c.front)continue;let h=Math.hypot(c.x-i,c.y-t),d=Math.max(e,l.size*.6/o);h<d&&h<s&&(s=h,n=a)}return n}function Yp(){return 2*ve.pos.distanceTo(ve.look)*Math.tan(Qo.degToRad(Zn.fov/2))/innerHeight}function t2(i,t){if(ce.init(),U.state==="preview"){U.previewT=99;return}if(U.state!=="climb")return;let e=U.C,n=qp(i,t);if(n==null){U.selected&&Yn(null);return}let s=Qe.filter(d=>e.assign[d]===n);if(U.selected&&s.includes(U.selected)){Yn(null);return}if(!U.selected&&n===e.topId&&s.length===1&&Re(s[0])){let d=s[0]==="LH"?"RH":"LH",p=e.requestMove(d,n);if(p.ok||p.queued)return}if(!U.selected&&s.length===1){Yn(s[0]),ce.ui();return}if(!U.selected&&s.length===2){Yn(s[1]),ce.ui();return}if(U.selected){let d=e.requestMove(U.selected,n);d.ok?Yn(null):d.reason==="occupied"&&s.length&&Yn(s[0]);return}let r=e.chooseLimb(n);if(r){e.requestMove(r.limb,n,r.r);return}let o=U.data.holds[n],c=(o.y>e.target.y+.1?["LH","RH"]:["LF","RF"]).sort((d,p)=>e.eff[d].p.distanceTo(new w(o.x,o.y,o.z))-e.eff[p].p.distanceTo(new w(o.x,o.y,o.z)))[0],h=e.check(c,n);e.reject(c,n,["occupied","cross","high","step"].includes(h.reason)?h.reason:"reach")}Vi.addEventListener("pointerdown",i=>{if(Vi.setPointerCapture?.(i.pointerId),$n.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t0:performance.now()}),$n.size===2){let[t,e]=[...$n.values()];di={kind:"pinch",d0:Math.hypot(t.x-e.x,t.y-e.y),z0:ve.zoom}}else $n.size===1&&(di={kind:"tap"})});Vi.addEventListener("pointermove",i=>{let t=$n.get(i.pointerId);if(!t){i.pointerType==="mouse"&&U.state==="climb"&&(U.hover=qp(i.clientX,i.clientY,26));return}let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,di?.kind==="pinch"&&$n.size>=2){let[s,r]=[...$n.values()],o=Math.hypot(s.x-r.x,s.y-r.y);ve.zoom=Dt(di.z0*(di.d0/Math.max(10,o)),.6,1.7);return}if(di?.kind==="tap"&&Math.hypot(t.x-t.x0,t.y-t.y0)>10&&(di.kind="drag"),di?.kind==="drag"&&(U.state==="climb"||U.state==="topped"||U.state==="paused")){let s=Yp();ve.off.x-=e*s,ve.off.y+=n*s,ve.offHold=1.6}});var e2=i=>{let t=$n.get(i.pointerId);$n.delete(i.pointerId),t&&(di?.kind==="tap"&&$n.size===0&&performance.now()-t.t0<650&&t2(i.clientX,i.clientY),$n.size===0&&(di=null))};Vi.addEventListener("pointerup",e2);Vi.addEventListener("pointercancel",i=>{$n.delete(i.pointerId),di=null});Vi.addEventListener("pointerleave",()=>{U.hover=null});Vi.addEventListener("wheel",i=>{i.preventDefault(),ve.zoom=Dt(ve.zoom*Math.exp(i.deltaY*.0012),.6,1.7)},{passive:!1});Vi.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());window.addEventListener("keydown",i=>{if(i.repeat)return;let t=i.key.toLowerCase(),e=(t==="enter"||t===" ")&&i.target.closest?.("button, summary, input");if(ee.sheetOpen){t==="escape"&&ee.closeSheet();return}if(U.state==="title")(t==="enter"||t===" ")&&!e&&(i.preventDefault(),ee.h.begin());else if(U.state==="menu")t==="escape"&&ee.h.home();else if(U.state==="done")t==="enter"&&!e?(U.result.next?ee.h.next:ee.h.routes)():t==="r"?ee.h.restart():t==="escape"&&ee.h.routes();else if(U.state==="topped")(t==="escape"||t==="p")&&Ea();else if(U.state==="climb"){let n={q:"LH",e:"RH",a:"LF",d:"RF",1:"LH",2:"RH",3:"LF",4:"RF"};n[t]&&(Yn(U.selected===n[t]?null:n[t]),ce.ui()),(t===" "||t==="c")&&(i.preventDefault(),Wp()),(t==="escape"||t==="p")&&Ea(),t==="r"&&Ln(U.def.id),t==="m"&&Dp()}else U.state==="paused"&&(t==="escape"||t==="p")?Gp():U.state==="preview"&&(t===" "||t==="enter")?U.previewT=99:U.state==="preview"&&(t==="escape"||t==="p")&&Ea()});document.addEventListener("visibilitychange",()=>{document.hidden?(ce.suspend(),U.state==="climb"&&Ea(),U.musicHeld=we.playing,we.playing&&we.el.pause()):(ce.resume(),U.musicHeld&&we.playing&&we.el.play().catch(()=>{}))});window.addEventListener("resize",n2);function n2(){Ei.setSize(innerWidth,innerHeight,!1),Zn.aspect=innerWidth/innerHeight,Zn.updateProjectionMatrix(),Sa.resize()}var qn=new w,Th=new w,Cp={pos:new w,look:new w},Fs=new w;function i2(){let i=2*Math.tan(Qo.degToRad(Zn.fov/2));return Math.max(3.6/i,2.7/(i*Zn.aspect))}function Pp(i,t,e,n,s){let r=2/Math.max(.001,n),o=r*s,a=1/(1+o+.48*o*o+.235*o*o*o);Fs.subVectors(i,e);let l=(t.x+r*Fs.x)*s,c=(t.y+r*Fs.y)*s,h=(t.z+r*Fs.z)*s;t.set((t.x-r*l)*a,(t.y-r*c)*a,(t.z-r*h)*a),i.set(e.x+(Fs.x+l)*a,e.y+(Fs.y+c)*a,e.z+(Fs.z+h)*a)}function wh(i){ve.t+=i;let t=U.C,e=U.wall;if(!t)return;let n=U.def.loc==="gym",s=Zn.aspect<.8,r=U.data.holds[U.data.start.LH].y-.4,o=U.data.holds[U.data.top].y,a=n&&U.def.x>0?-1:1,l=t.body.x,c=t.body.y+(s?.95:.55),h=i2()*ve.zoom,d=.15*a,p=.25,f=1.1;switch(ve.offHold>0?ve.offHold-=i:ve.off.multiplyScalar(Math.exp(-i/1.4)),U.state){case"preview":{let m=zn(Dt(U.previewT/5.2,0,1));l=U.def.x+(t.body.x-U.def.x)*m,c=o-.5+(c-(o-.5))*m,h*=1.35-.35*m,f=.6;break}case"topped":case"done":{let m=zn(Dt(U.doneT/6,0,1));c+=((r+o)/2+.4-c)*m,h*=1+1.25*m,d+=.2*a*m,p+=.5*m,f=1.8;break}case"title":case"menu":{let m=Zn.aspect>1.1;l=t.body.x+(m?-a*1.2:0),c=m?2.7:2,h*=m?1.75:1.5,d=a*(.52+Math.sin(ve.t*.035)*.05),p=-.6,f=2.2;break}default:}(U.state==="climb"||U.state==="topped"||U.state==="paused")&&(ve.off.y=Dt(ve.off.y,r-1-c,o+1.2-c),ve.off.x=Dt(ve.off.x,-2.2,2.2),l+=ve.off.x,c+=ve.off.y);let g=e.z(Dt(l,e.bounds.x0,e.bounds.x1),Dt(c,.1,e.top-.1));Th.set(l,c,g+.15),qn.set(l+Math.sin(d)*h,c+p,g+Math.cos(d)*h),n?(qn.x=Dt(qn.x,Ir.x0+.8,Ir.x1-.8),qn.z=Math.min(qn.z,Ir.z1-.8),qn.y=Dt(qn.y,.9,Ir.eave-.6)):qn.y=Math.max(qn.y,1),U.state!=="paused"&&(Pp(ve.pos,Cp.pos,qn,f,i),Pp(ve.look,Cp.look,Th,f*.8,i)),Zn.position.copy(ve.pos),Zn.lookAt(ve.look),gn.target.position.copy(ve.look),gn.position.copy(ve.look).addScaledVector(E0,25);let x=U.state==="climb"||U.state==="paused"||U.state==="preview"?5.5:9;hs.right!==x&&(hs.left=-x,hs.right=x,hs.top=x,hs.bottom=-x,hs.updateProjectionMatrix())}var M0=new bs,Mh=16,Lp=0,S0=0,b0=!0,Ip=new w,_a=new Map;function Zp(){requestAnimationFrame(Zp),M0.update();let i=M0.getDelta(),t=Math.min(i,1/20),e=U.C;if(U.state==="title"&&!b0){wh(Math.min(i,1/20));return}let n=U.state!=="paused";if(n&&e&&(U.state==="climb"&&(U.timer+=t),U.state==="preview"&&(U.previewT+=t,U.previewT>5.6&&Hp()),(U.state==="topped"||U.state==="done")&&(U.doneT+=t,U.state==="topped"&&U.doneT>3.2&&(U.state="done",ee.hud(!1),ee.showDone(U.result))),e.update(t),U.model.update(e.pose,t),U.model.tieIn(Ip),U.strand?.set(Ip,U.anchor)),n&&U.E&&(U.E.update(t,M0.getElapsed()),U.E.people?.update(t)),bh.update(t),ce.update(t),wh(t),_a.clear(),e&&U.state==="climb"){if(le.data.hints){let s=e.reachStep(Ta?2.5:4,U.selected);if(s&&!e.isBusy())for(let[r]of s.map)_a.set(r,{opacity:U.selected?.5:.3})}U.hover!=null&&_a.set(U.hover,{opacity:.75,scale:1.04}),U.selected&&e.assign[U.selected]!=null&&_a.set(e.assign[U.selected],{color:"#d9b25c",opacity:.9,scale:1.12})}if(U.data&&Op.update(U.data.holds,_a,t),e&&(U.state==="climb"||U.state==="preview"||U.state==="topped"||U.state==="paused")){let s=e.body,r={};for(let o of Qe)r[o]=e.eff[o].attached;ee.updateFigure({pelvis:{x:s.x,y:s.y},rig:U.model.figurePose(),attached:r,selected:U.selected}),ee.updateProgress(e.progress(),U.timer),ee.chalkState({grip:e.grip,nudge:e.grip<.45&&!e.isBusy(),dim:e.isBusy()||e.mode!=="climb"}),U.state==="climb"&&e.grip<.5&&e.gripRateNow<-.01&&!U.lowWarned&&(U.lowWarned=!0,ee.toast("Grip is fading. Find a bigger hold, get your feet on, or chalk up.",3800)),e.grip>.8&&(U.lowWarned=!1)}Lp++,Mh+=(Math.min(i*1e3,100)-Mh)*.05,S0+=i,S0>2.5&&Lp>90&&(S0=0,Mh>26&&!Dr.get("q")&&(Ma>1?(Ma=Math.max(1,Ma-.25),Ei.setPixelRatio(Ma),Ei.setSize(innerWidth,innerHeight,!1),Sa.resize()):Sa.quality==="high"&&Mh>34&&Sa.setQuality("low"))),Sa.render(),b0&&(b0=!1,ee.loaded())}function s2(){let i=Dr.get("route"),t="title";try{t=A0().place}catch{}if(i&&s0(i))U.state="boot",Ln(i,{preview:Dr.get("skip")!=="1"});else if(t==="climb")U.state="boot",Ln(le.data.last||"1-1");else if(t==="pick")U.state="boot",Ln(le.data.last||"1-1",{preview:!1,hist:!1}),w0();else if(t==="routes")U.state="title",Ln(le.data.last||"1-1",{keepState:!0}),Aa();else{U.state="title",ee.show("title"),ee.hud(!1),ee.loaded(),requestAnimationFrame(()=>setTimeout(()=>{try{Ln(le.data.last||"1-1",{keepState:!0}),Fp()}catch(e){console.error(e),ee.fatal("Something went wrong starting Stillpoint.")}},0));return}Fp()}function Fp(){wh(0),ve.pos.copy(qn),ve.look.copy(Th),Zp()}window.stillpoint={get state(){return U.state},get C(){return U.C},G:U,loadRoute:Ln,camera:Zn,toScreen:Xp,camState:ve,renderer:Ei,player:we,snapCamera(){wh(0),ve.pos.copy(qn),ve.look.copy(Th)},autoStep(){let i=U.C;if(U.state!=="climb"||i.isBusy())return null;let t=U._ai||0;if(t>=U.data.beta.length)return null;let[e,n]=U.data.beta[t],s=i.requestMove(e,n);return s.ok&&(U._ai=t+1),{i:t,l:e,h:n,ok:s.ok,reason:s.reason}}};try{s2()}catch(i){console.error(i),ee.fatal("Something went wrong starting Stillpoint.")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
