(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Ma="181",tm=0,Cu=1,nm=2,Gd=1,Wd=2,_i=3,Yn=0,sn=1,Kt=2,qn=0,ar=1,Xn=2,Ru=3,Pu=4,Al=5,Mi=100,im=101,sm=102,rm=103,am=104,om=200,Qr=201,cm=202,lm=203,El=204,Cl=205,hm=206,um=207,fm=208,dm=209,pm=210,mm=211,gm=212,xm=213,bm=214,Rl=0,Pl=1,Il=2,ur=3,Dl=4,Ll=5,Ul=6,Nl=7,Uh=0,vm=1,_m=2,Ki=0,qd=1,Xd=2,jd=3,Nh=4,Yd=5,Kd=6,Jd=7,Iu="attached",ym="detached",$d=300,fr=301,dr=302,Fl=303,Ol=304,nc=306,fi=1e3,li=1001,qo=1002,$t=1003,Zd=1004,ea=1005,Jt=1006,Fo=1007,Ti=1008,Kn=1009,Qd=1010,ep=1011,la=1012,Fh=1013,Ji=1014,wn=1015,un=1016,Oh=1017,kh=1018,ha=1020,tp=35902,np=35899,ip=1021,sp=1022,hn=1023,ua=1026,fa=1027,Bh=1028,ic=1029,zh=1030,Hh=1031,Vh=1033,Oo=33776,ko=33777,Bo=33778,zo=33779,kl=35840,Bl=35841,zl=35842,Hl=35843,Vl=36196,Gl=37492,Wl=37496,ql=37808,Xl=37809,jl=37810,Yl=37811,Kl=37812,Jl=37813,$l=37814,Zl=37815,Ql=37816,eh=37817,th=37818,nh=37819,ih=37820,sh=37821,rh=36492,ah=36494,oh=36495,ch=36283,lh=36284,hh=36285,uh=36286,da=2300,pa=2301,gc=2302,Du=2400,Lu=2401,Uu=2402,Mm=2500,Sm=0,rp=1,fh=2,wm=3200,ap=3201,Gh=0,Tm=1,Si="",bt="srgb",dn="srgb-linear",Xo="linear",at="srgb",ys=7680,Nu=519,Am=512,Em=513,Cm=514,op=515,Rm=516,Pm=517,Im=518,Dm=519,dh=35044,Fu="300 es",Wn=2e3,jo=2001;function cp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ma(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Lm(){const r=ma("canvas");return r.style.display="block",r}const Ou={};function Yo(...r){const e="THREE."+r.shift();console.log(e,...r)}function Re(...r){const e="THREE."+r.shift();console.warn(e,...r)}function Je(...r){const e="THREE."+r.shift();console.error(e,...r)}function ga(...r){const e=r.join(" ");e in Ou||(Ou[e]=!0,Re(...r))}function Um(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class _r{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ku=1234567;const na=Math.PI/180,pr=180/Math.PI;function jn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ge(r,e,t){return Math.max(e,Math.min(t,r))}function Wh(r,e){return(r%e+e)%e}function Nm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Fm(r,e,t){return r!==e?(t-r)/(e-r):0}function ia(r,e,t){return(1-t)*r+t*e}function Om(r,e,t,n){return ia(r,e,1-Math.exp(-t*n))}function km(r,e=1){return e-Math.abs(Wh(r,e*2)-e)}function Bm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function zm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Hm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Vm(r,e){return r+Math.random()*(e-r)}function Gm(r){return r*(.5-Math.random())}function Wm(r){r!==void 0&&(ku=r);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qm(r){return r*na}function Xm(r){return r*pr}function jm(r){return(r&r-1)===0&&r!==0}function Ym(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Km(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Jm(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*f,o*l);break;case"YZY":r.set(c*f,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*f,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*d,o*l);break;case"YXY":r.set(c*d,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*d,o*h,o*l);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ot(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const hi={DEG2RAD:na,RAD2DEG:pr,generateUUID:jn,clamp:Ge,euclideanModulo:Wh,mapLinear:Nm,inverseLerp:Fm,lerp:ia,damp:Om,pingpong:km,smoothstep:Bm,smootherstep:zm,randInt:Hm,randFloat:Vm,randFloatSpread:Gm,seededRandom:Wm,degToRad:qm,radToDeg:Xm,isPowerOfTwo:jm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Km,setQuaternionFromProperEuler:Jm,normalize:ot,denormalize:Gn};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],g=s[a+2],b=s[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==f||l!==d||h!==g){let m=c*f+l*d+h*g+u*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){const x=Math.acos(m),v=Math.sin(x);p=Math.sin(p*x)/v,o=Math.sin(o*x)/v,c=c*p+f*o,l=l*p+d*o,h=h*p+g*o,u=u*p+b*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+g*o,u=u*p+b*o;const x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xc=new A,Bu=new Pi;class Xe{constructor(e,t,n,i,s,a,o,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],x=i[1],v=i[4],_=i[7],y=i[2],w=i[5],T=i[8];return s[0]=a*b+o*x+c*y,s[3]=a*m+o*v+c*w,s[6]=a*p+o*_+c*T,s[1]=l*b+h*x+u*y,s[4]=l*m+h*v+u*w,s[7]=l*p+h*_+u*T,s[2]=f*b+d*x+g*y,s[5]=f*m+d*v+g*w,s[8]=f*p+d*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(h*t-i*c)*b,e[5]=(i*s-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bc=new Xe,zu=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){const r={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?Xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ga("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ga("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[dn]:{primaries:e,whitePoint:n,transfer:Xo,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}const et=$m();function Ei(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function or(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ms;class Zm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=ma("canvas")),Ms.width=e.width,Ms.height=e.height;const i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ma("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ei(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qm=0;class qh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(vc(i[a].image)):s.push(vc(i[a]))}else s=vc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function vc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Zm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}let e0=0;const _c=new A;class kt extends _r{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=li,i=li,s=Jt,a=Ti,o=hn,c=Kn,l=kt.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=jn(),this.name="",this.source=new qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=$d;kt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(d+1)/2,y=(p+1)/2,w=(h+f)/4,T=(u+b)/4,P=(g+m)/4;return v>_&&v>y?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=T/n):_>y?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=P/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=T/s,i=P/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t0 extends _r{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new kt(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new qh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends t0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lp extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n0 extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dt{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(s,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Na.subVectors(this.max,Pr),Ss.subVectors(e.a,Pr),ws.subVectors(e.b,Pr),Ts.subVectors(e.c,Pr),Di.subVectors(ws,Ss),Li.subVectors(Ts,ws),Qi.subVectors(Ss,Ts);let t=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Di.z,0,-Di.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!yc(t,Ss,ws,Ts,Na)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,Ss,ws,Ts,Na))?!1:(Fa.crossVectors(Di,Li),t=[Fa.x,Fa.y,Fa.z],yc(t,Ss,ws,Ts,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const di=[new A,new A,new A,new A,new A,new A,new A,new A],kn=new A,Ua=new dt,Ss=new A,ws=new A,Ts=new A,Di=new A,Li=new A,Qi=new A,Pr=new A,Na=new A,Fa=new A,es=new A;function yc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){es.fromArray(r,s);const o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),c=e.dot(es),l=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const i0=new dt,Ir=new A,Mc=new A;class fn{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);const t=Ir.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Mc)),this.expandByPoint(Ir.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const pi=new A,Sc=new A,Oa=new A,Ui=new A,wc=new A,ka=new A,Tc=new A;class yr{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sc.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Sc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Ui.dot(this.direction),c=-Ui.dot(Oa),l=Ui.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sc).addScaledVector(Oa,f),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,i,s){wc.subVectors(t,e),ka.subVectors(n,e),Tc.crossVectors(wc,ka);let a=this.direction.dot(Tc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,e);const c=o*this.direction.dot(ka.crossVectors(Ui,ka));if(c<0)return null;const l=o*this.direction.dot(wc.cross(Ui));if(l<0||c+l>a)return null;const h=-o*Ui.dot(Tc);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(e,t,n,i,s,a,o,c,l,h,u,f,d,g,b,m){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,f,d,g,b,m)}set(e,t,n,i,s,a,o,c,l,h,u,f,d,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){const f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){const i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ni.crossVectors(n,yn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ni.crossVectors(n,yn)),Ni.normalize(),Ba.crossVectors(yn,Ni),i[0]=Ni.x,i[4]=Ba.x,i[8]=yn.x,i[1]=Ni.y,i[5]=Ba.y,i[9]=yn.y,i[2]=Ni.z,i[6]=Ba.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],v=n[7],_=n[11],y=n[15],w=i[0],T=i[4],P=i[8],S=i[12],M=i[1],C=i[5],I=i[9],L=i[13],O=i[2],z=i[6],H=i[10],$=i[14],Y=i[3],N=i[7],G=i[11],J=i[15];return s[0]=a*w+o*M+c*O+l*Y,s[4]=a*T+o*C+c*z+l*N,s[8]=a*P+o*I+c*H+l*G,s[12]=a*S+o*L+c*$+l*J,s[1]=h*w+u*M+f*O+d*Y,s[5]=h*T+u*C+f*z+d*N,s[9]=h*P+u*I+f*H+d*G,s[13]=h*S+u*L+f*$+d*J,s[2]=g*w+b*M+m*O+p*Y,s[6]=g*T+b*C+m*z+p*N,s[10]=g*P+b*I+m*H+p*G,s[14]=g*S+b*L+m*$+p*J,s[3]=x*w+v*M+_*O+y*Y,s[7]=x*T+v*C+_*z+y*N,s[11]=x*P+v*I+_*H+y*G,s[15]=x*S+v*L+_*$+y*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+s*c*u-i*l*u-s*o*f+n*l*f+i*o*d-n*c*d)+b*(+t*c*d-t*l*f+s*a*f-i*a*d+i*l*h-s*c*h)+m*(+t*l*u-t*o*d-s*a*u+n*a*d+s*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=u*m*l-b*f*l+b*c*d-o*m*d-u*c*p+o*f*p,v=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*b*l-g*u*l+g*o*d-a*b*d-h*o*p+a*u*p,y=g*u*c-h*b*c-g*o*f+a*b*f+h*o*m-a*u*m,w=t*x+n*v+i*_+s*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=x*T,e[1]=(b*f*s-u*m*s-b*i*d+n*m*d+u*i*p-n*f*p)*T,e[2]=(o*m*s-b*c*s+b*i*l-n*m*l-o*i*p+n*c*p)*T,e[3]=(u*c*s-o*f*s-u*i*l+n*f*l+o*i*d-n*c*d)*T,e[4]=v*T,e[5]=(h*m*s-g*f*s+g*i*d-t*m*d-h*i*p+t*f*p)*T,e[6]=(g*c*s-a*m*s-g*i*l+t*m*l+a*i*p-t*c*p)*T,e[7]=(a*f*s-h*c*s+h*i*l-t*f*l-a*i*d+t*c*d)*T,e[8]=_*T,e[9]=(g*u*s-h*b*s-g*n*d+t*b*d+h*n*p-t*u*p)*T,e[10]=(a*b*s-g*o*s+g*n*l-t*b*l-a*n*p+t*o*p)*T,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*d-t*o*d)*T,e[12]=y*T,e[13]=(h*b*i-g*u*i+g*n*f-t*b*f-h*n*m+t*u*m)*T,e[14]=(g*o*i-a*b*i-g*n*c+t*b*c+a*n*m-t*o*m)*T,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*f+t*o*f)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,g=s*u,b=a*h,m=a*u,p=o*u,x=c*l,v=c*h,_=c*u,y=n.x,w=n.y,T=n.z;return i[0]=(1-(b+p))*y,i[1]=(d+_)*y,i[2]=(g-v)*y,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(f+p))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(g+v)*T,i[9]=(m-x)*T,i[10]=(1-(f+b))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=As.set(i[0],i[1],i[2]).length();const a=As.set(i[4],i[5],i[6]).length(),o=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Bn.copy(this);const l=1/s,h=1/a,u=1/o;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Wn,c=!1){const l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(o===Wn)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===jo)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Wn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let g,b;if(c)g=1/(a-s),b=a/(a-s);else if(o===Wn)g=-2/(a-s),b=-(a+s)/(a-s);else if(o===jo)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const As=new A,Bn=new Ee,s0=new A(0,0,0),r0=new A(1,1,1),Ni=new A,Ba=new A,yn=new A,Vu=new Ee,Gu=new Pi;class Nn{constructor(e=0,t=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Xh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a0=0;const Wu=new A,Es=new Pi,mi=new Ee,za=new A,Dr=new A,o0=new A,c0=new Pi,qu=new A(1,0,0),Xu=new A(0,1,0),ju=new A(0,0,1),Yu={type:"added"},l0={type:"removed"},Cs={type:"childadded",child:null},Ac={type:"childremoved",child:null};class pt extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new A,t=new Nn,n=new Pi,i=new A(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Xe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Dr,za,this.up):mi.lookAt(za,Dr,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(mi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l0),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}pt.DEFAULT_UP=new A(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new A,gi=new A,Ec=new A,xi=new A,Rs=new A,Ps=new A,Ku=new A,Cc=new A,Rc=new A,Pc=new A,Ic=new tt,Dc=new tt,Lc=new tt;class Wt{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){zn.subVectors(i,t),gi.subVectors(n,t),Ec.subVectors(e,t);const a=zn.dot(zn),o=zn.dot(gi),c=zn.dot(Ec),l=gi.dot(gi),h=gi.dot(Ec),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ic.setScalar(0),Dc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ic,s.x),a.addScaledVector(Dc,s.y),a.addScaledVector(Lc,s.z),a}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),gi.subVectors(e,t),zn.cross(gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),zn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Wt.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Rs.subVectors(i,n),Ps.subVectors(s,n),Cc.subVectors(e,n);const c=Rs.dot(Cc),l=Ps.dot(Cc);if(c<=0&&l<=0)return t.copy(n);Rc.subVectors(e,i);const h=Rs.dot(Rc),u=Ps.dot(Rc);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Rs,a);Pc.subVectors(e,s);const d=Rs.dot(Pc),g=Ps.dot(Pc);if(g>=0&&d<=g)return t.copy(s);const b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ps,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ku.subVectors(s,i),o=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Ku,o);const p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(Rs,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Uc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Wh(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Uc(a,s,e+1/3),this.g=Uc(a,s,e),this.b=Uc(a,s,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const n=hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return et.workingToColorSpace(Qt.copy(this),e),Math.round(Ge(Qt.r*255,0,255))*65536+Math.round(Ge(Qt.g*255,0,255))*256+Math.round(Ge(Qt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,i=Qt.g,s=Qt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=bt){et.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,i=Qt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Ha);const n=ia(Fi.h,Ha.h,t),i=ia(Fi.s,Ha.s,t),s=ia(Fi.l,Ha.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new be;be.NAMES=hp;let h0=0;class Tn extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=ar,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Cl,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==El&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Et extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wi=u0();function u0(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function f0(r){Math.abs(r)>65504&&Re("DataUtils.toHalfFloat(): Value out of range."),r=Ge(r,-65504,65504),wi.floatView[0]=r;const e=wi.uint32View[0],t=e>>23&511;return wi.baseTable[t]+((e&8388607)>>wi.shiftTable[t])}function d0(r){const e=r>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[e]+(r&1023)]+wi.exponentTable[e],wi.floatView[0]}class p0{static toHalfFloat(e){return f0(e)}static fromHalfFloat(e){return d0(e)}}const Ft=new A,Va=new ae;let m0=0;class St{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dh&&(e.usage=this.usage),e}}class up extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fp extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}}let g0=0;const Rn=new Ee,Nc=new pt,Is=new A,Mn=new dt,Lr=new dt,Gt=new A;class vt extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?fp:up)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(Mn.min,Lr.min),Mn.expandByPoint(Gt),Gt.addVectors(Mn.max,Lr.max),Mn.expandByPoint(Gt)):(Mn.expandByPoint(Lr.min),Mn.expandByPoint(Lr.max))}Mn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Gt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Gt.fromBufferAttribute(o,l),c&&(Is.fromBufferAttribute(e,l),Gt.add(Is)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new A,c[P]=new A;const l=new A,h=new A,u=new A,f=new ae,d=new ae,g=new ae,b=new A,m=new A;function p(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(b),o[S].add(b),o[M].add(b),c[P].add(m),c[S].add(m),c[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,S=x.length;P<S;++P){const M=x[P],C=M.start,I=M.count;for(let L=C,O=C+I;L<O;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const v=new A,_=new A,y=new A,w=new A;function T(P){y.fromBufferAttribute(i,P),w.copy(y);const S=o[P];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),_.crossVectors(w,S);const C=_.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,S=x.length;P<S;++P){const M=x[P],C=M.start,I=M.count;for(let L=C,O=C+I;L<O;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new A,s=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new St(f,h,u)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ju=new Ee,ts=new yr,Ga=new fn,$u=new A,Wa=new A,qa=new A,Xa=new A,Fc=new A,ja=new A,Zu=new A,Ya=new A;class ee extends pt{constructor(e=new vt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){ja.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Fc.fromBufferAttribute(u,e),a?ja.addScaledVector(Fc,h):ja.addScaledVector(Fc.sub(t),h))}t.add(ja)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(Ga.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ga,$u)===null||ts.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Ju.copy(s).invert(),ts.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,y=v;_<y;_+=3){const w=o.getX(_),T=o.getX(_+1),P=o.getX(_+2);i=Ka(this,p,e,n,l,h,u,w,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const x=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=Ka(this,a,e,n,l,h,u,x,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,y=v;_<y;_+=3){const w=_,T=_+1,P=_+2;i=Ka(this,p,e,n,l,h,u,w,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const x=m,v=m+1,_=m+2;i=Ka(this,a,e,n,l,h,u,x,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function x0(r,e,t,n,i,s,a,o){let c;if(e.side===sn?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Yn,o),c===null)return null;Ya.copy(o),Ya.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:r}}function Ka(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Wa),r.getVertexPosition(c,qa),r.getVertexPosition(l,Xa);const h=x0(r,e,t,n,Wa,qa,Xa,Zu);if(h){const u=new A;Wt.getBarycoord(Zu,Wa,qa,Xa,u),i&&(h.uv=Wt.getInterpolatedAttribute(i,o,c,l,u,new ae)),s&&(h.uv1=Wt.getInterpolatedAttribute(s,o,c,l,u,new ae)),a&&(h.normal=Wt.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new A,materialIndex:0};Wt.getNormal(Wa,qa,Xa,f.normal),h.face=f,h.barycoord=u}return h}class it extends vt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(b,m,p,x,v,_,y,w,T,P,S){const M=_/T,C=y/P,I=_/2,L=y/2,O=w/2,z=T+1,H=P+1;let $=0,Y=0;const N=new A;for(let G=0;G<H;G++){const J=G*C-L;for(let te=0;te<z;te++){const oe=te*M-I;N[b]=oe*x,N[m]=J*v,N[p]=O,l.push(N.x,N.y,N.z),N[b]=0,N[m]=0,N[p]=w>0?1:-1,h.push(N.x,N.y,N.z),u.push(te/T),u.push(1-G/P),$+=1}}for(let G=0;G<P;G++)for(let J=0;J<T;J++){const te=f+J+z*G,oe=f+J+z*(G+1),Te=f+(J+1)+z*(G+1),Me=f+(J+1)+z*G;c.push(te,oe,Me),c.push(oe,Te,Me),Y+=6}o.addGroup(d,Y,S),d+=Y,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(r){const e={};for(let t=0;t<r.length;t++){const n=mr(r[t]);for(const i in n)e[i]=n[i]}return e}function b0(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function dp(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const ms={clone:mr,merge:ln};var v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xt extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=b0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jh extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new A,Qu=new ae,ef=new ae;class Yt extends jh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ef),t.subVectors(ef,Qu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ds=-90,Ls=1;class pp extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(Ds,Ls,e,t);i.layers=this.layers,this.add(i);const s=new Yt(Ds,Ls,e,t);s.layers=this.layers,this.add(s);const a=new Yt(Ds,Ls,e,t);a.layers=this.layers,this.add(a);const o=new Yt(Ds,Ls,e,t);o.layers=this.layers,this.add(o);const c=new Yt(Ds,Ls,e,t);c.layers=this.layers,this.add(c);const l=new Yt(Ds,Ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class mp extends kt{constructor(e=[],t=fr,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gp extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new mp(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:qn});s.uniforms.tEquirect.value=t;const a=new ee(i,s),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Jt),new pp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class yt extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const y0={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Yh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new Yh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kh extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new A;class xa{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xs extends Tn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Us;const Ur=new A,Ns=new A,Fs=new A,Os=new ae,Nr=new ae,bp=new Ee,Ja=new A,Fr=new A,$a=new A,tf=new ae,kc=new ae,nf=new ae;class Mr extends pt{constructor(e=new xs){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xp(t,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new xa(n,3,0,!1)),Us.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=Us,this.material=e,this.center=new ae(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Za(Ja.set(-.5,-.5,0),Fs,a,Ns,i,s),Za(Fr.set(.5,-.5,0),Fs,a,Ns,i,s),Za($a.set(.5,.5,0),Fs,a,Ns,i,s),tf.set(0,0),kc.set(1,0),nf.set(1,1);let o=e.ray.intersectTriangle(Ja,Fr,$a,!1,Ur);if(o===null&&(Za(Fr.set(-.5,.5,0),Fs,a,Ns,i,s),kc.set(0,1),o=e.ray.intersectTriangle(Ja,$a,Fr,!1,Ur),o===null))return;const c=e.ray.origin.distanceTo(Ur);c<e.near||c>e.far||t.push({distance:c,point:Ur.clone(),uv:Wt.getInterpolation(Ur,Ja,Fr,$a,tf,kc,nf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Za(r,e,t,n,i,s){Os.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Nr.x=s*Os.x-i*Os.y,Nr.y=i*Os.x+s*Os.y):Nr.copy(Os),r.copy(e),r.x+=Nr.x,r.y+=Nr.y,r.applyMatrix4(bp)}const sf=new A,rf=new tt,af=new tt,M0=new A,of=new Ee,Qa=new A,Bc=new fn,cf=new Ee,zc=new yr;class S0 extends ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(i),e.ray.intersectsSphere(Bc)!==!1&&(cf.copy(i).invert(),zc.copy(e.ray).applyMatrix4(cf),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;rf.fromBufferAttribute(i.attributes.skinIndex,e),af.fromBufferAttribute(i.attributes.skinWeight,e),sf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=af.getComponent(s);if(a!==0){const o=rf.getComponent(s);of.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(M0.copy(sf).applyMatrix4(of),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class vp extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class cr extends kt{constructor(e=null,t=1,n=1,i,s,a,o,c,l=$t,h=$t,u,f){super(null,a,o,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lf=new Ee,w0=new Ee;class Jh{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:w0;lf.multiplyMatrices(o,t[s]),lf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Jh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new cr(t,e,e,hn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(Re("Skeleton: No bone found with UUID:",s),a=new vp),this.bones.push(a),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class ph extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new Ee,hf=new Ee,eo=[],uf=new dt,T0=new Ee,Or=new ee,kr=new fn;class Ko extends ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ph(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),uf.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(uf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),kr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ks),hf.multiplyMatrices(n,ks),Or.matrixWorld=hf,Or.raycast(e,eo);for(let a=0,o=eo.length;a<o;a++){const c=eo[a];c.instanceId=s,c.object=this,t.push(c)}eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(i*this.count),i,this.count,Bh,wn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hc=new A,A0=new A,E0=new Xe;class ai{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Hc.subVectors(n,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Hc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||E0.getNormalMatrix(e),i=this.coplanarPoint(Hc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new fn,C0=new ae(.5,.5),to=new A;class Sa{constructor(e=new ai,t=new ai,n=new ai,i=new ai,s=new ai,a=new ai){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],b=s[9],m=s[10],p=s[11],x=s[12],v=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-a,d-h,p-g,y-x).normalize(),i[1].setComponents(l+a,d+h,p+g,y+x).normalize(),i[2].setComponents(l+o,d+u,p+b,y+v).normalize(),i[3].setComponents(l-o,d-u,p-b,y-v).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,y-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,y-_).normalize(),t===Wn)i[5].setComponents(l+c,d+f,p+m,y+_).normalize();else if(t===jo)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const t=C0.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(to.x=i.normal.x>0?e.max.x:e.min.x,to.y=i.normal.y>0?e.max.y:e.min.y,to.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ei=new Ee,ti=new Sa;class $h{constructor(){this.coordinateSystem=Wn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){const i=t.cameras[n];if(ei.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ti.setFromProjectionMatrix(ei,i.coordinateSystem,i.reversedDepth),ti.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){const i=t.cameras[n];if(ei.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ti.setFromProjectionMatrix(ei,i.coordinateSystem,i.reversedDepth),ti.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){const i=t.cameras[n];if(ei.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ti.setFromProjectionMatrix(ei,i.coordinateSystem,i.reversedDepth),ti.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){const i=t.cameras[n];if(ei.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ti.setFromProjectionMatrix(ei,i.coordinateSystem,i.reversedDepth),ti.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){const i=t.cameras[n];if(ei.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ti.setFromProjectionMatrix(ei,i.coordinateSystem,i.reversedDepth),ti.containsPoint(e))return!0}return!1}clone(){return new $h}}function Vc(r,e){return r-e}function R0(r,e){return r.z-e.z}function P0(r,e){return e.z-r.z}class I0{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){const s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});const o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}}const xn=new Ee,D0=new be(1,1,1),ff=new Sa,L0=new $h,no=new dt,is=new fn,Br=new A,df=new A,U0=new A,Gc=new I0,en=new ee,io=[];function N0(r,e,t=0){const n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){const i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function ss(r,e){if(r.constructor!==e.constructor){const t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{const t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}class F0 extends ee{constructor(e,t,n=t*2,i){super(new vt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new cr(t,e,e,hn,wn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new cr(t,e,e,ic,Ji);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new cr(t,e,e,hn,wn);n.colorSpace=et.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const s in e.attributes){const a=e.getAttribute(s),{array:o,itemSize:c,normalized:l}=a,h=new o.constructor(n*c),u=new St(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){const s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new St(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,xn),this.getBoundingBoxAt(s,no).applyMatrix4(xn),e.union(no)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const s=t[n].geometryIndex;this.getMatrixAt(n,xn),this.getBoundingSphereAt(s,is).applyMatrix4(xn),e.union(is)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Vc),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const s=this._matricesTexture;xn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;const a=this._colorsTexture;return a&&(D0.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Vc),c=this._availableGeometryIds.shift(),s[c]=i):(c=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const u=t.getAttribute(h),f=n.getAttribute(h);N0(u,f,c);const d=u.itemSize;for(let g=u.count,b=l;g<b;g++){const m=c+g;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){const h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)s.setX(h+f,c+a.getX(f));for(let f=a.count,d=u;f<d;f++)s.setX(h+f,c);s.needsUpdate=!0,s.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){const c=i[a],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){const{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=s.index,g=d.array,b=e-u;for(let m=h;m<h+f;m++)g[m]=g[m]+b;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){const{vertexStart:h,reservedVertexCount:u}=l,f=s.attributes;for(const d in f){const g=f[d],{array:b,itemSize:m}=g;b.copyWithin(e*m,h*m,(h+u)*m),g.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){const s=new dt,a=n.index,o=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;a&&(h=a.getX(h)),s.expandByPoint(Br.fromBufferAttribute(o,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){const s=new fn;this.getBoundingBoxAt(e,no),no.getCenter(s.center);const a=n.index,o=n.attributes.position;let c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;a&&(u=a.getX(u)),Br.fromBufferAttribute(o,u),c=Math.max(c,s.center.distanceToSquared(Br))}s.radius=Math.sqrt(c),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Vc);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const i=new Int32Array(e),s=new Int32Array(e);ss(this._multiDrawCounts,i),ss(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;const a=this._indirectTexture,o=this._matricesTexture,c=this._colorsTexture;a.dispose(),this._initIndirectTexture(),ss(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),ss(o.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),ss(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new vt,this._initializeGeometry(s));const a=this.geometry;s.index&&ss(s.index.array,a.index.array);for(const o in s.attributes)ss(s.attributes[o].array,a.attributes[o].array)}raycast(e,t){const n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;en.material=this.material,en.geometry.index=a.index,en.geometry.attributes=a.attributes,en.geometry.boundingBox===null&&(en.geometry.boundingBox=new dt),en.geometry.boundingSphere===null&&(en.geometry.boundingSphere=new fn);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;const l=n[o].geometryIndex,h=i[l];en.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,en.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,en.geometry.boundingBox),this.getBoundingSphereAt(l,en.geometry.boundingSphere),en.raycast(e,io);for(let u=0,f=io.length;u<f;u++){const d=io[u];d.object=this,d.batchId=o,t.push(d)}io.length=0}en.material=null,en.geometry.index=null,en.geometry.attributes={},en.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data,b=n.isArrayCamera?L0:ff;f&&!n.isArrayCamera&&(xn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),ff.setFromProjectionMatrix(xn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){xn.copy(this.matrixWorld).invert(),Br.setFromMatrixPosition(n.matrixWorld).applyMatrix4(xn),df.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(xn);for(let v=0,_=c.length;v<_;v++)if(c[v].visible&&c[v].active){const y=c[v].geometryIndex;this.getMatrixAt(v,xn),this.getBoundingSphereAt(y,is).applyMatrix4(xn);let w=!1;if(f&&(w=!b.intersectsSphere(is,n)),!w){const T=u[y],P=U0.subVectors(is.center,Br).dot(df);Gc.push(T.start,T.count,P,v)}}const p=Gc.list,x=this.customSort;x===null?p.sort(s.transparent?P0:R0):x.call(this,p,n);for(let v=0,_=p.length;v<_;v++){const y=p[v];l[m]=y.start*o,h[m]=y.count,g[m]=y.index,m++}Gc.reset()}else for(let p=0,x=c.length;p<x;p++)if(c[p].visible&&c[p].active){const v=c[p].geometryIndex;let _=!1;if(f&&(this.getMatrixAt(p,xn),this.getBoundingSphereAt(v,is).applyMatrix4(xn),_=!b.intersectsSphere(is,n)),!_){const y=u[v];l[m]=y.start*o,h[m]=y.count,g[m]=p,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}}class Zh extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Jo=new A,$o=new A,pf=new Ee,zr=new yr,so=new fn,Wc=new A,mf=new A;class wa extends pt{constructor(e=new vt,t=new Zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Jo.fromBufferAttribute(t,i-1),$o.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jo.distanceTo($o);e.setAttribute("lineDistance",new st(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=s,e.ray.intersectsSphere(so)===!1)return;pf.copy(i).invert(),zr.copy(e.ray).applyMatrix4(pf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){const p=h.getX(b),x=h.getX(b+1),v=ro(this,e,zr,c,p,x,b);v&&t.push(v)}if(this.isLineLoop){const b=h.getX(g-1),m=h.getX(d),p=ro(this,e,zr,c,b,m,g-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){const p=ro(this,e,zr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=ro(this,e,zr,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ro(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(Jo.fromBufferAttribute(o,i),$o.fromBufferAttribute(o,s),t.distanceSqToSegment(Jo,$o,Wc,mf)>n)return;Wc.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Wc);if(!(l<e.near||l>e.far))return{distance:l,point:mf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const gf=new A,xf=new A;class sc extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)gf.fromBufferAttribute(t,i),xf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gf.distanceTo(xf);e.setAttribute("lineDistance",new st(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qh extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ta extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bf=new Ee,mh=new yr,ao=new fn,oo=new A;class Sr extends pt{constructor(e=new vt,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=s,e.ray.intersectsSphere(ao)===!1)return;bf.copy(i).invert(),mh.copy(e.ray).applyMatrix4(bf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,b=d;g<b;g++){const m=l.getX(g);oo.fromBufferAttribute(u,m),vf(oo,m,c,i,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)oo.fromBufferAttribute(u,g),vf(oo,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function vf(r,e,t,n,i,s,a){const o=mh.distanceSqToPoint(r);if(o<t){const c=new A;mh.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class an extends kt{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eu extends kt{constructor(e,t,n=Ji,i,s,a,o=$t,c=$t,l,h=ua,u=1){if(h!==ua&&h!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class _p extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zo extends vt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+s,b=i+1,m=new A,p=new A;for(let x=0;x<=g;x++){let v=0,_=0,y=0,w=0;if(x<=n){const S=x/n,M=S*Math.PI/2;_=-h-e*Math.cos(M),y=e*Math.sin(M),w=-e*Math.cos(M),v=S*u}else if(x<=n+s){const S=(x-n)/s;_=-h+S*t,y=e,w=0,v=u+S*f}else{const S=(x-n-s)/n,M=S*Math.PI/2;_=h+e*Math.sin(M),y=e*Math.cos(M),w=e*Math.sin(M),v=u+f+S*u}const T=Math.max(0,Math.min(1,v/d));let P=0;x===0?P=.5/i:x===g&&(P=-.5/i);for(let S=0;S<=i;S++){const M=S/i,C=M*Math.PI*2,I=Math.sin(C),L=Math.cos(C);p.x=-y*L,p.y=_,p.z=y*I,o.push(p.x,p.y,p.z),m.set(-y*L,w,y*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+P,T)}if(x>0){const S=(x-1)*b;for(let M=0;M<i;M++){const C=S+M,I=S+M+1,L=x*b+M,O=x*b+M+1;a.push(C,I,L),a.push(I,O,L)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class rc extends vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new A,h=new ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends vt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const b=[],m=n/2;let p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function x(){const _=new A,y=new A;let w=0;const T=(t-e)/n;for(let P=0;P<=s;P++){const S=[],M=P/s,C=M*(t-e)+e;for(let I=0;I<=i;I++){const L=I/i,O=L*c+o,z=Math.sin(O),H=Math.cos(O);y.x=C*z,y.y=-M*n+m,y.z=C*H,u.push(y.x,y.y,y.z),_.set(z,T,H).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-M),S.push(g++)}b.push(S)}for(let P=0;P<i;P++)for(let S=0;S<s;S++){const M=b[S][P],C=b[S+1][P],I=b[S+1][P+1],L=b[S][P+1];(e>0||S!==0)&&(h.push(M,C,L),w+=3),(t>0||S!==s-1)&&(h.push(C,I,L),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){const y=g,w=new ae,T=new A;let P=0;const S=_===!0?e:t,M=_===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const C=g;for(let I=0;I<=i;I++){const O=I/i*c+o,z=Math.cos(O),H=Math.sin(O);T.x=S*H,T.y=m*M,T.z=S*z,u.push(T.x,T.y,T.z),f.push(0,M,0),w.x=z*.5+.5,w.y=H*.5*M+.5,d.push(w.x,w.y),g++}for(let I=0;I<i;I++){const L=y+I,O=C+I;_===!0?h.push(O,O+1,L):h.push(O+1,O,L),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tu extends Ct{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new tu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new ae:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new A,i=[],s=[],a=[],o=new A,c=new Ee;for(let d=0;d<=e;d++){const g=d/e;i[d]=this.getTangentAt(g,new A)}s[0]=new A,a[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ge(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Ge(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class yp extends Ii{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class O0 extends yp{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function nu(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let f=(a-s)/l-(o-s)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const co=new A,qc=new nu,Xc=new nu,jc=new nu;class ac extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(co.subVectors(i[0],i[1]).add(i[0]),l=co);const u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(co.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),qc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,b,m),Xc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,b,m),jc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Xc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),jc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qc.calc(c),Xc.calc(c),jc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _f(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,c=r*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*r+t}function k0(r,e){const t=1-r;return t*t*e}function B0(r,e){return 2*(1-r)*r*e}function z0(r,e){return r*r*e}function sa(r,e,t,n){return k0(r,e)+B0(r,t)+z0(r,n)}function H0(r,e){const t=1-r;return t*t*t*e}function V0(r,e){const t=1-r;return 3*t*t*r*e}function G0(r,e){return 3*(1-r)*r*r*e}function W0(r,e){return r*r*r*e}function ra(r,e,t,n,i){return H0(r,e)+V0(r,t)+G0(r,n)+W0(r,i)}class q0 extends Ii{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ra(e,i.x,s.x,a.x,o.x),ra(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class X0 extends Ii{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ra(e,i.x,s.x,a.x,o.x),ra(e,i.y,s.y,a.y,o.y),ra(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class j0 extends Ii{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Y0 extends Ii{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K0 extends Ii{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(sa(e,i.x,s.x,a.x),sa(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mp extends Ii{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(sa(e,i.x,s.x,a.x),sa(e,i.y,s.y,a.y),sa(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J0 extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(_f(o,c.x,l.x,h.x,u.x),_f(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var $0=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:ac,CubicBezierCurve:q0,CubicBezierCurve3:X0,EllipseCurve:yp,LineCurve:j0,LineCurve3:Y0,QuadraticBezierCurve:K0,QuadraticBezierCurve3:Mp,SplineCurve:J0});class It extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){const x=p*f-a;for(let v=0;v<l;v++){const _=v*u-s;g.push(_,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const v=x+l*p,_=x+l*(p+1),y=x+1+l*(p+1),w=x+1+l*p;d.push(v,_,w),d.push(_,y,w)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.width,e.height,e.widthSegments,e.heightSegments)}}class iu extends vt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,d=new A,g=new ae;for(let b=0;b<=i;b++){for(let m=0;m<=n;m++){const p=s+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let b=0;b<i;b++){const m=b*(n+1);for(let p=0;p<n;p++){const x=p+m,v=x,_=x+n+1,y=x+n+2,w=x+1;o.push(v,_,w),o.push(_,y,w)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Aa extends vt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new A,f=new A,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const w=y/t;u.x=-e*Math.cos(i+w*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+w*s)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(w+_,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=h[p][x+1],_=h[p][x],y=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&d.push(v,_,w),(p!==n-1||c<Math.PI)&&d.push(_,y,w)}this.setIndex(d),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ba extends vt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const b=g/i*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const b=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,x=(i+1)*d+g;a.push(b,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xi extends vt{constructor(e=new Mp(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,c=new A,l=new ae;let h=new A;const u=[],f=[],d=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function b(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),x(),p()}function m(v){h=e.getPointAt(v/t,h);const _=a.normals[v],y=a.binormals[v];for(let w=0;w<=i;w++){const T=w/i*Math.PI*2,P=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+P*y.x,c.y=S*_.y+P*y.y,c.z=S*_.z+P*y.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){const y=(i+1)*(v-1)+(_-1),w=(i+1)*v+(_-1),T=(i+1)*v+_,P=(i+1)*(v-1)+_;g.push(y,w,P),g.push(w,T,P)}}function x(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)l.x=v/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xi(new $0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Z0 extends Tn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Q0 extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ve extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $n extends Ve{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class eg extends Tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sp extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tg extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function lo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ng(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ig(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yf(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function wp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class Ea{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class sg extends Ea{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:s=e,o=2*t-n;break;case Uu:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:a=e,c=2*n-t;break;case Uu:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let y=0;y!==o;++y)s[y]=p*a[h+y]+x*a[l+y]+v*a[c+y]+_*a[u+y];return s}}class rg extends Ea{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}}class ag extends Ea{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Zn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ag(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&ng(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gc,s=e.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=pa;class wr extends Zn{constructor(e,t,n){super(e,t,n)}}wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=da;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;class Tp extends Zn{constructor(e,t,n,i){super(e,t,n,i)}}Tp.prototype.ValueTypeName="color";class gr extends Zn{constructor(e,t,n,i){super(e,t,n,i)}}gr.prototype.ValueTypeName="number";class og extends Ea{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Pi.slerpFlat(s,0,a,l-o,a,l,c);return s}}class xr extends Zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new og(this.times,this.values,this.getValueSize(),e)}}xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Tr extends Zn{constructor(e,t,n){super(e,t,n)}}Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=da;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends Zn{constructor(e,t,n,i){super(e,t,n,i)}}br.prototype.ValueTypeName="vector";class cg{constructor(e="",t=-1,n=[],i=Mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(hg(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const h=ig(c);c=yf(c,1,h),l=yf(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new gr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Re("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Je("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,b){if(d.length!==0){const m=[],p=[];wp(d,m,p,g),m.length!==0&&b.push(new u(f,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(const b in d){const m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){const v=f[g];m.push(v.time),p.push(v.morphTarget===b?1:0)}i.push(new gr(".morphTargetInfluence["+b+"]",m,p))}c=d.length*a}else{const d=".bones["+t[u].name+"]";n(br,d+".position",f,"pos",i),n(xr,d+".quaternion",f,"rot",i),n(br,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function lg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gr;case"vector":case"vector2":case"vector3":case"vector4":return br;case"color":return Tp;case"quaternion":return xr;case"bool":case"boolean":return wr;case"string":return Tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function hg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=lg(r.type);if(r.times===void 0){const t=[],n=[];wp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Ai={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class ug{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fg=new ug;class Ar{constructor(e){this.manager=e!==void 0?e:fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";const bi={};class dg extends Error{constructor(e,t){super(e),this.response=t}}class Ap extends Ar{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ai.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:i});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=bi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let b=0;const m=new ReadableStream({start(p){x();function x(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{b+=_.byteLength;const y=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let w=0,T=h.length;w<T;w++){const P=h[w];P.onProgress&&P.onProgress(y)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new dg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ai.add(`file:${e}`,l);const h=bi[e];delete bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=bi[e];if(h===void 0)throw this.manager.itemError(e),l;delete bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Bs=new WeakMap;class pg extends Ar{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Bs.get(a);u===void 0&&(u=[],Bs.set(a,u)),u.push({onLoad:t,onError:i})}return a}const o=ma("img");function c(){h(),t&&t(this);const u=Bs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Bs.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Ai.remove(`image:${e}`);const f=Bs.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Bs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class mg extends Ar{constructor(e){super(e)}load(e,t,n,i){const s=new kt,a=new pg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Ca extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gg extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yc=new Ee,Mf=new A,Sf=new A;class su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xg extends su{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=pr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class aa extends Ca{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new xg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const wf=new Ee,Hr=new A,Kc=new A;class bg extends su{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hr),Kc.copy(n.position),Kc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kc),n.updateMatrixWorld(),i.makeTranslation(-Hr.x,-Hr.y,-Hr.z),wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf,n.coordinateSystem,n.reversedDepth)}}class sr extends Ca{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class oc extends jh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vg extends su{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ep extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new vg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _g extends Ca{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class oa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Jc=new WeakMap;class yg extends Ar{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(Jc.has(a)===!0)i&&i(Jc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Jc.set(c,l),Ai.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Mg extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Cp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ru="\\[\\]\\.:\\/",Sg=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",wg="[^"+ru.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",au),Ag=/(WCOD+)?/.source.replace("WCOD",wg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Rg=new RegExp("^"+Tg+Ag+Eg+Cg+"$"),Pg=["material","materials","bones","map"];class Ig{constructor(e,t,n){const i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ct{constructor(e,t,n){this.path=t,this.parsedPath=n||ct.parseTrackName(t),this.node=ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ct.Composite(e,t,n):new ct(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){const t=Rg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Pg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ct.Composite=Ig;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Tf=new Ee;class ou{constructor(e,t,n=0,i=1/0){this.ray=new yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Xh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(Af),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)gh(e[i],this,n,t);return n.sort(Af),n}}function Af(r,e){return r.distance-e.distance}function gh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)gh(s[a],e,t,!0)}}const Ef=new A,ho=new A,zs=new A,Hs=new A,$c=new A,Dg=new A,Lg=new A;class Ci{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ef.subVectors(e,this.start),ho.subVectors(this.end,this.start);const n=ho.dot(ho);let s=ho.dot(Ef)/n;return t&&(s=Ge(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Dg,n=Lg){const i=10000000000000001e-32;let s,a;const o=this.start,c=e.start,l=this.end,h=e.end;zs.subVectors(l,o),Hs.subVectors(h,c),$c.subVectors(o,c);const u=zs.dot(zs),f=Hs.dot(Hs),d=Hs.dot($c);if(u<=i&&f<=i)return t.copy(o),n.copy(c),t.sub(n),t.dot(t);if(u<=i)s=0,a=d/f,a=Ge(a,0,1);else{const g=zs.dot($c);if(f<=i)a=0,s=Ge(-g/u,0,1);else{const b=zs.dot(Hs),m=u*f-b*b;m!==0?s=Ge((b*d-g*f)/m,0,1):s=0,a=(b*s+d)/f,a<0?(a=0,s=Ge(-g/u,0,1)):a>1&&(a=1,s=Ge((b-g)/u,0,1))}}return t.copy(o).add(zs.multiplyScalar(s)),n.copy(c).add(Hs.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Cf(r,e,t,n){const i=Ug(n);switch(t){case ip:return r*e;case Bh:return r*e/i.components*i.byteLength;case ic:return r*e/i.components*i.byteLength;case zh:return r*e*2/i.components*i.byteLength;case Hh:return r*e*2/i.components*i.byteLength;case sp:return r*e*3/i.components*i.byteLength;case hn:return r*e*4/i.components*i.byteLength;case Vh:return r*e*4/i.components*i.byteLength;case Oo:case ko:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bl:case Hl:return Math.max(r,16)*Math.max(e,8)/4;case kl:case zl:return Math.max(r,8)*Math.max(e,8)/2;case Vl:case Gl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case sh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case rh:case ah:case oh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ch:case lh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case hh:case uh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(r){switch(r){case Kn:case Qd:return{byteLength:1,components:1};case la:case ep:case un:return{byteLength:2,components:1};case Oh:case kh:return{byteLength:2,components:4};case Ji:case Fh:case wn:return{byteLength:4,components:1};case tp:case np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ma}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ma);function Rp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Ng(r){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const b=u[d];r.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,ax=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ox=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ex=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Cx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ux=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sb=`#ifdef USE_NORMALMAP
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
#endif`,rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,_b=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mb=`#ifdef USE_SKINNING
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
#endif`,Sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fb=`uniform sampler2D t2D;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`#include <common>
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
}`,Vb=`#if DEPTH_PACKING == 3200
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
}`,Gb=`#define DISTANCE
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
}`,Wb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`uniform float scale;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,Kb=`#include <common>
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
}`,Jb=`uniform vec3 diffuse;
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
}`,$b=`#define LAMBERT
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
}`,Zb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qb=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,nv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rv=`#define STANDARD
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
}`,av=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ov=`#define TOON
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
}`,cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,fv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Fg,alphahash_pars_fragment:Og,alphamap_fragment:kg,alphamap_pars_fragment:Bg,alphatest_fragment:zg,alphatest_pars_fragment:Hg,aomap_fragment:Vg,aomap_pars_fragment:Gg,batching_pars_vertex:Wg,batching_vertex:qg,begin_vertex:Xg,beginnormal_vertex:jg,bsdfs:Yg,iridescence_fragment:Kg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,cube_uv_reflection_fragment:ax,defaultnormal_vertex:ox,displacementmap_pars_vertex:cx,displacementmap_vertex:lx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:fx,colorspace_pars_fragment:dx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Cx,envmap_vertex:bx,fog_vertex:vx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:wx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Ex,lights_toon_fragment:Rx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Dx,lights_physical_fragment:Lx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Nx,lights_fragment_maps:Fx,lights_fragment_end:Ox,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Hx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Wx,map_particle_pars_fragment:qx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:jx,morphinstance_vertex:Yx,morphcolor_vertex:Kx,morphnormal_vertex:Jx,morphtarget_pars_vertex:$x,morphtarget_vertex:Zx,normal_fragment_begin:Qx,normal_fragment_maps:eb,normal_pars_fragment:tb,normal_pars_vertex:nb,normal_vertex:ib,normalmap_pars_fragment:sb,clearcoat_normal_fragment_begin:rb,clearcoat_normal_fragment_maps:ab,clearcoat_pars_fragment:ob,iridescence_pars_fragment:cb,opaque_fragment:lb,packing:hb,premultiplied_alpha_fragment:ub,project_vertex:fb,dithering_fragment:db,dithering_pars_fragment:pb,roughnessmap_fragment:mb,roughnessmap_pars_fragment:gb,shadowmap_pars_fragment:xb,shadowmap_pars_vertex:bb,shadowmap_vertex:vb,shadowmask_pars_fragment:_b,skinbase_vertex:yb,skinning_pars_vertex:Mb,skinning_vertex:Sb,skinnormal_vertex:wb,specularmap_fragment:Tb,specularmap_pars_fragment:Ab,tonemapping_fragment:Eb,tonemapping_pars_fragment:Cb,transmission_fragment:Rb,transmission_pars_fragment:Pb,uv_pars_fragment:Ib,uv_pars_vertex:Db,uv_vertex:Lb,worldpos_vertex:Ub,background_vert:Nb,background_frag:Fb,backgroundCube_vert:Ob,backgroundCube_frag:kb,cube_vert:Bb,cube_frag:zb,depth_vert:Hb,depth_frag:Vb,distanceRGBA_vert:Gb,distanceRGBA_frag:Wb,equirect_vert:qb,equirect_frag:Xb,linedashed_vert:jb,linedashed_frag:Yb,meshbasic_vert:Kb,meshbasic_frag:Jb,meshlambert_vert:$b,meshlambert_frag:Zb,meshmatcap_vert:Qb,meshmatcap_frag:ev,meshnormal_vert:tv,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:av,meshtoon_vert:ov,meshtoon_frag:cv,points_vert:lv,points_frag:hv,shadow_vert:uv,shadow_frag:fv,sprite_vert:dv,sprite_frag:pv},de={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},oi={basic:{uniforms:ln([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new be(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new be(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([de.points,de.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([de.common,de.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([de.sprite,de.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:ln([de.common,de.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:ln([de.lights,de.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const uo={r:0,b:0,g:0},rs=new Nn,mv=new Ee;function gv(r,e,t,n,i,s,a){const o=new be(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function b(v){let _=!1;const y=g(v);y===null?p(o,c):y&&y.isColor&&(p(y,1),_=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===nc)?(h===void 0&&(h=new ee(new it(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:mr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(_.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(rs)),h.material.toneMapped=et.getTransfer(y.colorSpace)!==at,(u!==y||f!==y.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ee(new It(2,2),new xt({name:"BackgroundMaterial",uniforms:mr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(uo,dp(r)),n.buffers.color.setClear(uo.r,uo.g,uo.b,_,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:b,addToRenderList:m,dispose:x}}function xv(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(M,C,I,L,O){let z=!1;const H=u(L,I,C);s!==H&&(s=H,l(s.object)),z=d(M,L,I,O),z&&g(M,L,I,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(M,C,I,L),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,C,I){const L=I.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let z=O[C.id];z===void 0&&(z={},O[C.id]=z);let H=z[L];return H===void 0&&(H=f(c()),z[L]=H),H}function f(M){const C=[],I=[],L=[];for(let O=0;O<t;O++)C[O]=0,I[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,C,I,L){const O=s.attributes,z=C.attributes;let H=0;const $=I.getAttributes();for(const Y in $)if($[Y].location>=0){const G=O[Y];let J=z[Y];if(J===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),G===void 0||G.attribute!==J||J&&G.data!==J.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function g(M,C,I,L){const O={},z=C.attributes;let H=0;const $=I.getAttributes();for(const Y in $)if($[Y].location>=0){let G=z[Y];G===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));const J={};J.attribute=G,G&&G.data&&(J.data=G.data),O[Y]=J,H++}s.attributes=O,s.attributesNum=H,s.index=L}function b(){const M=s.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const I=s.newAttributes,L=s.enabledAttributes,O=s.attributeDivisors;I[M]=1,L[M]===0&&(r.enableVertexAttribArray(M),L[M]=1),O[M]!==C&&(r.vertexAttribDivisor(M,C),O[M]=C)}function x(){const M=s.newAttributes,C=s.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==M[I]&&(r.disableVertexAttribArray(I),C[I]=0)}function v(M,C,I,L,O,z,H){H===!0?r.vertexAttribIPointer(M,C,I,O,z):r.vertexAttribPointer(M,C,I,L,O,z)}function _(M,C,I,L){b();const O=L.attributes,z=I.getAttributes(),H=C.defaultAttributeValues;for(const $ in z){const Y=z[$];if(Y.location>=0){let N=O[$];if(N===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){const G=N.normalized,J=N.itemSize,te=e.get(N);if(te===void 0)continue;const oe=te.buffer,Te=te.type,Me=te.bytesPerElement,X=Te===r.INT||Te===r.UNSIGNED_INT||N.gpuType===Fh;if(N.isInterleavedBufferAttribute){const j=N.data,se=j.stride,xe=N.offset;if(j.isInstancedInterleavedBuffer){for(let le=0;le<Y.locationSize;le++)p(Y.location+le,j.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let le=0;le<Y.locationSize;le++)m(Y.location+le);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let le=0;le<Y.locationSize;le++)v(Y.location+le,J/Y.locationSize,Te,G,se*Me,(xe+J/Y.locationSize*le)*Me,X)}else{if(N.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)p(Y.location+j,N.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let j=0;j<Y.locationSize;j++)m(Y.location+j);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let j=0;j<Y.locationSize;j++)v(Y.location+j,J/Y.locationSize,Te,G,J*Me,J/Y.locationSize*j*Me,X)}}else if(H!==void 0){const G=H[$];if(G!==void 0)switch(G.length){case 2:r.vertexAttrib2fv(Y.location,G);break;case 3:r.vertexAttrib3fv(Y.location,G);break;case 4:r.vertexAttrib4fv(Y.location,G);break;default:r.vertexAttrib1fv(Y.location,G)}}}}x()}function y(){P();for(const M in n){const C=n[M];for(const I in C){const L=C[I];for(const O in L)h(L[O].object),delete L[O];delete C[I]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const I in C){const L=C[I];for(const O in L)h(L[O].object),delete L[O];delete C[I]}delete n[M.id]}function T(M){for(const C in n){const I=n[C];if(I[M.id]===void 0)continue;const L=I[M.id];for(const O in L)h(L[O].object),delete L[O];delete I[M.id]}}function P(){S(),a=!0,s!==i&&(s=i,l(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function bv(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*f[b];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function vv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==hn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Kn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!P)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Re("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:y,maxSamples:w}}function _v(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new ai,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const x=s?0:n,v=x*4;let _=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let y=0;y!==v;++y)_[y]=t[y];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const b=u!==null?u.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==b;++v,_+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function yv(r){let e=new WeakMap;function t(a,o){return o===Fl?a.mapping=fr:o===Ol&&(a.mapping=dr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fl||o===Ol)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new gp(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ji=4,Rf=[.125,.215,.35,.446,.526,.582],fs=20,Mv=256,Vr=new oc,Pf=new be;let Zc=null,Qc=0,el=0,tl=!1;const Sv=new A;class xh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Sv}=s;Zc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Qc,el),this._renderer.xr.enabled=tl,e.scissorTest=!1,Vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:un,format:hn,colorSpace:dn,depthBuffer:!1},i=If(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wv(s)),this._blurMaterial=Av(s,e,t),this._ggxMaterial=Tv(s,e,t)}return i}_compileMaterial(e){const t=new ee(new vt,e);this._renderer.compile(t,Vr)}_sceneToCubeUV(e,t,n,i,s){const c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Pf),u.toneMapping=Ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ee(new it,new Et({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,m=b.material;let p=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Pf),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));const y=this._cubeSize;Vs(i,_*y,v>2?y:0,y,y),u.setRenderTarget(i),p&&u.render(b,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===fr||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());const s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Vs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Vr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:g}=this,b=this._sizeLods[n],m=3*b*(n>g-ji?n-g+ji:0),p=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,Vs(s,m,p,3*b,2*b),i.setRenderTarget(s),i.render(o,Vr),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,Vs(e,m,p,3*b,2*b),i.setRenderTarget(e),i.render(o,Vr)}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=l;const f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fs-1),b=s/g,m=isFinite(s)?1+Math.floor(h*b):fs;m>fs&&Re(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);const p=[];let x=0;for(let T=0;T<fs;++T){const P=T/b,S=Math.exp(-P*P/2);p.push(S),T===0?x+=S:T<m&&(x+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[i],y=3*_*(i>v-ji?i-v+ji:0),w=4*(this._cubeSize-_);Vs(t,y,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Vr)}}function wv(r){const e=[],t=[],n=[];let i=r;const s=r-ji+1+Rf.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>r-ji?c=Rf[a-r+ji-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,b=3,m=2,p=1,x=new Float32Array(b*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,P=w>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(S,b*g*w),v.set(f,m*g*w);const M=[w,w,w,w,w,w];_.set(M,p*g*w)}const y=new vt;y.setAttribute("position",new St(x,b)),y.setAttribute("uv",new St(v,m)),y.setAttribute("faceIndex",new St(_,p)),n.push(new ee(y,null)),i>ji&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function If(r,e,t){const n=new rn(r,e,t);return n.texture.mapping=nc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Tv(r,e,t){return new xt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Mv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Av(r,e,t){const n=new Float32Array(fs),i=new A(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Df(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Lf(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function cc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ev(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Fl||c===Ol,h=c===fr||c===dr;if(l||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new xh(r)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new xh(r)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Cv(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ga("WebGLRenderer: "+n+" extension not supported."),i}}}function Rv(r,e,t,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],r.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let b=0;if(d!==null){const x=d.array;b=d.version;for(let v=0,_=x.length;v<_;v+=3){const y=x[v+0],w=x[v+1],T=x[v+2];f.push(y,w,w,T,T,y)}}else if(g!==void 0){const x=g.array;b=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const y=v+0,w=v+1,T=v+2;f.push(y,w,w,T,T,y)}}else return;const m=new(cp(f)?fp:up)(f,1);m.version=b;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Pv(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,b,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*b[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Iv(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Dv(r,e,t){const n=new WeakMap,i=new tt;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),b===!0&&(_=2),m===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*w*4*u),P=new lp(T,y,w,u);P.type=wn,P.needsUpdate=!0;const S=_*4;for(let C=0;C<u;C++){const I=p[C],L=x[C],O=v[C],z=y*w*4*C;for(let H=0;H<I.count;H++){const $=H*S;g===!0&&(i.fromBufferAttribute(I,H),T[z+$+0]=i.x,T[z+$+1]=i.y,T[z+$+2]=i.z,T[z+$+3]=0),b===!0&&(i.fromBufferAttribute(L,H),T[z+$+4]=i.x,T[z+$+5]=i.y,T[z+$+6]=i.z,T[z+$+7]=0),m===!0&&(i.fromBufferAttribute(O,H),T[z+$+8]=i.x,T[z+$+9]=i.y,T[z+$+10]=i.z,T[z+$+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new ae(y,w)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const b=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",b),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Lv(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Pp=new kt,Uf=new eu(1,1),Ip=new lp,Dp=new n0,Lp=new mp,Nf=[],Ff=[],Of=new Float32Array(16),kf=new Float32Array(9),Bf=new Float32Array(4);function Er(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Nf[i];if(s===void 0&&(s=new Float32Array(i),Nf[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ht(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Vt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function lc(r,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Uv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Nv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;r.uniform2fv(this.addr,e),Vt(t,e)}}function Fv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;r.uniform3fv(this.addr,e),Vt(t,e)}}function Ov(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;r.uniform4fv(this.addr,e),Vt(t,e)}}function kv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Bf.set(n),r.uniformMatrix2fv(this.addr,!1,Bf),Vt(t,n)}}function Bv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;kf.set(n),r.uniformMatrix3fv(this.addr,!1,kf),Vt(t,n)}}function zv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Of.set(n),r.uniformMatrix4fv(this.addr,!1,Of),Vt(t,n)}}function Hv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Vv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;r.uniform2iv(this.addr,e),Vt(t,e)}}function Gv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;r.uniform3iv(this.addr,e),Vt(t,e)}}function Wv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;r.uniform4iv(this.addr,e),Vt(t,e)}}function qv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Xv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;r.uniform2uiv(this.addr,e),Vt(t,e)}}function jv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;r.uniform3uiv(this.addr,e),Vt(t,e)}}function Yv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;r.uniform4uiv(this.addr,e),Vt(t,e)}}function Kv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Uf.compareFunction=op,s=Uf):s=Pp,t.setTexture2D(e||s,i)}function Jv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Dp,i)}function $v(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Lp,i)}function Zv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ip,i)}function Qv(r){switch(r){case 5126:return Uv;case 35664:return Nv;case 35665:return Fv;case 35666:return Ov;case 35674:return kv;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return qv;case 36294:return Xv;case 36295:return jv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Zv}}function e_(r,e){r.uniform1fv(this.addr,e)}function t_(r,e){const t=Er(e,this.size,2);r.uniform2fv(this.addr,t)}function n_(r,e){const t=Er(e,this.size,3);r.uniform3fv(this.addr,t)}function i_(r,e){const t=Er(e,this.size,4);r.uniform4fv(this.addr,t)}function s_(r,e){const t=Er(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function r_(r,e){const t=Er(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function a_(r,e){const t=Er(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function o_(r,e){r.uniform1iv(this.addr,e)}function c_(r,e){r.uniform2iv(this.addr,e)}function l_(r,e){r.uniform3iv(this.addr,e)}function h_(r,e){r.uniform4iv(this.addr,e)}function u_(r,e){r.uniform1uiv(this.addr,e)}function f_(r,e){r.uniform2uiv(this.addr,e)}function d_(r,e){r.uniform3uiv(this.addr,e)}function p_(r,e){r.uniform4uiv(this.addr,e)}function m_(r,e,t){const n=this.cache,i=e.length,s=lc(t,i);Ht(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Pp,s[a])}function g_(r,e,t){const n=this.cache,i=e.length,s=lc(t,i);Ht(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Dp,s[a])}function x_(r,e,t){const n=this.cache,i=e.length,s=lc(t,i);Ht(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Lp,s[a])}function b_(r,e,t){const n=this.cache,i=e.length,s=lc(t,i);Ht(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ip,s[a])}function v_(r){switch(r){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return b_}}class __{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}}class y_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}}class M_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const nl=/(\w+)(\])?(\[|\.)?/g;function zf(r,e){r.seq.push(e),r.map[e.id]=e}function S_(r,e,t){const n=r.name,i=n.length;for(nl.lastIndex=0;;){const s=nl.exec(n),a=nl.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){zf(t,l===void 0?new __(o,r,e):new y_(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new M_(o),zf(t,u)),t=u}}}class Ho{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);S_(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Hf(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const w_=37297;let T_=0;function A_(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Vf=new Xe;function E_(r){et._getMatrix(Vf,et.workingColorSpace,r);const e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(r)){case Xo:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Gf(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+A_(r.getShaderSource(e),o)}else return s}function C_(r,e){const t=E_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R_(r,e){let t;switch(e){case qd:t="Linear";break;case Xd:t="Reinhard";break;case jd:t="Cineon";break;case Nh:t="ACESFilmic";break;case Kd:t="AgX";break;case Jd:t="Neutral";break;case Yd:t="Custom";break;default:Re("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fo=new A;function P_(){et.getLuminanceCoefficients(fo);const r=fo.x.toFixed(4),e=fo.y.toFixed(4),t=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function D_(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L_(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ta(r){return r!==""}function Wf(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(r){return r.replace(U_,F_)}const N_=new Map;function F_(r,e){let t=Ke[e];if(t===void 0){const n=N_.get(e);if(n!==void 0)t=Ke[n],Re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bh(t)}const O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(r){return r.replace(O_,k_)}function k_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function B_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Wd?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function z_(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H_(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function V_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case vm:e="ENVMAP_BLENDING_MIX";break;case _m:e="ENVMAP_BLENDING_ADD";break}return e}function G_(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W_(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=B_(t),l=z_(t),h=H_(t),u=V_(t),f=G_(t),d=I_(t),g=D_(s),b=i.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ki?R_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,C_("linearToOutputTexel",t.outputColorSpace),P_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=bh(a),a=Wf(a,t),a=qf(a,t),o=bh(o),o=Wf(o,t),o=qf(o,t),a=Xf(a),o=Xf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+a,_=x+p+o,y=Hf(i,i.VERTEX_SHADER,v),w=Hf(i,i.FRAGMENT_SHADER,_);i.attachShader(b,y),i.attachShader(b,w),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function T(C){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(b)||"",L=i.getShaderInfoLog(y)||"",O=i.getShaderInfoLog(w)||"",z=I.trim(),H=L.trim(),$=O.trim();let Y=!0,N=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,y,w);else{const G=Gf(i,y,"vertex"),J=Gf(i,w,"fragment");Je("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+G+`
`+J)}else z!==""?Re("WebGLProgram: Program Info Log:",z):(H===""||$==="")&&(N=!1);N&&(C.diagnostics={runnable:Y,programLog:z,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}i.deleteShader(y),i.deleteShader(w),P=new Ho(i,b),S=L_(i,b)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(b,w_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=y,this.fragmentShader=w,this}let q_=0;class X_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new j_(e),t.set(e,n)),n}}class j_{constructor(e){this.id=q_++,this.code=e,this.usedTimes=0}}function Y_(r,e,t,n,i,s,a){const o=new Xh,c=new X_,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,I,L){const O=I.fog,z=L.geometry,H=S.isMeshStandardMaterial?I.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),Y=$&&$.mapping===nc?$.image.height:null,N=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&Re("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,J=G!==void 0?G.length:0;let te=0;z.morphAttributes.position!==void 0&&(te=1),z.morphAttributes.normal!==void 0&&(te=2),z.morphAttributes.color!==void 0&&(te=3);let oe,Te,Me,X;if(N){const ht=oi[N];oe=ht.vertexShader,Te=ht.fragmentShader}else oe=S.vertexShader,Te=S.fragmentShader,c.update(S),Me=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);const j=r.getRenderTarget(),se=r.state.buffers.depth.getReversed(),xe=L.isInstancedMesh===!0,le=L.isBatchedMesh===!0,pe=!!S.map,Ie=!!S.matcap,De=!!$,je=!!S.aoMap,U=!!S.lightMap,$e=!!S.bumpMap,Ye=!!S.normalMap,_t=!!S.displacementMap,Ae=!!S.emissiveMap,wt=!!S.metalnessMap,Ue=!!S.roughnessMap,qe=S.anisotropy>0,D=S.clearcoat>0,E=S.dispersion>0,V=S.iridescence>0,Z=S.sheen>0,ne=S.transmission>0,K=qe&&!!S.anisotropyMap,Pe=D&&!!S.clearcoatMap,me=D&&!!S.clearcoatNormalMap,Ne=D&&!!S.clearcoatRoughnessMap,Ce=V&&!!S.iridescenceMap,ie=V&&!!S.iridescenceThicknessMap,he=Z&&!!S.sheenColorMap,Be=Z&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,_e=!!S.specularColorMap,He=!!S.specularIntensityMap,F=ne&&!!S.transmissionMap,ge=ne&&!!S.thicknessMap,ue=!!S.gradientMap,fe=!!S.alphaMap,re=S.alphaTest>0,Q=!!S.alphaHash,Se=!!S.extensions;let We=Ki;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(We=r.toneMapping);const Mt={shaderID:N,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:Te,defines:S.defines,customVertexShaderID:Me,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:le,batchingColor:le&&L._colorsTexture!==null,instancing:xe,instancingColor:xe&&L.instanceColor!==null,instancingMorph:xe&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?r.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dn,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:Ie,envMap:De,envMapMode:De&&$.mapping,envMapCubeUVHeight:Y,aoMap:je,lightMap:U,bumpMap:$e,normalMap:Ye,displacementMap:f&&_t,emissiveMap:Ae,normalMapObjectSpace:Ye&&S.normalMapType===Tm,normalMapTangentSpace:Ye&&S.normalMapType===Gh,metalnessMap:wt,roughnessMap:Ue,anisotropy:qe,anisotropyMap:K,clearcoat:D,clearcoatMap:Pe,clearcoatNormalMap:me,clearcoatRoughnessMap:Ne,dispersion:E,iridescence:V,iridescenceMap:Ce,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:he,sheenRoughnessMap:Be,specularMap:Oe,specularColorMap:_e,specularIntensityMap:He,transmission:ne,transmissionMap:F,thicknessMap:ge,gradientMap:ue,opaque:S.transparent===!1&&S.blending===ar&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:re,alphaHash:Q,combine:S.combine,mapUv:pe&&b(S.map.channel),aoMapUv:je&&b(S.aoMap.channel),lightMapUv:U&&b(S.lightMap.channel),bumpMapUv:$e&&b(S.bumpMap.channel),normalMapUv:Ye&&b(S.normalMap.channel),displacementMapUv:_t&&b(S.displacementMap.channel),emissiveMapUv:Ae&&b(S.emissiveMap.channel),metalnessMapUv:wt&&b(S.metalnessMap.channel),roughnessMapUv:Ue&&b(S.roughnessMap.channel),anisotropyMapUv:K&&b(S.anisotropyMap.channel),clearcoatMapUv:Pe&&b(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&b(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&b(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&b(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&b(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&b(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&b(S.sheenRoughnessMap.channel),specularMapUv:Oe&&b(S.specularMap.channel),specularColorMapUv:_e&&b(S.specularColorMap.channel),specularIntensityMapUv:He&&b(S.specularIntensityMap.channel),transmissionMapUv:F&&b(S.transmissionMap.channel),thicknessMapUv:ge&&b(S.thicknessMap.channel),alphaMapUv:fe&&b(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ye||qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(pe||fe),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:We,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:Ae&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kt,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&S.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(M,S),v(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const M=g[S.type];let C;if(M){const I=oi[M];C=ms.clone(I.uniforms)}else C=S.uniforms;return C}function y(S,M){let C;for(let I=0,L=h.length;I<L;I++){const O=h[I];if(O.cacheKey===M){C=O,++C.usedTimes;break}}return C===void 0&&(C=new W_(r,M,S,s),h.push(C)),C}function w(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:y,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:P}}function K_(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function J_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Kf(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,g,b,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,f,d,g,b,m){const p=a(u,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,b,m){const p=a(u,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||J_),n.length>1&&n.sort(f||Yf),i.length>1&&i.sort(f||Yf)}function h(){for(let u=e,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function $_(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Kf,r.set(n,[a])):i>=s.length?(a=new Kf,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Z_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new be};break;case"SpotLight":t={position:new A,direction:new A,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new A,halfWidth:new A,halfHeight:new A};break}return r[e.id]=t,t}}}function Q_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let ey=0;function ty(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ny(r){const e=new Z_,t=Q_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const i=new A,s=new Ee,a=new Ee;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,v=0,_=0,y=0,w=0,T=0;l.sort(ty);for(let S=0,M=l.length;S<M;S++){const C=l[S],I=C.color,L=C.intensity,O=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,u+=I.g*L,f+=I.b*L;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],L);T++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,Y=t.get(C);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=H,d++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(I).multiplyScalar(L),H.distance=O,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[b]=H;const $=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,$.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[b]=$.matrix,C.castShadow){const Y=t.get(C);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.spotShadow[b]=Y,n.spotShadowMap[b]=z,_++}b++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(I).multiplyScalar(L),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const $=C.shadow,Y=t.get(C);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=H,g++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(L),H.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=H,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==y||P.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=d,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=y,P.numLightProbes=T,n.version=ey++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function Jf(r){const e=new ny(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function iy(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new Jf(r),e.set(i,[o])):s>=a.length?(o=new Jf(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ay(r,e,t){let n=new Sa;const i=new ae,s=new ae,a=new tt,o=new Sp({depthPacking:ap}),c=new tg,l={},h=t.maxTextureSize,u={[Yn]:sn,[sn]:Yn,[Kt]:Kt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new vt;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let p=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(qn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=p!==_i&&this.type===_i,O=p===_i&&this.type!==_i;for(let z=0,H=w.length;z<H;z++){const $=w[z],Y=$.shadow;if(Y===void 0){Re("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const N=Y.getFrameExtents();if(i.multiply(N),s.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/N.x),i.x=s.x*N.x,Y.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/N.y),i.y=s.y*N.y,Y.mapSize.y=s.y)),Y.map===null||L===!0||O===!0){const J=this.type!==_i?{minFilter:$t,magFilter:$t}:{};Y.map!==null&&Y.map.dispose(),Y.map=new rn(i.x,i.y,J),Y.map.texture.name=$.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();const G=Y.getViewportCount();for(let J=0;J<G;J++){const te=Y.getViewport(J);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),I.viewport(a),Y.updateMatrices($,J),n=Y.getFrustum(),_(T,P,Y.camera,$,this.type)}Y.isPointLightShadow!==!0&&this.type===_i&&x(Y,P),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,C)};function x(w,T){const P=e.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new rn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(T,null,P,f,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(T,null,P,d,b,null)}function v(w,T,P,S){let M=null;const C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?c:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=M.uuid,L=T.uuid;let O=l[I];O===void 0&&(O={},l[I]=O);let z=O[L];z===void 0&&(z=M.clone(),O[L]=z,T.addEventListener("dispose",y)),M=z}if(M.visible=T.visible,M.wireframe=T.wireframe,S===_i?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=r.properties.get(M);I.light=P}return M}function _(w,T,P,S,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===_i)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const L=e.update(w),O=w.material;if(Array.isArray(O)){const z=L.groups;for(let H=0,$=z.length;H<$;H++){const Y=z[H],N=O[Y.materialIndex];if(N&&N.visible){const G=v(w,N,S,M);w.onBeforeShadow(r,w,T,P,L,G,Y),r.renderBufferDirect(P,null,L,G,w,Y),w.onAfterShadow(r,w,T,P,L,G,Y)}}}else if(O.visible){const z=v(w,O,S,M);w.onBeforeShadow(r,w,T,P,L,z,null),r.renderBufferDirect(P,null,L,z,w,null),w.onAfterShadow(r,w,T,P,L,z,null)}}const I=w.children;for(let L=0,O=I.length;L<O;L++)_(I[L],T,P,S,M)}function y(w){w.target.removeEventListener("dispose",y);for(const P in l){const S=l[P],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const oy={[Rl]:Pl,[Il]:Ul,[Dl]:Nl,[ur]:Ll,[Pl]:Rl,[Ul]:Il,[Nl]:Dl,[Ll]:ur};function cy(r,e){function t(){let F=!1;const ge=new tt;let ue=null;const fe=new tt(0,0,0,0);return{setMask:function(re){ue!==re&&!F&&(r.colorMask(re,re,re,re),ue=re)},setLocked:function(re){F=re},setClear:function(re,Q,Se,We,Mt){Mt===!0&&(re*=We,Q*=We,Se*=We),ge.set(re,Q,Se,We),fe.equals(ge)===!1&&(r.clearColor(re,Q,Se,We),fe.copy(ge))},reset:function(){F=!1,ue=null,fe.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,ue=null,fe=null,re=null;return{setReversed:function(Q){if(ge!==Q){const Se=e.get("EXT_clip_control");Q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ge=Q;const We=re;re=null,this.setClear(We)}},getReversed:function(){return ge},setTest:function(Q){Q?j(r.DEPTH_TEST):se(r.DEPTH_TEST)},setMask:function(Q){ue!==Q&&!F&&(r.depthMask(Q),ue=Q)},setFunc:function(Q){if(ge&&(Q=oy[Q]),fe!==Q){switch(Q){case Rl:r.depthFunc(r.NEVER);break;case Pl:r.depthFunc(r.ALWAYS);break;case Il:r.depthFunc(r.LESS);break;case ur:r.depthFunc(r.LEQUAL);break;case Dl:r.depthFunc(r.EQUAL);break;case Ll:r.depthFunc(r.GEQUAL);break;case Ul:r.depthFunc(r.GREATER);break;case Nl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=Q}},setLocked:function(Q){F=Q},setClear:function(Q){re!==Q&&(ge&&(Q=1-Q),r.clearDepth(Q),re=Q)},reset:function(){F=!1,ue=null,fe=null,re=null,ge=!1}}}function i(){let F=!1,ge=null,ue=null,fe=null,re=null,Q=null,Se=null,We=null,Mt=null;return{setTest:function(ht){F||(ht?j(r.STENCIL_TEST):se(r.STENCIL_TEST))},setMask:function(ht){ge!==ht&&!F&&(r.stencilMask(ht),ge=ht)},setFunc:function(ht,Qn,On){(ue!==ht||fe!==Qn||re!==On)&&(r.stencilFunc(ht,Qn,On),ue=ht,fe=Qn,re=On)},setOp:function(ht,Qn,On){(Q!==ht||Se!==Qn||We!==On)&&(r.stencilOp(ht,Qn,On),Q=ht,Se=Qn,We=On)},setLocked:function(ht){F=ht},setClear:function(ht){Mt!==ht&&(r.clearStencil(ht),Mt=ht)},reset:function(){F=!1,ge=null,ue=null,fe=null,re=null,Q=null,Se=null,We=null,Mt=null}}}const s=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,y=null,w=null,T=new be(0,0,0),P=0,S=!1,M=null,C=null,I=null,L=null,O=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=$>=2);let N=null,G={};const J=r.getParameter(r.SCISSOR_BOX),te=r.getParameter(r.VIEWPORT),oe=new tt().fromArray(J),Te=new tt().fromArray(te);function Me(F,ge,ue,fe){const re=new Uint8Array(4),Q=r.createTexture();r.bindTexture(F,Q),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Se=0;Se<ue;Se++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ge,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,re):r.texImage2D(ge+Se,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,re);return Q}const X={};X[r.TEXTURE_2D]=Me(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=Me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=Me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=Me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(r.DEPTH_TEST),a.setFunc(ur),$e(!1),Ye(Cu),j(r.CULL_FACE),je(qn);function j(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function se(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function xe(F,ge){return u[F]!==ge?(r.bindFramebuffer(F,ge),u[F]=ge,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ge),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ge),!0):!1}function le(F,ge){let ue=d,fe=!1;if(F){ue=f.get(ge),ue===void 0&&(ue=[],f.set(ge,ue));const re=F.textures;if(ue.length!==re.length||ue[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,Se=re.length;Q<Se;Q++)ue[Q]=r.COLOR_ATTACHMENT0+Q;ue.length=re.length,fe=!0}}else ue[0]!==r.BACK&&(ue[0]=r.BACK,fe=!0);fe&&r.drawBuffers(ue)}function pe(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const Ie={[Mi]:r.FUNC_ADD,[im]:r.FUNC_SUBTRACT,[sm]:r.FUNC_REVERSE_SUBTRACT};Ie[rm]=r.MIN,Ie[am]=r.MAX;const De={[om]:r.ZERO,[Qr]:r.ONE,[cm]:r.SRC_COLOR,[El]:r.SRC_ALPHA,[pm]:r.SRC_ALPHA_SATURATE,[fm]:r.DST_COLOR,[hm]:r.DST_ALPHA,[lm]:r.ONE_MINUS_SRC_COLOR,[Cl]:r.ONE_MINUS_SRC_ALPHA,[dm]:r.ONE_MINUS_DST_COLOR,[um]:r.ONE_MINUS_DST_ALPHA,[mm]:r.CONSTANT_COLOR,[gm]:r.ONE_MINUS_CONSTANT_COLOR,[xm]:r.CONSTANT_ALPHA,[bm]:r.ONE_MINUS_CONSTANT_ALPHA};function je(F,ge,ue,fe,re,Q,Se,We,Mt,ht){if(F===qn){b===!0&&(se(r.BLEND),b=!1);return}if(b===!1&&(j(r.BLEND),b=!0),F!==Al){if(F!==m||ht!==S){if((p!==Mi||_!==Mi)&&(r.blendEquation(r.FUNC_ADD),p=Mi,_=Mi),ht)switch(F){case ar:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xn:r.blendFunc(r.ONE,r.ONE);break;case Ru:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Pu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Je("WebGLState: Invalid blending: ",F);break}else switch(F){case ar:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ru:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",F);break}x=null,v=null,y=null,w=null,T.set(0,0,0),P=0,m=F,S=ht}return}re=re||ge,Q=Q||ue,Se=Se||fe,(ge!==p||re!==_)&&(r.blendEquationSeparate(Ie[ge],Ie[re]),p=ge,_=re),(ue!==x||fe!==v||Q!==y||Se!==w)&&(r.blendFuncSeparate(De[ue],De[fe],De[Q],De[Se]),x=ue,v=fe,y=Q,w=Se),(We.equals(T)===!1||Mt!==P)&&(r.blendColor(We.r,We.g,We.b,Mt),T.copy(We),P=Mt),m=F,S=!1}function U(F,ge){F.side===Kt?se(r.CULL_FACE):j(r.CULL_FACE);let ue=F.side===sn;ge&&(ue=!ue),$e(ue),F.blending===ar&&F.transparent===!1?je(qn):je(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const fe=F.stencilWrite;o.setTest(fe),fe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(r.SAMPLE_ALPHA_TO_COVERAGE):se(r.SAMPLE_ALPHA_TO_COVERAGE)}function $e(F){M!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),M=F)}function Ye(F){F!==tm?(j(r.CULL_FACE),F!==C&&(F===Cu?r.cullFace(r.BACK):F===nm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):se(r.CULL_FACE),C=F}function _t(F){F!==I&&(H&&r.lineWidth(F),I=F)}function Ae(F,ge,ue){F?(j(r.POLYGON_OFFSET_FILL),(L!==ge||O!==ue)&&(r.polygonOffset(ge,ue),L=ge,O=ue)):se(r.POLYGON_OFFSET_FILL)}function wt(F){F?j(r.SCISSOR_TEST):se(r.SCISSOR_TEST)}function Ue(F){F===void 0&&(F=r.TEXTURE0+z-1),N!==F&&(r.activeTexture(F),N=F)}function qe(F,ge,ue){ue===void 0&&(N===null?ue=r.TEXTURE0+z-1:ue=N);let fe=G[ue];fe===void 0&&(fe={type:void 0,texture:void 0},G[ue]=fe),(fe.type!==F||fe.texture!==ge)&&(N!==ue&&(r.activeTexture(ue),N=ue),r.bindTexture(F,ge||X[F]),fe.type=F,fe.texture=ge)}function D(){const F=G[N];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Z(){try{r.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ne(){try{r.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function K(){try{r.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Pe(){try{r.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function me(){try{r.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Ne(){try{r.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ce(){try{r.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ie(){try{r.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function he(F){oe.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),oe.copy(F))}function Be(F){Te.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),Te.copy(F))}function Oe(F,ge){let ue=l.get(ge);ue===void 0&&(ue=new WeakMap,l.set(ge,ue));let fe=ue.get(F);fe===void 0&&(fe=r.getUniformBlockIndex(ge,F.name),ue.set(F,fe))}function _e(F,ge){const fe=l.get(ge).get(F);c.get(ge)!==fe&&(r.uniformBlockBinding(ge,fe,F.__bindingPointIndex),c.set(ge,fe))}function He(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},N=null,G={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,y=null,w=null,T=new be(0,0,0),P=0,S=!1,M=null,C=null,I=null,L=null,O=null,oe.set(0,0,r.canvas.width,r.canvas.height),Te.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:se,bindFramebuffer:xe,drawBuffers:le,useProgram:pe,setBlending:je,setMaterial:U,setFlipSided:$e,setCullFace:Ye,setLineWidth:_t,setPolygonOffset:Ae,setScissorTest:wt,activeTexture:Ue,bindTexture:qe,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Ce,texImage3D:ie,updateUBOMapping:Oe,uniformBlockBinding:_e,texStorage2D:me,texStorage3D:Ne,texSubImage2D:Z,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:Pe,scissor:he,viewport:Be,reset:He}}function ly(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return d?new OffscreenCanvas(D,E):ma("canvas")}function b(D,E,V){let Z=1;const ne=qe(D);if((ne.width>V||ne.height>V)&&(Z=V/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(Z*ne.width),Pe=Math.floor(Z*ne.height);u===void 0&&(u=g(K,Pe));const me=E?g(K,Pe):u;return me.width=K,me.height=Pe,me.getContext("2d").drawImage(D,0,0,K,Pe),Re("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Pe+")."),me}else return"data"in D&&Re("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(D,E,V,Z,ne=!1){if(D!==null){if(r[D]!==void 0)return r[D];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=E;if(E===r.RED&&(V===r.FLOAT&&(K=r.R32F),V===r.HALF_FLOAT&&(K=r.R16F),V===r.UNSIGNED_BYTE&&(K=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.R8UI),V===r.UNSIGNED_SHORT&&(K=r.R16UI),V===r.UNSIGNED_INT&&(K=r.R32UI),V===r.BYTE&&(K=r.R8I),V===r.SHORT&&(K=r.R16I),V===r.INT&&(K=r.R32I)),E===r.RG&&(V===r.FLOAT&&(K=r.RG32F),V===r.HALF_FLOAT&&(K=r.RG16F),V===r.UNSIGNED_BYTE&&(K=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RG8UI),V===r.UNSIGNED_SHORT&&(K=r.RG16UI),V===r.UNSIGNED_INT&&(K=r.RG32UI),V===r.BYTE&&(K=r.RG8I),V===r.SHORT&&(K=r.RG16I),V===r.INT&&(K=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGB8UI),V===r.UNSIGNED_SHORT&&(K=r.RGB16UI),V===r.UNSIGNED_INT&&(K=r.RGB32UI),V===r.BYTE&&(K=r.RGB8I),V===r.SHORT&&(K=r.RGB16I),V===r.INT&&(K=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),V===r.UNSIGNED_INT&&(K=r.RGBA32UI),V===r.BYTE&&(K=r.RGBA8I),V===r.SHORT&&(K=r.RGBA16I),V===r.INT&&(K=r.RGBA32I)),E===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),E===r.RGBA){const Pe=ne?Xo:et.getTransfer(Z);V===r.FLOAT&&(K=r.RGBA32F),V===r.HALF_FLOAT&&(K=r.RGBA16F),V===r.UNSIGNED_BYTE&&(K=Pe===at?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(D,E){let V;return D?E===null||E===Ji||E===ha?V=r.DEPTH24_STENCIL8:E===wn?V=r.DEPTH32F_STENCIL8:E===la&&(V=r.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ji||E===ha?V=r.DEPTH_COMPONENT24:E===wn?V=r.DEPTH_COMPONENT32F:E===la&&(V=r.DEPTH_COMPONENT16),V}function y(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==$t&&D.minFilter!==Jt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function w(D){const E=D.target;E.removeEventListener("dispose",w),P(E),E.isVideoTexture&&h.delete(E)}function T(D){const E=D.target;E.removeEventListener("dispose",T),M(E)}function P(D){const E=n.get(D);if(E.__webglInit===void 0)return;const V=D.source,Z=f.get(V);if(Z){const ne=Z[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(D),Object.keys(Z).length===0&&f.delete(V)}n.remove(D)}function S(D){const E=n.get(D);r.deleteTexture(E.__webglTexture);const V=D.source,Z=f.get(V);delete Z[E.__cacheKey],a.memory.textures--}function M(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ne=0;ne<E.__webglFramebuffer[Z].length;ne++)r.deleteFramebuffer(E.__webglFramebuffer[Z][ne]);else r.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)r.deleteFramebuffer(E.__webglFramebuffer[Z]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=D.textures;for(let Z=0,ne=V.length;Z<ne;Z++){const K=n.get(V[Z]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(D)}let C=0;function I(){C=0}function L(){const D=C;return D>=i.maxTextures&&Re("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function O(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function z(D,E){const V=n.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){const Z=D.image;if(Z===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,D,E);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}function H(D,E){const V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){X(V,D,E);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)}function $(D,E){const V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){X(V,D,E);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)}function Y(D,E){const V=n.get(D);if(D.version>0&&V.__version!==D.version){j(V,D,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)}const N={[fi]:r.REPEAT,[li]:r.CLAMP_TO_EDGE,[qo]:r.MIRRORED_REPEAT},G={[$t]:r.NEAREST,[Zd]:r.NEAREST_MIPMAP_NEAREST,[ea]:r.NEAREST_MIPMAP_LINEAR,[Jt]:r.LINEAR,[Fo]:r.LINEAR_MIPMAP_NEAREST,[Ti]:r.LINEAR_MIPMAP_LINEAR},J={[Am]:r.NEVER,[Dm]:r.ALWAYS,[Em]:r.LESS,[op]:r.LEQUAL,[Cm]:r.EQUAL,[Im]:r.GEQUAL,[Rm]:r.GREATER,[Pm]:r.NOTEQUAL};function te(D,E){if(E.type===wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Jt||E.magFilter===Fo||E.magFilter===ea||E.magFilter===Ti||E.minFilter===Jt||E.minFilter===Fo||E.minFilter===ea||E.minFilter===Ti)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,N[E.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,N[E.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,N[E.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,G[E.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,G[E.minFilter]),E.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$t||E.minFilter!==ea&&E.minFilter!==Ti||E.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function oe(D,E){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",w));const Z=E.source;let ne=f.get(Z);ne===void 0&&(ne={},f.set(Z,ne));const K=O(E);if(K!==D.__cacheKey){ne[K]===void 0&&(ne[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[K].usedTimes++;const Pe=ne[D.__cacheKey];Pe!==void 0&&(ne[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(E)),D.__cacheKey=K,D.__webglTexture=ne[K].texture}return V}function Te(D,E,V){return Math.floor(Math.floor(D/V)/E)}function Me(D,E,V,Z){const K=D.updateRanges;if(K.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,V,Z,E.data);else{K.sort((ie,he)=>ie.start-he.start);let Pe=0;for(let ie=1;ie<K.length;ie++){const he=K[Pe],Be=K[ie],Oe=he.start+he.count,_e=Te(Be.start,E.width,4),He=Te(he.start,E.width,4);Be.start<=Oe+1&&_e===He&&Te(Be.start+Be.count-1,E.width,4)===_e?he.count=Math.max(he.count,Be.start+Be.count-he.start):(++Pe,K[Pe]=Be)}K.length=Pe+1;const me=r.getParameter(r.UNPACK_ROW_LENGTH),Ne=r.getParameter(r.UNPACK_SKIP_PIXELS),Ce=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let ie=0,he=K.length;ie<he;ie++){const Be=K[ie],Oe=Math.floor(Be.start/4),_e=Math.ceil(Be.count/4),He=Oe%E.width,F=Math.floor(Oe/E.width),ge=_e,ue=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,He),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),t.texSubImage2D(r.TEXTURE_2D,0,He,F,ge,ue,V,Z,E.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,me),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ne),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ce)}}function X(D,E,V){let Z=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=r.TEXTURE_3D);const ne=oe(D,E),K=E.source;t.bindTexture(Z,D.__webglTexture,r.TEXTURE0+V);const Pe=n.get(K);if(K.version!==Pe.__version||ne===!0){t.activeTexture(r.TEXTURE0+V);const me=et.getPrimaries(et.workingColorSpace),Ne=E.colorSpace===Si?null:et.getPrimaries(E.colorSpace),Ce=E.colorSpace===Si||me===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ie=b(E.image,!1,i.maxTextureSize);ie=Ue(E,ie);const he=s.convert(E.format,E.colorSpace),Be=s.convert(E.type);let Oe=v(E.internalFormat,he,Be,E.colorSpace,E.isVideoTexture);te(Z,E);let _e;const He=E.mipmaps,F=E.isVideoTexture!==!0,ge=Pe.__version===void 0||ne===!0,ue=K.dataReady,fe=y(E,ie);if(E.isDepthTexture)Oe=_(E.format===fa,E.type),ge&&(F?t.texStorage2D(r.TEXTURE_2D,1,Oe,ie.width,ie.height):t.texImage2D(r.TEXTURE_2D,0,Oe,ie.width,ie.height,0,he,Be,null));else if(E.isDataTexture)if(He.length>0){F&&ge&&t.texStorage2D(r.TEXTURE_2D,fe,Oe,He[0].width,He[0].height);for(let re=0,Q=He.length;re<Q;re++)_e=He[re],F?ue&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,_e.width,_e.height,he,Be,_e.data):t.texImage2D(r.TEXTURE_2D,re,Oe,_e.width,_e.height,0,he,Be,_e.data);E.generateMipmaps=!1}else F?(ge&&t.texStorage2D(r.TEXTURE_2D,fe,Oe,ie.width,ie.height),ue&&Me(E,ie,he,Be)):t.texImage2D(r.TEXTURE_2D,0,Oe,ie.width,ie.height,0,he,Be,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Oe,He[0].width,He[0].height,ie.depth);for(let re=0,Q=He.length;re<Q;re++)if(_e=He[re],E.format!==hn)if(he!==null)if(F){if(ue)if(E.layerUpdates.size>0){const Se=Cf(_e.width,_e.height,E.format,E.type);for(const We of E.layerUpdates){const Mt=_e.data.subarray(We*Se/_e.data.BYTES_PER_ELEMENT,(We+1)*Se/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,We,_e.width,_e.height,1,he,Mt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ie.depth,he,_e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,re,Oe,_e.width,_e.height,ie.depth,0,_e.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ue&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ie.depth,he,Be,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,re,Oe,_e.width,_e.height,ie.depth,0,he,Be,_e.data)}else{F&&ge&&t.texStorage2D(r.TEXTURE_2D,fe,Oe,He[0].width,He[0].height);for(let re=0,Q=He.length;re<Q;re++)_e=He[re],E.format!==hn?he!==null?F?ue&&t.compressedTexSubImage2D(r.TEXTURE_2D,re,0,0,_e.width,_e.height,he,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,re,Oe,_e.width,_e.height,0,_e.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ue&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,_e.width,_e.height,he,Be,_e.data):t.texImage2D(r.TEXTURE_2D,re,Oe,_e.width,_e.height,0,he,Be,_e.data)}else if(E.isDataArrayTexture)if(F){if(ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,Oe,ie.width,ie.height,ie.depth),ue)if(E.layerUpdates.size>0){const re=Cf(ie.width,ie.height,E.format,E.type);for(const Q of E.layerUpdates){const Se=ie.data.subarray(Q*re/ie.data.BYTES_PER_ELEMENT,(Q+1)*re/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,he,Be,Se)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,he,Be,ie.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Oe,ie.width,ie.height,ie.depth,0,he,Be,ie.data);else if(E.isData3DTexture)F?(ge&&t.texStorage3D(r.TEXTURE_3D,fe,Oe,ie.width,ie.height,ie.depth),ue&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,he,Be,ie.data)):t.texImage3D(r.TEXTURE_3D,0,Oe,ie.width,ie.height,ie.depth,0,he,Be,ie.data);else if(E.isFramebufferTexture){if(ge)if(F)t.texStorage2D(r.TEXTURE_2D,fe,Oe,ie.width,ie.height);else{let re=ie.width,Q=ie.height;for(let Se=0;Se<fe;Se++)t.texImage2D(r.TEXTURE_2D,Se,Oe,re,Q,0,he,Be,null),re>>=1,Q>>=1}}else if(He.length>0){if(F&&ge){const re=qe(He[0]);t.texStorage2D(r.TEXTURE_2D,fe,Oe,re.width,re.height)}for(let re=0,Q=He.length;re<Q;re++)_e=He[re],F?ue&&t.texSubImage2D(r.TEXTURE_2D,re,0,0,he,Be,_e):t.texImage2D(r.TEXTURE_2D,re,Oe,he,Be,_e);E.generateMipmaps=!1}else if(F){if(ge){const re=qe(ie);t.texStorage2D(r.TEXTURE_2D,fe,Oe,re.width,re.height)}ue&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,Be,ie)}else t.texImage2D(r.TEXTURE_2D,0,Oe,he,Be,ie);m(E)&&p(Z),Pe.__version=K.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function j(D,E,V){if(E.image.length!==6)return;const Z=oe(D,E),ne=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+V);const K=n.get(ne);if(ne.version!==K.__version||Z===!0){t.activeTexture(r.TEXTURE0+V);const Pe=et.getPrimaries(et.workingColorSpace),me=E.colorSpace===Si?null:et.getPrimaries(E.colorSpace),Ne=E.colorSpace===Si||Pe===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,ie=E.image[0]&&E.image[0].isDataTexture,he=[];for(let Q=0;Q<6;Q++)!Ce&&!ie?he[Q]=b(E.image[Q],!0,i.maxCubemapSize):he[Q]=ie?E.image[Q].image:E.image[Q],he[Q]=Ue(E,he[Q]);const Be=he[0],Oe=s.convert(E.format,E.colorSpace),_e=s.convert(E.type),He=v(E.internalFormat,Oe,_e,E.colorSpace),F=E.isVideoTexture!==!0,ge=K.__version===void 0||Z===!0,ue=ne.dataReady;let fe=y(E,Be);te(r.TEXTURE_CUBE_MAP,E);let re;if(Ce){F&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,He,Be.width,Be.height);for(let Q=0;Q<6;Q++){re=he[Q].mipmaps;for(let Se=0;Se<re.length;Se++){const We=re[Se];E.format!==hn?Oe!==null?F?ue&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,We.width,We.height,Oe,We.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,He,We.width,We.height,0,We.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,We.width,We.height,Oe,_e,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,He,We.width,We.height,0,Oe,_e,We.data)}}}else{if(re=E.mipmaps,F&&ge){re.length>0&&fe++;const Q=qe(he[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,He,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){F?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,he[Q].width,he[Q].height,Oe,_e,he[Q].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,he[Q].width,he[Q].height,0,Oe,_e,he[Q].data);for(let Se=0;Se<re.length;Se++){const Mt=re[Se].image[Q].image;F?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Mt.width,Mt.height,Oe,_e,Mt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,He,Mt.width,Mt.height,0,Oe,_e,Mt.data)}}else{F?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Oe,_e,he[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,Oe,_e,he[Q]);for(let Se=0;Se<re.length;Se++){const We=re[Se];F?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Oe,_e,We.image[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,He,Oe,_e,We.image[Q])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),K.__version=ne.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function se(D,E,V,Z,ne,K){const Pe=s.convert(V.format,V.colorSpace),me=s.convert(V.type),Ne=v(V.internalFormat,Pe,me,V.colorSpace),Ce=n.get(E),ie=n.get(V);if(ie.__renderTarget=E,!Ce.__hasExternalTextures){const he=Math.max(1,E.width>>K),Be=Math.max(1,E.height>>K);ne===r.TEXTURE_3D||ne===r.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Ne,he,Be,E.depth,0,Pe,me,null):t.texImage2D(ne,K,Ne,he,Be,0,Pe,me,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Ae(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,ne,ie.__webglTexture,0,_t(E)):(ne===r.TEXTURE_2D||ne>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,ne,ie.__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(D,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,D),E.depthBuffer){const Z=E.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,K=_(E.stencilBuffer,ne),Pe=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=_t(E);Ae(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,K,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,K,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,K,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,D)}else{const Z=E.textures;for(let ne=0;ne<Z.length;ne++){const K=Z[ne],Pe=s.convert(K.format,K.colorSpace),me=s.convert(K.type),Ne=v(K.internalFormat,Pe,me,K.colorSpace),Ce=_t(E);V&&Ae(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,Ne,E.width,E.height):Ae(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce,Ne,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Ne,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function le(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const ne=Z.__webglTexture,K=_t(E);if(E.depthTexture.format===ua)Ae(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ne,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ne,0);else if(E.depthTexture.format===fa)Ae(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ne,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function pe(D){const E=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=Z}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Z=D.texture.mipmaps;Z&&Z.length>0?le(E.__webglFramebuffer[0],D):le(E.__webglFramebuffer,D)}else if(V){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=r.createRenderbuffer(),xe(E.__webglDepthbuffer[Z],D,!1);else{const ne=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,K)}}else{const Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),xe(E.__webglDepthbuffer,D,!1);else{const ne=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,K)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ie(D,E,V){const Z=n.get(D);E!==void 0&&se(Z.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&pe(D)}function De(D){const E=D.texture,V=n.get(D),Z=n.get(E);D.addEventListener("dispose",T);const ne=D.textures,K=D.isWebGLCubeRenderTarget===!0,Pe=ne.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=E.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[me]=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)V.__webglFramebuffer[me][Ne]=r.createFramebuffer()}else V.__webglFramebuffer[me]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let me=0;me<E.mipmaps.length;me++)V.__webglFramebuffer[me]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let me=0,Ne=ne.length;me<Ne;me++){const Ce=n.get(ne[me]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Ae(D)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let me=0;me<ne.length;me++){const Ne=ne[me];V.__webglColorRenderbuffer[me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[me]);const Ce=s.convert(Ne.format,Ne.colorSpace),ie=s.convert(Ne.type),he=v(Ne.internalFormat,Ce,ie,Ne.colorSpace,D.isXRRenderTarget===!0),Be=_t(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Be,he,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,V.__webglColorRenderbuffer[me])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),te(r.TEXTURE_CUBE_MAP,E);for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)se(V.__webglFramebuffer[me][Ne],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne);else se(V.__webglFramebuffer[me],D,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(E)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let me=0,Ne=ne.length;me<Ne;me++){const Ce=ne[me],ie=n.get(Ce);let he=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(he=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(he,ie.__webglTexture),te(he,Ce),se(V.__webglFramebuffer,D,Ce,r.COLOR_ATTACHMENT0+me,he,0),m(Ce)&&p(he)}t.unbindTexture()}else{let me=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(me,Z.__webglTexture),te(me,E),E.mipmaps&&E.mipmaps.length>0)for(let Ne=0;Ne<E.mipmaps.length;Ne++)se(V.__webglFramebuffer[Ne],D,E,r.COLOR_ATTACHMENT0,me,Ne);else se(V.__webglFramebuffer,D,E,r.COLOR_ATTACHMENT0,me,0);m(E)&&p(me),t.unbindTexture()}D.depthBuffer&&pe(D)}function je(D){const E=D.textures;for(let V=0,Z=E.length;V<Z;V++){const ne=E[V];if(m(ne)){const K=x(D),Pe=n.get(ne).__webglTexture;t.bindTexture(K,Pe),p(K),t.unbindTexture()}}}const U=[],$e=[];function Ye(D){if(D.samples>0){if(Ae(D)===!1){const E=D.textures,V=D.width,Z=D.height;let ne=r.COLOR_BUFFER_BIT;const K=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=n.get(D),me=E.length>1;if(me)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=r.STENCIL_BUFFER_BIT)),me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);const ie=n.get(E[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ie,0)}r.blitFramebuffer(0,0,V,Z,0,0,V,Z,ne,r.NEAREST),c===!0&&(U.length=0,$e.length=0,U.push(r.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.resolveDepthBuffer===!1&&(U.push(K),$e.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,$e)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),me)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);const ie=n.get(E[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,ie,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const E=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function _t(D){return Math.min(i.maxSamples,D.samples)}function Ae(D){const E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wt(D){const E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Ue(D,E){const V=D.colorSpace,Z=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==dn&&V!==Si&&(et.getTransfer(V)===at?(Z!==hn||ne!==Kn)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",V)),E}function qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=Ie,this.setupRenderTarget=De,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ae}function hy(r,e){function t(n,i=Si){let s;const a=et.getTransfer(i);if(n===Kn)return r.UNSIGNED_BYTE;if(n===Oh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===kh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===tp)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===np)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qd)return r.BYTE;if(n===ep)return r.SHORT;if(n===la)return r.UNSIGNED_SHORT;if(n===Fh)return r.INT;if(n===Ji)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===un)return r.HALF_FLOAT;if(n===ip)return r.ALPHA;if(n===sp)return r.RGB;if(n===hn)return r.RGBA;if(n===ua)return r.DEPTH_COMPONENT;if(n===fa)return r.DEPTH_STENCIL;if(n===Bh)return r.RED;if(n===ic)return r.RED_INTEGER;if(n===zh)return r.RG;if(n===Hh)return r.RG_INTEGER;if(n===Vh)return r.RGBA_INTEGER;if(n===Oo||n===ko||n===Bo||n===zo)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Bl||n===zl||n===Hl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Gl||n===Wl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vl||n===Gl)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ql||n===Xl||n===jl||n===Yl||n===Kl||n===Jl||n===$l||n===Zl||n===Ql||n===eh||n===th||n===nh||n===ih||n===sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ql)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===ah||n===oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===rh)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===lh||n===hh||n===uh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ch)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`;class dy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new _p(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xt({vertexShader:uy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class py extends _r{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const b=typeof XRWebGLBinding<"u",m=new dy,p={},x=t.getContextAttributes();let v=null,_=null;const y=[],w=[],T=new ae;let P=null;const S=new Yt;S.viewport=new tt;const M=new Yt;M.viewport=new tt;const C=[S,M],I=new Mg;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=y[X];return j===void 0&&(j=new Oc,y[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=y[X];return j===void 0&&(j=new Oc,y[X]=j),j.getGripSpace()},this.getHand=function(X){let j=y[X];return j===void 0&&(j=new Oc,y[X]=j),j.getHandSpace()};function z(X){const j=w.indexOf(X.inputSource);if(j===-1)return;const se=y[j];se!==void 0&&(se.update(X.inputSource,X.frame,l||a),se.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",$);for(let X=0;X<y.length;X++){const j=w[X];j!==null&&(w[X]=null,y[X].disconnect(j))}L=null,O=null,m.reset();for(const X in p)delete p[X];e.setRenderTarget(v),d=null,f=null,u=null,i=null,_=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,xe=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=x.stencil?fa:ua,xe=x.stencil?ha:Ji);const pe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new rn(f.textureWidth,f.textureHeight,{format:hn,type:Kn,depthTexture:new eu(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new rn(d.framebufferWidth,d.framebufferHeight,{format:hn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(X){for(let j=0;j<X.removed.length;j++){const se=X.removed[j],xe=w.indexOf(se);xe>=0&&(w[xe]=null,y[xe].disconnect(se))}for(let j=0;j<X.added.length;j++){const se=X.added[j];let xe=w.indexOf(se);if(xe===-1){for(let pe=0;pe<y.length;pe++)if(pe>=w.length){w.push(se),xe=pe;break}else if(w[pe]===null){w[pe]=se,xe=pe;break}if(xe===-1)break}const le=y[xe];le&&le.connect(se)}}const Y=new A,N=new A;function G(X,j,se){Y.setFromMatrixPosition(j.matrixWorld),N.setFromMatrixPosition(se.matrixWorld);const xe=Y.distanceTo(N),le=j.projectionMatrix.elements,pe=se.projectionMatrix.elements,Ie=le[14]/(le[10]-1),De=le[14]/(le[10]+1),je=(le[9]+1)/le[5],U=(le[9]-1)/le[5],$e=(le[8]-1)/le[0],Ye=(pe[8]+1)/pe[0],_t=Ie*$e,Ae=Ie*Ye,wt=xe/(-$e+Ye),Ue=wt*-$e;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ue),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),le[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const qe=Ie+wt,D=De+wt,E=_t-Ue,V=Ae+(xe-Ue),Z=je*De/D*qe,ne=U*De/D*qe;X.projectionMatrix.makePerspective(E,V,Z,ne,qe,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let j=X.near,se=X.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(se=m.depthFar)),I.near=M.near=S.near=j,I.far=M.far=S.far=se,(L!==I.near||O!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,O=I.far),I.layers.mask=X.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;const xe=X.parent,le=I.cameras;J(I,xe);for(let pe=0;pe<le.length;pe++)J(le[pe],xe);le.length===2?G(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),te(X,I,xe)};function te(X,j,se){se===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(se.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=pr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let oe=null;function Te(X,j){if(h=j.getViewerPose(l||a),g=j,h!==null){const se=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let xe=!1;se.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let De=0;De<se.length;De++){const je=se[De];let U=null;if(d!==null)U=d.getViewport(je);else{const Ye=u.getViewSubImage(f,je);U=Ye.viewport,De===0&&(e.setRenderTargetTextures(_,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(_))}let $e=C[De];$e===void 0&&($e=new Yt,$e.layers.enable(De),$e.viewport=new tt,C[De]=$e),$e.matrix.fromArray(je.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(je.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(U.x,U.y,U.width,U.height),De===0&&(I.matrix.copy($e.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push($e)}const le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();const De=u.getDepthInformation(se[0]);De&&De.isValid&&De.texture&&m.init(De,i.renderState)}if(le&&le.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<se.length;De++){const je=se[De].camera;if(je){let U=p[je];U||(U=new _p,p[je]=U);const $e=u.getCameraImage(je);U.sourceTexture=$e}}}}for(let se=0;se<y.length;se++){const xe=w[se],le=y[se];xe!==null&&le!==void 0&&le.update(xe,j,l||a)}oe&&oe(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const Me=new Rp;Me.setAnimationLoop(Te),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}}const as=new Nn,my=new Ee;function gy(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dp(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),b(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,as.copy(_),as.x*=-1,as.y*=-1,as.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(as)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xy(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const y=v.program;n.updateUBOMapping(x,y);const w=e.render.frame;s[x.id]!==w&&(f(x),s[x.id]=w)}function h(x){const v=u();x.__bindingPointIndex=v;const _=r.createBuffer(),y=x.__size,w=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=i[x.id],_=x.uniforms,y=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,T=_.length;w<T;w++){const P=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=P.length;S<M;S++){const C=P[S];if(d(C,w,S,y)===!0){const I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let z=0;z<L.length;z++){const H=L[z],$=b(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,I+O,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(x,v,_,y){const w=x.value,T=v+"_"+_;if(y[T]===void 0)return typeof w=="number"||typeof w=="boolean"?y[T]=w:y[T]=w.clone(),!0;{const P=y[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return y[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(x){const v=x.uniforms;let _=0;const y=16;for(let T=0,P=v.length;T<P;T++){const S=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,C=S.length;M<C;M++){const I=S[M],L=Array.isArray(I.value)?I.value:[I.value];for(let O=0,z=L.length;O<z;O++){const H=L[O],$=b(H),Y=_%y,N=Y%$.boundary,G=Y+N;_+=N,G!==0&&y-G<$.storage&&(_+=y-G),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=$.storage}}}const w=_%y;return w>0&&(_+=y-w),x.__size=_,x.__cache={},this}function b(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Re("WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}const by=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let vi=null;function vy(){return vi===null&&(vi=new cr(by,32,32,zh,un),vi.minFilter=Jt,vi.magFilter=Jt,vi.wrapS=li,vi.wrapT=li,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class _y{constructor(e={}){const{canvas:t=Lm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Set([Vh,Hh,ic]),b=new Set([Kn,Ji,la,ha,Oh,kh]),m=new Uint32Array(4),p=new Int32Array(4);let x=null,v=null;const _=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let T=!1;this._outputColorSpace=bt;let P=0,S=0,M=null,C=-1,I=null;const L=new tt,O=new tt;let z=null;const H=new be(0);let $=0,Y=t.width,N=t.height,G=1,J=null,te=null;const oe=new tt(0,0,Y,N),Te=new tt(0,0,Y,N);let Me=!1;const X=new Sa;let j=!1,se=!1;const xe=new Ee,le=new A,pe=new tt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function je(){return M===null?G:1}let U=n;function $e(R,k){return t.getContext(R,k)}try{const R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ma}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Q,!1),t.addEventListener("webglcontextcreationerror",Se,!1),U===null){const k="webgl2";if(U=$e(k,R),U===null)throw $e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let Ye,_t,Ae,wt,Ue,qe,D,E,V,Z,ne,K,Pe,me,Ne,Ce,ie,he,Be,Oe,_e,He,F,ge;function ue(){Ye=new Cv(U),Ye.init(),He=new hy(U,Ye),_t=new vv(U,Ye,e,He),Ae=new cy(U,Ye),_t.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),wt=new Iv(U),Ue=new K_,qe=new ly(U,Ye,Ae,Ue,_t,He,wt),D=new yv(w),E=new Ev(w),V=new Ng(U),F=new xv(U,V),Z=new Rv(U,V,wt,F),ne=new Lv(U,Z,V,wt),Be=new Dv(U,_t,qe),Ce=new _v(Ue),K=new Y_(w,D,E,Ye,_t,F,Ce),Pe=new gy(w,Ue),me=new $_,Ne=new iy(Ye),he=new gv(w,D,E,Ae,ne,d,c),ie=new ay(w,ne,_t),ge=new xy(U,wt,_t,Ae),Oe=new bv(U,Ye,wt),_e=new Pv(U,Ye,wt),wt.programs=K.programs,w.capabilities=_t,w.extensions=Ye,w.properties=Ue,w.renderLists=me,w.shadowMap=ie,w.state=Ae,w.info=wt}ue();const fe=new py(w,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(Y,N,!1))},this.getSize=function(R){return R.set(Y,N)},this.setSize=function(R,k,W=!0){if(fe.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,N=k,t.width=Math.floor(R*G),t.height=Math.floor(k*G),W===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(Y*G,N*G).floor()},this.setDrawingBufferSize=function(R,k,W){Y=R,N=k,G=W,t.width=Math.floor(R*W),t.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,k,W,q){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,k,W,q),Ae.viewport(L.copy(oe).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Te)},this.setScissor=function(R,k,W,q){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,k,W,q),Ae.scissor(O.copy(Te).multiplyScalar(G).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(R){Ae.setScissorTest(Me=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,W=!0){let q=0;if(R){let B=!1;if(M!==null){const ce=M.texture.format;B=g.has(ce)}if(B){const ce=M.texture.type,ve=b.has(ce),we=he.getClearColor(),ye=he.getClearAlpha(),ke=we.r,ze=we.g,Le=we.b;ve?(m[0]=ke,m[1]=ze,m[2]=Le,m[3]=ye,U.clearBufferuiv(U.COLOR,0,m)):(p[0]=ke,p[1]=ze,p[2]=Le,p[3]=ye,U.clearBufferiv(U.COLOR,0,p))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT),W&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),he.dispose(),me.dispose(),Ne.dispose(),Ue.dispose(),D.dispose(),E.dispose(),ne.dispose(),F.dispose(),ge.dispose(),K.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",yu),fe.removeEventListener("sessionend",Mu),$i.stop()};function re(R){R.preventDefault(),Yo("WebGLRenderer: Context Lost."),T=!0}function Q(){Yo("WebGLRenderer: Context Restored."),T=!1;const R=wt.autoReset,k=ie.enabled,W=ie.autoUpdate,q=ie.needsUpdate,B=ie.type;ue(),wt.autoReset=R,ie.enabled=k,ie.autoUpdate=W,ie.needsUpdate=q,ie.type=B}function Se(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function We(R){const k=R.target;k.removeEventListener("dispose",We),Mt(k)}function Mt(R){ht(R),Ue.remove(R)}function ht(R){const k=Ue.get(R).programs;k!==void 0&&(k.forEach(function(W){K.releaseProgram(W)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,q,B,ce){k===null&&(k=Ie);const ve=B.isMesh&&B.matrixWorld.determinant()<0,we=Kp(R,k,W,q,B);Ae.setMaterial(q,ve);let ye=W.index,ke=1;if(q.wireframe===!0){if(ye=Z.getWireframeAttribute(W),ye===void 0)return;ke=2}const ze=W.drawRange,Le=W.attributes.position;let Qe=ze.start*ke,ut=(ze.start+ze.count)*ke;ce!==null&&(Qe=Math.max(Qe,ce.start*ke),ut=Math.min(ut,(ce.start+ce.count)*ke)),ye!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,ye.count)):Le!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Le.count));const Rt=ut-Qe;if(Rt<0||Rt===1/0)return;F.setup(B,q,we,W,ye);let Pt,mt=Oe;if(ye!==null&&(Pt=V.get(ye),mt=_e,mt.setIndex(Pt)),B.isMesh)q.wireframe===!0?(Ae.setLineWidth(q.wireframeLinewidth*je()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(B.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),Ae.setLineWidth(Fe*je()),B.isLineSegments?mt.setMode(U.LINES):B.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else B.isPoints?mt.setMode(U.POINTS):B.isSprite&&mt.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ga("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))mt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Fe=B._multiDrawStarts,Tt=B._multiDrawCounts,nt=B._multiDrawCount,vn=ye?V.get(ye).bytesPerElement:1,_s=Ue.get(q).currentProgram.getUniforms();for(let _n=0;_n<nt;_n++)_s.setValue(U,"_gl_DrawID",_n),mt.render(Fe[_n]/vn,Tt[_n])}else if(B.isInstancedMesh)mt.renderInstances(Qe,Rt,B.count);else if(W.isInstancedBufferGeometry){const Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,Fe);mt.renderInstances(Qe,Rt,Tt)}else mt.render(Qe,Rt)};function Qn(R,k,W){R.transparent===!0&&R.side===Kt&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,La(R,k,W),R.side=Yn,R.needsUpdate=!0,La(R,k,W),R.side=Kt):La(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),v=Ne.get(W),v.init(k),y.push(v),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(v.pushLight(B),B.castShadow&&v.pushShadow(B))}),R!==W&&R.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(v.pushLight(B),B.castShadow&&v.pushShadow(B))}),v.setupLights();const q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){const we=ce[ve];Qn(we,W,B),q.add(we)}else Qn(ce,W,B),q.add(ce)}),v=y.pop(),q},this.compileAsync=function(R,k,W=null){const q=this.compile(R,k,W);return new Promise(B=>{function ce(){if(q.forEach(function(ve){Ue.get(ve).currentProgram.isReady()&&q.delete(ve)}),q.size===0){B(R);return}setTimeout(ce,10)}Ye.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let On=null;function Yp(R){On&&On(R)}function yu(){$i.stop()}function Mu(){$i.start()}const $i=new Rp;$i.setAnimationLoop(Yp),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(R){On=R,fe.setAnimationLoop(R),R===null?$i.stop():$i.start()},fe.addEventListener("sessionstart",yu),fe.addEventListener("sessionend",Mu),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(k),k=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,k,M),v=Ne.get(R,y.length),v.init(k),y.push(v),xe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(xe,Wn,k.reversedDepth),se=this.localClippingEnabled,j=Ce.init(this.clippingPlanes,se),x=me.get(R,_.length),x.init(),_.push(x),fe.enabled===!0&&fe.isPresenting===!0){const ce=w.xr.getDepthSensingMesh();ce!==null&&pc(ce,k,-1/0,w.sortObjects)}pc(R,k,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(J,te),De=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,De&&he.addToRenderList(x,R),this.info.render.frame++,j===!0&&Ce.beginShadows();const W=v.state.shadowsArray;ie.render(W,R,k),j===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=x.opaque,B=x.transmissive;if(v.setupLights(),k.isArrayCamera){const ce=k.cameras;if(B.length>0)for(let ve=0,we=ce.length;ve<we;ve++){const ye=ce[ve];wu(q,B,R,ye)}De&&he.render(R);for(let ve=0,we=ce.length;ve<we;ve++){const ye=ce[ve];Su(x,R,ye,ye.viewport)}}else B.length>0&&wu(q,B,R,k),De&&he.render(R),Su(x,R,k);M!==null&&S===0&&(qe.updateMultisampleRenderTarget(M),qe.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(w,R,k),F.resetDefaultState(),C=-1,I=null,y.pop(),y.length>0?(v=y[y.length-1],j===!0&&Ce.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function pc(R,k,W,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){q&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xe);const ve=ne.update(R),we=R.material;we.visible&&x.push(R,ve,we,W,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){const ve=ne.update(R),we=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),pe.copy(ve.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(xe)),Array.isArray(we)){const ye=ve.groups;for(let ke=0,ze=ye.length;ke<ze;ke++){const Le=ye[ke],Qe=we[Le.materialIndex];Qe&&Qe.visible&&x.push(R,ve,Qe,W,pe.z,Le)}}else we.visible&&x.push(R,ve,we,W,pe.z,null)}}const ce=R.children;for(let ve=0,we=ce.length;ve<we;ve++)pc(ce[ve],k,W,q)}function Su(R,k,W,q){const{opaque:B,transmissive:ce,transparent:ve}=R;v.setupLightsView(W),j===!0&&Ce.setGlobalState(w.clippingPlanes,W),q&&Ae.viewport(L.copy(q)),B.length>0&&Da(B,k,W),ce.length>0&&Da(ce,k,W),ve.length>0&&Da(ve,k,W),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function wu(R,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[q.id]===void 0&&(v.state.transmissionRenderTarget[q.id]=new rn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?un:Kn,minFilter:Ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ce=v.state.transmissionRenderTarget[q.id],ve=q.viewport||L;ce.setSize(ve.z*w.transmissionResolutionScale,ve.w*w.transmissionResolutionScale);const we=w.getRenderTarget(),ye=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(ce),w.getClearColor(H),$=w.getClearAlpha(),$<1&&w.setClearColor(16777215,.5),w.clear(),De&&he.render(W);const ze=w.toneMapping;w.toneMapping=Ki;const Le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),j===!0&&Ce.setGlobalState(w.clippingPlanes,q),Da(R,W,q),qe.updateMultisampleRenderTarget(ce),qe.updateRenderTargetMipmap(ce),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,Rt=k.length;ut<Rt;ut++){const Pt=k[ut],{object:mt,geometry:Fe,material:Tt,group:nt}=Pt;if(Tt.side===Kt&&mt.layers.test(q.layers)){const vn=Tt.side;Tt.side=sn,Tt.needsUpdate=!0,Tu(mt,W,q,Fe,Tt,nt),Tt.side=vn,Tt.needsUpdate=!0,Qe=!0}}Qe===!0&&(qe.updateMultisampleRenderTarget(ce),qe.updateRenderTargetMipmap(ce))}w.setRenderTarget(we,ye,ke),w.setClearColor(H,$),Le!==void 0&&(q.viewport=Le),w.toneMapping=ze}function Da(R,k,W){const q=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ce=R.length;B<ce;B++){const ve=R[B],{object:we,geometry:ye,group:ke}=ve;let ze=ve.material;ze.allowOverride===!0&&q!==null&&(ze=q),we.layers.test(W.layers)&&Tu(we,k,W,ye,ze,ke)}}function Tu(R,k,W,q,B,ce){R.onBeforeRender(w,k,W,q,B,ce),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(w,k,W,q,R,ce),B.transparent===!0&&B.side===Kt&&B.forceSinglePass===!1?(B.side=sn,B.needsUpdate=!0,w.renderBufferDirect(W,k,q,B,R,ce),B.side=Yn,B.needsUpdate=!0,w.renderBufferDirect(W,k,q,B,R,ce),B.side=Kt):w.renderBufferDirect(W,k,q,B,R,ce),R.onAfterRender(w,k,W,q,B,ce)}function La(R,k,W){k.isScene!==!0&&(k=Ie);const q=Ue.get(R),B=v.state.lights,ce=v.state.shadowsArray,ve=B.state.version,we=K.getParameters(R,B.state,ce,k,W),ye=K.getProgramCacheKey(we);let ke=q.programs;q.environment=R.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(R.isMeshStandardMaterial?E:D).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",We),ke=new Map,q.programs=ke);let ze=ke.get(ye);if(ze!==void 0){if(q.currentProgram===ze&&q.lightsStateVersion===ve)return Eu(R,we),ze}else we.uniforms=K.getUniforms(R),R.onBeforeCompile(we,w),ze=K.acquireProgram(we,ye),ke.set(ye,ze),q.uniforms=we.uniforms;const Le=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=Ce.uniform),Eu(R,we),q.needsLights=$p(R),q.lightsStateVersion=ve,q.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=ze,q.uniformsList=null,ze}function Au(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Ho.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Eu(R,k){const W=Ue.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Kp(R,k,W,q,B){k.isScene!==!0&&(k=Ie),qe.resetTextureUnits();const ce=k.fog,ve=q.isMeshStandardMaterial?k.environment:null,we=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:dn,ye=(q.isMeshStandardMaterial?E:D).get(q.envMap||ve),ke=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ut=!!W.morphAttributes.color;let Rt=Ki;q.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Rt=w.toneMapping);const Pt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=Pt!==void 0?Pt.length:0,Fe=Ue.get(q),Tt=v.state.lights;if(j===!0&&(se===!0||R!==I)){const on=R===I&&q.id===C;Ce.setState(q,R,on)}let nt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Tt.state.version||Fe.outputColorSpace!==we||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==ye||q.fog===!0&&Fe.fog!==ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Ce.numPlanes||Fe.numIntersection!==Ce.numIntersection)||Fe.vertexAlphas!==ke||Fe.vertexTangents!==ze||Fe.morphTargets!==Le||Fe.morphNormals!==Qe||Fe.morphColors!==ut||Fe.toneMapping!==Rt||Fe.morphTargetsCount!==mt)&&(nt=!0):(nt=!0,Fe.__version=q.version);let vn=Fe.currentProgram;nt===!0&&(vn=La(q,k,B));let _s=!1,_n=!1,Rr=!1;const At=vn.getUniforms(),mn=Fe.uniforms;if(Ae.useProgram(vn.program)&&(_s=!0,_n=!0,Rr=!0),q.id!==C&&(C=q.id,_n=!0),_s||I!==R){Ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(U,"projectionMatrix",R.projectionMatrix),At.setValue(U,"viewMatrix",R.matrixWorldInverse);const gn=At.map.cameraPosition;gn!==void 0&&gn.setValue(U,le.setFromMatrixPosition(R.matrixWorld)),_t.logarithmicDepthBuffer&&At.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,_n=!0,Rr=!0)}if(B.isSkinnedMesh){At.setOptional(U,B,"bindMatrix"),At.setOptional(U,B,"bindMatrixInverse");const on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),At.setValue(U,"boneTexture",on.boneTexture,qe))}B.isBatchedMesh&&(At.setOptional(U,B,"batchingTexture"),At.setValue(U,"batchingTexture",B._matricesTexture,qe),At.setOptional(U,B,"batchingIdTexture"),At.setValue(U,"batchingIdTexture",B._indirectTexture,qe),At.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&At.setValue(U,"batchingColorTexture",B._colorsTexture,qe));const Cn=W.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Be.update(B,W,vn),(_n||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,At.setValue(U,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(mn.envMap.value=ye,mn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=vy()),_n&&(At.setValue(U,"toneMappingExposure",w.toneMappingExposure),Fe.needsLights&&Jp(mn,Rr),ce&&q.fog===!0&&Pe.refreshFogUniforms(mn,ce),Pe.refreshMaterialUniforms(mn,q,G,N,v.state.transmissionRenderTarget[R.id]),Ho.upload(U,Au(Fe),mn,qe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ho.upload(U,Au(Fe),mn,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(U,"center",B.center),At.setValue(U,"modelViewMatrix",B.modelViewMatrix),At.setValue(U,"normalMatrix",B.normalMatrix),At.setValue(U,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const on=q.uniformsGroups;for(let gn=0,mc=on.length;gn<mc;gn++){const Zi=on[gn];ge.update(Zi,vn),ge.bind(Zi,vn)}}return vn}function Jp(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function $p(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,k,W){const q=Ue.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ue.get(R.texture).__webglTexture=k,Ue.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const W=Ue.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const Zp=U.createFramebuffer();this.setRenderTarget=function(R,k=0,W=0){M=R,P=k,S=W;let q=!0,B=null,ce=!1,ve=!1;if(R){const ye=Ue.get(R);if(ye.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(ye.__webglFramebuffer===void 0)qe.setupRenderTarget(R);else if(ye.__hasExternalTextures)qe.rebindTextures(R,Ue.get(R.texture).__webglTexture,Ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Le=R.depthTexture;if(ye.__boundDepthTexture!==Le){if(Le!==null&&Ue.has(Le)&&(R.width!==Le.image.width||R.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(R)}}const ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);const ze=Ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?B=ze[k][W]:B=ze[k],ce=!0):R.samples>0&&qe.useMultisampledRTT(R)===!1?B=Ue.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[W]:B=ze,L.copy(R.viewport),O.copy(R.scissor),z=R.scissorTest}else L.copy(oe).multiplyScalar(G).floor(),O.copy(Te).multiplyScalar(G).floor(),z=Me;if(W!==0&&(B=Zp),Ae.bindFramebuffer(U.FRAMEBUFFER,B)&&q&&Ae.drawBuffers(R,B),Ae.viewport(L),Ae.scissor(O),Ae.setScissorTest(z),ce){const ye=Ue.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,W)}else if(ve){const ye=k;for(let ke=0;ke<R.textures.length;ke++){const ze=Ue.get(R.textures[ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ke,ze.__webglTexture,W,ye)}}else if(R!==null&&W!==0){const ye=Ue.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,W)}C=-1},this.readRenderTargetPixels=function(R,k,W,q,B,ce,ve,we=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve]),ye){Ae.bindFramebuffer(U.FRAMEBUFFER,ye);try{const ke=R.textures[we],ze=ke.format,Le=ke.type;if(!_t.textureFormatReadable(ze)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Le)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&W>=0&&W<=R.height-B&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we),U.readPixels(k,W,q,B,He.convert(ze),He.convert(Le),ce))}finally{const ke=M!==null?Ue.get(M).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,k,W,q,B,ce,ve,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(ye=ye[ve]),ye)if(k>=0&&k<=R.width-q&&W>=0&&W<=R.height-B){Ae.bindFramebuffer(U.FRAMEBUFFER,ye);const ke=R.textures[we],ze=ke.format,Le=ke.type;if(!_t.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we),U.readPixels(k,W,q,B,He.convert(ze),He.convert(Le),0);const ut=M!==null?Ue.get(M).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,ut);const Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Um(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.deleteBuffer(Qe),U.deleteSync(Rt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,W=0){const q=Math.pow(2,-W),B=Math.floor(R.image.width*q),ce=Math.floor(R.image.height*q),ve=k!==null?k.x:0,we=k!==null?k.y:0;qe.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,ve,we,B,ce),Ae.unbindTexture()};const Qp=U.createFramebuffer(),em=U.createFramebuffer();this.copyTextureToTexture=function(R,k,W=null,q=null,B=0,ce=null){ce===null&&(B!==0?(ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=B,B=0):ce=0);let ve,we,ye,ke,ze,Le,Qe,ut,Rt;const Pt=R.isCompressedTexture?R.mipmaps[ce]:R.image;if(W!==null)ve=W.max.x-W.min.x,we=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,ze=W.min.y,Le=W.isBox3?W.min.z:0;else{const Cn=Math.pow(2,-B);ve=Math.floor(Pt.width*Cn),we=Math.floor(Pt.height*Cn),R.isDataArrayTexture?ye=Pt.depth:R.isData3DTexture?ye=Math.floor(Pt.depth*Cn):ye=1,ke=0,ze=0,Le=0}q!==null?(Qe=q.x,ut=q.y,Rt=q.z):(Qe=0,ut=0,Rt=0);const mt=He.convert(k.format),Fe=He.convert(k.type);let Tt;k.isData3DTexture?(qe.setTexture3D(k,0),Tt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qe.setTexture2DArray(k,0),Tt=U.TEXTURE_2D_ARRAY):(qe.setTexture2D(k,0),Tt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const nt=U.getParameter(U.UNPACK_ROW_LENGTH),vn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),_s=U.getParameter(U.UNPACK_SKIP_PIXELS),_n=U.getParameter(U.UNPACK_SKIP_ROWS),Rr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Le);const At=R.isDataArrayTexture||R.isData3DTexture,mn=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const Cn=Ue.get(R),on=Ue.get(k),gn=Ue.get(Cn.__renderTarget),mc=Ue.get(on.__renderTarget);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,mc.__webglFramebuffer);for(let Zi=0;Zi<ye;Zi++)At&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(R).__webglTexture,B,Le+Zi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(k).__webglTexture,ce,Rt+Zi)),U.blitFramebuffer(ke,ze,ve,we,Qe,ut,ve,we,U.DEPTH_BUFFER_BIT,U.NEAREST);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||Ue.has(R)){const Cn=Ue.get(R),on=Ue.get(k);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,Qp),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,em);for(let gn=0;gn<ye;gn++)At?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Cn.__webglTexture,B,Le+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Cn.__webglTexture,B),mn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,ce,Rt+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,ce),B!==0?U.blitFramebuffer(ke,ze,ve,we,Qe,ut,ve,we,U.COLOR_BUFFER_BIT,U.NEAREST):mn?U.copyTexSubImage3D(Tt,ce,Qe,ut,Rt+gn,ke,ze,ve,we):U.copyTexSubImage2D(Tt,ce,Qe,ut,ke,ze,ve,we);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Tt,ce,Qe,ut,Rt,ve,we,ye,mt,Fe,Pt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ce,Qe,ut,Rt,ve,we,ye,mt,Pt.data):U.texSubImage3D(Tt,ce,Qe,ut,Rt,ve,we,ye,mt,Fe,Pt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Qe,ut,ve,we,mt,Fe,Pt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Qe,ut,Pt.width,Pt.height,mt,Pt.data):U.texSubImage2D(U.TEXTURE_2D,ce,Qe,ut,ve,we,mt,Fe,Pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,nt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_s),U.pixelStorei(U.UNPACK_SKIP_ROWS,_n),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rr),ce===0&&k.generateMipmaps&&U.generateMipmap(Tt),Ae.unbindTexture()},this.initRenderTarget=function(R){Ue.get(R).__webglFramebuffer===void 0&&qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qe.setTextureCube(R,0):R.isData3DTexture?qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qe.setTexture2DArray(R,0):qe.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){P=0,S=0,M=null,Ae.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class yy extends Kh{constructor(){super();const e=new it;e.deleteAttribute("uv");const t=new Ve({side:sn}),n=new Ve,i=new sr(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new ee(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Ko(e,n,6),o=new pt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new ee(e,Gs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new ee(e,Gs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new ee(e,Gs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new ee(e,Gs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new ee(e,Gs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new ee(e,Gs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Gs(r){return new eg({color:0,emissive:16777215,emissiveIntensity:r})}const Vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const My=new oc(-1,1,1,-1,0,1);class Sy extends vt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const wy=new Sy;class Ra{constructor(e){this._mesh=new ee(wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,My)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vh extends bs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ms.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ra(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $f extends bs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Ty extends bs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ay{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vh(Vo),this.copyPass.material.blending=qn,this.clock=new Cp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$f!==void 0&&(a instanceof $f?n=!0:a instanceof Ty&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ey extends bs{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Cy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vr extends bs{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(s,a,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new rn(s,a,{type:un});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new rn(s,a,{type:un});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=Cy;this.highPassUniforms=ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ms.clone(Vo.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new Et,this._fsQuad=new Ra(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ae(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}vr.BlurDirectionX=new ae(1,0);vr.BlurDirectionY=new ae(0,1);const Ry={name:"VignetteShader",uniforms:{tDiffuse:{value:null},offset:{value:1},darkness:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float offset;
		uniform float darkness;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			// Eskil's vignette

			vec4 texel = texture2D( tDiffuse, vUv );
			vec2 uv = ( vUv - vec2( 0.5 ) ) * vec2( offset );
			gl_FragColor = vec4( mix( texel.rgb, vec3( 1.0 - darkness ), dot( uv, uv ) ), texel.a );

		}`},po={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Py extends bs{constructor(){super(),this.uniforms=ms.clone(po.uniforms),this.material=new Q0({name:po.name,uniforms:this.uniforms,vertexShader:po.vertexShader,fragmentShader:po.fragmentShader}),this._fsQuad=new Ra(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const mo={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class Iy extends bs{constructor(e,t,n){super(),this.scene=e,this.camera=t;const i=n.focus!==void 0?n.focus:1,s=n.aperture!==void 0?n.aperture:.025,a=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new rn(1,1,{minFilter:$t,magFilter:$t,type:un}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Sp,this._materialDepth.depthPacking=ap,this._materialDepth.blending=qn;const o=ms.clone(mo.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=i,o.aspect.value=t.aspect,o.aperture.value=s,o.maxblur.value=a,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new xt({defines:Object.assign({},mo.defines),uniforms:o,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this.uniforms=o,this._fsQuad=new Ra(this.materialBokeh),this._oldClearColor=new be}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);const i=e.getClearAlpha(),s=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(i),e.autoClear=s}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}class hc extends ee{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Yt;const n=this,i=t.color!==void 0?new be(t.color):new be(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||hc.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new ai,u=new A,f=new A,d=new A,g=new Ee,b=new A(0,0,-1),m=new tt,p=new A,x=new A,v=new tt,_=new Ee,y=this.camera,w=new rn(s,a,{samples:l,type:un}),T=new xt({name:c.name!==void 0?c.name:"unspecified",uniforms:ms.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(P,S,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(M.matrixWorld),b.set(0,0,-1),b.applyMatrix4(g),b.add(d),x.subVectors(f,b),x.reflect(u).negate(),x.add(f),y.position.copy(p),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(u),y.lookAt(x),y.far=M.far,y.updateMatrixWorld(),y.projectionMatrix.copy(M.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(y.projectionMatrix),_.multiply(y.matrixWorldInverse),_.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(y.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const I=y.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-o,I.elements[14]=m.w,n.visible=!1;const L=P.getRenderTarget(),O=P.xr.enabled,z=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(w),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(S,y),P.xr.enabled=O,P.shadowMap.autoUpdate=z,P.setRenderTarget(L);const H=M.viewport;H!==void 0&&P.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}hc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function va(r,e,t){const n=document.createElement("canvas");return n.width=r,n.height=e,t(n.getContext("2d"),r,e),n}function lr(r,e,t){const n=new an(r);return n.colorSpace=e?bt:Si,n.wrapS=n.wrapT=fi,n.anisotropy=8,t&&n.repeat.set(t[0],t[1]),n}function Dy(r,e){const t=r.width,n=r.height,i=r.getContext("2d").getImageData(0,0,t,n).data,s=document.createElement("canvas");s.width=t,s.height=n;const a=s.getContext("2d"),o=a.createImageData(t,n),c=(l,h)=>i[((h+n)%n*t+(l+t)%t)*4]/255;for(let l=0;l<n;l++)for(let h=0;h<t;h++){const u=(c(h+1,l)-c(h-1,l))*e,f=(c(h,l+1)-c(h,l-1))*e,d=Math.hypot(u,f,1),g=(l*t+h)*4;o.data[g]=(-u/d*.5+.5)*255,o.data[g+1]=(f/d*.5+.5)*255,o.data[g+2]=(1/d*.5+.5)*255,o.data[g+3]=255}return a.putImageData(o,0,0),s}function Zf(r){const t=r.perTex,n=512/t,i=4,s=va(512,512,o=>{o.fillStyle=r.grout,o.fillRect(0,0,512,512);for(let c=0;c<t;c++)for(let l=0;l<t;l++){const h=Math.random()*10-5;o.fillStyle=r.color,o.fillRect(c*n+i/2,l*n+i/2,n-i,n-i),o.fillStyle=h>0?`rgba(255,255,255,${h/120})`:`rgba(0,0,0,${-h/90})`,o.fillRect(c*n+i/2,l*n+i/2,n-i,n-i)}for(let c=0;c<90;c++){const l=Math.random()*512,h=Math.random()*512,u=20+Math.random()*90,f=o.createLinearGradient(l,h,l,h+u),d=r.streak??"120,110,100";f.addColorStop(0,`rgba(${d},0.10)`),f.addColorStop(1,`rgba(${d},0)`),o.fillStyle=f,o.fillRect(l,h,1+Math.random()*2,u)}}),a=va(512,512,o=>{o.fillStyle="#000",o.fillRect(0,0,512,512);for(let c=0;c<t;c++)for(let l=0;l<t;l++)o.fillStyle="#9a9a9a",o.fillRect(c*n+i/2,l*n+i/2,n-i,n-i),o.fillStyle="#fff",o.fillRect(c*n+i/2+2,l*n+i/2+2,n-i-4,n-i-4)});return new Ve({map:lr(s,!0,r.repeat),normalMap:lr(Dy(a,2.5),!1,r.repeat),normalScale:new ae(.8,.8),roughness:r.roughness??.18,metalness:0})}function Qf(r,e=1){const n=va(512,512,i=>{i.fillStyle="#9ea2a6",i.fillRect(0,0,512,512);for(let s=0;s<1400;s++){const a=Math.random()*512,o=140+Math.random()*60;i.fillStyle=`rgba(${o},${o+2},${o+5},${.08+Math.random()*.1})`,i.fillRect(0,a,512,1)}for(let s=0;s<e;s++){const a=s*512/e;i.fillStyle="rgba(20,20,22,0.85)",i.fillRect(a,0,3,512),i.fillStyle="rgba(255,255,255,0.25)",i.fillRect(a+3,0,1,512)}i.fillStyle="rgba(60,62,66,0.9)";for(let s=0;s<e;s++)for(let a=24;a<512;a+=64)i.beginPath(),i.arc(s*512/e+12,a,3,0,7),i.fill()});return new Ve({map:lr(n,!0,r),metalness:.9,roughness:.38,color:14211806})}function Ly(r){const t=va(1024,1024,c=>{c.fillStyle="#5b5c5e",c.fillRect(0,0,1024,1024);for(let l=0;l<2500;l++){const h=70+Math.random()*50,u=Math.random()*30+2;c.fillStyle=`rgba(${h},${h},${h+2},${Math.random()*.12})`,c.beginPath(),c.arc(Math.random()*1024,Math.random()*1024,u,0,7),c.fill()}for(let l=0;l<40;l++){const h=Math.random()*1024,u=Math.random()*1024,f=40+Math.random()*140,d=c.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,"rgba(25,25,28,0.35)"),d.addColorStop(1,"rgba(25,25,28,0)"),c.fillStyle=d,c.fillRect(h-f,u-f,f*2,f*2)}c.fillStyle="rgba(25,25,27,0.9)",c.fillRect(0,0,1024,4),c.fillRect(0,0,4,1024)}),n=512,i=va(n,n,c=>{c.fillStyle="#ececec",c.fillRect(0,0,n,n);for(let l=0;l<28;l++){const h=Math.random()*n,u=Math.random()*n,f=30+Math.random()*110;for(const[d,g]of[[0,0],[n,0],[-n,0],[0,n],[0,-n]]){const b=c.createRadialGradient(h+d,u+g,0,h+d,u+g,f);b.addColorStop(0,"rgba(70,70,70,0.9)"),b.addColorStop(.6,"rgba(110,110,110,0.5)"),b.addColorStop(1,"rgba(236,236,236,0)"),c.fillStyle=b,c.fillRect(h+d-f,u+g-f,f*2,f*2)}}}),s=[r[0]/2.5,r[1]/2.5],a=lr(i,!1,s),o=lr(i,!1,s);return new Ve({map:lr(t,!0,r),roughness:.75,roughnessMap:o,metalness:.1,transparent:!0,opacity:1,alphaMap:a})}const _a=new Ve({color:13225168,metalness:.9,roughness:.3}),_h=new Ve({color:1776670,roughness:.55}),ed=new Ve({color:1315860,roughness:.7}),yh=new Ve({color:13112350,roughness:.35,metalness:.2}),Uy=new Ve({color:15906565,roughness:.45});function Ny(){const r=document.createElement("canvas");r.width=256,r.height=320;const e=r.getContext("2d");e.fillStyle="#04121c",e.fillRect(0,0,256,320),e.fillStyle="#39d0ff",e.font="bold 34px Arial",e.textAlign="center",e.fillText("МОЙКА",128,50),e.font="bold 64px Arial",e.fillStyle="#ffffff",e.fillText("05:00",128,130);const t=[["ПЕНА","#ff4fa3"],["ВОДА","#39d0ff"],["ВОСК","#ffcf3a"],["СУШКА","#7dff8a"]];e.font="bold 26px Arial",t.forEach(([i,s],a)=>{e.fillStyle=s,e.fillRect(24,160+a*38,22,22),e.fillStyle="#dfe9ef",e.textAlign="left",e.fillText(i,60,180+a*38)});const n=new an(r);return n.colorSpace=bt,n}const td=Ny();function Fy(){const r=new yt,e=new ee(new it(.75,1.7,.32),_a);e.position.y=.85;const t=new ee(new it(.85,.12,.42),yh);t.position.set(0,1.76,.04);const n=new ee(new It(.42,.52),new Ve({map:td,emissive:16777215,emissiveMap:td,emissiveIntensity:.9,roughness:.2}));n.position.set(0,1.28,.165),r.add(e,t,n),[16732067,3789055,16764730,8257418].forEach((l,h)=>{const u=new ee(new Ct(.045,.045,.03,20),new Ve({color:l,emissive:l,emissiveIntensity:.6}));u.rotation.x=Math.PI/2,u.position.set(-.24+h*.16,.86,.17),r.add(u)});const s=new ee(new it(.18,.05,.02),_h);s.position.set(0,.68,.17),r.add(s);const a=new ee(new it(.1,.24,.1),_h);a.position.set(.44,1.05,.05);const o=new ee(new Ct(.018,.018,.9,10),_a);o.position.set(.44,.62,.05);const c=new ee(new it(.06,.18,.05),yh);return c.position.set(.44,1.1,.1),r.add(a,o,c),r}function Oy(){const r=new yt,e=new ee(new it(.5,.5,.06),_a),t=new ee(new Ct(.2,.2,.16,28),yh);t.rotation.x=Math.PI/2,t.position.z=.12;const n=new ee(new ba(.22,.045,10,36),ed);n.position.z=.12;const i=n.clone();i.position.z=.17;const s=new ac([new A(.2,-.05,.15),new A(.3,-.6,.2),new A(.1,-1.1,.22),new A(-.15,-.9,.2)]),a=new ee(new Xi(s,40,.025,8),ed),o=new ee(new it(.06,.2,.05),Uy);return o.position.set(-.17,-.82,.2),o.rotation.z=.5,r.add(e,t,n,i,a,o),r}function ky(r,e=.7){const t=new yt,n=new ee(new it(r,e+.12,.06),_a);t.add(n);const i=Math.round(r/1.5),s=new Ve({color:13624303,emissive:12376298,emissiveIntensity:.22,roughness:.15,metalness:0});for(let a=0;a<i;a++){const o=new ee(new It(r/i-.08,e),s);o.position.set(-r/2+(a+.5)*(r/i),0,.035),t.add(o)}return t}function nd(r,e=.05){const t=new yt,n=new ee(new Ct(e,e,r,14),_a);n.rotation.z=Math.PI/2,t.add(n);for(let i=-r/2+1;i<r/2;i+=2.5){const s=new ee(new it(.06,e*2.6,e*2.6),_h);s.position.x=i,t.add(s)}return t}function By(){const r=document.createElement("canvas");r.width=64,r.height=256;const e=r.getContext("2d");e.fillStyle="#f2b705",e.fillRect(0,0,64,256),e.fillStyle="#151515";for(let n=-64;n<256;n+=48)e.beginPath(),e.moveTo(0,n),e.lineTo(64,n+64),e.lineTo(64,n+88),e.lineTo(0,n+24),e.fill();const t=new an(r);return t.colorSpace=bt,new ee(new it(.35,1.1,.35),new Ve({map:t,roughness:.5}))}const il=.6,Lt=16,Ut=10.5,Sn=14,ds=-36,ki=Sn-ds,os=(Sn+ds)/2,sl=(r,e,t)=>r+(e-r)*t;function Gi(r,e,t,n=!0){const i=document.createElement("canvas");i.width=r,i.height=e,t(i.getContext("2d"),r,e);const s=new an(i);return n&&(s.colorSpace=bt),s.anisotropy=8,s}function go(r,e,t){const n=[],i=(o,c)=>n.push(new A(o,c,0)),s=-r/2,a=r/2;for(let o=0;o<=10;o++)i(s,sl(0,e-t,o/10));for(let o=1;o<=16;o++){const c=Math.PI-o/16*(Math.PI/2);i(s+t+Math.cos(c)*t,e-t+Math.sin(c)*t)}for(let o=1;o<10;o++)i(sl(s+t,a-t,o/10),e);for(let o=0;o<=16;o++){const c=Math.PI/2-o/16*(Math.PI/2);i(a-t+Math.cos(c)*t,e-t+Math.sin(c)*t)}for(let o=1;o<=10;o++)i(a,sl(e-t,0,o/10));return new ac(n,!1,"catmullrom",.1)}function rl(r,e,t,n){const i=Gi(512,Math.round(512*t/e),(s,a,o)=>{s.strokeStyle=s.fillStyle="#fff",s.lineCap=s.lineJoin="round",s.shadowColor="#fff",s.shadowBlur=18,r(s,a,o),s.shadowBlur=6,r(s,a,o)},!1);return new ee(new It(e,t),new Et({map:i,color:n,transparent:!0,blending:Xn,depthWrite:!1,toneMapped:!1}))}class cu{group=new yt;brushes=[];reflector;mirrorScale=.35;keySpot;shadowCatcher;dust;frame=0;mirrorFrame=-1;frontDoor;frontDoorH=5.2;brushesOn=!1;rain;rainSeed;rainT=0;constructor(e,t,n,i){e.add(this.group),this.group.scale.setScalar(il),e.background=new be(459268),e.fog=new Yh(1840664,.016),this.reflector=new hc(new It(Lt,ki),{textureWidth:t*i*.35,textureHeight:n*i*.35,color:6052956,clipBias:.003}),this.reflector.rotation.x=-Math.PI/2,this.reflector.position.set(0,0,os),this.group.add(this.reflector);const s=new ee(new It(Lt,ki),Ly([Lt/4,ki/4]));s.rotation.x=-Math.PI/2,s.position.set(0,.004,os),s.receiveShadow=!0,this.group.add(s),this.shadowCatcher=new ee(new It(Lt,24),new Z0({color:327939,opacity:.62})),this.shadowCatcher.rotation.x=-Math.PI/2,this.shadowCatcher.position.set(0,.012,0),this.shadowCatcher.receiveShadow=!0,this.shadowCatcher.renderOrder=1,this.group.add(this.shadowCatcher);const a=[s,this.shadowCatcher];{const N=Gi(256,32,(J,te,oe)=>{J.fillStyle="#111",J.fillRect(0,0,te,oe),J.fillStyle="#3a3a3e";for(let Te=0;Te<te;Te+=8)J.save(),J.translate(Te,0),J.transform(1,0,-.5,1,0,0),J.fillRect(0,2,3,oe-4),J.restore()});N.wrapS=fi,N.repeat.set(10,1);const G=new ee(new It(Lt,.35),new Ve({map:N,metalness:.8,roughness:.4}));G.rotation.x=-Math.PI/2,G.position.set(0,.008,2.6),this.group.add(G),a.push(G)}const o=this.reflector.onBeforeRender;this.reflector.onBeforeRender=(...N)=>{if(this.mirrorFrame!==this.frame){this.mirrorFrame=this.frame;for(const G of a)G.userData.v=G.visible,G.visible=!1;o.apply(this.reflector,N);for(const G of a)G.visible=G.userData.v}};const c=1.2,l=(N,G)=>Zf({color:"#121214",grout:"#34353a",perTex:4,repeat:[N/1.2,G/1.2],roughness:.1,streak:"170,170,180"}),h=N=>Qf([N/2.4,1],2),u=N=>{const G=new yt,J=new ee(new It(N,Ut-c),l(N,Ut-c));J.position.y=c+(Ut-c)/2;const te=new ee(new It(N,c),h(N));te.position.y=c/2;const oe=new ee(new it(N,.06,.05),new Ve({color:13225168,metalness:.9,roughness:.3}));return oe.position.set(0,c,.025),G.add(J,te,oe),G},f=Qf([1,3]);for(const N of[-1,1]){const G=u(ki);G.position.set(N*Lt/2,0,os),G.rotation.y=-N*Math.PI/2,this.group.add(G);const J=(oe,Te,Me)=>{oe.position.set(N*Lt/2-N*.01,Me,Te),oe.rotation.y=-N*Math.PI/2,this.group.add(oe)},te=ky(ki-4);J(te,os,Ut-.9),J(nd(ki-1),os,2.5),J(nd(ki-1,.035),os,2.7);for(let oe=Sn-3;oe>ds+2;oe-=6){const Te=new ee(new it(.5,Ut,.3),f);J(Te,oe,Ut/2);const Me=By();J(Me,oe,.55),Me.translateZ(.3)}for(const oe of[-3.6,-12.6,-21.6]){const Te=Fy();J(Te,oe,0),Te.translateZ(.17);const Me=Oy();J(Me,oe-1.8,2),Me.translateZ(.04)}}{const N=new Ve({color:12106946,roughness:.35,metalness:.9}),G=new Ve({color:14702362,roughness:.55}),J=new Ve({color:1990584,roughness:.5}),te=new yt;for(const j of[-.24,.24]){const se=new ee(new it(.05,2.1,.08),N);se.position.set(j,1.05,0),te.add(se)}for(let j=0;j<7;j++){const se=new ee(new it(.48,.03,.1),N);se.position.set(0,.25+j*.28,0),te.add(se)}te.position.set(-Lt/2+.45,0,2.6),te.rotation.set(0,Math.PI/2,-.18),te.rotation.order="YXZ",te.rotation.x=-.2;const oe=new ee(new Ct(.17,.14,.32,20,1,!0),J);oe.position.set(-Lt/2+1.1,.16,1.2);const Te=new ee(new rc(.14,20),J);Te.rotation.x=-Math.PI/2,Te.position.set(-Lt/2+1.1,.01,1.2);const Me=new ee(new it(.16,.07,.1),new Ve({color:16765498,roughness:.9}));Me.position.set(-Lt/2+1.1,.33,1.2),Me.rotation.y=.5;const X=new yt;for(const j of[.25,.85]){const se=new ee(new it(.9,.04,.5),G);se.position.y=j,X.add(se)}for(const j of[-.42,.42])for(const se of[-.22,.22]){const xe=new ee(new Ct(.015,.015,.9),N);xe.position.set(j,.5,se),X.add(xe);const le=new ee(new Aa(.04,10,8),new Ve({color:1118481}));le.position.set(j,.04,se),X.add(le)}for(const[j,se]of[[-.25,15263976],[0,2792778],[.22,14163498]]){const xe=new ee(new Ct(.06,.06,.3,12),new Ve({color:se,roughness:.3}));xe.position.set(j,1.02,0),X.add(xe)}X.position.set(Lt/2-.7,0,2.4),X.rotation.y=-Math.PI/2+.2,this.group.add(te,oe,Te,Me,X)}const d=new ee(new It(Lt,ki),new Ve({color:3816512,roughness:.45,metalness:.7}));d.rotation.x=Math.PI/2,d.position.set(0,Ut,os),this.group.add(d);const g=new Et({color:new be(1.35,1.35,1.4),toneMapped:!1}),b=new it(2.6,.05,.22);for(let N=Sn-2;N>ds;N-=4.5)for(const G of[-2.6,2.6]){const J=new ee(b,g);J.position.set(G,Ut-.08,N),this.group.add(J)}const m=new Ve({color:14277087,metalness:1,roughness:.12});{const N=new ee(new Ct(.11,.11,Lt-1,20),m);N.rotation.z=Math.PI/2,N.position.set(0,Ut-.9,.3),this.group.add(N);for(const G of[-5.2,5.2]){const J=new ee(new Ct(.08,.08,.9,16),m);J.position.set(G,Ut-1.3,.3);const te=new ee(new Ct(.15,.1,.12,20),new Et({color:new be(1.7,.1,.12),toneMapped:!1}));te.position.set(G,Ut-1.78,.3),this.group.add(J,te)}}const p=Gi(512,384,(N,G,J)=>{N.fillStyle="#1b1719",N.fillRect(0,0,G,J);for(let te=0;te<J;te+=10)N.fillStyle=te%20?"#252022":"#141012",N.fillRect(0,te,G,5);for(let te=0;te<6;te++){const oe=N.createLinearGradient(0,120,0,150);oe.addColorStop(0,"#ffb4a8"),oe.addColorStop(1,"#ff6b5e"),N.fillStyle=oe,N.fillRect(40+te*75,118,62,30)}}),x=new Ve({map:p,emissive:16777215,emissiveMap:p,emissiveIntensity:.18,roughness:.6}),v=7,_=5.2;{const N=u(Lt);N.position.set(0,0,ds+.01);const G=new ee(new It(v,_),x);G.position.set(0,_/2,ds+.04),this.group.add(N,G)}{const N=(Lt-v)/2;for(const pe of[-1,1]){const Ie=u(N);Ie.position.set(pe*(v/2+N/2),0,Sn-.01),Ie.rotation.y=Math.PI,this.group.add(Ie)}const G=new ee(new It(v,Ut-_),Zf({color:"#121214",grout:"#34353a",perTex:4,repeat:[v/1.2,(Ut-_)/1.2],roughness:.1,streak:"170,170,180"}));G.position.set(0,_+(Ut-_)/2,Sn-.01),G.rotation.y=Math.PI,this.group.add(G),this.frontDoor=new ee(new It(v,_),x),this.frontDoor.position.set(0,_/2,Sn-.04),this.frontDoor.rotation.y=Math.PI,this.frontDoorH=_,this.group.add(this.frontDoor);const J=new ee(new It(v+6,10),new Ve({color:526604,roughness:.15,metalness:.5}));J.rotation.x=-Math.PI/2,J.position.set(0,-.005,Sn+5);const te=Gi(64,256,(pe,Ie,De)=>{const je=pe.createLinearGradient(0,0,0,De);je.addColorStop(0,"#04050a"),je.addColorStop(.45,"#0e1220"),je.addColorStop(.68,"#2a2836"),je.addColorStop(.78,"#161822"),je.addColorStop(1,"#07080c"),pe.fillStyle=je,pe.fillRect(0,0,Ie,De)}),oe=new ee(new It(v+14,Ut+4),new Et({map:te,fog:!1}));oe.position.set(0,(Ut+4)/2-1,Sn+10),oe.rotation.y=Math.PI,this.group.add(J,oe);const Te=Gi(64,64,(pe,Ie)=>{const De=pe.createRadialGradient(Ie/2,Ie/2,0,Ie/2,Ie/2,Ie/2);De.addColorStop(0,"rgba(255,255,255,1)"),De.addColorStop(.4,"rgba(255,255,255,0.6)"),De.addColorStop(1,"rgba(255,255,255,0)"),pe.fillStyle=De,pe.fillRect(0,0,Ie,Ie)}),Me=[16756832,16756832,6281424,16724040,16767136];let X=7;const j=()=>(X=X*16807%2147483647)/2147483647;for(let pe=0;pe<14;pe++){const Ie=new Mr(new xs({map:Te,color:Me[pe%Me.length],transparent:!0,opacity:.08+j()*.12,depthWrite:!1,fog:!1,blending:Xn})),De=1.1+j()*1.4;Ie.scale.set(De,De,1),Ie.position.set((j()-.5)*(v+4),.6+j()*2.6,Sn+6+j()*3),this.group.add(Ie)}const se=300,xe=new Float32Array(se*6);this.rainSeed=new Float32Array(se*3);for(let pe=0;pe<se;pe++)this.rainSeed[pe*3]=(j()-.5)*7,this.rainSeed[pe*3+1]=j()*5,this.rainSeed[pe*3+2]=Sn+.3+j()*5.7;const le=new vt;le.setAttribute("position",new St(xe,3)),this.rain=new sc(le,new Zh({color:10465480,transparent:!0,opacity:.35,fog:!1})),this.rain.frustumCulled=!1,this.group.add(this.rain),this.stepRain(0)}const y=new Et({color:new be(2.4,.07,.12),toneMapped:!1}),w=new Et({color:new be(1.7,1.6,1.65),toneMapped:!1}),T=new Et({color:new be(.9,.03,.05),toneMapped:!1}),P=new Et({color:new be(.6,.58,.6),toneMapped:!1}),S=Gi(64,256,(N,G,J)=>{N.fillStyle="#111",N.fillRect(0,0,G,J),N.fillStyle="#d0121e";for(let te=-G;te<J;te+=40)N.beginPath(),N.moveTo(0,te),N.lineTo(G,te+G),N.lineTo(G,te+G+20),N.lineTo(0,te+20),N.fill()}),M=(N,G,J=!1)=>{const te=J?T:y,oe=J?P:w,Te=new yt,Me=11.8,X=6.3,j=1.3;Te.add(new ee(new Xi(go(Me,X,j),200,.22,12),m));const se=new ee(new Xi(go(Me-.62,X-.31,j-.3),200,.05,8),te);se.position.z=.12;const xe=new ee(new Xi(go(Me+.6,X+.3,j+.3),200,.04,8),te);xe.position.z=.05;const le=new ee(new Xi(go(Me-1.1,X-.55,j-.5),200,.03,8),oe);le.position.z=.1,Te.add(se,xe,le);for(const pe of[-1,1]){const Ie=new ee(new it(.55,1,.55),new Ve({map:S,roughness:.4}));if(Ie.position.set(pe*Me/2,.5,0),Te.add(Ie),G){const De=new sr(16716848,1.4,6,1.8);De.position.set(pe*(Me/2-.6),3.2,.6),Te.add(De)}}Te.position.z=N,this.group.add(Te)};M(13,!1,!0),M(-13,!0),M(-22,!1),M(-30,!1);const C=rl((N,G,J)=>{N.lineWidth=14;const te=G/2,oe=J/2;N.beginPath(),N.moveTo(te-200,oe),N.bezierCurveTo(te-120,oe-90,te-50,oe-110,te,oe-60),N.bezierCurveTo(te+50,oe-110,te+120,oe-90,te+200,oe),N.bezierCurveTo(te+120,oe+120,te-120,oe+120,te-200,oe),N.stroke(),N.beginPath(),N.moveTo(te-180,oe),N.bezierCurveTo(te-60,oe+20,te+60,oe+20,te+180,oe),N.stroke()},1.9,1,new be(2,.08,.14));C.position.set(-Lt/2+.05,3.6,2),C.rotation.y=Math.PI/2;const I=rl(N=>{N.lineWidth=10,N.strokeRect(150,250,210,70),N.beginPath(),N.moveTo(180,250),N.lineTo(215,195),N.lineTo(300,195),N.lineTo(335,250),N.stroke(),N.beginPath(),N.arc(195,330,22,0,7),N.stroke(),N.beginPath(),N.arc(315,330,22,0,7),N.stroke(),N.beginPath(),N.moveTo(255,40),N.lineTo(255,80),N.stroke(),N.beginPath(),N.arc(255,105,40,Math.PI,0),N.closePath(),N.stroke();for(let G=0;G<9;G++){const J=205+G*12.5;N.fillRect(J,140+G%3*12,5,5),N.fillRect(J-6,168+G%2*10,5,5)}N.font="bold italic 92px Arial Black, Arial",N.textAlign="center",N.fillText("WASH",255,470)},1.6,1.6,new be(1.5,1.45,1.5));I.position.set(Lt/2-.05,3.7,2),I.rotation.y=-Math.PI/2;const L=rl((N,G,J)=>{N.font="italic 900 150px Arial Black, Arial",N.textAlign="center",N.lineWidth=9,N.strokeText("ROBO WASH",G/2,J/2+50)},6.5,1.3,new be(2.2,.1,.18));L.position.set(0,Ut-2.2,ds+.1);const O=L.clone();O.position.set(0,Ut-2.2,Sn-.1),O.rotation.y=Math.PI,this.group.add(C,I,L,O);const z=(N=5.4,G=.85)=>{const J=new yt;J.add(new ee(new Ct(.1,.1,N+.9,12),m));const te=new ee(new Ct(.25,.25,.25,20),m);te.position.y=N/2+.3,J.add(te);const oe=40,Te=26,Me=new it(.05,.11,G);Me.translate(0,0,G/2);const X=new Ve({color:16716836,emissive:6946824,roughness:.5}),j=new Ve({color:1381653,roughness:.55,metalness:.2}),se=oe/2*Te,xe=[new Ko(Me,X,se),new Ko(Me,j,se)],le=[0,0],pe=new Ee,Ie=new Pi,De=new Nn;for(let je=0;je<oe;je++){const U=Math.floor(je/4)%2,$e=-N/2+je/(oe-1)*N;for(let Ye=0;Ye<Te;Ye++)De.set((Math.random()-.5)*.35,Ye/Te*Math.PI*2+je*.37,(Math.random()-.5)*.4),Ie.setFromEuler(De),pe.compose(new A(0,$e,0),Ie,new A(1,1,.8+Math.random()*.3)),le[U]<se&&xe[U].setMatrixAt(le[U]++,pe)}return xe.forEach((je,U)=>{je.count=le[U],J.add(je)}),J};for(const[N,G]of[[-6.4,-17],[6.4,-17],[-6.4,-26],[6.4,-26]]){const J=z();J.position.set(N,3,G),this.group.add(J),this.brushes.push({g:J,speed:1.2*Math.sign(N)})}this.group.add(new _g(3814456,.55)),this.group.add(new gg(15660287,2757656,.6));for(const N of[-Lt/2+1.5,Lt/2-1.5])for(const G of[4,-8]){const J=new sr(15134975,1.4,8,1.6);J.position.set(N,Ut-1.2,G),this.group.add(J)}const H=new aa(16773876,13,12,.42,.55,1.6);H.position.set(.5,Ut-.3,2.6),H.target.position.set(0,.6,0),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.bias=-4e-4,H.shadow.normalBias=.03,H.shadow.radius=4,H.shadow.camera.near=1,H.shadow.camera.far=14,this.group.add(H,H.target),this.keySpot=H;{const N=Ut-.3,G=Math.tan(.42)*N*1.05,J=Gi(4,128,(xe,le,pe)=>{const Ie=xe.createLinearGradient(0,0,0,pe);Ie.addColorStop(0,"rgba(255,240,244,0.9)"),Ie.addColorStop(.5,"rgba(255,230,236,0.35)"),Ie.addColorStop(1,"rgba(255,220,230,0)"),xe.fillStyle=Ie,xe.fillRect(0,0,le,pe)}),te=new ee(new tu(G,N,48,1,!0),new Et({map:J,transparent:!0,opacity:.07,depthWrite:!1,blending:Xn,side:Kt,fog:!1})),oe=H.position.clone(),Te=H.target.position.clone().setY(0);te.position.copy(oe).lerp(Te,.5),te.quaternion.setFromUnitVectors(new A(0,-1,0),Te.clone().sub(oe).normalize()),te.renderOrder=3,this.group.add(te),a.push(te);const Me=260,X=new Float32Array(Me*3);for(let xe=0;xe<Me;xe++){const le=Math.random()*Math.PI*2,pe=Math.sqrt(Math.random())*G*.8,Ie=Math.random()*N;X[xe*3]=Te.x+Math.cos(le)*pe*(1-Ie/N*.7),X[xe*3+1]=Ie,X[xe*3+2]=Te.z+Math.sin(le)*pe*(1-Ie/N*.7)}const j=new vt;j.setAttribute("position",new St(X,3));const se=Gi(32,32,(xe,le)=>{const pe=xe.createRadialGradient(le/2,le/2,0,le/2,le/2,le/2);pe.addColorStop(0,"rgba(255,255,255,1)"),pe.addColorStop(1,"rgba(255,255,255,0)"),xe.fillStyle=pe,xe.fillRect(0,0,le,le)});this.dust=new Sr(j,new Ta({map:se,size:.035,transparent:!0,opacity:.45,depthWrite:!1,blending:Xn,color:16771310})),this.group.add(this.dust),a.push(this.dust)}const $=new sr(16720704,5,5,1.6);$.position.set(0,2.6,-2.8);const Y=new sr(16766172,3,6,1.8);Y.position.set(-2.5,2.2,4.5),this.group.add($,Y)}setFrontDoor(e){this.frontDoor.position.y=this.frontDoorH/2+e*this.frontDoorH}static entranceZ=(Sn+3)*il;static halfWidth=Lt/2*il;resize(e,t,n){this.reflector.getRenderTarget().setSize(e*n*this.mirrorScale,t*n*this.mirrorScale)}stepRain(e){if(!this.rain||!this.rainSeed)return;this.rainT+=e;const t=this.rain.geometry.getAttribute("position"),n=t.array,i=this.rainSeed,s=i.length/3;for(let a=0;a<s;a++){const o=5-(i[a*3+1]+this.rainT*9)%5,c=i[a*3]+(5-o)*.18,l=a*6;n[l]=c,n[l+1]=o,n[l+2]=i[a*3+2],n[l+3]=c+.05,n[l+4]=o-.28,n[l+5]=i[a*3+2]}t.needsUpdate=!0}update(e){if(this.frame++,this.stepRain(e),this.dust&&(this.dust.rotation.y+=e*.03,this.dust.position.y=Math.sin(this.frame*.004)*.15),!!this.brushesOn)for(const t of this.brushes)t.g.rotation.y+=t.speed*e*4}}const zy={uniforms:{tDiffuse:{value:null},contrast:{value:1.08},saturation:{value:1.1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float contrast, saturation; varying vec2 vUv;
    void main(){
      vec4 t = texture2D(tDiffuse, vUv); vec3 c = max(t.rgb, vec3(1e-5));
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = max(mix(vec3(l), c, saturation), vec3(1e-5)); // saturation can push a channel below zero -> NaN in pow
      float k = smoothstep(0.02, 0.5, l);
      c *= mix(vec3(0.93, 0.98, 1.07), vec3(1.05, 1.0, 0.96), k);
      c = pow(c / 0.18, vec3(contrast)) * 0.18;
      gl_FragColor = vec4(c, t.a);
    }`};class Hy{constructor(e,t={bloom:!0,pixelRatioCap:1.75}){this.settings=t,this.renderer=new _y({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.pr=Math.min(devicePixelRatio||1,t.pixelRatioCap),this.renderer.setPixelRatio(this.pr),this.renderer.outputColorSpace=bt,this.renderer.toneMapping=Nh,this.renderer.toneMappingExposure=.92,this.renderer.shadowMap.enabled=!0,this.renderer.info.autoReset=!1,this.renderer.shadowMap.type=Wd;const n=new xh(this.renderer),i=n.fromScene(new yy,.04).texture;this.scene.environment=i,this.scene.environmentIntensity=.45,this.scene.add(this.camera);const s=new Ep(16773344,1.2);s.position.set(-2.5,4,2);const a=new pt;a.position.set(0,.6,0),this.scene.add(a),s.target=a,this.camera.add(s),this.bay=new cu(this.scene,1280,720,this.pr);{const h=new gp(256,{type:un}),u=new pp(.1,80,h);u.position.set(0,1.8,2.2),this.scene.add(u),this.scene.environment=null;const f=this.scene.background;this.scene.background=new be(1182220),this.bay.update(0),u.update(this.renderer,this.scene),this.scene.background=f,this.scene.remove(u);const d=n.fromCubemap(h.texture).texture;h.dispose(),this.envs={room:i,bay:d},this.scene.environment=i}const o=new rn(1280,720,{type:un,samples:4});this.composer=new Ay(this.renderer,o),this.composer.addPass(new Ey(this.scene,this.camera)),this.bokeh=new Iy(this.scene,this.camera,{focus:3,aperture:.0016,maxblur:.006}),this.bokeh.enabled=!1;const c=this.bokeh.materialBokeh;c.fragmentShader=c.fragmentShader.replace("float factor = ( focus + viewZ );","float factor = min( focus + viewZ, 0.0 );"),c.needsUpdate=!0,this.composer.addPass(this.bokeh),this.bloom=new vr(new ae(1280,720),.35,.3,1.6),this.composer.addPass(this.bloom);const l=new vh(Ry);l.uniforms.offset.value=1,l.uniforms.darkness.value=1.15,this.composer.addPass(l),this.composer.addPass(new vh(zy)),this.composer.addPass(new Py)}settings;renderer;scene=new Kh;camera=new Yt(40,1,.05,120);bay;composer;bloom;bokeh;quality="high";dofFocus=0;pr;applyQuality(e){const t={high:[1.75,!0,.35,4,2048],medium:[1.25,!0,.25,2,1024],low:[1,!1,.15,0,0]},[n,i,s,a,o]=t[e];this.quality=e,this.settings.pixelRatioCap=n,this.settings.bloom=i,this.bay.mirrorScale=s;const c=this.bay.keySpot;c.castShadow=o>0,o&&c.shadow.mapSize.x!==o&&(c.shadow.mapSize.set(o,o),c.shadow.map?.dispose(),c.shadow.map=null);for(const l of[this.composer.renderTarget1,this.composer.renderTarget2])l.samples!==a&&(l.samples=a,l.dispose());this.pr=Math.min(devicePixelRatio||1,n),this.renderer.setPixelRatio(this.pr),this.size&&this.resize(this.size[0],this.size[1])}useSubjectEnv(e,t=1.1){e.traverse(n=>{const i=n.material;!i||!("envMap"in i)||(i.envMap=this.envs.bay,i.envMapIntensity=t,i.needsUpdate=!0)})}size;envs;resize(e,t){this.size=[e,t],this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(this.pr),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.bay.resize(e,t,this.pr)}render(e){this.bay.update(e),this.bloom.enabled=this.settings.bloom,this.bokeh.enabled=this.dofFocus>0&&this.quality==="high",this.bokeh.enabled&&(this.bokeh.uniforms.focus.value=this.dofFocus),this.renderer.info.reset(),this.composer.render(e)}}class Vy{constructor(e){this.cam=e}cam;yaw=.6;pitch=.16;dist=5.2;auto=0;spin=0;spinV=0;target=new A(0,.6,0);maxX=1/0;mode="orbit";eyeY=.92;radius=2.8;look=.3;vy=0;vp=0;shakeA=0;shakeT=0;reset(e){Object.assign(this,e),this.vy=this.vp=this.auto=0}orbit(e,t){this.vy-=e*.0016,this.vp+=t*.0012}zoom(e){this.mode==="human"?this.radius=hi.clamp(this.radius*e,1.7,4.4):this.dist=hi.clamp(this.dist*e,2.8,6)}shake(e){this.shakeA=Math.max(this.shakeA,e)}clampDist(e,t){const n=Math.abs(Math.sin(this.yaw))*t;return Math.min(e,n>.001?(this.maxX-Math.abs(this.target.x))/n:1/0)}update(e){this.spinV+=(this.spin*1.1-this.spinV)*Math.min(1,e*8),this.yaw+=e*(this.auto+this.spinV)+this.vy,this.shakeT+=e,this.shakeA*=Math.pow(.02,e);const t=this.shakeA,n=t*Math.sin(this.shakeT*53),i=t*Math.sin(this.shakeT*71+1);if(this.mode==="human"){this.look=hi.clamp(this.look+this.vp,-.6,1.05);const l=Math.pow(.88,e*60);this.vy*=l,this.vp*=l;const h=this.target,u=this.clampDist(this.radius,1);this.cam.position.set(h.x+Math.sin(this.yaw)*u+n,this.eyeY+i,h.z+Math.cos(this.yaw)*u),this.cam.lookAt(h.x,this.eyeY+Math.tan(this.look)*u,h.z);return}this.pitch=hi.clamp(this.pitch+this.vp,.04,.42);const s=Math.pow(.88,e*60);this.vy*=s,this.vp*=s;const a=Math.cos(this.pitch),o=this.target,c=this.clampDist(this.dist,a);this.cam.position.set(o.x+Math.sin(this.yaw)*a*c+n,o.y+Math.sin(this.pitch)*c+i,o.z+Math.cos(this.yaw)*a*c),this.cam.lookAt(o)}}function Gy(r,e,t){const n=new Map;let i=null,s=0;r.addEventListener("pointerdown",o=>{if(r.setPointerCapture(o.pointerId),n.set(o.pointerId,[o.clientX,o.clientY]),n.size===1&&o.button===0&&t?.down(o)){i=o.pointerId;return}if(i!==null&&(t?.up(o),i=null),n.size===2){const[c,l]=[...n.values()];s=Math.hypot(c[0]-l[0],c[1]-l[1])}}),r.addEventListener("pointermove",o=>{if(o.pointerId===i){t?.move(o);return}const c=n.get(o.pointerId);if(!c){t?.hover?.(o);return}if(n.set(o.pointerId,[o.clientX,o.clientY]),n.size>=2){const[l,h]=[...n.values()],u=Math.hypot(l[0]-h[0],l[1]-h[1]);s&&e.zoom(s/u),s=u,e.orbit((o.clientX-c[0])/2,(o.clientY-c[1])/2)}else e.orbit(o.clientX-c[0],o.clientY-c[1])});const a=o=>{n.delete(o.pointerId),o.pointerId===i&&(t?.up(o),i=null),s=0};r.addEventListener("pointerup",a),r.addEventListener("pointercancel",a),r.addEventListener("wheel",o=>{o.preventDefault(),e.zoom(Math.exp(o.deltaY*.001))},{passive:!1}),r.addEventListener("contextmenu",o=>o.preventDefault())}function id(r,e){if(e===Sm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===fh||e===rp){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===fh)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class Wy extends Ar{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ky(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new Yy(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new lM(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=oa.extractUrlBase(e);a=oa.resolveURL(l,this.path)}else a=oa.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ap(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Up){try{a[Ze.KHR_BINARY_GLTF]=new hM(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new SM(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:a[u]=new jy;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[u]=new uM(s,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[u]=new fM;break;case Ze.KHR_MESH_QUANTIZATION:a[u]=new dM;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function qy(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xy{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],dn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ep(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new sr(h),l.distance=u;break;case"spot":l=new aa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class jy{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){const i=[];e.color=new be(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}}class Yy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Ky{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(o,o)}return Promise.all(s)}}class Jy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class $y{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class Zy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],dn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,bt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class Qy{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class eM{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(o[0],o[1],o[2],dn),Promise.all(s)}}class tM{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class nM{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(o[0],o[1],o[2],dn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,bt)),Promise.all(s)}}class iM{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class sM{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class rM{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class aM{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class oM{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class cM{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class lM{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Dn.TRIANGLES&&l.mode!==Dn.TRIANGLE_STRIP&&l.mode!==Dn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const b=new Ee,m=new A,p=new Pi,x=new A(1,1,1),v=new Ko(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,b.compose(m,p,x));for(const _ in c)if(_==="_COLOR_0"){const y=c[_];v.instanceColor=new ph(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);pt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Up="glTF",Gr=12,sd={JSON:1313821514,BIN:5130562};class hM{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Up)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Gr,s=new DataView(e,Gr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===sd.JSON){const l=new Uint8Array(e,Gr+a,o);this.content=n.decode(l)}else if(c===sd.BIN){const l=Gr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=Mh[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Mh[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=hr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(d)},o,l,dn,f)})})}}class fM{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class dM{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class Np extends Ea{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,x=1-m,v=p-f+u;for(let _=0;_!==o;_++){const y=a[b+_+o],w=a[b+_+c]*h,T=a[g+_+o],P=a[g+_]*h;s[_]=x*y+v*w+m*T+p*P}return s}}const pM=new Pi;class mM extends Np{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return pM.fromArray(s).normalize().toArray(s),s}}const Dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rd={9728:$t,9729:Jt,9984:Zd,9985:Fo,9986:ea,9987:Ti},ad={33071:li,33648:qo,10497:fi},al={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gM={CUBICSPLINE:void 0,LINEAR:pa,STEP:da},ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),r.DefaultMaterial}function cs(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bM(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function vM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _M(r){let e;const t=r.extensions&&r.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cl(t.attributes):e=r.indices+":"+cl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+cl(r.targets[n]);return e}function cl(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Sh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const MM=new Ee;class SM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new mg(this.options.manager):this.textureLoader=new yg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ap(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return cs(s,o,i),si(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(oa.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=al[i.type],o=hr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new St(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=al[i.type],l=hr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let b,m;if(d&&d!==u){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(x);v||(b=new l(o,p*d,i.count*d/h),v=new xp(b,d/h),t.cache.add(x,v)),m=new xa(v,c,f%d/h,g)}else o===null?b=new l(i.count*c):b=new l(o,f,i.count*c),m=new St(b,c,g);if(i.sparse!==void 0){const p=al.SCALAR,x=hr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,y=new x(a[1],v,i.sparse.count*p),w=new l(a[2],_,i.sparse.count*c);o!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,P=y.length;T<P;T++){const S=y[T];if(m.setX(S,w[T*c]),c>=2&&m.setY(S,w[T*c+1]),c>=3&&m.setZ(S,w[T*c+2]),c>=4&&m.setW(S,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return h.magFilter=rd[f.magFilter]||Jt,h.minFilter=rd[f.minFilter]||Ti,h.wrapS=ad[f.wrapS]||fi,h.wrapT=ad[f.wrapT]||fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==Jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){const m=new kt(b);m.needsUpdate=!0,f(m)}),t.load(oa.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),si(u,a),u.userData.mimeType=a.mimeType||yM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Ta,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Zh,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ve}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},c=s.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){const u=i[Ze.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],dn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Kt);const h=s.alphaMode||ol.OPAQUE;if(h===ol.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ol.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Et&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ae(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Et&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Et){const u=s.emissiveFactor;o.emissive=new be().setRGB(u[0],u[1],u[2],dn)}return s.emissiveTexture!==void 0&&a!==Et&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,bt)),Promise.all(l).then(function(){const u=new a(o);return s.name&&(u.name=s.name),si(u,s),t.associations.set(u,{materials:e}),s.extensions&&cs(i,u,s),u})}createUniqueName(e){const t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return od(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=_M(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=od(new vt,l,t),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?xM(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const b=h[d],m=a[d];let p;const x=l[d];if(m.mode===Dn.TRIANGLES||m.mode===Dn.TRIANGLE_STRIP||m.mode===Dn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new S0(b,x):new ee(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Dn.TRIANGLE_STRIP?p.geometry=id(p.geometry,rp):m.mode===Dn.TRIANGLE_FAN&&(p.geometry=id(p.geometry,fh));else if(m.mode===Dn.LINES)p=new sc(b,x);else if(m.mode===Dn.LINE_STRIP)p=new wa(b,x);else if(m.mode===Dn.LINE_LOOP)p=new Qh(b,x);else if(m.mode===Dn.POINTS)p=new Sr(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&vM(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),si(p,s),m.extensions&&cs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&cs(i,u[0],s),u[0];const f=new yt;s.extensions&&cs(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(hi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new oc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const f=new Ee;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jh(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let v=0,_=f.length;v<_;v++){const y=f[v],w=d[v],T=g[v],P=b[v],S=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const M=n._createAnimationTracks(y,w,T,P,S);if(M)for(let C=0;C<M.length;C++)p.push(M[C])}const x=new cg(s,void 0,p);return si(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,MM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new vp:l.length>1?h=new yt:l.length===1?h=l[0]:h=new pt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),si(h,s),s.extensions&&cs(n,h,s),s.matrix!==void 0){const u=new Ee;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new yt;n.name&&(s.name=i.createUniqueName(n.name)),si(s,n),n.extensions&&cs(t,s,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Tn||f instanceof kt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,c=[];Bi[s.path]===Bi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Bi[s.path]){case Bi.weights:l=gr;break;case Bi.rotation:l=xr;break;case Bi.translation:case Bi.scale:l=br;break;default:n.itemSize===1?l=gr:l=br;break}const h=i.interpolation!==void 0?gM[i.interpolation]:pa,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+Bi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Sh(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof xr?mM:Np;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function wM(r,e,t){const n=e.attributes,i=new dt;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),o.normalized){const h=Sh(hr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new A,c=new A;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const b=Sh(hr[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new fn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function od(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(const a in n){const o=Mh[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return et.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),si(r,e),wM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?bM(r,e.targets,t):r})}var TM=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var y=0,v=0;v<p.length;++v)x[y++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,y)}function c(p,x,v,_,y,w,T){var P=p.exports.sbrk,S=_+3&-4,M=P(S*y),C=P(w.length),I=new Uint8Array(p.exports.memory.buffer);I.set(w,C);var L=x(M,_,y,C,w.length);if(L==0&&T&&T(M,S,y),v.set(I.subarray(M,M+_*y)),P(M-P(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),y=u.length;y<p;++y)u[y]=d(_);for(var y=p;y<u.length;++y)u[y].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function b(p,x,v,_,y){for(var w=u[0],T=1;T<u.length;++T)u[T].pending<w.pending&&(w=u[T]);return new Promise(function(P,S){var M=new Uint8Array(v),C=++f;w.pending+=p,w.requests[C]={resolve:P,reject:S},w.object.postMessage({id:C,count:p,size:x,source:M,mode:_,filter:y},[M.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(v){try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(y){self.postMessage({id:x.id,count:x.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,v,_,y){c(s,s.exports.meshopt_decodeVertexBuffer,p,x,v,_,s.exports[l[y]])},decodeIndexBuffer:function(p,x,v,_){c(s,s.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(s,s.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,y,w){c(s,s.exports[h[y]],p,x,v,_,s.exports[l[w]])},decodeGltfBufferAsync:function(p,x,v,_,y){return u.length>0?b(p,x,v,h[_],l[y]):a.then(function(){var w=new Uint8Array(p*x);return c(s,s.exports[h[_]],w,p,x,v,s.exports[l[y]]),w})}}})();const Fp=new Wy;Fp.setMeshoptDecoder(TM);async function cd(r,e,t=0,n="length"){const i=await Fp.loadAsync(r),s=i.scene;let a=null,o=-1;if(s.traverse(f=>{const d=f;if(!d.isMesh)return;d.castShadow=!0,d.receiveShadow=!0;const g=d.geometry.attributes.position.count;g>o&&(o=g,a=d)}),!a)throw new Error(`no mesh in ${r}`);const c=new yt;c.add(s),s.rotation.y=t,c.updateMatrixWorld(!0);const l=new dt().setFromObject(c).getSize(new A);c.scale.setScalar(n==="height"?e/l.y:e/Math.max(l.x,l.z)),c.updateMatrixWorld(!0);const h=new dt().setFromObject(c),u=h.getCenter(new A);return c.position.set(-u.x,-h.min.y,-u.z),c.updateMatrixWorld(!0),{root:c,mesh:a,animations:i.animations,height:h.max.y-h.min.y}}const AM=[{id:"impala",name:{ru:"Импи",en:"Impy"},car:"assets/cars/impala/car.glb",robot:{url:"assets/cars/impala/robot.glb",height:3.6,rotY:0},zones:[{id:"face",at:"head",r:.09,rude:["hose"],lines:{hose:[{ru:"Ай! Не в лицо, нахал! Целься ниже.",en:"Ow! Not in the face, cheeky! Aim lower."}],cloth:[{ru:"Ммм… нежнее, сладкий.",en:"Mmm… gentler, sweetie."},{ru:"Вот так… не останавливайся.",en:"Like that… don't stop."},{ru:"Хватит, а то растаю прямо тут.",en:"Stop, or I'll melt right here."}]}},{id:"lights",want:3,at:[.07,.5,.26],r:.12,lines:{any:[{ru:"Нравятся мои фары, да?",en:"Like my headlights, huh?"},{ru:"Раз уж положил на них руку — протри как следует.",en:"Since you've got your hand on them — polish them properly."},{ru:"Всё, сияют… а ты покраснел.",en:"There, they're shining… and you're blushing."}]}},{id:"thighs",want:1,at:[-.12,.33,.2],r:.13,lines:{sponge:[{ru:"Хи-хи! Щекотно… ещё!",en:"Hee-hee! That tickles… more!"},{ru:"Ладно… ещё чуть-чуть выше.",en:"Okay… a little higher."}],hose:[{ru:"Ах! Холодная!.. А теперь горячо.",en:"Ah! Cold!.. and now it's hot."},{ru:"Мурашки по всему кузову…",en:"Goosebumps all over my body…"}],cloth:[{ru:"Ммм…",en:"Mmm…"},{ru:"Ты специально так медленно? Мне нравится.",en:"Going slow on purpose? I like it."}]}},{id:"rear",at:[-.1,.39,-.3],r:.11,secret:!0,lines:{any:[{ru:"Ой… туда меня ещё никто не мыл.",en:"Oh… nobody's ever washed me there."},{ru:"Ну ты и дотошный… продолжай.",en:"Aren't you thorough… keep going."}]}}],wishes:{text:{ru:"Фары — на полную мощность! А бёдра нежненько — я боюсь щекотки.",en:"Headlights — full blast! Thighs gently — I'm ticklish."},soft:[{ru:"Это что, лейка? Сильнее давай!",en:"What is this, a watering can? Harder!"},{ru:"Слабо… я же сказала — на полную!",en:"Weak… I said full blast!"}],hard:[{ru:"Ай! Я же просила нежнее!",en:"Ow! I asked you to be gentle!"},{ru:"Полегче, это не фары!",en:"Easy, those aren't my headlights!"}]},tooMuch:[{ru:"Эй, не наглей! Я ещё не решила, нравишься ли ты мне.",en:"Hey, slow down! I haven't decided if I like you yet."},{ru:"Хватит тереть одно место — у меня ещё целый кузов!",en:"Stop rubbing one spot — I've got a whole body here!"},{ru:"Ну всё, нахал, остынь.",en:"That's it, cheeky, cool off."}],art:"assets/cars/impala/art.webp",comic:"assets/comics/comic2.webp",rotY:-Math.PI/2,length:2.7,wheels:{x:.497,y:.245,r:.17,z:[.7,-.82]},orbit:{yaw:.6,pitch:.16,dist:4.2},demo:!0,lines:{start:{ru:"Ну же, намыль меня скорее — я вся в пыли и ужасно нетерпеливая.",en:"Come on, lather me up — I'm all dusty and terribly impatient."},rinse:{ru:"Что, язык проглотил? Бери шланг и окати меня как следует.",en:"Cat got your tongue? Grab the hose and drench me properly."},polish:{ru:"А теперь протри меня насухо… медленно. Да, я передумала торопиться.",en:"Now wipe me dry… slowly. Yes, I've changed my mind about hurrying."},finish:{ru:"Ммм, блестяще. Я опаздываю… но ради тебя заеду ещё. И не раз.",en:"Mmm, brilliant. I'm late… but I'll come back for you. More than once."}}},{id:"wendora",name:{ru:"Ванда",en:"Wanda"},car:"assets/cars/wendora/car.glb",robot:{url:"assets/cars/wendora/robot.glb",height:4.1,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"Душ для лица я не заказывала!",en:"I didn't order a face shower!"}],cloth:[{ru:"Ммм, приятно.",en:"Mmm, nice."},{ru:"Смотри мне в глаза, когда трёшь.",en:"Look me in the eyes while you wipe."}]}},{id:"rear",want:3,at:[0,.48,-.12],r:.12,lines:{any:[{ru:"Да-да, вот здесь! Не останавливайся.",en:"Yes, right there! Don't stop."},{ru:"Мм, хороший мальчик… сильнее.",en:"Mmm, good boy… harder."},{ru:"Ещё чуть-чуть — и я вся твоя. Шучу. Наверное.",en:"A little more and I'm all yours. Kidding. Probably."}]}},{id:"thighs",want:2,at:[0,.35,.06],r:.12,lines:{any:[{ru:"Смелый какой. Мне нравится.",en:"Aren't you bold. I like it."},{ru:"Руки выше не задирай… пока.",en:"Keep those hands low… for now."}]}},{id:"feet",at:[0,.03,.05],r:.1,secret:!0,lines:{any:[{ru:"О, нашёл моё местечко…",en:"Oh, you found my spot…"},{ru:"Ах… хватит, а то влюблюсь.",en:"Ah… stop, or I'll fall in love."}]}}],wishes:{text:{ru:"Корму — со всей дури. Бёдра — средненько, не увлекайся.",en:"Rear — give it everything. Thighs — medium, don't get carried away."},soft:[{ru:"Ты меня щекочешь или моешь? Добавь напора.",en:"Are you tickling me or washing me? More pressure."},{ru:"Скучно, красавчик. Покажи, на что способен.",en:"Boring, handsome. Show me what you've got."}],hard:[{ru:"Эй, полегче, жеребец! Здесь — средненько.",en:"Hey, easy, stallion! Medium here."},{ru:"Ты мне так всю краску снимешь.",en:"You'll strip all my paint like that."}]},tooMuch:[{ru:"Полегче, жеребец. Я не железная… хотя да, железная.",en:"Easy, stallion. I'm not made of steel… oh wait, I am."},{ru:"Эй, ты меня так до дыр протрёшь.",en:"Hey, you'll rub a hole in me."},{ru:"Не наглей — я тебе не бесплатная мойка.",en:"Don't push it — I'm not a free car wash."}],art:"assets/cars/wendora/art.webp",rotY:-Math.PI/2,length:2.55,orbit:{yaw:.6,pitch:.16,dist:4.4},demo:!0,lines:{start:{ru:"Наконец-то. Я вся пыльная и очень соскучилась по крепким рукам.",en:"Finally. I'm all dusty and I've missed strong hands."},rinse:{ru:"Эй, красавчик! Бери свой длинный шланг — и не жалей напора.",en:"Hey, handsome! Grab that long hose of yours — and don't spare the pressure."},polish:{ru:"Отполируй мою корму хорошенько. Я люблю, когда стараются.",en:"Polish my rear nice and good. I like it when someone tries hard."},finish:{ru:"Вот это сервис… Я снова сияю, а ты весь мокрый. Мило.",en:"Now that's service… I'm shining again and you're soaking wet. Cute."}}},{id:"bmw",name:{ru:"Бимма",en:"Bimma"},car:"assets/cars/bmw/car.glb",robot:{url:"assets/cars/bmw/robot.glb",height:3.6,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"Вода в лицо? Это расторжение контракта!",en:"Water in my face? That's breach of contract!"}],cloth:[{ru:"Ммм… вы приняты на работу.",en:"Mmm… you're hired."},{ru:"Продолжайте, у вас испытательный срок.",en:"Carry on, you're on probation."}]}},{id:"grille",want:3,at:[0,.6,.2],r:.13,lines:{any:[{ru:"Моя решётка. Нравится дизайн?",en:"My grille. Like the design?"},{ru:"Протри каждую ламель. Я замечу каждую пылинку.",en:"Wipe every slat. I'll notice every speck."},{ru:"Хватит. Это уже сверхурочные.",en:"Enough. That's overtime now."}]}},{id:"thighs",want:1,at:[0,.3,.12],r:.13,lines:{any:[{ru:"Смело. Обсудим это на совещании.",en:"Bold. We'll discuss it at the meeting."},{ru:"Ладно… можно без протокола.",en:"Fine… off the record."}]}},{id:"hair",at:[0,.6,-.15],r:.1,secret:!0,lines:{any:[{ru:"Мои волосы?.. Ну ты и романтик.",en:"My hair?.. Aren't you a romantic."},{ru:"Только в офисе никому ни слова.",en:"Not a word to anyone at the office."}]}}],wishes:{text:{ru:"Решётку — максимальным напором, я плачу за премиум. Бёдра — деликатно.",en:"Grille — maximum pressure, I'm paying for premium. Thighs — delicately."},soft:[{ru:"Это эконом-тариф? Я заказывала премиум.",en:"Is this the economy plan? I ordered premium."},{ru:"Слабовато. Вы точно профессионал?",en:"A bit weak. Are you sure you're a professional?"}],hard:[{ru:"Деликатнее! Это не решётка.",en:"More delicately! That's not the grille."},{ru:"Жалобу напишу в трёх экземплярах.",en:"I'll file a complaint in triplicate."}]},tooMuch:[{ru:"Вы превышаете бюджет, молодой человек.",en:"You're over budget, young man."},{ru:"Стоп. Это не входит в тариф.",en:"Stop. That's not included in the plan."},{ru:"Ещё раз — и вызову охрану.",en:"Once more and I'm calling security."}],art:"assets/cars/bmw/art.webp",rotY:-Math.PI/2,length:2.7,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"Время — деньги, дорогой. Намыль меня быстро… и дорого.",en:"Time is money, darling. Lather me up fast… and expensively."},rinse:{ru:"Моя решётка сама себя не вымоет. Давай напор — я плачу за премиум.",en:"My grille won't wash itself. Give me pressure — I'm paying for premium."},polish:{ru:"Полируй как в автосалоне. Я привыкла, что на меня смотрят с открытым ртом.",en:"Polish me like a showroom. I'm used to people staring with their mouths open."},finish:{ru:"Сделка закрыта. Твой бонус — мой номер. Не звони в рабочее время.",en:"Deal closed. Your bonus is my number. Don't call during business hours."}}},{id:"pagani",name:{ru:"Паола",en:"Paola"},car:"assets/cars/pagani/car.glb",robot:{url:"assets/cars/pagani/robot.glb",height:3.7,rotY:0},zones:[{id:"face",at:"head",r:.09,rude:["hose"],lines:{hose:[{ru:"Ma che fai?! Мой макияж!",en:"Ma che fai?! My makeup!"}],cloth:[{ru:"Delicato… вот так, bello.",en:"Delicato… like that, bello."},{ru:"Ещё немного — и я тебя поцелую. Не шучу.",en:"A little more and I'll kiss you. Not kidding."}]}},{id:"spoiler",want:3,at:[-.3,.4,.03],r:.14,lines:{any:[{ru:"Мой знаменитый спойлер. Можешь любоваться… и трогать.",en:"My famous spoiler. You may admire it… and touch."},{ru:"Bravo… ты знаешь, что делаешь.",en:"Bravo… you know what you're doing."},{ru:"Basta! А то мотор перегреется.",en:"Basta! Or my engine will overheat."}]}},{id:"thighs",want:1,at:[.08,.32,.13],r:.13,lines:{sponge:[{ru:"Ах! Щекотно, cretino… ещё!",en:"Ah! That tickles, cretino… more!"},{ru:"Ладно-ладно… чуть выше.",en:"Fine, fine… a little higher."}],hose:[{ru:"Холодно! Согрей меня взглядом.",en:"Cold! Warm me up with your eyes."}],cloth:[{ru:"Ммм… molto bene.",en:"Mmm… molto bene."},{ru:"Нарочно так медленно? Perfetto.",en:"Slow on purpose? Perfetto."}]}},{id:"soles",at:[-.1,.08,-.12],r:.13,secret:!0,lines:{any:[{ru:"Мои ступни?.. Ох, это так интимно…",en:"My soles?.. Oh, that's so intimate…"},{ru:"Никому не рассказывай, amore.",en:"Don't tell anyone, amore."}]}}],wishes:{text:{ru:"Спойлер — forte, forte! А бёдра — delicato, piano piano.",en:"Spoiler — forte, forte! Thighs — delicato, piano piano."},soft:[{ru:"Piano?! Нет-нет, тут нужно forte!",en:"Piano?! No, no, this needs forte!"},{ru:"Mamma mia, это дождик, а не мойка!",en:"Mamma mia, that's drizzle, not a wash!"}],hard:[{ru:"Delicato, ragazzo! Я не трактор!",en:"Delicato, ragazzo! I'm not a tractor!"},{ru:"Basta! Нежнее, я же произведение искусства.",en:"Basta! Gentler, I'm a work of art."}]},tooMuch:[{ru:"Basta! Сначала цветы, потом всё остальное.",en:"Basta! Flowers first, then everything else."},{ru:"Ma dai! Ты слишком увлёкся, ragazzo.",en:"Ma dai! You're getting carried away, ragazzo."},{ru:"Ещё раз — и я позвоню своему адвокату в Модену.",en:"Once more and I'm calling my lawyer in Modena."}],art:"assets/cars/pagani/art.webp",rotY:-Math.PI/2,length:2.6,orbit:{yaw:.6,pitch:.14,dist:4.2},demo:!1,lines:{start:{ru:"Осторожнее с моим карбоном, ragazzo… хотя нет — трогай смелее.",en:"Careful with my carbon, ragazzo… actually, no — touch me bolder."},rinse:{ru:"Mamma mia, какой ты маленький! Ну же, облей меня с головы до шин.",en:"Mamma mia, you're tiny! Come on, soak me from head to tyres."},polish:{ru:"Полируй, пока не засияю, как на подиуме в Милане… и не спеши, amore.",en:"Polish until I shine like a Milan runway… and don't rush, amore."}}},{id:"chevrolet",name:{ru:"Сакура",en:"Sakura"},car:"assets/cars/chevrolet/car.glb",robot:{url:"assets/cars/chevrolet/robot.glb",height:4.2,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"Вода в лицо? Ты смелый. Или глупый.",en:"Water in my face? You're brave. Or foolish."}],cloth:[{ru:"Мм… у тебя лёгкая рука.",en:"Mm… you have a light hand."},{ru:"Не останавливайся, ученик.",en:"Don't stop, apprentice."}]}},{id:"rear",want:2,at:[.24,.63,.05],r:.14,lines:{any:[{ru:"Нравится вид, да? Я знаю.",en:"Like the view, huh? I know."},{ru:"Тщательнее. Самурай не спешит.",en:"More thoroughly. A samurai never hurries."},{ru:"Довольно. Ты уже весь красный.",en:"Enough. You've gone all red."}]}},{id:"blossoms",want:1,at:[.12,.4,.11],r:.12,lines:{any:[{ru:"Сакура на моих бёдрах цветёт от твоих прикосновений.",en:"The blossoms on my thighs bloom at your touch."},{ru:"Ещё… пусть лепестки опадут.",en:"More… let the petals fall."}]}},{id:"heels",at:[.05,.03,.1],r:.1,secret:!0,lines:{any:[{ru:"Мои каблуки?.. Как дерзко. Мне нравится.",en:"My heels?.. How bold. I like it."},{ru:"Никто не смел касаться их раньше.",en:"No one has dared touch them before."}]}}],wishes:{text:{ru:"Сакуру на мне — только мягко, лепестки облетят. Спину — ровным средним напором.",en:"The blossoms on me — only soft, or the petals fall. My back — steady medium pressure."},soft:[{ru:"Слишком робко. Самурай не колеблется.",en:"Too timid. A samurai does not hesitate."},{ru:"Чуть твёрже. Вода, как и меч, должна быть уверенной.",en:"A little firmer. Water, like a blade, must be sure."}],hard:[{ru:"Стой. Ты сбиваешь лепестки.",en:"Stop. You're knocking off the petals."},{ru:"Сила без меры — это грубость.",en:"Strength without measure is rudeness."}]},tooMuch:[{ru:"Остановись, пока я не достала катану.",en:"Stop before I draw my katana."},{ru:"Ты забываешься, смертный.",en:"You forget yourself, mortal."},{ru:"Терпение — добродетель. Твоё кончилось.",en:"Patience is a virtue. Yours ran out."}],art:"assets/cars/chevrolet/art.webp",rotY:-Math.PI/2,length:2.7,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"Пыль на моём лаке — это бесчестье. Смой её… и не торопись.",en:"Dust on my lacquer is a dishonour. Wash it away… and take your time."},rinse:{ru:"Ты смотришь на меня снизу вверх. Правильно. Теперь — шланг.",en:"You look up at me. As you should. Now — the hose."},polish:{ru:"Протирай медленно, как точат клинок. Я почувствую каждую ошибку.",en:"Wipe slowly, the way a blade is sharpened. I'll feel every mistake."},finish:{ru:"Безупречно. Можешь поцеловать рукоять моей катаны… шучу. Почти.",en:"Flawless. You may kiss my katana's hilt… kidding. Almost."}}},{id:"dodge",name:{ru:"Дина",en:"Dina"},car:"assets/cars/dodge/car.glb",robot:{url:"assets/cars/dodge/robot.glb",height:3.6,rotY:0},zones:[{id:"face",at:"head",r:.09,rude:["hose"],lines:{hose:[{ru:"Эй! Мне ещё визор надевать!",en:"Hey! I still have to wear a visor!"}],cloth:[{ru:"Мм, аэродинамично.",en:"Mm, aerodynamic."},{ru:"Ты меня разгоняешь…",en:"You're revving me up…"}]}},{id:"stripes",want:3,at:[0,.62,.12],r:.12,lines:{any:[{ru:"Мои гоночные полосы? Они ведут куда надо.",en:"My racing stripes? They lead the right way."},{ru:"Быстрее… нет, медленнее. Вот так.",en:"Faster… no, slower. Like that."},{ru:"Всё, у меня перегрев!",en:"That's it, I'm overheating!"}]}},{id:"knees",want:2,at:[0,.12,.2],r:.13,lines:{any:[{ru:"Я стою на коленях только на пит-стопе… и сейчас.",en:"I only kneel at a pit stop… and now."},{ru:"Ну что, механик, нравится?",en:"Well, mechanic, like what you see?"}]}},{id:"neck",at:[0,.8,-.08],r:.08,secret:!0,lines:{any:[{ru:"Ммм… затылок. Откуда ты знал?",en:"Mmm… the back of my head. How did you know?"},{ru:"Мурашки по всему корпусу…",en:"Shivers all over my chassis…"}]}}],wishes:{text:{ru:"Полосы — на максимум! Колени — средне, они у меня рабочие.",en:"Stripes — max! Knees — medium, they're my working parts."},soft:[{ru:"Это что, прогревочный круг? Газу!",en:"What is this, a warm-up lap? Floor it!"},{ru:"Медленно! Я засыпаю на старте.",en:"Slow! I'm falling asleep on the grid."}],hard:[{ru:"Эй, тормози! Колени мне ещё нужны.",en:"Hey, brake! I still need my knees."},{ru:"Не гони так — здесь средне.",en:"Don't push it — medium here."}]},tooMuch:[{ru:"Жёлтый флаг, гонщик! Притормози.",en:"Yellow flag, racer! Slow down."},{ru:"Ещё круг — и я дисквалифицирую тебя.",en:"One more lap and you're disqualified."},{ru:"Пит-стоп окончен, руки прочь!",en:"Pit stop's over, hands off!"}],art:"assets/cars/dodge/art.webp",rotY:-Math.PI/2,length:2.7,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"Шевелись, механик! Каждая секунда на мойке — секунда, которую я не гоняю.",en:"Move it, mechanic! Every second here is a second I'm not racing."},rinse:{ru:"Давай напор на максимум! Я люблю, когда быстро и жёстко.",en:"Pressure to max! I like it fast and hard."},polish:{ru:"Финишная прямая, детка. Полируй так, будто от этого зависит гонка.",en:"Final stretch, baby. Polish like the race depends on it."},finish:{ru:"Чистый круг! Ты заслужил место в моём гараже.",en:"A clean lap! You've earned a spot in my garage."}}},{id:"toyota",name:{ru:"Тоя",en:"Toya"},car:"assets/cars/toyota/car.glb",robot:{url:"assets/cars/toyota/robot.glb",height:3.9,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"Ай! Не в лицо, это нечестный приём!",en:"Ow! Not the face, that's a cheap shot!"}],cloth:[{ru:"Хи-хи, щекотно!",en:"Hee-hee, that tickles!"},{ru:"Так приятно после тренировки…",en:"Feels so good after training…"}]}},{id:"thighs",want:2,at:[-.12,.38,.03],r:.13,lines:{any:[{ru:"Мои бёдра — мой главный аргумент в бою.",en:"My thighs are my best argument in a fight."},{ru:"Ммм… разминка удалась.",en:"Mmm… what a warm-up."},{ru:"Осторожно, рефлексы сработают!",en:"Careful, my reflexes will kick in!"}]}},{id:"chest",want:1,at:[.1,.62,-.06],r:.1,lines:{any:[{ru:"Эй! Это моя броня… ну ладно, протри.",en:"Hey! That's my armour… oh fine, wipe it."},{ru:"Ты краснеешь сильнее меня.",en:"You're blushing harder than me."}]}},{id:"buns",at:[-.08,.9,-.24],r:.06,secret:!0,lines:{any:[{ru:"Мои пучки?! Их никто не трогает… кроме тебя.",en:"My buns?! Nobody touches them… except you."},{ru:"Ладно, тебе можно.",en:"Fine, you're allowed."}]}}],wishes:{text:{ru:"Грудь — помягче, пожалуйста, хи-хи! А бёдра — средним, я после тренировки.",en:"Chest — softer, please, hee-hee! Thighs — medium, I just worked out."},soft:[{ru:"Можно чуточку сильнее? Я не сахарная!",en:"Can you go a teeny bit harder? I'm not made of sugar!"},{ru:"Хи-хи, щекотно! Добавь напора.",en:"Hee-hee, that tickles! More pressure."}],hard:[{ru:"Ой-ой! Помягче, пожалуйста!",en:"Oh-oh! Softer, please!"},{ru:"Ай! Это было слишком!",en:"Ow! That was too much!"}]},tooMuch:[{ru:"Эй! Ещё раз — и получишь подсечку.",en:"Hey! Once more and you get a sweep."},{ru:"Нарушение! Жёлтая карточка.",en:"Foul! Yellow card."},{ru:"Стоп-стоп, у меня чёрный пояс!",en:"Stop, stop, I'm a black belt!"}],art:"assets/cars/toyota/art.webp",rotY:-Math.PI/2,length:2.5,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"Привет! Я после тренировки — вся пыльная. Поможешь?",en:"Hi! Just came from training — I'm all dusty. Will you help?"},rinse:{ru:"Ух, ты такой маленький! Не бойся, я тебя не пну. Наверное.",en:"Wow, you're tiny! Don't worry, I won't kick you. Probably."},polish:{ru:"Растяжка у меня отличная — дотянешься везде, обещаю.",en:"My flexibility is great — you'll reach everywhere, promise."},finish:{ru:"Спасибо! Ты лучше любого массажиста.",en:"Thank you! You're better than any masseur."}}},{id:"dmc",name:{ru:"Делла",en:"Della"},car:"assets/cars/dmc/car.glb",robot:{url:"assets/cars/dmc/robot.glb",height:3.6,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"Ты замкнёшь мне схемы!",en:"You'll short my circuits!"}],cloth:[{ru:"Ммм… тёплые руки двадцатого века.",en:"Mmm… warm twentieth-century hands."},{ru:"Это нежнее, чем в будущем.",en:"That's gentler than in the future."}]}},{id:"wings",want:3,at:[-.2,.83,-.26],r:.14,lines:{any:[{ru:"Мои крылья-двери… осторожно, они чувствительные.",en:"My gullwing doors… careful, they're sensitive."},{ru:"Ах… они сами раскрываются.",en:"Ah… they open by themselves."},{ru:"Хватит, а то я взлечу!",en:"Stop, or I'll take off!"}]}},{id:"rear",want:1,at:[.05,.33,-.16],r:.12,lines:{any:[{ru:"Мои стоп-сигналы загорелись. Догадайся почему.",en:"My brake lights are on. Guess why."},{ru:"Продолжай… в будущем это запрещено.",en:"Go on… this is forbidden in the future."}]}},{id:"timecore",at:[.04,.56,.06],r:.07,secret:!0,lines:{any:[{ru:"Ты нашёл мой временной контур… теперь у меня скачет время.",en:"You found my time circuit… now my time is skipping."},{ru:"Ещё секунда — и я в другом веке.",en:"One more second and I'm in another century."}]}}],wishes:{text:{ru:"Крылья — мощно, как на 88 милях в час. А корму — нежно, она у меня из восьмидесятых.",en:"Wings — powerful, like at 88 miles per hour. The rear — gently, it's from the eighties."},soft:[{ru:"Недостаточно гигаватт! Сильнее!",en:"Not enough gigawatts! Harder!"},{ru:"Так мы в будущее не попадём.",en:"We'll never get to the future like this."}],hard:[{ru:"Осторожно! Это винтаж.",en:"Careful! That's vintage."},{ru:"Ай, ты мне сейчас сломаешь временную линию.",en:"Ow, you'll break my timeline."}]},tooMuch:[{ru:"Стоп! Ты сейчас создашь временной парадокс.",en:"Stop! You're about to cause a time paradox."},{ru:"Эй, я не машина времени для твоих рук!",en:"Hey, I'm not a time machine for your hands!"},{ru:"Притормози, а то откатимся в каменный век.",en:"Slow down or we'll roll back to the Stone Age."}],art:"assets/cars/dmc/art.webp",rotY:-Math.PI/2,length:2.5,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"Я прилетела из будущего. Там мойки хуже. Покажи, на что способно прошлое.",en:"I came from the future. Car washes are worse there. Show me what the past can do."},rinse:{ru:"Мои двери открываются вверх… как и мои ожидания. Не разочаруй.",en:"My doors open upward… like my expectations. Don't disappoint."},polish:{ru:"Отполируй меня до зеркала — хочу увидеть в нём своё будущее. С тобой.",en:"Polish me to a mirror — I want to see my future in it. With you."},finish:{ru:"В моём времени о тебе сложат легенды. Ну, в моих снах точно.",en:"In my time there'll be legends about you. Well, in my dreams for sure."}}},{id:"hammer",name:{ru:"Хэмми",en:"Hammy"},car:"assets/cars/hammer/car.glb",robot:{url:"assets/cars/hammer/robot.glb",height:3.7,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"Отставить! Кто учил целиться в лицо командиру?!",en:"As you were! Who taught you to aim at your commander's face?!"}],cloth:[{ru:"Мм… вольно.",en:"Mm… at ease."},{ru:"Продолжать, рядовой. Не останавливаться.",en:"Carry on, private. Don't stop."}]}},{id:"pauldrons",want:3,at:[.26,.55,.12],r:.12,lines:{any:[{ru:"Мои шины-погоны? Трогай с уважением.",en:"My tyre pauldrons? Touch with respect."},{ru:"Хм… а ты крепкий парень.",en:"Hm… you're a sturdy lad."},{ru:"Всё, рядовой, свободен!",en:"That's all, private, dismissed!"}]}},{id:"thighs",want:2,at:[.03,.28,.1],r:.13,lines:{any:[{ru:"Эй, это не по уставу… но продолжай.",en:"Hey, that's against regulations… but carry on."},{ru:"Рядовой, ты покраснел. Приказ — не краснеть.",en:"Private, you're blushing. That's an order — stop."}]}},{id:"boots",at:[0,.04,.15],r:.1,secret:!0,lines:{any:[{ru:"Мои ботинки?.. Солдат, ты меня удивил.",en:"My boots?.. Soldier, you surprised me."},{ru:"Сапоги блестят — и я тоже.",en:"Boots shining — and so am I."}]}}],wishes:{text:{ru:"Наплечники — полный напор! Бёдра — средний, без самодеятельности.",en:"Pauldrons — full pressure! Thighs — medium, no improvising."},soft:[{ru:"Это что за брызгалка, рядовой?! Полный напор!",en:"What is this squirt gun, private?! Full pressure!"},{ru:"Отставить нежности! Сильнее!",en:"Cut the tenderness! Harder!"}],hard:[{ru:"Отставить! Я сказала — средний.",en:"As you were! I said medium."},{ru:"Рядовой, приказ был другой!",en:"Private, those weren't your orders!"}]},tooMuch:[{ru:"Отставить! Наряд вне очереди!",en:"As you were! Extra duty!"},{ru:"Рядовой, вы превышаете полномочия!",en:"Private, you're exceeding your authority!"},{ru:"Смирно! Руки по швам!",en:"Attention! Hands at your sides!"}],art:"assets/cars/hammer/art.webp",rotY:-Math.PI/2,length:2.8,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"Рядовой! Машина в грязи — позор батальона. Приступить к помывке!",en:"Private! A dirty vehicle shames the battalion. Commence washing!"},rinse:{ru:"Шланг к бою! Напор полный! Не стесняйся, солдат.",en:"Hose at the ready! Full pressure! Don't be shy, soldier."},polish:{ru:"Полировать до уставного блеска. И нежно — это приказ.",en:"Polish to regulation shine. And gently — that's an order."},finish:{ru:"Отлично, рядовой. Объявляю благодарность… лично. Вечером.",en:"Excellent, private. You'll get my thanks… personally. Tonight."}}},{id:"monster",name:{ru:"Монти",en:"Monty"},car:"assets/cars/monster/car.glb",robot:{url:"assets/cars/monster/robot.glb",height:4.6,rotY:0},zones:[{id:"face",at:"head",r:.08,rude:["hose"],lines:{hose:[{ru:"ЭЙ! Сейчас кто-то полетит в стену!",en:"HEY! Someone's about to fly into the wall!"}],cloth:[{ru:"Хм… а ты не боишься.",en:"Hm… you're not scared."},{ru:"Мне нравятся смелые.",en:"I like the brave ones."}]}},{id:"tires",want:3,at:[0,.67,.08],r:.13,lines:{any:[{ru:"Мои шины огромные, да? Все так говорят.",en:"My tyres are huge, right? Everyone says so."},{ru:"Ммм, потри протектор…",en:"Mmm, rub the tread…"},{ru:"Всё, у меня закипает радиатор!",en:"That's it, my radiator's boiling!"}]}},{id:"flames",want:2,at:[0,.43,.09],r:.12,lines:{any:[{ru:"Языки пламени горячие… осторожно, обожжёшься.",en:"The flames are hot… careful, you'll get burned."},{ru:"Ещё, малыш! Раздуй огонь!",en:"More, little guy! Fan the fire!"}]}},{id:"lights",at:[0,.98,0],r:.08,secret:!0,lines:{any:[{ru:"Мои прожекторы на макушке?! Ах ты хитрец.",en:"The spotlights on my head?! You sly one."},{ru:"Свечу только для тебя.",en:"Shining just for you."}]}}],wishes:{text:{ru:"Шины — на всю мощь! Пламя — средне, а то потушишь.",en:"Tires — full power! Flames — medium, or you'll put them out."},soft:[{ru:"Ха! Это всё?! Я ничего не чувствую!",en:"Ha! That's it?! I can't feel a thing!"},{ru:"Сильнее, малыш! Ты меня гладишь, что ли?",en:"Harder, little guy! Are you petting me?"}],hard:[{ru:"Эй! Огонь мой не туши!",en:"Hey! Don't put out my fire!"},{ru:"Полегче с пламенем, герой!",en:"Easy on the flames, hero!"}]},tooMuch:[{ru:"Эй, малыш, я тебя раздавлю — нечаянно!",en:"Hey, little guy, I'll squash you — by accident!"},{ru:"Полегче, а то сорвусь с ручника!",en:"Easy, or I'll slip the handbrake!"},{ru:"Хватит! Я сейчас газану.",en:"Enough! I'm about to floor it."}],art:"assets/cars/monster/art.webp",rotY:-Math.PI/2,length:3,orbit:{yaw:.6,pitch:.14,dist:4.4},demo:!1,lines:{start:{ru:"ХА! Глянь на меня — вся в грязи после ралли. Отмывай, малыш, если сможешь!",en:"HA! Look at me — all muddy after the rally. Wash me, little guy, if you can!"},rinse:{ru:"Тебе понадобится шланг побольше. Намного побольше!",en:"You're gonna need a bigger hose. A lot bigger!"},polish:{ru:"Полируй всю меня — это много работы. Надеюсь, ты выносливый.",en:"Polish all of me — that's a lot of work. Hope you've got stamina."},finish:{ru:"Р-р-р! Блестящая и дикая. Поехали кататься, малыш?",en:"Grrr! Shiny and wild. Wanna go for a ride, little guy?"}}}];class EM{kind="web";demo=!0;load(e){try{const t=localStorage.getItem("rw_"+e);return t==null?null:JSON.parse(t)}catch{return null}}save(e,t){try{localStorage.setItem("rw_"+e,JSON.stringify(t))}catch{}}unlockAchievement(e){}}const En=new EM,Op=0,CM=1,RM=2,ld=2,ll=1.25,hd=1,An=32,Ot=An/4,kp=65535,Go=Math.pow(2,-24),lu=Symbol("SKIP_GENERATION"),Bp={strategy:Op,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[lu]:!1};function Dt(r,e,t){return t.min.x=e[r],t.min.y=e[r+1],t.min.z=e[r+2],t.max.x=e[r+3],t.max.y=e[r+4],t.max.z=e[r+5],t}function wh(r){let e=-1,t=-1/0;for(let n=0;n<3;n++){const i=r[n+3]-r[n];i>t&&(t=i,e=n)}return e}function ud(r,e,t){for(let n=0;n<3;n++){const i=e[r+2*n],s=e[r+2*n+1],a=i-s,o=i+s;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function hl(r){const e=r[3]-r[0],t=r[4]-r[1],n=r[5]-r[2];return 2*(e*t+t*n+n*e)}function Nt(r,e){return e[r+15]===kp}function qt(r,e){return e[r+6]}function nn(r,e){return e[r+14]}function Bt(r){return r+Ot}function zt(r,e){const t=e[r+6];return r+t*Ot}function hu(r,e){return e[r+7]}function ul(r,e,t,n,i){let s=1/0,a=1/0,o=1/0,c=-1/0,l=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,b=-1/0,m=-1/0;const p=r.offset||0;for(let x=(e-p)*6,v=(e+t-p)*6;x<v;x+=6){const _=r[x+0],y=r[x+1],w=_-y,T=_+y;w<s&&(s=w),T>c&&(c=T),_<u&&(u=_),_>g&&(g=_);const P=r[x+2],S=r[x+3],M=P-S,C=P+S;M<a&&(a=M),C>l&&(l=C),P<f&&(f=P),P>b&&(b=P);const I=r[x+4],L=r[x+5],O=I-L,z=I+L;O<o&&(o=O),z>h&&(h=z),I<d&&(d=I),I>m&&(m=I)}n[0]=s,n[1]=a,n[2]=o,n[3]=c,n[4]=l,n[5]=h,i[0]=u,i[1]=f,i[2]=d,i[3]=g,i[4]=b,i[5]=m}const ri=8,uu=8,fl=new Int32Array(ri),ni=new Float32Array(ri*6),Ws=new Float32Array(ri*6),Hn=new Float32Array(6),xo=new Float32Array(6),zi=new Int32Array(uu),fd=new Float32Array(uu*6);function PM(r,e,t,n){for(let i=0;i<3;i++){const s=e[r+2*i],a=e[r+2*i+1],o=s-a,c=s+a;o<t[n+i]&&(t[n+i]=o),c>t[n+i+3]&&(t[n+i+3]=c)}}function dd(r,e){const t=r[e+3]-r[e],n=r[e+4]-r[e+1],i=r[e+5]-r[e+2];return 2*(t*n+n*i+i*t)}function IM(r,e,t,n,i,s){let a=-1,o=0;if(s===Op)a=wh(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(s===CM)a=wh(r),a!==-1&&(o=DM(t,n,i,a));else if(s===RM){const c=hl(r);let l=ll*i;const h=t.offset||0,u=(n-h)*6,f=(n+i-h)*6;for(let d=0;d<3;d++){const g=e[d],p=(e[d+3]-g)/ri;if(i<uu){for(let x=0;x<i;x++){const v=u+x*6,_=t[v+2*d];let y=x;for(;y>0&&t[zi[y-1]+2*d]>_;)zi[y]=zi[y-1],y--;zi[y]=v}for(let x=0;x<3;x++)Hn[x]=1/0,Hn[x+3]=-1/0,xo[x]=1/0,xo[x+3]=-1/0;for(let x=i-1;x>=0;x--)ud(zi[x],t,xo),fd.set(xo,x*6);for(let x=0;x<i-1;x++){ud(zi[x],t,Hn);const v=t[zi[x+1]+2*d];if(t[zi[x]+2*d]===v)continue;const _=x+1,y=i-_,w=hl(Hn)/c,T=dd(fd,_*6)/c,P=hd+ll*(w*_+T*y);P<l&&(a=d,l=P,o=v)}}else{for(let _=0;_<ri;_++){fl[_]=0;for(let y=0;y<3;y++)ni[_*6+y]=1/0,ni[_*6+y+3]=-1/0}for(let _=u;_<f;_+=6){let T=~~((t[_+2*d]-g)/p);T>=ri&&(T=ri-1),fl[T]++,PM(_,t,ni,T*6)}const x=(ri-1)*6;for(let _=0;_<6;_++)Ws[x+_]=ni[x+_];for(let _=ri-2;_>=0;_--){const y=_*6,w=y+6;for(let T=0;T<3;T++)Ws[y+T]=Math.min(ni[y+T],Ws[w+T]),Ws[y+T+3]=Math.max(ni[y+T+3],Ws[w+T+3])}let v=0;for(let _=0;_<ri-1;_++){const y=_*6,w=fl[_];if(w!==0)for(let C=0;C<3;C++)v===0?(Hn[C]=ni[y+C],Hn[C+3]=ni[y+C+3]):(Hn[C]=Math.min(Hn[C],ni[y+C]),Hn[C+3]=Math.max(Hn[C+3],ni[y+C+3]));v+=w;let T=0,P=0;v!==0&&(T=hl(Hn)/c);const S=i-v;S!==0&&(P=dd(Ws,y+6)/c);const M=hd+ll*(T*v+P*S);M<l&&(a=d,l=M,o=g+p+_*p)}}}}else typeof s=="function"?{axis:a,pos:o}=s(r,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:a,pos:o}}function DM(r,e,t,n){let i=0;const s=r.offset;for(let a=e,o=e+t;a<o;a++)i+=r[(a-s)*6+n*2];return i/t}function LM(r,e,t,n,i,s){let a=n,o=n+i-1;const c=s.pos,l=s.axis*2,h=t.offset||0;for(;;){for(;a<=o&&t[(a-h)*6+l]<c;)a++;for(;a<=o&&t[(o-h)*6+l]>=c;)o--;if(a<o){for(let u=0;u<e;u++){let f=r[a*e+u];r[a*e+u]=r[o*e+u],r[o*e+u]=f}for(let u=0;u<6;u++){const f=a-h,d=o-h,g=t[f*6+u];t[f*6+u]=t[d*6+u],t[d*6+u]=g}a++,o--}else return a}}const UM=Math.pow(2,32),qs=new Float32Array(6),bo=new Float32Array(6);function NM(r,e,t,n,i,s){const{maxDepth:a,verbose:o,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=i,d=r.primitiveBuffer,g=r.primitiveBufferStride,b=f?SharedArrayBuffer:ArrayBuffer,m=new b(An*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),x=new Uint32Array(m),v=new Uint16Array(m);let _=0,y=!1;return ul(e,t,n,qs,bo),P(t,n,0),m.slice(0,_*An);function w(S){u&&u((S-s.offset)/s.count)}function T(S,M,C){const I=S*2;x[S+6]=M,v[I+14]=C,v[I+15]=kp,w(M+C)}function P(S,M,C){const I=_++,L=I*Ot;p.set(qs,L),!y&&C>=a&&(y=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));const O=M>l;if(M<=c&&!O||C>=a){T(L,S,M);return}const z=IM(qs,bo,e,S,M,h);let H=z.axis===-1?-1:LM(d,g,e,S,M,z);if(z.axis===-1||H===S||H===S+M){if(!O){T(L,S,M);return}z.axis=Math.max(0,wh(qs)),H=S+Math.max(1,Math.floor(M/2))}x[L+7]=z.axis;const $=H-S;ul(e,S,$,qs,bo),P(S,$,C+1);const Y=_-I;if(Y>UM)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");x[L+6]=Y;const N=M-$;ul(e,H,N,qs,bo),P(H,N,C+1)}}function FM(r,e){const t=r.getRootRanges(e.range),n=t[0],i=t[t.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},a=new Float32Array(6*s.count);a.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,a),r._roots=t.map(o=>NM(r,a,o.offset,o.count,e,s))}class fu{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){const e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}class OM{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const e=[];let t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}}const lt=new OM;let Yi,rr;const Xs=[],vo=new fu(()=>new dt);function kM(r,e,t,n,i,s){Yi=vo.getPrimitive(),rr=vo.getPrimitive(),Xs.push(Yi,rr),lt.setBuffer(r._roots[e]);const a=Th(0,r.geometry,t,n,i,s);lt.clearBuffer(),vo.releasePrimitive(Yi),vo.releasePrimitive(rr),Xs.pop(),Xs.pop();const o=Xs.length;return o>0&&(rr=Xs[o-1],Yi=Xs[o-2]),a}function Th(r,e,t,n,i=null,s=0,a=0){const{float32Array:o,uint16Array:c,uint32Array:l}=lt;let h=r*2;if(Nt(h,c)){const g=qt(r,l),b=nn(h,c);return Dt(r,o,Yi),n(g,b,!1,a,s+r/Ot,Yi)}else{let I=function(O){const{uint16Array:z,uint32Array:H}=lt;let $=O*2;for(;!Nt($,z);)O=Bt(O),$=O*2;return qt(O,H)},L=function(O){const{uint16Array:z,uint32Array:H}=lt;let $=O*2;for(;!Nt($,z);)O=zt(O,H),$=O*2;return qt(O,H)+nn($,z)};var f=I,d=L;const g=Bt(r),b=zt(r,l);let m=g,p=b,x,v,_,y;if(i&&(_=Yi,y=rr,Dt(m,o,_),Dt(p,o,y),x=i(_),v=i(y),v<x)){m=b,p=g;const O=x;x=v,v=O,_=y}_||(_=Yi,Dt(m,o,_));const w=Nt(m*2,c),T=t(_,w,x,a+1,s+m/Ot);let P;if(T===ld){const O=I(m),H=L(m)-O;P=n(O,H,!0,a+1,s+m/Ot,_)}else P=T&&Th(m,e,t,n,i,s,a+1);if(P)return!0;y=rr,Dt(p,o,y);const S=Nt(p*2,c),M=t(y,S,v,a+1,s+p/Ot);let C;if(M===ld){const O=I(p),H=L(p)-O;C=n(O,H,!0,a+1,s+p/Ot,y)}else C=M&&Th(p,e,t,n,i,s,a+1);return!!C}}const ca=new lt.constructor,Qo=new lt.constructor,Wi=new fu(()=>new dt),js=new dt,Ys=new dt,dl=new dt,pl=new dt;let ml=!1;function BM(r,e,t,n){if(ml)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");ml=!0;const i=r._roots,s=e._roots;let a,o=0,c=0;const l=new Ee().copy(t).invert();for(let h=0,u=i.length;h<u;h++){ca.setBuffer(i[h]),c=0;const f=Wi.getPrimitive();Dt(0,ca.float32Array,f),f.applyMatrix4(l);for(let d=0,g=s.length;d<g&&(Qo.setBuffer(s[d]),a=Vn(0,0,t,l,n,o,c,0,0,f),Qo.clearBuffer(),c+=s[d].byteLength/An,!a);d++);if(Wi.releasePrimitive(f),ca.clearBuffer(),o+=i[h].byteLength/An,a)break}return ml=!1,a}function Vn(r,e,t,n,i,s=0,a=0,o=0,c=0,l=null,h=!1){let u,f;h?(u=Qo,f=ca):(u=ca,f=Qo);const d=u.float32Array,g=u.uint32Array,b=u.uint16Array,m=f.float32Array,p=f.uint32Array,x=f.uint16Array,v=r*2,_=e*2,y=Nt(v,b),w=Nt(_,x);let T=!1;if(w&&y)h?T=i(qt(e,p),nn(e*2,x),qt(r,g),nn(r*2,b),c,a+e/Ot,o,s+r/Ot):T=i(qt(r,g),nn(r*2,b),qt(e,p),nn(e*2,x),o,s+r/Ot,c,a+e/Ot);else if(w){const P=Wi.getPrimitive();Dt(e,m,P),P.applyMatrix4(t);const S=Bt(r),M=zt(r,g);Dt(S,d,js),Dt(M,d,Ys);const C=P.intersectsBox(js),I=P.intersectsBox(Ys);T=C&&Vn(e,S,n,t,i,a,s,c,o+1,P,!h)||I&&Vn(e,M,n,t,i,a,s,c,o+1,P,!h),Wi.releasePrimitive(P)}else{const P=Bt(e),S=zt(e,p);Dt(P,m,dl),Dt(S,m,pl);const M=l.intersectsBox(dl),C=l.intersectsBox(pl);if(M&&C)T=Vn(r,P,t,n,i,s,a,o,c+1,l,h)||Vn(r,S,t,n,i,s,a,o,c+1,l,h);else if(M)if(y)T=Vn(r,P,t,n,i,s,a,o,c+1,l,h);else{const I=Wi.getPrimitive();I.copy(dl).applyMatrix4(t);const L=Bt(r),O=zt(r,g);Dt(L,d,js),Dt(O,d,Ys);const z=I.intersectsBox(js),H=I.intersectsBox(Ys);T=z&&Vn(P,L,n,t,i,a,s,c,o+1,I,!h)||H&&Vn(P,O,n,t,i,a,s,c,o+1,I,!h),Wi.releasePrimitive(I)}else if(C)if(y)T=Vn(r,S,t,n,i,s,a,o,c+1,l,h);else{const I=Wi.getPrimitive();I.copy(pl).applyMatrix4(t);const L=Bt(r),O=zt(r,g);Dt(L,d,js),Dt(O,d,Ys);const z=I.intersectsBox(js),H=I.intersectsBox(Ys);T=z&&Vn(S,L,n,t,i,a,s,c,o+1,I,!h)||H&&Vn(S,O,n,t,i,a,s,c,o+1,I,!h),Wi.releasePrimitive(I)}}return T}const gl=new class{constructor(){let r=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=r=s._roots[a],this.uint16Array=t=new Uint16Array(r),this.uint32Array=e=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=s=>{let a=s*2;for(;!Nt(a,t);)s=Bt(s),a=s*2;return qt(s,e)},this.getRangeEnd=s=>{let a=s*2;for(;!Nt(a,t);)s=zt(s,e),a=s*2;return qt(s,e)+nn(a,t)};const i=(s,a,o)=>{const c=a*2,l=Nt(c,t);if(!s(o,l,a)&&!l){const u=Bt(a),f=zt(a,e);i(s,u,o+1),i(s,f,o+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((a,o,c)=>{if(o){const l=c*2,h=e[c+6],u=t[l+14];return s(a,o,new Float32Array(r,c*4,6),h,u)}else{const l=hu(c,e);return s(a,o,new Float32Array(r,c*4,6),l)}})}}},zM="0.10.0",pd=new dt,Ks=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=zM);class HM{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Bp,...e},FM(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let s=1/0,a=1/0,o=1/0,c=-1/0,l=-1/0,h=-1/0;for(let u=e,f=e+t;u<f;u++){this.writePrimitiveBounds(u,Ks,0);const[d,g,b,m,p,x]=Ks;d<s&&(s=d),m>c&&(c=m),g<a&&(a=g),p>l&&(l=p),b<o&&(o=b),x>h&&(h=x)}return n[i+0]=s,n[i+1]=a,n[i+2]=o,n[i+3]=c,n[i+4]=l,n[i+5]=h,n}computePrimitiveBounds(e,t,n){const i=n.offset||0;for(let s=e,a=e+t;s<a;s++){this.writePrimitiveBounds(s,Ks,0);const[o,c,l,h,u,f]=Ks,d=(o+h)/2,g=(c+u)/2,b=(l+f)/2,m=(h-o)/2,p=(u-c)/2,x=(f-l)/2,v=(s-i)*6;n[v+0]=d,n[v+1]=m+(Math.abs(d)+m)*Go,n[v+2]=g,n[v+3]=p+(Math.abs(g)+p)*Go,n[v+4]=b,n[v+5]=x+(Math.abs(b)+x)*Go}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){const n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{const n=this._roots;for(let i=0;i<n.length;i++){const s=n[i],a=new Uint32Array(s),o=new Uint16Array(s),c=s.byteLength/An;for(let l=0;l<c;l++){const h=Ot*l,u=2*h;Nt(u,o)&&(a[h+6]+=e)}}}}traverse(e,t=0){gl.setBVH(this,t),gl.traverse(e),gl.reset()}refit(){const e=this._roots;for(let t=0,n=e.length;t<n;t++){const i=e[t],s=new Uint32Array(i),a=new Uint16Array(i),o=new Float32Array(i),c=i.byteLength/An;for(let l=c-1;l>=0;l--){const h=l*Ot,u=h*2;if(Nt(u,a)){const d=qt(h,s),g=nn(u,a);this.writePrimitiveRangeBounds(d,g,Ks,0),o.set(Ks,h)}else{const d=Bt(h),g=zt(h,s);for(let b=0;b<3;b++){const m=o[d+b],p=o[d+b+3],x=o[g+b],v=o[g+b+3];o[h+b]=m<x?m:x,o[h+b+3]=p>v?p:v}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Dt(0,new Float32Array(n),pd),e.union(pd)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:a,iterate:o}=e;if(i&&s){const u=i;i=(f,d,g,b,m)=>u(f,d,g,b,m)?!0:o(f,d,this,s,g,b,a)}else i||(s?i=(u,f,d,g)=>o(u,f,this,s,d,g,a):i=(u,f,d)=>d);let c=!1,l=0;const h=this._roots;for(let u=0,f=h.length;u<f;u++){const d=h[u];if(c=kM(this,u,n,i,t,l),c)break;l+=d.byteLength/An}return c}bvhcast(e,t,n){let{intersectsRanges:i}=n;return BM(this,e,t,i)}}function VM(){return typeof SharedArrayBuffer<"u"}function du(r){return r.index?r.index.count:r.attributes.position.count}function uc(r){return du(r)/3}function GM(r,e=ArrayBuffer){return r>65535?new Uint32Array(new e(4*r)):new Uint16Array(new e(2*r))}function WM(r,e){if(!r.index){const t=r.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=GM(t,n);r.setIndex(new St(i,1));for(let s=0;s<t;s++)i[s]=s}}function qM(r,e,t){const n=du(r)/t,i=e||r.drawRange,s=i.start/t,a=(i.start+i.count)/t,o=Math.max(0,s),c=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(c)}}function XM(r,e){return r.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function md(r,e,t){const n=qM(r,e,t),i=XM(r,t);if(!i.length)return[n];const s=[],a=n.offset,o=n.offset+n.count,c=du(r)/t,l=[];for(const f of i){const{offset:d,count:g}=f,b=d,m=isFinite(g)?g:c-d,p=d+m;b<o&&p>a&&(l.push({pos:Math.max(a,b),isStart:!0}),l.push({pos:Math.min(o,p),isStart:!1}))}l.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(const f of l){const d=f.pos;h!==0&&d!==u&&s.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return s}function jM(r,e){const t=r[r.length-1],n=t.offset+t.count>2**16,i=r.reduce((l,h)=>l+h.count,0),s=n?4:2,a=e?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),o=n?new Uint32Array(a):new Uint16Array(a);let c=0;for(let l=0;l<r.length;l++){const{offset:h,count:u}=r[l];for(let f=0;f<u;f++)o[c+f]=h+f;c+=u}return o}class YM extends HM{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!VM())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Bp,...t},t[lu]||this.init(t)}init(e){const{geometry:t,primitiveStride:n}=this;if(e.indirect){const i=md(t,e.range,n),s=jM(i,e.useSharedArrayBuffer);this._indirectBuffer=s}else WM(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new dt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:md(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class Ri{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let s=0,a=e.length;s<a;s++){const c=e[s][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let s=0,a=t.length;s<a;s++){const o=t[s],c=e.dot(o);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}}Ri.prototype.setFromBox=(function(){const r=new A;return function(t,n){const i=n.min,s=n.max;let a=1/0,o=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){r.x=i.x*c+s.x*(1-c),r.y=i.y*l+s.y*(1-l),r.z=i.z*h+s.z*(1-h);const u=t.dot(r);a=Math.min(u,a),o=Math.max(u,o)}this.min=a,this.max=o}})();const KM=(function(){const r=new A,e=new A,t=new A;return function(i,s,a){const o=i.start,c=r,l=s.start,h=e;t.subVectors(o,l),r.subVectors(i.end,i.start),e.subVectors(s.end,s.start);const u=t.dot(h),f=h.dot(c),d=h.dot(h),g=t.dot(c),m=c.dot(c)*d-f*f;let p,x;m!==0?p=(u*f-g*d)/m:p=0,x=(u+p*f)/d,a.x=p,a.y=x}})(),pu=(function(){const r=new ae,e=new A,t=new A;return function(i,s,a,o){KM(i,s,r);let c=r.x,l=r.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,a),s.at(l,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),i.closestPointToPoint(o,!0,a);return}else if(l>=0&&l<=1){c<0?i.at(0,a):i.at(1,a),s.closestPointToPoint(a,!0,o);return}else{let h;c<0?h=i.start:h=i.end;let u;l<0?u=s.start:u=s.end;const f=e,d=t;if(i.closestPointToPoint(u,!0,e),s.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=d.distanceToSquared(h)){a.copy(f),o.copy(u);return}else{a.copy(h),o.copy(d);return}}}})(),JM=(function(){const r=new A,e=new A,t=new ai,n=new Ci;return function(s,a){const{radius:o,center:c}=s,{a:l,b:h,c:u}=a;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,r).distanceTo(c)<=o||(n.start=l,n.end=u,n.closestPointToPoint(c,!0,r).distanceTo(c)<=o)||(n.start=h,n.end=u,n.closestPointToPoint(c,!0,r).distanceTo(c)<=o))return!0;const b=a.getPlane(t);if(Math.abs(b.distanceToPoint(c))<=o){const p=b.projectPoint(c,e);if(a.containsPoint(p))return!0}return!1}})(),$M=["x","y","z"],yi=1e-15,gd=yi*yi;function Pn(r){return Math.abs(r)<yi}class Jn extends Wt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new A),this.satBounds=new Array(4).fill().map(()=>new Ri),this.points=[this.a,this.b,this.c],this.plane=new ai,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ci,this.needsUpdate=!0}intersectsSphere(e){return JM(e,this)}update(){const e=this.a,t=this.b,n=this.c,i=this.points,s=this.satAxes,a=this.satBounds,o=s[0],c=a[0];this.getNormal(o),c.setFromPoints(o,i);const l=s[1],h=a[1];l.subVectors(e,t),h.setFromPoints(l,i);const u=s[2],f=a[2];u.subVectors(t,n),f.setFromPoints(u,i);const d=s[3],g=a[3];d.subVectors(n,e),g.setFromPoints(d,i);const b=l.length(),m=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,b<yi?m<yi||p<yi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<yi?p<yi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<yi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}}Jn.prototype.closestPointToSegment=(function(){const r=new A,e=new A,t=new Ci;return function(i,s=null,a=null){this.needsUpdate&&this.update();const{start:o,end:c}=i,l=this.points;let h,u=1/0;const f=this.plane.distanceToPoint(o),d=this.plane.distanceToPoint(c);if(f*d<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),a&&a.copy(r),0;for(let g=0;g<3;g++){const b=(g+1)%3;t.start.copy(l[g]),t.end.copy(l[b]),pu(t,i,r,e),h=r.distanceToSquared(e),h<u&&(u=h,s&&s.copy(r),a&&a.copy(e))}return this.closestPointToPoint(o,r),h=o.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),a&&a.copy(o)),this.closestPointToPoint(c,r),h=c.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),a&&a.copy(c)),Math.sqrt(u)}})();Jn.prototype.intersectsTriangle=(function(){const r=new Jn,e=new Ri,t=new Ri,n=new A,i=new A,s=new A,a=new A,o=new Ci,c=new Ci,l=new A,h=new ae,u=new ae;function f(v,_,y,w){const T=n;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?T.copy(v.plane.normal):T.copy(_.plane.normal);const P=v.satBounds,S=v.satAxes;for(let I=1;I<4;I++){const L=P[I],O=S[I];if(e.setFromPoints(O,_.points),L.isSeparated(e)||(a.copy(T).cross(O),e.setFromPoints(a,v.points),t.setFromPoints(a,_.points),e.isSeparated(t)))return!1}const M=_.satBounds,C=_.satAxes;for(let I=1;I<4;I++){const L=M[I],O=C[I];if(e.setFromPoints(O,v.points),L.isSeparated(e)||(a.crossVectors(T,O),e.setFromPoints(a,v.points),t.setFromPoints(a,_.points),e.isSeparated(t)))return!1}return y&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),y.start.set(0,0,0),y.end.set(0,0,0)),!0}function d(v,_,y,w,T,P,S,M,C,I,L){let O=S/(S-M);I.x=w+(T-w)*O,L.start.subVectors(_,v).multiplyScalar(O).add(v),O=S/(S-C),I.y=w+(P-w)*O,L.end.subVectors(y,v).multiplyScalar(O).add(v)}function g(v,_,y,w,T,P,S,M,C,I,L){if(T>0)d(v.c,v.a,v.b,w,_,y,C,S,M,I,L);else if(P>0)d(v.b,v.a,v.c,y,_,w,M,S,C,I,L);else if(M*C>0||S!=0)d(v.a,v.b,v.c,_,y,w,S,M,C,I,L);else if(M!=0)d(v.b,v.a,v.c,y,_,w,M,S,C,I,L);else if(C!=0)d(v.c,v.a,v.b,w,_,y,C,S,M,I,L);else return!0;return!1}function b(v,_,y,w){const T=_.degenerateSegment,P=v.plane.distanceToPoint(T.start),S=v.plane.distanceToPoint(T.end);return Pn(P)?Pn(S)?f(v,_,y,w):(y&&(y.start.copy(T.start),y.end.copy(T.start)),v.containsPoint(T.start)):Pn(S)?(y&&(y.start.copy(T.end),y.end.copy(T.end)),v.containsPoint(T.end)):v.plane.intersectLine(T,n)!=null?(y&&(y.start.copy(n),y.end.copy(n)),v.containsPoint(n)):!1}function m(v,_,y){const w=_.a;return Pn(v.plane.distanceToPoint(w))&&v.containsPoint(w)?(y&&(y.start.copy(w),y.end.copy(w)),!0):!1}function p(v,_,y){const w=v.degenerateSegment,T=_.a;return w.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<gd?(y&&(y.start.copy(T),y.end.copy(T)),!0):!1}function x(v,_,y,w){if(v.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){const T=v.degenerateSegment,P=_.degenerateSegment,S=i,M=s;T.delta(S),P.delta(M);const C=n.subVectors(P.start,T.start),I=S.x*M.y-S.y*M.x;if(Pn(I))return!1;const L=(C.x*M.y-C.y*M.x)/I,O=-(S.x*C.y-S.y*C.x)/I;if(L<0||L>1||O<0||O>1)return!1;const z=T.start.z+S.z*L,H=P.start.z+M.z*O;return Pn(z-H)?(y&&(y.start.copy(T.start).addScaledVector(S,L),y.end.copy(T.start).addScaledVector(S,L)),!0):!1}else return _.isDegenerateIntoPoint?p(v,_,y):b(_,v,y,w);else{if(v.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(v.a)<gd?(y&&(y.start.copy(v.a),y.end.copy(v.a)),!0):!1:_.isDegenerateIntoSegment?p(_,v,y):m(_,v,y);if(_.isDegenerateIntoPoint)return m(v,_,y);if(_.isDegenerateIntoSegment)return b(v,_,y,w)}}return function(_,y=null,w=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(r.copy(_),r.update(),_=r);const T=x(this,_,y,w);if(T!==void 0)return T;const P=this.plane,S=_.plane;let M=S.distanceToPoint(this.a),C=S.distanceToPoint(this.b),I=S.distanceToPoint(this.c);Pn(M)&&(M=0),Pn(C)&&(C=0),Pn(I)&&(I=0);const L=M*C,O=M*I;if(L>0&&O>0)return!1;let z=P.distanceToPoint(_.a),H=P.distanceToPoint(_.b),$=P.distanceToPoint(_.c);Pn(z)&&(z=0),Pn(H)&&(H=0),Pn($)&&($=0);const Y=z*H,N=z*$;if(Y>0&&N>0)return!1;i.copy(P.normal),s.copy(S.normal);const G=i.cross(s);let J=0,te=Math.abs(G.x);const oe=Math.abs(G.y);oe>te&&(te=oe,J=1),Math.abs(G.z)>te&&(J=2);const Me=$M[J],X=this.a[Me],j=this.b[Me],se=this.c[Me],xe=_.a[Me],le=_.b[Me],pe=_.c[Me];if(g(this,X,j,se,L,O,M,C,I,h,o))return f(this,_,y,w);if(g(_,xe,le,pe,Y,N,z,H,$,u,c))return f(this,_,y,w);if(h.y<h.x){const Ie=h.y;h.y=h.x,h.x=Ie,l.copy(o.start),o.start.copy(o.end),o.end.copy(l)}if(u.y<u.x){const Ie=u.y;u.y=u.x,u.x=Ie,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<u.x||u.y<h.x?!1:(y&&(u.x>h.x?y.start.copy(c.start):y.start.copy(o.start),u.y<h.y?y.end.copy(c.end):y.end.copy(o.end)),!0)}})();Jn.prototype.distanceToPoint=(function(){const r=new A;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();Jn.prototype.distanceToTriangle=(function(){const r=new A,e=new A,t=["a","b","c"],n=new Ci,i=new Ci;return function(a,o=null,c=null){const l=o||c?n:null;if(this.intersectsTriangle(a,l,!0))return(o||c)&&(o&&l.getCenter(o),c&&l.getCenter(c)),0;let h=1/0;for(let u=0;u<3;u++){let f;const d=t[u],g=a[d];this.closestPointToPoint(g,r),f=g.distanceToSquared(r),f<h&&(h=f,o&&o.copy(r),c&&c.copy(g));const b=this[d];a.closestPointToPoint(b,r),f=b.distanceToSquared(r),f<h&&(h=f,o&&o.copy(b),c&&c.copy(r))}for(let u=0;u<3;u++){const f=t[u],d=t[(u+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){const b=t[g],m=t[(g+1)%3];i.set(a[b],a[m]),pu(n,i,r,e);const p=r.distanceToSquared(e);p<h&&(h=p,o&&o.copy(r),c&&c.copy(e))}}return Math.sqrt(h)}})();class pn{constructor(e,t,n){this.isOrientedBox=!0,this.min=new A,this.max=new A,this.matrix=new Ee,this.invMatrix=new Ee,this.points=new Array(8).fill().map(()=>new A),this.satAxes=new Array(3).fill().map(()=>new A),this.satBounds=new Array(3).fill().map(()=>new Ri),this.alignedSatBounds=new Array(3).fill().map(()=>new Ri),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}}pn.prototype.update=(function(){return function(){const e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){const f=1*l|2*h|4*u,d=i[f];d.x=l?n.x:t.x,d.y=h?n.y:t.y,d.z=u?n.z:t.z,d.applyMatrix4(e)}const s=this.satBounds,a=this.satAxes,o=i[0];for(let l=0;l<3;l++){const h=a[l],u=s[l],f=1<<l,d=i[f];h.subVectors(o,d),u.setFromPoints(h,i)}const c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();pn.prototype.intersectsBox=(function(){const r=new Ri;return function(t){this.needsUpdate&&this.update();const n=t.min,i=t.max,s=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,o[0].isSeparated(r)||(r.min=n.y,r.max=i.y,o[1].isSeparated(r))||(r.min=n.z,r.max=i.z,o[2].isSeparated(r)))return!1;for(let c=0;c<3;c++){const l=a[c],h=s[c];if(r.setFromBox(l,t),h.isSeparated(r))return!1}return!0}})();pn.prototype.intersectsTriangle=(function(){const r=new Jn,e=new Array(3),t=new Ri,n=new Ri,i=new A;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(r.copy(a),r.update(),a=r);const o=this.satBounds,c=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let f=0;f<3;f++){const d=o[f],g=c[f];if(t.setFromPoints(g,e),d.isSeparated(t))return!1}const l=a.satBounds,h=a.satAxes,u=this.points;for(let f=0;f<3;f++){const d=l[f],g=h[f];if(t.setFromPoints(g,u),d.isSeparated(t))return!1}for(let f=0;f<3;f++){const d=c[f];for(let g=0;g<4;g++){const b=h[g];if(i.crossVectors(d,b),t.setFromPoints(i,e),n.setFromPoints(i,u),t.isSeparated(n))return!1}}return!0}})();pn.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();pn.prototype.distanceToPoint=(function(){const r=new A;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();pn.prototype.distanceToBox=(function(){const r=["x","y","z"],e=new Array(12).fill().map(()=>new Ci),t=new Array(12).fill().map(()=>new Ci),n=new A,i=new A;return function(a,o=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(c||l)&&(a.getCenter(i),this.closestPointToPoint(i,n),a.clampPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;const h=o*o,u=a.min,f=a.max,d=this.points;let g=1/0;for(let m=0;m<8;m++){const p=d[m];i.copy(p).clamp(u,f);const x=p.distanceToSquared(i);if(x<g&&(g=x,c&&c.copy(p),l&&l.copy(i),x<h))return Math.sqrt(x)}let b=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){const v=(m+1)%3,_=(m+2)%3,y=p<<v|x<<_,w=1<<m|p<<v|x<<_,T=d[y],P=d[w];e[b].set(T,P);const M=r[m],C=r[v],I=r[_],L=t[b],O=L.start,z=L.end;O[M]=u[M],O[C]=p?u[C]:f[C],O[I]=x?u[I]:f[I],z[M]=f[M],z[C]=p?u[C]:f[C],z[I]=x?u[I]:f[I],b++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let x=0;x<=1;x++){i.x=m?f.x:u.x,i.y=p?f.y:u.y,i.z=x?f.z:u.z,this.closestPointToPoint(i,n);const v=i.distanceToSquared(n);if(v<g&&(g=v,c&&c.copy(n),l&&l.copy(i),v<h))return Math.sqrt(v)}for(let m=0;m<12;m++){const p=e[m];for(let x=0;x<12;x++){const v=t[x];pu(p,v,n,i);const _=n.distanceToSquared(i);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(i),_<h))return Math.sqrt(_)}}return Math.sqrt(g)}})();class ZM extends fu{constructor(){super(()=>new Jn)}}const Ln=new ZM,Wr=new A,xl=new A;function QM(r,e,t={},n=0,i=1/0){const s=n*n,a=i*i;let o=1/0,c=null;if(r.shapecast({boundsTraverseOrder:h=>(Wr.copy(e).clamp(h.min,h.max),Wr.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<o&&f<a,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,Wr);const f=e.distanceToSquared(Wr);return f<o&&(xl.copy(Wr),o=f,c=u),f<s}}),o===1/0)return null;const l=Math.sqrt(o);return t.point?t.point.copy(xl):t.point=xl.clone(),t.distance=l,t.faceIndex=c,t}const _o=parseInt(Ma)>=169,e1=parseInt(Ma)<=161,ls=new A,hs=new A,us=new A,yo=new ae,Mo=new ae,So=new ae,xd=new A,bd=new A,vd=new A,qr=new A;function t1(r,e,t,n,i,s,a,o){let c;if(s===sn?c=r.intersectTriangle(n,t,e,!0,i):c=r.intersectTriangle(e,t,n,s!==Kt,i),c===null)return null;const l=r.origin.distanceTo(i);return l<a||l>o?null:{distance:l,point:i.clone()}}function _d(r,e,t,n,i,s,a,o,c,l,h){ls.fromBufferAttribute(e,s),hs.fromBufferAttribute(e,a),us.fromBufferAttribute(e,o);const u=t1(r,ls,hs,us,qr,c,l,h);if(u){if(n){yo.fromBufferAttribute(n,s),Mo.fromBufferAttribute(n,a),So.fromBufferAttribute(n,o),u.uv=new ae;const d=Wt.getInterpolation(qr,ls,hs,us,yo,Mo,So,u.uv);_o||(u.uv=d)}if(i){yo.fromBufferAttribute(i,s),Mo.fromBufferAttribute(i,a),So.fromBufferAttribute(i,o),u.uv1=new ae;const d=Wt.getInterpolation(qr,ls,hs,us,yo,Mo,So,u.uv1);_o||(u.uv1=d),e1&&(u.uv2=u.uv1)}if(t){xd.fromBufferAttribute(t,s),bd.fromBufferAttribute(t,a),vd.fromBufferAttribute(t,o),u.normal=new A;const d=Wt.getInterpolation(qr,ls,hs,us,xd,bd,vd,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),_o||(u.normal=d)}const f={a:s,b:a,c:o,normal:new A,materialIndex:0};if(Wt.getNormal(ls,hs,us,f.normal),u.face=f,u.faceIndex=s,_o){const d=new A;Wt.getBarycoord(qr,ls,hs,us,d),u.barycoord=d}}return u}function yd(r){return r&&r.isMaterial?r.side:r}function fc(r,e,t,n,i,s,a){const o=n*3;let c=o+0,l=o+1,h=o+2;const{index:u,groups:f}=r;r.index&&(c=u.getX(c),l=u.getX(l),h=u.getX(h));const{position:d,normal:g,uv:b,uv1:m}=r.attributes;if(Array.isArray(e)){const p=n*3;for(let x=0,v=f.length;x<v;x++){const{start:_,count:y,materialIndex:w}=f[x];if(p>=_&&p<_+y){const T=yd(e[w]),P=_d(t,d,g,b,m,c,l,h,T,s,a);if(P)if(P.faceIndex=n,P.face.materialIndex=w,i)i.push(P);else return P}}}else{const p=yd(e),x=_d(t,d,g,b,m,c,l,h,p,s,a);if(x)if(x.faceIndex=n,x.face.materialIndex=0,i)i.push(x);else return x}return null}function Xt(r,e,t,n){const i=r.a,s=r.b,a=r.c;let o=e,c=e+1,l=e+2;t&&(o=t.getX(o),c=t.getX(c),l=t.getX(l)),i.x=n.getX(o),i.y=n.getY(o),i.z=n.getZ(o),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),a.x=n.getX(l),a.y=n.getY(l),a.z=n.getZ(l)}function n1(r,e,t,n,i,s,a,o){const{geometry:c,_indirectBuffer:l}=r;for(let h=n,u=n+i;h<u;h++)fc(c,e,t,h,s,a,o)}function i1(r,e,t,n,i,s,a){const{geometry:o,_indirectBuffer:c}=r;let l=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=fc(o,e,t,u,null,s,a),d&&d.distance<l&&(h=d,l=d.distance)}return h}function s1(r,e,t,n,i,s,a){const{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let h=r,u=e+r;h<u;h++){let f;if(f=h,Xt(a,f*3,c,l),a.needsUpdate=!0,n(a,f,i,s))return!0}return!1}function r1(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let s,a,o,c,l=0;const h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],a=new Uint32Array(s),o=new Uint16Array(s),c=new Float32Array(s),u(0,l),l+=s.byteLength;function u(f,d,g=!1){const b=f*2;if(Nt(b,o)){const m=qt(f,a),p=nn(b,o);let x=1/0,v=1/0,_=1/0,y=-1/0,w=-1/0,T=-1/0;for(let P=3*m,S=3*(m+p);P<S;P++){let M=n[P];const C=i.getX(M),I=i.getY(M),L=i.getZ(M);C<x&&(x=C),C>y&&(y=C),I<v&&(v=I),I>w&&(w=I),L<_&&(_=L),L>T&&(T=L)}return c[f+0]!==x||c[f+1]!==v||c[f+2]!==_||c[f+3]!==y||c[f+4]!==w||c[f+5]!==T?(c[f+0]=x,c[f+1]=v,c[f+2]=_,c[f+3]=y,c[f+4]=w,c[f+5]=T,!0):!1}else{const m=Bt(f),p=zt(f,a);let x=g,v=!1,_=!1;if(e){if(!x){const M=m/Ot+d/An,C=p/Ot+d/An;v=e.has(M),_=e.has(C),x=!v&&!_}}else v=!0,_=!0;const y=x||v,w=x||_;let T=!1;y&&(T=u(m,d,x));let P=!1;w&&(P=u(p,d,x));const S=T||P;if(S)for(let M=0;M<3;M++){const C=m+M,I=p+M,L=c[C],O=c[C+3],z=c[I],H=c[I+3];c[f+M]=L<z?L:z,c[f+M+3]=O>H?O:H}return S}}}function Fn(r,e,t,n,i){let s,a,o,c,l,h;const u=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,g=t.origin.x,b=t.origin.y,m=t.origin.z;let p=e[r],x=e[r+3],v=e[r+1],_=e[r+3+1],y=e[r+2],w=e[r+3+2];return u>=0?(s=(p-g)*u,a=(x-g)*u):(s=(x-g)*u,a=(p-g)*u),f>=0?(o=(v-b)*f,c=(_-b)*f):(o=(_-b)*f,c=(v-b)*f),s>c||o>a||((o>s||isNaN(s))&&(s=o),(c<a||isNaN(a))&&(a=c),d>=0?(l=(y-m)*d,h=(w-m)*d):(l=(w-m)*d,h=(y-m)*d),s>h||l>a)?!1:((l>s||s!==s)&&(s=l),(h<a||a!==a)&&(a=h),s<=i&&a>=n)}function a1(r,e,t,n,i,s,a,o){const{geometry:c,_indirectBuffer:l}=r;for(let h=n,u=n+i;h<u;h++){let f=l?l[h]:h;fc(c,e,t,f,s,a,o)}}function o1(r,e,t,n,i,s,a){const{geometry:o,_indirectBuffer:c}=r;let l=1/0,h=null;for(let u=n,f=n+i;u<f;u++){let d;d=fc(o,e,t,c?c[u]:u,null,s,a),d&&d.distance<l&&(h=d,l=d.distance)}return h}function c1(r,e,t,n,i,s,a){const{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let h=r,u=e+r;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Xt(a,f*3,c,l),a.needsUpdate=!0,n(a,f,i,s))return!0}return!1}function l1(r,e,t,n,i,s,a){lt.setBuffer(r._roots[e]),Fn(0,lt.float32Array,n,s,a)&&Ah(0,r,t,n,i,s,a),lt.clearBuffer()}function Ah(r,e,t,n,i,s,a){const{float32Array:o,uint16Array:c,uint32Array:l}=lt,h=r*2;if(Nt(h,c)){const f=qt(r,l),d=nn(h,c);n1(e,t,n,f,d,i,s,a)}else{const f=Bt(r);Fn(f,o,n,s,a)&&Ah(f,e,t,n,i,s,a);const d=zt(r,l);Fn(d,o,n,s,a)&&Ah(d,e,t,n,i,s,a)}}const h1=["x","y","z"];function u1(r,e,t,n,i,s){lt.setBuffer(r._roots[e]);let a=null;return Fn(0,lt.float32Array,n,i,s)&&(a=Eh(0,r,t,n,i,s)),lt.clearBuffer(),a}function Eh(r,e,t,n,i,s){const{float32Array:a,uint16Array:o,uint32Array:c}=lt;let l=r*2;if(Nt(l,o)){const u=qt(r,c),f=nn(l,o);return i1(e,t,n,u,f,i,s)}else{const u=hu(r,c),f=h1[u],g=n.direction[f]>=0;let b,m;g?(b=Bt(r),m=zt(r,c)):(b=zt(r,c),m=Bt(r));const x=Fn(b,a,n,i,s)?Eh(b,e,t,n,i,s):null;if(x){const y=x.point[f];if(g?y<=a[m+u]:y>=a[m+u+3])return x}const _=Fn(m,a,n,i,s)?Eh(m,e,t,n,i,s):null;return x&&_?x.distance<=_.distance?x:_:x||_||null}}const wo=new dt,Js=new Jn,$s=new Jn,Xr=new Ee,Md=new pn,To=new pn;function f1(r,e,t,n){lt.setBuffer(r._roots[e]);const i=Ch(0,r,t,n);return lt.clearBuffer(),i}function Ch(r,e,t,n,i=null){const{float32Array:s,uint16Array:a,uint32Array:o}=lt;let c=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Md.set(t.boundingBox.min,t.boundingBox.max,n),i=Md),Nt(c,a)){const h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,g=t.attributes.position,b=qt(r,o),m=nn(c,a);if(Xr.copy(n).invert(),t.boundsTree)return Dt(r,s,To),To.matrix.copy(Xr),To.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>To.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let v=b*3,_=(m+b)*3;v<_;v+=3)if(Xt($s,v,u,f),$s.needsUpdate=!0,x.intersectsTriangle($s))return!0;return!1}});{const p=uc(t);for(let x=b*3,v=(m+b)*3;x<v;x+=3){Xt(Js,x,u,f),Js.a.applyMatrix4(Xr),Js.b.applyMatrix4(Xr),Js.c.applyMatrix4(Xr),Js.needsUpdate=!0;for(let _=0,y=p*3;_<y;_+=3)if(Xt($s,_,d,g),$s.needsUpdate=!0,Js.intersectsTriangle($s))return!0}}}else{const h=Bt(r),u=zt(r,o);return Dt(h,s,wo),!!(i.intersectsBox(wo)&&Ch(h,e,t,n,i)||(Dt(u,s,wo),i.intersectsBox(wo)&&Ch(u,e,t,n,i)))}}const Ao=new Ee,bl=new pn,jr=new pn,d1=new A,p1=new A,m1=new A,g1=new A;function x1(r,e,t,n={},i={},s=0,a=1/0){e.boundingBox||e.computeBoundingBox(),bl.set(e.boundingBox.min,e.boundingBox.max,t),bl.needsUpdate=!0;const o=r.geometry,c=o.attributes.position,l=o.index,h=e.attributes.position,u=e.index,f=Ln.getPrimitive(),d=Ln.getPrimitive();let g=d1,b=p1,m=null,p=null;i&&(m=m1,p=g1);let x=1/0,v=null,_=null;return Ao.copy(t).invert(),jr.matrix.copy(Ao),r.shapecast({boundsTraverseOrder:y=>bl.distanceToBox(y),intersectsBounds:(y,w,T)=>T<x&&T<a?(w&&(jr.min.copy(y.min),jr.max.copy(y.max),jr.needsUpdate=!0),!0):!1,intersectsRange:(y,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:P=>jr.distanceToBox(P),intersectsBounds:(P,S,M)=>M<x&&M<a,intersectsRange:(P,S)=>{for(let M=P,C=P+S;M<C;M++){Xt(d,3*M,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let I=y,L=y+w;I<L;I++){Xt(f,3*I,l,c),f.needsUpdate=!0;const O=f.distanceToTriangle(d,g,m);if(O<x&&(b.copy(g),p&&p.copy(m),x=O,v=I,_=M),O<s)return!0}}}});{const T=uc(e);for(let P=0,S=T;P<S;P++){Xt(d,3*P,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=y,C=y+w;M<C;M++){Xt(f,3*M,l,c),f.needsUpdate=!0;const I=f.distanceToTriangle(d,g,m);if(I<x&&(b.copy(g),p&&p.copy(m),x=I,v=M,_=P),I<s)return!0}}}}}),Ln.releasePrimitive(f),Ln.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=x,n.faceIndex=v,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ao),b.applyMatrix4(Ao),i.distance=b.sub(i.point).length(),i.faceIndex=_),n)}function b1(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let s,a,o,c,l=0;const h=r._roots;for(let f=0,d=h.length;f<d;f++)s=h[f],a=new Uint32Array(s),o=new Uint16Array(s),c=new Float32Array(s),u(0,l),l+=s.byteLength;function u(f,d,g=!1){const b=f*2;if(Nt(b,o)){const m=qt(f,a),p=nn(b,o);let x=1/0,v=1/0,_=1/0,y=-1/0,w=-1/0,T=-1/0;for(let P=m,S=m+p;P<S;P++){const M=3*r.resolveTriangleIndex(P);for(let C=0;C<3;C++){let I=M+C;I=n?n[I]:I;const L=i.getX(I),O=i.getY(I),z=i.getZ(I);L<x&&(x=L),L>y&&(y=L),O<v&&(v=O),O>w&&(w=O),z<_&&(_=z),z>T&&(T=z)}}return c[f+0]!==x||c[f+1]!==v||c[f+2]!==_||c[f+3]!==y||c[f+4]!==w||c[f+5]!==T?(c[f+0]=x,c[f+1]=v,c[f+2]=_,c[f+3]=y,c[f+4]=w,c[f+5]=T,!0):!1}else{const m=Bt(f),p=zt(f,a);let x=g,v=!1,_=!1;if(e){if(!x){const M=m/Ot+d/An,C=p/Ot+d/An;v=e.has(M),_=e.has(C),x=!v&&!_}}else v=!0,_=!0;const y=x||v,w=x||_;let T=!1;y&&(T=u(m,d,x));let P=!1;w&&(P=u(p,d,x));const S=T||P;if(S)for(let M=0;M<3;M++){const C=m+M,I=p+M,L=c[C],O=c[C+3],z=c[I],H=c[I+3];c[f+M]=L<z?L:z,c[f+M+3]=O>H?O:H}return S}}}function v1(r,e,t,n,i,s,a){lt.setBuffer(r._roots[e]),Fn(0,lt.float32Array,n,s,a)&&Rh(0,r,t,n,i,s,a),lt.clearBuffer()}function Rh(r,e,t,n,i,s,a){const{float32Array:o,uint16Array:c,uint32Array:l}=lt,h=r*2;if(Nt(h,c)){const f=qt(r,l),d=nn(h,c);a1(e,t,n,f,d,i,s,a)}else{const f=Bt(r);Fn(f,o,n,s,a)&&Rh(f,e,t,n,i,s,a);const d=zt(r,l);Fn(d,o,n,s,a)&&Rh(d,e,t,n,i,s,a)}}const _1=["x","y","z"];function y1(r,e,t,n,i,s){lt.setBuffer(r._roots[e]);let a=null;return Fn(0,lt.float32Array,n,i,s)&&(a=Ph(0,r,t,n,i,s)),lt.clearBuffer(),a}function Ph(r,e,t,n,i,s){const{float32Array:a,uint16Array:o,uint32Array:c}=lt;let l=r*2;if(Nt(l,o)){const u=qt(r,c),f=nn(l,o);return o1(e,t,n,u,f,i,s)}else{const u=hu(r,c),f=_1[u],g=n.direction[f]>=0;let b,m;g?(b=Bt(r),m=zt(r,c)):(b=zt(r,c),m=Bt(r));const x=Fn(b,a,n,i,s)?Ph(b,e,t,n,i,s):null;if(x){const y=x.point[f];if(g?y<=a[m+u]:y>=a[m+u+3])return x}const _=Fn(m,a,n,i,s)?Ph(m,e,t,n,i,s):null;return x&&_?x.distance<=_.distance?x:_:x||_||null}}const Eo=new dt,Zs=new Jn,Qs=new Jn,Yr=new Ee,Sd=new pn,Co=new pn;function M1(r,e,t,n){lt.setBuffer(r._roots[e]);const i=Ih(0,r,t,n);return lt.clearBuffer(),i}function Ih(r,e,t,n,i=null){const{float32Array:s,uint16Array:a,uint32Array:o}=lt;let c=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Sd.set(t.boundingBox.min,t.boundingBox.max,n),i=Sd),Nt(c,a)){const h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,g=t.attributes.position,b=qt(r,o),m=nn(c,a);if(Yr.copy(n).invert(),t.boundsTree)return Dt(r,s,Co),Co.matrix.copy(Yr),Co.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>Co.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let v=b,_=m+b;v<_;v++)if(Xt(Qs,3*e.resolveTriangleIndex(v),u,f),Qs.needsUpdate=!0,x.intersectsTriangle(Qs))return!0;return!1}});{const p=uc(t);for(let x=b,v=m+b;x<v;x++){const _=e.resolveTriangleIndex(x);Xt(Zs,3*_,u,f),Zs.a.applyMatrix4(Yr),Zs.b.applyMatrix4(Yr),Zs.c.applyMatrix4(Yr),Zs.needsUpdate=!0;for(let y=0,w=p*3;y<w;y+=3)if(Xt(Qs,y,d,g),Qs.needsUpdate=!0,Zs.intersectsTriangle(Qs))return!0}}}else{const h=Bt(r),u=zt(r,o);return Dt(h,s,Eo),!!(i.intersectsBox(Eo)&&Ih(h,e,t,n,i)||(Dt(u,s,Eo),i.intersectsBox(Eo)&&Ih(u,e,t,n,i)))}}const Ro=new Ee,vl=new pn,Kr=new pn,S1=new A,w1=new A,T1=new A,A1=new A;function E1(r,e,t,n={},i={},s=0,a=1/0){e.boundingBox||e.computeBoundingBox(),vl.set(e.boundingBox.min,e.boundingBox.max,t),vl.needsUpdate=!0;const o=r.geometry,c=o.attributes.position,l=o.index,h=e.attributes.position,u=e.index,f=Ln.getPrimitive(),d=Ln.getPrimitive();let g=S1,b=w1,m=null,p=null;i&&(m=T1,p=A1);let x=1/0,v=null,_=null;return Ro.copy(t).invert(),Kr.matrix.copy(Ro),r.shapecast({boundsTraverseOrder:y=>vl.distanceToBox(y),intersectsBounds:(y,w,T)=>T<x&&T<a?(w&&(Kr.min.copy(y.min),Kr.max.copy(y.max),Kr.needsUpdate=!0),!0):!1,intersectsRange:(y,w)=>{if(e.boundsTree){const T=e.boundsTree;return T.shapecast({boundsTraverseOrder:P=>Kr.distanceToBox(P),intersectsBounds:(P,S,M)=>M<x&&M<a,intersectsRange:(P,S)=>{for(let M=P,C=P+S;M<C;M++){const I=T.resolveTriangleIndex(M);Xt(d,3*I,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=y,O=y+w;L<O;L++){const z=r.resolveTriangleIndex(L);Xt(f,3*z,l,c),f.needsUpdate=!0;const H=f.distanceToTriangle(d,g,m);if(H<x&&(b.copy(g),p&&p.copy(m),x=H,v=L,_=M),H<s)return!0}}}})}else{const T=uc(e);for(let P=0,S=T;P<S;P++){Xt(d,3*P,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=y,C=y+w;M<C;M++){const I=r.resolveTriangleIndex(M);Xt(f,3*I,l,c),f.needsUpdate=!0;const L=f.distanceToTriangle(d,g,m);if(L<x&&(b.copy(g),p&&p.copy(m),x=L,v=M,_=P),L<s)return!0}}}}}),Ln.releasePrimitive(f),Ln.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(b):n.point=b.clone(),n.distance=x,n.faceIndex=v,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Ro),b.applyMatrix4(Ro),i.distance=b.sub(i.point).length(),i.faceIndex=_),n)}function wd(r,e,t){return r===null?null:(r.point.applyMatrix4(e.matrixWorld),r.distance=r.point.distanceTo(t.ray.origin),r.object=e,r)}const Po=new pn,Io=new yr,Td=new A,Ad=new Ee,Ed=new A,_l=["getX","getY","getZ"];class ec extends YM{static serialize(e,t={}){t={cloneBuffers:!0,...t};const n=e.geometry,i=e._roots,s=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=i.map(c=>c.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=s?s.slice():null):(o.roots=i,o.index=a?a.array:null,o.indirectBuffer=s),o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};const{index:i,roots:s,indirectBuffer:a}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));const o=new ec(t,{...n,[lu]:!0});if(o._roots=s,o._indirectBuffer=a||null,n.setIndex){const l=t.getIndex();if(l===null){const h=new St(e.index,1,!1);t.setIndex(h)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return o;function c(l){for(let h=0;h<l.length;h++){const u=l[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,b=u.byteLength/An;g<b;g++){const m=Ot*g,p=2*m;Nt(p,d)||(f[m+6]=f[m+6]/Ot-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){const i=this.geometry,s=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,l=(s?s[e]:e)*3;let h=l+0,u=l+1,f=l+2;o&&(h=o[h],u=o[u],f=o[f]);for(let d=0;d<3;d++){const g=a[_l[d]](h),b=a[_l[d]](u),m=a[_l[d]](f);let p=g;b<p&&(p=b),m<p&&(p=m);let x=g;b>x&&(x=b),m>x&&(x=m),t[n+d]=p,t[n+d+3]=x}return t}computePrimitiveBounds(e,t,n){const i=this.geometry,s=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,c=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=a.array,h=a.offset||0;let u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);const f=["getX","getY","getZ"],d=n.offset;for(let g=e,b=e+t;g<b;g++){const p=(s?s[g]:g)*3,x=(g-d)*6;let v=p+0,_=p+1,y=p+2;o&&(v=o[v],_=o[_],y=o[y]),c||(v=v*u+h,_=_*u+h,y=y*u+h);for(let w=0;w<3;w++){let T,P,S;c?(T=a[f[w]](v),P=a[f[w]](_),S=a[f[w]](y)):(T=l[v+w],P=l[_+w],S=l[y+w]);let M=T;P<M&&(M=P),S<M&&(M=S);let C=T;P>C&&(C=P),S>C&&(C=S);const I=(C-M)/2,L=w*2;n[x+L+0]=M+I,n[x+L+1]=I+(Math.abs(M)+I)*Go}}return n}raycastObject3D(e,t,n=[]){const{material:i}=e;if(i===void 0)return;Ad.copy(e.matrixWorld).invert(),Io.copy(t.ray).applyMatrix4(Ad),Ed.setFromMatrixScale(e.matrixWorld),Td.copy(Io.direction).multiply(Ed);const s=Td.length(),a=t.near/s,o=t.far/s;if(t.firstHitOnly===!0){let c=this.raycastFirst(Io,i,a,o);c=wd(c,e,t),c&&n.push(c)}else{const c=this.raycast(Io,i,a,o);for(let l=0,h=c.length;l<h;l++){const u=wd(c[l],e,t);u&&n.push(u)}}return n}refit(e=null){return(this.indirect?b1:r1)(this,e)}raycast(e,t=Yn,n=0,i=1/0){const s=this._roots,a=[],o=this.indirect?v1:l1;for(let c=0,l=s.length;c<l;c++)o(this,c,t,e,a,n,i);return a}raycastFirst(e,t=Yn,n=0,i=1/0){const s=this._roots;let a=null;const o=this.indirect?y1:u1;for(let c=0,l=s.length;c<l;c++){const h=o(this,c,t,e,n,i);h!=null&&(a==null||h.distance<a.distance)&&(a=h)}return a}intersectsGeometry(e,t){let n=!1;const i=this._roots,s=this.indirect?M1:f1;for(let a=0,o=i.length;a<o&&(n=s(this,a,e,t),!n);a++);return n}shapecast(e){const t=Ln.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?c1:s1});return Ln.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:s}=n;const a=Ln.getPrimitive(),o=this.geometry.index,c=this.geometry.attributes.position,l=Ln.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(s){if(!(e instanceof ec))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const f=(d,g,b,m,p,x,v,_)=>{for(let y=b,w=b+m;y<w;y++){const T=e.resolveTriangleIndex(y);Xt(l,T*3,h,u),l.a.applyMatrix4(t),l.b.applyMatrix4(t),l.c.applyMatrix4(t),l.needsUpdate=!0;for(let P=d,S=d+g;P<S;P++){const M=this.resolveTriangleIndex(P);if(Xt(a,M*3,o,c),a.needsUpdate=!0,s(a,l,M,T,p,x,v,_))return!0}}return!1};if(i){const d=i;i=function(g,b,m,p,x,v,_,y){return d(g,b,m,p,x,v,_,y)?!0:f(g,b,m,p,x,v,_,y)}}else i=f}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Po.set(e.min,e.max,t),Po.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Po.intersectsBox(n),intersectsTriangle:n=>Po.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},s=0,a=1/0){return(this.indirect?E1:x1)(this,e,t,n,i,s,a)}closestPointToPoint(e,t={},n=0,i=1/0){return QM(this,e,t,n,i)}}const ir={Mesh:ee.prototype.raycast,Line:wa.prototype.raycast,LineSegments:sc.prototype.raycast,LineLoop:Qh.prototype.raycast,Points:Sr.prototype.raycast,BatchedMesh:F0.prototype.raycast},jt=new ee,Do=[];function C1(r,e){if(this.isBatchedMesh)R1.call(this,r,e);else{const{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,r,e);else{let n;if(this instanceof ee)n=ir.Mesh;else if(this instanceof sc)n=ir.LineSegments;else if(this instanceof Qh)n=ir.LineLoop;else if(this instanceof wa)n=ir.Line;else if(this instanceof Sr)n=ir.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,r,e)}}}function R1(r,e){if(this.boundsTrees){const t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,s=this.matrixWorld;jt.material=this.material,jt.geometry=this.geometry;const a=jt.geometry.boundsTree,o=jt.geometry.drawRange;jt.geometry.boundingSphere===null&&(jt.geometry.boundingSphere=new fn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;const h=n[c].geometryIndex;if(jt.geometry.boundsTree=t[h],this.getMatrixAt(c,jt.matrixWorld).premultiply(s),!jt.geometry.boundsTree){this.getBoundingBoxAt(h,jt.geometry.boundingBox),this.getBoundingSphereAt(h,jt.geometry.boundingSphere);const u=i[h];jt.geometry.setDrawRange(u.start,u.count)}jt.raycast(r,Do);for(let u=0,f=Do.length;u<f;u++){const d=Do[u];d.object=this,d.batchId=c,e.push(d)}Do.length=0}jt.geometry.boundsTree=a,jt.geometry.drawRange=o,jt.material=null,jt.geometry=null}else ir.BatchedMesh.call(this,r,e)}function P1(r={}){const{type:e=ec}=r;return this.boundsTree=new e(this,r),this.boundsTree}const Hi=1024,ii=128,Jr=16,Cd=.03,Vi=(r,e=un)=>new rn(r,r,{type:e,format:hn,minFilter:Jt,magFilter:Jt,depthBuffer:!1,generateMipmaps:!1}),I1=`
  varying vec3 vPos; varying vec3 vN;
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0);
    vPos = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
  }`,er="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",D1={sponge:0,hose:1,cloth:2};class L1{constructor(e){this.renderer=e,this.opMat=new xt({vertexShader:er,uniforms:{uPrev:{value:null},uPos:{value:this.pos.texture},uNrm:{value:this.nrm.texture},uPts:{value:this.pts},uN:{value:0},uR:{value:.1},uMode:{value:0},uAmount:{value:0},uView:{value:new A},uReach:{value:this.reach.texture},uOpen:{value:Cd}},fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uPrev, uPos, uNrm;
        uniform vec3 uPts[${Jr}]; uniform int uN; uniform float uR, uAmount; uniform int uMode; uniform vec3 uView;
        uniform sampler2D uReach; uniform float uOpen;
        void main(){
          vec4 c = texture2D(uPrev, vUv);
          vec4 P = texture2D(uPos, vUv);
          if (P.w < 0.1) { gl_FragColor = c; return; }
          // cabin, underside and other hidden spots are never painted (only the global cleanup modes touch them)
          vec2 rc = texture2D(uReach, vUv).rg;
          bool open = rc.r >= uOpen && rc.g > 0.5;
          if (!open && (uMode < 10 || uMode == 11 || uMode == 13)) { gl_FragColor = c; return; }
          vec3 N = normalize(texture2D(uNrm, vUv).xyz);
          float f = 0.0;
          if (uMode < 10) {
            for (int i = 0; i < ${Jr}; i++) {
              if (i >= uN) break;
              float d = distance(P.xyz, uPts[i]);
              f = max(f, sqrt(clamp(1.0 - d / uR, 0.0, 1.0)));
            }
            // only surfaces facing the player: no painting through the roof onto the seats
            f *= smoothstep(0.0, 0.35, dot(N, -uView));
          } else f = 1.0;
          float a = uAmount * f;
          if (uMode == 0) {                      // sponge: build foam
            c.r = min(1.0, c.r + a);
          } else if (uMode == 1) {               // hose: wash foam away, take the dirt with it
            float had = c.r;
            c.r = max(0.0, c.r - a);
            if (f > 0.01) c.g = max(c.g, f);
            if (had > 0.02 && c.r < 0.05) c.a = 1.0;
          } else if (uMode == 2) {               // cloth: dry and polish where there is no foam
            if (c.r < 0.05) { c.g = max(0.0, c.g - a * 1.5); c.b = min(1.0, c.b + a); }
          } else if (uMode == 10) {              // leftover foam slides off on its own
            float had = c.r;
            c.r = max(0.0, c.r - uAmount);
            if (had > 0.0 && c.r < 0.05) { c.a = 1.0; c.g = max(c.g, 0.8); }
          } else if (uMode == 11) {              // polish the rest to a shine
            c.b = min(1.0, c.b + uAmount); c.g = max(0.0, c.g - uAmount);
          } else if (uMode == 12) {              // reset to a dirty, dry car
            c = vec4(0.0);
          } else if (uMode == 13) {              // foam spreads over the rest of the body
            c.r = min(1.0, c.r + uAmount);
          } else if (uMode == 14) {              // clear a sphere completely (her face when she appears), any facing
            float d = distance(P.xyz, uPts[0]);
            float k = 1.0 - smoothstep(uR * 0.8, uR, d);
            c.r *= 1.0 - k; c.a = max(c.a, k); c.g = max(c.g, k * 0.6);
          }
          gl_FragColor = c;
        }`})}renderer;pos=Vi(Hi);nrm=Vi(Hi);reach=Vi(Hi);a=Vi(Hi);b=Vi(Hi);stats=Vi(ii,Kn);statsBuf=new Uint8Array(ii*ii*4);quad=new Ra;opMat;pts=Array.from({length:Jr},()=>new A);get texture(){return this.a.texture}get reachTexture(){return this.reach.texture}bake(e,t,n,i){const s=this.renderer,a=s.getRenderTarget(),o=s.autoClear,c=s.getClearColor(new be),l=s.getClearAlpha();s.setClearColor(0,0),e.updateMatrixWorld(!0);const h=new Kh,u=new ee(e.geometry);u.matrixAutoUpdate=!1,u.matrix.copy(e.matrixWorld),u.matrixWorld.copy(e.matrixWorld),u.frustumCulled=!1,h.add(u);const f=new jh,d=S=>new xt({vertexShader:I1,fragmentShader:S,side:Kt,depthTest:!1});u.material=d("varying vec3 vPos; varying vec3 vN; void main(){ gl_FragColor = vec4(vPos, 1.0); }"),s.setRenderTarget(this.pos),s.clear(),s.render(h,f),u.material=d("varying vec3 vPos; varying vec3 vN; void main(){ gl_FragColor = vec4(normalize(vN), 1.0); }"),s.setRenderTarget(this.nrm),s.clear(),s.render(h,f);const g=Vi(Hi),b=!!e.geometry.attributes.exterior;u.material=new xt({vertexShader:b?"attribute float exterior; varying float vE; void main(){ vE = exterior; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }":"varying float vE; void main(){ vE = 1.0; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }",fragmentShader:"varying float vE; void main(){ gl_FragColor = vec4(vec3(vE), 1.0); }",side:Kt,depthTest:!1}),s.setRenderTarget(g),s.clear(),s.render(h,f);const m=new xt({vertexShader:er,uniforms:{uSrc:{value:null},uTexel:{value:1/Hi}},fragmentShader:`
        varying vec2 vUv; uniform sampler2D uSrc; uniform float uTexel;
        void main(){
          vec4 c = texture2D(uSrc, vUv);
          if (c.w > 0.1) { gl_FragColor = c; return; }
          vec4 s = vec4(0.0); float n = 0.0;
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec4 t = texture2D(uSrc, vUv + vec2(float(x), float(y)) * uTexel);
            if (t.w > 0.1) { s += vec4(t.xyz, 1.0); n += 1.0; }
          }
          gl_FragColor = n > 0.0 ? vec4(s.xyz / n, 0.5) : vec4(0.0);
        }`});for(const S of[this.pos,this.nrm,g]){const M=Vi(Hi);let C=S,I=M;for(let L=0;L<6;L++)m.uniforms.uSrc.value=C.texture,this.quad.material=m,s.setRenderTarget(I),this.quad.render(s),[C,I]=[I,C];C!==S&&this.copy(C,S),M.dispose()}const p=new rn(512,512,{depthTexture:new eu(512,512)}),x=new Yt(45,1,.1,30),v=7,_=e.layers.mask;e.layers.enable(v),x.layers.set(v);const y=new xt({vertexShader:er,uniforms:{uPos:{value:this.pos.texture},uNrm:{value:this.nrm.texture},uDepth:{value:p.depthTexture},uVP:{value:new Ee},uCam:{value:new A},uNear:{value:x.near},uFar:{value:x.far},uWeight:{value:1/n.length}},fragmentShader:`
        varying vec2 vUv; uniform sampler2D uPos, uNrm, uDepth; uniform mat4 uVP; uniform vec3 uCam; uniform float uNear, uFar, uWeight;
        float lin(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
        void main(){
          vec4 P = texture2D(uPos, vUv);
          if (P.w < 0.1) { gl_FragColor = vec4(0.0); return; }
          vec3 N = normalize(texture2D(uNrm, vUv).xyz);
          vec4 clip = uVP * vec4(P.xyz, 1.0);
          vec3 ndc = clip.xyz / clip.w;
          vec2 s = ndc.xy * 0.5 + 0.5;
          float vis = 0.0;
          if (clip.w > 0.0 && all(greaterThan(s, vec2(0.0))) && all(lessThan(s, vec2(1.0)))) {
            float scene = lin(texture2D(uDepth, s).x);
            float me = lin(ndc.z * 0.5 + 0.5);
            if (me <= scene + 0.03 && dot(N, normalize(uCam - P.xyz)) > 0.15) vis = 1.0;
          }
          gl_FragColor = vec4(vis * uWeight, 0.0, 0.0, 0.0);
        }`,blending:Al,blendEquation:Mi,blendSrc:Qr,blendDst:Qr,transparent:!0});s.setRenderTarget(this.reach),s.clear(),s.autoClear=!1;const w=t.background,T=t.fog;t.background=null,t.fog=null;for(const S of n)x.position.copy(S),x.lookAt(i),x.updateMatrixWorld(),x.updateProjectionMatrix(),s.setRenderTarget(p),s.clear(),s.render(t,x),y.uniforms.uVP.value.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),y.uniforms.uCam.value.copy(S),this.quad.material=y,s.setRenderTarget(this.reach),this.quad.render(s);t.background=w,t.fog=T,e.layers.mask=_,p.dispose();const P=new xt({vertexShader:er,uniforms:{t:{value:g.texture}},fragmentShader:"varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor = vec4(0.0, step(0.5, texture2D(t, vUv).r), 0.0, 0.0); }",blending:Al,blendEquation:Mi,blendSrc:Qr,blendDst:Qr,transparent:!0});this.quad.material=P,s.setRenderTarget(this.reach),this.quad.render(s),P.dispose(),g.dispose(),s.autoClear=o,s.setClearColor(c,l),s.setRenderTarget(a),this.reset()}copy(e,t){const n=new xt({vertexShader:er,uniforms:{t:{value:e.texture}},fragmentShader:"varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor = texture2D(t, vUv); }"});this.quad.material=n,this.renderer.setRenderTarget(t),this.quad.render(this.renderer),n.dispose()}run(e,t){const n=this.opMat.uniforms;n.uPrev.value=this.a.texture,n.uMode.value=e,n.uAmount.value=t;const i=this.renderer.getRenderTarget();this.quad.material=this.opMat,this.renderer.setRenderTarget(this.b),this.quad.render(this.renderer),this.renderer.setRenderTarget(i),[this.a,this.b]=[this.b,this.a]}reset(){this.run(12,0)}brush(e,t,n,i,s){for(let a=0;a<e.length;a+=Jr){const o=e.slice(a,a+Jr);o.forEach((l,h)=>this.pts[h].copy(l));const c=this.opMat.uniforms;c.uN.value=o.length,c.uR.value=t,c.uView.value.copy(s),this.run(D1[n],i)}}dissolveFoam(e){this.run(10,e)}spreadFoam(e){this.run(13,e)}clearSphere(e,t){this.pts[0].copy(e),this.opMat.uniforms.uR.value=t,this.run(14,1)}polishAll(e){this.run(11,e)}statsMat;lastWeight=0;readStats(){const e=this.statsMat??=new xt({vertexShader:er,uniforms:{uMask:{value:this.a.texture},uReach:{value:this.reach.texture},uPos:{value:this.pos.texture},uOpen:{value:Cd}},fragmentShader:`
        varying vec2 vUv; uniform sampler2D uMask, uReach, uPos; uniform float uOpen;
        void main(){
          vec4 m = texture2D(uMask, vUv);
          vec2 rc = texture2D(uReach, vUv).rg;
          float w = step(uOpen, rc.r) * step(0.5, rc.g) * step(0.9, texture2D(uPos, vUv).w);
          gl_FragColor = vec4(step(0.8, m.r), step(m.r, 0.05), step(0.75, m.b), 1.0) * w;
        }`});e.uniforms.uMask.value=this.a.texture;const t=this.renderer.getRenderTarget();this.quad.material=e,this.renderer.setRenderTarget(this.stats),this.quad.render(this.renderer),this.renderer.readRenderTargetPixels(this.stats,0,0,ii,ii,this.statsBuf),this.renderer.setRenderTarget(t);let n=0,i=0,s=0,a=0;const o=this.statsBuf;for(let c=0;c<o.length;c+=4)n+=o[c+3],i+=o[c],s+=o[c+1],a+=o[c+2];return this.lastWeight=n,n=Math.max(n,1),{foam:i/n,rinse:s/n,polish:a/n}}stateAt(e,t){const n=Math.min(ii-1,Math.max(0,Math.floor(e*ii))),s=(Math.min(ii-1,Math.max(0,Math.floor(t*ii)))*ii+n)*4,a=this.statsBuf;return(a[s+1]>127?1:0)|(a[s+2]>127?2:0)|(a[s+3]>127?4:0)}dispose(){for(const e of[this.pos,this.nrm,this.reach,this.a,this.b,this.stats])e.dispose();this.opMat.dispose(),this.statsMat?.dispose(),this.quad.dispose()}}const Rd=`
  // integer-lattice hash (no sin, no blocky patterns at large coordinates)
  float wHash(vec3 p){
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float wNoise(vec3 x){
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(wHash(i), wHash(i + vec3(1,0,0)), f.x), mix(wHash(i + vec3(0,1,0)), wHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(wHash(i + vec3(0,0,1)), wHash(i + vec3(1,0,1)), f.x), mix(wHash(i + vec3(0,1,1)), wHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  vec3 wHash3(vec3 p){ return vec3(wHash(p), wHash(p + 17.31), wHash(p + 41.77)); }
  // cellular noise: distance to the nearest random point -> round bubbles
  float wCell(vec3 x){
    vec3 i = floor(x), f = fract(x); float d = 1.0;
    for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int k = -1; k <= 1; k++) {
      vec3 g = vec3(float(k), float(y), float(z));
      vec3 o = wHash3(i + g);
      d = min(d, length(g + o - f));
    }
    return d;
  }
  float wFbm(vec3 p){ return 0.5 * wNoise(p) + 0.25 * wNoise(p * 2.03) + 0.125 * wNoise(p * 4.01); }
`;function U1(r,e){r.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMask; uniform float uFoamH;
        varying vec2 vWashUv; varying vec3 vWashPos; varying vec3 vWashN;
        ${Rd}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWashUv = uv;
        vWashN = normalize(mat3(modelMatrix) * objectNormal);
        vec3 vWashSeed = (modelMatrix * vec4(position, 1.0)).xyz;
        float wFoam = texture2D(uMask, uv).r;
        // foam stands proud of the surface, lumpy
        float lump = wNoise(vWashSeed * 6.0) * 0.65 + wNoise(vWashSeed * 15.0) * 0.35;
        transformed += objectNormal * smoothstep(0.0, 0.6, wFoam) * uFoamH * (0.25 + 1.3 * lump * lump);
        vWashPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uMask, uReach; uniform float uCarH, uTime, uHint, uSweep, uSweepOn, uBuffOn, uWater, uBlushR, uBlushT; uniform vec3 uBlushPos; uniform int uHintMode; uniform vec3 uBuffPos;
        varying vec2 vWashUv; varying vec3 vWashPos; varying vec3 vWashN;
        ${Rd}
        vec4 wM; float wDirt; float wBubbles; float wFoamA; float wWater; float wGlint;`).replace("#include <map_fragment>",`#include <map_fragment>
        wM = texture2D(uMask, vWashUv);
        vec2 rc0 = texture2D(uReach, vWashUv).rg;
        float washable = step(0.03, rc0.r) * step(0.5, rc0.g);
        // dirt: heavier low on the body, blotchy, gone once rinsed after foam
        float h = clamp(vWashPos.y / max(uCarH, 0.01), 0.0, 1.0);
        float blot = wFbm(vWashPos * vec3(2.2, 5.0, 2.2));
        float streak = wNoise(vWashPos * vec3(18.0, 1.5, 18.0));          // vertical run-off streaks
        float splash = smoothstep(0.6, 0.85, wNoise(vWashPos * 20.0)) * smoothstep(0.55, 0.0, h);
        float amount = mix(0.25, 1.0, smoothstep(0.85, 0.1, h));          // road grime sits low
        wDirt = clamp(amount * (0.45 + 0.4 * blot + 0.25 * streak) + splash * 0.5, 0.0, 1.0) * (1.0 - wM.a) * washable; // cabin and underside stay as they are
        vec3 dust = mix(vec3(0.42, 0.36, 0.28), vec3(0.24, 0.19, 0.13), smoothstep(0.6, 0.0, h));
        diffuseColor.rgb = mix(diffuseColor.rgb, dust, wDirt * 0.62);
        // foam: white with soft blue-grey bubble shading
        float c1 = wCell(vWashPos * 34.0), c2 = wCell(vWashPos * 13.0 + 3.1);
        wBubbles = max(1.0 - smoothstep(0.0, 0.95, c1), 0.8 * (1.0 - smoothstep(0.0, 0.95, c2)));
        float shade = 0.86 + 0.14 * wFbm(vWashPos * 6.0);
        // bubble walls catch a little grey-blue; the gaps between bubbles are darker
        vec3 foamCol = vec3(0.95, 0.96, 0.99) * shade * (0.82 + 0.18 * wBubbles);
        float edgeN = wNoise(vWashPos * 14.0);
        float foamA = smoothstep(0.05 + 0.25 * edgeN, 0.3 + 0.25 * edgeN, wM.r);
        wFoamA = foamA;
        // soap-film rainbow on the bubble walls, stronger at grazing angles
        {
          float facing = abs(dot(normalize(cameraPosition - vWashPos), normalize(vWashN)));
          float film = wBubbles * 0.9 + (1.0 - facing) * 1.4 + wNoise(vWashPos * 9.0) * 0.6;
          vec3 rainbow = 0.5 + 0.5 * cos(6.2832 * (film + vec3(0.0, 0.33, 0.67)));
          foamCol = mix(foamCol, foamCol * (0.72 + 0.56 * rainbow), 0.4 * wBubbles);
        }
        diffuseColor.rgb = mix(diffuseColor.rgb, foamCol, foamA);
        // wet surfaces read darker
        diffuseColor.rgb *= 1.0 - 0.12 * wM.g * (1.0 - foamA);
        // running water on wet paint, slow and glossy: plump drops crawl down the sides leaving a shining trail,
        // thin rivulets, beads on top that twinkle; the cloth dries the paint (mask g) and the water stops there
        {
          vec3 p = vWashPos; float t = uTime;
          float side = smoothstep(0.15, 0.6, 1.0 - abs(normalize(vWashN).y));
          // columns in world xz; each may hold one drop sliding down a 0.9 m track
          const float K = 6.0, P = 0.7;
          vec2 cell = floor(p.xz * K), lc = fract(p.xz * K) - 0.5;
          vec3 hh = wHash3(vec3(cell, 7.0));
          float has = step(0.2, hh.z);
          vec2 off = (hh.xy - 0.5) * 0.5;
          float dh = length(lc - off) / K;                       // horizontal distance to the drop's track (m)
          float sp = 0.035 + 0.05 * hh.x;                         // slow crawl
          float sv = fract(p.y / P + hh.y + t * sp / P) - 0.5;    // 0 = the drop, > 0 = above it
          float dv = sv * P;
          float rw = 0.03 + 0.02 * hh.y, rh = rw * 1.35;
          float e = length(vec2(dh / rw, (dv + rh * 0.25 * step(0.0, -dv)) / rh));   // a bit fuller at the bottom
          float drop = (1.0 - smoothstep(0.75, 1.0, e)) * has;
          float trail = (1.0 - smoothstep(rw * 0.3, rw * 0.6, dh)) * step(0.0, dv) * (1.0 - smoothstep(0.0, 0.45, dv)) * has;
          // the glint: a bright spot high on the drop, a soft rim around it
          float hi = 1.0 - smoothstep(0.0, 0.32, length(vec2(dh / rw + 0.35, (dv - rh * 0.35) / rh)));
          float rim = smoothstep(0.55, 0.85, e) * (1.0 - smoothstep(0.85, 1.0, e)) * has;
          float riv = wNoise(vec3(p.x * 22.0 + p.z * 8.0, (p.y + t * 0.18) * 1.2, p.z * 22.0 - p.x * 6.0));
          float rivLine = smoothstep(0.75, 0.81, riv) * smoothstep(0.45, 0.75, wNoise(p * 2.5 + vec3(0.0, t * 0.08, 0.0)));
          float cb = wCell(p * 22.0);
          float bead = (1.0 - smoothstep(0.05, 0.1, cb)) * step(0.35, wHash(floor(p * 22.0)));
          float twinkle = pow(max(0.0, sin(t * (1.5 + 2.0 * wHash(floor(p * 22.0) + 3.0)) + wHash(floor(p * 22.0)) * 6.3)), 12.0);
          float wet = smoothstep(0.15, 0.6, wM.g) * (1.0 - foamA) * uWater;
          float onSide = max(max(drop, trail * 0.85), rivLine * 0.7) * side;
          float onTop = bead * (1.0 - side);
          wWater = clamp(max(onSide, onTop), 0.0, 1.0) * wet;
          wGlint = (hi * drop * 2.2 + rim * 0.8 + trail * 0.45 + rivLine * 0.4) * side * wet + bead * (0.25 + 1.6 * twinkle) * (1.0 - side) * wet;
          diffuseColor.rgb *= 1.0 - 0.1 * wWater;
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.95, wDirt * 0.8);
        float drops = smoothstep(0.62, 0.7, wNoise(vWashPos * 40.0));
        roughnessFactor = mix(roughnessFactor, mix(0.08, 0.02, drops), wM.g * 0.85);
        roughnessFactor = mix(roughnessFactor, 0.015, wWater);
        roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.16), wM.b);
        roughnessFactor = mix(roughnessFactor, mix(0.55, 0.25, wBubbles), wFoamA); // wet bubble tops glint`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, 0.0, wFoamA);
        metalnessFactor *= 1.0 - wDirt * 0.6;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
          // the lacquer layer: dull under dirt and foam, a mirror when wet or freshly polished
          float wGloss = max(wM.g, wM.b);
          material.clearcoat *= (0.2 + 0.8 * wGloss) * (1.0 - wFoamA) * (1.0 - wDirt);
          material.clearcoatRoughness = mix(material.clearcoatRoughness, 0.0525 + geometryRoughness, wGloss);
        #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        // pulse on reachable spots that still need the current tool
        vec2 rc = texture2D(uReach, vWashUv).rg;
        float reach = step(0.03, rc.r) * step(0.5, rc.g); // same rule as PaintMask (PAINTABLE + exterior)
        float todo = uHintMode == 0 ? step(wM.r, 0.8) : uHintMode == 1 ? step(0.05, wM.r) : step(wM.b, 0.75);
        totalEmissiveRadiance += vec3(1.0, 0.15, 0.25) * uHint * todo * reach * (0.18 + 0.12 * sin(uTime * 6.0));
        // blush: a pink glow spreading from where she was touched, fading in a couple of seconds
        {
          float bt = uTime - uBlushT;
          float bf = (1.0 - smoothstep(0.0, 1.0, distance(vWashPos, uBlushPos) / uBlushR)) * smoothstep(0.0, 0.25, bt) * exp(-max(bt, 0.0) * 1.1);
          totalEmissiveRadiance += vec3(1.0, 0.22, 0.42) * 0.45 * bf;
        }
        // water catches a little light
        totalEmissiveRadiance += vec3(0.04, 0.04, 0.05) * wWater + vec3(0.42, 0.38, 0.44) * wGlint;
        // final light sweep across the polished body
        float band = 1.0 - smoothstep(0.0, 0.12, abs(vWashPos.x + vWashPos.y * 0.6 - uSweep));
        totalEmissiveRadiance += vec3(1.4) * band * uSweepOn * wM.b;
        // fresh polish glows softly around the cloth while rubbing
        float buff = 1.0 - smoothstep(0.05, 0.35, distance(vWashPos, uBuffPos));
        totalEmissiveRadiance += vec3(1.0, 0.97, 0.92) * buff * wM.b * uBuffOn * 0.22;`)},r.customProgramCacheKey=()=>"wash-v14",r.needsUpdate=!0}function Pd(){return{uMask:{value:null},uReach:{value:null},uFoamH:{value:.03},uCarH:{value:1},uTime:{value:0},uHint:{value:0},uHintMode:{value:0},uSweep:{value:-9},uSweepOn:{value:0},uBuffPos:{value:new A},uBuffOn:{value:0},uWater:{value:1},uBlushPos:{value:new A},uBlushR:{value:.3},uBlushT:{value:-99}}}function N1(r,e){const t=r.geometry,n=t.attributes.position,i=t.attributes.normal,s=n.count,a=new Float32Array(s),o=new ou;o.firstHitOnly=!0;const c=r.matrixWorld,l=new Xe().getNormalMatrix(c),h=new A,u=new A,f=new A,d=new A,g=new A,b=new A,m=new A(0,1,0),p=new dt().setFromObject(r),x=(p.min.x+p.max.x)/2,v=(p.max.x-p.min.x)/2*.8,_=e*.02,y=e*.2,w=e*.28,T=e*2.5,P=(S,M,C)=>(o.set(S,M),o.far=C,o.intersectObject(r,!1).length>0);for(let S=0;S<s;S++){h.fromBufferAttribute(n,S).applyMatrix4(c),u.fromBufferAttribute(i,S).applyMatrix3(l).normalize(),f.copy(h).addScaledVector(u,_);const M=h.x-x,C=u.x*Math.sign(M)<-.3;if(h.y<=w||Math.abs(M)>v&&!C){a[S]=1;continue}{o.set(f,m),o.near=y,o.far=e;const L=o.intersectObject(r,!1).length>0;if(o.near=0,L&&u.y>-.5){a[S]=0;continue}}d.copy(Math.abs(u.y)<.9?m:new A(1,0,0)).cross(u).normalize(),g.copy(u).cross(d);let I=0;P(f,u,T)&&I++,b.copy(u).multiplyScalar(.82).addScaledVector(d,.57).normalize(),P(f,b,T)&&I++,b.copy(u).multiplyScalar(.82).addScaledVector(g,-.57).normalize(),I<2&&P(f,b,T)&&I++,a[S]=I>=2?0:1}return t.setAttribute("exterior",new St(a,1)),a}const tr=420;function Id(r=64){const e=document.createElement("canvas");e.width=e.height=r;const t=e.getContext("2d"),n=t.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,r,r),new an(e)}class F1{gun=new yt;tip=new pt;jet;jetMat;mist;points;pPos=new Float32Array(tr*3);pVel=new Float32Array(tr*3);pLife=new Float32Array(tr);next=0;aim=new A;aimSmooth=new A;on=0;pressure=2;pw=2;constructor(e,t){const n=new Ve({color:13112350,roughness:.35,metalness:.2}),i=new Ve({color:13685720,roughness:.25,metalness:1}),s=new Ve({color:1381653,roughness:.6}),a=new Ve({color:13214247,roughness:.3,metalness:1}),o=new ee(new Zo(.018,.09,6,12),s);o.position.set(0,-.06,-.02),o.rotation.x=.35;const c=new ee(new Zo(.022,.12,6,14),n);c.rotation.x=Math.PI/2,c.position.set(0,0,.04);const l=new ee(new ba(.023,.005,8,20),i);l.position.z=.115;const h=new ee(new ba(.03,.006,6,16,Math.PI),s);h.position.set(0,-.035,.06),h.rotation.set(0,Math.PI/2,Math.PI);const u=new ee(new Ct(.008,.008,.32,12),i);u.rotation.x=Math.PI/2,u.position.z=.27;const f=new ee(new Ct(.014,.011,.05,14),a);f.rotation.x=Math.PI/2,f.position.z=.45;const d=new ee(new Xi(new ac([new A(0,-.12,-.04),new A(.02,-.25,-.02),new A(.05,-.45,.05)]),16,.012,8),s);this.tip.position.z=.48,this.gun.add(o,c,l,h,u,f,d,this.tip),this.gun.position.set(.21,-.19,-.5),this.gun.scale.setScalar(.7),this.gun.visible=!1,this.gun.traverse(m=>{m.renderOrder=5}),e.add(this.gun);const g=new Ct(1,1,1,10,48,!0);g.translate(0,.5,0),this.jetMat=new xt({transparent:!0,depthWrite:!1,blending:Xn,toneMapped:!1,uniforms:{uP0:{value:new A},uP1:{value:new A},uP2:{value:new A},uR0:{value:.01},uR1:{value:.05},uTime:{value:0},uOn:{value:0},uFlow:{value:1}},vertexShader:`
        uniform vec3 uP0, uP1, uP2; uniform float uR0, uR1, uTime;
        varying float vT; varying vec2 vRing; varying float vFacing;
        vec3 bez(float t){ return mix(mix(uP0, uP1, t), mix(uP1, uP2, t), t); }
        void main(){
          float t = position.y; vT = t;
          vec3 c = bez(t);
          vec3 tan = normalize(bez(min(t + 0.01, 1.0)) - bez(max(t - 0.01, 0.0)));
          vec3 ref = abs(tan.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 bx = normalize(cross(tan, ref)), by = cross(bx, tan);
          // the stream fans out slightly and wobbles
          float r = mix(uR0, uR1, t * t) * (1.0 + 0.15 * sin(t * 40.0 - uTime * 30.0));
          vec3 p = c + (bx * position.x + by * position.z) * r;
          vRing = position.xz;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vFacing = abs(dot(normalize((modelViewMatrix * vec4(bx * position.x + by * position.z, 0.0)).xyz), normalize(-mv.xyz)));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime, uOn, uFlow; varying float vT; varying vec2 vRing; varying float vFacing;
        float h(float n){ return fract(sin(n) * 43758.5453); }
        void main(){
          // streaks running down the jet
          float ang = atan(vRing.y, vRing.x);
          float streak = 0.55 + 0.45 * sin(ang * 7.0 + vT * 18.0 - uTime * 42.0 * uFlow) * sin(ang * 3.0 - uTime * 11.0);
          // a soft fan breaks up early, a strong jet stays solid almost to the hit
          float breakup = smoothstep(0.75 - 0.35 / uFlow, 1.0, vT) * (0.5 + 0.5 * sin(vT * 90.0 - uTime * 55.0 * uFlow + ang * 4.0));
          float a = (0.45 + 0.7 * vFacing) * (0.6 + 0.4 * streak) * (1.0 - breakup * 0.6) * uOn;
          a *= smoothstep(0.0, 0.03, vT) * (1.0 - smoothstep(0.92, 1.0, vT));
          gl_FragColor = vec4(vec3(0.85, 0.94, 1.0) * a * 1.3, a);
        }`}),this.jet=new ee(g,this.jetMat),this.jet.frustumCulled=!1,this.jet.visible=!1,this.jet.renderOrder=6,t.add(this.jet);const b=new vt;b.setAttribute("position",new St(this.pPos,3)),this.points=new Sr(b,new Ta({size:.04,map:Id(),color:15004671,transparent:!0,depthWrite:!1,blending:Xn,opacity:.9,toneMapped:!1})),this.points.frustumCulled=!1,this.points.renderOrder=6,t.add(this.points),this.mist=new Mr(new xs({map:Id(),color:14676223,transparent:!0,opacity:0,depthWrite:!1,blending:Xn,toneMapped:!1})),this.mist.renderOrder=6,t.add(this.mist);for(let m=0;m<tr;m++)this.pLife[m]=0}update(e,t,n,i,s,a){this.gun.visible=n,i&&this.aim.copy(i),n&&(this.aimSmooth.lengthSq()===0&&this.aimSmooth.copy(this.aim),this.aimSmooth.lerp(this.aim,1-Math.pow(.001,e)),this.gun.lookAt(this.aimSmooth),this.gun.position.z=-.5+(s?Math.sin(t*60)*.002+.01:0)),this.on+=((n&&s&&i?1:0)-this.on)*(1-Math.pow(5e-4,e));const o=this.on>.02;this.jet.visible=o,this.jetMat.uniforms.uOn.value=this.on,this.jetMat.uniforms.uTime.value=t,this.pw+=(this.pressure-this.pw)*(1-Math.pow(.002,e));const c=.45+.4*(this.pw-1);if(this.jetMat.uniforms.uFlow.value=c,o){const h=this.tip.getWorldPosition(new A),u=this.aimSmooth,f=h.clone().lerp(u,.5);f.y+=h.distanceTo(u)*(.12-.035*this.pw);const d=this.jetMat.uniforms;d.uP0.value.copy(h),d.uP1.value.copy(f),d.uP2.value.copy(u),d.uR0.value=.008+.002*(3-this.pw),d.uR1.value=(.03+h.distanceTo(u)*.02)*(1.6-.3*this.pw)}if(o&&this.on>.5&&i&&a){const h=Math.min(80,Math.floor(e*1500*c));for(let f=0;f<h;f++){const d=this.next;this.next=(this.next+1)%tr,this.pPos[d*3]=this.aimSmooth.x,this.pPos[d*3+1]=this.aimSmooth.y,this.pPos[d*3+2]=this.aimSmooth.z;const g=(.6+Math.random()*1.6)*(.5+.55*c),b=Math.random()-.5,m=Math.random()-.3,p=Math.random()-.5;this.pVel[d*3]=(a.x*.8+b)*g,this.pVel[d*3+1]=(a.y*.8+m+.3)*g,this.pVel[d*3+2]=(a.z*.8+p)*g,this.pLife[d]=.35+Math.random()*.4}this.mist.position.copy(this.aimSmooth).addScaledVector(a,.04);const u=(.32+.06*Math.sin(t*25))*(1.35-.3*c);this.mist.scale.set(u,u,u)}this.mist.material.opacity=this.on*.55,this.mist.visible=this.on>.02;let l=0;for(let h=0;h<tr;h++){if(this.pLife[h]<=0){this.pPos[h*3+1]=-100;continue}l++,this.pLife[h]-=e,this.pVel[h*3+1]-=9.8*e*.6,this.pPos[h*3]+=this.pVel[h*3]*e,this.pPos[h*3+1]=Math.max(.005,this.pPos[h*3+1]+this.pVel[h*3+1]*e),this.pPos[h*3+2]+=this.pVel[h*3+2]*e}this.points.visible=l>0,this.points.geometry.attributes.position.needsUpdate=!0}}const Dd=12,Ld=48;function O1(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.fillStyle="#3f86dc",t.fillRect(0,0,256,256);for(let i=0;i<9e3;i++){const s=Math.random();t.fillStyle=s>.5?`rgba(140,190,255,${Math.random()*.25})`:`rgba(20,60,130,${Math.random()*.25})`,t.fillRect(Math.random()*256,Math.random()*256,1.5,1.5)}t.strokeStyle="rgba(30,80,160,0.55)",t.lineWidth=2;for(let i=-256;i<256*2;i+=32)t.beginPath(),t.moveTo(i,0),t.lineTo(i-256,256),t.stroke(),t.beginPath(),t.moveTo(i-256,0),t.lineTo(i,256),t.stroke();t.strokeStyle="#2a63ad",t.lineWidth=10,t.strokeRect(5,5,246,246),t.strokeStyle="rgba(200,225,255,0.6)",t.lineWidth=1.5,t.setLineDash([5,4]),t.strokeRect(13,13,230,230);const n=new an(e);return n.colorSpace=bt,n}function k1(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=128/2,i=t.createRadialGradient(n,n,0,n,n,n*.5);i.addColorStop(0,"rgba(255,255,255,0.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128);const s=(a,o,c)=>{t.save(),t.translate(n,n),t.rotate(c);const l=t.createLinearGradient(-a,0,a,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.beginPath(),t.moveTo(-a,0),t.lineTo(0,-o),t.lineTo(a,0),t.lineTo(0,o),t.closePath(),t.fill(),t.restore()};return s(n,3,0),s(n,3,Math.PI/2),s(n*.45,2,Math.PI/4),s(n*.45,2,-Math.PI/4),t.fillStyle="#fff",t.beginPath(),t.arc(n,n,3,0,7),t.fill(),new an(e)}class B1{constructor(e,t=.26){this.size=t,this.geo=new It(1,1,Dd,Dd),this.cloth=new ee(this.geo,new Ve({map:O1(),roughness:.95,metalness:0,side:Kt})),this.cloth.frustumCulled=!1,this.cloth.visible=!1,this.cloth.castShadow=!0,e.add(this.cloth),this.ray.firstHitOnly=!0;const n=k1();for(let i=0;i<Ld;i++){const s=new Mr(new xs({map:n,color:new be(1.5,1.45,1.35),transparent:!0,depthWrite:!1,blending:Xn,toneMapped:!1}));s.visible=!1,s.renderOrder=7,e.add(s),this.stars.push({s,life:0,max:1,size:.1,rot:0})}}size;cloth;geo;ray=new ou;center=new A;normal=new A(0,1,0);heading=new A(1,0,0);lift=.03;swirl=0;hasPos=!1;stars=[];nextStar=0;sparkleAcc=0;sparkle(e,t){const n=this.stars[this.nextStar];this.nextStar=(this.nextStar+1)%Ld,n.s.position.copy(e),n.life=0,n.max=.45+Math.random()*.35,n.size=t,n.rot=Math.random()*1.5,n.s.visible=!0}ghost(e){this.cloth.traverse(t=>{const n=t.material;!n||t.isSprite||(n.transparent=e,n.opacity=e?.4:1,n.depthWrite=!e)})}update(e,t,n,i,s,a,o,c){for(const y of this.stars){if(!y.s.visible)continue;y.life+=e;const w=y.life/y.max;if(w>=1){y.s.visible=!1;continue}const T=w<.3?w/.3:1-(w-.3)/.7;y.s.scale.setScalar(y.size*(.4+.8*T)),y.s.material.rotation=y.rot+w*1.2,y.s.material.opacity=Math.min(1,T*1.4)}if(this.cloth.visible=i&&!!n&&(this.hasPos||!!s),!this.cloth.visible||!n){i||(this.hasPos=!1);return}if(s&&a){this.hasPos||(this.center.copy(s),this.normal.copy(a),this.hasPos=!0);const y=this.center.clone(),w=1-Math.pow(5e-4,e);this.center.lerp(s,w),this.normal.lerp(a,w).normalize();const T=this.center.clone().sub(y);T.lengthSq()>1e-8&&this.heading.lerp(T.normalize(),.25).normalize()}this.lift+=((o?.004:.03)-this.lift)*(1-Math.pow(.001,e)),o&&(this.swirl+=c*18+e*2);const l=this.normal,h=this.heading.clone().addScaledVector(l,-this.heading.dot(l));h.lengthSq()<1e-6&&h.set(1,0,0).addScaledVector(l,-l.x),h.normalize();const u=Math.sin(this.swirl*.7)*.35,f=l.clone().cross(h),d=h.clone().multiplyScalar(Math.cos(u)).addScaledVector(f,Math.sin(u)),g=l.clone().cross(d),b=this.geo.attributes.position,m=this.geo.attributes.uv,p=new A,x=new A,v=l.clone().negate(),_=this.size;for(let y=0;y<b.count;y++){const w=m.getX(y)-.5,T=m.getY(y)-.5,P=o?.85+.05*Math.sin(t*9+w*6):1;p.copy(this.center).addScaledVector(d,w*_*P).addScaledVector(g,T*_),x.copy(p).addScaledVector(l,_*.6),this.ray.set(x,v),this.ray.far=_*1.4;const S=this.ray.intersectObject(n,!1)[0],M=Math.max(Math.abs(w),Math.abs(T))*2,C=Math.sin(w*23+T*7+this.swirl)*Math.sin(T*19-w*5)*.006,I=this.lift+M*M*.025+C+(o?0:Math.sin(t*2+w*4)*.004);S?p.copy(S.point).addScaledVector(l,I):p.addScaledVector(l,I-_*.15*M),b.setXYZ(y,p.x,p.y,p.z)}if(b.needsUpdate=!0,this.geo.computeVertexNormals(),o&&c>0)for(this.sparkleAcc+=c*40;this.sparkleAcc>1;){this.sparkleAcc-=1;const y=this.center.clone().addScaledVector(d,(Math.random()-.5)*_*1.6).addScaledVector(g,(Math.random()-.5)*_*1.6).addScaledVector(l,.03);this.sparkle(y,.06+Math.random()*.08)}}get position(){return this.center}get active(){return this.cloth.visible}}const $r=new A;function In(r,e,t,n,i,s){const a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;$r.copy(e),$r[n]=0,$r.normalize();const l=.5*a/(a+o),h=1-$r.angleTo(r)/c;return Math.sign($r[t])===1?h*l:o/(a+o)+l+l*(1-h)}class mu extends it{constructor(e=1,t=1,n=1,i=2,s=.1){const a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new A,l=new A,h=new A(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,b=new A,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),d[x+0]=In(b,l,"z","y",s,n),d[x+1]=1-In(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),d[x+0]=1-In(b,l,"z","y",s,n),d[x+1]=1-In(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),d[x+0]=1-In(b,l,"x","z",s,e),d[x+1]=In(b,l,"z","x",s,n);break;case 3:b.set(0,-1,0),d[x+0]=1-In(b,l,"x","z",s,e),d[x+1]=1-In(b,l,"z","x",s,n);break;case 4:b.set(0,0,1),d[x+0]=1-In(b,l,"x","y",s,e),d[x+1]=1-In(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),d[x+0]=In(b,l,"x","y",s,e),d[x+1]=1-In(b,l,"y","x",s,t);break}}static fromJSON(e){return new mu(e.width,e.height,e.depth,e.segments,e.radius)}}const Ud=70;function z1(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.fillStyle="#f2c230",t.fillRect(0,0,256,256);for(let i=0;i<700;i++){const s=Math.random()*256,a=Math.random()*256,o=1+Math.random()*4.5;t.fillStyle="rgba(150,100,10,0.55)",t.beginPath(),t.ellipse(s,a,o,o*(.6+Math.random()*.4),Math.random()*3,0,7),t.fill(),t.fillStyle="rgba(255,235,150,0.5)",t.beginPath(),t.arc(s-o*.3,a-o*.3,o*.35,0,7),t.fill()}const n=new an(e);return n.colorSpace=bt,n.wrapS=n.wrapT=fi,n}function H1(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=64/2,i=t.createRadialGradient(n,n,n*.55,n,n,n*.95);return i.addColorStop(0,"rgba(255,255,255,0.05)"),i.addColorStop(.75,"rgba(210,235,255,0.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.beginPath(),t.arc(n,n,n,0,7),t.fill(),t.fillStyle="rgba(255,255,255,0.9)",t.beginPath(),t.ellipse(n-9,n-10,6,4,-.6,0,7),t.fill(),new an(e)}class V1{group=new yt;body;cap=new yt;capBalls=[];center=new A;normal=new A(0,1,0);heading=new A(1,0,0);hasPos=!1;press=0;wob=0;bubbles=[];nextBubble=0;bubbleAcc=0;W=.17;H=.07;D=.11;constructor(e){const t=z1();this.body=new ee(new mu(this.W,this.H,this.D,4,.02),new Ve({map:t,roughness:.95,metalness:0,bumpMap:t,bumpScale:1.5})),this.body.castShadow=!0,this.group.add(this.body);const n=new Ve({color:16251388,roughness:.45,metalness:0});for(let s=0;s<14;s++){const a=.014+Math.random()*.016,o=new ee(new Aa(a,12,10),n);o.position.set((Math.random()-.5)*this.W*.75,this.H/2+a*.6,(Math.random()-.5)*this.D*.7),o.userData.base=o.position.clone(),o.userData.ph=Math.random()*7,this.cap.add(o),this.capBalls.push(o)}this.group.add(this.cap),this.group.visible=!1,e.add(this.group);const i=H1();for(let s=0;s<Ud;s++){const a=new Mr(new xs({map:i,transparent:!0,depthWrite:!1,opacity:.9}));a.visible=!1,a.renderOrder=7,e.add(a),this.bubbles.push({s:a,v:new A,life:0,max:1,size:.02})}}bubble(e,t){const n=this.bubbles[this.nextBubble];this.nextBubble=(this.nextBubble+1)%Ud,n.s.position.copy(e),n.v.set((Math.random()-.5)*.25,.12+Math.random()*.25,(Math.random()-.5)*.25).addScaledVector(t,.15),n.life=0,n.max=.6+Math.random()*.9,n.size=.012+Math.random()*.03,n.s.scale.setScalar(.001),n.s.visible=!0}burst(e,t,n){const i=new A(0,1,0);for(let s=0;s<n;s++){const a=e.clone().add(new A((Math.random()-.5)*2,Math.random()-.3,(Math.random()-.5)*2).multiplyScalar(t*.6));this.bubble(a,i)}}ghost(e){this.group.traverse(t=>{const n=t.material;!n||t.isSprite||(n.transparent=e,n.opacity=e?.4:1,n.depthWrite=!e)})}update(e,t,n,i,s,a,o){for(const b of this.bubbles){if(!b.s.visible)continue;b.life+=e;const m=b.life/b.max;if(m>=1){b.s.visible=!1;continue}b.v.y-=e*.05,b.s.position.addScaledVector(b.v,e),b.s.position.x+=Math.sin(t*6+b.max*10)*e*.03;const p=m>.9?1+(m-.9)*6:1;b.s.scale.setScalar(b.size*Math.min(1,m*6)*p),b.s.material.opacity=m>.9?(1-m)*9:.9}if(this.group.visible=n&&(this.hasPos||!!i),!this.group.visible){n||(this.hasPos=!1);return}if(i&&s){this.hasPos||(this.center.copy(i),this.normal.copy(s),this.hasPos=!0);const b=this.center.clone(),m=1-Math.pow(3e-4,e);this.center.lerp(i,m),this.normal.lerp(s,m).normalize();const p=this.center.clone().sub(b);p.lengthSq()>1e-8&&this.heading.lerp(p.normalize(),.2).normalize()}this.press+=((a?1:0)-this.press)*(1-Math.pow(5e-4,e)),a&&(this.wob+=o*40+e*6);const c=this.normal,l=this.heading.clone().addScaledVector(c,-this.heading.dot(c));l.lengthSq()<1e-6&&l.set(1,0,0).addScaledVector(c,-c.x),l.normalize();const h=l.clone().cross(c),u=new Ee().makeBasis(l,c,h);this.group.quaternion.setFromRotationMatrix(u);const f=Math.sin(this.wob)*.12*this.press;this.group.rotateZ(f);const d=1-.28*this.press+Math.sin(this.wob*1.7)*.04*this.press;this.body.scale.set(1+(1-d)*.5,d,1+(1-d)*.4);const g=(1-this.press)*.035+Math.sin(t*2.2)*.004*(1-this.press);this.group.position.copy(this.center).addScaledVector(c,this.H*d/2+g+.003),this.cap.position.y=this.H*(d-1)/2;for(const b of this.capBalls){const m=b.userData.base;b.position.copy(m),b.position.y+=Math.sin(t*8+b.userData.ph)*.003*(.3+this.press)}if(a)for(this.bubbleAcc+=e*18+o*60;this.bubbleAcc>1;){this.bubbleAcc-=1;const b=this.center.clone().addScaledVector(l,(Math.random()-.5)*this.W*1.3).addScaledVector(h,(Math.random()-.5)*this.D*1.3).addScaledVector(c,.02);this.bubble(b,c)}}}const nr=320,Nd=48;function G1(){const r=document.createElement("canvas");r.width=r.height=64;const e=r.getContext("2d");e.beginPath(),e.moveTo(32,4),e.bezierCurveTo(36,22,48,34,48,44),e.arc(32,44,16,0,Math.PI),e.bezierCurveTo(16,34,28,22,32,4);const t=e.createLinearGradient(16,10,48,60);return t.addColorStop(0,"rgba(255,255,255,0.95)"),t.addColorStop(.5,"rgba(190,215,255,0.55)"),t.addColorStop(1,"rgba(255,190,210,0.8)"),e.fillStyle=t,e.fill(),e.fillStyle="rgba(255,255,255,1)",e.beginPath(),e.ellipse(26,40,4,6,-.4,0,Math.PI*2),e.fill(),new an(r)}function W1(){const r=document.createElement("canvas");r.width=r.height=64;const e=r.getContext("2d");return e.strokeStyle="rgba(220,235,255,0.9)",e.lineWidth=3,e.beginPath(),e.arc(32,32,26,0,Math.PI*2),e.stroke(),new an(r)}class q1{emitters=[];pos=new Float32Array(nr*3);vel=new Float32Array(nr);hang=new Float32Array(nr);alive=new Uint8Array(nr);size=new Float32Array(nr);points;rings=[];nextRing=0;acc=0;height=1;onSplash=()=>{};constructor(e){const t=new vt;t.setAttribute("position",new St(this.pos,3)),t.setAttribute("dsize",new St(this.size,1));const n=new Ta({map:G1(),size:.035,transparent:!0,depthWrite:!1,opacity:.9,sizeAttenuation:!0});n.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float dsize;`).replace("gl_PointSize = size;","gl_PointSize = dsize;")},this.points=new Sr(t,n),this.points.frustumCulled=!1,e.add(this.points);const i=W1(),s=new It(1,1).rotateX(-Math.PI/2);for(let a=0;a<Nd;a++){const o=new ee(s,new Et({map:i,transparent:!0,depthWrite:!1,opacity:0}));o.visible=!1,o.renderOrder=2,e.add(o),this.rings.push({s:o,life:1})}}setSubject(e,t){this.height=t,this.emitters=[],this.clear(),e.updateMatrixWorld(!0);const n=e.geometry,i=n.attributes.position,s=n.attributes.normal,a=n.attributes.uv;if(!s||!a)return;const o=new Xe().getNormalMatrix(e.matrixWorld),c=new A,l=new A,h=[];for(let u=0;u<i.count;u++)l.fromBufferAttribute(s,u).applyMatrix3(o).normalize(),!(l.y>-.55)&&(c.fromBufferAttribute(i,u).applyMatrix4(e.matrixWorld),!(c.y<t*.04)&&h.push({p:c.clone(),u:a.getX(u),v:a.getY(u)}));for(let u=0;u<400&&h.length;u++)this.emitters.push(h.splice(Math.floor(Math.random()*h.length),1)[0])}clear(){this.alive.fill(0),this.size.fill(0);for(const e of this.rings)e.s.visible=!1,e.life=1;this.points.geometry.attributes.dsize.needsUpdate=!0}update(e,t,n,i=0){if(this.emitters.length&&t>0){this.acc+=e*t;let o=0;for(;this.acc>=1&&o++<40;){const c=this.emitters[Math.floor(Math.random()*this.emitters.length)];if(!n(c.u,c.v)){this.acc-=.35;continue}this.acc-=1;const l=this.alive.indexOf(0);if(l<0)break;this.alive[l]=1,this.pos[l*3]=c.p.x,this.pos[l*3+1]=c.p.y+i,this.pos[l*3+2]=c.p.z,this.vel[l]=0,this.hang[l]=.6+Math.random()*.9,this.size[l]=0}}const s=.02+this.height*.007;for(let o=0;o<nr;o++)if(this.alive[o]){if(this.hang[o]>0){this.hang[o]-=e,this.size[o]=Math.min(s,this.size[o]+e*s*2.5);continue}this.vel[o]+=9.8*.6*e,this.pos[o*3+1]-=this.vel[o]*e,this.pos[o*3+1]<=.01&&(this.splash(this.pos[o*3],this.pos[o*3+2]),this.alive[o]=0,this.size[o]=0)}for(const o of this.rings)if(o.s.visible){if(o.life+=e*2.2,o.life>=1){o.s.visible=!1;continue}o.s.scale.setScalar(.06+o.life*.28),o.s.material.opacity=(1-o.life)*.7}const a=this.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.dsize.needsUpdate=!0}splash(e,t){this.onSplash();const n=this.rings[this.nextRing];this.nextRing=(this.nextRing+1)%Nd,n.s.position.set(e,.02,t),n.life=0,n.s.visible=!0}}const Fd=48;function X1(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");for(let n=0;n<9;n++){const i=64+(Math.random()-.5)*128*.35,s=128/2+(Math.random()-.5)*128*.35,a=128*(.18+Math.random()*.2),o=t.createRadialGradient(i,s,0,i,s,a);o.addColorStop(0,"rgba(255,255,255,0.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,128,128)}return new an(e)}class j1{puffs=[];next=0;accHose=0;accFloor=0;constructor(e){const t=X1();for(let n=0;n<Fd;n++){const i=new Mr(new xs({map:t,color:14542576,transparent:!0,depthWrite:!1,opacity:0}));i.visible=!1,i.renderOrder=5,e.add(i),this.puffs.push({s:i,life:1,max:1,v:new A,size:1,spin:0})}}spawn(e,t,n,i){const s=this.puffs[this.next];this.next=(this.next+1)%Fd,s.s.position.copy(e),s.v.set((Math.random()-.5)*.15,i,(Math.random()-.5)*.15),s.size=t,s.max=n,s.life=0,s.spin=(Math.random()-.5)*.4,s.s.material.rotation=Math.random()*6.3,s.s.visible=!0}update(e,t,n){if(t)for(this.accHose+=e*9;this.accHose>1;)this.accHose-=1,this.spawn(t,.35+Math.random()*.35,1.6+Math.random(),.25);if(n)for(this.accFloor+=e*1.8;this.accFloor>1;){this.accFloor-=1;const i=Math.random()*Math.PI*2,s=n.r*Math.sqrt(Math.random());this.spawn(new A(n.c.x+Math.cos(i)*s,.15,n.c.z+Math.sin(i)*s),.9+Math.random()*.8,4+Math.random()*2,.06)}for(const i of this.puffs){if(!i.s.visible)continue;i.life+=e;const s=i.life/i.max;if(s>=1){i.s.visible=!1;continue}i.s.position.addScaledVector(i.v,e),i.s.material.rotation+=i.spin*e,i.s.scale.setScalar(i.size*(.6+s*1.2)),i.s.material.opacity=Math.sin(s*Math.PI)*.22}}clear(){for(const e of this.puffs)e.s.visible=!1}}class Y1{rim=new aa(16726648,0,14,.55,.8,1.4);edge=new aa(5944575,0,14,.55,.8,1.4);face=new aa(16773610,0,6,.35,.9,1.6);level=0;constructor(e){for(const t of[this.rim,this.edge,this.face])e.add(t,t.target)}update(e,t,n,i,s,a){this.level+=(a-this.level)*Math.min(1,e*3);const o=new A(t.x-n.x,0,t.z-n.z);o.lengthSq()<1e-6&&o.set(0,0,1),o.normalize();const c=new A(-o.z,0,o.x),l=Math.max(2.5,i*1.1),h=i>2.5;if(this.rim.position.copy(n).addScaledVector(o,-l).add(new A(0,i*.95,0)).addScaledVector(c,l*.35),this.rim.target.position.copy(n).add(new A(0,i*.15,0)),this.edge.position.copy(n).addScaledVector(c,-l).addScaledVector(o,-l*.45).add(new A(0,i*.55,0)),this.edge.target.position.copy(n),this.rim.intensity=(h?34:9)*this.level,this.edge.intensity=(h?18:5)*this.level,s){const u=t.clone().sub(s).normalize();this.face.position.copy(s).addScaledVector(u,1.4).add(new A(0,.5,0)),this.face.target.position.copy(s),this.face.intensity=5*this.level}else this.face.intensity=0}}const Od={ru:{"app.title":"АвтоМойка XXX+","title.start":"Начать","hdr.restart":"Начать сначала: заставка и комиксы","hdr.garage":"Гараж","hdr.settings":"Настройки","hint.orbit":"Правая кнопка или два пальца — повернуть · колесо/щипок — зум · A/D — обойти","lift.label":"Подъёмник","lift.title":"Подъёмник: держите W/S (↑/↓) · A/D — объехать","lift.up":"Подъёмник вверх","lift.down":"Подъёмник вниз","tool.sponge":"Губка с пеной","tool.hose":"Шланг","tool.cloth":"Тряпочка","done.title":"Сияет!","done.text":"Отмыта и отполирована до блеска.","btn.again":"Помыть ещё раз","btn.next":"Следующая машина","btn.continue":"Продолжить","btn.pick":"Выбрать машину","btn.restartAll":"Начать сначала","btn.close":"Закрыть","comic.alt":"Комикс","comic.skip":"Дважды нажмите — показать всё","pack.tag":"Мойка завершена","pack.shine":"СИЯЕТ!","pack.clean":"Чистота","pack.time":"Время","pack.like":"Симпатия","pack.happy":"{name} довольна и блестит как с конвейера.","final.alt":"Финал","load.car":"Загрузка машины…","load.fail":"Не удалось загрузить машину","step.arrive":"Приехала машина!","step.foam":"Возьмите губку и покройте всю машину пеной","step.trans":"Ого! Машина что-то задумала…","step.rinse":"Возьмите шланг и смойте пену","step.polish":"Она вся мокрая — протрите тряпочкой насухо, до блеска","step.final":"Блестит!","step.done":"Готово! Сияет как новенькая","auto.foam":"Отлично! Пена расходится по кузову…","auto.polish":"Отлично! Доводим до блеска…","auto.rinse":"Почти! Остатки пены стекают…","reach.up":"Не дотянуться — поднимите подъёмник (W) ▲","reach.down":"Слишком низко — опустите подъёмник (S) ▼","reach.far":"Далеко — подойдите ближе (колесо мыши)","react.secret":"Секрет найден {n}/{m}","react.wish":"Пожелание выполнено {n}/{m}","press.label":"Напор","press.title":"Напор шланга (Q/E)","press.1":"Мягко","press.2":"Средне","press.3":"Мощно","wish.title":"Её пожелания","pack.wishes":"Пожелания","pack.secrets":"Секреты","garage.title":"Гараж","garage.sub":"Помойте машину — и узнаете, кто внутри","garage.new":"Новая","garage.locked":"Откроется после мойки предыдущей","garage.best":"Лучшее время {time}","garage.washed":"Помыта × {n}","garage.more":"Ещё 8 машин","garage.moreSub":"в полной версии в Steam","garage.secret":"???","set.title":"Настройки","set.lang":"Язык","set.quality":"Графика","set.q.high":"Высокая","set.q.medium":"Средняя","set.q.low":"Низкая","set.music":"Музыка","set.sfx":"Звуки","set.voice":"Голоса","set.reset":"Сбросить прогресс","set.resetSure":"Точно? Нажмите ещё раз","set.resetDone":"Прогресс сброшен"},en:{"app.title":"Robo Wash XXX+","title.start":"Start","hdr.restart":"Start over: intro and comics","hdr.garage":"Garage","hdr.settings":"Settings","hint.orbit":"Right button or two fingers to turn · wheel/pinch to zoom · A/D to walk round","lift.label":"Lift","lift.title":"Lift: hold W/S (↑/↓) · A/D to drive round","lift.up":"Lift up","lift.down":"Lift down","tool.sponge":"Foam sponge","tool.hose":"Hose","tool.cloth":"Cloth","done.title":"Shining!","done.text":"Washed and polished to a gleam.","btn.again":"Wash again","btn.next":"Next car","btn.continue":"Continue","btn.pick":"Choose a car","btn.restartAll":"Start over","btn.close":"Close","comic.alt":"Comic","comic.skip":"Double-tap to show everything","pack.tag":"Wash complete","pack.shine":"SHINING!","pack.clean":"Clean","pack.time":"Time","pack.like":"Affection","pack.happy":"{name} is happy and gleams like she just left the factory.","final.alt":"Finale","load.car":"Loading the car…","load.fail":"Could not load the car","step.arrive":"A car has arrived!","step.foam":"Take the sponge and cover the whole car in foam","step.trans":"Whoa! The car is up to something…","step.rinse":"Take the hose and rinse off the foam","step.polish":"She's dripping wet — wipe her dry with the cloth, to a shine","step.final":"Gleaming!","step.done":"Done! Shiny as new","auto.foam":"Great! The foam is spreading over the body…","auto.polish":"Great! Finishing the shine…","auto.rinse":"Almost! The last foam is running off…","reach.up":"Can't reach — raise the lift (W) ▲","reach.down":"Too low — lower the lift (S) ▼","reach.far":"Too far — step closer (mouse wheel)","react.secret":"Secret found {n}/{m}","react.wish":"Wish granted {n}/{m}","press.label":"Pressure","press.title":"Hose pressure (Q/E)","press.1":"Soft","press.2":"Medium","press.3":"Strong","wish.title":"Her wishes","pack.wishes":"Wishes","pack.secrets":"Secrets","garage.title":"Garage","garage.sub":"Wash a car to find out who's inside","garage.new":"New","garage.locked":"Opens after you wash the previous one","garage.best":"Best time {time}","garage.washed":"Washed × {n}","garage.more":"8 more cars","garage.moreSub":"in the full version on Steam","garage.secret":"???","set.title":"Settings","set.lang":"Language","set.quality":"Graphics","set.q.high":"High","set.q.medium":"Medium","set.q.low":"Low","set.music":"Music","set.sfx":"Sounds","set.voice":"Voices","set.reset":"Reset progress","set.resetSure":"Sure? Click again","set.resetDone":"Progress reset"}};let dc="ru";const zp=[],K1=()=>dc;function Hp(r){dc=r,document.documentElement.lang=r,document.title=rt("app.title"),$1();for(const e of zp)e()}function J1(r){zp.push(r)}function rt(r,e){let t=Od[dc][r]??Od.ru[r]??r;if(e)for(const[n,i]of Object.entries(e))t=t.replace(`{${n}}`,String(i));return t}function ui(r){return r==null?"":typeof r=="string"?r:r[dc]||r.ru}function $1(r=document){r.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=rt(e.dataset.i18n)}),r.querySelectorAll("[data-i18n-title]").forEach(e=>{e.title=rt(e.dataset.i18nTitle)}),r.querySelectorAll("[data-i18n-aria]").forEach(e=>{e.setAttribute("aria-label",rt(e.dataset.i18nAria))}),r.querySelectorAll("[data-i18n-alt]").forEach(e=>{e.setAttribute("alt",rt(e.dataset.i18nAlt))})}const Z1=.6,Q1=8,eS=3,tS=4,nS=3.5;class iS{zones=[];lastAny=-99;lastRude=-99;hearts=0;secretsFound=new Set;secretsTotal=0;tooMuch=[{ru:"Эй, не наглей!",en:"Hey, don't push your luck!"}];tooMuchN=0;wishes=null;wishesMet=new Set;wishesTotal=0;lastWish=-99;softN=0;hardN=0;setup(e,t,n,i,s,a){s?.length&&(this.tooMuch=s),this.wishes=a??null,this.zones=(e??[]).map(o=>{const c=o.at==="head"?(i??n.clone().setY(t*.85)).clone():new A(n.x+o.at[0]*t,o.at[1]*t,n.z+o.at[2]*t);return{z:o,c,r:o.r*t,dwell:0,last:-99,n:0}}),this.secretsTotal=this.zones.filter(o=>o.z.secret).length,this.wishesTotal=this.wishes?this.zones.filter(o=>o.z.want).length:0,this.reset()}reset(){this.hearts=0,this.secretsFound.clear(),this.wishesMet.clear(),this.lastAny=this.lastRude=this.lastWish=-99,this.tooMuchN=this.softN=this.hardN=0;for(const e of this.zones)e.dwell=0,e.last=-99,e.n=0}debugZones(){return this.zones.map(e=>({id:e.z.id,c:e.c,r:e.r,secret:!!e.z.secret}))}wantAt(e){if(!this.wishes)return 0;for(const t of this.zones)if(t.z.want&&t.c.distanceTo(e)<t.r)return t.z.want;return 0}update(e,t,n,i,s=2){let a=null;if(n&&i){let x=1/0;for(const v of this.zones){const _=v.c.distanceTo(n)/v.r;_<1&&_<x&&(x=_,a=v)}}for(const x of this.zones)x!==a&&(x.dwell=Math.max(0,x.dwell-e*2));if(!a||!i)return null;const o=a,c=o.z;o.dwell+=e;const l=!!c.rude?.includes(i);if(o.dwell<(l?.35:Z1))return null;const h=i==="hose"&&!l&&this.wishes?c.want:void 0;if(h&&s!==h){if(t-this.lastWish<nS)return null;o.dwell=0,this.lastWish=this.lastAny=t;const x=s<h,v=x?this.wishes.soft:this.wishes.hard,_=(x?this.softN++:this.hardN++)%Math.max(1,v.length),y=x?0:-1;return this.hearts=Math.max(0,this.hearts+y),{line:ui(v[_]??this.tooMuch[0]),voice:`react_wish_${x?"soft":"hard"}_${_+1}`,at:n.clone(),hearts:y,secret:!1,wish:!1,tool:i}}if(l){if(t-this.lastRude<tS)return null}else if(t-o.last<Q1||t-this.lastAny<eS)return null;o.dwell=0;const u=c.lines[i]??c.lines.any??[],f=o.n++;o.last=this.lastAny=t;let d,g,b;if(l)this.lastRude=t,d=u[Math.min(f,u.length-1)]??this.tooMuch[0],g=-1,b=`react_${c.id}_${i}`;else if(f<u.length)d=u[f],g=1,b=`react_${c.id}_${c.lines[i]?i+"_":""}${f+1}`;else{const x=this.tooMuchN++%this.tooMuch.length;d=this.tooMuch[x],g=-1,b=`react_toomuch_${x+1}`}let m=!1,p=!1;return c.secret&&!this.secretsFound.has(c.id)&&(this.secretsFound.add(c.id),m=!0,g+=1),h&&g>0&&!this.wishesMet.has(c.id)&&(this.wishesMet.add(c.id),p=!0,g+=1),this.hearts=Math.max(0,this.hearts+g),{line:ui(d),voice:b,at:n.clone(),hearts:g,secret:m,wish:p,tool:i}}}function kd(r){const t=document.createElement("canvas");t.width=t.height=64;const n=t.getContext("2d");n.translate(64/2,64/2+4),n.beginPath(),n.moveTo(0,18),n.bezierCurveTo(-30,-2,-18,-26,0,-12),n.bezierCurveTo(18,-26,30,-2,0,18);const i=n.createLinearGradient(0,-24,0,18);r?(i.addColorStop(0,"#9a9aa4"),i.addColorStop(1,"#55555e")):(i.addColorStop(0,"#ff8fb4"),i.addColorStop(1,"#ff1f5a")),n.fillStyle=i,n.fill(),n.fillStyle="rgba(255,255,255,0.7)",n.beginPath(),n.ellipse(-9,-10,4,6,-.6,0,Math.PI*2),n.fill(),r&&(n.strokeStyle="#222",n.lineWidth=3,n.beginPath(),n.moveTo(1,-12),n.lineTo(-4,-2),n.lineTo(4,5),n.lineTo(-1,16),n.stroke());const s=new an(t);return s.colorSpace=bt,s}class sS{pool=[];next=0;good;bad;constructor(e){this.good=kd(!1),this.bad=kd(!0);for(let t=0;t<24;t++){const n=new Mr(new xs({map:this.good,transparent:!0,depthTest:!1,depthWrite:!1}));n.visible=!1,n.renderOrder=20,e.add(n),this.pool.push({s:n,v:new A,life:1,size:.1})}}burst(e,t,n,i,s){for(let a=0;a<i;a++){const o=this.pool[this.next];this.next=(this.next+1)%this.pool.length,o.s.material.map=n?this.good:this.bad,o.s.position.copy(e).lerp(t,.08),o.v.set((Math.random()-.5)*.5,n?.5+Math.random()*.4:-.25,(Math.random()-.5)*.5).multiplyScalar(s),o.size=(.09+Math.random()*.06)*s,o.life=-a*.06,o.s.visible=!0}}update(e){for(const t of this.pool){if(!t.s.visible)continue;if(t.life+=e/1.3,t.life<0){t.s.material.opacity=0;continue}if(t.life>=1){t.s.visible=!1;continue}t.s.position.addScaledVector(t.v,e);const n=Math.min(1,t.life*6);t.s.scale.setScalar(t.size*(.4+.6*n)*(1+Math.sin(t.life*18)*.06)),t.s.material.opacity=1-Math.pow(t.life,3)}}}class rS{group=new yt;inner=new yt;discs=[];mat;def=null;angle=0;lastZ=null;speed=0;constructor(e){this.mat=new Ve({map:aS(),transparent:!0,depthWrite:!1,metalness:.55,roughness:.45,opacity:0}),this.group.visible=!1,this.group.add(this.inner),e.add(this.group)}setup(e){for(const n of this.discs)this.inner.remove(n),n.geometry.dispose();if(this.discs=[],this.def=e??null,this.lastZ=null,!e)return;const t=new rc(e.r,48);for(const n of e.z)for(const i of[1,-1]){const s=new ee(t,this.mat);s.position.set(i*(e.x+.004),e.y,n),s.rotation.y=i*Math.PI/2,s.userData.side=i,s.renderOrder=3,this.inner.add(s),this.discs.push(s)}}update(e,t,n){if(!this.def||e<=0){this.group.visible=!1;return}const i=t.position.z-n.z,s=this.lastZ===null?0:(i-this.lastZ)/e;this.lastZ=i,this.speed+=(s-this.speed)*Math.min(1,e*12),this.group.position.copy(t.position),this.group.quaternion.copy(t.quaternion),this.inner.position.copy(n).negate(),this.angle+=this.speed/this.def.y*e;for(const o of this.discs)o.rotation.z=this.angle*o.userData.side;const a=Math.min(1,Math.abs(this.speed)/.6);this.mat.opacity=a*.95,this.group.visible=a>.01}hide(){this.group.visible=!1,this.lastZ=null,this.speed=0}}function aS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=256/2,i=t.createRadialGradient(n,n,0,n,n,n*.98);i.addColorStop(0,"#9a9ca2"),i.addColorStop(.75,"#5d6066"),i.addColorStop(.92,"#c9ccd2"),i.addColorStop(1,"#3a3b3f"),t.fillStyle=i,t.beginPath(),t.arc(n,n,n*.98,0,Math.PI*2),t.fill();const s=5,a=9,o=.42;for(let u=0;u<s;u++)for(let f=0;f<a;f++){const d=u/s*Math.PI*2+(f/(a-1)-.5)*o,g=1-Math.abs(f/(a-1)-.5)*1.6;t.save(),t.translate(n,n),t.rotate(d),t.fillStyle=`rgba(230,232,238,${.16*g})`,t.beginPath(),t.moveTo(-n*.07,n*.2),t.lineTo(n*.07,n*.2),t.lineTo(n*.045,n*.92),t.lineTo(-n*.045,n*.92),t.fill(),t.fillStyle=`rgba(20,20,24,${.12*g})`,t.rotate(Math.PI/s),t.beginPath(),t.moveTo(-n*.05,n*.24),t.lineTo(n*.05,n*.24),t.lineTo(n*.09,n*.9),t.lineTo(-n*.09,n*.9),t.fill(),t.restore()}const c=t.createRadialGradient(n-4,n-4,0,n,n,n*.22);c.addColorStop(0,"#f2f3f6"),c.addColorStop(1,"#6b6e74"),t.fillStyle=c,t.beginPath(),t.arc(n,n,n*.22,0,Math.PI*2),t.fill(),t.globalCompositeOperation="destination-in";const l=t.createRadialGradient(n,n,n*.8,n,n,n);l.addColorStop(0,"rgba(0,0,0,1)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.fillRect(0,0,256,256),t.globalCompositeOperation="source-over";const h=new an(e);return h.colorSpace=bt,h.anisotropy=4,h}const oS=()=>({lang:(navigator.language||"").toLowerCase().startsWith("ru")?"ru":"en",quality:"high",music:.6,sfx:.8,voice:1}),tn={...oS(),...En.load("settings")??{}},cS=()=>En.save("settings",tn),ps=En.load("progress")??{washed:{}},lS=r=>ps.washed[r];function hS(r,e){const t=ps.washed[r]??{count:0,best:e};t.count++,t.best=Math.min(t.best,e),ps.washed[r]=t,En.save("progress",ps)}function uS(r,e){return e===0||!!ps.washed[r[e-1]]}function fS(){ps.washed={},En.save("progress",ps),En.save("comics",{})}const Vp=r=>`${Math.floor(r/60)}:${String(Math.round(r%60)).padStart(2,"0")}`;class dS{ctx=null;sfxBus;musicBus;voiceBus;noise;loops={};music=null;voice=null;lastPlink=0;missing=new Set;unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,n.connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.connect(n),this.musicBus=t.createGain(),this.musicBus.connect(n),this.voiceBus=t.createGain(),this.voiceBus.connect(n),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const i=this.noise.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;this.applyVolumes(),this.startMusic()}applyVolumes(){this.music&&(this.music.volume=tn.music*.5),this.voice&&(this.voice.volume=tn.voice),this.ctx&&(this.sfxBus.gain.value=tn.sfx,this.musicBus.gain.value=tn.music,this.voiceBus.gain.value=tn.voice)}loop(e,t,n){if(!this.ctx)return null;let i=this.loops[e];if(!i){const s=this.ctx.createGain();s.gain.value=0,s.connect(this.sfxBus);const a=n?.(this.ctx);a&&a.connect(s),i=this.loops[e]={gain:s,filter:a,src:t(this.ctx,a??s)}}return i}noiseSrc(e,t,n=1){const i=e.createBufferSource();return i.buffer=this.noise,i.loop=!0,i.playbackRate.value=n,i.connect(t),i.start(),i}set(e,t,n=.06){!e||!this.ctx||e.gain.gain.setTargetAtTime(t,this.ctx.currentTime,n)}hose(e,t,n=2){const i=this.loop("hose",(a,o)=>[this.noiseSrc(a,o)],a=>{const o=a.createBiquadFilter();return o.type="bandpass",o.Q.value=.6,o.frequency.value=1800,o}),s=.6+.2*(n-1);i?.filter&&this.ctx&&i.filter.frequency.setTargetAtTime((t?1400:2600)*(.7+.3*s),this.ctx.currentTime,.1),this.set(i,e*.5*(.55+.45*s))}scrub(e){const t=this.loop("scrub",(n,i)=>[this.noiseSrc(n,i,.5)],n=>{const i=n.createBiquadFilter();return i.type="lowpass",i.frequency.value=700,i.Q.value=4,i});t?.filter&&this.ctx&&t.filter.frequency.setTargetAtTime(500+e*900,this.ctx.currentTime,.05),this.set(t,Math.min(1,e)*.6),e>.2&&Math.random()<e*.08&&this.bubble()}rub(e){const t=this.loop("rub",(n,i)=>[this.noiseSrc(n,i,1.3)],n=>{const i=n.createBiquadFilter();return i.type="bandpass",i.frequency.value=3200,i.Q.value=2.5,i});this.set(t,Math.min(1,e)*.28),e>.3&&Math.random()<e*.025&&this.squeak()}lift(e){const t=this.loop("lift",(n,i)=>{const s=n.createOscillator();s.type="sawtooth",s.frequency.value=58,s.connect(i),s.start();const a=n.createOscillator();return a.type="square",a.frequency.value=117,a.connect(i),a.start(),[s,a]},n=>{const i=n.createBiquadFilter();return i.type="lowpass",i.frequency.value=320,i});this.set(t,e?.22:0,.08)}engine(e){const t=this.loop("engine",(n,i)=>{const s=n.createOscillator();s.type="sawtooth",s.frequency.value=42;const a=n.createOscillator();a.frequency.value=11;const o=n.createGain();return o.gain.value=6,a.connect(o),o.connect(s.frequency),s.connect(i),s.start(),a.start(),[s,a]},n=>{const i=n.createBiquadFilter();return i.type="lowpass",i.frequency.value=240,i});this.set(t,e*.35,.15)}stopLoops(){for(const e of Object.values(this.loops))this.set(e,0,.05)}env(e,t,n,i,s){e.gain.setValueAtTime(0,t),e.gain.linearRampToValueAtTime(i,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+s)}tone(e,t,n,i,s="sine",a=0){if(!this.ctx)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(t,o+n),this.env(l,o,.005,i,n),c.connect(l),l.connect(this.sfxBus),c.start(o),c.stop(o+n+.05)}burst(e,t,n,i,s,a=1,o=0){if(!this.ctx)return;const c=this.ctx.currentTime+o,l=this.ctx.createBufferSource(),h=this.ctx.createBiquadFilter(),u=this.ctx.createGain();l.buffer=this.noise,h.type=n,h.Q.value=a,h.frequency.setValueAtTime(i,c),h.frequency.exponentialRampToValueAtTime(s,c+e),this.env(u,c,e*.3,t,e*.7),l.connect(h),h.connect(u),u.connect(this.sfxBus),l.start(c,Math.random()),l.stop(c+e+.05)}bubble(){this.tone(500+Math.random()*700,1400+Math.random()*900,.06,.08)}squeak(){const e=1800+Math.random()*900;this.tone(e,e*1.25,.09,.05,"triangle")}plink(){if(!this.ctx||this.ctx.currentTime-this.lastPlink<.05)return;this.lastPlink=this.ctx.currentTime;const e=1300+Math.random()*1500;this.tone(e,e*.55,.07,.07)}click(){this.tone(1500,900,.03,.06,"square")}stepDone(){this.tone(880,880,.18,.12,"triangle"),this.tone(1320,1320,.3,.12,"triangle",.12)}clunk(){this.tone(120,50,.18,.35),this.burst(.08,.15,"lowpass",900,300)}transformStart(){this.burst(1.4,.35,"bandpass",300,3500,1.4)}flash(){this.tone(90,35,.9,.6),this.burst(.7,.4,"lowpass",3e3,200);for(let e=0;e<6;e++)this.tone(2e3+e*400,2600+e*400,.25,.04,"sine",.15+e*.07)}land(){this.tone(70,30,.6,.7),this.burst(.35,.25,"lowpass",600,120)}shine(){[1047,1319,1568,2093].forEach((e,t)=>this.tone(e,e,.5,.07,"sine",t*.09))}twinkle(){const e=2500+Math.random()*2500;this.tone(e,e*1.1,.12,.025)}react(e,t){if(!e){this.tone(330,220,.16,.12,"triangle"),this.tone(260,170,.22,.12,"triangle",.14);return}if(t==="hose"){this.burst(.18,.2,"bandpass",2500,900,2),this.tone(880,520,.2,.08,"sine",.05);return}if(t==="cloth"){this.tone(440,560,.35,.07,"sine"),this.tone(560,470,.3,.06,"sine",.3);return}for(let n=0;n<4;n++)this.tone(620+n*90,820+n*90,.07,.07,"triangle",n*.08)}secret(){[784,988,1175,1568].forEach((e,t)=>this.tone(e,e,.3,.07,"triangle",t*.07))}door(){this.burst(.9,.18,"lowpass",400,160,.7)}startMusic(){if(this.music||this.missing.has("music"))return;const e=new Audio("assets/music/theme.mp3");e.loop=!0,e.volume=tn.music*.5,e.addEventListener("error",()=>{this.missing.add("music"),this.music=null}),this.music=e,e.play().catch(()=>{})}say(e,t){const n=`assets/voice/${K1()}/${e}_${t}.mp3`;if(this.missing.has(n))return;this.voice?.pause();const i=new Audio(n);i.volume=tn.voice,i.addEventListener("error",()=>this.missing.add(n)),this.voice=i,i.play().catch(()=>{})}}const gt=new dS,Lo=[.12,1.3,2.5],Wo=.92,Uo=new Ve({color:15248390,roughness:.5,metalness:.35}),Bd=new Ve({color:7238264,roughness:.35,metalness:.85}),zd=new Ve({color:1579291,roughness:.7,metalness:.2});function Hd(){const r=document.createElement("canvas");r.width=256,r.height=32;const e=r.getContext("2d");e.fillStyle="#111",e.fillRect(0,0,256,32),e.fillStyle="#f2b705";for(let n=-32;n<256;n+=32)e.beginPath(),e.moveTo(n,32),e.lineTo(n+16,0),e.lineTo(n+32,0),e.lineTo(n+16,32),e.fill();const t=new an(r);return t.colorSpace=bt,t.wrapS=fi,t}class pS{group=new yt;level=0;levels=[...Lo];h=Lo[0];v=0;deck=new yt;bars=[];lamp;onArrive=()=>{};moving=!1;constructor(e){const o=new ee(new it(1.12,.1,.97),Uo);o.position.set(0,.07,.135);const c=new ee(new it(.56*2+.01,.04,.97+.01),new Ve({map:Hd(),roughness:.5}));c.position.set(0,.04,.135),this.group.add(o,c);const l=new Ct(.06,.06,.05,16);l.rotateZ(Math.PI/2);for(const x of[-.56+.06,.56-.06])for(const v of[-.35+.08,.62-.08]){const _=new ee(l,zd);_.position.set(x*1.02,.06,v),this.group.add(_)}const h=new it(.05,.05,1);for(let x=0;x<12;x++){const v=new ee(h,x%2?Uo:Bd);this.bars.push(v),this.group.add(v)}const u=new ee(new it(.56*2,.06,.97),Bd);u.position.set(0,-.03,.135);const f=new ee(new it(.56*2+.02,.1,.97+.02),new Ve({map:Hd(),roughness:.5,side:Kt}));f.position.set(0,.05,.135),f.material.map.repeat.set(4,1),this.deck.add(u,f);const d=new Ct(.014,.014,.66,8);for(const x of[-.56,.56])for(const v of[-.35,.135,.62]){const _=new ee(d,Uo);_.position.set(x,.33,v),this.deck.add(_)}const g=(x,v,_,y,w)=>{const T=new ee(new Ct(.016,.016,x,8),Uo);w?T.rotation.z=Math.PI/2:T.rotation.x=Math.PI/2,T.position.set(v,_,y),this.deck.add(T)};for(const x of[.66,.36])g(.56*2,0,x,.62,!0),g(.56*2,0,x,-.35,!0),g(.97,-.56,x,.135,!1),g(.97,.56,x,.135,!1);const b=new ee(new it(.1,.08,.05),zd);b.position.set(-.48,.62,.62-.04),this.lamp=new Et({color:new be(.2,1.4,.4),toneMapped:!1});const m=new ee(new Ct(.012,.012,.015,12),this.lamp);m.rotation.x=Math.PI/2,m.position.set(-.46,.64,.62-.07);const p=new ee(new Ct(.014,.014,.015,12),new Et({color:new be(1.6,.08,.1),toneMapped:!1}));p.rotation.x=Math.PI/2,p.position.set(-.5,.64,.62-.07),this.deck.add(b,m,p),this.group.add(this.deck),this.layout(-.35,.62,.56),e.add(this.group),this.park()}z0=0;z1=0;hw=0;layout(e,t,n){this.z0=e+.06,this.z1=t-.06,this.hw=n-.08,this.build()}build(){this.deck.position.y=this.h;const e=.12,t=this.h-.06,n=3,i=Math.max(.02,(t-e)/n),s=this.z1-this.z0,a=Math.hypot(s,i),o=Math.atan2(i,s);let c=0;for(const l of[-this.hw,this.hw])for(let h=0;h<n;h++)for(const u of[1,-1]){const f=this.bars[c++];f.position.set(l,e+i*(h+.5),(this.z0+this.z1)/2),f.rotation.set(u*o,0,0),f.scale.set(1,1,a)}}park(){this.level=0,this.h=Lo[0],this.v=0,this.hold=0,this.target=null,this.moving=!1,this.group.position.set(-3.5,0,1.6),this.group.rotation.y=Math.PI/2+.25,this.build()}fit(e){this.levels=[Lo[0],Math.max(.6,e*.55-Wo),Math.max(1.4,e*.86-Wo)]}get bottom(){return this.levels[0]}get top(){return this.levels[this.levels.length-1]}get atBottom(){return this.h<=this.bottom+.01}get atTop(){return this.h>=this.top-.01}hold=0;target=null;go(e){const t=this.levels,n=e>0?t.find(i=>i>this.h+.05):[...t].reverse().find(i=>i<this.h-.05);return n===void 0?!1:(this.hold=0,this.target=n,!0)}setLevel(e){this.level=e,this.h=this.levels[e],this.v=0,this.hold=0,this.target=null,this.moving=!1,this.build()}get eye(){return this.h+Wo}update(e,t){const s=this.bottom,a=this.top,o=this.moving;if(this.hold){this.target=null;const l=this.hold*.85;this.v+=hi.clamp(l-this.v,-1.6*e*2,1.6*e*2),this.h+=this.v*e,(this.h<=s||this.h>=a)&&(this.h=hi.clamp(this.h,s,a),this.v=0)}else this.target===null&&Math.abs(this.v)>.01&&(this.target=hi.clamp(this.h+Math.sign(this.v)*(this.v*this.v)/(2*1.6),s,a));if(!this.hold&&this.target!==null){const l=this.target-this.h;if(Math.abs(l)<.002&&Math.abs(this.v)<.01)this.h=this.target,this.v=0,this.target=null;else{const h=Math.sign(l)*Math.min(.85,Math.sqrt(3.2*Math.abs(l)));this.v+=hi.clamp(h-this.v,-1.6*e*2,1.6*e*2),this.h+=this.v*e,Math.sign(this.target-this.h)!==Math.sign(l)&&(this.h=this.target,this.v=0,this.target=null)}}!this.hold&&this.target===null&&(this.v=0),this.moving=this.hold!==0?Math.abs(this.v)>.01:this.target!==null,o&&!this.moving&&this.onArrive();let c=0;this.levels.forEach((l,h)=>{Math.abs(l-this.h)<Math.abs(this.levels[c]-this.h)&&(c=h)}),this.level=c,this.lamp.color.setRGB(this.moving&&Math.sin(t*14)>0?1.6:.2,this.moving?.9:1.4,.2),this.build()}place(e,t){this.group.position.set(e,0,t),this.group.rotation.y=Math.atan2(-e,-t)}}vt.prototype.computeBoundsTree=P1;ee.prototype.raycast=C1;const Zr={arrive:{tool:null,msg:"step.arrive"},foam:{tool:"sponge",msg:"step.foam"},trans:{tool:null,msg:"step.trans"},comic:{tool:null,msg:"step.trans"},rinse:{tool:"hose",msg:"step.rinse"},polish:{tool:"cloth",msg:"step.polish"},final:{tool:null,msg:"step.final"},done:{tool:null,msg:"step.done"}},mS={foam:.55,rinse:.8,polish:.8},gS={sponge:.07,hose:.061,cloth:.058},xS={sponge:16774048,hose:8378623,cloth:11061503},Vd={band:{sponge:1.1,cloth:1.1,hose:1.6},dist:{sponge:3.4,cloth:3.4,hose:5.2}},yl={rate:[.55,1,1.6],spot:[1.18,1,.85],dist:[4.2,5.2,6.4]},bS=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class vS{constructor(e,t,n,i){this.stage=e,this.orbit=t,this.canvas=n,this.ui=i,this.ray.firstHitOnly=!0,this.cursor=new ee(new iu(.82,1,48),new Et({color:16777215,transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1,side:Kt})),this.cursor.visible=!1,this.cursor.renderOrder=10,e.scene.add(this.cursor),this.hose=new F1(e.camera,e.scene),this.cloth=new B1(e.scene),this.sponge=new V1(e.scene),this.lift=new pS(e.scene),this.drips=new q1(e.scene),this.wheels=new rS(e.scene),this.steam=new j1(e.scene),this.hero=new Y1(e.scene),this.heartFx=new sS(e.scene),this.drips.onSplash=()=>gt.plink(),this.lift.onArrive=()=>{this.orbit.shake(.012),gt.clunk()};const s=document.createElement("canvas");s.width=s.height=128;const a=s.getContext("2d"),o=a.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(0,0,0,0.85)"),o.addColorStop(.55,"rgba(0,0,0,0.45)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.fillRect(0,0,128,128),this.blob=new ee(new It(1,1),new Et({map:new an(s),transparent:!0,depthWrite:!1,opacity:.75})),this.blob.rotation.x=-Math.PI/2,this.blob.position.y=.006,this.blob.renderOrder=2,this.blob.visible=!1,e.scene.add(this.blob);for(const c of i.lift.querySelectorAll("[data-dir]"))c.addEventListener("click",()=>{gt.click(),this.liftGo(Number(c.dataset.dir))});for(const[c,l]of Object.entries(i.tools))l.addEventListener("click",()=>{l.disabled||(gt.click(),this.tool=c,this.updateTools())});for(const c of i.pressure.querySelectorAll("[data-p]"))c.addEventListener("click",()=>this.setPressure(Number(c.dataset.p)));addEventListener("keydown",c=>{if(c.target instanceof HTMLInputElement||c.target instanceof HTMLSelectElement||c.ctrlKey||c.metaKey||c.altKey)return;const l={Digit1:"sponge",Digit2:"hose",Digit3:"cloth",Numpad1:"sponge",Numpad2:"hose",Numpad3:"cloth"}[c.code];l&&!i.tools[l].disabled&&(this.tool=l,this.updateTools()),bS.has(c.code)&&(c.preventDefault(),this.keys.add(c.code)),!c.repeat&&(c.code==="PageUp"&&(c.preventDefault(),this.liftGo(1)),c.code==="PageDown"&&(c.preventDefault(),this.liftGo(-1)),c.code==="KeyQ"&&this.setPressure(Math.max(1,this.pressure-1)),c.code==="KeyE"&&this.setPressure(Math.min(3,this.pressure+1)))}),addEventListener("keyup",c=>this.keys.delete(c.code)),addEventListener("blur",()=>this.keys.clear()),i.done.querySelector("[data-act=again]").addEventListener("click",()=>this.restart()),i.done.querySelector("[data-act=next]").addEventListener("click",()=>this.onNext())}stage;orbit;canvas;ui;car=null;robot=null;active="car";get loaded(){return!!this.car}get subject(){return this.active==="robot"&&this.robot?this.robot:this.car}get model(){return this.subject?.model??null}get mask(){return this.subject.mask}get uniforms(){return this.subject?.uniforms??this.spareUniforms}spareUniforms=Pd();def=null;step="foam";tool=null;ray=new ou;ndc=new ae;painting=!1;pending=[];lastHit=null;moved=0;cursor;checkT=0;stepT=0;auto=null;hose;cloth;sponge;sparkleT=0;aimPoint=null;aimNormal=new A(0,1,0);time=0;onNext=()=>{};transformComic=()=>null;finished=()=>!1;washStart=0;lift;drips;wheels;pitch=0;pitchV=0;steam;hero;reactions=new iS;heartFx;sayUntil=0;toastUntil=0;zoneMarks;blob;blobRef={c:new A,rest:new A};reachT=-9;landed=!1;outOfReach=!1;msgKey="step.foam";line;pressure=2;keys=new Set;wishSayAt=0;liftUIKey="";setCar(e,t,n){this.car?.mask.dispose(),this.robot?.mask.dispose(),this.def=t,this.wheels.setup(t.wheels);const i=(a,o)=>{const c=a.mesh;if(c.geometry.computeBoundsTree(),c.updateMatrixWorld(!0),o){const d=performance.now();N1(c,a.height),console.info(`[wash] exterior pass ${Math.round(performance.now()-d)} ms`)}const l=new L1(this.stage.renderer),h=Pd();h.uMask.value=l.texture,h.uReach.value=l.reachTexture,h.uCarH.value=a.height,h.uFoamH.value=Math.min(a.height*.035,.04);const u=c.material,f=new $n;return Ve.prototype.copy.call(f,u),f.defines={STANDARD:"",PHYSICAL:""},f.clearcoat=1,f.clearcoatRoughness=.12,c.material=f,u.dispose(),U1(f,h),{model:a,mask:l,uniforms:h,target:new A(0,a.height*.47,0)}},s=(a,o,c=!1)=>{o&&(o.root.visible=!1),a.model.root.visible=!0,this.orbit.target.copy(a.target),a.mask.bake(a.model.mesh,this.stage.scene,this.bakeViews(c),a.target)};this.carRest.copy(e.root.position),n&&(this.robotRest.copy(n.root.position),this.robotScale=n.root.scale.x),this.car=i(e,!0),this.robot=n?i(n,!1):null,this.robot&&(this.lift.fit(this.robot.model.height),s(this.robot,e,!0),this.robot.head=_S(this.robot.model)),s(this.car,n),this.restart(!0),this.robot?(this.drips.setSubject(this.robot.model.mesh,this.robot.model.height),this.reactions.setup(t.zones,this.robot.model.height,new A(0,0,0),this.robot.head??null,t.tooMuch,t.wishes)):this.reactions.setup(void 0,1,new A,null)}bakeViews(e=!1){const t=[],n=this.orbit.target;if(e){for(let i=0;i<24;i++)for(const s of this.lift.levels)for(const a of[2.2,3.6]){const o=i/24*Math.PI*2,c=Math.abs(Math.sin(o)),l=Math.min(a,c>.001?(this.orbit.maxX-Math.abs(n.x))/c:a);t.push(new A(n.x+Math.sin(o)*l,s+Wo,n.z+Math.cos(o)*l))}return t}for(let i=0;i<24;i++)for(const s of[.04,.2,.42])for(const a of[3,5]){const o=i/24*Math.PI*2,c=Math.cos(s),l=Math.abs(Math.sin(o))*c,h=Math.min(a,l>.001?(this.orbit.maxX-Math.abs(n.x))/l:a);t.push(new A(n.x+Math.sin(o)*c*h,n.y+Math.sin(s)*h,n.z+Math.cos(o)*c*h))}return t}skipStep(){if(this.model)switch(this.auto=null,this.painting=!1,this.step){case"foam":this.mask.spreadFoam(1),this.setStep("trans");break;case"comic":break;case"arrive":this.time=this.stepT+99;break;case"trans":this.active==="car"&&this.swapToRobot(),this.robot&&this.robot.model.root.scale.setScalar(this.robotScale),this.ui.flash.style.opacity="0",this.setStep("rinse");break;case"rinse":this.mask.dissolveFoam(1),this.setStep("polish");break;case"polish":this.mask.polishAll(1),this.setStep("final");break;case"final":this.uniforms.uSweepOn.value=0,this.setStep("done");break}}restart(e=!1){this.active="car",this.car?.mask.reset(),this.robot?.mask.reset(),this.car&&(this.car.model.root.visible=!0,this.car.model.root.position.copy(this.carRest),this.car.model.root.rotation.x=this.pitch=this.pitchV=0,this.orbit.target.copy(this.car.target)),this.robot&&(this.robot.model.root.visible=!1,this.robot.model.root.position.copy(this.robotRest),this.robot.model.root.scale.setScalar(this.robotScale)),this.auto=null,this.tool=null,this.orbit.mode="orbit",this.lift.park(),this.car&&this.setBlob(this.car.model),this.drips.clear(),this.steam.clear(),this.reactions.reset(),gt.stopLoops(),this.ui.done.classList.remove("show"),this.washStart=performance.now(),this.stage.bay.setFrontDoor(0),this.setStep(e?"arrive":"foam")}setStep(e){this.step=e,this.stepT=this.time,this.msgKey=Zr[e].msg,this.ui.msg.textContent=rt(this.msgKey);const t=this.def?.lines??{};this.line=e==="foam"?t.start:e==="rinse"?t.rinse:e==="polish"?t.polish:e==="done"?t.finish:void 0,this.say(this.line?ui(this.line):void 0);const n=e==="foam"?"start":e==="rinse"?"rinse":e==="polish"?"polish":e==="done"?"finish":"";this.line&&this.def&&gt.say(this.def.id,n),e==="trans"&&gt.transformStart(),e==="final"&&gt.shine(),e==="arrive"&&gt.door(),e!=="arrive"&&(gt.engine(0),this.wheels.hide()),this.uniforms.uHint.value=0,this.uniforms.uHintMode.value=e==="rinse"?1:e==="polish"?2:0,this.stage.bay.brushesOn=e==="foam",this.orbit.auto=e==="final"?.6:0,this.tool=Zr[e].tool;let i=!1;e==="done"&&this.def&&(i=this.finished(this.def,{seconds:(performance.now()-this.washStart)/1e3,hearts:this.reactions.hearts,secrets:this.reactions.secretsFound.size,secretsTotal:this.reactions.secretsTotal,wishes:this.reactions.wishesMet.size,wishesTotal:this.reactions.wishesTotal})),this.wishSayAt=e==="rinse"&&this.def?.wishes?this.time+4.5:0,this.ui.done.classList.toggle("show",e==="done"&&!i),this.setProgress(e==="final"||e==="done"||e==="trans"?1:0),this.updateTools(),this.updateLiftUI(),this.updateWishUI()}setPressure(e){e!==this.pressure&&(this.pressure=e,gt.click(),this.updateTools())}pressureUsable(){return this.tool==="hose"&&this.step==="rinse"}updatePressureUI(e=0){const t=this.ui.pressure;t.classList.toggle("show",this.pressureUsable()),t.querySelectorAll("[data-p]").forEach(n=>{const i=Number(n.dataset.p);n.classList.toggle("on",i===this.pressure),n.classList.toggle("want",i===e&&i!==this.pressure)})}updateWishUI(){const e=this.ui.wish,t=this.def?.wishes,n=!!t&&this.active==="robot"&&this.step==="rinse";if(e.classList.toggle("show",n),!t)return;e.querySelector("p").textContent=ui(t.text);const i=this.reactions.wishesMet.size,s=this.reactions.wishesTotal;e.querySelector(".cnt").textContent=s?`${"✓".repeat(i)}${"○".repeat(Math.max(0,s-i))} ${i}/${s}`:"",e.classList.toggle("met",!!s&&i>=s)}touchReactions(e,t){this.heartFx.update(e),this.sayUntil&&t>this.sayUntil&&(this.sayUntil=0,this.say()),this.toastUntil&&t>this.toastUntil&&(this.toastUntil=0,this.ui.toast.classList.remove("show"));const n=this.active==="robot"&&this.painting&&this.tool&&this.lastHit&&(this.step==="rinse"||this.step==="polish"),i=this.reactions.update(e,t,n?this.lastHit:null,n?this.tool:null,this.pressure);if(!i||!this.robot||!this.def||(this.say(i.line),this.sayUntil=t+3,gt.say(this.def.id,i.voice),i.hearts===0))return;gt.react(i.hearts>0,i.tool);const s=this.robot.model.height,a=this.stage.camera.position;if(this.heartFx.burst(i.at,a,i.hearts>0,i.hearts>0?4+i.hearts*2:2,s/3.6),i.hearts>0){const o=this.robot.uniforms;o.uBlushPos.value.copy(i.at),o.uBlushR.value=s*.14,o.uBlushT.value=t}else this.orbit.shake(.008);(i.secret||i.wish)&&(gt.secret(),this.ui.toast.textContent=i.secret?rt("react.secret",{n:this.reactions.secretsFound.size,m:this.reactions.secretsTotal}):rt("react.wish",{n:this.reactions.wishesMet.size,m:this.reactions.wishesTotal}),this.ui.toast.classList.add("show"),this.toastUntil=t+2.5),i.wish&&this.updateWishUI()}showZones(e=!0){if(this.zoneMarks&&(this.stage.scene.remove(this.zoneMarks),this.zoneMarks=void 0),!!e){this.zoneMarks=new yt;for(const t of this.reactions.debugZones()){const n=new ee(new Aa(t.r,16,10),new Et({color:t.secret?4521932:16726666,wireframe:!0,depthTest:!1}));n.position.copy(t.c),n.renderOrder=30,this.zoneMarks.add(n)}this.stage.scene.add(this.zoneMarks)}}relocalize(){this.ui.msg.textContent=rt(this.msgKey),this.updateWishUI(),this.ui.say.classList.contains("show")&&this.line&&(this.ui.say.textContent=ui(this.line))}liftGo(e){this.liftUsable()&&(this.lift.go(e)&&this.orbit.shake(.006),this.updateLiftUI())}liftUsable(){return this.active==="robot"&&(this.step==="rinse"||this.step==="polish")}updateLiftUI(){const e=this.ui.lift,t=this.lift,n=`${this.liftUsable()}|${t.level}|${t.atTop}|${t.atBottom}`;n!==this.liftUIKey&&(this.liftUIKey=n,e.classList.toggle("show",this.liftUsable()),e.querySelectorAll(".dot").forEach((i,s)=>i.classList.toggle("on",s===t.level)),e.querySelector('[data-dir="1"]').disabled=t.atTop,e.querySelector('[data-dir="-1"]').disabled=t.atBottom)}applyKeys(){const e=this.keys,t=(i,s)=>e.has(i)||e.has(s);this.lift.hold=this.liftUsable()?(t("KeyW","ArrowUp")?1:0)-(t("KeyS","ArrowDown")?1:0):0;const n=this.step==="foam"||this.step==="rinse"||this.step==="polish";this.orbit.spin=n?(t("KeyD","ArrowRight")?1:0)-(t("KeyA","ArrowLeft")?1:0):0}reachOf(e){const t=this.tool;if(this.active!=="robot"||!t)return 0;const n=e.y-this.orbit.eyeY,i=Vd.band[t];if(n>i)return 1;if(n<-i)return-1;const s=t==="hose"?yl.dist[this.pressure-1]:Vd.dist[t];return this.stage.camera.position.distanceTo(e)>s?2:0}reachHint(e){if(!e)return;const t=this.ui.reach;t.textContent=rt(e===1?"reach.up":e===-1?"reach.down":"reach.far"),t.classList.add("show"),this.ui.lift.dataset.want=e===1?"up":e===-1?"down":"",this.reachT=this.time}setBlob(e){const t=new dt().setFromObject(e.root),n=t.getSize(new A);this.blobRef.c.copy(t.getCenter(new A)),this.blobRef.rest.copy(e.root.position),this.blob.scale.set(n.x*1.25,n.z*1.25,1),this.blob.userData.model=e,this.blob.userData.scale0=e.root.scale.x,this.blob.visible=!0}lateUpdate(){if(this.orbit.mode==="human"){const i=this.stage.camera.position;this.lift.place(i.x,i.z)}const e=this.subject,t=this.stage.camera.position;if(e){const i=this.active==="robot"&&this.robot?this.robot:null;this.hero.update(1/60,t,e.target,e.model.height,i?.head??null,this.step==="arrive"?0:1)}this.stage.dofFocus=this.orbit.mode==="human"&&e?Math.hypot(t.x-e.target.x,t.z-e.target.z)+e.model.height*.4:0;const n=this.blob.userData.model;if(n){const i=n.root.scale.x/(this.blob.userData.scale0??n.root.scale.x);this.blob.position.x=this.blobRef.c.x+n.root.position.x-this.blobRef.rest.x,this.blob.position.z=this.blobRef.c.z+n.root.position.z-this.blobRef.rest.z,this.blob.material.opacity=.75*Math.min(1,i)}}say(e){const t=this.ui.say;t.textContent=e??"",t.classList.toggle("show",!!e),e&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"),this.placeSay())}placeSay(){const e=this.ui.say,t=this.subject;if(!t||!e.classList.contains("show"))return;const n=this.stage.camera,i=t.model.height,s=t.head?t.head.clone():t.target.clone().setY(i*.85),a=new A().setFromMatrixColumn(n.matrixWorld,0).multiplyScalar(i*.1),o=s.clone().project(n),c=s.clone().add(a).project(n),l=this.canvas.clientWidth,h=this.canvas.clientHeight,u=(o.x*.5+.5)*l,f=(-o.y*.5+.5)*h,d=Math.min(l*.4,Math.max(24,Math.abs(c.x-o.x)*.5*l)),g=e.offsetWidth,b=e.offsetHeight,m=d+14,p=l-8-(u+m),x=u-m-8,v=p>=g||x<g&&p>=x;e.classList.toggle("right",v),e.classList.toggle("left",!v);let _=v?u+m:u-m-g,y=f-d*.25-b;_=Math.max(8,Math.min(l-g-8,_)),y=Math.max(8,Math.min(h-b-40,y)),e.style.transform=`translate(${Math.round(_)}px, ${Math.round(y)}px)`,e.style.transformOrigin=v?"bottom left":"bottom right"}updateTools(){const e=Zr[this.step].tool;for(const[t,n]of Object.entries(this.ui.tools))n.disabled=t!==e,n.classList.toggle("on",t===this.tool),n.classList.toggle("want",t===e&&this.tool!==t);this.canvas.style.cursor=this.tool?"none":"grab",this.updatePressureUI()}setProgress(e){const t=Math.round(Math.min(1,e)*100);this.ui.fill.style.width=t+"%",this.ui.pct.textContent=t+"%"}pick(e){if(!this.model)return null;const t=this.canvas.getBoundingClientRect();return this.ndc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ndc,this.stage.camera),this.ray.intersectObject(this.model.mesh,!1)[0]??null}radius(e,t){const n=this.stage.camera,i=t==="hose"?this.lastStats.rinse:t==="cloth"?this.lastStats.polish:this.lastStats.foam,s=t==="hose"?i>.6?1.5:1.15:t==="cloth"?i>.6?1.35:1:1.1,a=t==="hose"?yl.spot[this.pressure-1]:1;return gS[t]*2*n.position.distanceTo(e)*Math.tan(hi.degToRad(n.fov/2))*s*a}down(e){if(e.altKey&&location.search.includes("dev")&&this.active==="robot"&&this.robot){const s=this.pick(e);if(s){const a=this.robot.model.height,o=s.point,c=`[${(o.x/a).toFixed(2)}, ${(o.y/a).toFixed(2)}, ${(o.z/a).toFixed(2)}]`;console.info("[zone] at:",c),this.ui.toast.textContent=`at: ${c}`,this.ui.toast.classList.add("show"),this.toastUntil=this.time+4}return!0}const t=Zr[this.step].tool;if(!t)return!1;this.tool!==t&&(this.tool=t,this.updateTools()),this.painting=!0,this.say();const n=this.pick(e);if(this.placeCursor(n,e),!n)return this.lastHit=null,!0;const i=this.reachOf(n.point);return this.reachHint(i),this.lastHit=i?null:n.point.clone(),i||this.pending.push(n.point.clone()),!0}move(e){const t=this.pick(e);if(this.placeCursor(t,e),!this.painting||!t){this.lastHit=null;return}const n=t.point,i=this.reachOf(n);if(i){this.reachHint(i),this.lastHit=null;return}if(this.lastHit){const s=this.lastHit.distanceTo(n),a=this.radius(n,this.tool);this.moved+=s;const o=Math.min(15,Math.ceil(s/(a/3)));for(let c=1;c<=o;c++)this.pending.push(this.lastHit.clone().lerp(n,c/o))}else this.pending.push(n.clone());this.lastHit=n.clone()}up(){this.painting=!1,this.lastHit=null}hover(e){this.tool&&this.placeCursor(this.pick(e),e)}placeCursor(e,t){const n=this.tool,i=this.stage.camera.position;if(this.outOfReach=!1,e?.face){this.aimNormal.copy(e.face.normal).transformDirection(this.model.mesh.matrixWorld);const a=this.reachOf(e.point);a?(this.reachHint(a),this.outOfReach=!0,n==="hose"?(this.aimPoint=e.point.clone().lerp(i,.4),this.aimPoint.y=Math.max(.02,Math.min(this.aimPoint.y,e.point.y)-.9),this.aimNormal.set(0,1,0)):this.aimPoint=e.point.clone()):this.aimPoint=e.point.clone()}else if(t){const a=this.canvas.getBoundingClientRect();this.ndc.set((t.clientX-a.left)/a.width*2-1,-((t.clientY-a.top)/a.height)*2+1),this.ray.setFromCamera(this.ndc,this.stage.camera);const o=this.ray.ray.direction;if(n==="hose"){let c=12;const l=6.3,h=this.orbit.maxX+.4;o.y<-.001&&(c=Math.min(c,-i.y/o.y)),o.y>.001&&(c=Math.min(c,(l-i.y)/o.y)),Math.abs(o.x)>.001&&(c=Math.min(c,((o.x>0?h:-h)-i.x)/o.x)),this.aimPoint=i.clone().addScaledVector(o,c),this.aimNormal.copy(o).negate(),Math.abs(this.aimPoint.y)<.01&&this.aimNormal.set(0,1,0)}else{const c=Math.max(.8,i.distanceTo(this.subject?.target??this.orbit.target)*.75);this.aimPoint=i.clone().addScaledVector(o,c),this.aimNormal.copy(o).negate()}}else this.painting||(this.aimPoint=null);if(!e||!n||!e.face||n==="hose"||n==="cloth"||n==="sponge"){this.cursor.visible=!1;return}const s=this.aimNormal.clone();this.cursor.position.copy(e.point).addScaledVector(s,.01),this.cursor.lookAt(e.point.clone().add(s)),this.cursor.scale.setScalar(this.radius(e.point,n)),this.cursor.material.color.setHex(xS[n]),this.cursor.visible=!0}lastStats={foam:0,rinse:0,polish:0};update(e){this.time+=e;const t=this.time,n=this.uniforms;if(n.uTime.value=t,!this.subject||!this.model)return;if(this.placeSay(),n.uMask.value=this.mask.texture,this.applyKeys(),this.active==="robot"){this.lift.update(e,t),this.updateLiftUI();const p=this.lift.level;this.orbit.eyeY=this.lift.eye+(p>0&&!this.lift.moving?Math.sin(t*.9)*.006*p+Math.sin(t*2.3+1)*.002*p:0)}const i=this.active==="robot"&&(this.step==="rinse"||this.step==="polish"),s=this.mask;this.drips.update(e,i?40:0,(p,x)=>{const v=s.stateAt(p,x);return(v&5)===5&&!(v&2)}),t-this.reachT>1.2&&this.ui.reach.classList.contains("show")&&(this.ui.reach.classList.remove("show"),this.ui.lift.dataset.want="");const a=Zr[this.step].tool;if(this.painting&&this.tool&&this.tool===a&&(!this.pending.length&&this.lastHit&&this.pending.push(this.lastHit.clone()),this.pending.length)){const p=this.stage.camera.getWorldDirection(new A),x=this.radius(this.pending[0],this.tool),v=this.tool==="cloth"?this.moved*3.2:e*(this.tool==="sponge"?4.5:3.6*yl.rate[this.pressure-1]);this.mask.brush(this.pending,x,this.tool,v,p)}const o=this.moved;this.pending.length=0,this.moved=0;const c=this.tool==="sponge"&&this.step==="foam";this.sponge.ghost(this.outOfReach),this.cloth.ghost(this.outOfReach),this.sponge.update(e,t,c&&!!this.aimPoint,this.aimPoint,this.aimNormal,c&&this.painting&&!!this.lastHit,o);const l=this.tool==="cloth"&&this.step==="polish",h=l&&this.painting&&!!this.lastHit;if(this.cloth.update(e,t,this.model.mesh,l&&!!this.aimPoint,this.aimPoint,this.aimNormal,h,o),n.uBuffOn.value+=((h?1:0)-n.uBuffOn.value)*Math.min(1,e*8),n.uBuffPos.value.copy(this.cloth.position),this.step==="final"||this.step==="done")for(this.sparkleT+=e*(this.step==="final"?22:6);this.sparkleT>1;){this.sparkleT-=1;const p=this.randomVisiblePoint();p&&this.cloth.sparkle(p,.08+Math.random()*.12),Math.random()<.15&&gt.twinkle()}const u=this.tool==="hose"&&this.step==="rinse";this.hose.pressure=this.pressure,u&&this.updatePressureUI(this.aimPoint&&this.active==="robot"?this.reactions.wantAt(this.aimPoint):0),this.wishSayAt&&t>this.wishSayAt&&(this.wishSayAt=0,this.step==="rinse"&&this.def?.wishes&&(gt.say(this.def.id,"wish"),this.painting||(this.say(ui(this.def.wishes.text)),this.sayUntil=t+4))),this.hose.update(e,t,u,this.aimPoint,u&&this.painting,this.aimNormal),this.touchReactions(e,t);const f=this.active==="robot"&&(this.step==="rinse"||this.step==="polish");this.steam.update(e,u&&this.painting?this.aimPoint:null,f&&this.robot?{c:this.robot.target,r:this.robot.model.height*.45}:null);const d=Math.min(1.5,o/Math.max(e,.001)/1.2);if(gt.hose(u&&this.painting?1:0,!!this.lastHit,this.pressure),gt.scrub(c&&this.painting&&this.lastHit?Math.max(.15,d):0),gt.rub(h?Math.max(.1,d):0),gt.lift(this.active==="robot"&&this.lift.moving),this.auto){const p=t-this.auto.t0;this.step==="foam"?this.mask.spreadFoam(e*1.6):this.step==="rinse"?this.mask.dissolveFoam(e*1.6):this.mask.polishAll(e*1.6),p>1&&(this.auto=null,this.step==="foam"?this.setStep("trans"):this.step==="rinse"?this.setStep("polish"):this.setStep("final"))}if(this.step==="arrive"&&this.car){const p=t-this.stepT,x=this.car.model.root,v=.8,_=.5,y=3.6,w=.35,T=1.4,P=N=>Math.min(1,Math.max(0,N)),S=N=>(N=P(N),N*N*(3-2*N)),M=_+y;this.stage.bay.setFrontDoor(p<v?S(p/v):p<M+w?1:1-S((p-M-w)/.9));const C=P((p-_)/y),I=.42,L=Math.min(1,C<1-I?C/(1-I/2):(1-I+(I*I-(1-C)*(1-C))/(2*I))/(1-I/2)),O=cu.entranceZ;x.position.copy(this.carRest),x.position.z+=O*(1-L);const H=p>_&&C>1-I&&C<1?-.024*Math.min(1,(C-(1-I))/.08):0;this.pitchV+=((H-this.pitch)*90-this.pitchV*7)*Math.min(e,1/30),this.pitch+=this.pitchV*Math.min(e,1/30),x.rotation.x=this.pitch,x.position.y+=Math.sin(p*23)*.0025*(C<1?1:0),this.wheels.update(e,x,this.carRest),gt.engine(p<_?p/_:p<M?1-C*.6:Math.max(0,.4-(p-M)*.8));const $=2.35,Y=this.def?.orbit.yaw??.6;this.orbit.yaw=$+(Y-$)*S((p-M-w)/T),this.orbit.target.copy(this.car.target),this.orbit.target.z=Math.min(x.position.z,1.4),p>M+w+T&&(x.position.copy(this.carRest),x.rotation.x=this.pitch=this.pitchV=0,this.orbit.target.copy(this.car.target),this.stage.bay.setFrontDoor(0),this.wheels.hide(),this.setStep("foam"));return}if(this.step==="trans"){const p=t-this.stepT,x=this.car.model.root;if(this.active==="car"){this.orbit.yaw+=e*.45,this.orbit.dist+=(3.3-this.orbit.dist)*Math.min(1,e*1.5),this.orbit.pitch+=(.06-this.orbit.pitch)*Math.min(1,e*1.5);const v=p*p*.02;if(x.position.copy(this.carRest),x.position.x+=(Math.random()-.5)*v,x.position.z+=(Math.random()-.5)*v,x.position.y+=Math.abs(Math.sin(p*40))*v*.4,Math.random()<e*30&&this.sponge.burst(this.car.target,this.car.model.height*1.2,4),p>=1.3){x.position.copy(this.carRest),this.sponge.burst(this.car.target,this.car.model.height*1.5,60),gt.flash(),this.robot&&this.swapToRobot();const _=this.def?this.transformComic(this.def):null;if(_){this.robot&&this.robot.model.root.scale.setScalar(this.robotScale),this.setStep("comic"),_.then(()=>{this.ui.flash.style.opacity="0",this.setStep("rinse")});return}}}if(this.robot&&this.active==="robot"){const v=Math.min(1,(p-1.3)/1.3),_=1+2.70158*Math.pow(v-1,3)+1.70158*Math.pow(v-1,2);this.setRobotScale(.25+.75*_),v>.55&&!this.landed&&(this.landed=!0,this.orbit.shake(.05),gt.land());const y=1-Math.pow(1-Math.min(1,(p-1.3)/1.6),3);this.orbit.radius=2.3+1*y,this.orbit.look=.78-.4*y,this.orbit.yaw=.25-.7*(1-y)}this.ui.flash.style.opacity=String(p<1?Math.max(0,(p-.5)*.5):p<1.3?.25+(p-1)*2.5:Math.max(0,1-(p-1.3)*1.4)),p>2.9&&(x.position.copy(this.carRest),this.robot&&this.robot.model.root.scale.setScalar(this.robotScale),this.ui.flash.style.opacity="0",this.setStep("rinse"))}if(this.robot&&this.active==="robot"&&this.step!=="trans"&&this.setRobotScale(1,1+Math.sin(t*1.6)*.004),this.step==="final"){const p=t-this.stepT;n.uSweepOn.value=p<2.3?1:0,n.uSweep.value=-3+p%1.15/1.15*7,p>2.6&&(n.uSweepOn.value=0,this.setStep("done"))}if(this.checkT+=e,this.checkT<.15||this.auto||(this.checkT=0,this.step!=="foam"&&this.step!=="rinse"&&this.step!=="polish"))return;const g=this.mask.readStats();this.lastStats=g;const b=this.step==="foam"?g.foam:this.step==="rinse"?g.rinse:g.polish,m=mS[this.step];this.setProgress(b/m),n.uHint.value=b>=m*.5?1:0,b>=m&&!this.painting&&(n.uHint.value=0,this.auto={t0:t},gt.stepDone(),this.msgKey=this.step==="foam"?"auto.foam":this.step==="polish"?"auto.polish":"auto.rinse",this.ui.msg.textContent=rt(this.msgKey))}robotScale=1;robotRestY=0;setRobotScale(e,t=1){const n=this.robot.model.root,i=this.robotScale*e;n.scale.set(i,i*t,i),n.position.y=this.robotRestY*e*t-.004}carRest=new A;robotRest=new A;swapToRobot(){const e=this.car,t=this.robot;t&&(e.model.root.visible=!1,t.model.root.visible=!0,this.robotScale=t.model.root.scale.x||1,t.model.root.position.copy(this.robotRest),this.robotRestY=this.robotRest.y,this.active="robot",t.mask.reset(),t.mask.spreadFoam(1),t.head&&t.mask.clearSphere(t.head,t.model.height*.16),this.orbit.target.copy(t.target),this.orbit.mode="human",this.orbit.yaw=.25,this.orbit.radius=3.3,this.orbit.look=.38,this.lift.setLevel(0),this.orbit.eyeY=this.lift.eye,this.landed=!1,this.setBlob(t.model))}randomVisiblePoint(){const e=this.model.mesh,t=e.geometry,n=t.attributes.position,i=t.attributes.exterior,s=this.stage.camera.position,a=new A;for(let o=0;o<6;o++){const c=Math.random()*n.count|0;if(i&&i.getX(c)<.5)continue;a.fromBufferAttribute(n,c).applyMatrix4(e.matrixWorld),this.ray.set(s,a.clone().sub(s).normalize());const l=this.ray.intersectObject(e,!1)[0];if(l&&l.distance>s.distanceTo(a)-.03)return a.addScaledVector(l.face?l.face.normal.clone().transformDirection(e.matrixWorld):new A,.02)}return null}dispose(){this.car?.mask.dispose(),this.robot?.mask.dispose()}}function _S(r){const e=r.mesh,t=e.geometry.attributes.position;e.updateMatrixWorld(!0);const n=new dt().setFromObject(e),i=n.max.y-n.min.y,s=new A,a=[];for(let u=0;u<t.count;u++)s.fromBufferAttribute(t,u).applyMatrix4(e.matrixWorld),s.y>n.max.y-i*.25&&a.push(s.clone());if(!a.length)return n.getCenter(new A);const o=a.reduce((u,f)=>f.y>u.y?f:u),c=a.filter(u=>Math.hypot(u.x-o.x,u.z-o.z)<i*.18);c.sort((u,f)=>f.z-u.z);const l=c.slice(0,Math.max(1,Math.floor(c.length*.2))),h=l.reduce((u,f)=>u.add(f),new A).divideScalar(l.length);return h.y=Math.min(h.y,o.y-i*.08),h}const ci=1086,qi=1448,tc=1.5,yS=.5,MS=[[[0,0],[599,0],[500,603],[0,603]],[[590,0],[ci,0],[ci,603],[490,603]],[[0,600],[ci,600],[ci,qi],[0,qi]]],Ml=(r,e)=>r+Math.random()*(e-r),SS=r=>{const e=new Path2D;return r.forEach(([t,n],i)=>i?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e};function wS(){return MS.map((r,e)=>{const t=r.map(d=>d[0]),n=r.map(d=>d[1]),i=Math.min(...t),s=Math.max(...t),a=Math.min(...n),o=Math.max(...n),c=e===2?78:66,l=Math.ceil((s-i)/c),h=Math.ceil((o-a)/c),u=[];for(let d=0;d<=h;d++){u.push([]);for(let g=0;g<=l;g++){const b=g===0||g===l,m=d===0||d===h;u[d].push([i+(s-i)*g/l+(b?0:Ml(-c*.35,c*.35)),a+(o-a)*d/h+(m?0:Ml(-c*.35,c*.35))])}}const f=[];for(let d=0;d<h;d++)for(let g=0;g<l;g++)f.push({q:[u[d][g],u[d][g+1],u[d+1][g+1],u[d+1][g]],d:Ml(0,tc-.55)});return{path:SS(r),tiles:f,start:e*(tc+yS)}})}class TS{el;canvas;g;wrap;cont;hint;img=new Image;panels=[];t0=0;all=!1;on=!1;auto=!1;resolve=null;lastTap=0;constructor(e){this.el=e,this.wrap=e.querySelector(".cwrap"),this.canvas=e.querySelector("canvas"),this.canvas.width=ci,this.canvas.height=qi,this.g=this.canvas.getContext("2d"),this.cont=e.querySelector(".cont"),this.hint=e.querySelector(".skiphint"),addEventListener("resize",()=>this.fit()),this.cont.addEventListener("click",()=>this.close()),e.addEventListener("pointerup",t=>{if(t.target===this.cont)return;const n=performance.now();n-this.lastTap<350&&this.showAll(),this.lastTap=n}),e.addEventListener("dblclick",t=>{t.preventDefault(),this.showAll()})}fit(){const e=Math.min((innerWidth-8)/ci,(innerHeight-8)/qi);this.wrap.style.width=(ci*e|0)+"px",this.wrap.style.height=(qi*e|0)+"px"}play(e,t=!1){return new Promise(n=>{this.resolve=n,this.auto=t,this.all=!1,this.panels=wS(),this.cont.style.display="none",this.hint.style.display="",this.img=new Image,this.img.src=e,this.g.fillStyle="#000",this.g.fillRect(0,0,ci,qi),this.el.classList.add("show"),this.fit();const i=()=>{this.t0=performance.now()/1e3,this.on||(this.on=!0,requestAnimationFrame(s=>this.draw(s)))};this.img.complete?i():this.img.onload=i})}showAll(){this.on&&(this.all=!0)}finished(){this.hint.style.display="none",this.auto?this.close():this.cont.style.display="block"}close(){if(!this.resolve)return;this.on=!1,this.el.classList.remove("show");const e=this.resolve;this.resolve=null,e()}draw(e){if(!this.on)return;const t=this.g,n=this.all?99:e/1e3-this.t0;t.fillStyle="#000",t.fillRect(0,0,ci,qi),this.img.complete&&this.img.naturalWidth&&t.drawImage(this.img,0,0,ci,qi);for(const i of this.panels){const s=n-i.start;if(!(s>=tc+.05)){t.save(),t.clip(i.path);for(const a of i.tiles){const o=s<=a.d?1:Math.max(0,1-(s-a.d)/.55);o<=0||(t.globalAlpha=o,t.fillStyle="#000",t.beginPath(),a.q.forEach(([c,l],h)=>h?t.lineTo(c,l):t.moveTo(c,l)),t.closePath(),t.fill(),t.lineWidth=1.5,t.strokeStyle="#000",t.stroke())}t.restore()}}t.globalAlpha=1,n>=this.panels[2].start+tc&&this.cont.style.display!=="block"&&this.hint.style.display!=="none"&&this.finished(),requestAnimationFrame(i=>this.draw(i))}}class AS{constructor(e){this.el=e,e.querySelector("[data-act=again]").addEventListener("click",()=>{this.hide(),this.onAgain()}),e.querySelector("[data-act=next]").addEventListener("click",()=>{this.hide(),this.onNext()})}el;onAgain=()=>{};onNext=()=>{};show(e,t,n){this.onAgain=t,this.onNext=n;const i=this.el,s=i.querySelector(".girl2d");s.src=e.art,i.querySelector(".gloss").style.setProperty("--art",`url("${e.art}")`),i.querySelector(".name").textContent=e.name,i.querySelector(".line").textContent=e.line,i.querySelector(".stats").innerHTML=e.chips.map(a=>`<span class="chip">${a.label} <em>${a.value}</em></span>`).join(""),i.querySelector("[data-act=next]").textContent=e.next,i.querySelectorAll(".anim").forEach(a=>{a.style.animation="none",a.offsetWidth,a.style.animation=""}),this.fillParticles(),i.classList.add("show")}hide(){this.el.classList.remove("show")}fillParticles(){const e=this.el.querySelector(".hearts");e.innerHTML="";for(let t=0;t<12;t++){const n=document.createElement("b");n.textContent="♥",n.style.left=10+Math.random()*80+"%",n.style.animationDelay=(Math.random()*3).toFixed(2)+"s",n.style.fontSize=14+Math.random()*22+"px",e.appendChild(n)}}}class ES{constructor(e,t,n){this.el=e,this.cars=t,this.teaser=n,this.cards=e.querySelector(".cards"),e.querySelector(".gclose").addEventListener("click",()=>this.hide())}el;cars;teaser;cards;onPick=()=>{};show(e){this.render(e),this.el.classList.add("show")}hide(){this.el.classList.remove("show")}get open(){return this.el.classList.contains("show")}render(e=-1){const t=this.cars.map(n=>n.id);if(this.cards.replaceChildren(),this.cars.forEach((n,i)=>{const s=lS(n.id),a=uS(t,i),o=document.createElement("button");if(o.className="card"+(s?"":a?" mystery":" locked")+(i===e?" current":""),o.disabled=!a,n.art){const h=document.createElement("img");h.src=n.art,h.alt="",o.append(h)}if(a&&!s){const h=document.createElement("span");h.className="badge",h.textContent=rt("garage.new"),o.append(h)}const c=document.createElement("b");c.textContent=s?ui(n.name):rt("garage.secret");const l=document.createElement("small");l.textContent=s?`${rt("garage.best",{time:Vp(s.best)})} · ${rt("garage.washed",{n:s.count})}`:a?"":rt("garage.locked"),o.append(c,l),o.addEventListener("click",()=>{this.hide(),this.onPick(i)}),this.cards.append(o)}),this.teaser){const n=document.createElement("div");n.className="card teaser",n.innerHTML="<b></b><small></small>",n.querySelector("b").textContent=rt("garage.more"),n.querySelector("small").textContent=rt("garage.moreSub"),this.cards.append(n)}}}class CS{constructor(e){this.el=e,e.querySelectorAll(".seg").forEach(t=>{const n=t.dataset.set;t.querySelectorAll("button").forEach(i=>i.addEventListener("click",()=>{tn[n]=i.dataset.v,this.commit(n)}))}),e.querySelectorAll("input[type=range]").forEach(t=>{const n=t.dataset.set;t.addEventListener("input",()=>{tn[n]=Number(t.value),this.commit(n)})}),this.resetBtn=e.querySelector(".sreset"),this.resetBtn.addEventListener("click",()=>{if(performance.now()-this.sure>3e3){this.sure=performance.now(),this.resetBtn.classList.add("sure"),this.resetBtn.textContent=rt("set.resetSure");return}fS(),this.sure=0,this.resetBtn.classList.remove("sure"),this.resetBtn.textContent=rt("set.resetDone"),this.onReset()}),e.querySelector(".sclose").addEventListener("click",()=>this.hide()),e.addEventListener("click",t=>{t.target===e&&this.hide()})}el;onChange=()=>{};onReset=()=>{};resetBtn;sure=0;commit(e){cS(),this.sync(),this.onChange(e)}sync(){this.el.querySelectorAll(".seg").forEach(e=>{const t=tn[e.dataset.set];e.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.v===t))}),this.el.querySelectorAll("input[type=range]").forEach(e=>{e.value=String(tn[e.dataset.set])})}show(){this.sync(),this.sure=0,this.resetBtn.classList.remove("sure"),this.resetBtn.textContent=rt("set.reset"),this.el.classList.add("show")}hide(){this.el.classList.remove("show")}}const gu=document.getElementById("gl"),Dh=document.getElementById("stage"),xu=document.getElementById("msg"),bu=document.getElementById("stats");let Gp="";const Un=new Hy(gu);Un.applyQuality(tn.quality);Hp(tn.lang);const Cr=new Vy(Un.camera);Cr.maxX=cu.halfWidth-.6;const ft=r=>document.getElementById(r),Sl=r=>document.querySelector(`.tool[data-tool=${r}]`),bn=new vS(Un,Cr,gu,{msg:xu,fill:ft("fill"),pct:ft("pct"),say:ft("say"),flash:ft("flash"),done:ft("done"),tools:{sponge:Sl("sponge"),hose:Sl("hose"),cloth:Sl("cloth")},lift:ft("lift"),reach:ft("reach"),toast:ft("toast"),pressure:ft("pressure"),wish:ft("wish")});Gy(gu,Cr,bn);document.querySelector("header .step").addEventListener("click",r=>{r.detail===3&&bn.skipStep()});const Pa=AM.filter(r=>!En.demo||r.demo),vu=new TS(ft("comic")),RS=new AS(ft("pack")),gs=En.load("comics")??{},Wp=r=>{gs[r]=!0,En.save("comics",gs)},Lh=()=>vs===Pa.length-1,ya=new ES(ft("garage"),Pa,En.demo);ya.onPick=r=>{r!==vs&&Ia(r).catch(console.error)};const _u=new CS(ft("settings"));_u.onChange=r=>{r==="lang"&&Hp(tn.lang),r==="quality"&&Un.applyQuality(tn.quality),(r==="music"||r==="sfx"||r==="voice")&&gt.applyVolumes()};_u.onReset=()=>{for(const r of Object.keys(gs))delete gs[r];Ia(0).catch(console.error)};addEventListener("pointerdown",()=>gt.unlock(),!0);addEventListener("keydown",()=>gt.unlock(),!0);ft("garageBtn").addEventListener("click",()=>ya.show(vs));ft("settingsBtn").addEventListener("click",()=>_u.show());J1(()=>{bn.relocalize(),ya.open&&ya.render(vs)});async function PS(){await vu.play("assets/comics/comic3.webp",!0);const r=document.querySelector("#comic .cwrap");ft("comic").classList.add("show"),r.classList.remove("shake"),r.offsetWidth,r.classList.add("shake");const e=ft("flashAll");await new Promise(t=>setTimeout(t,650)),e.style.transition="none",e.style.opacity="1",await new Promise(t=>setTimeout(t,350)),ft("comic").classList.remove("show"),r.classList.remove("shake"),ft("final").querySelector("img").setAttribute("src","assets/comics/final.webp"),ft("final").classList.add("show"),e.style.transition="opacity .9s",e.style.opacity="0"}function qp(){for(const r of["final","pack","comic"])ft(r).classList.remove("show");En.save("comics",{});for(const r of Object.keys(gs))delete gs[r];ft("title").classList.add("show"),Ia(0).catch(console.error)}ft("restartAll").addEventListener("click",qp);ft("restartRun").addEventListener("click",qp);bn.onNext=()=>Lh()?PS():ya.show(vs+1);bn.transformComic=r=>!r.comic||gs["t_"+r.id]?null:(Wp("t_"+r.id),vu.play(r.comic));bn.finished=(r,e)=>(hS(r.id,e.seconds),ft("done").querySelector("[data-act=next]").textContent=rt(Lh()?"btn.continue":"btn.pick"),r.art?(setTimeout(()=>RS.show({art:r.art,name:ui(r.name).toUpperCase(),line:ui(r.lines.finish)||rt("pack.happy",{name:ui(r.name)}),chips:[{label:rt("pack.clean"),value:"100%"},{label:rt("pack.time"),value:Vp(e.seconds)},{label:rt("pack.like"),value:`+${e.hearts} ♥`},...e.wishesTotal?[{label:rt("pack.wishes"),value:`${e.wishes}/${e.wishesTotal}`}]:[],...e.secretsTotal?[{label:rt("pack.secrets"),value:`${e.secrets}/${e.secretsTotal}`}]:[]],next:rt(Lh()?"btn.continue":"btn.pick")},()=>bn.restart(),()=>bn.onNext()),900),!0):!1);ft("start").addEventListener("click",async()=>{ft("title").classList.remove("show"),Wp("intro"),await vu.play("assets/comics/comic1.webp"),bn.loaded&&bn.restart(!0)});const Xp=()=>Un.resize(Dh.clientWidth,Dh.clientHeight);new ResizeObserver(Xp).observe(Dh);Xp();let wl=[],vs=0;function IS(r){Un.scene.remove(r),r.traverse(e=>{const t=e;if(t.isMesh){t.geometry.dispose();for(const n of[].concat(t.material)){for(const i of Object.values(n))i instanceof kt&&i.dispose();n.dispose()}}})}async function Ia(r){const e=Pa[r];xu.textContent=rt("load.car");const t=performance.now(),[n,i]=await Promise.all([cd(e.car,e.length,e.rotY),e.robot?cd(e.robot.url,e.robot.height,e.robot.rotY,"height"):Promise.resolve(void 0)]);Un.useSubjectEnv(n.root),i&&Un.useSubjectEnv(i.root,1.3),wl.forEach(IS),wl=i?[n.root,i.root]:[n.root],vs=r;for(const o of wl)Un.scene.add(o);Cr.reset(e.orbit);const s=n.mesh.geometry,a=(s.index?s.index.count:s.attributes.position.count)/3;bn.setCar(n,e,i),Gp=`model ${a.toLocaleString()} tris${i?" + robot":""} · loaded ${Math.round(performance.now()-t)} ms · ${En.kind}${En.demo?" demo":""}`}new URLSearchParams(location.search).has("dev")&&addEventListener("keydown",r=>{r.repeat||!["n","N","т","Т"].includes(r.key)||Ia((vs+1)%Pa.length).catch(console.error)});bu.classList.toggle("show",location.search.includes("dev"));document.querySelector("header h1").addEventListener("dblclick",()=>bu.classList.toggle("show"));let Tl=0,No=0;const DS=new Cp;function jp(){const r=Math.min(.05,DS.getDelta());if(bn.update(r),Cr.update(r),bn.lateUpdate(),Un.render(r),Tl++,No+=r,No>.5){const e=Un.renderer.info.render;bu.textContent=`${Math.round(Tl/No)} fps · ${e.triangles.toLocaleString()} tris · ${e.calls} calls
${Gp}`,Tl=0,No=0}requestAnimationFrame(jp)}requestAnimationFrame(jp);const LS=location.search.includes("dev")?new URLSearchParams(location.search).get("car"):null,US=Math.max(0,Pa.findIndex(r=>r.id===LS));Ia(US).catch(r=>{xu.textContent=rt("load.fail"),console.error(r)});new URLSearchParams(location.search).has("dev")&&Object.assign(window,{game:bn,orbit:Cr,stage:Un,__half:p0.fromHalfFloat});
