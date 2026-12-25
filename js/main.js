(()=>{var td=0,Qc=1,ed=2;var es=1,nd=2,Ks=3,Di=0,tn=1,Nn=2,ns=0,Js=1,is=2,th=3,eh=4,id=5;var ss=100,sd=101,rd=102,ad=103,od=104,ld=200,cd=201,hd=202,ud=203,nh=204,ih=205,dd=206,fd=207,pd=208,md=209,gd=210,_d=211,xd=212,vd=213,yd=214,_o=0,xo=1,vo=2,Is=3,yo=4,Mo=5,So=6,bo=7,el=0,Md=1,Sd=2,ri=0,sh=1,rh=2,ah=3,oh=4,lh=5,ch=6,Jr=7;var hh=300,yi=301,Fi=302,Qr=303,ta=304,wo=1e3,Jn=1001,Eo=1002,Ue=1003,nl=1004;var uh=1005;var fn=1006,bd=1007;var rs=1008;var gn=1009,dh=1010,fh=1011,Qs=1012,il=1013,Hn=1014,pn=1015,Wn=1016,sl=1017,rl=1018,as=1020,ph=35902,mh=35899,gh=1021,_h=1022,Xn=1023,ti=1026,ai=1027,al=1028,ol=1029,Oi=1030,ll=1031;var cl=1033,ea=33776,na=33777,ia=33778,sa=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37488,xl=37489,ra=37490,vl=37491,yl=37808,Ml=37809,Sl=37810,bl=37811,wl=37812,El=37813,Tl=37814,Al=37815,Rl=37816,Cl=37817,Il=37818,Pl=37819,Ll=37820,Nl=37821,Ul=36492,Dl=36494,Fl=36495,Ol=36283,Bl=36284,aa=36285,kl=36286;var Mr=2300,To=2301,po=2302,Gc=2303,Hc=2400,Wc=2401,Xc=2402;var wd=3200;var oa=0,Ed=1,Mi="",je="srgb",Sr="srgb-linear",br="linear",ge="srgb";var mo=7680;var Td=519,Ad=512,Rd=513,Cd=514,xh=515,Id=516,Pd=517,vh=518,yh=519,Ld=35044;var Mh="300 es",In=2e3,Ps=2001;function up(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var dp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dp.Float16Array=Float16Array);function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){let i=wr("canvas");return i.style.display="block",i}var fu={},Ls=null;function Sh(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function Ud(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Ud(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Ud(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in fu||(fu[t]=!0,Yt(...i))}function Dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fd={[_o]:_o,[vo]:So,[yo]:yo,[Is]:Mo,[xo]:xo,[So]:vo,[bo]:bo,[Mo]:Is},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,Ao=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function pp(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var pt=Ch,ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var D=Ih,pc=new D,pu=new ni,Ph=class Ph{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],E=s[4],M=s[7],R=s[2],b=s[5],_=s[8];return r[0]=a*v+o*x+l*R,r[3]=a*g+o*E+l*b,r[6]=a*m+o*M+l*_,r[1]=c*v+h*x+d*R,r[4]=c*g+h*E+d*b,r[7]=c*m+h*M+d*_,r[2]=u*v+f*x+p*R,r[5]=u*g+f*E+p*b,r[8]=u*m+f*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var Kt=Ph,mc=new Kt,mu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:br,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var he=_p();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=wr("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xp=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var vp=0,_c=new D,Ke=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=fn,a=rs,o=Xn,l=gn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=tr(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=hh;Ke.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,R=(m+1)/2,b=(h+u)/4,_=(d+v)/4,y=(p+g)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var we=Lh,Co=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tl=class tl{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,v,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yp,t,Mp)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ti.crossVectors(n,_n),Ti.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ti.crossVectors(n,_n)),Ti.normalize(),Na.crossVectors(_n,Ti),s[0]=Ti.x,s[4]=Na.x,s[8]=_n.x,s[1]=Ti.y,s[5]=Na.y,s[9]=_n.y,s[2]=Ti.z,s[6]=Na.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],E=n[7],M=n[11],R=n[15],b=s[0],_=s[4],y=s[8],C=s[12],T=s[1],I=s[5],N=s[9],L=s[13],B=s[2],z=s[6],k=s[10],P=s[14],q=s[3],W=s[7],Z=s[11],ut=s[15];return r[0]=a*b+o*T+l*B+c*q,r[4]=a*_+o*I+l*z+c*W,r[8]=a*y+o*N+l*k+c*Z,r[12]=a*C+o*L+l*P+c*ut,r[1]=h*b+d*T+u*B+f*q,r[5]=h*_+d*I+u*z+f*W,r[9]=h*y+d*N+u*k+f*Z,r[13]=h*C+d*L+u*P+f*ut,r[2]=p*b+v*T+g*B+m*q,r[6]=p*_+v*I+g*z+m*W,r[10]=p*y+v*N+g*k+m*Z,r[14]=p*C+v*L+g*P+m*ut,r[3]=x*b+E*T+M*B+R*q,r[7]=x*_+E*I+M*z+R*W,r[11]=x*y+E*N+M*k+R*Z,r[15]=x*C+E*L+M*P+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*f-c*u,E=o*f-c*d,M=o*u-l*d,R=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return e*(v*x-g*E+m*M)-n*(p*x-g*R+m*b)+s*(p*E-v*R+m*_)-r*(p*M-v*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-n*a,E=e*l-s*a,M=e*c-r*a,R=n*l-s*o,b=n*c-r*o,_=s*c-r*l,y=h*v-d*p,C=h*g-u*p,T=h*m-f*p,I=d*g-u*v,N=d*m-f*v,L=u*m-f*g,B=x*L-E*N+M*I+R*T-b*C+_*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*L-l*N+c*I)*z,t[1]=(s*N-n*L-r*I)*z,t[2]=(v*_-g*b+m*R)*z,t[3]=(u*b-d*_-f*R)*z,t[4]=(l*T-a*L-c*C)*z,t[5]=(e*L-s*T+r*C)*z,t[6]=(g*M-p*_-m*E)*z,t[7]=(h*_-u*M+f*E)*z,t[8]=(a*N-o*T+c*y)*z,t[9]=(n*T-e*N-r*y)*z,t[10]=(p*b-v*M+m*x)*z,t[11]=(d*M-h*b-f*x)*z,t[12]=(o*C-a*I-l*y)*z,t[13]=(e*I-n*C+s*y)*z,t[14]=(v*E-p*R-g*x)*z,t[15]=(h*R-d*E+u*x)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,g=a*d,m=o*d,x=l*c,E=l*h,M=l*d,R=n.x,b=n.y,_=n.z;return s[0]=(1-(v+m))*R,s[1]=(f+M)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(u+m))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(p+E)*_,s[9]=(g-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,d=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===In)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ps)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===In)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ps)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tl.prototype.isMatrix4=!0;var de=tl,ps=new D,On=new de,yp=new D(0,0,0),Mp=new D(1,1,1),Ti=new D,Na=new D,_n=new D,_u=new de,xu=new ni,ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,vu=new D,ms=new ni,di=new de,Ua=new D,ur=new D,bp=new D,wp=new ni,yu=new D(1,0,0),Mu=new D(0,1,0),Su=new D(0,0,1),bu={type:"added"},Ep={type:"removed"},gs={type:"childadded",child:null},xc={type:"childremoved",child:null},vc=!0,yc=!0,Je=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new ii,n=new ni,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=vc,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ur,Ua,this.up):di.lookAt(Ua,ur,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(di),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),gs.child=t,this.dispatchEvent(gs),gs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep),xc.child=t,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=t}};Je.DEFAULT_UP=new D(0,1,0);var Fe=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function Mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=pp(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mc(a,r,t+1/3),this.g=Mc(a,r,t),this.b=Mc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return he.workingToColorSpace(on.copy(this),t),Math.round(Qt(on.r*255,0,255))*65536+Math.round(Qt(on.g*255,0,255))*256+Math.round(Qt(on.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=je){he.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Hi),Bn.s===0&&(Bn.h=Hi.h),Hi.s===0&&(Hi.h=Bn.h);let n=fc(Bn.h,Hi.h,e),s=fc(Bn.s,Hi.s,e),r=fc(Bn.l,Hi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Vt;Vt.NAMES=Od;var Tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new D,fi=new D,Sc=new D,pi=new D,_s=new D,xs=new D,wu=new D,bc=new D,wc=new D,Ec=new D,Tc=new we,Ac=new we,Rc=new we,Ii=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),fi.subVectors(n,e),Sc.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(fi),l=kn.dot(Sc),c=fi.dot(fi),h=fi.dot(Sc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),fi.subVectors(t,e),kn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),xs.subVectors(r,n),bc.subVectors(t,n);let l=_s.dot(bc),c=xs.dot(bc);if(l<=0&&c<=0)return e.copy(n);wc.subVectors(t,s);let h=_s.dot(wc),d=xs.dot(wc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_s,a);Ec.subVectors(t,r);let f=_s.dot(Ec),p=xs.dot(Ec);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(xs,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return wu.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(wu,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(_s,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),Fa.subVectors(this.max,dr),vs.subVectors(t.a,dr),ys.subVectors(t.b,dr),Ms.subVectors(t.c,dr),!Cc(Ap,vs,ys,Ms,Fa)))return!1;Ai.subVectors(ys,vs),Ri.subVectors(Ms,ys),Wi.subVectors(vs,Ms);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return Cc(e,vs,ys,Ms,Fa)?(Oa.crossVectors(Ai,Ri),e=[Oa.x,Oa.y,Oa.z],Cc(e,vs,ys,Ms,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new D,new D,new D,new D,new D,new D,new D,new D],zn=new D,Da=new Pn,vs=new D,ys=new D,Ms=new D,Ai=new D,Ri=new D,Wi=new D,dr=new D,Fa=new D,Oa=new D,Xi=new D,Ap=[1,0,0,0,1,0,0,0,1];function Cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new D,Ba=new pt,Rp=0,yn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ld,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var Os=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bs=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=new Pn,fr=new D,Ic=new D,xi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Ic)),this.expandByPoint(fr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ip=0,Cn=new de,Pc=new Je,Ss=new D,xn=new Pn,pr=new Pn,jn=new D,ka=new D,za=new D,ze=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(up(t)?Bs:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,xn.min),za.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(ka.addVectors(xn.min,pr.min),za.addVectors(xn.max,pr.max),xn.expandByPoint(ka),xn.expandByPoint(za)):(xn.expandByPoint(pr.min),xn.expandByPoint(pr.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jn.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),jn.add(Ss)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let h=new D,d=new D,u=new D,f=new pt,p=new pt,v=new pt,g=new D,m=new D;function x(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(N),o[C].add(g),o[T].add(g),o[I].add(g),l[C].add(m),l[T].add(m),l[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,T=E.length;C<T;++C){let I=E[C],N=I.start,L=I.count;for(let B=N,z=Math.min(t.count,N+L);B<z;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new D,R=new D,b=new D,_=new D;function y(C){b.fromBufferAttribute(s,C),_.copy(b);let T=o[C];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,T);let N=R.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new yn(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new D,Pp=new D,Lp=new Kt,vn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lc.subVectors(n,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Np=0,si=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Js,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new D,Nc=new D,Va=new D,Ga=new D,ks=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Va),o=Ga.dot(this.direction),l=-Ga.dot(Va),c=Ga.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(Va,u),f}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,E=n.z-a.z,M=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,y,C,T,I,N,L,B,z,k,P,q;if(M>=R&&M>=b?(C=l,N=d,z=p,q=m,l>=0?(_=c,y=h,T=u,I=f,L=v,B=g,k=x,P=E):(_=h,y=c,T=f,I=u,L=g,B=v,k=E,P=x)):R>=b?(C=c,N=u,z=v,q=x,c>=0?(_=h,y=l,T=f,I=d,L=g,B=p,k=E,P=m):(_=l,y=h,T=d,I=f,L=p,B=g,k=m,P=E)):(C=h,N=f,z=g,q=E,h>=0?(_=l,y=c,T=d,I=u,L=p,B=v,k=m,P=x):(_=c,y=l,T=u,I=d,L=v,B=p,k=x,P=m)),C===0)return null;let W=_/C,Z=y/C,ut=1/C,Et=T-W*N,rt=I-Z*N,j=L-W*z,gt=B-Z*z,Pt=k-W*q,zt=P-Z*q,Mt=Pt*gt-zt*j,Tt=Et*zt-rt*Pt,Me=j*rt-gt*Et;if(s){if(Mt<0||Tt<0||Me<0)return null}else if((Mt<0||Tt<0||Me<0)&&(Mt>0||Tt>0||Me>0))return null;let Wt=Mt+Tt+Me;if(Wt===0)return null;let Jt=ut*(Mt*N+Tt*z+Me*q);return(Wt>0?Jt<0:Jt>0)?null:this.at(Jt/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eu=new de,qi=new ks,Ha=new xi,Tu=new D,Wa=new D,Xa=new D,qa=new D,Au=new D,Ru=new D,Cu=new D,Ya=new pt,$a=new pt,Za=new pt,Uc=new we,ja=new we,Iu=new D,Ka=new D,te=class extends Je{constructor(t=new ze,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Uc.fromBufferAttribute(a[c],e),o?ja.addScaledVector(Uc,d):ja.addScaledVector(Uc.sub(n),d))}n.add(ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Ha.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Ha,Tu)===null||qi.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,R=E;M<R;M+=3){let b=o.getX(M),_=o.getX(M+1),y=o.getX(M+2);s=Ja(this,m,t,n,c,h,d,b,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=Ja(this,a,t,n,c,h,d,x,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,R=E;M<R;M+=3){let b=M,_=M+1,y=M+2;s=Ja(this,m,t,n,c,h,d,b,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=g,E=g+1,M=g+2;s=Ja(this,a,t,n,c,h,d,x,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Up(i,t,e,n,s,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function Ja(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wa),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",c,qa);let h=Up(i,t,e,n,Wa,Xa,qa,Iu);if(h){let d=new D;Ii.getBarycoord(Iu,Wa,Xa,qa,d),s&&(i.getVertexAttribute("uv",o,Ya),i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",c,Za),h.uv=new pt().addScaledVector(Ya,d.x).addScaledVector($a,d.y).addScaledVector(Za,d.z)),r&&(i.getVertexAttribute("uv1",o,Ya),i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",c,Za),h.uv1=new pt().addScaledVector(Ya,d.x).addScaledVector($a,d.y).addScaledVector(Za,d.z)),a&&(i.getVertexAttribute("normal",o,Au),i.getVertexAttribute("normal",l,Ru),i.getVertexAttribute("normal",c,Cu),h.normal=new D().addScaledVector(Au,d.x).addScaledVector(Ru,d.y).addScaledVector(Cu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Ii.getNormal(Wa,Xa,qa,u.normal),h.face=u,h.barycoord=d}return h}var Ar=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new de,Pu=new de,Qa=[],Lu=new Pn,Dp=new de,mr=new te,gr=new xi,bn=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),Lu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),gr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Pu.multiplyMatrices(n,bs),mr.matrixWorld=Pu,mr.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,al,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yi=new xi,Fp=new pt(.5,.5),to=new D,Pi=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-x).normalize(),s[1].setComponents(c+a,f+h,m+p,R+x).normalize(),s[2].setComponents(c+o,f+d,m+v,R+E).normalize(),s[3].setComponents(c-o,f-d,m-v,R-E).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,m-g,R-M).normalize();else if(s[4].setComponents(c-l,f-u,m-g,R-M).normalize(),e===In)s[5].setComponents(c+l,f+u,m+g,R+M).normalize();else if(e===Ps)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Fp.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new de,Po=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zi=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lo=new D,No=new D,Uu=new de,_r=new ks,eo=new xi,Dc=new D,Du=new D,Uo=class extends Je{constructor(t=new ze,e=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lo.fromBufferAttribute(e,s-1),No.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lo.distanceTo(No);t.setAttribute("lineDistance",new ue(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;Uu.copy(s).invert(),_r.copy(t.ray).applyMatrix4(Uu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),x=h.getX(v+1),E=no(this,t,_r,l,m,x,v);E&&e.push(E)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=no(this,t,_r,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=no(this,t,_r,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=no(this,t,_r,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function no(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Lo.fromBufferAttribute(o,s),No.fromBufferAttribute(o,r),e.distanceSqToSegment(Lo,No,Dc,Du)>n)return;Dc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dc);if(!(c<t.near||c>t.far))return{distance:c,point:Du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fu=new D,Ou=new D,Vs=class extends Uo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fu.fromBufferAttribute(e,s),Ou.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fu.distanceTo(Ou);t.setAttribute("lineDistance",new ue(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rr=class extends Ke{constructor(t=[],e=yi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Ke{constructor(t,e,n=Hn,s,r,a,o=Ue,l=Ue,c,h=ti,d=1){if(h!==ti&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends vi{constructor(t,e=Hn,n=yi,s,r,a=Ue,o=Ue,l,c=ti){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function p(v,g,m,x,E,M,R,b,_,y,C){let T=M/_,I=R/y,N=M/2,L=R/2,B=b/2,z=_+1,k=y+1,P=0,q=0,W=new D;for(let Z=0;Z<k;Z++){let ut=Z*I-L;for(let Et=0;Et<z;Et++){let rt=Et*T-N;W[v]=rt*x,W[g]=ut*E,W[m]=B,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),d.push(Et/_),d.push(1-Z/y),P+=1}}for(let Z=0;Z<y;Z++)for(let ut=0;ut<_;ut++){let Et=u+ut+z*Z,rt=u+ut+z*(Z+1),j=u+(ut+1)+z*(Z+1),gt=u+(ut+1)+z*Z;l.push(Et,rt,gt),l.push(rt,j,gt),q+=6}o.addGroup(f,q,C),f+=q,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vn=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=n/2,m=0;x(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function x(){let M=new D,R=new D,b=0,_=(e-t)/n;for(let y=0;y<=r;y++){let C=[],T=y/r,I=T*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,B=L*l+o,z=Math.sin(B),k=Math.cos(B);R.x=I*z,R.y=-T*n+g,R.z=I*k,d.push(R.x,R.y,R.z),M.set(z,_,k).normalize(),u.push(M.x,M.y,M.z),f.push(L,1-T),C.push(p++)}v.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let T=v[C][y],I=v[C+1][y],N=v[C+1][y+1],L=v[C][y+1];(t>0||C!==0)&&(h.push(T,I,L),b+=3),(e>0||C!==r-1)&&(h.push(I,N,L),b+=3)}c.addGroup(m,b,0),m+=b}function E(M){let R=p,b=new pt,_=new D,y=0,C=M===!0?t:e,T=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*T,0),u.push(0,T,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let B=N/s*l+o,z=Math.cos(B),k=Math.sin(B);_.x=C*k,_.y=g*T,_.z=C*z,d.push(_.x,_.y,_.z),u.push(0,T,0),b.x=z*.5+.5,b.y=k*.5*T+.5,f.push(b.x,b.y),p++}for(let N=0;N<s;N++){let L=R+N,B=I+N;M===!0?h.push(B,B+1,L):h.push(B+1,B,L),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gs=class i extends Vn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new D,M=new D,R=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],E),f(e[b+1],M),f(e[b+2],R),l(E,M,R,x)}function l(x,E,M,R){let b=R+1,_=[];for(let y=0;y<=b;y++){_[y]=[];let C=x.clone().lerp(M,y/b),T=E.clone().lerp(M,y/b),I=b-y;for(let N=0;N<=I;N++)N===0&&y===b?_[y][N]=C:_[y][N]=C.clone().lerp(T,N/I)}for(let y=0;y<b;y++)for(let C=0;C<2*(b-y)-1;C++){let T=Math.floor(C/2);C%2===0?(u(_[y][T+1]),u(_[y+1][T]),u(_[y][T])):(u(_[y][T+1]),u(_[y+1][T+1]),u(_[y+1][T]))}}function c(x){let E=new D;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(x),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let x=new D;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let M=g(x)/2/Math.PI+.5,R=m(x)/Math.PI+.5;a.push(M,1-R)}p(),d()}function d(){for(let x=0;x<a.length;x+=6){let E=a[x+0],M=a[x+2],R=a[x+4],b=Math.max(E,M,R),_=Math.min(E,M,R);b>.9&&_<.1&&(E<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,E){let M=x*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function p(){let x=new D,E=new D,M=new D,R=new D,b=new pt,_=new pt,y=new pt;for(let C=0,T=0;C<r.length;C+=9,T+=6){x.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),R.copy(x).add(E).add(M).divideScalar(3);let I=g(R);v(b,T+0,x,I),v(_,T+2,E,I),v(y,T+4,M,I)}}function v(x,E,M,R){R<0&&x.x===1&&(a[E]=x.x-1),M.x===0&&M.z===0&&(a[E]=R/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var io=new D,so=new D,Fc=new D,ro=new Ii,Hs=class extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(go*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=ro;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ro.getNormal(Fc),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let E=(x+1)%3,M=d[x],R=d[E],b=ro[h[x]],_=ro[h[E]],y=`${M}_${R}`,C=`${R}_${M}`,T=u.get(C);T?(Fc.dot(T.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(_.x,_.y,_.z)),u.set(C,null)):u.has(y)||u.set(y,{index0:c[x],index1:c[E],normal:Fc.clone()})}}for(let p of u.values())if(p){let{index0:v,index1:g}=p;io.fromBufferAttribute(o,v),so.fromBufferAttribute(o,g),f.push(io.x,io.y,io.z),f.push(so.x,so.y,so.z)}this.setAttribute("position",new ue(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new de;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends Ws{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bu=new D,ku=new D,Oc=new wh,Bc=new wh,kc=new wh,ji=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ku.subVectors(s[0],s[1]).add(s[0]),c=ku);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Oc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),Bc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),kc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Bc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),kc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Op(i,t){let e=1-i;return e*e*t}function Bp(i,t){return 2*(1-i)*i*t}function kp(i,t){return i*i*t}function vr(i,t,e,n){return Op(i,t)+Bp(i,e)+kp(i,n)}function zp(i,t){let e=1-i;return e*e*e*t}function Vp(i,t){let e=1-i;return 3*e*e*i*t}function Gp(i,t){return 3*(1-i)*i*i*t}function Hp(i,t){return i*i*i*t}function yr(i,t,e,n,s){return zp(i,t)+Vp(i,e)+Gp(i,n)+Hp(i,s)}var Nr=class extends wn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends wn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends wn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends wn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ki=class extends wn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y),vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(zu(o,l.x,c.x,h.x,d.x),zu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:ji,CubicBezierCurve:Nr,CubicBezierCurve3:Fo,EllipseCurve:Ws,LineCurve:Ur,LineCurve3:Xs,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Ki,SplineCurve:Fr}),Bo=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Or=class extends Bo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ur(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Nr(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ws(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ji=class extends Or{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Or().fromJSON(s))}return this}};function Wp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Zp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Br(r,a,e,o,l,c,0),a}function Bd(i,t,e,n,s){let r;if(s===am(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vu(a/n|0,i[a],i[a+1],r);return r&&qs(r,r.next)&&(zr(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qp(i,n,s,r):Xp(i)){t.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Yp(Qi(i),t),Br(i,t,e,n,s,r,2)):a===2&&$p(i,t,e,n,s,r):Br(Qi(i),t,e,n,s,r,1);break}}}function Xp(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&xr(s,o,r,l,a,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),m=qc(f,p,t,e,n),x=qc(v,g,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=m&&M&&M.z<=x;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&xr(o,h,l,d,c,u,E.x,E.y)&&Ne(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&xr(o,h,l,d,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=v&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&xr(o,h,l,d,c,u,E.x,E.y)&&Ne(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&xr(o,h,l,d,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qs(n,s)&&zd(n,e,e.next,s)&&kr(n,s)&&kr(s,n)&&(t.push(n.i,e.i,s.i),zr(e),zr(e.next),e=i=s),e=e.next}while(e!==i);return Qi(e)}function $p(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&im(a,o)){let l=Vd(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Br(a,t,e,n,s,r,0),Br(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Bd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(nm(c))}s.sort(jp);for(let r=0;r<s.length;r++)e=Kp(s[r],e);return e}function jp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Kp(i,t){let e=Jp(i,t);if(!e)return t;let n=Vd(e,i);return Qi(n,n.next),Qi(e,e.next)}function Jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(qs(i,e))return e;do{if(qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);kr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Qp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Qp(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function tm(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,em(s)}function em(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&kd(i,t,e,n,s,r,a,o)}function im(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sm(i,t)&&(kr(i,t)&&kr(t,i)&&rm(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||qs(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qs(i,t){return i.x===t.x&&i.y===t.y}function zd(i,t,e,n){let s=oo(Ne(i,t,e)),r=oo(Ne(i,t,n)),a=oo(Ne(e,n,i)),o=oo(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&ao(i,e,t)||r===0&&ao(i,n,t)||a===0&&ao(e,i,n)||o===0&&ao(e,t,n))}function ao(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function kr(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function rm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vd(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $c=class{static triangulate(t,e,n=2){return Wp(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gu(t),Hu(n,t);let a=t.length;e.forEach(Gu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hu(n,e[l]);let o=$c.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ys=class i extends ze{constructor(t=new Ji([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:om,E,M=!1,R,b,_,y;if(m){E=m.getSpacedPoints(h),M=!0,u=!1;let et=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,et),b=new D,_=new D,y=new D}u||(g=0,f=0,p=0,v=0);let C=o.extractPoints(c),T=C.shape,I=C.holes;!$i.isClockWise(T)&&(T=T.reverse());for(let et=0,_t=I.length;et<_t;et++){let dt=I[et];$i.isClockWise(dt)&&(I[et]=dt.reverse())}function L(et){let dt=10000000000000001e-36,It=et[0];for(let yt=1;yt<=et.length;yt++){let jt=yt%et.length,Bt=et[jt],Xt=Bt.x-It.x,Nt=Bt.y-It.y,ee=Xt*Xt+Nt*Nt,F=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),pe=dt*F*F;if(ee<=pe){et.splice(jt,1),yt--;continue}It=Bt}}L(T),I.forEach(L);let B=I.length,z=T;for(let et=0;et<B;et++){let _t=I[et];T=T.concat(_t)}function k(et,_t,dt){return _t||qt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(_t,dt)}let P=T.length;function q(et,_t,dt){let It,yt,jt,Bt=et.x-_t.x,Xt=et.y-_t.y,Nt=dt.x-et.x,ee=dt.y-et.y,F=Bt*Bt+Xt*Xt,pe=Bt*ee-Xt*Nt;if(Math.abs(pe)>Number.EPSILON){let ne=Math.sqrt(F),_e=Math.sqrt(Nt*Nt+ee*ee),at=_t.x-Xt/ne,Te=_t.y+Bt/ne,Gt=dt.x-ee/_e,$t=dt.y+Nt/_e,A=((Gt-at)*ee-($t-Te)*Nt)/(Bt*ee-Xt*Nt);It=at+Bt*A-et.x,yt=Te+Xt*A-et.y;let S=It*It+yt*yt;if(S<=2)return new pt(It,yt);jt=Math.sqrt(S/2)}else{let ne=!1;Bt>Number.EPSILON?Nt>Number.EPSILON&&(ne=!0):Bt<-Number.EPSILON?Nt<-Number.EPSILON&&(ne=!0):Math.sign(Xt)===Math.sign(ee)&&(ne=!0),ne?(It=-Xt,yt=Bt,jt=Math.sqrt(F)):(It=Bt,yt=Xt,jt=Math.sqrt(F/2))}return new pt(It/jt,yt/jt)}let W=[];for(let et=0,_t=z.length,dt=_t-1,It=et+1;et<_t;et++,dt++,It++)dt===_t&&(dt=0),It===_t&&(It=0),W[et]=q(z[et],z[dt],z[It]);let Z=[],ut,Et=W.concat();for(let et=0,_t=B;et<_t;et++){let dt=I[et];ut=[];for(let It=0,yt=dt.length,jt=yt-1,Bt=It+1;It<yt;It++,jt++,Bt++)jt===yt&&(jt=0),Bt===yt&&(Bt=0),ut[It]=q(dt[It],dt[jt],dt[Bt]);Z.push(ut),Et=Et.concat(ut)}let rt;if(g===0)rt=$i.triangulateShape(z,I);else{let et=[],_t=[];for(let dt=0;dt<g;dt++){let It=dt/g,yt=f*Math.cos(It*Math.PI/2),jt=p*Math.sin(It*Math.PI/2)+v;for(let Bt=0,Xt=z.length;Bt<Xt;Bt++){let Nt=k(z[Bt],W[Bt],jt);Tt(Nt.x,Nt.y,-yt),It===0&&et.push(Nt)}for(let Bt=0,Xt=B;Bt<Xt;Bt++){let Nt=I[Bt];ut=Z[Bt];let ee=[];for(let F=0,pe=Nt.length;F<pe;F++){let ne=k(Nt[F],ut[F],jt);Tt(ne.x,ne.y,-yt),It===0&&ee.push(ne)}It===0&&_t.push(ee)}}rt=$i.triangulateShape(et,_t)}let j=rt.length,gt=p+v;for(let et=0;et<P;et++){let _t=u?k(T[et],Et[et],gt):T[et];M?(_.copy(R.normals[0]).multiplyScalar(_t.x),b.copy(R.binormals[0]).multiplyScalar(_t.y),y.copy(E[0]).add(_).add(b),Tt(y.x,y.y,y.z)):Tt(_t.x,_t.y,0)}for(let et=1;et<=h;et++)for(let _t=0;_t<P;_t++){let dt=u?k(T[_t],Et[_t],gt):T[_t];M?(_.copy(R.normals[et]).multiplyScalar(dt.x),b.copy(R.binormals[et]).multiplyScalar(dt.y),y.copy(E[et]).add(_).add(b),Tt(y.x,y.y,y.z)):Tt(dt.x,dt.y,d/h*et)}for(let et=g-1;et>=0;et--){let _t=et/g,dt=f*Math.cos(_t*Math.PI/2),It=p*Math.sin(_t*Math.PI/2)+v;for(let yt=0,jt=z.length;yt<jt;yt++){let Bt=k(z[yt],W[yt],It);Tt(Bt.x,Bt.y,d+dt)}for(let yt=0,jt=I.length;yt<jt;yt++){let Bt=I[yt];ut=Z[yt];for(let Xt=0,Nt=Bt.length;Xt<Nt;Xt++){let ee=k(Bt[Xt],ut[Xt],It);M?Tt(ee.x,ee.y+E[h-1].y,E[h-1].x+dt):Tt(ee.x,ee.y,d+dt)}}}Pt(),zt();function Pt(){let et=s.length/3;if(u){let _t=0,dt=P*_t;for(let It=0;It<j;It++){let yt=rt[It];Me(yt[2]+dt,yt[1]+dt,yt[0]+dt)}_t=h+g*2,dt=P*_t;for(let It=0;It<j;It++){let yt=rt[It];Me(yt[0]+dt,yt[1]+dt,yt[2]+dt)}}else{for(let _t=0;_t<j;_t++){let dt=rt[_t];Me(dt[2],dt[1],dt[0])}for(let _t=0;_t<j;_t++){let dt=rt[_t];Me(dt[0]+P*h,dt[1]+P*h,dt[2]+P*h)}}n.addGroup(et,s.length/3-et,0)}function zt(){let et=s.length/3,_t=0;Mt(z,_t),_t+=z.length;for(let dt=0,It=I.length;dt<It;dt++){let yt=I[dt];Mt(yt,_t),_t+=yt.length}n.addGroup(et,s.length/3-et,1)}function Mt(et,_t){let dt=et.length;for(;--dt>=0;){let It=dt,yt=dt-1;yt<0&&(yt=et.length-1);for(let jt=0,Bt=h+g*2;jt<Bt;jt++){let Xt=P*jt,Nt=P*(jt+1),ee=_t+It+Xt,F=_t+yt+Xt,pe=_t+yt+Nt,ne=_t+It+Nt;Wt(ee,F,pe,ne)}}}function Tt(et,_t,dt){l.push(et),l.push(_t),l.push(dt)}function Me(et,_t,dt){Jt(et),Jt(_t),Jt(dt);let It=s.length/3,yt=x.generateTopUV(n,s,It-3,It-2,It-1);ae(yt[0]),ae(yt[1]),ae(yt[2])}function Wt(et,_t,dt,It){Jt(et),Jt(_t),Jt(It),Jt(_t),Jt(dt),Jt(It);let yt=s.length/3,jt=x.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);ae(jt[0]),ae(jt[1]),ae(jt[3]),ae(jt[1]),ae(jt[2]),ae(jt[3])}function Jt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ae(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oo[s.type]().fromJSON(s)),new i(n,t.options)}},om={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-d),new pt(u,1-p),new pt(v,1-m)]:[new pt(o,1-l),new pt(h,1-d),new pt(f,1-p),new pt(g,1-m)]}};function lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ts=class i extends Lr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $s=class i extends Lr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ln=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*u-a;for(let E=0;E<c;E++){let M=E*d-r;p.push(M,-x,0),v.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let E=x+c*m,M=x+c*(m+1),R=x+1+c*(m+1),b=x+1+c*m;f.push(E,M,b),f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gn=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let x=[],E=m/n,M=a+E*o,R=t*Math.cos(M),b=Math.sqrt(t*t-R*R),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){let C=y/e,T=s+C*r;d.x=-b*Math.cos(T),d.y=R,d.z=b*Math.sin(T),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(C+_,1-E),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let E=h[m][x+1],M=h[m][x],R=h[m+1][x],b=h[m+1][x+1];(m!==0||a>0)&&f.push(E,M,b),(m!==n-1||l<Math.PI)&&f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,E=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(m,x,M),l.push(x,E,M)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zs=class i extends ze{constructor(t=new Ki(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new pt,h=new D,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function v(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),x(),m()}function g(E){h=t.getPointAt(E/e,h);let M=a.normals[E],R=a.binormals[E];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,y=Math.sin(_),C=-Math.cos(_);l.x=C*M.x+y*R.x,l.y=C*M.y+y*R.y,l.z=C*M.z+y*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let R=(s+1)*(E-1)+(M-1),b=(s+1)*E+(M-1),_=(s+1)*E+M,y=(s+1)*(E-1)+M;p.push(R,b,y),p.push(b,_,y)}}function x(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Gd={clone:os,merge:ln},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gr=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hr=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-n;break;case Xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*n-e;break;case Xc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,x=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,E=(-1-f)*g+(1.5+f)*v+.5*p,M=f*g-f*v;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+x*a[c+R]+E*a[l+R]+M*a[d+R];return r}},Ho=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Wo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*u+p*2,x=d[m],E=d[m+1],M=t*u+p*2,R=h[M],b=h[M+1],_=fm(n,e,x,R,s);r[p]=Hd(_,v,E,b,g)}return r}};function Hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=dm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),lo(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;lo(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;lo(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=To;var Ni=class extends En{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Mr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};qo.prototype.ValueTypeName="color";var Yo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="number";var $o=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends En{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Mr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new jo,Ko=class{constructor(t){this.manager=t!==void 0?t:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qr=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zc=new de,Yu=new D,$u=new D,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},co=new D,ho=new ni,Kn=new D,Yr=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,ho,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(co,ho,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new D,Zu=new pt,ju=new pt,dn=class extends Yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,ju),e.subVectors(ju,Zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $r=class extends Yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends Jo{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Es=-90,Ts=1,js=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Es,Ts,t,e);s.layers=this.layers,this.add(s);let r=new dn(Es,Ts,t,e);r.layers=this.layers,this.add(r);let a=new dn(Es,Ts,t,e);a.layers=this.layers,this.add(a);let o=new dn(Es,Ts,t,e);o.layers=this.layers,this.add(o);let l=new dn(Es,Ts,t,e);l.layers=this.layers,this.add(l);let c=new dn(Es,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",pm=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",mm="[^"+Th.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Ah),_m=/(WCOD+)?/.source.replace("WCOD",mm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),ym=new RegExp("^"+gm+_m+xm+vm+"$"),Mm=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],jc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(e.objectIndex)||uo.includes(s)||uo.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=jc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var Ku=new de,jr=class{constructor(t,e,n=0,s=1/0){this.ray=new ks(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ku),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(Ju),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(Ju),n}};function Ju(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kc(r[a],t,e,!0)}}var Nh=class Nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var Jc=Nh;var Qu=new D,fo=new D,As=new D,Rs=new D,Vc=new D,Sm=new D,bm=new D,Kr=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Qu.subVectors(t,this.start),fo.subVectors(this.end,this.start);let n=fo.dot(fo);if(n===0)return 0;let r=fo.dot(Qu)/n;return e&&(r=Qt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Sm,n=bm){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;As.subVectors(c,o),Rs.subVectors(h,l),Vc.subVectors(o,l);let d=As.dot(As),u=Rs.dot(Rs),f=Rs.dot(Vc);if(d<=s&&u<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(d<=s)r=0,a=f/u,a=Qt(a,0,1);else{let p=As.dot(Vc);if(u<=s)a=0,r=Qt(-p/d,0,1);else{let v=As.dot(Rs),g=d*u-v*v;g!==0?r=Qt((v*f-p*u)/g,0,1):r=0,a=(v*r+f)/u,a<0?(a=0,r=Qt(-p/d,0,1)):a>1&&(a=1,r=Qt((v-p)/d,0,1))}}return e.copy(o).addScaledVector(As,r),n.copy(l).addScaledVector(Rs,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Rh(i,t,e,n){let s=wm(n);switch(e){case gh:return i*t;case al:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case ra:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Dl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(i){switch(i){case gn:case dh:return{byteLength:1,components:1};case Qs:case fh:case Wn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Hn:case il:case pn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ff(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ANISOTROPY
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,t_=`#define PHONG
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
}`,e_=`#define PHONG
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
}`,n_=`#define STANDARD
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
}`,i_=`#define STANDARD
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
}`,s_=`#define TOON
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
}`,r_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,h_=`uniform float rotation;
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
}`,u_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Dm,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:km,aomap_pars_fragment:zm,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Hm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Km,color_fragment:Jm,color_pars_fragment:Qm,color_pars_vertex:t0,color_vertex:e0,common:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:a0,emissivemap_pars_fragment:o0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:d0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:w0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:_0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:y0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:b0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:I0,lights_fragment_begin:P0,lights_fragment_maps:L0,lights_fragment_end:N0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:k0,map_pars_fragment:z0,map_particle_fragment:V0,map_particle_pars_fragment:G0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:$0,morphtarget_vertex:Z0,normal_fragment_begin:j0,normal_fragment_maps:K0,normal_pars_fragment:J0,normal_pars_vertex:Q0,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:_g,skinbase_vertex:xg,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:wg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Ig,worldpos_vertex:Pg,background_vert:Lg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Dg,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:kg,distance_vert:zg,distance_frag:Vg,equirect_vert:Gg,equirect_frag:Hg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:$g,meshlambert_frag:Zg,meshmatcap_vert:jg,meshmatcap_frag:Kg,meshnormal_vert:Jg,meshnormal_frag:Qg,meshphong_vert:t_,meshphong_frag:e_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:a_,points_frag:o_,shadow_vert:l_,shadow_frag:c_,sprite_vert:h_,sprite_frag:u_},ha=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ns});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=fn),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new te(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new ha(i,{minFilter:rs,generateMipmaps:t,type:Wn,colorSpace:Sr,depthBuffer:e})}function ir(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:tn,blending:ns,depthTest:!1,depthWrite:!1})}function Xd(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qd(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d_=256,Yd=256,f_=512,Fh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zl(6/r),16),d_),o=Math.min(2*a,Yd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=fn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zl(s),Yd),f_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p_(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},li={basic:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:ln([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:ln([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:ln([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:ln([Rt.lights,Rt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};li.physical={uniforms:ln([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Vl={r:0,b:0,g:0},m_=new de,pf=new Kt;pf.set(-1,0,0,0,1,0,0,0,1);function g_(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===yi||_===Fi||_===Qr||_===ta)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=t.get(b)}return b}function g(R){let b=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let y=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==y){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Fh(i)),_.renderTarget=p.fromTexture(b,y,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function m(R){let b=!1,_=v(R);_===null?E(a,o):_&&_.isColor&&(E(_,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,b){let _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new te(new Oe(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:os(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pf),c.material.toneMapped=he.getTransfer(_.colorSpace)!==ge,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new te(new Ln(2,2),new Qe({name:"BackgroundMaterial",uniforms:os(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,b){R.getRGB(Vl,Eh(i)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:x,dispose:M}}function __(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,N,L,B,z){let k=!1,P=d(I,B,L,N);r!==P&&(r=P,c(r.object)),k=f(I,B,L,z),k&&p(I,B,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(I,N,L,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,N,L,B){let z=B.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let P=I.isInstancedMesh===!0?I.id:0,q=k[P];q===void 0&&(q={},k[P]=q);let W=q[L.id];W===void 0&&(W={},q[L.id]=W);let Z=W[z];return Z===void 0&&(Z=u(l()),W[z]=Z),Z}function u(I){let N=[],L=[],B=[];for(let z=0;z<e;z++)N[z]=0,L[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,N,L,B){let z=r.attributes,k=N.attributes,P=0,q=L.getAttributes();for(let W in q)if(q[W].location>=0){let ut=z[W],Et=k[W];if(Et===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Et=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Et=I.instanceColor)),ut===void 0||ut.attribute!==Et||Et&&ut.data!==Et.data)return!0;P++}return r.attributesNum!==P||r.index!==B}function p(I,N,L,B){let z={},k=N.attributes,P=0,q=L.getAttributes();for(let W in q)if(q[W].location>=0){let ut=k[W];ut===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));let Et={};Et.attribute=ut,ut&&ut.data&&(Et.data=ut.data),z[W]=Et,P++}r.attributes=z,r.attributesNum=P,r.index=B}function v(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let L=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;L[I]=1,B[I]===0&&(i.enableVertexAttribArray(I),B[I]=1),z[I]!==N&&(i.vertexAttribDivisor(I,N),z[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,B=N.length;L<B;L++)N[L]!==I[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function E(I,N,L,B,z,k,P){P===!0?i.vertexAttribIPointer(I,N,L,z,k):i.vertexAttribPointer(I,N,L,B,z,k)}function M(I,N,L,B){v();let z=B.attributes,k=L.getAttributes(),P=N.defaultAttributeValues;for(let q in k){let W=k[q];if(W.location>=0){let Z=z[q];if(Z===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let ut=Z.normalized,Et=Z.itemSize,rt=t.get(Z);if(rt===void 0)continue;let j=rt.buffer,gt=rt.type,Pt=rt.bytesPerElement,zt=gt===i.INT||gt===i.UNSIGNED_INT||Z.gpuType===il;if(Z.isInterleavedBufferAttribute){let Mt=Z.data,Tt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Me=Z.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt,Mt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Wt=0;Wt<W.locationSize;Wt++)E(W.location+Wt,Et/W.locationSize,gt,ut,Tt*Pt,(Me+Et/W.locationSize*Wt)*Pt,zt)}else{if(Z.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Mt=0;Mt<W.locationSize;Mt++)E(W.location+Mt,Et/W.locationSize,gt,ut,Et*Pt,Et/W.locationSize*Mt*Pt,zt)}}else if(P!==void 0){let ut=P[q];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}x()}function R(){C();for(let I in n){let N=n[I];for(let L in N){let B=N[L];for(let z in B){let k=B[z];for(let P in k)h(k[P].object),delete k[P];delete B[z]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let L in N){let B=N[L];for(let z in B){let k=B[z];for(let P in k)h(k[P].object),delete k[P];delete B[z]}}delete n[I.id]}function _(I){for(let N in n){let L=n[N];for(let B in L){let z=L[B];if(z[I.id]===void 0)continue;let k=z[I.id];for(let P in k)h(k[P].object),delete k[P];delete z[I.id]}}}function y(I){for(let N in n){let L=n[N],B=I.isInstancedMesh===!0?I.id:0,z=L[B];if(z!==void 0){for(let k in z){let P=z[k];for(let q in P)h(P[q].object),delete P[q];delete z[k]}delete L[B],Object.keys(L).length===0&&delete n[N]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function x_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let y=_===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gn&&_!==pn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:b}}function y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,E=x*4,M=m.clippingState||null;l.value=M,M=h(p,u,E,f);for(let R=0;R!==E;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,M=f;E!==v;++E,M+=4)a.copy(d[E]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var $d=256,M_=3,S_=20,mf=256,gf=16,b_=3,w_=new D,E_=new Vt,nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=w_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(E_));let g=new js(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($d,zl(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Fi?this._setSize(t.image.length===0?$d:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-M_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T_(),this._integrationMaterial=A_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function T_(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function A_(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function R_(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S_}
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
	`)}function C_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Qr||f===ta)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ha(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Qr||f===ta,v=f===yi||f===Fi;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new nr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new nr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Qr?u.mapping=yi:f===ta&&(u.mapping=Fi),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function I_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,E=g.count>=65535?Bs:Os,M=new E(Math.ceil(x/3)*6,1),R=M.array;if(v!==null){let _=v.array;m=v.version;for(let y=0,C=0;y<x;y+=3){let T=_[y+0],I=_[y+1],N=_[y+2];R[C++]=T,R[C++]=I,R[C++]=I,R[C++]=N,R[C++]=N,R[C++]=T}}else{m=g.version;for(let _=0,y=0;_<x;_+=3){let C=_+0,T=_+1,I=_+2;R[y++]=C,R[y++]=T,R[y++]=T,R[y++]=I,R[y++]=I,R[y++]=C}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function L_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*R*4*d),_=new Er(b,M,R,d);_.type=pn,_.needsUpdate=!0;let y=E*4;for(let T=0;T<d;T++){let I=g[T],N=m[T],L=x[T],B=M*R*4*T;for(let z=0;z<I.count;z++){let k=z*y;f===!0&&(s.fromBufferAttribute(I,z),b[B+k+0]=s.x,b[B+k+1]=s.y,b[B+k+2]=s.z,b[B+k+3]=0),p===!0&&(s.fromBufferAttribute(N,z),b[B+k+4]=s.x,b[B+k+5]=s.y,b[B+k+6]=s.z,b[B+k+7]=0),v===!0&&(s.fromBufferAttribute(L,z),b[B+k+8]=s.x,b[B+k+9]=s.y,b[B+k+10]=s.z,b[B+k+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new pt(M,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var F_={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[oh]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[Jr]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function O_(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,d),f=new $r(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,E=[],M=!1,R=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let y=0;y<E.length;y++){let C=E[y];C.setSize&&C.setSize(b,_)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let _=a.width,y=a.height;E.length>0&&o===null&&(o=new Mn(_,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new vi(_,y),r===!0&&(c.format=ai,c.type=as)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(_,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===ri&&E.length===0)return!1;if(x=_,_!==null){let y=_.width,C=_.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),y=(_-R)/1e3;R=_;let C=a,T=o;for(let I=0;I<E.length;I++){let N=E[I];N.enabled!==!1&&(N.render(b,T,C,y),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},he.getTransfer(p)===ge&&(d.defines.SRGB_TRANSFER="");let I=F_[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(x),b.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var _f=new Ke,xf=new vi(1,1),vf=new Ir(1),yf=new Er,Mf=new Io,Sf=new Rr,Zd=[],jd=[],Kd=new Float32Array(16),Jd=new Float32Array(9),Qd=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ql(i,t){let e=jd[t];e===void 0&&(e=new Int32Array(t),jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),We(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),We(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),We(e,n)}}function X_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(xf):r=_f,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mf,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(vf):r=Sf,e.setTextureCube(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yf,s)}function ix(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return V_;case 35674:return G_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return Z_;case 36294:return j_;case 36295:return K_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function ax(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function ox(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function fx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function vx(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(xf):a=_f;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mf,r[a])}function Mx(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(vf):a=Sf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yf,r[a])}function bx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function tf(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tf(e,c===void 0?new Oh(o,i,t):new Bh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new kh(o),tf(e,d)),e=d}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,Tx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var nf=new Kt;function Rx(i){he._getMatrix(nf,he.workingColorSpace,i);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),o)}else return r}function Cx(i,t){let e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ix={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[oh]:"ACESFilmic",[ch]:"AgX",[Jr]:"Neutral",[lh]:"Custom"};function Px(i,t){let e=Ix[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new D;function Lx(){he.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ca(i){return i!==""}function rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(Fx,Ox)}function Ox(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(Bx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var zx={[es]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Fi]:"ENVMAP_MODE_REFRACTION"};function Hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[el]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hx(e),d=Xx(e),u=Nx(e),f=Ux(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(v=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?se.tonemapping_pars_fragment:"",e.toneMapping!==ri?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=zh(a),a=rf(a,e),a=af(a,e),o=zh(o),o=rf(o,e),o=af(o,e),a=of(a),o=of(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,E=m+g+o,M=ef(s,s.VERTEX_SHADER,x),R=ef(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(R)||"",B=I.trim(),z=N.trim(),k=L.trim(),P=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let W=sf(s,M,"vertex"),Z=sf(s,R,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+W+`
`+Z)}else B!==""?Yt("WebGLProgram: Program Info Log:",B):(z===""||k==="")&&(q=!1);q&&(T.diagnostics={runnable:P,programLog:B,vertexShader:{log:z,prefix:v},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(R),_=new er(s,p),y=Dx(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Ex)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var Yx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}};function $x(i){return i===Oi||i===ra||i===aa}function Zx(i,t,e,n,s,r){let a=new Us,o=new Vh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,C,T,I,N){let L=T.fog,B=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=t.get(_.envMap||z,k),q=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Yt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ut=Z!==void 0?Z.length:0,Et=0;B.morphAttributes.position!==void 0&&(Et=1),B.morphAttributes.normal!==void 0&&(Et=2),B.morphAttributes.color!==void 0&&(Et=3);let rt,j,gt,Pt;if(q){let nt=li[q];rt=nt.vertexShader,j=nt.fragmentShader}else{rt=_.vertexShader,j=_.fragmentShader;let nt=o.getVertexShaderStage(_),Ut=o.getFragmentShaderStage(_);o.update(_,nt,Ut),gt=nt.id,Pt=Ut.id}let zt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Tt=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,Wt=!!_.map,Jt=!!_.matcap,ae=!!P,et=ae&&P.isPMREMTexture===!0,_t=!!_.aoMap,dt=!!_.lightMap,It=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,jt=!!_.displacementMap,Bt=!!_.emissiveMap,Xt=!!_.metalnessMap,Nt=!!_.roughnessMap,ee=_.anisotropy>0,F=_.clearcoat>0,pe=_.diffuseRoughness>0,ne=_.dispersion>0,_e=_.retroreflectivity>0,at=_.iridescence>0,Te=_.sheen>0,Gt=_.transmission>0,$t=ee&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,S=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,lt=pe&&!!_.diffuseRoughnessMap,tt=at&&!!_.iridescenceMap,xt=at&&!!_.iridescenceThicknessMap,mt=Te&&!!_.sheenColorMap,J=Te&&!!_.sheenRoughnessMap,Q=!!_.specularMap,vt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,U=Gt&&!!_.transmissionMap,K=Gt&&!!_.thicknessMap,ot=!!_.gradientMap,ft=!!_.alphaMap,St=_.alphaTest>0,At=!!_.alphaHash,Y=!!_.extensions,V=ri;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(V=i.toneMapping);let ct=et?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,st={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:j,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&I.instanceColor!==null,instancingMorph:Tt&&I.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:Jt,envMap:ae,envMapMode:ae&&P.mapping,envMapPMREM:et,envMapMaxLod:et?ct.length-1:null,envMapSize:et?ct[0].width:null,aoMap:_t,lightMap:dt,bumpMap:It,normalMap:yt,displacementMap:jt,emissiveMap:Bt,normalMapObjectSpace:yt&&_.normalMapType===Ed,normalMapTangentSpace:yt&&_.normalMapType===oa,packedNormalMap:yt&&_.normalMapType===oa&&$x(_.normalMap.format),metalnessMap:Xt,roughnessMap:Nt,anisotropy:ee,anisotropyMap:$t,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:pe,diffuseRoughnessMap:lt,dispersion:ne,retroreflection:_e,iridescence:at,iridescenceMap:tt,iridescenceThicknessMap:xt,sheen:Te,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:vt,specularIntensityMap:Lt,transmission:Gt,transmissionMap:U,thicknessMap:K,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Js&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:St,alphaHash:At,combine:_.combine,mapUv:Wt&&f(_.map.channel),aoMapUv:_t&&f(_.aoMap.channel),lightMapUv:dt&&f(_.lightMap.channel),bumpMapUv:It&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:jt&&f(_.displacementMap.channel),emissiveMapUv:Bt&&f(_.emissiveMap.channel),metalnessMapUv:Xt&&f(_.metalnessMap.channel),roughnessMapUv:Nt&&f(_.roughnessMap.channel),anisotropyMapUv:$t&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:vt&&f(_.specularColorMap.channel),specularIntensityMapUv:Lt&&f(_.specularIntensityMap.channel),transmissionMapUv:U&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:ft&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(yt||ee),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Wt||ft),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Et,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Y&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&_.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function v(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)y.push(C),y.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(y,_),m(y,_)),y.push(_.customProgramCacheKey),y.join()}function g(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let y=u[_.type],C;if(y){let T=li[y];C=Gd.clone(T.uniforms)}else C=_.uniforms;return C}function E(_,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new qx(i,y,_,s),c.push(C),h.set(y,C)),C}function M(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:b}}function jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let E=o(u,f,p,v,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,f,p,v,g,m){let x=o(u,f,p,v,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||Kx),n.length>1&&n.sort(f||cf),s.length>1&&s.sort(f||cf)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hf,i.set(n,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ev=0;function nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iv(i){let t=new Qx,e=tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new de,a=new de;function o(c){let h=0,d=0,u=0,f=0,p=0,v=0,g=0,m=0,x=0,E=0,M=0,R=0,b=0,_=0,y=0,C=0;c.sort(nv);for(let I=0,N=c.length;I<N;I++){let L=c[I],B=L.color,z=L.intensity,k=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Oi?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*z,d+=B.g*z,u+=B.b*z;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=P;let ut=W.getViewportCount();for(let Et=0;Et<ut;Et++)n.sunShadowMatrix[v+Et]=W.getMatrix(Et),n.sunShadowCascade[v+Et]=W._cascadeData[Et];v+=ut,p++}n.sun[f]=q,f++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=P,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=q,g++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(B).multiplyScalar(z),q.distance=k,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;let W=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,W.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=W.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=P,_++}x++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(B).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=q,E++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=q,m++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==E||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==R||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=g,T.pointLength=m,T.spotLength=x,T.rectAreaLength=E,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=R,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=y,n.version=ev++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let M=c[x];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function uf(i){let t=new iv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new uf(i),t.set(s,[o])):r>=a.length?(o=new uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`,ov=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],lv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],df=new de,la=new D,Dh=new D;function cv(i,t,e){let n=new Pi,s=new pt,r=new pt,a=new we,o=new zo,l=new Vo,c={},h=e.maxTextureSize,d={[Di]:tn,[tn]:Di,[Nn]:Nn},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:rv,fragmentShader:av}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let m=this.type;this.render=function(b,_,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===nd&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ns),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=b.length;B<z;B++){let k=b[B],P=k.shadow;if(P===void 0){Yt("WebGLShadowMap:",k,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let q=P.getFrameExtents();s.multiply(q),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,P.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=W,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Ks){if(k.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Mn(s.x,s.y,{format:Oi,type:Wn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),P.map.texture.name=k.name+".shadowMap",P.map.depthTexture=new vi(s.x,s.y,pn),P.map.depthTexture.name=k.name+".shadowMapDepth",P.map.depthTexture.format=ti,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ue,P.map.depthTexture.magFilter=Ue}else k.isPointLight?(P.map=new ha(s.x),P.map.depthTexture=new Ir(s.x,Hn)):(P.map=new Mn(s.x,s.y),P.map.depthTexture=new vi(s.x,s.y,Hn)),P.map.depthTexture.name=k.name+".shadowMap",P.map.depthTexture.format=ti,this.type===es?(P.map.depthTexture.compareFunction=W?vh:xh,P.map.depthTexture.minFilter=fn,P.map.depthTexture.magFilter=fn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ue,P.map.depthTexture.magFilter=Ue);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let Z=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();k.isPointLight!==!0&&P.updateMatrices(k,y);let ut=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let Et=0;Et<Z;Et++){let rt=P.getCamera(Et);if(k.isPointLight){let j=P.camera,gt=P.matrix,Pt=k.distance||j.far;Pt!==j.far&&(j.far=Pt,j.updateProjectionMatrix()),la.setFromMatrixPosition(k.matrixWorld),j.position.copy(la),Dh.copy(j.position),Dh.add(ov[Et]),j.up.copy(lv[Et]),j.lookAt(Dh),j.updateMatrixWorld(),gt.makeTranslation(-la.x,-la.y,-la.z),df.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),P._frustum.setFromProjectionMatrix(df,j.coordinateSystem,j.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(P.map),i.clear());let j=P.getViewport(Et);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}n=P.getFrustum(Et),M(_,y,rt,k,ut,this.type)}P.isPointLightShadow!==!0&&this.type===Ks&&x(P,y),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,I)};function x(b,_){let y=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(s.x,s.y,{format:Oi,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,y,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,y,f,v,null)}function E(b,_,y,C){let T=null,I=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=y.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=T.uuid,L=_.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let z=B[L];z===void 0&&(z=T.clone(),B[L]=z,_.addEventListener("dispose",R)),T=z}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Ks?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=y}return T}function M(b,_,y,C,T,I){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let B=t.update(b),z=b.material;if(Array.isArray(z)){let k=B.groups;for(let P=0,q=k.length;P<q;P++){let W=k[P],Z=z[W.materialIndex];if(Z&&Z.visible){let ut=E(b,Z,C,I);b.onBeforeShadow(i,b,_,y,B,ut,W),i.renderBufferDirect(y,null,B,ut,b,W),b.onAfterShadow(i,b,_,y,B,ut,W)}}}else if(z.visible){let k=E(b,z,C,I);b.onBeforeShadow(i,b,_,y,B,k,null),i.renderBufferDirect(y,null,B,k,b,null),b.onAfterShadow(i,b,_,y,B,k,null)}}let L=b.children;for(let B=0,z=L.length;B<z;B++)M(L[B],_,y,C,T,I)}function R(b){b.target.removeEventListener("dispose",R);for(let y in c){let C=c[y],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function hv(i,t){function e(){let U=!1,K=new we,ot=null,ft=new we(0,0,0,0);return{setMask:function(St){ot!==St&&!U&&(i.colorMask(St,St,St,St),ot=St)},setLocked:function(St){U=St},setClear:function(St,At,Y,V,ct){ct===!0&&(St*=V,At*=V,Y*=V),K.set(St,At,Y,V),ft.equals(K)===!1&&(i.clearColor(St,At,Y,V),ft.copy(K))},reset:function(){U=!1,ot=null,ft.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,ot=null,ft=null,St=null;return{setReversed:function(At){if(K!==At){let Y=t.get("EXT_clip_control");At?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),K=At;let V=St;St=null,this.setClear(V)}},getReversed:function(){return K},setTest:function(At){At?Mt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(At){ot!==At&&!U&&(i.depthMask(At),ot=At)},setFunc:function(At){if(K&&(At=Fd[At]),ft!==At){switch(At){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=At}},setLocked:function(At){U=At},setClear:function(At){St!==At&&(St=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){U=!1,ot=null,ft=null,St=null,K=!1}}}function s(){let U=!1,K=null,ot=null,ft=null,St=null,At=null,Y=null,V=null,ct=null;return{setTest:function(st){U||(st?Mt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(st){K!==st&&!U&&(i.stencilMask(st),K=st)},setFunc:function(st,nt,Ut){(ot!==st||ft!==nt||St!==Ut)&&(i.stencilFunc(st,nt,Ut),ot=st,ft=nt,St=Ut)},setOp:function(st,nt,Ut){(At!==st||Y!==nt||V!==Ut)&&(i.stencilOp(st,nt,Ut),At=st,Y=nt,V=Ut)},setLocked:function(st){U=st},setClear:function(st){ct!==st&&(i.clearStencil(st),ct=st)},reset:function(){U=!1,K=null,ot=null,ft=null,St=null,At=null,Y=null,V=null,ct=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,E=null,M=null,R=null,b=null,_=null,y=new Vt(0,0,0),C=0,T=!1,I=null,N=null,L=null,B=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),P=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),P=q>=2);let Z=null,ut={},Et=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),j=new we().fromArray(Et),gt=new we().fromArray(rt);function Pt(U,K,ot,ft){let St=new Uint8Array(4),At=i.createTexture();i.bindTexture(U,At),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Y=0;Y<ot;Y++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(K+Y,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return At}let zt={};zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Is),yt(!1),jt(Qc),Mt(i.CULL_FACE),dt(ns);function Mt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Tt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Me(U,K){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[U]===K?!1:(i.bindFramebuffer(U,K),u[U]=K,!0)}function Wt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Jt(U,K){let ot=p,ft=!1;if(U){ot=f.get(K),ot===void 0&&(ot=[],f.set(K,ot));let St=U.textures;if(ot.length!==St.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Y=St.length;At<Y;At++)ot[At]=i.COLOR_ATTACHMENT0+At;ot.length=St.length,ft=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ot)}function ae(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let et={[ss]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};et[ad]=i.MIN,et[od]=i.MAX;let _t={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(U,K,ot,ft,St,At,Y,V,ct,st){if(U===ns){g===!0&&(Tt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),U!==id){if(U!==m||st!==T){if((x!==ss||R!==ss)&&(i.blendEquation(i.FUNC_ADD),x=ss,R=ss),st)switch(U){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",U);break}E=null,M=null,b=null,_=null,y.set(0,0,0),C=0,m=U,T=st}return}St=St||K,At=At||ot,Y=Y||ft,(K!==x||St!==R)&&(i.blendEquationSeparate(et[K],et[St]),x=K,R=St),(ot!==E||ft!==M||At!==b||Y!==_)&&(i.blendFuncSeparate(_t[ot],_t[ft],_t[At],_t[Y]),E=ot,M=ft,b=At,_=Y),(V.equals(y)===!1||ct!==C)&&(i.blendColor(V.r,V.g,V.b,ct),y.copy(V),C=ct),m=U,T=!1}function It(U,K){U.side===Nn?Tt(i.CULL_FACE):Mt(i.CULL_FACE);let ot=U.side===tn;K&&(ot=!ot),yt(ot),U.blending===Js&&U.transparent===!1?dt(ns):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;o.setTest(ft),ft&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function jt(U){U!==td?(Mt(i.CULL_FACE),U!==N&&(U===Qc?i.cullFace(i.BACK):U===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),N=U}function Bt(U){U!==L&&(P&&i.lineWidth(U),L=U)}function Xt(U,K,ot){U?(Mt(i.POLYGON_OFFSET_FILL),(B!==K||z!==ot)&&(B=K,z=ot,a.getReversed()&&(K=-K,ot=-ot),i.polygonOffset(K,ot))):Tt(i.POLYGON_OFFSET_FILL)}function Nt(U){U?Mt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function ee(U){U===void 0&&(U=i.TEXTURE0+k-1),Z!==U&&(i.activeTexture(U),Z=U)}function F(U,K,ot){ot===void 0&&(Z===null?ot=i.TEXTURE0+k-1:ot=Z);let ft=ut[ot];ft===void 0&&(ft={type:void 0,texture:void 0},ut[ot]=ft),(ft.type!==U||ft.texture!==K)&&(Z!==ot&&(i.activeTexture(ot),Z=ot),i.bindTexture(U,K||zt[U]),ft.type=U,ft.texture=K)}function pe(){let U=ut[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function at(){try{i.texSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Te(){try{i.texSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function A(){try{i.texStorage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function G(){try{i.texImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function lt(){try{i.texImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function tt(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function xt(U,K){d[U]!==K&&(i.pixelStorei(U,K),d[U]=K)}function mt(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function J(U){gt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function Q(U,K){let ot=c.get(K);ot===void 0&&(ot=new WeakMap,c.set(K,ot));let ft=ot.get(U);ft===void 0&&(ft=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,ft,ft),ot.set(U,ft))}function vt(U,K,ot){let St=c.get(K).get(U);l[St]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ot),l[St]=ot)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,ut={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,E=null,M=null,R=null,b=null,_=null,y=new Vt(0,0,0),C=0,T=!1,I=null,N=null,L=null,B=null,z=null,j.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Tt,bindFramebuffer:Me,getBoundFramebuffer:Wt,drawBuffers:Jt,useProgram:ae,setBlending:dt,setMaterial:It,setFlipSided:yt,setCullFace:jt,setLineWidth:Bt,setPolygonOffset:Xt,setScissorTest:Nt,activeTexture:ee,bindTexture:F,unbindTexture:pe,compressedTexImage2D:ne,compressedTexImage3D:_e,texImage2D:G,texImage3D:lt,pixelStorei:xt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:vt,texStorage2D:A,texStorage3D:S,texSubImage2D:at,texSubImage3D:Te,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$t,scissor:mt,viewport:J,reset:Lt}}function uv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):wr("canvas")}function x(A,S,G){let lt=1,tt=$t(A);if((tt.width>G||tt.height>G)&&(lt=G/Math.max(tt.width,tt.height)),lt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let xt=Math.floor(lt*tt.width),mt=Math.floor(lt*tt.height);u===void 0&&(u=m(xt,mt));let J=S?m(xt,mt):u;return J.width=xt,J.height=mt,J.getContext("2d").drawImage(A,0,0,xt,mt),Yt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+xt+"x"+mt+")."),J}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function E(A){return A.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,S,G,lt,tt,xt=!1){if(A!==null){if(i[A]!==void 0)return i[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let mt;lt&&(mt=t.get("EXT_texture_norm16"),mt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),G===i.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),S===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),G===i.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),G===i.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Q=xt?br:he.getTransfer(tt);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Q===ge?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),G===i.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(A,S){let G;return A?S===null||S===Hn||S===as?G=i.DEPTH24_STENCIL8:S===pn?G=i.DEPTH32F_STENCIL8:S===Qs&&(G=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hn||S===as?G=i.DEPTH_COMPONENT24:S===pn?G=i.DEPTH_COMPONENT32F:S===Qs&&(G=i.DEPTH_COMPONENT16),G}function y(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ue&&A.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){let S=new WeakRef(A);n.get(A).__ref=S,p.add(S),v.register(A,S,S)}function T(A){let S=n.get(A).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function I(A){L(A.target)}function N(A){B(A.target)}function L(A){A.removeEventListener("dispose",I),T(A),k(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function B(A){A.removeEventListener("dispose",N),T(A),q(A)}function z(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?B(S):L(S))}p.clear(),d.clear()}function k(A){let S=n.get(A);if(S.__webglInit===void 0)return;let G=A.source,lt=f.get(G);if(lt){let tt=lt[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&P(A),Object.keys(lt).length===0&&f.delete(G)}n.remove(A)}function P(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let G=A.source,lt=f.get(G);delete lt[S.__cacheKey],a.memory.textures--}function q(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&L(G),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let xt=0;xt<S.__webglFramebuffer[tt].length;xt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][xt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=A.textures;for(let tt=0,xt=lt.length;tt<xt;tt++){let mt=n.get(lt[tt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(lt[tt])}n.remove(A)}let W=0;function Z(){W=0}function ut(){return W}function Et(A){W=A}function rt(){let A=W;return A>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function j(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function gt(A,S){let G=n.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let lt=A.image;if(lt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function Pt(A,S){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){dt(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function zt(A,S){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){dt(G,A,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function Mt(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){It(G,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Tt={[wo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},Me={[Ue]:i.NEAREST,[nl]:i.NEAREST_MIPMAP_NEAREST,[uh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Wt={[Ad]:i.NEVER,[yh]:i.ALWAYS,[Rd]:i.LESS,[xh]:i.LEQUAL,[Cd]:i.EQUAL,[vh]:i.GEQUAL,[Id]:i.GREATER,[Pd]:i.NOTEQUAL};function Jt(A,S){let G=S.magFilter,lt=S.minFilter;if(S.type===pn&&S.format!==ti&&S.format!==ai&&t.has("OES_texture_float_linear")===!1&&((G!==Ue||lt!==Ue&&lt!==nl)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ue,lt=lt!==Ue&&lt!==fn&&S.mipmaps.length>0?nl:Ue),i.texParameteri(A,i.TEXTURE_WRAP_S,Tt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Tt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Tt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Me[G]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Me[lt]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==uh&&S.minFilter!==rs||S.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ae(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I),C(S));let lt=S.source,tt=f.get(lt);tt===void 0&&(tt={},f.set(lt,tt));let xt=j(S);if(xt!==A.__cacheKey){tt[xt]===void 0&&(tt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[xt].usedTimes++;let mt=tt[A.__cacheKey];mt!==void 0&&(tt[A.__cacheKey].usedTimes--,mt.usedTimes===0&&P(S)),A.__cacheKey=xt,A.__webglTexture=tt[xt].texture}return G}function et(A,S,G){return Math.floor(Math.floor(A/G)/S)}function _t(A,S,G,lt){let xt=A.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,lt,S.data);else{xt.sort((Lt,U)=>Lt.start-U.start);let mt=0;for(let Lt=1;Lt<xt.length;Lt++){let U=xt[mt],K=xt[Lt],ot=U.start+U.count,ft=et(K.start,S.width,4),St=et(U.start,S.width,4);K.start<=ot+1&&ft===St&&et(K.start+K.count-1,S.width,4)===ft?U.count=Math.max(U.count,K.start+K.count-U.start):(++mt,xt[mt]=K)}xt.length=mt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Lt=0,U=xt.length;Lt<U;Lt++){let K=xt[Lt],ot=Math.floor(K.start/4),ft=Math.ceil(K.count/4),St=ot%S.width,At=Math.floor(ot/S.width),Y=ft,V=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,St,At,Y,V,G,lt,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function dt(A,S,G){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);let tt=ae(A,S),xt=S.source;e.bindTexture(lt,A.__webglTexture,i.TEXTURE0+G);let mt=n.get(xt);if(xt.version!==mt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let V=he.getPrimaries(he.workingColorSpace),ct=S.colorSpace===Mi?null:he.getPrimaries(S.colorSpace),st=S.colorSpace===Mi||V===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=x(S.image,!1,s.maxTextureSize);Q=Gt(S,Q);let vt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),U=b(S.internalFormat,vt,Lt,S.normalized,S.colorSpace,S.isVideoTexture);Jt(lt,S);let K,ot=S.mipmaps,ft=S.isVideoTexture!==!0,St=mt.__version===void 0||tt===!0,At=xt.dataReady,Y=y(S,Q);if(S.isDepthTexture)U=_(S.format===ai,S.type),St&&(ft?e.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,vt,Lt,null));else if(S.isDataTexture)if(ot.length>0){ft&&St&&e.texStorage2D(i.TEXTURE_2D,Y,U,ot[0].width,ot[0].height);for(let V=0,ct=ot.length;V<ct;V++)K=ot[V],ft?At&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,K.width,K.height,vt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,V,U,K.width,K.height,0,vt,Lt,K.data);S.generateMipmaps=!1}else ft?(St&&e.texStorage2D(i.TEXTURE_2D,Y,U,Q.width,Q.height),At&&_t(S,Q,vt,Lt)):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,vt,Lt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ft&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,U,ot[0].width,ot[0].height,Q.depth);for(let V=0,ct=ot.length;V<ct;V++)if(K=ot[V],S.format!==Xn)if(vt!==null)if(ft){if(At)if(S.layerUpdates.size>0){let st=Rh(K.width,K.height,S.format,S.type);for(let nt of S.layerUpdates){let Ut=K.data.subarray(nt*st/K.data.BYTES_PER_ELEMENT,(nt+1)*st/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,nt,K.width,K.height,1,vt,Ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,K.width,K.height,Q.depth,vt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,U,K.width,K.height,Q.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,K.width,K.height,Q.depth,vt,Lt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,U,K.width,K.height,Q.depth,0,vt,Lt,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ft&&St&&e.texStorage2D(i.TEXTURE_2D,Y,U,ot[0].width,ot[0].height);for(let V=0,ct=ot.length;V<ct;V++)K=ot[V],S.format!==Xn?vt!==null?ft?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,V,U,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?At&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,K.width,K.height,vt,Lt,K.data):e.texImage2D(i.TEXTURE_2D,V,U,K.width,K.height,0,vt,Lt,K.data)}else if(S.isDataArrayTexture)if(ft){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,U,Q.width,Q.height,Q.depth),At)if(S.layerUpdates.size>0){let V=Rh(Q.width,Q.height,S.format,S.type);for(let ct of S.layerUpdates){let st=Q.data.subarray(ct*V/Q.data.BYTES_PER_ELEMENT,(ct+1)*V/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,Q.width,Q.height,1,vt,Lt,st)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,Lt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,vt,Lt,Q.data);else if(S.isData3DTexture)ft?(St&&e.texStorage3D(i.TEXTURE_3D,Y,U,Q.width,Q.height,Q.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,Lt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,vt,Lt,Q.data);else if(S.isFramebufferTexture){if(St)if(ft)e.texStorage2D(i.TEXTURE_2D,Y,U,Q.width,Q.height);else{let V=Q.width,ct=Q.height;for(let st=0;st<Y;st++)e.texImage2D(i.TEXTURE_2D,st,U,V,ct,0,vt,Lt,null),V>>=1,ct>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let V=i.canvas;if(V.getAttribute("content")!=="drawable"&&V.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==V){V.appendChild(Q),d.add(S),V.onpaint=Ut=>{let ie=Ut.changedElements;for(let xe of d)ie.includes(xe.image)&&(xe.needsUpdate=!0)},V.requestPaint();return}let ct;try{ct=V.getElementImageDefaultSize(Q)}catch(Ut){if(Ut.name!=="InvalidStateError")throw Ut;V.requestPaint();return}let st=Math.ceil(ct.width),nt=Math.ceil(ct.height);if(st===0||nt===0)return;(St||A.__width!==st||A.__height!==nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,nt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=st,A.__height=nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:st,height:nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ft&&St){let V=$t(ot[0]);e.texStorage2D(i.TEXTURE_2D,Y,U,V.width,V.height)}for(let V=0,ct=ot.length;V<ct;V++)K=ot[V],ft?At&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,vt,Lt,K):e.texImage2D(i.TEXTURE_2D,V,U,vt,Lt,K);S.generateMipmaps=!1}else if(ft){if(St){let V=$t(Q);e.texStorage2D(i.TEXTURE_2D,Y,U,V.width,V.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Lt,Q)}else e.texImage2D(i.TEXTURE_2D,0,U,vt,Lt,Q);E(S)&&S.mipmapsAutoUpdate===!0&&M(lt),mt.__version=xt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function It(A,S,G){if(S.image.length!==6)return;let lt=ae(A,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let xt=n.get(tt);if(tt.version!==xt.__version||lt===!0){e.activeTexture(i.TEXTURE0+G);let mt=he.getPrimaries(he.workingColorSpace),J=S.colorSpace===Mi?null:he.getPrimaries(S.colorSpace),Q=S.colorSpace===Mi||mt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let vt=S.isCompressedTexture||S.image[0].isCompressedTexture,Lt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let nt=0;nt<6;nt++)!vt&&!Lt?U[nt]=x(S.image[nt],!0,s.maxCubemapSize):U[nt]=Lt?S.image[nt].image:S.image[nt],U[nt]=Gt(S,U[nt]);let K=U[0],ot=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),St=b(S.internalFormat,ot,ft,S.normalized,S.colorSpace),At=S.isVideoTexture!==!0,Y=xt.__version===void 0||lt===!0,V=tt.dataReady,ct=y(S,K);Jt(i.TEXTURE_CUBE_MAP,S);let st;if(S.isDepthTexture){if(St=_(S.format===ai,S.type),Y)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let nt=0;nt<6;nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,St,K.width,K.height,0,ot,ft,null)}else if(vt){At&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,St,K.width,K.height);for(let nt=0;nt<6;nt++){st=U[nt].mipmaps;for(let Ut=0;Ut<st.length;Ut++){let ie=st[Ut];S.format!==Xn?ot!==null?At?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,ie.width,ie.height,ot,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,St,ie.width,ie.height,0,ie.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,0,0,ie.width,ie.height,ot,ft,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut,St,ie.width,ie.height,0,ot,ft,ie.data)}}}else{if(st=S.mipmaps,At&&Y){st.length>0&&ct++;let nt=$t(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,St,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Lt){At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,U[nt].width,U[nt].height,ot,ft,U[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,St,U[nt].width,U[nt].height,0,ot,ft,U[nt].data);for(let Ut=0;Ut<st.length;Ut++){let xe=st[Ut].image[nt].image;At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,xe.width,xe.height,ot,ft,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,St,xe.width,xe.height,0,ot,ft,xe.data)}}else{At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ot,ft,U[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,St,ot,ft,U[nt]);for(let Ut=0;Ut<st.length;Ut++){let ie=st[Ut];At?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,0,0,ot,ft,ie.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ut+1,St,ot,ft,ie.image[nt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function yt(A,S,G,lt,tt,xt){let mt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),Q=b(G.internalFormat,mt,J,G.normalized,G.colorSpace),vt=n.get(S),Lt=n.get(G);if(Lt.__renderTarget=S,!vt.__hasExternalTextures){let U=Math.max(1,S.width>>xt),K=Math.max(1,S.height>>xt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,xt,Q,U,K,S.depth,0,mt,J,null):e.texImage2D(tt,xt,Q,U,K,0,mt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,tt,Lt.__webglTexture,0,_e(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,tt,Lt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let lt=S.depthTexture,tt=lt&&lt.isDepthTexture?lt.type:null,xt=_(S.stencilBuffer,tt),mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(S),xt,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(S),xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,A)}else{let lt=S.textures;for(let tt=0;tt<lt.length;tt++){let xt=lt[tt],mt=r.convert(xt.format,xt.colorSpace),J=r.convert(xt.type),Q=b(xt.internalFormat,mt,J,xt.normalized,xt.colorSpace);at(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(S),Q,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(A,S,G){let lt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(S.depthTexture);tt.__renderTarget=S;let xt=lt?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||xt.width!==S.width||xt.height!==S.height)&&(xt.width=S.width,xt.height=S.height,S.depthTexture.needsUpdate=!0),lt?Mt(S.depthTexture,0):gt(S.depthTexture,0);let mt=tt.__webglTexture,J=_e(S),Q=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,vt=S.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ti)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,mt,0);else if(S.depthTexture.format===ai)at(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(A){let S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let lt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",tt)};lt.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=lt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)Bt(S.__webglFramebuffer[lt],A,lt);else A.texture.mipmaps.length>0?Bt(S.__webglFramebuffer[0],A,0):Bt(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),jt(S.__webglDepthbuffer[lt],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,xt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),jt(S.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(A,S,G){let lt=n.get(A);S!==void 0&&yt(lt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Xt(A)}function ee(A){let S=A.texture,G=n.get(A),lt=n.get(S);A.addEventListener("dispose",N),C(A);let tt=A.textures,xt=A.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,a.memory.textures++),xt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(mt)for(let J=0,Q=tt.length;J<Q;J++){let vt=n.get(tt[J]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&at(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Q=tt[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let vt=r.convert(Q.format,Q.colorSpace),Lt=r.convert(Q.type),U=b(Q.internalFormat,vt,Lt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),K=_e(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)yt(G.__webglFramebuffer[J][Q],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else yt(G.__webglFramebuffer[J],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,Q=tt.length;J<Q;J++){let vt=tt[J],Lt=n.get(vt),U=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Lt.__webglTexture),Jt(U,vt),yt(G.__webglFramebuffer,A,vt,i.COLOR_ATTACHMENT0+J,U,0),E(vt)&&M(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),Jt(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)yt(G.__webglFramebuffer[Q],A,S,i.COLOR_ATTACHMENT0,J,Q);else yt(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,J,0);E(S)?M(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Xt(A)}function F(A){let S=A.textures;for(let G=0,lt=S.length;G<lt;G++){let tt=S[G];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let xt=R(A),mt=n.get(tt).__webglTexture;e.bindTexture(xt,mt),M(xt),e.unbindTexture()}}}let pe=[];function ne(A){if(A.samples>0){if(at(A)===!1){let S=A.textures,G=A.width,lt=A.height,tt=i.COLOR_BUFFER_BIT,xt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(A),J=S.length>1;if(J)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[vt]);let Lt=n.get(S[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,G,lt,0,0,G,lt,tt,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&pe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[vt]);let Lt=n.get(S[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _e(A){return Math.min(s.maxSamples,A.samples)}function at(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Gt(A,S){let G=A.colorSpace,lt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Sr&&G!==Mi&&(he.getTransfer(G)===ge?(lt!==Xn||tt!==gn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",G)),S}function $t(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=Z,this.getTextureUnits=ut,this.setTextureUnits=Et,this.setTexture2D=gt,this.setTexture2DArray=Pt,this.setTexture3D=zt,this.setTextureCube=Mt,this.rebindTextures=Nt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=at,this.dispose=z}function dv(i,t){function e(n,s=Mi){let r,a=he.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===_h)return i.RGB;if(n===Xn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===_l||n===xl||n===ra||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Dl||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===aa||n===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:fv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Hh,m={},x=e.getContextAttributes(),E=null,M=null,R=[],b=[],_=new pt,y=null,C=null,T=new dn;T.viewport=new we;let I=new dn;I.viewport=new we;let N=[T,I],L=new Qo,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let gt=R[j];return gt===void 0&&(gt=new Ds,R[j]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(j){let gt=R[j];return gt===void 0&&(gt=new Ds,R[j]=gt),gt.getGripSpace()},this.getHand=function(j){let gt=R[j];return gt===void 0&&(gt=new Ds,R[j]=gt),gt.getHandSpace()};function k(j){let gt=b.indexOf(j.inputSource);if(gt===-1)return;let Pt=R[gt];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,c||a),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function P(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",q);for(let j=0;j<R.length;j++){let gt=b[j];gt!==null&&(b[j]=null,R[j].disconnect(gt))}B=null,z=null,g.reset();for(let j in m)delete m[j];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,M=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",P),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,zt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?ai:ti,zt=x.stencil?as:Hn);let Tt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mn(u.textureWidth,u.textureHeight,{format:Xn,type:gn,depthTexture:new vi(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(j){for(let gt=0;gt<j.removed.length;gt++){let Pt=j.removed[gt],zt=b.indexOf(Pt);zt>=0&&(b[zt]=null,R[zt].disconnect(Pt))}for(let gt=0;gt<j.added.length;gt++){let Pt=j.added[gt],zt=b.indexOf(Pt);if(zt===-1){for(let Tt=0;Tt<R.length;Tt++)if(Tt>=b.length){b.push(Pt),zt=Tt;break}else if(b[Tt]===null){b[Tt]=Pt,zt=Tt;break}if(zt===-1)break}let Mt=R[zt];Mt&&Mt.connect(Pt)}}function W(j,gt){gt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(gt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let gt=j.near,Pt=j.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),L.near=I.near=T.near=gt,L.far=I.far=T.far=Pt,(B!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,z=L.far),L.layers.mask=j.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let zt=j.parent,Mt=L.cameras;W(L,zt);for(let Tt=0;Tt<Mt.length;Tt++)W(Mt[Tt],zt);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,L,zt)};function Z(j,gt,Pt){Pt===null?j.matrix.copy(gt.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(gt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(gt.projectionMatrix),j.projectionMatrixInverse.copy(gt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ao*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(j){return m[j]};let ut=null;function Et(j,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let zt=!1;Pt.length!==L.cameras.length&&(L.cameras.length=0,zt=!0);for(let Wt=0;Wt<Pt.length;Wt++){let Jt=Pt[Wt],ae=null;if(f!==null)ae=f.getViewport(Jt);else{let _t=d.getViewSubImage(u,Jt);ae=_t.viewport,Wt===0&&(t.setRenderTargetTextures(M,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(M))}let et=N[Wt];et===void 0&&(et=new dn,et.layers.enable(Wt),et.viewport=new we,N[Wt]=et),et.matrix.fromArray(Jt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Jt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ae.x,ae.y,ae.width,ae.height),Wt===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),zt===!0&&L.cameras.push(et)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Wt=d.getDepthInformation(Pt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<Pt.length;Wt++){let Jt=Pt[Wt].camera;if(Jt){let ae=m[Jt];ae||(ae=new Pr,m[Jt]=ae);let et=d.getCameraImage(Jt);ae.sourceTexture=et}}}}for(let Pt=0;Pt<R.length;Pt++){let zt=b[Pt],Mt=R[Pt];zt!==null&&Mt!==void 0&&Mt.update(zt,gt,c||a)}ut&&ut(j,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let rt=new ff;rt.setAnimationLoop(Et),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}},mv=new de,bf=new Kt;bf.set(-1,0,0,0,1,0,0,0,1);function gv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),E=x.envMap,M=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,t,e,n){let s={},r={};function a(x,E){let M=E.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,E){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(x,R);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let E=i.createBuffer(),M=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],M=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=M.length;b<_;b++){let y=M[b];if(Array.isArray(y))for(let C=0,T=y.length;C<T;C++)h(y[C],b,C,R);else h(y,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,M,R){if(u(x,E,M,R)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let y=0;for(let C=0;C<_.length;C++){let T=_[C],I=v(T,!0);d(T,x.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function d(x,E,M){typeof x=="number"||typeof x=="boolean"?E[M]=x:x.isMatrix3?(E[M]=x.elements[0],E[M+1]=x.elements[1],E[M+2]=x.elements[2],E[M+3]=0,E[M+4]=x.elements[3],E[M+5]=x.elements[4],E[M+6]=x.elements[5],E[M+7]=0,E[M+8]=x.elements[6],E[M+9]=x.elements[7],E[M+10]=x.elements[8],E[M+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-M),M):x.toArray(E,M)}function u(x,E,M,R){let b=x.value,_=E+"_"+M;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let y=R[_],C=!1;for(let T=0;T<b.length;T++)f(b[T],y,T)===!0&&(C=!0);return C}return f(b,R,_)}function f(x,E,M){if(E[M]===void 0)return typeof x=="number"||typeof x=="boolean"?E[M]=x:ArrayBuffer.isView(x)?E[M]=x.slice():E[M]=x.clone(),!0;{let R=E[M];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return E[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(x){let E=x.uniforms,M=0,R=16;for(let _=0,y=E.length;_<y;_++){let C=Array.isArray(E[_])?E[_]:[E[_]];for(let T=0,I=C.length;T<I;T++){let N=C[T],L=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(E[_])||Array.isArray(N.value),z=M;for(let P=0,q=L.length;P<q;P++){let W=L[P],Z=v(W,B),ut=M%R,Et=ut%Z.boundary,rt=ut+Et;M+=Et,rt!==0&&R-rt<Z.storage&&(M+=R-rt),P===0&&(z=M),M+=Z.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let b=M%R;return b>0&&(M+=R-b),x.__size=M,x.__cache={},this}function v(x,E){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let E=x.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function vv(){return oi===null&&(oi=new Ar(xv,16,16,Oi,Wn),oi.name="DFG_LUT",oi.minFilter=fn,oi.magFilter=fn,oi.wrapS=Jn,oi.wrapT=Jn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Xl=class{constructor(t={}){let{canvas:e=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([cl,ll,ol]),m=new Set([gn,Hn,Qs,as,sl,rl]),x=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,N=null,L=null,B=null,z=null;this._outputColorSpace=je;let k=0,P=0,q=null,W=-1,Z=null,ut=new we,Et=new we,rt=null,j=new Vt(0),gt=0,Pt=e.width,zt=e.height,Mt=1,Tt=null,Me=null,Wt=new we(0,0,Pt,zt),Jt=new we(0,0,Pt,zt),ae=!1,et=new Pi,_t=new Po,dt=!1,It=!1,yt=new de,jt=new D,Bt=new we,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function ee(){return q===null?Mt:1}let F=n;function pe(w,O){return e.getContext(w,O)}let ne,_e,at,Te,Gt,$t,A,S,G,lt,tt,xt,mt,J,Q,vt,Lt,U,K,ot,ft,St,At;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",nt,!1),F===null){let O="webgl2";if(F=pe(O,w),F===null)throw pe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(w){throw e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),qt("WebGLRenderer: "+w.message),w}function Y(){ne=new I_(F),ne.init(),ft=new dv(F,ne),_e=new v_(F,ne,t,ft),at=new hv(F,ne),_e.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),L=F.createFramebuffer(),B=F.createFramebuffer(),z=F.createFramebuffer(),Te=new N_(F),Gt=new jx,$t=new uv(F,ne,at,Gt,_e,ft,Te),A=new C_(T),S=new Lm(F),St=new __(F,S),G=new P_(F,S,Te,St),lt=new D_(F,G,S,St,Te),U=new U_(F,_e,$t),Q=new y_(Gt),tt=new Zx(T,A,ne,_e,St,Q),xt=new gv(T,Gt),mt=new Jx,J=new sv(ne),Lt=new g_(T,A,at,lt,p,l),vt=new cv(T,lt,_e),At=new _v(F,Te,_e,at),K=new x_(F,ne,Te),ot=new L_(F,ne,Te),Te.programs=tt.programs,T.capabilities=_e,T.extensions=ne,T.properties=Gt,T.renderLists=mt,T.shadowMap=vt,T.state=at,T.info=Te}v!==gn&&(C=new O_(v,e.width,e.height,o,s,r));let V=new Wh(T,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(Pt,zt,!1))},this.getSize=function(w){return w.set(Pt,zt)},this.setSize=function(w,O,$=!0){if(V.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=w,zt=O,e.width=Math.floor(w*Mt),e.height=Math.floor(O*Mt),$===!0&&(e.style.width=w+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Pt*Mt,zt*Mt).floor()},this.setDrawingBufferSize=function(w,O,$){Pt=w,zt=O,Mt=$,e.width=Math.floor(w*$),e.height=Math.floor(O*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===gn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ut)},this.getViewport=function(w){return w.copy(Wt)},this.setViewport=function(w,O,$,H){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,O,$,H),at.viewport(ut.copy(Wt).multiplyScalar(ee()).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,O,$,H){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,O,$,H),at.scissor(Et.copy(Jt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){at.setScissorTest(ae=w)},this.setOpaqueSort=function(w){Tt=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,$=!0){let H=0;if(w){let X=!1;if(q!==null){let bt=q.texture.format;X=g.has(bt)}if(X){let bt=q.texture.type,Ft=m.has(bt),wt=Lt.getClearColor(),Ct=Lt.getClearAlpha(),Ht=wt.r,Zt=wt.g,ce=wt.b;Ft?(x[0]=Ht,x[1]=Zt,x[2]=ce,x[3]=Ct,F.clearBufferuiv(F.COLOR,0,x)):(E[0]=Ht,E[1]=Zt,E[2]=ce,E[3]=Ct,F.clearBufferiv(F.COLOR,0,E))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),C!==null&&C.dispose(),Lt.dispose(),mt.dispose(),J.dispose(),$t.dispose(),Gt.dispose(),A.dispose(),lt.dispose(),G.dispose(),St.dispose(),At.dispose(),tt.dispose(),V.dispose(),V.removeEventListener("sessionstart",wi),V.removeEventListener("sessionend",cr),ui.stop()};function ct(w){w.preventDefault(),Sh("WebGLRenderer: Context Lost."),I=!0}function st(){Sh("WebGLRenderer: Context Restored."),I=!1;let w=Te.autoReset,O=vt.enabled,$=vt.autoUpdate,H=vt.needsUpdate,X=vt.type;Y(),Te.autoReset=w,vt.enabled=O,vt.autoUpdate=$,vt.needsUpdate=H,vt.type=X}function nt(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){let O=w.target;O.removeEventListener("dispose",Ut),ie(O)}function ie(w){xe(w),Gt.remove(w)}function xe(w){let O=Gt.get(w).programs;O!==void 0&&(O.forEach(function($){tt.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,$,H,X,bt){O===null&&(O=Xt);let Ft=X.isMesh&&X.matrixWorld.determinantAffine()<0,wt=ds(w,O,$,H,X);at.setMaterial(H,Ft);let Ct=$.index,Ht=1;if(H.wireframe===!0){if(Ct=G.getWireframeAttribute($),Ct===void 0)return;Ht=2}let Zt=$.drawRange,ce=$.attributes.position,kt=Zt.start*Ht,oe=(Zt.start+Zt.count)*Ht;bt!==null&&(kt=Math.max(kt,bt.start*Ht),oe=Math.min(oe,(bt.start+bt.count)*Ht)),Ct!==null?(kt=Math.max(kt,0),oe=Math.min(oe,Ct.count)):ce!=null&&(kt=Math.max(kt,0),oe=Math.min(oe,ce.count));let De=oe-kt;if(De<0||De===1/0)return;St.setup(X,H,wt,$,Ct);let Ae,be=K;if(Ct!==null&&(Ae=S.get(Ct),be=ot,be.setIndex(Ae)),X.isMesh)H.wireframe===!0?(at.setLineWidth(H.wireframeLinewidth*ee()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(X.isLine){let sn=H.linewidth;sn===void 0&&(sn=1),at.setLineWidth(sn*ee()),X.isLineSegments?be.setMode(F.LINES):X.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else X.isPoints?be.setMode(F.POINTS):X.isSprite&&be.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let sn=X._multiDrawStarts,Ot=X._multiDrawCounts,un=X._multiDrawCount,me=Ct?S.get(Ct).bytesPerElement:1,Vi=Gt.get(H).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)Vi.setValue(F,"_gl_DrawID",rn),be.render(sn[rn]/me,Ot[rn])}else if(X.isInstancedMesh)be.renderInstances(kt,De,X.count);else if($.isInstancedBufferGeometry){let sn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,sn);be.renderInstances(kt,De,Ot)}else be.render(kt,De)};function Ye(w,O,$,H){N!==null&&w.isNodeMaterial&&N.setObject(H,w),dt===!0&&Q.setState(w,$,!1),w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,zi(w,O,H),w.side=Di,w.needsUpdate=!0,zi(w,O,H),w.side=Nn):zi(w,O,H)}this.compile=function(w,O,$=null){$===null&&($=w),N!==null&&N.renderStart(w,O,$),b=J.get($),b.init(O),y.push(b),$.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),w!==$&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),It=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,It),dt===!0&&Q.setGlobalState(this.clippingPlanes,O),N!==null&&vt.render(b.state.shadowsArray,$,O);let H=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let wt=bt[Ft];Ye(wt,$,O,X),H.add(wt)}else Ye(bt,$,O,X),H.add(bt)}),b=y.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(w,O,$=null){let H=this.compile(w,O,$);return new Promise(X=>{function bt(){if(H.forEach(function(Ft){let Ct=Gt.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&H.delete(Ft)}),H.size===0){X(w);return}setTimeout(bt,10)}ne.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Be=null;function hs(w){Be&&Be(w)}function wi(){ui.stop()}function cr(){ui.start()}let ui=new ff;ui.setAnimationLoop(hs),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(w){Be=w,V.setAnimationLoop(w),w===null?ui.stop():ui.start()},V.addEventListener("sessionstart",wi),V.addEventListener("sessionend",cr),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(w,O);let $=V.enabled===!0&&V.isPresenting===!0,H=C!==null&&(q===null||$)&&C.begin(T,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(O),O=V.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,O,q),b=J.get(w,y.length),b.init(O),b.state.textureUnits=$t.getTextureUnits(),y.push(b),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?_t.setFromArrayCamera(O):et.setFromProjectionMatrix(yt,In,O.reversedDepth),It=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,It),R=mt.get(w,_.length),R.init(),_.push(R),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let Ft=T.xr.getDepthSensingMesh();Ft!==null&&hr(Ft,O,-1/0,T.sortObjects)}hr(w,O,0,T.sortObjects),R.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&R.sort(Tt,Me),Nt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Nt&&Lt.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Q.beginShadows();let X=b.state.shadowsArray;if(vt.render(X,w,O),dt===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){let Ft=R.opaque,wt=R.transmissive;if(b.setupLights(),O.isArrayCamera){let Ct=O.cameras;if(wt.length>0)for(let Ht=0,Zt=Ct.length;Ht<Zt;Ht++){let ce=Ct[Ht];Ra(Ft,wt,w,ce)}Nt&&Lt.render(w);for(let Ht=0,Zt=Ct.length;Ht<Zt;Ht++){let ce=Ct[Ht];hn(R,w,ce,ce.viewport)}}else wt.length>0&&Ra(Ft,wt,w,O),Nt&&Lt.render(w),hn(R,w,O)}q!==null&&P===0&&($t.updateMultisampleRenderTarget(q),$t.updateRenderTargetMipmap(q)),H&&C.end(T),w.isScene===!0&&w.onAfterRender(T,w,O),St.resetDefaultState(),W=-1,Z=null,y.pop(),y.length>0?(b=y[y.length-1],$t.setTextureUnits(b.state.textureUnits),dt===!0&&Q.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,N!==null&&N.renderEnd()};function hr(w,O,$,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ft=O.isArrayCamera?_t:et;if(!w.frustumCulled||w.intersectsFrustum(Ft)){H&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);let wt=lt.update(w),Ct=w.material;Ct.visible&&R.push(w,wt,Ct,$,Bt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ft=O.isArrayCamera?_t:et;if(!w.frustumCulled||w.intersectsFrustum(Ft)){let wt=lt.update(w),Ct=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Bt.copy(wt.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(Ct)){let Ht=wt.groups;for(let Zt=0,ce=Ht.length;Zt<ce;Zt++){let kt=Ht[Zt],oe=Ct[kt.materialIndex];oe&&oe.visible&&R.push(w,wt,oe,$,Bt.z,kt,O)}}else Ct.visible&&R.push(w,wt,Ct,$,Bt.z,null,O)}}}let bt=w.children;for(let Ft=0,wt=bt.length;Ft<wt;Ft++)hr(bt[Ft],O,$,H)}function hn(w,O,$,H){let{opaque:X,transmissive:bt,transparent:Ft}=w;b.setupLightsView($),dt===!0&&Q.setGlobalState(T.clippingPlanes,$),H&&at.viewport(ut.copy(H)),X.length>0&&ki(X,O,$),bt.length>0&&ki(bt,O,$),Ft.length>0&&ki(Ft,O,$),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ra(w,O,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let kt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Mn(1,1,{generateMipmaps:!0,type:kt?Wn:gn,minFilter:rs,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let bt=b.state.transmissionRenderTarget[H.id],Ft=H.viewport||ut;bt.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);let wt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(j),gt=T.getClearAlpha(),gt<1&&T.setClearColor(16777215,.5),T.clear(),Nt&&Lt.render($);let Zt=T.toneMapping;T.toneMapping=ri;let ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),dt===!0&&Q.setGlobalState(T.clippingPlanes,H),ki(w,$,H),$t.updateMultisampleRenderTarget(bt),$t.updateRenderTargetMipmap(bt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let oe=0,De=O.length;oe<De;oe++){let Ae=O[oe],{object:be,geometry:sn,material:Ot,group:un}=Ae;if(Ot.side===Nn&&be.layers.test(H.layers)){let me=Ot.side;Ot.side=tn,Ot.needsUpdate=!0,Ca(be,$,H,sn,Ot,un),Ot.side=me,Ot.needsUpdate=!0,kt=!0}}kt===!0&&($t.updateMultisampleRenderTarget(bt),$t.updateRenderTargetMipmap(bt))}T.setRenderTarget(wt,Ct,Ht),T.setClearColor(j,gt),ce!==void 0&&(H.viewport=ce),T.toneMapping=Zt}function ki(w,O,$){let H=O.isScene===!0?O.overrideMaterial:null;for(let X=0,bt=w.length;X<bt;X++){let Ft=w[X],{object:wt,geometry:Ct,group:Ht}=Ft,Zt=Ft.material;Zt.allowOverride===!0&&H!==null&&(Zt=H),wt.layers.test($.layers)&&Ca(wt,O,$,Ct,Zt,Ht)}}function Ca(w,O,$,H,X,bt){N!==null&&X.isNodeMaterial&&N.setObject(w,X),w.onBeforeRender(T,O,$,H,X,bt),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(T,O,$,H,w,bt),X.transparent===!0&&X.side===Nn&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,T.renderBufferDirect($,O,H,X,w,bt),X.side=Di,X.needsUpdate=!0,T.renderBufferDirect($,O,H,X,w,bt),X.side=Nn):T.renderBufferDirect($,O,H,X,w,bt),w.onAfterRender(T,O,$,H,X,bt)}function us(w){let O=0;for(let $ of w)$.texture!==null&&O++;return O}function zi(w,O,$){O.isScene!==!0&&(O=Xt);let H=Gt.get(w),X=b.state.lights,bt=b.state.shadowsArray,Ft=X.state.version,wt=tt.getParameters(w,X.state,bt,O,$,b.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(wt),Ht=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=A.get(w.envMap||H.environment,Zt),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",Ut),Ht=new Map,H.programs=Ht,H.programVariants=new Map);let ce=Ht.get(Ct);if(ce!==void 0){if(H.currentProgram===ce&&H.lightsStateVersion===Ft)return Pa(w,wt),ce}else wt.uniforms=tt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,$,wt),w.onBeforeCompile(wt,T),ce=tt.acquireProgram(wt,Ct),Ht.set(Ct,ce),H.uniforms=wt.uniforms;let kt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=Q.uniform),Pa(w,wt),H.needsLights=mn(w),H.lightsStateVersion=Ft,H.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.sunLights.value=X.state.sun,kt.sunLightShadows.value=X.state.sunShadow,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.sunShadowMatrix.value=X.state.sunShadowMatrix,kt.sunShadowCascade.value=X.state.sunShadowCascade,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=us(b.state.lightProbeGridArray),H.currentProgram=ce,H.uniformsList=null,ce}function dc(w,O,$,H,X){let bt=Gt.get(w),Ft=bt.currentProgram.id+","+H+","+X,wt=bt.programVariants.get(Ft);return wt===void 0?(wt=zi(w,O,$),bt.programVariants.set(Ft,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=X),wt}function Ia(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=er.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Pa(w,O){let $=Gt.get(w);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function ds(w,O,$,H,X){O.isScene!==!0&&(O=Xt),$t.resetTextureUnits();let bt=O.fog,Ft=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,wt=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:he.workingColorSpace,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ht=A.get(H.envMap||Ft,Ct),Zt=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ce=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),kt=!!$.morphAttributes.position,oe=!!$.morphAttributes.normal,De=!!$.morphAttributes.color,Ae=ri;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let be=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,sn=be!==void 0?be.length:0,Ot=Gt.get(H),un=b.state.lights;if(dt===!0&&(It===!0||w!==Z)){let Re=w===Z&&H.id===W;Q.setState(H,w,Re)}let me=!1,Vi=!1;H.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==un.state.version||X.isBatchedMesh&&Ot.batching===!1||!X.isBatchedMesh&&Ot.batching===!0||X.isBatchedMesh&&Ot.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ot.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ot.instancing===!1||!X.isInstancedMesh&&Ot.instancing===!0||X.isSkinnedMesh&&Ot.skinning===!1||!X.isSkinnedMesh&&Ot.skinning===!0||X.isInstancedMesh&&Ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ot.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ot.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ot.instancingMorph===!1&&X.morphTexture!==null||Ot.envMap!==Ht||H.fog===!0&&Ot.fog!==bt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Q.numPlanes||Ot.numIntersection!==Q.numIntersection)||Ot.vertexAlphas!==Zt||Ot.vertexTangents!==ce||Ot.morphTargets!==kt||Ot.morphNormals!==oe||Ot.morphColors!==De||Ot.morphTargetsCount!==sn||Ot.numLightProbeGrids!==us(b.state.lightProbeGridArray)?me=!0:(Ot.outputColorSpace!==wt||Ot.toneMapping!==Ae)&&(Vi=!0):(me=!0,Ot.__version=H.version);let rn=Ot.currentProgram;(me===!0||Vi===!0)&&(rn=Vi===!0?dc(H,O,X,wt,Ae):zi(H,O,X),N&&H.isNodeMaterial&&N.onUpdateProgram(H,rn,Ot));let La=!1,Ei=!1,Gi=!1,fe=rn.getUniforms(),$e=Ot.uniforms;if(at.useProgram(rn.program)&&(La=!0,Ei=!0,Gi=!0),H.id!==W&&(W=H.id,Ei=!0),La||Z!==w){at.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(F,"projectionMatrix",w.projectionMatrix),fe.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ge=fe.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,jt.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Ei=!0,Gi=!0)}if(Ot.needsLights&&(un.state.sunShadowMap.length>0&&fe.setValue(F,"sunShadowMap",un.state.sunShadowMap,$t),un.state.directionalShadowMap.length>0&&fe.setValue(F,"directionalShadowMap",un.state.directionalShadowMap,$t),un.state.spotShadowMap.length>0&&fe.setValue(F,"spotShadowMap",un.state.spotShadowMap,$t),un.state.pointShadowMap.length>0&&fe.setValue(F,"pointShadowMap",un.state.pointShadowMap,$t)),X.isSkinnedMesh){fe.setOptional(F,X,"bindMatrix"),fe.setOptional(F,X,"bindMatrixInverse");let Re=X.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),fe.setValue(F,"boneTexture",Re.boneTexture,$t))}X.isBatchedMesh&&(fe.setOptional(F,X,"batchingTexture"),fe.setValue(F,"batchingTexture",X._matricesTexture,$t),fe.setOptional(F,X,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",X._indirectTexture,$t),fe.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",X._colorsTexture,$t));let Fn=$.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&U.update(X,$,rn),(Ei||Ot.receiveShadow!==X.receiveShadow)&&(Ot.receiveShadow=X.receiveShadow,fe.setValue(F,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&($e.envMapIntensity.value=O.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=vv()),Ei){if(fe.setValue(F,"toneMappingExposure",T.toneMappingExposure),Ot.needsLights&&Se($e,Gi),bt&&H.fog===!0&&xt.refreshFogUniforms($e,bt),xt.refreshMaterialUniforms($e,H,Mt,zt,b.state.transmissionRenderTarget[w.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Re=M,Ge=0;for(let Zn of b.state.lightProbeGridArray)Zn.texture!==null&&(Re.textures[Ge]=Zn.texture,Re.min[Ge]=Zn.boundingBox.min,Re.max[Ge]=Zn.boundingBox.max,Re.resolution[Ge]=Zn.resolution,Re.intensity[Ge]=Zn.intensity,Ge++);for(let Zn in Re)Re[Zn].length=Ge;$e.probesSH.value=Re.textures,$e.probesMin.value=Re.min,$e.probesMax.value=Re.max,$e.probesResolution.value=Re.resolution,$e.probesIntensity.value=Re.intensity}er.upload(F,Ia(Ot),$e,$t)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(er.upload(F,Ia(Ot),$e,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(F,"center",X.center),fe.setValue(F,"modelViewMatrix",X.modelViewMatrix),fe.setValue(F,"normalMatrix",X.normalMatrix),fe.setValue(F,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Re=H.uniformsGroups;for(let Ge=0,Zn=Re.length;Ge<Zn;Ge++){let du=Re[Ge];At.update(du,rn),At.bind(du,rn)}}return rn}function Se(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function mn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,O,$){let H=Gt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=O,Gt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let $=Gt.get(w);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,$=0){q=w,k=O,P=$;let H=null,X=!1,bt=!1;if(w){let wt=Gt.get(w);if(wt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,wt.__webglFramebuffer),ut.copy(w.viewport),Et.copy(w.scissor),rt=w.scissorTest,at.viewport(ut),at.scissor(Et),at.setScissorTest(rt),W=-1;return}else if(wt.__webglFramebuffer===void 0)$t.setupRenderTarget(w);else if(wt.__hasExternalTextures)$t.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(wt.__boundDepthTexture!==Zt){if(Zt!==null&&Gt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let Ht=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?H=Ht[O][$]:H=Ht[O],X=!0):w.samples>0&&$t.useMultisampledRTT(w)===!1?H=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[$]:H=Ht,ut.copy(w.viewport),Et.copy(w.scissor),rt=w.scissorTest}else ut.copy(Wt).multiplyScalar(Mt).round(),Et.copy(Jt).multiplyScalar(Mt).round(),rt=ae;if($!==0&&(H=L),at.bindFramebuffer(F.FRAMEBUFFER,H)&&at.drawBuffers(w,H),at.viewport(ut),at.scissor(Et),at.setScissorTest(rt),X){let wt=Gt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,$)}else if(bt){let wt=O;for(let Ct=0;Ct<w.textures.length;Ct++){let Ht=Gt.get(w.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,Ht.__webglTexture,$,wt)}}else if(w!==null&&$!==0){let wt=Gt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,$)}W=-1};function Dn(w){let O=Gt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=_e.textureFormatReadable(w.format),O.__typeReadable=_e.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,$,H,X,bt,Ft,wt=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Ht=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);try{let Zt=w.textures[wt],ce=Zt.format,kt=Zt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+wt);let oe=Dn(Zt);if(oe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&$>=0&&$<=w.height-X&&F.readPixels(O,$,H,X,ft.convert(ce),ft.convert(kt),bt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,O,$,H,X,bt,Ft,wt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(O>=0&&O<=w.width-H&&$>=0&&$<=w.height-X){let Ht=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let Zt=w.textures[wt],ce=Zt.format,kt=Zt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+wt);let oe=Dn(Zt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(O,$,H,X,ft.convert(ce),ft.convert(kt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);let Ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Dd(F,Ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(De),F.deleteSync(Ae),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,$=0){let H=Math.pow(2,-$),X=Math.floor(w.image.width*H),bt=Math.floor(w.image.height*H),Ft=O!==null?O.x:0,wt=O!==null?O.y:0;$t.setTexture2D(w,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ft,wt,X,bt),at.unbindTexture()},this.copyTextureToTexture=function(w,O,$=null,H=null,X=0,bt=0){let Ft,wt,Ct,Ht,Zt,ce,kt,oe,De,Ae=w.isCompressedTexture?w.mipmaps[bt]:w.image;if($!==null)Ft=$.max.x-$.min.x,wt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,Zt=$.min.y,ce=$.isBox3?$.min.z:0;else{let fe=Math.pow(2,-X);Ft=Math.floor(w.width*fe),wt=Math.floor(w.height*fe),w.isDataArrayTexture?Ct=Ae.depth:w.isData3DTexture?Ct=Math.floor(Ae.depth*fe):Ct=1,Ht=0,Zt=0,ce=0}H!==null?(kt=H.x,oe=H.y,De=H.z):(kt=0,oe=0,De=0);let be=ft.convert(O.format),sn=ft.convert(O.type),Ot;O.isData3DTexture?($t.setTexture3D(O,0),Ot=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($t.setTexture2DArray(O,0),Ot=F.TEXTURE_2D_ARRAY):($t.setTexture2D(O,0),Ot=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let un=at.getParameter(F.UNPACK_ROW_LENGTH),me=at.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=at.getParameter(F.UNPACK_SKIP_PIXELS),rn=at.getParameter(F.UNPACK_SKIP_ROWS),La=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),at.pixelStorei(F.UNPACK_SKIP_ROWS,Zt),at.pixelStorei(F.UNPACK_SKIP_IMAGES,ce);let Ei=w.isDataArrayTexture||w.isData3DTexture,Gi=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let fe=Gt.get(w),$e=Gt.get(O),Fn=Gt.get(fe.__renderTarget),Re=Gt.get($e.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ge=0;Ge<Ct;Ge++)Ei&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,X,ce+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(O).__webglTexture,bt,De+Ge)),F.blitFramebuffer(Ht,Zt,Ht+Ft,Zt+wt,kt,oe,kt+Ft,oe+wt,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Gt.has(w)){let fe=Gt.get(w),$e=Gt.get(O);at.bindFramebuffer(F.READ_FRAMEBUFFER,B),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Fn=0;Fn<Ct;Fn++)Ei?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fe.__webglTexture,X,ce+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,X),Gi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,bt,De+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,bt),X!==0?F.blitFramebuffer(Ht,Zt,Ht+Ft,Zt+wt,kt,oe,kt+Ft,oe+wt,F.COLOR_BUFFER_BIT,F.NEAREST):Gi?F.copyTexSubImage3D(Ot,bt,kt,oe,De+Fn,Ht,Zt,Ft,wt):F.copyTexSubImage2D(Ot,bt,kt,oe,Ht,Zt,Ft,wt);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gi?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ot,bt,kt,oe,De,Ft,wt,Ct,be,sn,Ae.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ot,bt,kt,oe,De,Ae.width,Ae.height,Ct,be,Ae.data):F.texSubImage3D(Ot,bt,kt,oe,De,Ft,wt,Ct,be,sn,Ae):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,kt,oe,Ft,wt,be,sn,Ae.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,kt,oe,Ae.width,Ae.height,be,Ae.data):F.texSubImage2D(F.TEXTURE_2D,bt,kt,oe,Ft,wt,be,sn,Ae);at.pixelStorei(F.UNPACK_ROW_LENGTH,un),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),at.pixelStorei(F.UNPACK_SKIP_ROWS,rn),at.pixelStorei(F.UNPACK_SKIP_IMAGES,La),bt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ot),at.unbindTexture()},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&$t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),at.unbindTexture()},this.resetState=function(){k=0,P=0,q=null,at.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function $l(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=wf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);let p=wf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function wf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new yn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var yv=new Float64Array(1),WM=new Int32Array(yv.buffer);var Mv=()=>{let i=new URLSearchParams(location.search).get("quality");if(i)return{low:0,medium:1,high:2}[i]??1;try{if(sessionStorage.hxTier)return+sessionStorage.hxTier}catch{}let t=document.createElement("canvas").getContext("webgl2");if(!t)return-1;let e=t.getExtension("WEBGL_debug_renderer_info"),n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER)),s=t.getExtension("WEBGL_lose_context");s&&s.loseContext();let r=navigator.hardwareConcurrency||4,a=navigator.deviceMemory||4;return/swiftshader|llvmpipe|software|basic render/i.test(n)||a<=2||r<=2?0:matchMedia("(pointer: coarse)").matches?/Mali-(4|T|G3|G5[0-7])|Adreno \(TM\) [1-5]|Adreno \(TM\) 6[01]|PowerVR/i.test(n)||a<=3?0:1:/Intel.*(HD|UHD)|Mali|Adreno/i.test(n)?1:r>=8?2:1},Zl={tier:Mv()},ci=10217472,cn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ye=(i,t,e)=>i+(t-i)*e,Ie=(i,t,e)=>{let n=cn((e-i)/(t-i));return n*n*(3-2*n)},ua=i=>i<=0?0:i>=1?1:1-Math.cos(i*13)*Math.exp(-i*5.5)*(1-i),ve=(i,t=.5,e=0,n={})=>Zl.tier>0?new Gr({color:i,roughness:t,metalness:e,...n}):new Hr({color:i,...n}),it={white:ve(15988212,.55),silver:ve(12173507,.3,.7),dark:ve(1382683,.35,.3),black:ve(329223,.12,.4),lime:ve(ci,.45,0,{emissive:ci,emissiveIntensity:.35}),glow:new Sn({color:ci,toneMapped:!1}),glass:ve(2832960,.08,.6,{emissive:16763274,emissiveIntensity:0})},Sv=new Oe(1,1,1),ht=(i,t,e,n,s=0,r=0,a=0)=>{let o=new te(Sv,n);return o.scale.set(i,t,e),o.position.set(s,r,a),o.castShadow=i*t*e>.12,o.receiveShadow=!0,o},le=(i,...t)=>(i.add(...t),i),re=(i=0,t=0,e=0)=>{let n=new Fe;return n.position.set(i,t,e),n},qn=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d"),r=new Cr(n);return r.colorSpace=je,r.anisotropy=8,r.redraw=(...a)=>{e(s,i,t,...a),r.needsUpdate=!0},r.redraw(0),r},Un=(i,t,e,n=0,s=0,r=0)=>{let a=new te(new Ln(i,t),new Sn({map:e,toneMapped:!1}));return a.position.set(n,s,r),a},Tn=(i,t=700)=>`${t} ${i}px Saira, sans-serif`,Xh=(i,t,e)=>qn(Math.round(t*110),Math.round(e*110),(n,s,r)=>{n.fillStyle="#9be800",n.fillRect(0,0,s,r),n.strokeStyle="#000",n.lineWidth=r*.035,n.strokeRect(r*.08,r*.08,s-r*.16,r*.84),n.fillStyle="#000",n.textAlign="center",n.textBaseline="middle";let a=r*.52;for(n.font=Tn(a);n.measureText(i).width>s-r*.5&&a>8;)n.font=Tn(--a);n.fillText(i,s/2,r*.53)}),da=(i,t)=>{let e=new Map,n=[];i.traverse(a=>{a.isMesh&&!a.isInstancedMesh&&!a.material.map&&!a.children.length&&n.push(a)});let s=a=>(a.updateMatrix(),a.material.uuid+a.matrix.elements.map(o=>o.toFixed(3)).join()+(a.parent===i?"":a.visible));if(n.forEach(a=>e.set(a,s(a))),t)for(let a=0;a<14;a++){t(a*.83+.4,.016,cn(a/6),(a-7)/7);for(let o of[...e.keys()])s(o)!==e.get(o)&&e.delete(o)}let r=new Map;for(let a of e.keys()){let o=a.parent.uuid+a.material.uuid;r.has(o)||r.set(o,[]),r.get(o).push(a)}for(let a of r.values()){if(a.length<2)continue;let o=a.map(c=>{let h=c.geometry.clone();h.index&&(h=h.toNonIndexed());for(let d of Object.keys(h.attributes))/^(position|normal|uv)$/.test(d)||h.deleteAttribute(d);return h.applyMatrix4(c.matrix)});if(new Set(o.map(c=>Object.keys(c.attributes).sort().join())).size>1)continue;let l=new te($l(o),a[0].material);l.castShadow=a.some(c=>c.castShadow),l.receiveShadow=!0,a[0].parent.add(l),a.forEach(c=>c.removeFromParent())}};var Ef="data:image/jpeg;base64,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";var Tf={back:[[170,777],[179.25,766.3],[188.73,755.78],[198.43,745.46],[208.34,735.34],[218.46,725.43],[228.78,715.73],[239.3,706.25],[250,697],[262.91,686.39],[276.12,676.13],[289.6,666.21],[303.31,656.61],[317.24,647.31],[331.35,638.29],[345.61,629.52],[360,621],[374.48,612.74],[389.11,604.72],[403.89,596.98],[418.82,589.53],[433.9,582.39],[449.13,575.57],[464.49,569.1],[480,563],[493.73,558.09],[507.62,553.64],[521.63,549.54],[535.71,545.66],[549.83,541.88],[563.94,538.1],[578.01,534.17],[592,530],[606.12,525.76],[620.31,521.69],[634.51,517.63],[648.65,513.39],[662.65,508.82],[676.46,503.75],[690,498],[702.69,491.75],[715.07,484.9],[727.21,477.61],[739.2,470.02],[751.11,462.29],[763.01,454.57],[775,447],[787.15,439.29],[799.18,431.37],[811.15,423.37],[823.14,415.4],[835.23,407.6],[847.49,400.09],[860,393],[872.97,386.05],[886.03,379.26],[899.24,372.74],[912.61,366.61],[926.19,360.99],[940,356],[953.68,351.73],[967.53,347.97],[981.51,344.7],[995.6,341.95],[1009.77,339.71],[1024,338],[1012.54,322.11],[1003,305],[997.1,291.11],[992.46,276.71],[989,262],[986.52,245.46],[985.51,228.72],[986,212],[999.68,224.56],[1014.4,235.93],[1030,246],[1043.63,253.06],[1057.76,259.16],[1072,265],[1085.57,270.57],[1099.24,275.9],[1113,281],[1112.97,271.48],[1112,262],[1109.29,249.77],[1105,238],[1114.66,253.98],[1127,268],[1138.69,277],[1151.67,284.32],[1165,291],[1181.51,298.01],[1198.47,304.04],[1215,311],[1228.76,318.28],[1242.15,326.24],[1255,335],[1268.91,346.02],[1282,358],[1284,380],[1297.91,389.97],[1311,401],[1324.07,413.97],[1336,428],[1306,421],[1268,388],[1267.73,377.44],[1263,368],[1253.93,361.67],[1243,360],[1235.97,351.56],[1228,344],[1212.28,333.7],[1195,326],[1175.32,319.77],[1155,316],[1136.03,314.51],[1117,315],[1101.01,306.48],[1085,298],[1071.54,291.21],[1058.08,284.45],[1045,277],[1029.62,266.62],[1014.93,255.26],[1001,243],[1003.6,262.3],[1009,281],[1016.78,298.18],[1027,314],[1037.84,326.27],[1050.29,337.04],[1064,346],[1047.96,348.42],[1032.01,351.43],[1016.18,355.04],[1000.5,359.23],[985,364],[970.58,368.97],[956.32,374.4],[942.26,380.36],[928.47,386.87],[915,394],[900.67,402.6],[886.78,411.92],[873.25,421.78],[860,432],[847.58,442.5],[835.69,453.63],[824.01,465],[812.22,476.25],[800,487],[788.49,496.69],[776.95,506.41],[765.16,515.79],[752.92,524.44],[740,532],[725.56,538.59],[710.6,544.02],[695.34,548.69],[680,553],[665.53,556.51],[650.89,559.26],[636.14,561.57],[621.37,563.75],[606.63,566.12],[592,569],[577.84,572.25],[563.72,575.68],[549.64,579.28],[535.6,583.07],[521.62,587.04],[507.69,591.18],[493.81,595.5],[480,600],[466.52,604.58],[453.09,609.34],[439.72,614.26],[426.42,619.35],[413.18,624.6],[400,630],[386.9,635.48],[373.83,641.04],[360.81,646.73],[347.89,652.62],[335.09,658.76],[322.45,665.2],[310,672],[297.04,679.59],[284.27,687.53],[271.69,695.77],[259.29,704.28],[247.07,713.04],[235,722],[223.75,730.66],[212.66,739.53],[201.74,748.6],[190.98,757.87],[180.4,767.34]],body:[[60,937],[69.2,924.64],[78.68,912.49],[88.44,900.54],[98.45,888.81],[108.72,877.3],[119.24,866.03],[130,855],[143.27,842.13],[156.94,829.67],[170.97,817.59],[185.31,805.87],[199.93,794.48],[214.78,783.39],[229.81,772.57],[245,762],[263.42,749.66],[282.13,737.72],[301.12,726.2],[320.38,715.14],[339.91,704.57],[359.7,694.5],[379.73,684.97],[400,676],[418.21,668.5],[436.61,661.42],[455.17,654.77],[473.89,648.54],[492.75,642.75],[511.73,637.39],[530.82,632.48],[550,628],[570.42,624.28],[591.07,621.81],[611.85,620.13],[632.69,618.79],[653.51,617.36],[674.22,615.38],[694.74,612.41],[715,608],[730.37,604.05],[745.76,599.97],[760.97,595.36],[775.78,589.84],[790,583],[804.81,573.79],[818.79,563.28],[832.13,551.87],[845,540],[854.91,529.87],[864.15,519.12],[873.01,508],[881.75,496.78],[890.66,485.69],[900,475],[909.5,464.46],[918.97,453.84],[928.69,443.48],[938.93,433.75],[950,425],[964.08,416.06],[978.91,408.33],[994.29,401.68],[1010,396],[1024.62,391.71],[1039.51,388.35],[1054.59,385.84],[1069.78,384.09],[1085,383],[1101.06,382.58],[1117.15,382.98],[1133.21,384.18],[1149.18,386.19],[1165,389],[1148.87,388.89],[1132.72,389.74],[1116.64,391.55],[1100.7,394.31],[1085,398],[1069.4,402.47],[1054.02,407.76],[1039.12,414.17],[1025,422],[1012.65,430.87],[1001.17,440.93],[990.36,451.77],[980,463],[970.54,473.99],[961.58,485.42],[953.15,497.25],[945.28,509.46],[938,522],[956.06,513.82],[975,508],[989.84,505.2],[1004.91,503.85],[1020,504],[1040.28,506.62],[1060,512],[1078.09,519.85],[1095,530],[1110.88,542.52],[1125,557],[1141.54,553.34],[1158.22,550.34],[1175,548],[1193.28,546.13],[1211.64,545.04],[1230,545],[1244.16,545.69],[1258.3,546.93],[1272.38,548.82],[1286.3,551.48],[1300,555],[1313.7,558.99],[1327.32,563.5],[1340.29,569.26],[1352,577],[1363.48,587.01],[1373.37,598.56],[1379,612],[1379.1,629.16],[1373,645],[1359.45,657.36],[1342,663],[1353.6,652.37],[1360,638],[1358.98,621.91],[1352,607],[1339.75,596.32],[1323.63,590.04],[1307,585],[1291.11,580.41],[1274.82,577.29],[1258.27,575.36],[1241.62,574.36],[1225,574],[1209.95,574.29],[1194.91,575.31],[1179.92,576.92],[1165,579],[1151.12,581.34],[1137.31,584.13],[1123.6,587.35],[1110,591],[1098.52,577.93],[1085,567],[1068.18,557.96],[1050,552],[1032.62,549.42],[1015,549],[996.46,550.3],[978.08,553.47],[960,558],[946.02,562.79],[932.51,568.83],[919.32,575.71],[906.29,582.98],[893.23,590.22],[880,597],[866.12,603.89],[852.32,610.98],[838.46,617.92],[824.4,624.37],[810,630],[796.27,634.35],[782.35,638.04],[768.28,641.26],[754.14,644.18],[740,647],[721.66,650.16],[703.2,652.48],[684.64,654.24],[666.04,655.71],[647.43,657.15],[628.86,658.83],[610.37,661.03],[592,664],[568.79,668.64],[545.66,673.8],[522.64,679.47],[499.75,685.68],[477.02,692.43],[454.47,699.73],[432.12,707.58],[410,716],[391.93,723.37],[374.01,731.13],[356.25,739.26],[338.65,747.75],[321.22,756.58],[303.97,765.74],[286.89,775.22],[270,785],[255.78,793.64],[241.74,802.58],[227.87,811.78],[214.14,821.19],[200.51,830.76],[186.96,840.46],[173.47,850.22],[160,860],[147.27,869.32],[134.6,878.72],[122,888.21],[109.46,897.8],[96.99,907.47],[84.59,917.23],[72.26,927.07]],belly:[[440,755],[458.33,746.97],[476.9,739.44],[495.68,732.4],[514.64,725.88],[533.78,719.87],[553.07,714.38],[572.48,709.42],[592,705],[605.87,702.27],[619.81,699.9],[633.8,697.82],[647.83,695.96],[661.88,694.25],[675.95,692.62],[690,691],[704.27,689.57],[718.59,688.49],[732.92,687.57],[747.25,686.64],[761.55,685.52],[775.81,684.03],[790,682],[804.63,679.39],[819.21,676.44],[833.73,673.17],[848.17,669.58],[862.53,665.66],[876.8,661.42],[890.96,656.87],[905,652],[891.53,659.59],[877.73,666.63],[863.63,673.1],[849.27,678.99],[834.69,684.28],[819.92,688.95],[805,693],[789.42,696.23],[773.66,698.45],[757.77,700],[741.83,701.21],[725.88,702.43],[710,704],[695.24,705.65],[680.46,707.19],[665.67,708.68],[650.89,710.21],[636.12,711.84],[621.37,713.63],[606.66,715.66],[592,718],[572.75,721.48],[553.56,725.29],[534.43,729.43],[515.37,733.9],[496.38,738.69],[477.49,743.8],[458.69,749.24]],under:[[915,693],[930.16,690.03],[945.26,686.78],[960.31,683.25],[975.28,679.44],[990.18,675.36],[1005,671],[1019.31,666.25],[1033.44,660.97],[1047.48,655.43],[1061.53,649.91],[1075.67,644.67],[1090,640],[1103.98,635.92],[1118.03,632.04],[1132.16,628.43],[1146.36,625.17],[1160.64,622.34],[1175,620],[1189.19,618.18],[1203.44,616.78],[1217.74,615.79],[1232.06,615.22],[1246.39,615.06],[1260.71,615.32],[1275,616],[1260.75,617.07],[1246.52,618.45],[1232.32,620.13],[1218.16,622.12],[1204.05,624.41],[1190,627],[1176.24,629.93],[1162.58,633.28],[1148.99,636.94],[1135.46,640.83],[1121.96,644.86],[1108.48,648.95],[1095,653],[1080.82,657.48],[1066.74,662.28],[1052.68,667.18],[1038.58,671.93],[1024.38,676.29],[1010,680],[994.36,683.33],[978.62,686.2],[962.79,688.61],[946.9,690.54],[930.96,692.01]],jaw:[[1136,526],[1142.57,510.68],[1152.48,497.01],[1165,486],[1178.31,478.59],[1192.96,473.96],[1208,473],[1220.32,475.36],[1232,480],[1239.39,485.25],[1247,490],[1257.4,491.9],[1268,491],[1279.88,486.61],[1290,479],[1290.39,489.28],[1287,499],[1276.18,507.99],[1262,512],[1244.1,510.9],[1228,503],[1228.58,495.77],[1226,489],[1217.1,484.54],[1206,484],[1188.55,486.28],[1172,493],[1158.07,501.68],[1145.86,512.87]],nose:[[1336,434],[1330.45,440.08],[1326,447],[1323.78,454.68],[1321,462],[1314.8,467.86],[1307,471],[1299.11,470.46],[1292,467],[1300.8,463.92],[1308,458],[1312.32,450.5],[1314,442]],tooth:[[1232,468],[1243.82,465.04],[1256,465],[1266.37,467.43],[1276,472],[1269.44,479.93],[1260,484],[1252.85,483.51],[1246,481],[1238.01,475.56]],eye:[[1190,363],[1208.21,363.13],[1226,367],[1243.02,374.79],[1258,386],[1245.55,393.87],[1230.59,397.08],[1216,395],[1198.91,382.33]],ring:[[515,250],[525.23,239.33],[535.73,228.92],[546.5,218.77],[557.52,208.9],[568.78,199.3],[580.28,190],[592,181],[604.71,171.79],[617.7,162.96],[630.94,154.49],[644.4,146.36],[658.07,138.56],[671.91,131.08],[685.89,123.9],[700,117],[715.69,109.74],[731.57,102.87],[747.63,96.38],[763.84,90.29],[780.2,84.6],[796.69,79.32],[813.29,74.45],[830,70],[848.43,65.52],[866.99,61.43],[885.66,57.79],[904.42,54.68],[923.26,52.17],[942.15,50.34],[961.07,49.26],[980,49],[999.01,49.52],[1018.03,50.74],[1037.02,52.65],[1055.94,55.27],[1074.74,58.61],[1093.38,62.67],[1111.82,67.46],[1130,73],[1148.63,79.56],[1167.01,86.94],[1185.08,95.09],[1202.84,103.98],[1220.24,113.55],[1237.25,123.77],[1253.85,134.6],[1270,146],[1286.25,158.41],[1302.05,171.47],[1317.36,185.16],[1332.12,199.44],[1346.31,214.3],[1359.88,229.69],[1372.79,245.6],[1385,262],[1395.22,276.85],[1404.97,292.08],[1414.2,307.65],[1422.87,323.55],[1430.92,339.75],[1438.33,356.24],[1445.04,373],[1451,390],[1455.82,405.78],[1460.07,421.76],[1463.73,437.91],[1466.8,454.19],[1469.27,470.57],[1471.14,487.03],[1472.38,503.51],[1473,520],[1473,536.41],[1472.41,552.85],[1471.22,569.28],[1469.42,585.66],[1467,601.96],[1463.96,618.14],[1460.3,634.17],[1456,650],[1450.47,667.26],[1444.14,684.29],[1437.04,701.04],[1429.23,717.5],[1420.77,733.65],[1411.71,749.47],[1402.1,764.93],[1392,780],[1377.92,799.22],[1362.84,817.79],[1346.83,835.63],[1329.96,852.7],[1312.27,868.93],[1293.84,884.27],[1274.73,898.64],[1255,912],[1272.86,897.43],[1290.11,882.03],[1306.69,865.85],[1322.55,848.93],[1337.66,831.34],[1351.97,813.12],[1365.43,794.33],[1378,775],[1387.45,759.16],[1396.38,742.97],[1404.77,726.46],[1412.56,709.66],[1419.72,692.59],[1426.21,675.27],[1431.98,657.74],[1437,640],[1440.48,625.9],[1443.59,611.68],[1446.3,597.36],[1448.55,582.96],[1450.29,568.5],[1451.48,554.01],[1452.06,539.5],[1452,525],[1451.17,509.04],[1449.6,493.1],[1447.32,477.22],[1444.39,461.44],[1440.83,445.79],[1436.69,430.3],[1432,415],[1426.14,398.31],[1419.52,381.86],[1412.19,365.68],[1404.17,349.8],[1395.51,334.26],[1386.24,319.1],[1376.39,304.33],[1366,290],[1354.3,275.21],[1341.92,260.92],[1328.9,247.16],[1315.31,233.94],[1301.17,221.29],[1286.55,209.24],[1271.47,197.8],[1256,187],[1240.22,176.97],[1223.99,167.64],[1207.35,158.98],[1190.37,150.97],[1173.09,143.6],[1155.56,136.82],[1137.85,130.63],[1120,125],[1101.72,119.9],[1083.23,115.47],[1064.58,111.7],[1045.79,108.56],[1026.91,106.04],[1007.96,104.11],[988.98,102.78],[970,102],[950.52,101.87],[931.04,102.47],[911.56,103.75],[892.12,105.62],[872.72,108.05],[853.39,110.96],[834.15,114.3],[815,118],[799.08,121.37],[783.22,125.04],[767.43,129.02],[751.72,133.33],[736.1,137.96],[720.6,142.95],[705.23,148.29],[690,154],[675.6,159.81],[661.33,165.96],[647.2,172.43],[633.2,179.19],[619.33,186.22],[605.6,193.5],[592,201],[578.81,208.58],[565.75,216.39],[552.83,224.45],[540.06,232.74],[527.45,241.26]],p1:[[358,282],[586,282],[586,532],[570.6,535.46],[555.27,539.24],[540.02,543.35],[524.85,547.79],[509.79,552.54],[494.83,557.61],[480,563],[464.2,569.14],[448.54,575.64],[433.02,582.5],[417.65,589.71],[402.46,597.28],[387.44,605.18],[372.62,613.43],[358,622]],p2:[[358,786],[371.53,780.79],[385.11,775.72],[398.76,770.81],[412.45,766.05],[426.2,761.45],[440,757],[457.99,751.45],[476.07,746.16],[494.23,741.14],[512.46,736.38],[530.76,731.88],[549.12,727.65],[567.54,723.69],[586,720],[586,918],[358,918]],p3:[[913,694],[929.29,692.97],[945.55,691.48],[961.77,689.54],[977.94,687.14],[994.02,684.3],[1010,681],[1024.36,677.63],[1038.65,673.9],[1052.85,669.8],[1066.94,665.34],[1080.91,660.53],[1094.76,655.36],[1108.46,649.85],[1122,644],[1122,918],[913,918]]};var Yn=(i,t,e,n,s=0,r=0,a=0,o=24)=>{let l=new te(new Vn(i,t,e,o),n);return l.position.set(s,r,a),l.castShadow=l.receiveShadow=!0,l};function qh(i,t){let e=new Fe,n=1/300,s=ve(14672869,.2,1),r=ve(16777215,.24,.7),a=new Sn({color:11861818,toneMapped:!1,fog:!1});t&&[s,r].forEach(c=>{c.emissive.set(14674148),c.emissiveIntensity=.95,c.fog=!1});let l=r.clone();t&&(l.fog=!1),l.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vX=position.x;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vX;`).replace("#include <color_fragment>",`#include <color_fragment>
float tl=1.-smoothstep(-.42,-.1,vX); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),tl);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(.2,.5,0.),tl);`)};for(let[c,h]of Object.entries(Tf)){let d=c[0]==="p"&&c.length===2,u=c==="ring",f=new Ys(new Ji(h.map(([v,g])=>new pt((v-765)*n,(484-g)*n))),{depth:d?.22:.13,bevelThickness:.022,bevelSize:.012,bevelOffset:-.009,bevelSegments:2,curveSegments:1});f.translate(0,0,d?0:u?.04:.24);let p=new te(f,c==="body"?l:c==="eye"?a:d||u?s:r);p.castShadow=!t,e.add(p)}return e.scale.setScalar(i),e}function Af(){let i=re(),t=1.72;le(i,ht(9.6,6.6,.5,it.black,0,4.1,0),ht(10.6,.8,2.6,it.white,0,.4,.2),ht(9.6,.07,.56,it.glow,0,.84,0));let e=qh(t);e.position.set(0,4.15,.32),i.add(e);let n=ve(16777215,.4,0,{transparent:!0});return{g:i,tick(s){e.position.y=4.15+Math.sin(s*1.4)*.03}}}function Rf(){let i=re(),t=[],e=9;i.add(ht(8.4,.5,8.4,it.white,0,.25,0),ht(2.2,13,2.2,it.glass,0,6.5,0));for(let l=0;l<e;l++){let c=re(0,1.15+l*1.32,0),h=5.6-l%3*.55;le(c,ht(h,.95,h,l%4===2?it.dark:it.white),ht(h+.25,.1,h+.25,l%4===2?it.glow:it.silver,0,.56,0),ht(h*.86,.42,h+.05,it.glass)),t.push(c),i.add(c)}let n=["Sales","Stock","Staff"],s=n.map((l,c)=>qn(420,280,(h,d,u,f)=>{if(h.fillStyle="#060909",h.fillRect(0,0,d,u),h.fillStyle="#9be800",h.fillRect(0,0,d,10),h.fillStyle="#fff",h.font=Tn(38),h.textAlign="left",h.fillText(l,26,64),c===0)for(let p=0;p<8;p++){let v=40+90*Math.abs(Math.sin(p*1.3+f*.6));h.fillStyle=p===7?"#9be800":"#59666a",h.fillRect(26+p*46,u-26-v,32,v)}if(c===1&&["Chairs","Desks","Lamps"].forEach((p,v)=>{let g=.35+.5*Math.abs(Math.sin(f*.4+v*1.7));h.fillStyle="#c8d0d2",h.font=Tn(26,500),h.fillText(p,26,116+v*54),h.fillStyle="#2b3336",h.fillRect(140,97+v*54,250,20),h.fillStyle=g<.45?"#ff7a45":"#9be800",h.fillRect(140,97+v*54,250*g,20)}),c===2)for(let p=0;p<10;p++){let v=(p*7+Math.floor(f*.7))%5;h.fillStyle=v?"#9be800":"#3a4447",h.beginPath(),h.arc(56+p%5*76,130+Math.floor(p/5)*78,26,0,7),h.fill()}})),r=s.map((l,c)=>{let h=re();return le(h,ht(4.05,2.75,.14,it.black),Un(3.9,2.6,l,0,0,.08)),i.add(h),h}),a=[[-3.6,3.6,4.1,.25],[3.3,5.6,4,-.25],[-2.7,8,3.8,.2]],o=-1;return{g:i,tick(l,c,h){t.forEach((d,u)=>{let f=ua(cn(h*2.1-u*.11)),p=u%2?1:-1;d.position.x=(1-f)*9*p,d.position.y=1.15+u*1.32+(1-cn(f))*1.5,d.scale.setScalar(Math.max(.001,cn(f*1.4))),d.rotation.y=(1-f)*1.2*p}),r.forEach((d,u)=>{let f=Ie(.62+u*.1,.8+u*.1,h),p=a[u];d.position.set(p[0],p[1]+Math.sin(l*1.1+u*2)*.12,p[2]*f),d.rotation.y=p[3],d.scale.setScalar(Math.max(.001,f))}),h>.3&&l-o>.12&&(o=l,s.forEach(d=>d.redraw(l)))}}}function Cf(){let i=re(),t=[["#f3d9c9","#c4472b","#2b1510","Fresh from the oven","Bakery"],["#0b3d3a","#ff8a5b","#eafaf4","Stay by the lake","Hotel"],["#e9ecff","#3346d3","#10143a","Furniture that lasts","Furniture"]],e=(l,c,h,d,u)=>{let f=Math.floor(d/3.2)%3,p=d/3.2%1,v=([g,m,x,E,M],R)=>{l.save(),l.translate(0,R),l.fillStyle=g,l.fillRect(0,0,c,h);let b=c/(u?300:900);l.fillStyle=x,l.textAlign="left",l.font=Tn(30*b),l.fillText(M,40*b,(u?96:116)*b),u||(l.font=Tn(20*b,500),l.fillText("Shop     About     Contact",570*b,114*b)),l.font=Tn((u?42:76)*b,750);let _=(u?160:220)*b,y="";for(let C of E.split(" "))l.measureText(y+C).width>(u?230:440)*b&&(l.fillText(y,40*b,_),_+=(u?44:78)*b,y=""),y+=C+" ";if(l.fillText(y,40*b,_),l.fillStyle=m,l.fillRect(40*b,_+28*b,150*b,48*b),u)l.fillRect(30*b,_+100*b,240*b,150*b);else{l.beginPath(),l.arc(700*b,300*b,135*b,0,7),l.fill(),l.globalAlpha=.5;for(let C=0;C<4;C++)l.fillRect((40+C*212)*b,478*b,186*b,130*b);l.globalAlpha=1}l.restore()};v(t[f],0),p>.86&&v(t[(f+1)%3],h*(1-Ie(.86,1,p))),u?(l.fillStyle="#000",l.fillRect(c*.33,0,c*.34,c*.07)):(l.fillStyle="#101415",l.fillRect(0,0,c,52),["#ff7a45","#d6dcde","#9be800"].forEach((g,m)=>{l.fillStyle=g,l.beginPath(),l.arc(30+m*30,26,9,0,7),l.fill()}),l.fillStyle="#2c3436",l.fillRect(130,12,c-170,28))},n=qn(900,600,(l,c,h,d)=>e(l,c,h,d)),s=qn(300,600,(l,c,h,d)=>e(l,c,h,d+1.1,1));le(i,ht(10.6,.4,7,it.white,0,.2,0),ht(9.4,8,4.4,it.white,0,4.2,-1.2),ht(9.6,.3,5,it.silver,0,8.3,-1.2),ht(8.9,6.05,.3,it.black,0,5.05,1.12),Un(8.6,5.75,n,0,5.05,1.29));for(let l=0;l<9;l++){let c=ht(1.01,.12,1.5,l%2?it.white:it.lime,-4.04+l*1.01,1.95,1.7);c.rotation.x=.32,i.add(c)}le(i,ht(8.6,1.4,.1,it.glass,0,1.05,1.05));let r=re(5.2,3.4,3.1);le(r,ht(2.35,4.6,.26,it.black),Un(2.12,4.3,s,0,0,.14)),r.rotation.y=-.22,i.add(r);let a=[0,1,2,3].map(l=>{let c=re();le(c,ht(.5,.42,.5,l%2?it.lime:ve(12884588,.8),0,-.4,0),ht(.62,.12,.3,it.dark));for(let h of[-1,1])for(let d of[-1,1]){let u=ht(.5,.025,.06,it.silver,h*.38,.1,d*.3);u.userData.r=1,c.add(u)}return i.add(c),c}),o=-1;return{g:i,tick(l,c,h){r.position.y=3.4+Math.sin(l*1.2)*.14,r.rotation.y=-.22+Math.sin(l*.7)*.1,a.forEach((d,u)=>{let f=(l*.13+u/4)%1;d.position.set(ye(-3+u*1.6,-9+u*7,f),1.3+Math.sin(f*Math.PI*.6)*10,2.4+f*9),d.rotation.set(-.15,f*2,Math.sin(l*2+u)*.1),d.scale.setScalar(Ie(0,.08,f)*(1-Ie(.9,1,f))+.001),d.children.forEach(p=>{p.userData.r&&(p.rotation.y=l*30)})}),h>.3&&l-o>(l/3.2%1>.84?.03:.4)&&(o=l,n.redraw(l),s.redraw(l))}}}function If(){let i=re(),t=11.4,e=1.5,n=2.4;le(i,ht(13,.5,8.4,it.white,0,.25,0),ht(12.4,.06,.1,it.glow,0,.53,4.1),ht(t,.5,1.5,it.dark,0,1.15,1),ht(t,.12,1.7,it.silver,0,.92,1));for(let f=0;f<4;f++)i.add(ht(.25,.7,1.3,it.silver,-4.5+f*3,.6,1));let s=[];for(let f=0;f<24;f++){let p=ht(.09,.06,1.42,it.silver,0,1.41,1);s.push(p),i.add(p)}let r=f=>{let p=re(f,.5,-1.6),v=re(0,.75,0),g=re(0,.25,0),m=re(0,2.3,0),x=re(0,2,0);return le(p,Yn(.62,.78,.75,it.dark,0,.37,0),v),le(v,Yn(.5,.55,.4,it.lime),g),le(g,ht(.5,2.5,.5,it.white,0,1.15,0),Yn(.36,.36,.66,it.dark,0,2.3,0),m),g.children[1].rotation.z=Math.PI/2,le(m,ht(.36,2,.36,it.lime,0,1,0),x),le(x,ht(.5,.22,.5,it.dark),ht(.08,.36,.3,it.silver,-.2,.25,0),ht(.08,.36,.3,it.silver,.2,.25,0)),i.add(p),{y:v,u:g,f:m,h:x}},a=[r(-2.4),r(2.4)],o=ve(12160867,.85),l=[];for(let f=0;f<5;f++){let p=re(0,1.9,1);le(p,ht(.95,.8,.95,o));let v=ht(1,.16,1,it.lime,0,.44,0),g=ht(.5,.4,.02,it.white,0,.02,.49);le(p,v,g),i.add(p),l.push([p,v,g])}let c=re(0,.5,1);le(c,ht(.3,2.9,.3,it.white,0,1.45,-1.05),ht(.3,2.9,.3,it.white,0,1.45,1.05),ht(.4,.35,2.5,it.white,0,3,0),ht(.06,.06,1.8,it.glow,0,2.8,0)),i.add(c);let h=new te(new Oe(.05,1.9,1.8),new Sn({color:ci,transparent:!0,opacity:.3,blending:is,depthWrite:!1}));h.position.set(0,2.35,1),i.add(h);let d=qn(520,150,(f,p,v,g)=>{f.fillStyle="#060909",f.fillRect(0,0,p,v),f.fillStyle="#fff",f.font=Tn(44,600),f.textAlign="left",f.fillText("Orders finished",28,94),f.fillStyle="#9be800",f.textAlign="right",f.font=Tn(78),f.fillText(String(g),p-28,104)});le(i,ht(5.4,1.65,.16,it.black,0,6.2,-2.6),Un(5.2,1.5,d,0,6.2,-2.51),ht(.16,5.6,.16,it.silver,-2.2,2.9,-2.7),ht(.16,5.6,.16,it.silver,2.2,2.9,-2.7));let u=0;return{g:i,tick(f){let p=f*e;s.forEach((g,m)=>{g.position.x=(m*t/24+p)%t-t/2}),l.forEach(([g,m,x],E)=>{let M=(E*n+p)%(n*5)-n*2.5;g.position.x=M,g.visible=Math.abs(M)<5.6,m.visible=M>-2.35,x.visible=M>2.45}),a.forEach((g,m)=>{let x=m?2.4:-2.4,E=((p-x-n*2.5)%n+n)%n/n,M=Math.max(Ie(.72,.97,E),1-Ie(.03,.3,E));g.y.rotation.y=ye(m?-1.5:1.5,0,M),g.u.rotation.x=ye(-.25,.32,M),g.f.rotation.x=ye(1.25,1.72,M),g.h.rotation.x=ye(.4,1.05,M)}),h.material.opacity=.18+.25*Math.abs(Math.sin(f*6));let v=120+Math.floor(p/n)%800;v!==u&&d.redraw(u=v)}}}var Pf=()=>new Qe({uniforms:{t:{value:0},o:{value:Math.random()},a:{value:1}},transparent:!0,depthWrite:!1,blending:is,vertexShader:"varying float u; void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,o,a; varying float u; void main(){float d=fract(t*.45+o-u); float g=smoothstep(.8,1.,1.-d); gl_FragColor=vec4(vec3(.5,1.,.05)*(.28+g*1.6)*a,1.);}"});function Lf(){let i=re(),t=[],e=[];le(i,ht(10,.5,8,it.white,0,.25,0),Yn(.5,1.5,12,it.white,0,6.4,0,8),Yn(.12,.3,3.6,it.silver,0,14,0,8),new te(new Gn(.32,16,12),it.glow)),i.children[3].position.y=15.8;for(let c=0;c<3;c++){let h=new te(new Vr(2.7-c*.55,.13,8,48),c===1?it.glow:it.silver);h.rotation.x=Math.PI/2;let d=re(0,5.4+c*2.5,0);d.add(h);for(let u=0;u<3;u++){let f=u*2.094;d.add(ht(.7,.55,.7,it.dark,Math.cos(f)*(2.7-c*.55),0,Math.sin(f)*(2.7-c*.55)))}i.add(d),t.push(d)}let n=new Vt(ci),s=new Vt(2831152),r=new de,a=new bn(new Oe(.11,.1,.03),new Sn({toneMapped:!1}),120),o=0;for(let c=0;c<5;c++){let h=re(-4+c*2,.5,2.6);h.add(ht(1.5,3,1.3,it.dark,0,1.5,0));for(let d=0;d<6;d++){h.add(ht(1.2,.05,.02,it.silver,0,.45+d*.45,.66));for(let u=0;u<4;u++)a.setMatrixAt(o,r.makeTranslation(-4+c*2-.45+u*.2,1.12+d*.4,3.27)),a.setColorAt(o++,s)}i.add(h)}for(let c=0;c<11;c++){let h=c*.571+.2,d=15+c%4*6,u=Pf();i.add(new te(new Zs(new Ki(new D(0,15.8,0),new D(Math.cos(h)*d*.5,21+c%3*3,Math.sin(h)*d*.5),new D(Math.cos(h)*d,2+c%5*1.6,Math.sin(h)*d)),40,.045,5),u)),e.push(u)}a.frustumCulled=!1,i.add(a);let l=0;return{g:i,tick(c,h,d,u){if(t.forEach((f,p)=>{f.rotation.y=c*(p%2?-.7:.5)}),e.forEach(f=>{f.uniforms.t.value=c,f.uniforms.a.value=(.35+d*.65)*(1-Ie(.35,.8,u))}),c-l>.14){l=c;for(let f=0;f<120;f++)Math.random()<.25&&a.setColorAt(f,Math.random()<.6?n:s);a.instanceColor.needsUpdate=!0}}}}var Ev=[["const core = new Engine({","  mode: 'realtime',","  nodes: 12","})","","core.link(systems)","core.on('data', d => {","  render(d.stream)","})","await core.start()"],["export function build(app) {","  const plan = design(app)","  const code = write(plan)","","  test(code)","  if (code.ok) {","    ship(code)","  }","  return monitor(app)","}"]];function Nf(){let i=re(),t=re(0,6.1,0),e=re(),n=ve(14675686,.08,.2,{transparent:!0,opacity:.36,emissive:ci,emissiveIntensity:.12});le(i,ht(10.6,.5,8,it.white,0,.25,0),Yn(3.3,3.7,.7,it.dark,0,.85,0,40),Yn(3.36,3.36,.06,it.glow,0,1.2,0,40),Yn(3.14,3.14,.1,it.dark,0,1.22,0,40),Yn(.5,1.7,1.3,it.silver,0,1.85,0,6),t);let s=new te(new Oe(2,2,2),n),r=new te(new $s(.62),it.glow),a=new Vs(new Hs(new Oe(2.02,2.02,2.02)),new Zi({color:15400912}));s.add(a),le(t,e,s,r);let o=3.55,l=new ts(o,0).getAttribute("position"),c=[];for(let y=0;y<l.count;y++){let C=new D().fromBufferAttribute(l,y);c.some(T=>T.distanceTo(C)<.1)||c.push(C)}let h=ve(13226707,.16,.9);c.forEach(y=>{let C=new te(new Gn(.34,20,14),h);C.position.copy(y),C.castShadow=!0,e.add(C)});let d=[],u=(y,C,T)=>{let I=new Zs(new Xs(y,C),1,T,5),N=I.getAttribute("uv"),L=Math.random();for(let B=0;B<N.count;B++)N.setX(B,N.getX(B)+L);d.push(I)};c.forEach((y,C)=>{u(new D,y,.028),c.forEach((T,I)=>{I>C&&y.distanceTo(T)<o*1.1&&u(y,T,.045)})});let f=Pf();e.add(new te($l(d),f));let p=re(0,12.1,0),v=ve(16777215,.75,0,{emissive:12574975,emissiveIntensity:.12});[[0,.35,0,1.55],[-1.65,-.1,.1,1.1],[1.6,-.05,0,1.2],[-2.8,-.45,0,.75],[2.85,-.4,0,.8],[.5,-.2,.9,1.1],[-.8,-.3,-.8,1.05]].forEach(([y,C,T,I])=>{let N=new te(new Gn(I,22,16),v);N.position.set(y,C,T),N.scale.y=.82,N.castShadow=!0,p.add(N)}),i.add(p);let g=42,m=new bn(new Oe(.07,.36,.07),it.glow,g),x=new de;m.frustumCulled=!1,i.add(m);let E=Ev.map((y,C)=>{let T=qn(620,440,(N,L,B,z)=>{N.fillStyle="#0a1412",N.fillRect(0,0,L,B),N.fillStyle="#24312f",N.fillRect(0,0,L,46),["#9be800","#e8eeee","#6f7d7c"].forEach((q,W)=>{N.fillStyle=q,N.beginPath(),N.arc(28+W*28,23,8,0,7),N.fill()}),N.font="500 27px ui-monospace, Menlo, Consolas, monospace",N.textAlign="left";let k=y.join(`
`),P=Math.floor((z*16+C*60)%(k.length+70));P=Math.min(P,k.length),k.slice(0,P).split(`
`).forEach((q,W,Z)=>{N.fillStyle=/^(const|export|await|  const|  if|  return)/.test(q)?"#c9ff7a":"#b8d6c4",N.fillText(q+(W===Z.length-1&&z%1<.6?"\u258C":""),28,88+W*34)})}),I=re();return le(I,ht(4.55,3.27,.12,it.black),Un(4.4,3.12,T,0,0,.07)),i.add(I),{t:T,p:I}}),M=re(5.1,9,-.6);for(let y=0;y<4;y++){let C=ht(2.1,2.1,.14,y===2?it.lime:it.silver);C.userData.i=y,M.add(C)}i.add(M);let R=(y,C,T,I)=>{let N=re(y,C,T),L=(B,z)=>{let k=new Ji([[-1,.62],[0,-.1],[1,.62],[1,.08],[0,-.66],[-1,.08]].map(q=>new pt(...q))),P=new te(new Ys(k,{depth:.5,bevelEnabled:!1}),B);return P.position.set(0,z,-.25),P.castShadow=!0,P};return le(N,L(it.silver,.32),L(it.lime,-.32)),N.scale.setScalar(I),i.add(N),N},b=[R(4.9,2.6,2.7,.95),R(-4.7,1.9,3.1,.7)],_=-1;return{g:i,tick(y,C,T){e.rotation.set(Math.sin(y*.21)*.16,y*.16,0),s.rotation.set(y*.31,y*.43,0),r.rotation.y=-y*1.3,r.scale.setScalar(.85+Math.sin(y*2.4)*.14);let I=.55+.45*Ie(0,.8,T);t.scale.setScalar(I),f.uniforms.t.value=y,f.uniforms.a.value=.45+T*.55,p.position.y=12.1+Math.sin(y*.7)*.18,p.rotation.y=Math.sin(y*.2)*.2;for(let N=0;N<g;N++){let L=(y*.42+N*.377)%1,B=N*2.4;x.makeTranslation(Math.cos(B)*(1.7-L*1.2),11.1-L*3.3,Math.sin(B)*(1.1-L*.7)),m.setMatrixAt(N,x)}m.instanceMatrix.needsUpdate=!0,E.forEach(({p:N},L)=>{let B=Ie(.45+L*.12,.8+L*.12,T);N.position.set(L?-4.3:-4.6,(L?4.3:8.6)+Math.sin(y+L*2)*.12,1.6+B*1.6+L*.8),N.rotation.y=.3,N.scale.setScalar(Math.max(.001,B))}),M.children.forEach((N,L)=>{N.position.set(L*.12,L*.1,L*(.24+Math.sin(y*.9)*.07))}),M.rotation.set(.12,-.42+Math.sin(y*.5)*.12,.04),M.position.y=9+Math.sin(y*.8)*.15,b.forEach((N,L)=>{N.rotation.set(.25,.3+Math.sin(y*.6+L)*.35,0),N.position.y=(L?1.9:2.6)+Math.sin(y*1.1+L*2)*.12}),T>.35&&y-_>.09&&(_=y,E.forEach(N=>N.t.redraw(y)))}}}function Uf(i){let t=re(),e=16728016,n=3531007,s=C=>new Sn({color:C,toneMapped:!1}),r=s(e),a=s(n),o=ve(724500,.3,.35),l=new Ke;l.colorSpace=je;let c=new Image;c.onload=()=>{l.image=c,l.needsUpdate=!0},c.src=Ef,le(t,ht(12.4,.5,8.6,it.dark,0,.25,0),ht(12.55,.09,8.75,r,0,.42,0),ht(11.4,9.6,4.6,o,0,5.2,-1.6),ht(11.7,.14,4.9,r,0,10.05,-1.6),ht(.16,9.4,.16,a,-5.72,5.2,.74),ht(.16,9.4,.16,a,5.72,5.2,.74),ht(11.6,.12,.16,a,0,3.42,.8));let h=new Qe({uniforms:{map:{value:l},t:{value:0},a:{value:0}},vertexShader:"varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map; uniform float t,a; varying vec2 u;
    float h(float n){return fract(sin(n*78.23)*4375.5);} vec3 pic(float i,vec2 p){ p=clamp(p,.004,.996); vec2 c=vec2(mod(i,2.),1.-floor(i/2.)); return texture2D(map,(p+c)*.5).rgb; }
    void main(){ float s=t/4.2,i=mod(floor(s),4.),f=fract(s); float g=smoothstep(.10,0.,f)+smoothstep(.93,1.,f); float r=floor(u.y*22.); vec2 p=(u-.5)*(1.-.05*f)+.5; p.x+=(h(r+floor(t*24.))-.5)*.22*g*step(.45,h(r*3.+floor(t*18.)));
      vec3 c=vec3(pic(i,p+vec2(.012*g,0.)).r,pic(i,p).g,pic(i,p-vec2(.012*g,0.)).b); c*=.86+.14*sin(u.y*520.); c+=vec3(.2,.7,0.)*smoothstep(.02,0.,abs(u.y-fract(-t*.16)))*.35; c*=1.12*a; gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}),d=new te(new Ln(10.2,5.74),h);d.position.set(0,6.6,.86),le(t,ht(10.6,6.1,.3,it.black,0,6.6,.66),d);let u=72,f=new bn(new Oe(.13,.13,.08),new Sn({toneMapped:!1}),u),p=new de,v=new Vt(ci),g=new Vt(2306074),m=2*(10.5+6);for(let C=0;C<u;C++){let T=C/u*m,I,N;T<10.5?(I=T-5.25,N=3):(T-=10.5)<6?(I=5.25,N=3-T):(T-=6)<10.5?(I=5.25-T,N=-3):(I=-5.25,N=T-10.5-3),f.setMatrixAt(C,p.makeTranslation(I,6.6+N,.84)),f.setColorAt(C,g)}t.add(f);let x=qn(1024,260,(C,T,I)=>{C.clearRect(0,0,T,I),C.textAlign="center",C.textBaseline="middle",C.font=Tn(215,800),C.lineJoin="round";for(let[N,L,B]of[["#9be800",16,34],["#c8ff5a",9,12],["#f6ffe0",4,0]])C.shadowColor="#9be800",C.shadowBlur=B,C.strokeStyle=N,C.lineWidth=L,C.strokeText("GAMES",T/2,I*.54)}),E=Un(10.4,2.64,x,0,11.75,.5);E.material.transparent=!0,E.material.depthWrite=!1,le(t,E,ht(.14,1.6,.14,it.silver,-3.4,10.8,.2),ht(.14,1.6,.14,it.silver,3.4,10.8,.2));let M=["#9be800","#ff3fd0","#35e0ff","#ff8a3d"],R=M.map((C,T)=>{let I=qn(160,120,(z,k,P,q)=>{z.fillStyle="#05070c",z.fillRect(0,0,k,P),z.fillStyle="#ffffff55";for(let Z=0;Z<14;Z++)z.fillRect(k-(q*(30+Z*9)+Z*47)%k,Z*37%P,9,1.5);let W=P/2+Math.sin(q*1.7+T)*34;z.fillStyle=C,z.beginPath(),z.moveTo(16,W-9),z.lineTo(42,W),z.lineTo(16,W+9),z.fill();for(let Z=0;Z<4;Z++)z.fillRect(48+(q*90+Z*30)%110,W-1.5,9,3);z.fillStyle="#ff5a8a";for(let Z=0;Z<3;Z++){let ut=k-(q*34+Z*58)%(k+20);z.fillRect(ut,P/2+Math.sin(Z*3+q)*38-6,12,12)}}),N=re(-4.35+T*2.9,.5,2.75),L=ve(new Vt(C).getHex(),.4),B=Un(1.22,.92,I,0,1.86,.33);return B.rotation.x=-.24,le(N,ht(1.5,1.35,1.15,L,0,.68,0),ht(1.5,1.5,.75,o,0,2,-.2),ht(1.56,.34,.95,L,0,2.86,-.1),ht(1.3,.09,.42,o,0,1.37,.42),ht(.07,.2,.07,it.silver,-.35,1.5,.45),ht(.12,.05,.12,r,.2,1.44,.45),ht(.12,.05,.12,a,.42,1.44,.45),B),N.rotation.y=(1.5-T)*-.06,t.add(N),I}),b=[0,1].map(C=>{let T=re(),I=new te(new $s(.62),it.dark);I.scale.set(1.4,.7,1);let N=new te(new Gn(.17,12,10),C?it.glow:r);return N.position.set(0,.02,.56),le(T,I,N,ht(2.3,.06,.24,it.silver)),t.add(T),T}),_=-1,y=-1;return{g:t,tick(C,T,I){if(h.uniforms.t.value=C,h.uniforms.a.value=.35+.65*Ie(.1,.7,I),E.material.opacity=I<.2?.7:Math.sin(C*37)>.96||C%6<.35&&Math.sin(C*60)>0?.35:1,C-y>.09){y=C;let N=Math.floor(C*11);for(let L=0;L<u;L++)f.setColorAt(L,(L+N)%6<3?v:g);f.instanceColor.needsUpdate=!0}b.forEach((N,L)=>{let B=C*(.45+L*.12)+L*3;N.position.set(Math.cos(B)*6.4,8.6+L*2.6+Math.sin(C*1.4+L)*.4,3.4+Math.sin(B)*1.8),N.rotation.set(.15,Math.sin(B)*.7,-Math.sin(B)*.2)}),I>.4&&C-_>.07&&(_=C,R.forEach(N=>N.redraw(C)))}}}function Df(i,t){let e=re(),n=qn(1024,640,(o,l,c)=>{o.fillStyle="#0b1011",o.fillRect(0,0,l,c),o.fillStyle="#9be800",o.font=Tn(72),o.textAlign="center",o.fillText(i.name||"Project",l/2,c/2+20,l-80)}),s=(i.images||[])[0];if(s){let o=new Image;o.onload=()=>{let l=document.createElement("canvas");l.width=1024,l.height=640;let c=l.getContext("2d"),h=Math.max(1024/o.width,640/o.height);c.drawImage(o,(1024-o.width*h)/2,Math.min(0,(640-o.height*h)/4),o.width*h,o.height*h);try{c.getImageData(0,0,1,1),n.image.getContext("2d").drawImage(l,0,0),n.needsUpdate=!0}catch{}},o.src=s}let r=re(0,4.7,0),a=Xh(i.name||"Project",5.2,.8);return le(r,ht(8.3,5.3,.35,it.black),Un(8,5,n,0,0,.19),ht(8.3,.1,.5,it.glow,0,-2.7,0),ht(5.3,.9,.2,it.black,-1.4,3.12,0),Un(5.2,.8,a,-1.4,3.12,.12)),le(e,ht(.4,2.4,.4,it.silver,-2.4,1.2,-.1),ht(.4,2.4,.4,it.silver,2.4,1.2,-.1),r),{g:e,tick(o,l,c,h){e.children.forEach(u=>{u.visible=h<.75});let d=ua(c*1.3);r.rotation.x=(1-cn(d))*-1.35,r.position.y=4.7-(1-cn(d))*1.8}}}var jl=[["Website",16777215],["Online shop",16747099],["Stock and sales",10217472],["Customer records",5879753],["Staff and leave",15910724],["Automation",10217472],["Reports",16777215],["Office network",5879753],["Computers",14015196]];function Ff(){let i=re(),t=jl.map(([d,u],f)=>{let p=re(),v=5.4-f%3*.3,g=qn(620,120,(m,x,E)=>{m.fillStyle="#060909",m.fillRect(0,0,x,E),m.fillStyle="#fff",m.textAlign="center",m.font=Tn(66),m.fillText(d,x/2,84)});le(p,ht(v,1.2,v,ve(u,.5)),ht(v+.2,.12,v+.2,it.dark,0,.66,0));for(let m of[0,1,-1]){let x=Un(v*.9,v*.174,g);x.position.set(Math.sin(m*Math.PI/2)*(v/2+.02),0,Math.cos(m*Math.PI/2)*(v/2+.02)),x.rotation.y=m*Math.PI/2,p.add(x)}return p.visible=!1,i.add(p),{f:p,k:0,y:0,on:!1}}),e=new Vs(new Hs(new Oe(5.6,7,5.6)),new Zi({color:ci,transparent:!0}));e.position.y=4;let n=re();le(n,ht(5,.25,5,it.glow),Yn(.06,.1,2.2,it.silver,1.5,1.1,1.5));let s=re(-5.2,0,-3),r=re(0,14,0);le(s,ht(.5,14,.5,it.lime,0,7,0),r),le(r,ht(10,.4,.4,it.lime,3,0,0),ht(1.4,.9,.9,it.dark,-2.2,0,0));let a=ht(.05,1,.05,it.dark),o=ht(.4,.3,.4,it.dark);r.add(a,o),le(i,ht(8,.5,8,it.white,0,.25,0),ht(7,.08,7,it.dark,0,.53,0),e,n,s);let l=d=>{t.forEach((u,f)=>{let p=d.indexOf(jl[f][0]);p>=0?(u.y=1.25+p*1.34,u.on||(u.on=!0,u.k=0,u.cy=u.y)):u.on=!1}),c.n=d.length},c={n:0},h=.5;return{g:i,set:l,tick(d,u){t.forEach(v=>{v.k=cn(v.k+(v.on?u/1.1:-u/.3)),v.f.visible=v.k>.01,v.cy=ye(v.cy??v.y,v.y,1-Math.exp(-u*8));let g=v.on?ua(v.k):v.k;v.f.position.y=v.cy+(v.on?(1-Ie(0,.38,v.k))*9:0);let m=v.on?1:g;v.f.scale.set(m*(1+(v.on?Math.sin(cn(v.k-.38,0,1)*16)*.05*(1-v.k):0)),m,m)});let f=1.25+c.n*1.34;h=ye(h,f-.45,1-Math.exp(-u*3)),n.position.y=h,n.visible=c.n>0,e.material.opacity=c.n?0:.5+Math.sin(d*3)*.35,e.visible=!c.n,r.rotation.y=-.6+Math.sin(d*.35)*.35;let p=2.5+Math.sin(d*.6);a.scale.y=p,a.position.set(6.4,-p/2,0),o.position.set(6.4,-p,0)}}}function Of(i,t){let e=re(),n=re(0,6.1,0);return le(e,ht(.5,6.2,.7,it.white,-4.4,3.1,0),ht(.5,6.2,.7,it.white,4.4,3.1,0),ht(.12,6.2,.74,it.glow,-4.1,3.1,0),ht(.12,6.2,.74,it.glow,4.1,3.1,0),n),le(n,ht(9.3,1.9,.5,it.black),Un(9,1.65,Xh(`${i}  ${t}`,9,1.65),0,0,.27)),{g:e,tick(s,r,a,o){e.children.forEach(l=>{l.visible=o<.6}),e.scale.y=Math.max(.001,Ie(0,.35,a)),n.position.y=6.1+(1-ua(a*1.2))*5}}}function Bf(i){let t=re(),e=i.map((n,s)=>{let r=6.5+[1.5,4,2.6,0][s%4],a=(s-(i.length-1)/2)*3.5,o=ve(15330796,.35,.1),l=re(a,0,s%2?-1:.4);o.emissive.set(ci),o.emissiveIntensity=0,le(l,ht(2.7,r,2.7,o,0,r/2,0));for(let h=1;h<r-.6;h+=.85)l.add(ht(2.4,.38,2.76,it.glass,0,h+.2,0));let c=new te(new Vn(1.5,.5,22,20,1,!0),new Qe({uniforms:{a:{value:0}},transparent:!0,depthWrite:!1,side:Nn,blending:is,vertexShader:"varying float v; void main(){v=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a; varying float v; void main(){gl_FragColor=vec4(vec3(.5,1.,.05)*pow(1.-v,1.6)*.5*a,1.);}"}));return c.position.y=r+11,l.add(c),l.add(Yn(.75,.85,.3,it.dark,0,r+.15,0)),t.add(l),{m:o,b:c,k:0,q:l}});return t.add(ht(16,.5,7,it.white,0,.25,0)),{g:t,active:0,tick(n,s){e.forEach((r,a)=>{r.k=ye(r.k,this.active===a?1:0,1-Math.exp(-s*6)),r.m.emissiveIntensity=r.k*.75,r.b.material.uniforms.a.value=.12+r.k*.9,r.q.scale.y=1+r.k*.09})}}}var Jl=0,Av=1,Rv=new D,kf=new Kr,Yh=new vn,zf=new D,Kl=new Ii,Ql=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new tc,this.unassigned=new tc,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new $h(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let a=0,o=r.count;a<o;a++){let l=new D;l.fromBufferAttribute(r,a).applyMatrix4(n.matrixWorld),e.push(l)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let a=0,o=n.length;a<o;a++){let l=n[a],c=l.distanceToPoint(t.origin),h=l.normal.dot(t.direction);if(c>0&&h>=0)return null;let d=h!==0?-c/h:0;if(!(d<=0)&&(h>0?r=Math.min(d,r):s=Math.max(d,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,Rv)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let a=0;a<t.length;a++){let o=t[a];if(o.mark===Jl){let l=o.distanceToPoint(e.point);if(l>s&&(s=l,r=o),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new D,e=new D,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,a=this.vertices.length;r<a;r++){let o=this.vertices[r],l=o.point;for(let c=0;c<3;c++)l.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),n[c]=o);for(let c=0;c<3;c++)l.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),s[c]=o)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,a=0;for(let u=0;u<3;u++){let f=s[u].point.getComponent(u)-n[u].point.getComponent(u);f>r&&(r=f,a=u)}let o=n[a],l=s[a],c,h;r=0,kf.set(o.point,l.point);for(let u=0,f=this.vertices.length;u<f;u++){let p=t[u];if(p!==o&&p!==l){kf.closestPointToPoint(p.point,!0,zf);let v=zf.distanceToSquared(p.point);v>r&&(r=v,c=p)}}r=-1,Yh.setFromCoplanarPoints(o.point,l.point,c.point);for(let u=0,f=this.vertices.length;u<f;u++){let p=t[u];if(p!==o&&p!==l&&p!==c){let v=Math.abs(Yh.distanceToPoint(p.point));v>r&&(r=v,h=p)}}let d=[];if(Yh.distanceToPoint(h.point)<0){d.push($n.create(o,l,c),$n.create(h,l,o),$n.create(h,c,l),$n.create(h,o,c));for(let u=0;u<3;u++){let f=(u+1)%3;d[u+1].getEdge(2).setTwin(d[0].getEdge(f)),d[u+1].getEdge(1).setTwin(d[f+1].getEdge(0))}}else{d.push($n.create(o,c,l),$n.create(h,o,l),$n.create(h,l,c),$n.create(h,c,o));for(let u=0;u<3;u++){let f=(u+1)%3;d[u+1].getEdge(2).setTwin(d[0].getEdge((3-u)%3)),d[u+1].getEdge(0).setTwin(d[f+1].getEdge(1))}}for(let u=0;u<4;u++)this.faces.push(d[u]);for(let u=0,f=t.length;u<f;u++){let p=t[u];if(p!==o&&p!==l&&p!==c&&p!==h){r=this.tolerance;let v=null;for(let g=0;g<4;g++){let m=this.faces[g].distanceToPoint(p.point);m>r&&(r=m,v=this.faces[g])}v!==null&&this._addVertexToFace(p,v)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===Jl&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=Av;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let a=r.twin,o=a.face;o.mark===Jl&&(o.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,a,o,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=$n.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let a=e[r],o=this._addAdjoiningFace(t,a);n===null?n=o:o.next.setTwin(s),this.newFaces.push(o.face),s=o}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},$n=class i{constructor(){this.normal=new D,this.midpoint=new D,this.area=0,this.constant=0,this.outside=null,this.mark=Jl,this.edge=null}static create(t,e,n){let s=new i,r=new fa(t,s),a=new fa(e,s),o=new fa(n,s);return r.next=o.prev=a,a.next=r.prev=o,o.next=a.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Kl.set(t.point,e.point,n.point),Kl.getNormal(this.normal),Kl.getMidpoint(this.midpoint),this.area=Kl.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},fa=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},$h=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},tc=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var ec=class extends ze{constructor(t=[]){super();let e=[],n=[],r=new Ql().setFromPoints(t).faces;for(let a=0;a<r.length;a++){let o=r[a],l=o.edge;do{let c=l.head().point;e.push(c.x,c.y,c.z),n.push(o.normal.x,o.normal.y,o.normal.z),l=l.next}while(l!==o.edge)}this.setAttribute("position",new ue(e,3)),this.setAttribute("normal",new ue(n,3))}};var Zh=ve(14015196,.32,.75,{flatShading:!0}),pa=ve(1711905,.4,.5,{flatShading:!0}),ma=(i,t=Zh)=>{let e=[];for(let[s,r,a]of i)e.push(new D(s,r,a)),s&&e.push(new D(-s,r,a));let n=new te(new ec(e),t);return n.castShadow=!0,n},nc=(i,t,e,n=Zh)=>{let s=new Vn(i,t,e,6);s.translate(0,-e/2,0);let r=new te(s,n);return r.castShadow=!0,r};function Vf(){let i=new Fe,t=new Fe;i.add(t),t.position.y=.84;let e=new Fe,n=new Fe;e.position.z=-.05,n.position.z=.05,t.add(e,n),e.add(ma([[.12,.2,-.42],[.21,.04,-.48],[.13,-.3,-.44],[0,-.26,-.6],[0,.18,-.6],[.15,.13,.1],[.17,-.02,.1],[.11,-.22,.1]])),n.add(ma([[.14,.13,-.08],[.16,-.02,-.08],[.11,-.21,-.08],[.15,.24,.42],[.22,.04,.48],[.1,-.12,.46],[0,.16,.66],[0,0,.64]])),e.add(ht(.05,.03,.5,it.glow,0,.19,-.18)),n.add(ht(.05,.03,.42,it.glow,0,.22,.24));let s=new Fe;s.position.set(0,.08,-.5),e.add(s),s.add(ma([[.14,.12,.1],[.17,-.14,.02],[.13,.2,-.14],[.14,.02,-.22]]));let r=new Fe;r.position.set(0,.2,-.22),r.scale.setScalar(1.3),s.add(r),r.add(ma([[.12,.16,.08],[.19,.03,.09],[.25,-.15,.03],[.17,-.17,-.06],[.12,-.12,-.14],[.12,.13,-.1],[.075,0,-.165],[.075,-.1,-.165]])),r.add(ma([[.032,.01,-.16],[.024,-.025,-.185],[0,.012,-.185]],pa));for(let f of[-1,1]){let p=new te(new Gs(.085,.16,4),Zh);p.position.set(f*.1,.21,.03),p.rotation.z=-f*.3,r.add(p);let v=new te(new Gs(.014,.13,4),pa);v.position.set(f*.133,.31,.03),v.rotation.z=-f*.25,r.add(v);let g=ht(.075,.032,.03,it.glow,f*.1,.06,-.14);g.rotation.set(0,-f*.5,f*.28),r.add(g)}let a=new Fe;a.position.set(0,.12,.6),n.add(a);let o=nc(.05,.035,.24),l=nc(.04,.02,.1,pa);l.position.y=-.24,a.add(o,l);let c=(f,p,v,g)=>{let m=new Fe,x=new Fe,E=new Fe;m.position.set(p,g?.02:-.05,v),f.add(m),m.add(nc(g?.18:.14,.09,.38)),x.position.y=-.38,m.add(x),x.add(nc(.085,.065,.36));let M=ht(.09,.07,.09,pa);return x.add(M),E.position.y=-.35,x.add(E),E.add(ht(.16,.08,.24,pa,0,-.005,-.045)),{a:m,b:x,c:E,hind:g}},h=[c(e,.15,-.36),c(e,-.15,-.36),c(n,.15,.4,1),c(n,-.15,.4,1)],d=0,u=(f,p,v,g)=>{d+=f*ye(0,11.5,v),h.forEach((x,E)=>{let M=d+(x.hind?2.5:0)+E%2*.55,R=Math.sin(M),b=Math.cos(M),_=ye(x.hind?-.3:.12,R*.95+(x.hind?-.05:0),v),y=ye(x.hind?.62:-.18,(x.hind?1:-1)*(.35+Math.max(0,b)*1.15),v);x.a.rotation.x=_,x.b.rotation.x=y,x.c.rotation.x=-(_+y)*ye(1,.55,v)});let m=Math.sin(d+1.2)*v;e.rotation.x=m*.2,n.rotation.x=-m*.24,t.position.y=.76+Math.sin(d*1+.6)*.1*v+Math.sin(p*2)*.008+.06*v,t.rotation.x=Math.sin(d)*.09*v,s.rotation.x=ye(.1,-.3,v)-m*.12,r.rotation.set(ye(-.05,.25,v)+g[1]*.25,g[0]*.7*(1-v*.8),0),a.rotation.x=ye(-.5,-1.7,v)+Math.sin(p*3)*.12};return i.scale.setScalar(1.7),da(i),{root:i,tick:u}}var An=(i,t,e)=>new D(i,t,e),jh=7,Ze=()=>(jh=jh*16807%2147483647,jh/2147483647),ls=()=>new Promise(i=>setTimeout(i,0));async function Gf(i,{work:t,people:e,games:n,reduced:s,small:r,progress:a}){if(Zl.tier<0)throw new Error("no webgl2");let o=Zl.tier,l=new Xl({canvas:i,antialias:o>0,powerPreference:"high-performance",stencil:!1});l.toneMapping=Jr,l.shadowMap.enabled=o>0,l.shadowMap.type=es,l.shadowMap.autoUpdate=!1;let c=Math.min(devicePixelRatio||1,[1,1.4,r?1.6:1.75][o]),h=1,d=!1,u=new Fs,f=new dn(45,1,.2,420);u.fog=new Tr(16777215,26,150);let p=[],v=[],g=(Y,V,ct,st,nt,Ut,ie,xe,Ye=1)=>{V.g.position.set(ct,0,st),ct&&(V.g.rotation.y=Math.atan2(nt[0]-ct,nt[2]-st)*Ye),da(V.g,V.tick.bind(V)),u.add(V.g),v.push({p:V,stop:p.length,x:ct,z:st}),p.push({id:Y,c:An(...nt),t:An(ct,Ut,st),side:ie,day:xe})};g("top",Af(),7.4,-2,[-1.4,3.1,14.5],4,1,0,.8),g("software",Rf(),13,-25,[-1.2,6.2,-10],5.9,1,.08),g("websites",Cf(),-13,-47,[1.2,4.6,-31.5],4.7,-1,.16),g("automation",If(),13,-69,[-1,6.4,-55],3.2,1,.26),g("networks",Lf(),-13.5,-92,[1.6,6.5,-73.5],8.2,-1,.34),a(.25),await ls(),g("cloud",Nf(),13.2,-114,[-1.4,6.6,-96.5],7.4,1,.42);let m=-136;t.forEach((Y,V)=>{let ct=V%2?-1:1;g("work",Df(Y,V),ct*6.9,m,[-ct*1.2,4.2,m+13.5],4.6,ct,.47+.13*(V/Math.max(1,t.length-1)),.75),m-=17}),a(.4),await ls(),n&&(m-=10,g("games",Uf(),-13.4,m,[1.5,5.6,m+17.5],6.6,-1,.74),m-=16),m-=8;let x=Ff();g("build",x,13,m,[-1.4,7.2,m+16.5],5.6,1,.78),m-=22,["Talk","Plan","Build","Support"].forEach((Y,V)=>{g("process",Of(V+1,Y),0,m,[0,3.2,m+12.5],4.2,1,.82+V*.03),m-=13}),m-=14;let E=Bf(e);g("founders",E,-13.5,m,[2,5.6,m+18.5],6,-1,.95),m-=30;let M=m,R=qh(7.2,!0);da(R),R.position.set(10,17,M-62),u.add(R),p.push({id:"contact",c:An(0,6.2,M),t:An(10,13.5,M-62),side:1,day:1});let b=p.length,_=new ji(p.map(Y=>Y.c),!1,"centripetal"),y=new ji(p.map(Y=>Y.t)),C={top:["#6fa9bd","#5b7fb8","#010507"],hor:["#eef4f2","#ffc6a8","#0c2b27"],low:["#dfe7e5","#b9aab0","#061312"],sun:["#fff6e6","#ffb98a","#8fc6c4"],si:[3.1,2.4,.5],hi:[1.35,.75,.22],ei:[.55,.5,.35]};for(let Y of["top","hor","low","sun"])C[Y]=C[Y].map(V=>new Vt(V));let T=(Y,V,ct)=>{let st=V<.5?0:1,nt=Ie(0,1,(V-st*.5)*2);return ct?ct.copy(C[Y][st]).lerp(C[Y][st+1],nt):ye(C[Y][st],C[Y][st+1],nt)},I={top:{value:new Vt},hor:{value:new Vt},low:{value:new Vt},sun:{value:new Vt},dir:{value:An(0,1,0)},night:{value:0},t:{value:0}},N=new Qe({side:tn,depthWrite:!1,fog:!1,uniforms:I,vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`uniform vec3 top,hor,low,sun,dir; uniform float night,t; varying vec3 d;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){ vec3 v=normalize(d); vec3 c=mix(hor,top,pow(clamp(v.y*1.7,0.,1.),.7)); if(v.y<0.) c=mix(hor,low,min(1.,-v.y*6.));
        float s=max(0.,dot(v,dir)); c+=sun*(pow(s,900.)*3.+pow(s,14.)*.32)*(1.-night*.8);
        vec3 q=floor(v*170.); float st=step(.9965,h(q))*smoothstep(.05,.3,v.y)*night; c+=st*(.5+.5*sin(t*2.+h(q+3.)*40.))*.9;
        c+=(h(vec3(gl_FragCoord.xy,1.))-.5)/160.; gl_FragColor=vec4(c,1.); }`}),L=new te(new Gn(300,32,20),N);L.frustumCulled=!1,L.renderOrder=-1,u.add(L);let B=new Zr(16777215,3),z=new qr(16777215,12107966,1);if(u.add(B,B.target,z),o){B.castShadow=!0,B.shadow.mapSize.setScalar(o===2?2048:1024);let Y=B.shadow.camera;Y.left=Y.bottom=-34,Y.right=Y.top=34,Y.far=130,B.shadow.bias=-6e-4,B.shadow.normalBias=.05}let k=[],P={t:I.t,night:I.night,end:{value:M-6},lx:{value:An(0,0,0)}},q=ve(14541793,.92);q.onBeforeCompile=Y=>{Object.assign(Y.uniforms,{uT:P.t,uN:P.night,uL:P.lx}),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT,uN; uniform vec3 uL; float gG;`).replace("#include <color_fragment>",`#include <color_fragment>
        float ax=abs(vW.x), fw=fwidth(vW.x)+.002, fz=fwidth(vW.z)+.002; float cz=abs(mod(vW.z+36.,22.)-11.);
        float road=1.-smoothstep(3.3,3.3+fw,ax); float side=(1.-smoothstep(1.7,1.7+fz,cz))*step(3.3,ax);
        vec2 tile=abs(fract(vW.xz*.5)-.5); float ln=max(smoothstep(.5-fw,.5,tile.x),smoothstep(.5-fz,.5,tile.y))*exp(-fw*30.);
        diffuseColor.rgb*=1.-ln*.1; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.035,.038),max(road,side*.9));
        float dash=step(.45,fract(vW.z*.22+uT*.35))*(1.-smoothstep(.07,.07+fw,ax));
        float edge=(1.-smoothstep(.05,.05+fw,abs(ax-3.05)));
        float run=exp(-abs(vW.z-uL.z-3.)*.22)*step(uL.z-.5,vW.z)*exp(-pow((vW.x-uL.x)*2.2,2.))*uL.y;
        gG=dash*.9+edge*(.35+.65*smoothstep(.86,1.,fract(-vW.z*.03-uT*.25)))+run*1.4;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),clamp(gG,0.,1.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.33,.8,0.)*gG*(.25+uN*.9);`)};let W=60-M+8,Z=new te(new Ln(240,W,1,1),q);Z.rotation.x=-Math.PI/2,Z.position.z=60-W/2,Z.receiveShadow=!0,u.add(Z);let ut=new te(new Oe(240,2,1),it.white);ut.position.set(0,-.98,M-8),u.add(ut);let Et=new te(new Ln(500,260),new Qe({transparent:!1,uniforms:{...I,fc:{value:new Vt}},vertexShader:"varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform vec3 hor,top; uniform float t; varying vec3 w; void main(){ float r=sin(w.z*1.7+t*1.1+sin(w.x*.35+t*.4)*1.6)*.5+.5; float r2=sin(w.z*4.1-t*1.7+w.x*.9)*.5+.5; float far=smoothstep(0.,150.,${(M-8).toFixed(1)}-w.z);
      vec3 c=mix(top*1.4+vec3(.002,.01,.011),hor,far*.7+r*r2*.12); float col=exp(-pow((w.x-10.)/(5.+r*5.),2.)); c+=vec3(.5,.62,.58)*col*pow(r*r2,1.5)*.55; float g=exp(-pow((w.x-1.)/(3.+r*3.),2.)); c+=vec3(.2,.55,0.)*g*r*r2*.4; gl_FragColor=vec4(c,1.); }`}));Et.rotation.x=-Math.PI/2,Et.position.set(0,-.9,M-138),u.add(Et);let rt=[],j=(Y,V,ct,st)=>{let nt=st.x-ct.x,Ut=st.z-ct.z,ie=cn(((Y-ct.x)*nt+(V-ct.z)*Ut)/(nt*nt+Ut*Ut));return Math.hypot(Y-ct.x-nt*ie,V-ct.z-Ut*ie)};for(let Y=-9;Y<=9;Y++)for(let V=40;V>M+2;V-=5.6){let ct=Y*6.1+(Ze()-.5)*1.2,st=V+(Ze()-.5)*1.2,nt=Math.abs(ct),Ut=Math.abs(((st+36)%22+22)%22-11);if(nt<7.2||Ut<4||Ze()<.1)continue;let ie=!0;for(let Be of p){if(Be.id==="contact"){Math.abs(st-M)<10&&nt<18&&(ie=!1);continue}if(/cloud|games/.test(Be.id)&&j(ct,st,An(Be.c.x,0,Be.c.z+11),Be.t)<6.4){ie=!1;break}if(j(ct,st,Be.c,Be.t)<6.4||Math.hypot(ct-Be.t.x,st-Be.t.z)<10.2){ie=!1;break}}if(st>-16&&ct<0&&ct>-20&&st<20&&(ie=!1),!ie)continue;let xe=(3+Ze()*4.5)*(1+Math.max(0,nt-13)*.085*(.5+Ze()))+(Ze()<.09?9:0),Ye=3.3+Ze()*1.3;rt.push([ct,st,Ye,xe,3.3+Ze()*1.3]),Ze()<.55&&rt.push([ct+(Ze()-.5),st+(Ze()-.5),Ye*.6,xe+.6+Ze()*xe*.35,Ye*.6])}let gt=new Oe(1,1,1);gt.translate(0,.5,0);let Pt=ve(16777215,.62);Pt.onBeforeCompile=Y=>{Y.uniforms.uN=I.night,Y.uniforms.uT=I.t,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL,vN0; varying float vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vL=position*sc; vN0=normal; vS=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*4375.5);`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL,vN0; varying float vS; uniform float uN,uT; float gW; vec3 gE; float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4758.5);}`).replace("#include <color_fragment>",`#include <color_fragment>
        float sd=1.-step(.5,abs(vN0.y)); vec2 w=vec2(abs(vN0.x)>.5?vL.z:vL.x,vL.y); vec2 gs=vS>.62?vec2(.42,1.05):vS>.3?vec2(1.5,.62):vec2(.62,.8); vec2 q=w/gs+vec2(.5,.0), id=floor(q), f=fract(q), fq=fwidth(q);
        vec2 mk=smoothstep(vec2(.16),vec2(.16)+fq+.01,f)*(1.-smoothstep(vec2(.84)-fq,vec2(.84)+.01,f)); if(vS>.3&&vS<.62) mk.x=1.;
        float blur=smoothstep(.35,1.1,max(fq.x,fq.y)); gW=mix(mk.x*mk.y,.46,blur)*sd*step(.5,vL.y);
        float r=hh(id+vS*90.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.155,.18)*(.75+r*.6),gW*.86); diffuseColor.rgb*=mix(.7,1.,smoothstep(0.,2.6,vL.y))*(sd>.5?1.:.96);
        float on=mix(step(.56,r),.42,blur); vec3 lc=r>.93?vec3(.42,.95,.05):r>.85?vec3(.45,.85,.95):vec3(1.,.78,.5); gE=lc*on*gW*smoothstep(.35+r*.3,.75+r*.25,uN)*.95;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.12,gW);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gE;`)};let zt=[],Mt=34,Tt=new Je,Me=new Vt,Wt=["#f6f8f7","#eceff0","#dfe5e6","#ffffff","#cfd7d9","#3a4347"],Jt=new Map;rt.forEach(Y=>{let V=Math.floor(Y[1]/Mt);Jt.has(V)||Jt.set(V,[]),Jt.get(V).push(Y)}),[...Jt].sort((Y,V)=>V[0]-Y[0]).forEach(([Y,V])=>{V.sort((st,nt)=>nt[1]-st[1]);let ct=new bn(gt,Pt,V.length);V.forEach(([st,nt,Ut,ie,xe],Ye)=>{Tt.position.set(st,0,nt),Tt.rotation.set(0,0,0),Tt.scale.set(Ut,ie,xe),Tt.updateMatrix(),ct.setMatrixAt(Ye,Tt.matrix),ct.setColorAt(Ye,Me.set(Wt[Math.floor(Ze()*5.35)]))}),ct.castShadow=ct.receiveShadow=!0,ct.frustumCulled=!1,u.add(ct),zt.push({m:ct,a:Y*Mt,b:Y*Mt+Mt})});let ae=r?90:190,et=new bn(new ts(.85,1),ve(6003244,.9,0,{flatShading:!0}),ae),_t=new bn(new Vn(.08,.12,1.2,5),ve(7034436,.9),ae);for(let Y=0;Y<ae;Y++){let V=Y%2?1:-1,ct=20-Y/ae*(20-M),st=.7+Ze()*.5,nt=Math.abs(((ct+36)%22+22)%22-11)<2.4||p.some(Ut=>Ut.t.x*V>0&&j(V*4.6,ct,Ut.c,Ut.t)<4.6)||ct>-3&&V>0;Tt.position.set(V*4.6,1.15+st*.7,ct),Tt.scale.setScalar(nt?1e-4:st),Tt.rotation.set(Ze(),Ze()*6,0),Tt.updateMatrix(),et.setMatrixAt(Y,Tt.matrix),Tt.position.y=.6,Tt.rotation.set(0,0,0),Tt.scale.setScalar(nt?1e-4:1),Tt.updateMatrix(),_t.setMatrixAt(Y,Tt.matrix)}et.castShadow=!0,et.frustumCulled=_t.frustumCulled=!1,u.add(et,_t);let dt=r?26:60,It=new bn(new Oe(.55,.3,1.5),ve(16054006,.25,.4),dt),yt=new bn(new Oe(.16,.04,1),it.glow,dt),jt=[];for(let Y=0;Y<dt;Y++)jt.push([(Y%2?1:-1)*(11+Y%5*4.6),9.5+Y%7*1.7,Ze(),7+Ze()*9,Y%2?1:-1]);It.frustumCulled=yt.frustumCulled=!1,u.add(It,yt);let Bt=Vf();u.add(Bt.root);let Xt={u:0,mx:0,my:0,mode:null,vu:0},Nt={mx:0,my:0,u:0,day:0,lx:2.2,lz:5,face:0,go:0},ee=1,F=1,pe=!1,ne=0,_e=0,at=An(0,0,0),Te=An(0,0,0),Gt=An(0,0,0),$t=new Vt,A=()=>{ee=i.clientWidth,F=i.clientHeight,l.setPixelRatio(c*h),l.setSize(ee,F,!1),pe=ee/F<.95,f.aspect=ee/F,f.fov=pe?58:ee/F<1.35?52:45};A(),Xt.day=0;function S(Y){let V=Y/1e3,ct=V-ne||.016,st=Math.min(.05,ct),nt=Se=>1-Math.exp(-st*Se);ne=V,Nt.mx+=(Xt.mx-Nt.mx)*nt(3),Nt.my+=(Xt.my-Nt.my)*nt(3),I.t.value=V%1e3;let Ut=cn(Xt.u,0,b-1),ie=Math.min(b-2,Math.floor(Ut)),xe=Ut-ie,Ye=p[ie],Be=p[ie+1],hs=Math.sin(xe*Math.PI);_.getPoint(Ut/(b-1),at),Te.copy(Ye.t).lerp(Be.t,Ie(.25,.85,xe)),Gt.set(at.x*.4,at.y*.72,at.z-16),Te.lerp(Gt,Math.pow(hs,.8)*.72);let wi=s?0:1;if(at.x+=Nt.mx*.9+Math.sin(V*.3)*.2*wi,at.y+=-Nt.my*.6+Math.sin(V*.43)*.1*wi,pe){let Se=1-hs*.7,mn=Dn=>({top:4.2,work:4.2,build:12,cloud:9,games:9,contact:0,process:5,founders:10})[Dn.id]??7;at.z+=ye(mn(Ye),mn(Be),Ie(.2,.8,xe))*Se,at.y+=1.2*Se}f.position.copy(at),f.lookAt(Te),f.rotation.z+=Math.sin(xe*6.283)*.03*(Be.side-Ye.side)*wi;let cr=ye(Ye.side,Be.side,Ie(.2,.8,xe))*(1-hs*.55),ui=1-hs*.5;f.setViewOffset(ee,F,pe?0:-cr*ee*(ee/F<1.35?.2:.19),pe?F*ye(Ye.id==="build"?.31:.2,Be.id==="build"?.31:.2,Ie(.2,.8,xe))*ui:0,ee,F);let hr=Xt.mode==="day"?.08:Xt.mode==="night"?1:ye(Ye.day,Be.day,xe);Nt.day+=(hr-Nt.day)*(ne?nt(Xt.mode?2.2:5):1);let hn=Nt.day;Xt.day=hn;for(let Se of["top","hor","low","sun"])T(Se,hn,I[Se].value);I.night.value=Ie(.45,.9,hn);let Ra=ye(.95,-.05,Ie(0,.62,hn));I.dir.value.set(-.55,Math.max(.04,Ra),-.62).normalize(),u.fog.color.copy(I.hor.value),u.fog.near=ye(30,22,hn),u.fog.far=ye(155,130,hn),B.color.copy(I.sun.value),B.intensity=T("si",hn),z.intensity=T("hi",hn),z.color.copy(I.top.value).lerp(I.hor.value,.6),z.groundColor.copy(I.low.value),B.target.position.set(0,0,at.z-16),B.position.set(-26,22+28*(1-Ie(0,.6,hn)),at.z+16),hn>.6&&B.position.set(20,40,at.z+10),o&&k.length?(u.environment=k[Math.round(hn*6)],u.environmentIntensity=T("ei",hn)):z.intensity*=1.5;for(let Se of zt)Se.m.visible=!d||Se.a-at.z<14&&Se.b-at.z>-u.fog.far;o&&(l.shadowMap.needsUpdate=!d||_e++%(o===2?2:4)===0),L.position.copy(at),it.lime.emissiveIntensity=.12+I.night.value*.6,it.glass.emissiveIntensity=I.night.value*.55;for(let Se of v){let mn=cn(1.05-Math.abs(Ut-Se.stop)*1.15+(Ut>Se.stop?.35:0)),Dn=Se.z-at.z;Se.p.g.visible=!d||Dn<14&&Dn>-(o?95:72),Se.p.g.visible&&Se.p.tick(s?20:V,st,mn,Ut-Se.stop)}R.visible=Et.visible=!d||at.z<M+120,R.position.y=17+Math.sin(V*.5)*.25*wi,R.rotation.y=-.1+Nt.mx*.12,pe?(R.position.x=0,R.scale.setScalar(4.9),p[b-1].t.x=0):(R.position.x=10,R.scale.setScalar(7.2),p[b-1].t.x=10);let ki=cn(Math.abs(Xt.vu)*2.6),Ca=pe?14:16,us=Ut<.05,zi=us?pe?.9:11.5:ye(pe?1.6:cr*3.4,0,ki),dc=us?pe?3:1.6:Math.max(M-4.5,at.z-Ca);Nt.lx+=(zi-Nt.lx)*nt(4),Nt.lz+=(dc-Nt.lz)*nt(7),Nt.go+=(ki-Nt.go)*nt(6);let Ia=Xt.vu<-.02?Math.PI:0,Pa=ie===b-2&&xe>.6?.2:us?3.7:2.5*Math.sign(Nt.lx||1);Nt.face+=((Nt.go>.12?Ia:Pa)-Nt.face)*nt(5),Bt.root.position.set(Nt.lx,.03,Nt.lz),Bt.root.rotation.y=Nt.face,Bt.tick(st,s?0:V,Nt.go,[-Nt.mx,Nt.my]),P.lx.value.set(Nt.lx,Nt.go,Nt.lz);let ds=170;for(let Se=0;Se<dt;Se++){let mn=jt[Se],Dn=at.z+30-((mn[2]*ds+V*mn[3]*mn[4]*wi+at.z*1)%ds+ds)%ds;Tt.rotation.set(0,0,0),Tt.position.set(mn[0],mn[1],Dn),Tt.scale.setScalar(Dn<M?1e-4:1),Tt.updateMatrix(),It.setMatrixAt(Se,Tt.matrix),Tt.position.z=Dn+mn[4]*1.6,Tt.scale.z*=(.3+mn[3]*.16)*(.25+I.night.value),Tt.updateMatrix(),yt.setMatrixAt(Se,Tt.matrix)}It.instanceMatrix.needsUpdate=yt.instanceMatrix.needsUpdate=!0,l.render(u,f)}if(a(.55),await ls(),o){let Y=new nr(l),V=new Fs;V.add(new te(new Gn(50,24,16),N));for(let ct=0;ct<7;ct++){let st=ct/6;for(let nt of["top","hor","low","sun"])T(nt,st,I[nt].value);I.night.value=Ie(.45,.9,st),I.dir.value.set(-.55,Math.max(.04,ye(.95,-.05,Ie(0,.62,st))),-.62).normalize(),k.push(Y.fromScene(V,.02).texture),await ls()}}S(performance.now()),a(.7),l.compileAsync&&await l.compileAsync(u,f).catch(()=>{}),a(.82),await ls();let G=new Set;u.traverse(Y=>{let V=Y.material;V&&V.map&&!G.has(V.map)&&(G.add(V.map),l.initTexture(V.map))}),u.traverse(Y=>{Y.isMesh&&(Y.userData.fc=Y.frustumCulled,Y.userData.vi=Y.visible,Y.frustumCulled=!1)}),S(performance.now()),u.traverse(Y=>{Y.isMesh&&(Y.frustumCulled=Y.userData.fc)}),d=!0,a(.9),await ls();let lt=new Uint8Array(4),tt=l.getContext(),xt=async Y=>{Xt.u=Y;let V=[];for(let ct=0;ct<6;ct++){let st=performance.now();S(st+ct),tt.readPixels(0,0,1,1,tt.RGBA,tt.UNSIGNED_BYTE,lt),V.push(performance.now()-st),ct%3===2&&await ls()}return V.sort((ct,st)=>ct-st),V[2]},mt=await xt(.5);mt=Math.max(mt,await xt(Math.min(5,b-2))),Xt.u=0,ne=0,a(1);let J=0,Q=0,vt=0,Lt=Y=>{Y=cn(Y,o?.55:.4,1),!/[?&]still/.test(location.search)&&Math.abs(Y-h)>.02&&(h=Y,A())};mt>15&&Lt(Math.sqrt(15/mt));let U=Y=>{let V=Y-vt;vt=Y,!(V>250)&&(V>23?(Q+=V>40?2:1,J=0):(Q=Math.max(0,Q-.6),J++),Q>14&&(Q=0,Lt(h*.85)),J>900&&h<1&&mt<15&&(J=0,Lt(h*1.08)))},K=new jr,ot=new pt,ft=An(0,0,0),St=v.map(Y=>new Pn(An(Y.x-5.4,0,Y.z-4),An(Y.x+5.4,/software|cloud|games/.test(p[Y.stop].id)?12.5:8.5,Y.z+4))),At=(Y,V)=>{ot.set(Y/ee*2-1,-(V/F)*2+1),K.setFromCamera(ot,f);let ct=-1,st=1e9;return v.forEach((nt,Ut)=>{if(nt.p.g.visible&&K.ray.intersectBox(St[Ut],ft)){let ie=ft.distanceTo(f.position);ie<st&&(st=ie,ct=nt.stop)}}),ct};return{S:Xt,info:l.info,frame:Y=>{U(Y),S(Y)},resize:A,stops:p,lot:x,crew:E,pick:At,ms:mt,tier:o,get scale(){return h}}}var rr=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Hf={side:{goal:"Destroy the drones. You have three lives.",dir:0,speed:1,rate:.17,color:"#9be800",foe:"#ff3fd0"},climb:{goal:"Climb the city. Shoot what comes down.",dir:1,speed:1.05,rate:.16,color:"#ff5ad8",foe:"#35e0ff"},forge:{goal:"Collect the cores to forge a stronger shot.",dir:0,speed:.82,rate:.24,color:"#52e3f2",foe:"#ff9a3d",cores:1},hunt:{goal:"They hunt you. Hunt them first.",dir:0,speed:1.3,rate:.11,color:"#ff8a3d",foe:"#7df0ff",chase:1}};function ga(i){let t=Hf[i.mode]||Hf.side,e=rr("dialog","play"),n=rr("canvas"),s=n.getContext("2d"),r=innerWidth<700&&innerHeight>innerWidth,a=r?620:960,o=r?840:540,l="helynx-best-"+i.name;e.setAttribute("aria-label",i.name);let c=rr("div","play-h"),h=rr("button","x");h.setAttribute("aria-label","Close game"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',c.append(rr("h2","",i.name),h),n.tabIndex=0,n.setAttribute("role","img"),n.setAttribute("aria-label","Arcade teaser game"),e.append(c,n,rr("p","","Browser teaser. Move with the arrow keys, WASD, mouse or finger. Your ship fires by itself.")),document.body.append(e);let d=Math.min(2,devicePixelRatio||1);n.style.aspectRatio=a+"/"+o,n.width=a*d,n.height=o*d;let u=0;try{u=+localStorage[l]||0}catch{}let f=new Image;f.src=i.image;let p={},v=0,g=0,m="ready",x,E=0,M=Array.from({length:46},()=>[Math.random()*a,Math.random()*o,.4+Math.random()]),R=()=>{x={x:t.dir?a/2:130,y:t.dir?o-90:o/2,tx:null,ty:null,lives:3,score:0,t:0,shot:0,spawn:.6,core:5,power:1,safe:0,shake:0,B:[],E:[],P:[],C:[]}};R();let b=(k,P,q,W=14)=>{for(let Z=0;Z<W;Z++){let ut=Math.random()*6.3,Et=60+Math.random()*260;x.P.push([k,P,Math.cos(ut)*Et,Math.sin(ut)*Et,.5+Math.random()*.4,q])}},_=k=>{x.t+=k,x.safe-=k,x.shake=Math.max(0,x.shake-k*3);let P=460*k,q=p.arrowleft||p.a,W=p.arrowright||p.d,Z=p.arrowup||p.w,ut=p.arrowdown||p.s;if((q||W||Z||ut)&&(x.tx=null),x.x+=((W?1:0)-(q?1:0))*P,x.y+=((ut?1:0)-(Z?1:0))*P,x.tx!=null){let rt=1-Math.exp(-k*11);x.x+=(x.tx-x.x)*rt,x.y+=(x.ty-x.y)*rt}if(x.x=Math.min(t.dir?a-40:a*.62,Math.max(40,x.x)),x.y=Math.min(o-40,Math.max(t.dir?o*.35:74,x.y)),(x.shot-=k)<0){x.shot=t.rate;for(let rt=0;rt<x.power;rt++){let j=(rt-(x.power-1)/2)*20;x.B.push(t.dir?[x.x+j,x.y-34]:[x.x+40,x.y+j])}}let Et=1+Math.min(1.6,x.t/55);if((x.spawn-=k)<0){x.spawn=.95/Et*(.6+Math.random()*.7);let rt=Math.random()<.13,j=60+Math.random()*((t.dir?a:o)-120);x.E.push({x:t.dir?j:a+40,y:t.dir?-40:Math.max(80,j),r:rt?36:21,hp:rt?5:1,big:rt,v:(rt?95:150+Math.random()*120)*t.speed*Et,w:Math.random()*6,a:0})}t.cores&&(x.core-=k)<0&&(x.core=7,x.C.push([a+20,90+Math.random()*(o-150)])),x.B=x.B.filter(rt=>(t.dir?rt[1]-=900*k:rt[0]+=900*k,rt[0]<a+30&&rt[1]>-30)),x.P=x.P.filter(rt=>(rt[0]+=rt[2]*k,rt[1]+=rt[3]*k,(rt[4]-=k)>0)),x.C=x.C.filter(rt=>(rt[0]-=170*k,Math.hypot(rt[0]-x.x,rt[1]-x.y)<44?(x.power=Math.min(5,x.power+1),x.score+=50,b(rt[0],rt[1],t.color),0):rt[0]>-30)),x.E=x.E.filter(rt=>{rt.a+=k*2;let j=Math.sin(x.t*2.4+rt.w)*70*k;t.dir?(rt.y+=rt.v*k,rt.x+=j):(rt.x-=rt.v*k,rt.y+=j,t.chase&&(rt.y+=Math.sign(x.y-rt.y)*62*k));for(let gt of x.B)if(!gt.hit&&Math.hypot(gt[0]-rt.x,gt[1]-rt.y)<rt.r+9){if(gt.hit=1,--rt.hp<1)return x.score+=rt.big?60:10,b(rt.x,rt.y,t.foe,rt.big?34:14),0;b(gt[0],gt[1],"#fff",3)}if(x.safe<0&&Math.hypot(rt.x-x.x,rt.y-x.y)<rt.r+19){if(x.lives--,x.safe=1.6,x.shake=1,x.power=Math.max(1,x.power-1),b(x.x,x.y,t.color,30),x.lives<1&&(m="over",E=x.t,x.score>u)){u=x.score;try{localStorage[l]=u}catch{}}return 0}return t.dir?rt.y<o+50:rt.x>-50}),x.B=x.B.filter(rt=>!rt.hit)},y=(k,P,q,W,Z=700)=>{s.fillStyle=W,s.font=`${Z} ${q}px Saira, sans-serif`,s.textAlign="center",s.fillText(k,a/2,P,a-60)},C=k=>{if(s.setTransform(d,0,0,d,0,0),s.fillStyle="#04060b",s.fillRect(0,0,a,o),x.shake>0&&s.translate((Math.random()-.5)*14*x.shake,(Math.random()-.5)*14*x.shake),f.complete&&f.naturalWidth){let P=Math.max(a/f.naturalWidth,o/f.naturalHeight)*1.06,q=Math.sin(performance.now()/5e3)*12;s.globalAlpha=.34,s.drawImage(f,(a-f.naturalWidth*P)/2+q,(o-f.naturalHeight*P)/2,f.naturalWidth*P,f.naturalHeight*P),s.globalAlpha=1}for(let P of M){let q=P[2]*420*t.speed*k;t.dir?(P[1]+=q,P[1]>o&&(P[1]=-30)):(P[0]-=q,P[0]<-40&&(P[0]=a)),s.fillStyle=P[2]>1.1?t.color+"88":"#ffffff40",t.dir?s.fillRect(P[0],P[1],2,34*P[2]):s.fillRect(P[0],P[1],34*P[2],2)}for(let P of x.B)s.fillStyle=t.color,t.dir?s.fillRect(P[0]-3,P[1]-13,6,26):s.fillRect(P[0]-16,P[1]-3,32,6),s.fillStyle="#fff",t.dir?s.fillRect(P[0]-1.5,P[1]-13,3,13):s.fillRect(P[0],P[1]-1.5,16,3);for(let P of x.C)s.save(),s.translate(P[0],P[1]),s.rotate(x.t*2),s.strokeStyle="#fff",s.lineWidth=3,s.strokeRect(-13,-13,26,26),s.fillStyle=t.color,s.fillRect(-7,-7,14,14),s.restore();for(let P of x.E){s.save(),s.translate(P.x,P.y),s.rotate(P.a*(P.big?.4:1)),s.beginPath();let q=P.big?6:5;for(let W=0;W<q;W++)s.lineTo(Math.cos(W/q*6.283)*P.r,Math.sin(W/q*6.283)*P.r);s.closePath(),s.fillStyle="#59646f",s.fill(),s.strokeStyle="#dfe6ea",s.lineWidth=2.5,s.stroke(),s.beginPath(),s.arc(0,0,P.r*.38,0,7),s.fillStyle=t.foe,s.fill(),s.restore()}for(let P of x.P)s.globalAlpha=Math.max(0,P[4]*1.6),s.fillStyle=P[5],s.fillRect(P[0]-2.5,P[1]-2.5,5,5);if(s.globalAlpha=1,m!=="over"&&!(x.safe>0&&Math.sin(x.t*40)>0)){s.save(),s.translate(x.x,x.y),t.dir&&s.rotate(-Math.PI/2);let P=16+Math.random()*14;s.fillStyle=t.color,s.beginPath(),s.moveTo(-26,-7),s.lineTo(-26-P,0),s.lineTo(-26,7),s.fill(),s.fillStyle="#eef2f4",s.beginPath(),s.moveTo(-28,-26),s.lineTo(-6,-26),s.lineTo(44,0),s.lineTo(-22,0),s.fill(),s.fillStyle="#8d979f",s.beginPath(),s.moveTo(-28,26),s.lineTo(-6,26),s.lineTo(44,0),s.lineTo(-22,0),s.fill(),s.fillStyle=t.color,s.beginPath(),s.moveTo(-14,-5),s.lineTo(18,-5),s.lineTo(8,5),s.lineTo(-20,5),s.fill(),s.restore()}s.setTransform(d,0,0,d,0,0),s.font="700 24px Saira, sans-serif",s.textAlign="left",s.fillStyle="#fff",s.fillText("Score "+x.score,26,42),s.textAlign="right",s.fillStyle="#c7d0d4",s.fillText("Best "+Math.max(u,x.score),a-26,42);for(let P=0;P<3;P++){s.fillStyle=P<x.lives?t.color:"#ffffff2e",s.beginPath();let q=a/2-44+P*30;s.moveTo(q+8,24),s.lineTo(q+26,24),s.lineTo(q+18,42),s.lineTo(q,42),s.fill()}m==="ready"&&(y("Ready, pilot?",238,62,"#fff",750),y(t.goal,290,26,"#dbe3e7",550),y(r?"Tap to start":"Click, tap or press Enter to start",346,26,t.color)),m==="over"&&(y("Good run",238,62,"#fff",750),y(`You scored ${x.score}. Best ${u}.`,290,26,"#dbe3e7",550),y(r?"Tap to play again":"Click, tap or press Enter to play again",346,26,t.color))},T=()=>{m==="play"||m==="over"&&performance.now()-I<700||(R(),m="play")},I=0,N=k=>{let P=Math.min(.034,(k-g)/1e3||.016);g=k,m==="play"?(_(P),m==="over"&&(I=k)):x.P=x.P.filter(q=>(q[0]+=q[2]*P,q[1]+=q[3]*P,(q[4]-=P)>0)),C(P),v=requestAnimationFrame(N)},L=k=>{let P=n.getBoundingClientRect();x.tx=(k.clientX-P.left)/P.width*a+(k.pointerType==="touch"&&!t.dir?70:0),x.ty=(k.clientY-P.top)/P.height*o-(k.pointerType==="touch"&&t.dir?70:0)};n.addEventListener("pointermove",L),n.addEventListener("pointerdown",k=>{k.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(k.pointerId),T(),L(k)});let B=k=>{let P=k.key.toLowerCase();P==="enter"&&document.activeElement!==h&&T(),/^(arrow|[wasd]$| $)/.test(P)&&((document.activeElement!==h||P!==" ")&&k.preventDefault(),p[P]=1),k.stopPropagation()},z=k=>{p[k.key.toLowerCase()]=0};e.addEventListener("keydown",B),e.addEventListener("keyup",z),h.addEventListener("click",()=>e.close()),e.addEventListener("click",k=>{k.target===e&&e.close()}),e.addEventListener("close",()=>{cancelAnimationFrame(v),document.documentElement.style.overflow="",e.remove()}),document.documentElement.style.overflow="hidden",e.showModal(),n.focus({preventScroll:!0}),v=requestAnimationFrame(N),/[?&]still/.test(location.search)&&(window.helynxGame={get s(){return x},get state(){return m}})}var Dt=(i,t=document)=>t.querySelector(i),Kh=(i,t=document)=>[...t.querySelectorAll(i)],Pe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Jh=i=>{document.documentElement.style.overflow=i?"hidden":""},Qh=i=>(i.sample?"Sample design. ":"")+(i.about||""),_a=Dt("#menu"),ic=Dt(".links");if(_a&&ic){let i=t=>{_a.setAttribute("aria-expanded",t),ic.classList.toggle("open",t)};_a.addEventListener("click",()=>i(_a.getAttribute("aria-expanded")!=="true")),ic.addEventListener("click",()=>i(!1)),addEventListener("keydown",t=>{t.key==="Escape"&&ic.classList.contains("open")&&(i(!1),_a.focus())}),document.addEventListener("pointerdown",t=>{t.target.closest(".links,#menu")||i(!1)})}var Ee=Dt("#case"),Wf=i=>{let t=Pe("div","tags");return(i||[]).forEach(e=>t.append(Pe("span","",e))),t};Ee&&(Ee.addEventListener("close",()=>Jh(!1)),Dt(".close",Ee).addEventListener("click",()=>Ee.close()),Ee.addEventListener("click",i=>{i.target===Ee&&Ee.close()}));var Xf=(i,t)=>{Dt(".shots",Ee).classList.toggle("short",/^data:image\/svg/.test(i.images[0]||"")),Dt(".shots",Ee).replaceChildren(...i.images.map((r,a)=>{let o=Pe("img");return o.src=r,o.alt=`${i.name}, picture ${a+1}`,o})),Dt("h3",Ee).textContent=i.name,Dt(".info p",Ee).textContent=Qh(i)+(i.more?" "+i.more:"");let e=Dt(".info .tags",Ee);e&&e.remove(),Dt(".info p",Ee).after(Wf(i.tags));let n=Dt(".info .row",Ee);if(n.replaceChildren(),i.url){let r=Pe("a","btn","Visit the site");r.href=i.url,r.target="_blank",r.rel="noopener",n.append(r)}let s=Pe("button",i.url?"btn plain":"btn","Discuss a project like this");s.type="button",s.addEventListener("click",()=>{Ee.close(),t(`Something like your \u201C${i.name}\u201D.`)}),n.append(s),Ee.showModal(),Ee.scrollTop=0,Jh(!0)},qf=i=>{Dt(".shots",Ee).classList.add("short"),Dt(".shots",Ee).replaceChildren(Object.assign(Pe("img"),{src:i.image,alt:`${i.name} artwork`})),Dt("h3",Ee).textContent=i.name,Dt(".info p",Ee).textContent=i.more||i.about;let t=Dt(".info .tags",Ee);t&&t.remove(),Dt(".info p",Ee).after(Wf(i.tags));let e=Pe("button","btn","Play now");e.type="button",e.addEventListener("click",()=>{Ee.close(),ga(i)}),Dt(".info .row",Ee).replaceChildren(e),Ee.showModal(),Ee.scrollTop=0,Jh(!0)};var Si="#9be800",ac="#36d987",jf="#3cc6f4",Cv="#0e1826",Kf="#223147",ya="#8b9bb0",Xe=(i,t,e,n,s,r=4,a="")=>`<rect x="${i}" y="${t}" width="${e}" height="${n}" rx="${r}" fill="${s}" ${a}/>`,Ve=(i,t,e,n)=>Xe(i,t,e,n,Cv,10,`stroke="${Kf}" stroke-width="1.5"`),eu=(i,t,e,n,s="",r="#e8eef2")=>`<text x="${i}" y="${t}" font-family="Saira,Arial,sans-serif" font-weight="600" font-size="${e}" fill="${r}" ${s}>${n}</text>`,tu=(i,t,e,n,s)=>s.map((r,a)=>Xe(i+a*e/s.length,t+n*(1-r),e/s.length*.5,n*r,a%3?ac:Si,2)).join(""),ar=(i,t,e,n,s,r)=>{let a=s.map((o,l)=>[i+l*e/(s.length-1),t+n*(1-o)]);return`<path d="M${a.map(o=>o.map(l=>l.toFixed(1)).join(" ")).join("L")}L${i+e} ${t+n}L${i} ${t+n}Z" fill="${r}" opacity=".2"/><path d="M${a.map(o=>o.map(l=>l.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="${r}" stroke-width="3.5" stroke-linejoin="round"/>`},sc=(i,t,e,n)=>{let s=2*Math.PI*e;return`<g fill="none" stroke-width="${e*.3}" transform="rotate(-90 ${i} ${t})"><circle cx="${i}" cy="${t}" r="${e}" stroke="${Kf}"/><circle cx="${i}" cy="${t}" r="${e}" stroke="${jf}" stroke-dasharray="${s*n/100} ${s}"/><circle cx="${i}" cy="${t}" r="${e}" stroke="${Si}" stroke-dasharray="${s*n/160} ${s}"/></g>`+eu(i,t+e*.16,e*.46,n+"%",'text-anchor="middle"')},xa=(i,t,e,n,s=25)=>Array.from({length:n},(r,a)=>`<circle cx="${i+5}" cy="${t+a*s}" r="4.5" fill="${ya}"/>`+Xe(i+18,t-4+a*s,e*.34,8,ya,4)+Xe(i+e*.56,t-4+a*s,e*(.18+a*7%4*.07),8,a%2?ac:"#4a5a70",4)).join(""),va=(i,t)=>'<rect width="800" height="450" fill="#070d16"/>'+Xe(0,0,154,450,"#0b1422",0)+Xe(20,24,22,22,Si,5)+Xe(52,29,74,12,"#e8eef2",6)+Xe(14,74,126,30,"#1c3514",7)+Array.from({length:6},(e,n)=>Xe(26,84+n*40,10,10,n?"#4a5a70":Si,2)+Xe(50,84+n*40,48+n*13%26,10,n?"#4a5a70":"#9fb0a0",5)).join("")+Xe(176,24,224,24,"#0f1b2b",12)+'<circle cx="736" cy="36" r="7" fill="#3a4a62"/><circle cx="764" cy="36" r="12" fill="#cfd8de"/>'+eu(176,82,20,i)+t,Yf=(i,t)=>va(i,Ve(176,98,410,328)+`<g fill="none" stroke="#e8eef2" stroke-width="3.5" transform="translate(381 166)"><ellipse rx="32" ry="12"/><ellipse rx="32" ry="12" transform="rotate(60)"/><ellipse rx="32" ry="12" transform="rotate(120)"/><circle r="5" fill="${Si}" stroke="none"/></g>`+eu(381,232,20,"How can I help?",'text-anchor="middle"')+Xe(200,254,362,40,"#16233a",8)+Xe(218,269,226,10,ya,5)+Xe(200,304,362,40,"#16233a",8)+Xe(218,319,168,10,ya,5)+Xe(200,364,362,40,"none",20,`stroke="${Si}" stroke-width="2"`)+Xe(220,379,124,10,"#5d6d84",5)+`<circle cx="540" cy="384" r="12" fill="${Si}"/>`+Ve(606,98,174,328)+Array.from({length:7},(e,n)=>Xe(624,122+n*42,70+n*11%28,9,ya,5)+Xe(730,117+n*42,34,19,t.includes(n)?"#5fb312":"#26364e",10)+`<circle cx="${t.includes(n)?754:740}" cy="${126.5+n*42}" r="7" fill="#fff"/>`).join("")),rc=(i,t,e,n,s,r,a)=>`<path d="M${i} ${t-e/2}L${i+e} ${t}L${i} ${t+e/2}L${i-e} ${t}Z" fill="${s}"/><path d="M${i-e} ${t}L${i} ${t+e/2}V${t+e/2+n}L${i-e} ${t+n}Z" fill="${r}"/><path d="M${i+e} ${t}L${i} ${t+e/2}V${t+e/2+n}L${i+e} ${t+n}Z" fill="${a}"/>`,Iv=(i,t)=>rc(i,t+22,34,9,"#36455a","#1c2838","#28364a")+`<path d="M${i-30} ${t+14}V${t-22}L${i+2} ${t-40}V${t-4}Z" fill="#58a6ff"/>`,$f=i=>{let t=[400,278],e=[[150,150,1],[230,118],[648,92,1],[676,212],[626,322,1],[168,334]].map(([n,s,r])=>[i?800-n:n,s,r]);return`<defs><radialGradient id="g"><stop stop-color="#1c3b73"/><stop offset="1" stop-color="#1c3b73" stop-opacity="0"/></radialGradient><linearGradient id="c" x2="0" y2="1"><stop stop-color="#e2f3ff"/><stop offset="1" stop-color="#3d8bea"/></linearGradient></defs><rect width="800" height="450" fill="#0a1120"/><ellipse cx="400" cy="230" rx="330" ry="210" fill="url(#g)"/><g stroke="${Si}" stroke-width="2.5" stroke-dasharray="8 8">`+e.map(([n,s])=>`<path d="M${t}L${n} ${s}"/>`).join("")+'</g><g stroke="#a9d6ff" stroke-width="4" stroke-dasharray="8 9"><path d="M376 158V282M400 158V282M424 158V282"/></g>'+e.map(([n,s,r])=>r?Iv(n,s):rc(n,s-20,28,54,"#7bbcff","#1f5fbf","#3a86e8")).join("")+rc(400,350,130,8,"#2b3a50","#172232","#1f2c40")+[[0,-44],[-50,-22],[50,-22],[-100,0],[0,0],[100,0],[-50,22],[50,22]].map(([n,s])=>rc(400+n,336+s,24,22,"#8cc6ff","#1f5fbf","#3f8cf0")).join("")+'<path d="M316 160a40 40 0 0 1 4-80 62 62 0 0 1 116-24 48 48 0 0 1 58 48 29 29 0 0 1 2 56Z" fill="url(#c)"/>'},Zf={dash:()=>va("Dashboard",Ve(176,98,410,178)+tu(200,122,376,136,[.86,.5,.66,.8,.52,.42,.62,.56,.82,.4,.55,.95,.5,.78])+Ve(606,98,174,178)+sc(693,187,52,68)+Ve(176,294,410,134)+xa(196,318,370,4,28)+Ve(606,294,174,134)+xa(622,318,150,4,28)),crm:()=>va("Customers",Ve(176,98,196,104)+ar(192,122,164,66,[.3,.45,.35,.6,.5,.95],ac)+Ve(390,98,196,104)+ar(406,122,164,66,[.2,.5,.4,.7,.55,.85],jf)+Ve(606,98,174,104)+sc(693,150,32,81)+Ve(176,220,410,208)+ar(196,246,370,162,[.35,.42,.28,.5,.36,.62,.4,.9],"#35d0b0")+Ve(606,220,174,208)+xa(622,248,150,6,30)),models:()=>va("Models",Ve(176,98,260,162)+ar(196,124,220,116,[.3,.4,.25,.65,.45,.55,.85],Si)+Ve(454,98,326,162)+tu(476,120,296,122,[.9,.5,.42,.7,.55,.78,.86,.6,.92,.5,.88])+Ve(176,278,410,150)+xa(196,304,370,5,25)+Ve(606,278,174,150)+sc(693,353,46,74)),usage:()=>va("Overview",Ve(176,98,196,124)+ar(192,124,164,78,[.2,.35,.28,.6,.45,.8,.7],"#6f9dff")+Ve(390,98,196,124)+ar(406,124,164,78,[.25,.4,.35,.7,.5,.75],ac)+Ve(606,98,174,124)+xa(622,122,150,4,26)+Ve(176,240,410,188)+tu(198,262,376,148,[.75,.55,.9,.5,.82,.95,.4,.7,.58,1,.45,.66,.92,.6])+Ve(606,240,174,188)+sc(693,334,54,56)),chat:()=>Yf("AI Interface",[0,3,6]),assist:()=>Yf("Assistants",[2,5]),cloud:()=>$f(0),connect:()=>$f(1)},Jf=i=>Zf[i]?"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">${Zf[i]()}</svg>`):"";var en=window.HELYNX||{},or=en.founders||[],cs=en.games||[],Pv=(en.work||[]).map(i=>({...i,images:i.images&&i.images.length?i.images:i.art?[Jf(i.art)]:[]})),Bi=Pv.filter(i=>i.city!==!1).slice(0,14);var cc=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Lv=i=>i*i*(3-2*i),cu=matchMedia("(prefers-reduced-motion: reduce)").matches,Nv=Math.min(innerWidth,innerHeight)<700;Dt("#yr").textContent=new Date().getFullYear();Bi.length||Dt("[data-id=work]").remove();cs.length||(Dt("[data-id=games]").remove(),Dt('.links a[href="games.html"]').remove());var ba=Dt(".status"),wa=Dt("#b-why"),nu=Dt("#b-kind"),Uv=Dt("#send"),Ea=(en.whatsapp||"").replace(/\D/g,""),Dv=()=>{let i=t=>Dt(t).value.trim();return i("#b-why")?["Hello Helynx,",nu.value&&`I need: ${nu.value}`,i("#b-why"),i("#b-name")&&`Name: ${i("#b-name")}`,i("#b-reach")&&`Reach me at: ${i("#b-reach")}`].filter(Boolean).join(`
`):(ba.textContent="Write one line about what you need, and your message is ready.",wa.focus(),null)},hu=(i,t,e)=>{let n=Pe("button",t?"btn plain":"btn",i);n.type="button",n.addEventListener("click",()=>{let s=Dv();s&&e(s)}),Uv.append(n)};Ea&&hu("Send on WhatsApp",0,i=>window.open(`https://wa.me/${Ea}?text=${encodeURIComponent(i)}`,"_blank","noopener"));en.email&&hu("Send by email",!!Ea,i=>{location.href=`mailto:${en.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(i)}`,ba.textContent=`Your email app should open. If it doesn\u2019t, write to ${en.email}.`});hu("Copy message",!!(Ea||en.email),async i=>{try{await navigator.clipboard.writeText(i),ba.textContent="Message copied."}catch{ba.textContent=i}});!en.email&&!Ea&&!en.phone&&(ba.textContent="Our contact details will be listed here soon.");Dt("#brief").addEventListener("submit",i=>i.preventDefault());var hc=(i,t,e)=>{if(!t)return;let n=Pe("div"),s=Pe("dd");if(e){let r=Pe("a","",t);r.href=e,s.append(r)}else s.textContent=t;n.append(Pe("dt","",i),s),Dt("#details").append(n)};hc("Phone",en.phone,"tel:"+(en.phone||"").replace(/[^+\d]/g,""));hc("Email",en.email,"mailto:"+en.email);hc("Address",en.address);(en.social||[]).forEach(i=>hc(i.label,i.url.replace(/^https?:\/\/(www\.)?/,""),i.url));var Le=null,iu=Dt("#loader"),Fv=Dt("#loader i"),ep=()=>{Le=null,iu.remove(),document.body.classList.add("flat","night")},Ma=(i,t)=>{try{if(t==null)return sessionStorage[i];sessionStorage[i]=t}catch{}};Dt("#stage").addEventListener("webglcontextlost",i=>{if(i.preventDefault(),!Le)return;let t=+Ma("hxLost")||0;Ma("hxLost",t+1),Ma("hxTier",0),t<2?location.reload():ep()});var Ov=async()=>{try{let i=await Gf(Dt("#stage"),{work:Bi,people:or,games:cs.length,reduced:cu,small:Nv,progress:t=>{Fv.style.transform=`scaleX(${t})`}});if(i.ms>34&&i.tier>0&&!/quality=/.test(location.search)&&(Ma("hxTier",i.tier-1),+Ma("hxTier")===i.tier-1))return location.reload(),new Promise(()=>{});Le=i}catch(i){console.warn(i),ep()}},PS=Dt("#case"),su=0,np=()=>!!Dt("dialog[open]"),Bv=i=>{wa.value||(wa.value=i),uc("contact")},ip=i=>{Rn(),Xf(Bi[i],Bv)};Bi.length&&Dt("#w-open").addEventListener("click",()=>ip(su));if(cs.length){let i=Dt("#g-list");cs.forEach(t=>{let e=Pe("button","",t.name);e.type="button",e.addEventListener("click",()=>{Rn(),qf(t)}),i.append(e)}),Dt("#g-play").addEventListener("click",()=>{Rn(),ga(cs[0])})}{let i=new URLSearchParams(location.search).get("like");i==="game"?nu.value="Game development":i&&(wa.value=`Something like your \u201C${i.slice(0,80)}\u201D.`)}var bi=[],kv=Dt("#parts"),sp=()=>{Le&&Le.lot.set(bi),Dt("#p-count").textContent=bi.length?`${bi.length} ${bi.length===1?"floor":"floors"} high`:""};jl.forEach(([i])=>{let t=Pe("button","",i);t.type="button",t.setAttribute("aria-pressed","false"),t.addEventListener("click",()=>{let e=bi.indexOf(i);e<0?bi.push(i):bi.splice(e,1),t.setAttribute("aria-pressed",e<0),sp(),Rn()}),kv.append(t)});Dt("#plan").addEventListener("click",()=>{if(!bi.length){Dt("#p-count").textContent="Tap at least one part first.";return}wa.value=`I need: ${bi.join(", ")}.`+(Dt("#size").value?` People who will use it: ${Dt("#size").value}.`:""),uc("contact")});var rp=Dt("#f-list"),ru=i=>{Le&&(Le.crew.active=i),[...rp.children].forEach((t,e)=>{t.classList.toggle("cur",e===i),t.firstChild.setAttribute("aria-expanded",e===i)})},uu=!0;or.forEach((i,t)=>{let e=Pe("li"),n=Pe("button"),s=Pe("span");if(n.type="button",i.photo){let a=Pe("img");a.src=i.photo,a.alt="",n.append(a)}s.append(Pe("b","",i.name||i.role)),i.name&&s.append(Pe("i","",i.role)),s.append(Pe("em","",i.about)),n.append(s),e.append(n),rp.append(e);let r=()=>{uu=!1,ru(t)};n.addEventListener("click",r),n.addEventListener("focus",r),n.addEventListener("pointerenter",a=>a.pointerType==="mouse"&&r())});var lc={top:"Start",software:"Software",websites:"Websites",automation:"Automation",networks:"IT and networks",cloud:"Cloud and AI",games:"Games",work:"Our work",build:"Build your own",process:"How it works",founders:"Who we are",contact:"Talk to us"},nn=[],qe=[],au=[],Qf=()=>{let i=innerHeight,t=0;nn=qe.map((e,n)=>{let s=n&&qe[n-1].id===e.id,r=n?s?e.id==="process"?.55:.85:e.id==="contact"?1.5:1.25:0,a=e.id==="contact"?0:e.id==="process"?.3:s||e.id==="work"?.45:e.id==="top"?.12:.65,o=t+r*i,l=o+a*i;return t=l,[o,l]}),Dt("#track").style.height=t+"px"},hi=i=>{for(let t=0;t<nn.length;t++)if(i<=nn[t][1]){if(i>=nn[t][0])return t;let e=nn[t-1][1];return t-1+Lv(cc((i-e)/(nn[t][0]-e)))}return nn.length-1},ou=i=>i===0?0:i===nn.length-1?nn[i][0]:(nn[i][0]+nn[i][1])/2,Sa=0,zv=(i,t)=>{cancelAnimationFrame(Sa);let e=scrollY,n=performance.now();if(cu){scrollTo(0,i);return}let s=r=>{let a=cc((r-n)/t);scrollTo(0,e+(i-e)*(a<.5?2*a*a:1-(2-2*a)**2/2)),a<1&&(Sa=requestAnimationFrame(s))};Sa=requestAnimationFrame(s)},ap=()=>Math.round(hi(scrollY)),Aa=(i,t)=>{i=cc(i,0,qe.length-1),zv(ou(i),t||cc(1500+Math.abs(i-hi(scrollY))*650,1500,5200))},uc=i=>{if(!Le){(Dt("#"+i)||Dt(`[data-id="${i}"]`)||document.body).scrollIntoView();return}let t=qe.findIndex(e=>e.id===i);t>=0&&Aa(t)};document.addEventListener("click",i=>{let t=i.target.closest('a[href^="#"]');t&&(i.preventDefault(),Rn(),uc(t.getAttribute("href").slice(1)))});var lr=0,Ta=Dt("#tour"),Rn=()=>{lr&&(clearTimeout(lr),lr=0,Ta.setAttribute("aria-pressed","false"),Ta.setAttribute("aria-label","Play the tour"))},op=()=>{let i=Math.floor(hi(scrollY)+.02)+1;if(i>=qe.length)return Rn();Aa(i,3e3),lr=setTimeout(i===qe.length-1?Rn:op,3e3+(qe[i].id==="process"?1700:3300))},lp=()=>{ap()>=qe.length-1&&scrollTo(0,0),Ta.setAttribute("aria-pressed","true"),Ta.setAttribute("aria-label","Pause the tour"),lr=1,op()};Ta.addEventListener("click",()=>{lr?(Rn(),cancelAnimationFrame(Sa)):lp()});Dt("#start").addEventListener("click",()=>{Le&&lp()});for(let i of["wheel","touchmove"])addEventListener(i,()=>{Rn(),cancelAnimationFrame(Sa)},{passive:!0});Dt("#prev").addEventListener("click",()=>{Rn(),Aa(Math.ceil(hi(scrollY)-.02)-1)});Dt("#next").addEventListener("click",()=>{Rn(),Aa(Math.floor(hi(scrollY)+.02)+1)});addEventListener("keydown",i=>{/INPUT|TEXTAREA|SELECT/.test(i.target.tagName)||np()||!Le||(i.key==="ArrowRight"&&Dt("#next").click(),i.key==="ArrowLeft"&&Dt("#prev").click(),/Page|Home|End|Arrow(Up|Down)|^ $/.test(i.key)&&Rn())});Dt("#light").addEventListener("click",()=>{if(!Le)return;let i=Le.S;i.mode=i.mode?null:i.day>.55?"day":"night"});var cp=Kh(".hero,.card"),hp=Dt("#route"),Vv=Dt("#here"),Gv=Dt(".dock"),lu="",oc="",Hv=i=>{let t=Math.round(i),e=qe[t],n=Math.abs(i-t)<(e.id==="process"||e.id==="work"?.6:.2)||(qe[t-1]||{}).id===e.id&&i<t?e.id:"";if(n!==lu&&(lu=n,cp.forEach(s=>s.classList.toggle("on",s.dataset.id===n)),n==="founders"&&(uu=!0)),e.id!==oc){oc=e.id,Vv.textContent=lc[oc];let s=au.indexOf(oc);[...hp.children].forEach((r,a)=>{r.classList.toggle("cur",a===s),r.classList.toggle("past",a<s),a===s?r.setAttribute("aria-current","step"):r.removeAttribute("aria-current")})}if(e.id==="work"){Dt("[data-id=work]").classList.toggle("right",e.side<0);let s=t-qe.findIndex(r=>r.id==="work");(s!==su||!Dt("#w-name").textContent)&&(su=s,Dt("#w-name").textContent=Bi[s].name,Dt("#w-about").textContent=Qh(Bi[s]),Dt("#w-count").textContent=`${s+1} of ${Bi.length}`)}if(e.id==="process"){let s=t-qe.findIndex(r=>r.id==="process");Kh("#steps li").forEach((r,a)=>r.classList.toggle("cur",a===s))}document.body.classList.toggle("night",Le.S.day>.6),Gv.classList.toggle("away",scrollY>nn[nn.length-1][0]+(innerWidth<761?-4:innerHeight*.12))},tp=async()=>{if(await Ov(),!Le)return;qe=Le.stops,au=[...new Set(qe.map(d=>d.id))],au.forEach(d=>{let u=Pe("a");u.href="#"+d,u.append(Pe("span","",lc[d])),u.title=lc[d],hp.append(u)}),cp.forEach(d=>{let u=qe.find(f=>f.id===d.dataset.id);u&&u.side<0&&d.classList.add("right")}),window.helynxCity={goTo:uc,info:Le.info,world:Le,toU:()=>hi(scrollY)},Qf(),or.length&&ru(0),sp();let i=innerWidth;addEventListener("resize",()=>{if(Math.abs(innerWidth-i)>1||innerWidth>760){let d=ap();i=innerWidth,Qf(),d&&scrollY<nn[nn.length-1][0]&&scrollTo(0,ou(d))}Le.resize()});let t=Le.S;addEventListener("pointermove",d=>{t.mx=d.clientX/innerWidth*2-1,t.my=d.clientY/innerHeight*2-1,d.pointerType==="mouse"&&(e=d)},{passive:!0});let e=null,n=null,s=hi(scrollY),r=performance.now(),a=0,o=0,l=d=>d===document.documentElement||d===document.body||d.id==="track"||d.tagName==="MAIN";addEventListener("pointerdown",d=>{n=[d.clientX,d.clientY]}),addEventListener("click",d=>{if(!l(d.target)||!n||Math.hypot(d.clientX-n[0],d.clientY-n[1])>8)return;let u=Le.pick(d.clientX,d.clientY);if(!(u<0)){if(Rn(),qe[u].id==="games"&&Math.abs(hi(scrollY)-u)<.3)return ga(cs[0]);qe[u].id==="work"&&Math.abs(hi(scrollY)-u)<.3?ip(u-qe.findIndex(f=>f.id==="work")):Aa(u)}});let c=d=>{let u=Math.min(.1,(d-r)/1e3)||.016;r=d;let f=hi(scrollY),p=s;if(s=cu?f:s+(f-s)*(1-Math.exp(-u*6)),Math.abs(f-s)<4e-4&&(s=f),t.u=s,t.vu=(s-p)/u,Hv(s),lu==="founders"&&uu&&or.length&&(a+=u)>2.6&&(a=0,ru((Le.crew.active+1)%or.length)),e&&Math.abs(t.vu)<.05&&(document.body.style.cursor=l(e.target)&&Le.pick(e.clientX,e.clientY)>=0?"pointer":"",e=null),!Le)return;(!(np()||scrollY>nn[nn.length-1][0]+innerHeight*.4)||(o=(o+1)%4)===0)&&Le.frame(d),requestAnimationFrame(c)};requestAnimationFrame(c),iu.classList.add("gone"),setTimeout(()=>iu.remove(),900);let h=location.hash.slice(1);h&&lc[h]&&scrollTo(0,ou(qe.findIndex(d=>d.id===h)))};Promise.race([document.fonts?document.fonts.load("700 40px Saira"):0,new Promise(i=>setTimeout(i,1500))]).then(tp,tp);})();
