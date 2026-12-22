(()=>{var wc="170";var cd=0,jc=1,hd=2;var au=1,Sc=2,Qi=3,Sn=0,ri=1,Ne=2,Mn=0,bn=1,En=2,Qc=3,th=4,ud=5,Fn=100,dd=101,fd=102,pd=103,md=104,gd=200,xd=201,yd=202,vd=203,ja=204,Qa=205,_d=206,Md=207,bd=208,wd=209,Sd=210,Ed=211,Td=212,Ad=213,Rd=214,tl=0,el=1,il=2,ws=3,nl=4,sl=5,rl=6,ol=7,Bo=0,Cd=1,Id=2,wn=0,Pd=1,Ld=2,Dd=3,Ec=4,Ud=5,zd=6,Nd=7;var lu=300,Ss=301,Es=302,al=303,ll=304,Ho=306,Vn=1e3,Hn=1001,cl=1002,vi=1003,kd=1004;var Lr=1005;var Ei=1006,ya=1007;var en=1008;var rn=1009,cu=1010,hu=1011,hr=1012,Tc=1013,Gn=1014,Bi=1015,Mr=1016,Ac=1017,Rc=1018,Ts=1020,uu=35902,du=1021,fu=1022,Di=1023,pu=1024,mu=1025,_s=1026,As=1027,Cc=1028,Ic=1029,gu=1030,Pc=1031;var Lc=1033,oo=33776,ao=33777,lo=33778,co=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,xl=37808,yl=37809,vl=37810,_l=37811,Ml=37812,bl=37813,wl=37814,Sl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Il=37821,ho=36492,Pl=36494,Ll=36495,xu=36283,Dl=36284,Ul=36285,zl=36286;var uo=2300,Nl=2301,va=2302,eh=2400,ih=2401,nh=2402;var Fd=3200,Od=3201;var Vo=0,Bd=1,_n="",Je="srgb",Us="srgb-linear",Go="linear",Se="srgb";var ns=7680;var sh=519,Hd=512,Vd=513,Gd=514,yu=515,Wd=516,qd=517,Xd=518,Yd=519,rh=35044,Wo=35048;var oh="300 es",nn=2e3,fo=2001,Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,kl=180/Math.PI;function zs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[r&255]+ni[r>>8&255]+ni[r>>16&255]+ni[r>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function ti(r,t,e){return Math.max(t,Math.min(e,r))}function $d(r,t){return(r%t+t)%t}function Ma(r,t,e){return(1-e)*r+e*t}function Ks(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ci(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Mt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ti(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class r{constructor(t,e,i,n,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],_=n[1],v=n[4],y=n[7],E=n[2],S=n[5],R=n[8];return s[0]=o*x+a*_+l*E,s[3]=o*g+a*v+l*S,s[6]=o*p+a*y+l*R,s[1]=c*x+h*_+u*E,s[4]=c*g+h*v+u*S,s[7]=c*p+h*y+u*R,s[2]=d*x+f*_+m*E,s[5]=d*g+f*v+m*S,s[8]=d*p+f*y+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ba=new ae;function vu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function po(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zd(){let r=po("canvas");return r.style.display="block",r}var ah={};function sr(r){r in ah||(ah[r]=!0,console.warn(r))}function Jd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Kd(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jd(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(r.r=sn(r.r),r.g=sn(r.g),r.b=sn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_n?Go:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function sn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ms(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var lh=[.64,.33,.3,.6,.15,.06],ch=[.2126,.7152,.0722],hh=[.3127,.329],uh=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Us]:{primaries:lh,whitePoint:hh,transfer:Go,toXYZ:uh,fromXYZ:dh,luminanceCoefficients:ch,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:lh,whitePoint:hh,transfer:Se,toXYZ:uh,fromXYZ:dh,luminanceCoefficients:ch,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var ss,Fl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=po("canvas")),ss.width=t.width,ss.height=t.height;let i=ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=sn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sn(e[i]/255)*255):e[i]=sn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(wa(n[o].image)):s.push(wa(n[o]))}else s=wa(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function wa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Fl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tf=0,hi=class r extends Tn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Hn,n=Hn,s=Ei,o=en,a=Di,l=rn,c=r.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=zs(),this.name="",this.source=new mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=lu;hi.DEFAULT_ANISOTROPY=1;var Oe=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,E=(p+1)/2,S=(h+d)/4,R=(u+x)/4,C=(m+g)/4;return v>y&&v>E?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=S/i,s=R/i):y>E?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=S/n,s=C/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=R/s,n=C/s),this.set(i,n,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Tn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new hi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},go=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=vi,this.minFilter=vi,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=vi,this.minFilter=vi,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,p*_);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}let y=a*_;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ti(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ti(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new I,fh=new Le,an=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(s,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Ur.subVectors(this.max,js),rs.subVectors(t.a,js),os.subVectors(t.b,js),as.subVectors(t.c,js),pn.subVectors(os,rs),mn.subVectors(as,os),Pn.subVectors(rs,as);let e=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-Pn.z,Pn.y,pn.z,0,-pn.x,mn.z,0,-mn.x,Pn.z,0,-Pn.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-Pn.y,Pn.x,0];return!Ea(e,rs,os,as,Ur)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,rs,os,as,Ur))?!1:(zr.crossVectors(pn,mn),e=[zr.x,zr.y,zr.z],Ea(e,rs,os,as,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$i=[new I,new I,new I,new I,new I,new I,new I,new I],Ii=new I,Dr=new an,rs=new I,os=new I,as=new I,pn=new I,mn=new I,Pn=new I,js=new I,Ur=new I,zr=new I,Ln=new I;function Ea(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Ln.fromArray(r,s);let a=n.x*Math.abs(Ln.x)+n.y*Math.abs(Ln.y)+n.z*Math.abs(Ln.z),l=t.dot(Ln),c=e.dot(Ln),h=i.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ef=new an,Qs=new I,Ta=new I,An=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ef.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Qs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Ta)),this.expandByPoint(Qs.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new I,Aa=new I,Nr=new I,gn=new I,Ra=new I,kr=new I,Ca=new I,xo=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Aa.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(Aa);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=gn.dot(this.direction),l=-gn.dot(Nr),c=gn.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Aa).addScaledVector(Nr,d),f}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),n=Zi.dot(Zi)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,n,s){Ra.subVectors(e,t),kr.subVectors(i,t),Ca.crossVectors(Ra,kr);let o=this.direction.dot(Ca),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gn.subVectors(this.origin,t);let l=a*this.direction.dot(kr.crossVectors(gn,kr));if(l<0)return null;let c=a*this.direction.dot(Ra.cross(gn));if(c<0||l+c>o)return null;let h=-a*gn.dot(Ca);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class r{constructor(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g)}set(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ls.setFromMatrixColumn(t,0).length(),s=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nf,t,sf)}lookAt(t,e,i){let n=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),xn.crossVectors(i,xi),xn.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),xn.crossVectors(i,xi)),xn.normalize(),Fr.crossVectors(xi,xn),n[0]=xn.x,n[4]=Fr.x,n[8]=xi.x,n[1]=xn.y,n[5]=Fr.y,n[9]=xi.y,n[2]=xn.z,n[6]=Fr.z,n[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],E=i[15],S=n[0],R=n[4],C=n[8],b=n[12],M=n[1],A=n[5],B=n[9],P=n[13],O=n[2],Z=n[6],q=n[10],K=n[14],Q=n[3],yt=n[7],bt=n[11],Ut=n[15];return s[0]=o*S+a*M+l*O+c*Q,s[4]=o*R+a*A+l*Z+c*yt,s[8]=o*C+a*B+l*q+c*bt,s[12]=o*b+a*P+l*K+c*Ut,s[1]=h*S+u*M+d*O+f*Q,s[5]=h*R+u*A+d*Z+f*yt,s[9]=h*C+u*B+d*q+f*bt,s[13]=h*b+u*P+d*K+f*Ut,s[2]=m*S+x*M+g*O+p*Q,s[6]=m*R+x*A+g*Z+p*yt,s[10]=m*C+x*B+g*q+p*bt,s[14]=m*b+x*P+g*K+p*Ut,s[3]=_*S+v*M+y*O+E*Q,s[7]=_*R+v*A+y*Z+E*yt,s[11]=_*C+v*B+y*q+E*bt,s[15]=_*b+v*P+y*K+E*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-n*c*u-s*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+s*o*d-n*o*f+n*c*h-s*l*h)+g*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=u*g*c-x*d*c+x*l*f-a*g*f-u*l*p+a*d*p,v=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*x*c-m*u*c+m*a*f-o*x*f-h*a*p+o*u*p,E=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,S=e*_+i*v+n*y+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=_*R,t[1]=(x*d*s-u*g*s-x*n*f+i*g*f+u*n*p-i*d*p)*R,t[2]=(a*g*s-x*l*s+x*n*c-i*g*c-a*n*p+i*l*p)*R,t[3]=(u*l*s-a*d*s-u*n*c+i*d*c+a*n*f-i*l*f)*R,t[4]=v*R,t[5]=(h*g*s-m*d*s+m*n*f-e*g*f-h*n*p+e*d*p)*R,t[6]=(m*l*s-o*g*s-m*n*c+e*g*c+o*n*p-e*l*p)*R,t[7]=(o*d*s-h*l*s+h*n*c-e*d*c-o*n*f+e*l*f)*R,t[8]=y*R,t[9]=(m*u*s-h*x*s-m*i*f+e*x*f+h*i*p-e*u*p)*R,t[10]=(o*x*s-m*a*s+m*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=E*R,t[13]=(h*x*n-m*u*n+m*i*d-e*x*d-h*i*g+e*u*g)*R,t[14]=(m*a*n-o*x*n-m*i*l+e*x*l+o*i*g-e*a*g)*R,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,m=s*u,x=o*h,g=o*u,p=a*u,_=l*c,v=l*h,y=l*u,E=i.x,S=i.y,R=i.z;return n[0]=(1-(x+p))*E,n[1]=(f+y)*E,n[2]=(m-v)*E,n[3]=0,n[4]=(f-y)*S,n[5]=(1-(d+p))*S,n[6]=(g+_)*S,n[7]=0,n[8]=(m+v)*R,n[9]=(g-_)*R,n[10]=(1-(d+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=ls.set(n[0],n[1],n[2]).length(),o=ls.set(n[4],n[5],n[6]).length(),a=ls.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Pi.copy(this);let c=1/s,h=1/o,u=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=nn){let l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,m;if(a===nn)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===fo)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=nn){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),d=(e+t)*c,f=(i+n)*h,m,x;if(a===nn)m=(o+s)*u,x=-2*u;else if(a===fo)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ls=new I,Pi=new he,nf=new I(0,0,0),sf=new I(1,1,1),xn=new I,Fr=new I,xi=new I,ph=new he,mh=new Le,qe=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ti(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ti(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rf=0,gh=new I,cs=new Le,Ji=new he,Or=new I,tr=new I,of=new I,af=new Le,xh=new I(1,0,0),yh=new I(0,1,0),vh=new I(0,0,1),_h={type:"added"},lf={type:"removed"},hs={type:"childadded",child:null},Ia={type:"childremoved",child:null},Be=class r extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new qe,i=new Le,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new he},normalMatrix:{value:new ae}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Or.copy(t):Or.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(tr,Or,this.up):Ji.lookAt(Or,tr,this.up),this.quaternion.setFromRotationMatrix(Ji),n&&(Ji.extractRotation(n.matrixWorld),cs.setFromRotationMatrix(Ji),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lf),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Be.DEFAULT_UP=new I(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new I,Ki=new I,Pa=new I,ji=new I,us=new I,ds=new I,Mh=new I,La=new I,Da=new I,Ua=new I,za=new Oe,Na=new Oe,ka=new Oe,On=class r{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Li.subVectors(t,e),n.cross(Li);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Li.subVectors(n,e),Ki.subVectors(i,e),Pa.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(Ki),l=Li.dot(Pa),c=Ki.dot(Ki),h=Ki.dot(Pa),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return za.setScalar(0),Na.setScalar(0),ka.setScalar(0),za.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,i),ka.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(za,s.x),o.addScaledVector(Na,s.y),o.addScaledVector(ka,s.z),o}static isFrontFacing(t,e,i,n){return Li.subVectors(i,e),Ki.subVectors(t,e),Li.cross(Ki).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Li.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;us.subVectors(n,i),ds.subVectors(s,i),La.subVectors(t,i);let l=us.dot(La),c=ds.dot(La);if(l<=0&&c<=0)return e.copy(i);Da.subVectors(t,n);let h=us.dot(Da),u=ds.dot(Da);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(us,o);Ua.subVectors(t,s);let f=us.dot(Ua),m=ds.dot(Ua);if(m>=0&&f<=m)return e.copy(s);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ds,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Mh.subVectors(s,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(Mh,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Fa(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=me.workingColorSpace){if(t=$d(t,1),e=ti(e,0,1),i=ti(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Fa(o,s,t+1/3),this.g=Fa(o,s,t),this.b=Fa(o,s,t-1/3)}return me.toWorkingColorSpace(this,n),this}setStyle(t,e=Je){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=_u[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return me.fromWorkingColorSpace(si.copy(this),t),Math.round(ti(si.r*255,0,255))*65536+Math.round(ti(si.g*255,0,255))*256+Math.round(ti(si.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(si.copy(this),e);let i=si.r,n=si.g,s=si.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=Je){me.fromWorkingColorSpace(si.copy(this),t);let e=si.r,i=si.g,n=si.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(Br);let i=Ma(yn.h,Br.h,e),n=Ma(yn.s,Br.s,e),s=Ma(yn.l,Br.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Wt;Wt.NAMES=_u;var cf=0,Hi=class extends Tn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=zs(),this.name="",this.blending=bn,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bn&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==Fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new I,Hr=new Mt,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ks(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ci(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=ci(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ci(e,this.array),i=ci(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ci(e,this.array),i=ci(i,this.array),n=ci(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ci(e,this.array),i=ci(i,this.array),n=ci(n,this.array),s=ci(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}};var vo=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _o=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},hf=0,Si=new he,Oa=new Be,fs=new I,yi=new an,er=new an,Ze=new I,Re=class r extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?_o:vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(yi.min,er.min),yi.expandByPoint(Ze),Ze.addVectors(yi.max,er.max),yi.expandByPoint(Ze)):(yi.expandByPoint(er.min),yi.expandByPoint(er.max))}yi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Ze.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ze));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ze.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(t,c),Ze.add(fs)),n=Math.max(n,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new I,l[C]=new I;let c=new I,h=new I,u=new I,d=new Mt,f=new Mt,m=new Mt,x=new I,g=new I;function p(C,b,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(A),a[C].add(x),a[b].add(x),a[M].add(x),l[C].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){let M=_[C],A=M.start,B=M.count;for(let P=A,O=A+B;P<O;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new I,y=new I,E=new I,S=new I;function R(C){E.fromBufferAttribute(n,C),S.copy(E);let b=a[C];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(S,b);let A=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,b=_.length;C<b;++C){let M=_[C],A=M.start,B=M.count;for(let P=A,O=A+B;P<O;P+=3)R(t.getX(P+0)),R(t.getX(P+1)),R(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,s=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new he,Dn=new xo,Vr=new An,wh=new I,Gr=new I,Wr=new I,qr=new I,Ba=new I,Xr=new I,Sh=new I,Yr=new I,Gt=class extends Be{constructor(t=new Re,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Xr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ba.fromBufferAttribute(u,t),o?Xr.addScaledVector(Ba,h):Xr.addScaledVector(Ba.sub(e),h))}e.add(Xr)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(s),Dn.copy(t.ray).recast(t.near),!(Vr.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(Vr,wh)===null||Dn.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(bh.copy(s).invert(),Dn.copy(t.ray).applyMatrix4(bh),!(i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){let S=a.getX(y),R=a.getX(y+1),C=a.getX(y+2);n=$r(this,p,t,i,c,h,u,S,R,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);n=$r(this,o,t,i,c,h,u,_,v,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){let S=y,R=y+1,C=y+2;n=$r(this,p,t,i,c,h,u,S,R,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;n=$r(this,o,t,i,c,h,u,_,v,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function uf(r,t,e,i,n,s,o,a){let l;if(t.side===ri?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===Sn,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:r}}function $r(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,Gr),r.getVertexPosition(l,Wr),r.getVertexPosition(c,qr);let h=uf(r,t,e,i,Gr,Wr,qr,Sh);if(h){let u=new I;On.getBarycoord(Sh,Gr,Wr,qr,u),n&&(h.uv=On.getInterpolatedAttribute(n,a,l,c,u,new Mt)),s&&(h.uv1=On.getInterpolatedAttribute(s,a,l,c,u,new Mt)),o&&(h.normal=On.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};On.getNormal(Gr,Wr,qr,d.normal),h.face=d,h.barycoord=u}return h}var De=class r extends Re{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function m(x,g,p,_,v,y,E,S,R,C,b){let M=y/R,A=E/C,B=y/2,P=E/2,O=S/2,Z=R+1,q=C+1,K=0,Q=0,yt=new I;for(let bt=0;bt<q;bt++){let Ut=bt*A-P;for(let Kt=0;Kt<Z;Kt++){let ne=Kt*M-B;yt[x]=ne*_,yt[g]=Ut*v,yt[p]=O,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[g]=0,yt[p]=S>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Kt/R),u.push(1-bt/C),K+=1}}for(let bt=0;bt<C;bt++)for(let Ut=0;Ut<R;Ut++){let Kt=d+Ut+Z*bt,ne=d+Ut+Z*(bt+1),rt=d+(Ut+1)+Z*(bt+1),xt=d+(Ut+1)+Z*bt;l.push(Kt,ne,xt),l.push(ne,rt,xt),Q+=6}a.addGroup(f,Q,b),f+=Q,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function oi(r){let t={};for(let e=0;e<r.length;e++){let i=Rs(r[e]);for(let n in i)t[n]=i[n]}return t}function df(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Mu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var ff={clone:Rs,merge:oi},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Mo=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new I,Eh=new Mt,Th=new Mt,ei=class extends Mo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kl*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Th),e.subVectors(Th,Eh)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_a*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,Hl=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ei(ps,ms,t,e);n.layers=this.layers,this.add(n);let s=new ei(ps,ms,t,e);s.layers=this.layers,this.add(s);let o=new ei(ps,ms,t,e);o.layers=this.layers,this.add(o);let a=new ei(ps,ms,t,e);a.layers=this.layers,this.add(a);let l=new ei(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new ei(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===nn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},bo=class extends hi{constructor(t,e,i,n,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vl=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new bo(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ei}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new De(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:Mn});s.uniforms.tEquirect.value=e;let o=new Gt(n,s),a=e.minFilter;return e.minFilter===en&&(e.minFilter=Ei),new Hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Ha=new I,gf=new I,xf=new ae,tn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ha.subVectors(i,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ha),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xf.getNormalMatrix(t),n=this.coplanarPoint(Ha).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Un=new An,Zr=new I,ur=class{constructor(t=new tn,e=new tn,i=new tn,n=new tn,s=new tn,o=new tn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=nn){let i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],m=n[9],x=n[10],g=n[11],p=n[12],_=n[13],v=n[14],y=n[15];if(i[0].setComponents(l-s,d-c,g-f,y-p).normalize(),i[1].setComponents(l+s,d+c,g+f,y+p).normalize(),i[2].setComponents(l+o,d+h,g+m,y+_).normalize(),i[3].setComponents(l-o,d-h,g-m,y-_).normalize(),i[4].setComponents(l-a,d-u,g-x,y-v).normalize(),e===nn)i[5].setComponents(l+a,d+u,g+x,y+v).normalize();else if(e===fo)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(t){return Un.center.set(0,0,0),Un.radius=.7071067811865476,Un.applyMatrix4(t.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Zr.x=n.normal.x>0?t.max.x:t.min.x,Zr.y=n.normal.y>0?t.max.y:t.min.y,Zr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bu(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function yf(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var di=class r extends Re{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<c;v++){let y=v*u-s;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),E=_+1+c*(p+1),S=_+1+c*p;f.push(v,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Af=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vf=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,yp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,q0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:vf,alphahash_pars_fragment:_f,alphamap_fragment:Mf,alphamap_pars_fragment:bf,alphatest_fragment:wf,alphatest_pars_fragment:Sf,aomap_fragment:Ef,aomap_pars_fragment:Tf,batching_pars_vertex:Af,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:If,bsdfs:Pf,iridescence_fragment:Lf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:kf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:Bf,color_vertex:Hf,common:Vf,cube_uv_reflection_fragment:Gf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:qf,displacementmap_vertex:Xf,emissivemap_fragment:Yf,emissivemap_pars_fragment:$f,colorspace_fragment:Zf,colorspace_pars_fragment:Jf,envmap_fragment:Kf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Qf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:ip,fog_pars_vertex:np,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:xp,lights_fragment_begin:yp,lights_fragment_maps:vp,lights_fragment_end:_p,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Sp,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Pp,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:zp,normal_fragment_begin:Np,normal_fragment_maps:kp,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:qp,opaque_fragment:Xp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:i0,shadowmask_pars_fragment:n0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:y0,background_frag:v0,backgroundCube_vert:_0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:w0,depth_vert:S0,depth_frag:E0,distanceRGBA_vert:T0,distanceRGBA_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:z0,meshmatcap_vert:N0,meshmatcap_frag:k0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:H0,meshphysical_vert:V0,meshphysical_frag:G0,meshtoon_vert:W0,meshtoon_frag:q0,points_vert:X0,points_frag:Y0,shadow_vert:$0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:K0},At={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Oi={basic:{uniforms:oi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:oi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:oi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:oi([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:oi([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:oi([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:oi([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:oi([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:oi([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:oi([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:oi([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:oi([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:oi([At.lights,At.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Oi.physical={uniforms:oi([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Jr={r:0,b:0,g:0},zn=new qe,j0=new he;function Q0(r,t,e,i,n,s,o){let a=new Wt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=m(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Ho)?(h===void 0&&(h=new Gt(new De(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Rs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),zn.copy(v.backgroundRotation),zn.x*=-1,zn.y*=-1,zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(zn)),h.material.toneMapped=me.getTransfer(y.colorSpace)!==Se,(u!==y||d!==y.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Gt(new di(2,2),new ui({name:"BackgroundMaterial",uniforms:Rs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=me.getTransfer(y.colorSpace)!==Se,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Jr,Mu(r)),i.buffers.color.setClear(Jr.r,Jr.g,Jr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g}}function tm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(M,A,B,P,O){let Z=!1,q=u(P,B,A);s!==q&&(s=q,c(s.object)),Z=f(M,P,B,O),Z&&m(M,P,B,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(M,A,B,P),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,A,B){let P=B.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let Z=O[A.id];Z===void 0&&(Z={},O[A.id]=Z);let q=Z[P];return q===void 0&&(q=d(l()),Z[P]=q),q}function d(M){let A=[],B=[],P=[];for(let O=0;O<e;O++)A[O]=0,B[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:B,attributeDivisors:P,object:M,attributes:{},index:null}}function f(M,A,B,P){let O=s.attributes,Z=A.attributes,q=0,K=B.getAttributes();for(let Q in K)if(K[Q].location>=0){let bt=O[Q],Ut=Z[Q];if(Ut===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(Ut=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(Ut=M.instanceColor)),bt===void 0||bt.attribute!==Ut||Ut&&bt.data!==Ut.data)return!0;q++}return s.attributesNum!==q||s.index!==P}function m(M,A,B,P){let O={},Z=A.attributes,q=0,K=B.getAttributes();for(let Q in K)if(K[Q].location>=0){let bt=Z[Q];bt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(bt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(bt=M.instanceColor));let Ut={};Ut.attribute=bt,bt&&bt.data&&(Ut.data=bt.data),O[Q]=Ut,q++}s.attributes=O,s.attributesNum=q,s.index=P}function x(){let M=s.newAttributes;for(let A=0,B=M.length;A<B;A++)M[A]=0}function g(M){p(M,0)}function p(M,A){let B=s.newAttributes,P=s.enabledAttributes,O=s.attributeDivisors;B[M]=1,P[M]===0&&(r.enableVertexAttribArray(M),P[M]=1),O[M]!==A&&(r.vertexAttribDivisor(M,A),O[M]=A)}function _(){let M=s.newAttributes,A=s.enabledAttributes;for(let B=0,P=A.length;B<P;B++)A[B]!==M[B]&&(r.disableVertexAttribArray(B),A[B]=0)}function v(M,A,B,P,O,Z,q){q===!0?r.vertexAttribIPointer(M,A,B,O,Z):r.vertexAttribPointer(M,A,B,P,O,Z)}function y(M,A,B,P){x();let O=P.attributes,Z=B.getAttributes(),q=A.defaultAttributeValues;for(let K in Z){let Q=Z[K];if(Q.location>=0){let yt=O[K];if(yt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),yt!==void 0){let bt=yt.normalized,Ut=yt.itemSize,Kt=t.get(yt);if(Kt===void 0)continue;let ne=Kt.buffer,rt=Kt.type,xt=Kt.bytesPerElement,kt=rt===r.INT||rt===r.UNSIGNED_INT||yt.gpuType===Tc;if(yt.isInterleavedBufferAttribute){let vt=yt.data,Vt=vt.stride,te=yt.offset;if(vt.isInstancedInterleavedBuffer){for(let jt=0;jt<Q.locationSize;jt++)p(Q.location+jt,vt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let jt=0;jt<Q.locationSize;jt++)g(Q.location+jt);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let jt=0;jt<Q.locationSize;jt++)v(Q.location+jt,Ut/Q.locationSize,rt,bt,Vt*xt,(te+Ut/Q.locationSize*jt)*xt,kt)}else{if(yt.isInstancedBufferAttribute){for(let vt=0;vt<Q.locationSize;vt++)p(Q.location+vt,yt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let vt=0;vt<Q.locationSize;vt++)g(Q.location+vt);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let vt=0;vt<Q.locationSize;vt++)v(Q.location+vt,Ut/Q.locationSize,rt,bt,Ut*xt,Ut/Q.locationSize*vt*xt,kt)}}else if(q!==void 0){let bt=q[K];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(Q.location,bt);break;case 3:r.vertexAttrib3fv(Q.location,bt);break;case 4:r.vertexAttrib4fv(Q.location,bt);break;default:r.vertexAttrib1fv(Q.location,bt)}}}}_()}function E(){C();for(let M in i){let A=i[M];for(let B in A){let P=A[B];for(let O in P)h(P[O].object),delete P[O];delete A[B]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let A=i[M.id];for(let B in A){let P=A[B];for(let O in P)h(P[O].object),delete P[O];delete A[B]}delete i[M.id]}function R(M){for(let A in i){let B=i[A];if(B[M.id]===void 0)continue;let P=B[M.id];for(let O in P)h(P[O].object),delete P[O];delete B[M.id]}}function C(){b(),o=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function em(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function im(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Di&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==rn&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Bi&&!C)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function nm(r){let t=this,e=null,i=0,n=!1,s=!1,o=new tn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{let _=s?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=h(m,d,v,f);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function sm(r){let t=new WeakMap;function e(o,a){return a===al?o.mapping=Ss:a===ll&&(o.mapping=Es),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===ll)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vl(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var wo=class extends Mo{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ys=4,Ah=[.125,.215,.35,.446,.526,.582],Bn=20,Va=new wo,Rh=new Wt,Ga=null,Wa=0,qa=0,Xa=!1,kn=(1+Math.sqrt(5))/2,gs=1/kn,Ch=[new I(-kn,gs,0),new I(kn,gs,0),new I(-gs,0,kn),new I(gs,0,kn),new I(0,kn,-gs),new I(0,kn,gs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],So=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Wa,qa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:Mr,format:Di,colorSpace:Us,depthBuffer:!1},n=Ih(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(s)),this._blurMaterial=om(s,t,e)}return n}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,i,n){let a=new ei(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rh),h.toneMapping=wn,h.autoClear=!1;let f=new Ge({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),m=new Gt(new De,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Rh),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Kr(n,_*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ss||t.mapping===Es;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Kr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Va)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(n-s-1)%Ch.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Bn-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Bn;g>Bn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bn}`);let p=[],_=0;for(let R=0;R<Bn;++R){let C=R/x,b=Math.exp(-C*C/2);p.push(b),R===0?_+=b:R<g&&(_+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let y=this._sizeLods[n],E=3*y*(n>v-ys?n-v+ys:0),S=4*(this._cubeSize-y);Kr(e,E,S,3*y,2*y),l.setRenderTarget(e),l.render(u,Va)}};function rm(r){let t=[],e=[],i=[],n=r,s=r-ys+1+Ah.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>r-ys?l=Ah[o-r+ys-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,C=S>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(b,x*m*S),v.set(d,g*m*S);let M=[S,S,S,S,S,S];y.set(M,p*m*S)}let E=new Re;E.setAttribute("position",new ye(_,x)),E.setAttribute("uv",new ye(v,g)),E.setAttribute("faceIndex",new ye(y,p)),t.push(E),n>ys&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ih(r,t,e){let i=new on(r,t,e);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function om(r,t,e){let i=new Float32Array(Bn),n=new I(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:Bn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Ph(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Lh(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function am(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===al||l===ll,h=l===Ss||l===Es;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new So(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new So(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lm(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function cm(r,t,e,i){let n={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete n[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let E=_[v+0],S=_[v+1],R=_[v+2];d.push(E,S,S,R,R,E)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let E=v+0,S=v+1,R=v+2;d.push(E,S,S,R,R,E)}}else return;let g=new(vu(d)?_o:vo)(d,1);g.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hm(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function um(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function dm(r,t,e){let i=new WeakMap,n=new Oe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*u),R=new go(S,y,E,u);R.type=Bi,R.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let A=g[M],B=p[M],P=_[M],O=y*E*4*M;for(let Z=0;Z<A.count;Z++){let q=Z*C;f===!0&&(n.fromBufferAttribute(A,Z),S[O+q+0]=n.x,S[O+q+1]=n.y,S[O+q+2]=n.z,S[O+q+3]=0),m===!0&&(n.fromBufferAttribute(B,Z),S[O+q+4]=n.x,S[O+q+5]=n.y,S[O+q+6]=n.z,S[O+q+7]=0),x===!0&&(n.fromBufferAttribute(P,Z),S[O+q+8]=n.x,S[O+q+9]=n.y,S[O+q+10]=n.z,S[O+q+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new Mt(y,E)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function fm(r,t,e,i){let n=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Eo=class extends hi{constructor(t,e,i,n,s,o,a,l,c,h=_s){if(h!==_s&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===_s&&(i=Gn),i===void 0&&h===As&&(i=Ts),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vi,this.minFilter=l!==void 0?l:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wu=new hi,Dh=new Eo(1,1),Su=new go,Eu=new Bl,Tu=new bo,Uh=[],zh=[],Nh=new Float32Array(16),kh=new Float32Array(9),Fh=new Float32Array(4);function Ns(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Uh[n];if(s===void 0&&(s=new Float32Array(n),Uh[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Xe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ye(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function qo(r,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function pm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function mm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;r.uniform2fv(this.addr,t),Ye(e,t)}}function gm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;r.uniform3fv(this.addr,t),Ye(e,t)}}function xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;r.uniform4fv(this.addr,t),Ye(e,t)}}function ym(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;Fh.set(i),r.uniformMatrix2fv(this.addr,!1,Fh),Ye(e,i)}}function vm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;kh.set(i),r.uniformMatrix3fv(this.addr,!1,kh),Ye(e,i)}}function _m(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;Nh.set(i),r.uniformMatrix4fv(this.addr,!1,Nh),Ye(e,i)}}function Mm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function bm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;r.uniform2iv(this.addr,t),Ye(e,t)}}function wm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;r.uniform3iv(this.addr,t),Ye(e,t)}}function Sm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;r.uniform4iv(this.addr,t),Ye(e,t)}}function Em(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Tm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;r.uniform2uiv(this.addr,t),Ye(e,t)}}function Am(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;r.uniform3uiv(this.addr,t),Ye(e,t)}}function Rm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;r.uniform4uiv(this.addr,t),Ye(e,t)}}function Cm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Dh.compareFunction=yu,s=Dh):s=wu,e.setTexture2D(t||s,n)}function Im(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Eu,n)}function Pm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Tu,n)}function Lm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Su,n)}function Dm(r){switch(r){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return ym;case 35675:return vm;case 35676:return _m;case 5124:case 35670:return Mm;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Sm;case 5125:return Em;case 36294:return Tm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Um(r,t){r.uniform1fv(this.addr,t)}function zm(r,t){let e=Ns(t,this.size,2);r.uniform2fv(this.addr,e)}function Nm(r,t){let e=Ns(t,this.size,3);r.uniform3fv(this.addr,e)}function km(r,t){let e=Ns(t,this.size,4);r.uniform4fv(this.addr,e)}function Fm(r,t){let e=Ns(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Om(r,t){let e=Ns(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Bm(r,t){let e=Ns(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Hm(r,t){r.uniform1iv(this.addr,t)}function Vm(r,t){r.uniform2iv(this.addr,t)}function Gm(r,t){r.uniform3iv(this.addr,t)}function Wm(r,t){r.uniform4iv(this.addr,t)}function qm(r,t){r.uniform1uiv(this.addr,t)}function Xm(r,t){r.uniform2uiv(this.addr,t)}function Ym(r,t){r.uniform3uiv(this.addr,t)}function $m(r,t){r.uniform4uiv(this.addr,t)}function Zm(r,t,e){let i=this.cache,n=t.length,s=qo(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||wu,s[o])}function Jm(r,t,e){let i=this.cache,n=t.length,s=qo(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Eu,s[o])}function Km(r,t,e){let i=this.cache,n=t.length,s=qo(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Tu,s[o])}function jm(r,t,e){let i=this.cache,n=t.length,s=qo(e,n);Xe(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Su,s[o])}function Qm(r){switch(r){case 5126:return Um;case 35664:return zm;case 35665:return Nm;case 35666:return km;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return qm;case 36294:return Xm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return jm}}var Gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},Wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function Oh(r,t){r.seq.push(t),r.map[t.id]=t}function tg(r,t,e){let i=r.name,n=i.length;for(Ya.lastIndex=0;;){let s=Ya.exec(i),o=Ya.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Oh(e,c===void 0?new Gl(a,r,t):new Wl(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new ql(a),Oh(e,u)),e=u}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);tg(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Bh(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var eg=37297,ig=0;function ng(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Hh=new ae;function sg(r){me._getMatrix(Hh,me.workingColorSpace,r);let t=`mat3( ${Hh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(r)){case Go:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Vh(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+ng(r.getShaderSource(t),o)}else return n}function rg(r,t){let e=sg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function og(r,t){let e;switch(t){case Pd:e="Linear";break;case Ld:e="Reinhard";break;case Dd:e="Cineon";break;case Ec:e="ACESFilmic";break;case zd:e="AgX";break;case Nd:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jr=new I;function ag(){me.getLuminanceCoefficients(jr);let r=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function cg(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hg(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function rr(r){return r!==""}function Gh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(r){return r.replace(ug,fg)}var dg=new Map;function fg(r,t){let e=se[t];if(e===void 0){let i=dg.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(r){return r.replace(pg,mg)}function mg(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Xh(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function xg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ss:case Es:t="ENVMAP_TYPE_CUBE";break;case Ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function vg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Bo:t="ENVMAP_BLENDING_MULTIPLY";break;case Cd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function _g(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Mg(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gg(e),c=xg(e),h=yg(e),u=vg(e),d=_g(e),f=lg(e),m=cg(s),x=n.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(g=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?se.tonemapping_pars_fragment:"",e.toneMapping!==wn?og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),o=Xl(o),o=Gh(o,e),o=Wh(o,e),a=Xl(a),a=Gh(a,e),a=Wh(a,e),o=qh(o),a=qh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,E=Bh(n,n.VERTEX_SHADER,v),S=Bh(n,n.FRAGMENT_SHADER,y);n.attachShader(x,E),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(A){if(r.debug.checkShaderErrors){let B=n.getProgramInfoLog(x).trim(),P=n.getShaderInfoLog(E).trim(),O=n.getShaderInfoLog(S).trim(),Z=!0,q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,E,S);else{let K=Vh(n,E,"vertex"),Q=Vh(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+K+`
`+Q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||O==="")&&(q=!1);q&&(A.diagnostics={runnable:Z,programLog:B,vertexShader:{log:P,prefix:g},fragmentShader:{log:O,prefix:p}})}n.deleteShader(E),n.deleteShader(S),C=new bs(n,x),b=hg(n,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,eg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var bg=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $l(t),e.set(t,i)),i}},$l=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function wg(r,t,e,i,n,s,o){let a=new yo,l=new Yl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,A,B,P){let O=B.fog,Z=P.geometry,q=b.isMeshStandardMaterial?B.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),Q=K&&K.mapping===Ho?K.image.height:null,yt=m[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ut=bt!==void 0?bt.length:0,Kt=0;Z.morphAttributes.position!==void 0&&(Kt=1),Z.morphAttributes.normal!==void 0&&(Kt=2),Z.morphAttributes.color!==void 0&&(Kt=3);let ne,rt,xt,kt;if(yt){let ge=Oi[yt];ne=ge.vertexShader,rt=ge.fragmentShader}else ne=b.vertexShader,rt=b.fragmentShader,l.update(b),xt=l.getVertexShaderID(b),kt=l.getFragmentShaderID(b);let vt=r.getRenderTarget(),Vt=r.state.buffers.depth.getReversed(),te=P.isInstancedMesh===!0,jt=P.isBatchedMesh===!0,fe=!!b.map,ht=!!b.matcap,ft=!!K,k=!!b.aoMap,Ot=!!b.lightMap,mt=!!b.bumpMap,Ft=!!b.normalMap,wt=!!b.displacementMap,Xt=!!b.emissiveMap,Ct=!!b.metalnessMap,L=!!b.roughnessMap,T=b.anisotropy>0,j=b.clearcoat>0,ot=b.dispersion>0,ct=b.iridescence>0,at=b.sheen>0,Bt=b.transmission>0,Tt=T&&!!b.anisotropyMap,zt=j&&!!b.clearcoatMap,ce=j&&!!b.clearcoatNormalMap,gt=j&&!!b.clearcoatRoughnessMap,Pt=ct&&!!b.iridescenceMap,qt=ct&&!!b.iridescenceThicknessMap,ee=at&&!!b.sheenColorMap,Lt=at&&!!b.sheenRoughnessMap,re=!!b.specularMap,ie=!!b.specularColorMap,we=!!b.specularIntensityMap,W=Bt&&!!b.transmissionMap,St=Bt&&!!b.thicknessMap,it=!!b.gradientMap,lt=!!b.alphaMap,Dt=b.alphaTest>0,It=!!b.alphaHash,Yt=!!b.extensions,Ce=wn;b.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ce=r.toneMapping);let $e={shaderID:yt,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:rt,defines:b.defines,customVertexShaderID:xt,customFragmentShaderID:kt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:jt,batchingColor:jt&&P._colorsTexture!==null,instancing:te,instancingColor:te&&P.instanceColor!==null,instancingMorph:te&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:vt===null?r.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Us,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:ht,envMap:ft,envMapMode:ft&&K.mapping,envMapCubeUVHeight:Q,aoMap:k,lightMap:Ot,bumpMap:mt,normalMap:Ft,displacementMap:d&&wt,emissiveMap:Xt,normalMapObjectSpace:Ft&&b.normalMapType===Bd,normalMapTangentSpace:Ft&&b.normalMapType===Vo,metalnessMap:Ct,roughnessMap:L,anisotropy:T,anisotropyMap:Tt,clearcoat:j,clearcoatMap:zt,clearcoatNormalMap:ce,clearcoatRoughnessMap:gt,dispersion:ot,iridescence:ct,iridescenceMap:Pt,iridescenceThicknessMap:qt,sheen:at,sheenColorMap:ee,sheenRoughnessMap:Lt,specularMap:re,specularColorMap:ie,specularIntensityMap:we,transmission:Bt,transmissionMap:W,thicknessMap:St,gradientMap:it,opaque:b.transparent===!1&&b.blending===bn&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Dt,alphaHash:It,combine:b.combine,mapUv:fe&&x(b.map.channel),aoMapUv:k&&x(b.aoMap.channel),lightMapUv:Ot&&x(b.lightMap.channel),bumpMapUv:mt&&x(b.bumpMap.channel),normalMapUv:Ft&&x(b.normalMap.channel),displacementMapUv:wt&&x(b.displacementMap.channel),emissiveMapUv:Xt&&x(b.emissiveMap.channel),metalnessMapUv:Ct&&x(b.metalnessMap.channel),roughnessMapUv:L&&x(b.roughnessMap.channel),anisotropyMapUv:Tt&&x(b.anisotropyMap.channel),clearcoatMapUv:zt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(b.sheenRoughnessMap.channel),specularMapUv:re&&x(b.specularMap.channel),specularColorMapUv:ie&&x(b.specularColorMap.channel),specularIntensityMapUv:we&&x(b.specularIntensityMap.channel),transmissionMapUv:W&&x(b.transmissionMap.channel),thicknessMapUv:St&&x(b.thicknessMap.channel),alphaMapUv:lt&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ft||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!Z.attributes.uv&&(fe||lt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:P.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ce,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&me.getTransfer(b.map.colorSpace)===Se,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&me.getTransfer(b.emissiveMap.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ne,flipSided:b.side===ri,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=m[b.type],A;if(M){let B=Oi[M];A=ff.clone(B.uniforms)}else A=b.uniforms;return A}function E(b,M){let A;for(let B=0,P=h.length;B<P;B++){let O=h[B];if(O.cacheKey===M){A=O,++A.usedTimes;break}}return A===void 0&&(A=new Mg(r,M,b,s),h.push(A)),A}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:C}}function Sg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Eg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Yh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function $h(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Eg),i.length>1&&i.sort(d||Yh),n.length>1&&n.sort(d||Yh)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function Tg(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new $h,r.set(i,[o])):n>=s.length?(o=new $h,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ag(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Wt};break;case"SpotLight":e={position:new I,direction:new I,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function Rg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Cg=0;function Ig(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Pg(r){let t=new Ag,e=Rg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,s=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,E=0,S=0,R=0;c.sort(Ig);for(let b=0,M=c.length;b<M;b++){let A=c[b],B=A.color,P=A.intensity,O=A.distance,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=B.r*P,u+=B.g*P,d+=B.b*P;else if(A.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(A.sh.coefficients[q],P);R++}else if(A.isDirectionalLight){let q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,Q=e.get(A);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=A.shadow.matrix,_++}i.directional[f]=q,f++}else if(A.isSpotLight){let q=t.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(B).multiplyScalar(P),q.distance=O,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,i.spot[x]=q;let K=A.shadow;if(A.map&&(i.spotLightMap[E]=A.map,E++,K.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=K.matrix,A.castShadow){let Q=e.get(A);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=Z,y++}x++}else if(A.isRectAreaLight){let q=t.get(A);q.color.copy(B).multiplyScalar(P),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=q,g++}else if(A.isPointLight){let q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){let K=A.shadow,Q=e.get(A);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=A.shadow.matrix,v++}i.point[m]=q,m++}else if(A.isHemisphereLight){let q=t.get(A);q.skyColor.copy(A.color).multiplyScalar(P),q.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[p]=q,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==E||C.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=E,C.numLightProbes=R,i.version=Cg++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Zh(r){let t=new Pg(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Lg(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Zh(r),t.set(n,[a])):s>=o.length?(a=new Zh(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zl=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function zg(r,t,e){let i=new ur,n=new Mt,s=new Mt,o=new Oe,a=new Zl({depthPacking:Od}),l=new Jl,c={},h=e.maxTextureSize,u={[Sn]:ri,[ri]:Sn,[Ne]:Ne},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Dg,fragmentShader:Ug}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let p=this.type;this.render=function(S,R,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=r.getRenderTarget(),M=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),B=r.state;B.setBlending(Mn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=p!==Qi&&this.type===Qi,O=p===Qi&&this.type!==Qi;for(let Z=0,q=S.length;Z<q;Z++){let K=S[Z],Q=K.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;n.copy(Q.mapSize);let yt=Q.getFrameExtents();if(n.multiply(yt),s.copy(Q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/yt.x),n.x=s.x*yt.x,Q.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/yt.y),n.y=s.y*yt.y,Q.mapSize.y=s.y)),Q.map===null||P===!0||O===!0){let Ut=this.type!==Qi?{minFilter:vi,magFilter:vi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new on(n.x,n.y,Ut),Q.map.texture.name=K.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();let bt=Q.getViewportCount();for(let Ut=0;Ut<bt;Ut++){let Kt=Q.getViewport(Ut);o.set(s.x*Kt.x,s.y*Kt.y,s.x*Kt.z,s.y*Kt.w),B.viewport(o),Q.updateMatrices(K,Ut),i=Q.getFrustum(),y(R,C,Q.camera,K,this.type)}Q.isPointLightShadow!==!0&&this.type===Qi&&_(Q,C),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,M,A)};function _(S,R){let C=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new on(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(R,null,C,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(R,null,C,f,x,null)}function v(S,R,C,b){let M=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=M.uuid,P=R.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let Z=O[P];Z===void 0&&(Z=M.clone(),O[P]=Z,R.addEventListener("dispose",E)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,b===Qi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=r.properties.get(M);B.light=C}return M}function y(S,R,C,b,M){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Qi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let P=t.update(S),O=S.material;if(Array.isArray(O)){let Z=P.groups;for(let q=0,K=Z.length;q<K;q++){let Q=Z[q],yt=O[Q.materialIndex];if(yt&&yt.visible){let bt=v(S,yt,b,M);S.onBeforeShadow(r,S,R,C,P,bt,Q),r.renderBufferDirect(C,null,P,bt,S,Q),S.onAfterShadow(r,S,R,C,P,bt,Q)}}}else if(O.visible){let Z=v(S,O,b,M);S.onBeforeShadow(r,S,R,C,P,Z,null),r.renderBufferDirect(C,null,P,Z,S,null),S.onAfterShadow(r,S,R,C,P,Z,null)}}let B=S.children;for(let P=0,O=B.length;P<O;P++)y(B[P],R,C,b,M)}function E(S){S.target.removeEventListener("dispose",E);for(let C in c){let b=c[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Ng={[tl]:el,[il]:rl,[nl]:ol,[ws]:sl,[el]:tl,[rl]:il,[ol]:nl,[sl]:ws};function kg(r,t){function e(){let W=!1,St=new Oe,it=null,lt=new Oe(0,0,0,0);return{setMask:function(Dt){it!==Dt&&!W&&(r.colorMask(Dt,Dt,Dt,Dt),it=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,It,Yt,Ce,$e){$e===!0&&(Dt*=Ce,It*=Ce,Yt*=Ce),St.set(Dt,It,Yt,Ce),lt.equals(St)===!1&&(r.clearColor(Dt,It,Yt,Ce),lt.copy(St))},reset:function(){W=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let W=!1,St=!1,it=null,lt=null,Dt=null;return{setReversed:function(It){if(St!==It){let Yt=t.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=Dt;Dt=null,this.setClear(Ce)}St=It},getReversed:function(){return St},setTest:function(It){It?vt(r.DEPTH_TEST):Vt(r.DEPTH_TEST)},setMask:function(It){it!==It&&!W&&(r.depthMask(It),it=It)},setFunc:function(It){if(St&&(It=Ng[It]),lt!==It){switch(It){case tl:r.depthFunc(r.NEVER);break;case el:r.depthFunc(r.ALWAYS);break;case il:r.depthFunc(r.LESS);break;case ws:r.depthFunc(r.LEQUAL);break;case nl:r.depthFunc(r.EQUAL);break;case sl:r.depthFunc(r.GEQUAL);break;case rl:r.depthFunc(r.GREATER);break;case ol:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=It}},setLocked:function(It){W=It},setClear:function(It){Dt!==It&&(St&&(It=1-It),r.clearDepth(It),Dt=It)},reset:function(){W=!1,it=null,lt=null,Dt=null,St=!1}}}function n(){let W=!1,St=null,it=null,lt=null,Dt=null,It=null,Yt=null,Ce=null,$e=null;return{setTest:function(ge){W||(ge?vt(r.STENCIL_TEST):Vt(r.STENCIL_TEST))},setMask:function(ge){St!==ge&&!W&&(r.stencilMask(ge),St=ge)},setFunc:function(ge,mi,Ci){(it!==ge||lt!==mi||Dt!==Ci)&&(r.stencilFunc(ge,mi,Ci),it=ge,lt=mi,Dt=Ci)},setOp:function(ge,mi,Ci){(It!==ge||Yt!==mi||Ce!==Ci)&&(r.stencilOp(ge,mi,Ci),It=ge,Yt=mi,Ce=Ci)},setLocked:function(ge){W=ge},setClear:function(ge){$e!==ge&&(r.clearStencil(ge),$e=ge)},reset:function(){W=!1,St=null,it=null,lt=null,Dt=null,It=null,Yt=null,Ce=null,$e=null}}}let s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,E=null,S=null,R=new Wt(0,0,0),C=0,b=!1,M=null,A=null,B=null,P=null,O=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,K=0,Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=K>=1):Q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=K>=2);let yt=null,bt={},Ut=r.getParameter(r.SCISSOR_BOX),Kt=r.getParameter(r.VIEWPORT),ne=new Oe().fromArray(Ut),rt=new Oe().fromArray(Kt);function xt(W,St,it,lt){let Dt=new Uint8Array(4),It=r.createTexture();r.bindTexture(W,It),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Yt=0;Yt<it;Yt++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,Dt):r.texImage2D(St+Yt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Dt);return It}let kt={};kt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),kt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),kt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(r.DEPTH_TEST),o.setFunc(ws),mt(!1),Ft(jc),vt(r.CULL_FACE),k(Mn);function vt(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function Vt(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function te(W,St){return u[W]!==St?(r.bindFramebuffer(W,St),u[W]=St,W===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=St),W===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=St),!0):!1}function jt(W,St){let it=f,lt=!1;if(W){it=d.get(St),it===void 0&&(it=[],d.set(St,it));let Dt=W.textures;if(it.length!==Dt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let It=0,Yt=Dt.length;It<Yt;It++)it[It]=r.COLOR_ATTACHMENT0+It;it.length=Dt.length,lt=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,lt=!0);lt&&r.drawBuffers(it)}function fe(W){return m!==W?(r.useProgram(W),m=W,!0):!1}let ht={[Fn]:r.FUNC_ADD,[dd]:r.FUNC_SUBTRACT,[fd]:r.FUNC_REVERSE_SUBTRACT};ht[pd]=r.MIN,ht[md]=r.MAX;let ft={[gd]:r.ZERO,[xd]:r.ONE,[yd]:r.SRC_COLOR,[ja]:r.SRC_ALPHA,[Sd]:r.SRC_ALPHA_SATURATE,[bd]:r.DST_COLOR,[_d]:r.DST_ALPHA,[vd]:r.ONE_MINUS_SRC_COLOR,[Qa]:r.ONE_MINUS_SRC_ALPHA,[wd]:r.ONE_MINUS_DST_COLOR,[Md]:r.ONE_MINUS_DST_ALPHA,[Ed]:r.CONSTANT_COLOR,[Td]:r.ONE_MINUS_CONSTANT_COLOR,[Ad]:r.CONSTANT_ALPHA,[Rd]:r.ONE_MINUS_CONSTANT_ALPHA};function k(W,St,it,lt,Dt,It,Yt,Ce,$e,ge){if(W===Mn){x===!0&&(Vt(r.BLEND),x=!1);return}if(x===!1&&(vt(r.BLEND),x=!0),W!==ud){if(W!==g||ge!==b){if((p!==Fn||y!==Fn)&&(r.blendEquation(r.FUNC_ADD),p=Fn,y=Fn),ge)switch(W){case bn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case En:r.blendFunc(r.ONE,r.ONE);break;case Qc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case th:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case bn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case En:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Qc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case th:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,v=null,E=null,S=null,R.set(0,0,0),C=0,g=W,b=ge}return}Dt=Dt||St,It=It||it,Yt=Yt||lt,(St!==p||Dt!==y)&&(r.blendEquationSeparate(ht[St],ht[Dt]),p=St,y=Dt),(it!==_||lt!==v||It!==E||Yt!==S)&&(r.blendFuncSeparate(ft[it],ft[lt],ft[It],ft[Yt]),_=it,v=lt,E=It,S=Yt),(Ce.equals(R)===!1||$e!==C)&&(r.blendColor(Ce.r,Ce.g,Ce.b,$e),R.copy(Ce),C=$e),g=W,b=!1}function Ot(W,St){W.side===Ne?Vt(r.CULL_FACE):vt(r.CULL_FACE);let it=W.side===ri;St&&(it=!it),mt(it),W.blending===bn&&W.transparent===!1?k(Mn):k(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let lt=W.stencilWrite;a.setTest(lt),lt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Xt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){M!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),M=W)}function Ft(W){W!==cd?(vt(r.CULL_FACE),W!==A&&(W===jc?r.cullFace(r.BACK):W===hd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Vt(r.CULL_FACE),A=W}function wt(W){W!==B&&(q&&r.lineWidth(W),B=W)}function Xt(W,St,it){W?(vt(r.POLYGON_OFFSET_FILL),(P!==St||O!==it)&&(r.polygonOffset(St,it),P=St,O=it)):Vt(r.POLYGON_OFFSET_FILL)}function Ct(W){W?vt(r.SCISSOR_TEST):Vt(r.SCISSOR_TEST)}function L(W){W===void 0&&(W=r.TEXTURE0+Z-1),yt!==W&&(r.activeTexture(W),yt=W)}function T(W,St,it){it===void 0&&(yt===null?it=r.TEXTURE0+Z-1:it=yt);let lt=bt[it];lt===void 0&&(lt={type:void 0,texture:void 0},bt[it]=lt),(lt.type!==W||lt.texture!==St)&&(yt!==it&&(r.activeTexture(it),yt=it),r.bindTexture(W,St||kt[W]),lt.type=W,lt.texture=St)}function j(){let W=bt[yt];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ot(){try{r.compressedTexImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{r.compressedTexImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{r.texSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{r.texSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ce(){try{r.texStorage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{r.texStorage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{r.texImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{r.texImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(W){ne.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),ne.copy(W))}function Lt(W){rt.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),rt.copy(W))}function re(W,St){let it=c.get(St);it===void 0&&(it=new WeakMap,c.set(St,it));let lt=it.get(W);lt===void 0&&(lt=r.getUniformBlockIndex(St,W.name),it.set(W,lt))}function ie(W,St){let lt=c.get(St).get(W);l.get(St)!==lt&&(r.uniformBlockBinding(St,lt,W.__bindingPointIndex),l.set(St,lt))}function we(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},yt=null,bt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,E=null,S=null,R=new Wt(0,0,0),C=0,b=!1,M=null,A=null,B=null,P=null,O=null,ne.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:vt,disable:Vt,bindFramebuffer:te,drawBuffers:jt,useProgram:fe,setBlending:k,setMaterial:Ot,setFlipSided:mt,setCullFace:Ft,setLineWidth:wt,setPolygonOffset:Xt,setScissorTest:Ct,activeTexture:L,bindTexture:T,unbindTexture:j,compressedTexImage2D:ot,compressedTexImage3D:ct,texImage2D:Pt,texImage3D:qt,updateUBOMapping:re,uniformBlockBinding:ie,texStorage2D:ce,texStorage3D:gt,texSubImage2D:at,texSubImage3D:Bt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:zt,scissor:ee,viewport:Lt,reset:we}}function Jh(r,t,e,i){let n=Fg(i);switch(e){case du:return r*t;case pu:return r*t;case mu:return r*t*2;case Cc:return r*t/n.components*n.byteLength;case Ic:return r*t/n.components*n.byteLength;case gu:return r*t*2/n.components*n.byteLength;case Pc:return r*t*2/n.components*n.byteLength;case fu:return r*t*3/n.components*n.byteLength;case Di:return r*t*4/n.components*n.byteLength;case Lc:return r*t*4/n.components*n.byteLength;case oo:case ao:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(r,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(r,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ho:case Pl:case Ll:return Math.ceil(r/4)*Math.ceil(t/4)*16;case xu:case Dl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ul:case zl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(r){switch(r){case rn:case cu:return{byteLength:1,components:1};case hr:case hu:case Mr:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case Gn:case Tc:case Bi:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Og(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return f?new OffscreenCanvas(L,T):po("canvas")}function x(L,T,j){let ot=1,ct=Ct(L);if((ct.width>j||ct.height>j)&&(ot=j/Math.max(ct.width,ct.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(ot*ct.width),Bt=Math.floor(ot*ct.height);u===void 0&&(u=m(at,Bt));let Tt=T?m(at,Bt):u;return Tt.width=at,Tt.height=Bt,Tt.getContext("2d").drawImage(L,0,0,at,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+at+"x"+Bt+")."),Tt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(L,T,j,ot,ct=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let at=T;if(T===r.RED&&(j===r.FLOAT&&(at=r.R32F),j===r.HALF_FLOAT&&(at=r.R16F),j===r.UNSIGNED_BYTE&&(at=r.R8)),T===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.R8UI),j===r.UNSIGNED_SHORT&&(at=r.R16UI),j===r.UNSIGNED_INT&&(at=r.R32UI),j===r.BYTE&&(at=r.R8I),j===r.SHORT&&(at=r.R16I),j===r.INT&&(at=r.R32I)),T===r.RG&&(j===r.FLOAT&&(at=r.RG32F),j===r.HALF_FLOAT&&(at=r.RG16F),j===r.UNSIGNED_BYTE&&(at=r.RG8)),T===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RG8UI),j===r.UNSIGNED_SHORT&&(at=r.RG16UI),j===r.UNSIGNED_INT&&(at=r.RG32UI),j===r.BYTE&&(at=r.RG8I),j===r.SHORT&&(at=r.RG16I),j===r.INT&&(at=r.RG32I)),T===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RGB8UI),j===r.UNSIGNED_SHORT&&(at=r.RGB16UI),j===r.UNSIGNED_INT&&(at=r.RGB32UI),j===r.BYTE&&(at=r.RGB8I),j===r.SHORT&&(at=r.RGB16I),j===r.INT&&(at=r.RGB32I)),T===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),j===r.UNSIGNED_INT&&(at=r.RGBA32UI),j===r.BYTE&&(at=r.RGBA8I),j===r.SHORT&&(at=r.RGBA16I),j===r.INT&&(at=r.RGBA32I)),T===r.RGB&&j===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),T===r.RGBA){let Bt=ct?Go:me.getTransfer(ot);j===r.FLOAT&&(at=r.RGBA32F),j===r.HALF_FLOAT&&(at=r.RGBA16F),j===r.UNSIGNED_BYTE&&(at=Bt===Se?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(L,T){let j;return L?T===null||T===Gn||T===Ts?j=r.DEPTH24_STENCIL8:T===Bi?j=r.DEPTH32F_STENCIL8:T===hr&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gn||T===Ts?j=r.DEPTH_COMPONENT24:T===Bi?j=r.DEPTH_COMPONENT32F:T===hr&&(j=r.DEPTH_COMPONENT16),j}function E(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==vi&&L.minFilter!==Ei?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){let T=L.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&h.delete(T)}function R(L){let T=L.target;T.removeEventListener("dispose",R),M(T)}function C(L){let T=i.get(L);if(T.__webglInit===void 0)return;let j=L.source,ot=d.get(j);if(ot){let ct=ot[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(L),Object.keys(ot).length===0&&d.delete(j)}i.remove(L)}function b(L){let T=i.get(L);r.deleteTexture(T.__webglTexture);let j=L.source,ot=d.get(j);delete ot[T.__cacheKey],o.memory.textures--}function M(L){let T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let ct=0;ct<T.__webglFramebuffer[ot].length;ct++)r.deleteFramebuffer(T.__webglFramebuffer[ot][ct]);else r.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)r.deleteFramebuffer(T.__webglFramebuffer[ot]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=L.textures;for(let ot=0,ct=j.length;ot<ct;ot++){let at=i.get(j[ot]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(j[ot])}i.remove(L)}let A=0;function B(){A=0}function P(){let L=A;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),A+=1,L}function O(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Z(L,T){let j=i.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){let ot=L.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(j,L,T);return}}e.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+T)}function q(L,T){let j=i.get(L);if(L.version>0&&j.__version!==L.version){rt(j,L,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+T)}function K(L,T){let j=i.get(L);if(L.version>0&&j.__version!==L.version){rt(j,L,T);return}e.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+T)}function Q(L,T){let j=i.get(L);if(L.version>0&&j.__version!==L.version){xt(j,L,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+T)}let yt={[Vn]:r.REPEAT,[Hn]:r.CLAMP_TO_EDGE,[cl]:r.MIRRORED_REPEAT},bt={[vi]:r.NEAREST,[kd]:r.NEAREST_MIPMAP_NEAREST,[Lr]:r.NEAREST_MIPMAP_LINEAR,[Ei]:r.LINEAR,[ya]:r.LINEAR_MIPMAP_NEAREST,[en]:r.LINEAR_MIPMAP_LINEAR},Ut={[Hd]:r.NEVER,[Yd]:r.ALWAYS,[Vd]:r.LESS,[yu]:r.LEQUAL,[Gd]:r.EQUAL,[Xd]:r.GEQUAL,[Wd]:r.GREATER,[qd]:r.NOTEQUAL};function Kt(L,T){if(T.type===Bi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ei||T.magFilter===ya||T.magFilter===Lr||T.magFilter===en||T.minFilter===Ei||T.minFilter===ya||T.minFilter===Lr||T.minFilter===en)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,yt[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,yt[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,yt[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,bt[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,bt[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vi||T.minFilter!==Lr&&T.minFilter!==en||T.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ne(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));let ot=T.source,ct=d.get(ot);ct===void 0&&(ct={},d.set(ot,ct));let at=O(T);if(at!==L.__cacheKey){ct[at]===void 0&&(ct[at]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ct[at].usedTimes++;let Bt=ct[L.__cacheKey];Bt!==void 0&&(ct[L.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(T)),L.__cacheKey=at,L.__webglTexture=ct[at].texture}return j}function rt(L,T,j){let ot=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=r.TEXTURE_3D);let ct=ne(L,T),at=T.source;e.bindTexture(ot,L.__webglTexture,r.TEXTURE0+j);let Bt=i.get(at);if(at.version!==Bt.__version||ct===!0){e.activeTexture(r.TEXTURE0+j);let Tt=me.getPrimaries(me.workingColorSpace),zt=T.colorSpace===_n?null:me.getPrimaries(T.colorSpace),ce=T.colorSpace===_n||Tt===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let gt=x(T.image,!1,n.maxTextureSize);gt=Xt(T,gt);let Pt=s.convert(T.format,T.colorSpace),qt=s.convert(T.type),ee=v(T.internalFormat,Pt,qt,T.colorSpace,T.isVideoTexture);Kt(ot,T);let Lt,re=T.mipmaps,ie=T.isVideoTexture!==!0,we=Bt.__version===void 0||ct===!0,W=at.dataReady,St=E(T,gt);if(T.isDepthTexture)ee=y(T.format===As,T.type),we&&(ie?e.texStorage2D(r.TEXTURE_2D,1,ee,gt.width,gt.height):e.texImage2D(r.TEXTURE_2D,0,ee,gt.width,gt.height,0,Pt,qt,null));else if(T.isDataTexture)if(re.length>0){ie&&we&&e.texStorage2D(r.TEXTURE_2D,St,ee,re[0].width,re[0].height);for(let it=0,lt=re.length;it<lt;it++)Lt=re[it],ie?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Lt.width,Lt.height,Pt,qt,Lt.data):e.texImage2D(r.TEXTURE_2D,it,ee,Lt.width,Lt.height,0,Pt,qt,Lt.data);T.generateMipmaps=!1}else ie?(we&&e.texStorage2D(r.TEXTURE_2D,St,ee,gt.width,gt.height),W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt.width,gt.height,Pt,qt,gt.data)):e.texImage2D(r.TEXTURE_2D,0,ee,gt.width,gt.height,0,Pt,qt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ie&&we&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,ee,re[0].width,re[0].height,gt.depth);for(let it=0,lt=re.length;it<lt;it++)if(Lt=re[it],T.format!==Di)if(Pt!==null)if(ie){if(W)if(T.layerUpdates.size>0){let Dt=Jh(Lt.width,Lt.height,T.format,T.type);for(let It of T.layerUpdates){let Yt=Lt.data.subarray(It*Dt/Lt.data.BYTES_PER_ELEMENT,(It+1)*Dt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,It,Lt.width,Lt.height,1,Pt,Yt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,gt.depth,Pt,Lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,ee,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?W&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,gt.depth,Pt,qt,Lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,ee,Lt.width,Lt.height,gt.depth,0,Pt,qt,Lt.data)}else{ie&&we&&e.texStorage2D(r.TEXTURE_2D,St,ee,re[0].width,re[0].height);for(let it=0,lt=re.length;it<lt;it++)Lt=re[it],T.format!==Di?Pt!==null?ie?W&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(r.TEXTURE_2D,it,ee,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Lt.width,Lt.height,Pt,qt,Lt.data):e.texImage2D(r.TEXTURE_2D,it,ee,Lt.width,Lt.height,0,Pt,qt,Lt.data)}else if(T.isDataArrayTexture)if(ie){if(we&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,ee,gt.width,gt.height,gt.depth),W)if(T.layerUpdates.size>0){let it=Jh(gt.width,gt.height,T.format,T.type);for(let lt of T.layerUpdates){let Dt=gt.data.subarray(lt*it/gt.data.BYTES_PER_ELEMENT,(lt+1)*it/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,Pt,qt,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Pt,qt,gt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,gt.width,gt.height,gt.depth,0,Pt,qt,gt.data);else if(T.isData3DTexture)ie?(we&&e.texStorage3D(r.TEXTURE_3D,St,ee,gt.width,gt.height,gt.depth),W&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Pt,qt,gt.data)):e.texImage3D(r.TEXTURE_3D,0,ee,gt.width,gt.height,gt.depth,0,Pt,qt,gt.data);else if(T.isFramebufferTexture){if(we)if(ie)e.texStorage2D(r.TEXTURE_2D,St,ee,gt.width,gt.height);else{let it=gt.width,lt=gt.height;for(let Dt=0;Dt<St;Dt++)e.texImage2D(r.TEXTURE_2D,Dt,ee,it,lt,0,Pt,qt,null),it>>=1,lt>>=1}}else if(re.length>0){if(ie&&we){let it=Ct(re[0]);e.texStorage2D(r.TEXTURE_2D,St,ee,it.width,it.height)}for(let it=0,lt=re.length;it<lt;it++)Lt=re[it],ie?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Pt,qt,Lt):e.texImage2D(r.TEXTURE_2D,it,ee,Pt,qt,Lt);T.generateMipmaps=!1}else if(ie){if(we){let it=Ct(gt);e.texStorage2D(r.TEXTURE_2D,St,ee,it.width,it.height)}W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Pt,qt,gt)}else e.texImage2D(r.TEXTURE_2D,0,ee,Pt,qt,gt);g(T)&&p(ot),Bt.__version=at.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xt(L,T,j){if(T.image.length!==6)return;let ot=ne(L,T),ct=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+j);let at=i.get(ct);if(ct.version!==at.__version||ot===!0){e.activeTexture(r.TEXTURE0+j);let Bt=me.getPrimaries(me.workingColorSpace),Tt=T.colorSpace===_n?null:me.getPrimaries(T.colorSpace),zt=T.colorSpace===_n||Bt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ce=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let lt=0;lt<6;lt++)!ce&&!gt?Pt[lt]=x(T.image[lt],!0,n.maxCubemapSize):Pt[lt]=gt?T.image[lt].image:T.image[lt],Pt[lt]=Xt(T,Pt[lt]);let qt=Pt[0],ee=s.convert(T.format,T.colorSpace),Lt=s.convert(T.type),re=v(T.internalFormat,ee,Lt,T.colorSpace),ie=T.isVideoTexture!==!0,we=at.__version===void 0||ot===!0,W=ct.dataReady,St=E(T,qt);Kt(r.TEXTURE_CUBE_MAP,T);let it;if(ce){ie&&we&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,re,qt.width,qt.height);for(let lt=0;lt<6;lt++){it=Pt[lt].mipmaps;for(let Dt=0;Dt<it.length;Dt++){let It=it[Dt];T.format!==Di?ee!==null?ie?W&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,It.width,It.height,ee,It.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,re,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,It.width,It.height,ee,Lt,It.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,re,It.width,It.height,0,ee,Lt,It.data)}}}else{if(it=T.mipmaps,ie&&we){it.length>0&&St++;let lt=Ct(Pt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,re,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){ie?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Pt[lt].width,Pt[lt].height,ee,Lt,Pt[lt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,re,Pt[lt].width,Pt[lt].height,0,ee,Lt,Pt[lt].data);for(let Dt=0;Dt<it.length;Dt++){let Yt=it[Dt].image[lt].image;ie?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,Yt.width,Yt.height,ee,Lt,Yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,re,Yt.width,Yt.height,0,ee,Lt,Yt.data)}}else{ie?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ee,Lt,Pt[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,re,ee,Lt,Pt[lt]);for(let Dt=0;Dt<it.length;Dt++){let It=it[Dt];ie?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,ee,Lt,It.image[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,re,ee,Lt,It.image[lt])}}}g(T)&&p(r.TEXTURE_CUBE_MAP),at.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function kt(L,T,j,ot,ct,at){let Bt=s.convert(j.format,j.colorSpace),Tt=s.convert(j.type),zt=v(j.internalFormat,Bt,Tt,j.colorSpace),ce=i.get(T),gt=i.get(j);if(gt.__renderTarget=T,!ce.__hasExternalTextures){let Pt=Math.max(1,T.width>>at),qt=Math.max(1,T.height>>at);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,at,zt,Pt,qt,T.depth,0,Bt,Tt,null):e.texImage2D(ct,at,zt,Pt,qt,0,Bt,Tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),Ft(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,ct,gt.__webglTexture,0,mt(T)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,ct,gt.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(L,T,j){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){let ot=T.depthTexture,ct=ot&&ot.isDepthTexture?ot.type:null,at=y(T.stencilBuffer,ct),Bt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=mt(T);Ft(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,at,T.width,T.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,at,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,at,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Bt,r.RENDERBUFFER,L)}else{let ot=T.textures;for(let ct=0;ct<ot.length;ct++){let at=ot[ct],Bt=s.convert(at.format,at.colorSpace),Tt=s.convert(at.type),zt=v(at.internalFormat,Bt,Tt,at.colorSpace),ce=mt(T);j&&Ft(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,zt,T.width,T.height):Ft(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,zt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,zt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Vt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(T.depthTexture);ot.__renderTarget=T,(!ot.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let ct=ot.__webglTexture,at=mt(T);if(T.depthTexture.format===_s)Ft(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0);else if(T.depthTexture.format===As)Ft(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function te(L){let T=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",ct)};ot.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=ot}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Vt(T.__webglFramebuffer,L)}else if(j){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=r.createRenderbuffer(),vt(T.__webglDepthbuffer[ot],L,!1);else{let ct=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,at)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),vt(T.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function jt(L,T,j){let ot=i.get(L);T!==void 0&&kt(ot.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&te(L)}function fe(L){let T=L.texture,j=i.get(L),ot=i.get(T);L.addEventListener("dispose",R);let ct=L.textures,at=L.isWebGLCubeRenderTarget===!0,Bt=ct.length>1;if(Bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=T.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Tt]=[];for(let zt=0;zt<T.mipmaps.length;zt++)j.__webglFramebuffer[Tt][zt]=r.createFramebuffer()}else j.__webglFramebuffer[Tt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)j.__webglFramebuffer[Tt]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(Bt)for(let Tt=0,zt=ct.length;Tt<zt;Tt++){let ce=i.get(ct[Tt]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Ft(L)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ct.length;Tt++){let zt=ct[Tt];j.__webglColorRenderbuffer[Tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[Tt]);let ce=s.convert(zt.format,zt.colorSpace),gt=s.convert(zt.type),Pt=v(zt.internalFormat,ce,gt,zt.colorSpace,L.isXRRenderTarget===!0),qt=mt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,Pt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,j.__webglColorRenderbuffer[Tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),vt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),Kt(r.TEXTURE_CUBE_MAP,T);for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)kt(j.__webglFramebuffer[Tt][zt],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,zt);else kt(j.__webglFramebuffer[Tt],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Tt=0,zt=ct.length;Tt<zt;Tt++){let ce=ct[Tt],gt=i.get(ce);e.bindTexture(r.TEXTURE_2D,gt.__webglTexture),Kt(r.TEXTURE_2D,ce),kt(j.__webglFramebuffer,L,ce,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,0),g(ce)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let Tt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Tt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ot.__webglTexture),Kt(Tt,T),T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)kt(j.__webglFramebuffer[zt],L,T,r.COLOR_ATTACHMENT0,Tt,zt);else kt(j.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,Tt,0);g(T)&&p(Tt),e.unbindTexture()}L.depthBuffer&&te(L)}function ht(L){let T=L.textures;for(let j=0,ot=T.length;j<ot;j++){let ct=T[j];if(g(ct)){let at=_(L),Bt=i.get(ct).__webglTexture;e.bindTexture(at,Bt),p(at),e.unbindTexture()}}}let ft=[],k=[];function Ot(L){if(L.samples>0){if(Ft(L)===!1){let T=L.textures,j=L.width,ot=L.height,ct=r.COLOR_BUFFER_BIT,at=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Bt=i.get(L),Tt=T.length>1;if(Tt)for(let zt=0;zt<T.length;zt++)e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let zt=0;zt<T.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),Tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);let ce=i.get(T[zt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ce,0)}r.blitFramebuffer(0,0,j,ot,0,0,j,ot,ct,r.NEAREST),l===!0&&(ft.length=0,k.length=0,ft.push(r.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ft.push(at),k.push(at),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,k)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Tt)for(let zt=0;zt<T.length;zt++){e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);let ce=i.get(T[zt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,ce,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function mt(L){return Math.min(n.maxSamples,L.samples)}function Ft(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Xt(L,T){let j=L.colorSpace,ot=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Us&&j!==_n&&(me.getTransfer(j)===Se?(ot!==Di||ct!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=jt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Ft}function Bg(r,t){function e(i,n=_n){let s,o=me.getTransfer(n);if(i===rn)return r.UNSIGNED_BYTE;if(i===Ac)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===uu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return r.BYTE;if(i===hu)return r.SHORT;if(i===hr)return r.UNSIGNED_SHORT;if(i===Tc)return r.INT;if(i===Gn)return r.UNSIGNED_INT;if(i===Bi)return r.FLOAT;if(i===Mr)return r.HALF_FLOAT;if(i===du)return r.ALPHA;if(i===fu)return r.RGB;if(i===Di)return r.RGBA;if(i===pu)return r.LUMINANCE;if(i===mu)return r.LUMINANCE_ALPHA;if(i===_s)return r.DEPTH_COMPONENT;if(i===As)return r.DEPTH_STENCIL;if(i===Cc)return r.RED;if(i===Ic)return r.RED_INTEGER;if(i===gu)return r.RG;if(i===Pc)return r.RG_INTEGER;if(i===Lc)return r.RGBA_INTEGER;if(i===oo||i===ao||i===lo||i===co)if(o===Se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===ul||i===dl||i===fl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pl||i===ml)return o===Se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xl||i===yl||i===vl||i===_l||i===Ml||i===bl||i===wl||i===Sl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Il)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return o===Se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ho||i===Pl||i===Ll)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ho)return o===Se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xu||i===Dl||i===Ul||i===zl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ho)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Kl=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new hi,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ui({vertexShader:Vg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Tn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new jl,g=e.getContextAttributes(),p=null,_=null,v=[],y=[],E=new Mt,S=null,R=new ei;R.viewport=new Oe;let C=new ei;C.viewport=new Oe;let b=[R,C],M=new Kl,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=v[rt];return xt===void 0&&(xt=new or,v[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=v[rt];return xt===void 0&&(xt=new or,v[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=v[rt];return xt===void 0&&(xt=new or,v[rt]=xt),xt.getHandSpace()};function P(rt){let xt=y.indexOf(rt.inputSource);if(xt===-1)return;let kt=v[xt];kt!==void 0&&(kt.update(rt.inputSource,rt.frame,c||o),kt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function O(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",Z);for(let rt=0;rt<v.length;rt++){let xt=y[rt];xt!==null&&(y[rt]=null,v[rt].disconnect(xt))}A=null,B=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,_=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){s=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(rt){if(n=rt,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",O),n.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),n.renderState.layers===void 0){let xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new on(f.framebufferWidth,f.framebufferHeight,{format:Di,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let xt=null,kt=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=g.stencil?As:_s,kt=g.stencil?Ts:Gn);let Vt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Vt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new on(d.textureWidth,d.textureHeight,{format:Di,type:rn,depthTexture:new Eo(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),ne.setContext(n),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(rt){for(let xt=0;xt<rt.removed.length;xt++){let kt=rt.removed[xt],vt=y.indexOf(kt);vt>=0&&(y[vt]=null,v[vt].disconnect(kt))}for(let xt=0;xt<rt.added.length;xt++){let kt=rt.added[xt],vt=y.indexOf(kt);if(vt===-1){for(let te=0;te<v.length;te++)if(te>=y.length){y.push(kt),vt=te;break}else if(y[te]===null){y[te]=kt,vt=te;break}if(vt===-1)break}let Vt=v[vt];Vt&&Vt.connect(kt)}}let q=new I,K=new I;function Q(rt,xt,kt){q.setFromMatrixPosition(xt.matrixWorld),K.setFromMatrixPosition(kt.matrixWorld);let vt=q.distanceTo(K),Vt=xt.projectionMatrix.elements,te=kt.projectionMatrix.elements,jt=Vt[14]/(Vt[10]-1),fe=Vt[14]/(Vt[10]+1),ht=(Vt[9]+1)/Vt[5],ft=(Vt[9]-1)/Vt[5],k=(Vt[8]-1)/Vt[0],Ot=(te[8]+1)/te[0],mt=jt*k,Ft=jt*Ot,wt=vt/(-k+Ot),Xt=wt*-k;if(xt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Xt),rt.translateZ(wt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Vt[10]===-1)rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Ct=jt+wt,L=fe+wt,T=mt-Xt,j=Ft+(vt-Xt),ot=ht*fe/L*Ct,ct=ft*fe/L*Ct;rt.projectionMatrix.makePerspective(T,j,ot,ct,Ct,L),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function yt(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(n===null)return;let xt=rt.near,kt=rt.far;x.texture!==null&&(x.depthNear>0&&(xt=x.depthNear),x.depthFar>0&&(kt=x.depthFar)),M.near=C.near=R.near=xt,M.far=C.far=R.far=kt,(A!==M.near||B!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,B=M.far),R.layers.mask=rt.layers.mask|2,C.layers.mask=rt.layers.mask|4,M.layers.mask=R.layers.mask|C.layers.mask;let vt=rt.parent,Vt=M.cameras;yt(M,vt);for(let te=0;te<Vt.length;te++)yt(Vt[te],vt);Vt.length===2?Q(M,R,C):M.projectionMatrix.copy(R.projectionMatrix),bt(rt,M,vt)};function bt(rt,xt,kt){kt===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(kt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=kl*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(rt){l=rt,d!==null&&(d.fixedFoveation=rt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Ut=null;function Kt(rt,xt){if(h=xt.getViewerPose(c||o),m=xt,h!==null){let kt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let vt=!1;kt.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let te=0;te<kt.length;te++){let jt=kt[te],fe=null;if(f!==null)fe=f.getViewport(jt);else{let ft=u.getViewSubImage(d,jt);fe=ft.viewport,te===0&&(t.setRenderTargetTextures(_,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(_))}let ht=b[te];ht===void 0&&(ht=new ei,ht.layers.enable(te),ht.viewport=new Oe,b[te]=ht),ht.matrix.fromArray(jt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(jt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(fe.x,fe.y,fe.width,fe.height),te===0&&(M.matrix.copy(ht.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(ht)}let Vt=n.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){let te=u.getDepthInformation(kt[0]);te&&te.isValid&&te.texture&&x.init(t,te,n.renderState)}}for(let kt=0;kt<v.length;kt++){let vt=y[kt],Vt=v[kt];vt!==null&&Vt!==void 0&&Vt.update(vt,xt,c||o)}Ut&&Ut(rt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),m=null}let ne=new bu;ne.setAnimationLoop(Kt),this.setAnimationLoop=function(rt){Ut=rt},this.dispose=function(){}}},Nn=new qe,Wg=new he;function qg(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Mu(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ri&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ri&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Nn.copy(y),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),g.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Nn)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ri&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Xg(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=n[_.id];y===void 0&&(m(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",g));let E=v.program;i.updateUBOMapping(_,E);let S=t.render.frame;s[_.id]!==S&&(d(_),s[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=r.createBuffer(),E=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,E,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=n[_.id],y=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,R=y.length;S<R;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=C.length;b<M;b++){let A=C[b];if(f(A,S,b,E)===!0){let B=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],O=0;for(let Z=0;Z<P.length;Z++){let q=P[Z],K=x(q);typeof q=="number"||typeof q=="boolean"?(A.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,B+O,A.__data)):q.isMatrix3?(A.__data[0]=q.elements[0],A.__data[1]=q.elements[1],A.__data[2]=q.elements[2],A.__data[3]=0,A.__data[4]=q.elements[3],A.__data[5]=q.elements[4],A.__data[6]=q.elements[5],A.__data[7]=0,A.__data[8]=q.elements[6],A.__data[9]=q.elements[7],A.__data[10]=q.elements[8],A.__data[11]=0):(q.toArray(A.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,v,y,E){let S=_.value,R=v+"_"+y;if(E[R]===void 0)return typeof S=="number"||typeof S=="boolean"?E[R]=S:E[R]=S.clone(),!0;{let C=E[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[R]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(_){let v=_.uniforms,y=0,E=16;for(let R=0,C=v.length;R<C;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,A=b.length;M<A;M++){let B=b[M],P=Array.isArray(B.value)?B.value:[B.value];for(let O=0,Z=P.length;O<Z;O++){let q=P[O],K=x(q),Q=y%E,yt=Q%K.boundary,bt=Q+yt;y+=yt,bt!==0&&E-bt<K.storage&&(y+=E-bt),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=K.storage}}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function p(){for(let _ in n)r.deleteBuffer(n[_]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}var To=class{constructor(t={}){let{canvas:e=Zd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=wn,this.toneMappingExposure=1;let y=this,E=!1,S=0,R=0,C=null,b=-1,M=null,A=new Oe,B=new Oe,P=null,O=new Wt(0),Z=0,q=e.width,K=e.height,Q=1,yt=null,bt=null,Ut=new Oe(0,0,q,K),Kt=new Oe(0,0,q,K),ne=!1,rt=new ur,xt=!1,kt=!1,vt=new he,Vt=new he,te=new I,jt=new Oe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function ft(){return C===null?Q:1}let k=i;function Ot(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",It,!1),k===null){let U="webgl2";if(k=Ot(U,w),k===null)throw Ot(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let mt,Ft,wt,Xt,Ct,L,T,j,ot,ct,at,Bt,Tt,zt,ce,gt,Pt,qt,ee,Lt,re,ie,we,W;function St(){mt=new lm(k),mt.init(),ie=new Bg(k,mt),Ft=new im(k,mt,t,ie),wt=new kg(k,mt),Ft.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Xt=new um(k),Ct=new Sg,L=new Og(k,mt,wt,Ct,Ft,ie,Xt),T=new sm(y),j=new am(y),ot=new yf(k),we=new tm(k,ot),ct=new cm(k,ot,Xt,we),at=new fm(k,ct,ot,Xt),ee=new dm(k,Ft,L),gt=new nm(Ct),Bt=new wg(y,T,j,mt,Ft,we,gt),Tt=new qg(y,Ct),zt=new Tg,ce=new Lg(mt),qt=new Q0(y,T,j,wt,at,f,l),Pt=new zg(y,at,Ft),W=new Xg(k,Xt,Ft,wt),Lt=new em(k,mt,Xt),re=new hm(k,mt,Xt),Xt.programs=Bt.programs,y.capabilities=Ft,y.extensions=mt,y.properties=Ct,y.renderLists=zt,y.shadowMap=Pt,y.state=wt,y.info=Xt}St();let it=new Ql(y,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(q,K,!1))},this.getSize=function(w){return w.set(q,K)},this.setSize=function(w,U,F=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,K=U,e.width=Math.floor(w*Q),e.height=Math.floor(U*Q),F===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(q*Q,K*Q).floor()},this.setDrawingBufferSize=function(w,U,F){q=w,K=U,Q=F,e.width=Math.floor(w*F),e.height=Math.floor(U*F),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,U,F,H){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,U,F,H),wt.viewport(A.copy(Ut).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Kt)},this.setScissor=function(w,U,F,H){w.isVector4?Kt.set(w.x,w.y,w.z,w.w):Kt.set(w,U,F,H),wt.scissor(B.copy(Kt).multiplyScalar(Q).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){wt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){bt=w},this.getClearColor=function(w){return w.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(w=!0,U=!0,F=!0){let H=0;if(w){let z=!1;if(C!==null){let tt=C.texture.format;z=tt===Lc||tt===Pc||tt===Ic}if(z){let tt=C.texture.type,st=tt===rn||tt===Gn||tt===hr||tt===Ts||tt===Ac||tt===Rc,dt=qt.getClearColor(),pt=qt.getClearAlpha(),ut=dt.r,Et=dt.g,Nt=dt.b;st?(m[0]=ut,m[1]=Et,m[2]=Nt,m[3]=pt,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=ut,x[1]=Et,x[2]=Nt,x[3]=pt,k.clearBufferiv(k.COLOR,0,x))}else H|=k.COLOR_BUFFER_BIT}U&&(H|=k.DEPTH_BUFFER_BIT),F&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),zt.dispose(),ce.dispose(),Ct.dispose(),T.dispose(),j.dispose(),at.dispose(),we.dispose(),W.dispose(),Bt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Xs),it.removeEventListener("sessionend",Ys),ki.stop()};function lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Xt.autoReset,U=Pt.enabled,F=Pt.autoUpdate,H=Pt.needsUpdate,z=Pt.type;St(),Xt.autoReset=w,Pt.enabled=U,Pt.autoUpdate=F,Pt.needsUpdate=H,Pt.type=z}function It(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let U=w.target;U.removeEventListener("dispose",Yt),Ce(U)}function Ce(w){$e(w),Ct.remove(w)}function $e(w){let U=Ct.get(w).programs;U!==void 0&&(U.forEach(function(F){Bt.releaseProgram(F)}),w.isShaderMaterial&&Bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,F,H,z,tt){U===null&&(U=fe);let st=z.isMesh&&z.matrixWorld.determinant()<0,dt=$(w,U,F,H,z);wt.setMaterial(H,st);let pt=F.index,ut=1;if(H.wireframe===!0){if(pt=ct.getWireframeAttribute(F),pt===void 0)return;ut=2}let Et=F.drawRange,Nt=F.attributes.position,oe=Et.start*ut,ve=(Et.start+Et.count)*ut;tt!==null&&(oe=Math.max(oe,tt.start*ut),ve=Math.min(ve,(tt.start+tt.count)*ut)),pt!==null?(oe=Math.max(oe,0),ve=Math.min(ve,pt.count)):Nt!=null&&(oe=Math.max(oe,0),ve=Math.min(ve,Nt.count));let _e=ve-oe;if(_e<0||_e===1/0)return;we.setup(z,H,dt,F,pt);let Ie,pe=Lt;if(pt!==null&&(Ie=ot.get(pt),pe=re,pe.setIndex(Ie)),z.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*ft()),pe.setMode(k.LINES)):pe.setMode(k.TRIANGLES);else if(z.isLine){let _t=H.linewidth;_t===void 0&&(_t=1),wt.setLineWidth(_t*ft()),z.isLineSegments?pe.setMode(k.LINES):z.isLineLoop?pe.setMode(k.LINE_LOOP):pe.setMode(k.LINE_STRIP)}else z.isPoints?pe.setMode(k.POINTS):z.isSprite&&pe.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let _t=z._multiDrawStarts,Ae=z._multiDrawCounts,$t=z._multiDrawCount,li=pt?ot.get(pt).bytesPerElement:1,is=Ct.get(H).currentProgram.getUniforms();for(let gi=0;gi<$t;gi++)is.setValue(k,"_gl_DrawID",gi),pe.render(_t[gi]/li,Ae[gi])}else if(z.isInstancedMesh)pe.renderInstances(oe,_e,z.count);else if(F.isInstancedBufferGeometry){let _t=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Ae=Math.min(F.instanceCount,_t);pe.renderInstances(oe,_e,Ae)}else pe.render(oe,_e)};function ge(w,U,F){w.transparent===!0&&w.side===Ne&&w.forceSinglePass===!1?(w.side=ri,w.needsUpdate=!0,Y(w,U,F),w.side=Sn,w.needsUpdate=!0,Y(w,U,F),w.side=Ne):Y(w,U,F)}this.compile=function(w,U,F=null){F===null&&(F=w),p=ce.get(F),p.init(U),v.push(p),F.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==F&&w.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let H=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let tt=z.material;if(tt)if(Array.isArray(tt))for(let st=0;st<tt.length;st++){let dt=tt[st];ge(dt,F,z),H.add(dt)}else ge(tt,F,z),H.add(tt)}),v.pop(),p=null,H},this.compileAsync=function(w,U,F=null){let H=this.compile(w,U,F);return new Promise(z=>{function tt(){if(H.forEach(function(st){Ct.get(st).currentProgram.isReady()&&H.delete(st)}),H.size===0){z(w);return}setTimeout(tt,10)}mt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let mi=null;function Ci(w){mi&&mi(w)}function Xs(){ki.stop()}function Ys(){ki.start()}let ki=new bu;ki.setAnimationLoop(Ci),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){mi=w,it.setAnimationLoop(w),w===null?ki.stop():ki.start()},it.addEventListener("sessionstart",Xs),it.addEventListener("sessionend",Ys),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,C),p=ce.get(w,v.length),p.init(U),v.push(p),Vt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),rt.setFromProjectionMatrix(Vt),kt=this.localClippingEnabled,xt=gt.init(this.clippingPlanes,kt),g=zt.get(w,_.length),g.init(),_.push(g),it.enabled===!0&&it.isPresenting===!0){let tt=y.xr.getDepthSensingMesh();tt!==null&&$s(tt,U,-1/0,y.sortObjects)}$s(w,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(yt,bt),ht=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ht&&qt.addToRenderList(g,w),this.info.render.frame++,xt===!0&&gt.beginShadows();let F=p.state.shadowsArray;Pt.render(F,w,U),xt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,z=g.transmissive;if(p.setupLights(),U.isArrayCamera){let tt=U.cameras;if(z.length>0)for(let st=0,dt=tt.length;st<dt;st++){let pt=tt[st];N(H,z,w,pt)}ht&&qt.render(w);for(let st=0,dt=tt.length;st<dt;st++){let pt=tt[st];D(g,w,pt,pt.viewport)}}else z.length>0&&N(H,z,w,U),ht&&qt.render(w),D(g,w,U);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,U),we.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],xt===!0&&gt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function $s(w,U,F,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)F=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||rt.intersectsSprite(w)){H&&jt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Vt);let st=at.update(w),dt=w.material;dt.visible&&g.push(w,st,dt,F,jt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||rt.intersectsObject(w))){let st=at.update(w),dt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),jt.copy(w.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),jt.copy(st.boundingSphere.center)),jt.applyMatrix4(w.matrixWorld).applyMatrix4(Vt)),Array.isArray(dt)){let pt=st.groups;for(let ut=0,Et=pt.length;ut<Et;ut++){let Nt=pt[ut],oe=dt[Nt.materialIndex];oe&&oe.visible&&g.push(w,st,oe,F,jt.z,Nt)}}else dt.visible&&g.push(w,st,dt,F,jt.z,null)}}let tt=w.children;for(let st=0,dt=tt.length;st<dt;st++)$s(tt[st],U,F,H)}function D(w,U,F,H){let z=w.opaque,tt=w.transmissive,st=w.transparent;p.setupLightsView(F),xt===!0&&gt.setGlobalState(y.clippingPlanes,F),H&&wt.viewport(A.copy(H)),z.length>0&&V(z,U,F),tt.length>0&&V(tt,U,F),st.length>0&&V(st,U,F),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function N(w,U,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new on(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Mr:rn,minFilter:en,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let tt=p.state.transmissionRenderTarget[H.id],st=H.viewport||A;tt.setSize(st.z,st.w);let dt=y.getRenderTarget();y.setRenderTarget(tt),y.getClearColor(O),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),ht&&qt.render(F);let pt=y.toneMapping;y.toneMapping=wn;let ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),xt===!0&&gt.setGlobalState(y.clippingPlanes,H),V(w,F,H),L.updateMultisampleRenderTarget(tt),L.updateRenderTargetMipmap(tt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Nt=0,oe=U.length;Nt<oe;Nt++){let ve=U[Nt],_e=ve.object,Ie=ve.geometry,pe=ve.material,_t=ve.group;if(pe.side===Ne&&_e.layers.test(H.layers)){let Ae=pe.side;pe.side=ri,pe.needsUpdate=!0,G(_e,F,H,Ie,pe,_t),pe.side=Ae,pe.needsUpdate=!0,Et=!0}}Et===!0&&(L.updateMultisampleRenderTarget(tt),L.updateRenderTargetMipmap(tt))}y.setRenderTarget(dt),y.setClearColor(O,Z),ut!==void 0&&(H.viewport=ut),y.toneMapping=pt}function V(w,U,F){let H=U.isScene===!0?U.overrideMaterial:null;for(let z=0,tt=w.length;z<tt;z++){let st=w[z],dt=st.object,pt=st.geometry,ut=H===null?st.material:H,Et=st.group;dt.layers.test(F.layers)&&G(dt,U,F,pt,ut,Et)}}function G(w,U,F,H,z,tt){w.onBeforeRender(y,U,F,H,z,tt),w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,U,F,H,w,tt),z.transparent===!0&&z.side===Ne&&z.forceSinglePass===!1?(z.side=ri,z.needsUpdate=!0,y.renderBufferDirect(F,U,H,z,w,tt),z.side=Sn,z.needsUpdate=!0,y.renderBufferDirect(F,U,H,z,w,tt),z.side=Ne):y.renderBufferDirect(F,U,H,z,w,tt),w.onAfterRender(y,U,F,H,z,tt)}function Y(w,U,F){U.isScene!==!0&&(U=fe);let H=Ct.get(w),z=p.state.lights,tt=p.state.shadowsArray,st=z.state.version,dt=Bt.getParameters(w,z.state,tt,U,F),pt=Bt.getProgramCacheKey(dt),ut=H.programs;H.environment=w.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(w.isMeshStandardMaterial?j:T).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,ut===void 0&&(w.addEventListener("dispose",Yt),ut=new Map,H.programs=ut);let Et=ut.get(pt);if(Et!==void 0){if(H.currentProgram===Et&&H.lightsStateVersion===st)return J(w,dt),Et}else dt.uniforms=Bt.getUniforms(w),w.onBeforeCompile(dt,y),Et=Bt.acquireProgram(dt,pt),ut.set(pt,Et),H.uniforms=dt.uniforms;let Nt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=gt.uniform),J(w,dt),H.needsLights=et(w),H.lightsStateVersion=st,H.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Et,H.uniformsList=null,Et}function nt(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=bs.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function J(w,U){let F=Ct.get(w);F.outputColorSpace=U.outputColorSpace,F.batching=U.batching,F.batchingColor=U.batchingColor,F.instancing=U.instancing,F.instancingColor=U.instancingColor,F.instancingMorph=U.instancingMorph,F.skinning=U.skinning,F.morphTargets=U.morphTargets,F.morphNormals=U.morphNormals,F.morphColors=U.morphColors,F.morphTargetsCount=U.morphTargetsCount,F.numClippingPlanes=U.numClippingPlanes,F.numIntersection=U.numClipIntersection,F.vertexAlphas=U.vertexAlphas,F.vertexTangents=U.vertexTangents,F.toneMapping=U.toneMapping}function $(w,U,F,H,z){U.isScene!==!0&&(U=fe),L.resetTextureUnits();let tt=U.fog,st=H.isMeshStandardMaterial?U.environment:null,dt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Us,pt=(H.isMeshStandardMaterial?j:T).get(H.envMap||st),ut=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Et=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!F.morphAttributes.position,oe=!!F.morphAttributes.normal,ve=!!F.morphAttributes.color,_e=wn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_e=y.toneMapping);let Ie=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=Ie!==void 0?Ie.length:0,_t=Ct.get(H),Ae=p.state.lights;if(xt===!0&&(kt===!0||w!==M)){let wi=w===M&&H.id===b;gt.setState(H,w,wi)}let $t=!1;H.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Ae.state.version||_t.outputColorSpace!==dt||z.isBatchedMesh&&_t.batching===!1||!z.isBatchedMesh&&_t.batching===!0||z.isBatchedMesh&&_t.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&_t.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&_t.instancing===!1||!z.isInstancedMesh&&_t.instancing===!0||z.isSkinnedMesh&&_t.skinning===!1||!z.isSkinnedMesh&&_t.skinning===!0||z.isInstancedMesh&&_t.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&_t.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&_t.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&_t.instancingMorph===!1&&z.morphTexture!==null||_t.envMap!==pt||H.fog===!0&&_t.fog!==tt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==gt.numPlanes||_t.numIntersection!==gt.numIntersection)||_t.vertexAlphas!==ut||_t.vertexTangents!==Et||_t.morphTargets!==Nt||_t.morphNormals!==oe||_t.morphColors!==ve||_t.toneMapping!==_e||_t.morphTargetsCount!==pe)&&($t=!0):($t=!0,_t.__version=H.version);let li=_t.currentProgram;$t===!0&&(li=Y(H,U,z));let is=!1,gi=!1,Zs=!1,Pe=li.getUniforms(),Fi=_t.uniforms;if(wt.useProgram(li.program)&&(is=!0,gi=!0,Zs=!0),H.id!==b&&(b=H.id,gi=!0),is||M!==w){wt.buffers.depth.getReversed()?(vt.copy(w.projectionMatrix),Kd(vt),jd(vt),Pe.setValue(k,"projectionMatrix",vt)):Pe.setValue(k,"projectionMatrix",w.projectionMatrix),Pe.setValue(k,"viewMatrix",w.matrixWorldInverse);let dn=Pe.map.cameraPosition;dn!==void 0&&dn.setValue(k,te.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&Pe.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Pe.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,gi=!0,Zs=!0)}if(z.isSkinnedMesh){Pe.setOptional(k,z,"bindMatrix"),Pe.setOptional(k,z,"bindMatrixInverse");let wi=z.skeleton;wi&&(wi.boneTexture===null&&wi.computeBoneTexture(),Pe.setValue(k,"boneTexture",wi.boneTexture,L))}z.isBatchedMesh&&(Pe.setOptional(k,z,"batchingTexture"),Pe.setValue(k,"batchingTexture",z._matricesTexture,L),Pe.setOptional(k,z,"batchingIdTexture"),Pe.setValue(k,"batchingIdTexture",z._indirectTexture,L),Pe.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&Pe.setValue(k,"batchingColorTexture",z._colorsTexture,L));let Js=F.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&ee.update(z,F,li),(gi||_t.receiveShadow!==z.receiveShadow)&&(_t.receiveShadow=z.receiveShadow,Pe.setValue(k,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Fi.envMap.value=pt,Fi.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Fi.envMapIntensity.value=U.environmentIntensity),gi&&(Pe.setValue(k,"toneMappingExposure",y.toneMappingExposure),_t.needsLights&&X(Fi,Zs),tt&&H.fog===!0&&Tt.refreshFogUniforms(Fi,tt),Tt.refreshMaterialUniforms(Fi,H,Q,K,p.state.transmissionRenderTarget[w.id]),bs.upload(k,nt(_t),Fi,L)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(bs.upload(k,nt(_t),Fi,L),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Pe.setValue(k,"center",z.center),Pe.setValue(k,"modelViewMatrix",z.modelViewMatrix),Pe.setValue(k,"normalMatrix",z.normalMatrix),Pe.setValue(k,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let wi=H.uniformsGroups;for(let dn=0,fn=wi.length;dn<fn;dn++){let Kc=wi[dn];W.update(Kc,li),W.bind(Kc,li)}}return li}function X(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function et(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,F){Ct.get(w.texture).__webglTexture=U,Ct.get(w.depthTexture).__webglTexture=F;let H=Ct.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=F===void 0,H.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let F=Ct.get(w);F.__webglFramebuffer=U,F.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,F=0){C=w,S=U,R=F;let H=!0,z=null,tt=!1,st=!1;if(w){let pt=Ct.get(w);if(pt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(k.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(pt.__hasExternalTextures)L.rebindTextures(w,Ct.get(w.texture).__webglTexture,Ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(pt.__boundDepthTexture!==Nt){if(Nt!==null&&Ct.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}let ut=w.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(st=!0);let Et=Ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Et[U])?z=Et[U][F]:z=Et[U],tt=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?z=Ct.get(w).__webglMultisampledFramebuffer:Array.isArray(Et)?z=Et[F]:z=Et,A.copy(w.viewport),B.copy(w.scissor),P=w.scissorTest}else A.copy(Ut).multiplyScalar(Q).floor(),B.copy(Kt).multiplyScalar(Q).floor(),P=ne;if(wt.bindFramebuffer(k.FRAMEBUFFER,z)&&H&&wt.drawBuffers(w,z),wt.viewport(A),wt.scissor(B),wt.setScissorTest(P),tt){let pt=Ct.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,F)}else if(st){let pt=Ct.get(w.texture),ut=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,pt.__webglTexture,F||0,ut)}b=-1},this.readRenderTargetPixels=function(w,U,F,H,z,tt,st){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st]),dt){wt.bindFramebuffer(k.FRAMEBUFFER,dt);try{let pt=w.texture,ut=pt.format,Et=pt.type;if(!Ft.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&F>=0&&F<=w.height-z&&k.readPixels(U,F,H,z,ie.convert(ut),ie.convert(Et),tt)}finally{let pt=C!==null?Ct.get(C).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(w,U,F,H,z,tt,st){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st]),dt){let pt=w.texture,ut=pt.format,Et=pt.type;if(!Ft.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-H&&F>=0&&F<=w.height-z){wt.bindFramebuffer(k.FRAMEBUFFER,dt);let Nt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Nt),k.bufferData(k.PIXEL_PACK_BUFFER,tt.byteLength,k.STREAM_READ),k.readPixels(U,F,H,z,ie.convert(ut),ie.convert(Et),0);let oe=C!==null?Ct.get(C).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,oe);let ve=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Jd(k,ve,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Nt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,tt),k.deleteBuffer(Nt),k.deleteSync(ve),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,F=0){w.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let H=Math.pow(2,-F),z=Math.floor(w.image.width*H),tt=Math.floor(w.image.height*H),st=U!==null?U.x:0,dt=U!==null?U.y:0;L.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,F,0,0,st,dt,z,tt),wt.unbindTexture()},this.copyTextureToTexture=function(w,U,F=null,H=null,z=0){w.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],U=arguments[2],z=arguments[3]||0,F=null);let tt,st,dt,pt,ut,Et,Nt,oe,ve,_e=w.isCompressedTexture?w.mipmaps[z]:w.image;F!==null?(tt=F.max.x-F.min.x,st=F.max.y-F.min.y,dt=F.isBox3?F.max.z-F.min.z:1,pt=F.min.x,ut=F.min.y,Et=F.isBox3?F.min.z:0):(tt=_e.width,st=_e.height,dt=_e.depth||1,pt=0,ut=0,Et=0),H!==null?(Nt=H.x,oe=H.y,ve=H.z):(Nt=0,oe=0,ve=0);let Ie=ie.convert(U.format),pe=ie.convert(U.type),_t;U.isData3DTexture?(L.setTexture3D(U,0),_t=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(L.setTexture2DArray(U,0),_t=k.TEXTURE_2D_ARRAY):(L.setTexture2D(U,0),_t=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Ae=k.getParameter(k.UNPACK_ROW_LENGTH),$t=k.getParameter(k.UNPACK_IMAGE_HEIGHT),li=k.getParameter(k.UNPACK_SKIP_PIXELS),is=k.getParameter(k.UNPACK_SKIP_ROWS),gi=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,_e.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,pt),k.pixelStorei(k.UNPACK_SKIP_ROWS,ut),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Et);let Zs=w.isDataArrayTexture||w.isData3DTexture,Pe=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Fi=Ct.get(w),Js=Ct.get(U),wi=Ct.get(Fi.__renderTarget),dn=Ct.get(Js.__renderTarget);wt.bindFramebuffer(k.READ_FRAMEBUFFER,wi.__webglFramebuffer),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let fn=0;fn<dt;fn++)Zs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(w).__webglTexture,z,Et+fn),w.isDepthTexture?(Pe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,z,ve+fn),k.blitFramebuffer(pt,ut,tt,st,Nt,oe,tt,st,k.DEPTH_BUFFER_BIT,k.NEAREST)):Pe?k.copyTexSubImage3D(_t,z,Nt,oe,ve+fn,pt,ut,tt,st):k.copyTexSubImage2D(_t,z,Nt,oe,ve+fn,pt,ut,tt,st);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Pe?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(_t,z,Nt,oe,ve,tt,st,dt,Ie,pe,_e.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(_t,z,Nt,oe,ve,tt,st,dt,Ie,_e.data):k.texSubImage3D(_t,z,Nt,oe,ve,tt,st,dt,Ie,pe,_e):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,Nt,oe,tt,st,Ie,pe,_e.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,Nt,oe,_e.width,_e.height,Ie,_e.data):k.texSubImage2D(k.TEXTURE_2D,z,Nt,oe,tt,st,Ie,pe,_e);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ae),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$t),k.pixelStorei(k.UNPACK_SKIP_PIXELS,li),k.pixelStorei(k.UNPACK_SKIP_ROWS,is),k.pixelStorei(k.UNPACK_SKIP_IMAGES,gi),z===0&&U.generateMipmaps&&k.generateMipmap(_t),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,U,F=null,H=null,z=0){return w.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,H=arguments[1]||null,w=arguments[2],U=arguments[3],z=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,F,H,z)},this.initRenderTarget=function(w){Ct.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){S=0,R=0,C=null,wt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Cs=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Is=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dr=class extends hi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=vi,h=vi,u,d){super(null,o,a,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends ye{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new he,Kh=new he,Qr=[],jh=new an,Yg=new he,ir=new Gt,nr=new An,fi=class extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),jh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),nr.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,xs),Kh.multiplyMatrices(i,xs),ir.matrixWorld=Kh,ir.raycast(t,Qr);for(let o=0,a=Qr.length;o<a;o++){let l=Qr[o];l.instanceId=s,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(n*this.count),n,this.count,Cc,Bi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var tc=class extends Hi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qh=new he,ec=new xo,to=new An,eo=new I,Ao=class extends Be{constructor(t=new Re,e=new tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(n),to.radius+=s,t.ray.intersectsSphere(to)===!1)return;Qh.copy(n).invert(),ec.copy(t.ray).applyMatrix4(Qh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);eo.fromBufferAttribute(u,g),tu(eo,g,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)eo.fromBufferAttribute(u,m),tu(eo,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function tu(r,t,e,i,n,s,o){let a=ec.distanceSqToPoint(r);if(a<e){let l=new I;ec.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vi=class extends hi{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new Mt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,n=[],s=[],o=[],a=new I,l=new he;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ti(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(ti(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),o[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends Ti{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends pr{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var io=new I,$a=new Uc,Za=new Uc,Ja=new Uc,nc=class extends Ti{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(io.subVectors(n[0],n[1]).add(n[0]),c=io);let u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(io.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),$a.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Za.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Ja.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&($a.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Za.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ja.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set($a.calc(l),Za.calc(l),Ja.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eu(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function $g(r,t){let e=1-r;return e*e*t}function Zg(r,t){return 2*(1-r)*r*t}function Jg(r,t){return r*r*t}function ar(r,t,e,i){return $g(r,t)+Zg(r,e)+Jg(r,i)}function Kg(r,t){let e=1-r;return e*e*e*t}function jg(r,t){let e=1-r;return 3*e*e*r*t}function Qg(r,t){return 3*(1-r)*r*r*t}function tx(r,t){return r*r*r*t}function lr(r,t,e,i,n){return Kg(r,t)+jg(r,e)+Qg(r,i)+tx(r,n)}var Ro=class extends Ti{constructor(t=new Mt,e=new Mt,i=new Mt,n=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Mt){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,n.x,s.x,o.x,a.x),lr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Ti{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,n.x,s.x,o.x,a.x),lr(t,n.y,s.y,o.y,a.y),lr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Ti{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Ti{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Ti{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(ar(t,n.x,s.x,o.x),ar(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Ti{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(ar(t,n.x,s.x,o.x),ar(t,n.y,s.y,o.y),ar(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(eu(a,l.x,c.x,h.x,u.x),eu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Mt().fromArray(n))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:nc,CubicBezierCurve:Ro,CubicBezierCurve3:sc,EllipseCurve:pr,LineCurve:Co,LineCurve3:rc,QuadraticBezierCurve:Io,QuadraticBezierCurve3:oc,SplineCurve:Po}),lc=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ac[n.type]().fromJSON(n))}return this}},mr=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Co(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Io(this.currentPoint.clone(),new Mt(t,e),new Mt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new Ro(this.currentPoint.clone(),new Mt(t,e),new Mt(i,n),new Mt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Po(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new pr(t,e,i,n,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class r extends Re{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ti(n,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new Mt,f=new I,m=new I,x=new I,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=e;_++){let v=i+_*h*n,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*E,o.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),a.push(d.x,d.y);let R=l[3*S+0]*y,C=l[3*S+1],b=l[3*S+0]*E;c.push(R,C,b)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,E=y,S=y+t.length,R=y+t.length+1,C=y+1;s.push(E,S,C),s.push(R,C,S)}this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Lo=class r extends gr{constructor(t=1,e=1,i=4,n=8){let s=new mr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},Wn=class r extends Re{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new I,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class r extends Re{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function _(){let y=new I,E=new I,S=0,R=(e-t)/i;for(let C=0;C<=s;C++){let b=[],M=C/s,A=M*(e-t)+t;for(let B=0;B<=n;B++){let P=B/n,O=P*l+a,Z=Math.sin(O),q=Math.cos(O);E.x=A*Z,E.y=-M*i+g,E.z=A*q,u.push(E.x,E.y,E.z),y.set(Z,R,q).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-M),b.push(m++)}x.push(b)}for(let C=0;C<n;C++)for(let b=0;b<s;b++){let M=x[b][C],A=x[b+1][C],B=x[b+1][C+1],P=x[b][C+1];(t>0||b!==0)&&(h.push(M,A,P),S+=3),(e>0||b!==s-1)&&(h.push(A,B,P),S+=3)}c.addGroup(p,S,0),p+=S}function v(y){let E=m,S=new Mt,R=new I,C=0,b=y===!0?t:e,M=y===!0?1:-1;for(let B=1;B<=n;B++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let A=m;for(let B=0;B<=n;B++){let O=B/n*l+a,Z=Math.cos(O),q=Math.sin(O);R.x=b*q,R.y=g*M,R.z=b*Z,u.push(R.x,R.y,R.z),d.push(0,M,0),S.x=Z*.5+.5,S.y=q*.5*M+.5,f.push(S.x,S.y),m++}for(let B=0;B<n;B++){let P=E+B,O=A+B;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_i=class r extends Ke{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class r extends Re{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(s.slice(),3)),this.setAttribute("uv",new Me(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new I,y=new I,E=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],y),f(e[S+2],E),l(v,y,E,_)}function l(_,v,y,E){let S=E+1,R=[];for(let C=0;C<=S;C++){R[C]=[];let b=_.clone().lerp(y,C/S),M=v.clone().lerp(y,C/S),A=S-C;for(let B=0;B<=A;B++)B===0&&C===S?R[C][B]=b:R[C][B]=b.clone().lerp(M,B/A)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let M=Math.floor(b/2);b%2===0?(d(R[C][M+1]),d(R[C+1][M]),d(R[C][M])):(d(R[C][M+1]),d(R[C+1][M+1]),d(R[C+1][M]))}}function c(_){let v=new I;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(_),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let _=new I;for(let v=0;v<s.length;v+=3){_.x=s[v+0],_.y=s[v+1],_.z=s[v+2];let y=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(y,1-E)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],E=o[_+4],S=Math.max(v,y,E),R=Math.min(v,y,E);S>.9&&R<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new I,v=new I,y=new I,E=new I,S=new Mt,R=new Mt,C=new Mt;for(let b=0,M=0;b<s.length;b+=9,M+=6){_.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(_).add(v).add(y).divideScalar(3);let A=g(E);x(S,M+0,_,A),x(R,M+2,v,A),x(C,M+4,y,A)}}function x(_,v,y,E){E<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Ps=class r extends Do{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var qn=class extends mr{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new mr().fromJSON(n))}return this}},ex={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Au(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(i&&(s=ox(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<n;m+=e)u=r[m],d=r[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return xr(s,o,e,a,l,f,0),o}};function Au(r,t,e,i,n){let s,o;if(n===xx(r,t,e,i)>0)for(s=t;s<e;s+=i)o=iu(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=iu(s,r[s],r[s+1],o);return o&&Xo(o,o.next)&&(vr(o),o=o.next),o}function Xn(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Xo(e,e.next)||ke(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xr(r,t,e,i,n,s,o){if(!r)return;!o&&s&&ux(r,i,n,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?nx(r,i,n,s):ix(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),vr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=sx(Xn(r),t,e),xr(r,t,e,i,n,s,2)):o===2&&rx(r,t,e,i,n,s):xr(Xn(r),t,e,i,n,s,1);break}}}function ix(r){let t=r.prev,e=r,i=r.next;if(ke(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=n>s?n>o?n:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&vs(n,a,s,l,o,c,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nx(r,t,e,i){let n=r.prev,s=r,o=r.next;if(ke(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=cc(f,m,t,e,i),_=cc(x,g,t,e,i),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==n&&v!==o&&vs(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==n&&y!==o&&vs(a,h,l,u,c,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==n&&v!==o&&vs(a,h,l,u,c,d,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==n&&y!==o&&vs(a,h,l,u,c,d,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sx(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!Xo(n,s)&&Ru(n,i,i.next,s)&&yr(n,s)&&yr(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),vr(i),vr(i.next),i=r=s),i=i.next}while(i!==r);return Xn(i)}function rx(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&px(o,a)){let l=Cu(o,a);o=Xn(o,o.next),l=Xn(l,l.next),xr(o,t,e,i,n,s,0),xr(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function ox(r,t,e,i){let n=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=Au(r,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(fx(c));for(n.sort(ax),s=0;s<n.length;s++)e=lx(n[s],e);return e}function ax(r,t){return r.x-t.x}function lx(r,t){let e=cx(r,t);if(!e)return t;let i=Cu(e,r);return Xn(i,i.next),Xn(e,e.next)}function cx(r,t){let e=t,i=-1/0,n,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===s))return n}e=e.next}while(e!==t);if(!n)return null;let a=n,l=n.x,c=n.y,h=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&vs(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),yr(e,r)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&hx(n,e)))&&(n=e,h=u)),e=e.next;while(e!==a);return n}function hx(r,t){return ke(r.prev,r,t.prev)<0&&ke(t.next,r,r.next)<0}function ux(r,t,e,i){let n=r;do n.z===0&&(n.z=cc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,dx(n)}function dx(r){let t,e,i,n,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(o>1);return r}function cc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function fx(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function vs(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function px(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!mx(r,t)&&(yr(r,t)&&yr(t,r)&&gx(r,t)&&(ke(r.prev,r,t.prev)||ke(r,t.prev,t))||Xo(r,t)&&ke(r.prev,r,r.next)>0&&ke(t.prev,t,t.next)>0)}function ke(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Xo(r,t){return r.x===t.x&&r.y===t.y}function Ru(r,t,e,i){let n=so(ke(r,t,e)),s=so(ke(r,t,i)),o=so(ke(e,i,r)),a=so(ke(e,i,t));return!!(n!==s&&o!==a||n===0&&no(r,e,t)||s===0&&no(r,i,t)||o===0&&no(e,r,i)||a===0&&no(e,t,i))}function no(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function so(r){return r>0?1:r<0?-1:0}function mx(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Ru(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function yr(r,t){return ke(r.prev,r,r.next)<0?ke(r,t,r.next)>=0&&ke(r,r.prev,t)>=0:ke(r,t,r.prev)<0||ke(r,r.next,t)<0}function gx(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Cu(r,t){let e=new hc(r.i,r.x,r.y),i=new hc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function iu(r,t,e,i){let n=new hc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function vr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xx(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var cr=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];nu(t),su(i,t);let o=t.length;e.forEach(nu);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,su(i,e[l]);let a=ex.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function nu(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function su(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Ls=class r extends Re{constructor(t=new qn([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(n,3)),this.setAttribute("uv",new Me(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:yx,v,y=!1,E,S,R,C;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,E=p.computeFrenetFrames(h,!1),S=new I,R=new I,C=new I),d||(g=0,f=0,m=0,x=0);let b=a.extractPoints(c),M=b.shape,A=b.holes;if(!cr.isClockWise(M)){M=M.reverse();for(let ht=0,ft=A.length;ht<ft;ht++){let k=A[ht];cr.isClockWise(k)&&(A[ht]=k.reverse())}}let P=cr.triangulateShape(M,A),O=M;for(let ht=0,ft=A.length;ht<ft;ht++){let k=A[ht];M=M.concat(k)}function Z(ht,ft,k){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ft,k)}let q=M.length,K=P.length;function Q(ht,ft,k){let Ot,mt,Ft,wt=ht.x-ft.x,Xt=ht.y-ft.y,Ct=k.x-ht.x,L=k.y-ht.y,T=wt*wt+Xt*Xt,j=wt*L-Xt*Ct;if(Math.abs(j)>Number.EPSILON){let ot=Math.sqrt(T),ct=Math.sqrt(Ct*Ct+L*L),at=ft.x-Xt/ot,Bt=ft.y+wt/ot,Tt=k.x-L/ct,zt=k.y+Ct/ct,ce=((Tt-at)*L-(zt-Bt)*Ct)/(wt*L-Xt*Ct);Ot=at+wt*ce-ht.x,mt=Bt+Xt*ce-ht.y;let gt=Ot*Ot+mt*mt;if(gt<=2)return new Mt(Ot,mt);Ft=Math.sqrt(gt/2)}else{let ot=!1;wt>Number.EPSILON?Ct>Number.EPSILON&&(ot=!0):wt<-Number.EPSILON?Ct<-Number.EPSILON&&(ot=!0):Math.sign(Xt)===Math.sign(L)&&(ot=!0),ot?(Ot=-Xt,mt=wt,Ft=Math.sqrt(T)):(Ot=wt,mt=Xt,Ft=Math.sqrt(T/2))}return new Mt(Ot/Ft,mt/Ft)}let yt=[];for(let ht=0,ft=O.length,k=ft-1,Ot=ht+1;ht<ft;ht++,k++,Ot++)k===ft&&(k=0),Ot===ft&&(Ot=0),yt[ht]=Q(O[ht],O[k],O[Ot]);let bt=[],Ut,Kt=yt.concat();for(let ht=0,ft=A.length;ht<ft;ht++){let k=A[ht];Ut=[];for(let Ot=0,mt=k.length,Ft=mt-1,wt=Ot+1;Ot<mt;Ot++,Ft++,wt++)Ft===mt&&(Ft=0),wt===mt&&(wt=0),Ut[Ot]=Q(k[Ot],k[Ft],k[wt]);bt.push(Ut),Kt=Kt.concat(Ut)}for(let ht=0;ht<g;ht++){let ft=ht/g,k=f*Math.cos(ft*Math.PI/2),Ot=m*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Ft=O.length;mt<Ft;mt++){let wt=Z(O[mt],yt[mt],Ot);vt(wt.x,wt.y,-k)}for(let mt=0,Ft=A.length;mt<Ft;mt++){let wt=A[mt];Ut=bt[mt];for(let Xt=0,Ct=wt.length;Xt<Ct;Xt++){let L=Z(wt[Xt],Ut[Xt],Ot);vt(L.x,L.y,-k)}}}let ne=m+x;for(let ht=0;ht<q;ht++){let ft=d?Z(M[ht],Kt[ht],ne):M[ht];y?(R.copy(E.normals[0]).multiplyScalar(ft.x),S.copy(E.binormals[0]).multiplyScalar(ft.y),C.copy(v[0]).add(R).add(S),vt(C.x,C.y,C.z)):vt(ft.x,ft.y,0)}for(let ht=1;ht<=h;ht++)for(let ft=0;ft<q;ft++){let k=d?Z(M[ft],Kt[ft],ne):M[ft];y?(R.copy(E.normals[ht]).multiplyScalar(k.x),S.copy(E.binormals[ht]).multiplyScalar(k.y),C.copy(v[ht]).add(R).add(S),vt(C.x,C.y,C.z)):vt(k.x,k.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){let ft=ht/g,k=f*Math.cos(ft*Math.PI/2),Ot=m*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Ft=O.length;mt<Ft;mt++){let wt=Z(O[mt],yt[mt],Ot);vt(wt.x,wt.y,u+k)}for(let mt=0,Ft=A.length;mt<Ft;mt++){let wt=A[mt];Ut=bt[mt];for(let Xt=0,Ct=wt.length;Xt<Ct;Xt++){let L=Z(wt[Xt],Ut[Xt],Ot);y?vt(L.x,L.y+v[h-1].y,v[h-1].x+k):vt(L.x,L.y,u+k)}}}rt(),xt();function rt(){let ht=n.length/3;if(d){let ft=0,k=q*ft;for(let Ot=0;Ot<K;Ot++){let mt=P[Ot];Vt(mt[2]+k,mt[1]+k,mt[0]+k)}ft=h+g*2,k=q*ft;for(let Ot=0;Ot<K;Ot++){let mt=P[Ot];Vt(mt[0]+k,mt[1]+k,mt[2]+k)}}else{for(let ft=0;ft<K;ft++){let k=P[ft];Vt(k[2],k[1],k[0])}for(let ft=0;ft<K;ft++){let k=P[ft];Vt(k[0]+q*h,k[1]+q*h,k[2]+q*h)}}i.addGroup(ht,n.length/3-ht,0)}function xt(){let ht=n.length/3,ft=0;kt(O,ft),ft+=O.length;for(let k=0,Ot=A.length;k<Ot;k++){let mt=A[k];kt(mt,ft),ft+=mt.length}i.addGroup(ht,n.length/3-ht,1)}function kt(ht,ft){let k=ht.length;for(;--k>=0;){let Ot=k,mt=k-1;mt<0&&(mt=ht.length-1);for(let Ft=0,wt=h+g*2;Ft<wt;Ft++){let Xt=q*Ft,Ct=q*(Ft+1),L=ft+Ot+Xt,T=ft+mt+Xt,j=ft+mt+Ct,ot=ft+Ot+Ct;te(L,T,j,ot)}}}function vt(ht,ft,k){l.push(ht),l.push(ft),l.push(k)}function Vt(ht,ft,k){jt(ht),jt(ft),jt(k);let Ot=n.length/3,mt=_.generateTopUV(i,n,Ot-3,Ot-2,Ot-1);fe(mt[0]),fe(mt[1]),fe(mt[2])}function te(ht,ft,k,Ot){jt(ht),jt(ft),jt(Ot),jt(ft),jt(k),jt(Ot);let mt=n.length/3,Ft=_.generateSideWallUV(i,n,mt-6,mt-3,mt-2,mt-1);fe(Ft[0]),fe(Ft[1]),fe(Ft[3]),fe(Ft[1]),fe(Ft[2]),fe(Ft[3])}function jt(ht){n.push(l[ht*3+0]),n.push(l[ht*3+1]),n.push(l[ht*3+2])}function fe(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return vx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ac[n.type]().fromJSON(n)),new r(i,t.options)}},yx={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new Mt(s,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],m=t[n*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(d,1-m),new Mt(x,1-p)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(f,1-m),new Mt(g,1-p)]}};function vx(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Uo=class r extends Do{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Rn=class r extends Re{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new I,m=new Mt;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,v=_,y=_+i+1,E=_+i+2,S=_+1;a.push(v,y,S),a.push(y,E,S)}}this.setIndex(a),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ii=class r extends Re{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let S=E/e;u.x=-t*Math.cos(n+S*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(n+S*s)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+y,1-v),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],E=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,S),(p!==i-1||l<Math.PI)&&f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yn=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zo=class extends Hi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var de=class extends Hi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ro(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function _x(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ds=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uc=class extends Ds{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:s=t,a=2*e-i;break;case nh:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*i-e;break;case nh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let E=0;E!==a;++E)s[E]=p*o[h+E]+_*o[c+E]+v*o[l+E]+y*o[u+E];return s}},dc=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},fc=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&_x(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===va,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Nl;var $n=class extends Ui{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=uo;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Ui{};pc.prototype.ValueTypeName="color";var mc=class extends Ui{};mc.prototype.ValueTypeName="number";var gc=class extends Ds{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Le.slerpFlat(s,0,o,c-a,o,c,l);return s}},No=class extends Ui{InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Ui{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=uo;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Ui{};xc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Mx=new yc,vc=class{constructor(t){this.manager=t!==void 0?t:Mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ko=class extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ka=new he,ru=new I,ou=new I,_c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mc=class extends _c{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Oo=class extends _r{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var zc="\\[\\]\\.:\\/",bx=new RegExp("["+zc+"]","g"),Nc="[^"+zc+"]",wx="[^"+zc.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",Nc),Ex=/(WCOD+)?/.source.replace("WCOD",wx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),Rx=new RegExp("^"+Sx+Ex+Tx+Ax+"$"),Cx=["material","materials","bones","map"],bc=class{constructor(t,e,i){let n=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Rx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Cx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=bc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);var Cn=class{constructor({size:t,segments:e,heightFn:i,colorFn:n}){this.size=t,this.seg=e,this.half=t/2,this.step=t/e;let s=e+1;this.h=new Float32Array(s*s);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=-this.half+d*this.step,m=-this.half+u*this.step;this.h[u*s+d]=i(f,m)}let o=new di(t,t,e,e);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let u=0;u<a.count;u++){let d=Math.round((a.getX(u)+this.half)/this.step),f=Math.round((a.getZ(u)+this.half)/this.step);a.setY(u,this.h[f*s+d])}o.computeVertexNormals();let l=o.attributes.normal,c=new Float32Array(a.count*3),h=new Wt;for(let u=0;u<a.count;u++)n(h,a.getX(u),a.getY(u),a.getZ(u),l.getY(u)),c[u*3]=h.r,c[u*3+1]=h.g,c[u*3+2]=h.b;o.setAttribute("color",new ye(c,3)),this.mesh=new Gt(o,new de({vertexColors:!0})),this.mesh.receiveShadow=!0}height(t,e){let i=this.seg+1,n=(t+this.half)/this.step,s=(e+this.half)/this.step;n<0&&(n=0),s<0&&(s=0),n>this.seg-1e-4&&(n=this.seg-1e-4),s>this.seg-1e-4&&(s=this.seg-1e-4);let o=Math.floor(n),a=Math.floor(s),l=n-o,c=s-a,h=this.h[a*i+o],u=this.h[a*i+o+1],d=this.h[(a+1)*i+o],f=this.h[(a+1)*i+o+1];return l+c<=1?h+(u-h)*l+(d-h)*c:f+(d-f)*(1-l)+(u-f)*(1-c)}segmentHit(t,e,i=4){let n=t.distanceTo(e),s=Math.max(2,Math.ceil(n/i)),o=t.y-this.height(t.x,t.z);for(let a=1;a<=s;a++){let l=a/s,c=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l,u=t.z+(e.z-t.z)*l,d=h-this.height(c,u);if(d<=0)return(a-1+o/(o-d+1e-6))/s;o=d}return-1}};function Yo(r,t,e){let i=new ii(1,32,16),n=new ui({side:ri,depthWrite:!1,fog:!1,uniforms:{top:{value:new Wt(r)},hor:{value:new Wt(t)},sun:{value:e.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sun; varying vec3 vDir;
      void main(){ float h = max(vDir.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55));
        if (vDir.y < 0.0) c = hor * 0.92;
        float s = max(dot(normalize(vDir), sun), 0.0);
        c += vec3(1.0,0.92,0.75) * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.18);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new Gt(i,n);return s.scale.setScalar(1e3),s.renderOrder=-1,s.frustumCulled=!1,s.onBeforeRender=(o,a,l)=>s.position.copy(l.position),s}function $o(r,t,e=2.4,i=null){let n=new ko(13624575,5918784,1.1);r.add(n);let s=new Fo(16773596,e);if(s.position.copy(t).multiplyScalar(400),r.add(s),r.add(s.target),i){s.castShadow=!0,s.shadow.mapSize.set(i.size,i.size);let o=s.shadow.camera;o.left=-i.range,o.right=i.range,o.top=i.range,o.bottom=-i.range,o.near=10,o.far=900,s.shadow.bias=-5e-4,s.shadow.normalBias=.04}return{hemi:n,sun:s}}function Zo(r,t,e,i=[.8,1.6]){let n=new Ke(.18,.28,2.2,5);n.translate(0,1.1,0);let s=new _i(1.6,4.6,6);s.translate(0,4.2,0);let o=new _i(1.25,3.2,6);o.translate(0,5.9,0);let a=new fi(n,new de({color:5914672}),r),l=new fi(Ix([s,o]),new de({color:16777215}),r),c=new he,h=new Le,u=new I,d=new I,f=new Wt,m=0,x=[];for(let p=0;m<r&&p<r*20;p++){let _=t(e);if(!_)continue;let v=i[0]+e()*(i[1]-i[0]);d.set(_.x,_.y-.2,_.z),h.setFromAxisAngle(new I(0,1,0),e()*6.28),u.set(v,v*(.85+e()*.4),v),c.compose(d,h,u),a.setMatrixAt(m,c),l.setMatrixAt(m,c),f.setHSL(.27+e()*.08,.45+e()*.2,.2+e()*.1),l.setColorAt(m,f),x.push({x:_.x,z:_.z,r:.45*v}),m++}a.count=m,l.count=m,a.castShadow=l.castShadow=!0;let g=new xe;return g.add(a,l),{group:g,spots:x}}function Ix(r){let t=r.map(a=>a.index?a.toNonIndexed():a),e=0;for(let a of t)e+=a.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),s=0;for(let a of t)a.attributes.normal||a.computeVertexNormals(),i.set(a.attributes.position.array,s*3),n.set(a.attributes.normal.array,s*3),s+=a.attributes.position.count;let o=new Re;return o.setAttribute("position",new ye(i,3)),o.setAttribute("normal",new ye(n,3)),o}function Gi(r){let t=r.map(({geo:l,color:c})=>({g:l.index?l.toNonIndexed():l,c:new Wt(c)})),e=0;for(let l of t)e+=l.g.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e*3),o=0;for(let{g:l,c}of t){l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position.count;i.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3);for(let u=0;u<h;u++)s[(o+u)*3]=c.r,s[(o+u)*3+1]=c.g,s[(o+u)*3+2]=c.b;o+=h}let a=new Re;return a.setAttribute("position",new ye(i,3)),a.setAttribute("normal",new ye(n,3)),a.setAttribute("color",new ye(s,3)),a}var Fe=(r,t)=>new Mt(r,t);function Iu(r){r.scale(-1,1,1);for(let t in r.attributes){let e=r.attributes[t],i=e.itemSize,n=e.array;for(let s=0;s<e.count;s+=3)for(let o=0;o<i;o++){let a=(s+1)*i+o,l=(s+2)*i+o,c=n[a];n[a]=n[l],n[l]=c}}}function Lu(r="player"){let t={player:{body:9214118,dark:6121587,accent:4148055,tail:3029574},enemy:{body:10127986,dark:7036235,accent:5917242,tail:9054754}}[r],e=new xe,i=[],n=[Fe(0,-7.6),Fe(.5,-7.6),Fe(.62,-7),Fe(.78,-5.5),Fe(.86,-2),Fe(.9,1.5),Fe(.84,3.4),Fe(.66,5),Fe(.42,6.3),Fe(.18,7.3),Fe(.02,7.9)],s=new gr(n,14);s.rotateX(-Math.PI/2),s.scale(1,.92,1),i.push({geo:s,color:t.body});let o=new De(.7,.45,6.5);o.translate(0,.62,.6),i.push({geo:o,color:t.body});let a=new qn([Fe(0,2.6),Fe(0,-2.6),Fe(4.9,-.7),Fe(4.9,.55)]);for(let y of[1,-1]){let E=new Ls(a,{depth:.16,bevelEnabled:!1});E.rotateX(Math.PI/2),E.translate(.55,.05,.9),y<0&&Iu(E),i.push({geo:E,color:t.body});let S=new De(.12,.12,2);S.translate(y*5.5,0,1.3),i.push({geo:S,color:t.dark});let R=new Ls(new qn([Fe(0,1.3),Fe(0,-.9),Fe(2.4,.2),Fe(2.4,.9)]),{depth:.1,bevelEnabled:!1});R.rotateX(Math.PI/2),R.translate(.6,-.05,6.3),y<0&&Iu(R),i.push({geo:R,color:t.dark});let C=new De(.55,.7,3.6);C.translate(y*.75,-.35,-1.2),i.push({geo:C,color:t.dark})}let l=new Ls(new qn([Fe(0,0),Fe(3.3,0),Fe(3.3+1,3.1),Fe(3.3+1-1.2,3.1)]),{depth:.14,bevelEnabled:!1});l.rotateY(-Math.PI/2),l.translate(.07,.7,4),i.push({geo:l,color:t.tail});let c=new Ke(.58,.5,.9,12,1,!0);c.rotateX(Math.PI/2),c.translate(0,0,7.9),i.push({geo:c,color:2763306});let h=new Gt(Gi(i),new Yn({vertexColors:!0,roughness:.55,metalness:.35,side:Ne}));h.castShadow=!0,e.add(h);let u=new Gt(new ii(1,14,10),new Yn({color:1780282,roughness:.08,metalness:.9}));u.scale.set(.5,.48,1.85),u.position.set(0,.62,-4),e.add(u);let d=new Ke(.09,.09,2.8,8);d.rotateX(Math.PI/2);let f=new Yn({color:15263970,roughness:.5});e.userData.missiles=[];for(let y of[5.5,-5.5,3.3,-3.3,2,-2]){let E=new Gt(d,f);E.position.set(y,y===5.5||y===-5.5?0:-.35,1),e.add(E),e.userData.missiles.push(E)}let m=new _i(.48,4,12,1,!0);m.rotateX(Math.PI/2),m.translate(0,0,9.9);let x=new Gt(m,new Ge({color:16751421,transparent:!0,opacity:.85,blending:En,depthWrite:!1})),g=new Gt(m,new Ge({color:10470655,transparent:!0,opacity:.9,blending:En,depthWrite:!1}));g.scale.set(.55,.55,.6),e.add(x,g),e.userData.flame=x,e.userData.core=g;let p=new ii(.12,6,4),_=new Gt(p,new Ge({color:16724016}));_.position.set(-5.5,0,.4);let v=new Gt(p,new Ge({color:3211104}));return v.position.set(5.5,0,.4),e.add(_,v),e}function Du(r,t,e,i){let n=r.userData.flame,s=r.userData.core,o=.9+Math.sin(i*60)*.06+Math.random()*.05,a=e?1.25*o:.15+t*.35;n.scale.set(e?1:.7,e?1:.7,a),n.visible=t>.05,n.material.opacity=e?.85:.35,s.scale.set(.55,.55,a*.6),n.position.z=7.9*(1-a),s.position.z=7.9*(1-a*.6)}function Uu(){let r=new xe,t=new Gt(new Ke(.1,.1,2.9,8),new Yn({color:15658730,roughness:.4}));t.rotation.x=Math.PI/2,r.add(t);let e=new De(.6,.02,.3);for(let i=0;i<2;i++){let n=new Gt(e,t.material);n.position.z=1.2,n.rotation.z=i*Math.PI/2,r.add(n)}return r}var Px=new I(0,1,0);function Wi(r,t,e,i=6){let n=new I().subVectors(t,r),s=n.length(),o=new Lo(e,Math.max(.01,s-e*2*.3),3,i),a=new Le().setFromUnitVectors(Px,n.clone().normalize());return o.applyMatrix4(new he().compose(r.clone().add(t).multiplyScalar(.5),a,new I(1,1,1))),o}var Zt=(r,t,e,i,n,s,o=0)=>{let a=new De(r,t,e);return o&&a.rotateX(o),a.translate(i,n,s),a},je=(r,t,e)=>new I(r,t,e),Pu={};function Jo(r,t="rifleman"){let e=r+t,i=Pu[e]||(Pu[e]=Lx(r,t)),n=new Map,s=c=>{let h=c.isMesh?new Gt(c.geometry,c.material):c.type==="Group"?new xe:new Be;h.position.copy(c.position),h.rotation.copy(c.rotation),h.castShadow=c.castShadow,n.set(c,h);for(let u of c.children)h.add(s(u));return h},o=s(i),a=i.userData.parts,l=c=>n.get(c);return o.userData.muzzle=l(i.userData.muzzle),o.userData.parts={hips:l(a.hips),torso:l(a.torso),head:l(a.head),aim:l(a.aim),legs:a.legs.map(c=>({leg:l(c.leg),shin:l(c.shin)}))},o.userData.fall=Math.random()<.5?"back":Math.random()<.5?"left":"right",o}function Lx(r,t){let e=r==="blue"?{uni:5595199,uni2:4739642,vest:3884081,gear:3094056,helm:5002816,band:3108824}:{uni:10126946,uni2:8811599,vest:7167298,gear:5654835,helm:8022089,band:12595242},i=12094314,n=2827808,s=2500652,o=2959910,a=new de({vertexColors:!0}),l=(C,b)=>{let M=new Gt(Gi(C),a);return M.castShadow=!0,b.add(M),M},c=new xe,h=new xe;h.position.y=.95,c.add(h),l([{geo:Zt(.34,.2,.22,0,0,0),color:e.uni2},{geo:Zt(.36,.05,.24,0,.08,0),color:e.gear}],h);let u=new xe;h.add(u),l([{geo:Wi(je(0,.12,0),je(0,.46,0),.17,8),color:e.uni},{geo:Zt(.4,.34,.27,0,.32,0),color:e.vest},{geo:Zt(.1,.12,.06,-.12,.25,-.15),color:e.gear},{geo:Zt(.1,.12,.06,0,.25,-.15),color:e.gear},{geo:Zt(.1,.12,.06,.12,.25,-.15),color:e.gear},{geo:Zt(.3,.34,.14,0,.32,.19),color:e.gear},{geo:Zt(.12,.05,.12,.2,.47,0),color:e.band},...t==="medic"?[{geo:Zt(.17,.05,.01,0,.34,.265),color:15263454},{geo:Zt(.05,.17,.01,0,.34,.266),color:15263454},{geo:Zt(.12,.05,.121,-.2,.47,0),color:15263454}]:t==="rocketeer"?[{geo:new Ke(.055,.055,.85,8).rotateZ(.5).translate(0,.42,.31),color:5001782}]:t==="gunner"?[{geo:Zt(.2,.16,.12,0,.08,-.2),color:e.gear}]:[]],u);let d=new xe;d.position.y=.6,u.add(d);let f=new ii(.15,10,7,0,Math.PI*2,0,Math.PI*.55);f.scale(1,.9,1.08),f.translate(0,.07,.01);let m=new ii(.11,8,6);m.scale(.92,1.12,1),m.translate(0,.02,-.01),l([{geo:Wi(je(0,-.12,0),je(0,-.02,0),.06),color:i},{geo:m,color:i},{geo:f,color:e.helm},{geo:Zt(.24,.025,.26,0,.07,.01),color:e.helm},{geo:Zt(.16,.035,.02,0,.11,-.15),color:1776928}],d);let x=new xe;x.position.set(0,.47,0),u.add(x);let g=je(.19,0,.02),p=je(.22,-.2,-.08),_=je(.09,-.09,-.24),v=je(-.19,0,.02),y=je(-.17,-.17,-.28),E=je(.05,-.06,-.5);l([{geo:Wi(g,p,.055),color:e.uni},{geo:Wi(p,_,.05),color:e.uni},{geo:Wi(v,y,.055),color:e.uni},{geo:Wi(y,E,.05),color:e.uni},{geo:new ii(.045,6,4).translate(_.x,_.y,_.z),color:o},{geo:new ii(.045,6,4).translate(E.x,E.y,E.z),color:o}],x);let S=new xe;S.position.set(.09,-.05,0),x.add(S),l(t==="gunner"?[{geo:Zt(.075,.1,.42,0,0,-.32),color:s},{geo:Zt(.05,.06,.26,0,0,-.62),color:3816758},{geo:Zt(.03,.03,.36,0,.01,-.9),color:s},{geo:Zt(.13,.15,.15,0,-.12,-.36),color:5067576},{geo:Zt(.012,.18,.02,.05,-.1,-.85,.3),color:s},{geo:Zt(.012,.18,.02,-.05,-.1,-.85,.3),color:s},{geo:Zt(.045,.1,.22,0,-.02,-.06),color:3816758}]:t==="marksman"?[{geo:Zt(.05,.075,.4,0,0,-.32),color:8022860},{geo:Zt(.045,.05,.3,0,0,-.66),color:8022860},{geo:Zt(.02,.02,.36,0,.01,-.96),color:s},{geo:Zt(.05,.055,.28,0,.09,-.34),color:1381653},{geo:Zt(.03,.08,.08,0,-.07,-.36),color:s},{geo:Zt(.045,.1,.24,0,-.03,-.06),color:8022860}]:[{geo:Zt(.05,.08,.36,0,0,-.32),color:s},{geo:Zt(.045,.055,.26,0,.005,-.6),color:3816758},{geo:Zt(.02,.02,.2,0,.01,-.82),color:s},{geo:Zt(.035,.12,.06,0,-.1,-.36,.25),color:s},{geo:Zt(.03,.09,.04,0,-.07,-.2,-.3),color:s},{geo:Zt(.04,.08,.2,0,-.02,-.06),color:3816758},{geo:Zt(.035,.04,.08,0,.065,-.34),color:1381653}],S),c.userData.muzzle=new Be,c.userData.muzzle.position.set(0,.01,-.93),S.add(c.userData.muzzle);let R=[];for(let C of[1,-1]){let b=new xe;b.position.set(C*.1,-.02,0),h.add(b),l([{geo:Wi(je(0,0,0),je(0,-.44,0),.085),color:e.uni2},{geo:Zt(.1,.12,.05,C*.07,-.22,0,0),color:e.gear}],b);let M=new xe;M.position.y=-.44,b.add(M),l([{geo:Wi(je(0,0,0),je(0,-.4,0),.07),color:e.uni2},{geo:Zt(.11,.1,.06,0,-.02,-.07),color:e.gear},{geo:Zt(.12,.1,.27,0,-.45,-.04),color:n}],M),R.push({leg:b,shin:M})}return c.userData.parts={hips:h,torso:u,head:d,aim:x,legs:R},c.userData.fall=Math.random()<.5?"back":Math.random()<.5?"left":"right",c}function ks(r,t,e,i,n,s=0,o=1,a=0){let l=r.userData.parts,c=Math.sin(t)*(.45+e*.35)*Math.min(1,e*1.5);if(l.legs[0].leg.rotation.x=c-i*1.15,l.legs[1].leg.rotation.x=-c-i*.35,l.legs[0].shin.rotation.x=Math.max(0,-Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+i*1.55,l.legs[1].shin.rotation.x=Math.max(0,Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+i*1.25,l.hips.position.y=.95-i*.36+Math.abs(Math.cos(t))*.035*e,l.hips.rotation.y=Math.sin(t)*.08*e,l.torso.rotation.x=-i*.28-e*.12,l.torso.rotation.y=-Math.sin(t)*.1*e,l.aim.rotation.x=n*o+(1-o)*-.55+i*.28+e*.12,l.head.rotation.x=n*.5+i*.2,s>0){let h=Math.min(1,s),u=h*h*(3-2*h),d=r.userData.fall;r.rotation.x=d==="back"?-u*1.5:-u*.2,r.rotation.z=d==="left"?u*1.45:d==="right"?-u*1.45:0,l.hips.position.y=.95-u*.8,l.aim.rotation.x=-u*.9,l.legs[0].shin.rotation.x=u*.6}else if(r.rotation.x=0,r.rotation.z=0,a>.01){let h=a;r.rotation.order="YXZ",r.rotation.x=-h*1.5,l.aim.rotation.x+=h*(1.28-l.aim.rotation.x+n),l.head.rotation.x+=h*1.05,l.torso.rotation.x+=h*.22,l.hips.position.y-=h*.05;let u=Math.sin(t*1.6)*.35*Math.min(1,e*6)*h;l.legs[0].leg.rotation.x=u*.4,l.legs[1].leg.rotation.x=-u*.4,l.legs[0].leg.rotation.z=h*.22,l.legs[1].leg.rotation.z=-h*.22}else l.legs[0].leg.rotation.z=l.legs[1].leg.rotation.z=0}function zu(){let r=new xe,t=new de({vertexColors:!0,emissive:2763824}),e=(x,g=r)=>{let p=new Gt(Gi(x),t);return g.add(p),p},i=5790818,n=6975070,s=3422012;e([{geo:Zt(.05,.07,.3,0,0,-.02),color:i},{geo:Zt(.046,.05,.2,0,-.05,.02),color:i},{geo:Zt(.028,.012,.42,0,.041,-.08),color:s},{geo:Zt(.056,.06,.3,0,.002,-.31),color:n},{geo:Zt(.06,.012,.28,0,-.03,-.31),color:s},{geo:Zt(.022,.022,.2,0,.004,-.55),color:s},{geo:Zt(.032,.032,.06,0,.004,-.66),color:s},{geo:Zt(.032,.085,.045,0,-.1,.07,-.35),color:s},{geo:Zt(.034,.025,.07,0,-.07,-0),color:s},{geo:Zt(.03,.05,.16,0,-.01,.21),color:n},{geo:Zt(.042,.09,.08,0,-.02,.3),color:n},{geo:Zt(.012,.02,.05,.03,.02,.06),color:s}]);let o=new xe;o.position.set(0,-.06,-.09),r.add(o),e([{geo:Zt(.03,.1,.06,0,-.04,0,.12),color:s},{geo:Zt(.031,.04,.062,0,-.1,.012,.25),color:s}],o);let a=new xe;a.position.set(0,.075,-.04),r.add(a);let l=new Ke(.024,.024,.05,16,1,!0);l.rotateX(Math.PI/2);let c=new Gt(l,new de({color:1842464,side:Ne}));a.add(c);let h=new Gt(new De(.03,.022,.05),new de({color:1842464}));h.position.y=-.028,a.add(h);let u=new Gt(new Wn(.022,16),new Ge({color:8368383,transparent:!0,opacity:.08,depthWrite:!1}));u.position.z=-.02,a.add(u);let d=new Gt(new Wn(.0016,10),new Ge({color:16722464,depthTest:!1}));d.position.z=-.024,d.renderOrder=5,a.add(d);let f=3814702,m=5595199;return e([{geo:Wi(je(.09,-.16,.36),je(.02,-.11,.1),.04),color:m},{geo:new ii(.036,8,6).scale(1,.9,1.3).translate(.005,-.095,.07),color:f},{geo:Wi(je(-.13,-.2,.05),je(-.02,-.05,-.3),.042),color:m},{geo:new ii(.038,8,6).scale(1.1,.9,1.4).translate(-.012,-.04,-.33),color:f}]),r.userData.muzzle=new Be,r.userData.muzzle.position.set(0,.004,-.7),r.add(r.userData.muzzle),r.userData.mag=o,r.userData.sight=a,r.userData.sightY=.075,r}function br(r,t,e,i,n){let s=[],o=new De(r,e,t);o.translate(0,e/2,0),s.push({geo:o,color:i});let a=new De(r+.4,.25,t+.4);a.translate(0,e+.12,0),s.push({geo:a,color:n});let l=(f,m,x,g)=>{let p=new De(x,.5,g);p.translate(f,e+.5,m),s.push({geo:p,color:i})};l(0,t/2,r,.2),l(0,-t/2,r,.2),l(r/2,0,.2,t),l(-r/2,0,.2,t);let c=2764339,h=Math.max(1,Math.round(e/3));for(let f=0;f<h;f++){let m=1.6+f*3;for(let x=-r/2+1.5;x<r/2-1;x+=2.6)for(let g of[1,-1]){let p=new De(1,1.1,.06);p.translate(x,m,g*(t/2+.01)),s.push({geo:p,color:c})}for(let x=-t/2+1.5;x<t/2-1;x+=2.6)for(let g of[1,-1]){let p=new De(.06,1.1,1);p.translate(g*(r/2+.01),m,x),s.push({geo:p,color:c})}}let u=new De(1.2,2.1,.08);u.translate(0,1.05,t/2+.02),s.push({geo:u,color:3877406});let d=new Gt(Gi(s),new de({vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var Qe=(r,t,e)=>r<t?t:r>e?e:r,Jt=(r,t)=>r+Math.random()*(t-r),Fs=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,Qt=(r=0,t=0,e=0)=>new I(r,t,e),cn=Qt(),Ko=Qt(),ln=Qt(),ue=r=>r&&!r.dead&&!r.downed;function jo(r,t,e){let i=t-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return r+Qe(i,-e,e)}var Ht=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),Fu=r=>!r.taken||!ue(r.taken),kc=r=>{let t=r.pos.clone();return t.up=r.mode.world.upper(r.pos),t},wr=r=>r.order&&r.order.type==="revive",In=4,Qo=class{constructor(t){this.M=t;let e=t.world,i=this.n=Math.floor(e.size/In),n=this.cost=new Float32Array(i*i).fill(2.6);this.half=e.half,this.rep=new Int32Array(i*i).fill(-2),this.grid=new Map,this.g=new Float32Array(i*i),this.from=new Int32Array(i*i),this.seen=new Uint32Array(i*i),this.run=0,this.see=new Uint8Array(i*i),this.seeRun=new Uint32Array(i*i),this.budget=0;for(let o of t.coverPts){let a=Math.floor(o.p.x/8)+","+Math.floor(o.p.z/8);(this.grid.get(a)||this.grid.set(a,[]).get(a)).push(o);let l=Math.floor((o.p.x+this.half)/In),c=Math.floor((o.p.z+this.half)/In);for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++){let d=l+u,f=c+h;if(d<0||f<0||d>=i||f>=i)continue;let m=1+.42*Math.max(Math.abs(u),Math.abs(h));m<n[f*i+d]&&(n[f*i+d]=m)}}let s=t.map.veg;if(s)for(let o=0;o<i;o++)for(let a=0;a<i;a++)s.g[Math.min(s.n-1,Math.floor(o*In/s.c))*s.n+Math.min(s.n-1,Math.floor(a*In/s.c))]&&(n[o*i+a]=Math.min(n[o*i+a],1.1))}idx(t){let e=this.n,i=n=>Qe(Math.floor((n+this.half)/In),0,e-1);return i(t.z)*e+i(t.x)}spot(t){if(this.rep[t]!==-2)return this.rep[t];let e=this.M.world,i=this.n,n=(t%i+.5)*In-this.half,s=((t/i|0)+.5)*In-this.half,o=-1,a=1e9;for(let l=-2;l<2;l++)for(let c=-2;c<2;c++){let h=e.cellAt(n+c+.5,s+l+.5),u=c*c+l*l;!e.nav[h]&&u<a&&(a=u,o=h)}return this.rep[t]=o}at(t){let e=this.M.world;return Qt(t%e.N+.5-e.half,0,(t/e.N|0)+.5-e.half)}coversNear(t,e){let i=[],n=Math.floor((t.x-e)/8),s=Math.floor((t.x+e)/8),o=Math.floor((t.z-e)/8),a=Math.floor((t.z+e)/8);for(let l=o;l<=a;l++)for(let c=n;c<=s;c++)for(let h of this.grid.get(c+","+l)||[])Ht(h.p,t)<e&&i.push(h);return i}route(t,e,i=[]){let n=this.n,s=this.M.world,o=++this.run,{g:a,from:l,seen:c,cost:h}=this,u=this.idx(t),d=this.idx(e),f=d%n,m=d/n|0,x=[],g=Qt(),p=M=>Math.hypot(M%n-f,(M/n|0)-m)*1.25,_=(M,A)=>{let B=x.length;for(x.push([A,M]);B;){let P=B-1>>1;if(x[P][0]<=A)break;x[B]=x[P],B=P}x[B]=[A,M]},v=()=>{let M=x[0],A=x.pop(),B=x.length;if(B){let P=0;for(;;){let O=2*P+1;if(O>=B||(O+1<B&&x[O+1][0]<x[O][0]&&O++,x[O][0]>=A[0]))break;x[P]=x[O],P=O}x[P]=A}return M[1]},y=M=>{if(!i.length)return 0;if(this.seeRun[M]===o)return this.see[M];this.seeRun[M]=o;let A=this.spot(M),B=0;if(A>=0){let P=this.at(A);g.set(P.x,s.height(P.x,P.z)+1.1,P.z);for(let O of i)if(this.M.los(O,g)){B=1;break}}return this.see[M]=B};a[u]=0,l[u]=-1,c[u]=o,_(u,p(u));let E=u,S=p(u),R=0;for(;x.length&&R++<1500;){let M=v();if(M===d){E=M;break}let A=p(M);A<S&&(S=A,E=M);let B=M%n,P=M/n|0,O=this.spot(M),Z=O>=0?this.at(O):t;for(let q=-1;q<=1;q++)for(let K=-1;K<=1;K++){if(!K&&!q)continue;let Q=B+K,yt=P+q;if(Q<1||yt<1||Q>=n-1||yt>=n-1)continue;let bt=yt*n+Q,Ut=this.spot(bt);if(Ut<0)continue;let Kt=a[M]+(K&&q?1.414:1)*(h[bt]+y(bt)*3);if(c[bt]===o&&a[bt]<=Kt+.01)continue;let ne=this.at(Ut);s.clear(Z.x,Z.z,ne.x,ne.z)&&(c[bt]=o,a[bt]=Kt,l[bt]=M,_(bt,Kt+p(bt)))}}let C=[];for(let M=E;M>=0;M=l[M]){let A=this.spot(M);A>=0&&C.push(this.at(A))}C.reverse(),E===d&&C.push(Qt(e.x,0,e.z)),C.length||C.push(Qt(t.x,0,t.z)),C.length<2&&C.push(Qt(e.x,0,e.z));let b=0;C[0].d=0;for(let M=1;M<C.length;M++)b+=Ht(C[M],C[M-1]),C[M].d=b;return C.len=b,C}peek(t,e){let i=this.M.world,n=t.p.y;if(this.M.los(cn.set(t.p.x,n+1.5,t.p.z),e))return{up:!0};let s=e.x-t.p.x,o=e.z-t.p.z,a=Math.hypot(s,o)||1,l=Math.random()<.5?1:-1;for(let c of[l,-l])for(let h of[.9,1.5,2.1]){let u=t.p.x-o/a*c*h,d=t.p.z+s/a*c*h;if(i.nav[i.cellAt(u,d)]||!i.clear(t.p.x,t.p.z,u,d))break;if(this.M.los(cn.set(u,n+1.35,d),e))return{x:u,z:d}}return null}pick(t,e,i,n,s=1e9,o=9){let a=[],l=this.M,c=t.squad,h=c&&!c.auto&&c.order==="follow"?{h:l.world.houseAt(l.player.pos)}:null;for(let m of this.coversNear(e,i)){if(!Fu(m)&&m.taken!==t)continue;let x=0;for(let g of n)Ht(m.p,g.eye)<o&&(x=1e3);m.p.up&&h&&m.p.up!==h.h||x||n[0]&&Ht(m.p,n[0].eye)>s||a.push([t.gap(m.p)+Ht(m.p,e)*.5,m])}a.sort((m,x)=>m[0]-x[0]);let u=null,d=1e9,f=0;for(let[m,x]of a.slice(0,14)){let g=m,p=null;ln.set(x.p.x,x.p.y+.8,x.p.z);let _=!1;for(let v=0;v<n.length;v++)if(l.los(n[v].eye,ln)){if(!v){_=!0;break}g+=9}if(!_&&(n[0]&&(p=this.peek(x,n[0].eye),p||(g+=22)),g<d&&(d=g,u={c:x,pk:p}),p&&++f>=3))break}return u}},Sr=class{constructor(t,e,i,n=e===1){this.mode=t,this.team=e,this.name=i,this.auto=n,this.members=[],this.contacts=new Map,this.order=n?"assault":"follow",this.anchor=Qt(),this.thinkT=Math.random()*.5,this.threat=null,this.replanT=0,this.support=n&&Math.random()<.25,this.obj=null,this.objT=0,this.path=null,this.prog=0,this.turn="A",this.turnT=0,this.manT=Jt(2,4),this.backT=0,this.alarm=0,this.start=0,this.house=null,this.garT=0,this.breach=null,this.mor=1,this.nAlive=0,this.rout=0,this.routed=!1,this.hunt=!1,this.huntT=0,this.smokeT=Jt(5,15),this.smokes=2,this.helpT=Jt(6,12),this.helper=null,this.fixT=0}add(t){t.squad=this,t.ft=this.members.length%2===0?"A":"B",this.members.push(t),this.start=Math.max(this.start,this.members.length)}alive(){return this.members.filter(ue)}centroid(t){let e=this.alive();if(t.set(0,0,0),!e.length)return t;for(let i of e)t.add(i.pos);return t.divideScalar(e.length)}report(t,e){let i=this.mode.time,n=this.contacts.get(t);n||(n={unit:t,pos:t.pos.clone(),t:i,first:i,eye:Qt()},this.contacts.set(t,n),this.auto||this.mode.callContact(e,t)),n.pos.copy(t.pos),t.eye(n.eye||(n.eye=Qt())),n.t=n.los=i,this.alarm=i}give(t,e,i=!1){t.cover&&t.cover!==e.c&&(t.cover.taken=null),t.cover=e.c,e.c.taken=t,t.order={type:"cover",point:e.c.p,cover:e.c,pk:e.pk,dash:i},t.hide=Jt(.2,.9),t.show=0}think(t){let e=this.mode,i=e.tac,n=e.time,s=this.alive();for(let[d,f]of this.contacts)f.eye||(f.eye=Qt(f.pos.x,f.pos.y+1.4,f.pos.z)),(!ue(d)||n-f.t>35)&&this.contacts.delete(d);if(!s.length)return;let o=this.centroid(Qt()),a=[...this.contacts.values()].map(d=>[Ht(d.pos,o)+(n-d.t)*5,d]).sort((d,f)=>d[0]-f[0]).map(d=>d[1]);this.threat=a[0]||null,this.smokeT-=t,this.medics(s),this.morale(t,s,a),this.breach&&this.clearHouse(t,a);let l=s.filter(d=>!wr(d)&&!(this.breach&&this.breach.team.includes(d)));if(!l.length)return;if(this.rout>0){this.runAway(t,l,a,o);return}let c=e.cq&&this.auto&&this.obj&&Ht(o,this.obj)>45?110:1e9,h=l.reduce((d,f)=>d+f.supp,0)/l.length>.3,u=a.filter(d=>(h||Ht(d.pos,o)<c)&&n-(d.los||-99)<13||n-d.t<13&&(h||Ht(d.pos,o)<55));u.length?this.fight(t,l,u.slice(0,3),o):this.travel(t,l,o)}morale(t,e,i){let n=this.mode,s=e.length;s<this.nAlive&&(this.mor-=.85*(this.nAlive-s)/Math.max(3,this.start)),this.nAlive=s;let o=e.reduce((a,l)=>a+l.supp,0)/s;this.mor=Qe(this.mor+t*(n.time-this.alarm>12?.015:.003)-(o>.4?t*.02:0),0,1),this.auto&&!this.routed&&!this.rout&&this.mor<.45&&i.length&&n.foesOf(this.team===0?1:0).length>4&&(this.rout=Jt(22,32),this.routed=!0,this.house=this.breach=this.path=null,this.away=null,this.fixT=0,this.team===1&&n.friends.alive()[0]&&Ht(e[0].pos,n.player.pos)<150&&n.callout(n.friends.alive()[0],"They're pulling back!"))}runAway(t,e,i,n){let s=this.mode,o=s.tac;if(this.rout-=t,!this.away){let a=i[0]?i[0].pos:s.c,l=Ht(n,a)||1;this.away=s.world.place(Qt(n.x+(n.x-a.x)/l*50,0,n.z+(n.z-a.z)/l*50));for(let c of e){let h=o.pick(c,this.away,22,i.slice(0,2));h?this.give(c,h,!0):c.order={type:"march",point:this.ring(this.away,e.indexOf(c),5),hurry:!0}}}for(let a of e)if(!a.order){let l=o.pick(a,this.away,22,this.guess(40));l?this.give(a,l,!0):a.order={type:"kneel",point:this.ring(this.away,e.indexOf(a),5)}}this.rout<=0&&(this.rout=0,this.mor=Math.max(this.mor,.65),this.obj=null,this.objT=0)}screen(t,e,i,n){let s=this.mode;if(this.smokeT>0||this.smokes<=0||s.smokes.length+s.nades.filter(h=>h.smoke).length>=4)return!1;let o=Ht(e,i)||1,a=Qt(e.x+(i.x-e.x)/o*n,0,e.z+(i.z-e.z)/o*n);if(s.world.houseAt(a,1))return!1;let l=null,c=30;for(let h of t){let u=Ht(h.pos,a);u<c&&u>4&&!s.world.houseAt(h.pos)&&h.supp<.8&&(c=u,l=h)}return l?(s.throwSmoke(l,a),this.smokes--,this.smokeT=Jt(28,40),this.team===0&&s.callout(l,"Popping smoke!"),!0):!1}hear(t,e){let i=this.mode.time,n=this.contacts.get(t);if(n&&i-n.t<2)return;let s=e*.18,o=Qt(t.pos.x+Jt(-s,s),t.pos.y,t.pos.z+Jt(-s,s));n?(n.pos.copy(o),n.eye.set(o.x,o.y+1.4,o.z),n.t=i):this.contacts.set(t,{unit:t,pos:o,t:i,first:i,eye:Qt(o.x,o.y+1.4,o.z)}),this.alarm=Math.max(this.alarm,i-10)}askHelp(t,e,i){let n=this.mode,s=null,o=170;for(let u of n.squads){if(u===this||u.team!==this.team||!u.auto||u.rout>0||u.breach||u.flankT>n.time||u.alive().length<2||n.time-(u.lastFight||-99)<8)continue;let d=Ht(u.centroid(Ko),t.pos);d<o&&(o=d,s=u)}if(!s)return;let a=s.centroid(Qt()),l=(t.pos.x-e.x)/i,c=(t.pos.z-e.z)/i,h=(a.x-t.pos.x)*-c+(a.z-t.pos.z)*l>0?1:-1;s.obj=n.world.place(Qt(t.pos.x-c*h*45+l*6,0,t.pos.z+l*h*45+c*6)),s.path=null,s.held=!1,s.house=null,s.objT=60,s.flankT=n.time+60,s.strike=t.pos.clone(),this.helper=s,this.fixT=n.time+32,this.team===0&&n.friends.alive()[0]&&n.callout(n.friends.alive()[0],`${s.name} is going round their ${h>0?"left":"right"}!`)}medics(t){let e=this.mode,i=this.members.filter(n=>n.downed&&!n.dead);!this.auto&&e.player.downed&&!e.player.dead&&i.push(e.player);for(let n of i){if(n.medic&&ue(n.medic)&&wr(n.medic))continue;let s=null,o=70;for(let a of t){if(wr(a))continue;let l=a.gap(n.pos)+a.supp*25-(a.role==="medic"?40:0)+(a.role==="gunner"?10:0);l<o&&(o=l,s=a)}s&&(this.threat&&!e.world.houseAt(n.pos)&&e.los(this.threat.eye,ln.set(n.pos.x,n.pos.y+.7,n.pos.z))&&this.screen(t,n.pos,this.threat.eye,Math.min(6,Ht(n.pos,this.threat.eye)*.4)),n.medic=s,s.order={type:"revive",target:n},this.team===0&&e.callout(s,n===e.player?"Hang on, I'm coming to you!":`Man down! I've got ${n.name}.`))}}window(t,e,i){let n=this.mode,s=i[0].eye,o=s.x-e.mid.x,a=s.z-e.mid.z,l=Math.hypot(o,a)||1,c=null,h=1e9,u=this.alive().filter(f=>f.cover&&f.cover.p.up===e).length,d=this.alive().filter(f=>f.cover&&f.cover.house===e&&!f.cover.p.up).length;for(let f of e.win){if(!Fu(f)&&f.taken!==t)continue;let m=(f.nx*o+f.nz*a)/l,x=-9*m+t.gap(f.p)*.25+(f===t.cover?-3:0)+(f.p.up?u-d-1:d-u)*2,g=null;x>=h||(m>0&&(n.los(cn.set(f.p.x,f.p.y+1.5,f.p.z),s)?g={up:!0}:x+=5),x<h&&(h=x,c={c:f,pk:g}))}return c}garrison(t,e){let i=this.house;for(let n of t){let s=n.order,o=s&&s.type==="cover"&&s.cover;if(n.chk=(n.chk||0)-.5,o&&o.house===i&&(s.pk||n.chk>0)){n.chk<=0&&(n.chk=Jt(2,3.5),this.mode.los(cn.set(o.p.x,o.p.y+1.5,o.p.z),e[0].eye)||(s.pk=null));continue}n.chk=Jt(3,5);let a=this.window(n,i,e);if(a){if(a.c===n.cover&&o){s.pk=a.pk;continue}this.give(n,a,this.mode.time-this.alarm<20)}else(!s||s.type!=="kneel")&&(n.order={type:"kneel",point:this.mode.world.place(Qt(i.mid.x,0,i.mid.z))})}}startBreach(t,e,i){let n=this.mode,s=e.slice().sort((h,u)=>Ht(h.pos,t.mid)-Ht(u.pos,t.mid)),o=s.slice(0,e.length>4?3:2),a=null,l=1e9;for(let h of t.doors){let u=Ht(o[0].pos,h.at);ln.set(h.side[0].x,t.y+1,h.side[0].z);for(let d of i)n.los(d.eye,ln)&&(u+=12);u<l&&(l=u,a=h)}this.breach={H:t,door:a,team:o,ph:0,t:0,fl:0};let c=o.map((h,u)=>({type:"stack",point:Qt(a.side[u].x,0,a.side[u].z),dash:!0}));o.forEach((h,u)=>{h.cover&&(h.cover.taken=null,h.cover=null),h.order=c[u]}),this.team===0&&n.callout(o[0],"They're in that house. Stack up on the door!")}clearHouse(t,e){let i=this.breach,n=this.mode,s=i.H;i.t+=t,i.team=i.team.filter(d=>ue(d)&&d.squad===this&&!wr(d));let o=i.team,a=()=>{for(let d of o)d.order=null;this.breach=null,this.manT=Jt(2,4)};if(!o.length){a();return}let l=n.units.concat([n.player]).some(d=>ue(d)&&d.team===this.team&&n.world.houseAt(d.pos)===s),c=d=>{i.ph=d,i.t=0},h=(d,f,m)=>{let g=Qt(d.x,s.y+1.35,d.z),p=Qt((f.x-d.x)/.75,(m?3.4:-.6)/.75+9.8*.75/2,(f.z-d.z)/.75);n.throwNade(g,p,o[0],p,m?1.7:2),this.team===0&&n.callout(o[0],"Frag in!")},u=d=>o.forEach((f,m)=>{let x=s.rooms[d];f.sw=m,f.swN=0,f.order={type:"clear",point:x[m%x.length]},f.chk=5});if(i.ph===0){let d=o.filter(f=>f.gap(f.order.point)<1).length;d===o.length||d&&i.t>7?(l||h(i.door.at,s.mid),c(l?2:1),l&&u(0)):i.t>13&&a()}else if(i.ph===1)i.t>2.4&&(c(2),u(0),this.team===0&&n.callout(o[o.length-1],"Go, go, go!"));else if(i.ph===2){let d=!0,f=s.rooms[i.fl],m=Math.min(3,Math.ceil(f.length/o.length)+1);for(let x of o)(!x.order||x.order.type!=="clear")&&(x.order={type:"clear",point:f[(x.sw+x.swN)%f.length]}),x.chk-=t,!(x.seen>0&&x.target&&ue(x.target)&&n.world.houseAt(x.target.pos)===s)&&(x.gap(x.order.point)<1||x.chk<=0)&&x.swN<m&&(x.swN++,x.chk=5,x.swN<m&&(x.order={type:"clear",point:f[(x.sw+x.swN)%f.length]})),x.swN<m&&(d=!1);if(d||i.t>22)if(i.fl===0&&s.fl>1)i.fl=1,c(3),o.forEach((x,g)=>{x.order={type:"stack",point:Qt(s.foot[0].x,0,s.foot[0].z)}});else{for(let[x,g]of this.contacts)n.world.houseAt(g.pos)===s&&n.time-g.t>3&&this.contacts.delete(x);this.house=s,this.garT=Jt(25,50),this.team===0&&n.callout(o[0],[...this.contacts.values()].some(x=>n.world.houseAt(x.pos)===s)?"Still hostiles in here!":"House clear!"),a()}}else if(i.ph===3){let d=e.some(x=>n.world.upper(x.pos)===s),f=s.foot[1];(o.some(x=>x.gap(s.foot[0])<1.3)||i.t>6)&&(d&&!n.units.concat([n.player]).some(x=>ue(x)&&x.team===this.team&&n.world.upper(x.pos)===s)?(h(f,{x:s.exit.x+(s.exit.x-f.x)*.25,z:s.exit.z+(s.exit.z-f.z)*.25},!0),c(4)):(c(2),u(1)))}else i.t>2.1&&(c(2),u(1))}travel(t,e,i){let n=this.mode,s=n.tac,o=n.time,a=o-this.alarm<25;if(!this.auto&&this.order==="follow")return this.escort(e,a);if(this.objT-=t,this.auto?this.threat&&!this.support&&!(n.cq&&(!this.pt||Ht(this.threat.pos,this.pt.pos)>this.pt.r+25))&&(!this.obj||Ht(this.obj,this.threat.pos)>30)&&o-this.threat.t<25?(this.obj=this.mode.world.place(this.threat.pos.clone()),this.path=null,this.held=!1,this.objT=40,this.house=null,this.hunt=!0,this.huntT=0):(!this.obj||this.objT<=0)&&this.choose(i):(!this.obj||Ht(this.obj,this.anchor)>2)&&(this.obj=this.anchor.clone(),this.path=null),n.cq&&this.pt&&this.auto&&!this.took&&this.pt.owner===this.team&&Math.abs(this.pt.p)>=1&&Ht(i,this.obj)<30&&(this.took=!0,this.objT=Math.random()<.3?Jt(40,70):Jt(4,12)),this.path&&this.prog>=this.path.len-1&&Ht(i,this.obj)>=24&&Ht(i,this.path[this.path.length-1])<16&&(this.path=null),Ht(i,this.obj)<14||this.path&&this.prog>=this.path.len-1&&Ht(i,this.obj)<24){if(this.house){this.garrison(e,this.guess(40)),this.auto&&!this.held&&(this.held=!0,n.cq||(this.objT=this.support?Jt(60,90):Jt(30,50)));return}if(this.strike){this.obj=n.world.place(this.strike),this.strike=null,this.path=null,this.hunt=!0,this.huntT=0,this.objT=40;return}if(this.auto&&this.hunt){if(this.huntT+=t,this.huntT<18){let d=n.world.houses.find(f=>Ht(f.mid,this.obj)<16);e.forEach((f,m)=>{if(f.order&&f.order.type==="clear"&&f.gap(f.order.point)>1.2&&f.order.till>o)return;let x;if(d&&m%2===0){let g=d.rooms[Math.floor(Math.random()*d.rooms.length)],p=g[Math.floor(Math.random()*g.length)];x=Qt(p.x,0,p.z),x.up=p.up}else{let g=Math.random()*6.283,p=Jt(6,22);x=n.world.place(Qt(this.obj.x+Math.cos(g)*p,0,this.obj.z+Math.sin(g)*p))}f.cover&&(f.cover.taken=null,f.cover=null),f.order={type:"clear",point:x,till:o+9}});return}this.hunt=!1,n.cq||(this.objT=Math.min(this.objT,6));for(let d of e)d.order=null}for(let d of e)if(!d.order||d.order.type!=="cover"&&d.order.type!=="kneel"||Ht(d.order.point,this.obj)>24){let f=s.pick(d,this.obj,n.cq?13:18,this.guess(12));f?this.give(d,f):d.order={type:"kneel",point:this.ring(this.obj,e.indexOf(d),5)}}this.auto&&!this.held&&(this.held=!0,n.cq||(this.objT=this.support?Jt(40,70):Jt(8,16)));return}if(!this.path){if(s.budget<=0)return;s.budget--;let d=Ht(i,this.obj),f=d>110?n.world.place(Qt(i.x+(this.obj.x-i.x)*85/d,0,i.z+(this.obj.z-i.z)*85/d)):this.obj;this.path=s.route(i,f),this.prog=3,this.held=!1}let l=this.path,c=Math.max(...e.map(d=>d.order&&d.order.point?d.gap(d.order.point):0));if(!a){c<13&&(this.prog=Math.min(l.len,this.prog+(n.cq?5.5:3.7)*t)),e.forEach((d,f)=>{d.order={type:"march",point:this.along(l,this.prog-f*5.5,(f%2?1:-1)*2.2)}});return}this.turnT+=t;let h=e.filter(d=>d.ft===this.turn),u=h.every(d=>d.order&&d.order.point&&d.gap(d.order.point)<1.3);if(!h.length||u&&this.turnT>1.2||this.turnT>8){this.turn=this.turn==="A"?"B":"A",this.turnT=0;let d=e.filter(m=>m.ft===this.turn);this.prog=Math.min(l.len,this.prog+(d.length===e.length?10:12));let f=this.along(l,this.prog,0);d.forEach((m,x)=>{let g=s.pick(m,f,9,this.guess(30));g?this.give(m,g,!0):m.order={type:"kneel",point:this.along(l,this.prog-x*4,x%2?2.5:-2.5),dash:!0}})}for(let d of e)if(!d.order||d.order.type==="march"){let f=s.pick(d,d.pos,9,this.guess(30));f?this.give(d,f):d.order={type:"kneel",point:kc(d)}}}choose(t){let e=this.mode,i=e.tac,n=e.c;this.path=null,this.held=!1,this.objT=Jt(55,85);let s;if(e.cq){e.cq.assign(this,t);return}let o=e.foesOf(this.team),a=this.team===1&&(e.enemyLeft<=3||e.time-(e.waveStart||0)>150);if(a&&ue(e.player))s=e.player.pos,this.objT=25,this.support=!1;else if(!this.visited)s=Qt(n.x+Jt(-38,38),0,n.z+Jt(-38,38)+(this.team===1?-12:12)),this.visited=!0;else{let l=o.length?o[Math.floor(Math.random()*o.length)].pos:n,c=Ht(l,t)||1,h=this.support?Qe((c-65)/c,0,1):Qe((c-25)/c,.2,1);s=Qt(t.x+(l.x-t.x)*h+Jt(-22,22),0,t.z+(l.z-t.z)*h+Jt(-22,22))}if(this.obj=e.world.place(Qt(s.x,0,s.z)),this.house=null,!(a&&!this.support&&e.enemyLeft<=3)&&Math.random()<(this.support?.9:.5)){let l=null,c=this.support?60:45;for(let h of e.world.houses){let u=Ht(h.mid,this.obj)-(h.fl>1?8:0);u<c&&h.win.length>3&&!e.squads.some(d=>d!==this&&d.team===this.team&&d.house===h)&&(c=u,l=h)}l&&(this.house=l,this.garT=this.support?Jt(60,100):Jt(30,55),this.obj=e.world.place(Qt(l.mid.x,0,l.mid.z)))}}escort(t,e){let i=this.mode,n=i.tac,s=i.player,o=Math.hypot(s.vel.x,s.vel.z)>1.5;this.calm=o?0:(this.calm||0)+.5,this.anchor.copy(s.pos),this.path=this.obj=null;let a=[[-4,4],[4,5],[-7,9],[7,10],[0,12],[-3,15]],l=Math.sin(s.yaw),c=Math.cos(s.yaw);t.forEach((h,u)=>{let d=a[u%6],f=Qt(s.pos.x+d[0]*c+d[1]*l,0,s.pos.z-d[0]*l+d[1]*c),m=Ht(h.pos,s.pos);if(this.calm<1.5||m>26){h.order={type:"march",point:i.world.place(f),hurry:m>16};return}if(h.order&&(h.order.type==="cover"||h.order.type==="kneel")&&Ht(h.order.point,s.pos)<20)return;let x=n.pick(h,f,9,this.guess(40));x&&Ht(x.c.p,s.pos)>1.5?this.give(h,x):h.order={type:"kneel",point:i.world.place(f)}})}ring(t,e,i){let n=e*2.4;return this.mode.world.place(Qt(t.x+Math.cos(n)*i,0,t.z+Math.sin(n)*i))}along(t,e,i){e=Qe(e,0,t.len);let n=1;for(;n<t.length-1&&t[n].d<e;)n++;let s=t[n-1],o=t[n],a=o.d-s.d||1,l=Qe((e-s.d)/a,0,1),c=(o.x-s.x)/a,h=(o.z-s.z)/a,u=this.mode.world,d=s.x+(o.x-s.x)*l,f=s.z+(o.z-s.z)*l,m=Qt(d-h*i,0,f+c*i);return u.nav[u.cellAt(m.x,m.z)]||!u.clear(d,f,m.x,m.z)?Qt(d,0,f):m}guess(t){let e=this.threat;if(e)return[e];let i=this.mode,n=this.centroid(Ko),s=i.cq?i.cq.front(this.team,n):i.c,o=Math.hypot(s.x-n.x,s.z-n.z),a=this.team===0?-1:1,l=o>30?(s.x-n.x)/o:0,c=o>30?(s.z-n.z)/o:a,h=n.x+l*(t+30),u=n.z+c*(t+30);return[{eye:Qt(h,i.terrain.height(h,u)+1.5,u)}]}fight(t,e,i,n){let s=this.mode,o=s.tac,a=i[0],l=Ht(n,a.pos),c=s.player,h=this.auto?null:this.order==="follow"?c.pos:this.anchor;this.path=null,this.alarm=s.time,s.cq||(this.objT=Math.min(this.objT,20)),this.lastFight=s.time,this.strike=null,this.auto&&!this.support&&!(s.cq&&(!this.pt||Ht(a.pos,this.pt.pos)>this.pt.r+20))&&(this.obj=a.pos.clone(),this.hunt=!0,this.huntT=0,s.cq||(this.objT=50));let u=P=>P.order&&P.order.type==="cover",d=s.world,f=d.houseAt(a.pos);if(f&&!this.breach&&f.doors.length&&(this.brT=(this.brT||0)-t)<=0&&e.length>1&&Ht(n,f.mid)<45&&(this.auto?!this.support&&!(this.house&&d.houseAt(n)===this.house):this.order==="move"&&this.house===f)&&e.reduce((P,O)=>P+O.supp,0)/e.length<.7&&(this.brT=Jt(18,28),this.startBreach(f,e,i),e=e.filter(P=>!this.breach.team.includes(P)),!e.length))return;if(this.auto&&!this.house&&!this.breach&&!f&&(this.hsT=(this.hsT||0)-t)<=0&&(this.hsT=25,Math.random()<(this.support?.9:.45))){let P=null,O=26;for(let Z of d.houses){let q=Ht(Z.mid,n);q<O&&Z.win.length>3&&Ht(Z.mid,a.pos)>22&&!s.squads.some(K=>K.house===Z)&&(O=q,P=Z)}P&&(this.house=P,this.garT=this.support?Jt(50,80):Jt(20,40))}if(this.house&&!this.breach&&f!==this.house&&Ht(n,this.house.mid)<30){if(this.garT-=t,s.cq&&this.auto&&this.pt&&Ht(this.house.mid,this.pt.pos)>this.pt.r&&(this.garT-=t*2),!this.auto||this.garT>0){this.garrison(e,i);for(let P of e)P.coverFire=!1;return}this.house=null,this.manT=0}for(let P of e){P.chk=(P.chk||0)-t;let O=P.order,Z=h?this.order==="follow"?24:18:0,q=!u(P);if(!q&&P.chk<=0&&(P.chk=Jt(1.6,2.6),ln.set(O.cover.p.x,O.cover.p.y+.8,O.cover.p.z),s.los(a.eye,ln)?q=!0:!O.pk&&P.gap(O.point)<1.5?(O.pk=o.peek(O.cover,a.eye),!O.pk&&!this.support&&(q=!0,P.nudge=!0)):O.pk&&!O.pk.up&&!s.los(ln.set(O.pk.x,O.cover.p.y+1.35,O.pk.z),a.eye)&&(O.pk=o.peek(O.cover,a.eye)),Z&&Ht(O.point,h)>Z+5&&(q=!0)),!q||P.order&&P.order.type==="prone"&&P.chk>0)continue;let K=Z&&Ht(P.pos,h)>Z?h:P.pos,Q=Ht(P.pos,a.pos);P.nudge&&!Z&&Q>25&&(K=Qt(P.pos.x+(a.pos.x-P.pos.x)/Q*11,0,P.pos.z+(a.pos.z-P.pos.z)/Q*11)),P.nudge=!1;let yt=o.pick(P,K,Z&&K===h?14:17,i);yt?this.give(P,yt,!0):P.order={type:"prone",point:Z&&K===h?this.ring(h,e.indexOf(P),6):kc(P)},P.chk=Jt(1.6,2.6)}this.backT-=t;let m=e.length;if(this.auto&&!this.routed&&this.mor<.6&&m<=this.start/2&&i.length>=m+1&&this.backT<=0&&s.enemyLeft>3){this.backT=60,this.house=null;let P=22/(l||1),O=s.world.place(Qt(n.x-(a.pos.x-n.x)*P,0,n.z-(a.pos.z-n.z)*P)),Z=!1;for(let q of e){let K=o.pick(q,O,13,i);K&&(this.give(q,K,!0),Z=!0)}if(Z){this.manT=Jt(12,18),this.team===0&&s.callout(e[0],"Falling back!");return}}let x=e.filter(P=>P.order.dash&&P.gap(P.order.point)>1.5);for(let P of e)P.coverFire=x.length>0&&!x.includes(P);this.manT-=t,this.auto&&(this.helpT-=t)<=0&&l<130&&l>25&&(this.helpT=Jt(35,50),this.askHelp(a,n,l));let g=this.fixT>s.time&&this.helper&&this.helper.alive().length>1&&this.helper.strike;if(g)for(let P of e)P.coverFire=!0;let p=s.time-(s.lastHit||0)>16,_=g?!1:this.auto?!this.support||p||l>80||s.enemyLeft<=3:this.order==="move"&&Ht(n,this.anchor)>9,v=s.cq&&this.auto&&this.pt&&Ht(n,this.pt.pos)<this.pt.r,y=s.cq&&this.auto&&this.obj&&this.pt&&!v;if(v&&!f&&Ht(a.pos,this.pt.pos)>this.pt.r+25||this.manT>0||!(_||y&&!g)||x.length||o.budget<=0)return;if(e.reduce((P,O)=>P+O.supp,0)/m>(p?.8:.6)){this.manT=1;return}let S=e.filter(P=>P.role!=="gunner"&&P.role!=="marksman"),R=(S.length>1&&l<110?S:e).filter(P=>P.ft===this.turn),C=R.length?R:S.length&&l<110?S:e,b=Qt();for(let P of C)b.add(P.pos);b.divideScalar(C.length),o.budget--;let M=a.pos;if(!this.auto)M=this.anchor;else if(y&&!f&&(this.turn==="A"||Ht(n,this.obj)>60)&&Ht(n,this.obj)>12)M=this.obj;else if(this.turn==="B"&&l>30&&m>=3&&!f){this.side||(this.side=Math.random()<.5?1:-1,this.team===0&&s.callout(C[0],`Going ${this.side>0?"right":"left"}, cover me!`));let P=(a.pos.x-n.x)/l,O=(a.pos.z-n.z)/l,Z=Qe(l*.6,22,45);M=s.world.place(Qt(a.pos.x-O*this.side*Z-P*8,0,a.pos.z+P*this.side*Z-O*8)),Ht(b,M)<12&&(M=a.pos)}{let P=Ht(b,M);P>65&&(M=s.world.place(Qt(b.x+(M.x-b.x)*60/P,0,b.z+(M.z-b.z)*60/P)))}let A=o.route(b,M,i.map(P=>P.eye)),B=0;for(let P of p||f||y?[24,16,11]:[17,11,24]){let O=this.along(A,Math.min(A.len,P),0);for(let Z of C){if(Z.order.dash&&Z.gap(Z.order.point)>1.5)continue;let q=o.pick(Z,O,9,i,1e9,7);q&&q.c!==Z.cover&&Ht(q.c.p,M)<Ht(Z.pos,M)-3&&(this.give(Z,q,!0),B++)}if(B)break}if(!B&&l>28&&s.time-(a.los||-99)<5&&this.screen(e,b,a.eye,Math.min(20,l*.45))){this.manT=3.6;return}!B&&(l>24||!this.auto)&&C.forEach((P,O)=>{P.supp>.7||(P.cover&&(P.cover.taken=null,P.cover=null),P.order={type:"prone",point:this.along(A,Math.min(A.len,Jt(10,14)),(O-(C.length-1)/2)*3.5),dash:!0},P.chk=Jt(4,6.5),B++)}),this.turn=this.turn==="A"?"B":"A",this.manT=B?p||f||y?Jt(1.2,2.5):Jt(2.2,4.2):1.5,B&&this.team===0&&Math.random()<.6&&s.callout(C[0],Math.random()<.5?"Moving, cover me!":"Moving up!")}};function ta(r,t,e){if(t.dead){t.deadT+=e,ks(t.mesh,0,0,0,0,t.deadT*2.5);return}if(t.downed){Fx(r,t,e);return}t.supp=Math.max(0,t.supp-e*.3);let i=t.squad,n=r.time,s=r.world;Ux(r,t,e),i&&(i.thinkT-=e/Math.max(1,i.alive().length))<=0&&(i.thinkT=.5,i.think(.5));let o=t.order||(t.order={type:"kneel",point:kc(t)}),a=i&&i.threat,l=a&&n-a.t<12,c=o.point||null,h=0,u=.55,d=0,f=!1,m=c?t.gap(c):0;if(o.type==="revive"){let E=o.target;if(!E.downed||E.dead)return t.order=null,t.reviving&&(t.reviving=null),ku(r,t,e,0);t.gap(E.pos)>1.1?(c=E.pos,h=5.4,u=1):(c=null,d=1,t.reviving=E,E.beingRevived=!0,E.reviveT=(E.reviveT||0)+e,t.yaw=jo(t.yaw,Math.atan2(t.pos.x-E.pos.x,t.pos.z-E.pos.z),e*5),E.reviveT>=(t.role==="medic"?2.2:4)&&(r.revive(E,t),t.order=null,t.reviving=null))}else{t.reviving&&(t.reviving.beingRevived=!1,t.reviving=null);let E=m>u;o.type==="march"?(h=o.hurry||m>12?5.6:m>4?r.cq?5.2:3.8:2.4,u=1.1):o.type==="prone"?(f=m<3,h=E?m>3?5.2:.9:0):o.type==="clear"?(h=m>9?5:3,u=.6):(h=o.dash||l?5.6:3.6,(!E||m<1.4&&o.type==="kneel")&&(h=0,d=1)),t.dirt=(t.dirt||0)-e,t.dirtCd=(t.dirtCd||0)-e,E&&m>6&&t.supp>.6&&t.dirtCd<=0&&(t.dirt=Jt(1.2,2.6),t.dirtCd=6),t.dirt>0&&(f=!0,h=0)}let x=o.type!=="cover",g=null;o.type==="cover"&&(t.gap(o.point)<.7||t.leaning&&t.gap(o.point)<3)?(l&&o.pk&&t.reloadT<=0?t.show>0?(t.show-=e,x=!0,o.pk.up?d=0:(g=o.pk,d=.35),(t.supp>.75||t.show<=0)&&(t.show=0,t.hide=Jt(.35,1.1)*(t.coverFire?.5:1)*(1+(1-i.mor)*1.4)+t.supp*1.5)):(t.hide-=e*(t.seen>0&&t.supp<.45?3:1),d=1,t.hide<=0&&(t.show=Jt(2,3.8)*(t.coverFire?1.6:1),t.burst=0,t.burstGap=Jt(0,.15)),t.mag<t.W.mag*.35&&t.reloadT<=0&&(t.reloadT=t.W.reload)):d=o.cover.house&&t.supp<.3&&t.reloadT<=0&&!t.ducks?0:1,g?(c=g,h=3,u=.3,t.leaning=!0):t.leaning&&(c=o.point,h=3.6,u=.4,t.gap(o.point)<.5&&(t.leaning=!1))):t.leaning=!1;let _=!1;for(let E of r.nades)if(!E.smoke&&E.t<2.6&&Ht(E.pos,t.pos)<7.5&&Math.abs(E.pos.y-t.pos.y)<2.6&&(Ht(E.pos,t.pos)<1.5||r.los(cn.copy(E.pos).setY(E.pos.y+.4),t.chest(ln)))){let S=Ht(E.pos,t.pos)||1;c=Ko.set(t.pos.x+(t.pos.x-E.pos.x)/S*5,0,t.pos.z+(t.pos.z-E.pos.z)/S*5),c.up=s.upper(t.pos),s.onStairs(t.pos)&&(c.up=null),_=!0,h=6,u=.3,d=0,f=!1,x=!1,t.team===0&&!t.yell&&(t.yell=!0,r.callout(t,"Grenade!"))}f&&!(o.type==="prone"||t.dirt>0)&&(f=!1);let v=!1;if(t.seen>0&&ue(t.target)&&c&&h>0&&!_&&!g&&!t.leaning&&o.type!=="revive"&&t.reloadT<=0){let E=t.pos.distanceTo(t.target.pos);E<16?(v=!0,h=o.type==="clear"?1.2:0,d=.4):i.rout>0&&E>30||(E<60&&m>3?(v=!0,h=Math.min(h,2.8)):m>4&&(t.haltCd=(t.haltCd||0)-e,t.haltCd<=0&&(t.halt=Jt(1.3,2.4),t.haltCd=t.halt+Jt(1.8,3)),(t.halt=(t.halt||0)-e)>0&&(v=!0,h=0,d=.5))),v&&(x=!0)}let y=0;if(t.vel.set(0,0,0),o.type==="revive"&&c&&(c.up=s.upper(c)),f&&s.onStairs(t.pos)&&(f=!1),c&&h>0){let E=c.x-t.pos.x,S=c.z-t.pos.z,R=Math.hypot(E,S);if(t.gap(c)>u){R=R||1,t.navT=(t.navT||0)-e;let C=!t.navGoal||Math.hypot(t.navGoal.x-c.x,t.navGoal.z-c.z)>1.5||t.navGoal.up!==(c.up||null);for((t.navT<=0||C&&t.navT<.9)&&s.budget>0&&(t.navT=1.2+Math.random()*.6,t.navGoal={x:c.x,z:c.z,up:c.up||null},t.route=s.walk(t.pos,c),t.route&&s.budget--);t.route&&t.route.length&&Ht(t.pos,t.route[0])<.45;)t.route.shift();let b=t.route&&t.route[0];b&&(E=b.x-t.pos.x,S=b.z-t.pos.z,R=Math.hypot(E,S)||1);let M=f?Math.min(h,.9):h*(t.prone>.4?.25:1),A=t.pos.x,B=t.pos.z,P=E/R,O=S/R;for(let Z of i.members)if(Z!==t&&ue(Z)){let q=t.pos.x-Z.pos.x,K=t.pos.z-Z.pos.z,Q=Math.hypot(q,K);Q<1.5&&Q>.01&&(P+=q/Q*(1.5-Q)*.7,O+=K/Q*(1.5-Q)*.7)}t.pos.x+=P*M*e,t.pos.z+=O*M*e,r.collide(t.pos),t.vel.set((t.pos.x-A)/e,0,(t.pos.z-B)/e),y=Math.hypot(t.vel.x,t.vel.z),y<M*.3?(t.stuckT+=e,t.stuckT>1.2&&(t.pos.x+=Jt(-.4,.4),t.pos.z+=Jt(-.4,.4),r.collide(t.pos),t.stuckT>2.5&&(t.stuckT=0,wr(t)||(t.order=null),t.route=null,t.navT=0))):t.stuckT=0,!g&&!v&&!(t.leaning&&l)&&(t.yaw=jo(t.yaw,Math.atan2(-E,-S),e*8))}}else t.stuckT=0;t.crouch+=((y>2.5?Math.min(d,.3):d)-t.crouch)*Qe(e*7,0,1),t.prone+=((f?1:0)-t.prone)*Qe(e*5,0,1),kx(r,t,e,x&&(h<3.1||o.type==="prone"),y,a,l),y<.4&&!t.reviving&&!t.aiming?Dx(r,t,e,i):t.aiming||(t.pitch+=(0-t.pitch)*Qe(e*4,0,1)),ku(r,t,e,y)}var Nu=[0,.7,-.7,1.5,Math.PI];function Dx(r,t,e,i){if(t.scanT=(t.scanT||0)-e,t.scanT<=0){t.scanT=Jt(1.8,4);let n=t.order&&t.order.type==="cover"&&t.order.cover.house?t.order.cover:null,s=i.members.indexOf(t)%5,o;if(t.scanP=0,n)o=Math.atan2(-n.nx,-n.nz)+Jt(-.6,.6);else{let l=i.guess(40)[0].eye;o=Math.atan2(t.pos.x-l.x,t.pos.z-l.z)+(r.time-i.alarm<12?Nu[s]*.4:Nu[s])+Jt(-.35,.35)}let a=r.world.houses.filter(l=>{let c=Ht(l.mid,t.pos);return c>9&&c<90});if(t.scanP=n&&n.p.up?-.12:0,a.length&&Math.random()<.6)for(let l=0;l<4;l++){let c=a[Math.floor(Math.random()*a.length)],h=c.win[Math.floor(Math.random()*c.win.length)];if(!h)continue;let u=h.p.x-t.pos.x,d=h.p.z-t.pos.z,f=Math.hypot(u,d);if(u*h.nx+d*h.nz>0)continue;let m=Math.atan2(-u,-d);if(Math.cos(m-o)<.55)continue;let x=t.eye(Qt()),g=Qt(h.p.x,h.p.y+1.3,h.p.z);if(r.los(x,g)){o=m,t.scanP=Math.atan2(g.y-x.y,f);break}}t.scan=o}t.scan!==void 0&&(t.yaw=jo(t.yaw,t.scan,e*1.9)),t.pitch+=((t.scanP||0)-t.pitch)*Qe(e*3,0,1)}function Ux(r,t,e){if(t.thinkT-=e,t.thinkT>0)return;t.thinkT=.2+Math.random()*.12;let i=t.squad,n=t.eye(Qt()),s=-Math.sin(t.yaw),o=-Math.cos(t.yaw),a=null,l=1e9,c=1,h=!1;for(let u of r.foesOf(t.team)){let d=u.pos.x-t.pos.x,f=u.pos.z-t.pos.z,m=Math.hypot(d,f)||.1;if(m>230)continue;let x=i.contacts.has(u),g=Math.hypot(u.vel.x,u.vel.z),p=(d*s+f*o)/m;if(p>-.1||m<4||x){let _=(u.prone>.5?.4:u.crouch>.5?.62:1)*(g>3?1.15:1);if(m<195*_*(x?1.25:1)){let v=r.los(n,u.chest(cn));if(v||r.los(n,u.eye(cn))){i.report(u,t);let y=m-(u===t.target?14:0)-(u.target===t?12:0)-(m<25?30:0);for(let E of i.members)E!==t&&E.target===u&&E.seen>0&&ue(E)&&(y+=22);y<l&&(l=y,a=u,c=p,h=!v);continue}}}!(u.crouch>.5)&&(g>3&&m<17||g>1.8&&m<8)&&Math.random()<.35&&(i.hear(u,m),zx(t)&&!(t.seen>0)&&(t.scan=Math.atan2(-d,-f)+Jt(-.15,.15),t.scanP=0,t.scanT=2))}if(a){if(t.head=h,a!==t.target||t.seen<=0){let u=t.pos.distanceTo(a.pos),d=t.target===a||r.time-i.alarm<8;t.react=(.16+(1-t.skill)*.55+Math.random()*.22)*Qe(u/70,.45,1.15)*(d?.7:1)+(c<.3?.35:0),t.target=a,t.burst=0,t.burstGap=0}t.seen=1}else t.seen=0,t.target&&!ue(t.target)&&(t.target=null)}var zx=r=>Math.hypot(r.vel.x,r.vel.z)<.5;function Nx(r,t,e){let i=t.distanceTo(e);if(i<6)return r.los(t,e);let n=Ko.copy(e).sub(t).divideScalar(i);return!r.raycastStatic(t,n,Math.max(5,i-4))}function kx(r,t,e,i,n,s,o){if(t.aiming=!1,t.react>0&&(t.react-=e),t.reloadT>0){t.reloadT-=e,t.reloadT<=0&&(t.mag=t.W.mag);return}if(t.reviving)return;let a=r.time,l=t.squad,c=t.target&&ue(t.target)&&t.seen>0,h=null,u=!1,d=t.eye(Qt());if(c)h=t.head?t.target.eye(Qt()):t.target.chest(Qt());else if(l){if(t.bcT=(t.bcT||0)-e,t.bcT<=0&&(t.bcT=.45,t.bc=null,i)){let v=[...l.contacts.values()].filter(E=>E.los&&a-E.los<8&&Ht(E.pos,t.pos)<150).sort((E,S)=>S.los-E.los),y=l.members.indexOf(t);for(let E=0;E<Math.min(3,v.length);E++){let S=v[(E+y)%Math.min(3,v.length)];if(Nx(r,d,cn.copy(S.eye))){t.bc=S;break}}}t.bc&&a-t.bc.los<8&&(h=Qt(t.bc.eye.x,t.bc.eye.y-.25,t.bc.eye.z),u=!0)}if(!h){o&&t.order&&t.order.type==="cover"&&t.order.pk&&t.show>0&&t.show<1.6&&t.bcT>.4&&(t.blk=(t.blk||0)+1),t.blk>2&&(t.blk=0,t.order.pk=null,t.chk=0,t.show=0);return}t.blk=0;let f=h.x-t.pos.x,m=h.z-t.pos.z,x=Math.hypot(f,m),g=Math.atan2(-f,-m),p=Math.atan2(h.y-d.y,x);if(n<3.2&&(t.aiming=!0,t.yaw=jo(t.yaw,g,e*7),t.pitch+=Qe(p-t.pitch,-e*4,e*4)),!i||t.react>0&&!u||t.crouch>.6&&t.prone<.5&&t.order&&t.order.type==="cover"||Math.cos(t.yaw-g)<.985||Math.abs(t.pitch-p)>.09)return;t.fireT-=e;let _=t.W;if(t.burst>0){if(t.fireT<=0){let v=h.sub(d).normalize();if(r.world.ray(d,v,Math.min(x-.8,7),!0)>=0){t.burst=0,t.burstGap=.4,t.bc=null;return}t.burst--,t.fireT=u?.15:.11,t.mag--;let y=c?t.target:null;t.aimT=c?Math.min(1,(t.aimT||0)+(_.burst?.07:.3)):0;let E=y?Math.abs(y.vel.x*m-y.vel.z*f)/(x||1):0;E>1.5&&(t.aimT=Math.min(t.aimT,.45));let S=(.0045+(1-t.skill)*.0125)*_.err*(y&&!y.ai?1:.72)*(2-1.25*t.aimT)+E*(y&&!y.ai?.0032:.0012)+(y&&!y.ai?.03*(1-t.aimT)*Qe(1-x/35,0,1):0)+t.supp*.01+(n>1?.012:0)-(t.prone>.5?.0015:0)+(y&&Math.hypot(y.vel.x,y.vel.z)>2?.006:0)+(y&&(y.crouch>.5||y.prone>.5)?.003:0)+x*5e-5+(u?.014:0);v.x+=Fs()*S,v.y+=Fs()*S*.8,v.z+=Fs()*S,v.normalize(),r.shoot(t,d,v,y===r.player?(9+t.skill*9)*(_.burst?_.dmg:2.6):(40+t.skill*8)*_.dmg,Math.random()<.5),r.audio.gunshot(d,_.burst?1:1.35),r.fx.muzzle(t.mesh.userData.muzzle.getWorldPosition(Qt()),.35,v),t.mag<=0&&(t.reloadT=t.W.reload,t.burst=0,t.show=0,t.hide=2.8,t.team===0&&Math.random()<.5&&r.callout(t,"Reloading!"))}}else if((t.burstGap-=e)<=0){let v=Math.random();t.burst=u?2+Math.floor(v*3):x<14?7+Math.floor(v*6):x<40?4+Math.floor(v*4):x<90?3+Math.floor(v*3):2+Math.floor(v*2),t.burst=Math.max(1,Math.round(t.burst*_.burst)),t.burstGap=(u?t.coverFire?.9:2.2:x<14?.12:x<40?.3:x<90?.35:.4)*_.gap*(t.coverFire?.6:1)+Math.random()*(x<14?.2:.5)+t.supp*.8}if(t.rockets>0&&c&&x>22&&x<160&&!r.world.houseAt(t.pos)&&(t.rkT=(t.rkT===void 0?3:t.rkT)-e)<=0){let v=t.target,y=r.foesOf(t.team).filter(S=>Ht(S.pos,v.pos)<6).length,E=r.units.some(S=>S.team===t.team&&ue(S)&&Ht(S.pos,v.pos)<11);if(t.rkT=1.5,!E&&(y>1||r.world.houseAt(v.pos)||Math.random()<.15)){t.rkT=Jt(14,22),t.rockets--;let S=.008+(1-t.skill)*.014,R=v.pos.clone().setY(v.pos.y+.5+x*x*16e-5).sub(d).normalize();R.x+=Fs()*S,R.y+=Fs()*S*.5,R.z+=Fs()*S,r.fireRocket(t,d.clone().addScaledVector(R,.8),R.normalize()),t.burst=0,t.burstGap=1.5,t.react=1.2,t.team===0&&r.callout(t,"Rocket out!");return}}!t.nadeUsed&&u&&x>10&&x<30&&Math.random()<e*.3&&!r.world.houseAt(t.pos)&&(t.nadeUsed=!0,r.throwNade(d,cn.set(f,0,m).normalize().setY(.38).normalize(),t),t.team===0&&r.callout(t,"Frag out!"))}function ku(r,t,e,i){t.moveAmt+=(Qe(i/5,0,1)-t.moveAmt)*Qe(e*8,0,1),t.stride+=i*e*2.3;let n=r.time-(t.squad?t.squad.alarm:0)<20;t.ready=(t.ready||0)+((n&&i<4.5?1:0)-(t.ready||0))*Qe(e*6,0,1);let s=t.prone*.85;t.mesh.position.set(t.pos.x+Math.sin(t.yaw)*s,t.pos.y+t.prone*.12,t.pos.z+Math.cos(t.yaw)*s),t.mesh.rotation.y=t.yaw,ks(t.mesh,t.stride,t.moveAmt,t.crouch*(1-t.prone),t.pitch,0,t.ready,t.prone)}function Fx(r,t,e){if(t.beingRevived||(t.bleed-=e),t.beingRevived=!1,t.prone=0,t.bleed<=0){r.kill(t,t.downedBy);return}t.mesh.position.copy(t.pos),t.mesh.rotation.y=t.yaw,ks(t.mesh,0,0,0,0,1,0),t.mesh.userData.parts.aim.rotation.x=-.9+Math.sin(r.time*2+t.pos.x)*.15}var qi=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,zi=r=>`<svg viewBox="0 0 24 24" fill="currentColor">${r}</svg>`,Xi={fire:zi('<path d="M8.6 17.2V11c0-3.6 1.5-6.8 3.4-9.2 1.900 2.400 3.400 5.600 3.400 9.200v6.200z"/><path d="M8.600 18.800h6.800V21a1 1 0 0 1-1 1H9.600a1 1 0 0 1-1-1z"/>'),swap:qi('<path d="M4 8.500h13M13.500 4.500l4 4-4 4M20 15.500H7M10.500 11.500l-4 4 4 4"/>'),mg:zi('<path d="M4 21V12.500C4 9.500 5 7.500 6 6c1 1.500 2 3.500 2 6.500V21zM10 21V9.500C10 6.500 11 4 12 2.500c1 1.500 2 4 2 7V21zM16 21V12.500c0-3 1-5 2-6.500 1 1.500 2 3.500 2 6.500V21z"/>'),aim:qi('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),reload:qi('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20.300 2.600v4.600h-4.600"/><path d="M10 9h4l.6 6.500h-4z" fill="currentColor" stroke-width="1"/>'),crouch:zi('<circle cx="10" cy="5.200" r="2.500"/><path d="M8.300 8.700h4.200l1.400 3.200h4.600v2.200h-6l-.7-1.500-.5 2.700 4.400 1.200c.7.200 1.100.700 1.100 1.400V22h-2.500v-3.100l-5.200-.8L7 22H4.200l2.300-5.600z"/>'),stand:zi('<circle cx="12" cy="4" r="2.500"/><path d="M9.200 7.300h5.600l.6 7h-1.700L13.300 22h-2.600l-.4-7.700H8.600z"/>'),nade:zi('<path d="M12 9c3.500 0 6 2.700 6 6.300S15.500 22 12 22s-6-3.100-6-6.700S8.500 9 12 9z"/><path d="M10 5h4.500l4.300 3.300-1.300 1.800-4-2.700H10z"/><path d="M6.800 2.600a2.700 2.700 0 1 0 .01 0zm0 1.700a1 1 0 1 1-.01 0z" fill-rule="evenodd"/>'),smoke:zi('<path d="M7 19a4.500 4.500 0 0 1-.6-8.950A6 6 0 0 1 17.600 8.500 5.300 5.300 0 0 1 17 19z"/>'),pause:zi('<rect x="6" y="4.500" width="4.200" height="15" rx=".8"/><rect x="13.800" y="4.500" width="4.200" height="15" rx=".8"/>'),follow:qi('<path d="M5 13l7-7 7 7M5 20l7-7 7 7"/>'),hold:qi('<path d="M12 3l7.500 2.600v5.800c0 4.600-3 7.900-7.500 9.600-4.500-1.700-7.500-5-7.500-9.600V5.600z"/>'),move:zi('<path d="M5 2.500h2.200V22H5z"/><path d="M8.300 3.500h11.200L16.600 8l2.900 4.500H8.300z"/>'),revive:zi('<path d="M9.300 3h5.400v6.300H21v5.400h-6.300V21H9.300v-6.300H3V9.300h6.300z"/>'),msl:zi('<path d="M12 1.500c1.500 1.600 2.200 3.500 2.200 5.500v3.300l3.300 3v2.200l-3.300-1v3.300l2.300 2v2l-3.300-.8h-2.400l-3.300.8v-2l2.300-2v-3.300l-3.300 1v-2.200l3.300-3V7c0-2 .7-3.900 2.200-5.500z"/>'),flr:qi('<path d="M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5M5.300 5.300l3.200 3.200M15.500 15.500l3.200 3.200M18.700 5.300l-3.200 3.200M8.500 15.500l-3.200 3.200"/>'),gun:zi('<path d="M3 10.300h12V8.800h2.200v1.500H22v3.400h-4.800v1.500H15v-1.500H3z"/><path d="M3 5.500h8v2.200H3zM3 16.300h8v2.200H3z"/>'),cam:qi('<path d="M3 8h4l1.700-2.800h6.600L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.300"/>'),tgt:qi('<path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/><path d="M12 9l3 3-3 3-3-3z" fill="currentColor"/>'),level:qi('<path d="M2.500 12h5.500l2 3h4l2-3h5.500"/><path d="M12 5v3"/>'),back:qi('<path d="M15 4l-8 8 8 8"/>'),soldier:'<svg viewBox="0 0 14 30" fill="currentColor"><path d="M4 5.200C4 3 5.200 1.600 7 1.600S10 3 10 5.200zM5 5.800h4v1.600a2 2 0 0 1-4 0zM3.200 9.800h7.600l.9 5.800-1.700.3v2.800L10.500 29H7.900L7 20.500 6.100 29H3.500L4 18.700v-2.800l-1.700-.3z"/><path d="M1 14.300l11.600-3.200.4 1.400L1.400 15.700z"/></svg>',jet:'<svg viewBox="0 0 30 34" fill="currentColor"><path d="M15 1c1.200 2.300 1.700 5 1.800 8.500L28 19.500v3l-10.900-2.700-.3 6 4.200 3.700V32L15 30.500 9 32v-2.500l4.200-3.700-.3-6L2 22.500v-3L13.200 9.500C13.300 6 13.800 3.300 15 1z"/></svg>'};var Mi=(r,t,e,i)=>{let n=document.createElement(r);return t&&(n.className=t),i&&(n.innerHTML=i),(e||document.body).appendChild(n),n},ea=class{constructor(t,e){this.zone=Mi("div","zone "+e,t),this.base=Mi("div","stick-base",this.zone),this.knob=Mi("div","stick-knob",this.base),this.x=0,this.y=0,this.id=null,this.r=60;let i=this.zone;i.addEventListener("pointerdown",s=>{if(this.id!==null)return;this.id=s.pointerId,i.setPointerCapture(s.pointerId);let o=i.getBoundingClientRect();this.cx=s.clientX,this.cy=s.clientY,this.base.style.left=s.clientX-o.left+"px",this.base.style.top=s.clientY-o.top+"px",this.base.classList.add("active"),this.move(s)}),i.addEventListener("pointermove",s=>{s.pointerId===this.id&&this.move(s)});let n=s=>{s.pointerId===this.id&&(this.id=null,this.x=this.y=0,this.knob.style.transform="",this.base.classList.remove("active"),this.base.style.left="",this.base.style.top="")};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}move(t){let e=t.clientX-this.cx,i=t.clientY-this.cy,n=Math.hypot(e,i);n>this.r&&(e*=this.r/n,i*=this.r/n),this.x=e/this.r,this.y=i/this.r;let s=1/(this.scale||1);this.knob.style.transform=`translate(${e*s}px, ${i*s}px)`}},Er=class{constructor(t,e,i,n=null){this.e=Mi("div","btn "+e,t,i),this.down=!1,this.pressed=!1,this.id=null,this.e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.id=o.pointerId,this.e.setPointerCapture(o.pointerId),this.down=!0,this.pressed=!0,this.e.classList.add("on"),this.sx=this.px=o.clientX,this.sy=this.py=o.clientY}),n&&this.e.addEventListener("pointermove",o=>{if(o.pointerId!==this.id)return;n.dx+=o.clientX-this.px,n.dy+=o.clientY-this.py,this.px=o.clientX,this.py=o.clientY;let a=o.clientX-this.sx,l=o.clientY-this.sy,c=Math.hypot(a,l)||1,h=Math.min(c,34)/c;this.e.style.transform=`translate(${a*h}px, ${l*h}px)`});let s=o=>{o.pointerId===this.id&&(this.down=!1,this.id=null,this.e.classList.remove("on"),n&&(this.e.style.transform=""))};for(let o of["pointerup","pointercancel","lostpointercapture"])this.e.addEventListener(o,s)}icon(t){if(this._i!==t){this._i=t;let e=this.e.querySelector("svg");e&&(e.outerHTML=Xi[t])}}count(t){this._n!==t&&(this._n=t,this.em||(this.em=Mi("em","",this.e)),this.em.textContent=t,this.e.classList.toggle("empty",t<=0))}},Fc=class{constructor(t,e){this.e=Mi("div","slider "+e,t),this.fill=Mi("div","slider-fill",this.e),this.thumb=Mi("div","slider-thumb",this.e),this.lab=Mi("div","slider-label",this.e),this.value=.6,this.id=null;let i=s=>{let o=this.e.getBoundingClientRect();this.value=Math.min(1,Math.max(0,1-(s.clientY-o.top)/o.height)),this.draw()};this.e.addEventListener("pointerdown",s=>{s.stopPropagation(),this.id=s.pointerId,this.e.setPointerCapture(s.pointerId),i(s)}),this.e.addEventListener("pointermove",s=>{s.pointerId===this.id&&i(s)});let n=s=>{s.pointerId===this.id&&(this.id=null)};this.e.addEventListener("pointerup",n),this.e.addEventListener("pointercancel",n),this.draw()}draw(){let t=this.value*100;this.fill.style.height=t+"%",this.thumb.style.bottom=`calc(${t}% - 14px)`,this.e.classList.toggle("ab",this.value>.92),this.lab.textContent=this.value>.92?"AB":Math.round(this.value*100)+"%"}},ia=class{constructor(t){this.root=Mi("div","controls",t),this.layouts={},this.keys=new Set,this.tilt={roll:0,pitch:0,ok:!1},this.calib=null,this.grav=null,this.look={dx:0,dy:0},this.mode="none",this.useTilt=!1;let e=this.layouts.jet=Mi("div","layout jet",this.root);this.jStick=new ea(e,"left"),this.throttle=new Fc(e,"throttle"),this.items={jet:[{key:"stick",name:"Joystick",e:this.jStick.base,stick:this.jStick},{key:"throttle",name:"Throttle",e:this.throttle.e}],ground:[]};let i=(u,d,f,m)=>{let x=new Er(e,d,Xi[f]);return this.items.jet.push({key:u,name:m,e:x.e}),x};this.jb={gun:i("gun","gun big","gun","Cannon"),msl:i("msl","msl","msl","Missile"),flr:i("flr","flr","flr","Flares"),cam:i("cam","cam sq","cam","Camera"),tgt:i("tgt","tgt sq","tgt","Next target"),pause:i("pause","pause sq","pause","Pause"),recal:i("recal","recal sq","level","Set level")};let n=this.layouts.ground=Mi("div","layout ground",this.root);this.gStick=new ea(n,"left");let s=this.lookPad=Mi("div","zone right",n),o=null,a=0,l=0;s.addEventListener("pointerdown",u=>{o===null&&(o=u.pointerId,s.setPointerCapture(u.pointerId),a=u.clientX,l=u.clientY)}),s.addEventListener("pointermove",u=>{u.pointerId===o&&(this.look.dx+=u.clientX-a,this.look.dy+=u.clientY-l,a=u.clientX,l=u.clientY)});let c=u=>{u.pointerId===o&&(o=null)};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),this.items.ground.push({key:"stick",name:"Joystick",e:this.gStick.base,stick:this.gStick});let h=(u,d,f,m,x)=>{let g=new Er(n,d,Xi[f]||f,x);return this.items.ground.push({key:u,name:m,e:g.e}),g};this.gb={fire:h("fire","fire big","fire","Fire",this.look),fire2:h("fire2","fire2","fire","Left fire",this.look),ads:h("ads","ads","aim","Aim",this.look),reload:h("reload","reload","reload","Reload"),swap:h("swap","swap","swap","Change gun"),crouch:h("crouch","crouch","crouch","Crouch"),nade:h("nade","nade","nade","Grenade"),pause:h("pause","pause sq","pause","Pause"),oFollow:h("o1","order sq o1","follow","Follow me"),oHold:h("o2","order sq o2","hold","Hold here"),oMove:h("o3","order sq o3","move","Move there"),map:new Er(n,"mapbtn",""),revive:h("revive","revive2","revive","Revive"),giveup:h("giveup","giveup word","Give up and respawn","Give up")},addEventListener("keydown",u=>this.keys.add(u.code)),addEventListener("keyup",u=>this.keys.delete(u.code)),addEventListener("mousemove",u=>{document.pointerLockElement&&(this.look.dx+=u.movementX,this.look.dy+=u.movementY)}),addEventListener("devicemotion",u=>{let d=u.accelerationIncludingGravity;!d||d.x===null||(this.grav=[d.x,d.y,d.z],this.tilt.ok=!0)}),this.setLayout("none")}applyLayout(t){for(let e in this.items)for(let i of this.items[e]){let n=(t[e]||{})[i.key],s=i.e.style;if(i.stick){let o=i.stick.zone.style;if(i.stick.r=60*(n?n.s:1),n)o.setProperty("--sx",n.x*100+"vw"),o.setProperty("--sy",n.y*100+"vh"),o.setProperty("--ss",n.s);else for(let a of["--sx","--sy","--ss"])o.removeProperty(a);i.stick.scale=n?n.s:1}else n?(s.left=n.x*100+"%",s.top=n.y*100+"%",s.right=s.bottom="auto",s.translate="-50% -50%",s.scale=n.s):s.left=s.top=s.right=s.bottom=s.translate=s.scale=""}}setLayout(t){this.mode=t;for(let e of[this.jb,this.gb])for(let i in e){let n=e[i];n.down=n.pressed=!1,n.id=null,n.e.classList.remove("on"),n.e.style.transform=""}this.look.dx=this.look.dy=0;for(let e in this.layouts)this.layouts[e].style.display=e===t?"block":"none";this.layouts.jet.classList.toggle("tiltmode",this.useTilt)}setTilt(t){this.useTilt=t,this.layouts.jet.classList.toggle("tiltmode",t),this.calibrate()}screenGravity(){if(!this.grav)return null;let[t,e,i]=this.grav,n=(screen.orientation&&screen.orientation.angle||window.orientation||0)*Math.PI/180,s=t*Math.cos(n)-e*Math.sin(n),o=t*Math.sin(n)+e*Math.cos(n);return[s,o,i]}calibrate(){this.pollAndroid();let t=this.screenGravity();this.calib=t?{roll:-Math.atan2(t[0],Math.hypot(t[1],t[2])),pitch:Math.atan2(t[1],t[2])}:null}pollAndroid(){if(window.Android&&Android.gravity){let t=Android.gravity().split(",").map(Number);t.length===3&&!t.some(isNaN)&&(this.grav=t,this.tilt.ok=!0)}}update(){if(this.useTilt){this.pollAndroid();let t=this.screenGravity();if(t){this.calib||this.calibrate();let e=-Math.atan2(t[0],Math.hypot(t[1],t[2]))-this.calib.roll,i=Math.atan2(t[1],t[2])-this.calib.pitch,n=s=>Math.abs(s)<.03?0:s-Math.sign(s)*.03;this.tilt.roll=Math.max(-1,Math.min(1,n(e)/.55)),this.tilt.pitch=Math.max(-1,Math.min(1,n(i)/.45))}}}key(t){return this.keys.has(t)}consumeLook(){let t={dx:this.look.dx,dy:this.look.dy};return this.look.dx=this.look.dy=0,t}endFrame(){for(let t of[this.jb,this.gb])for(let e in t)t[e].pressed=!1}};var na=class{constructor(){this.ctx=null,this.vol=.8,this.tones={},this.lx=0,this.ly=0,this.lz=0,this.fx=0,this.fz=-1,this.ring=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=this.vol,this.ears=e.createBiquadFilter(),this.ears.type="lowpass",this.ears.frequency.value=2e4,this.ears.Q.value=.5;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=8,i.ratio.value=5,i.attack.value=.002,i.release.value=.2,this.dry=e.createGain(),this.dry.connect(this.ears),this.master.connect(this.dry),this.ears.connect(i),i.connect(e.destination);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),o=s.getChannelData(0);for(let h=0;h<n;h++)o[h]=Math.random()*2-1;this.noise=s;let a=Math.floor(e.sampleRate*1.5),l=e.createBuffer(2,a,e.sampleRate);for(let h=0;h<2;h++){let u=l.getChannelData(h),d=0,f=0;for(let x=0;x<a;x++){let g=x/e.sampleRate,p=Math.random()*2-1;d+=(p-d)*.08;let _=0;for(let[v,y,E]of[[.36+h*.05,.05,.5],[.7-h*.06,.09,.34],[1.08+h*.04,.12,.2]])_+=E*Math.exp(-(((g-v)/y)**2));u[x]=p*Math.exp(-g/.022)*.5+d*_,f+=u[x]*u[x]}let m=.042/Math.sqrt(f);for(let x=0;x<a;x++)u[x]*=m}this.verb=e.createConvolver(),this.verb.normalize=!1,this.verb.buffer=l;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2800,this.verbIn=e.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(c),c.connect(this.verb),this.verb.connect(this.master),this.tin=e.createOscillator(),this.tin.frequency.value=3900,this.tinG=e.createGain(),this.tinG.gain.value=0,this.tin.connect(this.tinG),this.tinG.connect(i),this.tin.start()}setVolume(t){this.vol=t,this.master&&(this.master.gain.value=t)}_noise(t=!1){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}get t(){return this.ctx.currentTime}setListener(t,e){this.lx=t.x,this.ly=t.y,this.lz=t.z;let i=Math.hypot(e.x,e.z)||1;this.fx=e.x/i,this.fz=e.z/i}where(t){let e=t.x-this.lx,i=t.y-this.ly,n=t.z-this.lz,s=Math.hypot(e,i,n),o=Math.hypot(e,n)||1,a=(e*-this.fz+n*this.fx)/o;return{dist:s,delay:s/343,pan:Math.max(-.85,Math.min(.85,a*.85))}}out(t,e,i,n){let s=this.ctx,o=s.createGain();o.gain.value=t;let a=o;if(e&&s.createStereoPanner){let l=s.createStereoPanner();l.pan.value=e,o.connect(l),a=l}if(a.connect(this.master),i>0){let l=s.createGain();l.gain.value=i,a.connect(l),l.connect(this.verbIn)}return o}nburst(t,e,{dur:i=.05,freq:n=1500,q:s=.7,type:o="bandpass",gain:a=1,attack:l=.001,decay:c=.08,sweepTo:h=0}){let u=this.ctx,d=this._noise(),f=u.createBiquadFilter(),m=u.createGain();f.type=o,f.frequency.setValueAtTime(n,e),f.Q.value=s,h&&f.frequency.exponentialRampToValueAtTime(h,e+i+c),m.gain.setValueAtTime(1e-4,e),m.gain.linearRampToValueAtTime(a,e+l),m.gain.setValueAtTime(a,e+l+i),m.gain.exponentialRampToValueAtTime(1e-4,e+l+i+c),d.connect(f),f.connect(m),m.connect(t),d.start(e,Math.random()*1.5),d.stop(e+l+i+c+.05)}osc(t,e,{f0:i=120,f1:n=50,dur:s=.12,gain:o=.6,type:a="sine"}){let l=this.ctx,c=l.createOscillator(),h=l.createGain();c.type=a,c.frequency.setValueAtTime(i,e),c.frequency.exponentialRampToValueAtTime(Math.max(n,1),e+s),h.gain.setValueAtTime(o,e),h.gain.exponentialRampToValueAtTime(1e-4,e+s),c.connect(h),h.connect(t),c.start(e),c.stop(e+s+.05)}myRifle(t=1,e=1){if(!this.ctx)return;let i=this.t,n=this.out(t,0,.5,i);this.nburst(n,i,{dur:.006,freq:3200*e,q:.5,gain:1,decay:.05/e}),this.nburst(n,i,{dur:.01,freq:900*e,q:.7,gain:.8,decay:.12/e,type:"lowpass",sweepTo:200}),this.osc(n,i,{f0:160*e,f1:45,dur:.11/e,gain:.9}),this.nburst(n,i+.012,{dur:.004,freq:6500,q:3,gain:.18,decay:.02})}gunshot(t,e=1){if(!this.ctx)return;let i=this.where(t),n=this.t+i.delay,s=Math.max(0,1-i.dist/60),o=Math.min(1,i.dist/300),a=Math.min(1,9/(8+i.dist))*e,l=this.out(a,i.pan,.3+o*.5,n),c=4200*(1-o*.85)+300;this.nburst(l,n,{dur:.008,freq:c,q:.5,gain:.6+s*.5,decay:.06+o*.25,type:o>.4?"lowpass":"bandpass"}),this.osc(l,n,{f0:130,f1:45,dur:.1+o*.2,gain:.5+o*.4}),i.dist>120&&this.nburst(l,n+.25+Math.random()*.3,{dur:.05,freq:420,q:.4,gain:.1,decay:.3,type:"lowpass"})}crack(t=0,e=1){if(!this.ctx)return;let i=this.t,n=this.out(Math.max(.25,1-e/3),t,.15,i);this.nburst(n,i,{dur:.003,freq:5500,q:.8,gain:1,decay:.025,type:"highpass"}),this.nburst(n,i+.004,{dur:.03,freq:2600,q:4,gain:.25,decay:.05,sweepTo:900})}cannon(t){if(!this.ctx)return;if(!t){let s=this.t,o=this.out(.7,0,.2,s);this.nburst(o,s,{dur:.02,freq:700,q:.6,gain:.9,decay:.04}),this.osc(o,s,{f0:90,f1:40,dur:.05,gain:.5});return}let e=this.where(t),i=this.t+e.delay,n=this.out(Math.min(.8,300/(200+e.dist)),e.pan,.6,i);this.nburst(n,i,{dur:.05,freq:380,q:.5,gain:.8,decay:.15,type:"lowpass"})}impact(t,e){if(!this.ctx)return;let i=this.where(t);if(i.dist>60)return;let n=this.t,s=this.out(Math.min(.6,4/(3+i.dist)),i.pan,.1,n);e==="wall"?this.nburst(s,n,{dur:.005,freq:2400,q:2,gain:.7,decay:.05}):e==="unit"?(this.osc(s,n,{f0:220,f1:70,dur:.06,gain:.7}),this.nburst(s,n,{dur:.01,freq:600,q:1,gain:.5,decay:.05,type:"lowpass"})):this.nburst(s,n,{dur:.01,freq:900,q:.7,gain:.5,decay:.12,type:"lowpass"})}explosion(t,e=1){if(!this.ctx)return;let i=this.where(t),n=this.t+i.delay,s=Math.min(1.2,30*e/(25+i.dist)),o=Math.min(1,i.dist/600),a=this.out(s,i.pan,.45+o*.4,n);if(this.nburst(a,n,{dur:.02,freq:3e3*(1-o)+300,q:.5,gain:1-o*.6,decay:.15,type:"lowpass"}),this.nburst(a,n,{dur:.25*e,freq:1600*(1-o*.8)+120,q:.4,gain:1,decay:1.4+e*.6+o,type:"lowpass",sweepTo:90}),this.osc(a,n,{f0:70,f1:22,dur:.9+e*.4,gain:1}),i.dist<120)for(let l=0;l<7;l++)this.nburst(a,n+.25+Math.random()*1.2,{dur:.004,freq:1800+Math.random()*2500,q:2,gain:.15+Math.random()*.15,decay:.03});i.dist<25*e&&this.deafen(Math.min(1,(25*e-i.dist)/(18*e)),i.delay)}deafen(t,e=0){if(!this.ctx||t<=0)return;let i=this.t+e,n=this.ears.frequency,s=this.tinG.gain;n.cancelScheduledValues(i),n.setValueAtTime(Math.max(350,2e4*(1-t)**2+350),i),n.setTargetAtTime(2e4,i+.6+t*2.5,1.2),s.cancelScheduledValues(i),s.setValueAtTime(.06*t,i),s.setTargetAtTime(0,i+.5,1+t*1.5)}flyby(t,e){if(!this.ctx)return;let i=this.where(t),n=this.t,s=this.out(Math.min(.9,e),i.pan,.5,n);this.nburst(s,n,{dur:.6,freq:2200,q:.5,gain:1,attack:.35,decay:1.4,type:"bandpass",sweepTo:280})}engineOn(){if(!this.ctx||this.eng)return;let t=this.ctx,e=this._noise(!0),i=t.createBiquadFilter(),n=t.createGain();i.type="bandpass",i.Q.value=.7,i.frequency.value=500;let s=t.createOscillator();s.type="sawtooth",s.frequency.value=90;let o=t.createGain();o.gain.value=.05;let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=1200;let l=this._noise(!0),c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=160;let h=t.createGain();h.gain.value=0,e.connect(i),i.connect(n),s.connect(o),o.connect(a),a.connect(n),l.connect(c),c.connect(h),h.connect(n),n.gain.value=0,n.connect(this.master),e.start(),s.start(),l.start(),this.eng={n:e,f:i,g:n,o:s,lp:a,rum:l,rg:h}}engine(t,e,i){if(!this.eng)return;let n=this.ctx.currentTime,s=this.eng;s.g.gain.setTargetAtTime(.1+t*.2+(e?.16:0),n,.15),s.f.frequency.setTargetAtTime(300+t*900+(e?500:0)+i*.4,n,.2),s.o.frequency.setTargetAtTime(70+t*120,n,.2),s.rg.gain.setTargetAtTime(e?1.6:.4+t*.6,n,.3)}engineOff(){if(this.eng){try{this.eng.n.stop(),this.eng.o.stop(),this.eng.rum.stop()}catch{}this.eng.g.disconnect(),this.eng=null}}windOn(t=.05){if(!this.ctx||this.wind)return;let e=this.ctx,i=this._noise(!0),n=e.createBiquadFilter(),s=e.createGain(),o=e.createOscillator(),a=e.createGain();n.type="lowpass",n.frequency.value=420,s.gain.value=t,o.frequency.value=.13,a.gain.value=t*.6,o.connect(a),a.connect(s.gain),i.connect(n),n.connect(s),s.connect(this.master),i.start(),o.start(),this.wind={n:i,lfo:o,g:s}}windOff(){if(this.wind){try{this.wind.n.stop(),this.wind.lfo.stop()}catch{}this.wind.g.disconnect(),this.wind=null}}burst(t){if(!this.ctx)return;let e=this.t;this.nburst(this.out(t.gain||.4,t.pan||0,0,e),e,Object.assign({},t,{gain:1,decay:t.decay||.06}))}thump(t=60,e=.6,i=.25){if(!this.ctx)return;let n=this.t;this.osc(this.out(e,0,0,n),n,{f0:t*2,f1:t*.5,dur:i,gain:1})}launchAt(t,e){if(!this.ctx)return;let i=e?{delay:0,pan:0,dist:0}:this.where(t),n=this.t+i.delay,s=this.out(e?.9:Math.min(.9,12/(10+i.dist)),i.pan,.6,n);this.nburst(s,n,{dur:.5,freq:1800,q:.4,gain:1,attack:.01,decay:.5,sweepTo:400}),this.osc(s,n,{f0:120,f1:40,dur:.2,gain:.8})}launch(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.5,0,.5,t),t,{dur:.7,freq:2400,q:.3,type:"highpass",gain:1,attack:.03,decay:.8,sweepTo:700})}flare(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.3,0,.1,t),t,{dur:.04,freq:3200,q:1,gain:1,decay:.12})}hit(){this.beep(1900,.035,.11,"triangle")}radio(){if(!this.ctx)return;let t=this.t,e=this.out(.18,0,0,t);this.nburst(e,t,{dur:.05,freq:2200,q:1.5,gain:1,decay:.03}),this.osc(e,t+.06,{f0:1400,f1:1400,dur:.04,gain:.5,type:"square"})}hurt(){if(!this.ctx)return;let t=this.t,e=this.out(.7,0,0,t);this.osc(e,t,{f0:110,f1:40,dur:.18,gain:1}),this.nburst(e,t,{dur:.02,freq:400,q:.8,gain:.6,decay:.15,type:"lowpass"})}click(){this.beep(700,.025,.12,"square")}mag(t){if(!this.ctx)return;let e=this.t,i=this.out(.5,.15,.05,e);this.nburst(i,e,{dur:.01,freq:t?1300:2200,q:3,gain:1,decay:.05}),this.nburst(i,e+.05,{dur:.008,freq:t?900:3e3,q:4,gain:.7,decay:.04})}beep(t,e,i=.15,n="sine"){if(!this.ctx)return;let s=this.ctx,o=s.currentTime,a=s.createOscillator(),l=s.createGain();a.type=n,a.frequency.value=t,l.gain.setValueAtTime(i,o),l.gain.setValueAtTime(1e-4,o+e),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+e+.02)}tone(t,e){if(!this.ctx)return;let i=this.tones[t];if(e&&!i){let n=this.ctx,s=n.createOscillator(),o=n.createGain(),a=n.createOscillator(),l=n.createGain(),c={seek:[420,"triangle",.05,9],lock:[1050,"sine",.07,0],warn:[880,"square",.05,7]}[t];s.type=c[1],s.frequency.value=c[0],o.gain.value=c[2],c[3]&&(a.frequency.value=c[3],l.gain.value=c[2],a.connect(l),l.connect(o.gain),a.start()),s.connect(o),o.connect(this.master),s.start(),this.tones[t]={o:s,g:o,lfo:a,lfoOn:!!c[3]}}else if(!e&&i){try{i.o.stop(),i.lfoOn&&i.lfo.stop()}catch{}i.g.disconnect(),delete this.tones[t]}}silence(){for(let t in this.tones)this.tone(t,!1);this.engineOff(),this.windOff(),this.ctx&&(this.ears.frequency.cancelScheduledValues(this.t),this.ears.frequency.value=2e4,this.tinG.gain.cancelScheduledValues(this.t),this.tinG.gain.value=0)}};var Rt=(r,t,e,i)=>{let n=document.createElement(r);return t&&(n.className=t),i!==void 0&&(n.innerHTML=i),(e||document.body).appendChild(n),n},Ou=r=>Math.round(r*100)+"%",Ue=(r,t)=>{r._v!==t&&(r._v=t,r.textContent=t)},Bu={town:"town",farms:"farmland",ridge:"ridge",village:"desert village"},Ox={day:"daylight",sunset:"sunset",fog:"fog"},sa=class{constructor(t,e){this.root=t,this.game=e,this.msg=Rt("div","msg",t),this.feed=Rt("div","feed",t),this.hit=Rt("div","hitmark",t,"<i></i><i></i><i></i><i></i>"),this.dmg=Rt("div","dmgdir",t),this.rotate=Rt("div","rotate",t,"Turn your phone<br>sideways"),this.msgT=0}clearMenus(){document.body.classList.remove("panel"),this.menu&&(this.menu.remove(),this.menu=null)}plate(t="",e=!1){return this.clearMenus(),document.body.classList.add("panel"),this.menu=Rt("div","menu"+(e?" dim":""),this.root),Rt("div","plate "+t,this.menu)}head(t,e,i){let n=Rt("div","head",t);i&&(Rt("i","",n,Xi.back).onclick=i);let s=Rt("span","",n,e);return i&&(s.onclick=i),n}mainMenu(t){t=this.version=t||this.version;let e=this.game.settings,i=e.groundSetup,n=e.airSetup,s=this.plate();Rt("div","title",s,"Steel<br>Horizon");let o=(c,h,u)=>{Rt("div","mode",s,`<b>${c}</b><span>${h}</span>`).onclick=u};o("Ground battle",i.type==="conquest"?`Conquest, ${(i.cf??19)+1} against ${i.ce??20}, ${i.cmap==="town"?"town":"whole valley"}`:`${i.friends+1} against ${i.enemies}, ${Bu[i.map]||Bu.town}, ${Ox[i.time]}${i.type==="waves"?", endless waves":""}`,()=>this.setup("ground")),o("Air battle",`${n.wingmen+1} against ${n.enemies}${n.type==="waves"?", endless waves":""}`,()=>this.setup("air")),o("Free flight","Take off and go anywhere",()=>this.game.start("free"));let a=Rt("div","links",s),l=()=>this.mainMenu();Rt("div","link",a,"Settings").onclick=()=>this.settings(l),Rt("div","link",a,"Move buttons").onclick=()=>this.editPick(l),Rt("div","link",a,"How to play").onclick=()=>this.help(l),Rt("div","version",this.menu,t)}opt(t,e,i,n,s){let o=Rt("div","opt",t);Rt("label","",o,e);let a=Rt("div","seg",o);for(let[l,c]of i){let h=Rt("div",n()===l?"on":"",a,c);h.onclick=()=>{s(l),[...a.children].forEach(u=>u.className=""),h.className="on"}}}setup(t){let e=this.game,i=t+"Setup",n=e.settings[i]=Object.assign(t==="ground"?{cls:"rifleman",cmap:"valley",cf:19,ce:20,ct:200}:{},e.settings[i]),s=t==="ground",o=this.plate("wide");this.menu.classList.add(t),this.head(o,s?"Ground battle":"Air battle",()=>this.mainMenu());let a=Rt("div","opts",o),l=Rt("div","field",this.menu);Rt("div","cta start",this.menu,"Start battle").onclick=()=>e.start(t);let c=(m,x,g)=>{let p="",_=s?Xi.soldier:Xi.jet;for(let v=0;v<m;v++)p+=`<i class="${g&&v===m-1?"me":""}">${_}</i>`;for(let v=0;v<x;v++)p+=`<i class="res0">${_}</i>`;return p},h=(m,x,g,p)=>`<div class="army ${m}"><b>${x}<small>${p}${g?`, ${g} in reserve`:""}</small></b><div class="ranks">${c(x,Math.min(g,s?48-x:0),m==="us")}</div></div>`,u=()=>{if(s&&n.type==="conquest"){l.innerHTML=h("them",n.ce,0,`enemies, ${n.ct} strength`)+h("us",n.cf+1,0,`with you, ${n.ct} strength`);return}let m=s?n.friends:n.wingmen,x=s&&n.type==="battle"?n.tickets:0;l.innerHTML=h("them",n.enemies,n.enemies*x,n.type==="waves"?"in the first waves":"enemies")+h("us",m+1,m*x,m?"with you":"just you")},d=(m,x,g)=>this.opt(a,m,g,()=>n[x],p=>{let _=x==="type";n[x]=p,e.saveSettings(),_&&f(),u()}),f=()=>{a.innerHTML="";let m=s&&n.type==="conquest";s&&d("Battle type","type",[["conquest","Conquest"],["battle","One battle"],["waves","Waves"]]),m&&(d("Where","cmap",[["valley","Whole valley"],["town","Town"]]),d("Your side","cf",[[14,"15"],[19,"20"],[24,"25"],[29,"30"]]),d("Enemies","ce",[[15,"15"],[20,"20"],[25,"25"],[30,"30"]]),d("Length","ct",[[100,"Short"],[200,"Normal"],[400,"Long"]])),s&&!m&&d("Where","map",[["town","Town"],["farms","Farmland"],["ridge","Ridge"],["village","Desert village"]]),s||d("Battle type","type",[["battle","One battle"],["waves","Endless waves"]]),m||(s?(d("Your side","friends",[[0,"Alone"],[3,"3"],[7,"7"],[11,"11"],[15,"15"]]),d(n.type==="waves"?"Wave size":"Enemies","enemies",[[6,"6"],[12,"12"],[18,"18"],[24,"24"]]),n.type==="battle"&&d("Reserves","tickets",[[0,"None"],[1,"Some"],[3,"Many"]])):(d("Wingmen","wingmen",[[0,"None"],[1,"1"],[2,"2"],[4,"4"]]),d("Enemy jets","enemies",[[1,"1"],[2,"2"],[3,"3"],[5,"5"],[8,"8"]]))),s&&d("Your class","cls",[["rifleman","Rifle"],["gunner","Gunner"],["medic","Medic"],["marksman","Marks"],["rocketeer","Rocket"]]),d("Enemy skill","skill",[["easy","Easy"],["normal","Normal"],["hard","Hard"]]),s&&d("Conditions","time",[["day","Day"],["sunset","Sunset"],["fog","Fog"]])};f(),u()}endScreen(t,e,i,n,s){let o=this.plate("",!0);Rt("div","res "+(t?"":"bad"),o,t?"Victory":"Defeat");for(let[l,c]of e)Rt("div","stat",o,`<span>${l}</span><b>${c}</b>`);let a=Rt("div","links",o);Rt("div","link",a,"Change setup").onclick=n,Rt("div","link",a,"Main menu").onclick=s,Rt("div","cta start",this.menu,"Play again").onclick=i}settings(t){let e=this.game.settings,i=this.plate("wide",!!this.game.mode),n=()=>this.game.saveSettings();this.head(i,"Settings",t);let s=Rt("div","opts",i),o=(l,c,h)=>this.opt(s,l,h,()=>e[c],u=>{e[c]=u,n()}),a=(l,c,h,u)=>{let d=Rt("div","opt",s);Rt("label","",d,l);let f=Rt("div","rng",d),m=Rt("input","",f);m.type="range",m.min=h,m.max=u,m.step=.05,m.value=e[c];let x=Rt("span","",f,Ou(e[c]));m.oninput=()=>{e[c]=parseFloat(m.value),x.textContent=Ou(e[c]),n()}};Rt("div","group",s,"Aiming"),a("Sensitivity","sensitivity",.5,1.6),a("Recoil","recoil",0,1.5),o("Aim help","aimHelp",[[!0,"On"],[!1,"Off"]]),o("Aim button","holdAim",[[!1,"Tap to switch"],[!0,"Hold"]]),Rt("div","group",s,"Flying"),o("Steer with","control",[["joystick","Joystick"],["tilt","Tilting the phone"]]),o("Stick up","invert",[[!1,"Nose down"],[!0,"Nose up"]]),Rt("div","group",s,"Screen and sound"),a("Button visibility","btnOpacity",.3,1),o("Graphics","quality",[["low","Smoother"],["high","Better looking"]]),o("Frame limit","fps",[[60,"60, cooler"],[120,"120, smoother"]]),a("Volume","volume",0,1)}help(t){let e=this.plate("full");this.head(e,"How to play",t);let i=(n,s)=>`<p><i>${Xi[n]}</i><span>${s}</span></p>`;Rt("div","help",e,`<h3>On the ground</h3>
      <p>Move with the left stick and push it all the way up to sprint. Drag anywhere on the right to look around. Keep walking into a low wall or a window to climb over it. Houses are open: go in, use the stairs, shoot from the windows.</p>
      ${i("fire","Shoot. Keep holding and drag down to fight the recoil. There is a second one on the left.")}${i("aim","Aim down the sight. Much more accurate than firing from the hip.")}${i("crouch","Crouch. Smaller target, steadier gun, and it hides you behind low walls.")}${i("reload","Reload.")}${i("nade","Throw a grenade.")}
      ${i("swap","Change to your second gun and back.")}<p>Red arrows are enemies your squad can see right now. A red diamond is where they last saw one. With the rocket launcher, the yellow circle is where the rocket will hit, and the ring on the ground is how far it kills.</p>
      <h3>Classes</h3><p>Rifleman: rifle and three grenades, good at everything. Gunner: a machine gun with 100 rounds, steady when you crouch, slow on his feet. Medic: patches people up fast, heals faster, throws smoke. Marksman: scoped rifle for far targets, one hit in the chest is almost enough. Rocketeer: seven rockets for windows and groups. You choose in the battle setup, and in Conquest every time you go back in.</p>
      <h3>Your squad</h3>${i("follow","Follow you.")}${i("hold","Stay and defend where you are standing.")}${i("move","Go to the spot you are aiming at.")}${i("revive","Hold next to a wounded squadmate to patch him up. If you go down, one of them comes for you.")}
      <h3>Conquest</h3><p>Stand near a flag to take the point. More soldiers there take it faster, and nobody can take it while both sides are equally strong. The numbers at the top are each army's strength: every loss costs 1, and the side with fewer points keeps losing more. At 0 it is over.</p><p>Tap the small round map to open the big one. After you die, choose where to go back in: the base, or any point of yours with no enemies near it.</p>
      <h3>In the air</h3>
      <p>The left stick (or tilting) steers. The slider on the right is the throttle, and past the yellow line is afterburner.</p>
      ${i("gun","Cannon. Put the circle a little ahead of the target.")}${i("msl","Missile. Keep a jet inside the dashed circle until the tone is steady, then fire.")}${i("flr","Flares. Drop them and turn hard when you get a missile warning.")}${i("tgt","Next target.")}${i("cam","Change the camera.")}${i("level","With tilt steering: makes the way you hold the phone now the new level.")}
      <p>To take off, go to full throttle and pull up gently at 160 knots. If you stall, push the nose down.</p>`)}pauseMenu(t,e){let i=this.plate("",!0),n=()=>this.pauseMenu(t,e);Rt("div","title",i,"Paused");let s=Rt("div","cmds",i);Rt("div","cta",s,"Resume").onclick=t,Rt("div","link",s,"Settings").onclick=()=>this.settings(n),Rt("div","link",s,"Move buttons").onclick=()=>this.edit(this.game.kind==="ground"?"ground":"jet",n),Rt("div","link",s,"Quit to main menu").onclick=e}editPick(t){let e=this.plate();this.head(e,"Move buttons",t);for(let[i,n,s]of[["ground","On the ground","Fire, aim, crouch, squad orders"],["jet","In the air","Cannon, missiles, flares, throttle"]])Rt("div","mode",e,`<b>${n}</b><span>${s}</span>`).onclick=()=>this.edit(i,()=>this.editPick(t))}edit(t,e){this.clearMenus(),document.body.classList.add("panel");let i=this.game.input,n=this.game.settings,s=this.menu=Rt("div","editor",this.root);i.setLayout(t),i.root.classList.add("editing");let o=i.items[t],a=Rt("div","edbar",s),l=Rt("div","nm",a,"Drag a button"),c=null,h=()=>n.layouts[t]=n.layouts[t]||{},u=g=>{if(!c)return;let p=c.e.getBoundingClientRect(),_=h()[c.key]=Object.assign({x:(p.x+p.width/2)/innerWidth,y:(p.y+p.height/2)/innerHeight,s:1},h()[c.key]);_.s=Math.min(1.8,Math.max(.6,+(_.s+g).toFixed(2))),i.applyLayout(n.layouts)};Rt("div","",a,"Smaller").onclick=()=>u(-.1),Rt("div","",a,"Bigger").onclick=()=>u(.1),Rt("div","",a,"Reset all").onclick=()=>{n.layouts[t]={},i.applyLayout(n.layouts)},Rt("div","ok",a,"Done").onclick=()=>{c&&c.e.classList.remove("sel"),i.root.classList.remove("editing"),i.setLayout("none"),this.game.saveSettings(),e()};let d=null,f=0,m=0;s.addEventListener("pointerdown",g=>{if(g.target!==s||d!==null)return;let p=null,_=1e9;for(let v of o){let y=v.e.getBoundingClientRect();if(!y.width)continue;let E=y.x+y.width/2,S=y.y+y.height/2,R=Math.abs(g.clientX-E)<y.width/2+10&&Math.abs(g.clientY-S)<y.height/2+10,C=Math.hypot(g.clientX-E,g.clientY-S);R&&C<_&&(_=C,p=v,f=E-g.clientX,m=S-g.clientY)}p&&(c&&c.e.classList.remove("sel"),c=p,c.e.classList.add("sel"),l.textContent=c.name,d=g.pointerId,s.setPointerCapture(d))}),s.addEventListener("pointermove",g=>{if(g.pointerId!==d)return;let p=c.e.getBoundingClientRect(),_=p.width/2,v=p.height/2,y=(S,R,C)=>Math.max(R,Math.min(C,S)),E=h()[c.key]=Object.assign({s:1},h()[c.key]);E.x=y(g.clientX+f,_,innerWidth-_)/innerWidth,E.y=y(g.clientY+m,v,innerHeight-v)/innerHeight,i.applyLayout(n.layouts)});let x=g=>{g.pointerId===d&&(d=null)};s.addEventListener("pointerup",x),s.addEventListener("pointercancel",x)}loading(t){t?this.load=Rt("div","loading",this.root,"Loading"):this.load&&(this.load.remove(),this.load=null)}message(t,e=2,i=""){this.msg.textContent=t,this.msg.className="msg show "+i,this.msgT=e}callout(t){let e=t.indexOf(":"),i=Rt("div","kf",this.feed,`<b>${t.slice(0,e)}</b> ${t.slice(e+1)}`);this.trim(i)}killfeed(t){this.trim(Rt("div","kf",this.feed,t))}trim(t){for(setTimeout(()=>t.remove(),4e3);this.feed.children.length>2;)this.feed.firstChild.remove()}hitmark(t){this.hit.className="hitmark show"+(t?" head":""),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hit.className="hitmark",120)}damageDir(t,e){let i=Math.atan2(t.x,t.z)-e;this.dmg.style.transform=`translate(-50%,-50%) rotate(${-i*180/Math.PI}deg)`,this.dmg.classList.add("show"),clearTimeout(this._dt),this._dt=setTimeout(()=>this.dmg.classList.remove("show"),700)}tick(t){this.msgT>0&&(this.msgT-=t,this.msgT<=0&&(this.msg.className="msg"))}makeRadar(t,e){let i=Rt("canvas","radar",t),n=280,s=n/2,o=s-4;i.width=i.height=n;let a=i.getContext("2d"),l=["#8cc8f5","#ff8068","#f6b91a"];return(c,h,u,d,f)=>{a.clearRect(0,0,n,n),a.save(),a.beginPath(),a.arc(s,s,o,0,7),a.clip(),a.fillStyle="rgba(16,22,25,0.55)",a.fillRect(0,0,n,n);let m=o/e;if(u){a.save(),a.translate(s,s),a.rotate(h),a.scale(m,m);let p=e*1.05,_=u.img;if(_){let v=_.width/u.size;a.globalAlpha=.8,a.drawImage(_,(d.x-p+u.size/2)*v,(d.z-p+u.size/2)*v,2*p*v,2*p*v,-p,-p,2*p,2*p),a.globalAlpha=1}a.fillStyle=_?"rgba(238,241,238,0.88)":"rgba(238,241,238,0.38)";for(let v of u.prints){let y=v.x0-d.x,E=v.z0-d.z;Math.abs(y)<e*1.2&&Math.abs(E)<e*1.2&&a.fillRect(y,E,v.x1-v.x0,v.z1-v.z0)}a.restore()}else{a.strokeStyle="rgba(185,255,206,0.3)",a.lineWidth=2;for(let p of[.33,.67])a.beginPath(),a.arc(s,s,o*p,0,7),a.stroke()}a.fillStyle="rgba(238,241,238,0.1)",a.beginPath(),a.moveTo(s,s),a.arc(s,s,o,-Math.PI/2-.62,-Math.PI/2+.62),a.fill();let x=Math.sin(h),g=Math.cos(h);if(f)for(let p of f){let _=p.x-d.x,v=p.z-d.z,y=(_*g-v*x)*m,E=(_*x+v*g)*m,S=Math.hypot(y,E),R=o-17;a.strokeStyle=a.fillStyle=p.owner===0?l[0]:p.owner===1?l[1]:"#eef1ee",S<R+p.r*m&&(a.lineWidth=3,a.beginPath(),a.arc(s+y,s+E,p.r*m,0,7),a.stroke()),S>R&&(y*=R/S,E*=R/S),a.beginPath(),a.arc(s+y,s+E,15,0,7),a.fill(),a.fillStyle="#182024",a.font='800 24px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(p.id,s+y,s+E+1)}for(let p of c){let _=(p.dx*g-p.dz*x)*m,v=(p.dx*x+p.dz*g)*m,y=Math.hypot(_,v),E=o-10;y>E&&(_*=E/y,v*=E/y),a.fillStyle=l[p.team],a.beginPath(),a.arc(s+_,s+v,p.team===2?6:8,0,7),a.fill()}a.fillStyle="#fff",a.beginPath(),a.moveTo(s,s-13),a.lineTo(s-9,s+10),a.lineTo(s,s+5),a.lineTo(s+9,s+10),a.fill(),a.restore(),a.strokeStyle="rgba(238,241,238,0.5)",a.lineWidth=3,a.beginPath(),a.arc(s,s,o,0,7),a.stroke()}}mapScreen(t){let e=Rt("div","mapscr",this.root),i=Rt("div","mapbox",e),n=Rt("canvas","",i),s=n.getContext("2d"),o=Rt("div","mapside",e),a=n.width=n.height=760,l=a/(2*t.view),c=R=>(R+t.view)*l;document.body.classList.add("mapopen"),Rt("div","maph",o,t.spawn?"Where do you go in?":"Battle map");let h=Rt("div","maplist",o),u=Rt("div","mapfoot",o),d=Rt("div","cta",u,t.spawn?"Go":"Back to the fight"),f={},m={},x=["#8cc8f5","#ff8068","#eef1ee"],g=null,p=0,_=t.state(),v=R=>{!t.spawn||_.points.find(b=>b.id===R)&&!t.state().points.find(b=>b.id===R).ok||(g=R,S(!0))},y=t.spawn?[{id:"base",name:"Base",x:_.base.x,z:_.base.z},..._.points]:_.points;for(let R of y){let C=f[R.id]=Rt("div","maprow",h,`<b>${R.id==="base"?"":R.id}</b><span>${R.name}</span><em></em>`);C.onclick=()=>v(R.id);let b=m[R.id]=Rt("div","pin",i,R.id==="base"?"Base":R.id);b.style.left=c(R.x)/a*100+"%",b.style.top=c(R.z)/a*100+"%",b.onclick=()=>v(R.id)}if(t.spawn&&t.cls){let R=Rt("div","clsrow",u),C={},b=()=>{for(let M in C)C[M].className=t.cls.get()===M?"on":""};for(let M in t.cls.list)C[M]=Rt("div","",R,`<i>${Xi[t.cls.list[M].icon]}</i>${t.cls.list[M].name}`),C[M].onclick=()=>{t.cls.set(M),b()};b()}d.onclick=()=>t.done(g);let E=document.createElement("canvas");E.width=E.height=a;{let R=E.getContext("2d"),C=t.map.img,b=C.width/t.map.size;R.drawImage(C,(t.map.size/2-t.view)*b,(t.map.size/2-t.view)*b,2*t.view*b,2*t.view*b,0,0,a,a),R.fillStyle="rgba(238,241,238,.9)";for(let M of t.map.prints)R.fillRect(c(M.x0),c(M.z0),Math.max(1.5,(M.x1-M.x0)*l),Math.max(1.5,(M.z1-M.z0)*l))}let S=R=>{let C=performance.now();if(!R&&C-p<200)return;p=C;let b=t.state();s.drawImage(E,0,0);for(let M of b.points)s.lineWidth=4,s.strokeStyle=x[M.owner<0?2:M.owner],s.beginPath(),s.arc(c(M.x),c(M.z),M.r*l,0,7),s.stroke(),s.globalAlpha=.22,s.fillStyle=s.strokeStyle,s.fill(),s.globalAlpha=1;for(let M of b.units)s.fillStyle=x[M.team],s.strokeStyle="#182024",s.lineWidth=1.5,s.beginPath(),s.arc(c(M.x),c(M.z),5.5,0,7),s.fill(),s.stroke();if(b.me&&(s.save(),s.translate(c(b.me.x),c(b.me.z)),s.rotate(-b.me.yaw),s.fillStyle="#f6b91a",s.strokeStyle="#182024",s.lineWidth=2,s.beginPath(),s.moveTo(0,-15),s.lineTo(-10,11),s.lineTo(0,6),s.lineTo(10,11),s.closePath(),s.fill(),s.stroke(),s.restore()),t.spawn&&(!g||g!=="base"&&!b.points.find(M=>M.id===g).ok)){let M=b.points.filter(A=>A.ok);g=M.length?M.sort((A,B)=>Math.hypot(A.x,A.z)-Math.hypot(B.x,B.z))[0].id:"base"}for(let M of y){let A=b.points.find(Z=>Z.id===M.id),B=A?A.owner:0,P=A?A.fight?"Fighting":A.owner===0?t.spawn&&!A.ok?"Enemies near":"Ours":A.owner===1?"Enemy":"Nobody":"Always free",O=" o"+B+(t.spawn&&g===M.id?" sel":"")+(t.spawn&&A&&!A.ok?" no":"");f[M.id].className="maprow"+O,Ue(f[M.id].lastChild,P),m[M.id].className="pin"+O}t.spawn&&(Ue(d,b.wait>0?"Go in "+Math.ceil(b.wait):"Go"),d.classList.toggle("wait",b.wait>0))};return S(!0),{tick:()=>S(!1),remove:()=>{document.body.classList.remove("mapopen"),e.remove()}}}airHud(){let t=Rt("div","hud air",this.root),e='<s class="hz" style="top:0"></s>';for(let h=10;h<=80;h+=10)e+=`<s data-d="${h}" data-y="${-h}"></s><s class="neg" data-d="-${h}" data-y="${h}"></s>`;t.innerHTML=`<div class="ladder"><div data-k="lad">${e}</div></div><div class="seeker"></div>
      <div class="tape left"><b data-k="speed"></b><span>knots</span><span data-k="g"></span></div><div class="tape right"><b data-k="alt"></b><span>metres</span></div>
      <div class="hdg" data-k="hdg"></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div><div class="bandits" data-k="ban"></div><div class="kills" data-k="kills"></div>
      <div class="warnbox" data-k="warn"></div><div class="pipper" data-k="pip"></div><div class="fpm" data-k="fpm"><i></i></div>`;let i={};t.querySelectorAll("[data-k]").forEach(h=>i[h.dataset.k]=h);let n=this.makeRadar(t,6e3),s=[],o=this.game.input.jb,a=[...i.lad.querySelectorAll("[data-y]")],l=0,c=(h,u)=>{h.style.display=u.behind?"none":"",h.style.transform=`translate(${u.x}px,${u.y}px)`};return{set:h=>{Ue(i.speed,h.speed),Ue(i.alt,h.alt),Ue(i.hdg,String(h.hdg).padStart(3,"0")),Ue(i.g,h.g+" G"),o.gun.count(h.ammo),o.msl.count(h.msl),o.flr.count(h.flr),Ue(i.kills,h.kills?h.kills+(h.kills===1?" kill":" kills"):""),Ue(i.ban,h.wave?"Wave "+h.wave:h.left>0?h.left+(h.left===1?" bandit left":" bandits left"):""),i.hp.style.width=h.hp+"%",i.hpb.className="bar"+(h.hp<40?" low":"");let u=h.warn?"Missile":h.pullup?"Pull up":h.stall?"Stall":"";Ue(i.warn,u),i.warn.className="warnbox"+(u?" on":"")},ladder:(h,u,d)=>{if(Math.abs(d-l)>.05){l=d;for(let f of a)f.style.top=f.dataset.y*d+"px"}i.lad.style.transform=`rotate(${h}rad) translateY(${u*d}px)`},pipper:h=>c(i.pip,h),fpm:h=>c(i.fpm,h),targets:h=>{for(;s.length<h.length;)s.push(Rt("div","tbox",t,"<span></span>"));s.forEach((u,d)=>{let f=h[d];if(!f){u.style.display="none";return}u.style.display="";let m=f.x,x=f.y,g=innerWidth,p=innerHeight,_=f.behind||m<0||x<0||m>g||x>p;if(_){let v=m-g/2,y=x-p/2;f.behind&&(v=-v,y=-y);let E=Math.atan2(y,v);m=g/2+Math.cos(E)*p*.58,x=p/2+Math.sin(E)*p*.34,u.style.setProperty("--a",E+Math.PI/2+"rad")}u.className="tbox"+(_?" off":"")+(f.lock===2?" locked":f.lock===1?" seek":"")+(f.sel?" sel":"")+(f.dead?" dead":""),u.style.transform=`translate(${m}px,${x}px)`,Ue(u.firstChild,(f.dist/1e3).toFixed(1)+" km")})},radar:n,remove:()=>t.remove()}}groundHud(){let t=Rt("div","hud gnd",this.root),e="";for(let l=-360;l<=720;l+=15){let c=(l%360+360)%360,h={0:"N",90:"E",180:"S",270:"W"}[c];e+=`<span class="${h?"cdl":c%45?"tk":""}">${h||(c%45?"":c)}</span>`}t.innerHTML=`<div class="vignette" data-k="vig"></div><div class="suppfx" data-k="sup"></div>
      <div class="xhair" data-k="x"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="compass"><div class="cstrip" data-k="strip">${e}</div><div class="cmark"></div></div>
      <div class="force" data-k="force"><span class="u" data-k="us"></span><div><i data-k="ub"></i><i data-k="tb"></i></div><span class="t" data-k="them"></span></div>
      <div class="pts" data-k="pts"></div><div class="capb" data-k="cap"><span data-k="capt"></span><div class="bar"><i data-k="capf"></i></div></div>
      <div class="roster" data-k="ros"></div><div class="kills" data-k="kills"></div>
      <div class="imp" data-k="imp"><i></i><span data-k="impd"></span></div><div class="scope" data-k="scope"></div>
      <div class="vitals"><em data-k="gun"></em><div class="row"><b data-k="ammo"></b><small data-k="res"></small></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div></div>
      <div class="relbar bar" data-k="rel"><i data-k="relf"></i></div>
      <div class="downbox" data-k="down"><b data-k="dt"></b><span data-k="ds"></span></div>`;let i={};t.querySelectorAll("[data-k]").forEach(l=>i[l.dataset.k]=l);let n=this.makeRadar(t,110),s=[],o=[],a=this.game.input.gb;return{set:l=>{if(i.x.style.setProperty("--s",Math.min(60,l.spread)+"px"),i.x.style.display=l.ads||l.rocket||l.dead||l.downed?"none":"",i.strip.style.transform=`translateX(${-(l.heading+360)*(40/15)}px)`,Ue(i.ammo,l.ammo),Ue(i.res,l.reserve),i.ammo.className=l.ammo<=6?"low":"",Ue(i.gun,l.gun),i.scope.style.display=l.scope?"":"none",t._sc!==l.scope&&(t._sc=l.scope,t.classList.toggle("scoped",!!l.scope)),a.nade.count(l.nades),a.nade.icon(l.smoke?"smoke":"nade"),a.crouch.icon(l.crouch?"stand":"crouch"),a.ads.e.classList.toggle("cur",l.ads),i.hp.style.width=l.hp+"%",i.hpb.className="bar"+(l.hp<35?" low":""),i.force.className="force"+(l.battle?"":" wv"),l.battle?(Ue(i.us,l.battle.us),Ue(i.them,l.battle.them),i.ub.style.flex=l.battle.us,i.tb.style.flex=l.battle.them):(Ue(i.us,"Wave "+l.wave),Ue(i.them,l.enemies+" left")),Ue(i.kills,l.kills?l.kills+(l.kills===1?" kill":" kills"):""),a.map.e.style.display=l.cq?"":"none",l.cq){let d=l.cq.points.map(f=>`<b class="o${f.owner}${f.n[0]&&f.n[1]?" hot":""}">${f.id}</b>`).join("");i.pts._h!==d&&(i.pts._h=d,i.pts.innerHTML=d)}let c=l.cq&&l.cq.here;if(i.cap.style.display=c&&!(c.owner===0&&c.p>=1)?"":"none",c){let d=c.n;Ue(i.capt,d[0]&&d[1]?d[0]>d[1]?`Pushing them out of ${c.name}`:d[0]<d[1]?`Outnumbered at ${c.name}`:`Fighting over ${c.name}`:`Taking ${c.name}`),i.capf.style.width=Math.abs(c.p)*100+"%",i.capf.style.background=c.p<0?"var(--them)":"var(--us)"}let h=l.revProg>0?l.revProg:l.reload;i.rel.style.display=h>0?"":"none",h>0&&(i.relf.style.width=h*100+"%"),i.vig.style.opacity=l.dead?.85:l.downed?.75:Math.max(0,(60-l.hp)/60)*.8,i.sup.style.opacity=Math.min(.9,l.supp*1.1),i.down.style.display=l.downed?"":"none",l.downed&&(Ue(i.dt,"Wounded, "+l.bleed+" s"),Ue(i.ds,l.beingRevived?"You are being patched up":"Hold on, a squadmate is coming"));let u=l.roster.map(d=>`<div class="rm ${d.state}">${d.name}</div>`).join("");i.ros._h!==u&&(i.ros._h=u,i.ros.innerHTML=u)},radar:n,impact:l=>{i.imp.style.display=l?"":"none",l&&(i.imp.style.transform=`translate(${l.x}px,${l.y}px)`,i.imp.className="imp"+(l.foe?" foe":"")+(l.near?" near":""),Ue(i.impd,l.near?"Too close":l.d+" m"))},points:l=>{for(;o.length<l.length;)o.push(Rt("div","ptm",t,"<b></b><span></span>"));o.forEach((c,h)=>{let u=l[h],d=!u||u.behind||u.d<25;c.style.display=d?"none":"",!d&&(c.className="ptm o"+u.owner,c.style.transform=`translate(${u.x}px,${u.y}px)`,Ue(c.firstChild,u.id),Ue(c.lastChild,u.d+" m"))})},markers:l=>{for(;s.length<l.length;)s.push(Rt("div","cmk",t,"<span></span>"));s.forEach((c,h)=>{let u=l[h];if(!u||u.behind){c.style.display="none";return}c.style.display="",c.style.opacity=u.a,c.className="cmk"+(u.order?" ord":"")+(u.old?" old":""),c.style.transform=`translate(${u.x}px,${u.y}px)`,Ue(c.firstChild,u.mute?"":u.d+" m")})},remove:()=>t.remove()}}};function Os(r=1){let t=new Uint8Array(512),e=new Uint8Array(256);for(let h=0;h<256;h++)e[h]=h;let i=r>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let h=255;h>0;h--){let u=Math.floor(n()*(h+1)),d=e[h];e[h]=e[u],e[u]=d}for(let h=0;h<512;h++)t[h]=e[h&255];let s=(h,u,d)=>{switch(h&7){case 0:return u+d;case 1:return-u+d;case 2:return u-d;case 3:return-u-d;case 4:return u;case 5:return-u;case 6:return d;default:return-d}},o=h=>h*h*h*(h*(h*6-15)+10);function a(h,u){let d=Math.floor(h)&255,f=Math.floor(u)&255,m=h-Math.floor(h),x=u-Math.floor(u),g=o(m),p=o(x),_=t[t[d]+f],v=t[t[d]+f+1],y=t[t[d+1]+f],E=t[t[d+1]+f+1],S=s(_,m,x)+g*(s(y,m-1,x)-s(_,m,x)),R=s(v,m,x-1)+g*(s(E,m-1,x-1)-s(v,m,x-1));return(S+p*(R-S))*.7071}function l(h,u,d=5,f=2,m=.5){let x=1,g=1,p=0,_=0;for(let v=0;v<d;v++)p+=x*a(h*g,u*g),_+=x,x*=m,g*=f;return p/_}function c(h,u,d=5){let f=1,m=1,x=0,g=0;for(let p=0;p<d;p++){let _=1-Math.abs(a(h*m,u*m));x+=f*_*_,g+=f,f*=.5,m*=2}return x/g}return{noise:a,fbm:l,ridged:c,rnd:n}}function Jn(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Bx(){let r=document.createElement("canvas");r.width=r.height=64;let t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Vi(r)}var ra=class{constructor(t,e,i){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.rgb=new Float32Array(t*3),this.drag=new Float32Array(t),this.rise=new Float32Array(t);let n=new Re;n.setAttribute("position",new ye(this.pos,3).setUsage(Wo)),n.setAttribute("color",new ye(this.col,4).setUsage(Wo)),n.setAttribute("size",new ye(this.size,1).setUsage(Wo));let s=new ui({uniforms:{map:{value:i},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform sampler2D map; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }",transparent:!0,depthWrite:!1,blending:e?En:bn});this.points=new Ao(n,s),this.points.frustumCulled=!1,n.setDrawRange(0,0)}emit(t,e,i,n,s,o,a=1,l=.5,c=0){let h=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[h*3]=t.x,this.pos[h*3+1]=t.y,this.pos[h*3+2]=t.z,this.vel[h*3]=e.x,this.vel[h*3+1]=e.y,this.vel[h*3+2]=e.z,this.life[h]=0,this.maxLife[h]=i,this.s0[h]=n,this.s1[h]=s,this.a0[h]=a,this.rgb[h*3]=o.r,this.rgb[h*3+1]=o.g,this.rgb[h*3+2]=o.b,this.drag[h]=l,this.rise[h]=c}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){this.copy(this.n-1,e),this.n--;continue}let n=Math.exp(-this.drag[e]*t);this.vel[e*3]*=n,this.vel[e*3+1]=this.vel[e*3+1]*n+this.rise[e]*t,this.vel[e*3+2]*=n,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let s=this.life[e]/this.maxLife[e];this.size[e]=this.s0[e]+(this.s1[e]-this.s0[e])*s,this.col[e*4]=this.rgb[e*3],this.col[e*4+1]=this.rgb[e*3+1],this.col[e*4+2]=this.rgb[e*3+2],this.col[e*4+3]=this.a0[e]*(1-s)*Math.min(1,s*12+.3),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=i.attributes.size.needsUpdate=!0}copy(t,e){for(let i=0;i<3;i++)this.pos[e*3+i]=this.pos[t*3+i],this.vel[e*3+i]=this.vel[t*3+i],this.rgb[e*3+i]=this.rgb[t*3+i];this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.s0[e]=this.s0[t],this.s1[e]=this.s1[t],this.a0[e]=this.a0[t],this.drag[e]=this.drag[t],this.rise[e]=this.rise[t]}clear(){this.n=0,this.points.geometry.setDrawRange(0,0)}},Bs=class{constructor(t,e,i){this.max=t,this.list=[];let n=new De(i,i,1);n.translate(0,0,.5),this.mesh=new fi(n,new Ge({color:e,transparent:!0,opacity:.95,blending:En,depthWrite:!1,fog:!1}),t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new he,this.q=new Le,this.s=new I,this.z=new I(0,0,-1)}sync(t){let e=0;for(let i of t){if(!i.tracer||e>=this.max)continue;let n=i.vel.length();n<1||(this.q.setFromUnitVectors(this.z,this.s.copy(i.vel).divideScalar(n)),this.s.set(1,1,Math.min(i.len||30,n*.03)),this.m.compose(i.pos,this.q,this.s),this.mesh.setMatrixAt(e++,this.m))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},Hs=class{constructor(t){let e=Bx();this.fire=new ra(2500,!0,e),this.smoke=new ra(3e3,!1,e),t.add(this.smoke.points,this.fire.points),this.tmp=new I,this.c=new Wt,this.shake=0,this.debMax=180,this.deb=[],this.debMesh=new fi(new De(1,1,1),new de({color:3814704}),this.debMax),this.debMesh.count=0,this.debMesh.frustumCulled=!1,t.add(this.debMesh),this.m4=new he,this.q=new Le,this.e=new qe,this.sv=new I;let i=new Rn(.82,1,40);i.rotateX(-Math.PI/2),this.rings=[];for(let c=0;c<6;c++){let h=new Gt(i,new Ge({color:16773853,transparent:!0,opacity:0,depthWrite:!1,side:Ne,fog:!1}));h.visible=!1,t.add(h),this.rings.push({m:h,t:1,max:1,size:1})}let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(15,12,10,0.95)"),o.addColorStop(.55,"rgba(25,20,16,0.7)"),o.addColorStop(1,"rgba(30,25,20,0)"),s.fillStyle=o,s.fillRect(0,0,64,64);let a=new Vi(n),l=new di(1,1);l.rotateX(-Math.PI/2),this.scorch=[],this.scorchI=0;for(let c=0;c<24;c++){let h=new Gt(l,new Ge({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.visible=!1,t.add(h),this.scorch.push(h)}}setGround(t){this.groundFn=t}addShake(t,e,i){let n=t.distanceTo(i);this.shake=Math.min(1.5,this.shake+e*30/(10+n*n*.05))}setScale(t,e){let i=t/(2*Math.tan(e*Math.PI/360));this.fire.points.material.uniforms.scale.value=i,this.smoke.points.material.uniforms.scale.value=i}update(t){this.fire.update(t),this.smoke.update(t),this.shake*=Math.exp(-t*4);let e=0;for(let i=this.deb.length-1;i>=0;i--){let n=this.deb[i];if(n.life-=t,n.life<=0){this.deb.splice(i,1);continue}if(n.vel.y-=9.81*t,n.pos.addScaledVector(n.vel,t),n.rot.x+=n.spin.x*t,n.rot.y+=n.spin.y*t,this.groundFn){let s=this.groundFn(n.pos.x,n.pos.z)+n.s*.4;n.pos.y<s&&(n.pos.y=s,n.vel.y*=-.3,n.vel.x*=.5,n.vel.z*=.5,n.spin.multiplyScalar(.5))}}for(let i of this.deb){if(e>=this.debMax)break;this.e.set(i.rot.x,i.rot.y,0),this.q.setFromEuler(this.e),this.sv.setScalar(i.s*Math.min(1,i.life*2)),this.m4.compose(i.pos,this.q,this.sv),this.debMesh.setMatrixAt(e++,this.m4)}this.debMesh.count=e,this.debMesh.instanceMatrix.needsUpdate=!0;for(let i of this.rings){if(i.t>=i.max){i.m.visible=!1;continue}i.t+=t;let n=i.t/i.max;i.m.scale.setScalar(i.size*(.5+n*9)),i.m.material.opacity=.55*(1-n)*(1-n)}}clear(){this.fire.clear(),this.smoke.clear(),this.deb.length=0,this.debMesh.count=0}rand(t,e){return t.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}explosion(t,e=1,i=null,n={}){let s=this.tmp,o=this.c,a=n.ground;o.setRGB(1,.92,.75),this.fire.emit(t,s.set(0,0,0),.12,18*e,30*e,o,1,0);for(let l=0;l<30*e;l++)this.rand(s,46*e),a&&(s.y=Math.abs(s.y)*.8),i&&s.addScaledVector(i,.3),o.setHSL(.05+Math.random()*.07,1,.45+Math.random()*.25),this.fire.emit(t,s,.35+Math.random()*.5,3.5*e,11*e,o,1,3.2);for(let l=0;l<16*e;l++)this.rand(s,170*e),a&&(s.y=Math.abs(s.y)),o.setRGB(1,.78,.4),this.fire.emit(t,s,.45+Math.random()*.4,.9,.3,o,1,1.2,-9);for(let l=0;l<22*e;l++){this.rand(s,22*e),a&&(s.y=Math.abs(s.y)*.6+4*e),i&&s.addScaledVector(i,.15);let c=.12+Math.random()*.18;o.setRGB(c,c*.95,c*.9),this.smoke.emit(t,s,4+Math.random()*5,5*e,22*e,o,.8,.9,1.6)}if(a){for(let u=0;u<26*e;u++){let d=Math.random()*Math.PI*2,f=(20+Math.random()*18)*e;s.set(Math.cos(d)*f,1+Math.random()*2,Math.sin(d)*f),o.setRGB(.55,.5,.42),this.smoke.emit(t,s,2.5+Math.random()*2,2.5*e,10*e,o,.55,2.2,.3)}for(let u=0;u<14*e&&this.deb.length<this.debMax;u++)this.deb.push({pos:t.clone(),vel:this.rand(new I,26*e).setY((8+Math.random()*16)*e),rot:new I(Math.random()*6,Math.random()*6,0),spin:this.rand(new I,18),s:.12+Math.random()*.35*e,life:4+Math.random()*3});let l=this.rings.find(u=>u.t>=u.max)||this.rings[0];l.t=0,l.max=.45,l.size=e,l.m.position.set(t.x,t.y+.3,t.z),l.m.visible=!0;let c=this.scorch[this.scorchI++%this.scorch.length],h=this.groundFn?this.groundFn(t.x,t.z):t.y;c.position.set(t.x,h+.06,t.z),c.scale.setScalar(5*e+Math.random()*2),c.rotation.y=Math.random()*6,c.visible=!0}n.cam&&this.addShake(t,e,n.cam)}smallBlast(t,e=1){let i=this.tmp,n=this.c;for(let s=0;s<10;s++)this.rand(i,8*e),n.setHSL(.07,1,.55),this.fire.emit(t,i,.25,1.2*e,3*e,n,1,3);for(let s=0;s<12;s++)this.rand(i,5*e),i.y=Math.abs(i.y),n.setRGB(.35,.32,.28),this.smoke.emit(t,i,1.6,1.5*e,6*e,n,.7,1.5,.8)}smokeScreen(t,e){for(let i=0;i<3;i++){let n=Math.random()*6.283,s=Math.sqrt(Math.random())*e*.75,o=.72+Math.random()*.14;this.c.setRGB(o,o,o),this.sv.set(t.x+Math.cos(n)*s,t.y+.5+Math.random()*e*.45,t.z+Math.sin(n)*s),this.smoke.emit(this.sv,this.rand(this.tmp,.7),5.5,e*1.3,e*2.3,this.c,1.5,.6,.05)}}trailSmoke(t,e,i=.5,n=.85){this.c.setRGB(n,n,n),this.smoke.emit(t,this.rand(this.tmp,1.5),2.2,e,e*3.5,this.c,i,.5,.5)}trailFire(t,e){this.c.setHSL(.08,1,.6),this.fire.emit(t,this.rand(this.tmp,3),.18,e,e*.4,this.c,1,1)}flareGlow(t){this.c.setRGB(1,.85,.6),this.fire.emit(t,this.rand(this.tmp,2),.12,6,2,this.c,1,1)}dust(t,e=1,i="dirt"){let n=this.tmp,s=i==="wall"?[.72,.68,.6]:[.5,.44,.34];for(let o=0;o<6;o++)this.rand(n,3*e),n.y=Math.abs(n.y)*1.8,this.c.setRGB(s[0],s[1],s[2]),this.smoke.emit(t,n,.7+Math.random()*.5,.2*e,1*e,this.c,.65,3,-2);for(let o=0;o<3;o++)this.rand(n,6*e),n.y=Math.abs(n.y)*2+2,this.c.setRGB(s[0]*.7,s[1]*.7,s[2]*.7),this.fire.points&&this.smoke.emit(t,n,.5,.08*e,.08*e,this.c,1,.5,-9.8)}spark(t){for(let e=0;e<4;e++)this.rand(this.tmp,8),this.c.setRGB(1,.8,.4),this.fire.emit(t,this.tmp,.15,.25,.1,this.c,1,2)}blood(t){for(let e=0;e<5;e++)this.rand(this.tmp,2.5),this.c.setRGB(.45,.04,.03),this.smoke.emit(t,this.tmp,.5,.15,.5,this.c,.9,3,-6)}muzzle(t,e=1,i=null,n=!0){this.c.setRGB(1,.78,.4),this.fire.emit(t,this.tmp.set(0,0,0),.045,.55*e,.9*e,this.c,1,0),i&&(this.c.setRGB(1,.6,.25),this.fire.emit(t,this.tmp.copy(i).multiplyScalar(6),.04,.35*e,.5*e,this.c,1,0)),n&&(this.c.setRGB(.6,.6,.6),this.smoke.emit(t,this.rand(this.tmp,.6).setY(.5),.8,.16*e,.6*e,this.c,.25,1.5,.4))}};var hn=9.81,Hx=1.94384,be={x:-1800,z:1200,len:2600,wid:45,h:40},He=(r,t,e)=>r<t?t:r>e?e:r,Hu=(r,t,e)=>{let i=He((e-r)/(t-r),0,1);return i*i*(3-2*i)},We=new I,Yi=new I,Kn=new I,pi=new Le,aa=new Le,Vu=new I(1,0,0),oa=new I(0,1,0),Vx=new I(0,0,1),Tr=class{constructor(t,e,i,n=i?0:1){this.mode=t,this.isPlayer=i,this.team=n,this.mesh=Lu(e),t.scene.add(this.mesh),this.pos=new I,this.vel=new I,this.q=new Le,this.fwd=new I,this.up=new I,this.right=new I,this.inp={pitch:0,roll:0,yaw:0,throttle:.75},this.reset()}reset(){this.hp=100,this.alive=!0,this.dead=!1,this.deadT=0,this.grounded=!1,this.missiles=6,this.flares=30,this.ammo=510,this.gunT=0,this.flareT=0,this.g=1,this.stall=!1,this.spin=new I,this.mesh.visible=!0,this.mesh.userData.missiles.forEach(t=>t.visible=!0),this.lastHitBy=null,this.smokeT=0}place(t,e,i){this.pos.copy(t),this.q.setFromAxisAngle(oa,e),this.updateAxes(),this.vel.copy(this.fwd).multiplyScalar(i),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q)}updateAxes(){this.fwd.set(0,0,-1).applyQuaternion(this.q),this.up.set(0,1,0).applyQuaternion(this.q),this.right.set(1,0,0).applyQuaternion(this.q)}get speed(){return this.vel.length()}groundAt(t,e){return Math.max(this.mode.terrain.height(t,e),0)}physics(t){let e=this.inp,i=Math.max(this.speed,.1),n=He((i-45)/70,0,1);this.stall=!this.grounded&&i<58;let s=e.pitch,o=e.roll,a=e.yaw;this.dead&&(s=.2,o=this.spin.x,a=.3);let l=this.grounded?s*1.2:s*Math.min(1.4*(.3+.7*n),9.5*hn/i),c=-o*3.3*(.35+.65*n),h=-a*.4*(.3+.7*n);if(this.grounded?(pi.setFromAxisAngle(oa,(-o*.5+-a*.4)*He(i/30,0,1)*t),this.q.premultiply(pi),s>0&&i>70&&(pi.setFromAxisAngle(Vu,l*.5*t),this.q.multiply(pi))):(pi.setFromAxisAngle(Vu,l*t),this.q.multiply(pi),pi.setFromAxisAngle(Vx,c*t),this.q.multiply(pi),pi.setFromAxisAngle(oa,h*t),this.q.multiply(pi)),this.updateAxes(),!this.grounded){let v=We.copy(this.vel).divideScalar(i),y=(this.stall?1.6:.25)*t;pi.setFromUnitVectors(this.fwd,v),aa.identity().slerp(pi,He(y,0,1)),this.q.premultiply(aa)}this.q.normalize(),this.updateAxes();let u=e.throttle>.92&&!this.dead,d=this.dead?0:Math.min(e.throttle,.92)/.92*6.8+(u?5.2:0),f=74e-6*i*i*(this.grounded&&e.throttle<.05?3:1),m=Yi.copy(this.vel);this.vel.addScaledVector(this.fwd,d*t),this.vel.addScaledVector(We.copy(this.vel).normalize(),-f*t),this.grounded||(this.vel.y-=hn*t,this.dead||this.vel.addScaledVector(this.up,hn*Math.max(0,this.up.y)*n*n*t));let x=this.vel.length();if(x>1&&!this.grounded){let v=We.copy(this.vel).divideScalar(x),y=Math.acos(He(v.dot(this.fwd),-1,1)),E=(this.dead?.2:3.2)*n*n+.05,S=Math.min(y,y*(1-Math.exp(-E*t)));y>1e-5&&(Kn.crossVectors(v,this.fwd).normalize(),pi.setFromAxisAngle(Kn,S),this.vel.applyQuaternion(pi),this.vel.multiplyScalar(1-S*.12))}let g=m.sub(this.vel).multiplyScalar(-1/t);if(g.y+=hn,this.g+=(g.dot(this.up)/hn-this.g)*He(t*6,0,1),this.grounded){let v=this.vel.dot(this.fwd),y=e.throttle<.05?6:.4,E=Math.max(0,v-Math.sign(v)*y*t);this.vel.copy(this.fwd).multiplyScalar(E),this.vel.y=Math.max(0,this.vel.y);let S=new qe().setFromQuaternion(this.q,"YXZ");S.z*=Math.exp(-6*t),S.x<0&&(S.x=0),this.q.setFromEuler(S),S.x>.06&&E>75&&(this.grounded=!1)}this.pos.addScaledVector(this.vel,t);let p=this.groundAt(this.pos.x,this.pos.z),_=1.7;if(this.pos.y<p+_){let v=Math.abs(this.pos.x-be.x)<be.wid/2+5&&Math.abs(this.pos.z-be.z)<be.len/2,y=new qe().setFromQuaternion(this.q,"YXZ");!this.dead&&v&&this.vel.y>-7&&Math.abs(y.z)<.4&&y.x>-.08&&y.x<.4?(this.pos.y=p+_,this.grounded||this.mode.onLand(this),this.grounded=!0,this.vel.y=0):(this.pos.y=p+_,this.crash())}this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q),Du(this.mesh,this.dead?0:e.throttle,u,this.mode.time),this.ab=u,this.smokeT-=t,(this.hp<55||this.dead)&&this.smokeT<=0&&(this.smokeT=this.dead?.03:.06,We.copy(this.fwd).multiplyScalar(6).negate().add(this.pos),this.mode.fx.trailSmoke(We,this.dead?6:3.5,this.dead?.8:.45,this.dead?.15:.35),(this.dead||this.hp<25)&&this.mode.fx.trailFire(We,this.dead?5:3))}damage(t,e){this.dead||(this.hp-=t,this.lastHitBy=e,this.isPlayer&&window.buzz&&window.buzz(t>30?250:30),this.hp<=0&&this.kill(e))}kill(t){this.dead||(this.hp=0,this.dead=!0,this.spin.x=(Math.random()<.5?-1:1)*(.5+Math.random()*.8),this.mode.fx.explosion(this.pos,1.2,this.vel,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,1.6),this.mode.onKill(this,t))}crash(){this.alive&&(this.alive=!1,this.dead=!0,this.mesh.visible=!1,this.vel.set(0,0,0),this.mode.fx.explosion(this.pos,2,null,{ground:!0,cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,2.2),this.hp>0&&(this.hp=0,this.mode.onKill(this,this.lastHitBy)),this.mode.onCrash(this))}fireGun(t){if(this.gunT-=t,this.gunT>0||this.ammo<=0||this.dead)return!1;this.gunT=.05,this.ammo=Math.max(0,this.ammo-5);let e=.004;We.copy(this.fwd).add(Yi.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)).normalize();let i=Yi.copy(this.pos).addScaledVector(this.fwd,8).addScaledVector(this.right,.9);return this.mode.bullets.push({pos:i.clone(),prev:i.clone(),vel:We.clone().multiplyScalar(1050).add(this.vel),life:2.2,owner:this,tracer:!0,len:26}),this.mode.fx.muzzle(i,2.5),!0}fireMissile(t){if(this.missiles<=0||this.dead)return!1;this.missiles--;let e=this.mesh.userData.missiles[this.missiles];e&&(e.visible=!1);let i=new Oc(this.mode,this,t);return i.pos.copy(e?e.getWorldPosition(We):this.pos).addScaledVector(this.up,-.6),i.vel.copy(this.vel).addScaledVector(this.up,-6),this.mode.missiles.push(i),this.mode.audio.launch(),!0}dropFlares(){if(!(this.flares<=0||this.dead||this.flareT>0)){this.flareT=.35,this.flares-=2;for(let t of[-1,1]){let e={pos:this.pos.clone().addScaledVector(this.fwd,-6),vel:this.vel.clone().multiplyScalar(.6).addScaledVector(this.right,t*22).addScaledVector(this.up,-14),life:3.5,owner:this,isFlare:!0};this.mode.flares.push(e);for(let i of this.mode.missiles)i.target===this&&i.pos.distanceTo(this.pos)<3500&&Math.random()<.42&&(i.target=e)}this.mode.audio.flare()}}},Oc=class{constructor(t,e,i){this.mode=t,this.owner=e,this.target=i,this.pos=new I,this.vel=new I,this.life=14,this.burn=3.2,this.minD=1e9,this.armed=.35,this.mesh=Uu(),t.scene.add(this.mesh)}update(t){this.life-=t,this.armed-=t;let e=this.vel.length(),i=We.copy(this.vel).divideScalar(Math.max(e,1));this.burn>0&&(this.burn-=t,this.vel.addScaledVector(i,260*t)),this.vel.addScaledVector(i,-22e-5*e*e*t),this.vel.y-=hn*t*.3;let n=this.target;if(n&&(n.isFlare?n.life>0:!n.dead)){let s=Yi.copy(n.pos).sub(this.pos),o=s.length();if(i.dot(s)/o<Math.cos(1.1))this.target=null;else if(this.armed<.15){let a=Kn.copy(n.vel).sub(this.vel),l=new I().crossVectors(s,a).divideScalar(Math.max(o*o,1)),c=new I().crossVectors(l,this.vel).multiplyScalar(4.2);c.addScaledVector(i,-c.dot(i));let h=38*hn;if(c.length()>h&&c.setLength(h),this.vel.addScaledVector(c,t),n.isFlare){if(o<10)return this.detonate(null,99)}else if(o<this.minD&&(this.minD=o),o<12||o>this.minD+2&&this.minD<26)return this.detonate(n,Math.min(o,this.minD))}}return this.pos.addScaledVector(this.vel,t),this.mesh.position.copy(this.pos),this.mesh.quaternion.setFromUnitVectors(Yi.set(0,0,-1),We.copy(this.vel).normalize()),this.burn>0&&(this.mode.fx.trailSmoke(this.pos,1.8,.55,.92),this.mode.fx.trailFire(this.pos,1.6)),this.pos.y<Math.max(this.mode.terrain.height(this.pos.x,this.pos.z),0)||this.life<=0?this.detonate(null,99):!0}detonate(t,e){return this.mode.fx.explosion(this.pos,.6,null,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,.9),t&&!t.dead&&t.damage(e<10?110:75,this.owner),this.mode.scene.remove(this.mesh),!1}},la=class{constructor(t,e){this.d=new I,this.t1=new I,this.t2=new I,this.t3=new I,this.ac=t,this.skill=e,this.lock=0,this.mslCd=6+Math.random()*6,this.jinkT=0,this.jink=0,this.target=null,this.reTarget=0}update(t,e){let i=this.ac,n=i.inp;if(i.dead)return;if(this.reTarget-=t,!this.target||this.target.dead||this.reTarget<=0){this.reTarget=4;let y=null,E=1e9;for(let S of e.planes)if(S.team!==i.team&&!S.dead){let R=S.pos.distanceTo(i.pos);R<E&&(E=R,y=S)}this.target=y}let s=this.target,o=this.t1,a=this.t2,l=this.t3,c=this.d.set(0,.15,0).add(i.fwd).normalize(),h=.85,u=!1;if(s){let y=o.copy(s.pos).sub(i.pos),E=y.length(),S=E/(i.speed+1050),R=a.copy(s.pos).addScaledVector(s.vel,S*.95).sub(i.pos);c.copy(E<1600?R:y).normalize();let C=Math.acos(He(i.fwd.dot(c),-1,1));h=E>1800||i.speed<190?1:.88,E<950&&C<.05*(1.2-this.skill*.4)&&E>60&&(u=!0);let b=Math.acos(He(i.fwd.dot(y.normalize()),-1,1));E>700&&E<3800&&b<.35?this.lock+=t:this.lock=Math.max(0,this.lock-t*2),this.mslCd-=t,this.lock>2.2&&this.mslCd<=0&&i.missiles>4-Math.round(this.skill*2)&&(i.fireMissile(s),this.mslCd=14+Math.random()*10,this.lock=0)}let d=null;for(let y of e.missiles)if(y.target===i&&y.pos.distanceTo(i.pos)<2200){d=y;break}if(d){Math.random()<t*(1.5+this.skill*2)&&i.dropFlares();let y=o.copy(i.pos).sub(d.pos).normalize();c.crossVectors(y,oa).normalize(),c.dot(i.fwd)<0&&c.negate(),c.y-=.1,c.normalize(),h=1,u=!1}if(this.jinkT-=t,this.jinkT<=0&&(this.jinkT=1.5+Math.random()*2,this.jink=(Math.random()-.5)*2),s&&!d){let y=o.copy(i.pos).sub(s.pos);y.length()<1500&&s.fwd.dot(y.normalize())>.9&&i.fwd.dot(s.fwd)>.3&&(c.addScaledVector(i.right,this.jink*.8).normalize(),h=1)}let f=l.copy(i.pos).addScaledVector(i.vel,5),m=Math.min(i.pos.y-i.groundAt(i.pos.x,i.pos.z),f.y-i.groundAt(f.x,f.z));(m<420||i.pos.y<250)&&(c.y=Math.max(c.y,.6*(1-m/420)+.25),c.normalize()),i.pos.y>5500&&(c.y=Math.min(c.y,-.2),c.normalize());let x=Math.hypot(i.pos.x,i.pos.z);x>6500&&(c.x-=i.pos.x/x,c.z-=i.pos.z/x,c.normalize()),aa.copy(i.q).invert();let g=Yi.copy(c).applyQuaternion(aa),p=Math.atan2(g.x,Math.max(g.y,-.2)+.05),_=.6+this.skill*.6;n.roll+=(He(p*2.2,-1,1)-n.roll)*He(t*5*_,0,1);let v=Math.atan2(g.y,-g.z);n.pitch+=(He(v*3+(Math.abs(p)<.6?.1:0),-.4,1)-n.pitch)*He(t*5*_,0,1),n.yaw=He(g.x*2,-1,1)*.5,n.throttle=h,u&&i.fireGun(t)&&(this.gs=(this.gs||0)+1)%2===0&&i.pos.distanceTo(e.camera.position)<2500&&e.audio.cannon(i.pos)}},Gx={easy:.1,normal:.35,hard:.7},Bc={type:"battle",wingmen:1,enemies:3,skill:"normal"},jn=class{constructor(t,e){this.game=t,this.opts=e,this.setup=Object.assign({},Bc,e.setup),this.audio=t.audio,this.input=t.input,this.time=0;let i=this.scene=new Is,n=t.settings.quality==="high";this.camera=new ei(65,1,1,6e4);let s=new I(.45,.55,-.35).normalize();i.add(Yo(4029398,12243948,s)),i.fog=new Cs(12243948,2500,n?26e3:18e3),$o(i,s,2.6);let o=Os(7),a=(d,f)=>{let m=o.fbm(d/2600,f/2600,5),x=o.ridged(d/1700+5,f/1700+5,4),g=m*650+150+Math.max(0,m+.2)*x*1250;g-=Hu(5200,7600,Math.hypot(d,f))*900;let p=Math.max(0,Math.abs(d-be.x)-160),_=Math.max(0,Math.abs(f-be.z)-be.len/2-250),v=Hu(0,600,Math.hypot(p,_));return be.h*(1-v)+g*v},l=(d,f,m,x,g)=>{let p=o.noise(f/90,x/90)*.04;m<6?d.setRGB(.76+p,.7+p,.52):g<.78||m>900?d.setRGB(.42+p,.4+p,.37+p):d.setRGB(.25+p+m*8e-5,.4+p-m*1e-4,.18+p),m>1150&&g>.7&&d.setRGB(.92,.94,.97)};this.terrain=new Cn({size:16e3,segments:n?256:180,heightFn:a,colorFn:l}),i.add(this.terrain.mesh);let c=new Gt(new di(8e4,8e4),new zo({color:3042454,shininess:80,specular:8956620,transparent:!0,opacity:.92}));c.rotation.x=-Math.PI/2,c.position.y=.5,i.add(c);let h=Jn(3),u=Zo(n?4e3:2e3,d=>{let f=(d()-.5)*12e3,m=(d()-.5)*12e3,x=this.terrain.height(f,m);return x<15||x>700||Math.abs(f-be.x)<300&&Math.abs(m-be.z)<1700?null:o.fbm(f/900,m/900,3)>.05?{x:f,y:x,z:m}:null},h,[3,5.5]);i.add(u.group),this.buildAirfield(),this.fx=new Hs(i),this.fx.setGround((d,f)=>Math.max(this.terrain.height(d,f),0)),this.tracers=new Bs(300,16765562,.35),i.add(this.tracers.mesh),this.bullets=[],this.missiles=[],this.flares=[],this.planes=[],this.flareMesh=new xe,i.add(this.flareMesh),this.player=new Tr(this,"player",!0),this.planes.push(this.player),this.pilots=[],this.wave=0,this.kills=0,this.waveT=0,this.respawnT=0,this.camMode=0,this.camPos=new I,this.camInit=!1,this.lockT=0,this.lockTarget=null,this.selIdx=0,this.selTarget=null,this.spawnPlayer(),this.hud=t.ui.airHud(),t.input.setLayout("jet"),t.input.setTilt(t.settings.control==="tilt"),this.audio.engineOn(),e.combat?this.nextWave():e.backdrop||this.game.ui.message(e.runway?"Full throttle, then pull up gently":"Free flight",4)}buildAirfield(){let t=document.createElement("canvas");t.width=64,t.height=1024;let e=t.getContext("2d");e.fillStyle="#3b3d40",e.fillRect(0,0,64,1024),e.fillStyle="#e8e8e0";for(let a=0;a<1024;a+=64)e.fillRect(30,a,4,34);e.fillRect(2,0,3,1024),e.fillRect(59,0,3,1024);for(let a=0;a<6;a++)e.fillRect(8+a*8,6,5,40),e.fillRect(8+a*8,978,5,40);let i=new Vi(t);i.anisotropy=4;let n=new Gt(new di(be.wid,be.len),new de({map:i}));n.rotation.x=-Math.PI/2,n.position.set(be.x,be.h+.15,be.z),this.scene.add(n);let s=new Gt(new di(160,500),new de({color:5593180}));s.rotation.x=-Math.PI/2,s.position.set(be.x+130,be.h+.1,be.z),this.scene.add(s);for(let a=0;a<4;a++){let l=br(40,30,12,9278102,7106934);l.position.set(be.x+210,be.h,be.z-180+a*120),l.rotation.y=Math.PI/2,this.scene.add(l)}let o=br(8,8,26,13223613,5593438);o.position.set(be.x+120,be.h,be.z+320),this.scene.add(o)}spawnPlayer(){let t=this.player;t.reset(),t.grounded=!1,this.opts.runway&&!this.opts.combat?(t.place(new I(be.x,be.h+1.7,be.z+be.len/2-120),0,0),t.grounded=!0,t.inp.throttle=0,this.input.throttle.value=0):(t.place(new I(be.x,1400,be.z+1500),0,220),t.inp.throttle=.8,this.input.throttle.value=.8),this.input.throttle.draw(),t.mesh.userData.missiles.forEach(e=>e.visible=!0),this.camInit=!1}nextWave(){this.wave++;let t=this.setup,e=t.type==="waves",i=Math.min(e?t.enemies+this.wave-1:t.enemies,10);this.game.ui.message(e?`Wave ${this.wave}, ${i} bandits`:`${1+t.wingmen} against ${i}`,3.5);let n=this.planes.filter(o=>o.team===0&&!o.isPlayer&&!o.dead).length;for(let o=n;o<t.wingmen;o++){let a=new Tr(this,"player",!1,0),l=this.player,c=o%2?-1:1;a.place(l.pos.clone().addScaledVector(l.right,c*(70+50*(o>>1))).addScaledVector(l.fwd,-60),0,220),a.q.copy(l.q),a.updateAxes(),a.vel.copy(a.fwd).multiplyScalar(220),this.planes.push(a),this.pilots.push(new la(a,.55))}for(let o=0;o<i;o++){let a=new Tr(this,"enemy",!1),l=Math.random()*Math.PI*2,c=5500+Math.random()*1500,h=new I(this.player.pos.x+Math.sin(l)*c,1300+Math.random()*1800,this.player.pos.z+Math.cos(l)*c);h.x=He(h.x,-6e3,6e3),h.z=He(h.z,-6e3,6e3);let u=Math.atan2(-(this.player.pos.x-h.x),-(this.player.pos.z-h.z));a.place(h,u,230),this.planes.push(a),this.pilots.push(new la(a,He(Gx[t.skill]+(e?this.wave*.06:0)+Math.random()*.2,0,1)))}let s=this.player;s.dead||(s.missiles=6,s.flares=30,s.ammo=510,s.hp=Math.max(s.hp,100),s.mesh.userData.missiles.forEach(o=>o.visible=!0))}onKill(t,e){t===this.player?(this.deaths=(this.deaths||0)+1,this.game.ui.message("Shot down",3,"bad"),this.respawnT=3.5):e===this.player&&(this.kills++,this.game.ui.message("Splash one",2,"good"),this.audio.beep(1400,.15,.15))}onCrash(t){t===this.player&&this.respawnT<=0&&(this.game.ui.message("Crashed",3,"bad"),this.respawnT=3.5)}onLand(t){t===this.player&&!this._landedMsg&&(this.game.ui.message("Touchdown",2,"good"),this._landedMsg=!0,setTimeout(()=>this._landedMsg=!1,8e3))}controls(t){let e=this.input,i=this.player,n=this.game.settings;e.update();let s,o;n.control==="tilt"&&e.tilt.ok?(o=e.tilt.roll,s=e.tilt.pitch):(o=e.jStick.x,s=e.jStick.y),e.key("KeyA")&&(o=-1),e.key("KeyD")&&(o=1),e.key("KeyW")&&(s=-1),e.key("KeyS")&&(s=1),n.invert&&(s=-s);let a=h=>Math.sign(h)*Math.pow(Math.abs(h),1.4),l=n.sensitivity;i.inp.roll=He(a(o)*l,-1,1),i.inp.pitch=He(a(s)*l,-1,1),i.inp.yaw=0,e.key("KeyQ")&&(i.inp.yaw=-1),e.key("KeyE")&&(i.inp.yaw=1),e.key("ShiftLeft")&&(e.throttle.value=Math.min(1,e.throttle.value+t*.5),e.throttle.draw()),e.key("ControlLeft")&&(e.throttle.value=Math.max(0,e.throttle.value-t*.5),e.throttle.draw()),i.inp.throttle=e.throttle.value;let c=e.jb;if((c.gun.down||e.key("Space"))&&i.fireGun(t)&&this.audio.cannon(),c.msl.pressed||e.key("KeyF")&&!this._kf){let h=this.lockTarget&&this.lockT>=1?this.lockTarget:null;i.fireMissile(h)&&this.game.ui.message(h?"Fox two":"Fired without a lock",1.2)}this._kf=e.key("KeyF"),(c.flr.down||e.key("KeyR"))&&i.dropFlares(),(c.cam.pressed||e.key("KeyC")&&!this._kc)&&(this.camMode=(this.camMode+1)%3),this._kc=e.key("KeyC"),c.tgt.pressed&&this.cycleTarget(),c.recal.pressed&&(e.calibrate(),this.game.ui.message("This is level now",1)),c.pause.pressed&&this.game.pause()}cycleTarget(){let t=this.planes.filter(e=>e.team!==0&&!e.dead);t.length&&(this.selIdx=(this.selIdx+1)%t.length,this.selTarget=t[this.selIdx],this.lockT=0)}updateLock(t){let e=this.player;if(e.dead){this.lockT=0,this.lockTarget=null;return}let i=null,n=.94,s=Math.cos(.33),o=l=>{if(l.dead||l.team===0)return;let c=We.copy(l.pos).sub(e.pos),h=c.length();if(h>5e3||h<250)return;let u=e.fwd.dot(c.divideScalar(h));u>s&&(u>n||l===this.selTarget)&&(n=l===this.selTarget?2:u,i=l)};for(let l of this.planes)o(l);i!==this.lockTarget&&(this.lockTarget=i,this.lockT=0),i&&(this.lockT+=t),this.audio.tone("seek",!!i&&this.lockT<1&&e.missiles>0),this.audio.tone("lock",!!i&&this.lockT>=1&&e.missiles>0);let a=this.missiles.some(l=>l.target===e&&l.owner!==e&&l.pos.distanceTo(e.pos)<4e3);this.audio.tone("warn",a&&!e.dead),this.missileWarn=a}update(t){this.time+=t,this.controls(t);for(let e of this.pilots)e.update(t,this);for(let e of this.planes)e.alive&&e.physics(t);for(let e=this.bullets.length-1;e>=0;e--){let i=this.bullets[e];i.prev.copy(i.pos),i.vel.y-=hn*t,i.pos.addScaledVector(i.vel,t),i.life-=t;let n=!1;for(let s of this.planes){if(s===i.owner||!s.alive||s.team===i.owner.team)continue;let o=We.copy(i.pos).sub(i.prev),a=Yi.copy(s.pos).sub(i.prev),l=He(a.dot(o)/Math.max(o.lengthSq(),1e-6),0,1);if(Kn.copy(i.prev).addScaledVector(o,l).distanceToSquared(s.pos)<7.5*7.5){s.damage(7,i.owner),n=!0,this.fx.spark(Kn),i.owner===this.player&&(this.audio.hit(),this.game.ui.hitmark());break}}!n&&i.pos.y<Math.max(this.terrain.height(i.pos.x,i.pos.z),0)&&(n=!0,this.fx.dust(i.pos,6)),(n||i.life<=0)&&this.bullets.splice(e,1)}this.tracers.sync(this.bullets),this.missiles=this.missiles.filter(e=>e.update(t));for(let e of this.flares)e.life-=t,e.vel.y-=hn*t*.5,e.vel.multiplyScalar(1-t*.6),e.pos.addScaledVector(e.vel,t),this.fx.flareGlow(e.pos);this.flares=this.flares.filter(e=>e.life>0);for(let e of this.planes)e.flareT-=t;for(let e=this.planes.length-1;e>=0;e--){let i=this.planes[e];i.isPlayer||i.alive||(i.deadT+=t,i.deadT>2&&(this.scene.remove(i.mesh),this.planes.splice(e,1),this.pilots=this.pilots.filter(n=>n.ac!==i)))}if(this.updateLock(t),this.opts.combat&&this.setup.type==="battle"){if(!this.planes.some(e=>e.team===1&&!e.dead)&&(this.waveT||this.game.ui.message("Victory",3,"good"),this.waveT+=t,this.waveT>3)){this.game.endBattle(!0,[["Your kills",this.kills],["Times shot down",this.deaths||0],["Wingmen left",this.planes.filter(e=>e.team===0&&!e.isPlayer&&!e.dead).length],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.opts.combat&&!this.planes.some(e=>e.team===1)&&(this.waveT+=t,this.waveT>4&&(this.waveT=0,this.nextWave()));this.respawnT>0&&(this.respawnT-=t,this.respawnT<=0&&(this.player.alive||(this.player.mesh.visible=!0),this.player.alive=!0,this.spawnPlayer())),this.audio.engine(this.player.dead?0:this.player.inp.throttle,this.player.ab,this.player.speed),this.fx.update(t),this.updateCamera(t),this.drawHud()}updateCamera(t){let e=this.player,i=this.camera;if(this.camMode===1)i.position.copy(e.pos).addScaledVector(e.up,.95).addScaledVector(e.fwd,-3.6),i.quaternion.copy(e.q),i.fov=75,e.mesh.visible=!1;else{e.alive&&(e.mesh.visible=!0);let s=this.camMode===2?60:24,o=this.camMode===2?14:5.5,a=We.copy(e.pos).addScaledVector(e.fwd,-s).addScaledVector(e.up,o);this.camInit||(this.camPos.copy(a),this.camInit=!0),this.camPos.lerp(a,He(t*9,0,1)),i.position.copy(this.camPos),i.up.copy(e.up),i.lookAt(Yi.copy(e.pos).addScaledVector(e.fwd,40).addScaledVector(e.up,2)),i.fov=65+He((e.speed-200)/25,0,10);let l=Math.max(this.terrain.height(i.position.x,i.position.z),0)+2;i.position.y<l&&(i.position.y=l)}let n=this.fx.shake*.6;n>.01&&i.position.add(We.set((Math.random()-.5)*n,(Math.random()-.5)*n,(Math.random()-.5)*n)),i.updateProjectionMatrix(),this.audio.setListener(i.position,i.getWorldDirection(Kn));for(let s of this.planes){if(s===e||!s.alive)continue;let o=s.pos.distanceTo(i.position);s.flyCd=(s.flyCd||0)-t,o<160&&s.flyCd<=0&&We.copy(s.vel).sub(e.vel).length()>90&&(s.flyCd=4,this.audio.flyby(s.pos,1-o/200))}}project(t,e){We.copy(t).project(this.camera);let i=We.z>1;return e.x=(We.x*.5+.5)*innerWidth,e.y=(-We.y*.5+.5)*innerHeight,e.behind=i,e}drawHud(){let t=this.hud,e=this.player,i=new qe().setFromQuaternion(e.q,"YXZ"),n=(-i.y*180/Math.PI%360+360)%360;t.set({speed:Math.round(e.speed*Hx),alt:Math.round(e.pos.y),hdg:Math.round(n),g:e.g.toFixed(1),thr:e.inp.throttle,ab:e.ab,ammo:e.ammo,msl:e.missiles,flr:e.flares,hp:Math.max(0,e.hp),kills:this.kills,wave:this.opts.combat&&this.setup.type==="waves"?this.wave:0,left:this.opts.combat&&this.setup.type==="battle"?this.planes.filter(c=>c.team===1&&!c.dead).length:-1,stall:e.stall&&!e.dead,pullup:!e.dead&&!e.grounded&&(e.pos.y-e.groundAt(e.pos.x,e.pos.z)<250&&e.vel.y<-25||e.pos.y-e.groundAt(e.pos.x,e.pos.z)+e.vel.y*4<0),warn:this.missileWarn,cockpit:this.camMode===1});let s=this.camera.getWorldDirection(Kn),o=new qe().setFromQuaternion(this.camera.quaternion,"YXZ");t.ladder(o.z,Math.asin(He(s.y,-1,1))*57.296,innerHeight/this.camera.fov);let a={};this.project(Yi.copy(e.pos).addScaledVector(e.fwd,600),a),t.pipper(a),this.project(Yi.copy(e.pos).addScaledVector(e.vel,3),a),t.fpm(a);let l=[];for(let c of this.planes)c.team===0||!c.alive||(this.project(c.pos,a),l.push({x:a.x,y:a.y,behind:a.behind,dist:c.pos.distanceTo(e.pos),lock:c===this.lockTarget?this.lockT>=1?2:1:0,sel:c===this.selTarget,dead:c.dead}));t.targets(l),t.radar(this.planes.filter(c=>c.alive&&c!==e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:c.team})).concat(this.missiles.filter(c=>c.target===e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:2}))),i.y)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var Vs=class{constructor(t,e){this.size=t,this.half=t/2,this.height=e,this.n=Math.ceil(t/8),this.boxes=[],this.cells=Array.from({length:this.n*this.n},()=>[]),this.stamp=0,this.nav=null,this.houses=[],this.hg=new Map}ci(t){let e=Math.floor((t+this.half)/8);return e<0?0:e>=this.n?this.n-1:e}add(t){t.s=0,this.boxes.push(t);for(let e=this.ci(t.z0-.5);e<=this.ci(t.z1+.5);e++)for(let i=this.ci(t.x0-.5);i<=this.ci(t.x1+.5);i++)this.cells[e*this.n+i].push(t);return t}ray(t,e,i,n=!1){let s=++this.stamp,o=e.x?1/e.x:1e12,a=e.y?1/e.y:1e12,l=e.z?1/e.z:1e12,c=Math.floor((t.x+this.half)/8),h=Math.floor((t.z+this.half)/8),u=e.x>0?1:-1,d=e.z>0?1:-1,f=Math.abs(8*o),m=Math.abs(8*l),x=e.x?((c+(e.x>0?1:0))*8-this.half-t.x)*o:1e12,g=e.z?((h+(e.z>0?1:0))*8-this.half-t.z)*l:1e12,p=0,_=-1,v=i;for(;p<=v;){if(c>=0&&h>=0&&c<this.n&&h<this.n)for(let y of this.cells[h*this.n+c]){if(y.s===s)continue;y.s=s;let E=(y.x0-t.x)*o,S=(y.x1-t.x)*o,R=E<S?E:S,C=E<S?S:E;if(E=(y.y0-t.y)*a,S=(y.y1-t.y)*a,R=Math.max(R,E<S?E:S),C=Math.min(C,E<S?S:E),E=(y.z0-t.z)*l,S=(y.z1-t.z)*l,R=Math.max(R,E<S?E:S),C=Math.min(C,E<S?S:E),!(C<0||R>C||R>v)&&(_=v=Math.max(0,R),n))return _}x<g?(p=x,x+=f,c+=u):(p=g,g+=m,h+=d)}return _}near(t,e){return this.cells[this.ci(e)*this.n+this.ci(t)]}surface(t,e,i){let n=this.height(t,e);for(let s of this.near(t,e))s.walk&&s.y1>n&&s.y1<=i+.85&&t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1&&(n=s.y1);return n}inside(t){for(let e of this.near(t.x,t.z))if(t.x>e.x0&&t.x<e.x1&&t.z>e.z0&&t.z<e.z1&&t.y>e.y0&&t.y<e.y1)return e;return null}collide(t,e){for(let i=0;i<2;i++)for(let n of this.near(t.x,t.z)){if(n.y1<=t.y+(n.walk?.95:.5)||n.y0>t.y+1.7)continue;let s=t.x<n.x0?n.x0:t.x>n.x1?n.x1:t.x,o=t.z<n.z0?n.z0:t.z>n.z1?n.z1:t.z,a=t.x-s,l=t.z-o,c=a*a+l*l;if(c>=e*e)continue;if(c>1e-8){let x=e/Math.sqrt(c);t.x=s+a*x,t.z=o+l*x;continue}let h=t.x-n.x0,u=n.x1-t.x,d=t.z-n.z0,f=n.z1-t.z,m=Math.min(h,u,d,f);m===h?t.x=n.x0-e:m===u?t.x=n.x1+e:m===d?t.z=n.z0-e:t.z=n.z1+e}}room(t,e,i,n=.3){for(let s of this.near(t,e))if(s.y1>i+.5&&s.y0<i+1.7&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!1;return!0}addHouse(t){this.houses.push(t);for(let e=this.ci(t.z0-1);e<=this.ci(t.z1+1);e++)for(let i=this.ci(t.x0-1);i<=this.ci(t.x1+1);i++){let n=e*this.n+i;(this.hg.get(n)||this.hg.set(n,[]).get(n)).push(t)}return t}houseAt(t,e=0){let i=this.hg.get(this.ci(t.z)*this.n+this.ci(t.x));if(i){for(let n of i)if(t.x>n.x0-e&&t.x<n.x1+e&&t.z>n.z0-e&&t.z<n.z1+e)return n}return null}upper(t){let e=this.houseAt(t);return e&&e.fl>1&&t.y>e.y+2.9?e:null}onStairs(t){let e=this.houseAt(t),i=e&&e.zone;return i&&t.y<e.y+2.9&&(t.y>e.y+.25||t.x>e.strip.x0&&t.x<e.strip.x1&&t.z>e.strip.z0&&t.z<e.strip.z1)&&t.x>i.x0&&t.x<i.x1&&t.z>i.z0&&t.z<i.z1?e:null}gap(t,e){return Math.hypot(t.x-e.x,t.z-e.z)+(this.upper(t)!==(e.up||null)?7:0)}upstairs(t,e,i){let n=t.hole,s=(h,u)=>{let d=0,f=1;for(let[m,x,g,p]of[[h.x,u.x-h.x,n.x0,n.x1],[h.z,u.z-h.z,n.z0,n.z1]]){if(Math.abs(x)<1e-6){if(m<=g||m>=p)return!1;continue}let _=(g-m)/x,v=(p-m)/x;_>v&&([_,v]=[v,_]),d=Math.max(d,_),f=Math.min(f,v)}return d<f},[o,a]=t.corners,l=[i],c=1e9;for(let h of[[],[o],[a],[o,a],[a,o]]){let u=[e,...h,i],d=0,f=!0;for(let m=1;m<u.length;m++)s(u[m-1],u[m])&&(f=!1),d+=Math.hypot(u[m].x-u[m-1].x,u[m].z-u[m-1].z);f||(d+=100),d<c&&(c=d,l=[...h,i])}return l}walk(t,e){let i=e.up||null,n=this.onStairs(t),s=this.upper(t);if(!i&&!s&&!n)return this.path(t,e);let o=(d,f)=>this.path(d,f)||[{x:f.x,z:f.z}],a={x:e.x,z:e.z},l=d=>[...o(d,i.foot[0]),i.foot[1],i.exit,...this.upstairs(i,i.exit,a)];if(s&&s===i)return this.upstairs(i,t,a);if(n&&n===i)return[i.exit,...this.upstairs(i,i.exit,a)];let c=s||n,h=c?[...s?this.upstairs(c,t,c.exit):[],c.foot[1],c.foot[0]]:[],u=c?c.foot[0]:t;return[...h,...i?l(u):o(u,a)]}buildNav(){let t=this.N=Math.floor(this.size),e=this.nav=new Uint8Array(t*t),i=.44;for(let n of this.boxes){let s=this.height((n.x0+n.x1)/2,(n.z0+n.z1)/2);if(n.y1<s+.55||n.y0>s+1.7)continue;let o=l=>Math.ceil(l+this.half-.5),a=l=>Math.floor(l+this.half-.5);for(let l=Math.max(0,o(n.z0-i));l<=Math.min(t-1,a(n.z1+i));l++)for(let c=Math.max(0,o(n.x0-i));c<=Math.min(t-1,a(n.x1+i));c++)e[l*t+c]=1}this.g=new Float32Array(t*t),this.from=new Int32Array(t*t),this.seen=new Uint32Array(t*t),this.run=0,this.budget=0}cellAt(t,e){let i=this.N,n=Math.min(i-1,Math.max(0,Math.floor(t+this.half)));return Math.min(i-1,Math.max(0,Math.floor(e+this.half)))*i+n}free(t,e,i=14){let n=this.N,s=this.cellAt(t,e);if(!this.nav[s])return s;let o=s%n,a=s/n|0;for(let l=1;l<=i;l++){let c=-1,h=1e9;for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){if(Math.max(Math.abs(d),Math.abs(u))!==l)continue;let f=o+d,m=a+u;if(f<0||m<0||f>=n||m>=n||this.nav[m*n+f])continue;let x=d*d+u*u;x<h&&(h=x,c=m*n+f)}if(c>=0)return c}return s}freeNear(t){let e=this.N,i=this.cellAt(t.x,t.z);if(!this.nav[i])return i;let n=i%e,s=i/e|0,o=this.height(t.x,t.z)+.75,a=[];for(let l=-3;l<=3;l++)for(let c=-3;c<=3;c++){let h=n+c,u=s+l;if(h<0||u<0||h>=e||u>=e||this.nav[u*e+h])continue;let d=h+.5-this.half-t.x,f=u+.5-this.half-t.z;a.push([Math.hypot(d,f),d,f,u*e+h])}a.sort((l,c)=>l[0]-c[0]);for(let[l,c,h,u]of a)if(this.ray({x:t.x,y:o,z:t.z},{x:c/l,y:0,z:h/l},l,!0)<0)return u;return a.length?a[0][3]:this.free(t.x,t.z)}place(t){if(this.nav[this.cellAt(t.x,t.z)]){let e=this.free(t.x,t.z);t.x=e%this.N+.5-this.half,t.z=(e/this.N|0)+.5-this.half}return t}clear(t,e,i,n){let s=Math.hypot(i-t,n-e),o=Math.ceil(s/.25);for(let a=1;a<o;a++)if(this.nav[this.cellAt(t+(i-t)*a/o,e+(n-e)*a/o)])return!1;return!0}path(t,e,i=5e3){if(this.clear(t.x,t.z,e.x,e.z))return null;let n=this.N,s=this.nav,o=++this.run,a=this.g,l=this.from,c=this.seen,h=this.freeNear(t),u=this.freeNear(e),d=u%n,f=u/n|0,m=b=>{let M=Math.abs(b%n-d),A=Math.abs((b/n|0)-f);return(M>A?M+.41*A:A+.41*M)*1.15},x=[h],g=[m(h)];a[h]=0,l[h]=-1,c[h]=o;let p=h,_=g[0],v=0,y=(b,M)=>{let A=x.length;for(x.push(b),g.push(M);A;){let B=A-1>>1;if(g[B]<=M)break;x[A]=x[B],g[A]=g[B],A=B}x[A]=b,g[A]=M},E=()=>{let b=x[0],M=x.pop(),A=g.pop(),B=x.length;if(B){let P=0;for(;;){let O=2*P+1;if(O>=B||(O+1<B&&g[O+1]<g[O]&&O++,g[O]>=A))break;x[P]=x[O],g[P]=g[O],P=O}x[P]=M,g[P]=A}return b};for(;x.length&&v++<i;){let b=E();if(b===u){p=b;break}let M=b%n,A=b/n|0,B=m(b);B<_&&(_=B,p=b);for(let P=-1;P<=1;P++)for(let O=-1;O<=1;O++){if(!O&&!P)continue;let Z=M+O,q=A+P;if(Z<1||q<1||Z>=n-1||q>=n-1)continue;let K=q*n+Z;if(s[K]||O&&P&&(s[A*n+Z]||s[q*n+M]))continue;let Q=a[b]+(O&&P?1.414:1);c[K]===o&&a[K]<=Q+.01||(c[K]=o,a[K]=Q,l[K]=b,y(K,Q+m(K)))}}let S=[];for(let b=p;b>=0;b=l[b])S.push({x:b%n+.5-this.half,z:(b/n|0)+.5-this.half});S.reverse(),p===u&&S.push({x:e.x,z:e.z});let R=[],C=0;for(S.length&&s[this.cellAt(t.x,t.z)]&&R.push(S[0]);C<S.length-1;){let b=Math.min(S.length-1,C+40);for(;b>C+1&&!this.clear(S[C].x,S[C].z,S[b].x,S[b].z);)b--;R.push(S[b]),C=b}return R}};var Hc=640,Vc=12,Wx=(r,t,e)=>r<t?t:r>e?e:r,Gu=(r,t,e)=>{let i=Wx((e-r)/(t-r),0,1);return i*i*(3-2*i)};function Wu(r,t){let e=Os(21),i=(g,p)=>{let _=e.fbm(g/220,p/220,4)*16+e.fbm(g/60,p/60,2)*1.5+Vc,v=Math.hypot(g,p);return _=Vc+.5+(_-Vc-.5)*Gu(70,120,v),_+=Gu(250,320,Math.max(Math.abs(g),Math.abs(p)))*25,_},n=(g,p,_,v,y)=>{let E=e.noise(p/12,v/12)*.05,S=e.fbm(p/40,v/40,2);Math.hypot(p,v)<90&&S>-.1?g.setRGB(.52+E,.45+E,.33+E):y<.85?g.setRGB(.45+E,.42+E,.36+E):g.setRGB(.32+E+S*.05,.44+E,.2+E)},s=new Cn({size:Hc,segments:t?220:160,heightFn:i,colorFn:n});r.add(s.mesh);let o=new Vs(Hc,(g,p)=>s.height(g,p)),a=[],l=Jn(5),c=(g,p,_,v,y,E=0)=>{if(E){let C=_;_=v,v=C}let S=s.height(g,p),R={x0:g-_/2,x1:g+_/2,z0:p-v/2,z1:p+v/2,y0:S-1,y1:S+y};o.add(R);for(let[C,b]of[[g-_/2-.7,p],[g+_/2+.7,p],[g,p-v/2-.7],[g,p+v/2+.7],[g-_/2-.7,p-v/2+.8],[g+_/2+.7,p+v/2-.8],[g-_/2+.8,p+v/2+.7],[g+_/2-.8,p-v/2-.7]])a.push({p:new I(C,s.height(C,b),b),h:y,taken:null});return{b:R,y:S}},h=[[14207920,9398860],[13222320,7303023],[12562062,8211254],[14735042,6119526]],u=[];for(let g=0;g<14;g++)for(let p=0;p<30;p++){let _=l()*Math.PI*2,v=12+l()*62,y=Math.round(Math.cos(_)*v),E=Math.round(Math.sin(_)*v),S=7+Math.floor(l()*6),R=6+Math.floor(l()*5),C=l()<.3?6.4:3.4;if(u.some(P=>Math.abs(P.x-y)<(P.w+S)/2+5&&Math.abs(P.z-E)<(P.d+R)/2+5))continue;u.push({x:y,z:E,w:S,d:R});let[b,M]=h[Math.floor(l()*h.length)],{y:A}=c(y,E,S,R,C),B=br(S,R,C,b,M);B.position.set(y,A-.6,E),r.add(B);break}let d=[],f=(g,p,_,v,y,E)=>{if(u.some(C=>Math.abs(C.x-g)<(C.w+_)/2+1&&Math.abs(C.z-p)<(C.d+v)/2+1))return;let{y:S}=c(g,p,_,v,y),R=new De(_,y+1,v);R.translate(g,S+(y-1)/2,p),d.push({geo:R,color:E})};for(let g=0;g<26;g++){let p=l()*6.28,_=8+l()*85,v=l()<.5;f(Math.cos(p)*_,Math.sin(p)*_,v?5+l()*4:.5,v?.5:5+l()*4,1.1,11050374)}for(let g=0;g<18;g++){let p=l()*6.28,_=10+l()*110;f(Math.cos(p)*_,Math.sin(p)*_,1.2,1.2,1.2,8019e3)}for(let g=0;g<12;g++){let p=l()*6.28,_=20+l()*140,v=l()<.5;f(Math.cos(p)*_,Math.sin(p)*_,v?3.2:.9,v?.9:3.2,.95,9142624)}for(let g=0;g<5;g++){let p=l()*6.28,_=20+l()*60;f(Math.cos(p)*_,Math.sin(p)*_,2,4.4,1.5,4013882)}if(d.length){let g=new Gt(Gi(d),new de({vertexColors:!0}));g.castShadow=g.receiveShadow=!0,r.add(g)}let m=[];for(let g=0;g<40;g++){let p=(l()-.5)*560,_=(l()-.5)*560;if(Math.hypot(p,_)<110)continue;let v=.8+l()*1.6,y=s.height(p,_),E=new Ps(v,0);E.scale(1.3,.8,1.1),E.translate(p,y+v*.3,_),m.push({geo:E,color:8223346}),o.add({x0:p-v,x1:p+v,z0:_-v,z1:_+v,y0:y-1,y1:y+v*.9}),a.push({p:new I(p+v+.6,y,_),h:v*.9,taken:null})}if(m.length){let g=new Gt(Gi(m),new de({vertexColors:!0,flatShading:!0}));g.castShadow=!0,r.add(g)}let x=Zo(t?500:300,g=>{let p=(g()-.5)*600,_=(g()-.5)*600;return Math.hypot(p,_)<110?null:{x:p,y:s.height(p,_),z:_}},l,[1,1.8]);return r.add(x.group),o.buildNav(),{size:Hc,terrain:s,world:o,coverPts:a,trees:x.spots,veg:null,prints:o.boxes,img:null,update(){},fog:[1,1]}}var Ar=new Wt,Gs=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,n,s){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],u=i[2]-t[2],d=a*u-l*h,f=l*c-o*u,m=o*h-a*c,x=Math.hypot(d,f,m)||1;d/=x,f/=x,m/=x,Ar.set(n);for(let g of[t,e,i])this.p.push(g[0],g[1],g[2]),this.n.push(d,f,m),this.c.push(Ar.r,Ar.g,Ar.b);s&&this.u.push(...s[0],...s[1],...s[2])}quad(t,e,i,n,s,o){this.tri(t,e,i,s,o&&[o[0],o[1],o[2]]),this.tri(t,i,n,s,o&&[o[0],o[2],o[3]])}box(t,e,i,n,s,o,a,l=!1){let c=[t,i,o],h=[e,i,o],u=[e,n,o],d=[t,n,o],f=[t,i,s],m=[e,i,s],x=[e,n,s],g=[t,n,s];this.quad(c,h,u,d,a),this.quad(m,f,g,x,a),this.quad(h,m,x,u,a),this.quad(f,c,d,g,a),this.quad(d,u,x,g,a),l&&this.quad(f,m,h,c,a)}geo(){let t=new Re,e=(i,n,s)=>t.setAttribute(i,new ye(new Float32Array(n),s));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.u.length&&e("uv",this.u,2),t}mesh(t){let e=new Gt(this.geo(),t);return e.castShadow=e.receiveShadow=!0,e}},Gc=null;function qx(){if(Gc)return Gc;let r=256,t=new Float32Array(r*r),e=9,i=()=>(e=e*16807%2147483647)/2147483647;for(let[o,a]of[[4,.3],[16,.3],[64,.3],[128,.25]]){let l=Array.from({length:o*o},i),c=r/o;for(let h=0;h<r;h++)for(let u=0;u<r;u++){let d=u/c,f=h/c,m=d|0,x=f|0,g=d-m,p=f-x;g=g*g*(3-2*g),p=p*p*(3-2*p);let _=(v,y)=>l[y%o*o+v%o];t[h*r+u]+=a*((_(m,x)*(1-g)+_(m+1,x)*g)*(1-p)+(_(m,x+1)*(1-g)+_(m+1,x+1)*g)*p)}}let n=new Uint8Array(r*r*4);for(let o=0;o<r*r;o++)n[o*4]=n[o*4+1]=n[o*4+2]=Math.min(255,t[o]/1.15*255),n[o*4+3]=255;let s=Gc=new dr(n,r,r);return s.wrapS=s.wrapT=Vn,s.magFilter=Ei,s.minFilter=en,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function Wc(r,t=.35,e=.35){return r.onBeforeCompile=i=>{i.uniforms.dtx={value:qx()},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(position, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D dtx;`).replace("#include <color_fragment>",`#include <color_fragment>
      { vec3 wn = abs(cross(dFdx(vWp), dFdy(vWp))); vec2 q = wn.y > wn.x && wn.y > wn.z ? vWp.xz : (wn.x > wn.z ? vWp.zy : vWp.xy);
        float a = texture2D(dtx, q * ${t.toFixed(4)}).r, b = texture2D(dtx, q * ${(t*.13).toFixed(4)}).r; diffuseColor.rgb *= 1.0 + (a - 0.5) * ${(e*1.6).toFixed(3)} + (b - 0.5) * ${e.toFixed(3)}; }`)},r.customProgramCacheKey=()=>"dt"+t+"_"+e,r}function Rr(r,t,e,i=130,n=!0){let s=new xe,o=new Map,a=new he,l=new Le,c=new I,h=new I,u=new I(0,1,0);for(let d of e){let f=Math.floor(d.x/i)+","+Math.floor(d.z/i);(o.get(f)||o.set(f,[]).get(f)).push(d)}for(let d of o.values()){let f=new fi(r,t,d.length);d.forEach((m,x)=>{a.compose(c.set(m.x,m.y,m.z),l.setFromAxisAngle(u,m.r||0),h.set(m.s,m.sy||m.s,m.s)),f.setMatrixAt(x,a),f.setColorAt(x,Ar.set(m.c||16777215))}),f.castShadow=n,f.computeBoundingSphere(),s.add(f)}return s}var ts=1200,qc=ts/2,Cr=(r,t,e)=>r<t?t:r>e?e:r,Ws=(r,t,e)=>{let i=Cr((e-r)/(t-r),0,1);return i*i*(3-2*i)},Qn=[{n:"town",x:0,z:0,r:122,b:60},{n:"west farm",x:-330,z:160,r:42,b:40},{n:"east farm",x:300,z:230,r:42,b:40},{n:"hamlet",x:-270,z:-260,r:40,b:40},{n:"outpost",x:200,z:-290,r:30,b:45}],Xc={town:{x:0,z:0,r:135},farms:{x:-330,z:160,r:105},ridge:{x:200,z:-290,r:105}},ca=[[6.4,[[-620,70],[-480,95],[-390,95],[-300,88],[-210,40],[-122,0],[122,0],[200,-8],[290,60],[360,150],[470,180],[620,160]]],[5.2,[[40,0],[40,-112],[70,-190],[150,-245],[200,-262],[290,-330],[330,-450],[350,-620]]],[5.2,[[-34,0],[-34,112],[-60,200],[-40,330],[-90,450],[-80,620]]],[3.6,[[-390,95],[-345,125],[-335,165]]],[3.6,[[360,150],[325,190],[305,225]]],[3.6,[[40,-112],[-60,-175],[-170,-205],[-262,-240],[-330,-330],[-400,-480]]]],ha=[[-215,-75,150,100,"wheat"],[-430,5,170,110,"plow"],[-195,185,140,130,"barley"],[-445,300,170,120,"wheat"],[-250,330,160,110,"rape"],[165,130,130,120,"wheat"],[455,60,170,110,"rape"],[450,310,150,140,"plow"],[210,375,200,110,"barley"],[45,235,120,120,"pasture"],[-110,-300,110,110,"plow"],[-430,-140,150,120,"barley"],[-60,-120,100,76,"pasture"],[330,-80,150,90,"pasture"],[60,420,90,110,"wheat"]],qu=[[-440,-430,150,100],[430,-440,150,110],[90,-430,130,85],[500,-150,80,110],[-535,190,50,90],[330,500,190,70],[-330,500,150,70],[285,-215,60,40],[110,-300,40,60]],Xx={wheat:"#b8a066",plow:"#7a6248",barley:"#98a066",rape:"#bdb04a",pasture:"#7c8a52"};function Xu(r,t){let e=Os(77),i=Jn(11),n=(D,N,V,G)=>{let Y=G[0]-V[0],nt=G[1]-V[1],J=Cr(((D-V[0])*Y+(N-V[1])*nt)/(Y*Y+nt*nt),0,1);return Math.hypot(D-V[0]-Y*J,N-V[1]-nt*J)},s=(D,N)=>{let V=1e9;for(let[G,Y]of ca)for(let nt=1;nt<Y.length;nt++)V=Math.min(V,n(D,N,Y[nt-1],Y[nt])-G/2);return V},o=(D,N)=>14+e.fbm(D/420,N/420,3)*22+30*Math.exp(-((n(D,N,[60,-400],[330,-230])/95)**2))+13*Math.exp(-((n(D,N,[-560,230],[-430,420])/90)**2))+Ws(480,600,Math.max(Math.abs(D),Math.abs(N)))*34;for(let D of Qn)D.y=o(D.x,D.z);let a=(D,N)=>{let V=o(D,N)+e.fbm(D/70,N/70,3)*3.2*Ws(2,26,s(D,N));for(let G of Qn)V=G.y+(V-G.y)*Ws(G.r,G.r+G.b,Math.hypot(D-G.x,N-G.z));return V},l=new Cn({size:ts,segments:t?260:200,heightFn:a,colorFn:D=>D.setRGB(1,1,1)}),c=(D,N)=>l.height(D,N),h=new Vs(ts,c),u=[],d=[],f=[],m=(D,N,V)=>{let G={p:new I(D,c(D,N),N),h:V,taken:null};return u.push(G),G},x=(D,N)=>{let V=1e9;for(let G of Qn)V=Math.min(V,Math.hypot(D-G.x,N-G.z)-G.r);return V},g=2048,p=g/ts,_=document.createElement("canvas");_.width=_.height=g;let v=_.getContext("2d",{willReadFrequently:!0}),y=D=>(D+qc)*p;{let N=v.createImageData(512,512),V=document.createElement("canvas");V.width=V.height=512;for(let G=0;G<512;G++)for(let Y=0;Y<512;Y++){let nt=(Y+.5)/512*ts-qc,J=(G+.5)/512*ts-qc,$=e.fbm(nt/60,J/60,3),X=Math.hypot(c(nt+3,J)-c(nt-3,J),c(nt,J+3)-c(nt,J-3))/6,et=Ws(.42,.65,X),w=(G*512+Y)*4,U=0;for(let tt of qu)U=Math.max(U,1-Ws(.8,1.15,Math.hypot((nt-tt[0])/tt[2],(J-tt[1])/tt[3])));let F=116+$*36,H=121+$*22,z=74+$*16;N.data[w]=(F+(124-F)*et)*(1-U*.32),N.data[w+1]=(H+(116-H)*et)*(1-U*.34),N.data[w+2]=(z+(98-z)*et)*(1-U*.2),N.data[w+3]=255}V.getContext("2d").putImageData(N,0,0),v.imageSmoothingQuality="high",v.drawImage(V,0,0,g,g)}let E=(D,N,V=0)=>ha.find(G=>Math.abs(D-G[0])<G[2]/2-V&&Math.abs(N-G[1])<G[3]/2-V);for(let[D,N,V,G,Y]of ha){let nt=y(D-V/2),J=y(N-G/2);if(v.fillStyle=Xx[Y],v.globalAlpha=.93,v.fillRect(nt,J,V*p,G*p),v.globalAlpha=1,Y!=="pasture"){let $=V<G,X=Math.round(($?V:G)/2.2);for(let et=0;et<X;et++)v.fillStyle=et%2?"rgba(255,240,190,.09)":"rgba(40,25,5,.16)",$?v.fillRect(nt+et*V*p/X,J,V*p/X*.55,G*p):v.fillRect(nt,J+et*G*p/X,V*p,G*p/X*.55)}}v.lineJoin=v.lineCap="round";let S=(D,N,V,G)=>{v.strokeStyle=V,v.lineWidth=N*p,v.setLineDash(G?G.map(Y=>Y*p):[]),v.beginPath(),D.forEach((Y,nt)=>v[nt?"lineTo":"moveTo"](y(Y[0]),y(Y[1]))),v.stroke()};for(let[D,N]of ca)S(N,D+3.4,"rgba(128,112,82,.55)");v.fillStyle="#8f8a7e";for(let D of Qn)if(D.n==="town")v.fillRect(y(-104),y(-7.5),208*p,15*p),v.fillRect(y(32),y(-104),16*p,104*p),v.fillRect(y(-42),0+y(0),16*p,104*p),v.fillRect(y(-21),y(-25),42*p,48*p);else{let N=v.createRadialGradient(y(D.x),y(D.z),4,y(D.x),y(D.z),D.r*p);N.addColorStop(0,"rgba(133,115,84,.95)"),N.addColorStop(.6,"rgba(128,112,80,.6)"),N.addColorStop(1,"rgba(120,110,70,0)"),v.fillStyle=N,v.fillRect(y(D.x-D.r),y(D.z-D.r),2*D.r*p,2*D.r*p)}for(let[D,N]of ca)D>4?S(N,D,"#5d5e5e"):(S(N,D,"#8d7a58"),S(N,.8,"#7b8148"));S(ca[0][1],.22,"#d9d6c6",[3,4]),v.setLineDash([]),v.strokeStyle="rgba(70,66,58,.35)",v.lineWidth=1;for(let D=0;D<=21;D++)v.beginPath(),v.moveTo(y(-21+D*2),y(4)),v.lineTo(y(-21+D*2),y(23)),v.moveTo(y(-21+D*2),y(-25)),v.lineTo(y(-21+D*2),y(-4)),v.stroke();let R=v.getImageData(0,0,g,g).data,C=new Vi(_);C.colorSpace=Je,C.anisotropy=8,l.mesh.material.dispose(),l.mesh.material=Wc(new de({map:C}),.42,.42),r.add(l.mesh);let b=new Gs,M=new Gs,A=(D,N,V,G,Y,nt,J)=>h.add(Object.assign({x0:D,x1:N,y0:V,y1:G,z0:Y,z1:nt},J)),B=(D,N)=>"#"+new Wt(D).multiplyScalar(N).getHexString(),P=(D,N,V,G)=>{let Y=(J,$)=>G===0?[D+J,N+$]:G===1?[D+$,N-J]:G===2?[D-J,N-$]:[D-$,N+J];return{T:Y,bx:(J,$,X,et,w,U,F,H)=>{let z=Y(J,w),tt=Y($,U),st=Math.min(z[0],tt[0]),dt=Math.max(z[0],tt[0]),pt=Math.min(z[1],tt[1]),ut=Math.max(z[1],tt[1]);F&&b.box(st,dt,V+X,V+et,pt,ut,F,X>1),H&&A(st,dt,V+X,V+et,pt,ut,H===!0?null:H)},v:(J,$,X)=>{let et=Y(J,X);return[et[0],V+$,et[1]]}}},O=(D,N,V,G,Y,nt,J,$,X,et,w,U)=>{let F=(z,tt,st,dt,pt,ut,Et=0)=>N==="x"?D.bx(z,tt,st,dt,Y-Et,nt+Et,pt,ut):D.bx(Y-Et,nt+Et,st,dt,z,tt,pt,ut),H=V;for(let z of et.slice().sort((tt,st)=>tt.c-st.c)){let tt=z.c-z.w/2,st=z.c+z.w/2;if(tt>H&&F(H,tt,J,J+$,X,!0),z.y0>0&&F(tt,st,J,J+z.y0,X,!0),z.y1<$&&F(tt,st,J+z.y1,J+$,X,!0),H=st,w){let dt=w.c;if(F(tt-.12,tt,J+z.y0,J+z.y1+.12,dt,null,.04),F(st,st+.12,J+z.y0,J+z.y1+.12,dt,null,.04),F(tt,st,J+z.y1,J+z.y1+.12,dt,null,.04),z.y0>0&&F(tt-.15,st+.15,J+z.y0-.09,J+z.y0,dt,null,.09),z.y0>0&&w.sh)for(let[pt,ut]of[[tt-.12-z.w*.5,tt-.14],[st+.14,st+.12+z.w*.5]]){let Et=U>0?nt:Y-.07,Nt=Et+.07;N==="x"?D.bx(pt,ut,J+z.y0-.02,J+z.y1+.05,Et,Nt,w.sh):D.bx(Et,Nt,J+z.y0-.02,J+z.y1+.05,pt,ut,w.sh)}}}H<G&&F(H,G,J,J+$,X,!0)},Z=(D,N,V,G,Y,nt,J,$=.45)=>{let X=N/2,et=V/2,w=$*Y/et,U=M,F=pt=>pt/2.4,H=[[-X-$,G-w,et+$],[X+$,G-w,et+$],[X+$,G+Y,0],[-X-$,G+Y,0]].map(pt=>D.v(...pt)),z=[[X+$,G-w,-et-$],[-X-$,G-w,-et-$],[-X-$,G+Y,0],[X+$,G+Y,0]].map(pt=>D.v(...pt)),tt=Math.hypot(et,Y),st=[[0,0],[F(N),0],[F(N),F(tt)],[0,F(tt)]];U.quad(...H,nt,st),U.quad(...z,nt,st);let dt=pt=>[pt[0],pt[1]-.12,pt[2]];U.quad(...H.map(dt).reverse(),B(nt,.5),st),U.quad(...z.map(dt).reverse(),B(nt,.5),st),b.tri(D.v(-X,G,-et),D.v(-X,G,et),D.v(-X,G+Y-.1,0),J),b.tri(D.v(X,G,et),D.v(X,G,-et),D.v(X,G+Y-.1,0),J),D.bx(-X,X,G,G+Y*.55,-et*.5,et*.5,null,!0)},q=3.05,K=.3,Q=(D,N=1.1)=>({c:D,w:N,y0:.95,y1:2.2}),yt=D=>({c:D,w:1.6,y0:0,y1:2.25});function bt(D,N,V){for(let[G,Y]of[[-N/2-.7,-V/2+.9],[N/2+.7,V/2-.9],[-N/2+.9,V/2+.7],[N/2-.9,-V/2-.7],[N/2+.7,-V/2+.9],[-N/2-.7,V/2-.9]]){let nt=D.T(G,Y);m(nt[0],nt[1],3)}}function Ut(D,N,V){let G=D.T(-N/2,-V/2),Y=D.T(N/2,V/2);d.push({x0:Math.min(G[0],Y[0]),x1:Math.max(G[0],Y[0]),z0:Math.min(G[1],Y[1]),z1:Math.max(G[1],Y[1])})}let Kt=(D,N,V,G,Y,nt)=>{let J=N/2,$=V/2,X=(U,F)=>{let H=D.T(U,F);return{x:H[0],z:H[1]}},et=(U,F,H,z)=>{let tt=X(U,H),st=X(F,z);return{x0:Math.min(tt.x,st.x),x1:Math.max(tt.x,st.x),z0:Math.min(tt.z,st.z),z1:Math.max(tt.z,st.z)}},w=h.addHouse({...et(-J,J,-$,$),y:G,fl:Y,mid:X(.5,.5),win:[],rooms:[[X(J-1.5,.5),X(-J+1.5,$-1.5),X(J-1.5,-$+1.5),X(.5,$-1.5)]],doors:nt.map(([U,F])=>({in:X(U,F*($-1.5)),at:X(U,F*$),side:[X(U-1.5,F*($+.75)),X(U+1.5,F*($+.75)),X(U-2.6,F*($+.8)),X(U+2.6,F*($+.8))]}))});if(w.window=(U,F,H,z,tt)=>{let st=X(U,F),dt=X(H,z),pt=X(0,0),ut;tt?(ut={p:new I(st.x,G+q,st.z),h:.95,taken:null},ut.p.up=w,u.push(ut)):ut=m(st.x,st.z,.95),ut.house=w,ut.nx=dt.x-pt.x,ut.nz=dt.z-pt.z,w.win.push(ut)},Y>1){let U=-J+1.5,F=U+2.95,H=-$+.3,z=H+1.35;w.zone=et(-J,F,-$,z+.25),w.strip=et(-J,U+.1,-$,z-.1),w.hole=et(U-.33,F+.1,-$-1,z+.4),w.foot=[X(U,z+.85),X(U-.6,H+.68)],w.exit=X(F+.5,H+.68),w.corners=[X(F+.5,z+.55),X(U-.55,z+.55)],w.inHole=(tt,st)=>tt>U-.4&&tt<F+.2&&st<z+.4,w.rooms.push([X(J-1.3,.5),X(-J+1.4,$-1.4),X(J-1.3,-$+1.3),X(0,$-1.4)].map(tt=>Object.assign(tt,{up:w})))}return w},ne=(D,N,V,G,Y,nt=1.2)=>(Y%2&&([V,G]=[G,V]),d.some(J=>D-V/2-nt<J.x1&&D+V/2+nt>J.x0&&N-G/2-nt<J.z1&&N+G/2+nt>J.z0));function rt(D,N,V,G,Y,nt,J){let $=P(D,N,c(D,N)+.02,V),X=G/2,et=Y/2,w=nt>1,U=.12+nt*q,F={c:J.trim,sh:J.sh};Ut($,G,Y),bt($,G,Y),$.bx(-X,X,-1.2,.12,-et,et,J.floor||"#7d6248",{walk:!0}),$.bx(-X-.06,X+.06,-1.2,.5,et,et+.06,J.base),$.bx(-X-.06,X+.06,-1.2,.5,-et-.06,-et,J.base),$.bx(-X-.06,-X,-1.2,.5,-et,et,J.base),$.bx(X,X+.06,-1.2,.5,-et,et,J.base);let H,z=-X+2.5+Math.floor(i()*(G-5)),tt=[];for(let ut=-X+1.6;ut<=X-1.5;ut+=2.4)tt.push(ut);let st=.5*(i()<.5?-1:1),dt=-X+K+1.2,pt=-et+K;for(let ut=0;ut<nt;ut++){let Et=.12+ut*q,Nt=ut?tt.map(_t=>Q(_t)):[yt(z),...tt.filter(_t=>Math.abs(_t-z)>2.05).map(_t=>Q(_t))],oe=ut||!w?tt.map(_t=>Q(_t)).filter(_t=>ut||Math.abs(_t.c-st)>2):tt.filter(_t=>_t>dt+4.4).map(_t=>Q(_t));if(!ut){let _t=w?X-2.5+X%1:st,Ae=oe.filter($t=>Math.abs($t.c-_t)>2.05);oe.length=0,oe.push(yt(_t),...Ae),H=Kt($,G,Y,$.v(0,.12,0)[1],nt,[[z,1],[_t,-1]])}O($,"x",-X,X,et-K,et,Et,q,J.wall,Nt,F,1),O($,"x",-X,X,-et,-et+K,Et,q,J.wall,oe,F,-1);let ve=Y>7?[Q(et*.4),Q(-et*.4+(w?.6:0))]:[Q(.2)];O($,"z",-et+K,et-K,-X,-X+K,Et,q,J.wall,ve,F,-1),O($,"z",-et+K,et-K,X-K,X,Et,q,J.wall,ve,F,1);for(let[_t,Ae]of[[Nt,1],[oe,-1]])for(let $t of _t){let li=Ae*(et-K-.7);$t.y0&&!(ut&&H.inHole($t.c,li))&&H.window($t.c,li,0,Ae,ut)}for(let _t of ve)for(let Ae of[-1,1]){let $t=Ae*(X-K-.7);ut&&H.inHole($t,_t.c)||H.window($t,_t.c,Ae,0,ut)}let _e=Et+q-.2,Ie=Et+q,pe="#8a6c4c";if(w&&ut===0){let _t=dt+2.95,Ae=pt+1.35;$.bx(-X+K,dt,_e,Ie,-et+K,et-K,pe,{walk:!0}),$.bx(_t,X-K,_e,Ie,-et+K,et-K,pe,{walk:!0}),$.bx(dt,_t,_e,Ie,Ae,et-K,pe,{walk:!0});for(let $t=0;$t<9;$t++)$.bx(dt+$t*.31,$t===8?_t+.02:dt+($t+1)*.31+.02,.12,.12+($t+1)*.31,pt,Ae,$t%2?"#7a5c40":"#84664a",{walk:!0});$.bx(dt,_t,Ie+.8,Ie+.88,Ae,Ae+.07,"#5d442e");for(let $t=0;$t<4;$t++)$.bx(dt+$t*.95,dt+$t*.95+.06,Ie,Ie+.8,Ae,Ae+.06,"#5d442e");$.bx(dt,_t,Ie,Ie+.9,Ae,Ae+.07,null,!0)}else $.bx(-X+K,X-K,_e,Ie,-et+K,et-K,pe,{walk:!0})}{let ut=X-1.7,Et=et-1.9;if(Math.abs(ut-z)>2.2){$.bx(ut-.7,ut+.7,.84,.92,Et-.45,Et+.45,"#6e5034");for(let[Nt,oe]of[[-.6,-.36],[.54,-.36],[-.6,.3],[.54,.3]])$.bx(ut+Nt,ut+Nt+.07,.12,.84,Et+oe,Et+oe+.07,"#5b412a");$.bx(ut-.7,ut+.7,.12,.92,Et-.45,Et+.45,null,!0)}}if(J.flat)$.bx(-X-.2,X+.2,U,U+.25,-et-.2,et+.2,B(J.wall,.8),{walk:!0});else{Z($,G,Y,U,Y*.42,J.roof,J.wall);let ut=X*.55;$.bx(ut-.35,ut+.35,U,U+Y*.42+.7,-et*.35-.35,-et*.35+.35,"#8a5a44")}}function xt(D,N,V,G=12,Y=18){let nt=P(D,N,c(D,N)+.02,V),J=G/2,$=Y/2,X="#7c4a34",et={c:.5,w:4,y0:0,y1:3.4};Ut(nt,G,Y),bt(nt,G,Y),nt.bx(-J,J,-1.2,.08,-$,$,"#8b7a58",{walk:!0});for(let[U,F,H]of[[$-K,$,1],[-$,-$+K,-1]])O(nt,"x",-J,J,U,F,.08,4.2,X,[et],{c:"#d8d2c2"},H);for(let[U,F,H]of[[-J,-J+K,-1],[J-K,J,1]])O(nt,"z",-$+K,$-K,U,F,.08,4.2,X,[Q(-4),Q(4)],{c:"#d8d2c2"},H);{let U=Kt(nt,G,Y,nt.v(0,.08,0)[1],1,[[et.c,1],[et.c,-1]]);for(let F of U.doors)F.side=F.side.map((H,z)=>{let tt=[-2.7,2.7,-3.8,3.8][z],st=nt.T(et.c+tt,(F===U.doors[0]?1:-1)*($+.75));return{x:st[0],z:st[1]}});for(let F of[-1,1])for(let H of[-4,4])[[-1,-4],[1,4]].some(z=>z[0]===F&&z[1]===H)||U.window(F*(J-K-.7),H,F,0,0)}let w=P(D,N,c(D,N)+.02,(V+1)%4);Z(w,Y,G,4.28,3.6,"#6d5a52",X);for(let[U,F]of[[-J+1.6,-4],[-J+1.6,-2.5],[J-1.6,3],[J-1.6,4.6]])nt.bx(U-.9,U+.9,.08,1.2,F-.7,F+.7,"#c2a255",!0);{let U=nt.T(-J+1.6,-1);m(U[0],U[1],1.2);let F=nt.T(J-1.6,1.6);m(F[0],F[1],1.2)}}let kt=(D,N,V,G,Y=1.05,nt="#8f897b",J=.45)=>{let $=D===V,X=Math.abs($?G-N:V-D),et=Math.max(1,Math.round(X/4)),w=Math.sign($?G-N:V-D)*X/et;for(let U=0;U<et;U++){let F=($?N:D)+w*U,H=F+w,z=Math.min(F,H),tt=Math.max(F,H),st=(z+tt)/2,dt=$?D:st,pt=$?st:N;if(s(dt,pt)<1.2||ne(dt,pt,$?1:4,$?4:1,0,0))continue;let ut=c(dt,pt),Et=$?[D-J/2,D+J/2,z,tt]:[z,tt,N-J/2,N+J/2];b.box(Et[0],Et[1],ut-.8,ut+Y,Et[2],Et[3],nt),b.box(Et[0]-.05,Et[1]+.05,ut+Y,ut+Y+.09,Et[2]-.05,Et[3]+.05,B(nt,.82)),A(Et[0],Et[1],ut-1,ut+Y+.05,Et[2],Et[3]);for(let Nt of[-1,1])m($?D+Nt*.85:st,$?st:N+Nt*.85,Y)}},vt=(D,N,V,G,Y,nt)=>{if(ne(D,N,V,G,0,.3))return;let J=c(D,N);b.box(D-V/2,D+V/2,J-.5,J+Y,N-G/2,N+G/2,nt),A(D-V/2,D+V/2,J-1,J+Y,N-G/2,N+G/2);for(let[$,X]of[[V/2+.7,0],[-V/2-.7,0],[0,G/2+.7],[0,-G/2-.7]])m(D+$,N+X,Y);return J},Vt=(D,N,V)=>{for(let nt=0;nt<4;nt++)for(let J=0;J<6-nt%2;J++){let $=-1.7+(J+nt%2*.5)*.5666666666666667,X=c(D,N)+nt*.25;V?b.box(D-.28,D+.28,X,X+.24,N+$+.02,N+$+3.4/6-.02,J%2?"#a3946c":"#958660"):b.box(D+$+.02,D+$+3.4/6-.02,X,X+.24,N-.28,N+.28,J%2?"#a3946c":"#958660")}let Y=c(D,N);V?A(D-.3,D+.3,Y-1,Y+1,N-3.4/2,N+3.4/2):A(D-3.4/2,D+3.4/2,Y-1,Y+1,N-.3,N+.3);for(let nt of[-1,1])m(V?D+nt:D,V?N:N+nt,1)},te=(D,N,V,G)=>{if(ne(D,N,V?2:4.4,V?4.4:2,0,.4))return;let Y=P(D,N,c(D,N),V?0:1);Y.bx(-.9,.9,.35,.95,-2.1,2.1,G),Y.bx(-.78,.78,.95,1.45,-1.1,1,"#22262a"),Y.bx(-.8,.8,1.42,1.5,-.95,.85,G);for(let nt of[-.86,.66])for(let J of[-1.5,1.05])Y.bx(nt,nt+.2,0,.62,J,J+.62,"#1b1b1b");Y.bx(-.9,.9,-.5,1.4,-2.1,2.1,null,!0);for(let[nt,J]of[[1.6,0],[-1.6,0],[0,2.8],[0,-2.8]]){let $=Y.T(nt,J);m($[0],$[1],1.3)}},jt=["#d9cdb4","#cdbb98","#d3c6bb","#c6a58a","#bfc3b8","#dcd6c8"],fe=["#9a6450","#8d5c4a","#85604f","#6a6b6e"],ht=["#4d6b58","#4b5f77","#7a3d33","#5b4a3a",null],ft=D=>D[Math.floor(i()*D.length)],k=()=>({wall:ft(jt),roof:ft(fe),trim:"#e9e4d6",sh:ft(ht),base:"#857d70"}),Ot=(D,N,V,G,Y,nt)=>{let J=N;for(;J<V;){let $=ft([8,8,10,10,12]),X=Math.round(J+$/2),et=D==="x"?X:G,w=D==="x"?G:X,U=8;if(X+$/2>V)break;if(nt.some(([F,H])=>X+$/2>F&&X-$/2<H)){J+=2;continue}ne(et,w,$,U,Y)||rt(et,w,Y,$,U,i()<.6?2:1,k()),J=X+$/2+ft([2,3,4])}};{let D=P(0,-38,c(0,-38)+.02,0),N="#b9b1a0";Ut(D,12,22),bt(D,12,22),D.bx(-6,6,-1.2,.12,-11,11,"#8b8578",{walk:!0});let V=$=>({c:$,w:1.2,y0:1.5,y1:5}),G={c:"#d8d2c2"};O(D,"x",-6,6,11-K,11,.12,7,N,[{c:.5,w:2.4,y0:0,y1:3.2}],G,1),O(D,"x",-6,6,-11,-11+K,.12,7,N,[yt(3.5)],G,-1);for(let[$,X,et]of[[-6,-6+K,-1],[6-K,6,1]])O(D,"z",-11+K,11-K,$,X,.12,7,N,[-7,-2.5,2,6.5].map(V),G,et);Z(P(0,-38,c(0,-38)+.02,1),22,12,7.12,5.6,"#5a5b60",N);for(let $=0;$<5;$++)for(let X of[-1,1])D.bx(X*3-1.5,X*3+1.5,.12,.95,-6+$*2.6,-5.6+$*2.6,"#6a4c32",!0);D.bx(-1.3,1.3,.12,1.1,-9.2,-8.4,"#cfc8b8",!0);let Y=P(-9,-30,c(0,-38),0);Ut(Y,6,6),bt(Y,6,6),Y.bx(-3,3,-1,19,-3,3,N,!0),Y.bx(-3.2,3.2,12,12.4,-3.2,3.2,"#d8d2c2"),Y.bx(-3.3,3.3,19,19.5,-3.3,3.3,"#d8d2c2");for(let $ of[-1,1])Y.bx(-.8,.8,14,17.4,$*3-.03,$*3+.03,"#26282b"),Y.bx($*3-.03,$*3+.03,14,17.4,-.8,.8,"#26282b");let nt=Y.v(0,30,0),J=[[-3.5,3.5],[3.5,3.5],[3.5,-3.5],[-3.5,-3.5]].map($=>Y.v($[0],19.5,$[1]));for(let $=0;$<4;$++)M.tri(J[$],J[($+1)%4],nt,"#4f5358",[[0,0],[3,0],[1.5,4]])}rt(2,31,2,16,10,2,{wall:"#cbb894",roof:"#5e5f63",trim:"#efe9da",sh:"#4b5f77",base:"#857d70"});let mt=[[-42,-26],[32,48]];Ot("x",-106,104,-12,0,[[-23,23],mt[1]]),Ot("x",-106,104,12,2,[[-23,23],mt[0]]),Ot("z",-104,-22,52,3,[]),Ot("z",-104,-22,28,1,[[-52,-24]]),Ot("z",22,104,-46,1,[]),Ot("z",42,104,-22,3,[]);for(let[D,N,V]of[[-78,-36,0],[-60,-52,1],[84,-34,0],[82,34,2],[66,44,2],[-82,38,2]])ne(D,N,10,8,V)||rt(D,N,V,10,8,1+(i()<.4),k());for(let[D,N,V,G]of[[-100,-24,-66,-24],[-100,-24,-100,-60],[62,-26,100,-26],[100,-26,100,-66],[-104,26,-64,26],[60,26,104,26],[104,26,104,60],[-62,60,-62,96],[16,44,16,80],[16,80,-12,80],[70,-50,70,-90]])kt(D,N,V,G);for(let[D,N,V,G]of[[-57,2,0,"#5b6a78"],[14,9,1,"#7a2f28"],[66,-2.2,0,"#3f4a44"],[41,-58,1,"#8a8a86"],[-35,62,1,"#6e6a52"],[-12,-14,0,"#30363c"],[91,2.4,0,"#4a3f36"]])te(D,N,V,G);for(let[D,N,V]of[[-22,1.5,1],[24,-1.5,1],[6,-12,0],[-8,12,0],[40,-24,0],[-34,26,0],[-88,0,1],[88,-1,1],[44,-88,0],[-30,90,0]])Vt(D,N,V);vt(4,11,3.2,3.2,.9,"#a8a294");for(let D=0;D<22;D++){let N=Math.round((i()-.5)*190),V=Math.round((i()-.5)*190);Math.hypot(N,V)<105&&s(N,V)>1.5&&vt(N,V,1.1,1.1,1.1,ft(["#7a5c38","#86663f","#5c6a4c"]))}for(let D of[Qn[1],Qn[2]]){let{x:N,z:V}=D,G=D.n==="west farm"?1:-1;rt(N-G*16,V-18,0,12,8,2,{...k(),wall:"#c9b79a"}),xt(N+G*18,V+2,0),xt(N-G*18,V+16,1,10,14),kt(N-30,V-32,N+30,V-32),kt(N-32,V-30,N-32,V+6),kt(N+32,V-30,N+32,V+30),Vt(N,V-24,0),Vt(N+G*3,V+24,0),te(N+G*4,V-8,1,"#8c3b2c");let Y=c(N,V),nt=[];for(let X=0;X<12;X++)nt.push([Math.cos(X/6*Math.PI)*2.2,-Math.sin(X/6*Math.PI)*2.2]);let J=N+G*30,$=V-14;for(let X=0;X<12;X++){let et=nt[X],w=nt[(X+1)%12];b.quad([J+et[0],Y-1,$+et[1]],[J+w[0],Y-1,$+w[1]],[J+w[0],Y+9,$+w[1]],[J+et[0],Y+9,$+et[1]],"#a9adad"),b.tri([J+et[0],Y+9,$+et[1]],[J+w[0],Y+9,$+w[1]],[J,Y+11,$],"#8d9293")}A(J-1.9,J+1.9,Y-1,Y+10,$-1.9,$+1.9)}for(let[D,N,V,G]of[[-284,-276,1,10],[-256,-278,0,8],[-250,-242,3,10],[-286,-244,1,8],[-268,-302,0,12]])rt(D,N,V,G,8,1+(i()<.5),k());kt(-300,-290,-300,-236),kt(-240,-290,-240,-256),Vt(-268,-258,0);{let D={wall:"#8f938c",trim:"#7c807a",sh:null,base:"#7c807a",floor:"#7f827d",flat:!0};rt(188,-302,0,8,6,1,D),rt(214,-298,3,8,6,1,D);let N=c(200,-290),V="#b9bcbc";for(let[G,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.box(200+G-.09,200+G+.09,N-1,N+34,-290+Y-.09,-290+Y+.09,V);for(let G=2;G<34;G+=2.5)b.box(199,201,N+G,N+G+.09,-291.05,-290.95,G%5?V:"#a8412f"),b.box(199,201,N+G,N+G+.09,-289.05,-288.95,V),b.box(198.95,199.05,N+G,N+G+.09,-291,-289,V),b.box(200.95,201.05,N+G,N+G+.09,-291,-289,G%5?V:"#a8412f");A(198.9,201.1,N-1,N+3,-291.1,-288.9);for(let[G,Y,nt]of[[186,-276,0],[198,-272,0],[212,-277,0],[178,-290,1],[178,-302,1],[226,-288,1],[194,-314,0],[208,-313,0]])Vt(G,Y,nt);for(let[G,Y]of[[206,-284],[193,-289],[204,-304]])vt(G,Y,1.4,1.4,1.2,"#5c6a4c")}for(let D of ha)if(D[4]==="barley"||D[4]==="pasture")for(let N=0;N<7;N++){let V=Math.round(D[0]+(i()-.5)*(D[2]-16)),G=Math.round(D[1]+(i()-.5)*(D[3]-16));x(V,G)>4&&s(V,G)>3&&vt(V,G,1.5,1.3,1.25,"#b99a50")}let Ft=[],wt=(D,N)=>{if(x(D,N)<6||s(D,N)<3||ne(D,N,4,4,0))return;let V=c(D,N),G=i();if(G<.55){let Y=.8+i()*.55;Ft.push({x:D,y:V+.25,z:N,s:Y,sy:Y*.95,r:i()*6,c:ft(["#8d897e","#7f7c73","#979183"])}),A(D-Y,D+Y,V-1,V+Y*1.05,N-Y,N+Y);for(let[nt,J]of[[Y+.7,0],[-Y-.7,0],[0,Y+.7],[0,-Y-.7]])m(D+nt,N+J,1)}else{let Y=i()<.5,nt=2.4+i(),J=G<.8?.75:1,$=G<.8?"#6d5941":"#7d7050",X=G<.8?.35:.7,et=Y?[D-X,D+X,N-nt,N+nt]:[D-nt,D+nt,N-X,N+X];b.box(et[0],et[1],V-.4,V+J,et[2],et[3],$),A(et[0],et[1],V-1,V+Math.max(J,.85),et[2],et[3]);for(let w of[-1,1])for(let U of[-1.3,0,1.3])m(Y?D+w*(X+.7):D+U,Y?N+U:N+w*(X+.7),1)}};for(let D=0;D<330;D++)wt((i()-.5)*1060,(i()-.5)*1060);for(let D of Qn.slice(1))for(let N=0;N<26;N++){let V=i()*6.283,G=D.r+8+i()*95;wt(D.x+Math.cos(V)*G,D.z+Math.sin(V)*G)}for(let D=0;D<46;D++){let N=i()*6.283,V=128+i()*80;wt(Math.cos(N)*V,Math.sin(N)*V)}let Xt=[],Ct=[],L=[],T=new Uint8Array(120*120),j=["#6b7d46","#77874c","#637542","#828c52"],ot=["#4c6446","#465d42","#556c4a"],ct=(D,N,V,G,Y)=>{x(N,V)<2&&D!==Ct||s(N,V)<2.2||ne(N,V,2,2,0,1)||(D.push({x:N,y:c(N,V)-.15,z:V,s:G,sy:G*(.88+i()*.3),r:i()*6.3,c:Y}),f.push({x:N,z:V,r:.34*G}))};for(let[D,N,V,G]of ha)for(let[Y,nt,J,$]of[[D-V/2,N-G/2,D+V/2,N-G/2],[D-V/2,N+G/2,D+V/2,N+G/2],[D-V/2,N-G/2,D-V/2,N+G/2],[D+V/2,N-G/2,D+V/2,N+G/2]]){if(i()<.22)continue;let X=Y===J,et=X?$-nt:J-Y,w=Math.floor(et/4),U=Math.floor(i()*w);if(i()<.25){X?kt(Y,nt+2,Y,nt+et*.6):kt(Y+2,nt,Y+et*.6,nt);continue}for(let H=0;H<w;H++){if(Math.abs(H-U)<2||H%11===5)continue;let z=X?Y:Y+H*4+2,tt=X?nt+H*4+2:nt;if(s(z,tt)<4||x(z,tt)<3||ne(z,tt,5,5,0))continue;let st=c(z,tt),dt=1.5;A(X?z-.6:z-2,X?z+.6:z+2,st-1,st+dt,X?tt-2:tt-.6,X?tt+2:tt+.6);for(let pt of[-1.2,1.2])m(X?z+pt:z,X?tt:tt+pt,dt);for(let pt=0;pt<4;pt++){let ut=-1.6+pt*1.05;Xt.push({x:X?z+(i()-.5)*.4:z+ut,y:st+.55,z:X?tt+ut:tt+(i()-.5)*.4,s:.95+i()*.3,sy:1+i()*.35,r:i()*6,c:ft(j)})}H%4===1&&i()<.6&&ct(Ct,X?z+1.4:z,X?tt:tt+1.4,.9+i()*.6,ft(j))}}for(let[D,N,V,G]of qu){let Y=Math.floor(Math.PI*V*G/(t?85:150));for(let nt=0;nt<Y;nt++){let J=i()*6.283,$=Math.sqrt(i()),X=D+Math.cos(J)*$*V,et=N+Math.sin(J)*$*G;Math.max(Math.abs(X),Math.abs(et))>585||E(X,et,-3)||(i()<.45?ct(L,X,et,1.1+i()*.7,ft(ot)):ct(Ct,X,et,.9+i()*.6,ft(j)),i()<.3&&s(X,et)>3&&Xt.push({x:X+2,y:c(X+2,et)+.25,z:et,s:.6+i()*.5,r:i()*6,c:ft(j)}))}for(let nt=0;nt<120;nt++)for(let J=0;J<120;J++)Math.hypot((J*10-595-D)/V,(nt*10-595-N)/G)<.95&&(T[nt*120+J]=1)}for(let D=0;D<26;D++){let N=(i()-.5)*220,V=(i()-.5)*220;Math.hypot(N,V)<118&&ct(Ct,N,V,.8+i()*.4,ft(j))}for(let D=0;D<150;D++){let N=(i()-.5)*1100,V=(i()-.5)*1100;!E(N,V,-2)&&x(N,V)>5&&ct(Ct,N,V,.8+i()*.7,ft(j))}let at=(D,N,V,G,Y)=>{let nt=new Uo(G,Y).toNonIndexed(),J=nt.attributes.position,$=nt.attributes.normal;for(let X=0;X<J.count;X++){let et=J.getX(X),w=J.getY(X),U=J.getZ(X),F=Math.hypot(et,w,U),H=1+.16*Math.sin(et*9+w*7+U*11+D*5);$.setXYZ(X,et/F,w/F,U/F),J.setXYZ(X,D+et*H,N+w*.86*H,V+U*H)}return nt},Bt=(D,N)=>{let V=[],G=[],Y=[],nt=new Wt,J=D.length?Math.max(...D.map(et=>et[1]+et[3])):1;for(let et of D){let w=at(...et,et[4]||0),U=w.attributes.position,F=w.attributes.normal;for(let H=0;H<U.count;H++){V.push(U.getX(H),U.getY(H),U.getZ(H)),G.push(F.getX(H),F.getY(H),F.getZ(H));let z=.5+.62*Cr((U.getY(H)-et[1]+et[3])/(2*et[3]),0,1)*(.7+.3*U.getY(H)/J);Y.push(z,z,z)}}for(let et of N){let w=et.attributes.position,U=et.attributes.normal,F=et.userData.c;nt.set(F||"#8a7a68");for(let H=0;H<w.count;H++)V.push(w.getX(H),w.getY(H),w.getZ(H)),G.push(U.getX(H),U.getY(H),U.getZ(H)),Y.push(nt.r,nt.g,nt.b)}let $=new Re,X=(et,w)=>$.setAttribute(et,new ye(new Float32Array(w),3));return X("position",V),X("normal",G),X("color",Y),$},Tt=(D,N,V)=>{let G=new Ke(D,N,V,5,1,!0).toNonIndexed();return G.translate(0,V/2,0),G},zt=(D,N,V,G)=>{let Y=new _i(D,N,7,1,!0).toNonIndexed();return Y.translate(0,V+N/2,0),Y.userData.c="#"+new Wt(G,G,G).getHexString(),Y},ce=new de({vertexColors:!0});r.add(Rr(Bt([[0,6,0,2.2,1],[1.7,4.4,.6,1.75],[-1.5,4.8,1,1.8],[.2,4.1,-1.7,1.7],[-1,3.6,-.6,1.3],[.6,3.5,1.7,1.3]],[Tt(.2,.36,3.8)]),ce,Ct,200),Rr(Bt([],[Tt(.14,.26,2.4),zt(1.9,3.4,1.5,.62),zt(1.5,3,3.5,.8),zt(1.05,2.8,5.3,1)]),ce,L,200),Rr(Bt([[0,0,0,1]],[]),ce,Xt,200,t));{let D=new Ps(1,0);D.scale(1.15,.85,1.05);let N=D.attributes.position.count;D.setAttribute("color",new ye(new Float32Array(N*3).fill(1),3)),r.add(Rr(D,new de({vertexColors:!0,flatShading:!0}),Ft,200))}let gt=document.createElement("canvas");gt.width=gt.height=128;let Pt=gt.getContext("2d");Pt.fillStyle="#d9d9d9",Pt.fillRect(0,0,128,128);for(let D=0;D<8;D++)for(let N=-1;N<8;N++){let V=N*16+D%2*8,G=D*16,Y=196+Math.floor(i()*60);Pt.fillStyle=`rgb(${Y},${Y},${Y})`,Pt.fillRect(V+.5,G,15,15),Pt.fillStyle="rgba(0,0,0,.42)",Pt.fillRect(V,G+13.5,16,2.5),Pt.fillStyle="rgba(0,0,0,.2)",Pt.fillRect(V,G,1,16)}let qt=new Vi(gt);qt.wrapS=qt.wrapT=Vn,qt.colorSpace=Je,qt.anisotropy=4,r.add(b.mesh(Wc(new de({vertexColors:!0}),.5,.26)),M.mesh(new de({vertexColors:!0,map:qt})));let ee=(D,N)=>{let V=(Cr(Math.floor(y(N)),0,g-1)*g+Cr(Math.floor(y(D)),0,g-1))*4;return[R[V],R[V+1],R[V+2]]},Lt=8,re=t?5:3,ie=t?70:45,we=(2*re+1)**2*ie,W=new Gs,St=[];for(let D=0;D<8;D++){let N=D*.785+.3,V=Math.cos(N*2.3)*.36,G=Math.sin(N*3.1)*.36,Y=.02,nt=.17+D%3*.08,J=Math.cos(N)*.1,$=Math.sin(N)*.1;W.tri([V-Math.cos(N)*Y,0,G-Math.sin(N)*Y],[V+Math.cos(N)*Y,0,G+Math.sin(N)*Y],[V+J,nt,G+$],"#ffffff"),St.push(.72,.72,1.3)}let it=W.geo(),lt=it.attributes.normal,Dt=it.attributes.color;for(let D=0;D<lt.count;D++)lt.setXYZ(D,0,1,0),Dt.setXYZ(D,St[D],St[D],St[D]);let It=new de({vertexColors:!0,side:Ne});It.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <normal_fragment_begin>",se.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))};let Yt=new fi(it,It,we);Yt.frustumCulled=!1,Yt.receiveShadow=t,Yt.count=0,r.add(Yt);let Ce=new he,$e=new Le,ge=new I,mi=new I,Ci=new I(0,1,0),Xs=new Wt,Ys=1e9,ki=1e9;function $s(D){let N=Math.floor(D.x/Lt),V=Math.floor(D.z/Lt);if(N===Ys&&V===ki)return;Ys=N,ki=V;let G=0,Y=(N+.5)*Lt,nt=(V+.5)*Lt,J=(re+.5)*Lt;for(let $=V-re;$<=V+re;$++)for(let X=N-re;X<=N+re;X++){let et=Jn((X+500)*1009+($+500)*9176);for(let w=0;w<ie;w++){let U=(X+et())*Lt,F=($+et())*Lt,H=et()*6.28,z=et(),tt=Math.hypot(U-Y,F-nt)/J;if(tt>1||Math.abs(U)>595||Math.abs(F)>595)continue;let st=E(U,F),dt=ee(U,F);if(dt[0]-dt[2]<24||dt[1]<dt[0]-4&&!(st&&st[4]!=="plow")||st&&st[4]==="plow"||x(U,F)<0&&dt[1]<dt[0]||h.inside(ge.set(U,c(U,F)+.1,F)))continue;let pt=st&&st[4]!=="pasture",ut=(pt?1.5:1)*(.75+z*.6)*(1-Ws(.72,1,tt));ut<.1||(Ce.compose(ge.set(U,c(U,F)-.03,F),$e.setFromAxisAngle(Ci,H),mi.set(ut,ut*(pt?1.35:1),ut)),Yt.setMatrixAt(G,Ce),Xs.setRGB(dt[0]/255*1.06,dt[1]/255*1.08,dt[2]/255,Je),Yt.setColorAt(G,Xs),G++)}}Yt.count=G,Yt.instanceMatrix.needsUpdate=!0,Yt.instanceColor&&(Yt.instanceColor.needsUpdate=!0)}return r.add(new Oo(16774888,.75)),h.buildNav(),{size:ts,terrain:l,world:h,coverPts:u,trees:f,veg:{g:T,n:120,c:10},prints:d,img:_,update:$s,fog:[1.6,1.75]}}var da={rifle:{name:"Rifle",mag:30,res:600,rof:.092,dmg:34,ads:.0016,hip:.018,kick:1,fov:30,reload:2.2,move:1,vol:1,pitch:1},carbine:{name:"Carbine",mag:30,res:540,rof:.08,dmg:28,ads:.0024,hip:.013,kick:.75,fov:38,reload:1.9,move:1.06,vol:.85,pitch:1.2},mg:{name:"Machine gun",mag:100,res:1e3,rof:.075,dmg:32,ads:.004,hip:.03,kick:.95,fov:38,reload:4.6,move:.84,vol:1.1,pitch:.82,brace:!0},dmr:{name:"Marksman rifle",mag:10,res:150,rof:.4,dmg:78,ads:3e-4,hip:.035,kick:3.6,fov:12.5,reload:2.7,move:.95,vol:1.3,pitch:.7,scope:!0},pistol:{name:"Pistol",mag:12,res:120,rof:.17,dmg:30,ads:.004,hip:.012,kick:1.3,fov:50,reload:1.4,move:1.08,vol:.6,pitch:1.5},launcher:{name:"Rocket launcher",mag:1,res:6,rof:.6,dmg:0,ads:.002,hip:.012,kick:3,fov:42,reload:3.2,move:.86,vol:1,pitch:1,rocket:!0}},fa={rifleman:{name:"Rifleman",icon:"fire",guns:["rifle","pistol"],nades:3},gunner:{name:"Gunner",icon:"mg",guns:["mg","pistol"],nades:1},medic:{name:"Medic",icon:"revive",guns:["carbine","pistol"],nades:3,smoke:!0},marksman:{name:"Marksman",icon:"aim",guns:["dmr","pistol"],nades:1},rocketeer:{name:"Rocketeer",icon:"msl",guns:["carbine","launcher"],nades:1}},Ku={rifleman:{mag:30,reload:2.6,err:1,dmg:1,burst:1,gap:1,supp:.14},gunner:{mag:100,reload:5,err:1.35,dmg:.85,burst:2.6,gap:.6,supp:.24},medic:{mag:30,reload:2.3,err:1.1,dmg:.85,burst:1,gap:1.1,supp:.12},marksman:{mag:10,reload:3,err:.45,dmg:2,burst:0,gap:3.4,supp:.2},rocketeer:{mag:30,reload:2.3,err:1.15,dmg:.85,burst:1,gap:1.1,supp:.14}},Yc=[["rifleman","gunner","medic","rifleman"],["rifleman","gunner","marksman","rifleman"],["rifleman","medic","rocketeer","gunner"]],le=(r,t,e,i,n,s,o=0)=>{let a=new De(r,t,e);return o&&a.rotateX(o),a.translate(i,n,s),a},un=(r,t,e,i,n,s=14,o=!1)=>{let a=new Ke(r,r,t,s,1,o);return a.rotateX(Math.PI/2),a.translate(e,i,n),a},Yu=(r,t,e)=>{let i=t.clone().sub(r),n=new Ke(e*.9,e,i.length(),8);return n.applyQuaternion(new Le().setFromUnitVectors(new I(0,1,0),i.normalize())),n.translate((r.x+t.x)/2,(r.y+t.y)/2,(r.z+t.z)/2),n},Ri=(r,t,e)=>new I(r,t,e),ua=5790818,$u=6975070,Te=3422012,Ir=9075288,Yx=3814702,Zu=5595199,Ju=(r,t,e)=>({geo:new ii(.037,8,6).scale(1.05,.9,1.35).translate(r,t,e),color:Yx});function ju(r){let t=new xe,e=new de({vertexColors:!0,emissive:2763824}),i=(u,d=t)=>{let f=new Gt(Gi(u),e);return d.add(f),f},n=new xe;t.add(n);let s=-.7,o=.075,a=[0,-.06,-.09],l=(u,d)=>i([{geo:Yu(Ri(.09,-.16,.36),u,.04),color:Zu},Ju(u.x-.012,u.y+.015,u.z-.03),{geo:Yu(Ri(-.13,-.2,.05),d,.042),color:Zu},Ju(d.x+.008,d.y+.01,d.z-.03)]),c=(u,d,f=.0016)=>{let m=new Gt(new Wn(f,10),new Ge({color:16722464,depthTest:!1}));m.position.set(0,u,d),m.renderOrder=5,t.add(m)},h=(u,d,f,m)=>{let x=new Gt(un(u,d,0,f,m,16,!0),new de({color:1842464,side:Ne}));t.add(x)};if(r==="carbine")i([{geo:le(.048,.07,.26,0,0,0),color:ua},{geo:le(.05,.052,.18,0,0,-.22),color:Ir},{geo:le(.02,.02,.12,0,.004,-.37),color:Te},{geo:le(.03,.03,.05,0,.004,-.45),color:Te},{geo:le(.026,.012,.36,0,.041,-.06),color:Te},{geo:le(.03,.085,.045,0,-.09,.07,-.35),color:Te},{geo:le(.012,.012,.2,0,0,.22),color:Te},{geo:le(.034,.1,.02,0,-.02,.32),color:Te},{geo:le(.028,.02,.045,0,.055,-.04),color:1842464}]),h(.024,.05,.08,-.04),c(.08,-.064),o=.08,i([{geo:le(.028,.13,.055,0,-.05,0,.18),color:Te}],n),a=[0,-.05,-.07],l(Ri(.02,-.11,.1),Ri(-.02,-.05,-.22)),s=-.49;else if(r==="mg")i([{geo:le(.075,.1,.42,0,0,-.02),color:ua},{geo:le(.08,.018,.3,0,.058,-.03),color:Te},{geo:un(.019,.5,0,.012,-.48),color:Te},{geo:un(.03,.09,0,.012,-.74),color:Te},{geo:le(.07,.055,.2,0,-.02,-.32),color:$u},{geo:le(.012,.02,.26,.045,-.03,-.5,.12),color:Te},{geo:le(.012,.02,.26,-.045,-.03,-.5,.12),color:Te},{geo:le(.034,.09,.045,0,-.1,.1,-.35),color:Te},{geo:le(.046,.1,.22,0,-.015,.3),color:$u},{geo:le(.02,.05,.02,.05,.085,-.1,.5),color:Te},{geo:le(.03,.02,.06,0,.076,0),color:1842464}]),h(.026,.055,.108,0),c(.108,-.028),o=.108,i([{geo:le(.1,.12,.13,-.02,-.06,0),color:5857343},{geo:le(.045,.05,.05,-.045,.02,0),color:11569724}],n),a=[0,-.06,-.08],l(Ri(.02,-.12,.13),Ri(-.03,-.07,-.28)),s=-.8;else if(r==="dmr")i([{geo:le(.05,.075,.34,0,0,0),color:Ir},{geo:le(.05,.05,.32,0,-.005,-.32),color:Ir},{geo:le(.02,.02,.34,0,.008,-.62),color:Te},{geo:le(.034,.03,.09,0,.008,-.82),color:Te},{geo:le(.034,.09,.05,0,-.09,.09,-.4),color:Ir},{geo:le(.044,.1,.24,0,-.03,.29),color:Ir},{geo:le(.036,.02,.14,0,.03,.27),color:Te},{geo:un(.02,.26,0,.085,-.03),color:1842464},{geo:un(.029,.08,0,.085,-.19),color:1842464},{geo:un(.025,.06,0,.085,.11),color:1842464},{geo:le(.02,.04,.03,0,.055,-.1),color:Te},{geo:le(.02,.04,.03,0,.055,.04),color:Te}]),i([{geo:le(.03,.08,.08,0,-.03,0),color:Te}],n),a=[0,-.05,-.08],o=.085,l(Ri(.02,-.11,.12),Ri(-.02,-.05,-.32)),s=-.88;else if(r==="pistol")i([{geo:le(.03,.036,.2,0,.012,-.1),color:Te},{geo:le(.028,.022,.17,0,-.014,-.09),color:ua},{geo:le(.03,.1,.045,0,-.06,-.01,-.25),color:Te},{geo:le(.006,.012,.01,0,.036,-.19),color:14606046},{geo:le(.008,.012,.01,-.009,.036,-.01),color:1842464},{geo:le(.008,.012,.01,.009,.036,-.01),color:1842464}]),i([{geo:le(.022,.09,.034,0,-.03,0,-.25),color:ua}],n),a=[0,-.05,-.005],o=.042,l(Ri(.02,-.07,.03),Ri(-.03,-.075,0)),s=-.22;else if(r==="launcher"){i([{geo:un(.048,.9,0,0,-.05),color:5857343},{geo:un(.056,.05,0,0,-.48),color:Te},{geo:un(.062,.1,0,0,.4),color:Te},{geo:le(.03,.1,.045,0,-.09,-.02,-.3),color:Te},{geo:le(.03,.09,.04,0,-.085,-.24),color:Te},{geo:le(.02,.05,.03,-.045,.06,-.2),color:Te}]);let u=new Gt(new Rn(.017,.021,18),new Ge({color:1382170,side:Ne}));u.position.set(0,.085,-.2),t.add(u),c(.085,-.201,.0018),o=.085,i([{geo:new _i(.04,.14,12).rotateX(-Math.PI/2).translate(0,0,0),color:8022588}],n),a=[0,0,-.55],l(Ri(.02,-.1,.02),Ri(-.02,-.1,-.22)),s=-.62}return t.userData={muzzle:new Be,mag:n,magAt:a,sightY:o},t.userData.muzzle.position.set(0,.004,s),t.add(t.userData.muzzle),n.position.set(...a),t}function td(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Re,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Qu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Qu(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Qu(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new ye(o,e,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var ed=(r,t,e)=>r<t?t:r>e?e:r,bi=(r,t)=>r+Math.random()*(t-r),Ni=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),es=(r=0,t=0,e=0)=>new I(r,t,e),id={valley:{view:455,base:[[-30,385],[-45,-405]],points:[["A","West farm",-330,160,36,0],["B","Hamlet",-268,-258,36,1],["C","Town",0,10,38,-1],["D","East farm",300,230,36,0],["E","Outpost",200,-288,34,1]]},town:{view:235,base:[[-25,200],[45,-200]],points:[["A","West end",-80,-2,28,-1],["B","Square",0,10,28,-1],["C","East end",80,0,28,-1]]}},pa=class{constructor(t){let e=t.setup,i=id[e.cmap]||id.valley;this.M=t,this.view=i.view,this.tickets=[e.ct,e.ct],this.full=e.ct,this.capT=0,this.bleedT=4,this.reinT=5,this.alphaT=0,this.lost=[0,0],this.base=i.base.map(o=>t.world.place(es(o[0],0,o[1]))),this.points=i.points.map(([o,a,l,c,h,u])=>({id:o,name:a,x:l,z:c,r:h,owner:u,p:u===0?1:u===1?-1:0,n:[0,0],pos:es(l,0,c)}));let n=new Ke(.05,.07,8,6),s=new di(2.4,1.4);s.translate(1.25,0,0);for(let o of this.points){let a=t.world.place(o.pos.clone()),l=o.flag=new xe;l.position.set(a.x,t.terrain.height(a.x,a.z),a.z);let c=new Gt(n,new de({color:12172733}));c.position.y=4,o.cloth=new Gt(s,new de({side:Ne,emissive:2236962})),l.add(c,o.cloth),t.scene.add(l),o.pos.y=l.position.y}this.flags()}flags(){for(let t of this.points)t.cloth.material.color.set(t.p>.02?3901149:t.p<-.02?13647918:15132383),t.cloth.position.y=1.6+Math.abs(t.p)*5.5}held(t){return this.points.filter(e=>e.owner===t).length}front(t,e){let i=this.base[1-t],n=1e9;for(let s of this.points)if(s.owner!==t){let o=Ni(s.pos,e);o<n&&(n=o,i=s.pos)}return i}near(t,e,i){let n=this.M,s=0;for(let o of n.units)o.team===t&&ue(o)&&Ni(o.pos,e)<i&&s++;return t===0&&ue(n.player)&&Ni(n.player.pos,e)<i&&s++,s}canSpawn(t,e){return e.owner===t&&this.near(1-t,e.pos,e.r+12)===0}spot(t,e){let i=this.base[t];if(!e)return nd(this.M,i.x+bi(-10,10),i.z+bi(-10,10));let n=Ni(i,e.pos)||1,s=Math.atan2(i.x-e.x,i.z-e.z)+bi(-.7,.7),o=Math.min(e.r+8,n);return nd(this.M,e.x+Math.sin(s)*o,e.z+Math.cos(s)*o)}pickSpawn(t){let e=null,i=Ni(this.base[t],this.front(t,this.base[t]))+bi(0,120);for(let n of this.points)if(this.canSpawn(t,n)){let s=Ni(n.pos,this.front(t,n.pos))+bi(0,160);s<i&&(i=s,e=n)}return e}squads(t,e){let i=this.M;for(;e>0;){let n=Math.min(4,e);e-=n,i.spawnForce(t,n,this.spot(t,this.pickSpawn(t)))}}start(){let t=this.M,e=t.setup;this.squads(0,e.friends-t.alphaSize),this.squads(1,e.enemies)}assign(t,e){let i=this.M,n=t.team,s=this.points[0],o=1e9;for(let c of this.points){let h=i.squads.filter(m=>m!==t&&m.team===n&&m.auto&&m.pt===c&&m.alive().length>1).length,u=c.n[1-n],d=c.owner===n&&Math.abs(c.p)>.98,f=Ni(c.pos,e)*.7+bi(0,110)+(d?h*260:h===1?-50:h>1?(h-1)*110:0);d?f+=u?-60:this.near(1-n,c.pos,130)?90:300:c.n[n]&&(f-=40),f<o&&(o=f,s=c)}t.pt=s,t.took=!1,t.objT=200;let a=Math.random()*6.283,l=Math.sqrt(Math.random())*s.r*.55;if(t.obj=i.world.place(es(s.x+Math.cos(a)*l,0,s.z+Math.sin(a)*l)),t.house=null,Math.random()<.5){let c=i.world.houses.filter(h=>Ni(h.mid,s.pos)<s.r-5&&h.win.length>3&&!i.squads.some(u=>u!==t&&u.house===h));if(c.length){let h=c[Math.floor(Math.random()*c.length)];t.house=h,t.garT=bi(40,80),t.obj=i.world.place(es(h.mid.x,0,h.mid.z))}}}onDeath(t){this.tickets[t.team]=Math.max(0,this.tickets[t.team]-1),this.lost[t.team]++}update(t){let e=this.M,i=e.setup,n=this.tickets,s=e.game.ui;if((this.capT-=t)<=0){this.capT=.25;for(let o of this.points){o.n[0]=this.near(0,o.pos,o.r),o.n[1]=this.near(1,o.pos,o.r);let a=ed(o.n[0]-o.n[1],-4,4),l=o.p,c=o.owner;a&&(o.p=ed(o.p+Math.sign(a)*(.025+.022*Math.abs(a))*.25*(o.n[0]&&o.n[1]?.5:1),-1,1),(l>0&&o.p<=0||l<0&&o.p>=0)&&o.owner>=0&&(s.killfeed(o.owner===0?`We are losing ${o.name}`:`${o.name} is up for grabs`),o.owner=-1),Math.abs(o.p)>=1&&c!==(o.p>0?0:1)&&(o.owner=o.p>0?0:1,s.message(o.owner===0?`${o.name} is ours`:`The enemy took ${o.name}`,2.6,o.owner===0?"good":"bad"),e.map3d&&(e.map3d.dirty=!0)))}this.flags()}if((this.bleedT-=t)<=0){this.bleedT=5;let o=this.held(0)-this.held(1);if(o){let a=o>0?1:0;n[a]=Math.max(0,n[a]-Math.min(2,Math.abs(o)))}}if((this.reinT-=t)<=0){this.reinT=5,e.squads=e.squads.filter(a=>a===e.friends||a.members.some(l=>!l.dead)),e.friends.members=e.friends.members.filter(a=>!a.dead);for(let a of[0,1]){let l=a===0?i.friends-e.alphaSize:i.enemies,c=e.units.filter(u=>u.team===a&&!u.dead&&u.squad!==e.friends).length,h=Math.min(l-c,8,n[a]);(h>=3||h>0&&c<l*.5)&&this.squads(a,h)}this.alphaT+=5;let o=e.player;this.alphaT>=20&&ue(o)&&n[0]>0&&(this.alphaT=0,this.fillAlpha(o.pos))}n[1]<=0?e.finish(!0):n[0]<=0&&e.finish(!1)}fillAlpha(t){let e=this.M,i=e.alphaSize-e.friends.members.filter(a=>!a.dead).length;if(i<=0)return;let n=null,s=Ni(this.base[0],t);for(let a of this.points)if(this.canSpawn(0,a)){let l=Ni(a.pos,t);l<s&&(s=l,n=a)}let o=this.spot(0,n);for(let a=0;a<i;a++)e.spawnUnit(0,es(o.x+bi(-4,4),0,o.z+bi(-4,4)),.7)}deploy(t){let e=this.M,i=e.player,n=this.spot(0,t&&this.canSpawn(0,t)?t:null);e.spawnPlayer(n);let s=this.front(0,i.pos);i.yaw=Math.atan2(i.pos.x-s.x,i.pos.z-s.z);for(let a of e.friends.alive())Ni(a.pos,i.pos)>70&&(e.world.place(a.pos.set(n.x+bi(-6,6),0,n.z+bi(-6,6))),a.pos.y=e.terrain.height(a.pos.x,a.pos.z),a.cover&&(a.cover.taken=null,a.cover=null),a.order=a.route=null);let o=e.alphaSize-e.friends.members.filter(a=>!a.dead).length;for(let a=0;a<o;a++)e.spawnUnit(0,es(n.x+bi(-6,6),0,n.z+bi(-6,6)),.7);this.alphaT=0}},nd=(r,t,e)=>r.world.place(es(t,0,e)),sd={stand:[0,0,0,0,0,1,0],run:[1.2,1,.1,0,0,.4,0],crouch:[0,0,1,0,0,1,0],prone:[0,0,0,0,0,1,1],dead:[0,0,0,0,2.5,0,0]},ma=class{constructor(t,e=64){this.set={},this.m=new he;let i=new de({vertexColors:!0});for(let n of[0,1])for(let s in sd){let o=Jo(n?"red":"blue");o.userData.fall="back",ks(o,...sd[s]),o.updateMatrixWorld(!0);let a=[];o.traverse(c=>{if(c.isMesh&&c.visible){let h=c.geometry.clone().applyMatrix4(c.matrixWorld);h.index&&(h=h.toNonIndexed());for(let u in h.attributes)["position","normal","color"].includes(u)||h.deleteAttribute(u);a.push(h)}});let l=this.set[n+s]=new fi(td(a),i,e);l.count=0,l.frustumCulled=!1,t.add(l),o.traverse(c=>c.geometry&&c.geometry.dispose())}this.max=e}sync(t,e,i){for(let n in this.set)this.set[n].count=0;for(let n of t){let s=n.pos.distanceToSquared(e)>i*i;if(n.mesh.visible=!s,!s)continue;let o=Math.hypot(n.vel.x,n.vel.z),a=this.set[n.team+(n.dead||n.downed?"dead":n.prone>.5?"prone":o>1.5?"run":n.crouch>.5?"crouch":"stand")];a.count>=this.max||(this.m.makeRotationY(n.yaw).setPosition(n.mesh.position),a.setMatrixAt(a.count++,this.m))}for(let n in this.set)this.set[n].instanceMatrix.needsUpdate=!0}};var rd=["Cole","Ramirez","Novak","Hayes","Brooks","Ortiz","Kowalski","Reyes","Mason","Silva"],ai=(r,t,e)=>r<t?t:r>e?e:r;var od=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,Ee=new I,ga=new I,qs=new I,$c=new I;function ad(r,t,e,i,n){let s=r.x-e.x,o=r.y-e.y,a=r.z-e.z,l=s*t.x+o*t.y+a*t.z,c=s*s+o*o+a*a-i*i,h=l*l-c;if(h<0)return-1;let u=-l-Math.sqrt(h);return u>=0&&u<=n?u:-1}var xa=class{constructor(t,e,i=!0,n="rifleman"){this.mode=t,this.team=e,this.ai=i,this.pos=new I,this.yaw=0,this.pitch=0,this.hp=100,this.dead=!1,this.deadT=0,this.crouch=0,this.prone=0,this.stride=0,this.hide=this.show=0,this.moveAmt=0,this.vel=new I,i&&(this.mesh=Jo(e===0?"blue":"red",n),t.scene.add(this.mesh)),this.state="move",this.goal=new I,this.target=null,this.seen=0,this.react=0,this.fireT=0,this.burst=0,this.burstGap=0,this.supp=0,this.thinkT=Math.random()*.3,this.cover=null,this.coverT=0,this.skill=.5,this.lastSeenPos=new I,this.stuckT=0,this.role=n,this.W=Ku[n],this.mag=this.W.mag,this.reloadT=0,this.rockets=n==="rocketeer"?3:0}gap(t){return this.mode.world.gap(this.pos,t)}eye(t){return t.set(this.pos.x,this.pos.y+(1.55-this.crouch*.5)*(1-this.prone)+.42*this.prone,this.pos.z)}chest(t){return t.set(this.pos.x,this.pos.y+(1.2-this.crouch*.45)*(1-this.prone)+.28*this.prone,this.pos.z)}hitParts(){let t=this.crouch,e=this.pos;if(this.prone>.5){let i=Math.sin(this.yaw),n=Math.cos(this.yaw),s=(o,a,l,c)=>[new I(e.x-i*o,e.y+a,e.z-n*o),l,c];return[s(.12,.36,.14,3),s(-.25,.22,.22,1),s(-.75,.18,.2,.7)]}return this.downed?[[new I(e.x,e.y+.25,e.z),.55,1]]:[[new I(e.x,e.y+1.62-t*.5,e.z),.14,3],[new I(e.x,e.y+1.3-t*.45,e.z),.27,1],[new I(e.x,e.y+.95-t*.38,e.z),.25,.9],[new I(e.x,e.y+.5-t*.25,e.z),.22,.6]]}damage(t,e,i,n=!1){if(!this.dead){if(this.downed){t>=8&&this.mode.kill(this,e);return}if(this.hp-=t,this.supp=Math.min(1,this.supp+.5),e&&this.ai&&!ue(this.target)&&e.team!==this.team&&(this.target=e,this.seen=1,this.react=.2,this.squad&&this.squad.report(e,this)),this.hp<=0){let s=this.ai?.55:this.mode.units.some(o=>o.team===0&&ue(o))?.75:0;!n&&t<120&&Math.random()<s?this.mode.down(this,e):this.mode.kill(this,e)}else this.ai||this.mode.onPlayerHurt(i)}}},ld={day:{top:4161488,hor:13228518,near:120,far:700,sun:[.5,.75,.3],col:16773596,pow:2.4,amb:1.1},sunset:{top:4675983,hor:15642760,near:90,far:620,sun:[-.8,.26,-.35],col:16756848,pow:2.5,amb:.85},fog:{top:10464179,hor:12173765,near:25,far:230,sun:[.3,.9,.2],col:15331058,pow:1.1,amb:1.5}},$x={easy:.12,normal:.38,hard:.7},Zc={type:"battle",friends:7,enemies:12,tickets:1,skill:"normal",time:"day",map:"town",cls:"rifleman",cmap:"valley",cf:19,ce:20,ct:200},Pr=class{constructor(t,e){this.setup=Object.assign({},Zc,e),this.setup.type==="conquest"&&Object.assign(this.setup,{map:"town",friends:this.setup.cf,enemies:this.setup.ce}),this.game=t,this.audio=t.audio,this.input=t.input,this.time=0;let i=t.settings.quality==="high",n=this.scene=new Is;this.camera=new ei(72,1,.05,2500);let s=ld[this.setup.time]||ld.day,o=new I(...s.sun).normalize();n.add(Yo(s.top,s.hor,o)),n.fog=new Cs(s.hor,s.near,s.far),this.lights=$o(n,o,s.pow,i?{size:2048,range:70}:null),this.lights.sun.color.set(s.col),this.lights.hemi.intensity=s.amb,this.sunDir=o;let a=this.setup.map!=="village",l=this.map=a?Xu(n,i):Wu(n,i);this.c=a?Xc[this.setup.map]||Xc.town:{x:0,z:0,r:105},this.terrain=l.terrain,this.world=l.world,this.coverPts=l.coverPts,this.trees=l.trees,this.half=l.size/2,n.fog.near*=l.fog[0],n.fog.far*=l.fog[1],this.tac=new Qo(this),this.treeGrid=new Map;for(let h of this.trees){let u=Math.floor(h.x/20)+","+Math.floor(h.z/20);this.treeGrid.has(u)||this.treeGrid.set(u,[]),this.treeGrid.get(u).push(h)}this.fx=new Hs(n),this.fx.setGround((h,u)=>this.terrain.height(h,u)),this.supp=0,this.sway=0,this.audio.windOn(.06),this.tracers=new Bs(120,16764784,.03),n.add(this.tracers.mesh),this.shots=[],this.nades=[],this.smokes=[],this.rockets=[],this.units=[],this.squads=[],this.markers=[],this.callT=0,this.nameI=0,this.cq=this.setup.type==="conquest"?new pa(this):null,this.far=new ma(n),this.frame=0,this.friends=new Sr(this,0,"Alpha"),this.squads.push(this.friends),this.playerRevT=0,this.climb=0,this.enemyLeft=0,this.over=!1,this.player=new xa(this,0,!1);{let h=this;for(let u of["ammo","reserve"])Object.defineProperty(this.player,u,{get(){return h.gun?h.gun[u]:0},set(d){h.gun&&(h.gun[u]=d)}})}n.add(this.camera),this.views={},this.switchT=0,this.ownRev=3,this.equip(),this.ads=0,this.recoil=0,this.recoilYaw=0,this.fireT=0,this.reloadT=0,this.bob=0,this.hurtT=0,this.regenT=0,this.respawnT=0,this.wave=0,this.kills=0,this.waveT=0;let c=this.setup;if(this.alphaSize=Math.min(c.friends,5),this.cq){this.player.dead=!0,this.player.pos.copy(this.cq.base[0]),this.player.pos.y=this.terrain.height(this.player.pos.x,this.player.pos.z),this.hud=t.ui.groundHud(),t.input.setLayout("ground"),this.cq.start(),this.started=!0,this.openMap(!0);return}this.spawnPlayer();for(let h=0;h<this.alphaSize;h++)this.spawnUnit(0,Ee.set(this.player.pos.x+(h-1)*3,0,this.player.pos.z+4),.7);this.spawnForce(0,c.friends-this.alphaSize),this.hud=t.ui.groundHud(),t.input.setLayout("ground"),c.type==="battle"?(this.ticketsLeft=[c.friends*c.tickets,c.enemies*c.tickets],this.reinT=6,this.waveStart=0,this.spawnForce(1,c.enemies),t.ui.message(`${c.friends+1} against ${c.enemies}`,3.5)):this.nextWave(),this.started=!0}openMap(t=!1){this.mapUi||(this.input.setLayout("none"),this.mapUi=this.game.ui.mapScreen({map:this.map,view:this.cq.view,spawn:t,state:()=>({points:this.cq.points.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,r:e.r,owner:e.owner,p:e.p,ok:this.cq.canSpawn(0,e),fight:e.n[0]>0&&e.n[1]>0})),base:this.cq.base[0],tickets:this.cq.tickets,wait:Math.max(0,this.respawnT),me:ue(this.player)?{x:this.player.pos.x,z:this.player.pos.z,yaw:this.player.yaw}:null,units:this.blips().map(e=>({x:e.pos.x,z:e.pos.z,team:e.team}))}),cls:{list:fa,get:()=>this.setup.cls,set:e=>{this.setup.cls=this.game.settings.groundSetup.cls=e,this.game.saveSettings()}},done:e=>{t&&this.respawnT>0||(this.closeMap(),t&&this.cq.deploy(this.cq.points.find(i=>i.id===e)||null))}}))}closeMap(){this.mapUi&&(this.mapUi.remove(),this.mapUi=null,this.game.paused||this.input.setLayout("ground"))}spawnPlayer(t=null){let e=this.player;e.hp=100,e.dead=!1,e.downed=!1,e.crouch=0,e.bleed=0,e.reviveT=0;let i=this.c,n=i.r,s=new I(i.x,0,i.z+n),o=-1,a=(this.units||[]).filter(l=>l.team===1&&!l.dead);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=new I(i.x+Math.sin(c)*n,0,i.z+Math.cos(c)*n),u=a.length?Math.min(...a.map(d=>d.pos.distanceTo(Ee.set(h.x,d.pos.y,h.z)))):l===0?1e9:0;u>o&&(o=u,s=h)}if(t&&(s=t),this.world.place(e.pos.set(s.x,0,s.z)),e.pos.y=this.terrain.height(e.pos.x,e.pos.z),e.vy=0,e.vault=null,e.yaw=Math.atan2(e.pos.x-i.x,e.pos.z-i.z),e.pitch=0,this.started){let l=this.friends.members.filter(c=>!c.dead).length;for(let c=l;c<(this.setup.type==="waves"?Math.min(2,this.alphaSize):0);c++)this.spawnUnit(0,Ee.set(e.pos.x+(c-.5)*4,0,e.pos.z+3),.7);this.friends.order="follow"}this.equip()}equip(){let t=this.cls=fa[this.setup.cls]||fa.rifleman;this.guns=t.guns.map(e=>({k:e,d:da[e],ammo:da[e].mag,reserve:da[e].res})),this.player.nades=t.nades,this.ownRev=this.setup.cls==="medic"?1.2:3,this.reloadT=0,this.switchT=0,this.show(0)}show(t){this.cur=t,this.gun=this.guns[t];let e=this.gun.k;this.viewRifle&&this.camera.remove(this.viewRifle),this.views[e]||(this.views[e]=e==="rifle"?zu():ju(e),this.views[e].scale.setScalar(.85),e==="rifle"&&(this.views[e].userData.magAt=[0,-.06,-.09])),this.viewRifle=this.views[e],this.camera.add(this.viewRifle),this.reloadT=0,this.recoil=0,this.climb=0,this.adsToggle=!1,this.ads=0}swap(){this.switchT>0||(this.switchT=.5,this.swapped=!1,this.reloadT=0,this.adsToggle=!1,this.audio.click())}roleFor(t,e){if(!t||t===this.friends){let i=["rifleman","gunner","medic","marksman","rocketeer"],n=this.friends.members.filter(s=>!s.dead).map(s=>s.role);return i.find(s=>!n.includes(s))||"rifleman"}return t.kit=t.kit||Yc[Math.floor(Math.random()*Yc.length)],t.kit[t.members.length%4]}spawnUnit(t,e,i,n){let s=new xa(this,t,!0,this.roleFor(n||null,t));return(n||(t===0?this.friends:null))?.add(s),t===0&&(s.name=rd[this.nameI++%rd.length]),this.world.place(s.pos.set(e.x,0,e.z)),s.pos.y=this.terrain.height(s.pos.x,s.pos.z),s.skill=i,s.yaw=Math.atan2(s.pos.x-this.c.x,s.pos.z-this.c.z),s.goal.copy(s.pos),this.units.push(s),s}spawnForce(t,e,i=null){if(e<=0)return;let n=t===0?.6:$x[this.setup.skill]+this.wave*.04,s=["Bravo","Charlie","Delta","Echo"];for(let o=0;o*4<e;o++){let a=(t===0?0:Math.PI)+(Math.random()-.5)*2,l=this.c.r+(t===0?15:60),c=i?i.x:this.c.x+Math.sin(a)*l,h=i?i.z:this.c.z+Math.cos(a)*l,u=new Sr(this,t,t===0?s[i?(this.sqN=(this.sqN||0)+1)%4:o%4]:"Hostile "+(o+1),!0);this.squads.push(u),u.anchor.set(this.c.x+(Math.random()-.5)*60,0,this.c.z+(Math.random()-.5)*60),u.replanT=12;for(let d=0;d<Math.min(4,e-o*4);d++)this.spawnUnit(t,Ee.set(c+(Math.random()-.5)*10,0,h+(Math.random()-.5)*10),ai(n+Math.random()*.2,0,.95),u)}this.waveStart=this.time}battleUpdate(t){let e=this.ticketsLeft,i=this.setup,n=this.player;if(this.reinT-=t,this.reinT<=0){this.reinT=4;for(let s of[0,1]){let o=s===0?i.friends:i.enemies,a=this.units.filter(c=>c.team===s&&!c.dead).length,l=Math.min(o-a,e[s]);if(!(l<=0||l<4&&l<e[s]&&a>o*.5)){if(l=Math.min(l,8),e[s]-=l,s===0){let c=Math.min(l,this.alphaSize-this.friends.members.filter(h=>!h.dead).length);for(l-=Math.max(0,c);c>0;c--)this.spawnUnit(0,Ee.set(this.c.x+(Math.random()-.5)*24,0,this.c.z+this.c.r+15),.7)}this.spawnForce(s,l),this.game.ui.killfeed(s===0?"Friendly reinforcements arrived":"Enemy reinforcements spotted")}}this.squads=this.squads.filter(s=>s===this.friends||s.members.some(o=>!o.dead)),this.friends.members=this.friends.members.filter(s=>!s.dead)}this.enemyLeft===0&&e[1]<=0&&this.finish(!0)}finish(t){this.over||(this.closeMap(),this.over=!0,this.overT=2.5,this.won=t,this.game.ui.message(t?"Victory":"Defeat",3,t?"good":"bad"))}nextWave(){this.wave++,this.waveStart=this.time;let t=Math.min(Math.round(this.setup.enemies*(.5+this.wave*.25)),30);this.game.ui.message(`Wave ${this.wave}, ${t} enemies coming`,3.5),this.spawnForce(1,t);let e=this.friends.members.filter(n=>!n.dead).length;this.spawnForce(0,this.setup.friends-this.alphaSize-this.units.filter(n=>n.team===0&&!n.dead&&n.squad!==this.friends).length);for(let n=e;n<this.alphaSize;n++)this.spawnUnit(0,Ee.set(this.player.pos.x+(Math.random()-.5)*8,0,this.player.pos.z+4),.7);this.squads=this.squads.filter(n=>n===this.friends||n.members.some(s=>!s.dead)),this.friends.members=this.friends.members.filter(n=>!n.dead);let i=this.player;if(!i.dead){for(let n of this.guns)n.reserve=Math.max(n.reserve,Math.ceil(n.d.res*.7));i.nades=Math.max(i.nades,2)}}groundY(t,e){return this.terrain.height(t,e)}raycast(t,e,i,n){let s={t:i,type:null};{let l=this.world.ray(t,e,i);l>=0&&(s={t:l,type:"wall"})}let o=Math.ceil(i/20);for(let l=0;l<=o;l++){let c=t.x+e.x*l*20,h=t.z+e.z*l*20,u=this.treeGrid.get(Math.floor(c/20)+","+Math.floor(h/20));if(u)for(let d of u){let f=ad(t,e,qs.set(d.x,this.groundY(d.x,d.z)+1.2,d.z),d.r+.1,s.t);f>=0&&f<s.t&&(s={t:f,type:"wall"})}}let a=this.player.dead?this.units:this.units.concat([this.player]);for(let l of a){if(l===n||l.dead)continue;let c=t.x+e.x*s.t/2,h=t.z+e.z*s.t/2;if(Math.abs(l.pos.x-c)>Math.abs(e.x)*s.t/2+2||Math.abs(l.pos.z-h)>Math.abs(e.z)*s.t/2+2)continue;let u=n===this.player&&this.game.settings.aimHelp?Math.min(.32,l.pos.distanceTo(t)*.0021):0;for(let[d,f,m]of l.hitParts()){let x=ad(t,e,d,f+(m<2?u:u*.25),s.t);x>=0&&x<s.t&&(s={t:x,type:"unit",unit:l,mul:m})}}for(let l=.5;l<s.t;l+=1.5)if(t.y+e.y*l<this.groundY(t.x+e.x*l,t.z+e.z*l)){s={t:l,type:"ground"};break}return s}los(t,e){let i=$c.copy(e).sub(t),n=i.length();return n<.7?!0:(i.divideScalar(n),!this.raycastStatic(t,i,n-.6))}raycastStatic(t,e,i){if(this.world.ray(t,e,i,!0)>=0)return!0;if(!this.seeSmoke)for(let o of this.smokes){let a=ai((o.pos.x-t.x)*e.x+(o.pos.y+1.4-t.y)*e.y+(o.pos.z-t.z)*e.z,0,i),l=t.x+e.x*a-o.pos.x,c=t.y+e.y*a-o.pos.y-1.4,h=t.z+e.z*a-o.pos.z;if(l*l+c*c+h*h<o.r*o.r)return!0}let n=this.map.veg,s=0;for(let o=2;o<i;o+=3){let a=t.x+e.x*o,l=t.z+e.z*o,c=t.y+e.y*o-this.groundY(a,l);if(c<.2||n&&c<7&&n.g[Math.floor((l+this.half)/n.c)*n.n+Math.floor((a+this.half)/n.c)]&&(s+=3)>42)return!0}return!1}collide(t,e=.35){this.world.collide(t,e);let i=this.treeGrid.get(Math.floor(t.x/20)+","+Math.floor(t.z/20));if(i)for(let s of i){let o=t.x-s.x,a=t.z-s.z,l=Math.hypot(o,a),c=s.r+e;l<c&&l>1e-4&&(t.x=s.x+o/l*c,t.z=s.z+a/l*c)}let n=this.half-(this.half>400?35:5);t.x=ai(t.x,-n,n),t.z=ai(t.z,-n,n),t.y=this.world.surface(t.x,t.z,t.y)}shoot(t,e,i,n,s){let o=this.raycast(e,i,400,t),a=Ee.copy(e).addScaledVector(i,o.t);if(s&&this.shots.push({pos:e.clone().addScaledVector(i,2),vel:i.clone().multiplyScalar(420),life:o.t/420,tracer:!0,len:3}),o.type==="unit"){let c=o.unit;t.ai&&c.team===t.team||c.damage(n*o.mul,t,i,o.mul>2),this.fx.blood(a),this.audio.impact(a,"unit"),t===this.player&&(this.audio.hit(),this.game.ui.hitmark(o.mul>2))}else o.type&&(this.fx.dust(a,1,o.type),o.type==="wall"&&this.fx.spark(a),this.audio.impact(a,o.type));for(let c of this.units){if(!ue(c)||c.team===t.team||!c.squad||c.squad.contacts.has(t))continue;let h=c.pos.distanceTo(e);if(h<140&&Math.random()<.5){let u={unit:t,pos:new I(e.x+(Math.random()-.5)*h*.15,e.y,e.z+(Math.random()-.5)*h*.15),t:this.time,first:this.time,eye:new I(e.x,e.y,e.z)};c.squad.alarm=this.time,c.squad.contacts.set(t,u)}}let l=this.units.concat([this.player]);for(let c of l){if(c===t||c.dead||c.team===t.team)continue;let h=c.eye(ga),u=ai(qs.copy(h).sub(e).dot(i),0,o.t);if(qs.copy(e).addScaledVector(i,u).distanceTo(h)<2.2){if(c.supp=Math.min(1,c.supp+(c.ai?t.ai?t.W.supp:this.gun.k==="mg"?.24:.14:.25)),c===this.player){let d=qs.copy(e).addScaledVector(i,u);this.audio.crack(this.audio.where(d).pan,d.distanceTo(h)),this.supp=Math.min(1,this.supp+.22)}c.ai&&!ue(c.target)&&c.squad&&ue(t)&&c.squad.report(t,c)}}}throwNade(t,e,i,n=null,s=3){let o={pos:t.clone(),vel:n||e.clone().multiplyScalar(17).add(new I(0,4,0)),t:s,owner:i};return o.mesh=new Gt(new ii(.07,8,6),new de({color:3885612})),this.scene.add(o.mesh),this.nades.push(o),o}throwSmoke(t,e){let i=t.eye(new I),n=1.5,s=new I((e.x-i.x)/n,(this.groundY(e.x,e.z)-i.y)/n+9.81*n/2,(e.z-i.z)/n);this.throwNade(i,s,t,s,2.1).smoke=!0}fireRocket(t,e,i){let n=new Gt(new _i(.05,.4,8).rotateX(-Math.PI/2),new de({color:7037512}));n.position.copy(e),n.lookAt(e.clone().sub(i)),this.scene.add(n),this.rockets.push({pos:e.clone(),vel:i.clone().multiplyScalar(82),t:0,owner:t,m:n,e:0}),this.audio.launchAt(e,t===this.player),this.fx.muzzle(e,.9,i)}rocketHit(){let t=this.camera.getWorldPosition(new I),e=this.camera.getWorldDirection(new I).multiplyScalar(82);t.addScaledVector(e,.6/82);let i=s=>new I(t.x+e.x*s,t.y+e.y*s-1.1*s*s,t.z+e.z*s),n=t;for(let s=.1;s<=5;s+=.1){let o=i(s),a=$c.copy(o).sub(n).clone(),l=a.length();a.divideScalar(l);let c=this.raycast(n,a,l,this.player);if(c.type)return{pos:n.clone().addScaledVector(a,c.t),type:c.type,unit:c.unit};n=o}return null}rocketMark(){let t=this.player,e=this.gun.d.rocket&&this.switchT<=0&&!t.dead&&!t.downed&&!this.over,i=e?this.rocketHit():null;if(!this.blastRing){let s=new Rn(3.85,4.4,40);s.rotateX(-Math.PI/2),this.blastRing=new Gt(s,new Ge({color:16169242,transparent:!0,opacity:.6,depthWrite:!1,depthTest:!1,side:Ne,fog:!1})),this.blastRing.renderOrder=6,this.blastRing.frustumCulled=!1,this.scene.add(this.blastRing)}let n=this.blastRing;if(n.visible=!!i&&i.type!=="wall",i){let o=i.pos.x,a=i.pos.z;n.position.set(o,this.groundY(o,a)+.2,a);let l=Ee.set(this.groundY(o-2,a)-this.groundY(o+2,a),2*2,this.groundY(o,a-2)-this.groundY(o,a+2)).normalize();n.quaternion.setFromUnitVectors(ga.set(0,1,0),l)}if(!i){this.hud.impact(null);return}Ee.copy(i.pos).project(this.camera),this.hud.impact({x:(Ee.x*.5+.5)*innerWidth,y:(-Ee.y*.5+.5)*innerHeight,d:Math.round(i.pos.distanceTo(t.pos)),foe:i.unit&&i.unit.team===1,near:i.pos.distanceTo(t.pos)<9})}rocketUpdate(t){for(let e of this.rockets){e.t+=t,e.vel.y-=2.2*t;let i=e.vel.length()*t,n=$c.copy(e.vel).normalize().clone(),s=this.raycast(e.pos,n,i,e.owner);e.pos.addScaledVector(n,s.t),e.m.position.copy(e.pos),(e.e-=t)<=0&&(e.e=.02,this.fx.trailSmoke(e.pos,.35,.5,.8),this.fx.trailFire(e.pos,.5)),(s.type||e.t>5)&&(e.dead=!0,this.scene.remove(e.m),s.type&&this.explode(e.pos.addScaledVector(n,-.25),e.owner,1.5))}this.rockets=this.rockets.filter(e=>!e.dead)}explode(t,e,i=1){this.seeSmoke=!0,this.fx.explosion(t,.45*Math.sqrt(i),null,{ground:!0,cam:this.camera.position}),this.audio.explosion(t,.7*Math.sqrt(i));let n=t.distanceTo(this.camera.position);n<25&&(this.supp=Math.min(1,this.supp+(25-n)/15));for(let s of this.units.concat([this.player])){if(s.dead)continue;let o=(s.downed?Ee.copy(s.pos).setY(s.pos.y+.3):s.chest(Ee)).distanceTo(t);o<9&&this.los(ga.copy(t).setY(t.y+.4),s.chest(qs))?s.damage(Math.round(160*i*(1-o/9)**1.3),e,Ee.copy(s.pos).sub(t).normalize()):o<20&&(s.supp=1)}this.seeSmoke=!1}kill(t,e){if(t.dead)return;e&&(this.lastHit=this.time),this.cq&&this.cq.onDeath(t);let i=t.downed;t.dead=!0,t.downed=!1,t.hp=0,t.ai&&(t.deadT=i?1:0),this.onDeath(t,e,i)}down(t,e){if(this.lastHit=this.time,t.downed=!0,t.hp=0,t.bleed=t.ai?t.team===1?22:40:35,t.reviveT=0,t.downedBy=e,t.medic=null,t.order&&t.order.type==="revive"&&t.order.target&&(t.order.target.medic=null),t.order=null,t.target=null,t.cover&&(t.cover.taken=null,t.cover=null),t===this.player){this.game.ui.message("",0),this.audio.hurt(),this.audio.deafen(.6),this.crouching=!1,this.ads=0,this.adsToggle=!1;return}e===this.player&&t.team===1&&(this.kills++,t.credited=!0,this.game.ui.killfeed("Enemy wounded")),t.team===0&&this.callout(t,Math.random()<.5?"I'm hit! I'm hit!":"Medic! I need a medic!")}revive(t,e){if(t.downed=!1,t.hp=40,t.reviveT=0,t.medic=null,t.bleed=0,t===this.player){this.game.ui.message("Back on your feet",2.5,"good");return}t.team===0&&e===this.player?this.callout(t,"Thanks, I owe you one."):t.team===0&&this.callout(e,`${t.name} is back up!`)}foesOf(t){let e=this.foes||(this.foes=[null,null]);if(e[t]&&this.foesT===this.time)return e[t];this.foesT!==this.time&&(e[0]=e[1]=null,this.foesT=this.time);let i=e[t]=this.units.filter(n=>n.team!==t&&ue(n));return t===1&&ue(this.player)&&i.push(this.player),i}bearing(t){let e=this.player,i=t.x-e.pos.x,n=t.z-e.pos.z,s=Math.atan2(-i,-n)-e.yaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let o=s*180/Math.PI,a=Math.round(Math.hypot(i,n)/10)*10;return{dir:Math.abs(o)<25?"front":Math.abs(o)>150?"behind":o>0?o<70?"front-left":"left":o>-70?"front-right":"right",d:Math.max(10,a)}}callout(t,e){!t||t.squad!==this.friends||(this.game.ui.callout((t.name||"Squad")+": "+e),this.audio.radio&&this.audio.radio())}callContact(t,e){if(this.time-this.callT<2.5)return;this.callT=this.time;let i=this.bearing(e.pos),n=[...this.friends.contacts.values()].filter(s=>this.time-s.t<3).length;this.callout(t,`Contact ${i.dir}, ${i.d} meters${n>1?`, ${n} hostiles`:""}!`)}onDeath(t,e,i){t===this.player?(this.game.ui.message(i?"Bled out":"Killed",3.5,"bad"),this.respawnT=4,this.audio.hurt(),this.audio.deafen(.8)):(e===this.player&&!t.credited?(t.team===1&&this.kills++,this.game.ui.killfeed(t.team===1?"Enemy killed":"Friendly fire!")):t.team===1&&!i&&this.game.ui.killfeed("Squad got one"),t.squad===this.friends&&this.game.ui.killfeed(`${t.name} was killed`),t.cover&&(t.cover.taken=null,t.cover=null))}onPlayerHurt(t){window.buzz&&window.buzz(40),this.audio.hurt(),this.supp=Math.min(1,this.supp+.35),this.hurtT=0,this.regenT=0,t&&this.game.ui.damageDir(t,this.player.yaw)}playerUpdate(t){let e=this.player,i=this.input,n=this.game.settings,s=i.gb;if(e.dead){if(this.over)return;if(this.setup.type==="battle"&&this.ticketsLeft[0]<=0){let A=this.friends.alive().concat(this.units.filter(Z=>Z.team===0&&ue(Z)&&Z.squad!==this.friends));if(!A.length){this.finish(!1);return}if(this.respawnT-=t,this.respawnT>0)return;let B=A[0],P=B.pos.clone(),O=B.yaw;B.cover&&(B.cover.taken=null),B.dead=!0,this.scene.remove(B.mesh),this.units.splice(this.units.indexOf(B),1),B.squad.members.splice(B.squad.members.indexOf(B),1),this.spawnPlayer(),e.pos.copy(P),e.yaw=O,this.game.ui.message("You took over for "+(B.name||"a soldier"),2.5);return}if(this.cq){this.respawnT-=t,this.respawnT<2.6&&this.openMap(!0);return}this.respawnT-=t,this.respawnT<=0&&(this.setup.type==="battle"&&this.ticketsLeft[0]--,this.spawnPlayer());return}let o=i.layouts.ground;this.cq&&(s.map.pressed||i.key("KeyM"))&&this.openMap();let a=this.friends,l=a.alive()[0];if(s.oFollow.pressed){a.order="follow",a.house=a.breach=null;for(let A of a.alive())A.order&&A.order.type!=="revive"&&(A.order=null);this.callout(l,"Roger, on you.")}if(s.oHold.pressed){a.order="hold",a.anchor.copy(e.pos),a.breach=null,a.house=this.world.houseAt(e.pos);for(let A of a.alive())A.order&&A.order.type!=="revive"&&(A.order=null);this.callout(l,a.house?"Copy, taking the windows.":"Copy, holding here.")}if(s.oMove.pressed){let A=this.camera.getWorldPosition(new I),B=this.camera.getWorldDirection(new I),P=this.raycast(A,B,250,e),O=this.world.houseAt({x:A.x+B.x*(P.t+.3),z:A.z+B.z*(P.t+.3)},.5),Z=A.addScaledVector(B,Math.min(P.t,250)-1.5);a.order="move",a.anchor.set(Z.x,0,Z.z),a.breach=null,a.house=O,O&&a.anchor.set(O.mid.x,0,O.mid.z);for(let K of a.alive())K.order&&K.order.type!=="revive"&&(K.order=null);let q=this.bearing(Z);this.callout(l,O?`Copy, we're taking that house, ${q.d} meters.`:`Moving to position, ${q.d} meters.`),this.markers.push({unit:null,pos:Z.clone(),t:3,order:!0})}for(let[A,B]of[[s.oFollow,"follow"],[s.oHold,"hold"],[s.oMove,"move"]])A.e.classList.toggle("cur",this.friends.order===B);if(o.classList.toggle("nosquad",this.alphaSize===0),e.downed){o.classList.add("downed"),o.classList.remove("canrevive"),e.beingRevived||(e.bleed-=t),e.beingRevived=!1,e.vel.set(0,0,0),i.consumeLook(),(s.giveup.pressed||e.bleed<=0)&&this.kill(e,e.downedBy);return}o.classList.remove("downed");let c=null,h=2.4;for(let A of this.units)if(A.team===0&&A.downed&&!A.dead){let B=Math.hypot(A.pos.x-e.pos.x,A.pos.z-e.pos.z);B<h&&(h=B,c=A)}o.classList.toggle("canrevive",!!c),c&&s.revive.down?(c.beingRevived=!0,this.playerRevT+=t,this.revTarget=c,this.playerRevT>=this.ownRev&&(this.revive(c,e),this.playerRevT=0)):this.playerRevT=0;let u=i.consumeLook(),d=this.gun.d,f=.0042*n.sensitivity*(this.ads>.5?ai(.55*d.fov/42,.17,.62)*this.stick():1);e.yaw-=u.dx*f,e.pitch-=u.dy*f*(n.invertLook?-1:1),i.key("ArrowLeft")&&(e.yaw+=t*2),i.key("ArrowRight")&&(e.yaw-=t*2),i.key("ArrowUp")&&(e.pitch+=t*1.5),i.key("ArrowDown")&&(e.pitch-=t*1.5),u.dy>0&&(this.climb=Math.max(0,this.climb-u.dy*f)),e.pitch=ai(e.pitch,-1.35,1.35);let m=i.gStick.x,x=i.gStick.y;i.key("KeyW")&&(x=-1),i.key("KeyS")&&(x=1),i.key("KeyA")&&(m=-1),i.key("KeyD")&&(m=1);let g=Math.min(1,Math.hypot(m,x));(s.crouch.pressed||i.key("KeyC")&&!this._kc)&&(this.crouching=!this.crouching),this._kc=i.key("KeyC");let p=g>.92&&x<-.6&&this.ads<.2&&!this.crouching,_=(p?6.2:this.crouching?2:this.ads>.5?2.4:3.8)*d.move,v=Math.sin(e.yaw),y=Math.cos(e.yaw),E=(m*y+x*v)*_,S=(-m*v+x*y)*_;if(e.vel.x+=(E-e.vel.x)*ai(t*10,0,1),e.vel.z+=(S-e.vel.z)*ai(t*10,0,1),e.vault){let A=e.vault;A.t+=t/.55;let B=Math.min(1,A.t),P=B*B*(3-2*B);e.pos.set(A.a.x+(A.b.x-A.a.x)*P,A.a.y+(A.b.y-A.a.y)*P+Math.sin(B*Math.PI)*A.h,A.a.z+(A.b.z-A.a.z)*P),B>=1&&(e.vault=null,e.vy=0)}else{let A=e.pos.y,B=e.pos.x,P=e.pos.z;e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.collide(e.pos);let O=e.pos.y;O<A-.4||e.vy<0?(e.vy=(e.vy||0)-15*t,e.pos.y=Math.max(O,A+e.vy*t),e.pos.y<=O&&(e.vy=0)):e.pos.y=A+(O-A)*ai(t*16,0,1);let Z=Math.hypot(e.pos.x-B,e.pos.z-P),q=Math.hypot(E,S);if(this.pushT=g>.6&&Z<q*t*.45?(this.pushT||0)+t:0,this.pushT>.16){let K=this.canVault(e.pos,E/q,S/q);K&&(e.vault=K,this.pushT=0,this.audio.click())}}e.crouch+=((this.crouching?1:0)-e.crouch)*ai(t*8,0,1);let R=Math.hypot(e.vel.x,e.vel.z);this.bob+=R*t*(p?1.6:1.9);let C=s.ads.down||i.key("KeyQ")||this.adsToggle&&!n.holdAim;s.ads.pressed&&!n.holdAim&&(this.adsToggle=!this.adsToggle);let b=n.holdAim?s.ads.down||i.key("KeyQ"):this.adsToggle||i.key("KeyQ");if(this.ads+=((b&&this.reloadT<=0&&this.switchT<=0&&!p?1:0)-this.ads)*ai(t*12,0,1),(s.swap.pressed||i.key("KeyF")&&!this._kf)&&this.swap(),this._kf=i.key("KeyF"),this.switchT>0&&(this.switchT-=t,this.switchT<.25&&!this.swapped)){this.swapped=!0;let A=this.switchT;this.show(1-this.cur),this.switchT=A}if((s.reload.pressed||i.key("KeyR"))&&e.ammo<d.mag&&e.reserve>0&&this.reloadT<=0&&this.switchT<=0&&this.startReload(),this.reloadT>0){let A=1-this.reloadT/d.reload;this.reloadStage===0&&A>.12&&(this.reloadStage=1,this.audio.mag(!0)),this.reloadStage===1&&A>.62&&(this.reloadStage=2,this.audio.mag(!1)),this.reloadStage===2&&A>.84&&(this.reloadStage=3,this.audio.click())}if(this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)){let A=Math.min(d.mag-e.ammo,e.reserve);e.ammo+=A,e.reserve-=A}if(this.fireT-=t,(s.fire.down||s.fire2.down||i.key("Space"))&&this.fireT<=0&&this.reloadT<=0&&this.switchT<=0&&!p)if(e.ammo>0){this.fireT=d.rof,e.ammo--;let A=this.ads>.5,B=d.brace&&this.crouching?.45:1,P=((A?d.ads:d.hip)+R*(A?.0015:.004)+this.recoil*(A?.02:.12))*B+this.supp*(A?.003:.008),O=d.rocket?.12:1,Z=new I(od()*P*O,od()*P*O,-1).normalize().applyQuaternion(this.camera.quaternion),q=this.camera.getWorldPosition(new I);d.rocket?this.fireRocket(e,q.addScaledVector(Z,.6),Z):this.shoot(e,q,Z,d.dmg,d.mag===10||(this.shotN=(this.shotN||0)+1)%3===0),this.recoil+=.035;let K=.0062*d.kick*B*n.recoil*(this.crouching?.75:1)*(.85+Math.random()*.3);e.pitch+=K,this.climb+=K*.75,this.recoilYaw+=(Math.random()-.5)*.0026*d.kick*n.recoil,d.rocket||this.audio.myRifle(d.vol,d.pitch),this.flash=.05;let Q=this.viewRifle.userData.muzzle.getWorldPosition(new I);this.fx.muzzle(Q,.3,Z,!1),e.ammo===0&&e.reserve>0&&this.startReload()}else this.fireT<=0&&(this.audio.click(),this.fireT=.3,e.reserve>0&&this.startReload());if((s.nade.pressed||i.key("KeyG")&&!this._kg)&&e.nades>0){e.nades--;let A=new I(0,.25,-1).normalize().applyQuaternion(this.camera.quaternion),B=this.throwNade(this.camera.getWorldPosition(new I),A,e);this.cls.smoke&&(B.smoke=!0,B.t=2.2)}if(this._kg=i.key("KeyG"),this.recoil*=Math.exp(-t*9),this.fireT<-.04&&this.climb>0){let A=this.climb*(1-Math.exp(-t*7));e.pitch-=A,this.climb-=A}e.yaw+=this.recoilYaw,this.recoilYaw*=.6,this.hurtT+=t;{let A=this.setup.cls==="medic";this.hurtT>(A?3:6)&&e.hp<100&&(e.hp=Math.min(100,e.hp+t*(A?14:6)))}s.pause.pressed&&this.game.pause()}canVault(t,e,i){let n=this.world,s=0;Math.abs(e)>Math.abs(i)?(i=0,e=Math.sign(e)):(e=0,i=Math.sign(i));for(let l of n.near(t.x+e*.6,t.z+i*.6)){let c=t.x+e*.6,h=t.z+i*.6;c>l.x0&&c<l.x1&&h>l.z0&&h<l.z1&&l.y1>t.y+.5&&l.y0<t.y+1&&(s=Math.max(s,l.y1-t.y))}if(s<.5||s>1.35)return null;let o=new I(t.x,t.y+s+.45,t.z),a=new I(e,0,i);if(n.ray(o,a,1.9,!0)>=0)return null;for(let l=1.2;l<=2.4;l+=.3){let c=t.x+e*l,h=t.z+i*l,u=n.surface(c,h,t.y+.3);if(n.room(c,h,u,.34)&&Math.abs(u-t.y)<1.2)return{a:t.clone(),b:new I(c,u,h),t:0,h:s*.72}}return null}startReload(){this.reloadT>0||(this.reloadT=this.gun.d.reload,this.reloadStage=0)}stick(){if(!this.game.settings.aimHelp)return 1;if((this.stT=(this.stT||0)-1)>0)return this.stV;this.stT=4,this.stV=1;let t=this.camera.position,e=this.camera.getWorldDirection(qs).clone(),i=Math.tan(this.gun.d.fov*Math.PI/360)*.12;for(let n of this.units)if(n.team===1&&ue(n)){let s=n.chest(new I).sub(t),o=s.length();if(o>350)continue;s.divideScalar(o);let a=s.dot(e);if(a>.9&&Math.sqrt(1-a*a)<i+.5/o&&this.los(t,n.chest(ga))){this.stV=.55;break}}return this.stV}updateCamera(t){let e=this.player,i=this.camera;this.supp=Math.max(0,this.supp-t*.28);let n=e.dead?.35:e.downed?.45:1.62-e.crouch*.55,s=Math.sin(this.bob*2)*.035*(1-this.ads*.8),o=Math.cos(this.bob)*.025*(1-this.ads*.8),a=this.fx.shake*.05+this.supp*.006,l=this.time,c=Math.sin(l*1.1)*.0025*(1+this.supp*3)*(this.ads>.5?.6:1),h=Math.sin(l*1.7)*.002*(1+this.supp*3);i.position.set(e.pos.x+(Math.random()-.5)*a,e.pos.y+n+s+(Math.random()-.5)*a,e.pos.z),i.rotation.set(e.pitch+h+(Math.random()-.5)*a*.5,e.yaw+c+(Math.random()-.5)*a*.5,e.dead?.6:e.downed?.35+Math.sin(this.time*.8)*.05:0,"YXZ"),i.fov=72-this.ads*(72-this.gun.d.fov),i.updateProjectionMatrix();let u=this.viewRifle,d=this.ads,f=u.userData.sightY*.85,m=u.userData.magAt,x=this.recoil*2,g=0,p=0,_=0;if(this.switchT>0&&(p=-.34*(1-Math.abs(this.switchT-.25)/.25)),this.reloadT>0){let y=1-this.reloadT/this.gun.d.reload,E=Math.min(1,y/.15),S=Math.min(1,Math.max(0,(1-y)/.12)),R=Math.min(E,S);g=.55*R,x+=-.25*R,p=-.06*R,y>.1&&y<.62&&(_=-Math.min(1,(y-.1)/.12)*.35),y>=.45&&y<.62&&(_=-.35+(y-.45)/.17*.35)}u.position.set(.19*(1-d)+o+c*2,-.19*(1-d)-f*d+p,-.38+d*.02+this.recoil*.35),u.rotation.set(x,.05*(1-d),g),u.userData.mag.position.set(m[0],m[1]+_,m[2]),this.gun.d.rocket&&(u.userData.mag.visible=this.gun.ammo>0||this.reloadT>0&&this.reloadT<this.gun.d.reload*.5),u.visible=!e.dead&&!e.downed&&!(this.gun.d.scope&&d>.8);let v=this.lights.sun;v.position.copy(e.pos).addScaledVector(this.sunDir,150),v.target.position.copy(e.pos),this.fx.setScale(innerHeight,i.fov),this.audio.setListener(i.position,i.getWorldDirection(Ee))}update(t){this.time+=t,this.input.update(),this.world.budget=2,this.tac.budget=1,this.playerUpdate(t),this.map.update(this.player.pos),this.frame++;let e=this.player.pos;for(let n=0;n<this.units.length;n++){let s=this.units[n];s.lag=(s.lag||0)+t;let o=(s.pos.x-e.x)**2+(s.pos.z-e.z)**2;(!this.cq||o<14400||(this.frame+n)%(o>48400?3:2)===0)&&(ta(this,s,s.lag),s.lag=0)}this.far.sync(this.units,this.camera.position,this.ads>.5?190:120);for(let n of this.markers)n.t-=t,ue(n.unit)&&n.pos.copy(n.unit.pos);this.markers=this.markers.filter(n=>n.t>0&&ue(n.unit)),this.units=this.units.filter(n=>n.dead&&n.deadT>(this.cq?14:25)?(this.scene.remove(n.mesh),!1):!0);for(let n of this.nades){n.t-=t,n.vel.y-=9.81*t;let s=n.pos.clone();n.pos.addScaledVector(n.vel,t);let o=this.world.surface(n.pos.x,n.pos.z,n.pos.y);n.pos.y<o+.07&&(n.pos.y=o+.07,n.vel.y=Math.abs(n.vel.y)*.3,n.vel.x*=.6,n.vel.z*=.6),this.world.inside(n.pos)&&(n.pos.copy(s),n.vel.x*=-.4,n.vel.z*=-.4),n.mesh.position.copy(n.pos),n.t<=0&&(n.smoke?this.smokes.push({pos:n.pos.clone(),t:0,r:.5,e:0}):this.explode(n.pos,n.owner),this.scene.remove(n.mesh))}this.nades=this.nades.filter(n=>n.t>0);for(let n of this.smokes)n.t+=t,n.r=4.6*ai(n.t/2,.1,1)*ai((19-n.t)/3,0,1),n.t<15&&(n.e-=t)<=0&&(n.e=.22,this.fx.smokeScreen(n.pos,4.6*ai(n.t/2,.3,1)));this.smokes=this.smokes.filter(n=>n.t<19),this.rocketUpdate(t);for(let n of this.shots)n.pos.addScaledVector(n.vel,t),n.life-=t;this.shots=this.shots.filter(n=>n.life>0),this.tracers.sync(this.shots);let i=this.units.filter(n=>n.team===1&&ue(n)).length;if(i===0)for(let n of this.units)n.team===1&&n.downed&&this.kill(n,null);if(this.enemyLeft=i,this.over){if(this.overT-=t,this.overT<=0){this.game.endBattle(this.won,this.cq?[["Your kills",this.kills],["Points you held",this.cq.held(0)+" of "+this.cq.points.length],["Your losses",this.cq.lost[0]],["Enemy losses",this.cq.lost[1]],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]:[["Your kills",this.kills],["Your side left",this.units.filter(n=>n.team===0&&ue(n)).length+(ue(this.player)?1:0)],["Enemies left",i],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.cq?this.cq.update(t):this.setup.type==="battle"?this.battleUpdate(t):i===0&&(this.waveT+=t,this.waveT>5?(this.waveT=0,this.nextWave()):this.waveT<t*1.5&&this.game.ui.message("Clear. Next wave soon",3,"good"));this.fx.update(t),this.updateCamera(t),this.drawHud(i)}blips(){let t=this.player,e=new Set;for(let i of this.units)i.team===0&&!i.dead&&i.target&&i.seen>0&&e.add(i.target);return this.units.filter(i=>!i.dead&&(i.team===0||e.has(i)||this.friends.contacts.has(i)||!t.dead&&(i.pos.x-t.pos.x)**2+(i.pos.z-t.pos.z)**2<22500&&this.los(this.camera.position,i.chest(Ee))))}drawHud(t){let e=this.player,i=this.cq;if(this.mapUi){this.mapUi.tick();return}let n=Math.hypot(e.vel.x,e.vel.z);this.hud.set({hp:Math.round(e.hp),ammo:e.ammo,reserve:e.reserve,nades:e.nades,reload:this.reloadT>0?1-this.reloadT/this.gun.d.reload:0,gun:this.gun.d.name,scope:this.gun.d.scope&&this.ads>.8&&!e.dead&&!e.downed,smoke:!!this.cls.smoke,rocket:!!this.gun.d.rocket,spread:this.ads>.5?0:14+n*3+this.recoil*200,ads:this.ads>.5,heading:(-e.yaw*180/Math.PI%360+360)%360,wave:this.wave,enemies:t,kills:this.kills,cq:i?{points:i.points,here:ue(e)?i.points.find(a=>Math.hypot(a.x-e.pos.x,a.z-e.pos.z)<a.r):null}:null,battle:i?{us:i.tickets[0],them:i.tickets[1]}:this.setup.type==="battle"?{us:this.units.filter(a=>a.team===0&&ue(a)).length+(ue(e)?1:0)+this.ticketsLeft[0],them:t+this.ticketsLeft[1]}:null,crouch:this.crouching,dead:e.dead,supp:this.supp,downed:e.downed,bleed:Math.max(0,Math.ceil(e.bleed||0)),beingRevived:!!(e.downed&&e.medic&&e.medic.reviving===e),revProg:this.playerRevT/this.ownRev,roster:this.friends.members.filter(a=>!a.dead).map(a=>({name:a.name,state:a.downed?"down":a.order&&a.order.type==="revive"?"medic":"ok"})),order:this.friends.order});let s=this.blips().map(a=>({dx:a.pos.x-e.pos.x,dz:a.pos.z-e.pos.z,team:a.team}));this.hud.radar(s,e.yaw,this.map,e.pos,i&&i.points),i&&this.hud.points(i.points.map(a=>(Ee.set(a.pos.x,a.pos.y+9,a.pos.z).project(this.camera),{id:a.id,owner:a.owner,x:(Ee.x*.5+.5)*innerWidth,y:(-Ee.y*.5+.5)*innerHeight,behind:Ee.z>1,d:Math.round(Math.hypot(a.x-e.pos.x,a.z-e.pos.z))})));let o=[];for(let a of this.markers)Ee.copy(a.pos).setY(a.pos.y+(a.order?.5:1.9)).project(this.camera),o.push({x:(Ee.x*.5+.5)*innerWidth,y:(-Ee.y*.5+.5)*innerHeight,behind:Ee.z>1,d:Math.round(a.pos.distanceTo(e.pos)),a:Math.min(1,a.t),order:a.order});if(!e.dead){let a=[];for(let[l,c]of this.friends.contacts){let h=this.time-(c.los||-99);if(!ue(l)||h>7)continue;let u=h<.7?l.pos:c.pos,d=h<.7?2-l.crouch*.5-l.prone*1.2:1.7;Ee.copy(u).setY(u.y+d).project(this.camera),!(Ee.z>1)&&a.push({x:(Ee.x*.5+.5)*innerWidth,y:(-Ee.y*.5+.5)*innerHeight,d:Math.round(u.distanceTo(e.pos)),a:h<.7?1:Math.max(.15,.8-h/9),old:h>=.7})}a.sort((l,c)=>l.old-c.old||l.d-c.d),a.length=Math.min(a.length,14),a.forEach((l,c)=>{l.mute=a.slice(0,c).some(h=>!h.mute&&Math.abs(h.x-l.x)<38&&Math.abs(h.y-l.y)<18)}),o.push(...a)}this.hud.markers(o),this.rocketMark()}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.mapUi&&(this.mapUi.remove(),this.mapUi=null),this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var Zx="v0.8.2 open air",Jx={control:"joystick",invert:!1,sensitivity:1,holdAim:!1,quality:"high",volume:.8,invertLook:!1,recoil:1,fps:60,aimHelp:!0,btnOpacity:1,layouts:{},groundSetup:Zc,airSetup:Bc},Jc=class{constructor(){this.settings=Object.assign({},Jx);try{Object.assign(this.settings,JSON.parse(localStorage.getItem("sh-settings")||"{}"))}catch{}let t=document.getElementById("app");this.renderer=new To({antialias:this.settings.quality==="high",powerPreference:"high-performance"}),this.renderer.outputColorSpace=Je,this.renderer.toneMapping=Ec,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sc,t.appendChild(this.renderer.domElement),this.audio=new na,this.audio.setVolume(this.settings.volume),this.ui=new sa(t,this),this.input=new ia(t),this.input.applyLayout(this.settings.layouts),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.mode=null,this.paused=!1,this.menuScene(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode&&!this.paused&&this.pause(),this.audio.ctx&&(document.hidden?this.audio.ctx.suspend():this.audio.ctx.resume())}),window.onAndroidBack=()=>this.mode?(this.paused?this.quit():this.pause(),!0):!1,this.last=performance.now(),this.renderer.setAnimationLoop(e=>this.frame(e)),window.__game=this,window.__ai=ta}saveSettings(){localStorage.setItem("sh-settings",JSON.stringify(this.settings)),this.audio.setVolume(this.settings.volume),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.applyQuality(),this.mode instanceof jn&&this.input.setTilt(this.settings.control==="tilt")}applyQuality(){let t=this.settings.quality==="high";this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,t?1.6:1)),this.renderer.shadowMap.enabled=t,this.resize()}menuScene(){this.ui.mainMenu(Zx),this.input.setLayout("none"),this.backdrop=new jn(this,{combat:!1,backdrop:!0}),this.input.setLayout("none"),this.backdrop.hud.remove(),this.audio.silence(),this.ui.message("",0),this.applyQuality()}start(t){this.audio.start(),this.audio.setVolume(this.settings.volume);try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}this.ui.clearMenus(),this.ui.loading(!0),setTimeout(()=>{this.backdrop&&(this.backdrop.dispose(),this.backdrop=null),this.mode&&(this.mode.dispose(),this.mode=null),this.kind=t,this.mode=t==="ground"?new Pr(this,this.settings.groundSetup):new jn(this,{combat:t==="air",runway:t==="free",setup:this.settings.airSetup}),this.paused=!1,this.ui.loading(!1),this.resize(),document.body.classList.add("ingame")},30)}pause(){!this.mode||this.paused||(this.paused=!0,this.audio.silence(),this.input.setLayout("none"),this.ui.pauseMenu(()=>this.resume(),()=>this.quit()))}endBattle(t,e){if(!this.mode||this.paused)return;this.paused=!0,this.audio.silence(),this.input.setLayout("none");let i=this.kind;this.ui.endScreen(t,e,()=>this.start(i),()=>{this.quit(),this.ui.setup(i)},()=>this.quit())}resume(){this.ui.clearMenus(),this.paused=!1,this.input.setLayout(this.mode instanceof Pr?this.mode.mapUi?"none":"ground":"jet"),this.mode instanceof jn?this.audio.engineOn():this.audio.windOn(.06),this.last=performance.now()}quit(){if(window.__updateReady&&window.Android&&Android.reload){Android.reload();return}this.ui.clearMenus(),this.mode.dispose(),this.mode=null,this.paused=!1,document.body.classList.remove("ingame"),this.menuScene()}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e);let i=this.mode||this.backdrop;i&&i.resize(t,e)}frame(t){let e=this.mode&&this.paused?120:this.settings.fps===120?0:16.666666666666668;if(e){if(t<this.next-1.5)return;this.next=Math.max(t,(this.next||0)+e),this.next-t<e*.5&&(this.next+=e)}let i=Math.min(.05,(t-this.last)/1e3);this.last=t;let n=this.mode;if(n&&!this.paused){let s=i>.02?2:1;for(let o=0;o<s;o++)n.update(i/s);this.input.endFrame(),this.renderer.render(n.scene,n.camera)}else!n&&this.backdrop?(this.backdropFly(i),this.renderer.render(this.backdrop.scene,this.backdrop.camera)):n&&this.renderer.render(n.scene,n.camera);this.ui.tick(i)}backdropFly(t){let e=this.backdrop,i=e.player;e.time+=t,i.inp.throttle=.7,i.inp.pitch=.02+Math.sin(e.time*.3)*.05,i.inp.roll=Math.sin(e.time*.2)*.12,i.pos.y<900&&(i.inp.pitch=.3),i.physics(t),(Math.hypot(i.pos.x,i.pos.z)>5e3||!i.alive)&&(i.alive=!0,e.spawnPlayer());let n=e.camera,s=e.time*.12;n.position.copy(i.pos).add(new I(Math.sin(s)*30,7+Math.sin(s*.7)*4,Math.cos(s)*30)),n.up.set(0,1,0),n.lookAt(i.pos),n.setViewOffset(innerWidth,innerHeight,-innerWidth*.24,0,innerWidth,innerHeight),n.fov=42,n.updateProjectionMatrix(),e.fx.update(t)}};window.buzz=r=>{try{window.Android&&Android.vibrate?Android.vibrate(r):navigator.vibrate&&navigator.vibrate(r)}catch{}};new Jc;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
