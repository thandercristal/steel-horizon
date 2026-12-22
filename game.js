(()=>{var rc="170";var Lu=0,Lc=1,Du=2;var Hh=1,oc=2,Xn=3,gi=0,je=1,Ke=2,fi=0,pi=1,xi=2,Dc=3,Uc=4,Uu=5,Ii=100,Nu=101,Fu=102,zu=103,ku=104,Ou=200,Bu=201,Hu=202,Vu=203,Ua=204,Na=205,Gu=206,Wu=207,Xu=208,qu=209,Yu=210,$u=211,Zu=212,Ju=213,Ku=214,Fa=0,za=1,ka=2,fs=3,Oa=4,Ba=5,Ha=6,Va=7,Ro=0,ju=1,Qu=2,mi=0,td=1,ed=2,nd=3,ac=4,id=5,sd=6,rd=7;var Vh=300,ps=301,ms=302,Ga=303,Wa=304,Co=306,Ui=1e3,Di=1001,Xa=1002,dn=1003,od=1004;var yr=1005;var xn=1006,ta=1007;var Yn=1008;var Jn=1009,Gh=1010,Wh=1011,Js=1012,lc=1013,Ni=1014,Pn=1015,ar=1016,cc=1017,hc=1018,gs=1020,Xh=35902,qh=1021,Yh=1022,An=1023,$h=1024,Zh=1025,hs=1026,xs=1027,uc=1028,dc=1029,Jh=1030,fc=1031;var pc=1033,qr=33776,Yr=33777,$r=33778,Zr=33779,qa=35840,Ya=35841,$a=35842,Za=35843,Ja=36196,Ka=37492,ja=37496,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,Jr=36492,fl=36494,pl=36495,Kh=36283,ml=36284,gl=36285,xl=36286;var Kr=2300,yl=2301,ea=2302,Nc=2400,Fc=2401,zc=2402;var ad=3200,ld=3201;var Io=0,cd=1,di="",We="srgb",ws="srgb-linear",Po="linear",be="srgb";var Yi=7680;var kc=519,hd=512,ud=513,dd=514,jh=515,fd=516,pd=517,md=518,gd=519,Oc=35044,Lo=35048;var Bc="300 es",$n=2e3,jr=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var na=Math.PI/180,vl=180/Math.PI;function Es(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Ye(r,t,e){return Math.max(t,Math.min(e,r))}function xd(r,t){return(r%t+t)%t}function ia(r,t,e){return(1-e)*r+e*t}function zs(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function sn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var yt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],M=i[1],v=i[4],y=i[7],C=i[2],E=i[5],T=i[8];return s[0]=o*x+a*M+l*C,s[3]=o*m+a*v+l*E,s[6]=o*p+a*y+l*T,s[1]=c*x+h*M+u*C,s[4]=c*m+h*v+u*E,s[7]=c*p+h*y+u*T,s[2]=d*x+f*M+g*C,s[5]=d*m+f*v+g*E,s[8]=d*p+f*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sa=new se;function Qh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yd(){let r=Qr("canvas");return r.style.display="block",r}var Hc={};function Ws(r){r in Hc||(Hc[r]=!0,console.warn(r))}function vd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function _d(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Md(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(r.r=Zn(r.r),r.g=Zn(r.g),r.b=Zn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(r.r=us(r.r),r.g=us(r.g),r.b=us(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?Po:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Zn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function us(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Vc=[.64,.33,.3,.6,.15,.06],Gc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[ws]:{primaries:Vc,whitePoint:Wc,transfer:Po,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:Vc,whitePoint:Wc,transfer:be,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var $i,_l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=Qr("canvas")),$i.width=t.width,$i.height=t.height;let n=$i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,to=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ra(i[o].image)):s.push(ra(i[o]))}else s=ra(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ra(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_l.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sd=0,rn=class r extends yi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Di,i=Di,s=xn,o=Yn,a=An,l=Jn,c=r.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Es(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Vh;rn.DEFAULT_ANISOTROPY=1;var Ue=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,C=(p+1)/2,E=(h+d)/4,T=(u+x)/4,A=(g+m)/4;return v>y&&v>C?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=E/n,s=T/n):y>C?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=A/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=T/s,i=A/s),this.set(n,i,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new to(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),E=Math.atan2(C,p*M);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let y=a*M;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new P,Yc=new Pe,jn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),_r.subVectors(this.max,ks),Zi.subVectors(t.a,ks),Ji.subVectors(t.b,ks),Ki.subVectors(t.c,ks),oi.subVectors(Ji,Zi),ai.subVectors(Ki,Ji),Si.subVectors(Zi,Ki);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Si.z,Si.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Si.y,Si.x,0];return!aa(e,Zi,Ji,Ki,_r)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,Zi,Ji,Ki,_r))?!1:(Mr.crossVectors(oi,ai),e=[Mr.x,Mr.y,Mr.z],aa(e,Zi,Ji,Ki,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new P,new P,new P,new P,new P,new P,new P,new P],wn=new P,vr=new jn,Zi=new P,Ji=new P,Ki=new P,oi=new P,ai=new P,Si=new P,ks=new P,_r=new P,Mr=new P,wi=new P;function aa(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){wi.fromArray(r,s);let a=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wd=new jn,Os=new P,la=new P,vi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Os,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(la)),this.expandByPoint(Os.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new P,ca=new P,br=new P,li=new P,ha=new P,Sr=new P,ua=new P,no=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ca.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),li.copy(this.origin).sub(ca);let s=t.distanceTo(e)*.5,o=-this.direction.dot(br),a=li.dot(this.direction),l=-li.dot(br),c=li.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ca).addScaledVector(br,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,i,s){ha.subVectors(e,t),Sr.subVectors(n,t),ua.crossVectors(ha,Sr);let o=this.direction.dot(ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);let l=a*this.direction.dot(Sr.crossVectors(li,Sr));if(l<0)return null;let c=a*this.direction.dot(ha.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(ua);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ji.setFromMatrixColumn(t,0).length(),s=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Td)}lookAt(t,e,n){let i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ci.crossVectors(n,hn),ci.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ci.crossVectors(n,hn)),ci.normalize(),wr.crossVectors(hn,ci),i[0]=ci.x,i[4]=wr.x,i[8]=hn.x,i[1]=ci.y,i[5]=wr.y,i[9]=hn.y,i[2]=ci.z,i[6]=wr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],y=n[11],C=n[15],E=i[0],T=i[4],A=i[8],b=i[12],_=i[1],R=i[5],V=i[9],z=i[13],G=i[2],tt=i[6],q=i[10],j=i[14],K=i[3],vt=i[7],_t=i[11],Ct=i[15];return s[0]=o*E+a*_+l*G+c*K,s[4]=o*T+a*R+l*tt+c*vt,s[8]=o*A+a*V+l*q+c*_t,s[12]=o*b+a*z+l*j+c*Ct,s[1]=h*E+u*_+d*G+f*K,s[5]=h*T+u*R+d*tt+f*vt,s[9]=h*A+u*V+d*q+f*_t,s[13]=h*b+u*z+d*j+f*Ct,s[2]=g*E+x*_+m*G+p*K,s[6]=g*T+x*R+m*tt+p*vt,s[10]=g*A+x*V+m*q+p*_t,s[14]=g*b+x*z+m*j+p*Ct,s[3]=M*E+v*_+y*G+C*K,s[7]=M*T+v*R+y*tt+C*vt,s[11]=M*A+v*V+y*q+C*_t,s[15]=M*b+v*z+y*j+C*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=e*M+n*v+i*y+s*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=M*T,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=v*T,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=y*T,t[9]=(g*u*s-h*x*s-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=C*T,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,M=l*c,v=l*h,y=l*u,C=n.x,E=n.y,T=n.z;return i[0]=(1-(x+p))*C,i[1]=(f+y)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+p))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+v)*T,i[9]=(m-M)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ji.set(i[0],i[1],i[2]).length(),o=ji.set(i[4],i[5],i[6]).length(),a=ji.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);let c=1/s,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=$n){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===$n)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===jr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=$n){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h,g,x;if(a===$n)g=(o+s)*u,x=-2*u;else if(a===jr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new P,En=new ce,Ed=new P(0,0,0),Td=new P(1,1,1),ci=new P,wr=new P,hn=new P,$c=new ce,Zc=new Pe,Oe=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oe.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,Jc=new P,Qi=new Pe,Vn=new ce,Er=new P,Bs=new P,Rd=new P,Cd=new Pe,Kc=new P(1,0,0),jc=new P(0,1,0),Qc=new P(0,0,1),th={type:"added"},Id={type:"removed"},ts={type:"childadded",child:null},da={type:"childremoved",child:null},Be=class r extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new P,e=new Oe,n=new Pe,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new se}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return Jc.copy(t).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Bs,Er,this.up):Vn.lookAt(Er,Bs,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),Qi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Be.DEFAULT_UP=new P(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new P,Gn=new P,fa=new P,Wn=new P,es=new P,ns=new P,eh=new P,pa=new P,ma=new P,ga=new P,xa=new Ue,ya=new Ue,va=new Ue,Pi=class r{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Tn.subVectors(i,e),Gn.subVectors(n,e),fa.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(Gn),l=Tn.dot(fa),c=Gn.dot(Gn),h=Gn.dot(fa),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return xa.setScalar(0),ya.setScalar(0),va.setScalar(0),xa.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xa,s.x),o.addScaledVector(ya,s.y),o.addScaledVector(va,s.z),o}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),Gn.subVectors(t,e),Tn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Tn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;es.subVectors(i,n),ns.subVectors(s,n),pa.subVectors(t,n);let l=es.dot(pa),c=ns.dot(pa);if(l<=0&&c<=0)return e.copy(n);ma.subVectors(t,i);let h=es.dot(ma),u=ns.dot(ma);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(es,o);ga.subVectors(t,s);let f=es.dot(ga),g=ns.dot(ga);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ns,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return eh.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(eh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function _a(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=de.workingColorSpace){if(t=xd(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=_a(o,s,t+1/3),this.g=_a(o,s,t),this.b=_a(o,s,t-1/3)}return de.toWorkingColorSpace(this,i),this}setStyle(t,e=We){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return de.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ye(Je.r*255,0,255))*65536+Math.round(Ye(Je.g*255,0,255))*256+Math.round(Ye(Je.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,s=Je.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=We){de.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Tr);let n=ia(hi.h,Tr.h,e),i=ia(hi.s,Tr.s,e),s=ia(hi.l,Tr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Vt;Vt.NAMES=tu;var Pd=0,Ln=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Es(),this.name="",this.blending=pi,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Na,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new P,Ar=new yt,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}};var so=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ld=0,gn=new ce,Ma=new Be,is=new P,un=new jn,Hs=new jn,Ge=new P,Ae=class r extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new se().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(un.min,Hs.min),un.expandByPoint(Ge),Ge.addVectors(un.max,Hs.max),un.expandByPoint(Ge)):(un.expandByPoint(Hs.min),un.expandByPoint(Hs.max))}un.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),Ge.add(is)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;let c=new P,h=new P,u=new P,d=new yt,f=new yt,g=new yt,x=new P,m=new P;function p(A,b,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[A].add(x),a[b].add(x),a[_].add(x),l[A].add(m),l[b].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){let _=M[A],R=_.start,V=_.count;for(let z=R,G=R+V;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new P,y=new P,C=new P,E=new P;function T(A){C.fromBufferAttribute(i,A),E.copy(C);let b=a[A];v.copy(b),v.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(E,b);let R=y.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,b=M.length;A<b;++A){let _=M[A],R=_.start,V=_.count;for(let z=R,G=R+V;z<G;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new ce,Ei=new no,Rr=new vi,ih=new P,Cr=new P,Ir=new P,Pr=new P,ba=new P,Lr=new P,sh=new P,Dr=new P,Jt=class extends Be{constructor(t=new Ae,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Lr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ba.fromBufferAttribute(u,t),o?Lr.addScaledVector(ba,h):Lr.addScaledVector(ba.sub(e),h))}e.add(Lr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Ei.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Rr,ih)===null||Ei.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(s).invert(),Ei.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=v;y<C;y+=3){let E=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);i=Ur(this,p,t,n,c,h,u,E,T,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=Ur(this,o,t,n,c,h,u,M,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=v;y<C;y+=3){let E=y,T=y+1,A=y+2;i=Ur(this,p,t,n,c,h,u,E,T,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,y=m+2;i=Ur(this,o,t,n,c,h,u,M,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Dd(r,t,e,n,i,s,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===gi,a),l===null)return null;Dr.copy(a),Dr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:r}}function Ur(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Cr),r.getVertexPosition(l,Ir),r.getVertexPosition(c,Pr);let h=Dd(r,t,e,n,Cr,Ir,Pr,sh);if(h){let u=new P;Pi.getBarycoord(sh,Cr,Ir,Pr,u),i&&(h.uv=Pi.getInterpolatedAttribute(i,a,l,c,u,new yt)),s&&(h.uv1=Pi.getInterpolatedAttribute(s,a,l,c,u,new yt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Pi.getNormal(Cr,Ir,Pr,d.normal),h.face=d,h.barycoord=u}return h}var Le=class r extends Ae{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(x,m,p,M,v,y,C,E,T,A,b){let _=y/T,R=C/A,V=y/2,z=C/2,G=E/2,tt=T+1,q=A+1,j=0,K=0,vt=new P;for(let _t=0;_t<q;_t++){let Ct=_t*R-z;for(let Gt=0;Gt<tt;Gt++){let ne=Gt*_-V;vt[x]=ne*M,vt[m]=Ct*v,vt[p]=G,c.push(vt.x,vt.y,vt.z),vt[x]=0,vt[m]=0,vt[p]=E>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push(Gt/T),u.push(1-_t/A),j+=1}}for(let _t=0;_t<A;_t++)for(let Ct=0;Ct<T;Ct++){let Gt=d+Ct+tt*_t,ne=d+Ct+tt*(_t+1),at=d+(Ct+1)+tt*(_t+1),mt=d+(Ct+1)+tt*_t;l.push(Gt,ne,mt),l.push(ne,at,mt),K+=6}a.addGroup(f,K,b),f+=K,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function tn(r){let t={};for(let e=0;e<r.length;e++){let n=ys(r[e]);for(let i in n)t[i]=n[i]}return t}function Ud(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function eu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Nd={clone:ys,merge:tn},Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Ln{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oo=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new P,rh=new yt,oh=new yt,$e=class extends oo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,rh,oh),e.subVectors(oh,rh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,Sl=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $e(ss,rs,t,e);i.layers=this.layers,this.add(i);let s=new $e(ss,rs,t,e);s.layers=this.layers,this.add(s);let o=new $e(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new $e(ss,rs,t,e);a.layers=this.layers,this.add(a);let l=new $e(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new $e(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ao=class extends rn{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wl=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ao(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Le(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:fi});s.uniforms.tEquirect.value=e;let o=new Jt(i,s),a=e.minFilter;return e.minFilter===Yn&&(e.minFilter=xn),new Sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Sa=new P,kd=new P,Od=new se,qn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Sa.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),i=this.coplanarPoint(Sa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new vi,Nr=new P,Ks=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,s=new qn,o=new qn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],M=i[13],v=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-f,y-p).normalize(),n[1].setComponents(l+s,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+M).normalize(),n[3].setComponents(l-o,d-h,m-g,y-M).normalize(),n[4].setComponents(l-a,d-u,m-x,y-v).normalize(),e===$n)n[5].setComponents(l+a,d+u,m+x,y+v).normalize();else if(e===jr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Nr.x=i.normal.x>0?t.max.x:t.min.x,Nr.y=i.normal.y>0?t.max.y:t.min.y,Nr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nu(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Bd(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var yn=class r extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let v=0;v<c;v++){let y=v*u-s;g.push(y,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,y=M+c*(p+1),C=M+1+c*(p+1),E=M+1+c*p;f.push(v,y,E),f.push(y,C,E)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,ef=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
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
#endif`,Bf=`struct PhysicalMaterial {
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
}`,Hf=`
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Hd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:$d,batching_pars_vertex:Zd,batching_vertex:Jd,begin_vertex:Kd,beginnormal_vertex:jd,bsdfs:Qd,iridescence_fragment:tf,bumpmap_pars_fragment:ef,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:of,color_fragment:af,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:hf,common:uf,cube_uv_reflection_fragment:df,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:xf,colorspace_fragment:yf,colorspace_pars_fragment:vf,envmap_fragment:_f,envmap_common_pars_fragment:Mf,envmap_pars_fragment:bf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Uf,envmap_vertex:wf,fog_vertex:Ef,fog_pars_vertex:Tf,fog_fragment:Af,fog_pars_fragment:Rf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:If,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Lf,lights_pars_begin:Df,lights_toon_fragment:Nf,lights_toon_pars_fragment:Ff,lights_phong_fragment:zf,lights_phong_pars_fragment:kf,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:Hf,lights_fragment_maps:Vf,lights_fragment_end:Gf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:$f,map_pars_fragment:Zf,map_particle_fragment:Jf,map_particle_pars_fragment:Kf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:tp,morphcolor_vertex:ep,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:op,normal_pars_fragment:ap,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:xp,project_vertex:yp,dithering_fragment:vp,dithering_pars_fragment:_p,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Tp,skinbase_vertex:Ap,skinning_pars_vertex:Rp,skinning_vertex:Cp,skinnormal_vertex:Ip,specularmap_fragment:Pp,specularmap_pars_fragment:Lp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Up,transmission_fragment:Np,transmission_pars_fragment:Fp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Op,worldpos_vertex:Bp,background_vert:Hp,background_frag:Vp,backgroundCube_vert:Gp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:qp,depth_vert:Yp,depth_frag:$p,distanceRGBA_vert:Zp,distanceRGBA_frag:Jp,equirect_vert:Kp,equirect_frag:jp,linedashed_vert:Qp,linedashed_frag:tm,meshbasic_vert:em,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:om,meshnormal_vert:am,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:ym,sprite_vert:vm,sprite_frag:_m},Et={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},In={basic:{uniforms:tn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:tn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:tn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:tn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:tn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:tn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:tn([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:tn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:tn([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:tn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:tn([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:tn([Et.common,Et.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:tn([Et.lights,Et.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};In.physical={uniforms:tn([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Fr={r:0,b:0,g:0},Ai=new Oe,Mm=new ce;function bm(r,t,e,n,i,s,o){let a=new Vt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let C=r.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Co)?(h===void 0&&(h=new Jt(new Le(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ys(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ai.copy(v.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Ai)),h.material.toneMapped=de.getTransfer(y.colorSpace)!==be,(u!==y||d!==y.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Jt(new yn(2,2),new on({name:"BackgroundMaterial",uniforms:ys(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Fr,eu(r)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m}}function Sm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(_,R,V,z,G){let tt=!1,q=u(z,V,R);s!==q&&(s=q,c(s.object)),tt=f(_,z,V,G),tt&&g(_,z,V,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(_,R,V,z),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,R,V){let z=V.wireframe===!0,G=n[_.id];G===void 0&&(G={},n[_.id]=G);let tt=G[R.id];tt===void 0&&(tt={},G[R.id]=tt);let q=tt[z];return q===void 0&&(q=d(l()),tt[z]=q),q}function d(_){let R=[],V=[],z=[];for(let G=0;G<e;G++)R[G]=0,V[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:V,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,R,V,z){let G=s.attributes,tt=R.attributes,q=0,j=V.getAttributes();for(let K in j)if(j[K].location>=0){let _t=G[K],Ct=tt[K];if(Ct===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Ct=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Ct=_.instanceColor)),_t===void 0||_t.attribute!==Ct||Ct&&_t.data!==Ct.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function g(_,R,V,z){let G={},tt=R.attributes,q=0,j=V.getAttributes();for(let K in j)if(j[K].location>=0){let _t=tt[K];_t===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor));let Ct={};Ct.attribute=_t,_t&&_t.data&&(Ct.data=_t.data),G[K]=Ct,q++}s.attributes=G,s.attributesNum=q,s.index=z}function x(){let _=s.newAttributes;for(let R=0,V=_.length;R<V;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){let V=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;V[_]=1,z[_]===0&&(r.enableVertexAttribArray(_),z[_]=1),G[_]!==R&&(r.vertexAttribDivisor(_,R),G[_]=R)}function M(){let _=s.newAttributes,R=s.enabledAttributes;for(let V=0,z=R.length;V<z;V++)R[V]!==_[V]&&(r.disableVertexAttribArray(V),R[V]=0)}function v(_,R,V,z,G,tt,q){q===!0?r.vertexAttribIPointer(_,R,V,G,tt):r.vertexAttribPointer(_,R,V,z,G,tt)}function y(_,R,V,z){x();let G=z.attributes,tt=V.getAttributes(),q=R.defaultAttributeValues;for(let j in tt){let K=tt[j];if(K.location>=0){let vt=G[j];if(vt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(vt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(vt=_.instanceColor)),vt!==void 0){let _t=vt.normalized,Ct=vt.itemSize,Gt=t.get(vt);if(Gt===void 0)continue;let ne=Gt.buffer,at=Gt.type,mt=Gt.bytesPerElement,Nt=at===r.INT||at===r.UNSIGNED_INT||vt.gpuType===lc;if(vt.isInterleavedBufferAttribute){let xt=vt.data,Wt=xt.stride,Kt=vt.offset;if(xt.isInstancedInterleavedBuffer){for(let $t=0;$t<K.locationSize;$t++)p(K.location+$t,xt.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let $t=0;$t<K.locationSize;$t++)m(K.location+$t);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let $t=0;$t<K.locationSize;$t++)v(K.location+$t,Ct/K.locationSize,at,_t,Wt*mt,(Kt+Ct/K.locationSize*$t)*mt,Nt)}else{if(vt.isInstancedBufferAttribute){for(let xt=0;xt<K.locationSize;xt++)p(K.location+xt,vt.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<K.locationSize;xt++)m(K.location+xt);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let xt=0;xt<K.locationSize;xt++)v(K.location+xt,Ct/K.locationSize,at,_t,Ct*mt,Ct/K.locationSize*xt*mt,Nt)}}else if(q!==void 0){let _t=q[j];if(_t!==void 0)switch(_t.length){case 2:r.vertexAttrib2fv(K.location,_t);break;case 3:r.vertexAttrib3fv(K.location,_t);break;case 4:r.vertexAttrib4fv(K.location,_t);break;default:r.vertexAttrib1fv(K.location,_t)}}}}M()}function C(){A();for(let _ in n){let R=n[_];for(let V in R){let z=R[V];for(let G in z)h(z[G].object),delete z[G];delete R[V]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let V in R){let z=R[V];for(let G in z)h(z[G].object),delete z[G];delete R[V]}delete n[_.id]}function T(_){for(let R in n){let V=n[R];if(V[_.id]===void 0)continue;let z=V[_.id];for(let G in z)h(z[G].object),delete z[G];delete V[_.id]}}function A(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function wm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Em(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==An&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Jn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pn&&!A)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function Tm(r){let t=this,e=null,n=0,i=!1,s=!1,o=new qn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,v=M*4,y=p.clippingState||null;l.value=y,y=h(g,d,v,f);for(let C=0;C!==v;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Am(r){let t=new WeakMap;function e(o,a){return a===Ga?o.mapping=ps:a===Wa&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ga||a===Wa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var lo=class extends oo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,ah=[.125,.215,.35,.446,.526,.582],Li=20,wa=new lo,lh=new Vt,Ea=null,Ta=0,Aa=0,Ra=!1,Ci=(1+Math.sqrt(5))/2,os=1/Ci,ch=[new P(-Ci,os,0),new P(Ci,os,0),new P(-os,0,Ci),new P(os,0,Ci),new P(0,Ci,-os),new P(0,Ci,os),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Ta,Aa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:ar,format:An,colorSpace:ws,depthBuffer:!1},i=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(s)),this._blurMaterial=Cm(s,t,e)}return i}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,i){let a=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(lh),h.toneMapping=mi,h.autoClear=!1;let f=new en({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Jt(new Le,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(lh),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;zr(i,M*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ps||t.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;zr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ch[(i-s-1)%ch.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Li-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Li;m>Li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let p=[],M=0;for(let T=0;T<Li;++T){let A=T/x,b=Math.exp(-A*A/2);p.push(b),T===0?M+=b:T<m&&(M+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[i],C=3*y*(i>v-ls?i-v+ls:0),E=4*(this._cubeSize-y);zr(e,C,E,3*y,2*y),l.setRenderTarget(e),l.render(u,wa)}};function Rm(r){let t=[],e=[],n=[],i=r,s=r-ls+1+ah.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ls?l=ah[o-r+ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,A=E>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];M.set(b,x*g*E),v.set(d,m*g*E);let _=[E,E,E,E,E,E];y.set(_,p*g*E)}let C=new Ae;C.setAttribute("position",new ve(M,x)),C.setAttribute("uv",new ve(v,m)),C.setAttribute("faceIndex",new ve(y,p)),t.push(C),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(r,t,e){let n=new Kn(r,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Cm(r,t,e){let n=new Float32Array(Li),i=new P(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function uh(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function dh(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function Im(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ga||l===Wa,h=l===ps||l===ms;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new co(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new co(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lm(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let C=M[v+0],E=M[v+1],T=M[v+2];d.push(C,E,E,T,T,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let C=v+0,E=v+1,T=v+2;d.push(C,E,E,T,T,C)}}else return;let m=new(Qh(d)?ro:so)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Dm(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Um(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Nm(r,t,e){let n=new WeakMap,i=new Ue;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*C*4*u),T=new eo(E,y,C,u);T.type=Pn,T.needsUpdate=!0;let A=v*4;for(let _=0;_<u;_++){let R=m[_],V=p[_],z=M[_],G=y*C*4*_;for(let tt=0;tt<R.count;tt++){let q=tt*A;f===!0&&(i.fromBufferAttribute(R,tt),E[G+q+0]=i.x,E[G+q+1]=i.y,E[G+q+2]=i.z,E[G+q+3]=0),g===!0&&(i.fromBufferAttribute(V,tt),E[G+q+4]=i.x,E[G+q+5]=i.y,E[G+q+6]=i.z,E[G+q+7]=0),x===!0&&(i.fromBufferAttribute(z,tt),E[G+q+8]=i.x,E[G+q+9]=i.y,E[G+q+10]=i.z,E[G+q+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new yt(y,C)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Fm(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var ho=class extends rn{constructor(t,e,n,i,s,o,a,l,c,h=hs){if(h!==hs&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hs&&(n=Ni),n===void 0&&h===xs&&(n=gs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},iu=new rn,fh=new ho(1,1),su=new eo,ru=new bl,ou=new ao,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),yh=new Float32Array(4);function Ts(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=ph[i];if(s===void 0&&(s=new Float32Array(i),ph[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function He(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ve(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Do(r,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function zm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2fv(this.addr,t),Ve(e,t)}}function Om(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;r.uniform3fv(this.addr,t),Ve(e,t)}}function Bm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4fv(this.addr,t),Ve(e,t)}}function Hm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;yh.set(n),r.uniformMatrix2fv(this.addr,!1,yh),Ve(e,n)}}function Vm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;xh.set(n),r.uniformMatrix3fv(this.addr,!1,xh),Ve(e,n)}}function Gm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;gh.set(n),r.uniformMatrix4fv(this.addr,!1,gh),Ve(e,n)}}function Wm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2iv(this.addr,t),Ve(e,t)}}function qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3iv(this.addr,t),Ve(e,t)}}function Ym(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4iv(this.addr,t),Ve(e,t)}}function $m(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Zm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2uiv(this.addr,t),Ve(e,t)}}function Jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3uiv(this.addr,t),Ve(e,t)}}function Km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4uiv(this.addr,t),Ve(e,t)}}function jm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(fh.compareFunction=jh,s=fh):s=iu,e.setTexture2D(t||s,i)}function Qm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ru,i)}function t0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ou,i)}function e0(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||su,i)}function n0(r){switch(r){case 5126:return zm;case 35664:return km;case 35665:return Om;case 35666:return Bm;case 35674:return Hm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return $m;case 36294:return Zm;case 36295:return Jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}function i0(r,t){r.uniform1fv(this.addr,t)}function s0(r,t){let e=Ts(t,this.size,2);r.uniform2fv(this.addr,e)}function r0(r,t){let e=Ts(t,this.size,3);r.uniform3fv(this.addr,e)}function o0(r,t){let e=Ts(t,this.size,4);r.uniform4fv(this.addr,e)}function a0(r,t){let e=Ts(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function l0(r,t){let e=Ts(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function c0(r,t){let e=Ts(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function h0(r,t){r.uniform1iv(this.addr,t)}function u0(r,t){r.uniform2iv(this.addr,t)}function d0(r,t){r.uniform3iv(this.addr,t)}function f0(r,t){r.uniform4iv(this.addr,t)}function p0(r,t){r.uniform1uiv(this.addr,t)}function m0(r,t){r.uniform2uiv(this.addr,t)}function g0(r,t){r.uniform3uiv(this.addr,t)}function x0(r,t){r.uniform4uiv(this.addr,t)}function y0(r,t,e){let n=this.cache,i=t.length,s=Do(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||iu,s[o])}function v0(r,t,e){let n=this.cache,i=t.length,s=Do(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ru,s[o])}function _0(r,t,e){let n=this.cache,i=t.length,s=Do(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ou,s[o])}function M0(r,t,e){let n=this.cache,i=t.length,s=Do(e,i);He(n,s)||(r.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||su,s[o])}function b0(r){switch(r){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return o0;case 35674:return a0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return M0}}var El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n0(e.type)}},Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}},Al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function vh(r,t){r.seq.push(t),r.map[t.id]=t}function S0(r,t,e){let n=r.name,i=n.length;for(Ca.lastIndex=0;;){let s=Ca.exec(n),o=Ca.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vh(e,c===void 0?new El(a,r,t):new Tl(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Al(a),vh(e,u)),e=u}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);S0(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function _h(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var w0=37297,E0=0;function T0(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mh=new se;function A0(r){de._getMatrix(Mh,de.workingColorSpace,r);let t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(r)){case Po:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function bh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+T0(r.getShaderSource(t),o)}else return i}function R0(r,t){let e=A0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C0(r,t){let e;switch(t){case td:e="Linear";break;case ed:e="Reinhard";break;case nd:e="Cineon";break;case ac:e="ACESFilmic";break;case sd:e="AgX";break;case rd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new P;function I0(){de.getLuminanceCoefficients(kr);let r=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function L0(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D0(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Xs(r){return r!==""}function Sh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(r){return r.replace(U0,F0)}var N0=new Map;function F0(r,t){let e=ee[t];if(e===void 0){let n=N0.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rl(e)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(r){return r.replace(z0,k0)}function k0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Th(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function O0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function B0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function V0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case ju:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function G0(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function W0(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=O0(e),c=B0(e),h=H0(e),u=V0(e),d=G0(e),f=P0(e),g=L0(s),x=i.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ee.tonemapping_pars_fragment:"",e.toneMapping!==mi?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,R0("linearToOutputTexel",e.outputColorSpace),I0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=Rl(o),o=Sh(o,e),o=wh(o,e),a=Rl(a),a=Sh(a,e),a=wh(a,e),o=Eh(o),a=Eh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,y=M+p+a,C=_h(i,i.VERTEX_SHADER,v),E=_h(i,i.FRAGMENT_SHADER,y);i.attachShader(x,C),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(r.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(C).trim(),G=i.getShaderInfoLog(E).trim(),tt=!0,q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(tt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,C,E);else{let j=bh(i,C,"vertex"),K=bh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+j+`
`+K)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||G==="")&&(q=!1);q&&(R.diagnostics={runnable:tt,programLog:V,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(C),i.deleteShader(E),A=new ds(i,x),b=D0(i,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,w0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var X0=0,Cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Il(t),e.set(t,n)),n}},Il=class{constructor(t){this.id=X0++,this.code=t,this.usedTimes=0}};function q0(r,t,e,n,i,s,o){let a=new io,l=new Cl,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,R,V,z){let G=V.fog,tt=z.geometry,q=b.isMeshStandardMaterial?V.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),K=j&&j.mapping===Co?j.image.height:null,vt=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let _t=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ct=_t!==void 0?_t.length:0,Gt=0;tt.morphAttributes.position!==void 0&&(Gt=1),tt.morphAttributes.normal!==void 0&&(Gt=2),tt.morphAttributes.color!==void 0&&(Gt=3);let ne,at,mt,Nt;if(vt){let fe=In[vt];ne=fe.vertexShader,at=fe.fragmentShader}else ne=b.vertexShader,at=b.fragmentShader,l.update(b),mt=l.getVertexShaderID(b),Nt=l.getFragmentShaderID(b);let xt=r.getRenderTarget(),Wt=r.state.buffers.depth.getReversed(),Kt=z.isInstancedMesh===!0,$t=z.isBatchedMesh===!0,he=!!b.map,rt=!!b.matcap,gt=!!j,U=!!b.aoMap,Bt=!!b.lightMap,pt=!!b.bumpMap,Lt=!!b.normalMap,Mt=!!b.displacementMap,Xt=!!b.emissiveMap,Dt=!!b.metalnessMap,I=!!b.roughnessMap,w=b.anisotropy>0,Y=b.clearcoat>0,st=b.dispersion>0,ut=b.iridescence>0,ot=b.sheen>0,zt=b.transmission>0,St=w&&!!b.anisotropyMap,It=Y&&!!b.clearcoatMap,ie=Y&&!!b.clearcoatNormalMap,dt=Y&&!!b.clearcoatRoughnessMap,Ut=ut&&!!b.iridescenceMap,Yt=ut&&!!b.iridescenceThicknessMap,qt=ot&&!!b.sheenColorMap,Pt=ot&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Qt=!!b.specularColorMap,ye=!!b.specularIntensityMap,W=zt&&!!b.transmissionMap,wt=zt&&!!b.thicknessMap,nt=!!b.gradientMap,ct=!!b.alphaMap,At=b.alphaTest>0,bt=!!b.alphaHash,jt=!!b.extensions,Ee=mi;b.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ee=r.toneMapping);let ke={shaderID:vt,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:at,defines:b.defines,customVertexShaderID:mt,customFragmentShaderID:Nt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:$t,batchingColor:$t&&z._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&z.instanceColor!==null,instancingMorph:Kt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?r.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:ws,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:rt,envMap:gt,envMapMode:gt&&j.mapping,envMapCubeUVHeight:K,aoMap:U,lightMap:Bt,bumpMap:pt,normalMap:Lt,displacementMap:d&&Mt,emissiveMap:Xt,normalMapObjectSpace:Lt&&b.normalMapType===cd,normalMapTangentSpace:Lt&&b.normalMapType===Io,metalnessMap:Dt,roughnessMap:I,anisotropy:w,anisotropyMap:St,clearcoat:Y,clearcoatMap:It,clearcoatNormalMap:ie,clearcoatRoughnessMap:dt,dispersion:st,iridescence:ut,iridescenceMap:Ut,iridescenceThicknessMap:Yt,sheen:ot,sheenColorMap:qt,sheenRoughnessMap:Pt,specularMap:oe,specularColorMap:Qt,specularIntensityMap:ye,transmission:zt,transmissionMap:W,thicknessMap:wt,gradientMap:nt,opaque:b.transparent===!1&&b.blending===pi&&b.alphaToCoverage===!1,alphaMap:ct,alphaTest:At,alphaHash:bt,combine:b.combine,mapUv:he&&x(b.map.channel),aoMapUv:U&&x(b.aoMap.channel),lightMapUv:Bt&&x(b.lightMap.channel),bumpMapUv:pt&&x(b.bumpMap.channel),normalMapUv:Lt&&x(b.normalMap.channel),displacementMapUv:Mt&&x(b.displacementMap.channel),emissiveMapUv:Xt&&x(b.emissiveMap.channel),metalnessMapUv:Dt&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:St&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(b.sheenRoughnessMap.channel),specularMapUv:oe&&x(b.specularMap.channel),specularColorMapUv:Qt&&x(b.specularColorMap.channel),specularIntensityMapUv:ye&&x(b.specularIntensityMap.channel),transmissionMapUv:W&&x(b.transmissionMap.channel),thicknessMapUv:wt&&x(b.thicknessMap.channel),alphaMapUv:ct&&x(b.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Lt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!tt.attributes.uv&&(he||ct),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Wt,skinning:z.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Gt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ee,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===be,decodeVideoTextureEmissive:Xt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(_,b),v(_,b),_.push(r.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=g[b.type],R;if(_){let V=In[_];R=Nd.clone(V.uniforms)}else R=b.uniforms;return R}function C(b,_){let R;for(let V=0,z=h.length;V<z;V++){let G=h[V];if(G.cacheKey===_){R=G,++R.usedTimes;break}}return R===void 0&&(R=new W0(r,_,b,s),h.push(R)),R}function E(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function Y0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function $0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ah(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Rh(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||$0),n.length>1&&n.sort(d||Ah),i.length>1&&i.sort(d||Ah)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Z0(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Rh,r.set(n,[o])):i>=s.length?(o=new Rh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function J0(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Vt};break;case"SpotLight":e={position:new P,direction:new P,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function K0(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var j0=0;function Q0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function tg(r){let t=new J0,e=K0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,s=new ce,o=new ce;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,y=0,C=0,E=0,T=0;c.sort(Q0);for(let b=0,_=c.length;b<_;b++){let R=c[b],V=R.color,z=R.intensity,G=R.distance,tt=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=V.r*z,u+=V.g*z,d+=V.b*z;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],z);T++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,K=e.get(R);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=tt,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=q,f++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(V).multiplyScalar(z),q.distance=G,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[x]=q;let j=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,j.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let K=e.get(R);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=tt,y++}x++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(V).multiplyScalar(z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let j=R.shadow,K=e.get(R);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(z),q.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==C||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=C,A.numLightProbes=T,n.version=j0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Ch(r){let t=new tg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function eg(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Ch(r),t.set(i,[a])):s>=o.length?(a=new Ch(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pl=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function sg(r,t,e){let n=new Ks,i=new yt,s=new yt,o=new Ue,a=new Pl({depthPacking:ld}),l=new Ll,c={},h=e.maxTextureSize,u={[gi]:je,[je]:gi,[Ke]:Ke},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=r.getRenderTarget(),_=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),V=r.state;V.setBlending(fi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=p!==Xn&&this.type===Xn,G=p===Xn&&this.type!==Xn;for(let tt=0,q=E.length;tt<q;tt++){let j=E[tt],K=j.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let vt=K.getFrameExtents();if(i.multiply(vt),s.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/vt.x),i.x=s.x*vt.x,K.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/vt.y),i.y=s.y*vt.y,K.mapSize.y=s.y)),K.map===null||z===!0||G===!0){let Ct=this.type!==Xn?{minFilter:dn,magFilter:dn}:{};K.map!==null&&K.map.dispose(),K.map=new Kn(i.x,i.y,Ct),K.map.texture.name=j.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let _t=K.getViewportCount();for(let Ct=0;Ct<_t;Ct++){let Gt=K.getViewport(Ct);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),V.viewport(o),K.updateMatrices(j,Ct),n=K.getFrustum(),y(T,A,K.camera,j,this.type)}K.isPointLightShadow!==!0&&this.type===Xn&&M(K,A),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,_,R)};function M(E,T){let A=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Kn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(T,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(T,null,A,f,x,null)}function v(E,T,A,b){let _=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)_=R;else if(_=A.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let V=_.uuid,z=T.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let tt=G[z];tt===void 0&&(tt=_.clone(),G[z]=tt,T.addEventListener("dispose",C)),_=tt}if(_.visible=T.visible,_.wireframe=T.wireframe,b===Xn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=r.properties.get(_);V.light=A}return _}function y(E,T,A,b,_){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let z=t.update(E),G=E.material;if(Array.isArray(G)){let tt=z.groups;for(let q=0,j=tt.length;q<j;q++){let K=tt[q],vt=G[K.materialIndex];if(vt&&vt.visible){let _t=v(E,vt,b,_);E.onBeforeShadow(r,E,T,A,z,_t,K),r.renderBufferDirect(A,null,z,_t,E,K),E.onAfterShadow(r,E,T,A,z,_t,K)}}}else if(G.visible){let tt=v(E,G,b,_);E.onBeforeShadow(r,E,T,A,z,tt,null),r.renderBufferDirect(A,null,z,tt,E,null),E.onAfterShadow(r,E,T,A,z,tt,null)}}let V=E.children;for(let z=0,G=V.length;z<G;z++)y(V[z],T,A,b,_)}function C(E){E.target.removeEventListener("dispose",C);for(let A in c){let b=c[A],_=E.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var rg={[Fa]:za,[ka]:Ha,[Oa]:Va,[fs]:Ba,[za]:Fa,[Ha]:ka,[Va]:Oa,[Ba]:fs};function og(r,t){function e(){let W=!1,wt=new Ue,nt=null,ct=new Ue(0,0,0,0);return{setMask:function(At){nt!==At&&!W&&(r.colorMask(At,At,At,At),nt=At)},setLocked:function(At){W=At},setClear:function(At,bt,jt,Ee,ke){ke===!0&&(At*=Ee,bt*=Ee,jt*=Ee),wt.set(At,bt,jt,Ee),ct.equals(wt)===!1&&(r.clearColor(At,bt,jt,Ee),ct.copy(wt))},reset:function(){W=!1,nt=null,ct.set(-1,0,0,0)}}}function n(){let W=!1,wt=!1,nt=null,ct=null,At=null;return{setReversed:function(bt){if(wt!==bt){let jt=t.get("EXT_clip_control");wt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=At;At=null,this.setClear(Ee)}wt=bt},getReversed:function(){return wt},setTest:function(bt){bt?xt(r.DEPTH_TEST):Wt(r.DEPTH_TEST)},setMask:function(bt){nt!==bt&&!W&&(r.depthMask(bt),nt=bt)},setFunc:function(bt){if(wt&&(bt=rg[bt]),ct!==bt){switch(bt){case Fa:r.depthFunc(r.NEVER);break;case za:r.depthFunc(r.ALWAYS);break;case ka:r.depthFunc(r.LESS);break;case fs:r.depthFunc(r.LEQUAL);break;case Oa:r.depthFunc(r.EQUAL);break;case Ba:r.depthFunc(r.GEQUAL);break;case Ha:r.depthFunc(r.GREATER);break;case Va:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=bt}},setLocked:function(bt){W=bt},setClear:function(bt){At!==bt&&(wt&&(bt=1-bt),r.clearDepth(bt),At=bt)},reset:function(){W=!1,nt=null,ct=null,At=null,wt=!1}}}function i(){let W=!1,wt=null,nt=null,ct=null,At=null,bt=null,jt=null,Ee=null,ke=null;return{setTest:function(fe){W||(fe?xt(r.STENCIL_TEST):Wt(r.STENCIL_TEST))},setMask:function(fe){wt!==fe&&!W&&(r.stencilMask(fe),wt=fe)},setFunc:function(fe,ln,pn){(nt!==fe||ct!==ln||At!==pn)&&(r.stencilFunc(fe,ln,pn),nt=fe,ct=ln,At=pn)},setOp:function(fe,ln,pn){(bt!==fe||jt!==ln||Ee!==pn)&&(r.stencilOp(fe,ln,pn),bt=fe,jt=ln,Ee=pn)},setLocked:function(fe){W=fe},setClear:function(fe){ke!==fe&&(r.clearStencil(fe),ke=fe)},reset:function(){W=!1,wt=null,nt=null,ct=null,At=null,bt=null,jt=null,Ee=null,ke=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,C=null,E=null,T=new Vt(0,0,0),A=0,b=!1,_=null,R=null,V=null,z=null,G=null,tt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=j>=2);let vt=null,_t={},Ct=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),ne=new Ue().fromArray(Ct),at=new Ue().fromArray(Gt);function mt(W,wt,nt,ct){let At=new Uint8Array(4),bt=r.createTexture();r.bindTexture(W,bt),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let jt=0;jt<nt;jt++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(wt,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,At):r.texImage2D(wt+jt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,At);return bt}let Nt={};Nt[r.TEXTURE_2D]=mt(r.TEXTURE_2D,r.TEXTURE_2D,1),Nt[r.TEXTURE_CUBE_MAP]=mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[r.TEXTURE_2D_ARRAY]=mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Nt[r.TEXTURE_3D]=mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(r.DEPTH_TEST),o.setFunc(fs),pt(!1),Lt(Lc),xt(r.CULL_FACE),U(fi);function xt(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function Wt(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function Kt(W,wt){return u[W]!==wt?(r.bindFramebuffer(W,wt),u[W]=wt,W===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=wt),W===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=wt),!0):!1}function $t(W,wt){let nt=f,ct=!1;if(W){nt=d.get(wt),nt===void 0&&(nt=[],d.set(wt,nt));let At=W.textures;if(nt.length!==At.length||nt[0]!==r.COLOR_ATTACHMENT0){for(let bt=0,jt=At.length;bt<jt;bt++)nt[bt]=r.COLOR_ATTACHMENT0+bt;nt.length=At.length,ct=!0}}else nt[0]!==r.BACK&&(nt[0]=r.BACK,ct=!0);ct&&r.drawBuffers(nt)}function he(W){return g!==W?(r.useProgram(W),g=W,!0):!1}let rt={[Ii]:r.FUNC_ADD,[Nu]:r.FUNC_SUBTRACT,[Fu]:r.FUNC_REVERSE_SUBTRACT};rt[zu]=r.MIN,rt[ku]=r.MAX;let gt={[Ou]:r.ZERO,[Bu]:r.ONE,[Hu]:r.SRC_COLOR,[Ua]:r.SRC_ALPHA,[Yu]:r.SRC_ALPHA_SATURATE,[Xu]:r.DST_COLOR,[Gu]:r.DST_ALPHA,[Vu]:r.ONE_MINUS_SRC_COLOR,[Na]:r.ONE_MINUS_SRC_ALPHA,[qu]:r.ONE_MINUS_DST_COLOR,[Wu]:r.ONE_MINUS_DST_ALPHA,[$u]:r.CONSTANT_COLOR,[Zu]:r.ONE_MINUS_CONSTANT_COLOR,[Ju]:r.CONSTANT_ALPHA,[Ku]:r.ONE_MINUS_CONSTANT_ALPHA};function U(W,wt,nt,ct,At,bt,jt,Ee,ke,fe){if(W===fi){x===!0&&(Wt(r.BLEND),x=!1);return}if(x===!1&&(xt(r.BLEND),x=!0),W!==Uu){if(W!==m||fe!==b){if((p!==Ii||y!==Ii)&&(r.blendEquation(r.FUNC_ADD),p=Ii,y=Ii),fe)switch(W){case pi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xi:r.blendFunc(r.ONE,r.ONE);break;case Dc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Uc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case pi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Dc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Uc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,v=null,C=null,E=null,T.set(0,0,0),A=0,m=W,b=fe}return}At=At||wt,bt=bt||nt,jt=jt||ct,(wt!==p||At!==y)&&(r.blendEquationSeparate(rt[wt],rt[At]),p=wt,y=At),(nt!==M||ct!==v||bt!==C||jt!==E)&&(r.blendFuncSeparate(gt[nt],gt[ct],gt[bt],gt[jt]),M=nt,v=ct,C=bt,E=jt),(Ee.equals(T)===!1||ke!==A)&&(r.blendColor(Ee.r,Ee.g,Ee.b,ke),T.copy(Ee),A=ke),m=W,b=!1}function Bt(W,wt){W.side===Ke?Wt(r.CULL_FACE):xt(r.CULL_FACE);let nt=W.side===je;wt&&(nt=!nt),pt(nt),W.blending===pi&&W.transparent===!1?U(fi):U(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let ct=W.stencilWrite;a.setTest(ct),ct&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Xt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){_!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),_=W)}function Lt(W){W!==Lu?(xt(r.CULL_FACE),W!==R&&(W===Lc?r.cullFace(r.BACK):W===Du?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Wt(r.CULL_FACE),R=W}function Mt(W){W!==V&&(q&&r.lineWidth(W),V=W)}function Xt(W,wt,nt){W?(xt(r.POLYGON_OFFSET_FILL),(z!==wt||G!==nt)&&(r.polygonOffset(wt,nt),z=wt,G=nt)):Wt(r.POLYGON_OFFSET_FILL)}function Dt(W){W?xt(r.SCISSOR_TEST):Wt(r.SCISSOR_TEST)}function I(W){W===void 0&&(W=r.TEXTURE0+tt-1),vt!==W&&(r.activeTexture(W),vt=W)}function w(W,wt,nt){nt===void 0&&(vt===null?nt=r.TEXTURE0+tt-1:nt=vt);let ct=_t[nt];ct===void 0&&(ct={type:void 0,texture:void 0},_t[nt]=ct),(ct.type!==W||ct.texture!==wt)&&(vt!==nt&&(r.activeTexture(nt),vt=nt),r.bindTexture(W,wt||Nt[W]),ct.type=W,ct.texture=wt)}function Y(){let W=_t[vt];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function st(){try{r.compressedTexImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{r.compressedTexImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ot(){try{r.texSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{r.texSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{r.texStorage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{r.texStorage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{r.texImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{r.texImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(W){ne.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),ne.copy(W))}function Pt(W){at.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),at.copy(W))}function oe(W,wt){let nt=c.get(wt);nt===void 0&&(nt=new WeakMap,c.set(wt,nt));let ct=nt.get(W);ct===void 0&&(ct=r.getUniformBlockIndex(wt,W.name),nt.set(W,ct))}function Qt(W,wt){let ct=c.get(wt).get(W);l.get(wt)!==ct&&(r.uniformBlockBinding(wt,ct,W.__bindingPointIndex),l.set(wt,ct))}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},vt=null,_t={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,C=null,E=null,T=new Vt(0,0,0),A=0,b=!1,_=null,R=null,V=null,z=null,G=null,ne.set(0,0,r.canvas.width,r.canvas.height),at.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xt,disable:Wt,bindFramebuffer:Kt,drawBuffers:$t,useProgram:he,setBlending:U,setMaterial:Bt,setFlipSided:pt,setCullFace:Lt,setLineWidth:Mt,setPolygonOffset:Xt,setScissorTest:Dt,activeTexture:I,bindTexture:w,unbindTexture:Y,compressedTexImage2D:st,compressedTexImage3D:ut,texImage2D:Ut,texImage3D:Yt,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:ie,texStorage3D:dt,texSubImage2D:ot,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:It,scissor:qt,viewport:Pt,reset:ye}}function Ih(r,t,e,n){let i=ag(n);switch(e){case qh:return r*t;case $h:return r*t;case Zh:return r*t*2;case uc:return r*t/i.components*i.byteLength;case dc:return r*t/i.components*i.byteLength;case Jh:return r*t*2/i.components*i.byteLength;case fc:return r*t*2/i.components*i.byteLength;case Yh:return r*t*3/i.components*i.byteLength;case An:return r*t*4/i.components*i.byteLength;case pc:return r*t*4/i.components*i.byteLength;case qr:case Yr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $r:case Zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(r,16)*Math.max(t,8)/4;case qa:case $a:return Math.max(r,8)*Math.max(t,8)/2;case Ja:case Ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Jr:case fl:case pl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Kh:case ml:return Math.ceil(r/4)*Math.ceil(t/4)*8;case gl:case xl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ag(r){switch(r){case Jn:case Gh:return{byteLength:1,components:1};case Js:case Wh:case ar:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case Ni:case lc:case Pn:return{byteLength:4,components:1};case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function lg(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return f?new OffscreenCanvas(I,w):Qr("canvas")}function x(I,w,Y){let st=1,ut=Dt(I);if((ut.width>Y||ut.height>Y)&&(st=Y/Math.max(ut.width,ut.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(st*ut.width),zt=Math.floor(st*ut.height);u===void 0&&(u=g(ot,zt));let St=w?g(ot,zt):u;return St.width=ot,St.height=zt,St.getContext("2d").drawImage(I,0,0,ot,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+zt+")."),St}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(I,w,Y,st,ut=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=w;if(w===r.RED&&(Y===r.FLOAT&&(ot=r.R32F),Y===r.HALF_FLOAT&&(ot=r.R16F),Y===r.UNSIGNED_BYTE&&(ot=r.R8)),w===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.R8UI),Y===r.UNSIGNED_SHORT&&(ot=r.R16UI),Y===r.UNSIGNED_INT&&(ot=r.R32UI),Y===r.BYTE&&(ot=r.R8I),Y===r.SHORT&&(ot=r.R16I),Y===r.INT&&(ot=r.R32I)),w===r.RG&&(Y===r.FLOAT&&(ot=r.RG32F),Y===r.HALF_FLOAT&&(ot=r.RG16F),Y===r.UNSIGNED_BYTE&&(ot=r.RG8)),w===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.RG8UI),Y===r.UNSIGNED_SHORT&&(ot=r.RG16UI),Y===r.UNSIGNED_INT&&(ot=r.RG32UI),Y===r.BYTE&&(ot=r.RG8I),Y===r.SHORT&&(ot=r.RG16I),Y===r.INT&&(ot=r.RG32I)),w===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(ot=r.RGB16UI),Y===r.UNSIGNED_INT&&(ot=r.RGB32UI),Y===r.BYTE&&(ot=r.RGB8I),Y===r.SHORT&&(ot=r.RGB16I),Y===r.INT&&(ot=r.RGB32I)),w===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ot=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(ot=r.RGBA16UI),Y===r.UNSIGNED_INT&&(ot=r.RGBA32UI),Y===r.BYTE&&(ot=r.RGBA8I),Y===r.SHORT&&(ot=r.RGBA16I),Y===r.INT&&(ot=r.RGBA32I)),w===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(ot=r.RGB9_E5),w===r.RGBA){let zt=ut?Po:de.getTransfer(st);Y===r.FLOAT&&(ot=r.RGBA32F),Y===r.HALF_FLOAT&&(ot=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(ot=zt===be?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(ot=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(ot=r.RGB5_A1)}return(ot===r.R16F||ot===r.R32F||ot===r.RG16F||ot===r.RG32F||ot===r.RGBA16F||ot===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(I,w){let Y;return I?w===null||w===Ni||w===gs?Y=r.DEPTH24_STENCIL8:w===Pn?Y=r.DEPTH32F_STENCIL8:w===Js&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===gs?Y=r.DEPTH_COMPONENT24:w===Pn?Y=r.DEPTH_COMPONENT32F:w===Js&&(Y=r.DEPTH_COMPONENT16),Y}function C(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=I.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&h.delete(w)}function T(I){let w=I.target;w.removeEventListener("dispose",T),_(w)}function A(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Y=I.source,st=d.get(Y);if(st){let ut=st[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(I),Object.keys(st).length===0&&d.delete(Y)}n.remove(I)}function b(I){let w=n.get(I);r.deleteTexture(w.__webglTexture);let Y=I.source,st=d.get(Y);delete st[w.__cacheKey],o.memory.textures--}function _(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let ut=0;ut<w.__webglFramebuffer[st].length;ut++)r.deleteFramebuffer(w.__webglFramebuffer[st][ut]);else r.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)r.deleteFramebuffer(w.__webglFramebuffer[st]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=I.textures;for(let st=0,ut=Y.length;st<ut;st++){let ot=n.get(Y[st]);ot.__webglTexture&&(r.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Y[st])}n.remove(I)}let R=0;function V(){R=0}function z(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function G(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function tt(I,w){let Y=n.get(I);if(I.isVideoTexture&&Mt(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(Y,I,w);return}}e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+w)}function q(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){at(Y,I,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+w)}function j(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){at(Y,I,w);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+w)}function K(I,w){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){mt(Y,I,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+w)}let vt={[Ui]:r.REPEAT,[Di]:r.CLAMP_TO_EDGE,[Xa]:r.MIRRORED_REPEAT},_t={[dn]:r.NEAREST,[od]:r.NEAREST_MIPMAP_NEAREST,[yr]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[ta]:r.LINEAR_MIPMAP_NEAREST,[Yn]:r.LINEAR_MIPMAP_LINEAR},Ct={[hd]:r.NEVER,[gd]:r.ALWAYS,[ud]:r.LESS,[jh]:r.LEQUAL,[dd]:r.EQUAL,[md]:r.GEQUAL,[fd]:r.GREATER,[pd]:r.NOTEQUAL};function Gt(I,w){if(w.type===Pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===ta||w.magFilter===yr||w.magFilter===Yn||w.minFilter===xn||w.minFilter===ta||w.minFilter===yr||w.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,vt[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,vt[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,vt[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,_t[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==yr&&w.minFilter!==Yn||w.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ne(I,w){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));let st=w.source,ut=d.get(st);ut===void 0&&(ut={},d.set(st,ut));let ot=G(w);if(ot!==I.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[ot].usedTimes++;let zt=ut[I.__cacheKey];zt!==void 0&&(ut[I.__cacheKey].usedTimes--,zt.usedTimes===0&&b(w)),I.__cacheKey=ot,I.__webglTexture=ut[ot].texture}return Y}function at(I,w,Y){let st=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=r.TEXTURE_3D);let ut=ne(I,w),ot=w.source;e.bindTexture(st,I.__webglTexture,r.TEXTURE0+Y);let zt=n.get(ot);if(ot.version!==zt.__version||ut===!0){e.activeTexture(r.TEXTURE0+Y);let St=de.getPrimaries(de.workingColorSpace),It=w.colorSpace===di?null:de.getPrimaries(w.colorSpace),ie=w.colorSpace===di||St===It?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let dt=x(w.image,!1,i.maxTextureSize);dt=Xt(w,dt);let Ut=s.convert(w.format,w.colorSpace),Yt=s.convert(w.type),qt=v(w.internalFormat,Ut,Yt,w.colorSpace,w.isVideoTexture);Gt(st,w);let Pt,oe=w.mipmaps,Qt=w.isVideoTexture!==!0,ye=zt.__version===void 0||ut===!0,W=ot.dataReady,wt=C(w,dt);if(w.isDepthTexture)qt=y(w.format===xs,w.type),ye&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,qt,dt.width,dt.height):e.texImage2D(r.TEXTURE_2D,0,qt,dt.width,dt.height,0,Ut,Yt,null));else if(w.isDataTexture)if(oe.length>0){Qt&&ye&&e.texStorage2D(r.TEXTURE_2D,wt,qt,oe[0].width,oe[0].height);for(let nt=0,ct=oe.length;nt<ct;nt++)Pt=oe[nt],Qt?W&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Pt.width,Pt.height,Ut,Yt,Pt.data):e.texImage2D(r.TEXTURE_2D,nt,qt,Pt.width,Pt.height,0,Ut,Yt,Pt.data);w.generateMipmaps=!1}else Qt?(ye&&e.texStorage2D(r.TEXTURE_2D,wt,qt,dt.width,dt.height),W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt.width,dt.height,Ut,Yt,dt.data)):e.texImage2D(r.TEXTURE_2D,0,qt,dt.width,dt.height,0,Ut,Yt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qt&&ye&&e.texStorage3D(r.TEXTURE_2D_ARRAY,wt,qt,oe[0].width,oe[0].height,dt.depth);for(let nt=0,ct=oe.length;nt<ct;nt++)if(Pt=oe[nt],w.format!==An)if(Ut!==null)if(Qt){if(W)if(w.layerUpdates.size>0){let At=Ih(Pt.width,Pt.height,w.format,w.type);for(let bt of w.layerUpdates){let jt=Pt.data.subarray(bt*At/Pt.data.BYTES_PER_ELEMENT,(bt+1)*At/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,bt,Pt.width,Pt.height,1,Ut,jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Pt.width,Pt.height,dt.depth,Ut,Pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,qt,Pt.width,Pt.height,dt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?W&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Pt.width,Pt.height,dt.depth,Ut,Yt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,qt,Pt.width,Pt.height,dt.depth,0,Ut,Yt,Pt.data)}else{Qt&&ye&&e.texStorage2D(r.TEXTURE_2D,wt,qt,oe[0].width,oe[0].height);for(let nt=0,ct=oe.length;nt<ct;nt++)Pt=oe[nt],w.format!==An?Ut!==null?Qt?W&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,Pt.width,Pt.height,Ut,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?W&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Pt.width,Pt.height,Ut,Yt,Pt.data):e.texImage2D(r.TEXTURE_2D,nt,qt,Pt.width,Pt.height,0,Ut,Yt,Pt.data)}else if(w.isDataArrayTexture)if(Qt){if(ye&&e.texStorage3D(r.TEXTURE_2D_ARRAY,wt,qt,dt.width,dt.height,dt.depth),W)if(w.layerUpdates.size>0){let nt=Ih(dt.width,dt.height,w.format,w.type);for(let ct of w.layerUpdates){let At=dt.data.subarray(ct*nt/dt.data.BYTES_PER_ELEMENT,(ct+1)*nt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,dt.width,dt.height,1,Ut,Yt,At)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ut,Yt,dt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,qt,dt.width,dt.height,dt.depth,0,Ut,Yt,dt.data);else if(w.isData3DTexture)Qt?(ye&&e.texStorage3D(r.TEXTURE_3D,wt,qt,dt.width,dt.height,dt.depth),W&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ut,Yt,dt.data)):e.texImage3D(r.TEXTURE_3D,0,qt,dt.width,dt.height,dt.depth,0,Ut,Yt,dt.data);else if(w.isFramebufferTexture){if(ye)if(Qt)e.texStorage2D(r.TEXTURE_2D,wt,qt,dt.width,dt.height);else{let nt=dt.width,ct=dt.height;for(let At=0;At<wt;At++)e.texImage2D(r.TEXTURE_2D,At,qt,nt,ct,0,Ut,Yt,null),nt>>=1,ct>>=1}}else if(oe.length>0){if(Qt&&ye){let nt=Dt(oe[0]);e.texStorage2D(r.TEXTURE_2D,wt,qt,nt.width,nt.height)}for(let nt=0,ct=oe.length;nt<ct;nt++)Pt=oe[nt],Qt?W&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Ut,Yt,Pt):e.texImage2D(r.TEXTURE_2D,nt,qt,Ut,Yt,Pt);w.generateMipmaps=!1}else if(Qt){if(ye){let nt=Dt(dt);e.texStorage2D(r.TEXTURE_2D,wt,qt,nt.width,nt.height)}W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ut,Yt,dt)}else e.texImage2D(r.TEXTURE_2D,0,qt,Ut,Yt,dt);m(w)&&p(st),zt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function mt(I,w,Y){if(w.image.length!==6)return;let st=ne(I,w),ut=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+Y);let ot=n.get(ut);if(ut.version!==ot.__version||st===!0){e.activeTexture(r.TEXTURE0+Y);let zt=de.getPrimaries(de.workingColorSpace),St=w.colorSpace===di?null:de.getPrimaries(w.colorSpace),It=w.colorSpace===di||zt===St?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ie=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,Ut=[];for(let ct=0;ct<6;ct++)!ie&&!dt?Ut[ct]=x(w.image[ct],!0,i.maxCubemapSize):Ut[ct]=dt?w.image[ct].image:w.image[ct],Ut[ct]=Xt(w,Ut[ct]);let Yt=Ut[0],qt=s.convert(w.format,w.colorSpace),Pt=s.convert(w.type),oe=v(w.internalFormat,qt,Pt,w.colorSpace),Qt=w.isVideoTexture!==!0,ye=ot.__version===void 0||st===!0,W=ut.dataReady,wt=C(w,Yt);Gt(r.TEXTURE_CUBE_MAP,w);let nt;if(ie){Qt&&ye&&e.texStorage2D(r.TEXTURE_CUBE_MAP,wt,oe,Yt.width,Yt.height);for(let ct=0;ct<6;ct++){nt=Ut[ct].mipmaps;for(let At=0;At<nt.length;At++){let bt=nt[At];w.format!==An?qt!==null?Qt?W&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,bt.width,bt.height,qt,bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,oe,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,bt.width,bt.height,qt,Pt,bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,oe,bt.width,bt.height,0,qt,Pt,bt.data)}}}else{if(nt=w.mipmaps,Qt&&ye){nt.length>0&&wt++;let ct=Dt(Ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,wt,oe,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(dt){Qt?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ut[ct].width,Ut[ct].height,qt,Pt,Ut[ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,oe,Ut[ct].width,Ut[ct].height,0,qt,Pt,Ut[ct].data);for(let At=0;At<nt.length;At++){let jt=nt[At].image[ct].image;Qt?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,jt.width,jt.height,qt,Pt,jt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,oe,jt.width,jt.height,0,qt,Pt,jt.data)}}else{Qt?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,qt,Pt,Ut[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,oe,qt,Pt,Ut[ct]);for(let At=0;At<nt.length;At++){let bt=nt[At];Qt?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,qt,Pt,bt.image[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,oe,qt,Pt,bt.image[ct])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),ot.__version=ut.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Nt(I,w,Y,st,ut,ot){let zt=s.convert(Y.format,Y.colorSpace),St=s.convert(Y.type),It=v(Y.internalFormat,zt,St,Y.colorSpace),ie=n.get(w),dt=n.get(Y);if(dt.__renderTarget=w,!ie.__hasExternalTextures){let Ut=Math.max(1,w.width>>ot),Yt=Math.max(1,w.height>>ot);ut===r.TEXTURE_3D||ut===r.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,It,Ut,Yt,w.depth,0,zt,St,null):e.texImage2D(ut,ot,It,Ut,Yt,0,zt,St,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),Lt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,ut,dt.__webglTexture,0,pt(w)):(ut===r.TEXTURE_2D||ut>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,ut,dt.__webglTexture,ot),e.bindFramebuffer(r.FRAMEBUFFER,null)}function xt(I,w,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,ut=st&&st.isDepthTexture?st.type:null,ot=y(w.stencilBuffer,ut),zt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=pt(w);Lt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,ot,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,ot,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ot,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,zt,r.RENDERBUFFER,I)}else{let st=w.textures;for(let ut=0;ut<st.length;ut++){let ot=st[ut],zt=s.convert(ot.format,ot.colorSpace),St=s.convert(ot.type),It=v(ot.internalFormat,zt,St,ot.colorSpace),ie=pt(w);Y&&Lt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie,It,w.width,w.height):Lt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie,It,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,It,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Wt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(w.depthTexture);st.__renderTarget=w,(!st.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),tt(w.depthTexture,0);let ut=st.__webglTexture,ot=pt(w);if(w.depthTexture.format===hs)Lt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0);else if(w.depthTexture.format===xs)Lt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Kt(I){let w=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",ut)};st.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Wt(w.__webglFramebuffer,I)}else if(Y){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=r.createRenderbuffer(),xt(w.__webglDepthbuffer[st],I,!1);else{let ut=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),xt(w.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,ut)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function $t(I,w,Y){let st=n.get(I);w!==void 0&&Nt(st.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&Kt(I)}function he(I){let w=I.texture,Y=n.get(I),st=n.get(w);I.addEventListener("dispose",T);let ut=I.textures,ot=I.isWebGLCubeRenderTarget===!0,zt=ut.length>1;if(zt||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=w.version,o.memory.textures++),ot){Y.__webglFramebuffer=[];for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[St]=[];for(let It=0;It<w.mipmaps.length;It++)Y.__webglFramebuffer[St][It]=r.createFramebuffer()}else Y.__webglFramebuffer[St]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let St=0;St<w.mipmaps.length;St++)Y.__webglFramebuffer[St]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(zt)for(let St=0,It=ut.length;St<It;St++){let ie=n.get(ut[St]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&Lt(I)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let St=0;St<ut.length;St++){let It=ut[St];Y.__webglColorRenderbuffer[St]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[St]);let ie=s.convert(It.format,It.colorSpace),dt=s.convert(It.type),Ut=v(It.internalFormat,ie,dt,It.colorSpace,I.isXRRenderTarget===!0),Yt=pt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,Ut,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,Y.__webglColorRenderbuffer[St])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),xt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ot){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,w);for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)Nt(Y.__webglFramebuffer[St][It],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+St,It);else Nt(Y.__webglFramebuffer[St],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let St=0,It=ut.length;St<It;St++){let ie=ut[St],dt=n.get(ie);e.bindTexture(r.TEXTURE_2D,dt.__webglTexture),Gt(r.TEXTURE_2D,ie),Nt(Y.__webglFramebuffer,I,ie,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,0),m(ie)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let St=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(St=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(St,st.__webglTexture),Gt(St,w),w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)Nt(Y.__webglFramebuffer[It],I,w,r.COLOR_ATTACHMENT0,St,It);else Nt(Y.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,St,0);m(w)&&p(St),e.unbindTexture()}I.depthBuffer&&Kt(I)}function rt(I){let w=I.textures;for(let Y=0,st=w.length;Y<st;Y++){let ut=w[Y];if(m(ut)){let ot=M(I),zt=n.get(ut).__webglTexture;e.bindTexture(ot,zt),p(ot),e.unbindTexture()}}}let gt=[],U=[];function Bt(I){if(I.samples>0){if(Lt(I)===!1){let w=I.textures,Y=I.width,st=I.height,ut=r.COLOR_BUFFER_BIT,ot=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,zt=n.get(I),St=w.length>1;if(St)for(let It=0;It<w.length;It++)e.bindFramebuffer(r.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,zt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let It=0;It<w.length;It++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=r.STENCIL_BUFFER_BIT)),St){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);let ie=n.get(w[It]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ie,0)}r.blitFramebuffer(0,0,Y,st,0,0,Y,st,ut,r.NEAREST),l===!0&&(gt.length=0,U.length=0,gt.push(r.COLOR_ATTACHMENT0+It),I.depthBuffer&&I.resolveDepthBuffer===!1&&(gt.push(ot),U.push(ot),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),St)for(let It=0;It<w.length;It++){e.bindFramebuffer(r.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);let ie=n.get(w[It]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,zt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,ie,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function pt(I){return Math.min(i.maxSamples,I.samples)}function Lt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Mt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Xt(I,w){let Y=I.colorSpace,st=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==ws&&Y!==di&&(de.getTransfer(Y)===be?(st!==An||ut!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=K,this.rebindTextures=$t,this.setupRenderTarget=he,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Lt}function cg(r,t){function e(n,i=di){let s,o=de.getTransfer(i);if(n===Jn)return r.UNSIGNED_BYTE;if(n===cc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return r.BYTE;if(n===Wh)return r.SHORT;if(n===Js)return r.UNSIGNED_SHORT;if(n===lc)return r.INT;if(n===Ni)return r.UNSIGNED_INT;if(n===Pn)return r.FLOAT;if(n===ar)return r.HALF_FLOAT;if(n===qh)return r.ALPHA;if(n===Yh)return r.RGB;if(n===An)return r.RGBA;if(n===$h)return r.LUMINANCE;if(n===Zh)return r.LUMINANCE_ALPHA;if(n===hs)return r.DEPTH_COMPONENT;if(n===xs)return r.DEPTH_STENCIL;if(n===uc)return r.RED;if(n===dc)return r.RED_INTEGER;if(n===Jh)return r.RG;if(n===fc)return r.RG_INTEGER;if(n===pc)return r.RGBA_INTEGER;if(n===qr||n===Yr||n===$r||n===Zr)if(o===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===$a||n===Za)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===ja)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===Ka)return o===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qa)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===fl||n===pl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jr)return o===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===ml||n===gl||n===xl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Dl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Se=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new rn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:ug,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends yi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Ul,m=e.getContextAttributes(),p=null,M=null,v=[],y=[],C=new yt,E=null,T=new $e;T.viewport=new Ue;let A=new $e;A.viewport=new Ue;let b=[T,A],_=new Dl,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let mt=v[at];return mt===void 0&&(mt=new qs,v[at]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(at){let mt=v[at];return mt===void 0&&(mt=new qs,v[at]=mt),mt.getGripSpace()},this.getHand=function(at){let mt=v[at];return mt===void 0&&(mt=new qs,v[at]=mt),mt.getHandSpace()};function z(at){let mt=y.indexOf(at.inputSource);if(mt===-1)return;let Nt=v[mt];Nt!==void 0&&(Nt.update(at.inputSource,at.frame,c||o),Nt.dispatchEvent({type:at.type,data:at.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",tt);for(let at=0;at<v.length;at++){let mt=y[at];mt!==null&&(y[at]=null,v[at].disconnect(mt))}R=null,V=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){s=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(at){if(i=at,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Kn(f.framebufferWidth,f.framebufferHeight,{format:An,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Nt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?xs:hs,Nt=m.stencil?gs:Ni);let Wt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Kn(d.textureWidth,d.textureHeight,{format:An,type:Jn,depthTexture:new ho(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(at){for(let mt=0;mt<at.removed.length;mt++){let Nt=at.removed[mt],xt=y.indexOf(Nt);xt>=0&&(y[xt]=null,v[xt].disconnect(Nt))}for(let mt=0;mt<at.added.length;mt++){let Nt=at.added[mt],xt=y.indexOf(Nt);if(xt===-1){for(let Kt=0;Kt<v.length;Kt++)if(Kt>=y.length){y.push(Nt),xt=Kt;break}else if(y[Kt]===null){y[Kt]=Nt,xt=Kt;break}if(xt===-1)break}let Wt=v[xt];Wt&&Wt.connect(Nt)}}let q=new P,j=new P;function K(at,mt,Nt){q.setFromMatrixPosition(mt.matrixWorld),j.setFromMatrixPosition(Nt.matrixWorld);let xt=q.distanceTo(j),Wt=mt.projectionMatrix.elements,Kt=Nt.projectionMatrix.elements,$t=Wt[14]/(Wt[10]-1),he=Wt[14]/(Wt[10]+1),rt=(Wt[9]+1)/Wt[5],gt=(Wt[9]-1)/Wt[5],U=(Wt[8]-1)/Wt[0],Bt=(Kt[8]+1)/Kt[0],pt=$t*U,Lt=$t*Bt,Mt=xt/(-U+Bt),Xt=Mt*-U;if(mt.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Xt),at.translateZ(Mt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),Wt[10]===-1)at.projectionMatrix.copy(mt.projectionMatrix),at.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let Dt=$t+Mt,I=he+Mt,w=pt-Xt,Y=Lt+(xt-Xt),st=rt*he/I*Dt,ut=gt*he/I*Dt;at.projectionMatrix.makePerspective(w,Y,st,ut,Dt,I),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function vt(at,mt){mt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(mt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(i===null)return;let mt=at.near,Nt=at.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(Nt=x.depthFar)),_.near=A.near=T.near=mt,_.far=A.far=T.far=Nt,(R!==_.near||V!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,V=_.far),T.layers.mask=at.layers.mask|2,A.layers.mask=at.layers.mask|4,_.layers.mask=T.layers.mask|A.layers.mask;let xt=at.parent,Wt=_.cameras;vt(_,xt);for(let Kt=0;Kt<Wt.length;Kt++)vt(Wt[Kt],xt);Wt.length===2?K(_,T,A):_.projectionMatrix.copy(T.projectionMatrix),_t(at,_,xt)};function _t(at,mt,Nt){Nt===null?at.matrix.copy(mt.matrixWorld):(at.matrix.copy(Nt.matrixWorld),at.matrix.invert(),at.matrix.multiply(mt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(mt.projectionMatrix),at.projectionMatrixInverse.copy(mt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=vl*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(at){l=at,d!==null&&(d.fixedFoveation=at),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=at)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Ct=null;function Gt(at,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let Nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let xt=!1;Nt.length!==_.cameras.length&&(_.cameras.length=0,xt=!0);for(let Kt=0;Kt<Nt.length;Kt++){let $t=Nt[Kt],he=null;if(f!==null)he=f.getViewport($t);else{let gt=u.getViewSubImage(d,$t);he=gt.viewport,Kt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(M))}let rt=b[Kt];rt===void 0&&(rt=new $e,rt.layers.enable(Kt),rt.viewport=new Ue,b[Kt]=rt),rt.matrix.fromArray($t.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray($t.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(he.x,he.y,he.width,he.height),Kt===0&&(_.matrix.copy(rt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),xt===!0&&_.cameras.push(rt)}let Wt=i.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")){let Kt=u.getDepthInformation(Nt[0]);Kt&&Kt.isValid&&Kt.texture&&x.init(t,Kt,i.renderState)}}for(let Nt=0;Nt<v.length;Nt++){let xt=y[Nt],Wt=v[Nt];xt!==null&&Wt!==void 0&&Wt.update(xt,mt,c||o)}Ct&&Ct(at,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}let ne=new nu;ne.setAnimationLoop(Gt),this.setAnimationLoop=function(at){Ct=at},this.dispose=function(){}}},Ri=new Oe,fg=new ce;function pg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,Ri.copy(y),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Ri)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mg(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;n.uniformBlockBinding(M,y)}function c(M,v){let y=i[M.id];y===void 0&&(g(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(M,C);let E=t.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function h(M){let v=u();M.__bindingPointIndex=v;let y=r.createBuffer(),C=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,C,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=i[M.id],y=M.uniforms,C=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,T=y.length;E<T;E++){let A=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,_=A.length;b<_;b++){let R=A[b];if(f(R,E,b,C)===!0){let V=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],G=0;for(let tt=0;tt<z.length;tt++){let q=z[tt],j=x(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,V+G,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,y,C){let E=M.value,T=v+"_"+y;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let A=C[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return C[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(M){let v=M.uniforms,y=0,C=16;for(let T=0,A=v.length;T<A;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,R=b.length;_<R;_++){let V=b[_],z=Array.isArray(V.value)?V.value:[V.value];for(let G=0,tt=z.length;G<tt;G++){let q=z[G],j=x(q),K=y%C,vt=K%j.boundary,_t=K+vt;y+=vt,_t!==0&&C-_t<j.storage&&(y+=C-_t),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=j.storage}}}let E=y%C;return E>0&&(y+=C-E),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var uo=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=mi,this.toneMappingExposure=1;let y=this,C=!1,E=0,T=0,A=null,b=-1,_=null,R=new Ue,V=new Ue,z=null,G=new Vt(0),tt=0,q=e.width,j=e.height,K=1,vt=null,_t=null,Ct=new Ue(0,0,q,j),Gt=new Ue(0,0,q,j),ne=!1,at=new Ks,mt=!1,Nt=!1,xt=new ce,Wt=new ce,Kt=new P,$t=new Ue,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function gt(){return A===null?K:1}let U=n;function Bt(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let N="webgl2";if(U=Bt(N,S),U===null)throw Bt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let pt,Lt,Mt,Xt,Dt,I,w,Y,st,ut,ot,zt,St,It,ie,dt,Ut,Yt,qt,Pt,oe,Qt,ye,W;function wt(){pt=new Pm(U),pt.init(),Qt=new cg(U,pt),Lt=new Em(U,pt,t,Qt),Mt=new og(U,pt),Lt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Xt=new Um(U),Dt=new Y0,I=new lg(U,pt,Mt,Dt,Lt,Qt,Xt),w=new Am(y),Y=new Im(y),st=new Bd(U),ye=new Sm(U,st),ut=new Lm(U,st,Xt,ye),ot=new Fm(U,ut,st,Xt),qt=new Nm(U,Lt,I),dt=new Tm(Dt),zt=new q0(y,w,Y,pt,Lt,ye,dt),St=new pg(y,Dt),It=new Z0,ie=new eg(pt),Yt=new bm(y,w,Y,Mt,ot,f,l),Ut=new sg(y,ot,Lt),W=new mg(U,Xt,Lt,Mt),Pt=new wm(U,pt,Xt),oe=new Dm(U,pt,Xt),Xt.programs=zt.programs,y.capabilities=Lt,y.extensions=pt,y.properties=Dt,y.renderLists=It,y.shadowMap=Ut,y.state=Mt,y.info=Xt}wt();let nt=new Nl(y,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(q,j,!1))},this.getSize=function(S){return S.set(q,j)},this.setSize=function(S,N,B=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,j=N,e.width=Math.floor(S*K),e.height=Math.floor(N*K),B===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(q*K,j*K).floor()},this.setDrawingBufferSize=function(S,N,B){q=S,j=N,K=B,e.width=Math.floor(S*B),e.height=Math.floor(N*B),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,N,B,k){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,N,B,k),Mt.viewport(R.copy(Ct).multiplyScalar(K).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,N,B,k){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,N,B,k),Mt.scissor(V.copy(Gt).multiplyScalar(K).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){Mt.setScissorTest(ne=S)},this.setOpaqueSort=function(S){vt=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(S=!0,N=!0,B=!0){let k=0;if(S){let F=!1;if(A!==null){let Q=A.texture.format;F=Q===pc||Q===fc||Q===dc}if(F){let Q=A.texture.type,ht=Q===Jn||Q===Ni||Q===Js||Q===gs||Q===cc||Q===hc,lt=Yt.getClearColor(),ft=Yt.getClearAlpha(),Rt=lt.r,Ht=lt.g,kt=lt.b;ht?(g[0]=Rt,g[1]=Ht,g[2]=kt,g[3]=ft,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Rt,x[1]=Ht,x[2]=kt,x[3]=ft,U.clearBufferiv(U.COLOR,0,x))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT),B&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),It.dispose(),ie.dispose(),Dt.dispose(),w.dispose(),Y.dispose(),ot.dispose(),ye.dispose(),W.dispose(),zt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ds),nt.removeEventListener("sessionend",Us),kn.stop()};function ct(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=Xt.autoReset,N=Ut.enabled,B=Ut.autoUpdate,k=Ut.needsUpdate,F=Ut.type;wt(),Xt.autoReset=S,Ut.enabled=N,Ut.autoUpdate=B,Ut.needsUpdate=k,Ut.type=F}function bt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function jt(S){let N=S.target;N.removeEventListener("dispose",jt),Ee(N)}function Ee(S){ke(S),Dt.remove(S)}function ke(S){let N=Dt.get(S).programs;N!==void 0&&(N.forEach(function(B){zt.releaseProgram(B)}),S.isShaderMaterial&&zt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,B,k,F,Q){N===null&&(N=he);let ht=F.isMesh&&F.matrixWorld.determinant()<0,lt=J(S,N,B,k,F);Mt.setMaterial(k,ht);let ft=B.index,Rt=1;if(k.wireframe===!0){if(ft=ut.getWireframeAttribute(B),ft===void 0)return;Rt=2}let Ht=B.drawRange,kt=B.attributes.position,ae=Ht.start*Rt,le=(Ht.start+Ht.count)*Rt;Q!==null&&(ae=Math.max(ae,Q.start*Rt),le=Math.min(le,(Q.start+Q.count)*Rt)),ft!==null?(ae=Math.max(ae,0),le=Math.min(le,ft.count)):kt!=null&&(ae=Math.max(ae,0),le=Math.min(le,kt.count));let me=le-ae;if(me<0||me===1/0)return;ye.setup(F,k,lt,B,ft);let te,Zt=Pt;if(ft!==null&&(te=st.get(ft),Zt=oe,Zt.setIndex(te)),F.isMesh)k.wireframe===!0?(Mt.setLineWidth(k.wireframeLinewidth*gt()),Zt.setMode(U.LINES)):Zt.setMode(U.TRIANGLES);else if(F.isLine){let Tt=k.linewidth;Tt===void 0&&(Tt=1),Mt.setLineWidth(Tt*gt()),F.isLineSegments?Zt.setMode(U.LINES):F.isLineLoop?Zt.setMode(U.LINE_LOOP):Zt.setMode(U.LINE_STRIP)}else F.isPoints?Zt.setMode(U.POINTS):F.isSprite&&Zt.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Zt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Tt=F._multiDrawStarts,On=F._multiDrawCounts,ge=F._multiDrawCount,Sn=ft?st.get(ft).bytesPerElement:1,qi=Dt.get(k).currentProgram.getUniforms();for(let cn=0;cn<ge;cn++)qi.setValue(U,"_gl_DrawID",cn),Zt.render(Tt[cn]/Sn,On[cn])}else if(F.isInstancedMesh)Zt.renderInstances(ae,me,F.count);else if(B.isInstancedBufferGeometry){let Tt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,On=Math.min(B.instanceCount,Tt);Zt.renderInstances(ae,me,On)}else Zt.render(ae,me)};function fe(S,N,B){S.transparent===!0&&S.side===Ke&&S.forceSinglePass===!1?(S.side=je,S.needsUpdate=!0,it(S,N,B),S.side=gi,S.needsUpdate=!0,it(S,N,B),S.side=Ke):it(S,N,B)}this.compile=function(S,N,B=null){B===null&&(B=S),p=ie.get(B),p.init(N),v.push(p),B.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==B&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let k=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let Q=F.material;if(Q)if(Array.isArray(Q))for(let ht=0;ht<Q.length;ht++){let lt=Q[ht];fe(lt,B,F),k.add(lt)}else fe(Q,B,F),k.add(Q)}),v.pop(),p=null,k},this.compileAsync=function(S,N,B=null){let k=this.compile(S,N,B);return new Promise(F=>{function Q(){if(k.forEach(function(ht){Dt.get(ht).currentProgram.isReady()&&k.delete(ht)}),k.size===0){F(S);return}setTimeout(Q,10)}pt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let ln=null;function pn(S){ln&&ln(S)}function Ds(){kn.stop()}function Us(){kn.start()}let kn=new nu;kn.setAnimationLoop(pn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(S){ln=S,nt.setAnimationLoop(S),S===null?kn.stop():kn.start()},nt.addEventListener("sessionstart",Ds),nt.addEventListener("sessionend",Us),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,A),p=ie.get(S,v.length),p.init(N),v.push(p),Wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),at.setFromProjectionMatrix(Wt),Nt=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,Nt),m=It.get(S,M.length),m.init(),M.push(m),nt.enabled===!0&&nt.isPresenting===!0){let Q=y.xr.getDepthSensingMesh();Q!==null&&L(Q,N,-1/0,y.sortObjects)}L(S,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(vt,_t),rt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,rt&&Yt.addToRenderList(m,S),this.info.render.frame++,mt===!0&&dt.beginShadows();let B=p.state.shadowsArray;Ut.render(B,S,N),mt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let Q=N.cameras;if(F.length>0)for(let ht=0,lt=Q.length;ht<lt;ht++){let ft=Q[ht];O(k,F,S,ft)}rt&&Yt.render(S);for(let ht=0,lt=Q.length;ht<lt;ht++){let ft=Q[ht];D(m,S,ft,ft.viewport)}}else F.length>0&&O(k,F,S,N),rt&&Yt.render(S),D(m,S,N);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(y,S,N),ye.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],mt===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function L(S,N,B,k){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||at.intersectsSprite(S)){k&&$t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Wt);let ht=ot.update(S),lt=S.material;lt.visible&&m.push(S,ht,lt,B,$t.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||at.intersectsObject(S))){let ht=ot.update(S),lt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$t.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),$t.copy(ht.boundingSphere.center)),$t.applyMatrix4(S.matrixWorld).applyMatrix4(Wt)),Array.isArray(lt)){let ft=ht.groups;for(let Rt=0,Ht=ft.length;Rt<Ht;Rt++){let kt=ft[Rt],ae=lt[kt.materialIndex];ae&&ae.visible&&m.push(S,ht,ae,B,$t.z,kt)}}else lt.visible&&m.push(S,ht,lt,B,$t.z,null)}}let Q=S.children;for(let ht=0,lt=Q.length;ht<lt;ht++)L(Q[ht],N,B,k)}function D(S,N,B,k){let F=S.opaque,Q=S.transmissive,ht=S.transparent;p.setupLightsView(B),mt===!0&&dt.setGlobalState(y.clippingPlanes,B),k&&Mt.viewport(R.copy(k)),F.length>0&&H(F,N,B),Q.length>0&&H(Q,N,B),ht.length>0&&H(ht,N,B),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function O(S,N,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Kn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?ar:Jn,minFilter:Yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let Q=p.state.transmissionRenderTarget[k.id],ht=k.viewport||R;Q.setSize(ht.z,ht.w);let lt=y.getRenderTarget();y.setRenderTarget(Q),y.getClearColor(G),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),rt&&Yt.render(B);let ft=y.toneMapping;y.toneMapping=mi;let Rt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),mt===!0&&dt.setGlobalState(y.clippingPlanes,k),H(S,B,k),I.updateMultisampleRenderTarget(Q),I.updateRenderTargetMipmap(Q),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let kt=0,ae=N.length;kt<ae;kt++){let le=N[kt],me=le.object,te=le.geometry,Zt=le.material,Tt=le.group;if(Zt.side===Ke&&me.layers.test(k.layers)){let On=Zt.side;Zt.side=je,Zt.needsUpdate=!0,X(me,B,k,te,Zt,Tt),Zt.side=On,Zt.needsUpdate=!0,Ht=!0}}Ht===!0&&(I.updateMultisampleRenderTarget(Q),I.updateRenderTargetMipmap(Q))}y.setRenderTarget(lt),y.setClearColor(G,tt),Rt!==void 0&&(k.viewport=Rt),y.toneMapping=ft}function H(S,N,B){let k=N.isScene===!0?N.overrideMaterial:null;for(let F=0,Q=S.length;F<Q;F++){let ht=S[F],lt=ht.object,ft=ht.geometry,Rt=k===null?ht.material:k,Ht=ht.group;lt.layers.test(B.layers)&&X(lt,N,B,ft,Rt,Ht)}}function X(S,N,B,k,F,Q){S.onBeforeRender(y,N,B,k,F,Q),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(y,N,B,k,S,Q),F.transparent===!0&&F.side===Ke&&F.forceSinglePass===!1?(F.side=je,F.needsUpdate=!0,y.renderBufferDirect(B,N,k,F,S,Q),F.side=gi,F.needsUpdate=!0,y.renderBufferDirect(B,N,k,F,S,Q),F.side=Ke):y.renderBufferDirect(B,N,k,F,S,Q),S.onAfterRender(y,N,B,k,F,Q)}function it(S,N,B){N.isScene!==!0&&(N=he);let k=Dt.get(S),F=p.state.lights,Q=p.state.shadowsArray,ht=F.state.version,lt=zt.getParameters(S,F.state,Q,N,B),ft=zt.getProgramCacheKey(lt),Rt=k.programs;k.environment=S.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(S.isMeshStandardMaterial?Y:w).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",jt),Rt=new Map,k.programs=Rt);let Ht=Rt.get(ft);if(Ht!==void 0){if(k.currentProgram===Ht&&k.lightsStateVersion===ht)return Z(S,lt),Ht}else lt.uniforms=zt.getUniforms(S),S.onBeforeCompile(lt,y),Ht=zt.acquireProgram(lt,ft),Rt.set(ft,Ht),k.uniforms=lt.uniforms;let kt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(kt.clippingPlanes=dt.uniform),Z(S,lt),k.needsLights=Ft(S),k.lightsStateVersion=ht,k.needsLights&&(kt.ambientLightColor.value=F.state.ambient,kt.lightProbe.value=F.state.probe,kt.directionalLights.value=F.state.directional,kt.directionalLightShadows.value=F.state.directionalShadow,kt.spotLights.value=F.state.spot,kt.spotLightShadows.value=F.state.spotShadow,kt.rectAreaLights.value=F.state.rectArea,kt.ltc_1.value=F.state.rectAreaLTC1,kt.ltc_2.value=F.state.rectAreaLTC2,kt.pointLights.value=F.state.point,kt.pointLightShadows.value=F.state.pointShadow,kt.hemisphereLights.value=F.state.hemi,kt.directionalShadowMap.value=F.state.directionalShadowMap,kt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,kt.spotShadowMap.value=F.state.spotShadowMap,kt.spotLightMatrix.value=F.state.spotLightMatrix,kt.spotLightMap.value=F.state.spotLightMap,kt.pointShadowMap.value=F.state.pointShadowMap,kt.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Ht,k.uniformsList=null,Ht}function $(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ds.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Z(S,N){let B=Dt.get(S);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function J(S,N,B,k,F){N.isScene!==!0&&(N=he),I.resetTextureUnits();let Q=N.fog,ht=k.isMeshStandardMaterial?N.environment:null,lt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ws,ft=(k.isMeshStandardMaterial?Y:w).get(k.envMap||ht),Rt=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ht=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),kt=!!B.morphAttributes.position,ae=!!B.morphAttributes.normal,le=!!B.morphAttributes.color,me=mi;k.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(me=y.toneMapping);let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Zt=te!==void 0?te.length:0,Tt=Dt.get(k),On=p.state.lights;if(mt===!0&&(Nt===!0||S!==_)){let mn=S===_&&k.id===b;dt.setState(k,S,mn)}let ge=!1;k.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==On.state.version||Tt.outputColorSpace!==lt||F.isBatchedMesh&&Tt.batching===!1||!F.isBatchedMesh&&Tt.batching===!0||F.isBatchedMesh&&Tt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Tt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Tt.instancing===!1||!F.isInstancedMesh&&Tt.instancing===!0||F.isSkinnedMesh&&Tt.skinning===!1||!F.isSkinnedMesh&&Tt.skinning===!0||F.isInstancedMesh&&Tt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Tt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Tt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Tt.instancingMorph===!1&&F.morphTexture!==null||Tt.envMap!==ft||k.fog===!0&&Tt.fog!==Q||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==dt.numPlanes||Tt.numIntersection!==dt.numIntersection)||Tt.vertexAlphas!==Rt||Tt.vertexTangents!==Ht||Tt.morphTargets!==kt||Tt.morphNormals!==ae||Tt.morphColors!==le||Tt.toneMapping!==me||Tt.morphTargetsCount!==Zt)&&(ge=!0):(ge=!0,Tt.__version=k.version);let Sn=Tt.currentProgram;ge===!0&&(Sn=it(k,N,F));let qi=!1,cn=!1,Ns=!1,we=Sn.getUniforms(),Cn=Tt.uniforms;if(Mt.useProgram(Sn.program)&&(qi=!0,cn=!0,Ns=!0),k.id!==b&&(b=k.id,cn=!0),qi||_!==S){Mt.buffers.depth.getReversed()?(xt.copy(S.projectionMatrix),_d(xt),Md(xt),we.setValue(U,"projectionMatrix",xt)):we.setValue(U,"projectionMatrix",S.projectionMatrix),we.setValue(U,"viewMatrix",S.matrixWorldInverse);let si=we.map.cameraPosition;si!==void 0&&si.setValue(U,Kt.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&we.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,cn=!0,Ns=!0)}if(F.isSkinnedMesh){we.setOptional(U,F,"bindMatrix"),we.setOptional(U,F,"bindMatrixInverse");let mn=F.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),we.setValue(U,"boneTexture",mn.boneTexture,I))}F.isBatchedMesh&&(we.setOptional(U,F,"batchingTexture"),we.setValue(U,"batchingTexture",F._matricesTexture,I),we.setOptional(U,F,"batchingIdTexture"),we.setValue(U,"batchingIdTexture",F._indirectTexture,I),we.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",F._colorsTexture,I));let Fs=B.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&qt.update(F,B,Sn),(cn||Tt.receiveShadow!==F.receiveShadow)&&(Tt.receiveShadow=F.receiveShadow,we.setValue(U,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Cn.envMap.value=ft,Cn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(Cn.envMapIntensity.value=N.environmentIntensity),cn&&(we.setValue(U,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&et(Cn,Ns),Q&&k.fog===!0&&St.refreshFogUniforms(Cn,Q),St.refreshMaterialUniforms(Cn,k,K,j,p.state.transmissionRenderTarget[S.id]),ds.upload(U,$(Tt),Cn,I)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ds.upload(U,$(Tt),Cn,I),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&we.setValue(U,"center",F.center),we.setValue(U,"modelViewMatrix",F.modelViewMatrix),we.setValue(U,"normalMatrix",F.normalMatrix),we.setValue(U,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let mn=k.uniformsGroups;for(let si=0,ri=mn.length;si<ri;si++){let Pc=mn[si];W.update(Pc,Sn),W.bind(Pc,Sn)}}return Sn}function et(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Ft(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,N,B){Dt.get(S.texture).__webglTexture=N,Dt.get(S.depthTexture).__webglTexture=B;let k=Dt.get(S);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=B===void 0,k.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let B=Dt.get(S);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,B=0){A=S,E=N,T=B;let k=!0,F=null,Q=!1,ht=!1;if(S){let ft=Dt.get(S);if(ft.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(ft.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(ft.__hasExternalTextures)I.rebindTextures(S,Dt.get(S.texture).__webglTexture,Dt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(ft.__boundDepthTexture!==kt){if(kt!==null&&Dt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);let Ht=Dt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?F=Ht[N][B]:F=Ht[N],Q=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?F=Dt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ht)?F=Ht[B]:F=Ht,R.copy(S.viewport),V.copy(S.scissor),z=S.scissorTest}else R.copy(Ct).multiplyScalar(K).floor(),V.copy(Gt).multiplyScalar(K).floor(),z=ne;if(Mt.bindFramebuffer(U.FRAMEBUFFER,F)&&k&&Mt.drawBuffers(S,F),Mt.viewport(R),Mt.scissor(V),Mt.setScissorTest(z),Q){let ft=Dt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,B)}else if(ht){let ft=Dt.get(S.texture),Rt=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.__webglTexture,B||0,Rt)}b=-1},this.readRenderTargetPixels=function(S,N,B,k,F,Q,ht){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(lt=lt[ht]),lt){Mt.bindFramebuffer(U.FRAMEBUFFER,lt);try{let ft=S.texture,Rt=ft.format,Ht=ft.type;if(!Lt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-k&&B>=0&&B<=S.height-F&&U.readPixels(N,B,k,F,Qt.convert(Rt),Qt.convert(Ht),Q)}finally{let ft=A!==null?Dt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(S,N,B,k,F,Q,ht){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=Dt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(lt=lt[ht]),lt){let ft=S.texture,Rt=ft.format,Ht=ft.type;if(!Lt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-k&&B>=0&&B<=S.height-F){Mt.bindFramebuffer(U.FRAMEBUFFER,lt);let kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,Q.byteLength,U.STREAM_READ),U.readPixels(N,B,k,F,Qt.convert(Rt),Qt.convert(Ht),0);let ae=A!==null?Dt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,ae);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vd(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Q),U.deleteBuffer(kt),U.deleteSync(le),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,B=0){S.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let k=Math.pow(2,-B),F=Math.floor(S.image.width*k),Q=Math.floor(S.image.height*k),ht=N!==null?N.x:0,lt=N!==null?N.y:0;I.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,ht,lt,F,Q),Mt.unbindTexture()},this.copyTextureToTexture=function(S,N,B=null,k=null,F=0){S.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,B=null);let Q,ht,lt,ft,Rt,Ht,kt,ae,le,me=S.isCompressedTexture?S.mipmaps[F]:S.image;B!==null?(Q=B.max.x-B.min.x,ht=B.max.y-B.min.y,lt=B.isBox3?B.max.z-B.min.z:1,ft=B.min.x,Rt=B.min.y,Ht=B.isBox3?B.min.z:0):(Q=me.width,ht=me.height,lt=me.depth||1,ft=0,Rt=0,Ht=0),k!==null?(kt=k.x,ae=k.y,le=k.z):(kt=0,ae=0,le=0);let te=Qt.convert(N.format),Zt=Qt.convert(N.type),Tt;N.isData3DTexture?(I.setTexture3D(N,0),Tt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(I.setTexture2DArray(N,0),Tt=U.TEXTURE_2D_ARRAY):(I.setTexture2D(N,0),Tt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let On=U.getParameter(U.UNPACK_ROW_LENGTH),ge=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Sn=U.getParameter(U.UNPACK_SKIP_PIXELS),qi=U.getParameter(U.UNPACK_SKIP_ROWS),cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);let Ns=S.isDataArrayTexture||S.isData3DTexture,we=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Cn=Dt.get(S),Fs=Dt.get(N),mn=Dt.get(Cn.__renderTarget),si=Dt.get(Fs.__renderTarget);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,mn.__webglFramebuffer),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<lt;ri++)Ns&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(S).__webglTexture,F,Ht+ri),S.isDepthTexture?(we&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,F,le+ri),U.blitFramebuffer(ft,Rt,Q,ht,kt,ae,Q,ht,U.DEPTH_BUFFER_BIT,U.NEAREST)):we?U.copyTexSubImage3D(Tt,F,kt,ae,le+ri,ft,Rt,Q,ht):U.copyTexSubImage2D(Tt,F,kt,ae,le+ri,ft,Rt,Q,ht);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else we?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Tt,F,kt,ae,le,Q,ht,lt,te,Zt,me.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,F,kt,ae,le,Q,ht,lt,te,me.data):U.texSubImage3D(Tt,F,kt,ae,le,Q,ht,lt,te,Zt,me):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,kt,ae,Q,ht,te,Zt,me.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,kt,ae,me.width,me.height,te,me.data):U.texSubImage2D(U.TEXTURE_2D,F,kt,ae,Q,ht,te,Zt,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,On),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Sn),U.pixelStorei(U.UNPACK_SKIP_ROWS,qi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,cn),F===0&&N.generateMipmaps&&U.generateMipmap(Tt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,B=null,k=null,F=0){return S.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,k=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,B,k,F)},this.initRenderTarget=function(S){Dt.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),Mt.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,Mt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var vs=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oe,this.environmentIntensity=1,this.environmentRotation=new Oe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var js=class extends rn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=dn,h=dn,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new ce,Ph=new ce,Or=[],Lh=new jn,gg=new ce,Vs=new Jt,Gs=new vi,vn=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Lh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Gs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,as),Ph.multiplyMatrices(n,as),Vs.matrixWorld=Ph,Vs.raycast(t,Or);for(let o=0,a=Or.length;o<a;o++){let l=Or[o];l.instanceId=s,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(i*this.count),i,this.count,uc,Pn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fl=class extends Ln{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dh=new ce,zl=new no,Br=new vi,Hr=new P,po=class extends Be{constructor(t=new Ae,e=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=s,t.ray.intersectsSphere(Br)===!1)return;Dh.copy(i).invert(),zl.copy(t.ray).applyMatrix4(Dh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Hr.fromBufferAttribute(u,m),Uh(Hr,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Hr.fromBufferAttribute(u,g),Uh(Hr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Uh(r,t,e,n,i,s,o){let a=zl.distanceSqToPoint(r);if(a<e){let l=new P;zl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dn=class extends rn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new yt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],s=[],o=[],a=new P,l=new ce;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Ye(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends _n{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends Qs{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Vr=new P,Ia=new gc,Pa=new gc,La=new gc,Ol=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Vr.subVectors(i[0],i[1]).add(i[0]),c=Vr);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Vr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ia.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Pa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),La.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ia.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Pa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),La.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ia.calc(l),Pa.calc(l),La.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nh(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function xg(r,t){let e=1-r;return e*e*t}function yg(r,t){return 2*(1-r)*r*t}function vg(r,t){return r*r*t}function Ys(r,t,e,n){return xg(r,t)+yg(r,e)+vg(r,n)}function _g(r,t){let e=1-r;return e*e*e*t}function Mg(r,t){let e=1-r;return 3*e*e*r*t}function bg(r,t){return 3*(1-r)*r*r*t}function Sg(r,t){return r*r*r*t}function $s(r,t,e,n,i){return _g(r,t)+Mg(r,e)+bg(r,n)+Sg(r,i)}var mo=class extends _n{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set($s(t,i.x,s.x,o.x,a.x),$s(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends _n{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set($s(t,i.x,s.x,o.x,a.x),$s(t,i.y,s.y,o.y,a.y),$s(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends _n{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends _n{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends _n{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ys(t,i.x,s.x,o.x),Ys(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends _n{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ys(t,i.x,s.x,o.x),Ys(t,i.y,s.y,o.y),Ys(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Nh(a,l.x,c.x,h.x,u.x),Nh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Ol,CubicBezierCurve:mo,CubicBezierCurve3:Bl,EllipseCurve:Qs,LineCurve:go,LineCurve3:Hl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:Vl,SplineCurve:yo}),Wl=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Gl[i.type]().fromJSON(i))}return this}},tr=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new xo(this.currentPoint.clone(),new yt(t,e),new yt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new mo(this.currentPoint.clone(),new yt(t,e),new yt(n,i),new yt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Qs(t,e,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},er=class r extends Ae{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ye(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,d=new yt,f=new P,g=new P,x=new P,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){let v=n+M*h*i,y=Math.sin(v),C=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*C,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let T=l[3*E+0]*y,A=l[3*E+1],b=l[3*E+0]*C;c.push(T,A,b)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,C=y,E=y+t.length,T=y+t.length+1,A=y+1;s.push(C,E,A),s.push(T,A,E)}this.setIndex(s),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},vo=class r extends er{constructor(t=1,e=1,n=4,i=8){let s=new tr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},nr=class r extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new P,h=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class r extends Ae{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function M(){let y=new P,C=new P,E=0,T=(e-t)/n;for(let A=0;A<=s;A++){let b=[],_=A/s,R=_*(e-t)+t;for(let V=0;V<=i;V++){let z=V/i,G=z*l+a,tt=Math.sin(G),q=Math.cos(G);C.x=R*tt,C.y=-_*n+m,C.z=R*q,u.push(C.x,C.y,C.z),y.set(tt,T,q).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-_),b.push(g++)}x.push(b)}for(let A=0;A<i;A++)for(let b=0;b<s;b++){let _=x[b][A],R=x[b+1][A],V=x[b+1][A+1],z=x[b][A+1];(t>0||b!==0)&&(h.push(_,R,z),E+=3),(e>0||b!==s-1)&&(h.push(R,V,z),E+=3)}c.addGroup(p,E,0),p+=E}function v(y){let C=g,E=new yt,T=new P,A=0,b=y===!0?t:e,_=y===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let R=g;for(let V=0;V<=i;V++){let G=V/i*l+a,tt=Math.cos(G),q=Math.sin(G);T.x=b*q,T.y=m*_,T.z=b*tt,u.push(T.x,T.y,T.z),d.push(0,_,0),E.x=tt*.5+.5,E.y=q*.5*_+.5,f.push(E.x,E.y),g++}for(let V=0;V<i;V++){let z=C+V,G=R+V;y===!0?h.push(G,G+1,z):h.push(G+1,G,z),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qn=class r extends Mn{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class r extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(s.slice(),3)),this.setAttribute("uv",new _e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new P,y=new P,C=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],y),f(e[E+2],C),l(v,y,C,M)}function l(M,v,y,C){let E=C+1,T=[];for(let A=0;A<=E;A++){T[A]=[];let b=M.clone().lerp(y,A/E),_=v.clone().lerp(y,A/E),R=E-A;for(let V=0;V<=R;V++)V===0&&A===E?T[A][V]=b:T[A][V]=b.clone().lerp(_,V/R)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){let _=Math.floor(b/2);b%2===0?(d(T[A][_+1]),d(T[A+1][_]),d(T[A][_])):(d(T[A][_+1]),d(T[A+1][_+1]),d(T[A+1][_]))}}function c(M){let v=new P;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let M=new P;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let y=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(y,1-C)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],C=o[M+4],E=Math.max(v,y,C),T=Math.min(v,y,C);E>.9&&T<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let M=new P,v=new P,y=new P,C=new P,E=new yt,T=new yt,A=new yt;for(let b=0,_=0;b<s.length;b+=9,_+=6){M.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),E.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),C.copy(M).add(v).add(y).divideScalar(3);let R=m(C);x(E,_+0,M,R),x(T,_+2,v,R),x(A,_+4,y,R)}}function x(M,v,y,C){C<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Ms=class r extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Fi=class extends tr{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new tr().fromJSON(i))}return this}},wg={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=au(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=Cg(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<i;g+=e)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ir(s,o,e,a,l,f,0),o}};function au(r,t,e,n,i){let s,o;if(i===Bg(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Fh(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Fh(s,r[s],r[s+1],o);return o&&Uo(o,o.next)&&(rr(o),o=o.next),o}function zi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Uo(e,e.next)||Ie(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Ug(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?Tg(r,n,i,s):Eg(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),rr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Ag(zi(r),t,e),ir(r,t,e,n,i,s,2)):o===2&&Rg(r,t,e,n,i,s):ir(zi(r),t,e,n,i,s,1);break}}}function Eg(r){let t=r.prev,e=r,n=r.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&cs(i,a,s,l,o,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tg(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ie(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Xl(f,g,t,e,n),M=Xl(x,m,t,e,n),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&cs(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&cs(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&cs(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&cs(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ag(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Uo(i,s)&&lu(i,n,n.next,s)&&sr(i,s)&&sr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),rr(n),rr(n.next),n=r=s),n=n.next}while(n!==r);return zi(n)}function Rg(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zg(o,a)){let l=cu(o,a);o=zi(o,o.next),l=zi(l,l.next),ir(o,t,e,n,i,s,0),ir(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Cg(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=au(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Fg(c));for(i.sort(Ig),s=0;s<i.length;s++)e=Pg(i[s],e);return e}function Ig(r,t){return r.x-t.x}function Pg(r,t){let e=Lg(r,t);if(!e)return t;let n=cu(e,r);return zi(n,n.next),zi(e,e.next)}function Lg(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&cs(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),sr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Dg(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Dg(r,t){return Ie(r.prev,r,t.prev)<0&&Ie(t.next,r,r.next)<0}function Ug(r,t,e,n){let i=r;do i.z===0&&(i.z=Xl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Ng(i)}function Ng(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Xl(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Fg(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function cs(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function zg(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!kg(r,t)&&(sr(r,t)&&sr(t,r)&&Og(r,t)&&(Ie(r.prev,r,t.prev)||Ie(r,t.prev,t))||Uo(r,t)&&Ie(r.prev,r,r.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Uo(r,t){return r.x===t.x&&r.y===t.y}function lu(r,t,e,n){let i=Wr(Ie(r,t,e)),s=Wr(Ie(r,t,n)),o=Wr(Ie(e,n,r)),a=Wr(Ie(e,n,t));return!!(i!==s&&o!==a||i===0&&Gr(r,e,t)||s===0&&Gr(r,n,t)||o===0&&Gr(e,r,n)||a===0&&Gr(e,t,n))}function Gr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Wr(r){return r>0?1:r<0?-1:0}function kg(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&lu(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function sr(r,t){return Ie(r.prev,r,r.next)<0?Ie(r,t,r.next)>=0&&Ie(r,r.prev,t)>=0:Ie(r,t,r.prev)<0||Ie(r,r.next,t)<0}function Og(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function cu(r,t){let e=new ql(r.i,r.x,r.y),n=new ql(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Fh(r,t,e,n){let i=new ql(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function rr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ql(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bg(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Zs=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];zh(t),kh(n,t);let o=t.length;e.forEach(zh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,kh(n,e[l]);let a=wg.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function zh(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function kh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var bs=class r extends Ae{constructor(t=new Fi([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(i,3)),this.setAttribute("uv",new _e(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Hg,v,y=!1,C,E,T,A;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,C=p.computeFrenetFrames(h,!1),E=new P,T=new P,A=new P),d||(m=0,f=0,g=0,x=0);let b=a.extractPoints(c),_=b.shape,R=b.holes;if(!Zs.isClockWise(_)){_=_.reverse();for(let rt=0,gt=R.length;rt<gt;rt++){let U=R[rt];Zs.isClockWise(U)&&(R[rt]=U.reverse())}}let z=Zs.triangulateShape(_,R),G=_;for(let rt=0,gt=R.length;rt<gt;rt++){let U=R[rt];_=_.concat(U)}function tt(rt,gt,U){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(gt,U)}let q=_.length,j=z.length;function K(rt,gt,U){let Bt,pt,Lt,Mt=rt.x-gt.x,Xt=rt.y-gt.y,Dt=U.x-rt.x,I=U.y-rt.y,w=Mt*Mt+Xt*Xt,Y=Mt*I-Xt*Dt;if(Math.abs(Y)>Number.EPSILON){let st=Math.sqrt(w),ut=Math.sqrt(Dt*Dt+I*I),ot=gt.x-Xt/st,zt=gt.y+Mt/st,St=U.x-I/ut,It=U.y+Dt/ut,ie=((St-ot)*I-(It-zt)*Dt)/(Mt*I-Xt*Dt);Bt=ot+Mt*ie-rt.x,pt=zt+Xt*ie-rt.y;let dt=Bt*Bt+pt*pt;if(dt<=2)return new yt(Bt,pt);Lt=Math.sqrt(dt/2)}else{let st=!1;Mt>Number.EPSILON?Dt>Number.EPSILON&&(st=!0):Mt<-Number.EPSILON?Dt<-Number.EPSILON&&(st=!0):Math.sign(Xt)===Math.sign(I)&&(st=!0),st?(Bt=-Xt,pt=Mt,Lt=Math.sqrt(w)):(Bt=Mt,pt=Xt,Lt=Math.sqrt(w/2))}return new yt(Bt/Lt,pt/Lt)}let vt=[];for(let rt=0,gt=G.length,U=gt-1,Bt=rt+1;rt<gt;rt++,U++,Bt++)U===gt&&(U=0),Bt===gt&&(Bt=0),vt[rt]=K(G[rt],G[U],G[Bt]);let _t=[],Ct,Gt=vt.concat();for(let rt=0,gt=R.length;rt<gt;rt++){let U=R[rt];Ct=[];for(let Bt=0,pt=U.length,Lt=pt-1,Mt=Bt+1;Bt<pt;Bt++,Lt++,Mt++)Lt===pt&&(Lt=0),Mt===pt&&(Mt=0),Ct[Bt]=K(U[Bt],U[Lt],U[Mt]);_t.push(Ct),Gt=Gt.concat(Ct)}for(let rt=0;rt<m;rt++){let gt=rt/m,U=f*Math.cos(gt*Math.PI/2),Bt=g*Math.sin(gt*Math.PI/2)+x;for(let pt=0,Lt=G.length;pt<Lt;pt++){let Mt=tt(G[pt],vt[pt],Bt);xt(Mt.x,Mt.y,-U)}for(let pt=0,Lt=R.length;pt<Lt;pt++){let Mt=R[pt];Ct=_t[pt];for(let Xt=0,Dt=Mt.length;Xt<Dt;Xt++){let I=tt(Mt[Xt],Ct[Xt],Bt);xt(I.x,I.y,-U)}}}let ne=g+x;for(let rt=0;rt<q;rt++){let gt=d?tt(_[rt],Gt[rt],ne):_[rt];y?(T.copy(C.normals[0]).multiplyScalar(gt.x),E.copy(C.binormals[0]).multiplyScalar(gt.y),A.copy(v[0]).add(T).add(E),xt(A.x,A.y,A.z)):xt(gt.x,gt.y,0)}for(let rt=1;rt<=h;rt++)for(let gt=0;gt<q;gt++){let U=d?tt(_[gt],Gt[gt],ne):_[gt];y?(T.copy(C.normals[rt]).multiplyScalar(U.x),E.copy(C.binormals[rt]).multiplyScalar(U.y),A.copy(v[rt]).add(T).add(E),xt(A.x,A.y,A.z)):xt(U.x,U.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let gt=rt/m,U=f*Math.cos(gt*Math.PI/2),Bt=g*Math.sin(gt*Math.PI/2)+x;for(let pt=0,Lt=G.length;pt<Lt;pt++){let Mt=tt(G[pt],vt[pt],Bt);xt(Mt.x,Mt.y,u+U)}for(let pt=0,Lt=R.length;pt<Lt;pt++){let Mt=R[pt];Ct=_t[pt];for(let Xt=0,Dt=Mt.length;Xt<Dt;Xt++){let I=tt(Mt[Xt],Ct[Xt],Bt);y?xt(I.x,I.y+v[h-1].y,v[h-1].x+U):xt(I.x,I.y,u+U)}}}at(),mt();function at(){let rt=i.length/3;if(d){let gt=0,U=q*gt;for(let Bt=0;Bt<j;Bt++){let pt=z[Bt];Wt(pt[2]+U,pt[1]+U,pt[0]+U)}gt=h+m*2,U=q*gt;for(let Bt=0;Bt<j;Bt++){let pt=z[Bt];Wt(pt[0]+U,pt[1]+U,pt[2]+U)}}else{for(let gt=0;gt<j;gt++){let U=z[gt];Wt(U[2],U[1],U[0])}for(let gt=0;gt<j;gt++){let U=z[gt];Wt(U[0]+q*h,U[1]+q*h,U[2]+q*h)}}n.addGroup(rt,i.length/3-rt,0)}function mt(){let rt=i.length/3,gt=0;Nt(G,gt),gt+=G.length;for(let U=0,Bt=R.length;U<Bt;U++){let pt=R[U];Nt(pt,gt),gt+=pt.length}n.addGroup(rt,i.length/3-rt,1)}function Nt(rt,gt){let U=rt.length;for(;--U>=0;){let Bt=U,pt=U-1;pt<0&&(pt=rt.length-1);for(let Lt=0,Mt=h+m*2;Lt<Mt;Lt++){let Xt=q*Lt,Dt=q*(Lt+1),I=gt+Bt+Xt,w=gt+pt+Xt,Y=gt+pt+Dt,st=gt+Bt+Dt;Kt(I,w,Y,st)}}}function xt(rt,gt,U){l.push(rt),l.push(gt),l.push(U)}function Wt(rt,gt,U){$t(rt),$t(gt),$t(U);let Bt=i.length/3,pt=M.generateTopUV(n,i,Bt-3,Bt-2,Bt-1);he(pt[0]),he(pt[1]),he(pt[2])}function Kt(rt,gt,U,Bt){$t(rt),$t(gt),$t(Bt),$t(gt),$t(U),$t(Bt);let pt=i.length/3,Lt=M.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);he(Lt[0]),he(Lt[1]),he(Lt[3]),he(Lt[1]),he(Lt[2]),he(Lt[3])}function $t(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function he(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vg(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gl[i.type]().fromJSON(i)),new r(n,t.options)}},Hg={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new yt(s,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(d,1-g),new yt(x,1-p)]:[new yt(a,1-l),new yt(h,1-u),new yt(f,1-g),new yt(m,1-p)]}};function Vg(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mo=class r extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var bo=class r extends Ae{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new P,g=new yt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,v=M,y=M+n+1,C=M+n+2,E=M+1;a.push(v,y,E),a.push(y,C,E)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nn=class r extends Ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(i+E*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+E*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let v=h[p][M+1],y=h[p][M],C=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(v,y,E),(p!==n-1||l<Math.PI)&&f.push(y,C,E)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ki=class extends Ln{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var So=class extends Ln{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Me=class extends Ln{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Gg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fc:s=t,a=2*e-n;break;case zc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:o=t,l=2*n-e;break;case zc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+M*o[c+C]+v*o[l+C]+y*o[u+C];return s}},$l=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Zl=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Gg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=yl;var Oi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Kr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Rn{};Jl.prototype.ValueTypeName="color";var Kl=class extends Rn{};Kl.prototype.ValueTypeName="number";var jl=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(s,0,o,c-a,o,c,l);return s}},wo=class extends Rn{InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Kr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Rn{};Ql.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Wg=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Eo=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Da=new ce,Oh=new P,Bh=new P,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ic=class extends nc{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ao=class extends or{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xc="\\[\\]\\.:\\/",Xg=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",qg="[^"+xc.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",yc),$g=/(WCOD+)?/.source.replace("WCOD",qg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),Kg=new RegExp("^"+Yg+$g+Zg+Jg+"$"),jg=["material","materials","bones","map"],sc=class{constructor(t,e,n){let i=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);jg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=sc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);var ti=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,ei=r=>`<svg viewBox="0 0 24 24" fill="currentColor">${r}</svg>`,ni={fire:ei('<path d="M8.6 17.2V11c0-3.6 1.5-6.8 3.4-9.2 1.900 2.400 3.400 5.600 3.400 9.200v6.200z"/><path d="M8.600 18.800h6.800V21a1 1 0 0 1-1 1H9.600a1 1 0 0 1-1-1z"/>'),aim:ti('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),reload:ti('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20.300 2.600v4.600h-4.600"/><path d="M10 9h4l.6 6.500h-4z" fill="currentColor" stroke-width="1"/>'),crouch:ei('<circle cx="10" cy="5.200" r="2.500"/><path d="M8.300 8.700h4.200l1.400 3.200h4.600v2.200h-6l-.7-1.500-.5 2.700 4.400 1.200c.7.200 1.100.700 1.100 1.400V22h-2.500v-3.100l-5.200-.8L7 22H4.200l2.300-5.600z"/>'),stand:ei('<circle cx="12" cy="4" r="2.500"/><path d="M9.200 7.300h5.600l.6 7h-1.700L13.300 22h-2.600l-.4-7.700H8.600z"/>'),nade:ei('<path d="M12 9c3.500 0 6 2.700 6 6.300S15.500 22 12 22s-6-3.100-6-6.700S8.500 9 12 9z"/><path d="M10 5h4.500l4.300 3.300-1.300 1.800-4-2.700H10z"/><path d="M6.800 2.600a2.700 2.700 0 1 0 .01 0zm0 1.700a1 1 0 1 1-.01 0z" fill-rule="evenodd"/>'),pause:ei('<rect x="6" y="4.500" width="4.200" height="15" rx=".8"/><rect x="13.800" y="4.500" width="4.200" height="15" rx=".8"/>'),follow:ti('<path d="M5 13l7-7 7 7M5 20l7-7 7 7"/>'),hold:ti('<path d="M12 3l7.500 2.600v5.800c0 4.600-3 7.900-7.500 9.600-4.500-1.700-7.500-5-7.500-9.600V5.600z"/>'),move:ei('<path d="M5 2.500h2.200V22H5z"/><path d="M8.300 3.500h11.200L16.600 8l2.900 4.500H8.300z"/>'),revive:ei('<path d="M9.300 3h5.400v6.300H21v5.400h-6.300V21H9.300v-6.300H3V9.300h6.300z"/>'),msl:ei('<path d="M12 1.500c1.500 1.600 2.200 3.500 2.200 5.500v3.300l3.300 3v2.200l-3.300-1v3.300l2.300 2v2l-3.300-.8h-2.400l-3.300.8v-2l2.300-2v-3.300l-3.300 1v-2.200l3.300-3V7c0-2 .7-3.900 2.200-5.500z"/>'),flr:ti('<path d="M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5M5.300 5.300l3.200 3.200M15.500 15.500l3.200 3.200M18.700 5.300l-3.200 3.200M8.500 15.500l-3.200 3.200"/>'),gun:ei('<path d="M3 10.300h12V8.800h2.200v1.500H22v3.400h-4.800v1.500H15v-1.500H3z"/><path d="M3 5.500h8v2.200H3zM3 16.300h8v2.200H3z"/>'),cam:ti('<path d="M3 8h4l1.700-2.800h6.600L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.300"/>'),tgt:ti('<path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/><path d="M12 9l3 3-3 3-3-3z" fill="currentColor"/>'),level:ti('<path d="M2.500 12h5.500l2 3h4l2-3h5.500"/><path d="M12 5v3"/>'),back:ti('<path d="M15 4l-8 8 8 8"/>'),soldier:'<svg viewBox="0 0 14 30" fill="currentColor"><path d="M4 5.200C4 3 5.200 1.600 7 1.600S10 3 10 5.200zM5 5.800h4v1.600a2 2 0 0 1-4 0zM3.200 9.800h7.600l.9 5.800-1.700.3v2.800L10.500 29H7.900L7 20.500 6.100 29H3.500L4 18.700v-2.800l-1.700-.3z"/><path d="M1 14.300l11.600-3.200.4 1.400L1.400 15.700z"/></svg>',jet:'<svg viewBox="0 0 30 34" fill="currentColor"><path d="M15 1c1.200 2.300 1.700 5 1.800 8.500L28 19.500v3l-10.900-2.700-.3 6 4.200 3.700V32L15 30.500 9 32v-2.500l4.200-3.700-.3-6L2 22.500v-3L13.200 9.500C13.300 6 13.800 3.300 15 1z"/></svg>'};var fn=(r,t,e,n)=>{let i=document.createElement(r);return t&&(i.className=t),n&&(i.innerHTML=n),(e||document.body).appendChild(i),i},No=class{constructor(t,e){this.zone=fn("div","zone "+e,t),this.base=fn("div","stick-base",this.zone),this.knob=fn("div","stick-knob",this.base),this.x=0,this.y=0,this.id=null,this.r=60;let n=this.zone;n.addEventListener("pointerdown",s=>{if(this.id!==null)return;this.id=s.pointerId,n.setPointerCapture(s.pointerId);let o=n.getBoundingClientRect();this.cx=s.clientX,this.cy=s.clientY,this.base.style.left=s.clientX-o.left+"px",this.base.style.top=s.clientY-o.top+"px",this.base.classList.add("active"),this.move(s)}),n.addEventListener("pointermove",s=>{s.pointerId===this.id&&this.move(s)});let i=s=>{s.pointerId===this.id&&(this.id=null,this.x=this.y=0,this.knob.style.transform="",this.base.classList.remove("active"),this.base.style.left="",this.base.style.top="")};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}move(t){let e=t.clientX-this.cx,n=t.clientY-this.cy,i=Math.hypot(e,n);i>this.r&&(e*=this.r/i,n*=this.r/i),this.x=e/this.r,this.y=n/this.r;let s=1/(this.scale||1);this.knob.style.transform=`translate(${e*s}px, ${n*s}px)`}},Fo=class{constructor(t,e,n,i=null){this.e=fn("div","btn "+e,t,n),this.down=!1,this.pressed=!1,this.id=null,this.e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.id=o.pointerId,this.e.setPointerCapture(o.pointerId),this.down=!0,this.pressed=!0,this.e.classList.add("on"),this.sx=this.px=o.clientX,this.sy=this.py=o.clientY}),i&&this.e.addEventListener("pointermove",o=>{if(o.pointerId!==this.id)return;i.dx+=o.clientX-this.px,i.dy+=o.clientY-this.py,this.px=o.clientX,this.py=o.clientY;let a=o.clientX-this.sx,l=o.clientY-this.sy,c=Math.hypot(a,l)||1,h=Math.min(c,34)/c;this.e.style.transform=`translate(${a*h}px, ${l*h}px)`});let s=o=>{o.pointerId===this.id&&(this.down=!1,this.id=null,this.e.classList.remove("on"),i&&(this.e.style.transform=""))};for(let o of["pointerup","pointercancel","lostpointercapture"])this.e.addEventListener(o,s)}icon(t){if(this._i!==t){this._i=t;let e=this.e.querySelector("svg");e&&(e.outerHTML=ni[t])}}count(t){this._n!==t&&(this._n=t,this.em||(this.em=fn("em","",this.e)),this.em.textContent=t,this.e.classList.toggle("empty",t<=0))}},vc=class{constructor(t,e){this.e=fn("div","slider "+e,t),this.fill=fn("div","slider-fill",this.e),this.thumb=fn("div","slider-thumb",this.e),this.lab=fn("div","slider-label",this.e),this.value=.6,this.id=null;let n=s=>{let o=this.e.getBoundingClientRect();this.value=Math.min(1,Math.max(0,1-(s.clientY-o.top)/o.height)),this.draw()};this.e.addEventListener("pointerdown",s=>{s.stopPropagation(),this.id=s.pointerId,this.e.setPointerCapture(s.pointerId),n(s)}),this.e.addEventListener("pointermove",s=>{s.pointerId===this.id&&n(s)});let i=s=>{s.pointerId===this.id&&(this.id=null)};this.e.addEventListener("pointerup",i),this.e.addEventListener("pointercancel",i),this.draw()}draw(){let t=this.value*100;this.fill.style.height=t+"%",this.thumb.style.bottom=`calc(${t}% - 14px)`,this.e.classList.toggle("ab",this.value>.92),this.lab.textContent=this.value>.92?"AB":Math.round(this.value*100)+"%"}},zo=class{constructor(t){this.root=fn("div","controls",t),this.layouts={},this.keys=new Set,this.tilt={roll:0,pitch:0,ok:!1},this.calib=null,this.grav=null,this.look={dx:0,dy:0},this.mode="none",this.useTilt=!1;let e=this.layouts.jet=fn("div","layout jet",this.root);this.jStick=new No(e,"left"),this.throttle=new vc(e,"throttle"),this.items={jet:[{key:"stick",name:"Joystick",e:this.jStick.base,stick:this.jStick},{key:"throttle",name:"Throttle",e:this.throttle.e}],ground:[]};let n=(u,d,f,g)=>{let x=new Fo(e,d,ni[f]);return this.items.jet.push({key:u,name:g,e:x.e}),x};this.jb={gun:n("gun","gun big","gun","Cannon"),msl:n("msl","msl","msl","Missile"),flr:n("flr","flr","flr","Flares"),cam:n("cam","cam sq","cam","Camera"),tgt:n("tgt","tgt sq","tgt","Next target"),pause:n("pause","pause sq","pause","Pause"),recal:n("recal","recal sq","level","Set level")};let i=this.layouts.ground=fn("div","layout ground",this.root);this.gStick=new No(i,"left");let s=this.lookPad=fn("div","zone right",i),o=null,a=0,l=0;s.addEventListener("pointerdown",u=>{o===null&&(o=u.pointerId,s.setPointerCapture(u.pointerId),a=u.clientX,l=u.clientY)}),s.addEventListener("pointermove",u=>{u.pointerId===o&&(this.look.dx+=u.clientX-a,this.look.dy+=u.clientY-l,a=u.clientX,l=u.clientY)});let c=u=>{u.pointerId===o&&(o=null)};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),this.items.ground.push({key:"stick",name:"Joystick",e:this.gStick.base,stick:this.gStick});let h=(u,d,f,g,x)=>{let m=new Fo(i,d,ni[f]||f,x);return this.items.ground.push({key:u,name:g,e:m.e}),m};this.gb={fire:h("fire","fire big","fire","Fire",this.look),fire2:h("fire2","fire2","fire","Left fire",this.look),ads:h("ads","ads","aim","Aim",this.look),reload:h("reload","reload","reload","Reload"),crouch:h("crouch","crouch","crouch","Crouch"),nade:h("nade","nade","nade","Grenade"),pause:h("pause","pause sq","pause","Pause"),oFollow:h("o1","order sq o1","follow","Follow me"),oHold:h("o2","order sq o2","hold","Hold here"),oMove:h("o3","order sq o3","move","Move there"),revive:h("revive","revive2","revive","Revive"),giveup:h("giveup","giveup word","Give up and respawn","Give up")},addEventListener("keydown",u=>this.keys.add(u.code)),addEventListener("keyup",u=>this.keys.delete(u.code)),addEventListener("mousemove",u=>{document.pointerLockElement&&(this.look.dx+=u.movementX,this.look.dy+=u.movementY)}),addEventListener("devicemotion",u=>{let d=u.accelerationIncludingGravity;!d||d.x===null||(this.grav=[d.x,d.y,d.z],this.tilt.ok=!0)}),this.setLayout("none")}applyLayout(t){for(let e in this.items)for(let n of this.items[e]){let i=(t[e]||{})[n.key],s=n.e.style;if(n.stick){let o=n.stick.zone.style;if(n.stick.r=60*(i?i.s:1),i)o.setProperty("--sx",i.x*100+"vw"),o.setProperty("--sy",i.y*100+"vh"),o.setProperty("--ss",i.s);else for(let a of["--sx","--sy","--ss"])o.removeProperty(a);n.stick.scale=i?i.s:1}else i?(s.left=i.x*100+"%",s.top=i.y*100+"%",s.right=s.bottom="auto",s.translate="-50% -50%",s.scale=i.s):s.left=s.top=s.right=s.bottom=s.translate=s.scale=""}}setLayout(t){this.mode=t;for(let e of[this.jb,this.gb])for(let n in e){let i=e[n];i.down=i.pressed=!1,i.id=null,i.e.classList.remove("on"),i.e.style.transform=""}this.look.dx=this.look.dy=0;for(let e in this.layouts)this.layouts[e].style.display=e===t?"block":"none";this.layouts.jet.classList.toggle("tiltmode",this.useTilt)}setTilt(t){this.useTilt=t,this.layouts.jet.classList.toggle("tiltmode",t),this.calibrate()}screenGravity(){if(!this.grav)return null;let[t,e,n]=this.grav,i=(screen.orientation&&screen.orientation.angle||window.orientation||0)*Math.PI/180,s=t*Math.cos(i)-e*Math.sin(i),o=t*Math.sin(i)+e*Math.cos(i);return[s,o,n]}calibrate(){this.pollAndroid();let t=this.screenGravity();this.calib=t?{roll:-Math.atan2(t[0],Math.hypot(t[1],t[2])),pitch:Math.atan2(t[1],t[2])}:null}pollAndroid(){if(window.Android&&Android.gravity){let t=Android.gravity().split(",").map(Number);t.length===3&&!t.some(isNaN)&&(this.grav=t,this.tilt.ok=!0)}}update(){if(this.useTilt){this.pollAndroid();let t=this.screenGravity();if(t){this.calib||this.calibrate();let e=-Math.atan2(t[0],Math.hypot(t[1],t[2]))-this.calib.roll,n=Math.atan2(t[1],t[2])-this.calib.pitch,i=s=>Math.abs(s)<.03?0:s-Math.sign(s)*.03;this.tilt.roll=Math.max(-1,Math.min(1,i(e)/.55)),this.tilt.pitch=Math.max(-1,Math.min(1,i(n)/.45))}}}key(t){return this.keys.has(t)}consumeLook(){let t={dx:this.look.dx,dy:this.look.dy};return this.look.dx=this.look.dy=0,t}endFrame(){for(let t of[this.jb,this.gb])for(let e in t)t[e].pressed=!1}};var ko=class{constructor(){this.ctx=null,this.vol=.8,this.tones={},this.lx=0,this.ly=0,this.lz=0,this.fx=0,this.fz=-1,this.ring=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=this.vol,this.ears=e.createBiquadFilter(),this.ears.type="lowpass",this.ears.frequency.value=2e4,this.ears.Q.value=.5;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=8,n.ratio.value=5,n.attack.value=.002,n.release.value=.2,this.dry=e.createGain(),this.dry.connect(this.ears),this.master.connect(this.dry),this.ears.connect(n),n.connect(e.destination);let i=e.sampleRate*2,s=e.createBuffer(1,i,e.sampleRate),o=s.getChannelData(0);for(let h=0;h<i;h++)o[h]=Math.random()*2-1;this.noise=s;let a=Math.floor(e.sampleRate*2.4),l=e.createBuffer(2,a,e.sampleRate);for(let h=0;h<2;h++){let u=l.getChannelData(h);for(let d=0;d<a;d++){let f=d/e.sampleRate,g=(Math.random()*2-1)*Math.pow(1-d/a,3.2)*.35;for(let[x,m]of[[.18+h*.03,.5],[.42-h*.04,.35],[.85+h*.05,.22]])f>x&&f<x+.06&&(g+=(Math.random()*2-1)*m*(1-(f-x)/.06));u[d]=g}}this.verb=e.createConvolver(),this.verb.buffer=l;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2800,this.verbIn=e.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(c),c.connect(this.verb),this.verb.connect(this.ears),this.tin=e.createOscillator(),this.tin.frequency.value=3900,this.tinG=e.createGain(),this.tinG.gain.value=0,this.tin.connect(this.tinG),this.tinG.connect(n),this.tin.start()}setVolume(t){this.vol=t,this.master&&(this.master.gain.value=t)}_noise(t=!1){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}get t(){return this.ctx.currentTime}setListener(t,e){this.lx=t.x,this.ly=t.y,this.lz=t.z;let n=Math.hypot(e.x,e.z)||1;this.fx=e.x/n,this.fz=e.z/n}where(t){let e=t.x-this.lx,n=t.y-this.ly,i=t.z-this.lz,s=Math.hypot(e,n,i),o=Math.hypot(e,i)||1,a=(e*-this.fz+i*this.fx)/o;return{dist:s,delay:s/343,pan:Math.max(-.85,Math.min(.85,a*.85))}}out(t,e,n,i){let s=this.ctx,o=s.createGain();o.gain.value=t;let a=o;if(e&&s.createStereoPanner){let l=s.createStereoPanner();l.pan.value=e,o.connect(l),a=l}if(a.connect(this.master),n>0){let l=s.createGain();l.gain.value=n,a.connect(l),l.connect(this.verbIn)}return o}nburst(t,e,{dur:n=.05,freq:i=1500,q:s=.7,type:o="bandpass",gain:a=1,attack:l=.001,decay:c=.08,sweepTo:h=0}){let u=this.ctx,d=this._noise(),f=u.createBiquadFilter(),g=u.createGain();f.type=o,f.frequency.setValueAtTime(i,e),f.Q.value=s,h&&f.frequency.exponentialRampToValueAtTime(h,e+n+c),g.gain.setValueAtTime(1e-4,e),g.gain.linearRampToValueAtTime(a,e+l),g.gain.setValueAtTime(a,e+l+n),g.gain.exponentialRampToValueAtTime(1e-4,e+l+n+c),d.connect(f),f.connect(g),g.connect(t),d.start(e,Math.random()*1.5),d.stop(e+l+n+c+.05)}osc(t,e,{f0:n=120,f1:i=50,dur:s=.12,gain:o=.6,type:a="sine"}){let l=this.ctx,c=l.createOscillator(),h=l.createGain();c.type=a,c.frequency.setValueAtTime(n,e),c.frequency.exponentialRampToValueAtTime(Math.max(i,1),e+s),h.gain.setValueAtTime(o,e),h.gain.exponentialRampToValueAtTime(1e-4,e+s),c.connect(h),h.connect(t),c.start(e),c.stop(e+s+.05)}myRifle(){if(!this.ctx)return;let t=this.t,e=this.out(1,0,.55,t);this.nburst(e,t,{dur:.006,freq:3200,q:.5,gain:1,decay:.05}),this.nburst(e,t,{dur:.01,freq:900,q:.7,gain:.8,decay:.12,type:"lowpass",sweepTo:200}),this.osc(e,t,{f0:160,f1:45,dur:.11,gain:.9}),this.nburst(e,t+.012,{dur:.004,freq:6500,q:3,gain:.18,decay:.02})}gunshot(t,e=1){if(!this.ctx)return;let n=this.where(t),i=this.t+n.delay,s=Math.max(0,1-n.dist/60),o=Math.min(1,n.dist/300),a=Math.min(1,9/(8+n.dist))*e,l=this.out(a,n.pan,.35+o*1.4,i),c=4200*(1-o*.85)+300;this.nburst(l,i,{dur:.008,freq:c,q:.5,gain:.6+s*.5,decay:.06+o*.25,type:o>.4?"lowpass":"bandpass"}),this.osc(l,i,{f0:130,f1:45,dur:.1+o*.2,gain:.5+o*.4}),n.dist>120&&this.nburst(l,i+.25+Math.random()*.3,{dur:.05,freq:500,q:.4,gain:.25,decay:.5,type:"lowpass"})}crack(t=0,e=1){if(!this.ctx)return;let n=this.t,i=this.out(Math.max(.25,1-e/3),t,.15,n);this.nburst(i,n,{dur:.003,freq:5500,q:.8,gain:1,decay:.025,type:"highpass"}),this.nburst(i,n+.004,{dur:.03,freq:2600,q:4,gain:.25,decay:.05,sweepTo:900})}cannon(t){if(!this.ctx)return;if(!t){let s=this.t,o=this.out(.7,0,.2,s);this.nburst(o,s,{dur:.02,freq:700,q:.6,gain:.9,decay:.04}),this.osc(o,s,{f0:90,f1:40,dur:.05,gain:.5});return}let e=this.where(t),n=this.t+e.delay,i=this.out(Math.min(.8,300/(200+e.dist)),e.pan,.6,n);this.nburst(i,n,{dur:.05,freq:380,q:.5,gain:.8,decay:.15,type:"lowpass"})}impact(t,e){if(!this.ctx)return;let n=this.where(t);if(n.dist>60)return;let i=this.t,s=this.out(Math.min(.6,4/(3+n.dist)),n.pan,.1,i);e==="wall"?this.nburst(s,i,{dur:.005,freq:2400,q:2,gain:.7,decay:.05}):e==="unit"?(this.osc(s,i,{f0:220,f1:70,dur:.06,gain:.7}),this.nburst(s,i,{dur:.01,freq:600,q:1,gain:.5,decay:.05,type:"lowpass"})):this.nburst(s,i,{dur:.01,freq:900,q:.7,gain:.5,decay:.12,type:"lowpass"})}explosion(t,e=1){if(!this.ctx)return;let n=this.where(t),i=this.t+n.delay,s=Math.min(1.2,30*e/(25+n.dist)),o=Math.min(1,n.dist/600),a=this.out(s,n.pan,.6+o*1.2,i);if(this.nburst(a,i,{dur:.02,freq:3e3*(1-o)+300,q:.5,gain:1-o*.6,decay:.15,type:"lowpass"}),this.nburst(a,i,{dur:.25*e,freq:1600*(1-o*.8)+120,q:.4,gain:1,decay:1.4+e*.6+o,type:"lowpass",sweepTo:90}),this.osc(a,i,{f0:70,f1:22,dur:.9+e*.4,gain:1}),n.dist<120)for(let l=0;l<7;l++)this.nburst(a,i+.25+Math.random()*1.2,{dur:.004,freq:1800+Math.random()*2500,q:2,gain:.15+Math.random()*.15,decay:.03});n.dist<25*e&&this.deafen(Math.min(1,(25*e-n.dist)/(18*e)),n.delay)}deafen(t,e=0){if(!this.ctx||t<=0)return;let n=this.t+e,i=this.ears.frequency,s=this.tinG.gain;i.cancelScheduledValues(n),i.setValueAtTime(Math.max(350,2e4*(1-t)**2+350),n),i.setTargetAtTime(2e4,n+.6+t*2.5,1.2),s.cancelScheduledValues(n),s.setValueAtTime(.06*t,n),s.setTargetAtTime(0,n+.5,1+t*1.5)}flyby(t,e){if(!this.ctx)return;let n=this.where(t),i=this.t,s=this.out(Math.min(.9,e),n.pan,.5,i);this.nburst(s,i,{dur:.6,freq:2200,q:.5,gain:1,attack:.35,decay:1.4,type:"bandpass",sweepTo:280})}engineOn(){if(!this.ctx||this.eng)return;let t=this.ctx,e=this._noise(!0),n=t.createBiquadFilter(),i=t.createGain();n.type="bandpass",n.Q.value=.7,n.frequency.value=500;let s=t.createOscillator();s.type="sawtooth",s.frequency.value=90;let o=t.createGain();o.gain.value=.05;let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=1200;let l=this._noise(!0),c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=160;let h=t.createGain();h.gain.value=0,e.connect(n),n.connect(i),s.connect(o),o.connect(a),a.connect(i),l.connect(c),c.connect(h),h.connect(i),i.gain.value=0,i.connect(this.master),e.start(),s.start(),l.start(),this.eng={n:e,f:n,g:i,o:s,lp:a,rum:l,rg:h}}engine(t,e,n){if(!this.eng)return;let i=this.ctx.currentTime,s=this.eng;s.g.gain.setTargetAtTime(.1+t*.2+(e?.16:0),i,.15),s.f.frequency.setTargetAtTime(300+t*900+(e?500:0)+n*.4,i,.2),s.o.frequency.setTargetAtTime(70+t*120,i,.2),s.rg.gain.setTargetAtTime(e?1.6:.4+t*.6,i,.3)}engineOff(){if(this.eng){try{this.eng.n.stop(),this.eng.o.stop(),this.eng.rum.stop()}catch{}this.eng.g.disconnect(),this.eng=null}}windOn(t=.05){if(!this.ctx||this.wind)return;let e=this.ctx,n=this._noise(!0),i=e.createBiquadFilter(),s=e.createGain(),o=e.createOscillator(),a=e.createGain();i.type="lowpass",i.frequency.value=420,s.gain.value=t,o.frequency.value=.13,a.gain.value=t*.6,o.connect(a),a.connect(s.gain),n.connect(i),i.connect(s),s.connect(this.master),n.start(),o.start(),this.wind={n,lfo:o,g:s}}windOff(){if(this.wind){try{this.wind.n.stop(),this.wind.lfo.stop()}catch{}this.wind.g.disconnect(),this.wind=null}}burst(t){if(!this.ctx)return;let e=this.t;this.nburst(this.out(t.gain||.4,t.pan||0,0,e),e,Object.assign({},t,{gain:1,decay:t.decay||.06}))}thump(t=60,e=.6,n=.25){if(!this.ctx)return;let i=this.t;this.osc(this.out(e,0,0,i),i,{f0:t*2,f1:t*.5,dur:n,gain:1})}launch(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.5,0,.5,t),t,{dur:.7,freq:2400,q:.3,type:"highpass",gain:1,attack:.03,decay:.8,sweepTo:700})}flare(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.3,0,.1,t),t,{dur:.04,freq:3200,q:1,gain:1,decay:.12})}hit(){this.beep(1900,.035,.11,"triangle")}radio(){if(!this.ctx)return;let t=this.t,e=this.out(.18,0,0,t);this.nburst(e,t,{dur:.05,freq:2200,q:1.5,gain:1,decay:.03}),this.osc(e,t+.06,{f0:1400,f1:1400,dur:.04,gain:.5,type:"square"})}hurt(){if(!this.ctx)return;let t=this.t,e=this.out(.7,0,0,t);this.osc(e,t,{f0:110,f1:40,dur:.18,gain:1}),this.nburst(e,t,{dur:.02,freq:400,q:.8,gain:.6,decay:.15,type:"lowpass"})}click(){this.beep(700,.025,.12,"square")}mag(t){if(!this.ctx)return;let e=this.t,n=this.out(.5,.15,.05,e);this.nburst(n,e,{dur:.01,freq:t?1300:2200,q:3,gain:1,decay:.05}),this.nburst(n,e+.05,{dur:.008,freq:t?900:3e3,q:4,gain:.7,decay:.04})}beep(t,e,n=.15,i="sine"){if(!this.ctx)return;let s=this.ctx,o=s.currentTime,a=s.createOscillator(),l=s.createGain();a.type=i,a.frequency.value=t,l.gain.setValueAtTime(n,o),l.gain.setValueAtTime(1e-4,o+e),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+e+.02)}tone(t,e){if(!this.ctx)return;let n=this.tones[t];if(e&&!n){let i=this.ctx,s=i.createOscillator(),o=i.createGain(),a=i.createOscillator(),l=i.createGain(),c={seek:[420,"triangle",.05,9],lock:[1050,"sine",.07,0],warn:[880,"square",.05,7]}[t];s.type=c[1],s.frequency.value=c[0],o.gain.value=c[2],c[3]&&(a.frequency.value=c[3],l.gain.value=c[2],a.connect(l),l.connect(o.gain),a.start()),s.connect(o),o.connect(this.master),s.start(),this.tones[t]={o:s,g:o,lfo:a,lfoOn:!!c[3]}}else if(!e&&n){try{n.o.stop(),n.lfoOn&&n.lfo.stop()}catch{}n.g.disconnect(),delete this.tones[t]}}silence(){for(let t in this.tones)this.tone(t,!1);this.engineOff(),this.windOff(),this.ctx&&(this.ears.frequency.cancelScheduledValues(this.t),this.ears.frequency.value=2e4,this.tinG.gain.cancelScheduledValues(this.t),this.tinG.gain.value=0)}};var Ot=(r,t,e,n)=>{let i=document.createElement(r);return t&&(i.className=t),n!==void 0&&(i.innerHTML=n),(e||document.body).appendChild(i),i},hu=r=>Math.round(r*100)+"%",Xe=(r,t)=>{r._v!==t&&(r._v=t,r.textContent=t)},uu={town:"town",farms:"farmland",ridge:"ridge",village:"desert village"},Qg={day:"daylight",sunset:"sunset",fog:"fog"},Oo=class{constructor(t,e){this.root=t,this.game=e,this.msg=Ot("div","msg",t),this.feed=Ot("div","feed",t),this.hit=Ot("div","hitmark",t,"<i></i><i></i><i></i><i></i>"),this.dmg=Ot("div","dmgdir",t),this.rotate=Ot("div","rotate",t,"Turn your phone<br>sideways"),this.msgT=0}clearMenus(){document.body.classList.remove("panel"),this.menu&&(this.menu.remove(),this.menu=null)}plate(t="",e=!1){return this.clearMenus(),document.body.classList.add("panel"),this.menu=Ot("div","menu"+(e?" dim":""),this.root),Ot("div","plate "+t,this.menu)}head(t,e,n){let i=Ot("div","head",t);n&&(Ot("i","",i,ni.back).onclick=n);let s=Ot("span","",i,e);return n&&(s.onclick=n),i}mainMenu(t){t=this.version=t||this.version;let e=this.game.settings,n=e.groundSetup,i=e.airSetup,s=this.plate();Ot("div","title",s,"Steel<br>Horizon");let o=(c,h,u)=>{Ot("div","mode",s,`<b>${c}</b><span>${h}</span>`).onclick=u};o("Ground battle",`${n.friends+1} against ${n.enemies}, ${uu[n.map]||uu.town}, ${Qg[n.time]}${n.type==="waves"?", endless waves":""}`,()=>this.setup("ground")),o("Air battle",`${i.wingmen+1} against ${i.enemies}${i.type==="waves"?", endless waves":""}`,()=>this.setup("air")),o("Free flight","Take off and go anywhere",()=>this.game.start("free"));let a=Ot("div","links",s),l=()=>this.mainMenu();Ot("div","link",a,"Settings").onclick=()=>this.settings(l),Ot("div","link",a,"Move buttons").onclick=()=>this.editPick(l),Ot("div","link",a,"How to play").onclick=()=>this.help(l),Ot("div","version",this.menu,t)}opt(t,e,n,i,s){let o=Ot("div","opt",t);Ot("label","",o,e);let a=Ot("div","seg",o);for(let[l,c]of n){let h=Ot("div",i()===l?"on":"",a,c);h.onclick=()=>{s(l),[...a.children].forEach(u=>u.className=""),h.className="on"}}}setup(t){let e=this.game,n=t+"Setup",i=e.settings[n]=Object.assign({},e.settings[n]),s=t==="ground",o=this.plate("wide");this.menu.classList.add(t),this.head(o,s?"Ground battle":"Air battle",()=>this.mainMenu());let a=Ot("div","opts",o),l=Ot("div","field",this.menu);Ot("div","cta start",this.menu,"Start battle").onclick=()=>e.start(t);let c=(g,x,m)=>{let p="",M=s?ni.soldier:ni.jet;for(let v=0;v<g;v++)p+=`<i class="${m&&v===g-1?"me":""}">${M}</i>`;for(let v=0;v<x;v++)p+=`<i class="res0">${M}</i>`;return p},h=(g,x,m,p)=>`<div class="army ${g}"><b>${x}<small>${p}${m?`, ${m} in reserve`:""}</small></b><div class="ranks">${c(x,Math.min(m,s?48-x:0),g==="us")}</div></div>`,u=()=>{let g=s?i.friends:i.wingmen,x=s&&i.type==="battle"?i.tickets:0;l.innerHTML=h("them",i.enemies,i.enemies*x,i.type==="waves"?"in the first waves":"enemies")+h("us",g+1,g*x,g?"with you":"just you")},d=(g,x,m)=>this.opt(a,g,m,()=>i[x],p=>{let M=x==="type";i[x]=p,e.saveSettings(),M&&f(),u()}),f=()=>{a.innerHTML="",s&&d("Where","map",[["town","Town"],["farms","Farmland"],["ridge","Ridge"],["village","Desert village"]]),d("Battle type","type",[["battle","One battle"],["waves","Endless waves"]]),s?(d("Your side","friends",[[0,"Alone"],[3,"3"],[7,"7"],[11,"11"],[15,"15"]]),d(i.type==="waves"?"Wave size":"Enemies","enemies",[[6,"6"],[12,"12"],[18,"18"],[24,"24"]]),i.type==="battle"&&d("Reserves","tickets",[[0,"None"],[1,"Some"],[3,"Many"]])):(d("Wingmen","wingmen",[[0,"None"],[1,"1"],[2,"2"],[4,"4"]]),d("Enemy jets","enemies",[[1,"1"],[2,"2"],[3,"3"],[5,"5"],[8,"8"]])),d("Enemy skill","skill",[["easy","Easy"],["normal","Normal"],["hard","Hard"]]),s&&d("Conditions","time",[["day","Day"],["sunset","Sunset"],["fog","Fog"]])};f(),u()}endScreen(t,e,n,i,s){let o=this.plate("",!0);Ot("div","res "+(t?"":"bad"),o,t?"Victory":"Defeat");for(let[l,c]of e)Ot("div","stat",o,`<span>${l}</span><b>${c}</b>`);let a=Ot("div","links",o);Ot("div","link",a,"Change setup").onclick=i,Ot("div","link",a,"Main menu").onclick=s,Ot("div","cta start",this.menu,"Play again").onclick=n}settings(t){let e=this.game.settings,n=this.plate("wide",!!this.game.mode),i=()=>this.game.saveSettings();this.head(n,"Settings",t);let s=Ot("div","opts",n),o=(l,c,h)=>this.opt(s,l,h,()=>e[c],u=>{e[c]=u,i()}),a=(l,c,h,u)=>{let d=Ot("div","opt",s);Ot("label","",d,l);let f=Ot("div","rng",d),g=Ot("input","",f);g.type="range",g.min=h,g.max=u,g.step=.05,g.value=e[c];let x=Ot("span","",f,hu(e[c]));g.oninput=()=>{e[c]=parseFloat(g.value),x.textContent=hu(e[c]),i()}};Ot("div","group",s,"Aiming"),a("Sensitivity","sensitivity",.5,1.6),a("Recoil","recoil",0,1.5),o("Aim button","holdAim",[[!1,"Tap to switch"],[!0,"Hold"]]),Ot("div","group",s,"Flying"),o("Steer with","control",[["joystick","Joystick"],["tilt","Tilting the phone"]]),o("Stick up","invert",[[!1,"Nose down"],[!0,"Nose up"]]),Ot("div","group",s,"Screen and sound"),a("Button visibility","btnOpacity",.3,1),o("Graphics","quality",[["low","Smoother"],["high","Better looking"]]),a("Volume","volume",0,1)}help(t){let e=this.plate("full");this.head(e,"How to play",t);let n=(i,s)=>`<p><i>${ni[i]}</i><span>${s}</span></p>`;Ot("div","help",e,`<h3>On the ground</h3>
      <p>Move with the left stick and push it all the way up to sprint. Drag anywhere on the right to look around. Keep walking into a low wall or a window to climb over it. Houses are open: go in, use the stairs, shoot from the windows.</p>
      ${n("fire","Shoot. Keep holding and drag down to fight the recoil. There is a second one on the left.")}${n("aim","Aim down the sight. Much more accurate than firing from the hip.")}${n("crouch","Crouch. Smaller target, steadier gun, and it hides you behind low walls.")}${n("reload","Reload.")}${n("nade","Throw a grenade.")}
      <h3>Your squad</h3>${n("follow","Follow you.")}${n("hold","Stay and defend where you are standing.")}${n("move","Go to the spot you are aiming at.")}${n("revive","Hold next to a wounded squadmate to patch him up. If you go down, one of them comes for you.")}
      <h3>In the air</h3>
      <p>The left stick (or tilting) steers. The slider on the right is the throttle, and past the yellow line is afterburner.</p>
      ${n("gun","Cannon. Put the circle a little ahead of the target.")}${n("msl","Missile. Keep a jet inside the dashed circle until the tone is steady, then fire.")}${n("flr","Flares. Drop them and turn hard when you get a missile warning.")}${n("tgt","Next target.")}${n("cam","Change the camera.")}${n("level","With tilt steering: makes the way you hold the phone now the new level.")}
      <p>To take off, go to full throttle and pull up gently at 160 knots. If you stall, push the nose down.</p>`)}pauseMenu(t,e){let n=this.plate("",!0),i=()=>this.pauseMenu(t,e);Ot("div","title",n,"Paused");let s=Ot("div","cmds",n);Ot("div","cta",s,"Resume").onclick=t,Ot("div","link",s,"Settings").onclick=()=>this.settings(i),Ot("div","link",s,"Move buttons").onclick=()=>this.edit(this.game.kind==="ground"?"ground":"jet",i),Ot("div","link",s,"Quit to main menu").onclick=e}editPick(t){let e=this.plate();this.head(e,"Move buttons",t);for(let[n,i,s]of[["ground","On the ground","Fire, aim, crouch, squad orders"],["jet","In the air","Cannon, missiles, flares, throttle"]])Ot("div","mode",e,`<b>${i}</b><span>${s}</span>`).onclick=()=>this.edit(n,()=>this.editPick(t))}edit(t,e){this.clearMenus(),document.body.classList.add("panel");let n=this.game.input,i=this.game.settings,s=this.menu=Ot("div","editor",this.root);n.setLayout(t),n.root.classList.add("editing");let o=n.items[t],a=Ot("div","edbar",s),l=Ot("div","nm",a,"Drag a button"),c=null,h=()=>i.layouts[t]=i.layouts[t]||{},u=m=>{if(!c)return;let p=c.e.getBoundingClientRect(),M=h()[c.key]=Object.assign({x:(p.x+p.width/2)/innerWidth,y:(p.y+p.height/2)/innerHeight,s:1},h()[c.key]);M.s=Math.min(1.8,Math.max(.6,+(M.s+m).toFixed(2))),n.applyLayout(i.layouts)};Ot("div","",a,"Smaller").onclick=()=>u(-.1),Ot("div","",a,"Bigger").onclick=()=>u(.1),Ot("div","",a,"Reset all").onclick=()=>{i.layouts[t]={},n.applyLayout(i.layouts)},Ot("div","ok",a,"Done").onclick=()=>{c&&c.e.classList.remove("sel"),n.root.classList.remove("editing"),n.setLayout("none"),this.game.saveSettings(),e()};let d=null,f=0,g=0;s.addEventListener("pointerdown",m=>{if(m.target!==s||d!==null)return;let p=null,M=1e9;for(let v of o){let y=v.e.getBoundingClientRect();if(!y.width)continue;let C=y.x+y.width/2,E=y.y+y.height/2,T=Math.abs(m.clientX-C)<y.width/2+10&&Math.abs(m.clientY-E)<y.height/2+10,A=Math.hypot(m.clientX-C,m.clientY-E);T&&A<M&&(M=A,p=v,f=C-m.clientX,g=E-m.clientY)}p&&(c&&c.e.classList.remove("sel"),c=p,c.e.classList.add("sel"),l.textContent=c.name,d=m.pointerId,s.setPointerCapture(d))}),s.addEventListener("pointermove",m=>{if(m.pointerId!==d)return;let p=c.e.getBoundingClientRect(),M=p.width/2,v=p.height/2,y=(E,T,A)=>Math.max(T,Math.min(A,E)),C=h()[c.key]=Object.assign({s:1},h()[c.key]);C.x=y(m.clientX+f,M,innerWidth-M)/innerWidth,C.y=y(m.clientY+g,v,innerHeight-v)/innerHeight,n.applyLayout(i.layouts)});let x=m=>{m.pointerId===d&&(d=null)};s.addEventListener("pointerup",x),s.addEventListener("pointercancel",x)}loading(t){t?this.load=Ot("div","loading",this.root,"Loading"):this.load&&(this.load.remove(),this.load=null)}message(t,e=2,n=""){this.msg.textContent=t,this.msg.className="msg show "+n,this.msgT=e}callout(t){let e=t.indexOf(":"),n=Ot("div","kf",this.feed,`<b>${t.slice(0,e)}</b> ${t.slice(e+1)}`);this.trim(n)}killfeed(t){this.trim(Ot("div","kf",this.feed,t))}trim(t){for(setTimeout(()=>t.remove(),4e3);this.feed.children.length>2;)this.feed.firstChild.remove()}hitmark(t){this.hit.className="hitmark show"+(t?" head":""),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hit.className="hitmark",120)}damageDir(t,e){let n=Math.atan2(t.x,t.z)-e;this.dmg.style.transform=`translate(-50%,-50%) rotate(${-n*180/Math.PI}deg)`,this.dmg.classList.add("show"),clearTimeout(this._dt),this._dt=setTimeout(()=>this.dmg.classList.remove("show"),700)}tick(t){this.msgT>0&&(this.msgT-=t,this.msgT<=0&&(this.msg.className="msg"))}makeRadar(t,e){let n=Ot("canvas","radar",t),i=280,s=i/2,o=s-4;n.width=n.height=i;let a=n.getContext("2d"),l=["#8cc8f5","#ff8068","#f6b91a"];return(c,h,u,d)=>{a.clearRect(0,0,i,i),a.save(),a.beginPath(),a.arc(s,s,o,0,7),a.clip(),a.fillStyle="rgba(16,22,25,0.55)",a.fillRect(0,0,i,i);let f=o/e;if(u){a.save(),a.translate(s,s),a.rotate(h),a.scale(f,f);let m=e*1.05,p=u.img;if(p){let M=p.width/u.size;a.globalAlpha=.8,a.drawImage(p,(d.x-m+u.size/2)*M,(d.z-m+u.size/2)*M,2*m*M,2*m*M,-m,-m,2*m,2*m),a.globalAlpha=1}a.fillStyle=p?"rgba(238,241,238,0.88)":"rgba(238,241,238,0.38)";for(let M of u.prints){let v=M.x0-d.x,y=M.z0-d.z;Math.abs(v)<e*1.2&&Math.abs(y)<e*1.2&&a.fillRect(v,y,M.x1-M.x0,M.z1-M.z0)}a.restore()}else{a.strokeStyle="rgba(185,255,206,0.3)",a.lineWidth=2;for(let m of[.33,.67])a.beginPath(),a.arc(s,s,o*m,0,7),a.stroke()}a.fillStyle="rgba(238,241,238,0.1)",a.beginPath(),a.moveTo(s,s),a.arc(s,s,o,-Math.PI/2-.62,-Math.PI/2+.62),a.fill();let g=Math.sin(h),x=Math.cos(h);for(let m of c){let p=(m.dx*x-m.dz*g)*f,M=(m.dx*g+m.dz*x)*f,v=Math.hypot(p,M),y=o-10;v>y&&(p*=y/v,M*=y/v),a.fillStyle=l[m.team],a.beginPath(),a.arc(s+p,s+M,m.team===2?6:8,0,7),a.fill()}a.fillStyle="#fff",a.beginPath(),a.moveTo(s,s-13),a.lineTo(s-9,s+10),a.lineTo(s,s+5),a.lineTo(s+9,s+10),a.fill(),a.restore(),a.strokeStyle="rgba(238,241,238,0.5)",a.lineWidth=3,a.beginPath(),a.arc(s,s,o,0,7),a.stroke()}}airHud(){let t=Ot("div","hud air",this.root),e='<s class="hz" style="top:0"></s>';for(let h=10;h<=80;h+=10)e+=`<s data-d="${h}" data-y="${-h}"></s><s class="neg" data-d="-${h}" data-y="${h}"></s>`;t.innerHTML=`<div class="ladder"><div data-k="lad">${e}</div></div><div class="seeker"></div>
      <div class="tape left"><b data-k="speed"></b><span>knots</span><span data-k="g"></span></div><div class="tape right"><b data-k="alt"></b><span>metres</span></div>
      <div class="hdg" data-k="hdg"></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div><div class="bandits" data-k="ban"></div><div class="kills" data-k="kills"></div>
      <div class="warnbox" data-k="warn"></div><div class="pipper" data-k="pip"></div><div class="fpm" data-k="fpm"><i></i></div>`;let n={};t.querySelectorAll("[data-k]").forEach(h=>n[h.dataset.k]=h);let i=this.makeRadar(t,6e3),s=[],o=this.game.input.jb,a=[...n.lad.querySelectorAll("[data-y]")],l=0,c=(h,u)=>{h.style.display=u.behind?"none":"",h.style.transform=`translate(${u.x}px,${u.y}px)`};return{set:h=>{Xe(n.speed,h.speed),Xe(n.alt,h.alt),Xe(n.hdg,String(h.hdg).padStart(3,"0")),Xe(n.g,h.g+" G"),o.gun.count(h.ammo),o.msl.count(h.msl),o.flr.count(h.flr),Xe(n.kills,h.kills?h.kills+(h.kills===1?" kill":" kills"):""),Xe(n.ban,h.wave?"Wave "+h.wave:h.left>0?h.left+(h.left===1?" bandit left":" bandits left"):""),n.hp.style.width=h.hp+"%",n.hpb.className="bar"+(h.hp<40?" low":"");let u=h.warn?"Missile":h.pullup?"Pull up":h.stall?"Stall":"";Xe(n.warn,u),n.warn.className="warnbox"+(u?" on":"")},ladder:(h,u,d)=>{if(Math.abs(d-l)>.05){l=d;for(let f of a)f.style.top=f.dataset.y*d+"px"}n.lad.style.transform=`rotate(${h}rad) translateY(${u*d}px)`},pipper:h=>c(n.pip,h),fpm:h=>c(n.fpm,h),targets:h=>{for(;s.length<h.length;)s.push(Ot("div","tbox",t,"<span></span>"));s.forEach((u,d)=>{let f=h[d];if(!f){u.style.display="none";return}u.style.display="";let g=f.x,x=f.y,m=innerWidth,p=innerHeight,M=f.behind||g<0||x<0||g>m||x>p;if(M){let v=g-m/2,y=x-p/2;f.behind&&(v=-v,y=-y);let C=Math.atan2(y,v);g=m/2+Math.cos(C)*p*.58,x=p/2+Math.sin(C)*p*.34,u.style.setProperty("--a",C+Math.PI/2+"rad")}u.className="tbox"+(M?" off":"")+(f.lock===2?" locked":f.lock===1?" seek":"")+(f.sel?" sel":"")+(f.dead?" dead":""),u.style.transform=`translate(${g}px,${x}px)`,Xe(u.firstChild,(f.dist/1e3).toFixed(1)+" km")})},radar:i,remove:()=>t.remove()}}groundHud(){let t=Ot("div","hud gnd",this.root),e="";for(let a=-360;a<=720;a+=15){let l=(a%360+360)%360,c={0:"N",90:"E",180:"S",270:"W"}[l];e+=`<span class="${c?"cdl":l%45?"tk":""}">${c||(l%45?"":l)}</span>`}t.innerHTML=`<div class="vignette" data-k="vig"></div><div class="suppfx" data-k="sup"></div>
      <div class="xhair" data-k="x"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="compass"><div class="cstrip" data-k="strip">${e}</div><div class="cmark"></div></div>
      <div class="force" data-k="force"><span class="u" data-k="us"></span><div><i data-k="ub"></i><i data-k="tb"></i></div><span class="t" data-k="them"></span></div>
      <div class="roster" data-k="ros"></div><div class="kills" data-k="kills"></div>
      <div class="vitals"><div class="row"><b data-k="ammo"></b><small data-k="res"></small></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div></div>
      <div class="relbar bar" data-k="rel"><i data-k="relf"></i></div>
      <div class="downbox" data-k="down"><b data-k="dt"></b><span data-k="ds"></span></div>`;let n={};t.querySelectorAll("[data-k]").forEach(a=>n[a.dataset.k]=a);let i=this.makeRadar(t,110),s=[],o=this.game.input.gb;return{set:a=>{n.x.style.setProperty("--s",Math.min(60,a.spread)+"px"),n.x.style.display=a.ads||a.dead||a.downed?"none":"",n.strip.style.transform=`translateX(${-(a.heading+360)*(40/15)}px)`,Xe(n.ammo,a.ammo),Xe(n.res,a.reserve),n.ammo.className=a.ammo<=6?"low":"",o.nade.count(a.nades),o.crouch.icon(a.crouch?"stand":"crouch"),o.ads.e.classList.toggle("cur",a.ads),n.hp.style.width=a.hp+"%",n.hpb.className="bar"+(a.hp<35?" low":""),n.force.className="force"+(a.battle?"":" wv"),a.battle?(Xe(n.us,a.battle.us),Xe(n.them,a.battle.them),n.ub.style.flex=a.battle.us,n.tb.style.flex=a.battle.them):(Xe(n.us,"Wave "+a.wave),Xe(n.them,a.enemies+" left")),Xe(n.kills,a.kills?a.kills+(a.kills===1?" kill":" kills"):"");let l=a.revProg>0?a.revProg:a.reload;n.rel.style.display=l>0?"":"none",l>0&&(n.relf.style.width=l*100+"%"),n.vig.style.opacity=a.dead?.85:a.downed?.75:Math.max(0,(60-a.hp)/60)*.8,n.sup.style.opacity=Math.min(.9,a.supp*1.1),n.down.style.display=a.downed?"":"none",a.downed&&(Xe(n.dt,"Wounded, "+a.bleed+" s"),Xe(n.ds,a.beingRevived?"You are being patched up":"Hold on, a squadmate is coming"));let c=a.roster.map(h=>`<div class="rm ${h.state}">${h.name}</div>`).join("");n.ros._h!==c&&(n.ros._h=c,n.ros.innerHTML=c)},radar:i,markers:a=>{for(;s.length<a.length;)s.push(Ot("div","cmk",t,"<span></span>"));s.forEach((l,c)=>{let h=a[c];if(!h||h.behind){l.style.display="none";return}l.style.display="",l.style.opacity=h.a,l.className="cmk"+(h.order?" ord":""),l.style.transform=`translate(${h.x}px,${h.y}px)`,Xe(l.firstChild,h.d+" m")})},remove:()=>t.remove()}}};var _i=class{constructor({size:t,segments:e,heightFn:n,colorFn:i}){this.size=t,this.seg=e,this.half=t/2,this.step=t/e;let s=e+1;this.h=new Float32Array(s*s);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=-this.half+d*this.step,g=-this.half+u*this.step;this.h[u*s+d]=n(f,g)}let o=new yn(t,t,e,e);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let u=0;u<a.count;u++){let d=Math.round((a.getX(u)+this.half)/this.step),f=Math.round((a.getZ(u)+this.half)/this.step);a.setY(u,this.h[f*s+d])}o.computeVertexNormals();let l=o.attributes.normal,c=new Float32Array(a.count*3),h=new Vt;for(let u=0;u<a.count;u++)i(h,a.getX(u),a.getY(u),a.getZ(u),l.getY(u)),c[u*3]=h.r,c[u*3+1]=h.g,c[u*3+2]=h.b;o.setAttribute("color",new ve(c,3)),this.mesh=new Jt(o,new Me({vertexColors:!0})),this.mesh.receiveShadow=!0}height(t,e){let n=this.seg+1,i=(t+this.half)/this.step,s=(e+this.half)/this.step;i<0&&(i=0),s<0&&(s=0),i>this.seg-1e-4&&(i=this.seg-1e-4),s>this.seg-1e-4&&(s=this.seg-1e-4);let o=Math.floor(i),a=Math.floor(s),l=i-o,c=s-a,h=this.h[a*n+o],u=this.h[a*n+o+1],d=this.h[(a+1)*n+o],f=this.h[(a+1)*n+o+1];return l+c<=1?h+(u-h)*l+(d-h)*c:f+(d-f)*(1-l)+(u-f)*(1-c)}segmentHit(t,e,n=4){let i=t.distanceTo(e),s=Math.max(2,Math.ceil(i/n)),o=t.y-this.height(t.x,t.z);for(let a=1;a<=s;a++){let l=a/s,c=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l,u=t.z+(e.z-t.z)*l,d=h-this.height(c,u);if(d<=0)return(a-1+o/(o-d+1e-6))/s;o=d}return-1}};function Bo(r,t,e){let n=new nn(1,32,16),i=new on({side:je,depthWrite:!1,fog:!1,uniforms:{top:{value:new Vt(r)},hor:{value:new Vt(t)},sun:{value:e.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sun; varying vec3 vDir;
      void main(){ float h = max(vDir.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55));
        if (vDir.y < 0.0) c = hor * 0.92;
        float s = max(dot(normalize(vDir), sun), 0.0);
        c += vec3(1.0,0.92,0.75) * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.18);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new Jt(n,i);return s.scale.setScalar(1e3),s.renderOrder=-1,s.frustumCulled=!1,s.onBeforeRender=(o,a,l)=>s.position.copy(l.position),s}function Ho(r,t,e=2.4,n=null){let i=new Eo(13624575,5918784,1.1);r.add(i);let s=new To(16773596,e);if(s.position.copy(t).multiplyScalar(400),r.add(s),r.add(s.target),n){s.castShadow=!0,s.shadow.mapSize.set(n.size,n.size);let o=s.shadow.camera;o.left=-n.range,o.right=n.range,o.top=n.range,o.bottom=-n.range,o.near=10,o.far=900,s.shadow.bias=-5e-4,s.shadow.normalBias=.04}return{hemi:i,sun:s}}function Vo(r,t,e,n=[.8,1.6]){let i=new Mn(.18,.28,2.2,5);i.translate(0,1.1,0);let s=new Qn(1.6,4.6,6);s.translate(0,4.2,0);let o=new Qn(1.25,3.2,6);o.translate(0,5.9,0);let a=new vn(i,new Me({color:5914672}),r),l=new vn(tx([s,o]),new Me({color:16777215}),r),c=new ce,h=new Pe,u=new P,d=new P,f=new Vt,g=0,x=[];for(let p=0;g<r&&p<r*20;p++){let M=t(e);if(!M)continue;let v=n[0]+e()*(n[1]-n[0]);d.set(M.x,M.y-.2,M.z),h.setFromAxisAngle(new P(0,1,0),e()*6.28),u.set(v,v*(.85+e()*.4),v),c.compose(d,h,u),a.setMatrixAt(g,c),l.setMatrixAt(g,c),f.setHSL(.27+e()*.08,.45+e()*.2,.2+e()*.1),l.setColorAt(g,f),x.push({x:M.x,z:M.z,r:.45*v}),g++}a.count=g,l.count=g,a.castShadow=l.castShadow=!0;let m=new Se;return m.add(a,l),{group:m,spots:x}}function tx(r){let t=r.map(a=>a.index?a.toNonIndexed():a),e=0;for(let a of t)e+=a.attributes.position.count;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=0;for(let a of t)a.attributes.normal||a.computeVertexNormals(),n.set(a.attributes.position.array,s*3),i.set(a.attributes.normal.array,s*3),s+=a.attributes.position.count;let o=new Ae;return o.setAttribute("position",new ve(n,3)),o.setAttribute("normal",new ve(i,3)),o}function Mi(r){let t=r.map(({geo:l,color:c})=>({g:l.index?l.toNonIndexed():l,c:new Vt(c)})),e=0;for(let l of t)e+=l.g.attributes.position.count;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),o=0;for(let{g:l,c}of t){l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position.count;n.set(l.attributes.position.array,o*3),i.set(l.attributes.normal.array,o*3);for(let u=0;u<h;u++)s[(o+u)*3]=c.r,s[(o+u)*3+1]=c.g,s[(o+u)*3+2]=c.b;o+=h}let a=new Ae;return a.setAttribute("position",new ve(n,3)),a.setAttribute("normal",new ve(i,3)),a.setAttribute("color",new ve(s,3)),a}function As(r=1){let t=new Uint8Array(512),e=new Uint8Array(256);for(let h=0;h<256;h++)e[h]=h;let n=r>>>0||1,i=()=>(n=n*1664525+1013904223>>>0)/4294967296;for(let h=255;h>0;h--){let u=Math.floor(i()*(h+1)),d=e[h];e[h]=e[u],e[u]=d}for(let h=0;h<512;h++)t[h]=e[h&255];let s=(h,u,d)=>{switch(h&7){case 0:return u+d;case 1:return-u+d;case 2:return u-d;case 3:return-u-d;case 4:return u;case 5:return-u;case 6:return d;default:return-d}},o=h=>h*h*h*(h*(h*6-15)+10);function a(h,u){let d=Math.floor(h)&255,f=Math.floor(u)&255,g=h-Math.floor(h),x=u-Math.floor(u),m=o(g),p=o(x),M=t[t[d]+f],v=t[t[d]+f+1],y=t[t[d+1]+f],C=t[t[d+1]+f+1],E=s(M,g,x)+m*(s(y,g-1,x)-s(M,g,x)),T=s(v,g,x-1)+m*(s(C,g-1,x-1)-s(v,g,x-1));return(E+p*(T-E))*.7071}function l(h,u,d=5,f=2,g=.5){let x=1,m=1,p=0,M=0;for(let v=0;v<d;v++)p+=x*a(h*m,u*m),M+=x,x*=g,m*=f;return p/M}function c(h,u,d=5){let f=1,g=1,x=0,m=0;for(let p=0;p<d;p++){let M=1-Math.abs(a(h*g,u*g));x+=f*M*M,m+=f,f*=.5,g*=2}return x/m}return{noise:a,fbm:l,ridged:c,rnd:i}}function Hi(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var De=(r,t)=>new yt(r,t);function du(r){r.scale(-1,1,1);for(let t in r.attributes){let e=r.attributes[t],n=e.itemSize,i=e.array;for(let s=0;s<e.count;s+=3)for(let o=0;o<n;o++){let a=(s+1)*n+o,l=(s+2)*n+o,c=i[a];i[a]=i[l],i[l]=c}}}function fu(r="player"){let t={player:{body:9214118,dark:6121587,accent:4148055,tail:3029574},enemy:{body:10127986,dark:7036235,accent:5917242,tail:9054754}}[r],e=new Se,n=[],i=[De(0,-7.6),De(.5,-7.6),De(.62,-7),De(.78,-5.5),De(.86,-2),De(.9,1.5),De(.84,3.4),De(.66,5),De(.42,6.3),De(.18,7.3),De(.02,7.9)],s=new er(i,14);s.rotateX(-Math.PI/2),s.scale(1,.92,1),n.push({geo:s,color:t.body});let o=new Le(.7,.45,6.5);o.translate(0,.62,.6),n.push({geo:o,color:t.body});let a=new Fi([De(0,2.6),De(0,-2.6),De(4.9,-.7),De(4.9,.55)]);for(let y of[1,-1]){let C=new bs(a,{depth:.16,bevelEnabled:!1});C.rotateX(Math.PI/2),C.translate(.55,.05,.9),y<0&&du(C),n.push({geo:C,color:t.body});let E=new Le(.12,.12,2);E.translate(y*5.5,0,1.3),n.push({geo:E,color:t.dark});let T=new bs(new Fi([De(0,1.3),De(0,-.9),De(2.4,.2),De(2.4,.9)]),{depth:.1,bevelEnabled:!1});T.rotateX(Math.PI/2),T.translate(.6,-.05,6.3),y<0&&du(T),n.push({geo:T,color:t.dark});let A=new Le(.55,.7,3.6);A.translate(y*.75,-.35,-1.2),n.push({geo:A,color:t.dark})}let l=new bs(new Fi([De(0,0),De(3.3,0),De(3.3+1,3.1),De(3.3+1-1.2,3.1)]),{depth:.14,bevelEnabled:!1});l.rotateY(-Math.PI/2),l.translate(.07,.7,4),n.push({geo:l,color:t.tail});let c=new Mn(.58,.5,.9,12,1,!0);c.rotateX(Math.PI/2),c.translate(0,0,7.9),n.push({geo:c,color:2763306});let h=new Jt(Mi(n),new ki({vertexColors:!0,roughness:.55,metalness:.35,side:Ke}));h.castShadow=!0,e.add(h);let u=new Jt(new nn(1,14,10),new ki({color:1780282,roughness:.08,metalness:.9}));u.scale.set(.5,.48,1.85),u.position.set(0,.62,-4),e.add(u);let d=new Mn(.09,.09,2.8,8);d.rotateX(Math.PI/2);let f=new ki({color:15263970,roughness:.5});e.userData.missiles=[];for(let y of[5.5,-5.5,3.3,-3.3,2,-2]){let C=new Jt(d,f);C.position.set(y,y===5.5||y===-5.5?0:-.35,1),e.add(C),e.userData.missiles.push(C)}let g=new Qn(.48,4,12,1,!0);g.rotateX(Math.PI/2),g.translate(0,0,9.9);let x=new Jt(g,new en({color:16751421,transparent:!0,opacity:.85,blending:xi,depthWrite:!1})),m=new Jt(g,new en({color:10470655,transparent:!0,opacity:.9,blending:xi,depthWrite:!1}));m.scale.set(.55,.55,.6),e.add(x,m),e.userData.flame=x,e.userData.core=m;let p=new nn(.12,6,4),M=new Jt(p,new en({color:16724016}));M.position.set(-5.5,0,.4);let v=new Jt(p,new en({color:3211104}));return v.position.set(5.5,0,.4),e.add(M,v),e}function pu(r,t,e,n){let i=r.userData.flame,s=r.userData.core,o=.9+Math.sin(n*60)*.06+Math.random()*.05,a=e?1.25*o:.15+t*.35;i.scale.set(e?1:.7,e?1:.7,a),i.visible=t>.05,i.material.opacity=e?.85:.35,s.scale.set(.55,.55,a*.6),i.position.z=7.9*(1-a),s.position.z=7.9*(1-a*.6)}function mu(){let r=new Se,t=new Jt(new Mn(.1,.1,2.9,8),new ki({color:15658730,roughness:.4}));t.rotation.x=Math.PI/2,r.add(t);let e=new Le(.6,.02,.3);for(let n=0;n<2;n++){let i=new Jt(e,t.material);i.position.z=1.2,i.rotation.z=n*Math.PI/2,r.add(i)}return r}var ex=new P(0,1,0);function Nn(r,t,e,n=6){let i=new P().subVectors(t,r),s=i.length(),o=new vo(e,Math.max(.01,s-e*2*.3),3,n),a=new Pe().setFromUnitVectors(ex,i.clone().normalize());return o.applyMatrix4(new ce().compose(r.clone().add(t).multiplyScalar(.5),a,new P(1,1,1))),o}var ue=(r,t,e,n,i,s,o=0)=>{let a=new Le(r,t,e);return o&&a.rotateX(o),a.translate(n,i,s),a},qe=(r,t,e)=>new P(r,t,e);function gu(r){let t=r==="blue"?{uni:5595199,uni2:4739642,vest:3884081,gear:3094056,helm:5002816,band:3108824}:{uni:10126946,uni2:8811599,vest:7167298,gear:5654835,helm:8022089,band:12595242},e=12094314,n=2827808,i=2500652,s=2959910,o=new Me({vertexColors:!0}),a=(T,A)=>{let b=new Jt(Mi(T),o);return b.castShadow=!0,A.add(b),b},l=new Se,c=new Se;c.position.y=.95,l.add(c),a([{geo:ue(.34,.2,.22,0,0,0),color:t.uni2},{geo:ue(.36,.05,.24,0,.08,0),color:t.gear}],c);let h=new Se;c.add(h),a([{geo:Nn(qe(0,.12,0),qe(0,.46,0),.17,8),color:t.uni},{geo:ue(.4,.34,.27,0,.32,0),color:t.vest},{geo:ue(.1,.12,.06,-.12,.25,-.15),color:t.gear},{geo:ue(.1,.12,.06,0,.25,-.15),color:t.gear},{geo:ue(.1,.12,.06,.12,.25,-.15),color:t.gear},{geo:ue(.3,.34,.14,0,.32,.19),color:t.gear},{geo:ue(.12,.05,.12,.2,.47,0),color:t.band}],h);let u=new Se;u.position.y=.6,h.add(u);let d=new nn(.15,10,7,0,Math.PI*2,0,Math.PI*.55);d.scale(1,.9,1.08),d.translate(0,.07,.01);let f=new nn(.11,8,6);f.scale(.92,1.12,1),f.translate(0,.02,-.01),a([{geo:Nn(qe(0,-.12,0),qe(0,-.02,0),.06),color:e},{geo:f,color:e},{geo:d,color:t.helm},{geo:ue(.24,.025,.26,0,.07,.01),color:t.helm},{geo:ue(.16,.035,.02,0,.11,-.15),color:1776928}],u);let g=new Se;g.position.set(0,.47,0),h.add(g);let x=qe(.19,0,.02),m=qe(.22,-.2,-.08),p=qe(.09,-.09,-.24),M=qe(-.19,0,.02),v=qe(-.17,-.17,-.28),y=qe(.05,-.06,-.5);a([{geo:Nn(x,m,.055),color:t.uni},{geo:Nn(m,p,.05),color:t.uni},{geo:Nn(M,v,.055),color:t.uni},{geo:Nn(v,y,.05),color:t.uni},{geo:new nn(.045,6,4).translate(p.x,p.y,p.z),color:s},{geo:new nn(.045,6,4).translate(y.x,y.y,y.z),color:s}],g);let C=new Se;C.position.set(.09,-.05,0),g.add(C),a([{geo:ue(.05,.08,.36,0,0,-.32),color:i},{geo:ue(.045,.055,.26,0,.005,-.6),color:3816758},{geo:ue(.02,.02,.2,0,.01,-.82),color:i},{geo:ue(.035,.12,.06,0,-.1,-.36,.25),color:i},{geo:ue(.03,.09,.04,0,-.07,-.2,-.3),color:i},{geo:ue(.04,.08,.2,0,-.02,-.06),color:3816758},{geo:ue(.035,.04,.08,0,.065,-.34),color:1381653}],C),l.userData.muzzle=new Be,l.userData.muzzle.position.set(0,.01,-.93),C.add(l.userData.muzzle);let E=[];for(let T of[1,-1]){let A=new Se;A.position.set(T*.1,-.02,0),c.add(A),a([{geo:Nn(qe(0,0,0),qe(0,-.44,0),.085),color:t.uni2},{geo:ue(.1,.12,.05,T*.07,-.22,0,0),color:t.gear}],A);let b=new Se;b.position.y=-.44,A.add(b),a([{geo:Nn(qe(0,0,0),qe(0,-.4,0),.07),color:t.uni2},{geo:ue(.11,.1,.06,0,-.02,-.07),color:t.gear},{geo:ue(.12,.1,.27,0,-.45,-.04),color:n}],b),E.push({leg:A,shin:b})}return l.userData.parts={hips:c,torso:h,head:u,aim:g,legs:E},l.userData.fall=Math.random()<.5?"back":Math.random()<.5?"left":"right",l}function Go(r,t,e,n,i,s=0,o=1,a=0){let l=r.userData.parts,c=Math.sin(t)*(.45+e*.35)*Math.min(1,e*1.5);if(l.legs[0].leg.rotation.x=c-n*1.15,l.legs[1].leg.rotation.x=-c-n*.35,l.legs[0].shin.rotation.x=Math.max(0,-Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+n*1.55,l.legs[1].shin.rotation.x=Math.max(0,Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+n*1.25,l.hips.position.y=.95-n*.36+Math.abs(Math.cos(t))*.035*e,l.hips.rotation.y=Math.sin(t)*.08*e,l.torso.rotation.x=-n*.28-e*.12,l.torso.rotation.y=-Math.sin(t)*.1*e,l.aim.rotation.x=i*o+(1-o)*-.55+n*.28+e*.12,l.head.rotation.x=i*.5+n*.2,s>0){let h=Math.min(1,s),u=h*h*(3-2*h),d=r.userData.fall;r.rotation.x=d==="back"?-u*1.5:-u*.2,r.rotation.z=d==="left"?u*1.45:d==="right"?-u*1.45:0,l.hips.position.y=.95-u*.8,l.aim.rotation.x=-u*.9,l.legs[0].shin.rotation.x=u*.6}else if(r.rotation.x=0,r.rotation.z=0,a>.01){let h=a;r.rotation.order="YXZ",r.rotation.x=-h*1.5,l.aim.rotation.x+=h*(1.28-l.aim.rotation.x+i),l.head.rotation.x+=h*1.05,l.torso.rotation.x+=h*.22,l.hips.position.y-=h*.05;let u=Math.sin(t*1.6)*.35*Math.min(1,e*6)*h;l.legs[0].leg.rotation.x=u*.4,l.legs[1].leg.rotation.x=-u*.4,l.legs[0].leg.rotation.z=h*.22,l.legs[1].leg.rotation.z=-h*.22}else l.legs[0].leg.rotation.z=l.legs[1].leg.rotation.z=0}function xu(){let r=new Se,t=new Me({vertexColors:!0,emissive:2763824}),e=(x,m=r)=>{let p=new Jt(Mi(x),t);return m.add(p),p},n=5790818,i=6975070,s=3422012;e([{geo:ue(.05,.07,.3,0,0,-.02),color:n},{geo:ue(.046,.05,.2,0,-.05,.02),color:n},{geo:ue(.028,.012,.42,0,.041,-.08),color:s},{geo:ue(.056,.06,.3,0,.002,-.31),color:i},{geo:ue(.06,.012,.28,0,-.03,-.31),color:s},{geo:ue(.022,.022,.2,0,.004,-.55),color:s},{geo:ue(.032,.032,.06,0,.004,-.66),color:s},{geo:ue(.032,.085,.045,0,-.1,.07,-.35),color:s},{geo:ue(.034,.025,.07,0,-.07,-0),color:s},{geo:ue(.03,.05,.16,0,-.01,.21),color:i},{geo:ue(.042,.09,.08,0,-.02,.3),color:i},{geo:ue(.012,.02,.05,.03,.02,.06),color:s}]);let o=new Se;o.position.set(0,-.06,-.09),r.add(o),e([{geo:ue(.03,.1,.06,0,-.04,0,.12),color:s},{geo:ue(.031,.04,.062,0,-.1,.012,.25),color:s}],o);let a=new Se;a.position.set(0,.075,-.04),r.add(a);let l=new Mn(.024,.024,.05,16,1,!0);l.rotateX(Math.PI/2);let c=new Jt(l,new Me({color:1842464,side:Ke}));a.add(c);let h=new Jt(new Le(.03,.022,.05),new Me({color:1842464}));h.position.y=-.028,a.add(h);let u=new Jt(new nr(.022,16),new en({color:8368383,transparent:!0,opacity:.08,depthWrite:!1}));u.position.z=-.02,a.add(u);let d=new Jt(new nr(.0016,10),new en({color:16722464,depthTest:!1}));d.position.z=-.024,d.renderOrder=5,a.add(d);let f=3814702,g=5595199;return e([{geo:Nn(qe(.09,-.16,.36),qe(.02,-.11,.1),.04),color:g},{geo:new nn(.036,8,6).scale(1,.9,1.3).translate(.005,-.095,.07),color:f},{geo:Nn(qe(-.13,-.2,.05),qe(-.02,-.05,-.3),.042),color:g},{geo:new nn(.038,8,6).scale(1.1,.9,1.4).translate(-.012,-.04,-.33),color:f}]),r.userData.muzzle=new Be,r.userData.muzzle.position.set(0,.004,-.7),r.add(r.userData.muzzle),r.userData.mag=o,r.userData.sight=a,r.userData.sightY=.075,r}function lr(r,t,e,n,i){let s=[],o=new Le(r,e,t);o.translate(0,e/2,0),s.push({geo:o,color:n});let a=new Le(r+.4,.25,t+.4);a.translate(0,e+.12,0),s.push({geo:a,color:i});let l=(f,g,x,m)=>{let p=new Le(x,.5,m);p.translate(f,e+.5,g),s.push({geo:p,color:n})};l(0,t/2,r,.2),l(0,-t/2,r,.2),l(r/2,0,.2,t),l(-r/2,0,.2,t);let c=2764339,h=Math.max(1,Math.round(e/3));for(let f=0;f<h;f++){let g=1.6+f*3;for(let x=-r/2+1.5;x<r/2-1;x+=2.6)for(let m of[1,-1]){let p=new Le(1,1.1,.06);p.translate(x,g,m*(t/2+.01)),s.push({geo:p,color:c})}for(let x=-t/2+1.5;x<t/2-1;x+=2.6)for(let m of[1,-1]){let p=new Le(.06,1.1,1);p.translate(m*(r/2+.01),g,x),s.push({geo:p,color:c})}}let u=new Le(1.2,2.1,.08);u.translate(0,1.05,t/2+.02),s.push({geo:u,color:3877406});let d=new Jt(Mi(s),new Me({vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}function nx(){let r=document.createElement("canvas");r.width=r.height=64;let t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Dn(r)}var Wo=class{constructor(t,e,n){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.rgb=new Float32Array(t*3),this.drag=new Float32Array(t),this.rise=new Float32Array(t);let i=new Ae;i.setAttribute("position",new ve(this.pos,3).setUsage(Lo)),i.setAttribute("color",new ve(this.col,4).setUsage(Lo)),i.setAttribute("size",new ve(this.size,1).setUsage(Lo));let s=new on({uniforms:{map:{value:n},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform sampler2D map; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }",transparent:!0,depthWrite:!1,blending:e?xi:pi});this.points=new po(i,s),this.points.frustumCulled=!1,i.setDrawRange(0,0)}emit(t,e,n,i,s,o,a=1,l=.5,c=0){let h=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[h*3]=t.x,this.pos[h*3+1]=t.y,this.pos[h*3+2]=t.z,this.vel[h*3]=e.x,this.vel[h*3+1]=e.y,this.vel[h*3+2]=e.z,this.life[h]=0,this.maxLife[h]=n,this.s0[h]=i,this.s1[h]=s,this.a0[h]=a,this.rgb[h*3]=o.r,this.rgb[h*3+1]=o.g,this.rgb[h*3+2]=o.b,this.drag[h]=l,this.rise[h]=c}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){this.copy(this.n-1,e),this.n--;continue}let i=Math.exp(-this.drag[e]*t);this.vel[e*3]*=i,this.vel[e*3+1]=this.vel[e*3+1]*i+this.rise[e]*t,this.vel[e*3+2]*=i,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let s=this.life[e]/this.maxLife[e];this.size[e]=this.s0[e]+(this.s1[e]-this.s0[e])*s,this.col[e*4]=this.rgb[e*3],this.col[e*4+1]=this.rgb[e*3+1],this.col[e*4+2]=this.rgb[e*3+2],this.col[e*4+3]=this.a0[e]*(1-s)*Math.min(1,s*12+.3),e++}let n=this.points.geometry;n.setDrawRange(0,this.n),n.attributes.position.needsUpdate=n.attributes.color.needsUpdate=n.attributes.size.needsUpdate=!0}copy(t,e){for(let n=0;n<3;n++)this.pos[e*3+n]=this.pos[t*3+n],this.vel[e*3+n]=this.vel[t*3+n],this.rgb[e*3+n]=this.rgb[t*3+n];this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.s0[e]=this.s0[t],this.s1[e]=this.s1[t],this.a0[e]=this.a0[t],this.drag[e]=this.drag[t],this.rise[e]=this.rise[t]}clear(){this.n=0,this.points.geometry.setDrawRange(0,0)}},Rs=class{constructor(t,e,n){this.max=t,this.list=[];let i=new Le(n,n,1);i.translate(0,0,.5),this.mesh=new vn(i,new en({color:e,transparent:!0,opacity:.95,blending:xi,depthWrite:!1,fog:!1}),t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new ce,this.q=new Pe,this.s=new P,this.z=new P(0,0,-1)}sync(t){let e=0;for(let n of t){if(!n.tracer||e>=this.max)continue;let i=n.vel.length();i<1||(this.q.setFromUnitVectors(this.z,this.s.copy(n.vel).divideScalar(i)),this.s.set(1,1,Math.min(n.len||30,i*.03)),this.m.compose(n.pos,this.q,this.s),this.mesh.setMatrixAt(e++,this.m))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},Cs=class{constructor(t){let e=nx();this.fire=new Wo(2500,!0,e),this.smoke=new Wo(3e3,!1,e),t.add(this.smoke.points,this.fire.points),this.tmp=new P,this.c=new Vt,this.shake=0,this.debMax=180,this.deb=[],this.debMesh=new vn(new Le(1,1,1),new Me({color:3814704}),this.debMax),this.debMesh.count=0,this.debMesh.frustumCulled=!1,t.add(this.debMesh),this.m4=new ce,this.q=new Pe,this.e=new Oe,this.sv=new P;let n=new bo(.82,1,40);n.rotateX(-Math.PI/2),this.rings=[];for(let c=0;c<6;c++){let h=new Jt(n,new en({color:16773853,transparent:!0,opacity:0,depthWrite:!1,side:Ke,fog:!1}));h.visible=!1,t.add(h),this.rings.push({m:h,t:1,max:1,size:1})}let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(15,12,10,0.95)"),o.addColorStop(.55,"rgba(25,20,16,0.7)"),o.addColorStop(1,"rgba(30,25,20,0)"),s.fillStyle=o,s.fillRect(0,0,64,64);let a=new Dn(i),l=new yn(1,1);l.rotateX(-Math.PI/2),this.scorch=[],this.scorchI=0;for(let c=0;c<24;c++){let h=new Jt(l,new en({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.visible=!1,t.add(h),this.scorch.push(h)}}setGround(t){this.groundFn=t}addShake(t,e,n){let i=t.distanceTo(n);this.shake=Math.min(1.5,this.shake+e*30/(10+i*i*.05))}setScale(t,e){let n=t/(2*Math.tan(e*Math.PI/360));this.fire.points.material.uniforms.scale.value=n,this.smoke.points.material.uniforms.scale.value=n}update(t){this.fire.update(t),this.smoke.update(t),this.shake*=Math.exp(-t*4);let e=0;for(let n=this.deb.length-1;n>=0;n--){let i=this.deb[n];if(i.life-=t,i.life<=0){this.deb.splice(n,1);continue}if(i.vel.y-=9.81*t,i.pos.addScaledVector(i.vel,t),i.rot.x+=i.spin.x*t,i.rot.y+=i.spin.y*t,this.groundFn){let s=this.groundFn(i.pos.x,i.pos.z)+i.s*.4;i.pos.y<s&&(i.pos.y=s,i.vel.y*=-.3,i.vel.x*=.5,i.vel.z*=.5,i.spin.multiplyScalar(.5))}}for(let n of this.deb){if(e>=this.debMax)break;this.e.set(n.rot.x,n.rot.y,0),this.q.setFromEuler(this.e),this.sv.setScalar(n.s*Math.min(1,n.life*2)),this.m4.compose(n.pos,this.q,this.sv),this.debMesh.setMatrixAt(e++,this.m4)}this.debMesh.count=e,this.debMesh.instanceMatrix.needsUpdate=!0;for(let n of this.rings){if(n.t>=n.max){n.m.visible=!1;continue}n.t+=t;let i=n.t/n.max;n.m.scale.setScalar(n.size*(.5+i*9)),n.m.material.opacity=.55*(1-i)*(1-i)}}clear(){this.fire.clear(),this.smoke.clear(),this.deb.length=0,this.debMesh.count=0}rand(t,e){return t.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}explosion(t,e=1,n=null,i={}){let s=this.tmp,o=this.c,a=i.ground;o.setRGB(1,.92,.75),this.fire.emit(t,s.set(0,0,0),.12,18*e,30*e,o,1,0);for(let l=0;l<30*e;l++)this.rand(s,46*e),a&&(s.y=Math.abs(s.y)*.8),n&&s.addScaledVector(n,.3),o.setHSL(.05+Math.random()*.07,1,.45+Math.random()*.25),this.fire.emit(t,s,.35+Math.random()*.5,3.5*e,11*e,o,1,3.2);for(let l=0;l<16*e;l++)this.rand(s,170*e),a&&(s.y=Math.abs(s.y)),o.setRGB(1,.78,.4),this.fire.emit(t,s,.45+Math.random()*.4,.9,.3,o,1,1.2,-9);for(let l=0;l<22*e;l++){this.rand(s,22*e),a&&(s.y=Math.abs(s.y)*.6+4*e),n&&s.addScaledVector(n,.15);let c=.12+Math.random()*.18;o.setRGB(c,c*.95,c*.9),this.smoke.emit(t,s,4+Math.random()*5,5*e,22*e,o,.8,.9,1.6)}if(a){for(let u=0;u<26*e;u++){let d=Math.random()*Math.PI*2,f=(20+Math.random()*18)*e;s.set(Math.cos(d)*f,1+Math.random()*2,Math.sin(d)*f),o.setRGB(.55,.5,.42),this.smoke.emit(t,s,2.5+Math.random()*2,2.5*e,10*e,o,.55,2.2,.3)}for(let u=0;u<14*e&&this.deb.length<this.debMax;u++)this.deb.push({pos:t.clone(),vel:this.rand(new P,26*e).setY((8+Math.random()*16)*e),rot:new P(Math.random()*6,Math.random()*6,0),spin:this.rand(new P,18),s:.12+Math.random()*.35*e,life:4+Math.random()*3});let l=this.rings.find(u=>u.t>=u.max)||this.rings[0];l.t=0,l.max=.45,l.size=e,l.m.position.set(t.x,t.y+.3,t.z),l.m.visible=!0;let c=this.scorch[this.scorchI++%this.scorch.length],h=this.groundFn?this.groundFn(t.x,t.z):t.y;c.position.set(t.x,h+.06,t.z),c.scale.setScalar(5*e+Math.random()*2),c.rotation.y=Math.random()*6,c.visible=!0}i.cam&&this.addShake(t,e,i.cam)}smallBlast(t,e=1){let n=this.tmp,i=this.c;for(let s=0;s<10;s++)this.rand(n,8*e),i.setHSL(.07,1,.55),this.fire.emit(t,n,.25,1.2*e,3*e,i,1,3);for(let s=0;s<12;s++)this.rand(n,5*e),n.y=Math.abs(n.y),i.setRGB(.35,.32,.28),this.smoke.emit(t,n,1.6,1.5*e,6*e,i,.7,1.5,.8)}trailSmoke(t,e,n=.5,i=.85){this.c.setRGB(i,i,i),this.smoke.emit(t,this.rand(this.tmp,1.5),2.2,e,e*3.5,this.c,n,.5,.5)}trailFire(t,e){this.c.setHSL(.08,1,.6),this.fire.emit(t,this.rand(this.tmp,3),.18,e,e*.4,this.c,1,1)}flareGlow(t){this.c.setRGB(1,.85,.6),this.fire.emit(t,this.rand(this.tmp,2),.12,6,2,this.c,1,1)}dust(t,e=1,n="dirt"){let i=this.tmp,s=n==="wall"?[.72,.68,.6]:[.5,.44,.34];for(let o=0;o<6;o++)this.rand(i,3*e),i.y=Math.abs(i.y)*1.8,this.c.setRGB(s[0],s[1],s[2]),this.smoke.emit(t,i,.7+Math.random()*.5,.2*e,1*e,this.c,.65,3,-2);for(let o=0;o<3;o++)this.rand(i,6*e),i.y=Math.abs(i.y)*2+2,this.c.setRGB(s[0]*.7,s[1]*.7,s[2]*.7),this.fire.points&&this.smoke.emit(t,i,.5,.08*e,.08*e,this.c,1,.5,-9.8)}spark(t){for(let e=0;e<4;e++)this.rand(this.tmp,8),this.c.setRGB(1,.8,.4),this.fire.emit(t,this.tmp,.15,.25,.1,this.c,1,2)}blood(t){for(let e=0;e<5;e++)this.rand(this.tmp,2.5),this.c.setRGB(.45,.04,.03),this.smoke.emit(t,this.tmp,.5,.15,.5,this.c,.9,3,-6)}muzzle(t,e=1,n=null,i=!0){this.c.setRGB(1,.78,.4),this.fire.emit(t,this.tmp.set(0,0,0),.045,.55*e,.9*e,this.c,1,0),n&&(this.c.setRGB(1,.6,.25),this.fire.emit(t,this.tmp.copy(n).multiplyScalar(6),.04,.35*e,.5*e,this.c,1,0)),i&&(this.c.setRGB(.6,.6,.6),this.smoke.emit(t,this.rand(this.tmp,.6).setY(.5),.8,.16*e,.6*e,this.c,.25,1.5,.4))}};var ii=9.81,ix=1.94384,xe={x:-1800,z:1200,len:2600,wid:45,h:40},Ne=(r,t,e)=>r<t?t:r>e?e:r,yu=(r,t,e)=>{let n=Ne((e-r)/(t-r),0,1);return n*n*(3-2*n)},ze=new P,Fn=new P,Vi=new P,an=new Pe,qo=new Pe,vu=new P(1,0,0),Xo=new P(0,1,0),sx=new P(0,0,1),cr=class{constructor(t,e,n,i=n?0:1){this.mode=t,this.isPlayer=n,this.team=i,this.mesh=fu(e),t.scene.add(this.mesh),this.pos=new P,this.vel=new P,this.q=new Pe,this.fwd=new P,this.up=new P,this.right=new P,this.inp={pitch:0,roll:0,yaw:0,throttle:.75},this.reset()}reset(){this.hp=100,this.alive=!0,this.dead=!1,this.deadT=0,this.grounded=!1,this.missiles=6,this.flares=30,this.ammo=510,this.gunT=0,this.flareT=0,this.g=1,this.stall=!1,this.spin=new P,this.mesh.visible=!0,this.mesh.userData.missiles.forEach(t=>t.visible=!0),this.lastHitBy=null,this.smokeT=0}place(t,e,n){this.pos.copy(t),this.q.setFromAxisAngle(Xo,e),this.updateAxes(),this.vel.copy(this.fwd).multiplyScalar(n),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q)}updateAxes(){this.fwd.set(0,0,-1).applyQuaternion(this.q),this.up.set(0,1,0).applyQuaternion(this.q),this.right.set(1,0,0).applyQuaternion(this.q)}get speed(){return this.vel.length()}groundAt(t,e){return Math.max(this.mode.terrain.height(t,e),0)}physics(t){let e=this.inp,n=Math.max(this.speed,.1),i=Ne((n-45)/70,0,1);this.stall=!this.grounded&&n<58;let s=e.pitch,o=e.roll,a=e.yaw;this.dead&&(s=.2,o=this.spin.x,a=.3);let l=this.grounded?s*1.2:s*Math.min(1.4*(.3+.7*i),9.5*ii/n),c=-o*3.3*(.35+.65*i),h=-a*.4*(.3+.7*i);if(this.grounded?(an.setFromAxisAngle(Xo,(-o*.5+-a*.4)*Ne(n/30,0,1)*t),this.q.premultiply(an),s>0&&n>70&&(an.setFromAxisAngle(vu,l*.5*t),this.q.multiply(an))):(an.setFromAxisAngle(vu,l*t),this.q.multiply(an),an.setFromAxisAngle(sx,c*t),this.q.multiply(an),an.setFromAxisAngle(Xo,h*t),this.q.multiply(an)),this.updateAxes(),!this.grounded){let v=ze.copy(this.vel).divideScalar(n),y=(this.stall?1.6:.25)*t;an.setFromUnitVectors(this.fwd,v),qo.identity().slerp(an,Ne(y,0,1)),this.q.premultiply(qo)}this.q.normalize(),this.updateAxes();let u=e.throttle>.92&&!this.dead,d=this.dead?0:Math.min(e.throttle,.92)/.92*6.8+(u?5.2:0),f=74e-6*n*n*(this.grounded&&e.throttle<.05?3:1),g=Fn.copy(this.vel);this.vel.addScaledVector(this.fwd,d*t),this.vel.addScaledVector(ze.copy(this.vel).normalize(),-f*t),this.grounded||(this.vel.y-=ii*t,this.dead||this.vel.addScaledVector(this.up,ii*Math.max(0,this.up.y)*i*i*t));let x=this.vel.length();if(x>1&&!this.grounded){let v=ze.copy(this.vel).divideScalar(x),y=Math.acos(Ne(v.dot(this.fwd),-1,1)),C=(this.dead?.2:3.2)*i*i+.05,E=Math.min(y,y*(1-Math.exp(-C*t)));y>1e-5&&(Vi.crossVectors(v,this.fwd).normalize(),an.setFromAxisAngle(Vi,E),this.vel.applyQuaternion(an),this.vel.multiplyScalar(1-E*.12))}let m=g.sub(this.vel).multiplyScalar(-1/t);if(m.y+=ii,this.g+=(m.dot(this.up)/ii-this.g)*Ne(t*6,0,1),this.grounded){let v=this.vel.dot(this.fwd),y=e.throttle<.05?6:.4,C=Math.max(0,v-Math.sign(v)*y*t);this.vel.copy(this.fwd).multiplyScalar(C),this.vel.y=Math.max(0,this.vel.y);let E=new Oe().setFromQuaternion(this.q,"YXZ");E.z*=Math.exp(-6*t),E.x<0&&(E.x=0),this.q.setFromEuler(E),E.x>.06&&C>75&&(this.grounded=!1)}this.pos.addScaledVector(this.vel,t);let p=this.groundAt(this.pos.x,this.pos.z),M=1.7;if(this.pos.y<p+M){let v=Math.abs(this.pos.x-xe.x)<xe.wid/2+5&&Math.abs(this.pos.z-xe.z)<xe.len/2,y=new Oe().setFromQuaternion(this.q,"YXZ");!this.dead&&v&&this.vel.y>-7&&Math.abs(y.z)<.4&&y.x>-.08&&y.x<.4?(this.pos.y=p+M,this.grounded||this.mode.onLand(this),this.grounded=!0,this.vel.y=0):(this.pos.y=p+M,this.crash())}this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q),pu(this.mesh,this.dead?0:e.throttle,u,this.mode.time),this.ab=u,this.smokeT-=t,(this.hp<55||this.dead)&&this.smokeT<=0&&(this.smokeT=this.dead?.03:.06,ze.copy(this.fwd).multiplyScalar(6).negate().add(this.pos),this.mode.fx.trailSmoke(ze,this.dead?6:3.5,this.dead?.8:.45,this.dead?.15:.35),(this.dead||this.hp<25)&&this.mode.fx.trailFire(ze,this.dead?5:3))}damage(t,e){this.dead||(this.hp-=t,this.lastHitBy=e,this.isPlayer&&window.buzz&&window.buzz(t>30?250:30),this.hp<=0&&this.kill(e))}kill(t){this.dead||(this.hp=0,this.dead=!0,this.spin.x=(Math.random()<.5?-1:1)*(.5+Math.random()*.8),this.mode.fx.explosion(this.pos,1.2,this.vel,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,1.6),this.mode.onKill(this,t))}crash(){this.alive&&(this.alive=!1,this.dead=!0,this.mesh.visible=!1,this.vel.set(0,0,0),this.mode.fx.explosion(this.pos,2,null,{ground:!0,cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,2.2),this.hp>0&&(this.hp=0,this.mode.onKill(this,this.lastHitBy)),this.mode.onCrash(this))}fireGun(t){if(this.gunT-=t,this.gunT>0||this.ammo<=0||this.dead)return!1;this.gunT=.05,this.ammo=Math.max(0,this.ammo-5);let e=.004;ze.copy(this.fwd).add(Fn.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)).normalize();let n=Fn.copy(this.pos).addScaledVector(this.fwd,8).addScaledVector(this.right,.9);return this.mode.bullets.push({pos:n.clone(),prev:n.clone(),vel:ze.clone().multiplyScalar(1050).add(this.vel),life:2.2,owner:this,tracer:!0,len:26}),this.mode.fx.muzzle(n,2.5),!0}fireMissile(t){if(this.missiles<=0||this.dead)return!1;this.missiles--;let e=this.mesh.userData.missiles[this.missiles];e&&(e.visible=!1);let n=new _c(this.mode,this,t);return n.pos.copy(e?e.getWorldPosition(ze):this.pos).addScaledVector(this.up,-.6),n.vel.copy(this.vel).addScaledVector(this.up,-6),this.mode.missiles.push(n),this.mode.audio.launch(),!0}dropFlares(){if(!(this.flares<=0||this.dead||this.flareT>0)){this.flareT=.35,this.flares-=2;for(let t of[-1,1]){let e={pos:this.pos.clone().addScaledVector(this.fwd,-6),vel:this.vel.clone().multiplyScalar(.6).addScaledVector(this.right,t*22).addScaledVector(this.up,-14),life:3.5,owner:this,isFlare:!0};this.mode.flares.push(e);for(let n of this.mode.missiles)n.target===this&&n.pos.distanceTo(this.pos)<3500&&Math.random()<.42&&(n.target=e)}this.mode.audio.flare()}}},_c=class{constructor(t,e,n){this.mode=t,this.owner=e,this.target=n,this.pos=new P,this.vel=new P,this.life=14,this.burn=3.2,this.minD=1e9,this.armed=.35,this.mesh=mu(),t.scene.add(this.mesh)}update(t){this.life-=t,this.armed-=t;let e=this.vel.length(),n=ze.copy(this.vel).divideScalar(Math.max(e,1));this.burn>0&&(this.burn-=t,this.vel.addScaledVector(n,260*t)),this.vel.addScaledVector(n,-22e-5*e*e*t),this.vel.y-=ii*t*.3;let i=this.target;if(i&&(i.isFlare?i.life>0:!i.dead)){let s=Fn.copy(i.pos).sub(this.pos),o=s.length();if(n.dot(s)/o<Math.cos(1.1))this.target=null;else if(this.armed<.15){let a=Vi.copy(i.vel).sub(this.vel),l=new P().crossVectors(s,a).divideScalar(Math.max(o*o,1)),c=new P().crossVectors(l,this.vel).multiplyScalar(4.2);c.addScaledVector(n,-c.dot(n));let h=38*ii;if(c.length()>h&&c.setLength(h),this.vel.addScaledVector(c,t),i.isFlare){if(o<10)return this.detonate(null,99)}else if(o<this.minD&&(this.minD=o),o<12||o>this.minD+2&&this.minD<26)return this.detonate(i,Math.min(o,this.minD))}}return this.pos.addScaledVector(this.vel,t),this.mesh.position.copy(this.pos),this.mesh.quaternion.setFromUnitVectors(Fn.set(0,0,-1),ze.copy(this.vel).normalize()),this.burn>0&&(this.mode.fx.trailSmoke(this.pos,1.8,.55,.92),this.mode.fx.trailFire(this.pos,1.6)),this.pos.y<Math.max(this.mode.terrain.height(this.pos.x,this.pos.z),0)||this.life<=0?this.detonate(null,99):!0}detonate(t,e){return this.mode.fx.explosion(this.pos,.6,null,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,.9),t&&!t.dead&&t.damage(e<10?110:75,this.owner),this.mode.scene.remove(this.mesh),!1}},Yo=class{constructor(t,e){this.d=new P,this.t1=new P,this.t2=new P,this.t3=new P,this.ac=t,this.skill=e,this.lock=0,this.mslCd=6+Math.random()*6,this.jinkT=0,this.jink=0,this.target=null,this.reTarget=0}update(t,e){let n=this.ac,i=n.inp;if(n.dead)return;if(this.reTarget-=t,!this.target||this.target.dead||this.reTarget<=0){this.reTarget=4;let y=null,C=1e9;for(let E of e.planes)if(E.team!==n.team&&!E.dead){let T=E.pos.distanceTo(n.pos);T<C&&(C=T,y=E)}this.target=y}let s=this.target,o=this.t1,a=this.t2,l=this.t3,c=this.d.set(0,.15,0).add(n.fwd).normalize(),h=.85,u=!1;if(s){let y=o.copy(s.pos).sub(n.pos),C=y.length(),E=C/(n.speed+1050),T=a.copy(s.pos).addScaledVector(s.vel,E*.95).sub(n.pos);c.copy(C<1600?T:y).normalize();let A=Math.acos(Ne(n.fwd.dot(c),-1,1));h=C>1800||n.speed<190?1:.88,C<950&&A<.05*(1.2-this.skill*.4)&&C>60&&(u=!0);let b=Math.acos(Ne(n.fwd.dot(y.normalize()),-1,1));C>700&&C<3800&&b<.35?this.lock+=t:this.lock=Math.max(0,this.lock-t*2),this.mslCd-=t,this.lock>2.2&&this.mslCd<=0&&n.missiles>4-Math.round(this.skill*2)&&(n.fireMissile(s),this.mslCd=14+Math.random()*10,this.lock=0)}let d=null;for(let y of e.missiles)if(y.target===n&&y.pos.distanceTo(n.pos)<2200){d=y;break}if(d){Math.random()<t*(1.5+this.skill*2)&&n.dropFlares();let y=o.copy(n.pos).sub(d.pos).normalize();c.crossVectors(y,Xo).normalize(),c.dot(n.fwd)<0&&c.negate(),c.y-=.1,c.normalize(),h=1,u=!1}if(this.jinkT-=t,this.jinkT<=0&&(this.jinkT=1.5+Math.random()*2,this.jink=(Math.random()-.5)*2),s&&!d){let y=o.copy(n.pos).sub(s.pos);y.length()<1500&&s.fwd.dot(y.normalize())>.9&&n.fwd.dot(s.fwd)>.3&&(c.addScaledVector(n.right,this.jink*.8).normalize(),h=1)}let f=l.copy(n.pos).addScaledVector(n.vel,5),g=Math.min(n.pos.y-n.groundAt(n.pos.x,n.pos.z),f.y-n.groundAt(f.x,f.z));(g<420||n.pos.y<250)&&(c.y=Math.max(c.y,.6*(1-g/420)+.25),c.normalize()),n.pos.y>5500&&(c.y=Math.min(c.y,-.2),c.normalize());let x=Math.hypot(n.pos.x,n.pos.z);x>6500&&(c.x-=n.pos.x/x,c.z-=n.pos.z/x,c.normalize()),qo.copy(n.q).invert();let m=Fn.copy(c).applyQuaternion(qo),p=Math.atan2(m.x,Math.max(m.y,-.2)+.05),M=.6+this.skill*.6;i.roll+=(Ne(p*2.2,-1,1)-i.roll)*Ne(t*5*M,0,1);let v=Math.atan2(m.y,-m.z);i.pitch+=(Ne(v*3+(Math.abs(p)<.6?.1:0),-.4,1)-i.pitch)*Ne(t*5*M,0,1),i.yaw=Ne(m.x*2,-1,1)*.5,i.throttle=h,u&&n.fireGun(t)&&(this.gs=(this.gs||0)+1)%2===0&&n.pos.distanceTo(e.camera.position)<2500&&e.audio.cannon(n.pos)}},rx={easy:.1,normal:.35,hard:.7},Mc={type:"battle",wingmen:1,enemies:3,skill:"normal"},Gi=class{constructor(t,e){this.game=t,this.opts=e,this.setup=Object.assign({},Mc,e.setup),this.audio=t.audio,this.input=t.input,this.time=0;let n=this.scene=new _s,i=t.settings.quality==="high";this.camera=new $e(65,1,1,6e4);let s=new P(.45,.55,-.35).normalize();n.add(Bo(4029398,12243948,s)),n.fog=new vs(12243948,2500,i?26e3:18e3),Ho(n,s,2.6);let o=As(7),a=(d,f)=>{let g=o.fbm(d/2600,f/2600,5),x=o.ridged(d/1700+5,f/1700+5,4),m=g*650+150+Math.max(0,g+.2)*x*1250;m-=yu(5200,7600,Math.hypot(d,f))*900;let p=Math.max(0,Math.abs(d-xe.x)-160),M=Math.max(0,Math.abs(f-xe.z)-xe.len/2-250),v=yu(0,600,Math.hypot(p,M));return xe.h*(1-v)+m*v},l=(d,f,g,x,m)=>{let p=o.noise(f/90,x/90)*.04;g<6?d.setRGB(.76+p,.7+p,.52):m<.78||g>900?d.setRGB(.42+p,.4+p,.37+p):d.setRGB(.25+p+g*8e-5,.4+p-g*1e-4,.18+p),g>1150&&m>.7&&d.setRGB(.92,.94,.97)};this.terrain=new _i({size:16e3,segments:i?256:180,heightFn:a,colorFn:l}),n.add(this.terrain.mesh);let c=new Jt(new yn(8e4,8e4),new So({color:3042454,shininess:80,specular:8956620,transparent:!0,opacity:.92}));c.rotation.x=-Math.PI/2,c.position.y=.5,n.add(c);let h=Hi(3),u=Vo(i?4e3:2e3,d=>{let f=(d()-.5)*12e3,g=(d()-.5)*12e3,x=this.terrain.height(f,g);return x<15||x>700||Math.abs(f-xe.x)<300&&Math.abs(g-xe.z)<1700?null:o.fbm(f/900,g/900,3)>.05?{x:f,y:x,z:g}:null},h,[3,5.5]);n.add(u.group),this.buildAirfield(),this.fx=new Cs(n),this.fx.setGround((d,f)=>Math.max(this.terrain.height(d,f),0)),this.tracers=new Rs(300,16765562,.35),n.add(this.tracers.mesh),this.bullets=[],this.missiles=[],this.flares=[],this.planes=[],this.flareMesh=new Se,n.add(this.flareMesh),this.player=new cr(this,"player",!0),this.planes.push(this.player),this.pilots=[],this.wave=0,this.kills=0,this.waveT=0,this.respawnT=0,this.camMode=0,this.camPos=new P,this.camInit=!1,this.lockT=0,this.lockTarget=null,this.selIdx=0,this.selTarget=null,this.spawnPlayer(),this.hud=t.ui.airHud(),t.input.setLayout("jet"),t.input.setTilt(t.settings.control==="tilt"),this.audio.engineOn(),e.combat?this.nextWave():e.backdrop||this.game.ui.message(e.runway?"Full throttle, then pull up gently":"Free flight",4)}buildAirfield(){let t=document.createElement("canvas");t.width=64,t.height=1024;let e=t.getContext("2d");e.fillStyle="#3b3d40",e.fillRect(0,0,64,1024),e.fillStyle="#e8e8e0";for(let a=0;a<1024;a+=64)e.fillRect(30,a,4,34);e.fillRect(2,0,3,1024),e.fillRect(59,0,3,1024);for(let a=0;a<6;a++)e.fillRect(8+a*8,6,5,40),e.fillRect(8+a*8,978,5,40);let n=new Dn(t);n.anisotropy=4;let i=new Jt(new yn(xe.wid,xe.len),new Me({map:n}));i.rotation.x=-Math.PI/2,i.position.set(xe.x,xe.h+.15,xe.z),this.scene.add(i);let s=new Jt(new yn(160,500),new Me({color:5593180}));s.rotation.x=-Math.PI/2,s.position.set(xe.x+130,xe.h+.1,xe.z),this.scene.add(s);for(let a=0;a<4;a++){let l=lr(40,30,12,9278102,7106934);l.position.set(xe.x+210,xe.h,xe.z-180+a*120),l.rotation.y=Math.PI/2,this.scene.add(l)}let o=lr(8,8,26,13223613,5593438);o.position.set(xe.x+120,xe.h,xe.z+320),this.scene.add(o)}spawnPlayer(){let t=this.player;t.reset(),t.grounded=!1,this.opts.runway&&!this.opts.combat?(t.place(new P(xe.x,xe.h+1.7,xe.z+xe.len/2-120),0,0),t.grounded=!0,t.inp.throttle=0,this.input.throttle.value=0):(t.place(new P(xe.x,1400,xe.z+1500),0,220),t.inp.throttle=.8,this.input.throttle.value=.8),this.input.throttle.draw(),t.mesh.userData.missiles.forEach(e=>e.visible=!0),this.camInit=!1}nextWave(){this.wave++;let t=this.setup,e=t.type==="waves",n=Math.min(e?t.enemies+this.wave-1:t.enemies,10);this.game.ui.message(e?`Wave ${this.wave}, ${n} bandits`:`${1+t.wingmen} against ${n}`,3.5);let i=this.planes.filter(o=>o.team===0&&!o.isPlayer&&!o.dead).length;for(let o=i;o<t.wingmen;o++){let a=new cr(this,"player",!1,0),l=this.player,c=o%2?-1:1;a.place(l.pos.clone().addScaledVector(l.right,c*(70+50*(o>>1))).addScaledVector(l.fwd,-60),0,220),a.q.copy(l.q),a.updateAxes(),a.vel.copy(a.fwd).multiplyScalar(220),this.planes.push(a),this.pilots.push(new Yo(a,.55))}for(let o=0;o<n;o++){let a=new cr(this,"enemy",!1),l=Math.random()*Math.PI*2,c=5500+Math.random()*1500,h=new P(this.player.pos.x+Math.sin(l)*c,1300+Math.random()*1800,this.player.pos.z+Math.cos(l)*c);h.x=Ne(h.x,-6e3,6e3),h.z=Ne(h.z,-6e3,6e3);let u=Math.atan2(-(this.player.pos.x-h.x),-(this.player.pos.z-h.z));a.place(h,u,230),this.planes.push(a),this.pilots.push(new Yo(a,Ne(rx[t.skill]+(e?this.wave*.06:0)+Math.random()*.2,0,1)))}let s=this.player;s.dead||(s.missiles=6,s.flares=30,s.ammo=510,s.hp=Math.max(s.hp,100),s.mesh.userData.missiles.forEach(o=>o.visible=!0))}onKill(t,e){t===this.player?(this.deaths=(this.deaths||0)+1,this.game.ui.message("Shot down",3,"bad"),this.respawnT=3.5):e===this.player&&(this.kills++,this.game.ui.message("Splash one",2,"good"),this.audio.beep(1400,.15,.15))}onCrash(t){t===this.player&&this.respawnT<=0&&(this.game.ui.message("Crashed",3,"bad"),this.respawnT=3.5)}onLand(t){t===this.player&&!this._landedMsg&&(this.game.ui.message("Touchdown",2,"good"),this._landedMsg=!0,setTimeout(()=>this._landedMsg=!1,8e3))}controls(t){let e=this.input,n=this.player,i=this.game.settings;e.update();let s,o;i.control==="tilt"&&e.tilt.ok?(o=e.tilt.roll,s=e.tilt.pitch):(o=e.jStick.x,s=e.jStick.y),e.key("KeyA")&&(o=-1),e.key("KeyD")&&(o=1),e.key("KeyW")&&(s=-1),e.key("KeyS")&&(s=1),i.invert&&(s=-s);let a=h=>Math.sign(h)*Math.pow(Math.abs(h),1.4),l=i.sensitivity;n.inp.roll=Ne(a(o)*l,-1,1),n.inp.pitch=Ne(a(s)*l,-1,1),n.inp.yaw=0,e.key("KeyQ")&&(n.inp.yaw=-1),e.key("KeyE")&&(n.inp.yaw=1),e.key("ShiftLeft")&&(e.throttle.value=Math.min(1,e.throttle.value+t*.5),e.throttle.draw()),e.key("ControlLeft")&&(e.throttle.value=Math.max(0,e.throttle.value-t*.5),e.throttle.draw()),n.inp.throttle=e.throttle.value;let c=e.jb;if((c.gun.down||e.key("Space"))&&n.fireGun(t)&&this.audio.cannon(),c.msl.pressed||e.key("KeyF")&&!this._kf){let h=this.lockTarget&&this.lockT>=1?this.lockTarget:null;n.fireMissile(h)&&this.game.ui.message(h?"Fox two":"Fired without a lock",1.2)}this._kf=e.key("KeyF"),(c.flr.down||e.key("KeyR"))&&n.dropFlares(),(c.cam.pressed||e.key("KeyC")&&!this._kc)&&(this.camMode=(this.camMode+1)%3),this._kc=e.key("KeyC"),c.tgt.pressed&&this.cycleTarget(),c.recal.pressed&&(e.calibrate(),this.game.ui.message("This is level now",1)),c.pause.pressed&&this.game.pause()}cycleTarget(){let t=this.planes.filter(e=>e.team!==0&&!e.dead);t.length&&(this.selIdx=(this.selIdx+1)%t.length,this.selTarget=t[this.selIdx],this.lockT=0)}updateLock(t){let e=this.player;if(e.dead){this.lockT=0,this.lockTarget=null;return}let n=null,i=.94,s=Math.cos(.33),o=l=>{if(l.dead||l.team===0)return;let c=ze.copy(l.pos).sub(e.pos),h=c.length();if(h>5e3||h<250)return;let u=e.fwd.dot(c.divideScalar(h));u>s&&(u>i||l===this.selTarget)&&(i=l===this.selTarget?2:u,n=l)};for(let l of this.planes)o(l);n!==this.lockTarget&&(this.lockTarget=n,this.lockT=0),n&&(this.lockT+=t),this.audio.tone("seek",!!n&&this.lockT<1&&e.missiles>0),this.audio.tone("lock",!!n&&this.lockT>=1&&e.missiles>0);let a=this.missiles.some(l=>l.target===e&&l.owner!==e&&l.pos.distanceTo(e.pos)<4e3);this.audio.tone("warn",a&&!e.dead),this.missileWarn=a}update(t){this.time+=t,this.controls(t);for(let e of this.pilots)e.update(t,this);for(let e of this.planes)e.alive&&e.physics(t);for(let e=this.bullets.length-1;e>=0;e--){let n=this.bullets[e];n.prev.copy(n.pos),n.vel.y-=ii*t,n.pos.addScaledVector(n.vel,t),n.life-=t;let i=!1;for(let s of this.planes){if(s===n.owner||!s.alive||s.team===n.owner.team)continue;let o=ze.copy(n.pos).sub(n.prev),a=Fn.copy(s.pos).sub(n.prev),l=Ne(a.dot(o)/Math.max(o.lengthSq(),1e-6),0,1);if(Vi.copy(n.prev).addScaledVector(o,l).distanceToSquared(s.pos)<7.5*7.5){s.damage(7,n.owner),i=!0,this.fx.spark(Vi),n.owner===this.player&&(this.audio.hit(),this.game.ui.hitmark());break}}!i&&n.pos.y<Math.max(this.terrain.height(n.pos.x,n.pos.z),0)&&(i=!0,this.fx.dust(n.pos,6)),(i||n.life<=0)&&this.bullets.splice(e,1)}this.tracers.sync(this.bullets),this.missiles=this.missiles.filter(e=>e.update(t));for(let e of this.flares)e.life-=t,e.vel.y-=ii*t*.5,e.vel.multiplyScalar(1-t*.6),e.pos.addScaledVector(e.vel,t),this.fx.flareGlow(e.pos);this.flares=this.flares.filter(e=>e.life>0);for(let e of this.planes)e.flareT-=t;for(let e=this.planes.length-1;e>=0;e--){let n=this.planes[e];n.isPlayer||n.alive||(n.deadT+=t,n.deadT>2&&(this.scene.remove(n.mesh),this.planes.splice(e,1),this.pilots=this.pilots.filter(i=>i.ac!==n)))}if(this.updateLock(t),this.opts.combat&&this.setup.type==="battle"){if(!this.planes.some(e=>e.team===1&&!e.dead)&&(this.waveT||this.game.ui.message("Victory",3,"good"),this.waveT+=t,this.waveT>3)){this.game.endBattle(!0,[["Your kills",this.kills],["Times shot down",this.deaths||0],["Wingmen left",this.planes.filter(e=>e.team===0&&!e.isPlayer&&!e.dead).length],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.opts.combat&&!this.planes.some(e=>e.team===1)&&(this.waveT+=t,this.waveT>4&&(this.waveT=0,this.nextWave()));this.respawnT>0&&(this.respawnT-=t,this.respawnT<=0&&(this.player.alive||(this.player.mesh.visible=!0),this.player.alive=!0,this.spawnPlayer())),this.audio.engine(this.player.dead?0:this.player.inp.throttle,this.player.ab,this.player.speed),this.fx.update(t),this.updateCamera(t),this.drawHud()}updateCamera(t){let e=this.player,n=this.camera;if(this.camMode===1)n.position.copy(e.pos).addScaledVector(e.up,.95).addScaledVector(e.fwd,-3.6),n.quaternion.copy(e.q),n.fov=75,e.mesh.visible=!1;else{e.alive&&(e.mesh.visible=!0);let s=this.camMode===2?60:24,o=this.camMode===2?14:5.5,a=ze.copy(e.pos).addScaledVector(e.fwd,-s).addScaledVector(e.up,o);this.camInit||(this.camPos.copy(a),this.camInit=!0),this.camPos.lerp(a,Ne(t*9,0,1)),n.position.copy(this.camPos),n.up.copy(e.up),n.lookAt(Fn.copy(e.pos).addScaledVector(e.fwd,40).addScaledVector(e.up,2)),n.fov=65+Ne((e.speed-200)/25,0,10);let l=Math.max(this.terrain.height(n.position.x,n.position.z),0)+2;n.position.y<l&&(n.position.y=l)}let i=this.fx.shake*.6;i>.01&&n.position.add(ze.set((Math.random()-.5)*i,(Math.random()-.5)*i,(Math.random()-.5)*i)),n.updateProjectionMatrix(),this.audio.setListener(n.position,n.getWorldDirection(Vi));for(let s of this.planes){if(s===e||!s.alive)continue;let o=s.pos.distanceTo(n.position);s.flyCd=(s.flyCd||0)-t,o<160&&s.flyCd<=0&&ze.copy(s.vel).sub(e.vel).length()>90&&(s.flyCd=4,this.audio.flyby(s.pos,1-o/200))}}project(t,e){ze.copy(t).project(this.camera);let n=ze.z>1;return e.x=(ze.x*.5+.5)*innerWidth,e.y=(-ze.y*.5+.5)*innerHeight,e.behind=n,e}drawHud(){let t=this.hud,e=this.player,n=new Oe().setFromQuaternion(e.q,"YXZ"),i=(-n.y*180/Math.PI%360+360)%360;t.set({speed:Math.round(e.speed*ix),alt:Math.round(e.pos.y),hdg:Math.round(i),g:e.g.toFixed(1),thr:e.inp.throttle,ab:e.ab,ammo:e.ammo,msl:e.missiles,flr:e.flares,hp:Math.max(0,e.hp),kills:this.kills,wave:this.opts.combat&&this.setup.type==="waves"?this.wave:0,left:this.opts.combat&&this.setup.type==="battle"?this.planes.filter(c=>c.team===1&&!c.dead).length:-1,stall:e.stall&&!e.dead,pullup:!e.dead&&!e.grounded&&(e.pos.y-e.groundAt(e.pos.x,e.pos.z)<250&&e.vel.y<-25||e.pos.y-e.groundAt(e.pos.x,e.pos.z)+e.vel.y*4<0),warn:this.missileWarn,cockpit:this.camMode===1});let s=this.camera.getWorldDirection(Vi),o=new Oe().setFromQuaternion(this.camera.quaternion,"YXZ");t.ladder(o.z,Math.asin(Ne(s.y,-1,1))*57.296,innerHeight/this.camera.fov);let a={};this.project(Fn.copy(e.pos).addScaledVector(e.fwd,600),a),t.pipper(a),this.project(Fn.copy(e.pos).addScaledVector(e.vel,3),a),t.fpm(a);let l=[];for(let c of this.planes)c.team===0||!c.alive||(this.project(c.pos,a),l.push({x:a.x,y:a.y,behind:a.behind,dist:c.pos.distanceTo(e.pos),lock:c===this.lockTarget?this.lockT>=1?2:1:0,sel:c===this.selTarget,dead:c.dead}));t.targets(l),t.radar(this.planes.filter(c=>c.alive&&c!==e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:c.team})).concat(this.missiles.filter(c=>c.target===e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:2}))),n.y)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var Is=class{constructor(t,e){this.size=t,this.half=t/2,this.height=e,this.n=Math.ceil(t/8),this.boxes=[],this.cells=Array.from({length:this.n*this.n},()=>[]),this.stamp=0,this.nav=null}ci(t){let e=Math.floor((t+this.half)/8);return e<0?0:e>=this.n?this.n-1:e}add(t){t.s=0,this.boxes.push(t);for(let e=this.ci(t.z0-.5);e<=this.ci(t.z1+.5);e++)for(let n=this.ci(t.x0-.5);n<=this.ci(t.x1+.5);n++)this.cells[e*this.n+n].push(t);return t}ray(t,e,n,i=!1){let s=++this.stamp,o=e.x?1/e.x:1e12,a=e.y?1/e.y:1e12,l=e.z?1/e.z:1e12,c=Math.floor((t.x+this.half)/8),h=Math.floor((t.z+this.half)/8),u=e.x>0?1:-1,d=e.z>0?1:-1,f=Math.abs(8*o),g=Math.abs(8*l),x=e.x?((c+(e.x>0?1:0))*8-this.half-t.x)*o:1e12,m=e.z?((h+(e.z>0?1:0))*8-this.half-t.z)*l:1e12,p=0,M=-1,v=n;for(;p<=v;){if(c>=0&&h>=0&&c<this.n&&h<this.n)for(let y of this.cells[h*this.n+c]){if(y.s===s)continue;y.s=s;let C=(y.x0-t.x)*o,E=(y.x1-t.x)*o,T=C<E?C:E,A=C<E?E:C;if(C=(y.y0-t.y)*a,E=(y.y1-t.y)*a,T=Math.max(T,C<E?C:E),A=Math.min(A,C<E?E:C),C=(y.z0-t.z)*l,E=(y.z1-t.z)*l,T=Math.max(T,C<E?C:E),A=Math.min(A,C<E?E:C),!(A<0||T>A||T>v)&&(M=v=Math.max(0,T),i))return M}x<m?(p=x,x+=f,c+=u):(p=m,m+=g,h+=d)}return M}near(t,e){return this.cells[this.ci(e)*this.n+this.ci(t)]}surface(t,e,n){let i=this.height(t,e);for(let s of this.near(t,e))s.walk&&s.y1>i&&s.y1<=n+.85&&t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1&&(i=s.y1);return i}inside(t){for(let e of this.near(t.x,t.z))if(t.x>e.x0&&t.x<e.x1&&t.z>e.z0&&t.z<e.z1&&t.y>e.y0&&t.y<e.y1)return e;return null}collide(t,e){for(let n=0;n<2;n++)for(let i of this.near(t.x,t.z)){if(i.y1<=t.y+(i.walk?.95:.5)||i.y0>t.y+1.7)continue;let s=t.x<i.x0?i.x0:t.x>i.x1?i.x1:t.x,o=t.z<i.z0?i.z0:t.z>i.z1?i.z1:t.z,a=t.x-s,l=t.z-o,c=a*a+l*l;if(c>=e*e)continue;if(c>1e-8){let x=e/Math.sqrt(c);t.x=s+a*x,t.z=o+l*x;continue}let h=t.x-i.x0,u=i.x1-t.x,d=t.z-i.z0,f=i.z1-t.z,g=Math.min(h,u,d,f);g===h?t.x=i.x0-e:g===u?t.x=i.x1+e:g===d?t.z=i.z0-e:t.z=i.z1+e}}room(t,e,n,i=.3){for(let s of this.near(t,e))if(s.y1>n+.5&&s.y0<n+1.7&&t>s.x0-i&&t<s.x1+i&&e>s.z0-i&&e<s.z1+i)return!1;return!0}buildNav(){let t=this.N=Math.floor(this.size),e=this.nav=new Uint8Array(t*t),n=.44;for(let i of this.boxes){let s=this.height((i.x0+i.x1)/2,(i.z0+i.z1)/2);if(i.y1<s+.55||i.y0>s+1.7)continue;let o=l=>Math.ceil(l+this.half-.5),a=l=>Math.floor(l+this.half-.5);for(let l=Math.max(0,o(i.z0-n));l<=Math.min(t-1,a(i.z1+n));l++)for(let c=Math.max(0,o(i.x0-n));c<=Math.min(t-1,a(i.x1+n));c++)e[l*t+c]=1}this.g=new Float32Array(t*t),this.from=new Int32Array(t*t),this.seen=new Uint32Array(t*t),this.run=0,this.budget=0}cellAt(t,e){let n=this.N,i=Math.min(n-1,Math.max(0,Math.floor(t+this.half)));return Math.min(n-1,Math.max(0,Math.floor(e+this.half)))*n+i}free(t,e,n=14){let i=this.N,s=this.cellAt(t,e);if(!this.nav[s])return s;let o=s%i,a=s/i|0;for(let l=1;l<=n;l++){let c=-1,h=1e9;for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){if(Math.max(Math.abs(d),Math.abs(u))!==l)continue;let f=o+d,g=a+u;if(f<0||g<0||f>=i||g>=i||this.nav[g*i+f])continue;let x=d*d+u*u;x<h&&(h=x,c=g*i+f)}if(c>=0)return c}return s}freeNear(t){let e=this.N,n=this.cellAt(t.x,t.z);if(!this.nav[n])return n;let i=n%e,s=n/e|0,o=this.height(t.x,t.z)+.75,a=[];for(let l=-3;l<=3;l++)for(let c=-3;c<=3;c++){let h=i+c,u=s+l;if(h<0||u<0||h>=e||u>=e||this.nav[u*e+h])continue;let d=h+.5-this.half-t.x,f=u+.5-this.half-t.z;a.push([Math.hypot(d,f),d,f,u*e+h])}a.sort((l,c)=>l[0]-c[0]);for(let[l,c,h,u]of a)if(this.ray({x:t.x,y:o,z:t.z},{x:c/l,y:0,z:h/l},l,!0)<0)return u;return a.length?a[0][3]:this.free(t.x,t.z)}place(t){if(this.nav[this.cellAt(t.x,t.z)]){let e=this.free(t.x,t.z);t.x=e%this.N+.5-this.half,t.z=(e/this.N|0)+.5-this.half}return t}clear(t,e,n,i){let s=Math.hypot(n-t,i-e),o=Math.ceil(s/.25);for(let a=1;a<o;a++)if(this.nav[this.cellAt(t+(n-t)*a/o,e+(i-e)*a/o)])return!1;return!0}path(t,e,n=5e3){if(this.clear(t.x,t.z,e.x,e.z))return null;let i=this.N,s=this.nav,o=++this.run,a=this.g,l=this.from,c=this.seen,h=this.freeNear(t),u=this.freeNear(e),d=u%i,f=u/i|0,g=b=>{let _=Math.abs(b%i-d),R=Math.abs((b/i|0)-f);return(_>R?_+.41*R:R+.41*_)*1.15},x=[h],m=[g(h)];a[h]=0,l[h]=-1,c[h]=o;let p=h,M=m[0],v=0,y=(b,_)=>{let R=x.length;for(x.push(b),m.push(_);R;){let V=R-1>>1;if(m[V]<=_)break;x[R]=x[V],m[R]=m[V],R=V}x[R]=b,m[R]=_},C=()=>{let b=x[0],_=x.pop(),R=m.pop(),V=x.length;if(V){let z=0;for(;;){let G=2*z+1;if(G>=V||(G+1<V&&m[G+1]<m[G]&&G++,m[G]>=R))break;x[z]=x[G],m[z]=m[G],z=G}x[z]=_,m[z]=R}return b};for(;x.length&&v++<n;){let b=C();if(b===u){p=b;break}let _=b%i,R=b/i|0,V=g(b);V<M&&(M=V,p=b);for(let z=-1;z<=1;z++)for(let G=-1;G<=1;G++){if(!G&&!z)continue;let tt=_+G,q=R+z;if(tt<1||q<1||tt>=i-1||q>=i-1)continue;let j=q*i+tt;if(s[j]||G&&z&&(s[R*i+tt]||s[q*i+_]))continue;let K=a[b]+(G&&z?1.414:1);c[j]===o&&a[j]<=K+.01||(c[j]=o,a[j]=K,l[j]=b,y(j,K+g(j)))}}let E=[];for(let b=p;b>=0;b=l[b])E.push({x:b%i+.5-this.half,z:(b/i|0)+.5-this.half});E.reverse(),p===u&&E.push({x:e.x,z:e.z});let T=[],A=0;for(E.length&&s[this.cellAt(t.x,t.z)]&&T.push(E[0]);A<E.length-1;){let b=Math.min(E.length-1,A+40);for(;b>A+1&&!this.clear(E[A].x,E[A].z,E[b].x,E[b].z);)b--;T.push(E[b]),A=b}return T}};var bc=640,Sc=12,ox=(r,t,e)=>r<t?t:r>e?e:r,_u=(r,t,e)=>{let n=ox((e-r)/(t-r),0,1);return n*n*(3-2*n)};function Mu(r,t){let e=As(21),n=(m,p)=>{let M=e.fbm(m/220,p/220,4)*16+e.fbm(m/60,p/60,2)*1.5+Sc,v=Math.hypot(m,p);return M=Sc+.5+(M-Sc-.5)*_u(70,120,v),M+=_u(250,320,Math.max(Math.abs(m),Math.abs(p)))*25,M},i=(m,p,M,v,y)=>{let C=e.noise(p/12,v/12)*.05,E=e.fbm(p/40,v/40,2);Math.hypot(p,v)<90&&E>-.1?m.setRGB(.52+C,.45+C,.33+C):y<.85?m.setRGB(.45+C,.42+C,.36+C):m.setRGB(.32+C+E*.05,.44+C,.2+C)},s=new _i({size:bc,segments:t?220:160,heightFn:n,colorFn:i});r.add(s.mesh);let o=new Is(bc,(m,p)=>s.height(m,p)),a=[],l=Hi(5),c=(m,p,M,v,y,C=0)=>{if(C){let A=M;M=v,v=A}let E=s.height(m,p),T={x0:m-M/2,x1:m+M/2,z0:p-v/2,z1:p+v/2,y0:E-1,y1:E+y};o.add(T);for(let[A,b]of[[m-M/2-.7,p],[m+M/2+.7,p],[m,p-v/2-.7],[m,p+v/2+.7],[m-M/2-.7,p-v/2+.8],[m+M/2+.7,p+v/2-.8],[m-M/2+.8,p+v/2+.7],[m+M/2-.8,p-v/2-.7]])a.push({p:new P(A,s.height(A,b),b),h:y,taken:null});return{b:T,y:E}},h=[[14207920,9398860],[13222320,7303023],[12562062,8211254],[14735042,6119526]],u=[];for(let m=0;m<14;m++)for(let p=0;p<30;p++){let M=l()*Math.PI*2,v=12+l()*62,y=Math.round(Math.cos(M)*v),C=Math.round(Math.sin(M)*v),E=7+Math.floor(l()*6),T=6+Math.floor(l()*5),A=l()<.3?6.4:3.4;if(u.some(z=>Math.abs(z.x-y)<(z.w+E)/2+5&&Math.abs(z.z-C)<(z.d+T)/2+5))continue;u.push({x:y,z:C,w:E,d:T});let[b,_]=h[Math.floor(l()*h.length)],{y:R}=c(y,C,E,T,A),V=lr(E,T,A,b,_);V.position.set(y,R-.6,C),r.add(V);break}let d=[],f=(m,p,M,v,y,C)=>{if(u.some(A=>Math.abs(A.x-m)<(A.w+M)/2+1&&Math.abs(A.z-p)<(A.d+v)/2+1))return;let{y:E}=c(m,p,M,v,y),T=new Le(M,y+1,v);T.translate(m,E+(y-1)/2,p),d.push({geo:T,color:C})};for(let m=0;m<26;m++){let p=l()*6.28,M=8+l()*85,v=l()<.5;f(Math.cos(p)*M,Math.sin(p)*M,v?5+l()*4:.5,v?.5:5+l()*4,1.1,11050374)}for(let m=0;m<18;m++){let p=l()*6.28,M=10+l()*110;f(Math.cos(p)*M,Math.sin(p)*M,1.2,1.2,1.2,8019e3)}for(let m=0;m<12;m++){let p=l()*6.28,M=20+l()*140,v=l()<.5;f(Math.cos(p)*M,Math.sin(p)*M,v?3.2:.9,v?.9:3.2,.95,9142624)}for(let m=0;m<5;m++){let p=l()*6.28,M=20+l()*60;f(Math.cos(p)*M,Math.sin(p)*M,2,4.4,1.5,4013882)}if(d.length){let m=new Jt(Mi(d),new Me({vertexColors:!0}));m.castShadow=m.receiveShadow=!0,r.add(m)}let g=[];for(let m=0;m<40;m++){let p=(l()-.5)*560,M=(l()-.5)*560;if(Math.hypot(p,M)<110)continue;let v=.8+l()*1.6,y=s.height(p,M),C=new Ms(v,0);C.scale(1.3,.8,1.1),C.translate(p,y+v*.3,M),g.push({geo:C,color:8223346}),o.add({x0:p-v,x1:p+v,z0:M-v,z1:M+v,y0:y-1,y1:y+v*.9}),a.push({p:new P(p+v+.6,y,M),h:v*.9,taken:null})}if(g.length){let m=new Jt(Mi(g),new Me({vertexColors:!0,flatShading:!0}));m.castShadow=!0,r.add(m)}let x=Vo(t?500:300,m=>{let p=(m()-.5)*600,M=(m()-.5)*600;return Math.hypot(p,M)<110?null:{x:p,y:s.height(p,M),z:M}},l,[1,1.8]);return r.add(x.group),o.buildNav(),{size:bc,terrain:s,world:o,coverPts:a,trees:x.spots,veg:null,prints:o.boxes,img:null,update(){},fog:[1,1]}}var hr=new Vt,Ps=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,n,i,s){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],d=a*u-l*h,f=l*c-o*u,g=o*h-a*c,x=Math.hypot(d,f,g)||1;d/=x,f/=x,g/=x,hr.set(i);for(let m of[t,e,n])this.p.push(m[0],m[1],m[2]),this.n.push(d,f,g),this.c.push(hr.r,hr.g,hr.b);s&&this.u.push(...s[0],...s[1],...s[2])}quad(t,e,n,i,s,o){this.tri(t,e,n,s,o&&[o[0],o[1],o[2]]),this.tri(t,n,i,s,o&&[o[0],o[2],o[3]])}box(t,e,n,i,s,o,a,l=!1){let c=[t,n,o],h=[e,n,o],u=[e,i,o],d=[t,i,o],f=[t,n,s],g=[e,n,s],x=[e,i,s],m=[t,i,s];this.quad(c,h,u,d,a),this.quad(g,f,m,x,a),this.quad(h,g,x,u,a),this.quad(f,c,d,m,a),this.quad(d,u,x,m,a),l&&this.quad(f,g,h,c,a)}geo(){let t=new Ae,e=(n,i,s)=>t.setAttribute(n,new ve(new Float32Array(i),s));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.u.length&&e("uv",this.u,2),t}mesh(t){let e=new Jt(this.geo(),t);return e.castShadow=e.receiveShadow=!0,e}},wc=null;function ax(){if(wc)return wc;let r=256,t=new Float32Array(r*r),e=9,n=()=>(e=e*16807%2147483647)/2147483647;for(let[o,a]of[[4,.3],[16,.3],[64,.3],[128,.25]]){let l=Array.from({length:o*o},n),c=r/o;for(let h=0;h<r;h++)for(let u=0;u<r;u++){let d=u/c,f=h/c,g=d|0,x=f|0,m=d-g,p=f-x;m=m*m*(3-2*m),p=p*p*(3-2*p);let M=(v,y)=>l[y%o*o+v%o];t[h*r+u]+=a*((M(g,x)*(1-m)+M(g+1,x)*m)*(1-p)+(M(g,x+1)*(1-m)+M(g+1,x+1)*m)*p)}}let i=new Uint8Array(r*r*4);for(let o=0;o<r*r;o++)i[o*4]=i[o*4+1]=i[o*4+2]=Math.min(255,t[o]/1.15*255),i[o*4+3]=255;let s=wc=new js(i,r,r);return s.wrapS=s.wrapT=Ui,s.magFilter=xn,s.minFilter=Yn,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function Ec(r,t=.35,e=.35){return r.onBeforeCompile=n=>{n.uniforms.dtx={value:ax()},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D dtx;`).replace("#include <color_fragment>",`#include <color_fragment>
      { vec3 wn = abs(cross(dFdx(vWp), dFdy(vWp))); vec2 q = wn.y > wn.x && wn.y > wn.z ? vWp.xz : (wn.x > wn.z ? vWp.zy : vWp.xy);
        float a = texture2D(dtx, q * ${t.toFixed(4)}).r, b = texture2D(dtx, q * ${(t*.13).toFixed(4)}).r; diffuseColor.rgb *= 1.0 + (a - 0.5) * ${(e*1.6).toFixed(3)} + (b - 0.5) * ${e.toFixed(3)}; }`)},r.customProgramCacheKey=()=>"dt"+t+"_"+e,r}function ur(r,t,e,n=130,i=!0){let s=new Se,o=new Map,a=new ce,l=new Pe,c=new P,h=new P,u=new P(0,1,0);for(let d of e){let f=Math.floor(d.x/n)+","+Math.floor(d.z/n);(o.get(f)||o.set(f,[]).get(f)).push(d)}for(let d of o.values()){let f=new vn(r,t,d.length);d.forEach((g,x)=>{a.compose(c.set(g.x,g.y,g.z),l.setFromAxisAngle(u,g.r||0),h.set(g.s,g.sy||g.s,g.s)),f.setMatrixAt(x,a),f.setColorAt(x,hr.set(g.c||16777215))}),f.castShadow=i,f.computeBoundingSphere(),s.add(f)}return s}var Xi=1200,Tc=Xi/2,dr=(r,t,e)=>r<t?t:r>e?e:r,Ls=(r,t,e)=>{let n=dr((e-r)/(t-r),0,1);return n*n*(3-2*n)},Wi=[{n:"town",x:0,z:0,r:122,b:60},{n:"west farm",x:-330,z:160,r:42,b:40},{n:"east farm",x:300,z:230,r:42,b:40},{n:"hamlet",x:-270,z:-260,r:40,b:40},{n:"outpost",x:200,z:-290,r:30,b:45}],Ac={town:{x:0,z:0,r:135},farms:{x:-330,z:160,r:105},ridge:{x:200,z:-290,r:105}},$o=[[6.4,[[-620,70],[-480,95],[-390,95],[-300,88],[-210,40],[-122,0],[122,0],[200,-8],[290,60],[360,150],[470,180],[620,160]]],[5.2,[[40,0],[40,-112],[70,-190],[150,-245],[200,-262],[290,-330],[330,-450],[350,-620]]],[5.2,[[-34,0],[-34,112],[-60,200],[-40,330],[-90,450],[-80,620]]],[3.6,[[-390,95],[-345,125],[-335,165]]],[3.6,[[360,150],[325,190],[305,225]]],[3.6,[[40,-112],[-60,-175],[-170,-205],[-262,-240],[-330,-330],[-400,-480]]]],Zo=[[-215,-75,150,100,"wheat"],[-430,5,170,110,"plow"],[-195,185,140,130,"barley"],[-445,300,170,120,"wheat"],[-250,330,160,110,"rape"],[165,130,130,120,"wheat"],[455,60,170,110,"rape"],[450,310,150,140,"plow"],[210,375,200,110,"barley"],[45,235,120,120,"pasture"],[-110,-300,110,110,"plow"],[-430,-140,150,120,"barley"],[-60,-120,100,76,"pasture"],[330,-80,150,90,"pasture"],[60,420,90,110,"wheat"]],bu=[[-440,-430,150,100],[430,-440,150,110],[90,-430,130,85],[500,-150,80,110],[-535,190,50,90],[330,500,190,70],[-330,500,150,70],[285,-215,60,40],[110,-300,40,60]],lx={wheat:"#b8a066",plow:"#7a6248",barley:"#98a066",rape:"#bdb04a",pasture:"#7c8a52"};function Su(r,t){let e=As(77),n=Hi(11),i=(L,D,O,H)=>{let X=H[0]-O[0],it=H[1]-O[1],$=dr(((L-O[0])*X+(D-O[1])*it)/(X*X+it*it),0,1);return Math.hypot(L-O[0]-X*$,D-O[1]-it*$)},s=(L,D)=>{let O=1e9;for(let[H,X]of $o)for(let it=1;it<X.length;it++)O=Math.min(O,i(L,D,X[it-1],X[it])-H/2);return O},o=(L,D)=>14+e.fbm(L/420,D/420,3)*22+30*Math.exp(-((i(L,D,[60,-400],[330,-230])/95)**2))+13*Math.exp(-((i(L,D,[-560,230],[-430,420])/90)**2))+Ls(480,600,Math.max(Math.abs(L),Math.abs(D)))*34;for(let L of Wi)L.y=o(L.x,L.z);let a=(L,D)=>{let O=o(L,D)+e.fbm(L/70,D/70,3)*3.2*Ls(2,26,s(L,D));for(let H of Wi)O=H.y+(O-H.y)*Ls(H.r,H.r+H.b,Math.hypot(L-H.x,D-H.z));return O},l=new _i({size:Xi,segments:t?260:200,heightFn:a,colorFn:L=>L.setRGB(1,1,1)}),c=(L,D)=>l.height(L,D),h=new Is(Xi,c),u=[],d=[],f=[],g=(L,D,O)=>u.push({p:new P(L,c(L,D),D),h:O,taken:null}),x=(L,D)=>{let O=1e9;for(let H of Wi)O=Math.min(O,Math.hypot(L-H.x,D-H.z)-H.r);return O},m=2048,p=m/Xi,M=document.createElement("canvas");M.width=M.height=m;let v=M.getContext("2d",{willReadFrequently:!0}),y=L=>(L+Tc)*p;{let D=v.createImageData(512,512),O=document.createElement("canvas");O.width=O.height=512;for(let H=0;H<512;H++)for(let X=0;X<512;X++){let it=(X+.5)/512*Xi-Tc,$=(H+.5)/512*Xi-Tc,Z=e.fbm(it/60,$/60,3),J=Math.hypot(c(it+3,$)-c(it-3,$),c(it,$+3)-c(it,$-3))/6,et=Ls(.42,.65,J),Ft=(H*512+X)*4,S=0;for(let F of bu)S=Math.max(S,1-Ls(.8,1.15,Math.hypot((it-F[0])/F[2],($-F[1])/F[3])));let N=116+Z*36,B=121+Z*22,k=74+Z*16;D.data[Ft]=(N+(124-N)*et)*(1-S*.32),D.data[Ft+1]=(B+(116-B)*et)*(1-S*.34),D.data[Ft+2]=(k+(98-k)*et)*(1-S*.2),D.data[Ft+3]=255}O.getContext("2d").putImageData(D,0,0),v.imageSmoothingQuality="high",v.drawImage(O,0,0,m,m)}let C=(L,D,O=0)=>Zo.find(H=>Math.abs(L-H[0])<H[2]/2-O&&Math.abs(D-H[1])<H[3]/2-O);for(let[L,D,O,H,X]of Zo){let it=y(L-O/2),$=y(D-H/2);if(v.fillStyle=lx[X],v.globalAlpha=.93,v.fillRect(it,$,O*p,H*p),v.globalAlpha=1,X!=="pasture"){let Z=O<H,J=Math.round((Z?O:H)/2.2);for(let et=0;et<J;et++)v.fillStyle=et%2?"rgba(255,240,190,.09)":"rgba(40,25,5,.16)",Z?v.fillRect(it+et*O*p/J,$,O*p/J*.55,H*p):v.fillRect(it,$+et*H*p/J,O*p,H*p/J*.55)}}v.lineJoin=v.lineCap="round";let E=(L,D,O,H)=>{v.strokeStyle=O,v.lineWidth=D*p,v.setLineDash(H?H.map(X=>X*p):[]),v.beginPath(),L.forEach((X,it)=>v[it?"lineTo":"moveTo"](y(X[0]),y(X[1]))),v.stroke()};for(let[L,D]of $o)E(D,L+3.4,"rgba(128,112,82,.55)");v.fillStyle="#8f8a7e";for(let L of Wi)if(L.n==="town")v.fillRect(y(-104),y(-7.5),208*p,15*p),v.fillRect(y(32),y(-104),16*p,104*p),v.fillRect(y(-42),0+y(0),16*p,104*p),v.fillRect(y(-21),y(-25),42*p,48*p);else{let D=v.createRadialGradient(y(L.x),y(L.z),4,y(L.x),y(L.z),L.r*p);D.addColorStop(0,"rgba(133,115,84,.95)"),D.addColorStop(.6,"rgba(128,112,80,.6)"),D.addColorStop(1,"rgba(120,110,70,0)"),v.fillStyle=D,v.fillRect(y(L.x-L.r),y(L.z-L.r),2*L.r*p,2*L.r*p)}for(let[L,D]of $o)L>4?E(D,L,"#5d5e5e"):(E(D,L,"#8d7a58"),E(D,.8,"#7b8148"));E($o[0][1],.22,"#d9d6c6",[3,4]),v.setLineDash([]),v.strokeStyle="rgba(70,66,58,.35)",v.lineWidth=1;for(let L=0;L<=21;L++)v.beginPath(),v.moveTo(y(-21+L*2),y(4)),v.lineTo(y(-21+L*2),y(23)),v.moveTo(y(-21+L*2),y(-25)),v.lineTo(y(-21+L*2),y(-4)),v.stroke();let T=v.getImageData(0,0,m,m).data,A=new Dn(M);A.colorSpace=We,A.anisotropy=8,l.mesh.material.dispose(),l.mesh.material=Ec(new Me({map:A}),.42,.42),r.add(l.mesh);let b=new Ps,_=new Ps,R=(L,D,O,H,X,it,$)=>h.add(Object.assign({x0:L,x1:D,y0:O,y1:H,z0:X,z1:it},$)),V=(L,D)=>"#"+new Vt(L).multiplyScalar(D).getHexString(),z=(L,D,O,H)=>{let X=($,Z)=>H===0?[L+$,D+Z]:H===1?[L+Z,D-$]:H===2?[L-$,D-Z]:[L-Z,D+$];return{T:X,bx:($,Z,J,et,Ft,S,N,B)=>{let k=X($,Ft),F=X(Z,S),Q=Math.min(k[0],F[0]),ht=Math.max(k[0],F[0]),lt=Math.min(k[1],F[1]),ft=Math.max(k[1],F[1]);N&&b.box(Q,ht,O+J,O+et,lt,ft,N,J>1),B&&R(Q,ht,O+J,O+et,lt,ft,B===!0?null:B)},v:($,Z,J)=>{let et=X($,J);return[et[0],O+Z,et[1]]}}},G=(L,D,O,H,X,it,$,Z,J,et,Ft,S)=>{let N=(k,F,Q,ht,lt,ft,Rt=0)=>D==="x"?L.bx(k,F,Q,ht,X-Rt,it+Rt,lt,ft):L.bx(X-Rt,it+Rt,Q,ht,k,F,lt,ft),B=O;for(let k of et.slice().sort((F,Q)=>F.c-Q.c)){let F=k.c-k.w/2,Q=k.c+k.w/2;if(F>B&&N(B,F,$,$+Z,J,!0),k.y0>0&&N(F,Q,$,$+k.y0,J,!0),k.y1<Z&&N(F,Q,$+k.y1,$+Z,J,!0),B=Q,Ft){let ht=Ft.c;if(N(F-.12,F,$+k.y0,$+k.y1+.12,ht,null,.04),N(Q,Q+.12,$+k.y0,$+k.y1+.12,ht,null,.04),N(F,Q,$+k.y1,$+k.y1+.12,ht,null,.04),k.y0>0&&N(F-.15,Q+.15,$+k.y0-.09,$+k.y0,ht,null,.09),k.y0>0&&Ft.sh)for(let[lt,ft]of[[F-.12-k.w*.5,F-.14],[Q+.14,Q+.12+k.w*.5]]){let Rt=S>0?it:X-.07,Ht=Rt+.07;D==="x"?L.bx(lt,ft,$+k.y0-.02,$+k.y1+.05,Rt,Ht,Ft.sh):L.bx(Rt,Ht,$+k.y0-.02,$+k.y1+.05,lt,ft,Ft.sh)}}}B<H&&N(B,H,$,$+Z,J,!0)},tt=(L,D,O,H,X,it,$,Z=.45)=>{let J=D/2,et=O/2,Ft=Z*X/et,S=_,N=lt=>lt/2.4,B=[[-J-Z,H-Ft,et+Z],[J+Z,H-Ft,et+Z],[J+Z,H+X,0],[-J-Z,H+X,0]].map(lt=>L.v(...lt)),k=[[J+Z,H-Ft,-et-Z],[-J-Z,H-Ft,-et-Z],[-J-Z,H+X,0],[J+Z,H+X,0]].map(lt=>L.v(...lt)),F=Math.hypot(et,X),Q=[[0,0],[N(D),0],[N(D),N(F)],[0,N(F)]];S.quad(...B,it,Q),S.quad(...k,it,Q);let ht=lt=>[lt[0],lt[1]-.12,lt[2]];S.quad(...B.map(ht).reverse(),V(it,.5),Q),S.quad(...k.map(ht).reverse(),V(it,.5),Q),b.tri(L.v(-J,H,-et),L.v(-J,H,et),L.v(-J,H+X-.1,0),$),b.tri(L.v(J,H,et),L.v(J,H,-et),L.v(J,H+X-.1,0),$),L.bx(-J,J,H,H+X*.55,-et*.5,et*.5,null,!0)},q=3.05,j=.3,K=(L,D=1.1)=>({c:L,w:D,y0:.95,y1:2.2}),vt=L=>({c:L,w:1.6,y0:0,y1:2.25});function _t(L,D,O){for(let[H,X]of[[-D/2-.7,-O/2+.9],[D/2+.7,O/2-.9],[-D/2+.9,O/2+.7],[D/2-.9,-O/2-.7],[D/2+.7,-O/2+.9],[-D/2-.7,O/2-.9]]){let it=L.T(H,X);g(it[0],it[1],3)}}function Ct(L,D,O){let H=L.T(-D/2,-O/2),X=L.T(D/2,O/2);d.push({x0:Math.min(H[0],X[0]),x1:Math.max(H[0],X[0]),z0:Math.min(H[1],X[1]),z1:Math.max(H[1],X[1])})}let Gt=(L,D,O,H,X,it=1.2)=>(X%2&&([O,H]=[H,O]),d.some($=>L-O/2-it<$.x1&&L+O/2+it>$.x0&&D-H/2-it<$.z1&&D+H/2+it>$.z0));function ne(L,D,O,H,X,it,$){let Z=z(L,D,c(L,D)+.02,O),J=H/2,et=X/2,Ft=it>1,S=.12+it*q,N={c:$.trim,sh:$.sh};Ct(Z,H,X),_t(Z,H,X),Z.bx(-J,J,-1.2,.12,-et,et,$.floor||"#7d6248",{walk:!0}),Z.bx(-J-.06,J+.06,-1.2,.5,et,et+.06,$.base),Z.bx(-J-.06,J+.06,-1.2,.5,-et-.06,-et,$.base),Z.bx(-J-.06,-J,-1.2,.5,-et,et,$.base),Z.bx(J,J+.06,-1.2,.5,-et,et,$.base);let B=-J+2.5+Math.floor(n()*(H-5)),k=[];for(let lt=-J+1.6;lt<=J-1.5;lt+=2.4)k.push(lt);let F=.5*(n()<.5?-1:1),Q=-J+j+1.2,ht=-et+j;for(let lt=0;lt<it;lt++){let ft=.12+lt*q,Rt=lt?k.map(te=>K(te)):[vt(B),...k.filter(te=>Math.abs(te-B)>2.05).map(te=>K(te))],Ht=lt||!Ft?k.map(te=>K(te)).filter(te=>lt||Math.abs(te.c-F)>2):k.filter(te=>te>Q+4.4).map(te=>K(te));if(!lt){let te=Ft?J-2.5+J%1:F,Zt=Ht.filter(Tt=>Math.abs(Tt.c-te)>2.05);Ht.length=0,Ht.push(vt(te),...Zt)}G(Z,"x",-J,J,et-j,et,ft,q,$.wall,Rt,N,1),G(Z,"x",-J,J,-et,-et+j,ft,q,$.wall,Ht,N,-1);let kt=X>7?[K(et*.4),K(-et*.4+(Ft?.6:0))]:[K(.2)];if(G(Z,"z",-et+j,et-j,-J,-J+j,ft,q,$.wall,kt,N,-1),G(Z,"z",-et+j,et-j,J-j,J,ft,q,$.wall,kt,N,1),!lt){for(let te of Rt.concat(Ht.map(Zt=>({...Zt,r:1}))))if(te.y0){let Zt=Z.T(te.c,te.r?-et+j+.7:et-j-.7);g(Zt[0],Zt[1],.95)}for(let te of kt)for(let Zt of[-1,1]){let Tt=Z.T(Zt*(J-j-.7),te.c);g(Tt[0],Tt[1],.95)}}let ae=ft+q-.2,le=ft+q,me="#8a6c4c";if(Ft&&lt===0){let te=Q+2.95,Zt=ht+1.35;Z.bx(-J+j,Q,ae,le,-et+j,et-j,me,{walk:!0}),Z.bx(te,J-j,ae,le,-et+j,et-j,me,{walk:!0}),Z.bx(Q,te,ae,le,Zt,et-j,me,{walk:!0});for(let Tt=0;Tt<9;Tt++)Z.bx(Q+Tt*.31,Q+(Tt+1)*.31+.02,.12,.12+(Tt+1)*.31,ht,Zt,Tt%2?"#7a5c40":"#84664a",{walk:!0});Z.bx(Q,te,le+.8,le+.88,Zt,Zt+.07,"#5d442e");for(let Tt=0;Tt<4;Tt++)Z.bx(Q+Tt*.95,Q+Tt*.95+.06,le,le+.8,Zt,Zt+.06,"#5d442e");Z.bx(Q,te,le,le+.9,Zt,Zt+.07,null,!0)}else Z.bx(-J+j,J-j,ae,le,-et+j,et-j,me,{walk:!0})}{let lt=J-1.7,ft=et-1.9;if(Math.abs(lt-B)>2.2){Z.bx(lt-.7,lt+.7,.84,.92,ft-.45,ft+.45,"#6e5034");for(let[Rt,Ht]of[[-.6,-.36],[.54,-.36],[-.6,.3],[.54,.3]])Z.bx(lt+Rt,lt+Rt+.07,.12,.84,ft+Ht,ft+Ht+.07,"#5b412a");Z.bx(lt-.7,lt+.7,.12,.92,ft-.45,ft+.45,null,!0)}}if($.flat)Z.bx(-J-.2,J+.2,S,S+.25,-et-.2,et+.2,V($.wall,.8),{walk:!0});else{tt(Z,H,X,S,X*.42,$.roof,$.wall);let lt=J*.55;Z.bx(lt-.35,lt+.35,S,S+X*.42+.7,-et*.35-.35,-et*.35+.35,"#8a5a44")}}function at(L,D,O,H=12,X=18){let it=z(L,D,c(L,D)+.02,O),$=H/2,Z=X/2,J="#7c4a34",et={c:.5,w:4,y0:0,y1:3.4};Ct(it,H,X),_t(it,H,X),it.bx(-$,$,-1.2,.08,-Z,Z,"#8b7a58",{walk:!0});for(let[S,N,B]of[[Z-j,Z,1],[-Z,-Z+j,-1]])G(it,"x",-$,$,S,N,.08,4.2,J,[et],{c:"#d8d2c2"},B);for(let[S,N,B]of[[-$,-$+j,-1],[$-j,$,1]])G(it,"z",-Z+j,Z-j,S,N,.08,4.2,J,[K(-4),K(4)],{c:"#d8d2c2"},B);let Ft=z(L,D,c(L,D)+.02,(O+1)%4);tt(Ft,X,H,4.28,3.6,"#6d5a52",J);for(let[S,N]of[[-$+1.6,-4],[-$+1.6,-2.5],[$-1.6,3],[$-1.6,4.6]])it.bx(S-.9,S+.9,.08,1.2,N-.7,N+.7,"#c2a255",!0);{let S=it.T(-$+1.6,-1);g(S[0],S[1],1.2);let N=it.T($-1.6,1.6);g(N[0],N[1],1.2)}}let mt=(L,D,O,H,X=1.05,it="#8f897b",$=.45)=>{let Z=L===O,J=Math.abs(Z?H-D:O-L),et=Math.max(1,Math.round(J/4)),Ft=Math.sign(Z?H-D:O-L)*J/et;for(let S=0;S<et;S++){let N=(Z?D:L)+Ft*S,B=N+Ft,k=Math.min(N,B),F=Math.max(N,B),Q=(k+F)/2,ht=Z?L:Q,lt=Z?Q:D;if(s(ht,lt)<1.2||Gt(ht,lt,Z?1:4,Z?4:1,0,0))continue;let ft=c(ht,lt),Rt=Z?[L-$/2,L+$/2,k,F]:[k,F,D-$/2,D+$/2];b.box(Rt[0],Rt[1],ft-.8,ft+X,Rt[2],Rt[3],it),b.box(Rt[0]-.05,Rt[1]+.05,ft+X,ft+X+.09,Rt[2]-.05,Rt[3]+.05,V(it,.82)),R(Rt[0],Rt[1],ft-1,ft+X+.05,Rt[2],Rt[3]);for(let Ht of[-1,1])g(Z?L+Ht*.85:Q,Z?Q:D+Ht*.85,X)}},Nt=(L,D,O,H,X,it)=>{if(Gt(L,D,O,H,0,.3))return;let $=c(L,D);b.box(L-O/2,L+O/2,$-.5,$+X,D-H/2,D+H/2,it),R(L-O/2,L+O/2,$-1,$+X,D-H/2,D+H/2);for(let[Z,J]of[[O/2+.7,0],[-O/2-.7,0],[0,H/2+.7],[0,-H/2-.7]])g(L+Z,D+J,X);return $},xt=(L,D,O)=>{for(let it=0;it<4;it++)for(let $=0;$<6-it%2;$++){let Z=-1.7+($+it%2*.5)*.5666666666666667,J=c(L,D)+it*.25;O?b.box(L-.28,L+.28,J,J+.24,D+Z+.02,D+Z+3.4/6-.02,$%2?"#a3946c":"#958660"):b.box(L+Z+.02,L+Z+3.4/6-.02,J,J+.24,D-.28,D+.28,$%2?"#a3946c":"#958660")}let X=c(L,D);O?R(L-.3,L+.3,X-1,X+1,D-3.4/2,D+3.4/2):R(L-3.4/2,L+3.4/2,X-1,X+1,D-.3,D+.3);for(let it of[-1,1])g(O?L+it:L,O?D:D+it,1)},Wt=(L,D,O,H)=>{if(Gt(L,D,O?2:4.4,O?4.4:2,0,.4))return;let X=z(L,D,c(L,D),O?0:1);X.bx(-.9,.9,.35,.95,-2.1,2.1,H),X.bx(-.78,.78,.95,1.45,-1.1,1,"#22262a"),X.bx(-.8,.8,1.42,1.5,-.95,.85,H);for(let it of[-.86,.66])for(let $ of[-1.5,1.05])X.bx(it,it+.2,0,.62,$,$+.62,"#1b1b1b");X.bx(-.9,.9,-.5,1.4,-2.1,2.1,null,!0);for(let[it,$]of[[1.6,0],[-1.6,0],[0,2.8],[0,-2.8]]){let Z=X.T(it,$);g(Z[0],Z[1],1.3)}},Kt=["#d9cdb4","#cdbb98","#d3c6bb","#c6a58a","#bfc3b8","#dcd6c8"],$t=["#9a6450","#8d5c4a","#85604f","#6a6b6e"],he=["#4d6b58","#4b5f77","#7a3d33","#5b4a3a",null],rt=L=>L[Math.floor(n()*L.length)],gt=()=>({wall:rt(Kt),roof:rt($t),trim:"#e9e4d6",sh:rt(he),base:"#857d70"}),U=(L,D,O,H,X,it)=>{let $=D;for(;$<O;){let Z=rt([8,8,10,10,12]),J=Math.round($+Z/2),et=L==="x"?J:H,Ft=L==="x"?H:J,S=8;if(J+Z/2>O)break;if(it.some(([N,B])=>J+Z/2>N&&J-Z/2<B)){$+=2;continue}Gt(et,Ft,Z,S,X)||ne(et,Ft,X,Z,S,n()<.6?2:1,gt()),$=J+Z/2+rt([2,3,4])}};{let L=z(0,-38,c(0,-38)+.02,0),D="#b9b1a0";Ct(L,12,22),_t(L,12,22),L.bx(-6,6,-1.2,.12,-11,11,"#8b8578",{walk:!0});let O=Z=>({c:Z,w:1.2,y0:1.5,y1:5}),H={c:"#d8d2c2"};G(L,"x",-6,6,11-j,11,.12,7,D,[{c:.5,w:2.4,y0:0,y1:3.2}],H,1),G(L,"x",-6,6,-11,-11+j,.12,7,D,[vt(3.5)],H,-1);for(let[Z,J,et]of[[-6,-6+j,-1],[6-j,6,1]])G(L,"z",-11+j,11-j,Z,J,.12,7,D,[-7,-2.5,2,6.5].map(O),H,et);tt(z(0,-38,c(0,-38)+.02,1),22,12,7.12,5.6,"#5a5b60",D);for(let Z=0;Z<5;Z++)for(let J of[-1,1])L.bx(J*3-1.5,J*3+1.5,.12,.95,-6+Z*2.6,-5.6+Z*2.6,"#6a4c32",!0);L.bx(-1.3,1.3,.12,1.1,-9.2,-8.4,"#cfc8b8",!0);let X=z(-9,-30,c(0,-38),0);Ct(X,6,6),_t(X,6,6),X.bx(-3,3,-1,19,-3,3,D,!0),X.bx(-3.2,3.2,12,12.4,-3.2,3.2,"#d8d2c2"),X.bx(-3.3,3.3,19,19.5,-3.3,3.3,"#d8d2c2");for(let Z of[-1,1])X.bx(-.8,.8,14,17.4,Z*3-.03,Z*3+.03,"#26282b"),X.bx(Z*3-.03,Z*3+.03,14,17.4,-.8,.8,"#26282b");let it=X.v(0,30,0),$=[[-3.5,3.5],[3.5,3.5],[3.5,-3.5],[-3.5,-3.5]].map(Z=>X.v(Z[0],19.5,Z[1]));for(let Z=0;Z<4;Z++)_.tri($[Z],$[(Z+1)%4],it,"#4f5358",[[0,0],[3,0],[1.5,4]])}ne(2,31,2,16,10,2,{wall:"#cbb894",roof:"#5e5f63",trim:"#efe9da",sh:"#4b5f77",base:"#857d70"});let Bt=[[-42,-26],[32,48]];U("x",-106,104,-12,0,[[-23,23],Bt[1]]),U("x",-106,104,12,2,[[-23,23],Bt[0]]),U("z",-104,-22,52,3,[]),U("z",-104,-22,28,1,[[-52,-24]]),U("z",22,104,-46,1,[]),U("z",42,104,-22,3,[]);for(let[L,D,O]of[[-78,-36,0],[-60,-52,1],[84,-34,0],[82,34,2],[66,44,2],[-82,38,2]])Gt(L,D,10,8,O)||ne(L,D,O,10,8,1+(n()<.4),gt());for(let[L,D,O,H]of[[-100,-24,-66,-24],[-100,-24,-100,-60],[62,-26,100,-26],[100,-26,100,-66],[-104,26,-64,26],[60,26,104,26],[104,26,104,60],[-62,60,-62,96],[16,44,16,80],[16,80,-12,80],[70,-50,70,-90]])mt(L,D,O,H);for(let[L,D,O,H]of[[-57,2,0,"#5b6a78"],[14,9,1,"#7a2f28"],[66,-2.2,0,"#3f4a44"],[41,-58,1,"#8a8a86"],[-35,62,1,"#6e6a52"],[-12,-14,0,"#30363c"],[91,2.4,0,"#4a3f36"]])Wt(L,D,O,H);for(let[L,D,O]of[[-22,1.5,1],[24,-1.5,1],[6,-12,0],[-8,12,0],[40,-24,0],[-34,26,0],[-88,0,1],[88,-1,1],[44,-88,0],[-30,90,0]])xt(L,D,O);Nt(4,11,3.2,3.2,.9,"#a8a294");for(let L=0;L<22;L++){let D=Math.round((n()-.5)*190),O=Math.round((n()-.5)*190);Math.hypot(D,O)<105&&s(D,O)>1.5&&Nt(D,O,1.1,1.1,1.1,rt(["#7a5c38","#86663f","#5c6a4c"]))}for(let L of[Wi[1],Wi[2]]){let{x:D,z:O}=L,H=L.n==="west farm"?1:-1;ne(D-H*16,O-18,0,12,8,2,{...gt(),wall:"#c9b79a"}),at(D+H*18,O+2,0),at(D-H*18,O+16,1,10,14),mt(D-30,O-32,D+30,O-32),mt(D-32,O-30,D-32,O+6),mt(D+32,O-30,D+32,O+30),xt(D,O-24,0),xt(D+H*3,O+24,0),Wt(D+H*4,O-8,1,"#8c3b2c");let X=c(D,O),it=[];for(let J=0;J<12;J++)it.push([Math.cos(J/6*Math.PI)*2.2,-Math.sin(J/6*Math.PI)*2.2]);let $=D+H*30,Z=O-14;for(let J=0;J<12;J++){let et=it[J],Ft=it[(J+1)%12];b.quad([$+et[0],X-1,Z+et[1]],[$+Ft[0],X-1,Z+Ft[1]],[$+Ft[0],X+9,Z+Ft[1]],[$+et[0],X+9,Z+et[1]],"#a9adad"),b.tri([$+et[0],X+9,Z+et[1]],[$+Ft[0],X+9,Z+Ft[1]],[$,X+11,Z],"#8d9293")}R($-1.9,$+1.9,X-1,X+10,Z-1.9,Z+1.9)}for(let[L,D,O,H]of[[-284,-276,1,10],[-256,-278,0,8],[-250,-242,3,10],[-286,-244,1,8],[-268,-302,0,12]])ne(L,D,O,H,8,1+(n()<.5),gt());mt(-300,-290,-300,-236),mt(-240,-290,-240,-256),xt(-268,-258,0);{let L={wall:"#8f938c",trim:"#7c807a",sh:null,base:"#7c807a",floor:"#7f827d",flat:!0};ne(188,-302,0,8,6,1,L),ne(214,-298,3,8,6,1,L);let D=c(200,-290),O="#b9bcbc";for(let[H,X]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.box(200+H-.09,200+H+.09,D-1,D+34,-290+X-.09,-290+X+.09,O);for(let H=2;H<34;H+=2.5)b.box(199,201,D+H,D+H+.09,-291.05,-290.95,H%5?O:"#a8412f"),b.box(199,201,D+H,D+H+.09,-289.05,-288.95,O),b.box(198.95,199.05,D+H,D+H+.09,-291,-289,O),b.box(200.95,201.05,D+H,D+H+.09,-291,-289,H%5?O:"#a8412f");R(198.9,201.1,D-1,D+3,-291.1,-288.9);for(let[H,X,it]of[[186,-276,0],[198,-272,0],[212,-277,0],[178,-290,1],[178,-302,1],[226,-288,1],[194,-314,0],[208,-313,0]])xt(H,X,it);for(let[H,X]of[[206,-284],[193,-289],[204,-304]])Nt(H,X,1.4,1.4,1.2,"#5c6a4c")}for(let L of Zo)if(L[4]==="barley"||L[4]==="pasture")for(let D=0;D<7;D++){let O=Math.round(L[0]+(n()-.5)*(L[2]-16)),H=Math.round(L[1]+(n()-.5)*(L[3]-16));x(O,H)>4&&s(O,H)>3&&Nt(O,H,1.5,1.3,1.25,"#b99a50")}let pt=[],Lt=(L,D)=>{if(x(L,D)<6||s(L,D)<3||Gt(L,D,4,4,0))return;let O=c(L,D),H=n();if(H<.55){let X=.8+n()*.55;pt.push({x:L,y:O+.25,z:D,s:X,sy:X*.95,r:n()*6,c:rt(["#8d897e","#7f7c73","#979183"])}),R(L-X,L+X,O-1,O+X*1.05,D-X,D+X);for(let[it,$]of[[X+.7,0],[-X-.7,0],[0,X+.7],[0,-X-.7]])g(L+it,D+$,1)}else{let X=n()<.5,it=2.4+n(),$=H<.8?.75:1,Z=H<.8?"#6d5941":"#7d7050",J=H<.8?.35:.7,et=X?[L-J,L+J,D-it,D+it]:[L-it,L+it,D-J,D+J];b.box(et[0],et[1],O-.4,O+$,et[2],et[3],Z),R(et[0],et[1],O-1,O+Math.max($,.85),et[2],et[3]);for(let Ft of[-1,1])for(let S of[-1.3,0,1.3])g(X?L+Ft*(J+.7):L+S,X?D+S:D+Ft*(J+.7),1)}};for(let L=0;L<330;L++)Lt((n()-.5)*1060,(n()-.5)*1060);for(let L of Wi.slice(1))for(let D=0;D<26;D++){let O=n()*6.283,H=L.r+8+n()*95;Lt(L.x+Math.cos(O)*H,L.z+Math.sin(O)*H)}for(let L=0;L<46;L++){let D=n()*6.283,O=128+n()*80;Lt(Math.cos(D)*O,Math.sin(D)*O)}let Mt=[],Xt=[],Dt=[],I=new Uint8Array(120*120),w=["#6b7d46","#77874c","#637542","#828c52"],Y=["#4c6446","#465d42","#556c4a"],st=(L,D,O,H,X)=>{x(D,O)<2&&L!==Xt||s(D,O)<2.2||Gt(D,O,2,2,0,1)||(L.push({x:D,y:c(D,O)-.15,z:O,s:H,sy:H*(.88+n()*.3),r:n()*6.3,c:X}),f.push({x:D,z:O,r:.34*H}))};for(let[L,D,O,H]of Zo)for(let[X,it,$,Z]of[[L-O/2,D-H/2,L+O/2,D-H/2],[L-O/2,D+H/2,L+O/2,D+H/2],[L-O/2,D-H/2,L-O/2,D+H/2],[L+O/2,D-H/2,L+O/2,D+H/2]]){if(n()<.22)continue;let J=X===$,et=J?Z-it:$-X,Ft=Math.floor(et/4),S=Math.floor(n()*Ft);if(n()<.25){J?mt(X,it+2,X,it+et*.6):mt(X+2,it,X+et*.6,it);continue}for(let B=0;B<Ft;B++){if(Math.abs(B-S)<2||B%11===5)continue;let k=J?X:X+B*4+2,F=J?it+B*4+2:it;if(s(k,F)<4||x(k,F)<3||Gt(k,F,5,5,0))continue;let Q=c(k,F),ht=1.5;R(J?k-.6:k-2,J?k+.6:k+2,Q-1,Q+ht,J?F-2:F-.6,J?F+2:F+.6);for(let lt of[-1.2,1.2])g(J?k+lt:k,J?F:F+lt,ht);for(let lt=0;lt<4;lt++){let ft=-1.6+lt*1.05;Mt.push({x:J?k+(n()-.5)*.4:k+ft,y:Q+.55,z:J?F+ft:F+(n()-.5)*.4,s:.95+n()*.3,sy:1+n()*.35,r:n()*6,c:rt(w)})}B%4===1&&n()<.6&&st(Xt,J?k+1.4:k,J?F:F+1.4,.9+n()*.6,rt(w))}}for(let[L,D,O,H]of bu){let X=Math.floor(Math.PI*O*H/(t?85:150));for(let it=0;it<X;it++){let $=n()*6.283,Z=Math.sqrt(n()),J=L+Math.cos($)*Z*O,et=D+Math.sin($)*Z*H;Math.max(Math.abs(J),Math.abs(et))>585||C(J,et,-3)||(n()<.45?st(Dt,J,et,1.1+n()*.7,rt(Y)):st(Xt,J,et,.9+n()*.6,rt(w)),n()<.3&&s(J,et)>3&&Mt.push({x:J+2,y:c(J+2,et)+.25,z:et,s:.6+n()*.5,r:n()*6,c:rt(w)}))}for(let it=0;it<120;it++)for(let $=0;$<120;$++)Math.hypot(($*10-595-L)/O,(it*10-595-D)/H)<.95&&(I[it*120+$]=1)}for(let L=0;L<26;L++){let D=(n()-.5)*220,O=(n()-.5)*220;Math.hypot(D,O)<118&&st(Xt,D,O,.8+n()*.4,rt(w))}for(let L=0;L<150;L++){let D=(n()-.5)*1100,O=(n()-.5)*1100;!C(D,O,-2)&&x(D,O)>5&&st(Xt,D,O,.8+n()*.7,rt(w))}let ut=(L,D,O,H,X)=>{let it=new Mo(H,X).toNonIndexed(),$=it.attributes.position,Z=it.attributes.normal;for(let J=0;J<$.count;J++){let et=$.getX(J),Ft=$.getY(J),S=$.getZ(J),N=Math.hypot(et,Ft,S),B=1+.16*Math.sin(et*9+Ft*7+S*11+L*5);Z.setXYZ(J,et/N,Ft/N,S/N),$.setXYZ(J,L+et*B,D+Ft*.86*B,O+S*B)}return it},ot=(L,D)=>{let O=[],H=[],X=[],it=new Vt,$=L.length?Math.max(...L.map(et=>et[1]+et[3])):1;for(let et of L){let Ft=ut(...et,et[4]||0),S=Ft.attributes.position,N=Ft.attributes.normal;for(let B=0;B<S.count;B++){O.push(S.getX(B),S.getY(B),S.getZ(B)),H.push(N.getX(B),N.getY(B),N.getZ(B));let k=.5+.62*dr((S.getY(B)-et[1]+et[3])/(2*et[3]),0,1)*(.7+.3*S.getY(B)/$);X.push(k,k,k)}}for(let et of D){let Ft=et.attributes.position,S=et.attributes.normal,N=et.userData.c;it.set(N||"#8a7a68");for(let B=0;B<Ft.count;B++)O.push(Ft.getX(B),Ft.getY(B),Ft.getZ(B)),H.push(S.getX(B),S.getY(B),S.getZ(B)),X.push(it.r,it.g,it.b)}let Z=new Ae,J=(et,Ft)=>Z.setAttribute(et,new ve(new Float32Array(Ft),3));return J("position",O),J("normal",H),J("color",X),Z},zt=(L,D,O)=>{let H=new Mn(L,D,O,5,1,!0).toNonIndexed();return H.translate(0,O/2,0),H},St=(L,D,O,H)=>{let X=new Qn(L,D,7,1,!0).toNonIndexed();return X.translate(0,O+D/2,0),X.userData.c="#"+new Vt(H,H,H).getHexString(),X},It=new Me({vertexColors:!0});r.add(ur(ot([[0,6,0,2.2,1],[1.7,4.4,.6,1.75],[-1.5,4.8,1,1.8],[.2,4.1,-1.7,1.7],[-1,3.6,-.6,1.3],[.6,3.5,1.7,1.3]],[zt(.2,.36,3.8)]),It,Xt,200),ur(ot([],[zt(.14,.26,2.4),St(1.9,3.4,1.5,.62),St(1.5,3,3.5,.8),St(1.05,2.8,5.3,1)]),It,Dt,200),ur(ot([[0,0,0,1]],[]),It,Mt,200,t));{let L=new Ms(1,0);L.scale(1.15,.85,1.05);let D=L.attributes.position.count;L.setAttribute("color",new ve(new Float32Array(D*3).fill(1),3)),r.add(ur(L,new Me({vertexColors:!0,flatShading:!0}),pt,200))}let ie=document.createElement("canvas");ie.width=ie.height=128;let dt=ie.getContext("2d");dt.fillStyle="#d9d9d9",dt.fillRect(0,0,128,128);for(let L=0;L<8;L++)for(let D=-1;D<8;D++){let O=D*16+L%2*8,H=L*16,X=196+Math.floor(n()*60);dt.fillStyle=`rgb(${X},${X},${X})`,dt.fillRect(O+.5,H,15,15),dt.fillStyle="rgba(0,0,0,.42)",dt.fillRect(O,H+13.5,16,2.5),dt.fillStyle="rgba(0,0,0,.2)",dt.fillRect(O,H,1,16)}let Ut=new Dn(ie);Ut.wrapS=Ut.wrapT=Ui,Ut.colorSpace=We,Ut.anisotropy=4,r.add(b.mesh(Ec(new Me({vertexColors:!0}),.5,.26)),_.mesh(new Me({vertexColors:!0,map:Ut})));let Yt=(L,D)=>{let O=(dr(Math.floor(y(D)),0,m-1)*m+dr(Math.floor(y(L)),0,m-1))*4;return[T[O],T[O+1],T[O+2]]},qt=8,Pt=t?5:3,oe=t?70:45,Qt=(2*Pt+1)**2*oe,ye=new Ps,W=[];for(let L=0;L<8;L++){let D=L*.785+.3,O=Math.cos(D*2.3)*.36,H=Math.sin(D*3.1)*.36,X=.02,it=.17+L%3*.08,$=Math.cos(D)*.1,Z=Math.sin(D)*.1;ye.tri([O-Math.cos(D)*X,0,H-Math.sin(D)*X],[O+Math.cos(D)*X,0,H+Math.sin(D)*X],[O+$,it,H+Z],"#ffffff"),W.push(.72,.72,1.3)}let wt=ye.geo(),nt=wt.attributes.normal,ct=wt.attributes.color;for(let L=0;L<nt.count;L++)nt.setXYZ(L,0,1,0),ct.setXYZ(L,W[L],W[L],W[L]);let At=new Me({vertexColors:!0,side:Ke});At.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))};let bt=new vn(wt,At,Qt);bt.frustumCulled=!1,bt.receiveShadow=t,bt.count=0,r.add(bt);let jt=new ce,Ee=new Pe,ke=new P,fe=new P,ln=new P(0,1,0),pn=new Vt,Ds=1e9,Us=1e9;function kn(L){let D=Math.floor(L.x/qt),O=Math.floor(L.z/qt);if(D===Ds&&O===Us)return;Ds=D,Us=O;let H=0,X=(D+.5)*qt,it=(O+.5)*qt,$=(Pt+.5)*qt;for(let Z=O-Pt;Z<=O+Pt;Z++)for(let J=D-Pt;J<=D+Pt;J++){let et=Hi((J+500)*1009+(Z+500)*9176);for(let Ft=0;Ft<oe;Ft++){let S=(J+et())*qt,N=(Z+et())*qt,B=et()*6.28,k=et(),F=Math.hypot(S-X,N-it)/$;if(F>1||Math.abs(S)>595||Math.abs(N)>595)continue;let Q=C(S,N),ht=Yt(S,N);if(ht[0]-ht[2]<24||ht[1]<ht[0]-4&&!(Q&&Q[4]!=="plow")||Q&&Q[4]==="plow"||x(S,N)<0&&ht[1]<ht[0]||h.inside(ke.set(S,c(S,N)+.1,N)))continue;let lt=Q&&Q[4]!=="pasture",ft=(lt?1.5:1)*(.75+k*.6)*(1-Ls(.72,1,F));ft<.1||(jt.compose(ke.set(S,c(S,N)-.03,N),Ee.setFromAxisAngle(ln,B),fe.set(ft,ft*(lt?1.35:1),ft)),bt.setMatrixAt(H,jt),pn.setRGB(ht[0]/255*1.06,ht[1]/255*1.08,ht[2]/255,We),bt.setColorAt(H,pn),H++)}}bt.count=H,bt.instanceMatrix.needsUpdate=!0,bt.instanceColor&&(bt.instanceColor.needsUpdate=!0)}return r.add(new Ao(16774888,.75)),h.buildNav(),{size:Xi,terrain:l,world:h,coverPts:u,trees:f,veg:{g:I,n:120,c:10},prints:d,img:M,update:kn,fog:[1.6,1.75]}}var bn=(r,t,e)=>r<t?t:r>e?e:r,Re=(r,t)=>r+Math.random()*(t-r),Rc=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,pe=(r=0,t=0,e=0)=>new P(r,t,e),pr=pe(),Eu=pe(),fr=pe(),Ce=r=>r&&!r.dead&&!r.downed;function Jo(r,t,e){let n=t-r;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return r+bn(n,-e,e)}var re=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),cx=r=>!r.taken||!Ce(r.taken),Ko=r=>r.order&&r.order.type==="revive",bi=4,jo=class{constructor(t){this.M=t;let e=t.world,n=this.n=Math.floor(e.size/bi),i=this.cost=new Float32Array(n*n).fill(2.6);this.half=e.half,this.rep=new Int32Array(n*n).fill(-2),this.grid=new Map,this.g=new Float32Array(n*n),this.from=new Int32Array(n*n),this.seen=new Uint32Array(n*n),this.run=0,this.see=new Uint8Array(n*n),this.seeRun=new Uint32Array(n*n),this.budget=0;for(let o of t.coverPts){let a=Math.floor(o.p.x/8)+","+Math.floor(o.p.z/8);(this.grid.get(a)||this.grid.set(a,[]).get(a)).push(o);let l=Math.floor((o.p.x+this.half)/bi),c=Math.floor((o.p.z+this.half)/bi);for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++){let d=l+u,f=c+h;if(d<0||f<0||d>=n||f>=n)continue;let g=1+.42*Math.max(Math.abs(u),Math.abs(h));g<i[f*n+d]&&(i[f*n+d]=g)}}let s=t.map.veg;if(s)for(let o=0;o<n;o++)for(let a=0;a<n;a++)s.g[Math.min(s.n-1,Math.floor(o*bi/s.c))*s.n+Math.min(s.n-1,Math.floor(a*bi/s.c))]&&(i[o*n+a]=Math.min(i[o*n+a],1.1))}idx(t){let e=this.n,n=i=>bn(Math.floor((i+this.half)/bi),0,e-1);return n(t.z)*e+n(t.x)}spot(t){if(this.rep[t]!==-2)return this.rep[t];let e=this.M.world,n=this.n,i=(t%n+.5)*bi-this.half,s=((t/n|0)+.5)*bi-this.half,o=-1,a=1e9;for(let l=-2;l<2;l++)for(let c=-2;c<2;c++){let h=e.cellAt(i+c+.5,s+l+.5),u=c*c+l*l;!e.nav[h]&&u<a&&(a=u,o=h)}return this.rep[t]=o}at(t){let e=this.M.world;return pe(t%e.N+.5-e.half,0,(t/e.N|0)+.5-e.half)}coversNear(t,e){let n=[],i=Math.floor((t.x-e)/8),s=Math.floor((t.x+e)/8),o=Math.floor((t.z-e)/8),a=Math.floor((t.z+e)/8);for(let l=o;l<=a;l++)for(let c=i;c<=s;c++)for(let h of this.grid.get(c+","+l)||[])re(h.p,t)<e&&n.push(h);return n}route(t,e,n=[]){let i=this.n,s=this.M.world,o=++this.run,{g:a,from:l,seen:c,cost:h}=this,u=this.idx(t),d=this.idx(e),f=d%i,g=d/i|0,x=[],m=pe(),p=_=>Math.hypot(_%i-f,(_/i|0)-g)*1.25,M=(_,R)=>{let V=x.length;for(x.push([R,_]);V;){let z=V-1>>1;if(x[z][0]<=R)break;x[V]=x[z],V=z}x[V]=[R,_]},v=()=>{let _=x[0],R=x.pop(),V=x.length;if(V){let z=0;for(;;){let G=2*z+1;if(G>=V||(G+1<V&&x[G+1][0]<x[G][0]&&G++,x[G][0]>=R[0]))break;x[z]=x[G],z=G}x[z]=R}return _[1]},y=_=>{if(!n.length)return 0;if(this.seeRun[_]===o)return this.see[_];this.seeRun[_]=o;let R=this.spot(_),V=0;if(R>=0){let z=this.at(R);m.set(z.x,s.height(z.x,z.z)+1.1,z.z);for(let G of n)if(this.M.los(G,m)){V=1;break}}return this.see[_]=V};a[u]=0,l[u]=-1,c[u]=o,M(u,p(u));let C=u,E=p(u),T=0;for(;x.length&&T++<1500;){let _=v();if(_===d){C=_;break}let R=p(_);R<E&&(E=R,C=_);let V=_%i,z=_/i|0,G=this.spot(_),tt=G>=0?this.at(G):t;for(let q=-1;q<=1;q++)for(let j=-1;j<=1;j++){if(!j&&!q)continue;let K=V+j,vt=z+q;if(K<1||vt<1||K>=i-1||vt>=i-1)continue;let _t=vt*i+K,Ct=this.spot(_t);if(Ct<0)continue;let Gt=a[_]+(j&&q?1.414:1)*(h[_t]+y(_t)*3);if(c[_t]===o&&a[_t]<=Gt+.01)continue;let ne=this.at(Ct);s.clear(tt.x,tt.z,ne.x,ne.z)&&(c[_t]=o,a[_t]=Gt,l[_t]=_,M(_t,Gt+p(_t)))}}let A=[];for(let _=C;_>=0;_=l[_]){let R=this.spot(_);R>=0&&A.push(this.at(R))}A.reverse(),C===d&&A.push(pe(e.x,0,e.z)),A.length||A.push(pe(t.x,0,t.z)),A.length<2&&A.push(pe(e.x,0,e.z));let b=0;A[0].d=0;for(let _=1;_<A.length;_++)b+=re(A[_],A[_-1]),A[_].d=b;return A.len=b,A}peek(t,e){let n=this.M.world,i=t.p.y;if(this.M.los(pr.set(t.p.x,i+1.5,t.p.z),e))return{up:!0};let s=e.x-t.p.x,o=e.z-t.p.z,a=Math.hypot(s,o)||1,l=Math.random()<.5?1:-1;for(let c of[l,-l])for(let h of[.9,1.5,2.1]){let u=t.p.x-o/a*c*h,d=t.p.z+s/a*c*h;if(n.nav[n.cellAt(u,d)]||!n.clear(t.p.x,t.p.z,u,d))break;if(this.M.los(pr.set(u,i+1.35,d),e))return{x:u,z:d}}return null}pick(t,e,n,i,s=1e9,o=9){let a=[],l=this.M;for(let d of this.coversNear(e,n)){if(!cx(d)&&d.taken!==t)continue;let f=0;for(let g of i)re(d.p,g.eye)<o&&(f=1e3);f||i[0]&&re(d.p,i[0].eye)>s||a.push([re(d.p,t.pos)+re(d.p,e)*.5,d])}a.sort((d,f)=>d[0]-f[0]);let c=null,h=1e9,u=0;for(let[d,f]of a.slice(0,14)){let g=d,x=null;fr.set(f.p.x,f.p.y+.8,f.p.z);let m=!1;for(let p=0;p<i.length;p++)if(l.los(i[p].eye,fr)){if(!p){m=!0;break}g+=9}if(!m&&(i[0]&&(x=this.peek(f,i[0].eye),x||(g+=22)),g<h&&(h=g,c={c:f,pk:x}),x&&++u>=3))break}return c}},mr=class{constructor(t,e,n,i=e===1){this.mode=t,this.team=e,this.name=n,this.auto=i,this.members=[],this.contacts=new Map,this.order=i?"assault":"follow",this.anchor=pe(),this.thinkT=Math.random()*.5,this.threat=null,this.replanT=0,this.support=i&&Math.random()<.25,this.obj=null,this.objT=0,this.path=null,this.prog=0,this.turn="A",this.turnT=0,this.manT=Re(2,4),this.backT=0,this.alarm=0,this.start=0}add(t){t.squad=this,t.ft=this.members.length%2===0?"A":"B",this.members.push(t),this.start=Math.max(this.start,this.members.length)}alive(){return this.members.filter(Ce)}centroid(t){let e=this.alive();if(t.set(0,0,0),!e.length)return t;for(let n of e)t.add(n.pos);return t.divideScalar(e.length)}report(t,e){let n=this.mode.time,i=this.contacts.get(t);i||(i={unit:t,pos:t.pos.clone(),t:n,first:n,eye:pe()},this.contacts.set(t,i),this.auto||this.mode.callContact(e,t)),i.pos.copy(t.pos),t.eye(i.eye||(i.eye=pe())),i.t=i.los=n,this.alarm=n}give(t,e,n=!1){t.cover&&t.cover!==e.c&&(t.cover.taken=null),t.cover=e.c,e.c.taken=t,t.order={type:"cover",point:e.c.p,cover:e.c,pk:e.pk,dash:n},t.hide=Re(.2,.9),t.show=0}think(t){let e=this.mode,n=e.tac,i=e.time,s=this.alive();for(let[u,d]of this.contacts)d.eye||(d.eye=pe(d.pos.x,d.pos.y+1.4,d.pos.z)),(!Ce(u)||i-d.t>35)&&this.contacts.delete(u);if(!s.length)return;let o=this.centroid(pe()),a=[...this.contacts.values()].map(u=>[re(u.pos,o)+(i-u.t)*5,u]).sort((u,d)=>u[0]-d[0]).map(u=>u[1]);this.threat=a[0]||null,this.medics(s);let l=s.filter(u=>!Ko(u));if(!l.length)return;let c=l.reduce((u,d)=>u+d.supp,0)/l.length>.3,h=a.filter(u=>i-(u.los||-99)<13||i-u.t<13&&(c||re(u.pos,o)<55));h.length?this.fight(t,l,h.slice(0,3),o):this.travel(t,l,o)}medics(t){let e=this.mode,n=this.members.filter(i=>i.downed&&!i.dead);!this.auto&&e.player.downed&&!e.player.dead&&n.push(e.player);for(let i of n){if(i.medic&&Ce(i.medic)&&Ko(i.medic))continue;let s=null,o=70;for(let a of t){if(Ko(a))continue;let l=re(a.pos,i.pos)+a.supp*25;l<o&&(o=l,s=a)}s&&(i.medic=s,s.order={type:"revive",target:i},this.team===0&&e.callout(s,i===e.player?"Hang on, I'm coming to you!":`Man down! I've got ${i.name}.`))}}travel(t,e,n){let i=this.mode,s=i.tac,o=i.time,a=o-this.alarm<25;if(!this.auto&&this.order==="follow")return this.escort(e,a);if(this.objT-=t,this.auto?this.threat&&!this.support&&(!this.obj||re(this.obj,this.threat.pos)>30)&&o-this.threat.t<25?(this.obj=this.mode.world.place(this.threat.pos.clone()),this.path=null,this.held=!1,this.objT=30):(!this.obj||this.objT<=0)&&this.choose(n):(!this.obj||re(this.obj,this.anchor)>2)&&(this.obj=this.anchor.clone(),this.path=null),re(n,this.obj)<14||this.path&&this.prog>=this.path.len-1&&re(n,this.obj)<24){for(let d of e)if(!d.order||d.order.type!=="cover"&&d.order.type!=="kneel"||re(d.order.point,this.obj)>24){let f=s.pick(d,this.obj,18,this.guess(12));f?this.give(d,f):d.order={type:"kneel",point:this.ring(this.obj,e.indexOf(d),5)}}this.auto&&!this.held&&(this.held=!0,this.objT=this.support?Re(40,70):Re(8,16));return}if(!this.path){if(s.budget<=0)return;s.budget--,this.path=s.route(n,this.obj),this.prog=3,this.held=!1}let l=this.path,c=Math.max(...e.map(d=>d.order&&d.order.point?re(d.pos,d.order.point):0));if(!a){c<13&&(this.prog=Math.min(l.len,this.prog+3.7*t)),e.forEach((d,f)=>{d.order={type:"march",point:this.along(l,this.prog-f*5.5,(f%2?1:-1)*2.2)}});return}this.turnT+=t;let h=e.filter(d=>d.ft===this.turn),u=h.every(d=>d.order&&d.order.point&&re(d.pos,d.order.point)<1.3);if(!h.length||u&&this.turnT>1.2||this.turnT>8){this.turn=this.turn==="A"?"B":"A",this.turnT=0;let d=e.filter(g=>g.ft===this.turn);this.prog=Math.min(l.len,this.prog+(d.length===e.length?10:12));let f=this.along(l,this.prog,0);d.forEach((g,x)=>{let m=s.pick(g,f,9,this.guess(30));m?this.give(g,m,!0):g.order={type:"kneel",point:this.along(l,this.prog-x*4,x%2?2.5:-2.5),dash:!0}})}for(let d of e)if(!d.order||d.order.type==="march"){let f=s.pick(d,d.pos,9,this.guess(30));f?this.give(d,f):d.order={type:"kneel",point:d.pos.clone()}}}choose(t){let e=this.mode,n=e.tac,i=e.c;this.path=null,this.held=!1,this.objT=Re(55,85);let s,o=e.foesOf(this.team);if(this.team===1&&(e.enemyLeft<=3||e.time-(e.waveStart||0)>150)&&Ce(e.player))s=e.player.pos,this.objT=25,this.support=!1;else if(!this.visited)s=pe(i.x+Re(-38,38),0,i.z+Re(-38,38)+(this.team===1?-12:12)),this.visited=!0;else{let l=o.length?o[Math.floor(Math.random()*o.length)].pos:i,c=re(l,t)||1,h=this.support?bn((c-65)/c,0,1):bn((c-25)/c,.2,1);s=pe(t.x+(l.x-t.x)*h+Re(-22,22),0,t.z+(l.z-t.z)*h+Re(-22,22))}this.obj=e.world.place(pe(s.x,0,s.z))}escort(t,e){let n=this.mode,i=n.tac,s=n.player,o=Math.hypot(s.vel.x,s.vel.z)>1.5;this.calm=o?0:(this.calm||0)+.5,this.anchor.copy(s.pos),this.path=this.obj=null;let a=[[-4,4],[4,5],[-7,9],[7,10],[0,12],[-3,15]],l=Math.sin(s.yaw),c=Math.cos(s.yaw);t.forEach((h,u)=>{let d=a[u%6],f=pe(s.pos.x+d[0]*c+d[1]*l,0,s.pos.z-d[0]*l+d[1]*c),g=re(h.pos,s.pos);if(this.calm<1.5||g>26){h.order={type:"march",point:n.world.place(f),hurry:g>16};return}if(h.order&&(h.order.type==="cover"||h.order.type==="kneel")&&re(h.order.point,s.pos)<20)return;let x=i.pick(h,f,9,this.guess(40));x&&re(x.c.p,s.pos)>1.5?this.give(h,x):h.order={type:"kneel",point:n.world.place(f)}})}ring(t,e,n){let i=e*2.4;return this.mode.world.place(pe(t.x+Math.cos(i)*n,0,t.z+Math.sin(i)*n))}along(t,e,n){e=bn(e,0,t.len);let i=1;for(;i<t.length-1&&t[i].d<e;)i++;let s=t[i-1],o=t[i],a=o.d-s.d||1,l=bn((e-s.d)/a,0,1),c=(o.x-s.x)/a,h=(o.z-s.z)/a,u=this.mode.world,d=s.x+(o.x-s.x)*l,f=s.z+(o.z-s.z)*l,g=pe(d-h*n,0,f+c*n);return u.nav[u.cellAt(g.x,g.z)]||!u.clear(d,f,g.x,g.z)?pe(d,0,f):g}guess(t){let e=this.threat;if(e)return[e];let n=this.mode,i=this.centroid(Eu),s=n.c,o=Math.hypot(s.x-i.x,s.z-i.z),a=this.team===0?-1:1,l=o>30?(s.x-i.x)/o:0,c=o>30?(s.z-i.z)/o:a,h=i.x+l*(t+30),u=i.z+c*(t+30);return[{eye:pe(h,n.terrain.height(h,u)+1.5,u)}]}fight(t,e,n,i){let s=this.mode,o=s.tac,a=n[0],l=re(i,a.pos),c=s.player,h=this.auto?null:this.order==="follow"?c.pos:this.anchor;this.path=null,this.alarm=s.time,this.objT=Math.min(this.objT,20),this.auto&&!this.support&&(this.obj=a.pos.clone());let u=T=>T.order&&T.order.type==="cover";for(let T of e){T.chk=(T.chk||0)-t;let A=T.order,b=h?this.order==="follow"?24:18:0,_=!u(T);if(!_&&T.chk<=0&&(T.chk=Re(1.6,2.6),fr.set(A.cover.p.x,A.cover.p.y+.8,A.cover.p.z),s.los(a.eye,fr)?_=!0:!A.pk&&re(T.pos,A.point)<1.5?(A.pk=o.peek(A.cover,a.eye),!A.pk&&!this.support&&(_=!0,T.nudge=!0)):A.pk&&!A.pk.up&&!s.los(fr.set(A.pk.x,A.cover.p.y+1.35,A.pk.z),a.eye)&&(A.pk=o.peek(A.cover,a.eye)),b&&re(A.point,h)>b+5&&(_=!0)),!_||T.order&&T.order.type==="prone"&&T.chk>0)continue;let R=b&&re(T.pos,h)>b?h:T.pos,V=re(T.pos,a.pos);T.nudge&&!b&&V>25&&(R=pe(T.pos.x+(a.pos.x-T.pos.x)/V*11,0,T.pos.z+(a.pos.z-T.pos.z)/V*11)),T.nudge=!1;let z=o.pick(T,R,b&&R===h?14:17,n);z?this.give(T,z,!0):T.order={type:"prone",point:b&&R===h?this.ring(h,e.indexOf(T),6):T.pos.clone()},T.chk=Re(1.6,2.6)}this.backT-=t;let d=e.length;if(this.auto&&d<=this.start/2&&n.length>=d+1&&this.backT<=0&&s.enemyLeft>3){this.backT=60;let T=22/(l||1),A=s.world.place(pe(i.x-(a.pos.x-i.x)*T,0,i.z-(a.pos.z-i.z)*T)),b=!1;for(let _ of e){let R=o.pick(_,A,13,n);R&&(this.give(_,R,!0),b=!0)}if(b){this.manT=Re(12,18),this.team===0&&s.callout(e[0],"Falling back!");return}}let f=e.filter(T=>T.order.dash&&re(T.pos,T.order.point)>1.5);for(let T of e)T.coverFire=f.length>0&&!f.includes(T);this.manT-=t;let g=s.time-(s.lastHit||0)>25,x=this.auto?!this.support||g||l>80||s.enemyLeft<=3:this.order==="move"&&re(i,this.anchor)>9;if(this.manT>0||!x||f.length||o.budget<=0)return;if(e.reduce((T,A)=>T+A.supp,0)/d>(g?.8:.6)){this.manT=1;return}let p=e.filter(T=>T.ft===this.turn),M=p.length?p:e,v=pe();for(let T of M)v.add(T.pos);v.divideScalar(M.length),o.budget--;let y=a.pos;if(!this.auto)y=this.anchor;else if(this.turn==="B"&&l>30&&d>=3){this.side||(this.side=Math.random()<.5?1:-1,this.team===0&&s.callout(M[0],`Going ${this.side>0?"right":"left"}, cover me!`));let T=(a.pos.x-i.x)/l,A=(a.pos.z-i.z)/l,b=bn(l*.6,22,45);y=s.world.place(pe(a.pos.x-A*this.side*b-T*8,0,a.pos.z+T*this.side*b-A*8)),re(v,y)<12&&(y=a.pos)}let C=o.route(v,y,n.map(T=>T.eye)),E=0;for(let T of g?[24,16,11]:[17,11,24]){let A=this.along(C,Math.min(C.len,T),0);for(let b of M){if(b.order.dash&&re(b.pos,b.order.point)>1.5)continue;let _=o.pick(b,A,9,n,1e9,7);_&&_.c!==b.cover&&re(_.c.p,y)<re(b.pos,y)-3&&(this.give(b,_,!0),E++)}if(E)break}!E&&(l>24||!this.auto)&&M.forEach((T,A)=>{T.supp>.7||(T.cover&&(T.cover.taken=null,T.cover=null),T.order={type:"prone",point:this.along(C,Math.min(C.len,Re(10,14)),(A-(M.length-1)/2)*3.5),dash:!0},T.chk=Re(4,6.5),E++)}),this.turn=this.turn==="A"?"B":"A",this.manT=E?g?Re(1.5,3):Re(3,5.5):1.5,E&&this.team===0&&Math.random()<.6&&s.callout(M[0],Math.random()<.5?"Moving, cover me!":"Moving up!")}};function Tu(r,t,e){if(t.dead){t.deadT+=e,Go(t.mesh,0,0,0,0,t.deadT*2.5);return}if(t.downed){dx(r,t,e);return}t.supp=Math.max(0,t.supp-e*.3);let n=t.squad,i=r.time,s=r.world;hx(r,t,e),n&&(n.thinkT-=e/Math.max(1,n.alive().length))<=0&&(n.thinkT=.5,n.think(.5));let o=t.order||(t.order={type:"kneel",point:t.pos.clone()}),a=n&&n.threat,l=a&&i-a.t<12,c=o.point||null,h=0,u=.55,d=0,f=!1,g=c?re(t.pos,c):0;if(o.type==="revive"){let v=o.target;if(!v.downed||v.dead)return t.order=null,t.reviving&&(t.reviving=null),wu(r,t,e,0);re(t.pos,v.pos)>1.1?(c=v.pos,h=5.4,u=1):(c=null,d=1,t.reviving=v,v.beingRevived=!0,v.reviveT=(v.reviveT||0)+e,t.yaw=Jo(t.yaw,Math.atan2(t.pos.x-v.pos.x,t.pos.z-v.pos.z),e*5),v.reviveT>=4&&(r.revive(v,t),t.order=null,t.reviving=null))}else{t.reviving&&(t.reviving.beingRevived=!1,t.reviving=null);let v=g>u;o.type==="march"?(h=o.hurry||g>12?5.2:g>4?3.8:2.4,u=1.1):o.type==="prone"?(f=g<3,h=v?g>3?5.2:.9:0):(h=o.dash||l?5.6:3.6,(!v||g<1.4&&o.type==="kneel")&&(h=0,d=1)),t.dirt=(t.dirt||0)-e,t.dirtCd=(t.dirtCd||0)-e,v&&g>6&&t.supp>.6&&t.dirtCd<=0&&(t.dirt=Re(1.2,2.6),t.dirtCd=6),t.dirt>0&&(f=!0,h=0)}let x=o.type!=="cover",m=null;o.type==="cover"&&(re(t.pos,o.point)<.7||t.leaning&&re(t.pos,o.point)<3)?(l&&o.pk&&t.reloadT<=0?t.show>0?(t.show-=e,x=!0,o.pk.up?d=0:(m=o.pk,d=.35),(t.supp>.75||t.show<=0)&&(t.show=0,t.hide=Re(.6,1.6)*(t.coverFire?.45:1)+t.supp*1.5)):(t.hide-=e,d=1,t.hide<=0&&(t.show=Re(1.5,3)*(t.coverFire?1.6:1),t.burst=0,t.burstGap=Re(0,.15)),t.mag<11&&t.reloadT<=0&&(t.reloadT=2.5)):d=1,m?(c=m,h=3,u=.3,t.leaning=!0):t.leaning&&(c=o.point,h=3.6,u=.4,re(t.pos,o.point)<.5&&(t.leaning=!1))):t.leaning=!1;for(let v of r.nades)if(v.t<2.6&&re(v.pos,t.pos)<7.5&&Math.abs(v.pos.y-t.pos.y)<3){let y=re(v.pos,t.pos)||1;c=Eu.set(t.pos.x+(t.pos.x-v.pos.x)/y*5,0,t.pos.z+(t.pos.z-v.pos.z)/y*5),h=6,u=.3,d=0,f=!1,x=!1,t.team===0&&!t.yell&&(t.yell=!0,r.callout(t,"Grenade!"))}f&&!(o.type==="prone"||t.dirt>0)&&(f=!1);let M=0;if(t.vel.set(0,0,0),c&&h>0){let v=c.x-t.pos.x,y=c.z-t.pos.z,C=Math.hypot(v,y);if(C>u){t.navT=(t.navT||0)-e;let E=!t.navGoal||Math.hypot(t.navGoal.x-c.x,t.navGoal.z-c.z)>1.5;for((t.navT<=0||E&&t.navT<.9)&&s.budget>0&&(t.navT=1.2+Math.random()*.6,t.navGoal={x:c.x,z:c.z},t.route=s.path(t.pos,c),t.route&&s.budget--);t.route&&t.route.length&&re(t.pos,t.route[0])<.45;)t.route.shift();let T=t.route&&t.route[0];T&&(v=T.x-t.pos.x,y=T.z-t.pos.z,C=Math.hypot(v,y)||1);let A=f?Math.min(h,.9):h*(t.prone>.4?.25:1),b=t.pos.x,_=t.pos.z,R=v/C,V=y/C;for(let z of n.members)if(z!==t&&Ce(z)){let G=t.pos.x-z.pos.x,tt=t.pos.z-z.pos.z,q=Math.hypot(G,tt);q<1.5&&q>.01&&(R+=G/q*(1.5-q)*.7,V+=tt/q*(1.5-q)*.7)}t.pos.x+=R*A*e,t.pos.z+=V*A*e,r.collide(t.pos),t.vel.set((t.pos.x-b)/e,0,(t.pos.z-_)/e),M=Math.hypot(t.vel.x,t.vel.z),M<A*.3?(t.stuckT+=e,t.stuckT>1.2&&(t.pos.x+=Re(-.4,.4),t.pos.z+=Re(-.4,.4),r.collide(t.pos),t.stuckT>2.5&&(t.stuckT=0,Ko(t)||(t.order=null),t.route=null,t.navT=0))):t.stuckT=0,!m&&!(t.leaning&&l)&&(t.yaw=Jo(t.yaw,Math.atan2(-v,-y),e*8))}}else t.stuckT=0;if(t.crouch+=((M>2.5?Math.min(d,.3):d)-t.crouch)*bn(e*7,0,1),t.prone+=((f?1:0)-t.prone)*bn(e*5,0,1),ux(r,t,e,x&&(h<3.1||o.type==="prone"),M,a,l),M<.4&&!l&&!t.reviving){if(t.scanT=(t.scanT||0)-e,t.scanT<=0){t.scanT=Re(2,5);let v=n.guess(40)[0].eye;t.scan=Math.atan2(t.pos.x-v.x,t.pos.z-v.z)+(n.members.indexOf(t)%5-2)*.5+Re(-.3,.3)}t.scan!==void 0&&(t.yaw=Jo(t.yaw,t.scan,e*1.6))}wu(r,t,e,M)}function hx(r,t,e){if(t.thinkT-=e,t.thinkT>0)return;t.thinkT=.25+Math.random()*.15;let n=t.squad,i=t.eye(pe()),s=-Math.sin(t.yaw),o=-Math.cos(t.yaw),a=null,l=1e9;for(let c of r.foesOf(t.team)){let h=c.pos.x-t.pos.x,u=c.pos.z-t.pos.z,d=Math.hypot(h,u);if(d>230)continue;let f=n.contacts.has(c);if(!((h*s+u*o)/d>-.2||d<12||f))continue;let g=Math.hypot(c.vel.x,c.vel.z),x=(c.prone>.5?.4:c.crouch>.5?.62:1)*(g>3?1.15:1);if(!(d>195*x*(f?1.25:1))&&(r.los(i,c.chest(pr))||r.los(i,c.eye(pr)))){n.report(c,t);let m=d-(c===t.target?15:0);m<l&&(l=m,a=c)}}a?(a!==t.target&&(t.target=a,t.react=.25+(1-t.skill)*.7+Math.random()*.25),t.seen=1):(t.seen=0,t.target&&!Ce(t.target)&&(t.target=null))}function ux(r,t,e,n,i,s,o){if(t.reloadT>0){t.reloadT-=e,t.reloadT<=0&&(t.mag=30);return}if(t.reviving)return;let a=t.target&&Ce(t.target)&&t.seen>0,l=null,c=!1;if(a?l=t.target.chest(pe()):o&&r.time-s.t<9&&re(t.pos,s.pos)<170&&(l=pe(s.pos.x,s.pos.y+1,s.pos.z),c=!0),!l)return;let h=t.eye(pe()),u=l.x-t.pos.x,d=l.z-t.pos.z,f=Math.hypot(u,d);if(i<3.2&&(t.yaw=Jo(t.yaw,Math.atan2(-u,-d),e*6),t.pitch=Math.atan2(l.y-h.y,f)),!!n&&(t.react-=e,!(t.react>0&&!c)&&!(t.crouch>.6&&t.prone<.5&&t.order&&t.order.type==="cover"))){if(t.fireT-=e,t.burst>0){if(t.fireT<=0){t.burst--,t.fireT=c?.15:.11,t.mag--;let g=a?t.target:null;t.aimT=a?Math.min(1,(t.aimT||0)+.12):0;let x=(.003+(1-t.skill)*.0095)*(1-.45*t.aimT)+t.supp*.01+(i>1?.012:0)-(t.prone>.5?.0015:0)+(g&&Math.hypot(g.vel.x,g.vel.z)>2?.006:0)+(g&&(g.crouch>.5||g.prone>.5)?.003:0)+f*5e-5+(c?.02:0),m=l.sub(h).normalize();m.x+=Rc()*x,m.y+=Rc()*x*.8,m.z+=Rc()*x,m.normalize(),r.shoot(t,h,m,g===r.player?9+t.skill*9:34+t.skill*8,Math.random()<.5),r.audio.gunshot(h),r.fx.muzzle(t.mesh.userData.muzzle.getWorldPosition(pe()),.35,m),t.mag<=0&&(t.reloadT=2.6,t.burst=0,t.show=0,t.hide=2.8,t.team===0&&Math.random()<.5&&r.callout(t,"Reloading!"))}}else(t.burstGap-=e)<=0&&(t.burst=c?2+Math.floor(Math.random()*3):3+Math.floor(Math.random()*3),t.burstGap=(c?t.coverFire?.9:2.2:.35)*(t.coverFire?.6:1)+Math.random()*.7+t.supp);!t.nadeUsed&&s&&!a&&f>10&&f<30&&Math.random()<e*.12&&(t.nadeUsed=!0,r.throwNade(t.eye(pe()),pr.set(u,0,d).normalize().setY(.38).normalize(),t),t.team===0&&r.callout(t,"Frag out!"))}}function wu(r,t,e,n){t.moveAmt+=(bn(n/5,0,1)-t.moveAmt)*bn(e*8,0,1),t.stride+=n*e*2.3;let i=r.time-(t.squad?t.squad.alarm:0)<20;t.ready=(t.ready||0)+((i&&n<4.5?1:0)-(t.ready||0))*bn(e*6,0,1);let s=t.prone*.85;t.mesh.position.set(t.pos.x+Math.sin(t.yaw)*s,t.pos.y+t.prone*.12,t.pos.z+Math.cos(t.yaw)*s),t.mesh.rotation.y=t.yaw,Go(t.mesh,t.stride,t.moveAmt,t.crouch*(1-t.prone),i?t.pitch:0,0,t.ready,t.prone)}function dx(r,t,e){if(t.beingRevived||(t.bleed-=e),t.beingRevived=!1,t.prone=0,t.bleed<=0){r.kill(t,t.downedBy);return}t.mesh.position.copy(t.pos),t.mesh.rotation.y=t.yaw,Go(t.mesh,0,0,0,0,1,0),t.mesh.userData.parts.aim.rotation.x=-.9+Math.sin(r.time*2+t.pos.x)*.15}var Au=["Cole","Ramirez","Novak","Hayes","Brooks","Ortiz","Kowalski","Reyes","Mason","Silva"],zn=(r,t,e)=>r<t?t:r>e?e:r;var Ru=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,Qe=new P,Cu=new P,gr=new P,fx=new P;function Iu(r,t,e,n,i){let s=r.x-e.x,o=r.y-e.y,a=r.z-e.z,l=s*t.x+o*t.y+a*t.z,c=s*s+o*o+a*a-n*n,h=l*l-c;if(h<0)return-1;let u=-l-Math.sqrt(h);return u>=0&&u<=i?u:-1}var Qo=class{constructor(t,e,n=!0){this.mode=t,this.team=e,this.ai=n,this.pos=new P,this.yaw=0,this.pitch=0,this.hp=100,this.dead=!1,this.deadT=0,this.crouch=0,this.prone=0,this.stride=0,this.hide=this.show=0,this.moveAmt=0,this.vel=new P,n&&(this.mesh=gu(e===0?"blue":"red"),t.scene.add(this.mesh)),this.state="move",this.goal=new P,this.target=null,this.seen=0,this.react=0,this.fireT=0,this.burst=0,this.burstGap=0,this.supp=0,this.thinkT=Math.random()*.3,this.cover=null,this.coverT=0,this.skill=.5,this.lastSeenPos=new P,this.stuckT=0,this.mag=30,this.reloadT=0}eye(t){return t.set(this.pos.x,this.pos.y+(1.55-this.crouch*.5)*(1-this.prone)+.42*this.prone,this.pos.z)}chest(t){return t.set(this.pos.x,this.pos.y+(1.2-this.crouch*.45)*(1-this.prone)+.28*this.prone,this.pos.z)}hitParts(){let t=this.crouch,e=this.pos;if(this.prone>.5){let n=Math.sin(this.yaw),i=Math.cos(this.yaw),s=(o,a,l,c)=>[new P(e.x-n*o,e.y+a,e.z-i*o),l,c];return[s(.12,.36,.14,3),s(-.25,.22,.22,1),s(-.75,.18,.2,.7)]}return this.downed?[[new P(e.x,e.y+.25,e.z),.55,1]]:[[new P(e.x,e.y+1.62-t*.5,e.z),.14,3],[new P(e.x,e.y+1.3-t*.45,e.z),.27,1],[new P(e.x,e.y+.95-t*.38,e.z),.25,.9],[new P(e.x,e.y+.5-t*.25,e.z),.22,.6]]}damage(t,e,n,i=!1){if(!this.dead){if(this.downed){t>=8&&this.mode.kill(this,e);return}if(this.hp-=t,this.supp=Math.min(1,this.supp+.5),e&&this.ai&&!Ce(this.target)&&e.team!==this.team&&(this.target=e,this.seen=1,this.react=.2,this.squad&&this.squad.report(e,this)),this.hp<=0){let s=this.ai?.55:this.mode.units.some(o=>o.team===0&&Ce(o))?.75:0;!i&&t<120&&Math.random()<s?this.mode.down(this,e):this.mode.kill(this,e)}else this.ai||this.mode.onPlayerHurt(n)}}},Pu={day:{top:4161488,hor:13228518,near:120,far:700,sun:[.5,.75,.3],col:16773596,pow:2.4,amb:1.1},sunset:{top:4675983,hor:15642760,near:90,far:620,sun:[-.8,.26,-.35],col:16756848,pow:2.5,amb:.85},fog:{top:10464179,hor:12173765,near:25,far:230,sun:[.3,.9,.2],col:15331058,pow:1.1,amb:1.5}},px={easy:.12,normal:.38,hard:.7},Cc={type:"battle",friends:7,enemies:12,tickets:1,skill:"normal",time:"day",map:"town"},xr=class{constructor(t,e){this.setup=Object.assign({},Cc,e),this.game=t,this.audio=t.audio,this.input=t.input,this.time=0;let n=t.settings.quality==="high",i=this.scene=new _s;this.camera=new $e(72,1,.05,2500);let s=Pu[this.setup.time]||Pu.day,o=new P(...s.sun).normalize();i.add(Bo(s.top,s.hor,o)),i.fog=new vs(s.hor,s.near,s.far),this.lights=Ho(i,o,s.pow,n?{size:2048,range:70}:null),this.lights.sun.color.set(s.col),this.lights.hemi.intensity=s.amb,this.sunDir=o;let a=this.setup.map!=="village",l=this.map=a?Su(i,n):Mu(i,n);this.c=a?Ac[this.setup.map]||Ac.town:{x:0,z:0,r:105},this.terrain=l.terrain,this.world=l.world,this.coverPts=l.coverPts,this.trees=l.trees,this.half=l.size/2,i.fog.near*=l.fog[0],i.fog.far*=l.fog[1],this.tac=new jo(this),this.treeGrid=new Map;for(let h of this.trees){let u=Math.floor(h.x/20)+","+Math.floor(h.z/20);this.treeGrid.has(u)||this.treeGrid.set(u,[]),this.treeGrid.get(u).push(h)}this.fx=new Cs(i),this.fx.setGround((h,u)=>this.terrain.height(h,u)),this.supp=0,this.sway=0,this.audio.windOn(.06),this.tracers=new Rs(120,16764784,.03),i.add(this.tracers.mesh),this.shots=[],this.nades=[],this.units=[],this.squads=[],this.markers=[],this.callT=0,this.nameI=0,this.friends=new mr(this,0,"Alpha"),this.squads.push(this.friends),this.playerRevT=0,this.climb=0,this.enemyLeft=0,this.over=!1,this.player=new Qo(this,0,!1),this.player.ammo=30,this.player.reserve=210,this.player.nades=3,this.viewRifle=xu(),this.camera.add(this.viewRifle),i.add(this.camera),this.viewRifle.scale.setScalar(.85),this.ads=0,this.recoil=0,this.recoilYaw=0,this.fireT=0,this.reloadT=0,this.bob=0,this.hurtT=0,this.regenT=0,this.respawnT=0,this.wave=0,this.kills=0,this.waveT=0,this.spawnPlayer();let c=this.setup;this.alphaSize=Math.min(c.friends,5);for(let h=0;h<this.alphaSize;h++)this.spawnUnit(0,Qe.set(this.player.pos.x+(h-1)*3,0,this.player.pos.z+4),.7);this.spawnForce(0,c.friends-this.alphaSize),this.hud=t.ui.groundHud(),t.input.setLayout("ground"),c.type==="battle"?(this.ticketsLeft=[c.friends*c.tickets,c.enemies*c.tickets],this.reinT=6,this.waveStart=0,this.spawnForce(1,c.enemies),t.ui.message(`${c.friends+1} against ${c.enemies}`,3.5)):this.nextWave(),this.started=!0}spawnPlayer(){let t=this.player;t.hp=100,t.dead=!1,t.downed=!1,t.crouch=0,t.bleed=0,t.reviveT=0;let e=this.c,n=e.r,i=new P(e.x,0,e.z+n),s=-1,o=(this.units||[]).filter(a=>a.team===1&&!a.dead);for(let a=0;a<12;a++){let l=a/12*Math.PI*2,c=new P(e.x+Math.sin(l)*n,0,e.z+Math.cos(l)*n),h=o.length?Math.min(...o.map(u=>u.pos.distanceTo(Qe.set(c.x,u.pos.y,c.z)))):a===0?1e9:0;h>s&&(s=h,i=c)}if(this.world.place(t.pos.set(i.x,0,i.z)),t.pos.y=this.terrain.height(t.pos.x,t.pos.z),t.vy=0,t.vault=null,t.yaw=Math.atan2(t.pos.x-e.x,t.pos.z-e.z),t.pitch=0,this.started){let a=this.friends.members.filter(l=>!l.dead).length;for(let l=a;l<(this.setup.type==="waves"?Math.min(2,this.alphaSize):0);l++)this.spawnUnit(0,Qe.set(t.pos.x+(l-.5)*4,0,t.pos.z+3),.7);this.friends.order="follow"}t.ammo=30,t.reserve=210,t.nades=3,this.reloadT=0}spawnUnit(t,e,n,i){let s=new Qo(this,t,!0);return(i||(t===0?this.friends:null))?.add(s),t===0&&(s.name=Au[this.nameI++%Au.length]),this.world.place(s.pos.set(e.x,0,e.z)),s.pos.y=this.terrain.height(s.pos.x,s.pos.z),s.skill=n,s.yaw=Math.atan2(s.pos.x-this.c.x,s.pos.z-this.c.z),s.goal.copy(s.pos),this.units.push(s),s}spawnForce(t,e){if(e<=0)return;let n=t===0?.6:px[this.setup.skill]+this.wave*.04,i=["Bravo","Charlie","Delta","Echo"];for(let s=0;s*4<e;s++){let o=(t===0?0:Math.PI)+(Math.random()-.5)*2,a=this.c.r+(t===0?15:60),l=this.c.x+Math.sin(o)*a,c=this.c.z+Math.cos(o)*a,h=new mr(this,t,t===0?i[s%4]:"Hostile "+(s+1),!0);this.squads.push(h),h.anchor.set(this.c.x+(Math.random()-.5)*60,0,this.c.z+(Math.random()-.5)*60),h.replanT=12;for(let u=0;u<Math.min(4,e-s*4);u++)this.spawnUnit(t,Qe.set(l+(Math.random()-.5)*10,0,c+(Math.random()-.5)*10),zn(n+Math.random()*.2,0,.95),h)}this.waveStart=this.time}battleUpdate(t){let e=this.ticketsLeft,n=this.setup,i=this.player;if(this.reinT-=t,this.reinT<=0){this.reinT=4;for(let s of[0,1]){let o=s===0?n.friends:n.enemies,a=this.units.filter(c=>c.team===s&&!c.dead).length,l=Math.min(o-a,e[s]);if(!(l<=0||l<4&&l<e[s]&&a>o*.5)){if(l=Math.min(l,8),e[s]-=l,s===0){let c=Math.min(l,this.alphaSize-this.friends.members.filter(h=>!h.dead).length);for(l-=Math.max(0,c);c>0;c--)this.spawnUnit(0,Qe.set(this.c.x+(Math.random()-.5)*24,0,this.c.z+this.c.r+15),.7)}this.spawnForce(s,l),this.game.ui.killfeed(s===0?"Friendly reinforcements arrived":"Enemy reinforcements spotted")}}this.squads=this.squads.filter(s=>s===this.friends||s.members.some(o=>!o.dead)),this.friends.members=this.friends.members.filter(s=>!s.dead)}this.enemyLeft===0&&e[1]<=0&&this.finish(!0)}finish(t){this.over||(this.over=!0,this.overT=2.5,this.won=t,this.game.ui.message(t?"Victory":"Defeat",3,t?"good":"bad"))}nextWave(){this.wave++,this.waveStart=this.time;let t=Math.min(Math.round(this.setup.enemies*(.5+this.wave*.25)),30);this.game.ui.message(`Wave ${this.wave}, ${t} enemies coming`,3.5),this.spawnForce(1,t);let e=this.friends.members.filter(i=>!i.dead).length;this.spawnForce(0,this.setup.friends-this.alphaSize-this.units.filter(i=>i.team===0&&!i.dead&&i.squad!==this.friends).length);for(let i=e;i<this.alphaSize;i++)this.spawnUnit(0,Qe.set(this.player.pos.x+(Math.random()-.5)*8,0,this.player.pos.z+4),.7);this.squads=this.squads.filter(i=>i===this.friends||i.members.some(s=>!s.dead)),this.friends.members=this.friends.members.filter(i=>!i.dead);let n=this.player;n.dead||(n.reserve=Math.max(n.reserve,150),n.nades=Math.max(n.nades,2))}groundY(t,e){return this.terrain.height(t,e)}raycast(t,e,n,i){let s={t:n,type:null};{let l=this.world.ray(t,e,n);l>=0&&(s={t:l,type:"wall"})}let o=Math.ceil(n/20);for(let l=0;l<=o;l++){let c=t.x+e.x*l*20,h=t.z+e.z*l*20,u=this.treeGrid.get(Math.floor(c/20)+","+Math.floor(h/20));if(u)for(let d of u){let f=Iu(t,e,gr.set(d.x,this.groundY(d.x,d.z)+1.2,d.z),d.r+.1,s.t);f>=0&&f<s.t&&(s={t:f,type:"wall"})}}let a=this.player.dead?this.units:this.units.concat([this.player]);for(let l of a){if(l===i||l.dead)continue;let c=t.x+e.x*s.t/2,h=t.z+e.z*s.t/2;if(!(Math.abs(l.pos.x-c)>Math.abs(e.x)*s.t/2+2||Math.abs(l.pos.z-h)>Math.abs(e.z)*s.t/2+2))for(let[u,d,f]of l.hitParts()){let g=Iu(t,e,u,d,s.t);g>=0&&g<s.t&&(s={t:g,type:"unit",unit:l,mul:f})}}for(let l=.5;l<s.t;l+=1.5)if(t.y+e.y*l<this.groundY(t.x+e.x*l,t.z+e.z*l)){s={t:l,type:"ground"};break}return s}los(t,e){let n=fx.copy(e).sub(t),i=n.length();return i<.7?!0:(n.divideScalar(i),!this.raycastStatic(t,n,i-.6))}raycastStatic(t,e,n){if(this.world.ray(t,e,n,!0)>=0)return!0;let i=this.map.veg,s=0;for(let o=2;o<n;o+=3){let a=t.x+e.x*o,l=t.z+e.z*o,c=t.y+e.y*o-this.groundY(a,l);if(c<.2||i&&c<7&&i.g[Math.floor((l+this.half)/i.c)*i.n+Math.floor((a+this.half)/i.c)]&&(s+=3)>42)return!0}return!1}collide(t,e=.35){this.world.collide(t,e);let n=this.treeGrid.get(Math.floor(t.x/20)+","+Math.floor(t.z/20));if(n)for(let s of n){let o=t.x-s.x,a=t.z-s.z,l=Math.hypot(o,a),c=s.r+e;l<c&&l>1e-4&&(t.x=s.x+o/l*c,t.z=s.z+a/l*c)}let i=this.half-(this.half>400?35:5);t.x=zn(t.x,-i,i),t.z=zn(t.z,-i,i),t.y=this.world.surface(t.x,t.z,t.y)}shoot(t,e,n,i,s){let o=this.raycast(e,n,400,t),a=Qe.copy(e).addScaledVector(n,o.t);if(s&&this.shots.push({pos:e.clone().addScaledVector(n,2),vel:n.clone().multiplyScalar(420),life:o.t/420,tracer:!0,len:3}),o.type==="unit"){let c=o.unit;t.ai&&c.team===t.team||c.damage(i*o.mul,t,n,o.mul>2),this.fx.blood(a),this.audio.impact(a,"unit"),t===this.player&&(this.audio.hit(),this.game.ui.hitmark(o.mul>2))}else o.type&&(this.fx.dust(a,1,o.type),o.type==="wall"&&this.fx.spark(a),this.audio.impact(a,o.type));for(let c of this.units){if(!Ce(c)||c.team===t.team||!c.squad||c.squad.contacts.has(t))continue;let h=c.pos.distanceTo(e);if(h<140&&Math.random()<.5){let u={unit:t,pos:new P(e.x+(Math.random()-.5)*h*.15,e.y,e.z+(Math.random()-.5)*h*.15),t:this.time,first:this.time,eye:new P(e.x,e.y,e.z)};c.squad.alarm=this.time,c.squad.contacts.set(t,u)}}let l=this.units.concat([this.player]);for(let c of l){if(c===t||c.dead||c.team===t.team)continue;let h=c.eye(Cu),u=zn(gr.copy(h).sub(e).dot(n),0,o.t);if(gr.copy(e).addScaledVector(n,u).distanceTo(h)<2.2){if(c.supp=Math.min(1,c.supp+(c.ai?.14:.25)),c===this.player){let d=gr.copy(e).addScaledVector(n,u);this.audio.crack(this.audio.where(d).pan,d.distanceTo(h)),this.supp=Math.min(1,this.supp+.22)}c.ai&&!Ce(c.target)&&c.squad&&Ce(t)&&c.squad.report(t,c)}}}throwNade(t,e,n){let i={pos:t.clone(),vel:e.clone().multiplyScalar(17).add(new P(0,4,0)),t:3,owner:n};i.mesh=new Jt(new nn(.07,8,6),new Me({color:3885612})),this.scene.add(i.mesh),this.nades.push(i)}explode(t,e){this.fx.explosion(t,.45,null,{ground:!0,cam:this.camera.position}),this.audio.explosion(t,.7);let n=t.distanceTo(this.camera.position);n<25&&(this.supp=Math.min(1,this.supp+(25-n)/15));for(let i of this.units.concat([this.player])){if(i.dead)continue;let s=(i.downed?Qe.copy(i.pos).setY(i.pos.y+.3):i.chest(Qe)).distanceTo(t);s<9&&this.los(Cu.copy(t).setY(t.y+.4),i.chest(gr))?i.damage(Math.round(160*(1-s/9)**1.3),e,Qe.copy(i.pos).sub(t).normalize()):s<20&&(i.supp=1)}}kill(t,e){if(t.dead)return;e&&(this.lastHit=this.time);let n=t.downed;t.dead=!0,t.downed=!1,t.hp=0,t.ai&&(t.deadT=n?1:0),this.onDeath(t,e,n)}down(t,e){if(this.lastHit=this.time,t.downed=!0,t.hp=0,t.bleed=t.ai?t.team===1?22:40:35,t.reviveT=0,t.downedBy=e,t.medic=null,t.order&&t.order.type==="revive"&&t.order.target&&(t.order.target.medic=null),t.order=null,t.target=null,t.cover&&(t.cover.taken=null,t.cover=null),t===this.player){this.game.ui.message("",0),this.audio.hurt(),this.audio.deafen(.6),this.crouching=!1,this.ads=0,this.adsToggle=!1;return}e===this.player&&t.team===1&&(this.kills++,t.credited=!0,this.game.ui.killfeed("Enemy wounded")),t.team===0&&this.callout(t,Math.random()<.5?"I'm hit! I'm hit!":"Medic! I need a medic!")}revive(t,e){if(t.downed=!1,t.hp=40,t.reviveT=0,t.medic=null,t.bleed=0,t===this.player){this.game.ui.message("Back on your feet",2.5,"good");return}t.team===0&&e===this.player?this.callout(t,"Thanks, I owe you one."):t.team===0&&this.callout(e,`${t.name} is back up!`)}foesOf(t){let e=this.units.filter(n=>n.team!==t&&Ce(n));return t===1&&Ce(this.player)&&e.push(this.player),e}bearing(t){let e=this.player,n=t.x-e.pos.x,i=t.z-e.pos.z,s=Math.atan2(-n,-i)-e.yaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let o=s*180/Math.PI,a=Math.round(Math.hypot(n,i)/10)*10;return{dir:Math.abs(o)<25?"front":Math.abs(o)>150?"behind":o>0?o<70?"front-left":"left":o>-70?"front-right":"right",d:Math.max(10,a)}}callout(t,e){!t||t.squad!==this.friends||(this.game.ui.callout((t.name||"Squad")+": "+e),this.audio.radio&&this.audio.radio())}callContact(t,e){if(this.time-this.callT<2.5){this.markers.push({unit:e,pos:e.pos.clone(),t:4});return}this.callT=this.time;let n=this.bearing(e.pos),i=[...this.friends.contacts.values()].filter(s=>this.time-s.t<3).length;this.callout(t,`Contact ${n.dir}, ${n.d} meters${i>1?`, ${i} hostiles`:""}!`),this.markers.push({unit:e,pos:e.pos.clone(),t:4})}onDeath(t,e,n){t===this.player?(this.game.ui.message(n?"Bled out":"Killed",3.5,"bad"),this.respawnT=4,this.audio.hurt(),this.audio.deafen(.8)):(e===this.player&&!t.credited?(t.team===1&&this.kills++,this.game.ui.killfeed(t.team===1?"Enemy killed":"Friendly fire!")):t.team===1&&!n&&this.game.ui.killfeed("Squad got one"),t.squad===this.friends&&this.game.ui.killfeed(`${t.name} was killed`),t.cover&&(t.cover.taken=null,t.cover=null))}onPlayerHurt(t){window.buzz&&window.buzz(40),this.audio.hurt(),this.supp=Math.min(1,this.supp+.35),this.hurtT=0,this.regenT=0,t&&this.game.ui.damageDir(t,this.player.yaw)}playerUpdate(t){let e=this.player,n=this.input,i=this.game.settings,s=n.gb;if(e.dead){if(this.over)return;if(this.setup.type==="battle"&&this.ticketsLeft[0]<=0){let _=this.friends.alive().concat(this.units.filter(G=>G.team===0&&Ce(G)&&G.squad!==this.friends));if(!_.length){this.finish(!1);return}if(this.respawnT-=t,this.respawnT>0)return;let R=_[0],V=R.pos.clone(),z=R.yaw;R.cover&&(R.cover.taken=null),R.dead=!0,this.scene.remove(R.mesh),this.units.splice(this.units.indexOf(R),1),R.squad.members.splice(R.squad.members.indexOf(R),1),this.spawnPlayer(),e.pos.copy(V),e.yaw=z,this.game.ui.message("You took over for "+(R.name||"a soldier"),2.5);return}this.respawnT-=t,this.respawnT<=0&&(this.setup.type==="battle"&&this.ticketsLeft[0]--,this.spawnPlayer());return}let o=n.layouts.ground,a=this.friends,l=a.alive()[0];if(s.oFollow.pressed){a.order="follow";for(let _ of a.alive())_.order&&_.order.type!=="revive"&&(_.order=null);this.callout(l,"Roger, on you.")}if(s.oHold.pressed){a.order="hold",a.anchor.copy(e.pos);for(let _ of a.alive())_.order&&_.order.type!=="revive"&&(_.order=null);this.callout(l,"Copy, holding here.")}if(s.oMove.pressed){let _=this.camera.getWorldPosition(new P),R=this.camera.getWorldDirection(new P),V=this.raycast(_,R,250,e),z=_.addScaledVector(R,Math.min(V.t,250)-1.5);a.order="move",a.anchor.set(z.x,0,z.z);for(let tt of a.alive())tt.order&&tt.order.type!=="revive"&&(tt.order=null);let G=this.bearing(z);this.callout(l,`Moving to position, ${G.d} meters.`),this.markers.push({unit:null,pos:z.clone(),t:3,order:!0})}for(let[_,R]of[[s.oFollow,"follow"],[s.oHold,"hold"],[s.oMove,"move"]])_.e.classList.toggle("cur",this.friends.order===R);if(o.classList.toggle("nosquad",this.alphaSize===0),e.downed){o.classList.add("downed"),o.classList.remove("canrevive"),e.beingRevived||(e.bleed-=t),e.beingRevived=!1,e.vel.set(0,0,0),n.consumeLook(),(s.giveup.pressed||e.bleed<=0)&&this.kill(e,e.downedBy);return}o.classList.remove("downed");let c=null,h=2.4;for(let _ of this.units)if(_.team===0&&_.downed&&!_.dead){let R=Math.hypot(_.pos.x-e.pos.x,_.pos.z-e.pos.z);R<h&&(h=R,c=_)}o.classList.toggle("canrevive",!!c),c&&s.revive.down?(c.beingRevived=!0,this.playerRevT+=t,this.revTarget=c,this.playerRevT>=3&&(this.revive(c,e),this.playerRevT=0)):this.playerRevT=0;let u=n.consumeLook(),d=.0042*i.sensitivity*(this.ads>.5?.55:1);e.yaw-=u.dx*d,e.pitch-=u.dy*d*(i.invertLook?-1:1),n.key("ArrowLeft")&&(e.yaw+=t*2),n.key("ArrowRight")&&(e.yaw-=t*2),n.key("ArrowUp")&&(e.pitch+=t*1.5),n.key("ArrowDown")&&(e.pitch-=t*1.5),u.dy>0&&(this.climb=Math.max(0,this.climb-u.dy*d)),e.pitch=zn(e.pitch,-1.35,1.35);let f=n.gStick.x,g=n.gStick.y;n.key("KeyW")&&(g=-1),n.key("KeyS")&&(g=1),n.key("KeyA")&&(f=-1),n.key("KeyD")&&(f=1);let x=Math.min(1,Math.hypot(f,g));(s.crouch.pressed||n.key("KeyC")&&!this._kc)&&(this.crouching=!this.crouching),this._kc=n.key("KeyC");let m=x>.92&&g<-.6&&this.ads<.2&&!this.crouching,p=m?6.2:this.crouching?2:this.ads>.5?2.4:3.8,M=Math.sin(e.yaw),v=Math.cos(e.yaw),y=(f*v+g*M)*p,C=(-f*M+g*v)*p;if(e.vel.x+=(y-e.vel.x)*zn(t*10,0,1),e.vel.z+=(C-e.vel.z)*zn(t*10,0,1),e.vault){let _=e.vault;_.t+=t/.55;let R=Math.min(1,_.t),V=R*R*(3-2*R);e.pos.set(_.a.x+(_.b.x-_.a.x)*V,_.a.y+(_.b.y-_.a.y)*V+Math.sin(R*Math.PI)*_.h,_.a.z+(_.b.z-_.a.z)*V),R>=1&&(e.vault=null,e.vy=0)}else{let _=e.pos.y,R=e.pos.x,V=e.pos.z;e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.collide(e.pos);let z=e.pos.y;z<_-.4||e.vy<0?(e.vy=(e.vy||0)-15*t,e.pos.y=Math.max(z,_+e.vy*t),e.pos.y<=z&&(e.vy=0)):e.pos.y=_+(z-_)*zn(t*16,0,1);let G=Math.hypot(e.pos.x-R,e.pos.z-V),tt=Math.hypot(y,C);if(this.pushT=x>.6&&G<tt*t*.45?(this.pushT||0)+t:0,this.pushT>.16){let q=this.canVault(e.pos,y/tt,C/tt);q&&(e.vault=q,this.pushT=0,this.audio.click())}}e.crouch+=((this.crouching?1:0)-e.crouch)*zn(t*8,0,1);let E=Math.hypot(e.vel.x,e.vel.z);this.bob+=E*t*(m?1.6:1.9);let T=s.ads.down||n.key("KeyQ")||this.adsToggle&&!i.holdAim;s.ads.pressed&&!i.holdAim&&(this.adsToggle=!this.adsToggle);let A=i.holdAim?s.ads.down||n.key("KeyQ"):this.adsToggle||n.key("KeyQ");if(this.ads+=((A&&this.reloadT<=0&&!m?1:0)-this.ads)*zn(t*12,0,1),(s.reload.pressed||n.key("KeyR"))&&e.ammo<30&&e.reserve>0&&this.reloadT<=0&&this.startReload(),this.reloadT>0){let _=1-this.reloadT/2.2;this.reloadStage===0&&_>.12&&(this.reloadStage=1,this.audio.mag(!0)),this.reloadStage===1&&_>.62&&(this.reloadStage=2,this.audio.mag(!1)),this.reloadStage===2&&_>.84&&(this.reloadStage=3,this.audio.click())}if(this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)){let _=Math.min(30-e.ammo,e.reserve);e.ammo+=_,e.reserve-=_}if(this.fireT-=t,(s.fire.down||s.fire2.down||n.key("Space"))&&this.fireT<=0&&this.reloadT<=0&&!m)if(e.ammo>0){this.fireT=.092,e.ammo--;let _=this.ads>.5,R=(_?.002:.018)+E*(_?.002:.004)+this.recoil*(_?.03:.12)+this.supp*.008,V=new P(Ru()*R,Ru()*R,-1).normalize().applyQuaternion(this.camera.quaternion),z=this.camera.getWorldPosition(new P);this.shoot(e,z,V,34,(this.shotN=(this.shotN||0)+1)%3===0),this.recoil+=.035;let G=.0062*i.recoil*(this.crouching?.75:1)*(.85+Math.random()*.3);e.pitch+=G,this.climb+=G*.75,this.recoilYaw+=(Math.random()-.5)*.0026*i.recoil,this.audio.myRifle(),this.flash=.05;let tt=this.viewRifle.userData.muzzle.getWorldPosition(new P);this.fx.muzzle(tt,.3,V,!1),e.ammo===0&&e.reserve>0&&this.startReload()}else this.fireT<=0&&(this.audio.click(),this.fireT=.3,e.reserve>0&&this.startReload());if((s.nade.pressed||n.key("KeyG")&&!this._kg)&&e.nades>0){e.nades--;let _=new P(0,.25,-1).normalize().applyQuaternion(this.camera.quaternion);this.throwNade(this.camera.getWorldPosition(new P),_,e)}if(this._kg=n.key("KeyG"),this.recoil*=Math.exp(-t*9),this.fireT<-.04&&this.climb>0){let _=this.climb*(1-Math.exp(-t*7));e.pitch-=_,this.climb-=_}e.yaw+=this.recoilYaw,this.recoilYaw*=.6,this.hurtT+=t,this.hurtT>6&&e.hp<100&&(e.hp=Math.min(100,e.hp+t*6)),s.pause.pressed&&this.game.pause()}canVault(t,e,n){let i=this.world,s=0;Math.abs(e)>Math.abs(n)?(n=0,e=Math.sign(e)):(e=0,n=Math.sign(n));for(let l of i.near(t.x+e*.6,t.z+n*.6)){let c=t.x+e*.6,h=t.z+n*.6;c>l.x0&&c<l.x1&&h>l.z0&&h<l.z1&&l.y1>t.y+.5&&l.y0<t.y+1&&(s=Math.max(s,l.y1-t.y))}if(s<.5||s>1.35)return null;let o=new P(t.x,t.y+s+.45,t.z),a=new P(e,0,n);if(i.ray(o,a,1.9,!0)>=0)return null;for(let l=1.2;l<=2.4;l+=.3){let c=t.x+e*l,h=t.z+n*l,u=i.surface(c,h,t.y+.3);if(i.room(c,h,u,.34)&&Math.abs(u-t.y)<1.2)return{a:t.clone(),b:new P(c,u,h),t:0,h:s*.72}}return null}startReload(){this.reloadT>0||(this.reloadT=2.2,this.reloadStage=0)}updateCamera(t){let e=this.player,n=this.camera;this.supp=Math.max(0,this.supp-t*.28);let i=e.dead?.35:e.downed?.45:1.62-e.crouch*.55,s=Math.sin(this.bob*2)*.035*(1-this.ads*.8),o=Math.cos(this.bob)*.025*(1-this.ads*.8),a=this.fx.shake*.05+this.supp*.006,l=this.time,c=Math.sin(l*1.1)*.0025*(1+this.supp*3)*(this.ads>.5?.6:1),h=Math.sin(l*1.7)*.002*(1+this.supp*3);n.position.set(e.pos.x+(Math.random()-.5)*a,e.pos.y+i+s+(Math.random()-.5)*a,e.pos.z),n.rotation.set(e.pitch+h+(Math.random()-.5)*a*.5,e.yaw+c+(Math.random()-.5)*a*.5,e.dead?.6:e.downed?.35+Math.sin(this.time*.8)*.05:0,"YXZ"),n.fov=72-this.ads*30,n.updateProjectionMatrix();let u=this.viewRifle,d=this.ads,f=u.userData.sightY*.85,g=this.recoil*2,x=0,m=0,p=-.09,M=-.06;if(this.reloadT>0){let y=1-this.reloadT/2.2,C=Math.min(1,y/.15),E=Math.min(1,Math.max(0,(1-y)/.12)),T=Math.min(C,E);x=.55*T,g+=-.25*T,m=-.06*T,y>.1&&y<.62&&(M=-.06-Math.min(1,(y-.1)/.12)*.35),y>=.45&&y<.62&&(M=-.41+(y-.45)/.17*.35)}u.position.set(.19*(1-d)+o+c*2,-.19*(1-d)-f*d+m,-.38+d*.02+this.recoil*.35),u.rotation.set(g,.05*(1-d),x),u.userData.mag.position.set(0,M,p),u.visible=!e.dead&&!e.downed;let v=this.lights.sun;v.position.copy(e.pos).addScaledVector(this.sunDir,150),v.target.position.copy(e.pos),this.fx.setScale(innerHeight,n.fov),this.audio.setListener(n.position,n.getWorldDirection(Qe))}update(t){this.time+=t,this.input.update(),this.world.budget=2,this.tac.budget=1,this.playerUpdate(t),this.map.update(this.player.pos);for(let n of this.units)Tu(this,n,t);for(let n of this.markers)n.t-=t,Ce(n.unit)&&n.pos.copy(n.unit.pos);this.markers=this.markers.filter(n=>n.t>0&&Ce(n.unit)),this.units=this.units.filter(n=>n.dead&&n.deadT>25?(this.scene.remove(n.mesh),!1):!0);for(let n of this.nades){n.t-=t,n.vel.y-=9.81*t;let i=n.pos.clone();n.pos.addScaledVector(n.vel,t);let s=this.world.surface(n.pos.x,n.pos.z,n.pos.y);n.pos.y<s+.07&&(n.pos.y=s+.07,n.vel.y=Math.abs(n.vel.y)*.3,n.vel.x*=.6,n.vel.z*=.6),this.world.inside(n.pos)&&(n.pos.copy(i),n.vel.x*=-.4,n.vel.z*=-.4),n.mesh.position.copy(n.pos),n.t<=0&&(this.explode(n.pos,n.owner),this.scene.remove(n.mesh))}this.nades=this.nades.filter(n=>n.t>0);for(let n of this.shots)n.pos.addScaledVector(n.vel,t),n.life-=t;this.shots=this.shots.filter(n=>n.life>0),this.tracers.sync(this.shots);let e=this.units.filter(n=>n.team===1&&Ce(n)).length;if(e===0)for(let n of this.units)n.team===1&&n.downed&&this.kill(n,null);if(this.enemyLeft=e,this.over){if(this.overT-=t,this.overT<=0){this.game.endBattle(this.won,[["Your kills",this.kills],["Your side left",this.units.filter(n=>n.team===0&&Ce(n)).length+(Ce(this.player)?1:0)],["Enemies left",e],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.setup.type==="battle"?this.battleUpdate(t):e===0&&(this.waveT+=t,this.waveT>5?(this.waveT=0,this.nextWave()):this.waveT<t*1.5&&this.game.ui.message("Clear. Next wave soon",3,"good"));this.fx.update(t),this.updateCamera(t),this.drawHud(e)}drawHud(t){let e=this.player,n=Math.hypot(e.vel.x,e.vel.z);this.hud.set({hp:Math.round(e.hp),ammo:e.ammo,reserve:e.reserve,nades:e.nades,reload:this.reloadT>0?1-this.reloadT/2.2:0,spread:this.ads>.5?0:14+n*3+this.recoil*200,ads:this.ads>.5,heading:(-e.yaw*180/Math.PI%360+360)%360,wave:this.wave,enemies:t,kills:this.kills,battle:this.setup.type==="battle"?{us:this.units.filter(a=>a.team===0&&Ce(a)).length+(Ce(e)?1:0)+this.ticketsLeft[0],them:t+this.ticketsLeft[1]}:null,crouch:this.crouching,dead:e.dead,supp:this.supp,downed:e.downed,bleed:Math.max(0,Math.ceil(e.bleed||0)),beingRevived:!!(e.downed&&e.medic&&e.medic.reviving===e),revProg:this.playerRevT/3,roster:this.friends.members.filter(a=>!a.dead).map(a=>({name:a.name,state:a.downed?"down":a.order&&a.order.type==="revive"?"medic":"ok"})),order:this.friends.order});let i=[],s=new Set;for(let a of this.units)a.team===0&&!a.dead&&a.target&&a.seen>0&&s.add(a.target);for(let a of this.units)a.dead||a.team===1&&!s.has(a)&&!this.friends.contacts.has(a)&&!(this.los(this.camera.position,a.chest(Qe))&&a.pos.distanceTo(e.pos)<150)||i.push({dx:a.pos.x-e.pos.x,dz:a.pos.z-e.pos.z,team:a.team});this.hud.radar(i,e.yaw,this.map,e.pos);let o=[];for(let a of this.markers)Qe.copy(a.pos).setY(a.pos.y+(a.order?.5:1.9)).project(this.camera),o.push({x:(Qe.x*.5+.5)*innerWidth,y:(-Qe.y*.5+.5)*innerHeight,behind:Qe.z>1,d:Math.round(a.pos.distanceTo(e.pos)),a:Math.min(1,a.t),order:a.order});this.hud.markers(o)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var mx="v0.6.1 smarter soldiers",gx={control:"joystick",invert:!1,sensitivity:1,holdAim:!1,quality:"high",volume:.8,invertLook:!1,recoil:1,btnOpacity:1,layouts:{},groundSetup:Cc,airSetup:Mc},Ic=class{constructor(){this.settings=Object.assign({},gx);try{Object.assign(this.settings,JSON.parse(localStorage.getItem("sh-settings")||"{}"))}catch{}let t=document.getElementById("app");this.renderer=new uo({antialias:this.settings.quality==="high",powerPreference:"high-performance"}),this.renderer.outputColorSpace=We,this.renderer.toneMapping=ac,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oc,t.appendChild(this.renderer.domElement),this.audio=new ko,this.audio.setVolume(this.settings.volume),this.ui=new Oo(t,this),this.input=new zo(t),this.input.applyLayout(this.settings.layouts),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.mode=null,this.paused=!1,this.menuScene(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode&&!this.paused&&this.pause(),this.audio.ctx&&(document.hidden?this.audio.ctx.suspend():this.audio.ctx.resume())}),window.onAndroidBack=()=>this.mode?(this.paused?this.quit():this.pause(),!0):!1,this.last=performance.now(),this.renderer.setAnimationLoop(e=>this.frame(e)),window.__game=this}saveSettings(){localStorage.setItem("sh-settings",JSON.stringify(this.settings)),this.audio.setVolume(this.settings.volume),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.applyQuality(),this.mode instanceof Gi&&this.input.setTilt(this.settings.control==="tilt")}applyQuality(){let t=this.settings.quality==="high";this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,t?1.6:1)),this.renderer.shadowMap.enabled=t,this.resize()}menuScene(){this.ui.mainMenu(mx),this.input.setLayout("none"),this.backdrop=new Gi(this,{combat:!1,backdrop:!0}),this.input.setLayout("none"),this.backdrop.hud.remove(),this.audio.silence(),this.ui.message("",0),this.applyQuality()}start(t){this.audio.start(),this.audio.setVolume(this.settings.volume);try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}this.ui.clearMenus(),this.ui.loading(!0),setTimeout(()=>{this.backdrop&&(this.backdrop.dispose(),this.backdrop=null),this.mode&&(this.mode.dispose(),this.mode=null),this.kind=t,this.mode=t==="ground"?new xr(this,this.settings.groundSetup):new Gi(this,{combat:t==="air",runway:t==="free",setup:this.settings.airSetup}),this.paused=!1,this.ui.loading(!1),this.resize(),document.body.classList.add("ingame")},30)}pause(){!this.mode||this.paused||(this.paused=!0,this.audio.silence(),this.input.setLayout("none"),this.ui.pauseMenu(()=>this.resume(),()=>this.quit()))}endBattle(t,e){if(!this.mode||this.paused)return;this.paused=!0,this.audio.silence(),this.input.setLayout("none");let n=this.kind;this.ui.endScreen(t,e,()=>this.start(n),()=>{this.quit(),this.ui.setup(n)},()=>this.quit())}resume(){this.ui.clearMenus(),this.paused=!1,this.input.setLayout(this.mode instanceof xr?"ground":"jet"),this.mode instanceof Gi&&this.audio.engineOn(),this.last=performance.now()}quit(){if(window.__updateReady&&window.Android&&Android.reload){Android.reload();return}this.ui.clearMenus(),this.mode.dispose(),this.mode=null,this.paused=!1,document.body.classList.remove("ingame"),this.menuScene()}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e);let n=this.mode||this.backdrop;n&&n.resize(t,e)}frame(t){let e=Math.min(.05,(t-this.last)/1e3);this.last=t;let n=this.mode;if(n&&!this.paused){let i=e>.02?2:1;for(let s=0;s<i;s++)n.update(e/i);this.input.endFrame(),this.renderer.render(n.scene,n.camera)}else!n&&this.backdrop?(this.backdropFly(e),this.renderer.render(this.backdrop.scene,this.backdrop.camera)):n&&this.renderer.render(n.scene,n.camera);this.ui.tick(e)}backdropFly(t){let e=this.backdrop,n=e.player;e.time+=t,n.inp.throttle=.7,n.inp.pitch=.02+Math.sin(e.time*.3)*.05,n.inp.roll=Math.sin(e.time*.2)*.12,n.pos.y<900&&(n.inp.pitch=.3),n.physics(t),(Math.hypot(n.pos.x,n.pos.z)>5e3||!n.alive)&&(n.alive=!0,e.spawnPlayer());let i=e.camera,s=e.time*.12;i.position.copy(n.pos).add(new P(Math.sin(s)*30,7+Math.sin(s*.7)*4,Math.cos(s)*30)),i.up.set(0,1,0),i.lookAt(n.pos),i.setViewOffset(innerWidth,innerHeight,-innerWidth*.24,0,innerWidth,innerHeight),i.fov=42,i.updateProjectionMatrix(),e.fx.update(t)}};window.buzz=r=>{try{window.Android&&Android.vibrate?Android.vibrate(r):navigator.vibrate&&navigator.vibrate(r)}catch{}};new Ic;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
