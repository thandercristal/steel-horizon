(()=>{var ac="170";var Nu=0,Nc=1,zu=2;var Wh=1,lc=2,Gi=3,xn=0,Qe=1,je=2,pn=0,mn=1,yn=2,zc=3,Fc=4,Fu=5,Pn=100,ku=101,Ou=102,Bu=103,Hu=104,Vu=200,Gu=201,Wu=202,qu=203,za=204,Fa=205,Xu=206,Yu=207,$u=208,Zu=209,Ju=210,Ku=211,ju=212,Qu=213,td=214,ka=0,Oa=1,Ba=2,ps=3,Ha=4,Va=5,Ga=6,Wa=7,Co=0,ed=1,id=2,gn=0,nd=1,sd=2,rd=3,cc=4,od=5,ad=6,ld=7;var qh=300,ms=301,gs=302,qa=303,Xa=304,Io=306,Nn=1e3,Un=1001,Ya=1002,pi=1003,cd=1004;var vr=1005;var yi=1006,ia=1007;var qi=1008;var $i=1009,Xh=1010,Yh=1011,js=1012,hc=1013,zn=1014,Li=1015,cr=1016,uc=1017,dc=1018,xs=1020,$h=35902,Zh=1021,Jh=1022,Ai=1023,Kh=1024,jh=1025,us=1026,ys=1027,fc=1028,pc=1029,Qh=1030,mc=1031;var gc=1033,Yr=33776,$r=33777,Zr=33778,Jr=33779,$a=35840,Za=35841,Ja=35842,Ka=35843,ja=36196,Qa=37492,tl=37496,el=37808,il=37809,nl=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,Kr=36492,ml=36494,gl=36495,tu=36283,xl=36284,yl=36285,vl=36286;var jr=2300,_l=2301,na=2302,kc=2400,Oc=2401,Bc=2402;var hd=3200,ud=3201;var Po=0,dd=1,fn="",We="srgb",Es="srgb-linear",Lo="linear",be="srgb";var $n=7680;var Hc=519,fd=512,pd=513,md=514,eu=515,gd=516,xd=517,yd=518,vd=519,Vc=35044,Do=35048;var Gc="300 es",Xi=2e3,Qr=2001,vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,Ml=180/Math.PI;function Ts(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[r&255]+Je[r>>8&255]+Je[r>>16&255]+Je[r>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Ye(r,t,e){return Math.max(t,Math.min(e,r))}function _d(r,t){return(r%t+t)%t}function ra(r,t,e){return(1-e)*r+e*t}function Os(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ri(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var _t=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class r{constructor(t,e,i,n,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],M=n[1],_=n[4],v=n[7],T=n[2],E=n[5],R=n[8];return s[0]=o*x+a*M+l*T,s[3]=o*m+a*_+l*E,s[6]=o*p+a*v+l*R,s[1]=c*x+h*M+u*T,s[4]=c*m+h*_+u*E,s[7]=c*p+h*v+u*R,s[2]=d*x+f*M+g*T,s[5]=d*m+f*_+g*E,s[8]=d*p+f*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oa.makeScale(t,e)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oa=new oe;function iu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function to(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Md(){let r=to("canvas");return r.style.display="block",r}var Wc={};function Xs(r){r in Wc||(Wc[r]=!0,console.warn(r))}function bd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function wd(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sd(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fn?Lo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ds(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var qc=[.64,.33,.3,.6,.15,.06],Xc=[.2126,.7152,.0722],Yc=[.3127,.329],$c=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[Es]:{primaries:qc,whitePoint:Yc,transfer:Lo,toXYZ:$c,fromXYZ:Zc,luminanceCoefficients:Xc,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:qc,whitePoint:Yc,transfer:be,toXYZ:$c,fromXYZ:Zc,luminanceCoefficients:Xc,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var Zn,bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zn===void 0&&(Zn=to("canvas")),Zn.width=t.width,Zn.height=t.height;let i=Zn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Zn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(aa(n[o].image)):s.push(aa(n[o]))}else s=aa(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function aa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Td=0,oi=class r extends vn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Un,n=Un,s=yi,o=qi,a=Ai,l=$i,c=r.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ts(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=qh;oi.DEFAULT_ANISOTROPY=1;var Ue=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,T=(p+1)/2,E=(h+d)/4,R=(u+x)/4,P=(g+m)/4;return _>v&&_>T?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=E/i,s=R/i):v>T?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=E/n,s=P/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=R/s,n=P/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends vn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new oi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pi,this.minFilter=pi,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pi,this.minFilter=pi,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),E=Math.atan2(T,p*M);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let v=a*M;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return la.copy(this).projectOnVector(t),this.sub(la)}reflect(t){return this.sub(la.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new I,Jc=new Pe,Ji=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Mr.subVectors(this.max,Bs),Jn.subVectors(t.a,Bs),Kn.subVectors(t.b,Bs),jn.subVectors(t.c,Bs),an.subVectors(Kn,Jn),ln.subVectors(jn,Kn),Sn.subVectors(Jn,jn);let e=[0,-an.z,an.y,0,-ln.z,ln.y,0,-Sn.z,Sn.y,an.z,0,-an.x,ln.z,0,-ln.x,Sn.z,0,-Sn.x,-an.y,an.x,0,-ln.y,ln.x,0,-Sn.y,Sn.x,0];return!ca(e,Jn,Kn,jn,Mr)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,Jn,Kn,jn,Mr))?!1:(br.crossVectors(an,ln),e=[br.x,br.y,br.z],ca(e,Jn,Kn,jn,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ki=[new I,new I,new I,new I,new I,new I,new I,new I],Si=new I,_r=new Ji,Jn=new I,Kn=new I,jn=new I,an=new I,ln=new I,Sn=new I,Bs=new I,Mr=new I,br=new I,En=new I;function ca(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){En.fromArray(r,s);let a=n.x*Math.abs(En.x)+n.y*Math.abs(En.y)+n.z*Math.abs(En.z),l=t.dot(En),c=e.dot(En),h=i.dot(En);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ad=new Ji,Hs=new I,ha=new I,_n=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ad.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(ha)),this.expandByPoint(Hs.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new I,ua=new I,wr=new I,cn=new I,da=new I,Sr=new I,fa=new I,no=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ua.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),cn.copy(this.origin).sub(ua);let s=t.distanceTo(e)*.5,o=-this.direction.dot(wr),a=cn.dot(this.direction),l=-cn.dot(wr),c=cn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ua).addScaledVector(wr,d),f}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,n,s){da.subVectors(e,t),Sr.subVectors(i,t),fa.crossVectors(da,Sr);let o=this.direction.dot(fa),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cn.subVectors(this.origin,t);let l=a*this.direction.dot(Sr.crossVectors(cn,Sr));if(l<0)return null;let c=a*this.direction.dot(da.cross(cn));if(c<0||l+c>o)return null;let h=-a*cn.dot(fa);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class r{constructor(t,e,i,n,s,o,a,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,n,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Qn.setFromMatrixColumn(t,0).length(),s=1/Qn.setFromMatrixColumn(t,1).length(),o=1/Qn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Cd)}lookAt(t,e,i){let n=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),hn.crossVectors(i,di),hn.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),hn.crossVectors(i,di)),hn.normalize(),Er.crossVectors(di,hn),n[0]=hn.x,n[4]=Er.x,n[8]=di.x,n[1]=hn.y,n[5]=Er.y,n[9]=di.y,n[2]=hn.z,n[6]=Er.z,n[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],_=i[7],v=i[11],T=i[15],E=n[0],R=n[4],P=n[8],w=n[12],y=n[1],A=n[5],B=n[9],k=n[13],G=n[2],et=n[6],Z=n[10],Q=n[14],j=n[3],Mt=n[7],bt=n[11],Dt=n[15];return s[0]=o*E+a*y+l*G+c*j,s[4]=o*R+a*A+l*et+c*Mt,s[8]=o*P+a*B+l*Z+c*bt,s[12]=o*w+a*k+l*Q+c*Dt,s[1]=h*E+u*y+d*G+f*j,s[5]=h*R+u*A+d*et+f*Mt,s[9]=h*P+u*B+d*Z+f*bt,s[13]=h*w+u*k+d*Q+f*Dt,s[2]=g*E+x*y+m*G+p*j,s[6]=g*R+x*A+m*et+p*Mt,s[10]=g*P+x*B+m*Z+p*bt,s[14]=g*w+x*k+m*Q+p*Dt,s[3]=M*E+_*y+v*G+T*j,s[7]=M*R+_*A+v*et+T*Mt,s[11]=M*P+_*B+v*Z+T*bt,s[15]=M*w+_*k+v*Q+T*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-n*c*u-s*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+s*o*d-n*o*f+n*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,T=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=e*M+i*_+n*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=M*R,t[1]=(x*d*s-u*m*s-x*n*f+i*m*f+u*n*p-i*d*p)*R,t[2]=(a*m*s-x*l*s+x*n*c-i*m*c-a*n*p+i*l*p)*R,t[3]=(u*l*s-a*d*s-u*n*c+i*d*c+a*n*f-i*l*f)*R,t[4]=_*R,t[5]=(h*m*s-g*d*s+g*n*f-e*m*f-h*n*p+e*d*p)*R,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*R,t[7]=(o*d*s-h*l*s+h*n*c-e*d*c-o*n*f+e*l*f)*R,t[8]=v*R,t[9]=(g*u*s-h*x*s-g*i*f+e*x*f+h*i*p-e*u*p)*R,t[10]=(o*x*s-g*a*s+g*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*R,t[12]=T*R,t[13]=(h*x*n-g*u*n+g*i*d-e*x*d-h*i*m+e*u*m)*R,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*R,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,M=l*c,_=l*h,v=l*u,T=i.x,E=i.y,R=i.z;return n[0]=(1-(x+p))*T,n[1]=(f+v)*T,n[2]=(g-_)*T,n[3]=0,n[4]=(f-v)*E,n[5]=(1-(d+p))*E,n[6]=(m+M)*E,n[7]=0,n[8]=(g+_)*R,n[9]=(m-M)*R,n[10]=(1-(d+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Qn.set(n[0],n[1],n[2]).length(),o=Qn.set(n[4],n[5],n[6]).length(),a=Qn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ei.copy(this);let c=1/s,h=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=Xi){let l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(a===Xi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Qr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Xi){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),d=(e+t)*c,f=(i+n)*h,g,x;if(a===Xi)g=(o+s)*u,x=-2*u;else if(a===Qr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qn=new I,Ei=new le,Rd=new I(0,0,0),Cd=new I(1,1,1),hn=new I,Er=new I,di=new I,Kc=new le,jc=new Pe,ke=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jc.setFromEuler(this),this.setFromQuaternion(jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Id=0,Qc=new I,ts=new Pe,Bi=new le,Tr=new I,Vs=new I,Pd=new I,Ld=new Pe,th=new I(1,0,0),eh=new I(0,1,0),ih=new I(0,0,1),nh={type:"added"},Dd={type:"removed"},es={type:"childadded",child:null},pa={type:"childremoved",child:null},Oe=class r extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new ke,i=new Pe,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new le},normalMatrix:{value:new oe}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Tr.copy(t):Tr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Vs,Tr,this.up):Bi.lookAt(Tr,Vs,this.up),this.quaternion.setFromRotationMatrix(Bi),n&&(Bi.extractRotation(n.matrixWorld),ts.setFromRotationMatrix(Bi),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Oe.DEFAULT_UP=new I(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new I,Hi=new I,ma=new I,Vi=new I,is=new I,ns=new I,sh=new I,ga=new I,xa=new I,ya=new I,va=new Ue,_a=new Ue,Ma=new Ue,Ln=class r{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ti.subVectors(n,e),Hi.subVectors(i,e),ma.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(Hi),l=Ti.dot(ma),c=Hi.dot(Hi),h=Hi.dot(ma),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return va.setScalar(0),_a.setScalar(0),Ma.setScalar(0),va.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,i),Ma.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(va,s.x),o.addScaledVector(_a,s.y),o.addScaledVector(Ma,s.z),o}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),Hi.subVectors(t,e),Ti.cross(Hi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),Ti.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;is.subVectors(n,i),ns.subVectors(s,i),ga.subVectors(t,i);let l=is.dot(ga),c=ns.dot(ga);if(l<=0&&c<=0)return e.copy(i);xa.subVectors(t,n);let h=is.dot(xa),u=ns.dot(xa);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(is,o);ya.subVectors(t,s);let f=is.dot(ya),g=ns.dot(ya);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(ns,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sh.subVectors(s,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(sh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(is,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function ba(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=_d(t,1),e=Ye(e,0,1),i=Ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ba(o,s,t+1/3),this.g=ba(o,s,t),this.b=ba(o,s,t-1/3)}return de.toWorkingColorSpace(this,n),this}setStyle(t,e=We){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=nu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return de.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ye(Ke.r*255,0,255))*65536+Math.round(Ye(Ke.g*255,0,255))*256+Math.round(Ye(Ke.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,n=Ke.g,s=Ke.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=We){de.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,n=Ke.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Ar);let i=ra(un.h,Ar.h,e),n=ra(un.s,Ar.s,e),s=ra(un.l,Ar.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Vt;Vt.NAMES=nu;var Ud=0,Di=class extends vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ts(),this.name="",this.blending=mn,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Fa,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mn&&(i.blending=this.blending),this.side!==xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==za&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==Pn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ii=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new I,Rr=new _t,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vc,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ri(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array),n=ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array),n=ri(n,this.array),s=ri(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var ro=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oo=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Nd=0,xi=new le,wa=new Oe,ss=new I,fi=new Ji,Gs=new Ji,Ge=new I,Ce=class r extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?oo:ro)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new oe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(fi.min,Gs.min),fi.expandByPoint(Ge),Ge.addVectors(fi.max,Gs.max),fi.expandByPoint(Ge)):(fi.expandByPoint(Gs.min),fi.expandByPoint(Gs.max))}fi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(t,c),Ge.add(ss)),n=Math.max(n,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new I,l[P]=new I;let c=new I,h=new I,u=new I,d=new _t,f=new _t,g=new _t,x=new I,m=new I;function p(P,w,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(x),a[w].add(x),a[y].add(x),l[P].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,w=M.length;P<w;++P){let y=M[P],A=y.start,B=y.count;for(let k=A,G=A+B;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new I,v=new I,T=new I,E=new I;function R(P){T.fromBufferAttribute(n,P),E.copy(T);let w=a[P];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(E,w);let A=v.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,A)}for(let P=0,w=M.length;P<w;++P){let y=M[P],A=y.start,B=y.count;for(let k=A,G=A+B;k<G;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,s=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new le,Tn=new no,Cr=new _n,oh=new I,Ir=new I,Pr=new I,Lr=new I,Sa=new I,Dr=new I,ah=new I,Ur=new I,Kt=class extends Oe{constructor(t=new Ce,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Dr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Sa.fromBufferAttribute(u,t),o?Dr.addScaledVector(Sa,h):Dr.addScaledVector(Sa.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(s),Tn.copy(t.ray).recast(t.near),!(Cr.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(Cr,oh)===null||Tn.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(rh.copy(s).invert(),Tn.copy(t.ray).applyMatrix4(rh),!(i.boundingBox!==null&&Tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,T=_;v<T;v+=3){let E=a.getX(v),R=a.getX(v+1),P=a.getX(v+2);n=Nr(this,p,t,i,c,h,u,E,R,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);n=Nr(this,o,t,i,c,h,u,M,_,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,T=_;v<T;v+=3){let E=v,R=v+1,P=v+2;n=Nr(this,p,t,i,c,h,u,E,R,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,v=m+2;n=Nr(this,o,t,i,c,h,u,M,_,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function zd(r,t,e,i,n,s,o,a){let l;if(t.side===Qe?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===xn,a),l===null)return null;Ur.copy(a),Ur.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ur);return c<e.near||c>e.far?null:{distance:c,point:Ur.clone(),object:r}}function Nr(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,Ir),r.getVertexPosition(l,Pr),r.getVertexPosition(c,Lr);let h=zd(r,t,e,i,Ir,Pr,Lr,ah);if(h){let u=new I;Ln.getBarycoord(ah,Ir,Pr,Lr,u),n&&(h.uv=Ln.getInterpolatedAttribute(n,a,l,c,u,new _t)),s&&(h.uv1=Ln.getInterpolatedAttribute(s,a,l,c,u,new _t)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Ln.getNormal(Ir,Pr,Lr,d.normal),h.face=d,h.barycoord=u}return h}var Le=class r extends Ce{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(x,m,p,M,_,v,T,E,R,P,w){let y=v/R,A=T/P,B=v/2,k=T/2,G=E/2,et=R+1,Z=P+1,Q=0,j=0,Mt=new I;for(let bt=0;bt<Z;bt++){let Dt=bt*A-k;for(let Yt=0;Yt<et;Yt++){let ie=Yt*y-B;Mt[x]=ie*M,Mt[m]=Dt*_,Mt[p]=G,c.push(Mt.x,Mt.y,Mt.z),Mt[x]=0,Mt[m]=0,Mt[p]=E>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),u.push(Yt/R),u.push(1-bt/P),Q+=1}}for(let bt=0;bt<P;bt++)for(let Dt=0;Dt<R;Dt++){let Yt=d+Dt+et*bt,ie=d+Dt+et*(bt+1),rt=d+(Dt+1)+et*(bt+1),xt=d+(Dt+1)+et*bt;l.push(Yt,ie,xt),l.push(ie,rt,xt),j+=6}a.addGroup(f,j,w),f+=j,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ei(r){let t={};for(let e=0;e<r.length;e++){let i=vs(r[e]);for(let n in i)t[n]=i[n]}return t}function Fd(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function su(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var kd={clone:vs,merge:ei},Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ao=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dn=new I,lh=new _t,ch=new _t,$e=class extends ao{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,lh,ch),e.subVectors(ch,lh)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,El=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new $e(rs,os,t,e);n.layers=this.layers,this.add(n);let s=new $e(rs,os,t,e);s.layers=this.layers,this.add(s);let o=new $e(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new $e(rs,os,t,e);a.layers=this.layers,this.add(a);let l=new $e(rs,os,t,e);l.layers=this.layers,this.add(l);let c=new $e(rs,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},lo=class extends oi{constructor(t,e,i,n,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tl=class extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new lo(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Le(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:pn});s.uniforms.tEquirect.value=e;let o=new Kt(n,s),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=yi),new El(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Ea=new I,Hd=new I,Vd=new oe,Wi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ea.subVectors(i,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ea),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vd.getNormalMatrix(t),n=this.coplanarPoint(Ea).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},An=new _n,zr=new I,Qs=class{constructor(t=new Wi,e=new Wi,i=new Wi,n=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){let i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],M=n[13],_=n[14],v=n[15];if(i[0].setComponents(l-s,d-c,m-f,v-p).normalize(),i[1].setComponents(l+s,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+M).normalize(),i[3].setComponents(l-o,d-h,m-g,v-M).normalize(),i[4].setComponents(l-a,d-u,m-x,v-_).normalize(),e===Xi)i[5].setComponents(l+a,d+u,m+x,v+_).normalize();else if(e===Qr)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),An.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),An.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(An)}intersectsSprite(t){return An.center.set(0,0,0),An.radius=.7071067811865476,An.applyMatrix4(t.matrixWorld),this.intersectsSphere(An)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(zr.x=n.normal.x>0?t.max.x:t.min.x,zr.y=n.normal.y>0?t.max.y:t.min.y,zr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ru(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Gd(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var vi=class r extends Ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let _=0;_<c;_++){let v=_*u-s;g.push(v,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let _=M+c*p,v=M+c*(p+1),T=M+1+c*(p+1),E=M+1+c*p;f.push(_,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Gf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,x0=`#define TOON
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
}`,y0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Wd,alphahash_pars_fragment:qd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:$d,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:Kd,batching_pars_vertex:jd,batching_vertex:Qd,begin_vertex:tf,beginnormal_vertex:ef,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:uf,color_pars_vertex:df,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:xf,displacementmap_vertex:yf,emissivemap_fragment:vf,emissivemap_pars_fragment:_f,colorspace_fragment:Mf,colorspace_pars_fragment:bf,envmap_fragment:wf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:Ef,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Af,fog_vertex:Rf,fog_pars_vertex:Cf,fog_fragment:If,fog_pars_fragment:Pf,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Df,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Nf,lights_pars_begin:zf,lights_toon_fragment:kf,lights_toon_pars_fragment:Of,lights_phong_fragment:Bf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Wf,lights_fragment_maps:qf,lights_fragment_end:Xf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Jf,map_fragment:Kf,map_pars_fragment:jf,map_particle_fragment:Qf,map_particle_pars_fragment:tp,metalnessmap_fragment:ep,metalnessmap_pars_fragment:ip,morphinstance_vertex:np,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:op,morphtarget_vertex:ap,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:xp,opaque_fragment:yp,packing:vp,premultiplied_alpha_fragment:_p,project_vertex:Mp,dithering_fragment:bp,dithering_pars_fragment:wp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Dp,specularmap_fragment:Up,specularmap_pars_fragment:Np,tonemapping_fragment:zp,tonemapping_pars_fragment:Fp,transmission_fragment:kp,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:Hp,uv_vertex:Vp,worldpos_vertex:Gp,background_vert:Wp,background_frag:qp,backgroundCube_vert:Xp,backgroundCube_frag:Yp,cube_vert:$p,cube_frag:Zp,depth_vert:Jp,depth_frag:Kp,distanceRGBA_vert:jp,distanceRGBA_frag:Qp,equirect_vert:t0,equirect_frag:e0,linedashed_vert:i0,linedashed_frag:n0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:o0,meshlambert_frag:a0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:f0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:x0,points_vert:y0,points_frag:v0,shadow_vert:_0,shadow_frag:M0,sprite_vert:b0,sprite_frag:w0},At={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Pi={basic:{uniforms:ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:ei([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:ei([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:ei([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:ei([At.points,At.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:ei([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:ei([At.common,At.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:ei([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:ei([At.sprite,At.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:ei([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:ei([At.lights,At.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Pi.physical={uniforms:ei([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Fr={r:0,b:0,g:0},Rn=new ke,S0=new le;function E0(r,t,e,i,n,s,o){let a=new Vt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,v=g(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Io)?(h===void 0&&(h=new Kt(new Le(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:vs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Rn.copy(_.backgroundRotation),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Rn)),h.material.toneMapped=de.getTransfer(v.colorSpace)!==be,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Kt(new vi(2,2),new ai({name:"BackgroundMaterial",uniforms:vs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=de.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Fr,su(r)),i.buffers.color.setClear(Fr.r,Fr.g,Fr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m}}function T0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(y,A,B,k,G){let et=!1,Z=u(k,B,A);s!==Z&&(s=Z,c(s.object)),et=f(y,k,B,G),et&&g(y,k,B,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,v(y,A,B,k),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,A,B){let k=B.wireframe===!0,G=i[y.id];G===void 0&&(G={},i[y.id]=G);let et=G[A.id];et===void 0&&(et={},G[A.id]=et);let Z=et[k];return Z===void 0&&(Z=d(l()),et[k]=Z),Z}function d(y){let A=[],B=[],k=[];for(let G=0;G<e;G++)A[G]=0,B[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:B,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,A,B,k){let G=s.attributes,et=A.attributes,Z=0,Q=B.getAttributes();for(let j in Q)if(Q[j].location>=0){let bt=G[j],Dt=et[j];if(Dt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(Dt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(Dt=y.instanceColor)),bt===void 0||bt.attribute!==Dt||Dt&&bt.data!==Dt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==k}function g(y,A,B,k){let G={},et=A.attributes,Z=0,Q=B.getAttributes();for(let j in Q)if(Q[j].location>=0){let bt=et[j];bt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor));let Dt={};Dt.attribute=bt,bt&&bt.data&&(Dt.data=bt.data),G[j]=Dt,Z++}s.attributes=G,s.attributesNum=Z,s.index=k}function x(){let y=s.newAttributes;for(let A=0,B=y.length;A<B;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){let B=s.newAttributes,k=s.enabledAttributes,G=s.attributeDivisors;B[y]=1,k[y]===0&&(r.enableVertexAttribArray(y),k[y]=1),G[y]!==A&&(r.vertexAttribDivisor(y,A),G[y]=A)}function M(){let y=s.newAttributes,A=s.enabledAttributes;for(let B=0,k=A.length;B<k;B++)A[B]!==y[B]&&(r.disableVertexAttribArray(B),A[B]=0)}function _(y,A,B,k,G,et,Z){Z===!0?r.vertexAttribIPointer(y,A,B,G,et):r.vertexAttribPointer(y,A,B,k,G,et)}function v(y,A,B,k){x();let G=k.attributes,et=B.getAttributes(),Z=A.defaultAttributeValues;for(let Q in et){let j=et[Q];if(j.location>=0){let Mt=G[Q];if(Mt===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Mt=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Mt=y.instanceColor)),Mt!==void 0){let bt=Mt.normalized,Dt=Mt.itemSize,Yt=t.get(Mt);if(Yt===void 0)continue;let ie=Yt.buffer,rt=Yt.type,xt=Yt.bytesPerElement,zt=rt===r.INT||rt===r.UNSIGNED_INT||Mt.gpuType===hc;if(Mt.isInterleavedBufferAttribute){let yt=Mt.data,Ht=yt.stride,Zt=Mt.offset;if(yt.isInstancedInterleavedBuffer){for(let $t=0;$t<j.locationSize;$t++)p(j.location+$t,yt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let $t=0;$t<j.locationSize;$t++)m(j.location+$t);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let $t=0;$t<j.locationSize;$t++)_(j.location+$t,Dt/j.locationSize,rt,bt,Ht*xt,(Zt+Dt/j.locationSize*$t)*xt,zt)}else{if(Mt.isInstancedBufferAttribute){for(let yt=0;yt<j.locationSize;yt++)p(j.location+yt,Mt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let yt=0;yt<j.locationSize;yt++)m(j.location+yt);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let yt=0;yt<j.locationSize;yt++)_(j.location+yt,Dt/j.locationSize,rt,bt,Dt*xt,Dt/j.locationSize*yt*xt,zt)}}else if(Z!==void 0){let bt=Z[Q];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(j.location,bt);break;case 3:r.vertexAttrib3fv(j.location,bt);break;case 4:r.vertexAttrib4fv(j.location,bt);break;default:r.vertexAttrib1fv(j.location,bt)}}}}M()}function T(){P();for(let y in i){let A=i[y];for(let B in A){let k=A[B];for(let G in k)h(k[G].object),delete k[G];delete A[B]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let A=i[y.id];for(let B in A){let k=A[B];for(let G in k)h(k[G].object),delete k[G];delete A[B]}delete i[y.id]}function R(y){for(let A in i){let B=i[A];if(B[y.id]===void 0)continue;let k=B[y.id];for(let G in k)h(k[G].object),delete k[G];delete B[y.id]}}function P(){w(),o=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function A0(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R0(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Ai&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==$i&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Li&&!P)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function C0(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Wi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:i,_=M*4,v=p.clippingState||null;l.value=v,v=h(g,d,_,f);for(let T=0;T!==_;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function I0(r){let t=new WeakMap;function e(o,a){return a===qa?o.mapping=ms:a===Xa&&(o.mapping=gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===qa||a===Xa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Tl(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var co=class extends ao{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,hh=[.125,.215,.35,.446,.526,.582],Dn=20,Ta=new co,uh=new Vt,Aa=null,Ra=0,Ca=0,Ia=!1,In=(1+Math.sqrt(5))/2,as=1/In,dh=[new I(-In,as,0),new I(In,as,0),new I(-as,0,In),new I(as,0,In),new I(0,In,-as),new I(0,In,as),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Aa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Aa,Ra,Ca),this._renderer.xr.enabled=Ia,t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Aa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:cr,format:Ai,colorSpace:Es,depthBuffer:!1},n=fh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(s)),this._blurMaterial=L0(s,t,e)}return n}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,i,n){let a=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(uh),h.toneMapping=gn,h.autoClear=!1;let f=new ii({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new Kt(new Le,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(uh),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;kr(n,M*_,p>2?_:0,_,_),h.setRenderTarget(n),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ms||t.mapping===gs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;kr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ta)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=dh[(n-s-1)%dh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Dn-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Dn;m>Dn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Dn}`);let p=[],M=0;for(let R=0;R<Dn;++R){let P=R/x,w=Math.exp(-P*P/2);p.push(w),R===0?M+=w:R<m&&(M+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let v=this._sizeLods[n],T=3*v*(n>_-cs?n-_+cs:0),E=4*(this._cubeSize-v);kr(e,T,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Ta)}};function P0(r){let t=[],e=[],i=[],n=r,s=r-cs+1+hh.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>r-cs?l=hh[o-r+cs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,P=E>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(w,x*g*E),_.set(d,m*g*E);let y=[E,E,E,E,E,E];v.set(y,p*g*E)}let T=new Ce;T.setAttribute("position",new ye(M,x)),T.setAttribute("uv",new ye(_,m)),T.setAttribute("faceIndex",new ye(v,p)),t.push(T),n>cs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fh(r,t,e){let i=new Zi(r,t,e);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function L0(r,t,e){let i=new Float32Array(Dn),n=new I(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Dn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:xc(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function ph(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function mh(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function D0(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===qa||l===Xa,h=l===ms||l===gs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ho(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ho(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function U0(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function N0(r,t,e,i){let n={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete n[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let _=0,v=M.length;_<v;_+=3){let T=M[_+0],E=M[_+1],R=M[_+2];d.push(T,E,E,R,R,T)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,v=M.length/3-1;_<v;_+=3){let T=_+0,E=_+1,R=_+2;d.push(T,E,E,R,R,T)}}else return;let m=new(iu(d)?oo:ro)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function z0(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F0(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function k0(r,t,e){let i=new WeakMap,n=new Ue;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*u),R=new io(E,v,T,u);R.type=Li,R.needsUpdate=!0;let P=_*4;for(let y=0;y<u;y++){let A=m[y],B=p[y],k=M[y],G=v*T*4*y;for(let et=0;et<A.count;et++){let Z=et*P;f===!0&&(n.fromBufferAttribute(A,et),E[G+Z+0]=n.x,E[G+Z+1]=n.y,E[G+Z+2]=n.z,E[G+Z+3]=0),g===!0&&(n.fromBufferAttribute(B,et),E[G+Z+4]=n.x,E[G+Z+5]=n.y,E[G+Z+6]=n.z,E[G+Z+7]=0),x===!0&&(n.fromBufferAttribute(k,et),E[G+Z+8]=n.x,E[G+Z+9]=n.y,E[G+Z+10]=n.z,E[G+Z+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new _t(v,T)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function O0(r,t,e,i){let n=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var uo=class extends oi{constructor(t,e,i,n,s,o,a,l,c,h=us){if(h!==us&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===us&&(i=zn),i===void 0&&h===ys&&(i=xs),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pi,this.minFilter=l!==void 0?l:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ou=new oi,gh=new uo(1,1),au=new io,lu=new Sl,cu=new lo,xh=[],yh=[],vh=new Float32Array(16),_h=new Float32Array(9),Mh=new Float32Array(4);function As(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=xh[n];if(s===void 0&&(s=new Float32Array(n),xh[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Be(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Uo(r,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function B0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function H0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function V0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function G0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function W0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Be(e,i))return;Mh.set(i),r.uniformMatrix2fv(this.addr,!1,Mh),He(e,i)}}function q0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Be(e,i))return;_h.set(i),r.uniformMatrix3fv(this.addr,!1,_h),He(e,i)}}function X0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Be(e,i))return;vh.set(i),r.uniformMatrix4fv(this.addr,!1,vh),He(e,i)}}function Y0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function Z0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function J0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function K0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function j0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function Q0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function tm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function em(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(gh.compareFunction=eu,s=gh):s=ou,e.setTexture2D(t||s,n)}function im(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||lu,n)}function nm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||cu,n)}function sm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||au,n)}function rm(r){switch(r){case 5126:return B0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return Y0;case 35667:case 35671:return $0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return sm}}function om(r,t){r.uniform1fv(this.addr,t)}function am(r,t){let e=As(t,this.size,2);r.uniform2fv(this.addr,e)}function lm(r,t){let e=As(t,this.size,3);r.uniform3fv(this.addr,e)}function cm(r,t){let e=As(t,this.size,4);r.uniform4fv(this.addr,e)}function hm(r,t){let e=As(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function um(r,t){let e=As(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function dm(r,t){let e=As(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function fm(r,t){r.uniform1iv(this.addr,t)}function pm(r,t){r.uniform2iv(this.addr,t)}function mm(r,t){r.uniform3iv(this.addr,t)}function gm(r,t){r.uniform4iv(this.addr,t)}function xm(r,t){r.uniform1uiv(this.addr,t)}function ym(r,t){r.uniform2uiv(this.addr,t)}function vm(r,t){r.uniform3uiv(this.addr,t)}function _m(r,t){r.uniform4uiv(this.addr,t)}function Mm(r,t,e){let i=this.cache,n=t.length,s=Uo(e,n);Be(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||ou,s[o])}function bm(r,t,e){let i=this.cache,n=t.length,s=Uo(e,n);Be(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||lu,s[o])}function wm(r,t,e){let i=this.cache,n=t.length,s=Uo(e,n);Be(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||cu,s[o])}function Sm(r,t,e){let i=this.cache,n=t.length,s=Uo(e,n);Be(i,s)||(r.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||au,s[o])}function Em(r){switch(r){case 5126:return om;case 35664:return am;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return xm;case 36294:return ym;case 36295:return vm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Sm}}var Al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rm(e.type)}},Rl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Em(e.type)}},Cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},Pa=/(\w+)(\])?(\[|\.)?/g;function bh(r,t){r.seq.push(t),r.map[t.id]=t}function Tm(r,t,e){let i=r.name,n=i.length;for(Pa.lastIndex=0;;){let s=Pa.exec(i),o=Pa.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){bh(e,c===void 0?new Al(a,r,t):new Rl(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Cl(a),bh(e,u)),e=u}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);Tm(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function wh(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Am=37297,Rm=0;function Cm(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Sh=new oe;function Im(r){de._getMatrix(Sh,de.workingColorSpace,r);let t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(r)){case Lo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Eh(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Cm(r.getShaderSource(t),o)}else return n}function Pm(r,t){let e=Im(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lm(r,t){let e;switch(t){case nd:e="Linear";break;case sd:e="Reinhard";break;case rd:e="Cineon";break;case cc:e="ACESFilmic";break;case ad:e="AgX";break;case ld:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Or=new I;function Dm(){de.getLuminanceCoefficients(Or);let r=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Um(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Nm(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zm(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ys(r){return r!==""}function Th(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(r){return r.replace(Fm,Om)}var km=new Map;function Om(r,t){let e=ne[t];if(e===void 0){let i=km.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(r){return r.replace(Bm,Hm)}function Hm(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ch(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Vm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Gm(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wm(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function qm(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Co:t="ENVMAP_BLENDING_MULTIPLY";break;case ed:t="ENVMAP_BLENDING_MIX";break;case id:t="ENVMAP_BLENDING_ADD";break}return t}function Xm(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Ym(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vm(e),c=Gm(e),h=Wm(e),u=qm(e),d=Xm(e),f=Um(e),g=Nm(s),x=n.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?ne.tonemapping_pars_fragment:"",e.toneMapping!==gn?Lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Pm("linearToOutputTexel",e.outputColorSpace),Dm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Il(o),o=Th(o,e),o=Ah(o,e),a=Il(a),a=Th(a,e),a=Ah(a,e),o=Rh(o),a=Rh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+m+o,v=M+p+a,T=wh(n,n.VERTEX_SHADER,_),E=wh(n,n.FRAGMENT_SHADER,v);n.attachShader(x,T),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(A){if(r.debug.checkShaderErrors){let B=n.getProgramInfoLog(x).trim(),k=n.getShaderInfoLog(T).trim(),G=n.getShaderInfoLog(E).trim(),et=!0,Z=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(et=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,T,E);else{let Q=Eh(n,T,"vertex"),j=Eh(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+Q+`
`+j)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||G==="")&&(Z=!1);Z&&(A.diagnostics={runnable:et,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(T),n.deleteShader(E),P=new fs(n,x),w=zm(n,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(x,Am)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var $m=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ll(t),e.set(t,i)),i}},Ll=class{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}};function Zm(r,t,e,i,n,s,o){let a=new so,l=new Pl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,A,B,k){let G=B.fog,et=k.geometry,Z=w.isMeshStandardMaterial?B.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),j=Q&&Q.mapping===Io?Q.image.height:null,Mt=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let bt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Dt=bt!==void 0?bt.length:0,Yt=0;et.morphAttributes.position!==void 0&&(Yt=1),et.morphAttributes.normal!==void 0&&(Yt=2),et.morphAttributes.color!==void 0&&(Yt=3);let ie,rt,xt,zt;if(Mt){let fe=Pi[Mt];ie=fe.vertexShader,rt=fe.fragmentShader}else ie=w.vertexShader,rt=w.fragmentShader,l.update(w),xt=l.getVertexShaderID(w),zt=l.getFragmentShaderID(w);let yt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),Zt=k.isInstancedMesh===!0,$t=k.isBatchedMesh===!0,ce=!!w.map,ht=!!w.matcap,ft=!!Q,z=!!w.aoMap,kt=!!w.lightMap,mt=!!w.bumpMap,Ft=!!w.normalMap,wt=!!w.displacementMap,Wt=!!w.emissiveMap,Rt=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,J=w.clearcoat>0,ot=w.dispersion>0,ct=w.iridescence>0,at=w.sheen>0,Ot=w.transmission>0,Tt=S&&!!w.anisotropyMap,Ut=J&&!!w.clearcoatMap,ae=J&&!!w.clearcoatNormalMap,gt=J&&!!w.clearcoatRoughnessMap,It=ct&&!!w.iridescenceMap,Gt=ct&&!!w.iridescenceThicknessMap,Jt=at&&!!w.sheenColorMap,Pt=at&&!!w.sheenRoughnessMap,se=!!w.specularMap,ee=!!w.specularColorMap,Me=!!w.specularIntensityMap,W=Ot&&!!w.transmissionMap,St=Ot&&!!w.thicknessMap,it=!!w.gradientMap,lt=!!w.alphaMap,Lt=w.alphaTest>0,Ct=!!w.alphaHash,qt=!!w.extensions,Ee=gn;w.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Ee=r.toneMapping);let Ve={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:ie,fragmentShader:rt,defines:w.defines,customVertexShaderID:xt,customFragmentShaderID:zt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:$t,batchingColor:$t&&k._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&k.instanceColor!==null,instancingMorph:Zt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?r.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Es,alphaToCoverage:!!w.alphaToCoverage,map:ce,matcap:ht,envMap:ft,envMapMode:ft&&Q.mapping,envMapCubeUVHeight:j,aoMap:z,lightMap:kt,bumpMap:mt,normalMap:Ft,displacementMap:d&&wt,emissiveMap:Wt,normalMapObjectSpace:Ft&&w.normalMapType===dd,normalMapTangentSpace:Ft&&w.normalMapType===Po,metalnessMap:Rt,roughnessMap:C,anisotropy:S,anisotropyMap:Tt,clearcoat:J,clearcoatMap:Ut,clearcoatNormalMap:ae,clearcoatRoughnessMap:gt,dispersion:ot,iridescence:ct,iridescenceMap:It,iridescenceThicknessMap:Gt,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:Pt,specularMap:se,specularColorMap:ee,specularIntensityMap:Me,transmission:Ot,transmissionMap:W,thicknessMap:St,gradientMap:it,opaque:w.transparent===!1&&w.blending===mn&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:Lt,alphaHash:Ct,combine:w.combine,mapUv:ce&&x(w.map.channel),aoMapUv:z&&x(w.aoMap.channel),lightMapUv:kt&&x(w.lightMap.channel),bumpMapUv:mt&&x(w.bumpMap.channel),normalMapUv:Ft&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:Wt&&x(w.emissiveMap.channel),metalnessMapUv:Rt&&x(w.metalnessMap.channel),roughnessMapUv:C&&x(w.roughnessMap.channel),anisotropyMapUv:Tt&&x(w.anisotropyMap.channel),clearcoatMapUv:Ut&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(w.sheenRoughnessMap.channel),specularMapUv:se&&x(w.specularMap.channel),specularColorMapUv:ee&&x(w.specularColorMap.channel),specularIntensityMapUv:Me&&x(w.specularIntensityMap.channel),transmissionMapUv:W&&x(w.transmissionMap.channel),thicknessMapUv:St&&x(w.thicknessMap.channel),alphaMapUv:lt&&x(w.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Ft||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!et.attributes.uv&&(ce||lt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ht,skinning:k.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Yt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ce&&w.map.isVideoTexture===!0&&de.getTransfer(w.map.colorSpace)===be,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&de.getTransfer(w.emissiveMap.colorSpace)===be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===je,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)y.push(A),y.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(M(y,w),_(y,w),y.push(r.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let y=g[w.type],A;if(y){let B=Pi[y];A=kd.clone(B.uniforms)}else A=w.uniforms;return A}function T(w,y){let A;for(let B=0,k=h.length;B<k;B++){let G=h[B];if(G.cacheKey===y){A=G,++A.usedTimes;break}}return A===void 0&&(A=new Ym(r,y,w,s),h.push(A)),A}function E(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function Jm(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Km(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ih(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ph(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Km),i.length>1&&i.sort(d||Ih),n.length>1&&n.sort(d||Ih)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function jm(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new Ph,r.set(i,[o])):n>=s.length?(o=new Ph,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Qm(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function tg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var eg=0;function ig(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ng(r){let t=new Qm,e=tg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,s=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,_=0,v=0,T=0,E=0,R=0;c.sort(ig);for(let w=0,y=c.length;w<y;w++){let A=c[w],B=A.color,k=A.intensity,G=A.distance,et=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(A.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(A.sh.coefficients[Z],k);R++}else if(A.isDirectionalLight){let Z=t.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,j=e.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=et,i.directionalShadowMatrix[f]=A.shadow.matrix,M++}i.directional[f]=Z,f++}else if(A.isSpotLight){let Z=t.get(A);Z.position.setFromMatrixPosition(A.matrixWorld),Z.color.copy(B).multiplyScalar(k),Z.distance=G,Z.coneCos=Math.cos(A.angle),Z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Z.decay=A.decay,i.spot[x]=Z;let Q=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,Q.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[x]=Q.matrix,A.castShadow){let j=e.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=et,v++}x++}else if(A.isRectAreaLight){let Z=t.get(A);Z.color.copy(B).multiplyScalar(k),Z.halfWidth.set(A.width*.5,0,0),Z.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=Z,m++}else if(A.isPointLight){let Z=t.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),Z.distance=A.distance,Z.decay=A.decay,A.castShadow){let Q=A.shadow,j=e.get(A);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=A.shadow.matrix,_++}i.point[g]=Z,g++}else if(A.isHemisphereLight){let Z=t.get(A);Z.skyColor.copy(A.color).multiplyScalar(k),Z.groundColor.copy(A.groundColor).multiplyScalar(k),i.hemi[p]=Z,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==T||P.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=T,P.numLightProbes=R,i.version=eg++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Lh(r){let t=new ng(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function sg(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Lh(r),t.set(n,[a])):s>=o.length?(a=new Lh(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Dl=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`;function ag(r,t,e){let i=new Qs,n=new _t,s=new _t,o=new Ue,a=new Dl({depthPacking:ud}),l=new Ul,c={},h=e.maxTextureSize,u={[xn]:Qe,[Qe]:xn,[je]:je},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:rg,fragmentShader:og}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let p=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=r.getRenderTarget(),y=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),B=r.state;B.setBlending(pn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=p!==Gi&&this.type===Gi,G=p===Gi&&this.type!==Gi;for(let et=0,Z=E.length;et<Z;et++){let Q=E[et],j=Q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;n.copy(j.mapSize);let Mt=j.getFrameExtents();if(n.multiply(Mt),s.copy(j.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Mt.x),n.x=s.x*Mt.x,j.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Mt.y),n.y=s.y*Mt.y,j.mapSize.y=s.y)),j.map===null||k===!0||G===!0){let Dt=this.type!==Gi?{minFilter:pi,magFilter:pi}:{};j.map!==null&&j.map.dispose(),j.map=new Zi(n.x,n.y,Dt),j.map.texture.name=Q.name+".shadowMap",j.camera.updateProjectionMatrix()}r.setRenderTarget(j.map),r.clear();let bt=j.getViewportCount();for(let Dt=0;Dt<bt;Dt++){let Yt=j.getViewport(Dt);o.set(s.x*Yt.x,s.y*Yt.y,s.x*Yt.z,s.y*Yt.w),B.viewport(o),j.updateMatrices(Q,Dt),i=j.getFrustum(),v(R,P,j.camera,Q,this.type)}j.isPointLightShadow!==!0&&this.type===Gi&&M(j,P),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,y,A)};function M(E,R){let P=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zi(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(R,null,P,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(R,null,P,f,x,null)}function _(E,R,P,w){let y=null,A=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)y=A;else if(y=P.isPointLight===!0?l:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=y.uuid,k=R.uuid,G=c[B];G===void 0&&(G={},c[B]=G);let et=G[k];et===void 0&&(et=y.clone(),G[k]=et,R.addEventListener("dispose",T)),y=et}if(y.visible=R.visible,y.wireframe=R.wireframe,w===Gi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=r.properties.get(y);B.light=P}return y}function v(E,R,P,w,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Gi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let k=t.update(E),G=E.material;if(Array.isArray(G)){let et=k.groups;for(let Z=0,Q=et.length;Z<Q;Z++){let j=et[Z],Mt=G[j.materialIndex];if(Mt&&Mt.visible){let bt=_(E,Mt,w,y);E.onBeforeShadow(r,E,R,P,k,bt,j),r.renderBufferDirect(P,null,k,bt,E,j),E.onAfterShadow(r,E,R,P,k,bt,j)}}}else if(G.visible){let et=_(E,G,w,y);E.onBeforeShadow(r,E,R,P,k,et,null),r.renderBufferDirect(P,null,k,et,E,null),E.onAfterShadow(r,E,R,P,k,et,null)}}let B=E.children;for(let k=0,G=B.length;k<G;k++)v(B[k],R,P,w,y)}function T(E){E.target.removeEventListener("dispose",T);for(let P in c){let w=c[P],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var lg={[ka]:Oa,[Ba]:Ga,[Ha]:Wa,[ps]:Va,[Oa]:ka,[Ga]:Ba,[Wa]:Ha,[Va]:ps};function cg(r,t){function e(){let W=!1,St=new Ue,it=null,lt=new Ue(0,0,0,0);return{setMask:function(Lt){it!==Lt&&!W&&(r.colorMask(Lt,Lt,Lt,Lt),it=Lt)},setLocked:function(Lt){W=Lt},setClear:function(Lt,Ct,qt,Ee,Ve){Ve===!0&&(Lt*=Ee,Ct*=Ee,qt*=Ee),St.set(Lt,Ct,qt,Ee),lt.equals(St)===!1&&(r.clearColor(Lt,Ct,qt,Ee),lt.copy(St))},reset:function(){W=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let W=!1,St=!1,it=null,lt=null,Lt=null;return{setReversed:function(Ct){if(St!==Ct){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=Lt;Lt=null,this.setClear(Ee)}St=Ct},getReversed:function(){return St},setTest:function(Ct){Ct?yt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Ct){it!==Ct&&!W&&(r.depthMask(Ct),it=Ct)},setFunc:function(Ct){if(St&&(Ct=lg[Ct]),lt!==Ct){switch(Ct){case ka:r.depthFunc(r.NEVER);break;case Oa:r.depthFunc(r.ALWAYS);break;case Ba:r.depthFunc(r.LESS);break;case ps:r.depthFunc(r.LEQUAL);break;case Ha:r.depthFunc(r.EQUAL);break;case Va:r.depthFunc(r.GEQUAL);break;case Ga:r.depthFunc(r.GREATER);break;case Wa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=Ct}},setLocked:function(Ct){W=Ct},setClear:function(Ct){Lt!==Ct&&(St&&(Ct=1-Ct),r.clearDepth(Ct),Lt=Ct)},reset:function(){W=!1,it=null,lt=null,Lt=null,St=!1}}}function n(){let W=!1,St=null,it=null,lt=null,Lt=null,Ct=null,qt=null,Ee=null,Ve=null;return{setTest:function(fe){W||(fe?yt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(fe){St!==fe&&!W&&(r.stencilMask(fe),St=fe)},setFunc:function(fe,hi,wi){(it!==fe||lt!==hi||Lt!==wi)&&(r.stencilFunc(fe,hi,wi),it=fe,lt=hi,Lt=wi)},setOp:function(fe,hi,wi){(Ct!==fe||qt!==hi||Ee!==wi)&&(r.stencilOp(fe,hi,wi),Ct=fe,qt=hi,Ee=wi)},setLocked:function(fe){W=fe},setClear:function(fe){Ve!==fe&&(r.clearStencil(fe),Ve=fe)},reset:function(){W=!1,St=null,it=null,lt=null,Lt=null,Ct=null,qt=null,Ee=null,Ve=null}}}let s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,T=null,E=null,R=new Vt(0,0,0),P=0,w=!1,y=null,A=null,B=null,k=null,G=null,et=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Q=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=Q>=2);let Mt=null,bt={},Dt=r.getParameter(r.SCISSOR_BOX),Yt=r.getParameter(r.VIEWPORT),ie=new Ue().fromArray(Dt),rt=new Ue().fromArray(Yt);function xt(W,St,it,lt){let Lt=new Uint8Array(4),Ct=r.createTexture();r.bindTexture(W,Ct),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<it;qt++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,Lt):r.texImage2D(St+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Lt);return Ct}let zt={};zt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),zt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),zt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(r.DEPTH_TEST),o.setFunc(ps),mt(!1),Ft(Nc),yt(r.CULL_FACE),z(pn);function yt(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function Ht(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function Zt(W,St){return u[W]!==St?(r.bindFramebuffer(W,St),u[W]=St,W===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=St),W===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=St),!0):!1}function $t(W,St){let it=f,lt=!1;if(W){it=d.get(St),it===void 0&&(it=[],d.set(St,it));let Lt=W.textures;if(it.length!==Lt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let Ct=0,qt=Lt.length;Ct<qt;Ct++)it[Ct]=r.COLOR_ATTACHMENT0+Ct;it.length=Lt.length,lt=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,lt=!0);lt&&r.drawBuffers(it)}function ce(W){return g!==W?(r.useProgram(W),g=W,!0):!1}let ht={[Pn]:r.FUNC_ADD,[ku]:r.FUNC_SUBTRACT,[Ou]:r.FUNC_REVERSE_SUBTRACT};ht[Bu]=r.MIN,ht[Hu]=r.MAX;let ft={[Vu]:r.ZERO,[Gu]:r.ONE,[Wu]:r.SRC_COLOR,[za]:r.SRC_ALPHA,[Ju]:r.SRC_ALPHA_SATURATE,[$u]:r.DST_COLOR,[Xu]:r.DST_ALPHA,[qu]:r.ONE_MINUS_SRC_COLOR,[Fa]:r.ONE_MINUS_SRC_ALPHA,[Zu]:r.ONE_MINUS_DST_COLOR,[Yu]:r.ONE_MINUS_DST_ALPHA,[Ku]:r.CONSTANT_COLOR,[ju]:r.ONE_MINUS_CONSTANT_COLOR,[Qu]:r.CONSTANT_ALPHA,[td]:r.ONE_MINUS_CONSTANT_ALPHA};function z(W,St,it,lt,Lt,Ct,qt,Ee,Ve,fe){if(W===pn){x===!0&&(Ht(r.BLEND),x=!1);return}if(x===!1&&(yt(r.BLEND),x=!0),W!==Fu){if(W!==m||fe!==w){if((p!==Pn||v!==Pn)&&(r.blendEquation(r.FUNC_ADD),p=Pn,v=Pn),fe)switch(W){case mn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case yn:r.blendFunc(r.ONE,r.ONE);break;case zc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case mn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case yn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case zc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,_=null,T=null,E=null,R.set(0,0,0),P=0,m=W,w=fe}return}Lt=Lt||St,Ct=Ct||it,qt=qt||lt,(St!==p||Lt!==v)&&(r.blendEquationSeparate(ht[St],ht[Lt]),p=St,v=Lt),(it!==M||lt!==_||Ct!==T||qt!==E)&&(r.blendFuncSeparate(ft[it],ft[lt],ft[Ct],ft[qt]),M=it,_=lt,T=Ct,E=qt),(Ee.equals(R)===!1||Ve!==P)&&(r.blendColor(Ee.r,Ee.g,Ee.b,Ve),R.copy(Ee),P=Ve),m=W,w=!1}function kt(W,St){W.side===je?Ht(r.CULL_FACE):yt(r.CULL_FACE);let it=W.side===Qe;St&&(it=!it),mt(it),W.blending===mn&&W.transparent===!1?z(pn):z(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let lt=W.stencilWrite;a.setTest(lt),lt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Wt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){y!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),y=W)}function Ft(W){W!==Nu?(yt(r.CULL_FACE),W!==A&&(W===Nc?r.cullFace(r.BACK):W===zu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),A=W}function wt(W){W!==B&&(Z&&r.lineWidth(W),B=W)}function Wt(W,St,it){W?(yt(r.POLYGON_OFFSET_FILL),(k!==St||G!==it)&&(r.polygonOffset(St,it),k=St,G=it)):Ht(r.POLYGON_OFFSET_FILL)}function Rt(W){W?yt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function C(W){W===void 0&&(W=r.TEXTURE0+et-1),Mt!==W&&(r.activeTexture(W),Mt=W)}function S(W,St,it){it===void 0&&(Mt===null?it=r.TEXTURE0+et-1:it=Mt);let lt=bt[it];lt===void 0&&(lt={type:void 0,texture:void 0},bt[it]=lt),(lt.type!==W||lt.texture!==St)&&(Mt!==it&&(r.activeTexture(it),Mt=it),r.bindTexture(W,St||zt[W]),lt.type=W,lt.texture=St)}function J(){let W=bt[Mt];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ot(){try{r.compressedTexImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{r.compressedTexImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{r.texSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ot(){try{r.texSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{r.texStorage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{r.texStorage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{r.texImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{r.texImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Jt(W){ie.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),ie.copy(W))}function Pt(W){rt.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),rt.copy(W))}function se(W,St){let it=c.get(St);it===void 0&&(it=new WeakMap,c.set(St,it));let lt=it.get(W);lt===void 0&&(lt=r.getUniformBlockIndex(St,W.name),it.set(W,lt))}function ee(W,St){let lt=c.get(St).get(W);l.get(St)!==lt&&(r.uniformBlockBinding(St,lt,W.__bindingPointIndex),l.set(St,lt))}function Me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Mt=null,bt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,_=null,v=null,T=null,E=null,R=new Vt(0,0,0),P=0,w=!1,y=null,A=null,B=null,k=null,G=null,ie.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:yt,disable:Ht,bindFramebuffer:Zt,drawBuffers:$t,useProgram:ce,setBlending:z,setMaterial:kt,setFlipSided:mt,setCullFace:Ft,setLineWidth:wt,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:C,bindTexture:S,unbindTexture:J,compressedTexImage2D:ot,compressedTexImage3D:ct,texImage2D:It,texImage3D:Gt,updateUBOMapping:se,uniformBlockBinding:ee,texStorage2D:ae,texStorage3D:gt,texSubImage2D:at,texSubImage3D:Ot,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ut,scissor:Jt,viewport:Pt,reset:Me}}function Dh(r,t,e,i){let n=hg(i);switch(e){case Zh:return r*t;case Kh:return r*t;case jh:return r*t*2;case fc:return r*t/n.components*n.byteLength;case pc:return r*t/n.components*n.byteLength;case Qh:return r*t*2/n.components*n.byteLength;case mc:return r*t*2/n.components*n.byteLength;case Jh:return r*t*3/n.components*n.byteLength;case Ai:return r*t*4/n.components*n.byteLength;case gc:return r*t*4/n.components*n.byteLength;case Yr:case $r:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ka:return Math.max(r,16)*Math.max(t,8)/4;case $a:case Ja:return Math.max(r,8)*Math.max(t,8)/2;case ja:case Qa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Kr:case ml:case gl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case tu:case xl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case yl:case vl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(r){switch(r){case $i:case Xh:return{byteLength:1,components:1};case js:case Yh:case cr:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case zn:case hc:case Li:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function ug(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):to("canvas")}function x(C,S,J){let ot=1,ct=Rt(C);if((ct.width>J||ct.height>J)&&(ot=J/Math.max(ct.width,ct.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let at=Math.floor(ot*ct.width),Ot=Math.floor(ot*ct.height);u===void 0&&(u=g(at,Ot));let Tt=S?g(at,Ot):u;return Tt.width=at,Tt.height=Ot,Tt.getContext("2d").drawImage(C,0,0,at,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+at+"x"+Ot+")."),Tt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(C,S,J,ot,ct=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at=S;if(S===r.RED&&(J===r.FLOAT&&(at=r.R32F),J===r.HALF_FLOAT&&(at=r.R16F),J===r.UNSIGNED_BYTE&&(at=r.R8)),S===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.R8UI),J===r.UNSIGNED_SHORT&&(at=r.R16UI),J===r.UNSIGNED_INT&&(at=r.R32UI),J===r.BYTE&&(at=r.R8I),J===r.SHORT&&(at=r.R16I),J===r.INT&&(at=r.R32I)),S===r.RG&&(J===r.FLOAT&&(at=r.RG32F),J===r.HALF_FLOAT&&(at=r.RG16F),J===r.UNSIGNED_BYTE&&(at=r.RG8)),S===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.RG8UI),J===r.UNSIGNED_SHORT&&(at=r.RG16UI),J===r.UNSIGNED_INT&&(at=r.RG32UI),J===r.BYTE&&(at=r.RG8I),J===r.SHORT&&(at=r.RG16I),J===r.INT&&(at=r.RG32I)),S===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.RGB8UI),J===r.UNSIGNED_SHORT&&(at=r.RGB16UI),J===r.UNSIGNED_INT&&(at=r.RGB32UI),J===r.BYTE&&(at=r.RGB8I),J===r.SHORT&&(at=r.RGB16I),J===r.INT&&(at=r.RGB32I)),S===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),J===r.UNSIGNED_INT&&(at=r.RGBA32UI),J===r.BYTE&&(at=r.RGBA8I),J===r.SHORT&&(at=r.RGBA16I),J===r.INT&&(at=r.RGBA32I)),S===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),S===r.RGBA){let Ot=ct?Lo:de.getTransfer(ot);J===r.FLOAT&&(at=r.RGBA32F),J===r.HALF_FLOAT&&(at=r.RGBA16F),J===r.UNSIGNED_BYTE&&(at=Ot===be?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(C,S){let J;return C?S===null||S===zn||S===xs?J=r.DEPTH24_STENCIL8:S===Li?J=r.DEPTH32F_STENCIL8:S===js&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zn||S===xs?J=r.DEPTH_COMPONENT24:S===Li?J=r.DEPTH_COMPONENT32F:S===js&&(J=r.DEPTH_COMPONENT16),J}function T(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==pi&&C.minFilter!==yi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),P(S),S.isVideoTexture&&h.delete(S)}function R(C){let S=C.target;S.removeEventListener("dispose",R),y(S)}function P(C){let S=i.get(C);if(S.__webglInit===void 0)return;let J=C.source,ot=d.get(J);if(ot){let ct=ot[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&w(C),Object.keys(ot).length===0&&d.delete(J)}i.remove(C)}function w(C){let S=i.get(C);r.deleteTexture(S.__webglTexture);let J=C.source,ot=d.get(J);delete ot[S.__cacheKey],o.memory.textures--}function y(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let ct=0;ct<S.__webglFramebuffer[ot].length;ct++)r.deleteFramebuffer(S.__webglFramebuffer[ot][ct]);else r.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)r.deleteFramebuffer(S.__webglFramebuffer[ot]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let J=C.textures;for(let ot=0,ct=J.length;ot<ct;ot++){let at=i.get(J[ot]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(J[ot])}i.remove(C)}let A=0;function B(){A=0}function k(){let C=A;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),A+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function et(C,S){let J=i.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let ot=C.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(J,C,S);return}}e.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+S)}function Z(C,S){let J=i.get(C);if(C.version>0&&J.__version!==C.version){rt(J,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+S)}function Q(C,S){let J=i.get(C);if(C.version>0&&J.__version!==C.version){rt(J,C,S);return}e.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+S)}function j(C,S){let J=i.get(C);if(C.version>0&&J.__version!==C.version){xt(J,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+S)}let Mt={[Nn]:r.REPEAT,[Un]:r.CLAMP_TO_EDGE,[Ya]:r.MIRRORED_REPEAT},bt={[pi]:r.NEAREST,[cd]:r.NEAREST_MIPMAP_NEAREST,[vr]:r.NEAREST_MIPMAP_LINEAR,[yi]:r.LINEAR,[ia]:r.LINEAR_MIPMAP_NEAREST,[qi]:r.LINEAR_MIPMAP_LINEAR},Dt={[fd]:r.NEVER,[vd]:r.ALWAYS,[pd]:r.LESS,[eu]:r.LEQUAL,[md]:r.EQUAL,[yd]:r.GEQUAL,[gd]:r.GREATER,[xd]:r.NOTEQUAL};function Yt(C,S){if(S.type===Li&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yi||S.magFilter===ia||S.magFilter===vr||S.magFilter===qi||S.minFilter===yi||S.minFilter===ia||S.minFilter===vr||S.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Mt[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Mt[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Mt[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,bt[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,bt[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pi||S.minFilter!==vr&&S.minFilter!==qi||S.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let ot=S.source,ct=d.get(ot);ct===void 0&&(ct={},d.set(ot,ct));let at=G(S);if(at!==C.__cacheKey){ct[at]===void 0&&(ct[at]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ct[at].usedTimes++;let Ot=ct[C.__cacheKey];Ot!==void 0&&(ct[C.__cacheKey].usedTimes--,Ot.usedTimes===0&&w(S)),C.__cacheKey=at,C.__webglTexture=ct[at].texture}return J}function rt(C,S,J){let ot=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=r.TEXTURE_3D);let ct=ie(C,S),at=S.source;e.bindTexture(ot,C.__webglTexture,r.TEXTURE0+J);let Ot=i.get(at);if(at.version!==Ot.__version||ct===!0){e.activeTexture(r.TEXTURE0+J);let Tt=de.getPrimaries(de.workingColorSpace),Ut=S.colorSpace===fn?null:de.getPrimaries(S.colorSpace),ae=S.colorSpace===fn||Tt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let gt=x(S.image,!1,n.maxTextureSize);gt=Wt(S,gt);let It=s.convert(S.format,S.colorSpace),Gt=s.convert(S.type),Jt=_(S.internalFormat,It,Gt,S.colorSpace,S.isVideoTexture);Yt(ot,S);let Pt,se=S.mipmaps,ee=S.isVideoTexture!==!0,Me=Ot.__version===void 0||ct===!0,W=at.dataReady,St=T(S,gt);if(S.isDepthTexture)Jt=v(S.format===ys,S.type),Me&&(ee?e.texStorage2D(r.TEXTURE_2D,1,Jt,gt.width,gt.height):e.texImage2D(r.TEXTURE_2D,0,Jt,gt.width,gt.height,0,It,Gt,null));else if(S.isDataTexture)if(se.length>0){ee&&Me&&e.texStorage2D(r.TEXTURE_2D,St,Jt,se[0].width,se[0].height);for(let it=0,lt=se.length;it<lt;it++)Pt=se[it],ee?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Pt.width,Pt.height,It,Gt,Pt.data):e.texImage2D(r.TEXTURE_2D,it,Jt,Pt.width,Pt.height,0,It,Gt,Pt.data);S.generateMipmaps=!1}else ee?(Me&&e.texStorage2D(r.TEXTURE_2D,St,Jt,gt.width,gt.height),W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt.width,gt.height,It,Gt,gt.data)):e.texImage2D(r.TEXTURE_2D,0,Jt,gt.width,gt.height,0,It,Gt,gt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ee&&Me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Jt,se[0].width,se[0].height,gt.depth);for(let it=0,lt=se.length;it<lt;it++)if(Pt=se[it],S.format!==Ai)if(It!==null)if(ee){if(W)if(S.layerUpdates.size>0){let Lt=Dh(Pt.width,Pt.height,S.format,S.type);for(let Ct of S.layerUpdates){let qt=Pt.data.subarray(Ct*Lt/Pt.data.BYTES_PER_ELEMENT,(Ct+1)*Lt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,Ct,Pt.width,Pt.height,1,It,qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,Pt.width,Pt.height,gt.depth,It,Pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,Jt,Pt.width,Pt.height,gt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?W&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,Pt.width,Pt.height,gt.depth,It,Gt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,Jt,Pt.width,Pt.height,gt.depth,0,It,Gt,Pt.data)}else{ee&&Me&&e.texStorage2D(r.TEXTURE_2D,St,Jt,se[0].width,se[0].height);for(let it=0,lt=se.length;it<lt;it++)Pt=se[it],S.format!==Ai?It!==null?ee?W&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,Pt.width,Pt.height,It,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,it,Jt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Pt.width,Pt.height,It,Gt,Pt.data):e.texImage2D(r.TEXTURE_2D,it,Jt,Pt.width,Pt.height,0,It,Gt,Pt.data)}else if(S.isDataArrayTexture)if(ee){if(Me&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Jt,gt.width,gt.height,gt.depth),W)if(S.layerUpdates.size>0){let it=Dh(gt.width,gt.height,S.format,S.type);for(let lt of S.layerUpdates){let Lt=gt.data.subarray(lt*it/gt.data.BYTES_PER_ELEMENT,(lt+1)*it/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,It,Gt,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,It,Gt,gt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Jt,gt.width,gt.height,gt.depth,0,It,Gt,gt.data);else if(S.isData3DTexture)ee?(Me&&e.texStorage3D(r.TEXTURE_3D,St,Jt,gt.width,gt.height,gt.depth),W&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,It,Gt,gt.data)):e.texImage3D(r.TEXTURE_3D,0,Jt,gt.width,gt.height,gt.depth,0,It,Gt,gt.data);else if(S.isFramebufferTexture){if(Me)if(ee)e.texStorage2D(r.TEXTURE_2D,St,Jt,gt.width,gt.height);else{let it=gt.width,lt=gt.height;for(let Lt=0;Lt<St;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,Jt,it,lt,0,It,Gt,null),it>>=1,lt>>=1}}else if(se.length>0){if(ee&&Me){let it=Rt(se[0]);e.texStorage2D(r.TEXTURE_2D,St,Jt,it.width,it.height)}for(let it=0,lt=se.length;it<lt;it++)Pt=se[it],ee?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,It,Gt,Pt):e.texImage2D(r.TEXTURE_2D,it,Jt,It,Gt,Pt);S.generateMipmaps=!1}else if(ee){if(Me){let it=Rt(gt);e.texStorage2D(r.TEXTURE_2D,St,Jt,it.width,it.height)}W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,It,Gt,gt)}else e.texImage2D(r.TEXTURE_2D,0,Jt,It,Gt,gt);m(S)&&p(ot),Ot.__version=at.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,J){if(S.image.length!==6)return;let ot=ie(C,S),ct=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+J);let at=i.get(ct);if(ct.version!==at.__version||ot===!0){e.activeTexture(r.TEXTURE0+J);let Ot=de.getPrimaries(de.workingColorSpace),Tt=S.colorSpace===fn?null:de.getPrimaries(S.colorSpace),Ut=S.colorSpace===fn||Ot===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ae=S.isCompressedTexture||S.image[0].isCompressedTexture,gt=S.image[0]&&S.image[0].isDataTexture,It=[];for(let lt=0;lt<6;lt++)!ae&&!gt?It[lt]=x(S.image[lt],!0,n.maxCubemapSize):It[lt]=gt?S.image[lt].image:S.image[lt],It[lt]=Wt(S,It[lt]);let Gt=It[0],Jt=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),se=_(S.internalFormat,Jt,Pt,S.colorSpace),ee=S.isVideoTexture!==!0,Me=at.__version===void 0||ot===!0,W=ct.dataReady,St=T(S,Gt);Yt(r.TEXTURE_CUBE_MAP,S);let it;if(ae){ee&&Me&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,se,Gt.width,Gt.height);for(let lt=0;lt<6;lt++){it=It[lt].mipmaps;for(let Lt=0;Lt<it.length;Lt++){let Ct=it[Lt];S.format!==Ai?Jt!==null?ee?W&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,Ct.width,Ct.height,Jt,Ct.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,se,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,Ct.width,Ct.height,Jt,Pt,Ct.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,se,Ct.width,Ct.height,0,Jt,Pt,Ct.data)}}}else{if(it=S.mipmaps,ee&&Me){it.length>0&&St++;let lt=Rt(It[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,se,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It[lt].width,It[lt].height,Jt,Pt,It[lt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,se,It[lt].width,It[lt].height,0,Jt,Pt,It[lt].data);for(let Lt=0;Lt<it.length;Lt++){let qt=it[Lt].image[lt].image;ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,qt.width,qt.height,Jt,Pt,qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,se,qt.width,qt.height,0,Jt,Pt,qt.data)}}else{ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Jt,Pt,It[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,se,Jt,Pt,It[lt]);for(let Lt=0;Lt<it.length;Lt++){let Ct=it[Lt];ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,Jt,Pt,Ct.image[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,se,Jt,Pt,Ct.image[lt])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),at.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function zt(C,S,J,ot,ct,at){let Ot=s.convert(J.format,J.colorSpace),Tt=s.convert(J.type),Ut=_(J.internalFormat,Ot,Tt,J.colorSpace),ae=i.get(S),gt=i.get(J);if(gt.__renderTarget=S,!ae.__hasExternalTextures){let It=Math.max(1,S.width>>at),Gt=Math.max(1,S.height>>at);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,at,Ut,It,Gt,S.depth,0,Ot,Tt,null):e.texImage2D(ct,at,Ut,It,Gt,0,Ot,Tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Ft(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,ct,gt.__webglTexture,0,mt(S)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,ct,gt.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(C,S,J){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){let ot=S.depthTexture,ct=ot&&ot.isDepthTexture?ot.type:null,at=v(S.stencilBuffer,ct),Ot=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=mt(S);Ft(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,at,S.width,S.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,at,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,at,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ot,r.RENDERBUFFER,C)}else{let ot=S.textures;for(let ct=0;ct<ot.length;ct++){let at=ot[ct],Ot=s.convert(at.format,at.colorSpace),Tt=s.convert(at.type),Ut=_(at.internalFormat,Ot,Tt,at.colorSpace),ae=mt(S);J&&Ft(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,Ut,S.width,S.height):Ft(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,Ut,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Ut,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(S.depthTexture);ot.__renderTarget=S,(!ot.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),et(S.depthTexture,0);let ct=ot.__webglTexture,at=mt(S);if(S.depthTexture.format===us)Ft(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0);else if(S.depthTexture.format===ys)Ft(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Zt(C){let S=i.get(C),J=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){let ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",ct)};ot.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=ot}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ht(S.__webglFramebuffer,C)}else if(J){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=r.createRenderbuffer(),yt(S.__webglDepthbuffer[ot],C,!1);else{let ct=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,at)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),yt(S.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function $t(C,S,J){let ot=i.get(C);S!==void 0&&zt(ot.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&Zt(C)}function ce(C){let S=C.texture,J=i.get(C),ot=i.get(S);C.addEventListener("dispose",R);let ct=C.textures,at=C.isWebGLCubeRenderTarget===!0,Ot=ct.length>1;if(Ot||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=S.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer[Tt]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)J.__webglFramebuffer[Tt][Ut]=r.createFramebuffer()}else J.__webglFramebuffer[Tt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)J.__webglFramebuffer[Tt]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Ot)for(let Tt=0,Ut=ct.length;Tt<Ut;Tt++){let ae=i.get(ct[Tt]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Ft(C)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ct.length;Tt++){let Ut=ct[Tt];J.__webglColorRenderbuffer[Tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Tt]);let ae=s.convert(Ut.format,Ut.colorSpace),gt=s.convert(Ut.type),It=_(Ut.internalFormat,ae,gt,Ut.colorSpace,C.isXRRenderTarget===!0),Gt=mt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Gt,It,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,J.__webglColorRenderbuffer[Tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),yt(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),Yt(r.TEXTURE_CUBE_MAP,S);for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)zt(J.__webglFramebuffer[Tt][Ut],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ut);else zt(J.__webglFramebuffer[Tt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Tt=0,Ut=ct.length;Tt<Ut;Tt++){let ae=ct[Tt],gt=i.get(ae);e.bindTexture(r.TEXTURE_2D,gt.__webglTexture),Yt(r.TEXTURE_2D,ae),zt(J.__webglFramebuffer,C,ae,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,0),m(ae)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let Tt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ot.__webglTexture),Yt(Tt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)zt(J.__webglFramebuffer[Ut],C,S,r.COLOR_ATTACHMENT0,Tt,Ut);else zt(J.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,Tt,0);m(S)&&p(Tt),e.unbindTexture()}C.depthBuffer&&Zt(C)}function ht(C){let S=C.textures;for(let J=0,ot=S.length;J<ot;J++){let ct=S[J];if(m(ct)){let at=M(C),Ot=i.get(ct).__webglTexture;e.bindTexture(at,Ot),p(at),e.unbindTexture()}}}let ft=[],z=[];function kt(C){if(C.samples>0){if(Ft(C)===!1){let S=C.textures,J=C.width,ot=C.height,ct=r.COLOR_BUFFER_BIT,at=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ot=i.get(C),Tt=S.length>1;if(Tt)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),Tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let ae=i.get(S[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ae,0)}r.blitFramebuffer(0,0,J,ot,0,0,J,ot,ct,r.NEAREST),l===!0&&(ft.length=0,z.length=0,ft.push(r.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ft.push(at),z.push(at),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Tt)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);let ae=i.get(S[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,ae,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function mt(C){return Math.min(n.maxSamples,C.samples)}function Ft(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Wt(C,S){let J=C.colorSpace,ot=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Es&&J!==fn&&(de.getTransfer(J)===be?(ot!==Ai||ct!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),S}function Rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=et,this.setTexture2DArray=Z,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=$t,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Ft}function dg(r,t){function e(i,n=fn){let s,o=de.getTransfer(n);if(i===$i)return r.UNSIGNED_BYTE;if(i===uc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return r.BYTE;if(i===Yh)return r.SHORT;if(i===js)return r.UNSIGNED_SHORT;if(i===hc)return r.INT;if(i===zn)return r.UNSIGNED_INT;if(i===Li)return r.FLOAT;if(i===cr)return r.HALF_FLOAT;if(i===Zh)return r.ALPHA;if(i===Jh)return r.RGB;if(i===Ai)return r.RGBA;if(i===Kh)return r.LUMINANCE;if(i===jh)return r.LUMINANCE_ALPHA;if(i===us)return r.DEPTH_COMPONENT;if(i===ys)return r.DEPTH_STENCIL;if(i===fc)return r.RED;if(i===pc)return r.RED_INTEGER;if(i===Qh)return r.RG;if(i===mc)return r.RG_INTEGER;if(i===gc)return r.RGBA_INTEGER;if(i===Yr||i===$r||i===Zr||i===Jr)if(o===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$a||i===Za||i===Ja||i===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===Qa||i===tl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ja||i===Qa)return o===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===el||i===il||i===nl||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===el)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kr||i===ml||i===gl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Kr)return o===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===xl||i===yl||i===vl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Nl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Se=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new oi,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends vn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new zl,m=e.getContextAttributes(),p=null,M=null,_=[],v=[],T=new _t,E=null,R=new $e;R.viewport=new Ue;let P=new $e;P.viewport=new Ue;let w=[R,P],y=new Nl,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=_[rt];return xt===void 0&&(xt=new $s,_[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=_[rt];return xt===void 0&&(xt=new $s,_[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=_[rt];return xt===void 0&&(xt=new $s,_[rt]=xt),xt.getHandSpace()};function k(rt){let xt=v.indexOf(rt.inputSource);if(xt===-1)return;let zt=_[xt];zt!==void 0&&(zt.update(rt.inputSource,rt.frame,c||o),zt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function G(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",et);for(let rt=0;rt<_.length;rt++){let xt=v[rt];xt!==null&&(v[rt]=null,_[rt].disconnect(xt))}A=null,B=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,M=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){s=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(rt){if(n=rt,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",G),n.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),n.renderState.layers===void 0){let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Zi(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let xt=null,zt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?ys:us,zt=m.stencil?xs:zn);let Ht={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Ht),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Zi(d.textureWidth,d.textureHeight,{format:Ai,type:$i,depthTexture:new uo(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),ie.setContext(n),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(rt){for(let xt=0;xt<rt.removed.length;xt++){let zt=rt.removed[xt],yt=v.indexOf(zt);yt>=0&&(v[yt]=null,_[yt].disconnect(zt))}for(let xt=0;xt<rt.added.length;xt++){let zt=rt.added[xt],yt=v.indexOf(zt);if(yt===-1){for(let Zt=0;Zt<_.length;Zt++)if(Zt>=v.length){v.push(zt),yt=Zt;break}else if(v[Zt]===null){v[Zt]=zt,yt=Zt;break}if(yt===-1)break}let Ht=_[yt];Ht&&Ht.connect(zt)}}let Z=new I,Q=new I;function j(rt,xt,zt){Z.setFromMatrixPosition(xt.matrixWorld),Q.setFromMatrixPosition(zt.matrixWorld);let yt=Z.distanceTo(Q),Ht=xt.projectionMatrix.elements,Zt=zt.projectionMatrix.elements,$t=Ht[14]/(Ht[10]-1),ce=Ht[14]/(Ht[10]+1),ht=(Ht[9]+1)/Ht[5],ft=(Ht[9]-1)/Ht[5],z=(Ht[8]-1)/Ht[0],kt=(Zt[8]+1)/Zt[0],mt=$t*z,Ft=$t*kt,wt=yt/(-z+kt),Wt=wt*-z;if(xt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Wt),rt.translateZ(wt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Ht[10]===-1)rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Rt=$t+wt,C=ce+wt,S=mt-Wt,J=Ft+(yt-Wt),ot=ht*ce/C*Rt,ct=ft*ce/C*Rt;rt.projectionMatrix.makePerspective(S,J,ot,ct,Rt,C),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function Mt(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(n===null)return;let xt=rt.near,zt=rt.far;x.texture!==null&&(x.depthNear>0&&(xt=x.depthNear),x.depthFar>0&&(zt=x.depthFar)),y.near=P.near=R.near=xt,y.far=P.far=R.far=zt,(A!==y.near||B!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,B=y.far),R.layers.mask=rt.layers.mask|2,P.layers.mask=rt.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;let yt=rt.parent,Ht=y.cameras;Mt(y,yt);for(let Zt=0;Zt<Ht.length;Zt++)Mt(Ht[Zt],yt);Ht.length===2?j(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),bt(rt,y,yt)};function bt(rt,xt,zt){zt===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(zt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Ml*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(rt){l=rt,d!==null&&(d.fixedFoveation=rt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Dt=null;function Yt(rt,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let zt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let yt=!1;zt.length!==y.cameras.length&&(y.cameras.length=0,yt=!0);for(let Zt=0;Zt<zt.length;Zt++){let $t=zt[Zt],ce=null;if(f!==null)ce=f.getViewport($t);else{let ft=u.getViewSubImage(d,$t);ce=ft.viewport,Zt===0&&(t.setRenderTargetTextures(M,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(M))}let ht=w[Zt];ht===void 0&&(ht=new $e,ht.layers.enable(Zt),ht.viewport=new Ue,w[Zt]=ht),ht.matrix.fromArray($t.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray($t.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ce.x,ce.y,ce.width,ce.height),Zt===0&&(y.matrix.copy(ht.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),yt===!0&&y.cameras.push(ht)}let Ht=n.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){let Zt=u.getDepthInformation(zt[0]);Zt&&Zt.isValid&&Zt.texture&&x.init(t,Zt,n.renderState)}}for(let zt=0;zt<_.length;zt++){let yt=v[zt],Ht=_[zt];yt!==null&&Ht!==void 0&&Ht.update(yt,xt,c||o)}Dt&&Dt(rt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let ie=new ru;ie.setAnimationLoop(Yt),this.setAnimationLoop=function(rt){Dt=rt},this.dispose=function(){}}},Cn=new ke,gg=new le;function xg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,su(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,Cn.copy(v),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),m.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Cn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function yg(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let v=_.program;i.uniformBlockBinding(M,v)}function c(M,_){let v=n[M.id];v===void 0&&(g(M),v=h(M),n[M.id]=v,M.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(M,T);let E=t.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function h(M){let _=u();M.__bindingPointIndex=_;let v=r.createBuffer(),T=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=n[M.id],v=M.uniforms,T=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,R=v.length;E<R;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,y=P.length;w<y;w++){let A=P[w];if(f(A,E,w,T)===!0){let B=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],G=0;for(let et=0;et<k.length;et++){let Z=k[et],Q=x(Z);typeof Z=="number"||typeof Z=="boolean"?(A.__data[0]=Z,r.bufferSubData(r.UNIFORM_BUFFER,B+G,A.__data)):Z.isMatrix3?(A.__data[0]=Z.elements[0],A.__data[1]=Z.elements[1],A.__data[2]=Z.elements[2],A.__data[3]=0,A.__data[4]=Z.elements[3],A.__data[5]=Z.elements[4],A.__data[6]=Z.elements[5],A.__data[7]=0,A.__data[8]=Z.elements[6],A.__data[9]=Z.elements[7],A.__data[10]=Z.elements[8],A.__data[11]=0):(Z.toArray(A.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,_,v,T){let E=M.value,R=_+"_"+v;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let P=T[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(M){let _=M.uniforms,v=0,T=16;for(let R=0,P=_.length;R<P;R++){let w=Array.isArray(_[R])?_[R]:[_[R]];for(let y=0,A=w.length;y<A;y++){let B=w[y],k=Array.isArray(B.value)?B.value:[B.value];for(let G=0,et=k.length;G<et;G++){let Z=k[G],Q=x(Z),j=v%T,Mt=j%Q.boundary,bt=j+Mt;v+=Mt,bt!==0&&T-bt<Q.storage&&(v+=T-bt),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=Q.storage}}}let E=v%T;return E>0&&(v+=T-E),M.__size=v,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function p(){for(let M in n)r.deleteBuffer(n[M]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}var fo=class{constructor(t={}){let{canvas:e=Md(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=gn,this.toneMappingExposure=1;let v=this,T=!1,E=0,R=0,P=null,w=-1,y=null,A=new Ue,B=new Ue,k=null,G=new Vt(0),et=0,Z=e.width,Q=e.height,j=1,Mt=null,bt=null,Dt=new Ue(0,0,Z,Q),Yt=new Ue(0,0,Z,Q),ie=!1,rt=new Qs,xt=!1,zt=!1,yt=new le,Ht=new le,Zt=new I,$t=new Ue,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function ft(){return P===null?j:1}let z=i;function kt(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let D="webgl2";if(z=kt(D,b),z===null)throw kt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let mt,Ft,wt,Wt,Rt,C,S,J,ot,ct,at,Ot,Tt,Ut,ae,gt,It,Gt,Jt,Pt,se,ee,Me,W;function St(){mt=new U0(z),mt.init(),ee=new dg(z,mt),Ft=new R0(z,mt,t,ee),wt=new cg(z,mt),Ft.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Wt=new F0(z),Rt=new Jm,C=new ug(z,mt,wt,Rt,Ft,ee,Wt),S=new I0(v),J=new D0(v),ot=new Gd(z),Me=new T0(z,ot),ct=new N0(z,ot,Wt,Me),at=new O0(z,ct,ot,Wt),Jt=new k0(z,Ft,C),gt=new C0(Rt),Ot=new Zm(v,S,J,mt,Ft,Me,gt),Tt=new xg(v,Rt),Ut=new jm,ae=new sg(mt),Gt=new E0(v,S,J,wt,at,f,l),It=new ag(v,at,Ft),W=new yg(z,Wt,Ft,wt),Pt=new A0(z,mt,Wt),se=new z0(z,mt,Wt),Wt.programs=Ot.programs,v.capabilities=Ft,v.extensions=mt,v.properties=Rt,v.renderLists=Ut,v.shadowMap=It,v.state=wt,v.info=Wt}St();let it=new Fl(v,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(Z,Q,!1))},this.getSize=function(b){return b.set(Z,Q)},this.setSize=function(b,D,F=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,Q=D,e.width=Math.floor(b*j),e.height=Math.floor(D*j),F===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Z*j,Q*j).floor()},this.setDrawingBufferSize=function(b,D,F){Z=b,Q=D,j=F,e.width=Math.floor(b*F),e.height=Math.floor(D*F),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(A)},this.getViewport=function(b){return b.copy(Dt)},this.setViewport=function(b,D,F,O){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,D,F,O),wt.viewport(A.copy(Dt).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(Yt)},this.setScissor=function(b,D,F,O){b.isVector4?Yt.set(b.x,b.y,b.z,b.w):Yt.set(b,D,F,O),wt.scissor(B.copy(Yt).multiplyScalar(j).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(b){wt.setScissorTest(ie=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){bt=b},this.getClearColor=function(b){return b.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(b=!0,D=!0,F=!0){let O=0;if(b){let U=!1;if(P!==null){let K=P.texture.format;U=K===gc||K===mc||K===pc}if(U){let K=P.texture.type,st=K===$i||K===zn||K===js||K===xs||K===uc||K===dc,dt=Gt.getClearColor(),pt=Gt.getClearAlpha(),ut=dt.r,Et=dt.g,Nt=dt.b;st?(g[0]=ut,g[1]=Et,g[2]=Nt,g[3]=pt,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=ut,x[1]=Et,x[2]=Nt,x[3]=pt,z.clearBufferiv(z.COLOR,0,x))}else O|=z.COLOR_BUFFER_BIT}D&&(O|=z.DEPTH_BUFFER_BIT),F&&(O|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Ut.dispose(),ae.dispose(),Rt.dispose(),S.dispose(),J.dispose(),at.dispose(),Me.dispose(),W.dispose(),Ot.dispose(),it.dispose(),it.removeEventListener("sessionstart",Us),it.removeEventListener("sessionend",Ns),Ci.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=Wt.autoReset,D=It.enabled,F=It.autoUpdate,O=It.needsUpdate,U=It.type;St(),Wt.autoReset=b,It.enabled=D,It.autoUpdate=F,It.needsUpdate=O,It.type=U}function Ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qt(b){let D=b.target;D.removeEventListener("dispose",qt),Ee(D)}function Ee(b){Ve(b),Rt.remove(b)}function Ve(b){let D=Rt.get(b).programs;D!==void 0&&(D.forEach(function(F){Ot.releaseProgram(F)}),b.isShaderMaterial&&Ot.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,F,O,U,K){D===null&&(D=ce);let st=U.isMesh&&U.matrixWorld.determinant()<0,dt=Y(b,D,F,O,U);wt.setMaterial(O,st);let pt=F.index,ut=1;if(O.wireframe===!0){if(pt=ct.getWireframeAttribute(F),pt===void 0)return;ut=2}let Et=F.drawRange,Nt=F.attributes.position,re=Et.start*ut,pe=(Et.start+Et.count)*ut;K!==null&&(re=Math.max(re,K.start*ut),pe=Math.min(pe,(K.start+K.count)*ut)),pt!==null?(re=Math.max(re,0),pe=Math.min(pe,pt.count)):Nt!=null&&(re=Math.max(re,0),pe=Math.min(pe,Nt.count));let me=pe-re;if(me<0||me===1/0)return;Me.setup(U,O,dt,F,pt);let Te,he=Pt;if(pt!==null&&(Te=ot.get(pt),he=se,he.setIndex(Te)),U.isMesh)O.wireframe===!0?(wt.setLineWidth(O.wireframeLinewidth*ft()),he.setMode(z.LINES)):he.setMode(z.TRIANGLES);else if(U.isLine){let vt=O.linewidth;vt===void 0&&(vt=1),wt.setLineWidth(vt*ft()),U.isLineSegments?he.setMode(z.LINES):U.isLineLoop?he.setMode(z.LINE_LOOP):he.setMode(z.LINE_STRIP)}else U.isPoints?he.setMode(z.POINTS):U.isSprite&&he.setMode(z.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)he.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))he.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let vt=U._multiDrawStarts,we=U._multiDrawCounts,Xt=U._multiDrawCount,si=pt?ot.get(pt).bytesPerElement:1,Yn=Rt.get(O).currentProgram.getUniforms();for(let ui=0;ui<Xt;ui++)Yn.setValue(z,"_gl_DrawID",ui),he.render(vt[ui]/si,we[ui])}else if(U.isInstancedMesh)he.renderInstances(re,me,U.count);else if(F.isInstancedBufferGeometry){let vt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,we=Math.min(F.instanceCount,vt);he.renderInstances(re,me,we)}else he.render(re,me)};function fe(b,D,F){b.transparent===!0&&b.side===je&&b.forceSinglePass===!1?(b.side=Qe,b.needsUpdate=!0,X(b,D,F),b.side=xn,b.needsUpdate=!0,X(b,D,F),b.side=je):X(b,D,F)}this.compile=function(b,D,F=null){F===null&&(F=b),p=ae.get(F),p.init(D),_.push(p),F.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==F&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let O=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let K=U.material;if(K)if(Array.isArray(K))for(let st=0;st<K.length;st++){let dt=K[st];fe(dt,F,U),O.add(dt)}else fe(K,F,U),O.add(K)}),_.pop(),p=null,O},this.compileAsync=function(b,D,F=null){let O=this.compile(b,D,F);return new Promise(U=>{function K(){if(O.forEach(function(st){Rt.get(st).currentProgram.isReady()&&O.delete(st)}),O.size===0){U(b);return}setTimeout(K,10)}mt.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let hi=null;function wi(b){hi&&hi(b)}function Us(){Ci.stop()}function Ns(){Ci.start()}let Ci=new ru;Ci.setAnimationLoop(wi),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(b){hi=b,it.setAnimationLoop(b),b===null?Ci.stop():Ci.start()},it.addEventListener("sessionstart",Us),it.addEventListener("sessionend",Ns),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,D,P),p=ae.get(b,_.length),p.init(D),_.push(p),Ht.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),rt.setFromProjectionMatrix(Ht),zt=this.localClippingEnabled,xt=gt.init(this.clippingPlanes,zt),m=Ut.get(b,M.length),m.init(),M.push(m),it.enabled===!0&&it.isPresenting===!0){let K=v.xr.getDepthSensingMesh();K!==null&&zs(K,D,-1/0,v.sortObjects)}zs(b,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Mt,bt),ht=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ht&&Gt.addToRenderList(m,b),this.info.render.frame++,xt===!0&&gt.beginShadows();let F=p.state.shadowsArray;It.render(F,b,D),xt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){let K=D.cameras;if(U.length>0)for(let st=0,dt=K.length;st<dt;st++){let pt=K[st];N(O,U,b,pt)}ht&&Gt.render(b);for(let st=0,dt=K.length;st<dt;st++){let pt=K[st];L(m,b,pt,pt.viewport)}}else U.length>0&&N(O,U,b,D),ht&&Gt.render(b),L(m,b,D);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,D),Me.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],xt===!0&&gt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function zs(b,D,F,O){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||rt.intersectsSprite(b)){O&&$t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ht);let st=at.update(b),dt=b.material;dt.visible&&m.push(b,st,dt,F,$t.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||rt.intersectsObject(b))){let st=at.update(b),dt=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$t.copy(b.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),$t.copy(st.boundingSphere.center)),$t.applyMatrix4(b.matrixWorld).applyMatrix4(Ht)),Array.isArray(dt)){let pt=st.groups;for(let ut=0,Et=pt.length;ut<Et;ut++){let Nt=pt[ut],re=dt[Nt.materialIndex];re&&re.visible&&m.push(b,st,re,F,$t.z,Nt)}}else dt.visible&&m.push(b,st,dt,F,$t.z,null)}}let K=b.children;for(let st=0,dt=K.length;st<dt;st++)zs(K[st],D,F,O)}function L(b,D,F,O){let U=b.opaque,K=b.transmissive,st=b.transparent;p.setupLightsView(F),xt===!0&&gt.setGlobalState(v.clippingPlanes,F),O&&wt.viewport(A.copy(O)),U.length>0&&H(U,D,F),K.length>0&&H(K,D,F),st.length>0&&H(st,D,F),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function N(b,D,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[O.id]===void 0&&(p.state.transmissionRenderTarget[O.id]=new Zi(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?cr:$i,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let K=p.state.transmissionRenderTarget[O.id],st=O.viewport||A;K.setSize(st.z,st.w);let dt=v.getRenderTarget();v.setRenderTarget(K),v.getClearColor(G),et=v.getClearAlpha(),et<1&&v.setClearColor(16777215,.5),v.clear(),ht&&Gt.render(F);let pt=v.toneMapping;v.toneMapping=gn;let ut=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),p.setupLightsView(O),xt===!0&&gt.setGlobalState(v.clippingPlanes,O),H(b,F,O),C.updateMultisampleRenderTarget(K),C.updateRenderTargetMipmap(K),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Nt=0,re=D.length;Nt<re;Nt++){let pe=D[Nt],me=pe.object,Te=pe.geometry,he=pe.material,vt=pe.group;if(he.side===je&&me.layers.test(O.layers)){let we=he.side;he.side=Qe,he.needsUpdate=!0,V(me,F,O,Te,he,vt),he.side=we,he.needsUpdate=!0,Et=!0}}Et===!0&&(C.updateMultisampleRenderTarget(K),C.updateRenderTargetMipmap(K))}v.setRenderTarget(dt),v.setClearColor(G,et),ut!==void 0&&(O.viewport=ut),v.toneMapping=pt}function H(b,D,F){let O=D.isScene===!0?D.overrideMaterial:null;for(let U=0,K=b.length;U<K;U++){let st=b[U],dt=st.object,pt=st.geometry,ut=O===null?st.material:O,Et=st.group;dt.layers.test(F.layers)&&V(dt,D,F,pt,ut,Et)}}function V(b,D,F,O,U,K){b.onBeforeRender(v,D,F,O,U,K),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(v,D,F,O,b,K),U.transparent===!0&&U.side===je&&U.forceSinglePass===!1?(U.side=Qe,U.needsUpdate=!0,v.renderBufferDirect(F,D,O,U,b,K),U.side=xn,U.needsUpdate=!0,v.renderBufferDirect(F,D,O,U,b,K),U.side=je):v.renderBufferDirect(F,D,O,U,b,K),b.onAfterRender(v,D,F,O,U,K)}function X(b,D,F){D.isScene!==!0&&(D=ce);let O=Rt.get(b),U=p.state.lights,K=p.state.shadowsArray,st=U.state.version,dt=Ot.getParameters(b,U.state,K,D,F),pt=Ot.getProgramCacheKey(dt),ut=O.programs;O.environment=b.isMeshStandardMaterial?D.environment:null,O.fog=D.fog,O.envMap=(b.isMeshStandardMaterial?J:S).get(b.envMap||O.environment),O.envMapRotation=O.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,ut===void 0&&(b.addEventListener("dispose",qt),ut=new Map,O.programs=ut);let Et=ut.get(pt);if(Et!==void 0){if(O.currentProgram===Et&&O.lightsStateVersion===st)return $(b,dt),Et}else dt.uniforms=Ot.getUniforms(b),b.onBeforeCompile(dt,v),Et=Ot.acquireProgram(dt,pt),ut.set(pt,Et),O.uniforms=dt.uniforms;let Nt=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=gt.uniform),$(b,dt),O.needsLights=tt(b),O.lightsStateVersion=st,O.needsLights&&(Nt.ambientLightColor.value=U.state.ambient,Nt.lightProbe.value=U.state.probe,Nt.directionalLights.value=U.state.directional,Nt.directionalLightShadows.value=U.state.directionalShadow,Nt.spotLights.value=U.state.spot,Nt.spotLightShadows.value=U.state.spotShadow,Nt.rectAreaLights.value=U.state.rectArea,Nt.ltc_1.value=U.state.rectAreaLTC1,Nt.ltc_2.value=U.state.rectAreaLTC2,Nt.pointLights.value=U.state.point,Nt.pointLightShadows.value=U.state.pointShadow,Nt.hemisphereLights.value=U.state.hemi,Nt.directionalShadowMap.value=U.state.directionalShadowMap,Nt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Nt.spotShadowMap.value=U.state.spotShadowMap,Nt.spotLightMatrix.value=U.state.spotLightMatrix,Nt.spotLightMap.value=U.state.spotLightMap,Nt.pointShadowMap.value=U.state.pointShadowMap,Nt.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=Et,O.uniformsList=null,Et}function nt(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=fs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function $(b,D){let F=Rt.get(b);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function Y(b,D,F,O,U){D.isScene!==!0&&(D=ce),C.resetTextureUnits();let K=D.fog,st=O.isMeshStandardMaterial?D.environment:null,dt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Es,pt=(O.isMeshStandardMaterial?J:S).get(O.envMap||st),ut=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Et=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Nt=!!F.morphAttributes.position,re=!!F.morphAttributes.normal,pe=!!F.morphAttributes.color,me=gn;O.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(me=v.toneMapping);let Te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=Te!==void 0?Te.length:0,vt=Rt.get(O),we=p.state.lights;if(xt===!0&&(zt===!0||b!==y)){let gi=b===y&&O.id===w;gt.setState(O,b,gi)}let Xt=!1;O.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==we.state.version||vt.outputColorSpace!==dt||U.isBatchedMesh&&vt.batching===!1||!U.isBatchedMesh&&vt.batching===!0||U.isBatchedMesh&&vt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&vt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&vt.instancing===!1||!U.isInstancedMesh&&vt.instancing===!0||U.isSkinnedMesh&&vt.skinning===!1||!U.isSkinnedMesh&&vt.skinning===!0||U.isInstancedMesh&&vt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&vt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&vt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&vt.instancingMorph===!1&&U.morphTexture!==null||vt.envMap!==pt||O.fog===!0&&vt.fog!==K||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==gt.numPlanes||vt.numIntersection!==gt.numIntersection)||vt.vertexAlphas!==ut||vt.vertexTangents!==Et||vt.morphTargets!==Nt||vt.morphNormals!==re||vt.morphColors!==pe||vt.toneMapping!==me||vt.morphTargetsCount!==he)&&(Xt=!0):(Xt=!0,vt.__version=O.version);let si=vt.currentProgram;Xt===!0&&(si=X(O,D,U));let Yn=!1,ui=!1,Fs=!1,Ae=si.getUniforms(),Ii=vt.uniforms;if(wt.useProgram(si.program)&&(Yn=!0,ui=!0,Fs=!0),O.id!==w&&(w=O.id,ui=!0),Yn||y!==b){wt.buffers.depth.getReversed()?(yt.copy(b.projectionMatrix),wd(yt),Sd(yt),Ae.setValue(z,"projectionMatrix",yt)):Ae.setValue(z,"projectionMatrix",b.projectionMatrix),Ae.setValue(z,"viewMatrix",b.matrixWorldInverse);let rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(z,Zt.setFromMatrixPosition(b.matrixWorld)),Ft.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,ui=!0,Fs=!0)}if(U.isSkinnedMesh){Ae.setOptional(z,U,"bindMatrix"),Ae.setOptional(z,U,"bindMatrixInverse");let gi=U.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),Ae.setValue(z,"boneTexture",gi.boneTexture,C))}U.isBatchedMesh&&(Ae.setOptional(z,U,"batchingTexture"),Ae.setValue(z,"batchingTexture",U._matricesTexture,C),Ae.setOptional(z,U,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",U._indirectTexture,C),Ae.setOptional(z,U,"batchingColorTexture"),U._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",U._colorsTexture,C));let ks=F.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&Jt.update(U,F,si),(ui||vt.receiveShadow!==U.receiveShadow)&&(vt.receiveShadow=U.receiveShadow,Ae.setValue(z,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Ii.envMap.value=pt,Ii.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&D.environment!==null&&(Ii.envMapIntensity.value=D.environmentIntensity),ui&&(Ae.setValue(z,"toneMappingExposure",v.toneMappingExposure),vt.needsLights&&q(Ii,Fs),K&&O.fog===!0&&Tt.refreshFogUniforms(Ii,K),Tt.refreshMaterialUniforms(Ii,O,j,Q,p.state.transmissionRenderTarget[b.id]),fs.upload(z,nt(vt),Ii,C)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(fs.upload(z,nt(vt),Ii,C),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ae.setValue(z,"center",U.center),Ae.setValue(z,"modelViewMatrix",U.modelViewMatrix),Ae.setValue(z,"normalMatrix",U.normalMatrix),Ae.setValue(z,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let gi=O.uniformsGroups;for(let rn=0,on=gi.length;rn<on;rn++){let Uc=gi[rn];W.update(Uc,si),W.bind(Uc,si)}}return si}function q(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function tt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,D,F){Rt.get(b.texture).__webglTexture=D,Rt.get(b.depthTexture).__webglTexture=F;let O=Rt.get(b);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){let F=Rt.get(b);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,F=0){P=b,E=D,R=F;let O=!0,U=null,K=!1,st=!1;if(b){let pt=Rt.get(b);if(pt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(z.FRAMEBUFFER,null),O=!1;else if(pt.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(pt.__hasExternalTextures)C.rebindTextures(b,Rt.get(b.texture).__webglTexture,Rt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Nt=b.depthTexture;if(pt.__boundDepthTexture!==Nt){if(Nt!==null&&Rt.has(Nt)&&(b.width!==Nt.image.width||b.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let ut=b.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(st=!0);let Et=Rt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?U=Et[D][F]:U=Et[D],K=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?U=Rt.get(b).__webglMultisampledFramebuffer:Array.isArray(Et)?U=Et[F]:U=Et,A.copy(b.viewport),B.copy(b.scissor),k=b.scissorTest}else A.copy(Dt).multiplyScalar(j).floor(),B.copy(Yt).multiplyScalar(j).floor(),k=ie;if(wt.bindFramebuffer(z.FRAMEBUFFER,U)&&O&&wt.drawBuffers(b,U),wt.viewport(A),wt.scissor(B),wt.setScissorTest(k),K){let pt=Rt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,F)}else if(st){let pt=Rt.get(b.texture),ut=D||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,pt.__webglTexture,F||0,ut)}w=-1},this.readRenderTargetPixels=function(b,D,F,O,U,K,st){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st]),dt){wt.bindFramebuffer(z.FRAMEBUFFER,dt);try{let pt=b.texture,ut=pt.format,Et=pt.type;if(!Ft.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-O&&F>=0&&F<=b.height-U&&z.readPixels(D,F,O,U,ee.convert(ut),ee.convert(Et),K)}finally{let pt=P!==null?Rt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(b,D,F,O,U,K,st){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Rt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st]),dt){let pt=b.texture,ut=pt.format,Et=pt.type;if(!Ft.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-O&&F>=0&&F<=b.height-U){wt.bindFramebuffer(z.FRAMEBUFFER,dt);let Nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.bufferData(z.PIXEL_PACK_BUFFER,K.byteLength,z.STREAM_READ),z.readPixels(D,F,O,U,ee.convert(ut),ee.convert(Et),0);let re=P!==null?Rt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,re);let pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bd(z,pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,K),z.deleteBuffer(Nt),z.deleteSync(pe),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,F=0){b.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);let O=Math.pow(2,-F),U=Math.floor(b.image.width*O),K=Math.floor(b.image.height*O),st=D!==null?D.x:0,dt=D!==null?D.y:0;C.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,st,dt,U,K),wt.unbindTexture()},this.copyTextureToTexture=function(b,D,F=null,O=null,U=0){b.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,F=null);let K,st,dt,pt,ut,Et,Nt,re,pe,me=b.isCompressedTexture?b.mipmaps[U]:b.image;F!==null?(K=F.max.x-F.min.x,st=F.max.y-F.min.y,dt=F.isBox3?F.max.z-F.min.z:1,pt=F.min.x,ut=F.min.y,Et=F.isBox3?F.min.z:0):(K=me.width,st=me.height,dt=me.depth||1,pt=0,ut=0,Et=0),O!==null?(Nt=O.x,re=O.y,pe=O.z):(Nt=0,re=0,pe=0);let Te=ee.convert(D.format),he=ee.convert(D.type),vt;D.isData3DTexture?(C.setTexture3D(D,0),vt=z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(C.setTexture2DArray(D,0),vt=z.TEXTURE_2D_ARRAY):(C.setTexture2D(D,0),vt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,D.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,D.unpackAlignment);let we=z.getParameter(z.UNPACK_ROW_LENGTH),Xt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),si=z.getParameter(z.UNPACK_SKIP_PIXELS),Yn=z.getParameter(z.UNPACK_SKIP_ROWS),ui=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,pt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ut),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Et);let Fs=b.isDataArrayTexture||b.isData3DTexture,Ae=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Ii=Rt.get(b),ks=Rt.get(D),gi=Rt.get(Ii.__renderTarget),rn=Rt.get(ks.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,gi.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let on=0;on<dt;on++)Fs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(b).__webglTexture,U,Et+on),b.isDepthTexture?(Ae&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.get(D).__webglTexture,U,pe+on),z.blitFramebuffer(pt,ut,K,st,Nt,re,K,st,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ae?z.copyTexSubImage3D(vt,U,Nt,re,pe+on,pt,ut,K,st):z.copyTexSubImage2D(vt,U,Nt,re,pe+on,pt,ut,K,st);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ae?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(vt,U,Nt,re,pe,K,st,dt,Te,he,me.data):D.isCompressedArrayTexture?z.compressedTexSubImage3D(vt,U,Nt,re,pe,K,st,dt,Te,me.data):z.texSubImage3D(vt,U,Nt,re,pe,K,st,dt,Te,he,me):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,U,Nt,re,K,st,Te,he,me.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,U,Nt,re,me.width,me.height,Te,me.data):z.texSubImage2D(z.TEXTURE_2D,U,Nt,re,K,st,Te,he,me);z.pixelStorei(z.UNPACK_ROW_LENGTH,we),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,si),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ui),U===0&&D.generateMipmaps&&z.generateMipmap(vt),wt.unbindTexture()},this.copyTextureToTexture3D=function(b,D,F=null,O=null,U=0){return b.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,F,O,U)},this.initRenderTarget=function(b){Rt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),wt.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,wt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var _s=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ms=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tr=class extends oi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=pi,h=pi,u,d){super(null,o,a,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends ye{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new le,Uh=new le,Br=[],Nh=new Ji,vg=new le,Ws=new Kt,qs=new _n,_i=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Nh.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),qs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(i),t.ray.intersectsSphere(qs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ls),Uh.multiplyMatrices(i,ls),Ws.matrixWorld=Uh,Ws.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=s,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(n*this.count),n,this.count,fc,Li));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kl=class extends Di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zh=new le,Ol=new no,Hr=new _n,Vr=new I,mo=class extends Oe{constructor(t=new Ce,e=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(n),Hr.radius+=s,t.ray.intersectsSphere(Hr)===!1)return;zh.copy(n).invert(),Ol.copy(t.ray).applyMatrix4(zh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Vr.fromBufferAttribute(u,m),Fh(Vr,m,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Vr.fromBufferAttribute(u,g),Fh(Vr,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Fh(r,t,e,i,n,s,o){let a=Ol.distanceSqToPoint(r);if(a<e){let l=new I;Ol.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ui=class extends oi{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new _t:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,n=[],s=[],o=[],a=new I,l=new le;for(let f=0;f<=t;f++){let g=f/t;n[f]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Ye(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends Mi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends er{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var Gr=new I,La=new yc,Da=new yc,Ua=new yc,Hl=class extends Mi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Gr.subVectors(n[0],n[1]).add(n[0]),c=Gr);let u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Gr.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),La.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Da.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ua.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Da.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ua.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(La.calc(l),Da.calc(l),Ua.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function _g(r,t){let e=1-r;return e*e*t}function Mg(r,t){return 2*(1-r)*r*t}function bg(r,t){return r*r*t}function Zs(r,t,e,i){return _g(r,t)+Mg(r,e)+bg(r,i)}function wg(r,t){let e=1-r;return e*e*e*t}function Sg(r,t){let e=1-r;return 3*e*e*r*t}function Eg(r,t){return 3*(1-r)*r*r*t}function Tg(r,t){return r*r*r*t}function Js(r,t,e,i,n){return wg(r,t)+Sg(r,e)+Eg(r,i)+Tg(r,n)}var go=class extends Mi{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Js(t,n.x,s.x,o.x,a.x),Js(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Mi{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Js(t,n.x,s.x,o.x,a.x),Js(t,n.y,s.y,o.y,a.y),Js(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Mi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends Mi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Mi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Zs(t,n.x,s.x,o.x),Zs(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Mi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Zs(t,n.x,s.x,o.x),Zs(t,n.y,s.y,o.y),Zs(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(kh(a,l.x,c.x,h.x,u.x),kh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Hl,CubicBezierCurve:go,CubicBezierCurve3:Vl,EllipseCurve:er,LineCurve:xo,LineCurve3:Gl,QuadraticBezierCurve:yo,QuadraticBezierCurve3:Wl,SplineCurve:vo}),Xl=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ql[n.type]().fromJSON(n))}return this}},ir=class extends Xl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new yo(this.currentPoint.clone(),new _t(t,e),new _t(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new go(this.currentPoint.clone(),new _t(t,e),new _t(i,n),new _t(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new er(t,e,i,n,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nr=class r extends Ce{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ye(n,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new _t,f=new I,g=new I,x=new I,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){let _=i+M*h*n,v=Math.sin(_),T=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);let R=l[3*E+0]*v,P=l[3*E+1],w=l[3*E+0]*T;c.push(R,P,w)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let v=_+M*t.length,T=v,E=v+t.length,R=v+t.length+1,P=v+1;s.push(T,E,P),s.push(R,P,E)}this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},_o=class r extends nr{constructor(t=1,e=1,i=4,n=8){let s=new ir;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},sr=class r extends Ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new I,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bi=class r extends Ce{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){let v=new I,T=new I,E=0,R=(e-t)/i;for(let P=0;P<=s;P++){let w=[],y=P/s,A=y*(e-t)+t;for(let B=0;B<=n;B++){let k=B/n,G=k*l+a,et=Math.sin(G),Z=Math.cos(G);T.x=A*et,T.y=-y*i+m,T.z=A*Z,u.push(T.x,T.y,T.z),v.set(et,R,Z).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-y),w.push(g++)}x.push(w)}for(let P=0;P<n;P++)for(let w=0;w<s;w++){let y=x[w][P],A=x[w+1][P],B=x[w+1][P+1],k=x[w][P+1];(t>0||w!==0)&&(h.push(y,A,k),E+=3),(e>0||w!==s-1)&&(h.push(A,B,k),E+=3)}c.addGroup(p,E,0),p+=E}function _(v){let T=g,E=new _t,R=new I,P=0,w=v===!0?t:e,y=v===!0?1:-1;for(let B=1;B<=n;B++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let A=g;for(let B=0;B<=n;B++){let G=B/n*l+a,et=Math.cos(G),Z=Math.sin(G);R.x=w*Z,R.y=m*y,R.z=w*et,u.push(R.x,R.y,R.z),d.push(0,y,0),E.x=et*.5+.5,E.y=Z*.5*y+.5,f.push(E.x,E.y),g++}for(let B=0;B<n;B++){let k=T+B,G=A+B;v===!0?h.push(G,G+1,k):h.push(G+1,G,k),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class r extends bi{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mo=class r extends Ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new I,v=new I,T=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],v),f(e[E+2],T),l(_,v,T,M)}function l(M,_,v,T){let E=T+1,R=[];for(let P=0;P<=E;P++){R[P]=[];let w=M.clone().lerp(v,P/E),y=_.clone().lerp(v,P/E),A=E-P;for(let B=0;B<=A;B++)B===0&&P===E?R[P][B]=w:R[P][B]=w.clone().lerp(y,B/A)}for(let P=0;P<E;P++)for(let w=0;w<2*(E-P)-1;w++){let y=Math.floor(w/2);w%2===0?(d(R[P][y+1]),d(R[P+1][y]),d(R[P][y])):(d(R[P][y+1]),d(R[P+1][y+1]),d(R[P+1][y]))}}function c(M){let _=new I;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(M),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let M=new I;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];let v=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let _=o[M+0],v=o[M+2],T=o[M+4],E=Math.max(_,v,T),R=Math.min(_,v,T);E>.9&&R<.1&&(_<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,_){let v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let M=new I,_=new I,v=new I,T=new I,E=new _t,R=new _t,P=new _t;for(let w=0,y=0;w<s.length;w+=9,y+=6){M.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),E.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),T.copy(M).add(_).add(v).divideScalar(3);let A=m(T);x(E,y+0,M,A),x(R,y+2,_,A),x(P,y+4,v,A)}}function x(M,_,v,T){T<0&&M.x===1&&(o[_]=M.x-1),v.x===0&&v.z===0&&(o[_]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},bs=class r extends Mo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Fn=class extends ir{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ir().fromJSON(n))}return this}},Ag={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=hu(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(i&&(s=Lg(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<n;g+=e)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return rr(s,o,e,a,l,f,0),o}};function hu(r,t,e,i,n){let s,o;if(n===Gg(r,t,e,i)>0)for(s=t;s<e;s+=i)o=Oh(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=Oh(s,r[s],r[s+1],o);return o&&No(o,o.next)&&(ar(o),o=o.next),o}function kn(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(No(e,e.next)||Ie(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function rr(r,t,e,i,n,s,o){if(!r)return;!o&&s&&Fg(r,i,n,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?Cg(r,i,n,s):Rg(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ar(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Ig(kn(r),t,e),rr(r,t,e,i,n,s,2)):o===2&&Pg(r,t,e,i,n,s):rr(kn(r),t,e,i,n,s,1);break}}}function Rg(r){let t=r.prev,e=r,i=r.next;if(Ie(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=n>s?n>o?n:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&hs(n,a,s,l,o,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cg(r,t,e,i){let n=r.prev,s=r,o=r.next;if(Ie(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Yl(f,g,t,e,i),M=Yl(x,m,t,e,i),_=r.prevZ,v=r.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&hs(a,h,l,u,c,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&hs(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==n&&_!==o&&hs(a,h,l,u,c,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&hs(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ig(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!No(n,s)&&uu(n,i,i.next,s)&&or(n,s)&&or(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),ar(i),ar(i.next),i=r=s),i=i.next}while(i!==r);return kn(i)}function Pg(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bg(o,a)){let l=du(o,a);o=kn(o,o.next),l=kn(l,l.next),rr(o,t,e,i,n,s,0),rr(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function Lg(r,t,e,i){let n=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=hu(r,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(Og(c));for(n.sort(Dg),s=0;s<n.length;s++)e=Ug(n[s],e);return e}function Dg(r,t){return r.x-t.x}function Ug(r,t){let e=Ng(r,t);if(!e)return t;let i=du(e,r);return kn(i,i.next),kn(e,e.next)}function Ng(r,t){let e=t,i=-1/0,n,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===s))return n}e=e.next}while(e!==t);if(!n)return null;let a=n,l=n.x,c=n.y,h=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&hs(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),or(e,r)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&zg(n,e)))&&(n=e,h=u)),e=e.next;while(e!==a);return n}function zg(r,t){return Ie(r.prev,r,t.prev)<0&&Ie(t.next,r,r.next)<0}function Fg(r,t,e,i){let n=r;do n.z===0&&(n.z=Yl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,kg(n)}function kg(r){let t,e,i,n,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(o>1);return r}function Yl(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Og(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function hs(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function Bg(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Hg(r,t)&&(or(r,t)&&or(t,r)&&Vg(r,t)&&(Ie(r.prev,r,t.prev)||Ie(r,t.prev,t))||No(r,t)&&Ie(r.prev,r,r.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function No(r,t){return r.x===t.x&&r.y===t.y}function uu(r,t,e,i){let n=qr(Ie(r,t,e)),s=qr(Ie(r,t,i)),o=qr(Ie(e,i,r)),a=qr(Ie(e,i,t));return!!(n!==s&&o!==a||n===0&&Wr(r,e,t)||s===0&&Wr(r,i,t)||o===0&&Wr(e,r,i)||a===0&&Wr(e,t,i))}function Wr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function qr(r){return r>0?1:r<0?-1:0}function Hg(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function or(r,t){return Ie(r.prev,r,r.next)<0?Ie(r,t,r.next)>=0&&Ie(r,r.prev,t)>=0:Ie(r,t,r.prev)<0||Ie(r,r.next,t)<0}function Vg(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function du(r,t){let e=new $l(r.i,r.x,r.y),i=new $l(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Oh(r,t,e,i){let n=new $l(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ar(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $l(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gg(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var Ks=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];Bh(t),Hh(i,t);let o=t.length;e.forEach(Bh);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Hh(i,e[l]);let a=Ag.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Bh(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Hh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ws=class r extends Ce{constructor(t=new Fn([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(n,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Wg,_,v=!1,T,E,R,P;p&&(_=p.getSpacedPoints(h),v=!0,d=!1,T=p.computeFrenetFrames(h,!1),E=new I,R=new I,P=new I),d||(m=0,f=0,g=0,x=0);let w=a.extractPoints(c),y=w.shape,A=w.holes;if(!Ks.isClockWise(y)){y=y.reverse();for(let ht=0,ft=A.length;ht<ft;ht++){let z=A[ht];Ks.isClockWise(z)&&(A[ht]=z.reverse())}}let k=Ks.triangulateShape(y,A),G=y;for(let ht=0,ft=A.length;ht<ft;ht++){let z=A[ht];y=y.concat(z)}function et(ht,ft,z){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ft,z)}let Z=y.length,Q=k.length;function j(ht,ft,z){let kt,mt,Ft,wt=ht.x-ft.x,Wt=ht.y-ft.y,Rt=z.x-ht.x,C=z.y-ht.y,S=wt*wt+Wt*Wt,J=wt*C-Wt*Rt;if(Math.abs(J)>Number.EPSILON){let ot=Math.sqrt(S),ct=Math.sqrt(Rt*Rt+C*C),at=ft.x-Wt/ot,Ot=ft.y+wt/ot,Tt=z.x-C/ct,Ut=z.y+Rt/ct,ae=((Tt-at)*C-(Ut-Ot)*Rt)/(wt*C-Wt*Rt);kt=at+wt*ae-ht.x,mt=Ot+Wt*ae-ht.y;let gt=kt*kt+mt*mt;if(gt<=2)return new _t(kt,mt);Ft=Math.sqrt(gt/2)}else{let ot=!1;wt>Number.EPSILON?Rt>Number.EPSILON&&(ot=!0):wt<-Number.EPSILON?Rt<-Number.EPSILON&&(ot=!0):Math.sign(Wt)===Math.sign(C)&&(ot=!0),ot?(kt=-Wt,mt=wt,Ft=Math.sqrt(S)):(kt=wt,mt=Wt,Ft=Math.sqrt(S/2))}return new _t(kt/Ft,mt/Ft)}let Mt=[];for(let ht=0,ft=G.length,z=ft-1,kt=ht+1;ht<ft;ht++,z++,kt++)z===ft&&(z=0),kt===ft&&(kt=0),Mt[ht]=j(G[ht],G[z],G[kt]);let bt=[],Dt,Yt=Mt.concat();for(let ht=0,ft=A.length;ht<ft;ht++){let z=A[ht];Dt=[];for(let kt=0,mt=z.length,Ft=mt-1,wt=kt+1;kt<mt;kt++,Ft++,wt++)Ft===mt&&(Ft=0),wt===mt&&(wt=0),Dt[kt]=j(z[kt],z[Ft],z[wt]);bt.push(Dt),Yt=Yt.concat(Dt)}for(let ht=0;ht<m;ht++){let ft=ht/m,z=f*Math.cos(ft*Math.PI/2),kt=g*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Ft=G.length;mt<Ft;mt++){let wt=et(G[mt],Mt[mt],kt);yt(wt.x,wt.y,-z)}for(let mt=0,Ft=A.length;mt<Ft;mt++){let wt=A[mt];Dt=bt[mt];for(let Wt=0,Rt=wt.length;Wt<Rt;Wt++){let C=et(wt[Wt],Dt[Wt],kt);yt(C.x,C.y,-z)}}}let ie=g+x;for(let ht=0;ht<Z;ht++){let ft=d?et(y[ht],Yt[ht],ie):y[ht];v?(R.copy(T.normals[0]).multiplyScalar(ft.x),E.copy(T.binormals[0]).multiplyScalar(ft.y),P.copy(_[0]).add(R).add(E),yt(P.x,P.y,P.z)):yt(ft.x,ft.y,0)}for(let ht=1;ht<=h;ht++)for(let ft=0;ft<Z;ft++){let z=d?et(y[ft],Yt[ft],ie):y[ft];v?(R.copy(T.normals[ht]).multiplyScalar(z.x),E.copy(T.binormals[ht]).multiplyScalar(z.y),P.copy(_[ht]).add(R).add(E),yt(P.x,P.y,P.z)):yt(z.x,z.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let ft=ht/m,z=f*Math.cos(ft*Math.PI/2),kt=g*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Ft=G.length;mt<Ft;mt++){let wt=et(G[mt],Mt[mt],kt);yt(wt.x,wt.y,u+z)}for(let mt=0,Ft=A.length;mt<Ft;mt++){let wt=A[mt];Dt=bt[mt];for(let Wt=0,Rt=wt.length;Wt<Rt;Wt++){let C=et(wt[Wt],Dt[Wt],kt);v?yt(C.x,C.y+_[h-1].y,_[h-1].x+z):yt(C.x,C.y,u+z)}}}rt(),xt();function rt(){let ht=n.length/3;if(d){let ft=0,z=Z*ft;for(let kt=0;kt<Q;kt++){let mt=k[kt];Ht(mt[2]+z,mt[1]+z,mt[0]+z)}ft=h+m*2,z=Z*ft;for(let kt=0;kt<Q;kt++){let mt=k[kt];Ht(mt[0]+z,mt[1]+z,mt[2]+z)}}else{for(let ft=0;ft<Q;ft++){let z=k[ft];Ht(z[2],z[1],z[0])}for(let ft=0;ft<Q;ft++){let z=k[ft];Ht(z[0]+Z*h,z[1]+Z*h,z[2]+Z*h)}}i.addGroup(ht,n.length/3-ht,0)}function xt(){let ht=n.length/3,ft=0;zt(G,ft),ft+=G.length;for(let z=0,kt=A.length;z<kt;z++){let mt=A[z];zt(mt,ft),ft+=mt.length}i.addGroup(ht,n.length/3-ht,1)}function zt(ht,ft){let z=ht.length;for(;--z>=0;){let kt=z,mt=z-1;mt<0&&(mt=ht.length-1);for(let Ft=0,wt=h+m*2;Ft<wt;Ft++){let Wt=Z*Ft,Rt=Z*(Ft+1),C=ft+kt+Wt,S=ft+mt+Wt,J=ft+mt+Rt,ot=ft+kt+Rt;Zt(C,S,J,ot)}}}function yt(ht,ft,z){l.push(ht),l.push(ft),l.push(z)}function Ht(ht,ft,z){$t(ht),$t(ft),$t(z);let kt=n.length/3,mt=M.generateTopUV(i,n,kt-3,kt-2,kt-1);ce(mt[0]),ce(mt[1]),ce(mt[2])}function Zt(ht,ft,z,kt){$t(ht),$t(ft),$t(kt),$t(ft),$t(z),$t(kt);let mt=n.length/3,Ft=M.generateSideWallUV(i,n,mt-6,mt-3,mt-2,mt-1);ce(Ft[0]),ce(Ft[1]),ce(Ft[3]),ce(Ft[1]),ce(Ft[2]),ce(Ft[3])}function $t(ht){n.push(l[ht*3+0]),n.push(l[ht*3+1]),n.push(l[ht*3+2])}function ce(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qg(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ql[n.type]().fromJSON(n)),new r(i,t.options)}},Wg={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new _t(s,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],g=t[n*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(d,1-g),new _t(x,1-p)]:[new _t(a,1-l),new _t(h,1-u),new _t(f,1-g),new _t(m,1-p)]}};function qg(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bo=class r extends Mo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var wo=class r extends Ce{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new I,g=new _t;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let M=p+m,_=M,v=M+i+1,T=M+i+2,E=M+1;a.push(_,v,E),a.push(v,T,E)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ni=class r extends Ce{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],_=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(n+E*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(n+E*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-_),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let _=h[p][M+1],v=h[p][M],T=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(_,v,E),(p!==i-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var So=class extends Di{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _e=class extends Di{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Xg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ss=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends Ss{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:s=t,a=2*e-i;break;case Bc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=t,l=2*i-e;break;case Bc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let T=0;T!==a;++T)s[T]=p*o[h+T]+M*o[c+T]+_*o[l+T]+v*o[u+T];return s}},Jl=class extends Ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Kl=class extends Ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Xg(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===na,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=_l;var Bn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=jr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Ri{};jl.prototype.ValueTypeName="color";var Ql=class extends Ri{};Ql.prototype.ValueTypeName="number";var tc=class extends Ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(s,0,o,c-a,o,c,l);return s}},Eo=class extends Ri{InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=jr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Ri{};ec.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Yg=new ic,nc=class{constructor(t){this.manager=t!==void 0?t:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Na=new le,Vh=new I,Gh=new I,sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rc=class extends sc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new rc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ro=class extends lr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var vc="\\[\\]\\.:\\/",$g=new RegExp("["+vc+"]","g"),_c="[^"+vc+"]",Zg="[^"+vc.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",_c),Kg=/(WCOD+)?/.source.replace("WCOD",Zg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),tx=new RegExp("^"+Jg+Kg+jg+Qg+"$"),ex=["material","materials","bones","map"],oc=class{constructor(t,e,i){let n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($g,"")}static parseTrackName(t){let e=tx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ex.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=oc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);var Mn=class{constructor({size:t,segments:e,heightFn:i,colorFn:n}){this.size=t,this.seg=e,this.half=t/2,this.step=t/e;let s=e+1;this.h=new Float32Array(s*s);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=-this.half+d*this.step,g=-this.half+u*this.step;this.h[u*s+d]=i(f,g)}let o=new vi(t,t,e,e);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let u=0;u<a.count;u++){let d=Math.round((a.getX(u)+this.half)/this.step),f=Math.round((a.getZ(u)+this.half)/this.step);a.setY(u,this.h[f*s+d])}o.computeVertexNormals();let l=o.attributes.normal,c=new Float32Array(a.count*3),h=new Vt;for(let u=0;u<a.count;u++)n(h,a.getX(u),a.getY(u),a.getZ(u),l.getY(u)),c[u*3]=h.r,c[u*3+1]=h.g,c[u*3+2]=h.b;o.setAttribute("color",new ye(c,3)),this.mesh=new Kt(o,new _e({vertexColors:!0})),this.mesh.receiveShadow=!0}height(t,e){let i=this.seg+1,n=(t+this.half)/this.step,s=(e+this.half)/this.step;n<0&&(n=0),s<0&&(s=0),n>this.seg-1e-4&&(n=this.seg-1e-4),s>this.seg-1e-4&&(s=this.seg-1e-4);let o=Math.floor(n),a=Math.floor(s),l=n-o,c=s-a,h=this.h[a*i+o],u=this.h[a*i+o+1],d=this.h[(a+1)*i+o],f=this.h[(a+1)*i+o+1];return l+c<=1?h+(u-h)*l+(d-h)*c:f+(d-f)*(1-l)+(u-f)*(1-c)}segmentHit(t,e,i=4){let n=t.distanceTo(e),s=Math.max(2,Math.ceil(n/i)),o=t.y-this.height(t.x,t.z);for(let a=1;a<=s;a++){let l=a/s,c=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l,u=t.z+(e.z-t.z)*l,d=h-this.height(c,u);if(d<=0)return(a-1+o/(o-d+1e-6))/s;o=d}return-1}};function zo(r,t,e){let i=new ni(1,32,16),n=new ai({side:Qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new Vt(r)},hor:{value:new Vt(t)},sun:{value:e.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sun; varying vec3 vDir;
      void main(){ float h = max(vDir.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55));
        if (vDir.y < 0.0) c = hor * 0.92;
        float s = max(dot(normalize(vDir), sun), 0.0);
        c += vec3(1.0,0.92,0.75) * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.18);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new Kt(i,n);return s.scale.setScalar(1e3),s.renderOrder=-1,s.frustumCulled=!1,s.onBeforeRender=(o,a,l)=>s.position.copy(l.position),s}function Fo(r,t,e=2.4,i=null){let n=new To(13624575,5918784,1.1);r.add(n);let s=new Ao(16773596,e);if(s.position.copy(t).multiplyScalar(400),r.add(s),r.add(s.target),i){s.castShadow=!0,s.shadow.mapSize.set(i.size,i.size);let o=s.shadow.camera;o.left=-i.range,o.right=i.range,o.top=i.range,o.bottom=-i.range,o.near=10,o.far=900,s.shadow.bias=-5e-4,s.shadow.normalBias=.04}return{hemi:n,sun:s}}function ko(r,t,e,i=[.8,1.6]){let n=new bi(.18,.28,2.2,5);n.translate(0,1.1,0);let s=new Ki(1.6,4.6,6);s.translate(0,4.2,0);let o=new Ki(1.25,3.2,6);o.translate(0,5.9,0);let a=new _i(n,new _e({color:5914672}),r),l=new _i(ix([s,o]),new _e({color:16777215}),r),c=new le,h=new Pe,u=new I,d=new I,f=new Vt,g=0,x=[];for(let p=0;g<r&&p<r*20;p++){let M=t(e);if(!M)continue;let _=i[0]+e()*(i[1]-i[0]);d.set(M.x,M.y-.2,M.z),h.setFromAxisAngle(new I(0,1,0),e()*6.28),u.set(_,_*(.85+e()*.4),_),c.compose(d,h,u),a.setMatrixAt(g,c),l.setMatrixAt(g,c),f.setHSL(.27+e()*.08,.45+e()*.2,.2+e()*.1),l.setColorAt(g,f),x.push({x:M.x,z:M.z,r:.45*_}),g++}a.count=g,l.count=g,a.castShadow=l.castShadow=!0;let m=new Se;return m.add(a,l),{group:m,spots:x}}function ix(r){let t=r.map(a=>a.index?a.toNonIndexed():a),e=0;for(let a of t)e+=a.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),s=0;for(let a of t)a.attributes.normal||a.computeVertexNormals(),i.set(a.attributes.position.array,s*3),n.set(a.attributes.normal.array,s*3),s+=a.attributes.position.count;let o=new Ce;return o.setAttribute("position",new ye(i,3)),o.setAttribute("normal",new ye(n,3)),o}function bn(r){let t=r.map(({geo:l,color:c})=>({g:l.index?l.toNonIndexed():l,c:new Vt(c)})),e=0;for(let l of t)e+=l.g.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e*3),o=0;for(let{g:l,c}of t){l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position.count;i.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3);for(let u=0;u<h;u++)s[(o+u)*3]=c.r,s[(o+u)*3+1]=c.g,s[(o+u)*3+2]=c.b;o+=h}let a=new Ce;return a.setAttribute("position",new ye(i,3)),a.setAttribute("normal",new ye(n,3)),a.setAttribute("color",new ye(s,3)),a}var De=(r,t)=>new _t(r,t);function fu(r){r.scale(-1,1,1);for(let t in r.attributes){let e=r.attributes[t],i=e.itemSize,n=e.array;for(let s=0;s<e.count;s+=3)for(let o=0;o<i;o++){let a=(s+1)*i+o,l=(s+2)*i+o,c=n[a];n[a]=n[l],n[l]=c}}}function pu(r="player"){let t={player:{body:9214118,dark:6121587,accent:4148055,tail:3029574},enemy:{body:10127986,dark:7036235,accent:5917242,tail:9054754}}[r],e=new Se,i=[],n=[De(0,-7.6),De(.5,-7.6),De(.62,-7),De(.78,-5.5),De(.86,-2),De(.9,1.5),De(.84,3.4),De(.66,5),De(.42,6.3),De(.18,7.3),De(.02,7.9)],s=new nr(n,14);s.rotateX(-Math.PI/2),s.scale(1,.92,1),i.push({geo:s,color:t.body});let o=new Le(.7,.45,6.5);o.translate(0,.62,.6),i.push({geo:o,color:t.body});let a=new Fn([De(0,2.6),De(0,-2.6),De(4.9,-.7),De(4.9,.55)]);for(let v of[1,-1]){let T=new ws(a,{depth:.16,bevelEnabled:!1});T.rotateX(Math.PI/2),T.translate(.55,.05,.9),v<0&&fu(T),i.push({geo:T,color:t.body});let E=new Le(.12,.12,2);E.translate(v*5.5,0,1.3),i.push({geo:E,color:t.dark});let R=new ws(new Fn([De(0,1.3),De(0,-.9),De(2.4,.2),De(2.4,.9)]),{depth:.1,bevelEnabled:!1});R.rotateX(Math.PI/2),R.translate(.6,-.05,6.3),v<0&&fu(R),i.push({geo:R,color:t.dark});let P=new Le(.55,.7,3.6);P.translate(v*.75,-.35,-1.2),i.push({geo:P,color:t.dark})}let l=new ws(new Fn([De(0,0),De(3.3,0),De(3.3+1,3.1),De(3.3+1-1.2,3.1)]),{depth:.14,bevelEnabled:!1});l.rotateY(-Math.PI/2),l.translate(.07,.7,4),i.push({geo:l,color:t.tail});let c=new bi(.58,.5,.9,12,1,!0);c.rotateX(Math.PI/2),c.translate(0,0,7.9),i.push({geo:c,color:2763306});let h=new Kt(bn(i),new On({vertexColors:!0,roughness:.55,metalness:.35,side:je}));h.castShadow=!0,e.add(h);let u=new Kt(new ni(1,14,10),new On({color:1780282,roughness:.08,metalness:.9}));u.scale.set(.5,.48,1.85),u.position.set(0,.62,-4),e.add(u);let d=new bi(.09,.09,2.8,8);d.rotateX(Math.PI/2);let f=new On({color:15263970,roughness:.5});e.userData.missiles=[];for(let v of[5.5,-5.5,3.3,-3.3,2,-2]){let T=new Kt(d,f);T.position.set(v,v===5.5||v===-5.5?0:-.35,1),e.add(T),e.userData.missiles.push(T)}let g=new Ki(.48,4,12,1,!0);g.rotateX(Math.PI/2),g.translate(0,0,9.9);let x=new Kt(g,new ii({color:16751421,transparent:!0,opacity:.85,blending:yn,depthWrite:!1})),m=new Kt(g,new ii({color:10470655,transparent:!0,opacity:.9,blending:yn,depthWrite:!1}));m.scale.set(.55,.55,.6),e.add(x,m),e.userData.flame=x,e.userData.core=m;let p=new ni(.12,6,4),M=new Kt(p,new ii({color:16724016}));M.position.set(-5.5,0,.4);let _=new Kt(p,new ii({color:3211104}));return _.position.set(5.5,0,.4),e.add(M,_),e}function mu(r,t,e,i){let n=r.userData.flame,s=r.userData.core,o=.9+Math.sin(i*60)*.06+Math.random()*.05,a=e?1.25*o:.15+t*.35;n.scale.set(e?1:.7,e?1:.7,a),n.visible=t>.05,n.material.opacity=e?.85:.35,s.scale.set(.55,.55,a*.6),n.position.z=7.9*(1-a),s.position.z=7.9*(1-a*.6)}function gu(){let r=new Se,t=new Kt(new bi(.1,.1,2.9,8),new On({color:15658730,roughness:.4}));t.rotation.x=Math.PI/2,r.add(t);let e=new Le(.6,.02,.3);for(let i=0;i<2;i++){let n=new Kt(e,t.material);n.position.z=1.2,n.rotation.z=i*Math.PI/2,r.add(n)}return r}var nx=new I(0,1,0);function zi(r,t,e,i=6){let n=new I().subVectors(t,r),s=n.length(),o=new _o(e,Math.max(.01,s-e*2*.3),3,i),a=new Pe().setFromUnitVectors(nx,n.clone().normalize());return o.applyMatrix4(new le().compose(r.clone().add(t).multiplyScalar(.5),a,new I(1,1,1))),o}var ue=(r,t,e,i,n,s,o=0)=>{let a=new Le(r,t,e);return o&&a.rotateX(o),a.translate(i,n,s),a},qe=(r,t,e)=>new I(r,t,e);function xu(r){let t=r==="blue"?{uni:5595199,uni2:4739642,vest:3884081,gear:3094056,helm:5002816,band:3108824}:{uni:10126946,uni2:8811599,vest:7167298,gear:5654835,helm:8022089,band:12595242},e=12094314,i=2827808,n=2500652,s=2959910,o=new _e({vertexColors:!0}),a=(R,P)=>{let w=new Kt(bn(R),o);return w.castShadow=!0,P.add(w),w},l=new Se,c=new Se;c.position.y=.95,l.add(c),a([{geo:ue(.34,.2,.22,0,0,0),color:t.uni2},{geo:ue(.36,.05,.24,0,.08,0),color:t.gear}],c);let h=new Se;c.add(h),a([{geo:zi(qe(0,.12,0),qe(0,.46,0),.17,8),color:t.uni},{geo:ue(.4,.34,.27,0,.32,0),color:t.vest},{geo:ue(.1,.12,.06,-.12,.25,-.15),color:t.gear},{geo:ue(.1,.12,.06,0,.25,-.15),color:t.gear},{geo:ue(.1,.12,.06,.12,.25,-.15),color:t.gear},{geo:ue(.3,.34,.14,0,.32,.19),color:t.gear},{geo:ue(.12,.05,.12,.2,.47,0),color:t.band}],h);let u=new Se;u.position.y=.6,h.add(u);let d=new ni(.15,10,7,0,Math.PI*2,0,Math.PI*.55);d.scale(1,.9,1.08),d.translate(0,.07,.01);let f=new ni(.11,8,6);f.scale(.92,1.12,1),f.translate(0,.02,-.01),a([{geo:zi(qe(0,-.12,0),qe(0,-.02,0),.06),color:e},{geo:f,color:e},{geo:d,color:t.helm},{geo:ue(.24,.025,.26,0,.07,.01),color:t.helm},{geo:ue(.16,.035,.02,0,.11,-.15),color:1776928}],u);let g=new Se;g.position.set(0,.47,0),h.add(g);let x=qe(.19,0,.02),m=qe(.22,-.2,-.08),p=qe(.09,-.09,-.24),M=qe(-.19,0,.02),_=qe(-.17,-.17,-.28),v=qe(.05,-.06,-.5);a([{geo:zi(x,m,.055),color:t.uni},{geo:zi(m,p,.05),color:t.uni},{geo:zi(M,_,.055),color:t.uni},{geo:zi(_,v,.05),color:t.uni},{geo:new ni(.045,6,4).translate(p.x,p.y,p.z),color:s},{geo:new ni(.045,6,4).translate(v.x,v.y,v.z),color:s}],g);let T=new Se;T.position.set(.09,-.05,0),g.add(T),a([{geo:ue(.05,.08,.36,0,0,-.32),color:n},{geo:ue(.045,.055,.26,0,.005,-.6),color:3816758},{geo:ue(.02,.02,.2,0,.01,-.82),color:n},{geo:ue(.035,.12,.06,0,-.1,-.36,.25),color:n},{geo:ue(.03,.09,.04,0,-.07,-.2,-.3),color:n},{geo:ue(.04,.08,.2,0,-.02,-.06),color:3816758},{geo:ue(.035,.04,.08,0,.065,-.34),color:1381653}],T),l.userData.muzzle=new Oe,l.userData.muzzle.position.set(0,.01,-.93),T.add(l.userData.muzzle);let E=[];for(let R of[1,-1]){let P=new Se;P.position.set(R*.1,-.02,0),c.add(P),a([{geo:zi(qe(0,0,0),qe(0,-.44,0),.085),color:t.uni2},{geo:ue(.1,.12,.05,R*.07,-.22,0,0),color:t.gear}],P);let w=new Se;w.position.y=-.44,P.add(w),a([{geo:zi(qe(0,0,0),qe(0,-.4,0),.07),color:t.uni2},{geo:ue(.11,.1,.06,0,-.02,-.07),color:t.gear},{geo:ue(.12,.1,.27,0,-.45,-.04),color:i}],w),E.push({leg:P,shin:w})}return l.userData.parts={hips:c,torso:h,head:u,aim:g,legs:E},l.userData.fall=Math.random()<.5?"back":Math.random()<.5?"left":"right",l}function Oo(r,t,e,i,n,s=0,o=1,a=0){let l=r.userData.parts,c=Math.sin(t)*(.45+e*.35)*Math.min(1,e*1.5);if(l.legs[0].leg.rotation.x=c-i*1.15,l.legs[1].leg.rotation.x=-c-i*.35,l.legs[0].shin.rotation.x=Math.max(0,-Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+i*1.55,l.legs[1].shin.rotation.x=Math.max(0,Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+i*1.25,l.hips.position.y=.95-i*.36+Math.abs(Math.cos(t))*.035*e,l.hips.rotation.y=Math.sin(t)*.08*e,l.torso.rotation.x=-i*.28-e*.12,l.torso.rotation.y=-Math.sin(t)*.1*e,l.aim.rotation.x=n*o+(1-o)*-.55+i*.28+e*.12,l.head.rotation.x=n*.5+i*.2,s>0){let h=Math.min(1,s),u=h*h*(3-2*h),d=r.userData.fall;r.rotation.x=d==="back"?-u*1.5:-u*.2,r.rotation.z=d==="left"?u*1.45:d==="right"?-u*1.45:0,l.hips.position.y=.95-u*.8,l.aim.rotation.x=-u*.9,l.legs[0].shin.rotation.x=u*.6}else if(r.rotation.x=0,r.rotation.z=0,a>.01){let h=a;r.rotation.order="YXZ",r.rotation.x=-h*1.5,l.aim.rotation.x+=h*(1.28-l.aim.rotation.x+n),l.head.rotation.x+=h*1.05,l.torso.rotation.x+=h*.22,l.hips.position.y-=h*.05;let u=Math.sin(t*1.6)*.35*Math.min(1,e*6)*h;l.legs[0].leg.rotation.x=u*.4,l.legs[1].leg.rotation.x=-u*.4,l.legs[0].leg.rotation.z=h*.22,l.legs[1].leg.rotation.z=-h*.22}else l.legs[0].leg.rotation.z=l.legs[1].leg.rotation.z=0}function yu(){let r=new Se,t=new _e({vertexColors:!0,emissive:2763824}),e=(x,m=r)=>{let p=new Kt(bn(x),t);return m.add(p),p},i=5790818,n=6975070,s=3422012;e([{geo:ue(.05,.07,.3,0,0,-.02),color:i},{geo:ue(.046,.05,.2,0,-.05,.02),color:i},{geo:ue(.028,.012,.42,0,.041,-.08),color:s},{geo:ue(.056,.06,.3,0,.002,-.31),color:n},{geo:ue(.06,.012,.28,0,-.03,-.31),color:s},{geo:ue(.022,.022,.2,0,.004,-.55),color:s},{geo:ue(.032,.032,.06,0,.004,-.66),color:s},{geo:ue(.032,.085,.045,0,-.1,.07,-.35),color:s},{geo:ue(.034,.025,.07,0,-.07,-0),color:s},{geo:ue(.03,.05,.16,0,-.01,.21),color:n},{geo:ue(.042,.09,.08,0,-.02,.3),color:n},{geo:ue(.012,.02,.05,.03,.02,.06),color:s}]);let o=new Se;o.position.set(0,-.06,-.09),r.add(o),e([{geo:ue(.03,.1,.06,0,-.04,0,.12),color:s},{geo:ue(.031,.04,.062,0,-.1,.012,.25),color:s}],o);let a=new Se;a.position.set(0,.075,-.04),r.add(a);let l=new bi(.024,.024,.05,16,1,!0);l.rotateX(Math.PI/2);let c=new Kt(l,new _e({color:1842464,side:je}));a.add(c);let h=new Kt(new Le(.03,.022,.05),new _e({color:1842464}));h.position.y=-.028,a.add(h);let u=new Kt(new sr(.022,16),new ii({color:8368383,transparent:!0,opacity:.08,depthWrite:!1}));u.position.z=-.02,a.add(u);let d=new Kt(new sr(.0016,10),new ii({color:16722464,depthTest:!1}));d.position.z=-.024,d.renderOrder=5,a.add(d);let f=3814702,g=5595199;return e([{geo:zi(qe(.09,-.16,.36),qe(.02,-.11,.1),.04),color:g},{geo:new ni(.036,8,6).scale(1,.9,1.3).translate(.005,-.095,.07),color:f},{geo:zi(qe(-.13,-.2,.05),qe(-.02,-.05,-.3),.042),color:g},{geo:new ni(.038,8,6).scale(1.1,.9,1.4).translate(-.012,-.04,-.33),color:f}]),r.userData.muzzle=new Oe,r.userData.muzzle.position.set(0,.004,-.7),r.add(r.userData.muzzle),r.userData.mag=o,r.userData.sight=a,r.userData.sightY=.075,r}function hr(r,t,e,i,n){let s=[],o=new Le(r,e,t);o.translate(0,e/2,0),s.push({geo:o,color:i});let a=new Le(r+.4,.25,t+.4);a.translate(0,e+.12,0),s.push({geo:a,color:n});let l=(f,g,x,m)=>{let p=new Le(x,.5,m);p.translate(f,e+.5,g),s.push({geo:p,color:i})};l(0,t/2,r,.2),l(0,-t/2,r,.2),l(r/2,0,.2,t),l(-r/2,0,.2,t);let c=2764339,h=Math.max(1,Math.round(e/3));for(let f=0;f<h;f++){let g=1.6+f*3;for(let x=-r/2+1.5;x<r/2-1;x+=2.6)for(let m of[1,-1]){let p=new Le(1,1.1,.06);p.translate(x,g,m*(t/2+.01)),s.push({geo:p,color:c})}for(let x=-t/2+1.5;x<t/2-1;x+=2.6)for(let m of[1,-1]){let p=new Le(.06,1.1,1);p.translate(m*(r/2+.01),g,x),s.push({geo:p,color:c})}}let u=new Le(1.2,2.1,.08);u.translate(0,1.05,t/2+.02),s.push({geo:u,color:3877406});let d=new Kt(bn(s),new _e({vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var Ze=(r,t,e)=>r<t?t:r>e?e:r,jt=(r,t)=>r+Math.random()*(t-r),Mc=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,Qt=(r=0,t=0,e=0)=>new I(r,t,e),Qi=Qt(),Bo=Qt(),ji=Qt(),ge=r=>r&&!r.dead&&!r.downed;function Ho(r,t,e){let i=t-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return r+Ze(i,-e,e)}var te=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),Mu=r=>!r.taken||!ge(r.taken),bc=r=>{let t=r.pos.clone();return t.up=r.mode.world.upper(r.pos),t},ur=r=>r.order&&r.order.type==="revive",wn=4,Vo=class{constructor(t){this.M=t;let e=t.world,i=this.n=Math.floor(e.size/wn),n=this.cost=new Float32Array(i*i).fill(2.6);this.half=e.half,this.rep=new Int32Array(i*i).fill(-2),this.grid=new Map,this.g=new Float32Array(i*i),this.from=new Int32Array(i*i),this.seen=new Uint32Array(i*i),this.run=0,this.see=new Uint8Array(i*i),this.seeRun=new Uint32Array(i*i),this.budget=0;for(let o of t.coverPts){let a=Math.floor(o.p.x/8)+","+Math.floor(o.p.z/8);(this.grid.get(a)||this.grid.set(a,[]).get(a)).push(o);let l=Math.floor((o.p.x+this.half)/wn),c=Math.floor((o.p.z+this.half)/wn);for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++){let d=l+u,f=c+h;if(d<0||f<0||d>=i||f>=i)continue;let g=1+.42*Math.max(Math.abs(u),Math.abs(h));g<n[f*i+d]&&(n[f*i+d]=g)}}let s=t.map.veg;if(s)for(let o=0;o<i;o++)for(let a=0;a<i;a++)s.g[Math.min(s.n-1,Math.floor(o*wn/s.c))*s.n+Math.min(s.n-1,Math.floor(a*wn/s.c))]&&(n[o*i+a]=Math.min(n[o*i+a],1.1))}idx(t){let e=this.n,i=n=>Ze(Math.floor((n+this.half)/wn),0,e-1);return i(t.z)*e+i(t.x)}spot(t){if(this.rep[t]!==-2)return this.rep[t];let e=this.M.world,i=this.n,n=(t%i+.5)*wn-this.half,s=((t/i|0)+.5)*wn-this.half,o=-1,a=1e9;for(let l=-2;l<2;l++)for(let c=-2;c<2;c++){let h=e.cellAt(n+c+.5,s+l+.5),u=c*c+l*l;!e.nav[h]&&u<a&&(a=u,o=h)}return this.rep[t]=o}at(t){let e=this.M.world;return Qt(t%e.N+.5-e.half,0,(t/e.N|0)+.5-e.half)}coversNear(t,e){let i=[],n=Math.floor((t.x-e)/8),s=Math.floor((t.x+e)/8),o=Math.floor((t.z-e)/8),a=Math.floor((t.z+e)/8);for(let l=o;l<=a;l++)for(let c=n;c<=s;c++)for(let h of this.grid.get(c+","+l)||[])te(h.p,t)<e&&i.push(h);return i}route(t,e,i=[]){let n=this.n,s=this.M.world,o=++this.run,{g:a,from:l,seen:c,cost:h}=this,u=this.idx(t),d=this.idx(e),f=d%n,g=d/n|0,x=[],m=Qt(),p=y=>Math.hypot(y%n-f,(y/n|0)-g)*1.25,M=(y,A)=>{let B=x.length;for(x.push([A,y]);B;){let k=B-1>>1;if(x[k][0]<=A)break;x[B]=x[k],B=k}x[B]=[A,y]},_=()=>{let y=x[0],A=x.pop(),B=x.length;if(B){let k=0;for(;;){let G=2*k+1;if(G>=B||(G+1<B&&x[G+1][0]<x[G][0]&&G++,x[G][0]>=A[0]))break;x[k]=x[G],k=G}x[k]=A}return y[1]},v=y=>{if(!i.length)return 0;if(this.seeRun[y]===o)return this.see[y];this.seeRun[y]=o;let A=this.spot(y),B=0;if(A>=0){let k=this.at(A);m.set(k.x,s.height(k.x,k.z)+1.1,k.z);for(let G of i)if(this.M.los(G,m)){B=1;break}}return this.see[y]=B};a[u]=0,l[u]=-1,c[u]=o,M(u,p(u));let T=u,E=p(u),R=0;for(;x.length&&R++<1500;){let y=_();if(y===d){T=y;break}let A=p(y);A<E&&(E=A,T=y);let B=y%n,k=y/n|0,G=this.spot(y),et=G>=0?this.at(G):t;for(let Z=-1;Z<=1;Z++)for(let Q=-1;Q<=1;Q++){if(!Q&&!Z)continue;let j=B+Q,Mt=k+Z;if(j<1||Mt<1||j>=n-1||Mt>=n-1)continue;let bt=Mt*n+j,Dt=this.spot(bt);if(Dt<0)continue;let Yt=a[y]+(Q&&Z?1.414:1)*(h[bt]+v(bt)*3);if(c[bt]===o&&a[bt]<=Yt+.01)continue;let ie=this.at(Dt);s.clear(et.x,et.z,ie.x,ie.z)&&(c[bt]=o,a[bt]=Yt,l[bt]=y,M(bt,Yt+p(bt)))}}let P=[];for(let y=T;y>=0;y=l[y]){let A=this.spot(y);A>=0&&P.push(this.at(A))}P.reverse(),T===d&&P.push(Qt(e.x,0,e.z)),P.length||P.push(Qt(t.x,0,t.z)),P.length<2&&P.push(Qt(e.x,0,e.z));let w=0;P[0].d=0;for(let y=1;y<P.length;y++)w+=te(P[y],P[y-1]),P[y].d=w;return P.len=w,P}peek(t,e){let i=this.M.world,n=t.p.y;if(this.M.los(Qi.set(t.p.x,n+1.5,t.p.z),e))return{up:!0};let s=e.x-t.p.x,o=e.z-t.p.z,a=Math.hypot(s,o)||1,l=Math.random()<.5?1:-1;for(let c of[l,-l])for(let h of[.9,1.5,2.1]){let u=t.p.x-o/a*c*h,d=t.p.z+s/a*c*h;if(i.nav[i.cellAt(u,d)]||!i.clear(t.p.x,t.p.z,u,d))break;if(this.M.los(Qi.set(u,n+1.35,d),e))return{x:u,z:d}}return null}pick(t,e,i,n,s=1e9,o=9){let a=[],l=this.M,c=t.squad,h=c&&!c.auto&&c.order==="follow"?{h:l.world.houseAt(l.player.pos)}:null;for(let g of this.coversNear(e,i)){if(!Mu(g)&&g.taken!==t)continue;let x=0;for(let m of n)te(g.p,m.eye)<o&&(x=1e3);g.p.up&&h&&g.p.up!==h.h||x||n[0]&&te(g.p,n[0].eye)>s||a.push([t.gap(g.p)+te(g.p,e)*.5,g])}a.sort((g,x)=>g[0]-x[0]);let u=null,d=1e9,f=0;for(let[g,x]of a.slice(0,14)){let m=g,p=null;ji.set(x.p.x,x.p.y+.8,x.p.z);let M=!1;for(let _=0;_<n.length;_++)if(l.los(n[_].eye,ji)){if(!_){M=!0;break}m+=9}if(!M&&(n[0]&&(p=this.peek(x,n[0].eye),p||(m+=22)),m<d&&(d=m,u={c:x,pk:p}),p&&++f>=3))break}return u}},dr=class{constructor(t,e,i,n=e===1){this.mode=t,this.team=e,this.name=i,this.auto=n,this.members=[],this.contacts=new Map,this.order=n?"assault":"follow",this.anchor=Qt(),this.thinkT=Math.random()*.5,this.threat=null,this.replanT=0,this.support=n&&Math.random()<.25,this.obj=null,this.objT=0,this.path=null,this.prog=0,this.turn="A",this.turnT=0,this.manT=jt(2,4),this.backT=0,this.alarm=0,this.start=0,this.house=null,this.garT=0,this.breach=null,this.mor=1,this.nAlive=0,this.rout=0,this.routed=!1,this.hunt=!1,this.huntT=0,this.smokeT=jt(5,15),this.smokes=2,this.helpT=jt(6,12),this.helper=null,this.fixT=0}add(t){t.squad=this,t.ft=this.members.length%2===0?"A":"B",this.members.push(t),this.start=Math.max(this.start,this.members.length)}alive(){return this.members.filter(ge)}centroid(t){let e=this.alive();if(t.set(0,0,0),!e.length)return t;for(let i of e)t.add(i.pos);return t.divideScalar(e.length)}report(t,e){let i=this.mode.time,n=this.contacts.get(t);n||(n={unit:t,pos:t.pos.clone(),t:i,first:i,eye:Qt()},this.contacts.set(t,n),this.auto||this.mode.callContact(e,t)),n.pos.copy(t.pos),t.eye(n.eye||(n.eye=Qt())),n.t=n.los=i,this.alarm=i}give(t,e,i=!1){t.cover&&t.cover!==e.c&&(t.cover.taken=null),t.cover=e.c,e.c.taken=t,t.order={type:"cover",point:e.c.p,cover:e.c,pk:e.pk,dash:i},t.hide=jt(.2,.9),t.show=0}think(t){let e=this.mode,i=e.tac,n=e.time,s=this.alive();for(let[u,d]of this.contacts)d.eye||(d.eye=Qt(d.pos.x,d.pos.y+1.4,d.pos.z)),(!ge(u)||n-d.t>35)&&this.contacts.delete(u);if(!s.length)return;let o=this.centroid(Qt()),a=[...this.contacts.values()].map(u=>[te(u.pos,o)+(n-u.t)*5,u]).sort((u,d)=>u[0]-d[0]).map(u=>u[1]);this.threat=a[0]||null,this.smokeT-=t,this.medics(s),this.morale(t,s,a),this.breach&&this.clearHouse(t,a);let l=s.filter(u=>!ur(u)&&!(this.breach&&this.breach.team.includes(u)));if(!l.length)return;if(this.rout>0){this.runAway(t,l,a,o);return}let c=l.reduce((u,d)=>u+d.supp,0)/l.length>.3,h=a.filter(u=>n-(u.los||-99)<13||n-u.t<13&&(c||te(u.pos,o)<55));h.length?this.fight(t,l,h.slice(0,3),o):this.travel(t,l,o)}morale(t,e,i){let n=this.mode,s=e.length;s<this.nAlive&&(this.mor-=.85*(this.nAlive-s)/Math.max(3,this.start)),this.nAlive=s;let o=e.reduce((a,l)=>a+l.supp,0)/s;this.mor=Ze(this.mor+t*(n.time-this.alarm>12?.015:.003)-(o>.4?t*.02:0),0,1),this.auto&&!this.routed&&!this.rout&&this.mor<.45&&i.length&&n.foesOf(this.team===0?1:0).length>4&&(this.rout=jt(22,32),this.routed=!0,this.house=this.breach=this.path=null,this.away=null,this.fixT=0,this.team===1&&n.friends.alive()[0]&&te(e[0].pos,n.player.pos)<150&&n.callout(n.friends.alive()[0],"They're pulling back!"))}runAway(t,e,i,n){let s=this.mode,o=s.tac;if(this.rout-=t,!this.away){let a=i[0]?i[0].pos:s.c,l=te(n,a)||1;this.away=s.world.place(Qt(n.x+(n.x-a.x)/l*50,0,n.z+(n.z-a.z)/l*50));for(let c of e){let h=o.pick(c,this.away,22,i.slice(0,2));h?this.give(c,h,!0):c.order={type:"march",point:this.ring(this.away,e.indexOf(c),5),hurry:!0}}}for(let a of e)if(!a.order){let l=o.pick(a,this.away,22,this.guess(40));l?this.give(a,l,!0):a.order={type:"kneel",point:this.ring(this.away,e.indexOf(a),5)}}this.rout<=0&&(this.rout=0,this.mor=Math.max(this.mor,.65),this.obj=null,this.objT=0)}screen(t,e,i,n){let s=this.mode;if(this.smokeT>0||this.smokes<=0||s.smokes.length+s.nades.filter(h=>h.smoke).length>=4)return!1;let o=te(e,i)||1,a=Qt(e.x+(i.x-e.x)/o*n,0,e.z+(i.z-e.z)/o*n);if(s.world.houseAt(a,1))return!1;let l=null,c=30;for(let h of t){let u=te(h.pos,a);u<c&&u>4&&!s.world.houseAt(h.pos)&&h.supp<.8&&(c=u,l=h)}return l?(s.throwSmoke(l,a),this.smokes--,this.smokeT=jt(28,40),this.team===0&&s.callout(l,"Popping smoke!"),!0):!1}hear(t,e){let i=this.mode.time,n=this.contacts.get(t);if(n&&i-n.t<2)return;let s=e*.18,o=Qt(t.pos.x+jt(-s,s),t.pos.y,t.pos.z+jt(-s,s));n?(n.pos.copy(o),n.eye.set(o.x,o.y+1.4,o.z),n.t=i):this.contacts.set(t,{unit:t,pos:o,t:i,first:i,eye:Qt(o.x,o.y+1.4,o.z)}),this.alarm=Math.max(this.alarm,i-10)}askHelp(t,e,i){let n=this.mode,s=null,o=170;for(let u of n.squads){if(u===this||u.team!==this.team||!u.auto||u.rout>0||u.breach||u.flankT>n.time||u.alive().length<2||n.time-(u.lastFight||-99)<8)continue;let d=te(u.centroid(Bo),t.pos);d<o&&(o=d,s=u)}if(!s)return;let a=s.centroid(Qt()),l=(t.pos.x-e.x)/i,c=(t.pos.z-e.z)/i,h=(a.x-t.pos.x)*-c+(a.z-t.pos.z)*l>0?1:-1;s.obj=n.world.place(Qt(t.pos.x-c*h*45+l*6,0,t.pos.z+l*h*45+c*6)),s.path=null,s.held=!1,s.house=null,s.objT=60,s.flankT=n.time+60,s.strike=t.pos.clone(),this.helper=s,this.fixT=n.time+32,this.team===0&&n.friends.alive()[0]&&n.callout(n.friends.alive()[0],`${s.name} is going round their ${h>0?"left":"right"}!`)}medics(t){let e=this.mode,i=this.members.filter(n=>n.downed&&!n.dead);!this.auto&&e.player.downed&&!e.player.dead&&i.push(e.player);for(let n of i){if(n.medic&&ge(n.medic)&&ur(n.medic))continue;let s=null,o=70;for(let a of t){if(ur(a))continue;let l=a.gap(n.pos)+a.supp*25;l<o&&(o=l,s=a)}s&&(this.threat&&!e.world.houseAt(n.pos)&&e.los(this.threat.eye,ji.set(n.pos.x,n.pos.y+.7,n.pos.z))&&this.screen(t,n.pos,this.threat.eye,Math.min(6,te(n.pos,this.threat.eye)*.4)),n.medic=s,s.order={type:"revive",target:n},this.team===0&&e.callout(s,n===e.player?"Hang on, I'm coming to you!":`Man down! I've got ${n.name}.`))}}window(t,e,i){let n=this.mode,s=i[0].eye,o=s.x-e.mid.x,a=s.z-e.mid.z,l=Math.hypot(o,a)||1,c=null,h=1e9,u=this.alive().filter(f=>f.cover&&f.cover.p.up===e).length,d=this.alive().filter(f=>f.cover&&f.cover.house===e&&!f.cover.p.up).length;for(let f of e.win){if(!Mu(f)&&f.taken!==t)continue;let g=(f.nx*o+f.nz*a)/l,x=-9*g+t.gap(f.p)*.25+(f===t.cover?-3:0)+(f.p.up?u-d-1:d-u)*2,m=null;x>=h||(g>0&&(n.los(Qi.set(f.p.x,f.p.y+1.5,f.p.z),s)?m={up:!0}:x+=5),x<h&&(h=x,c={c:f,pk:m}))}return c}garrison(t,e){let i=this.house;for(let n of t){let s=n.order,o=s&&s.type==="cover"&&s.cover;if(n.chk=(n.chk||0)-.5,o&&o.house===i&&(s.pk||n.chk>0)){n.chk<=0&&(n.chk=jt(2,3.5),this.mode.los(Qi.set(o.p.x,o.p.y+1.5,o.p.z),e[0].eye)||(s.pk=null));continue}n.chk=jt(3,5);let a=this.window(n,i,e);if(a){if(a.c===n.cover&&o){s.pk=a.pk;continue}this.give(n,a,this.mode.time-this.alarm<20)}else(!s||s.type!=="kneel")&&(n.order={type:"kneel",point:this.mode.world.place(Qt(i.mid.x,0,i.mid.z))})}}startBreach(t,e,i){let n=this.mode,s=e.slice().sort((h,u)=>te(h.pos,t.mid)-te(u.pos,t.mid)),o=s.slice(0,e.length>4?3:2),a=null,l=1e9;for(let h of t.doors){let u=te(o[0].pos,h.at);ji.set(h.side[0].x,t.y+1,h.side[0].z);for(let d of i)n.los(d.eye,ji)&&(u+=12);u<l&&(l=u,a=h)}this.breach={H:t,door:a,team:o,ph:0,t:0,fl:0};let c=o.map((h,u)=>({type:"stack",point:Qt(a.side[u].x,0,a.side[u].z),dash:!0}));o.forEach((h,u)=>{h.cover&&(h.cover.taken=null,h.cover=null),h.order=c[u]}),this.team===0&&n.callout(o[0],"They're in that house. Stack up on the door!")}clearHouse(t,e){let i=this.breach,n=this.mode,s=i.H;i.t+=t,i.team=i.team.filter(d=>ge(d)&&d.squad===this&&!ur(d));let o=i.team,a=()=>{for(let d of o)d.order=null;this.breach=null,this.manT=jt(2,4)};if(!o.length){a();return}let l=n.units.concat([n.player]).some(d=>ge(d)&&d.team===this.team&&n.world.houseAt(d.pos)===s),c=d=>{i.ph=d,i.t=0},h=(d,f,g)=>{let m=Qt(d.x,s.y+1.35,d.z),p=Qt((f.x-d.x)/.75,(g?3.4:-.6)/.75+9.8*.75/2,(f.z-d.z)/.75);n.throwNade(m,p,o[0],p,g?1.7:2),this.team===0&&n.callout(o[0],"Frag in!")},u=d=>o.forEach((f,g)=>{let x=s.rooms[d];f.sw=g,f.swN=0,f.order={type:"clear",point:x[g%x.length]},f.chk=5});if(i.ph===0){let d=o.filter(f=>f.gap(f.order.point)<1).length;d===o.length||d&&i.t>7?(l||h(i.door.at,s.mid),c(l?2:1),l&&u(0)):i.t>13&&a()}else if(i.ph===1)i.t>2.4&&(c(2),u(0),this.team===0&&n.callout(o[o.length-1],"Go, go, go!"));else if(i.ph===2){let d=!0,f=s.rooms[i.fl],g=Math.min(3,Math.ceil(f.length/o.length)+1);for(let x of o)(!x.order||x.order.type!=="clear")&&(x.order={type:"clear",point:f[(x.sw+x.swN)%f.length]}),x.chk-=t,!(x.seen>0&&x.target&&ge(x.target)&&n.world.houseAt(x.target.pos)===s)&&(x.gap(x.order.point)<1||x.chk<=0)&&x.swN<g&&(x.swN++,x.chk=5,x.swN<g&&(x.order={type:"clear",point:f[(x.sw+x.swN)%f.length]})),x.swN<g&&(d=!1);if(d||i.t>22)if(i.fl===0&&s.fl>1)i.fl=1,c(3),o.forEach((x,m)=>{x.order={type:"stack",point:Qt(s.foot[0].x,0,s.foot[0].z)}});else{for(let[x,m]of this.contacts)n.world.houseAt(m.pos)===s&&n.time-m.t>3&&this.contacts.delete(x);this.house=s,this.garT=jt(25,50),this.team===0&&n.callout(o[0],[...this.contacts.values()].some(x=>n.world.houseAt(x.pos)===s)?"Still hostiles in here!":"House clear!"),a()}}else if(i.ph===3){let d=e.some(x=>n.world.upper(x.pos)===s),f=s.foot[1];(o.some(x=>x.gap(s.foot[0])<1.3)||i.t>6)&&(d&&!n.units.concat([n.player]).some(x=>ge(x)&&x.team===this.team&&n.world.upper(x.pos)===s)?(h(f,{x:s.exit.x+(s.exit.x-f.x)*.25,z:s.exit.z+(s.exit.z-f.z)*.25},!0),c(4)):(c(2),u(1)))}else i.t>2.1&&(c(2),u(1))}travel(t,e,i){let n=this.mode,s=n.tac,o=n.time,a=o-this.alarm<25;if(!this.auto&&this.order==="follow")return this.escort(e,a);if(this.objT-=t,this.auto?this.threat&&!this.support&&(!this.obj||te(this.obj,this.threat.pos)>30)&&o-this.threat.t<25?(this.obj=this.mode.world.place(this.threat.pos.clone()),this.path=null,this.held=!1,this.objT=40,this.house=null,this.hunt=!0,this.huntT=0):(!this.obj||this.objT<=0)&&this.choose(i):(!this.obj||te(this.obj,this.anchor)>2)&&(this.obj=this.anchor.clone(),this.path=null),te(i,this.obj)<14||this.path&&this.prog>=this.path.len-1&&te(i,this.obj)<24){if(this.house){this.garrison(e,this.guess(40)),this.auto&&!this.held&&(this.held=!0,this.objT=this.support?jt(60,90):jt(30,50));return}if(this.strike){this.obj=n.world.place(this.strike),this.strike=null,this.path=null,this.hunt=!0,this.huntT=0,this.objT=40;return}if(this.auto&&this.hunt){if(this.huntT+=t,this.huntT<18){let d=n.world.houses.find(f=>te(f.mid,this.obj)<16);e.forEach((f,g)=>{if(f.order&&f.order.type==="clear"&&f.gap(f.order.point)>1.2&&f.order.till>o)return;let x;if(d&&g%2===0){let m=d.rooms[Math.floor(Math.random()*d.rooms.length)],p=m[Math.floor(Math.random()*m.length)];x=Qt(p.x,0,p.z),x.up=p.up}else{let m=Math.random()*6.283,p=jt(6,22);x=n.world.place(Qt(this.obj.x+Math.cos(m)*p,0,this.obj.z+Math.sin(m)*p))}f.cover&&(f.cover.taken=null,f.cover=null),f.order={type:"clear",point:x,till:o+9}});return}this.hunt=!1,this.objT=Math.min(this.objT,6);for(let d of e)d.order=null}for(let d of e)if(!d.order||d.order.type!=="cover"&&d.order.type!=="kneel"||te(d.order.point,this.obj)>24){let f=s.pick(d,this.obj,18,this.guess(12));f?this.give(d,f):d.order={type:"kneel",point:this.ring(this.obj,e.indexOf(d),5)}}this.auto&&!this.held&&(this.held=!0,this.objT=this.support?jt(40,70):jt(8,16));return}if(!this.path){if(s.budget<=0)return;s.budget--,this.path=s.route(i,this.obj),this.prog=3,this.held=!1}let l=this.path,c=Math.max(...e.map(d=>d.order&&d.order.point?d.gap(d.order.point):0));if(!a){c<13&&(this.prog=Math.min(l.len,this.prog+3.7*t)),e.forEach((d,f)=>{d.order={type:"march",point:this.along(l,this.prog-f*5.5,(f%2?1:-1)*2.2)}});return}this.turnT+=t;let h=e.filter(d=>d.ft===this.turn),u=h.every(d=>d.order&&d.order.point&&d.gap(d.order.point)<1.3);if(!h.length||u&&this.turnT>1.2||this.turnT>8){this.turn=this.turn==="A"?"B":"A",this.turnT=0;let d=e.filter(g=>g.ft===this.turn);this.prog=Math.min(l.len,this.prog+(d.length===e.length?10:12));let f=this.along(l,this.prog,0);d.forEach((g,x)=>{let m=s.pick(g,f,9,this.guess(30));m?this.give(g,m,!0):g.order={type:"kneel",point:this.along(l,this.prog-x*4,x%2?2.5:-2.5),dash:!0}})}for(let d of e)if(!d.order||d.order.type==="march"){let f=s.pick(d,d.pos,9,this.guess(30));f?this.give(d,f):d.order={type:"kneel",point:bc(d)}}}choose(t){let e=this.mode,i=e.tac,n=e.c;this.path=null,this.held=!1,this.objT=jt(55,85);let s,o=e.foesOf(this.team),a=this.team===1&&(e.enemyLeft<=3||e.time-(e.waveStart||0)>150);if(a&&ge(e.player))s=e.player.pos,this.objT=25,this.support=!1;else if(!this.visited)s=Qt(n.x+jt(-38,38),0,n.z+jt(-38,38)+(this.team===1?-12:12)),this.visited=!0;else{let l=o.length?o[Math.floor(Math.random()*o.length)].pos:n,c=te(l,t)||1,h=this.support?Ze((c-65)/c,0,1):Ze((c-25)/c,.2,1);s=Qt(t.x+(l.x-t.x)*h+jt(-22,22),0,t.z+(l.z-t.z)*h+jt(-22,22))}if(this.obj=e.world.place(Qt(s.x,0,s.z)),this.house=null,!(a&&!this.support&&e.enemyLeft<=3)&&Math.random()<(this.support?.9:.5)){let l=null,c=this.support?60:45;for(let h of e.world.houses){let u=te(h.mid,this.obj)-(h.fl>1?8:0);u<c&&h.win.length>3&&!e.squads.some(d=>d!==this&&d.team===this.team&&d.house===h)&&(c=u,l=h)}l&&(this.house=l,this.garT=this.support?jt(60,100):jt(30,55),this.obj=e.world.place(Qt(l.mid.x,0,l.mid.z)))}}escort(t,e){let i=this.mode,n=i.tac,s=i.player,o=Math.hypot(s.vel.x,s.vel.z)>1.5;this.calm=o?0:(this.calm||0)+.5,this.anchor.copy(s.pos),this.path=this.obj=null;let a=[[-4,4],[4,5],[-7,9],[7,10],[0,12],[-3,15]],l=Math.sin(s.yaw),c=Math.cos(s.yaw);t.forEach((h,u)=>{let d=a[u%6],f=Qt(s.pos.x+d[0]*c+d[1]*l,0,s.pos.z-d[0]*l+d[1]*c),g=te(h.pos,s.pos);if(this.calm<1.5||g>26){h.order={type:"march",point:i.world.place(f),hurry:g>16};return}if(h.order&&(h.order.type==="cover"||h.order.type==="kneel")&&te(h.order.point,s.pos)<20)return;let x=n.pick(h,f,9,this.guess(40));x&&te(x.c.p,s.pos)>1.5?this.give(h,x):h.order={type:"kneel",point:i.world.place(f)}})}ring(t,e,i){let n=e*2.4;return this.mode.world.place(Qt(t.x+Math.cos(n)*i,0,t.z+Math.sin(n)*i))}along(t,e,i){e=Ze(e,0,t.len);let n=1;for(;n<t.length-1&&t[n].d<e;)n++;let s=t[n-1],o=t[n],a=o.d-s.d||1,l=Ze((e-s.d)/a,0,1),c=(o.x-s.x)/a,h=(o.z-s.z)/a,u=this.mode.world,d=s.x+(o.x-s.x)*l,f=s.z+(o.z-s.z)*l,g=Qt(d-h*i,0,f+c*i);return u.nav[u.cellAt(g.x,g.z)]||!u.clear(d,f,g.x,g.z)?Qt(d,0,f):g}guess(t){let e=this.threat;if(e)return[e];let i=this.mode,n=this.centroid(Bo),s=i.c,o=Math.hypot(s.x-n.x,s.z-n.z),a=this.team===0?-1:1,l=o>30?(s.x-n.x)/o:0,c=o>30?(s.z-n.z)/o:a,h=n.x+l*(t+30),u=n.z+c*(t+30);return[{eye:Qt(h,i.terrain.height(h,u)+1.5,u)}]}fight(t,e,i,n){let s=this.mode,o=s.tac,a=i[0],l=te(n,a.pos),c=s.player,h=this.auto?null:this.order==="follow"?c.pos:this.anchor;this.path=null,this.alarm=s.time,this.objT=Math.min(this.objT,20),this.lastFight=s.time,this.strike=null,this.auto&&!this.support&&(this.obj=a.pos.clone(),this.hunt=!0,this.huntT=0,this.objT=50);let u=y=>y.order&&y.order.type==="cover",d=s.world,f=d.houseAt(a.pos);if(f&&!this.breach&&f.doors.length&&(this.brT=(this.brT||0)-t)<=0&&e.length>1&&te(n,f.mid)<45&&(this.auto?!this.support&&!(this.house&&d.houseAt(n)===this.house):this.order==="move"&&this.house===f)&&e.reduce((y,A)=>y+A.supp,0)/e.length<.7&&(this.brT=jt(18,28),this.startBreach(f,e,i),e=e.filter(y=>!this.breach.team.includes(y)),!e.length))return;if(this.auto&&!this.house&&!this.breach&&!f&&(this.hsT=(this.hsT||0)-t)<=0&&(this.hsT=25,Math.random()<(this.support?.9:.45))){let y=null,A=26;for(let B of d.houses){let k=te(B.mid,n);k<A&&B.win.length>3&&te(B.mid,a.pos)>22&&!s.squads.some(G=>G.house===B)&&(A=k,y=B)}y&&(this.house=y,this.garT=this.support?jt(50,80):jt(20,40))}if(this.house&&!this.breach&&f!==this.house&&te(n,this.house.mid)<30){if(this.garT-=t,!this.auto||this.garT>0){this.garrison(e,i);for(let y of e)y.coverFire=!1;return}this.house=null,this.manT=0}for(let y of e){y.chk=(y.chk||0)-t;let A=y.order,B=h?this.order==="follow"?24:18:0,k=!u(y);if(!k&&y.chk<=0&&(y.chk=jt(1.6,2.6),ji.set(A.cover.p.x,A.cover.p.y+.8,A.cover.p.z),s.los(a.eye,ji)?k=!0:!A.pk&&y.gap(A.point)<1.5?(A.pk=o.peek(A.cover,a.eye),!A.pk&&!this.support&&(k=!0,y.nudge=!0)):A.pk&&!A.pk.up&&!s.los(ji.set(A.pk.x,A.cover.p.y+1.35,A.pk.z),a.eye)&&(A.pk=o.peek(A.cover,a.eye)),B&&te(A.point,h)>B+5&&(k=!0)),!k||y.order&&y.order.type==="prone"&&y.chk>0)continue;let G=B&&te(y.pos,h)>B?h:y.pos,et=te(y.pos,a.pos);y.nudge&&!B&&et>25&&(G=Qt(y.pos.x+(a.pos.x-y.pos.x)/et*11,0,y.pos.z+(a.pos.z-y.pos.z)/et*11)),y.nudge=!1;let Z=o.pick(y,G,B&&G===h?14:17,i);Z?this.give(y,Z,!0):y.order={type:"prone",point:B&&G===h?this.ring(h,e.indexOf(y),6):bc(y)},y.chk=jt(1.6,2.6)}this.backT-=t;let g=e.length;if(this.auto&&!this.routed&&this.mor<.6&&g<=this.start/2&&i.length>=g+1&&this.backT<=0&&s.enemyLeft>3){this.backT=60,this.house=null;let y=22/(l||1),A=s.world.place(Qt(n.x-(a.pos.x-n.x)*y,0,n.z-(a.pos.z-n.z)*y)),B=!1;for(let k of e){let G=o.pick(k,A,13,i);G&&(this.give(k,G,!0),B=!0)}if(B){this.manT=jt(12,18),this.team===0&&s.callout(e[0],"Falling back!");return}}let x=e.filter(y=>y.order.dash&&y.gap(y.order.point)>1.5);for(let y of e)y.coverFire=x.length>0&&!x.includes(y);this.manT-=t,this.auto&&(this.helpT-=t)<=0&&l<130&&l>25&&(this.helpT=jt(35,50),this.askHelp(a,n,l));let m=this.fixT>s.time&&this.helper&&this.helper.alive().length>1&&this.helper.strike;if(m)for(let y of e)y.coverFire=!0;let p=s.time-(s.lastHit||0)>16,M=m?!1:this.auto?!this.support||p||l>80||s.enemyLeft<=3:this.order==="move"&&te(n,this.anchor)>9;if(this.manT>0||!M||x.length||o.budget<=0)return;if(e.reduce((y,A)=>y+A.supp,0)/g>(p?.8:.6)){this.manT=1;return}let v=e.filter(y=>y.ft===this.turn),T=v.length?v:e,E=Qt();for(let y of T)E.add(y.pos);E.divideScalar(T.length),o.budget--;let R=a.pos;if(!this.auto)R=this.anchor;else if(this.turn==="B"&&l>30&&g>=3&&!f){this.side||(this.side=Math.random()<.5?1:-1,this.team===0&&s.callout(T[0],`Going ${this.side>0?"right":"left"}, cover me!`));let y=(a.pos.x-n.x)/l,A=(a.pos.z-n.z)/l,B=Ze(l*.6,22,45);R=s.world.place(Qt(a.pos.x-A*this.side*B-y*8,0,a.pos.z+y*this.side*B-A*8)),te(E,R)<12&&(R=a.pos)}let P=o.route(E,R,i.map(y=>y.eye)),w=0;for(let y of p||f?[24,16,11]:[17,11,24]){let A=this.along(P,Math.min(P.len,y),0);for(let B of T){if(B.order.dash&&B.gap(B.order.point)>1.5)continue;let k=o.pick(B,A,9,i,1e9,7);k&&k.c!==B.cover&&te(k.c.p,R)<te(B.pos,R)-3&&(this.give(B,k,!0),w++)}if(w)break}if(!w&&l>28&&s.time-(a.los||-99)<5&&this.screen(e,E,a.eye,Math.min(20,l*.45))){this.manT=3.6;return}!w&&(l>24||!this.auto)&&T.forEach((y,A)=>{y.supp>.7||(y.cover&&(y.cover.taken=null,y.cover=null),y.order={type:"prone",point:this.along(P,Math.min(P.len,jt(10,14)),(A-(T.length-1)/2)*3.5),dash:!0},y.chk=jt(4,6.5),w++)}),this.turn=this.turn==="A"?"B":"A",this.manT=w?p||f?jt(1.2,2.5):jt(2.2,4.2):1.5,w&&this.team===0&&Math.random()<.6&&s.callout(T[0],Math.random()<.5?"Moving, cover me!":"Moving up!")}};function Go(r,t,e){if(t.dead){t.deadT+=e,Oo(t.mesh,0,0,0,0,t.deadT*2.5);return}if(t.downed){cx(r,t,e);return}t.supp=Math.max(0,t.supp-e*.3);let i=t.squad,n=r.time,s=r.world;rx(r,t,e),i&&(i.thinkT-=e/Math.max(1,i.alive().length))<=0&&(i.thinkT=.5,i.think(.5));let o=t.order||(t.order={type:"kneel",point:bc(t)}),a=i&&i.threat,l=a&&n-a.t<12,c=o.point||null,h=0,u=.55,d=0,f=!1,g=c?t.gap(c):0;if(o.type==="revive"){let T=o.target;if(!T.downed||T.dead)return t.order=null,t.reviving&&(t.reviving=null),_u(r,t,e,0);t.gap(T.pos)>1.1?(c=T.pos,h=5.4,u=1):(c=null,d=1,t.reviving=T,T.beingRevived=!0,T.reviveT=(T.reviveT||0)+e,t.yaw=Ho(t.yaw,Math.atan2(t.pos.x-T.pos.x,t.pos.z-T.pos.z),e*5),T.reviveT>=4&&(r.revive(T,t),t.order=null,t.reviving=null))}else{t.reviving&&(t.reviving.beingRevived=!1,t.reviving=null);let T=g>u;o.type==="march"?(h=o.hurry||g>12?5.2:g>4?3.8:2.4,u=1.1):o.type==="prone"?(f=g<3,h=T?g>3?5.2:.9:0):o.type==="clear"?(h=g>9?5:3,u=.6):(h=o.dash||l?5.6:3.6,(!T||g<1.4&&o.type==="kneel")&&(h=0,d=1)),t.dirt=(t.dirt||0)-e,t.dirtCd=(t.dirtCd||0)-e,T&&g>6&&t.supp>.6&&t.dirtCd<=0&&(t.dirt=jt(1.2,2.6),t.dirtCd=6),t.dirt>0&&(f=!0,h=0)}let x=o.type!=="cover",m=null;o.type==="cover"&&(t.gap(o.point)<.7||t.leaning&&t.gap(o.point)<3)?(l&&o.pk&&t.reloadT<=0?t.show>0?(t.show-=e,x=!0,o.pk.up?d=0:(m=o.pk,d=.35),(t.supp>.75||t.show<=0)&&(t.show=0,t.hide=jt(.35,1.1)*(t.coverFire?.5:1)*(1+(1-i.mor)*1.4)+t.supp*1.5)):(t.hide-=e*(t.seen>0&&t.supp<.45?3:1),d=1,t.hide<=0&&(t.show=jt(2,3.8)*(t.coverFire?1.6:1),t.burst=0,t.burstGap=jt(0,.15)),t.mag<11&&t.reloadT<=0&&(t.reloadT=2.5)):d=o.cover.house&&t.supp<.3&&t.reloadT<=0&&!t.ducks?0:1,m?(c=m,h=3,u=.3,t.leaning=!0):t.leaning&&(c=o.point,h=3.6,u=.4,t.gap(o.point)<.5&&(t.leaning=!1))):t.leaning=!1;let M=!1;for(let T of r.nades)if(!T.smoke&&T.t<2.6&&te(T.pos,t.pos)<7.5&&Math.abs(T.pos.y-t.pos.y)<2.6&&(te(T.pos,t.pos)<1.5||r.los(Qi.copy(T.pos).setY(T.pos.y+.4),t.chest(ji)))){let E=te(T.pos,t.pos)||1;c=Bo.set(t.pos.x+(t.pos.x-T.pos.x)/E*5,0,t.pos.z+(t.pos.z-T.pos.z)/E*5),c.up=s.upper(t.pos),s.onStairs(t.pos)&&(c.up=null),M=!0,h=6,u=.3,d=0,f=!1,x=!1,t.team===0&&!t.yell&&(t.yell=!0,r.callout(t,"Grenade!"))}f&&!(o.type==="prone"||t.dirt>0)&&(f=!1);let _=!1;if(t.seen>0&&ge(t.target)&&c&&h>0&&!M&&!m&&!t.leaning&&o.type!=="revive"&&t.reloadT<=0){let T=t.pos.distanceTo(t.target.pos);T<16?(_=!0,h=o.type==="clear"?1.2:0,d=.4):i.rout>0&&T>30||(T<60&&g>3?(_=!0,h=Math.min(h,2.8)):g>4&&(t.haltCd=(t.haltCd||0)-e,t.haltCd<=0&&(t.halt=jt(1.3,2.4),t.haltCd=t.halt+jt(1.8,3)),(t.halt=(t.halt||0)-e)>0&&(_=!0,h=0,d=.5))),_&&(x=!0)}let v=0;if(t.vel.set(0,0,0),o.type==="revive"&&c&&(c.up=s.upper(c)),f&&s.onStairs(t.pos)&&(f=!1),c&&h>0){let T=c.x-t.pos.x,E=c.z-t.pos.z,R=Math.hypot(T,E);if(t.gap(c)>u){R=R||1,t.navT=(t.navT||0)-e;let P=!t.navGoal||Math.hypot(t.navGoal.x-c.x,t.navGoal.z-c.z)>1.5||t.navGoal.up!==(c.up||null);for((t.navT<=0||P&&t.navT<.9)&&s.budget>0&&(t.navT=1.2+Math.random()*.6,t.navGoal={x:c.x,z:c.z,up:c.up||null},t.route=s.walk(t.pos,c),t.route&&s.budget--);t.route&&t.route.length&&te(t.pos,t.route[0])<.45;)t.route.shift();let w=t.route&&t.route[0];w&&(T=w.x-t.pos.x,E=w.z-t.pos.z,R=Math.hypot(T,E)||1);let y=f?Math.min(h,.9):h*(t.prone>.4?.25:1),A=t.pos.x,B=t.pos.z,k=T/R,G=E/R;for(let et of i.members)if(et!==t&&ge(et)){let Z=t.pos.x-et.pos.x,Q=t.pos.z-et.pos.z,j=Math.hypot(Z,Q);j<1.5&&j>.01&&(k+=Z/j*(1.5-j)*.7,G+=Q/j*(1.5-j)*.7)}t.pos.x+=k*y*e,t.pos.z+=G*y*e,r.collide(t.pos),t.vel.set((t.pos.x-A)/e,0,(t.pos.z-B)/e),v=Math.hypot(t.vel.x,t.vel.z),v<y*.3?(t.stuckT+=e,t.stuckT>1.2&&(t.pos.x+=jt(-.4,.4),t.pos.z+=jt(-.4,.4),r.collide(t.pos),t.stuckT>2.5&&(t.stuckT=0,ur(t)||(t.order=null),t.route=null,t.navT=0))):t.stuckT=0,!m&&!_&&!(t.leaning&&l)&&(t.yaw=Ho(t.yaw,Math.atan2(-T,-E),e*8))}}else t.stuckT=0;t.crouch+=((v>2.5?Math.min(d,.3):d)-t.crouch)*Ze(e*7,0,1),t.prone+=((f?1:0)-t.prone)*Ze(e*5,0,1),lx(r,t,e,x&&(h<3.1||o.type==="prone"),v,a,l),v<.4&&!t.reviving&&!t.aiming?sx(r,t,e,i):t.aiming||(t.pitch+=(0-t.pitch)*Ze(e*4,0,1)),_u(r,t,e,v)}var vu=[0,.7,-.7,1.5,Math.PI];function sx(r,t,e,i){if(t.scanT=(t.scanT||0)-e,t.scanT<=0){t.scanT=jt(1.8,4);let n=t.order&&t.order.type==="cover"&&t.order.cover.house?t.order.cover:null,s=i.members.indexOf(t)%5,o;if(t.scanP=0,n)o=Math.atan2(-n.nx,-n.nz)+jt(-.6,.6);else{let l=i.guess(40)[0].eye;o=Math.atan2(t.pos.x-l.x,t.pos.z-l.z)+(r.time-i.alarm<12?vu[s]*.4:vu[s])+jt(-.35,.35)}let a=r.world.houses.filter(l=>{let c=te(l.mid,t.pos);return c>9&&c<90});if(t.scanP=n&&n.p.up?-.12:0,a.length&&Math.random()<.6)for(let l=0;l<4;l++){let c=a[Math.floor(Math.random()*a.length)],h=c.win[Math.floor(Math.random()*c.win.length)];if(!h)continue;let u=h.p.x-t.pos.x,d=h.p.z-t.pos.z,f=Math.hypot(u,d);if(u*h.nx+d*h.nz>0)continue;let g=Math.atan2(-u,-d);if(Math.cos(g-o)<.55)continue;let x=t.eye(Qt()),m=Qt(h.p.x,h.p.y+1.3,h.p.z);if(r.los(x,m)){o=g,t.scanP=Math.atan2(m.y-x.y,f);break}}t.scan=o}t.scan!==void 0&&(t.yaw=Ho(t.yaw,t.scan,e*1.9)),t.pitch+=((t.scanP||0)-t.pitch)*Ze(e*3,0,1)}function rx(r,t,e){if(t.thinkT-=e,t.thinkT>0)return;t.thinkT=.2+Math.random()*.12;let i=t.squad,n=t.eye(Qt()),s=-Math.sin(t.yaw),o=-Math.cos(t.yaw),a=null,l=1e9,c=1,h=!1;for(let u of r.foesOf(t.team)){let d=u.pos.x-t.pos.x,f=u.pos.z-t.pos.z,g=Math.hypot(d,f)||.1;if(g>230)continue;let x=i.contacts.has(u),m=Math.hypot(u.vel.x,u.vel.z),p=(d*s+f*o)/g;if(p>-.1||g<4||x){let M=(u.prone>.5?.4:u.crouch>.5?.62:1)*(m>3?1.15:1);if(g<195*M*(x?1.25:1)){let _=r.los(n,u.chest(Qi));if(_||r.los(n,u.eye(Qi))){i.report(u,t);let v=g-(u===t.target?14:0)-(u.target===t?12:0)-(g<25?30:0);for(let T of i.members)T!==t&&T.target===u&&T.seen>0&&ge(T)&&(v+=22);v<l&&(l=v,a=u,c=p,h=!_);continue}}}!(u.crouch>.5)&&(m>3&&g<17||m>1.8&&g<8)&&Math.random()<.35&&(i.hear(u,g),ox(t)&&!(t.seen>0)&&(t.scan=Math.atan2(-d,-f)+jt(-.15,.15),t.scanP=0,t.scanT=2))}if(a){if(t.head=h,a!==t.target||t.seen<=0){let u=t.pos.distanceTo(a.pos),d=t.target===a||r.time-i.alarm<8;t.react=(.16+(1-t.skill)*.55+Math.random()*.22)*Ze(u/70,.45,1.15)*(d?.7:1)+(c<.3?.35:0),t.target=a,t.burst=0,t.burstGap=0}t.seen=1}else t.seen=0,t.target&&!ge(t.target)&&(t.target=null)}var ox=r=>Math.hypot(r.vel.x,r.vel.z)<.5;function ax(r,t,e){let i=t.distanceTo(e);if(i<6)return r.los(t,e);let n=Bo.copy(e).sub(t).divideScalar(i);return!r.raycastStatic(t,n,Math.max(5,i-4))}function lx(r,t,e,i,n,s,o){if(t.aiming=!1,t.react>0&&(t.react-=e),t.reloadT>0){t.reloadT-=e,t.reloadT<=0&&(t.mag=30);return}if(t.reviving)return;let a=r.time,l=t.squad,c=t.target&&ge(t.target)&&t.seen>0,h=null,u=!1,d=t.eye(Qt());if(c)h=t.head?t.target.eye(Qt()):t.target.chest(Qt());else if(l){if(t.bcT=(t.bcT||0)-e,t.bcT<=0&&(t.bcT=.45,t.bc=null,i)){let M=[...l.contacts.values()].filter(v=>v.los&&a-v.los<8&&te(v.pos,t.pos)<150).sort((v,T)=>T.los-v.los),_=l.members.indexOf(t);for(let v=0;v<Math.min(3,M.length);v++){let T=M[(v+_)%Math.min(3,M.length)];if(ax(r,d,Qi.copy(T.eye))){t.bc=T;break}}}t.bc&&a-t.bc.los<8&&(h=Qt(t.bc.eye.x,t.bc.eye.y-.25,t.bc.eye.z),u=!0)}if(!h){o&&t.order&&t.order.type==="cover"&&t.order.pk&&t.show>0&&t.show<1.6&&t.bcT>.4&&(t.blk=(t.blk||0)+1),t.blk>2&&(t.blk=0,t.order.pk=null,t.chk=0,t.show=0);return}t.blk=0;let f=h.x-t.pos.x,g=h.z-t.pos.z,x=Math.hypot(f,g),m=Math.atan2(-f,-g),p=Math.atan2(h.y-d.y,x);if(n<3.2&&(t.aiming=!0,t.yaw=Ho(t.yaw,m,e*7),t.pitch+=Ze(p-t.pitch,-e*4,e*4)),!(!i||t.react>0&&!u)&&!(t.crouch>.6&&t.prone<.5&&t.order&&t.order.type==="cover")&&!(Math.cos(t.yaw-m)<.985||Math.abs(t.pitch-p)>.09)){if(t.fireT-=e,t.burst>0){if(t.fireT<=0){let M=h.sub(d).normalize();if(r.world.ray(d,M,Math.min(x-.8,7),!0)>=0){t.burst=0,t.burstGap=.4,t.bc=null;return}t.burst--,t.fireT=u?.15:.11,t.mag--;let _=c?t.target:null;t.aimT=c?Math.min(1,(t.aimT||0)+.12):0;let v=(.003+(1-t.skill)*.0095)*(1-.45*t.aimT)+t.supp*.01+(n>1?.012:0)-(t.prone>.5?.0015:0)+(_&&Math.hypot(_.vel.x,_.vel.z)>2?.006:0)+(_&&(_.crouch>.5||_.prone>.5)?.003:0)+x*5e-5+(u?.014:0);M.x+=Mc()*v,M.y+=Mc()*v*.8,M.z+=Mc()*v,M.normalize(),r.shoot(t,d,M,_===r.player?9+t.skill*9:40+t.skill*8,Math.random()<.5),r.audio.gunshot(d),r.fx.muzzle(t.mesh.userData.muzzle.getWorldPosition(Qt()),.35,M),t.mag<=0&&(t.reloadT=2.6,t.burst=0,t.show=0,t.hide=2.8,t.team===0&&Math.random()<.5&&r.callout(t,"Reloading!"))}}else if((t.burstGap-=e)<=0){let M=Math.random();t.burst=u?2+Math.floor(M*3):x<14?7+Math.floor(M*6):x<40?4+Math.floor(M*4):x<90?3+Math.floor(M*3):2+Math.floor(M*2),t.burstGap=(u?t.coverFire?.9:2.2:x<14?.12:x<40?.3:x<90?.35:.4)*(t.coverFire?.6:1)+Math.random()*(x<14?.2:.5)+t.supp*.8}!t.nadeUsed&&u&&x>10&&x<30&&Math.random()<e*.3&&!r.world.houseAt(t.pos)&&(t.nadeUsed=!0,r.throwNade(d,Qi.set(f,0,g).normalize().setY(.38).normalize(),t),t.team===0&&r.callout(t,"Frag out!"))}}function _u(r,t,e,i){t.moveAmt+=(Ze(i/5,0,1)-t.moveAmt)*Ze(e*8,0,1),t.stride+=i*e*2.3;let n=r.time-(t.squad?t.squad.alarm:0)<20;t.ready=(t.ready||0)+((n&&i<4.5?1:0)-(t.ready||0))*Ze(e*6,0,1);let s=t.prone*.85;t.mesh.position.set(t.pos.x+Math.sin(t.yaw)*s,t.pos.y+t.prone*.12,t.pos.z+Math.cos(t.yaw)*s),t.mesh.rotation.y=t.yaw,Oo(t.mesh,t.stride,t.moveAmt,t.crouch*(1-t.prone),t.pitch,0,t.ready,t.prone)}function cx(r,t,e){if(t.beingRevived||(t.bleed-=e),t.beingRevived=!1,t.prone=0,t.bleed<=0){r.kill(t,t.downedBy);return}t.mesh.position.copy(t.pos),t.mesh.rotation.y=t.yaw,Oo(t.mesh,0,0,0,0,1,0),t.mesh.userData.parts.aim.rotation.x=-.9+Math.sin(r.time*2+t.pos.x)*.15}var tn=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,en=r=>`<svg viewBox="0 0 24 24" fill="currentColor">${r}</svg>`,nn={fire:en('<path d="M8.6 17.2V11c0-3.6 1.5-6.8 3.4-9.2 1.900 2.400 3.400 5.600 3.400 9.200v6.200z"/><path d="M8.600 18.800h6.800V21a1 1 0 0 1-1 1H9.600a1 1 0 0 1-1-1z"/>'),aim:tn('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),reload:tn('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20.300 2.600v4.600h-4.600"/><path d="M10 9h4l.6 6.500h-4z" fill="currentColor" stroke-width="1"/>'),crouch:en('<circle cx="10" cy="5.200" r="2.500"/><path d="M8.300 8.700h4.200l1.400 3.200h4.600v2.200h-6l-.7-1.500-.5 2.700 4.400 1.200c.7.200 1.100.700 1.100 1.400V22h-2.500v-3.100l-5.200-.8L7 22H4.200l2.300-5.600z"/>'),stand:en('<circle cx="12" cy="4" r="2.500"/><path d="M9.200 7.300h5.600l.6 7h-1.700L13.300 22h-2.600l-.4-7.700H8.600z"/>'),nade:en('<path d="M12 9c3.500 0 6 2.700 6 6.300S15.500 22 12 22s-6-3.100-6-6.700S8.500 9 12 9z"/><path d="M10 5h4.500l4.300 3.300-1.300 1.800-4-2.700H10z"/><path d="M6.800 2.600a2.700 2.700 0 1 0 .01 0zm0 1.700a1 1 0 1 1-.01 0z" fill-rule="evenodd"/>'),pause:en('<rect x="6" y="4.500" width="4.200" height="15" rx=".8"/><rect x="13.800" y="4.500" width="4.200" height="15" rx=".8"/>'),follow:tn('<path d="M5 13l7-7 7 7M5 20l7-7 7 7"/>'),hold:tn('<path d="M12 3l7.500 2.600v5.800c0 4.600-3 7.900-7.500 9.600-4.500-1.700-7.500-5-7.500-9.600V5.600z"/>'),move:en('<path d="M5 2.500h2.200V22H5z"/><path d="M8.300 3.500h11.200L16.600 8l2.900 4.500H8.300z"/>'),revive:en('<path d="M9.300 3h5.400v6.300H21v5.400h-6.300V21H9.300v-6.300H3V9.300h6.300z"/>'),msl:en('<path d="M12 1.500c1.500 1.600 2.200 3.500 2.200 5.500v3.300l3.300 3v2.200l-3.300-1v3.300l2.300 2v2l-3.300-.8h-2.400l-3.300.8v-2l2.300-2v-3.300l-3.300 1v-2.200l3.300-3V7c0-2 .7-3.900 2.200-5.500z"/>'),flr:tn('<path d="M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5M5.300 5.300l3.200 3.200M15.500 15.500l3.200 3.200M18.700 5.300l-3.200 3.200M8.500 15.500l-3.200 3.200"/>'),gun:en('<path d="M3 10.300h12V8.800h2.200v1.500H22v3.400h-4.800v1.500H15v-1.500H3z"/><path d="M3 5.500h8v2.200H3zM3 16.300h8v2.200H3z"/>'),cam:tn('<path d="M3 8h4l1.700-2.800h6.600L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.300"/>'),tgt:tn('<path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/><path d="M12 9l3 3-3 3-3-3z" fill="currentColor"/>'),level:tn('<path d="M2.500 12h5.500l2 3h4l2-3h5.500"/><path d="M12 5v3"/>'),back:tn('<path d="M15 4l-8 8 8 8"/>'),soldier:'<svg viewBox="0 0 14 30" fill="currentColor"><path d="M4 5.200C4 3 5.200 1.600 7 1.600S10 3 10 5.200zM5 5.800h4v1.600a2 2 0 0 1-4 0zM3.200 9.800h7.600l.9 5.800-1.700.3v2.800L10.500 29H7.900L7 20.500 6.100 29H3.500L4 18.700v-2.800l-1.700-.3z"/><path d="M1 14.300l11.600-3.200.4 1.400L1.400 15.700z"/></svg>',jet:'<svg viewBox="0 0 30 34" fill="currentColor"><path d="M15 1c1.200 2.300 1.700 5 1.800 8.500L28 19.500v3l-10.900-2.700-.3 6 4.200 3.700V32L15 30.500 9 32v-2.500l4.200-3.700-.3-6L2 22.500v-3L13.200 9.500C13.300 6 13.800 3.300 15 1z"/></svg>'};var mi=(r,t,e,i)=>{let n=document.createElement(r);return t&&(n.className=t),i&&(n.innerHTML=i),(e||document.body).appendChild(n),n},Wo=class{constructor(t,e){this.zone=mi("div","zone "+e,t),this.base=mi("div","stick-base",this.zone),this.knob=mi("div","stick-knob",this.base),this.x=0,this.y=0,this.id=null,this.r=60;let i=this.zone;i.addEventListener("pointerdown",s=>{if(this.id!==null)return;this.id=s.pointerId,i.setPointerCapture(s.pointerId);let o=i.getBoundingClientRect();this.cx=s.clientX,this.cy=s.clientY,this.base.style.left=s.clientX-o.left+"px",this.base.style.top=s.clientY-o.top+"px",this.base.classList.add("active"),this.move(s)}),i.addEventListener("pointermove",s=>{s.pointerId===this.id&&this.move(s)});let n=s=>{s.pointerId===this.id&&(this.id=null,this.x=this.y=0,this.knob.style.transform="",this.base.classList.remove("active"),this.base.style.left="",this.base.style.top="")};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}move(t){let e=t.clientX-this.cx,i=t.clientY-this.cy,n=Math.hypot(e,i);n>this.r&&(e*=this.r/n,i*=this.r/n),this.x=e/this.r,this.y=i/this.r;let s=1/(this.scale||1);this.knob.style.transform=`translate(${e*s}px, ${i*s}px)`}},qo=class{constructor(t,e,i,n=null){this.e=mi("div","btn "+e,t,i),this.down=!1,this.pressed=!1,this.id=null,this.e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.id=o.pointerId,this.e.setPointerCapture(o.pointerId),this.down=!0,this.pressed=!0,this.e.classList.add("on"),this.sx=this.px=o.clientX,this.sy=this.py=o.clientY}),n&&this.e.addEventListener("pointermove",o=>{if(o.pointerId!==this.id)return;n.dx+=o.clientX-this.px,n.dy+=o.clientY-this.py,this.px=o.clientX,this.py=o.clientY;let a=o.clientX-this.sx,l=o.clientY-this.sy,c=Math.hypot(a,l)||1,h=Math.min(c,34)/c;this.e.style.transform=`translate(${a*h}px, ${l*h}px)`});let s=o=>{o.pointerId===this.id&&(this.down=!1,this.id=null,this.e.classList.remove("on"),n&&(this.e.style.transform=""))};for(let o of["pointerup","pointercancel","lostpointercapture"])this.e.addEventListener(o,s)}icon(t){if(this._i!==t){this._i=t;let e=this.e.querySelector("svg");e&&(e.outerHTML=nn[t])}}count(t){this._n!==t&&(this._n=t,this.em||(this.em=mi("em","",this.e)),this.em.textContent=t,this.e.classList.toggle("empty",t<=0))}},wc=class{constructor(t,e){this.e=mi("div","slider "+e,t),this.fill=mi("div","slider-fill",this.e),this.thumb=mi("div","slider-thumb",this.e),this.lab=mi("div","slider-label",this.e),this.value=.6,this.id=null;let i=s=>{let o=this.e.getBoundingClientRect();this.value=Math.min(1,Math.max(0,1-(s.clientY-o.top)/o.height)),this.draw()};this.e.addEventListener("pointerdown",s=>{s.stopPropagation(),this.id=s.pointerId,this.e.setPointerCapture(s.pointerId),i(s)}),this.e.addEventListener("pointermove",s=>{s.pointerId===this.id&&i(s)});let n=s=>{s.pointerId===this.id&&(this.id=null)};this.e.addEventListener("pointerup",n),this.e.addEventListener("pointercancel",n),this.draw()}draw(){let t=this.value*100;this.fill.style.height=t+"%",this.thumb.style.bottom=`calc(${t}% - 14px)`,this.e.classList.toggle("ab",this.value>.92),this.lab.textContent=this.value>.92?"AB":Math.round(this.value*100)+"%"}},Xo=class{constructor(t){this.root=mi("div","controls",t),this.layouts={},this.keys=new Set,this.tilt={roll:0,pitch:0,ok:!1},this.calib=null,this.grav=null,this.look={dx:0,dy:0},this.mode="none",this.useTilt=!1;let e=this.layouts.jet=mi("div","layout jet",this.root);this.jStick=new Wo(e,"left"),this.throttle=new wc(e,"throttle"),this.items={jet:[{key:"stick",name:"Joystick",e:this.jStick.base,stick:this.jStick},{key:"throttle",name:"Throttle",e:this.throttle.e}],ground:[]};let i=(u,d,f,g)=>{let x=new qo(e,d,nn[f]);return this.items.jet.push({key:u,name:g,e:x.e}),x};this.jb={gun:i("gun","gun big","gun","Cannon"),msl:i("msl","msl","msl","Missile"),flr:i("flr","flr","flr","Flares"),cam:i("cam","cam sq","cam","Camera"),tgt:i("tgt","tgt sq","tgt","Next target"),pause:i("pause","pause sq","pause","Pause"),recal:i("recal","recal sq","level","Set level")};let n=this.layouts.ground=mi("div","layout ground",this.root);this.gStick=new Wo(n,"left");let s=this.lookPad=mi("div","zone right",n),o=null,a=0,l=0;s.addEventListener("pointerdown",u=>{o===null&&(o=u.pointerId,s.setPointerCapture(u.pointerId),a=u.clientX,l=u.clientY)}),s.addEventListener("pointermove",u=>{u.pointerId===o&&(this.look.dx+=u.clientX-a,this.look.dy+=u.clientY-l,a=u.clientX,l=u.clientY)});let c=u=>{u.pointerId===o&&(o=null)};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),this.items.ground.push({key:"stick",name:"Joystick",e:this.gStick.base,stick:this.gStick});let h=(u,d,f,g,x)=>{let m=new qo(n,d,nn[f]||f,x);return this.items.ground.push({key:u,name:g,e:m.e}),m};this.gb={fire:h("fire","fire big","fire","Fire",this.look),fire2:h("fire2","fire2","fire","Left fire",this.look),ads:h("ads","ads","aim","Aim",this.look),reload:h("reload","reload","reload","Reload"),crouch:h("crouch","crouch","crouch","Crouch"),nade:h("nade","nade","nade","Grenade"),pause:h("pause","pause sq","pause","Pause"),oFollow:h("o1","order sq o1","follow","Follow me"),oHold:h("o2","order sq o2","hold","Hold here"),oMove:h("o3","order sq o3","move","Move there"),revive:h("revive","revive2","revive","Revive"),giveup:h("giveup","giveup word","Give up and respawn","Give up")},addEventListener("keydown",u=>this.keys.add(u.code)),addEventListener("keyup",u=>this.keys.delete(u.code)),addEventListener("mousemove",u=>{document.pointerLockElement&&(this.look.dx+=u.movementX,this.look.dy+=u.movementY)}),addEventListener("devicemotion",u=>{let d=u.accelerationIncludingGravity;!d||d.x===null||(this.grav=[d.x,d.y,d.z],this.tilt.ok=!0)}),this.setLayout("none")}applyLayout(t){for(let e in this.items)for(let i of this.items[e]){let n=(t[e]||{})[i.key],s=i.e.style;if(i.stick){let o=i.stick.zone.style;if(i.stick.r=60*(n?n.s:1),n)o.setProperty("--sx",n.x*100+"vw"),o.setProperty("--sy",n.y*100+"vh"),o.setProperty("--ss",n.s);else for(let a of["--sx","--sy","--ss"])o.removeProperty(a);i.stick.scale=n?n.s:1}else n?(s.left=n.x*100+"%",s.top=n.y*100+"%",s.right=s.bottom="auto",s.translate="-50% -50%",s.scale=n.s):s.left=s.top=s.right=s.bottom=s.translate=s.scale=""}}setLayout(t){this.mode=t;for(let e of[this.jb,this.gb])for(let i in e){let n=e[i];n.down=n.pressed=!1,n.id=null,n.e.classList.remove("on"),n.e.style.transform=""}this.look.dx=this.look.dy=0;for(let e in this.layouts)this.layouts[e].style.display=e===t?"block":"none";this.layouts.jet.classList.toggle("tiltmode",this.useTilt)}setTilt(t){this.useTilt=t,this.layouts.jet.classList.toggle("tiltmode",t),this.calibrate()}screenGravity(){if(!this.grav)return null;let[t,e,i]=this.grav,n=(screen.orientation&&screen.orientation.angle||window.orientation||0)*Math.PI/180,s=t*Math.cos(n)-e*Math.sin(n),o=t*Math.sin(n)+e*Math.cos(n);return[s,o,i]}calibrate(){this.pollAndroid();let t=this.screenGravity();this.calib=t?{roll:-Math.atan2(t[0],Math.hypot(t[1],t[2])),pitch:Math.atan2(t[1],t[2])}:null}pollAndroid(){if(window.Android&&Android.gravity){let t=Android.gravity().split(",").map(Number);t.length===3&&!t.some(isNaN)&&(this.grav=t,this.tilt.ok=!0)}}update(){if(this.useTilt){this.pollAndroid();let t=this.screenGravity();if(t){this.calib||this.calibrate();let e=-Math.atan2(t[0],Math.hypot(t[1],t[2]))-this.calib.roll,i=Math.atan2(t[1],t[2])-this.calib.pitch,n=s=>Math.abs(s)<.03?0:s-Math.sign(s)*.03;this.tilt.roll=Math.max(-1,Math.min(1,n(e)/.55)),this.tilt.pitch=Math.max(-1,Math.min(1,n(i)/.45))}}}key(t){return this.keys.has(t)}consumeLook(){let t={dx:this.look.dx,dy:this.look.dy};return this.look.dx=this.look.dy=0,t}endFrame(){for(let t of[this.jb,this.gb])for(let e in t)t[e].pressed=!1}};var Yo=class{constructor(){this.ctx=null,this.vol=.8,this.tones={},this.lx=0,this.ly=0,this.lz=0,this.fx=0,this.fz=-1,this.ring=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=this.vol,this.ears=e.createBiquadFilter(),this.ears.type="lowpass",this.ears.frequency.value=2e4,this.ears.Q.value=.5;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=8,i.ratio.value=5,i.attack.value=.002,i.release.value=.2,this.dry=e.createGain(),this.dry.connect(this.ears),this.master.connect(this.dry),this.ears.connect(i),i.connect(e.destination);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),o=s.getChannelData(0);for(let h=0;h<n;h++)o[h]=Math.random()*2-1;this.noise=s;let a=Math.floor(e.sampleRate*2.4),l=e.createBuffer(2,a,e.sampleRate);for(let h=0;h<2;h++){let u=l.getChannelData(h);for(let d=0;d<a;d++){let f=d/e.sampleRate,g=(Math.random()*2-1)*Math.pow(1-d/a,3.2)*.35;for(let[x,m]of[[.18+h*.03,.5],[.42-h*.04,.35],[.85+h*.05,.22]])f>x&&f<x+.06&&(g+=(Math.random()*2-1)*m*(1-(f-x)/.06));u[d]=g}}this.verb=e.createConvolver(),this.verb.buffer=l;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2800,this.verbIn=e.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(c),c.connect(this.verb),this.verb.connect(this.ears),this.tin=e.createOscillator(),this.tin.frequency.value=3900,this.tinG=e.createGain(),this.tinG.gain.value=0,this.tin.connect(this.tinG),this.tinG.connect(i),this.tin.start()}setVolume(t){this.vol=t,this.master&&(this.master.gain.value=t)}_noise(t=!1){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}get t(){return this.ctx.currentTime}setListener(t,e){this.lx=t.x,this.ly=t.y,this.lz=t.z;let i=Math.hypot(e.x,e.z)||1;this.fx=e.x/i,this.fz=e.z/i}where(t){let e=t.x-this.lx,i=t.y-this.ly,n=t.z-this.lz,s=Math.hypot(e,i,n),o=Math.hypot(e,n)||1,a=(e*-this.fz+n*this.fx)/o;return{dist:s,delay:s/343,pan:Math.max(-.85,Math.min(.85,a*.85))}}out(t,e,i,n){let s=this.ctx,o=s.createGain();o.gain.value=t;let a=o;if(e&&s.createStereoPanner){let l=s.createStereoPanner();l.pan.value=e,o.connect(l),a=l}if(a.connect(this.master),i>0){let l=s.createGain();l.gain.value=i,a.connect(l),l.connect(this.verbIn)}return o}nburst(t,e,{dur:i=.05,freq:n=1500,q:s=.7,type:o="bandpass",gain:a=1,attack:l=.001,decay:c=.08,sweepTo:h=0}){let u=this.ctx,d=this._noise(),f=u.createBiquadFilter(),g=u.createGain();f.type=o,f.frequency.setValueAtTime(n,e),f.Q.value=s,h&&f.frequency.exponentialRampToValueAtTime(h,e+i+c),g.gain.setValueAtTime(1e-4,e),g.gain.linearRampToValueAtTime(a,e+l),g.gain.setValueAtTime(a,e+l+i),g.gain.exponentialRampToValueAtTime(1e-4,e+l+i+c),d.connect(f),f.connect(g),g.connect(t),d.start(e,Math.random()*1.5),d.stop(e+l+i+c+.05)}osc(t,e,{f0:i=120,f1:n=50,dur:s=.12,gain:o=.6,type:a="sine"}){let l=this.ctx,c=l.createOscillator(),h=l.createGain();c.type=a,c.frequency.setValueAtTime(i,e),c.frequency.exponentialRampToValueAtTime(Math.max(n,1),e+s),h.gain.setValueAtTime(o,e),h.gain.exponentialRampToValueAtTime(1e-4,e+s),c.connect(h),h.connect(t),c.start(e),c.stop(e+s+.05)}myRifle(){if(!this.ctx)return;let t=this.t,e=this.out(1,0,.55,t);this.nburst(e,t,{dur:.006,freq:3200,q:.5,gain:1,decay:.05}),this.nburst(e,t,{dur:.01,freq:900,q:.7,gain:.8,decay:.12,type:"lowpass",sweepTo:200}),this.osc(e,t,{f0:160,f1:45,dur:.11,gain:.9}),this.nburst(e,t+.012,{dur:.004,freq:6500,q:3,gain:.18,decay:.02})}gunshot(t,e=1){if(!this.ctx)return;let i=this.where(t),n=this.t+i.delay,s=Math.max(0,1-i.dist/60),o=Math.min(1,i.dist/300),a=Math.min(1,9/(8+i.dist))*e,l=this.out(a,i.pan,.35+o*1.4,n),c=4200*(1-o*.85)+300;this.nburst(l,n,{dur:.008,freq:c,q:.5,gain:.6+s*.5,decay:.06+o*.25,type:o>.4?"lowpass":"bandpass"}),this.osc(l,n,{f0:130,f1:45,dur:.1+o*.2,gain:.5+o*.4}),i.dist>120&&this.nburst(l,n+.25+Math.random()*.3,{dur:.05,freq:500,q:.4,gain:.25,decay:.5,type:"lowpass"})}crack(t=0,e=1){if(!this.ctx)return;let i=this.t,n=this.out(Math.max(.25,1-e/3),t,.15,i);this.nburst(n,i,{dur:.003,freq:5500,q:.8,gain:1,decay:.025,type:"highpass"}),this.nburst(n,i+.004,{dur:.03,freq:2600,q:4,gain:.25,decay:.05,sweepTo:900})}cannon(t){if(!this.ctx)return;if(!t){let s=this.t,o=this.out(.7,0,.2,s);this.nburst(o,s,{dur:.02,freq:700,q:.6,gain:.9,decay:.04}),this.osc(o,s,{f0:90,f1:40,dur:.05,gain:.5});return}let e=this.where(t),i=this.t+e.delay,n=this.out(Math.min(.8,300/(200+e.dist)),e.pan,.6,i);this.nburst(n,i,{dur:.05,freq:380,q:.5,gain:.8,decay:.15,type:"lowpass"})}impact(t,e){if(!this.ctx)return;let i=this.where(t);if(i.dist>60)return;let n=this.t,s=this.out(Math.min(.6,4/(3+i.dist)),i.pan,.1,n);e==="wall"?this.nburst(s,n,{dur:.005,freq:2400,q:2,gain:.7,decay:.05}):e==="unit"?(this.osc(s,n,{f0:220,f1:70,dur:.06,gain:.7}),this.nburst(s,n,{dur:.01,freq:600,q:1,gain:.5,decay:.05,type:"lowpass"})):this.nburst(s,n,{dur:.01,freq:900,q:.7,gain:.5,decay:.12,type:"lowpass"})}explosion(t,e=1){if(!this.ctx)return;let i=this.where(t),n=this.t+i.delay,s=Math.min(1.2,30*e/(25+i.dist)),o=Math.min(1,i.dist/600),a=this.out(s,i.pan,.6+o*1.2,n);if(this.nburst(a,n,{dur:.02,freq:3e3*(1-o)+300,q:.5,gain:1-o*.6,decay:.15,type:"lowpass"}),this.nburst(a,n,{dur:.25*e,freq:1600*(1-o*.8)+120,q:.4,gain:1,decay:1.4+e*.6+o,type:"lowpass",sweepTo:90}),this.osc(a,n,{f0:70,f1:22,dur:.9+e*.4,gain:1}),i.dist<120)for(let l=0;l<7;l++)this.nburst(a,n+.25+Math.random()*1.2,{dur:.004,freq:1800+Math.random()*2500,q:2,gain:.15+Math.random()*.15,decay:.03});i.dist<25*e&&this.deafen(Math.min(1,(25*e-i.dist)/(18*e)),i.delay)}deafen(t,e=0){if(!this.ctx||t<=0)return;let i=this.t+e,n=this.ears.frequency,s=this.tinG.gain;n.cancelScheduledValues(i),n.setValueAtTime(Math.max(350,2e4*(1-t)**2+350),i),n.setTargetAtTime(2e4,i+.6+t*2.5,1.2),s.cancelScheduledValues(i),s.setValueAtTime(.06*t,i),s.setTargetAtTime(0,i+.5,1+t*1.5)}flyby(t,e){if(!this.ctx)return;let i=this.where(t),n=this.t,s=this.out(Math.min(.9,e),i.pan,.5,n);this.nburst(s,n,{dur:.6,freq:2200,q:.5,gain:1,attack:.35,decay:1.4,type:"bandpass",sweepTo:280})}engineOn(){if(!this.ctx||this.eng)return;let t=this.ctx,e=this._noise(!0),i=t.createBiquadFilter(),n=t.createGain();i.type="bandpass",i.Q.value=.7,i.frequency.value=500;let s=t.createOscillator();s.type="sawtooth",s.frequency.value=90;let o=t.createGain();o.gain.value=.05;let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=1200;let l=this._noise(!0),c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=160;let h=t.createGain();h.gain.value=0,e.connect(i),i.connect(n),s.connect(o),o.connect(a),a.connect(n),l.connect(c),c.connect(h),h.connect(n),n.gain.value=0,n.connect(this.master),e.start(),s.start(),l.start(),this.eng={n:e,f:i,g:n,o:s,lp:a,rum:l,rg:h}}engine(t,e,i){if(!this.eng)return;let n=this.ctx.currentTime,s=this.eng;s.g.gain.setTargetAtTime(.1+t*.2+(e?.16:0),n,.15),s.f.frequency.setTargetAtTime(300+t*900+(e?500:0)+i*.4,n,.2),s.o.frequency.setTargetAtTime(70+t*120,n,.2),s.rg.gain.setTargetAtTime(e?1.6:.4+t*.6,n,.3)}engineOff(){if(this.eng){try{this.eng.n.stop(),this.eng.o.stop(),this.eng.rum.stop()}catch{}this.eng.g.disconnect(),this.eng=null}}windOn(t=.05){if(!this.ctx||this.wind)return;let e=this.ctx,i=this._noise(!0),n=e.createBiquadFilter(),s=e.createGain(),o=e.createOscillator(),a=e.createGain();n.type="lowpass",n.frequency.value=420,s.gain.value=t,o.frequency.value=.13,a.gain.value=t*.6,o.connect(a),a.connect(s.gain),i.connect(n),n.connect(s),s.connect(this.master),i.start(),o.start(),this.wind={n:i,lfo:o,g:s}}windOff(){if(this.wind){try{this.wind.n.stop(),this.wind.lfo.stop()}catch{}this.wind.g.disconnect(),this.wind=null}}burst(t){if(!this.ctx)return;let e=this.t;this.nburst(this.out(t.gain||.4,t.pan||0,0,e),e,Object.assign({},t,{gain:1,decay:t.decay||.06}))}thump(t=60,e=.6,i=.25){if(!this.ctx)return;let n=this.t;this.osc(this.out(e,0,0,n),n,{f0:t*2,f1:t*.5,dur:i,gain:1})}launch(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.5,0,.5,t),t,{dur:.7,freq:2400,q:.3,type:"highpass",gain:1,attack:.03,decay:.8,sweepTo:700})}flare(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.3,0,.1,t),t,{dur:.04,freq:3200,q:1,gain:1,decay:.12})}hit(){this.beep(1900,.035,.11,"triangle")}radio(){if(!this.ctx)return;let t=this.t,e=this.out(.18,0,0,t);this.nburst(e,t,{dur:.05,freq:2200,q:1.5,gain:1,decay:.03}),this.osc(e,t+.06,{f0:1400,f1:1400,dur:.04,gain:.5,type:"square"})}hurt(){if(!this.ctx)return;let t=this.t,e=this.out(.7,0,0,t);this.osc(e,t,{f0:110,f1:40,dur:.18,gain:1}),this.nburst(e,t,{dur:.02,freq:400,q:.8,gain:.6,decay:.15,type:"lowpass"})}click(){this.beep(700,.025,.12,"square")}mag(t){if(!this.ctx)return;let e=this.t,i=this.out(.5,.15,.05,e);this.nburst(i,e,{dur:.01,freq:t?1300:2200,q:3,gain:1,decay:.05}),this.nburst(i,e+.05,{dur:.008,freq:t?900:3e3,q:4,gain:.7,decay:.04})}beep(t,e,i=.15,n="sine"){if(!this.ctx)return;let s=this.ctx,o=s.currentTime,a=s.createOscillator(),l=s.createGain();a.type=n,a.frequency.value=t,l.gain.setValueAtTime(i,o),l.gain.setValueAtTime(1e-4,o+e),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+e+.02)}tone(t,e){if(!this.ctx)return;let i=this.tones[t];if(e&&!i){let n=this.ctx,s=n.createOscillator(),o=n.createGain(),a=n.createOscillator(),l=n.createGain(),c={seek:[420,"triangle",.05,9],lock:[1050,"sine",.07,0],warn:[880,"square",.05,7]}[t];s.type=c[1],s.frequency.value=c[0],o.gain.value=c[2],c[3]&&(a.frequency.value=c[3],l.gain.value=c[2],a.connect(l),l.connect(o.gain),a.start()),s.connect(o),o.connect(this.master),s.start(),this.tones[t]={o:s,g:o,lfo:a,lfoOn:!!c[3]}}else if(!e&&i){try{i.o.stop(),i.lfoOn&&i.lfo.stop()}catch{}i.g.disconnect(),delete this.tones[t]}}silence(){for(let t in this.tones)this.tone(t,!1);this.engineOff(),this.windOff(),this.ctx&&(this.ears.frequency.cancelScheduledValues(this.t),this.ears.frequency.value=2e4,this.tinG.gain.cancelScheduledValues(this.t),this.tinG.gain.value=0)}};var Bt=(r,t,e,i)=>{let n=document.createElement(r);return t&&(n.className=t),i!==void 0&&(n.innerHTML=i),(e||document.body).appendChild(n),n},bu=r=>Math.round(r*100)+"%",Xe=(r,t)=>{r._v!==t&&(r._v=t,r.textContent=t)},wu={town:"town",farms:"farmland",ridge:"ridge",village:"desert village"},hx={day:"daylight",sunset:"sunset",fog:"fog"},$o=class{constructor(t,e){this.root=t,this.game=e,this.msg=Bt("div","msg",t),this.feed=Bt("div","feed",t),this.hit=Bt("div","hitmark",t,"<i></i><i></i><i></i><i></i>"),this.dmg=Bt("div","dmgdir",t),this.rotate=Bt("div","rotate",t,"Turn your phone<br>sideways"),this.msgT=0}clearMenus(){document.body.classList.remove("panel"),this.menu&&(this.menu.remove(),this.menu=null)}plate(t="",e=!1){return this.clearMenus(),document.body.classList.add("panel"),this.menu=Bt("div","menu"+(e?" dim":""),this.root),Bt("div","plate "+t,this.menu)}head(t,e,i){let n=Bt("div","head",t);i&&(Bt("i","",n,nn.back).onclick=i);let s=Bt("span","",n,e);return i&&(s.onclick=i),n}mainMenu(t){t=this.version=t||this.version;let e=this.game.settings,i=e.groundSetup,n=e.airSetup,s=this.plate();Bt("div","title",s,"Steel<br>Horizon");let o=(c,h,u)=>{Bt("div","mode",s,`<b>${c}</b><span>${h}</span>`).onclick=u};o("Ground battle",`${i.friends+1} against ${i.enemies}, ${wu[i.map]||wu.town}, ${hx[i.time]}${i.type==="waves"?", endless waves":""}`,()=>this.setup("ground")),o("Air battle",`${n.wingmen+1} against ${n.enemies}${n.type==="waves"?", endless waves":""}`,()=>this.setup("air")),o("Free flight","Take off and go anywhere",()=>this.game.start("free"));let a=Bt("div","links",s),l=()=>this.mainMenu();Bt("div","link",a,"Settings").onclick=()=>this.settings(l),Bt("div","link",a,"Move buttons").onclick=()=>this.editPick(l),Bt("div","link",a,"How to play").onclick=()=>this.help(l),Bt("div","version",this.menu,t)}opt(t,e,i,n,s){let o=Bt("div","opt",t);Bt("label","",o,e);let a=Bt("div","seg",o);for(let[l,c]of i){let h=Bt("div",n()===l?"on":"",a,c);h.onclick=()=>{s(l),[...a.children].forEach(u=>u.className=""),h.className="on"}}}setup(t){let e=this.game,i=t+"Setup",n=e.settings[i]=Object.assign({},e.settings[i]),s=t==="ground",o=this.plate("wide");this.menu.classList.add(t),this.head(o,s?"Ground battle":"Air battle",()=>this.mainMenu());let a=Bt("div","opts",o),l=Bt("div","field",this.menu);Bt("div","cta start",this.menu,"Start battle").onclick=()=>e.start(t);let c=(g,x,m)=>{let p="",M=s?nn.soldier:nn.jet;for(let _=0;_<g;_++)p+=`<i class="${m&&_===g-1?"me":""}">${M}</i>`;for(let _=0;_<x;_++)p+=`<i class="res0">${M}</i>`;return p},h=(g,x,m,p)=>`<div class="army ${g}"><b>${x}<small>${p}${m?`, ${m} in reserve`:""}</small></b><div class="ranks">${c(x,Math.min(m,s?48-x:0),g==="us")}</div></div>`,u=()=>{let g=s?n.friends:n.wingmen,x=s&&n.type==="battle"?n.tickets:0;l.innerHTML=h("them",n.enemies,n.enemies*x,n.type==="waves"?"in the first waves":"enemies")+h("us",g+1,g*x,g?"with you":"just you")},d=(g,x,m)=>this.opt(a,g,m,()=>n[x],p=>{let M=x==="type";n[x]=p,e.saveSettings(),M&&f(),u()}),f=()=>{a.innerHTML="",s&&d("Where","map",[["town","Town"],["farms","Farmland"],["ridge","Ridge"],["village","Desert village"]]),d("Battle type","type",[["battle","One battle"],["waves","Endless waves"]]),s?(d("Your side","friends",[[0,"Alone"],[3,"3"],[7,"7"],[11,"11"],[15,"15"]]),d(n.type==="waves"?"Wave size":"Enemies","enemies",[[6,"6"],[12,"12"],[18,"18"],[24,"24"]]),n.type==="battle"&&d("Reserves","tickets",[[0,"None"],[1,"Some"],[3,"Many"]])):(d("Wingmen","wingmen",[[0,"None"],[1,"1"],[2,"2"],[4,"4"]]),d("Enemy jets","enemies",[[1,"1"],[2,"2"],[3,"3"],[5,"5"],[8,"8"]])),d("Enemy skill","skill",[["easy","Easy"],["normal","Normal"],["hard","Hard"]]),s&&d("Conditions","time",[["day","Day"],["sunset","Sunset"],["fog","Fog"]])};f(),u()}endScreen(t,e,i,n,s){let o=this.plate("",!0);Bt("div","res "+(t?"":"bad"),o,t?"Victory":"Defeat");for(let[l,c]of e)Bt("div","stat",o,`<span>${l}</span><b>${c}</b>`);let a=Bt("div","links",o);Bt("div","link",a,"Change setup").onclick=n,Bt("div","link",a,"Main menu").onclick=s,Bt("div","cta start",this.menu,"Play again").onclick=i}settings(t){let e=this.game.settings,i=this.plate("wide",!!this.game.mode),n=()=>this.game.saveSettings();this.head(i,"Settings",t);let s=Bt("div","opts",i),o=(l,c,h)=>this.opt(s,l,h,()=>e[c],u=>{e[c]=u,n()}),a=(l,c,h,u)=>{let d=Bt("div","opt",s);Bt("label","",d,l);let f=Bt("div","rng",d),g=Bt("input","",f);g.type="range",g.min=h,g.max=u,g.step=.05,g.value=e[c];let x=Bt("span","",f,bu(e[c]));g.oninput=()=>{e[c]=parseFloat(g.value),x.textContent=bu(e[c]),n()}};Bt("div","group",s,"Aiming"),a("Sensitivity","sensitivity",.5,1.6),a("Recoil","recoil",0,1.5),o("Aim button","holdAim",[[!1,"Tap to switch"],[!0,"Hold"]]),Bt("div","group",s,"Flying"),o("Steer with","control",[["joystick","Joystick"],["tilt","Tilting the phone"]]),o("Stick up","invert",[[!1,"Nose down"],[!0,"Nose up"]]),Bt("div","group",s,"Screen and sound"),a("Button visibility","btnOpacity",.3,1),o("Graphics","quality",[["low","Smoother"],["high","Better looking"]]),a("Volume","volume",0,1)}help(t){let e=this.plate("full");this.head(e,"How to play",t);let i=(n,s)=>`<p><i>${nn[n]}</i><span>${s}</span></p>`;Bt("div","help",e,`<h3>On the ground</h3>
      <p>Move with the left stick and push it all the way up to sprint. Drag anywhere on the right to look around. Keep walking into a low wall or a window to climb over it. Houses are open: go in, use the stairs, shoot from the windows.</p>
      ${i("fire","Shoot. Keep holding and drag down to fight the recoil. There is a second one on the left.")}${i("aim","Aim down the sight. Much more accurate than firing from the hip.")}${i("crouch","Crouch. Smaller target, steadier gun, and it hides you behind low walls.")}${i("reload","Reload.")}${i("nade","Throw a grenade.")}
      <h3>Your squad</h3>${i("follow","Follow you.")}${i("hold","Stay and defend where you are standing.")}${i("move","Go to the spot you are aiming at.")}${i("revive","Hold next to a wounded squadmate to patch him up. If you go down, one of them comes for you.")}
      <h3>In the air</h3>
      <p>The left stick (or tilting) steers. The slider on the right is the throttle, and past the yellow line is afterburner.</p>
      ${i("gun","Cannon. Put the circle a little ahead of the target.")}${i("msl","Missile. Keep a jet inside the dashed circle until the tone is steady, then fire.")}${i("flr","Flares. Drop them and turn hard when you get a missile warning.")}${i("tgt","Next target.")}${i("cam","Change the camera.")}${i("level","With tilt steering: makes the way you hold the phone now the new level.")}
      <p>To take off, go to full throttle and pull up gently at 160 knots. If you stall, push the nose down.</p>`)}pauseMenu(t,e){let i=this.plate("",!0),n=()=>this.pauseMenu(t,e);Bt("div","title",i,"Paused");let s=Bt("div","cmds",i);Bt("div","cta",s,"Resume").onclick=t,Bt("div","link",s,"Settings").onclick=()=>this.settings(n),Bt("div","link",s,"Move buttons").onclick=()=>this.edit(this.game.kind==="ground"?"ground":"jet",n),Bt("div","link",s,"Quit to main menu").onclick=e}editPick(t){let e=this.plate();this.head(e,"Move buttons",t);for(let[i,n,s]of[["ground","On the ground","Fire, aim, crouch, squad orders"],["jet","In the air","Cannon, missiles, flares, throttle"]])Bt("div","mode",e,`<b>${n}</b><span>${s}</span>`).onclick=()=>this.edit(i,()=>this.editPick(t))}edit(t,e){this.clearMenus(),document.body.classList.add("panel");let i=this.game.input,n=this.game.settings,s=this.menu=Bt("div","editor",this.root);i.setLayout(t),i.root.classList.add("editing");let o=i.items[t],a=Bt("div","edbar",s),l=Bt("div","nm",a,"Drag a button"),c=null,h=()=>n.layouts[t]=n.layouts[t]||{},u=m=>{if(!c)return;let p=c.e.getBoundingClientRect(),M=h()[c.key]=Object.assign({x:(p.x+p.width/2)/innerWidth,y:(p.y+p.height/2)/innerHeight,s:1},h()[c.key]);M.s=Math.min(1.8,Math.max(.6,+(M.s+m).toFixed(2))),i.applyLayout(n.layouts)};Bt("div","",a,"Smaller").onclick=()=>u(-.1),Bt("div","",a,"Bigger").onclick=()=>u(.1),Bt("div","",a,"Reset all").onclick=()=>{n.layouts[t]={},i.applyLayout(n.layouts)},Bt("div","ok",a,"Done").onclick=()=>{c&&c.e.classList.remove("sel"),i.root.classList.remove("editing"),i.setLayout("none"),this.game.saveSettings(),e()};let d=null,f=0,g=0;s.addEventListener("pointerdown",m=>{if(m.target!==s||d!==null)return;let p=null,M=1e9;for(let _ of o){let v=_.e.getBoundingClientRect();if(!v.width)continue;let T=v.x+v.width/2,E=v.y+v.height/2,R=Math.abs(m.clientX-T)<v.width/2+10&&Math.abs(m.clientY-E)<v.height/2+10,P=Math.hypot(m.clientX-T,m.clientY-E);R&&P<M&&(M=P,p=_,f=T-m.clientX,g=E-m.clientY)}p&&(c&&c.e.classList.remove("sel"),c=p,c.e.classList.add("sel"),l.textContent=c.name,d=m.pointerId,s.setPointerCapture(d))}),s.addEventListener("pointermove",m=>{if(m.pointerId!==d)return;let p=c.e.getBoundingClientRect(),M=p.width/2,_=p.height/2,v=(E,R,P)=>Math.max(R,Math.min(P,E)),T=h()[c.key]=Object.assign({s:1},h()[c.key]);T.x=v(m.clientX+f,M,innerWidth-M)/innerWidth,T.y=v(m.clientY+g,_,innerHeight-_)/innerHeight,i.applyLayout(n.layouts)});let x=m=>{m.pointerId===d&&(d=null)};s.addEventListener("pointerup",x),s.addEventListener("pointercancel",x)}loading(t){t?this.load=Bt("div","loading",this.root,"Loading"):this.load&&(this.load.remove(),this.load=null)}message(t,e=2,i=""){this.msg.textContent=t,this.msg.className="msg show "+i,this.msgT=e}callout(t){let e=t.indexOf(":"),i=Bt("div","kf",this.feed,`<b>${t.slice(0,e)}</b> ${t.slice(e+1)}`);this.trim(i)}killfeed(t){this.trim(Bt("div","kf",this.feed,t))}trim(t){for(setTimeout(()=>t.remove(),4e3);this.feed.children.length>2;)this.feed.firstChild.remove()}hitmark(t){this.hit.className="hitmark show"+(t?" head":""),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hit.className="hitmark",120)}damageDir(t,e){let i=Math.atan2(t.x,t.z)-e;this.dmg.style.transform=`translate(-50%,-50%) rotate(${-i*180/Math.PI}deg)`,this.dmg.classList.add("show"),clearTimeout(this._dt),this._dt=setTimeout(()=>this.dmg.classList.remove("show"),700)}tick(t){this.msgT>0&&(this.msgT-=t,this.msgT<=0&&(this.msg.className="msg"))}makeRadar(t,e){let i=Bt("canvas","radar",t),n=280,s=n/2,o=s-4;i.width=i.height=n;let a=i.getContext("2d"),l=["#8cc8f5","#ff8068","#f6b91a"];return(c,h,u,d)=>{a.clearRect(0,0,n,n),a.save(),a.beginPath(),a.arc(s,s,o,0,7),a.clip(),a.fillStyle="rgba(16,22,25,0.55)",a.fillRect(0,0,n,n);let f=o/e;if(u){a.save(),a.translate(s,s),a.rotate(h),a.scale(f,f);let m=e*1.05,p=u.img;if(p){let M=p.width/u.size;a.globalAlpha=.8,a.drawImage(p,(d.x-m+u.size/2)*M,(d.z-m+u.size/2)*M,2*m*M,2*m*M,-m,-m,2*m,2*m),a.globalAlpha=1}a.fillStyle=p?"rgba(238,241,238,0.88)":"rgba(238,241,238,0.38)";for(let M of u.prints){let _=M.x0-d.x,v=M.z0-d.z;Math.abs(_)<e*1.2&&Math.abs(v)<e*1.2&&a.fillRect(_,v,M.x1-M.x0,M.z1-M.z0)}a.restore()}else{a.strokeStyle="rgba(185,255,206,0.3)",a.lineWidth=2;for(let m of[.33,.67])a.beginPath(),a.arc(s,s,o*m,0,7),a.stroke()}a.fillStyle="rgba(238,241,238,0.1)",a.beginPath(),a.moveTo(s,s),a.arc(s,s,o,-Math.PI/2-.62,-Math.PI/2+.62),a.fill();let g=Math.sin(h),x=Math.cos(h);for(let m of c){let p=(m.dx*x-m.dz*g)*f,M=(m.dx*g+m.dz*x)*f,_=Math.hypot(p,M),v=o-10;_>v&&(p*=v/_,M*=v/_),a.fillStyle=l[m.team],a.beginPath(),a.arc(s+p,s+M,m.team===2?6:8,0,7),a.fill()}a.fillStyle="#fff",a.beginPath(),a.moveTo(s,s-13),a.lineTo(s-9,s+10),a.lineTo(s,s+5),a.lineTo(s+9,s+10),a.fill(),a.restore(),a.strokeStyle="rgba(238,241,238,0.5)",a.lineWidth=3,a.beginPath(),a.arc(s,s,o,0,7),a.stroke()}}airHud(){let t=Bt("div","hud air",this.root),e='<s class="hz" style="top:0"></s>';for(let h=10;h<=80;h+=10)e+=`<s data-d="${h}" data-y="${-h}"></s><s class="neg" data-d="-${h}" data-y="${h}"></s>`;t.innerHTML=`<div class="ladder"><div data-k="lad">${e}</div></div><div class="seeker"></div>
      <div class="tape left"><b data-k="speed"></b><span>knots</span><span data-k="g"></span></div><div class="tape right"><b data-k="alt"></b><span>metres</span></div>
      <div class="hdg" data-k="hdg"></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div><div class="bandits" data-k="ban"></div><div class="kills" data-k="kills"></div>
      <div class="warnbox" data-k="warn"></div><div class="pipper" data-k="pip"></div><div class="fpm" data-k="fpm"><i></i></div>`;let i={};t.querySelectorAll("[data-k]").forEach(h=>i[h.dataset.k]=h);let n=this.makeRadar(t,6e3),s=[],o=this.game.input.jb,a=[...i.lad.querySelectorAll("[data-y]")],l=0,c=(h,u)=>{h.style.display=u.behind?"none":"",h.style.transform=`translate(${u.x}px,${u.y}px)`};return{set:h=>{Xe(i.speed,h.speed),Xe(i.alt,h.alt),Xe(i.hdg,String(h.hdg).padStart(3,"0")),Xe(i.g,h.g+" G"),o.gun.count(h.ammo),o.msl.count(h.msl),o.flr.count(h.flr),Xe(i.kills,h.kills?h.kills+(h.kills===1?" kill":" kills"):""),Xe(i.ban,h.wave?"Wave "+h.wave:h.left>0?h.left+(h.left===1?" bandit left":" bandits left"):""),i.hp.style.width=h.hp+"%",i.hpb.className="bar"+(h.hp<40?" low":"");let u=h.warn?"Missile":h.pullup?"Pull up":h.stall?"Stall":"";Xe(i.warn,u),i.warn.className="warnbox"+(u?" on":"")},ladder:(h,u,d)=>{if(Math.abs(d-l)>.05){l=d;for(let f of a)f.style.top=f.dataset.y*d+"px"}i.lad.style.transform=`rotate(${h}rad) translateY(${u*d}px)`},pipper:h=>c(i.pip,h),fpm:h=>c(i.fpm,h),targets:h=>{for(;s.length<h.length;)s.push(Bt("div","tbox",t,"<span></span>"));s.forEach((u,d)=>{let f=h[d];if(!f){u.style.display="none";return}u.style.display="";let g=f.x,x=f.y,m=innerWidth,p=innerHeight,M=f.behind||g<0||x<0||g>m||x>p;if(M){let _=g-m/2,v=x-p/2;f.behind&&(_=-_,v=-v);let T=Math.atan2(v,_);g=m/2+Math.cos(T)*p*.58,x=p/2+Math.sin(T)*p*.34,u.style.setProperty("--a",T+Math.PI/2+"rad")}u.className="tbox"+(M?" off":"")+(f.lock===2?" locked":f.lock===1?" seek":"")+(f.sel?" sel":"")+(f.dead?" dead":""),u.style.transform=`translate(${g}px,${x}px)`,Xe(u.firstChild,(f.dist/1e3).toFixed(1)+" km")})},radar:n,remove:()=>t.remove()}}groundHud(){let t=Bt("div","hud gnd",this.root),e="";for(let a=-360;a<=720;a+=15){let l=(a%360+360)%360,c={0:"N",90:"E",180:"S",270:"W"}[l];e+=`<span class="${c?"cdl":l%45?"tk":""}">${c||(l%45?"":l)}</span>`}t.innerHTML=`<div class="vignette" data-k="vig"></div><div class="suppfx" data-k="sup"></div>
      <div class="xhair" data-k="x"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="compass"><div class="cstrip" data-k="strip">${e}</div><div class="cmark"></div></div>
      <div class="force" data-k="force"><span class="u" data-k="us"></span><div><i data-k="ub"></i><i data-k="tb"></i></div><span class="t" data-k="them"></span></div>
      <div class="roster" data-k="ros"></div><div class="kills" data-k="kills"></div>
      <div class="vitals"><div class="row"><b data-k="ammo"></b><small data-k="res"></small></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div></div>
      <div class="relbar bar" data-k="rel"><i data-k="relf"></i></div>
      <div class="downbox" data-k="down"><b data-k="dt"></b><span data-k="ds"></span></div>`;let i={};t.querySelectorAll("[data-k]").forEach(a=>i[a.dataset.k]=a);let n=this.makeRadar(t,110),s=[],o=this.game.input.gb;return{set:a=>{i.x.style.setProperty("--s",Math.min(60,a.spread)+"px"),i.x.style.display=a.ads||a.dead||a.downed?"none":"",i.strip.style.transform=`translateX(${-(a.heading+360)*(40/15)}px)`,Xe(i.ammo,a.ammo),Xe(i.res,a.reserve),i.ammo.className=a.ammo<=6?"low":"",o.nade.count(a.nades),o.crouch.icon(a.crouch?"stand":"crouch"),o.ads.e.classList.toggle("cur",a.ads),i.hp.style.width=a.hp+"%",i.hpb.className="bar"+(a.hp<35?" low":""),i.force.className="force"+(a.battle?"":" wv"),a.battle?(Xe(i.us,a.battle.us),Xe(i.them,a.battle.them),i.ub.style.flex=a.battle.us,i.tb.style.flex=a.battle.them):(Xe(i.us,"Wave "+a.wave),Xe(i.them,a.enemies+" left")),Xe(i.kills,a.kills?a.kills+(a.kills===1?" kill":" kills"):"");let l=a.revProg>0?a.revProg:a.reload;i.rel.style.display=l>0?"":"none",l>0&&(i.relf.style.width=l*100+"%"),i.vig.style.opacity=a.dead?.85:a.downed?.75:Math.max(0,(60-a.hp)/60)*.8,i.sup.style.opacity=Math.min(.9,a.supp*1.1),i.down.style.display=a.downed?"":"none",a.downed&&(Xe(i.dt,"Wounded, "+a.bleed+" s"),Xe(i.ds,a.beingRevived?"You are being patched up":"Hold on, a squadmate is coming"));let c=a.roster.map(h=>`<div class="rm ${h.state}">${h.name}</div>`).join("");i.ros._h!==c&&(i.ros._h=c,i.ros.innerHTML=c)},radar:n,markers:a=>{for(;s.length<a.length;)s.push(Bt("div","cmk",t,"<span></span>"));s.forEach((l,c)=>{let h=a[c];if(!h||h.behind){l.style.display="none";return}l.style.display="",l.style.opacity=h.a,l.className="cmk"+(h.order?" ord":""),l.style.transform=`translate(${h.x}px,${h.y}px)`,Xe(l.firstChild,h.d+" m")})},remove:()=>t.remove()}}};function Rs(r=1){let t=new Uint8Array(512),e=new Uint8Array(256);for(let h=0;h<256;h++)e[h]=h;let i=r>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let h=255;h>0;h--){let u=Math.floor(n()*(h+1)),d=e[h];e[h]=e[u],e[u]=d}for(let h=0;h<512;h++)t[h]=e[h&255];let s=(h,u,d)=>{switch(h&7){case 0:return u+d;case 1:return-u+d;case 2:return u-d;case 3:return-u-d;case 4:return u;case 5:return-u;case 6:return d;default:return-d}},o=h=>h*h*h*(h*(h*6-15)+10);function a(h,u){let d=Math.floor(h)&255,f=Math.floor(u)&255,g=h-Math.floor(h),x=u-Math.floor(u),m=o(g),p=o(x),M=t[t[d]+f],_=t[t[d]+f+1],v=t[t[d+1]+f],T=t[t[d+1]+f+1],E=s(M,g,x)+m*(s(v,g-1,x)-s(M,g,x)),R=s(_,g,x-1)+m*(s(T,g-1,x-1)-s(_,g,x-1));return(E+p*(R-E))*.7071}function l(h,u,d=5,f=2,g=.5){let x=1,m=1,p=0,M=0;for(let _=0;_<d;_++)p+=x*a(h*m,u*m),M+=x,x*=g,m*=f;return p/M}function c(h,u,d=5){let f=1,g=1,x=0,m=0;for(let p=0;p<d;p++){let M=1-Math.abs(a(h*g,u*g));x+=f*M*M,m+=f,f*=.5,g*=2}return x/m}return{noise:a,fbm:l,ridged:c,rnd:n}}function Vn(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ux(){let r=document.createElement("canvas");r.width=r.height=64;let t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Ui(r)}var Zo=class{constructor(t,e,i){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.rgb=new Float32Array(t*3),this.drag=new Float32Array(t),this.rise=new Float32Array(t);let n=new Ce;n.setAttribute("position",new ye(this.pos,3).setUsage(Do)),n.setAttribute("color",new ye(this.col,4).setUsage(Do)),n.setAttribute("size",new ye(this.size,1).setUsage(Do));let s=new ai({uniforms:{map:{value:i},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform sampler2D map; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }",transparent:!0,depthWrite:!1,blending:e?yn:mn});this.points=new mo(n,s),this.points.frustumCulled=!1,n.setDrawRange(0,0)}emit(t,e,i,n,s,o,a=1,l=.5,c=0){let h=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[h*3]=t.x,this.pos[h*3+1]=t.y,this.pos[h*3+2]=t.z,this.vel[h*3]=e.x,this.vel[h*3+1]=e.y,this.vel[h*3+2]=e.z,this.life[h]=0,this.maxLife[h]=i,this.s0[h]=n,this.s1[h]=s,this.a0[h]=a,this.rgb[h*3]=o.r,this.rgb[h*3+1]=o.g,this.rgb[h*3+2]=o.b,this.drag[h]=l,this.rise[h]=c}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){this.copy(this.n-1,e),this.n--;continue}let n=Math.exp(-this.drag[e]*t);this.vel[e*3]*=n,this.vel[e*3+1]=this.vel[e*3+1]*n+this.rise[e]*t,this.vel[e*3+2]*=n,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let s=this.life[e]/this.maxLife[e];this.size[e]=this.s0[e]+(this.s1[e]-this.s0[e])*s,this.col[e*4]=this.rgb[e*3],this.col[e*4+1]=this.rgb[e*3+1],this.col[e*4+2]=this.rgb[e*3+2],this.col[e*4+3]=this.a0[e]*(1-s)*Math.min(1,s*12+.3),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=i.attributes.size.needsUpdate=!0}copy(t,e){for(let i=0;i<3;i++)this.pos[e*3+i]=this.pos[t*3+i],this.vel[e*3+i]=this.vel[t*3+i],this.rgb[e*3+i]=this.rgb[t*3+i];this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.s0[e]=this.s0[t],this.s1[e]=this.s1[t],this.a0[e]=this.a0[t],this.drag[e]=this.drag[t],this.rise[e]=this.rise[t]}clear(){this.n=0,this.points.geometry.setDrawRange(0,0)}},Cs=class{constructor(t,e,i){this.max=t,this.list=[];let n=new Le(i,i,1);n.translate(0,0,.5),this.mesh=new _i(n,new ii({color:e,transparent:!0,opacity:.95,blending:yn,depthWrite:!1,fog:!1}),t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new le,this.q=new Pe,this.s=new I,this.z=new I(0,0,-1)}sync(t){let e=0;for(let i of t){if(!i.tracer||e>=this.max)continue;let n=i.vel.length();n<1||(this.q.setFromUnitVectors(this.z,this.s.copy(i.vel).divideScalar(n)),this.s.set(1,1,Math.min(i.len||30,n*.03)),this.m.compose(i.pos,this.q,this.s),this.mesh.setMatrixAt(e++,this.m))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},Is=class{constructor(t){let e=ux();this.fire=new Zo(2500,!0,e),this.smoke=new Zo(3e3,!1,e),t.add(this.smoke.points,this.fire.points),this.tmp=new I,this.c=new Vt,this.shake=0,this.debMax=180,this.deb=[],this.debMesh=new _i(new Le(1,1,1),new _e({color:3814704}),this.debMax),this.debMesh.count=0,this.debMesh.frustumCulled=!1,t.add(this.debMesh),this.m4=new le,this.q=new Pe,this.e=new ke,this.sv=new I;let i=new wo(.82,1,40);i.rotateX(-Math.PI/2),this.rings=[];for(let c=0;c<6;c++){let h=new Kt(i,new ii({color:16773853,transparent:!0,opacity:0,depthWrite:!1,side:je,fog:!1}));h.visible=!1,t.add(h),this.rings.push({m:h,t:1,max:1,size:1})}let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(15,12,10,0.95)"),o.addColorStop(.55,"rgba(25,20,16,0.7)"),o.addColorStop(1,"rgba(30,25,20,0)"),s.fillStyle=o,s.fillRect(0,0,64,64);let a=new Ui(n),l=new vi(1,1);l.rotateX(-Math.PI/2),this.scorch=[],this.scorchI=0;for(let c=0;c<24;c++){let h=new Kt(l,new ii({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.visible=!1,t.add(h),this.scorch.push(h)}}setGround(t){this.groundFn=t}addShake(t,e,i){let n=t.distanceTo(i);this.shake=Math.min(1.5,this.shake+e*30/(10+n*n*.05))}setScale(t,e){let i=t/(2*Math.tan(e*Math.PI/360));this.fire.points.material.uniforms.scale.value=i,this.smoke.points.material.uniforms.scale.value=i}update(t){this.fire.update(t),this.smoke.update(t),this.shake*=Math.exp(-t*4);let e=0;for(let i=this.deb.length-1;i>=0;i--){let n=this.deb[i];if(n.life-=t,n.life<=0){this.deb.splice(i,1);continue}if(n.vel.y-=9.81*t,n.pos.addScaledVector(n.vel,t),n.rot.x+=n.spin.x*t,n.rot.y+=n.spin.y*t,this.groundFn){let s=this.groundFn(n.pos.x,n.pos.z)+n.s*.4;n.pos.y<s&&(n.pos.y=s,n.vel.y*=-.3,n.vel.x*=.5,n.vel.z*=.5,n.spin.multiplyScalar(.5))}}for(let i of this.deb){if(e>=this.debMax)break;this.e.set(i.rot.x,i.rot.y,0),this.q.setFromEuler(this.e),this.sv.setScalar(i.s*Math.min(1,i.life*2)),this.m4.compose(i.pos,this.q,this.sv),this.debMesh.setMatrixAt(e++,this.m4)}this.debMesh.count=e,this.debMesh.instanceMatrix.needsUpdate=!0;for(let i of this.rings){if(i.t>=i.max){i.m.visible=!1;continue}i.t+=t;let n=i.t/i.max;i.m.scale.setScalar(i.size*(.5+n*9)),i.m.material.opacity=.55*(1-n)*(1-n)}}clear(){this.fire.clear(),this.smoke.clear(),this.deb.length=0,this.debMesh.count=0}rand(t,e){return t.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}explosion(t,e=1,i=null,n={}){let s=this.tmp,o=this.c,a=n.ground;o.setRGB(1,.92,.75),this.fire.emit(t,s.set(0,0,0),.12,18*e,30*e,o,1,0);for(let l=0;l<30*e;l++)this.rand(s,46*e),a&&(s.y=Math.abs(s.y)*.8),i&&s.addScaledVector(i,.3),o.setHSL(.05+Math.random()*.07,1,.45+Math.random()*.25),this.fire.emit(t,s,.35+Math.random()*.5,3.5*e,11*e,o,1,3.2);for(let l=0;l<16*e;l++)this.rand(s,170*e),a&&(s.y=Math.abs(s.y)),o.setRGB(1,.78,.4),this.fire.emit(t,s,.45+Math.random()*.4,.9,.3,o,1,1.2,-9);for(let l=0;l<22*e;l++){this.rand(s,22*e),a&&(s.y=Math.abs(s.y)*.6+4*e),i&&s.addScaledVector(i,.15);let c=.12+Math.random()*.18;o.setRGB(c,c*.95,c*.9),this.smoke.emit(t,s,4+Math.random()*5,5*e,22*e,o,.8,.9,1.6)}if(a){for(let u=0;u<26*e;u++){let d=Math.random()*Math.PI*2,f=(20+Math.random()*18)*e;s.set(Math.cos(d)*f,1+Math.random()*2,Math.sin(d)*f),o.setRGB(.55,.5,.42),this.smoke.emit(t,s,2.5+Math.random()*2,2.5*e,10*e,o,.55,2.2,.3)}for(let u=0;u<14*e&&this.deb.length<this.debMax;u++)this.deb.push({pos:t.clone(),vel:this.rand(new I,26*e).setY((8+Math.random()*16)*e),rot:new I(Math.random()*6,Math.random()*6,0),spin:this.rand(new I,18),s:.12+Math.random()*.35*e,life:4+Math.random()*3});let l=this.rings.find(u=>u.t>=u.max)||this.rings[0];l.t=0,l.max=.45,l.size=e,l.m.position.set(t.x,t.y+.3,t.z),l.m.visible=!0;let c=this.scorch[this.scorchI++%this.scorch.length],h=this.groundFn?this.groundFn(t.x,t.z):t.y;c.position.set(t.x,h+.06,t.z),c.scale.setScalar(5*e+Math.random()*2),c.rotation.y=Math.random()*6,c.visible=!0}n.cam&&this.addShake(t,e,n.cam)}smallBlast(t,e=1){let i=this.tmp,n=this.c;for(let s=0;s<10;s++)this.rand(i,8*e),n.setHSL(.07,1,.55),this.fire.emit(t,i,.25,1.2*e,3*e,n,1,3);for(let s=0;s<12;s++)this.rand(i,5*e),i.y=Math.abs(i.y),n.setRGB(.35,.32,.28),this.smoke.emit(t,i,1.6,1.5*e,6*e,n,.7,1.5,.8)}smokeScreen(t,e){for(let i=0;i<3;i++){let n=Math.random()*6.283,s=Math.sqrt(Math.random())*e*.75,o=.72+Math.random()*.14;this.c.setRGB(o,o,o),this.sv.set(t.x+Math.cos(n)*s,t.y+.5+Math.random()*e*.45,t.z+Math.sin(n)*s),this.smoke.emit(this.sv,this.rand(this.tmp,.7),5.5,e*1.3,e*2.3,this.c,1.5,.6,.05)}}trailSmoke(t,e,i=.5,n=.85){this.c.setRGB(n,n,n),this.smoke.emit(t,this.rand(this.tmp,1.5),2.2,e,e*3.5,this.c,i,.5,.5)}trailFire(t,e){this.c.setHSL(.08,1,.6),this.fire.emit(t,this.rand(this.tmp,3),.18,e,e*.4,this.c,1,1)}flareGlow(t){this.c.setRGB(1,.85,.6),this.fire.emit(t,this.rand(this.tmp,2),.12,6,2,this.c,1,1)}dust(t,e=1,i="dirt"){let n=this.tmp,s=i==="wall"?[.72,.68,.6]:[.5,.44,.34];for(let o=0;o<6;o++)this.rand(n,3*e),n.y=Math.abs(n.y)*1.8,this.c.setRGB(s[0],s[1],s[2]),this.smoke.emit(t,n,.7+Math.random()*.5,.2*e,1*e,this.c,.65,3,-2);for(let o=0;o<3;o++)this.rand(n,6*e),n.y=Math.abs(n.y)*2+2,this.c.setRGB(s[0]*.7,s[1]*.7,s[2]*.7),this.fire.points&&this.smoke.emit(t,n,.5,.08*e,.08*e,this.c,1,.5,-9.8)}spark(t){for(let e=0;e<4;e++)this.rand(this.tmp,8),this.c.setRGB(1,.8,.4),this.fire.emit(t,this.tmp,.15,.25,.1,this.c,1,2)}blood(t){for(let e=0;e<5;e++)this.rand(this.tmp,2.5),this.c.setRGB(.45,.04,.03),this.smoke.emit(t,this.tmp,.5,.15,.5,this.c,.9,3,-6)}muzzle(t,e=1,i=null,n=!0){this.c.setRGB(1,.78,.4),this.fire.emit(t,this.tmp.set(0,0,0),.045,.55*e,.9*e,this.c,1,0),i&&(this.c.setRGB(1,.6,.25),this.fire.emit(t,this.tmp.copy(i).multiplyScalar(6),.04,.35*e,.5*e,this.c,1,0)),n&&(this.c.setRGB(.6,.6,.6),this.smoke.emit(t,this.rand(this.tmp,.6).setY(.5),.8,.16*e,.6*e,this.c,.25,1.5,.4))}};var sn=9.81,dx=1.94384,xe={x:-1800,z:1200,len:2600,wid:45,h:40},Ne=(r,t,e)=>r<t?t:r>e?e:r,Su=(r,t,e)=>{let i=Ne((e-r)/(t-r),0,1);return i*i*(3-2*i)},Fe=new I,Fi=new I,Gn=new I,li=new Pe,Ko=new Pe,Eu=new I(1,0,0),Jo=new I(0,1,0),fx=new I(0,0,1),fr=class{constructor(t,e,i,n=i?0:1){this.mode=t,this.isPlayer=i,this.team=n,this.mesh=pu(e),t.scene.add(this.mesh),this.pos=new I,this.vel=new I,this.q=new Pe,this.fwd=new I,this.up=new I,this.right=new I,this.inp={pitch:0,roll:0,yaw:0,throttle:.75},this.reset()}reset(){this.hp=100,this.alive=!0,this.dead=!1,this.deadT=0,this.grounded=!1,this.missiles=6,this.flares=30,this.ammo=510,this.gunT=0,this.flareT=0,this.g=1,this.stall=!1,this.spin=new I,this.mesh.visible=!0,this.mesh.userData.missiles.forEach(t=>t.visible=!0),this.lastHitBy=null,this.smokeT=0}place(t,e,i){this.pos.copy(t),this.q.setFromAxisAngle(Jo,e),this.updateAxes(),this.vel.copy(this.fwd).multiplyScalar(i),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q)}updateAxes(){this.fwd.set(0,0,-1).applyQuaternion(this.q),this.up.set(0,1,0).applyQuaternion(this.q),this.right.set(1,0,0).applyQuaternion(this.q)}get speed(){return this.vel.length()}groundAt(t,e){return Math.max(this.mode.terrain.height(t,e),0)}physics(t){let e=this.inp,i=Math.max(this.speed,.1),n=Ne((i-45)/70,0,1);this.stall=!this.grounded&&i<58;let s=e.pitch,o=e.roll,a=e.yaw;this.dead&&(s=.2,o=this.spin.x,a=.3);let l=this.grounded?s*1.2:s*Math.min(1.4*(.3+.7*n),9.5*sn/i),c=-o*3.3*(.35+.65*n),h=-a*.4*(.3+.7*n);if(this.grounded?(li.setFromAxisAngle(Jo,(-o*.5+-a*.4)*Ne(i/30,0,1)*t),this.q.premultiply(li),s>0&&i>70&&(li.setFromAxisAngle(Eu,l*.5*t),this.q.multiply(li))):(li.setFromAxisAngle(Eu,l*t),this.q.multiply(li),li.setFromAxisAngle(fx,c*t),this.q.multiply(li),li.setFromAxisAngle(Jo,h*t),this.q.multiply(li)),this.updateAxes(),!this.grounded){let _=Fe.copy(this.vel).divideScalar(i),v=(this.stall?1.6:.25)*t;li.setFromUnitVectors(this.fwd,_),Ko.identity().slerp(li,Ne(v,0,1)),this.q.premultiply(Ko)}this.q.normalize(),this.updateAxes();let u=e.throttle>.92&&!this.dead,d=this.dead?0:Math.min(e.throttle,.92)/.92*6.8+(u?5.2:0),f=74e-6*i*i*(this.grounded&&e.throttle<.05?3:1),g=Fi.copy(this.vel);this.vel.addScaledVector(this.fwd,d*t),this.vel.addScaledVector(Fe.copy(this.vel).normalize(),-f*t),this.grounded||(this.vel.y-=sn*t,this.dead||this.vel.addScaledVector(this.up,sn*Math.max(0,this.up.y)*n*n*t));let x=this.vel.length();if(x>1&&!this.grounded){let _=Fe.copy(this.vel).divideScalar(x),v=Math.acos(Ne(_.dot(this.fwd),-1,1)),T=(this.dead?.2:3.2)*n*n+.05,E=Math.min(v,v*(1-Math.exp(-T*t)));v>1e-5&&(Gn.crossVectors(_,this.fwd).normalize(),li.setFromAxisAngle(Gn,E),this.vel.applyQuaternion(li),this.vel.multiplyScalar(1-E*.12))}let m=g.sub(this.vel).multiplyScalar(-1/t);if(m.y+=sn,this.g+=(m.dot(this.up)/sn-this.g)*Ne(t*6,0,1),this.grounded){let _=this.vel.dot(this.fwd),v=e.throttle<.05?6:.4,T=Math.max(0,_-Math.sign(_)*v*t);this.vel.copy(this.fwd).multiplyScalar(T),this.vel.y=Math.max(0,this.vel.y);let E=new ke().setFromQuaternion(this.q,"YXZ");E.z*=Math.exp(-6*t),E.x<0&&(E.x=0),this.q.setFromEuler(E),E.x>.06&&T>75&&(this.grounded=!1)}this.pos.addScaledVector(this.vel,t);let p=this.groundAt(this.pos.x,this.pos.z),M=1.7;if(this.pos.y<p+M){let _=Math.abs(this.pos.x-xe.x)<xe.wid/2+5&&Math.abs(this.pos.z-xe.z)<xe.len/2,v=new ke().setFromQuaternion(this.q,"YXZ");!this.dead&&_&&this.vel.y>-7&&Math.abs(v.z)<.4&&v.x>-.08&&v.x<.4?(this.pos.y=p+M,this.grounded||this.mode.onLand(this),this.grounded=!0,this.vel.y=0):(this.pos.y=p+M,this.crash())}this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q),mu(this.mesh,this.dead?0:e.throttle,u,this.mode.time),this.ab=u,this.smokeT-=t,(this.hp<55||this.dead)&&this.smokeT<=0&&(this.smokeT=this.dead?.03:.06,Fe.copy(this.fwd).multiplyScalar(6).negate().add(this.pos),this.mode.fx.trailSmoke(Fe,this.dead?6:3.5,this.dead?.8:.45,this.dead?.15:.35),(this.dead||this.hp<25)&&this.mode.fx.trailFire(Fe,this.dead?5:3))}damage(t,e){this.dead||(this.hp-=t,this.lastHitBy=e,this.isPlayer&&window.buzz&&window.buzz(t>30?250:30),this.hp<=0&&this.kill(e))}kill(t){this.dead||(this.hp=0,this.dead=!0,this.spin.x=(Math.random()<.5?-1:1)*(.5+Math.random()*.8),this.mode.fx.explosion(this.pos,1.2,this.vel,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,1.6),this.mode.onKill(this,t))}crash(){this.alive&&(this.alive=!1,this.dead=!0,this.mesh.visible=!1,this.vel.set(0,0,0),this.mode.fx.explosion(this.pos,2,null,{ground:!0,cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,2.2),this.hp>0&&(this.hp=0,this.mode.onKill(this,this.lastHitBy)),this.mode.onCrash(this))}fireGun(t){if(this.gunT-=t,this.gunT>0||this.ammo<=0||this.dead)return!1;this.gunT=.05,this.ammo=Math.max(0,this.ammo-5);let e=.004;Fe.copy(this.fwd).add(Fi.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)).normalize();let i=Fi.copy(this.pos).addScaledVector(this.fwd,8).addScaledVector(this.right,.9);return this.mode.bullets.push({pos:i.clone(),prev:i.clone(),vel:Fe.clone().multiplyScalar(1050).add(this.vel),life:2.2,owner:this,tracer:!0,len:26}),this.mode.fx.muzzle(i,2.5),!0}fireMissile(t){if(this.missiles<=0||this.dead)return!1;this.missiles--;let e=this.mesh.userData.missiles[this.missiles];e&&(e.visible=!1);let i=new Sc(this.mode,this,t);return i.pos.copy(e?e.getWorldPosition(Fe):this.pos).addScaledVector(this.up,-.6),i.vel.copy(this.vel).addScaledVector(this.up,-6),this.mode.missiles.push(i),this.mode.audio.launch(),!0}dropFlares(){if(!(this.flares<=0||this.dead||this.flareT>0)){this.flareT=.35,this.flares-=2;for(let t of[-1,1]){let e={pos:this.pos.clone().addScaledVector(this.fwd,-6),vel:this.vel.clone().multiplyScalar(.6).addScaledVector(this.right,t*22).addScaledVector(this.up,-14),life:3.5,owner:this,isFlare:!0};this.mode.flares.push(e);for(let i of this.mode.missiles)i.target===this&&i.pos.distanceTo(this.pos)<3500&&Math.random()<.42&&(i.target=e)}this.mode.audio.flare()}}},Sc=class{constructor(t,e,i){this.mode=t,this.owner=e,this.target=i,this.pos=new I,this.vel=new I,this.life=14,this.burn=3.2,this.minD=1e9,this.armed=.35,this.mesh=gu(),t.scene.add(this.mesh)}update(t){this.life-=t,this.armed-=t;let e=this.vel.length(),i=Fe.copy(this.vel).divideScalar(Math.max(e,1));this.burn>0&&(this.burn-=t,this.vel.addScaledVector(i,260*t)),this.vel.addScaledVector(i,-22e-5*e*e*t),this.vel.y-=sn*t*.3;let n=this.target;if(n&&(n.isFlare?n.life>0:!n.dead)){let s=Fi.copy(n.pos).sub(this.pos),o=s.length();if(i.dot(s)/o<Math.cos(1.1))this.target=null;else if(this.armed<.15){let a=Gn.copy(n.vel).sub(this.vel),l=new I().crossVectors(s,a).divideScalar(Math.max(o*o,1)),c=new I().crossVectors(l,this.vel).multiplyScalar(4.2);c.addScaledVector(i,-c.dot(i));let h=38*sn;if(c.length()>h&&c.setLength(h),this.vel.addScaledVector(c,t),n.isFlare){if(o<10)return this.detonate(null,99)}else if(o<this.minD&&(this.minD=o),o<12||o>this.minD+2&&this.minD<26)return this.detonate(n,Math.min(o,this.minD))}}return this.pos.addScaledVector(this.vel,t),this.mesh.position.copy(this.pos),this.mesh.quaternion.setFromUnitVectors(Fi.set(0,0,-1),Fe.copy(this.vel).normalize()),this.burn>0&&(this.mode.fx.trailSmoke(this.pos,1.8,.55,.92),this.mode.fx.trailFire(this.pos,1.6)),this.pos.y<Math.max(this.mode.terrain.height(this.pos.x,this.pos.z),0)||this.life<=0?this.detonate(null,99):!0}detonate(t,e){return this.mode.fx.explosion(this.pos,.6,null,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,.9),t&&!t.dead&&t.damage(e<10?110:75,this.owner),this.mode.scene.remove(this.mesh),!1}},jo=class{constructor(t,e){this.d=new I,this.t1=new I,this.t2=new I,this.t3=new I,this.ac=t,this.skill=e,this.lock=0,this.mslCd=6+Math.random()*6,this.jinkT=0,this.jink=0,this.target=null,this.reTarget=0}update(t,e){let i=this.ac,n=i.inp;if(i.dead)return;if(this.reTarget-=t,!this.target||this.target.dead||this.reTarget<=0){this.reTarget=4;let v=null,T=1e9;for(let E of e.planes)if(E.team!==i.team&&!E.dead){let R=E.pos.distanceTo(i.pos);R<T&&(T=R,v=E)}this.target=v}let s=this.target,o=this.t1,a=this.t2,l=this.t3,c=this.d.set(0,.15,0).add(i.fwd).normalize(),h=.85,u=!1;if(s){let v=o.copy(s.pos).sub(i.pos),T=v.length(),E=T/(i.speed+1050),R=a.copy(s.pos).addScaledVector(s.vel,E*.95).sub(i.pos);c.copy(T<1600?R:v).normalize();let P=Math.acos(Ne(i.fwd.dot(c),-1,1));h=T>1800||i.speed<190?1:.88,T<950&&P<.05*(1.2-this.skill*.4)&&T>60&&(u=!0);let w=Math.acos(Ne(i.fwd.dot(v.normalize()),-1,1));T>700&&T<3800&&w<.35?this.lock+=t:this.lock=Math.max(0,this.lock-t*2),this.mslCd-=t,this.lock>2.2&&this.mslCd<=0&&i.missiles>4-Math.round(this.skill*2)&&(i.fireMissile(s),this.mslCd=14+Math.random()*10,this.lock=0)}let d=null;for(let v of e.missiles)if(v.target===i&&v.pos.distanceTo(i.pos)<2200){d=v;break}if(d){Math.random()<t*(1.5+this.skill*2)&&i.dropFlares();let v=o.copy(i.pos).sub(d.pos).normalize();c.crossVectors(v,Jo).normalize(),c.dot(i.fwd)<0&&c.negate(),c.y-=.1,c.normalize(),h=1,u=!1}if(this.jinkT-=t,this.jinkT<=0&&(this.jinkT=1.5+Math.random()*2,this.jink=(Math.random()-.5)*2),s&&!d){let v=o.copy(i.pos).sub(s.pos);v.length()<1500&&s.fwd.dot(v.normalize())>.9&&i.fwd.dot(s.fwd)>.3&&(c.addScaledVector(i.right,this.jink*.8).normalize(),h=1)}let f=l.copy(i.pos).addScaledVector(i.vel,5),g=Math.min(i.pos.y-i.groundAt(i.pos.x,i.pos.z),f.y-i.groundAt(f.x,f.z));(g<420||i.pos.y<250)&&(c.y=Math.max(c.y,.6*(1-g/420)+.25),c.normalize()),i.pos.y>5500&&(c.y=Math.min(c.y,-.2),c.normalize());let x=Math.hypot(i.pos.x,i.pos.z);x>6500&&(c.x-=i.pos.x/x,c.z-=i.pos.z/x,c.normalize()),Ko.copy(i.q).invert();let m=Fi.copy(c).applyQuaternion(Ko),p=Math.atan2(m.x,Math.max(m.y,-.2)+.05),M=.6+this.skill*.6;n.roll+=(Ne(p*2.2,-1,1)-n.roll)*Ne(t*5*M,0,1);let _=Math.atan2(m.y,-m.z);n.pitch+=(Ne(_*3+(Math.abs(p)<.6?.1:0),-.4,1)-n.pitch)*Ne(t*5*M,0,1),n.yaw=Ne(m.x*2,-1,1)*.5,n.throttle=h,u&&i.fireGun(t)&&(this.gs=(this.gs||0)+1)%2===0&&i.pos.distanceTo(e.camera.position)<2500&&e.audio.cannon(i.pos)}},px={easy:.1,normal:.35,hard:.7},Ec={type:"battle",wingmen:1,enemies:3,skill:"normal"},Wn=class{constructor(t,e){this.game=t,this.opts=e,this.setup=Object.assign({},Ec,e.setup),this.audio=t.audio,this.input=t.input,this.time=0;let i=this.scene=new Ms,n=t.settings.quality==="high";this.camera=new $e(65,1,1,6e4);let s=new I(.45,.55,-.35).normalize();i.add(zo(4029398,12243948,s)),i.fog=new _s(12243948,2500,n?26e3:18e3),Fo(i,s,2.6);let o=Rs(7),a=(d,f)=>{let g=o.fbm(d/2600,f/2600,5),x=o.ridged(d/1700+5,f/1700+5,4),m=g*650+150+Math.max(0,g+.2)*x*1250;m-=Su(5200,7600,Math.hypot(d,f))*900;let p=Math.max(0,Math.abs(d-xe.x)-160),M=Math.max(0,Math.abs(f-xe.z)-xe.len/2-250),_=Su(0,600,Math.hypot(p,M));return xe.h*(1-_)+m*_},l=(d,f,g,x,m)=>{let p=o.noise(f/90,x/90)*.04;g<6?d.setRGB(.76+p,.7+p,.52):m<.78||g>900?d.setRGB(.42+p,.4+p,.37+p):d.setRGB(.25+p+g*8e-5,.4+p-g*1e-4,.18+p),g>1150&&m>.7&&d.setRGB(.92,.94,.97)};this.terrain=new Mn({size:16e3,segments:n?256:180,heightFn:a,colorFn:l}),i.add(this.terrain.mesh);let c=new Kt(new vi(8e4,8e4),new So({color:3042454,shininess:80,specular:8956620,transparent:!0,opacity:.92}));c.rotation.x=-Math.PI/2,c.position.y=.5,i.add(c);let h=Vn(3),u=ko(n?4e3:2e3,d=>{let f=(d()-.5)*12e3,g=(d()-.5)*12e3,x=this.terrain.height(f,g);return x<15||x>700||Math.abs(f-xe.x)<300&&Math.abs(g-xe.z)<1700?null:o.fbm(f/900,g/900,3)>.05?{x:f,y:x,z:g}:null},h,[3,5.5]);i.add(u.group),this.buildAirfield(),this.fx=new Is(i),this.fx.setGround((d,f)=>Math.max(this.terrain.height(d,f),0)),this.tracers=new Cs(300,16765562,.35),i.add(this.tracers.mesh),this.bullets=[],this.missiles=[],this.flares=[],this.planes=[],this.flareMesh=new Se,i.add(this.flareMesh),this.player=new fr(this,"player",!0),this.planes.push(this.player),this.pilots=[],this.wave=0,this.kills=0,this.waveT=0,this.respawnT=0,this.camMode=0,this.camPos=new I,this.camInit=!1,this.lockT=0,this.lockTarget=null,this.selIdx=0,this.selTarget=null,this.spawnPlayer(),this.hud=t.ui.airHud(),t.input.setLayout("jet"),t.input.setTilt(t.settings.control==="tilt"),this.audio.engineOn(),e.combat?this.nextWave():e.backdrop||this.game.ui.message(e.runway?"Full throttle, then pull up gently":"Free flight",4)}buildAirfield(){let t=document.createElement("canvas");t.width=64,t.height=1024;let e=t.getContext("2d");e.fillStyle="#3b3d40",e.fillRect(0,0,64,1024),e.fillStyle="#e8e8e0";for(let a=0;a<1024;a+=64)e.fillRect(30,a,4,34);e.fillRect(2,0,3,1024),e.fillRect(59,0,3,1024);for(let a=0;a<6;a++)e.fillRect(8+a*8,6,5,40),e.fillRect(8+a*8,978,5,40);let i=new Ui(t);i.anisotropy=4;let n=new Kt(new vi(xe.wid,xe.len),new _e({map:i}));n.rotation.x=-Math.PI/2,n.position.set(xe.x,xe.h+.15,xe.z),this.scene.add(n);let s=new Kt(new vi(160,500),new _e({color:5593180}));s.rotation.x=-Math.PI/2,s.position.set(xe.x+130,xe.h+.1,xe.z),this.scene.add(s);for(let a=0;a<4;a++){let l=hr(40,30,12,9278102,7106934);l.position.set(xe.x+210,xe.h,xe.z-180+a*120),l.rotation.y=Math.PI/2,this.scene.add(l)}let o=hr(8,8,26,13223613,5593438);o.position.set(xe.x+120,xe.h,xe.z+320),this.scene.add(o)}spawnPlayer(){let t=this.player;t.reset(),t.grounded=!1,this.opts.runway&&!this.opts.combat?(t.place(new I(xe.x,xe.h+1.7,xe.z+xe.len/2-120),0,0),t.grounded=!0,t.inp.throttle=0,this.input.throttle.value=0):(t.place(new I(xe.x,1400,xe.z+1500),0,220),t.inp.throttle=.8,this.input.throttle.value=.8),this.input.throttle.draw(),t.mesh.userData.missiles.forEach(e=>e.visible=!0),this.camInit=!1}nextWave(){this.wave++;let t=this.setup,e=t.type==="waves",i=Math.min(e?t.enemies+this.wave-1:t.enemies,10);this.game.ui.message(e?`Wave ${this.wave}, ${i} bandits`:`${1+t.wingmen} against ${i}`,3.5);let n=this.planes.filter(o=>o.team===0&&!o.isPlayer&&!o.dead).length;for(let o=n;o<t.wingmen;o++){let a=new fr(this,"player",!1,0),l=this.player,c=o%2?-1:1;a.place(l.pos.clone().addScaledVector(l.right,c*(70+50*(o>>1))).addScaledVector(l.fwd,-60),0,220),a.q.copy(l.q),a.updateAxes(),a.vel.copy(a.fwd).multiplyScalar(220),this.planes.push(a),this.pilots.push(new jo(a,.55))}for(let o=0;o<i;o++){let a=new fr(this,"enemy",!1),l=Math.random()*Math.PI*2,c=5500+Math.random()*1500,h=new I(this.player.pos.x+Math.sin(l)*c,1300+Math.random()*1800,this.player.pos.z+Math.cos(l)*c);h.x=Ne(h.x,-6e3,6e3),h.z=Ne(h.z,-6e3,6e3);let u=Math.atan2(-(this.player.pos.x-h.x),-(this.player.pos.z-h.z));a.place(h,u,230),this.planes.push(a),this.pilots.push(new jo(a,Ne(px[t.skill]+(e?this.wave*.06:0)+Math.random()*.2,0,1)))}let s=this.player;s.dead||(s.missiles=6,s.flares=30,s.ammo=510,s.hp=Math.max(s.hp,100),s.mesh.userData.missiles.forEach(o=>o.visible=!0))}onKill(t,e){t===this.player?(this.deaths=(this.deaths||0)+1,this.game.ui.message("Shot down",3,"bad"),this.respawnT=3.5):e===this.player&&(this.kills++,this.game.ui.message("Splash one",2,"good"),this.audio.beep(1400,.15,.15))}onCrash(t){t===this.player&&this.respawnT<=0&&(this.game.ui.message("Crashed",3,"bad"),this.respawnT=3.5)}onLand(t){t===this.player&&!this._landedMsg&&(this.game.ui.message("Touchdown",2,"good"),this._landedMsg=!0,setTimeout(()=>this._landedMsg=!1,8e3))}controls(t){let e=this.input,i=this.player,n=this.game.settings;e.update();let s,o;n.control==="tilt"&&e.tilt.ok?(o=e.tilt.roll,s=e.tilt.pitch):(o=e.jStick.x,s=e.jStick.y),e.key("KeyA")&&(o=-1),e.key("KeyD")&&(o=1),e.key("KeyW")&&(s=-1),e.key("KeyS")&&(s=1),n.invert&&(s=-s);let a=h=>Math.sign(h)*Math.pow(Math.abs(h),1.4),l=n.sensitivity;i.inp.roll=Ne(a(o)*l,-1,1),i.inp.pitch=Ne(a(s)*l,-1,1),i.inp.yaw=0,e.key("KeyQ")&&(i.inp.yaw=-1),e.key("KeyE")&&(i.inp.yaw=1),e.key("ShiftLeft")&&(e.throttle.value=Math.min(1,e.throttle.value+t*.5),e.throttle.draw()),e.key("ControlLeft")&&(e.throttle.value=Math.max(0,e.throttle.value-t*.5),e.throttle.draw()),i.inp.throttle=e.throttle.value;let c=e.jb;if((c.gun.down||e.key("Space"))&&i.fireGun(t)&&this.audio.cannon(),c.msl.pressed||e.key("KeyF")&&!this._kf){let h=this.lockTarget&&this.lockT>=1?this.lockTarget:null;i.fireMissile(h)&&this.game.ui.message(h?"Fox two":"Fired without a lock",1.2)}this._kf=e.key("KeyF"),(c.flr.down||e.key("KeyR"))&&i.dropFlares(),(c.cam.pressed||e.key("KeyC")&&!this._kc)&&(this.camMode=(this.camMode+1)%3),this._kc=e.key("KeyC"),c.tgt.pressed&&this.cycleTarget(),c.recal.pressed&&(e.calibrate(),this.game.ui.message("This is level now",1)),c.pause.pressed&&this.game.pause()}cycleTarget(){let t=this.planes.filter(e=>e.team!==0&&!e.dead);t.length&&(this.selIdx=(this.selIdx+1)%t.length,this.selTarget=t[this.selIdx],this.lockT=0)}updateLock(t){let e=this.player;if(e.dead){this.lockT=0,this.lockTarget=null;return}let i=null,n=.94,s=Math.cos(.33),o=l=>{if(l.dead||l.team===0)return;let c=Fe.copy(l.pos).sub(e.pos),h=c.length();if(h>5e3||h<250)return;let u=e.fwd.dot(c.divideScalar(h));u>s&&(u>n||l===this.selTarget)&&(n=l===this.selTarget?2:u,i=l)};for(let l of this.planes)o(l);i!==this.lockTarget&&(this.lockTarget=i,this.lockT=0),i&&(this.lockT+=t),this.audio.tone("seek",!!i&&this.lockT<1&&e.missiles>0),this.audio.tone("lock",!!i&&this.lockT>=1&&e.missiles>0);let a=this.missiles.some(l=>l.target===e&&l.owner!==e&&l.pos.distanceTo(e.pos)<4e3);this.audio.tone("warn",a&&!e.dead),this.missileWarn=a}update(t){this.time+=t,this.controls(t);for(let e of this.pilots)e.update(t,this);for(let e of this.planes)e.alive&&e.physics(t);for(let e=this.bullets.length-1;e>=0;e--){let i=this.bullets[e];i.prev.copy(i.pos),i.vel.y-=sn*t,i.pos.addScaledVector(i.vel,t),i.life-=t;let n=!1;for(let s of this.planes){if(s===i.owner||!s.alive||s.team===i.owner.team)continue;let o=Fe.copy(i.pos).sub(i.prev),a=Fi.copy(s.pos).sub(i.prev),l=Ne(a.dot(o)/Math.max(o.lengthSq(),1e-6),0,1);if(Gn.copy(i.prev).addScaledVector(o,l).distanceToSquared(s.pos)<7.5*7.5){s.damage(7,i.owner),n=!0,this.fx.spark(Gn),i.owner===this.player&&(this.audio.hit(),this.game.ui.hitmark());break}}!n&&i.pos.y<Math.max(this.terrain.height(i.pos.x,i.pos.z),0)&&(n=!0,this.fx.dust(i.pos,6)),(n||i.life<=0)&&this.bullets.splice(e,1)}this.tracers.sync(this.bullets),this.missiles=this.missiles.filter(e=>e.update(t));for(let e of this.flares)e.life-=t,e.vel.y-=sn*t*.5,e.vel.multiplyScalar(1-t*.6),e.pos.addScaledVector(e.vel,t),this.fx.flareGlow(e.pos);this.flares=this.flares.filter(e=>e.life>0);for(let e of this.planes)e.flareT-=t;for(let e=this.planes.length-1;e>=0;e--){let i=this.planes[e];i.isPlayer||i.alive||(i.deadT+=t,i.deadT>2&&(this.scene.remove(i.mesh),this.planes.splice(e,1),this.pilots=this.pilots.filter(n=>n.ac!==i)))}if(this.updateLock(t),this.opts.combat&&this.setup.type==="battle"){if(!this.planes.some(e=>e.team===1&&!e.dead)&&(this.waveT||this.game.ui.message("Victory",3,"good"),this.waveT+=t,this.waveT>3)){this.game.endBattle(!0,[["Your kills",this.kills],["Times shot down",this.deaths||0],["Wingmen left",this.planes.filter(e=>e.team===0&&!e.isPlayer&&!e.dead).length],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.opts.combat&&!this.planes.some(e=>e.team===1)&&(this.waveT+=t,this.waveT>4&&(this.waveT=0,this.nextWave()));this.respawnT>0&&(this.respawnT-=t,this.respawnT<=0&&(this.player.alive||(this.player.mesh.visible=!0),this.player.alive=!0,this.spawnPlayer())),this.audio.engine(this.player.dead?0:this.player.inp.throttle,this.player.ab,this.player.speed),this.fx.update(t),this.updateCamera(t),this.drawHud()}updateCamera(t){let e=this.player,i=this.camera;if(this.camMode===1)i.position.copy(e.pos).addScaledVector(e.up,.95).addScaledVector(e.fwd,-3.6),i.quaternion.copy(e.q),i.fov=75,e.mesh.visible=!1;else{e.alive&&(e.mesh.visible=!0);let s=this.camMode===2?60:24,o=this.camMode===2?14:5.5,a=Fe.copy(e.pos).addScaledVector(e.fwd,-s).addScaledVector(e.up,o);this.camInit||(this.camPos.copy(a),this.camInit=!0),this.camPos.lerp(a,Ne(t*9,0,1)),i.position.copy(this.camPos),i.up.copy(e.up),i.lookAt(Fi.copy(e.pos).addScaledVector(e.fwd,40).addScaledVector(e.up,2)),i.fov=65+Ne((e.speed-200)/25,0,10);let l=Math.max(this.terrain.height(i.position.x,i.position.z),0)+2;i.position.y<l&&(i.position.y=l)}let n=this.fx.shake*.6;n>.01&&i.position.add(Fe.set((Math.random()-.5)*n,(Math.random()-.5)*n,(Math.random()-.5)*n)),i.updateProjectionMatrix(),this.audio.setListener(i.position,i.getWorldDirection(Gn));for(let s of this.planes){if(s===e||!s.alive)continue;let o=s.pos.distanceTo(i.position);s.flyCd=(s.flyCd||0)-t,o<160&&s.flyCd<=0&&Fe.copy(s.vel).sub(e.vel).length()>90&&(s.flyCd=4,this.audio.flyby(s.pos,1-o/200))}}project(t,e){Fe.copy(t).project(this.camera);let i=Fe.z>1;return e.x=(Fe.x*.5+.5)*innerWidth,e.y=(-Fe.y*.5+.5)*innerHeight,e.behind=i,e}drawHud(){let t=this.hud,e=this.player,i=new ke().setFromQuaternion(e.q,"YXZ"),n=(-i.y*180/Math.PI%360+360)%360;t.set({speed:Math.round(e.speed*dx),alt:Math.round(e.pos.y),hdg:Math.round(n),g:e.g.toFixed(1),thr:e.inp.throttle,ab:e.ab,ammo:e.ammo,msl:e.missiles,flr:e.flares,hp:Math.max(0,e.hp),kills:this.kills,wave:this.opts.combat&&this.setup.type==="waves"?this.wave:0,left:this.opts.combat&&this.setup.type==="battle"?this.planes.filter(c=>c.team===1&&!c.dead).length:-1,stall:e.stall&&!e.dead,pullup:!e.dead&&!e.grounded&&(e.pos.y-e.groundAt(e.pos.x,e.pos.z)<250&&e.vel.y<-25||e.pos.y-e.groundAt(e.pos.x,e.pos.z)+e.vel.y*4<0),warn:this.missileWarn,cockpit:this.camMode===1});let s=this.camera.getWorldDirection(Gn),o=new ke().setFromQuaternion(this.camera.quaternion,"YXZ");t.ladder(o.z,Math.asin(Ne(s.y,-1,1))*57.296,innerHeight/this.camera.fov);let a={};this.project(Fi.copy(e.pos).addScaledVector(e.fwd,600),a),t.pipper(a),this.project(Fi.copy(e.pos).addScaledVector(e.vel,3),a),t.fpm(a);let l=[];for(let c of this.planes)c.team===0||!c.alive||(this.project(c.pos,a),l.push({x:a.x,y:a.y,behind:a.behind,dist:c.pos.distanceTo(e.pos),lock:c===this.lockTarget?this.lockT>=1?2:1:0,sel:c===this.selTarget,dead:c.dead}));t.targets(l),t.radar(this.planes.filter(c=>c.alive&&c!==e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:c.team})).concat(this.missiles.filter(c=>c.target===e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:2}))),i.y)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var Ps=class{constructor(t,e){this.size=t,this.half=t/2,this.height=e,this.n=Math.ceil(t/8),this.boxes=[],this.cells=Array.from({length:this.n*this.n},()=>[]),this.stamp=0,this.nav=null,this.houses=[],this.hg=new Map}ci(t){let e=Math.floor((t+this.half)/8);return e<0?0:e>=this.n?this.n-1:e}add(t){t.s=0,this.boxes.push(t);for(let e=this.ci(t.z0-.5);e<=this.ci(t.z1+.5);e++)for(let i=this.ci(t.x0-.5);i<=this.ci(t.x1+.5);i++)this.cells[e*this.n+i].push(t);return t}ray(t,e,i,n=!1){let s=++this.stamp,o=e.x?1/e.x:1e12,a=e.y?1/e.y:1e12,l=e.z?1/e.z:1e12,c=Math.floor((t.x+this.half)/8),h=Math.floor((t.z+this.half)/8),u=e.x>0?1:-1,d=e.z>0?1:-1,f=Math.abs(8*o),g=Math.abs(8*l),x=e.x?((c+(e.x>0?1:0))*8-this.half-t.x)*o:1e12,m=e.z?((h+(e.z>0?1:0))*8-this.half-t.z)*l:1e12,p=0,M=-1,_=i;for(;p<=_;){if(c>=0&&h>=0&&c<this.n&&h<this.n)for(let v of this.cells[h*this.n+c]){if(v.s===s)continue;v.s=s;let T=(v.x0-t.x)*o,E=(v.x1-t.x)*o,R=T<E?T:E,P=T<E?E:T;if(T=(v.y0-t.y)*a,E=(v.y1-t.y)*a,R=Math.max(R,T<E?T:E),P=Math.min(P,T<E?E:T),T=(v.z0-t.z)*l,E=(v.z1-t.z)*l,R=Math.max(R,T<E?T:E),P=Math.min(P,T<E?E:T),!(P<0||R>P||R>_)&&(M=_=Math.max(0,R),n))return M}x<m?(p=x,x+=f,c+=u):(p=m,m+=g,h+=d)}return M}near(t,e){return this.cells[this.ci(e)*this.n+this.ci(t)]}surface(t,e,i){let n=this.height(t,e);for(let s of this.near(t,e))s.walk&&s.y1>n&&s.y1<=i+.85&&t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1&&(n=s.y1);return n}inside(t){for(let e of this.near(t.x,t.z))if(t.x>e.x0&&t.x<e.x1&&t.z>e.z0&&t.z<e.z1&&t.y>e.y0&&t.y<e.y1)return e;return null}collide(t,e){for(let i=0;i<2;i++)for(let n of this.near(t.x,t.z)){if(n.y1<=t.y+(n.walk?.95:.5)||n.y0>t.y+1.7)continue;let s=t.x<n.x0?n.x0:t.x>n.x1?n.x1:t.x,o=t.z<n.z0?n.z0:t.z>n.z1?n.z1:t.z,a=t.x-s,l=t.z-o,c=a*a+l*l;if(c>=e*e)continue;if(c>1e-8){let x=e/Math.sqrt(c);t.x=s+a*x,t.z=o+l*x;continue}let h=t.x-n.x0,u=n.x1-t.x,d=t.z-n.z0,f=n.z1-t.z,g=Math.min(h,u,d,f);g===h?t.x=n.x0-e:g===u?t.x=n.x1+e:g===d?t.z=n.z0-e:t.z=n.z1+e}}room(t,e,i,n=.3){for(let s of this.near(t,e))if(s.y1>i+.5&&s.y0<i+1.7&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!1;return!0}addHouse(t){this.houses.push(t);for(let e=this.ci(t.z0-1);e<=this.ci(t.z1+1);e++)for(let i=this.ci(t.x0-1);i<=this.ci(t.x1+1);i++){let n=e*this.n+i;(this.hg.get(n)||this.hg.set(n,[]).get(n)).push(t)}return t}houseAt(t,e=0){let i=this.hg.get(this.ci(t.z)*this.n+this.ci(t.x));if(i){for(let n of i)if(t.x>n.x0-e&&t.x<n.x1+e&&t.z>n.z0-e&&t.z<n.z1+e)return n}return null}upper(t){let e=this.houseAt(t);return e&&e.fl>1&&t.y>e.y+2.9?e:null}onStairs(t){let e=this.houseAt(t),i=e&&e.zone;return i&&t.y<e.y+2.9&&(t.y>e.y+.25||t.x>e.strip.x0&&t.x<e.strip.x1&&t.z>e.strip.z0&&t.z<e.strip.z1)&&t.x>i.x0&&t.x<i.x1&&t.z>i.z0&&t.z<i.z1?e:null}gap(t,e){return Math.hypot(t.x-e.x,t.z-e.z)+(this.upper(t)!==(e.up||null)?7:0)}upstairs(t,e,i){let n=t.hole,s=(h,u)=>{let d=0,f=1;for(let[g,x,m,p]of[[h.x,u.x-h.x,n.x0,n.x1],[h.z,u.z-h.z,n.z0,n.z1]]){if(Math.abs(x)<1e-6){if(g<=m||g>=p)return!1;continue}let M=(m-g)/x,_=(p-g)/x;M>_&&([M,_]=[_,M]),d=Math.max(d,M),f=Math.min(f,_)}return d<f},[o,a]=t.corners,l=[i],c=1e9;for(let h of[[],[o],[a],[o,a],[a,o]]){let u=[e,...h,i],d=0,f=!0;for(let g=1;g<u.length;g++)s(u[g-1],u[g])&&(f=!1),d+=Math.hypot(u[g].x-u[g-1].x,u[g].z-u[g-1].z);f||(d+=100),d<c&&(c=d,l=[...h,i])}return l}walk(t,e){let i=e.up||null,n=this.onStairs(t),s=this.upper(t);if(!i&&!s&&!n)return this.path(t,e);let o=(d,f)=>this.path(d,f)||[{x:f.x,z:f.z}],a={x:e.x,z:e.z},l=d=>[...o(d,i.foot[0]),i.foot[1],i.exit,...this.upstairs(i,i.exit,a)];if(s&&s===i)return this.upstairs(i,t,a);if(n&&n===i)return[i.exit,...this.upstairs(i,i.exit,a)];let c=s||n,h=c?[...s?this.upstairs(c,t,c.exit):[],c.foot[1],c.foot[0]]:[],u=c?c.foot[0]:t;return[...h,...i?l(u):o(u,a)]}buildNav(){let t=this.N=Math.floor(this.size),e=this.nav=new Uint8Array(t*t),i=.44;for(let n of this.boxes){let s=this.height((n.x0+n.x1)/2,(n.z0+n.z1)/2);if(n.y1<s+.55||n.y0>s+1.7)continue;let o=l=>Math.ceil(l+this.half-.5),a=l=>Math.floor(l+this.half-.5);for(let l=Math.max(0,o(n.z0-i));l<=Math.min(t-1,a(n.z1+i));l++)for(let c=Math.max(0,o(n.x0-i));c<=Math.min(t-1,a(n.x1+i));c++)e[l*t+c]=1}this.g=new Float32Array(t*t),this.from=new Int32Array(t*t),this.seen=new Uint32Array(t*t),this.run=0,this.budget=0}cellAt(t,e){let i=this.N,n=Math.min(i-1,Math.max(0,Math.floor(t+this.half)));return Math.min(i-1,Math.max(0,Math.floor(e+this.half)))*i+n}free(t,e,i=14){let n=this.N,s=this.cellAt(t,e);if(!this.nav[s])return s;let o=s%n,a=s/n|0;for(let l=1;l<=i;l++){let c=-1,h=1e9;for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){if(Math.max(Math.abs(d),Math.abs(u))!==l)continue;let f=o+d,g=a+u;if(f<0||g<0||f>=n||g>=n||this.nav[g*n+f])continue;let x=d*d+u*u;x<h&&(h=x,c=g*n+f)}if(c>=0)return c}return s}freeNear(t){let e=this.N,i=this.cellAt(t.x,t.z);if(!this.nav[i])return i;let n=i%e,s=i/e|0,o=this.height(t.x,t.z)+.75,a=[];for(let l=-3;l<=3;l++)for(let c=-3;c<=3;c++){let h=n+c,u=s+l;if(h<0||u<0||h>=e||u>=e||this.nav[u*e+h])continue;let d=h+.5-this.half-t.x,f=u+.5-this.half-t.z;a.push([Math.hypot(d,f),d,f,u*e+h])}a.sort((l,c)=>l[0]-c[0]);for(let[l,c,h,u]of a)if(this.ray({x:t.x,y:o,z:t.z},{x:c/l,y:0,z:h/l},l,!0)<0)return u;return a.length?a[0][3]:this.free(t.x,t.z)}place(t){if(this.nav[this.cellAt(t.x,t.z)]){let e=this.free(t.x,t.z);t.x=e%this.N+.5-this.half,t.z=(e/this.N|0)+.5-this.half}return t}clear(t,e,i,n){let s=Math.hypot(i-t,n-e),o=Math.ceil(s/.25);for(let a=1;a<o;a++)if(this.nav[this.cellAt(t+(i-t)*a/o,e+(n-e)*a/o)])return!1;return!0}path(t,e,i=5e3){if(this.clear(t.x,t.z,e.x,e.z))return null;let n=this.N,s=this.nav,o=++this.run,a=this.g,l=this.from,c=this.seen,h=this.freeNear(t),u=this.freeNear(e),d=u%n,f=u/n|0,g=w=>{let y=Math.abs(w%n-d),A=Math.abs((w/n|0)-f);return(y>A?y+.41*A:A+.41*y)*1.15},x=[h],m=[g(h)];a[h]=0,l[h]=-1,c[h]=o;let p=h,M=m[0],_=0,v=(w,y)=>{let A=x.length;for(x.push(w),m.push(y);A;){let B=A-1>>1;if(m[B]<=y)break;x[A]=x[B],m[A]=m[B],A=B}x[A]=w,m[A]=y},T=()=>{let w=x[0],y=x.pop(),A=m.pop(),B=x.length;if(B){let k=0;for(;;){let G=2*k+1;if(G>=B||(G+1<B&&m[G+1]<m[G]&&G++,m[G]>=A))break;x[k]=x[G],m[k]=m[G],k=G}x[k]=y,m[k]=A}return w};for(;x.length&&_++<i;){let w=T();if(w===u){p=w;break}let y=w%n,A=w/n|0,B=g(w);B<M&&(M=B,p=w);for(let k=-1;k<=1;k++)for(let G=-1;G<=1;G++){if(!G&&!k)continue;let et=y+G,Z=A+k;if(et<1||Z<1||et>=n-1||Z>=n-1)continue;let Q=Z*n+et;if(s[Q]||G&&k&&(s[A*n+et]||s[Z*n+y]))continue;let j=a[w]+(G&&k?1.414:1);c[Q]===o&&a[Q]<=j+.01||(c[Q]=o,a[Q]=j,l[Q]=w,v(Q,j+g(Q)))}}let E=[];for(let w=p;w>=0;w=l[w])E.push({x:w%n+.5-this.half,z:(w/n|0)+.5-this.half});E.reverse(),p===u&&E.push({x:e.x,z:e.z});let R=[],P=0;for(E.length&&s[this.cellAt(t.x,t.z)]&&R.push(E[0]);P<E.length-1;){let w=Math.min(E.length-1,P+40);for(;w>P+1&&!this.clear(E[P].x,E[P].z,E[w].x,E[w].z);)w--;R.push(E[w]),P=w}return R}};var Tc=640,Ac=12,mx=(r,t,e)=>r<t?t:r>e?e:r,Tu=(r,t,e)=>{let i=mx((e-r)/(t-r),0,1);return i*i*(3-2*i)};function Au(r,t){let e=Rs(21),i=(m,p)=>{let M=e.fbm(m/220,p/220,4)*16+e.fbm(m/60,p/60,2)*1.5+Ac,_=Math.hypot(m,p);return M=Ac+.5+(M-Ac-.5)*Tu(70,120,_),M+=Tu(250,320,Math.max(Math.abs(m),Math.abs(p)))*25,M},n=(m,p,M,_,v)=>{let T=e.noise(p/12,_/12)*.05,E=e.fbm(p/40,_/40,2);Math.hypot(p,_)<90&&E>-.1?m.setRGB(.52+T,.45+T,.33+T):v<.85?m.setRGB(.45+T,.42+T,.36+T):m.setRGB(.32+T+E*.05,.44+T,.2+T)},s=new Mn({size:Tc,segments:t?220:160,heightFn:i,colorFn:n});r.add(s.mesh);let o=new Ps(Tc,(m,p)=>s.height(m,p)),a=[],l=Vn(5),c=(m,p,M,_,v,T=0)=>{if(T){let P=M;M=_,_=P}let E=s.height(m,p),R={x0:m-M/2,x1:m+M/2,z0:p-_/2,z1:p+_/2,y0:E-1,y1:E+v};o.add(R);for(let[P,w]of[[m-M/2-.7,p],[m+M/2+.7,p],[m,p-_/2-.7],[m,p+_/2+.7],[m-M/2-.7,p-_/2+.8],[m+M/2+.7,p+_/2-.8],[m-M/2+.8,p+_/2+.7],[m+M/2-.8,p-_/2-.7]])a.push({p:new I(P,s.height(P,w),w),h:v,taken:null});return{b:R,y:E}},h=[[14207920,9398860],[13222320,7303023],[12562062,8211254],[14735042,6119526]],u=[];for(let m=0;m<14;m++)for(let p=0;p<30;p++){let M=l()*Math.PI*2,_=12+l()*62,v=Math.round(Math.cos(M)*_),T=Math.round(Math.sin(M)*_),E=7+Math.floor(l()*6),R=6+Math.floor(l()*5),P=l()<.3?6.4:3.4;if(u.some(k=>Math.abs(k.x-v)<(k.w+E)/2+5&&Math.abs(k.z-T)<(k.d+R)/2+5))continue;u.push({x:v,z:T,w:E,d:R});let[w,y]=h[Math.floor(l()*h.length)],{y:A}=c(v,T,E,R,P),B=hr(E,R,P,w,y);B.position.set(v,A-.6,T),r.add(B);break}let d=[],f=(m,p,M,_,v,T)=>{if(u.some(P=>Math.abs(P.x-m)<(P.w+M)/2+1&&Math.abs(P.z-p)<(P.d+_)/2+1))return;let{y:E}=c(m,p,M,_,v),R=new Le(M,v+1,_);R.translate(m,E+(v-1)/2,p),d.push({geo:R,color:T})};for(let m=0;m<26;m++){let p=l()*6.28,M=8+l()*85,_=l()<.5;f(Math.cos(p)*M,Math.sin(p)*M,_?5+l()*4:.5,_?.5:5+l()*4,1.1,11050374)}for(let m=0;m<18;m++){let p=l()*6.28,M=10+l()*110;f(Math.cos(p)*M,Math.sin(p)*M,1.2,1.2,1.2,8019e3)}for(let m=0;m<12;m++){let p=l()*6.28,M=20+l()*140,_=l()<.5;f(Math.cos(p)*M,Math.sin(p)*M,_?3.2:.9,_?.9:3.2,.95,9142624)}for(let m=0;m<5;m++){let p=l()*6.28,M=20+l()*60;f(Math.cos(p)*M,Math.sin(p)*M,2,4.4,1.5,4013882)}if(d.length){let m=new Kt(bn(d),new _e({vertexColors:!0}));m.castShadow=m.receiveShadow=!0,r.add(m)}let g=[];for(let m=0;m<40;m++){let p=(l()-.5)*560,M=(l()-.5)*560;if(Math.hypot(p,M)<110)continue;let _=.8+l()*1.6,v=s.height(p,M),T=new bs(_,0);T.scale(1.3,.8,1.1),T.translate(p,v+_*.3,M),g.push({geo:T,color:8223346}),o.add({x0:p-_,x1:p+_,z0:M-_,z1:M+_,y0:v-1,y1:v+_*.9}),a.push({p:new I(p+_+.6,v,M),h:_*.9,taken:null})}if(g.length){let m=new Kt(bn(g),new _e({vertexColors:!0,flatShading:!0}));m.castShadow=!0,r.add(m)}let x=ko(t?500:300,m=>{let p=(m()-.5)*600,M=(m()-.5)*600;return Math.hypot(p,M)<110?null:{x:p,y:s.height(p,M),z:M}},l,[1,1.8]);return r.add(x.group),o.buildNav(),{size:Tc,terrain:s,world:o,coverPts:a,trees:x.spots,veg:null,prints:o.boxes,img:null,update(){},fog:[1,1]}}var pr=new Vt,Ls=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,n,s){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],u=i[2]-t[2],d=a*u-l*h,f=l*c-o*u,g=o*h-a*c,x=Math.hypot(d,f,g)||1;d/=x,f/=x,g/=x,pr.set(n);for(let m of[t,e,i])this.p.push(m[0],m[1],m[2]),this.n.push(d,f,g),this.c.push(pr.r,pr.g,pr.b);s&&this.u.push(...s[0],...s[1],...s[2])}quad(t,e,i,n,s,o){this.tri(t,e,i,s,o&&[o[0],o[1],o[2]]),this.tri(t,i,n,s,o&&[o[0],o[2],o[3]])}box(t,e,i,n,s,o,a,l=!1){let c=[t,i,o],h=[e,i,o],u=[e,n,o],d=[t,n,o],f=[t,i,s],g=[e,i,s],x=[e,n,s],m=[t,n,s];this.quad(c,h,u,d,a),this.quad(g,f,m,x,a),this.quad(h,g,x,u,a),this.quad(f,c,d,m,a),this.quad(d,u,x,m,a),l&&this.quad(f,g,h,c,a)}geo(){let t=new Ce,e=(i,n,s)=>t.setAttribute(i,new ye(new Float32Array(n),s));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.u.length&&e("uv",this.u,2),t}mesh(t){let e=new Kt(this.geo(),t);return e.castShadow=e.receiveShadow=!0,e}},Rc=null;function gx(){if(Rc)return Rc;let r=256,t=new Float32Array(r*r),e=9,i=()=>(e=e*16807%2147483647)/2147483647;for(let[o,a]of[[4,.3],[16,.3],[64,.3],[128,.25]]){let l=Array.from({length:o*o},i),c=r/o;for(let h=0;h<r;h++)for(let u=0;u<r;u++){let d=u/c,f=h/c,g=d|0,x=f|0,m=d-g,p=f-x;m=m*m*(3-2*m),p=p*p*(3-2*p);let M=(_,v)=>l[v%o*o+_%o];t[h*r+u]+=a*((M(g,x)*(1-m)+M(g+1,x)*m)*(1-p)+(M(g,x+1)*(1-m)+M(g+1,x+1)*m)*p)}}let n=new Uint8Array(r*r*4);for(let o=0;o<r*r;o++)n[o*4]=n[o*4+1]=n[o*4+2]=Math.min(255,t[o]/1.15*255),n[o*4+3]=255;let s=Rc=new tr(n,r,r);return s.wrapS=s.wrapT=Nn,s.magFilter=yi,s.minFilter=qi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function Cc(r,t=.35,e=.35){return r.onBeforeCompile=i=>{i.uniforms.dtx={value:gx()},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(position, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D dtx;`).replace("#include <color_fragment>",`#include <color_fragment>
      { vec3 wn = abs(cross(dFdx(vWp), dFdy(vWp))); vec2 q = wn.y > wn.x && wn.y > wn.z ? vWp.xz : (wn.x > wn.z ? vWp.zy : vWp.xy);
        float a = texture2D(dtx, q * ${t.toFixed(4)}).r, b = texture2D(dtx, q * ${(t*.13).toFixed(4)}).r; diffuseColor.rgb *= 1.0 + (a - 0.5) * ${(e*1.6).toFixed(3)} + (b - 0.5) * ${e.toFixed(3)}; }`)},r.customProgramCacheKey=()=>"dt"+t+"_"+e,r}function mr(r,t,e,i=130,n=!0){let s=new Se,o=new Map,a=new le,l=new Pe,c=new I,h=new I,u=new I(0,1,0);for(let d of e){let f=Math.floor(d.x/i)+","+Math.floor(d.z/i);(o.get(f)||o.set(f,[]).get(f)).push(d)}for(let d of o.values()){let f=new _i(r,t,d.length);d.forEach((g,x)=>{a.compose(c.set(g.x,g.y,g.z),l.setFromAxisAngle(u,g.r||0),h.set(g.s,g.sy||g.s,g.s)),f.setMatrixAt(x,a),f.setColorAt(x,pr.set(g.c||16777215))}),f.castShadow=n,f.computeBoundingSphere(),s.add(f)}return s}var Xn=1200,Ic=Xn/2,gr=(r,t,e)=>r<t?t:r>e?e:r,Ds=(r,t,e)=>{let i=gr((e-r)/(t-r),0,1);return i*i*(3-2*i)},qn=[{n:"town",x:0,z:0,r:122,b:60},{n:"west farm",x:-330,z:160,r:42,b:40},{n:"east farm",x:300,z:230,r:42,b:40},{n:"hamlet",x:-270,z:-260,r:40,b:40},{n:"outpost",x:200,z:-290,r:30,b:45}],Pc={town:{x:0,z:0,r:135},farms:{x:-330,z:160,r:105},ridge:{x:200,z:-290,r:105}},Qo=[[6.4,[[-620,70],[-480,95],[-390,95],[-300,88],[-210,40],[-122,0],[122,0],[200,-8],[290,60],[360,150],[470,180],[620,160]]],[5.2,[[40,0],[40,-112],[70,-190],[150,-245],[200,-262],[290,-330],[330,-450],[350,-620]]],[5.2,[[-34,0],[-34,112],[-60,200],[-40,330],[-90,450],[-80,620]]],[3.6,[[-390,95],[-345,125],[-335,165]]],[3.6,[[360,150],[325,190],[305,225]]],[3.6,[[40,-112],[-60,-175],[-170,-205],[-262,-240],[-330,-330],[-400,-480]]]],ta=[[-215,-75,150,100,"wheat"],[-430,5,170,110,"plow"],[-195,185,140,130,"barley"],[-445,300,170,120,"wheat"],[-250,330,160,110,"rape"],[165,130,130,120,"wheat"],[455,60,170,110,"rape"],[450,310,150,140,"plow"],[210,375,200,110,"barley"],[45,235,120,120,"pasture"],[-110,-300,110,110,"plow"],[-430,-140,150,120,"barley"],[-60,-120,100,76,"pasture"],[330,-80,150,90,"pasture"],[60,420,90,110,"wheat"]],Ru=[[-440,-430,150,100],[430,-440,150,110],[90,-430,130,85],[500,-150,80,110],[-535,190,50,90],[330,500,190,70],[-330,500,150,70],[285,-215,60,40],[110,-300,40,60]],xx={wheat:"#b8a066",plow:"#7a6248",barley:"#98a066",rape:"#bdb04a",pasture:"#7c8a52"};function Cu(r,t){let e=Rs(77),i=Vn(11),n=(L,N,H,V)=>{let X=V[0]-H[0],nt=V[1]-H[1],$=gr(((L-H[0])*X+(N-H[1])*nt)/(X*X+nt*nt),0,1);return Math.hypot(L-H[0]-X*$,N-H[1]-nt*$)},s=(L,N)=>{let H=1e9;for(let[V,X]of Qo)for(let nt=1;nt<X.length;nt++)H=Math.min(H,n(L,N,X[nt-1],X[nt])-V/2);return H},o=(L,N)=>14+e.fbm(L/420,N/420,3)*22+30*Math.exp(-((n(L,N,[60,-400],[330,-230])/95)**2))+13*Math.exp(-((n(L,N,[-560,230],[-430,420])/90)**2))+Ds(480,600,Math.max(Math.abs(L),Math.abs(N)))*34;for(let L of qn)L.y=o(L.x,L.z);let a=(L,N)=>{let H=o(L,N)+e.fbm(L/70,N/70,3)*3.2*Ds(2,26,s(L,N));for(let V of qn)H=V.y+(H-V.y)*Ds(V.r,V.r+V.b,Math.hypot(L-V.x,N-V.z));return H},l=new Mn({size:Xn,segments:t?260:200,heightFn:a,colorFn:L=>L.setRGB(1,1,1)}),c=(L,N)=>l.height(L,N),h=new Ps(Xn,c),u=[],d=[],f=[],g=(L,N,H)=>{let V={p:new I(L,c(L,N),N),h:H,taken:null};return u.push(V),V},x=(L,N)=>{let H=1e9;for(let V of qn)H=Math.min(H,Math.hypot(L-V.x,N-V.z)-V.r);return H},m=2048,p=m/Xn,M=document.createElement("canvas");M.width=M.height=m;let _=M.getContext("2d",{willReadFrequently:!0}),v=L=>(L+Ic)*p;{let N=_.createImageData(512,512),H=document.createElement("canvas");H.width=H.height=512;for(let V=0;V<512;V++)for(let X=0;X<512;X++){let nt=(X+.5)/512*Xn-Ic,$=(V+.5)/512*Xn-Ic,Y=e.fbm(nt/60,$/60,3),q=Math.hypot(c(nt+3,$)-c(nt-3,$),c(nt,$+3)-c(nt,$-3))/6,tt=Ds(.42,.65,q),b=(V*512+X)*4,D=0;for(let K of Ru)D=Math.max(D,1-Ds(.8,1.15,Math.hypot((nt-K[0])/K[2],($-K[1])/K[3])));let F=116+Y*36,O=121+Y*22,U=74+Y*16;N.data[b]=(F+(124-F)*tt)*(1-D*.32),N.data[b+1]=(O+(116-O)*tt)*(1-D*.34),N.data[b+2]=(U+(98-U)*tt)*(1-D*.2),N.data[b+3]=255}H.getContext("2d").putImageData(N,0,0),_.imageSmoothingQuality="high",_.drawImage(H,0,0,m,m)}let T=(L,N,H=0)=>ta.find(V=>Math.abs(L-V[0])<V[2]/2-H&&Math.abs(N-V[1])<V[3]/2-H);for(let[L,N,H,V,X]of ta){let nt=v(L-H/2),$=v(N-V/2);if(_.fillStyle=xx[X],_.globalAlpha=.93,_.fillRect(nt,$,H*p,V*p),_.globalAlpha=1,X!=="pasture"){let Y=H<V,q=Math.round((Y?H:V)/2.2);for(let tt=0;tt<q;tt++)_.fillStyle=tt%2?"rgba(255,240,190,.09)":"rgba(40,25,5,.16)",Y?_.fillRect(nt+tt*H*p/q,$,H*p/q*.55,V*p):_.fillRect(nt,$+tt*V*p/q,H*p,V*p/q*.55)}}_.lineJoin=_.lineCap="round";let E=(L,N,H,V)=>{_.strokeStyle=H,_.lineWidth=N*p,_.setLineDash(V?V.map(X=>X*p):[]),_.beginPath(),L.forEach((X,nt)=>_[nt?"lineTo":"moveTo"](v(X[0]),v(X[1]))),_.stroke()};for(let[L,N]of Qo)E(N,L+3.4,"rgba(128,112,82,.55)");_.fillStyle="#8f8a7e";for(let L of qn)if(L.n==="town")_.fillRect(v(-104),v(-7.5),208*p,15*p),_.fillRect(v(32),v(-104),16*p,104*p),_.fillRect(v(-42),0+v(0),16*p,104*p),_.fillRect(v(-21),v(-25),42*p,48*p);else{let N=_.createRadialGradient(v(L.x),v(L.z),4,v(L.x),v(L.z),L.r*p);N.addColorStop(0,"rgba(133,115,84,.95)"),N.addColorStop(.6,"rgba(128,112,80,.6)"),N.addColorStop(1,"rgba(120,110,70,0)"),_.fillStyle=N,_.fillRect(v(L.x-L.r),v(L.z-L.r),2*L.r*p,2*L.r*p)}for(let[L,N]of Qo)L>4?E(N,L,"#5d5e5e"):(E(N,L,"#8d7a58"),E(N,.8,"#7b8148"));E(Qo[0][1],.22,"#d9d6c6",[3,4]),_.setLineDash([]),_.strokeStyle="rgba(70,66,58,.35)",_.lineWidth=1;for(let L=0;L<=21;L++)_.beginPath(),_.moveTo(v(-21+L*2),v(4)),_.lineTo(v(-21+L*2),v(23)),_.moveTo(v(-21+L*2),v(-25)),_.lineTo(v(-21+L*2),v(-4)),_.stroke();let R=_.getImageData(0,0,m,m).data,P=new Ui(M);P.colorSpace=We,P.anisotropy=8,l.mesh.material.dispose(),l.mesh.material=Cc(new _e({map:P}),.42,.42),r.add(l.mesh);let w=new Ls,y=new Ls,A=(L,N,H,V,X,nt,$)=>h.add(Object.assign({x0:L,x1:N,y0:H,y1:V,z0:X,z1:nt},$)),B=(L,N)=>"#"+new Vt(L).multiplyScalar(N).getHexString(),k=(L,N,H,V)=>{let X=($,Y)=>V===0?[L+$,N+Y]:V===1?[L+Y,N-$]:V===2?[L-$,N-Y]:[L-Y,N+$];return{T:X,bx:($,Y,q,tt,b,D,F,O)=>{let U=X($,b),K=X(Y,D),st=Math.min(U[0],K[0]),dt=Math.max(U[0],K[0]),pt=Math.min(U[1],K[1]),ut=Math.max(U[1],K[1]);F&&w.box(st,dt,H+q,H+tt,pt,ut,F,q>1),O&&A(st,dt,H+q,H+tt,pt,ut,O===!0?null:O)},v:($,Y,q)=>{let tt=X($,q);return[tt[0],H+Y,tt[1]]}}},G=(L,N,H,V,X,nt,$,Y,q,tt,b,D)=>{let F=(U,K,st,dt,pt,ut,Et=0)=>N==="x"?L.bx(U,K,st,dt,X-Et,nt+Et,pt,ut):L.bx(X-Et,nt+Et,st,dt,U,K,pt,ut),O=H;for(let U of tt.slice().sort((K,st)=>K.c-st.c)){let K=U.c-U.w/2,st=U.c+U.w/2;if(K>O&&F(O,K,$,$+Y,q,!0),U.y0>0&&F(K,st,$,$+U.y0,q,!0),U.y1<Y&&F(K,st,$+U.y1,$+Y,q,!0),O=st,b){let dt=b.c;if(F(K-.12,K,$+U.y0,$+U.y1+.12,dt,null,.04),F(st,st+.12,$+U.y0,$+U.y1+.12,dt,null,.04),F(K,st,$+U.y1,$+U.y1+.12,dt,null,.04),U.y0>0&&F(K-.15,st+.15,$+U.y0-.09,$+U.y0,dt,null,.09),U.y0>0&&b.sh)for(let[pt,ut]of[[K-.12-U.w*.5,K-.14],[st+.14,st+.12+U.w*.5]]){let Et=D>0?nt:X-.07,Nt=Et+.07;N==="x"?L.bx(pt,ut,$+U.y0-.02,$+U.y1+.05,Et,Nt,b.sh):L.bx(Et,Nt,$+U.y0-.02,$+U.y1+.05,pt,ut,b.sh)}}}O<V&&F(O,V,$,$+Y,q,!0)},et=(L,N,H,V,X,nt,$,Y=.45)=>{let q=N/2,tt=H/2,b=Y*X/tt,D=y,F=pt=>pt/2.4,O=[[-q-Y,V-b,tt+Y],[q+Y,V-b,tt+Y],[q+Y,V+X,0],[-q-Y,V+X,0]].map(pt=>L.v(...pt)),U=[[q+Y,V-b,-tt-Y],[-q-Y,V-b,-tt-Y],[-q-Y,V+X,0],[q+Y,V+X,0]].map(pt=>L.v(...pt)),K=Math.hypot(tt,X),st=[[0,0],[F(N),0],[F(N),F(K)],[0,F(K)]];D.quad(...O,nt,st),D.quad(...U,nt,st);let dt=pt=>[pt[0],pt[1]-.12,pt[2]];D.quad(...O.map(dt).reverse(),B(nt,.5),st),D.quad(...U.map(dt).reverse(),B(nt,.5),st),w.tri(L.v(-q,V,-tt),L.v(-q,V,tt),L.v(-q,V+X-.1,0),$),w.tri(L.v(q,V,tt),L.v(q,V,-tt),L.v(q,V+X-.1,0),$),L.bx(-q,q,V,V+X*.55,-tt*.5,tt*.5,null,!0)},Z=3.05,Q=.3,j=(L,N=1.1)=>({c:L,w:N,y0:.95,y1:2.2}),Mt=L=>({c:L,w:1.6,y0:0,y1:2.25});function bt(L,N,H){for(let[V,X]of[[-N/2-.7,-H/2+.9],[N/2+.7,H/2-.9],[-N/2+.9,H/2+.7],[N/2-.9,-H/2-.7],[N/2+.7,-H/2+.9],[-N/2-.7,H/2-.9]]){let nt=L.T(V,X);g(nt[0],nt[1],3)}}function Dt(L,N,H){let V=L.T(-N/2,-H/2),X=L.T(N/2,H/2);d.push({x0:Math.min(V[0],X[0]),x1:Math.max(V[0],X[0]),z0:Math.min(V[1],X[1]),z1:Math.max(V[1],X[1])})}let Yt=(L,N,H,V,X,nt)=>{let $=N/2,Y=H/2,q=(D,F)=>{let O=L.T(D,F);return{x:O[0],z:O[1]}},tt=(D,F,O,U)=>{let K=q(D,O),st=q(F,U);return{x0:Math.min(K.x,st.x),x1:Math.max(K.x,st.x),z0:Math.min(K.z,st.z),z1:Math.max(K.z,st.z)}},b=h.addHouse({...tt(-$,$,-Y,Y),y:V,fl:X,mid:q(.5,.5),win:[],rooms:[[q($-1.5,.5),q(-$+1.5,Y-1.5),q($-1.5,-Y+1.5),q(.5,Y-1.5)]],doors:nt.map(([D,F])=>({in:q(D,F*(Y-1.5)),at:q(D,F*Y),side:[q(D-1.5,F*(Y+.75)),q(D+1.5,F*(Y+.75)),q(D-2.6,F*(Y+.8)),q(D+2.6,F*(Y+.8))]}))});if(b.window=(D,F,O,U,K)=>{let st=q(D,F),dt=q(O,U),pt=q(0,0),ut;K?(ut={p:new I(st.x,V+Z,st.z),h:.95,taken:null},ut.p.up=b,u.push(ut)):ut=g(st.x,st.z,.95),ut.house=b,ut.nx=dt.x-pt.x,ut.nz=dt.z-pt.z,b.win.push(ut)},X>1){let D=-$+1.5,F=D+2.95,O=-Y+.3,U=O+1.35;b.zone=tt(-$,F,-Y,U+.25),b.strip=tt(-$,D+.1,-Y,U-.1),b.hole=tt(D-.33,F+.1,-Y-1,U+.4),b.foot=[q(D,U+.85),q(D-.6,O+.68)],b.exit=q(F+.5,O+.68),b.corners=[q(F+.5,U+.55),q(D-.55,U+.55)],b.inHole=(K,st)=>K>D-.4&&K<F+.2&&st<U+.4,b.rooms.push([q($-1.3,.5),q(-$+1.4,Y-1.4),q($-1.3,-Y+1.3),q(0,Y-1.4)].map(K=>Object.assign(K,{up:b})))}return b},ie=(L,N,H,V,X,nt=1.2)=>(X%2&&([H,V]=[V,H]),d.some($=>L-H/2-nt<$.x1&&L+H/2+nt>$.x0&&N-V/2-nt<$.z1&&N+V/2+nt>$.z0));function rt(L,N,H,V,X,nt,$){let Y=k(L,N,c(L,N)+.02,H),q=V/2,tt=X/2,b=nt>1,D=.12+nt*Z,F={c:$.trim,sh:$.sh};Dt(Y,V,X),bt(Y,V,X),Y.bx(-q,q,-1.2,.12,-tt,tt,$.floor||"#7d6248",{walk:!0}),Y.bx(-q-.06,q+.06,-1.2,.5,tt,tt+.06,$.base),Y.bx(-q-.06,q+.06,-1.2,.5,-tt-.06,-tt,$.base),Y.bx(-q-.06,-q,-1.2,.5,-tt,tt,$.base),Y.bx(q,q+.06,-1.2,.5,-tt,tt,$.base);let O,U=-q+2.5+Math.floor(i()*(V-5)),K=[];for(let ut=-q+1.6;ut<=q-1.5;ut+=2.4)K.push(ut);let st=.5*(i()<.5?-1:1),dt=-q+Q+1.2,pt=-tt+Q;for(let ut=0;ut<nt;ut++){let Et=.12+ut*Z,Nt=ut?K.map(vt=>j(vt)):[Mt(U),...K.filter(vt=>Math.abs(vt-U)>2.05).map(vt=>j(vt))],re=ut||!b?K.map(vt=>j(vt)).filter(vt=>ut||Math.abs(vt.c-st)>2):K.filter(vt=>vt>dt+4.4).map(vt=>j(vt));if(!ut){let vt=b?q-2.5+q%1:st,we=re.filter(Xt=>Math.abs(Xt.c-vt)>2.05);re.length=0,re.push(Mt(vt),...we),O=Yt(Y,V,X,Y.v(0,.12,0)[1],nt,[[U,1],[vt,-1]])}G(Y,"x",-q,q,tt-Q,tt,Et,Z,$.wall,Nt,F,1),G(Y,"x",-q,q,-tt,-tt+Q,Et,Z,$.wall,re,F,-1);let pe=X>7?[j(tt*.4),j(-tt*.4+(b?.6:0))]:[j(.2)];G(Y,"z",-tt+Q,tt-Q,-q,-q+Q,Et,Z,$.wall,pe,F,-1),G(Y,"z",-tt+Q,tt-Q,q-Q,q,Et,Z,$.wall,pe,F,1);for(let[vt,we]of[[Nt,1],[re,-1]])for(let Xt of vt){let si=we*(tt-Q-.7);Xt.y0&&!(ut&&O.inHole(Xt.c,si))&&O.window(Xt.c,si,0,we,ut)}for(let vt of pe)for(let we of[-1,1]){let Xt=we*(q-Q-.7);ut&&O.inHole(Xt,vt.c)||O.window(Xt,vt.c,we,0,ut)}let me=Et+Z-.2,Te=Et+Z,he="#8a6c4c";if(b&&ut===0){let vt=dt+2.95,we=pt+1.35;Y.bx(-q+Q,dt,me,Te,-tt+Q,tt-Q,he,{walk:!0}),Y.bx(vt,q-Q,me,Te,-tt+Q,tt-Q,he,{walk:!0}),Y.bx(dt,vt,me,Te,we,tt-Q,he,{walk:!0});for(let Xt=0;Xt<9;Xt++)Y.bx(dt+Xt*.31,Xt===8?vt+.02:dt+(Xt+1)*.31+.02,.12,.12+(Xt+1)*.31,pt,we,Xt%2?"#7a5c40":"#84664a",{walk:!0});Y.bx(dt,vt,Te+.8,Te+.88,we,we+.07,"#5d442e");for(let Xt=0;Xt<4;Xt++)Y.bx(dt+Xt*.95,dt+Xt*.95+.06,Te,Te+.8,we,we+.06,"#5d442e");Y.bx(dt,vt,Te,Te+.9,we,we+.07,null,!0)}else Y.bx(-q+Q,q-Q,me,Te,-tt+Q,tt-Q,he,{walk:!0})}{let ut=q-1.7,Et=tt-1.9;if(Math.abs(ut-U)>2.2){Y.bx(ut-.7,ut+.7,.84,.92,Et-.45,Et+.45,"#6e5034");for(let[Nt,re]of[[-.6,-.36],[.54,-.36],[-.6,.3],[.54,.3]])Y.bx(ut+Nt,ut+Nt+.07,.12,.84,Et+re,Et+re+.07,"#5b412a");Y.bx(ut-.7,ut+.7,.12,.92,Et-.45,Et+.45,null,!0)}}if($.flat)Y.bx(-q-.2,q+.2,D,D+.25,-tt-.2,tt+.2,B($.wall,.8),{walk:!0});else{et(Y,V,X,D,X*.42,$.roof,$.wall);let ut=q*.55;Y.bx(ut-.35,ut+.35,D,D+X*.42+.7,-tt*.35-.35,-tt*.35+.35,"#8a5a44")}}function xt(L,N,H,V=12,X=18){let nt=k(L,N,c(L,N)+.02,H),$=V/2,Y=X/2,q="#7c4a34",tt={c:.5,w:4,y0:0,y1:3.4};Dt(nt,V,X),bt(nt,V,X),nt.bx(-$,$,-1.2,.08,-Y,Y,"#8b7a58",{walk:!0});for(let[D,F,O]of[[Y-Q,Y,1],[-Y,-Y+Q,-1]])G(nt,"x",-$,$,D,F,.08,4.2,q,[tt],{c:"#d8d2c2"},O);for(let[D,F,O]of[[-$,-$+Q,-1],[$-Q,$,1]])G(nt,"z",-Y+Q,Y-Q,D,F,.08,4.2,q,[j(-4),j(4)],{c:"#d8d2c2"},O);{let D=Yt(nt,V,X,nt.v(0,.08,0)[1],1,[[tt.c,1],[tt.c,-1]]);for(let F of D.doors)F.side=F.side.map((O,U)=>{let K=[-2.7,2.7,-3.8,3.8][U],st=nt.T(tt.c+K,(F===D.doors[0]?1:-1)*(Y+.75));return{x:st[0],z:st[1]}});for(let F of[-1,1])for(let O of[-4,4])[[-1,-4],[1,4]].some(U=>U[0]===F&&U[1]===O)||D.window(F*($-Q-.7),O,F,0,0)}let b=k(L,N,c(L,N)+.02,(H+1)%4);et(b,X,V,4.28,3.6,"#6d5a52",q);for(let[D,F]of[[-$+1.6,-4],[-$+1.6,-2.5],[$-1.6,3],[$-1.6,4.6]])nt.bx(D-.9,D+.9,.08,1.2,F-.7,F+.7,"#c2a255",!0);{let D=nt.T(-$+1.6,-1);g(D[0],D[1],1.2);let F=nt.T($-1.6,1.6);g(F[0],F[1],1.2)}}let zt=(L,N,H,V,X=1.05,nt="#8f897b",$=.45)=>{let Y=L===H,q=Math.abs(Y?V-N:H-L),tt=Math.max(1,Math.round(q/4)),b=Math.sign(Y?V-N:H-L)*q/tt;for(let D=0;D<tt;D++){let F=(Y?N:L)+b*D,O=F+b,U=Math.min(F,O),K=Math.max(F,O),st=(U+K)/2,dt=Y?L:st,pt=Y?st:N;if(s(dt,pt)<1.2||ie(dt,pt,Y?1:4,Y?4:1,0,0))continue;let ut=c(dt,pt),Et=Y?[L-$/2,L+$/2,U,K]:[U,K,N-$/2,N+$/2];w.box(Et[0],Et[1],ut-.8,ut+X,Et[2],Et[3],nt),w.box(Et[0]-.05,Et[1]+.05,ut+X,ut+X+.09,Et[2]-.05,Et[3]+.05,B(nt,.82)),A(Et[0],Et[1],ut-1,ut+X+.05,Et[2],Et[3]);for(let Nt of[-1,1])g(Y?L+Nt*.85:st,Y?st:N+Nt*.85,X)}},yt=(L,N,H,V,X,nt)=>{if(ie(L,N,H,V,0,.3))return;let $=c(L,N);w.box(L-H/2,L+H/2,$-.5,$+X,N-V/2,N+V/2,nt),A(L-H/2,L+H/2,$-1,$+X,N-V/2,N+V/2);for(let[Y,q]of[[H/2+.7,0],[-H/2-.7,0],[0,V/2+.7],[0,-V/2-.7]])g(L+Y,N+q,X);return $},Ht=(L,N,H)=>{for(let nt=0;nt<4;nt++)for(let $=0;$<6-nt%2;$++){let Y=-1.7+($+nt%2*.5)*.5666666666666667,q=c(L,N)+nt*.25;H?w.box(L-.28,L+.28,q,q+.24,N+Y+.02,N+Y+3.4/6-.02,$%2?"#a3946c":"#958660"):w.box(L+Y+.02,L+Y+3.4/6-.02,q,q+.24,N-.28,N+.28,$%2?"#a3946c":"#958660")}let X=c(L,N);H?A(L-.3,L+.3,X-1,X+1,N-3.4/2,N+3.4/2):A(L-3.4/2,L+3.4/2,X-1,X+1,N-.3,N+.3);for(let nt of[-1,1])g(H?L+nt:L,H?N:N+nt,1)},Zt=(L,N,H,V)=>{if(ie(L,N,H?2:4.4,H?4.4:2,0,.4))return;let X=k(L,N,c(L,N),H?0:1);X.bx(-.9,.9,.35,.95,-2.1,2.1,V),X.bx(-.78,.78,.95,1.45,-1.1,1,"#22262a"),X.bx(-.8,.8,1.42,1.5,-.95,.85,V);for(let nt of[-.86,.66])for(let $ of[-1.5,1.05])X.bx(nt,nt+.2,0,.62,$,$+.62,"#1b1b1b");X.bx(-.9,.9,-.5,1.4,-2.1,2.1,null,!0);for(let[nt,$]of[[1.6,0],[-1.6,0],[0,2.8],[0,-2.8]]){let Y=X.T(nt,$);g(Y[0],Y[1],1.3)}},$t=["#d9cdb4","#cdbb98","#d3c6bb","#c6a58a","#bfc3b8","#dcd6c8"],ce=["#9a6450","#8d5c4a","#85604f","#6a6b6e"],ht=["#4d6b58","#4b5f77","#7a3d33","#5b4a3a",null],ft=L=>L[Math.floor(i()*L.length)],z=()=>({wall:ft($t),roof:ft(ce),trim:"#e9e4d6",sh:ft(ht),base:"#857d70"}),kt=(L,N,H,V,X,nt)=>{let $=N;for(;$<H;){let Y=ft([8,8,10,10,12]),q=Math.round($+Y/2),tt=L==="x"?q:V,b=L==="x"?V:q,D=8;if(q+Y/2>H)break;if(nt.some(([F,O])=>q+Y/2>F&&q-Y/2<O)){$+=2;continue}ie(tt,b,Y,D,X)||rt(tt,b,X,Y,D,i()<.6?2:1,z()),$=q+Y/2+ft([2,3,4])}};{let L=k(0,-38,c(0,-38)+.02,0),N="#b9b1a0";Dt(L,12,22),bt(L,12,22),L.bx(-6,6,-1.2,.12,-11,11,"#8b8578",{walk:!0});let H=Y=>({c:Y,w:1.2,y0:1.5,y1:5}),V={c:"#d8d2c2"};G(L,"x",-6,6,11-Q,11,.12,7,N,[{c:.5,w:2.4,y0:0,y1:3.2}],V,1),G(L,"x",-6,6,-11,-11+Q,.12,7,N,[Mt(3.5)],V,-1);for(let[Y,q,tt]of[[-6,-6+Q,-1],[6-Q,6,1]])G(L,"z",-11+Q,11-Q,Y,q,.12,7,N,[-7,-2.5,2,6.5].map(H),V,tt);et(k(0,-38,c(0,-38)+.02,1),22,12,7.12,5.6,"#5a5b60",N);for(let Y=0;Y<5;Y++)for(let q of[-1,1])L.bx(q*3-1.5,q*3+1.5,.12,.95,-6+Y*2.6,-5.6+Y*2.6,"#6a4c32",!0);L.bx(-1.3,1.3,.12,1.1,-9.2,-8.4,"#cfc8b8",!0);let X=k(-9,-30,c(0,-38),0);Dt(X,6,6),bt(X,6,6),X.bx(-3,3,-1,19,-3,3,N,!0),X.bx(-3.2,3.2,12,12.4,-3.2,3.2,"#d8d2c2"),X.bx(-3.3,3.3,19,19.5,-3.3,3.3,"#d8d2c2");for(let Y of[-1,1])X.bx(-.8,.8,14,17.4,Y*3-.03,Y*3+.03,"#26282b"),X.bx(Y*3-.03,Y*3+.03,14,17.4,-.8,.8,"#26282b");let nt=X.v(0,30,0),$=[[-3.5,3.5],[3.5,3.5],[3.5,-3.5],[-3.5,-3.5]].map(Y=>X.v(Y[0],19.5,Y[1]));for(let Y=0;Y<4;Y++)y.tri($[Y],$[(Y+1)%4],nt,"#4f5358",[[0,0],[3,0],[1.5,4]])}rt(2,31,2,16,10,2,{wall:"#cbb894",roof:"#5e5f63",trim:"#efe9da",sh:"#4b5f77",base:"#857d70"});let mt=[[-42,-26],[32,48]];kt("x",-106,104,-12,0,[[-23,23],mt[1]]),kt("x",-106,104,12,2,[[-23,23],mt[0]]),kt("z",-104,-22,52,3,[]),kt("z",-104,-22,28,1,[[-52,-24]]),kt("z",22,104,-46,1,[]),kt("z",42,104,-22,3,[]);for(let[L,N,H]of[[-78,-36,0],[-60,-52,1],[84,-34,0],[82,34,2],[66,44,2],[-82,38,2]])ie(L,N,10,8,H)||rt(L,N,H,10,8,1+(i()<.4),z());for(let[L,N,H,V]of[[-100,-24,-66,-24],[-100,-24,-100,-60],[62,-26,100,-26],[100,-26,100,-66],[-104,26,-64,26],[60,26,104,26],[104,26,104,60],[-62,60,-62,96],[16,44,16,80],[16,80,-12,80],[70,-50,70,-90]])zt(L,N,H,V);for(let[L,N,H,V]of[[-57,2,0,"#5b6a78"],[14,9,1,"#7a2f28"],[66,-2.2,0,"#3f4a44"],[41,-58,1,"#8a8a86"],[-35,62,1,"#6e6a52"],[-12,-14,0,"#30363c"],[91,2.4,0,"#4a3f36"]])Zt(L,N,H,V);for(let[L,N,H]of[[-22,1.5,1],[24,-1.5,1],[6,-12,0],[-8,12,0],[40,-24,0],[-34,26,0],[-88,0,1],[88,-1,1],[44,-88,0],[-30,90,0]])Ht(L,N,H);yt(4,11,3.2,3.2,.9,"#a8a294");for(let L=0;L<22;L++){let N=Math.round((i()-.5)*190),H=Math.round((i()-.5)*190);Math.hypot(N,H)<105&&s(N,H)>1.5&&yt(N,H,1.1,1.1,1.1,ft(["#7a5c38","#86663f","#5c6a4c"]))}for(let L of[qn[1],qn[2]]){let{x:N,z:H}=L,V=L.n==="west farm"?1:-1;rt(N-V*16,H-18,0,12,8,2,{...z(),wall:"#c9b79a"}),xt(N+V*18,H+2,0),xt(N-V*18,H+16,1,10,14),zt(N-30,H-32,N+30,H-32),zt(N-32,H-30,N-32,H+6),zt(N+32,H-30,N+32,H+30),Ht(N,H-24,0),Ht(N+V*3,H+24,0),Zt(N+V*4,H-8,1,"#8c3b2c");let X=c(N,H),nt=[];for(let q=0;q<12;q++)nt.push([Math.cos(q/6*Math.PI)*2.2,-Math.sin(q/6*Math.PI)*2.2]);let $=N+V*30,Y=H-14;for(let q=0;q<12;q++){let tt=nt[q],b=nt[(q+1)%12];w.quad([$+tt[0],X-1,Y+tt[1]],[$+b[0],X-1,Y+b[1]],[$+b[0],X+9,Y+b[1]],[$+tt[0],X+9,Y+tt[1]],"#a9adad"),w.tri([$+tt[0],X+9,Y+tt[1]],[$+b[0],X+9,Y+b[1]],[$,X+11,Y],"#8d9293")}A($-1.9,$+1.9,X-1,X+10,Y-1.9,Y+1.9)}for(let[L,N,H,V]of[[-284,-276,1,10],[-256,-278,0,8],[-250,-242,3,10],[-286,-244,1,8],[-268,-302,0,12]])rt(L,N,H,V,8,1+(i()<.5),z());zt(-300,-290,-300,-236),zt(-240,-290,-240,-256),Ht(-268,-258,0);{let L={wall:"#8f938c",trim:"#7c807a",sh:null,base:"#7c807a",floor:"#7f827d",flat:!0};rt(188,-302,0,8,6,1,L),rt(214,-298,3,8,6,1,L);let N=c(200,-290),H="#b9bcbc";for(let[V,X]of[[-1,-1],[1,-1],[1,1],[-1,1]])w.box(200+V-.09,200+V+.09,N-1,N+34,-290+X-.09,-290+X+.09,H);for(let V=2;V<34;V+=2.5)w.box(199,201,N+V,N+V+.09,-291.05,-290.95,V%5?H:"#a8412f"),w.box(199,201,N+V,N+V+.09,-289.05,-288.95,H),w.box(198.95,199.05,N+V,N+V+.09,-291,-289,H),w.box(200.95,201.05,N+V,N+V+.09,-291,-289,V%5?H:"#a8412f");A(198.9,201.1,N-1,N+3,-291.1,-288.9);for(let[V,X,nt]of[[186,-276,0],[198,-272,0],[212,-277,0],[178,-290,1],[178,-302,1],[226,-288,1],[194,-314,0],[208,-313,0]])Ht(V,X,nt);for(let[V,X]of[[206,-284],[193,-289],[204,-304]])yt(V,X,1.4,1.4,1.2,"#5c6a4c")}for(let L of ta)if(L[4]==="barley"||L[4]==="pasture")for(let N=0;N<7;N++){let H=Math.round(L[0]+(i()-.5)*(L[2]-16)),V=Math.round(L[1]+(i()-.5)*(L[3]-16));x(H,V)>4&&s(H,V)>3&&yt(H,V,1.5,1.3,1.25,"#b99a50")}let Ft=[],wt=(L,N)=>{if(x(L,N)<6||s(L,N)<3||ie(L,N,4,4,0))return;let H=c(L,N),V=i();if(V<.55){let X=.8+i()*.55;Ft.push({x:L,y:H+.25,z:N,s:X,sy:X*.95,r:i()*6,c:ft(["#8d897e","#7f7c73","#979183"])}),A(L-X,L+X,H-1,H+X*1.05,N-X,N+X);for(let[nt,$]of[[X+.7,0],[-X-.7,0],[0,X+.7],[0,-X-.7]])g(L+nt,N+$,1)}else{let X=i()<.5,nt=2.4+i(),$=V<.8?.75:1,Y=V<.8?"#6d5941":"#7d7050",q=V<.8?.35:.7,tt=X?[L-q,L+q,N-nt,N+nt]:[L-nt,L+nt,N-q,N+q];w.box(tt[0],tt[1],H-.4,H+$,tt[2],tt[3],Y),A(tt[0],tt[1],H-1,H+Math.max($,.85),tt[2],tt[3]);for(let b of[-1,1])for(let D of[-1.3,0,1.3])g(X?L+b*(q+.7):L+D,X?N+D:N+b*(q+.7),1)}};for(let L=0;L<330;L++)wt((i()-.5)*1060,(i()-.5)*1060);for(let L of qn.slice(1))for(let N=0;N<26;N++){let H=i()*6.283,V=L.r+8+i()*95;wt(L.x+Math.cos(H)*V,L.z+Math.sin(H)*V)}for(let L=0;L<46;L++){let N=i()*6.283,H=128+i()*80;wt(Math.cos(N)*H,Math.sin(N)*H)}let Wt=[],Rt=[],C=[],S=new Uint8Array(120*120),J=["#6b7d46","#77874c","#637542","#828c52"],ot=["#4c6446","#465d42","#556c4a"],ct=(L,N,H,V,X)=>{x(N,H)<2&&L!==Rt||s(N,H)<2.2||ie(N,H,2,2,0,1)||(L.push({x:N,y:c(N,H)-.15,z:H,s:V,sy:V*(.88+i()*.3),r:i()*6.3,c:X}),f.push({x:N,z:H,r:.34*V}))};for(let[L,N,H,V]of ta)for(let[X,nt,$,Y]of[[L-H/2,N-V/2,L+H/2,N-V/2],[L-H/2,N+V/2,L+H/2,N+V/2],[L-H/2,N-V/2,L-H/2,N+V/2],[L+H/2,N-V/2,L+H/2,N+V/2]]){if(i()<.22)continue;let q=X===$,tt=q?Y-nt:$-X,b=Math.floor(tt/4),D=Math.floor(i()*b);if(i()<.25){q?zt(X,nt+2,X,nt+tt*.6):zt(X+2,nt,X+tt*.6,nt);continue}for(let O=0;O<b;O++){if(Math.abs(O-D)<2||O%11===5)continue;let U=q?X:X+O*4+2,K=q?nt+O*4+2:nt;if(s(U,K)<4||x(U,K)<3||ie(U,K,5,5,0))continue;let st=c(U,K),dt=1.5;A(q?U-.6:U-2,q?U+.6:U+2,st-1,st+dt,q?K-2:K-.6,q?K+2:K+.6);for(let pt of[-1.2,1.2])g(q?U+pt:U,q?K:K+pt,dt);for(let pt=0;pt<4;pt++){let ut=-1.6+pt*1.05;Wt.push({x:q?U+(i()-.5)*.4:U+ut,y:st+.55,z:q?K+ut:K+(i()-.5)*.4,s:.95+i()*.3,sy:1+i()*.35,r:i()*6,c:ft(J)})}O%4===1&&i()<.6&&ct(Rt,q?U+1.4:U,q?K:K+1.4,.9+i()*.6,ft(J))}}for(let[L,N,H,V]of Ru){let X=Math.floor(Math.PI*H*V/(t?85:150));for(let nt=0;nt<X;nt++){let $=i()*6.283,Y=Math.sqrt(i()),q=L+Math.cos($)*Y*H,tt=N+Math.sin($)*Y*V;Math.max(Math.abs(q),Math.abs(tt))>585||T(q,tt,-3)||(i()<.45?ct(C,q,tt,1.1+i()*.7,ft(ot)):ct(Rt,q,tt,.9+i()*.6,ft(J)),i()<.3&&s(q,tt)>3&&Wt.push({x:q+2,y:c(q+2,tt)+.25,z:tt,s:.6+i()*.5,r:i()*6,c:ft(J)}))}for(let nt=0;nt<120;nt++)for(let $=0;$<120;$++)Math.hypot(($*10-595-L)/H,(nt*10-595-N)/V)<.95&&(S[nt*120+$]=1)}for(let L=0;L<26;L++){let N=(i()-.5)*220,H=(i()-.5)*220;Math.hypot(N,H)<118&&ct(Rt,N,H,.8+i()*.4,ft(J))}for(let L=0;L<150;L++){let N=(i()-.5)*1100,H=(i()-.5)*1100;!T(N,H,-2)&&x(N,H)>5&&ct(Rt,N,H,.8+i()*.7,ft(J))}let at=(L,N,H,V,X)=>{let nt=new bo(V,X).toNonIndexed(),$=nt.attributes.position,Y=nt.attributes.normal;for(let q=0;q<$.count;q++){let tt=$.getX(q),b=$.getY(q),D=$.getZ(q),F=Math.hypot(tt,b,D),O=1+.16*Math.sin(tt*9+b*7+D*11+L*5);Y.setXYZ(q,tt/F,b/F,D/F),$.setXYZ(q,L+tt*O,N+b*.86*O,H+D*O)}return nt},Ot=(L,N)=>{let H=[],V=[],X=[],nt=new Vt,$=L.length?Math.max(...L.map(tt=>tt[1]+tt[3])):1;for(let tt of L){let b=at(...tt,tt[4]||0),D=b.attributes.position,F=b.attributes.normal;for(let O=0;O<D.count;O++){H.push(D.getX(O),D.getY(O),D.getZ(O)),V.push(F.getX(O),F.getY(O),F.getZ(O));let U=.5+.62*gr((D.getY(O)-tt[1]+tt[3])/(2*tt[3]),0,1)*(.7+.3*D.getY(O)/$);X.push(U,U,U)}}for(let tt of N){let b=tt.attributes.position,D=tt.attributes.normal,F=tt.userData.c;nt.set(F||"#8a7a68");for(let O=0;O<b.count;O++)H.push(b.getX(O),b.getY(O),b.getZ(O)),V.push(D.getX(O),D.getY(O),D.getZ(O)),X.push(nt.r,nt.g,nt.b)}let Y=new Ce,q=(tt,b)=>Y.setAttribute(tt,new ye(new Float32Array(b),3));return q("position",H),q("normal",V),q("color",X),Y},Tt=(L,N,H)=>{let V=new bi(L,N,H,5,1,!0).toNonIndexed();return V.translate(0,H/2,0),V},Ut=(L,N,H,V)=>{let X=new Ki(L,N,7,1,!0).toNonIndexed();return X.translate(0,H+N/2,0),X.userData.c="#"+new Vt(V,V,V).getHexString(),X},ae=new _e({vertexColors:!0});r.add(mr(Ot([[0,6,0,2.2,1],[1.7,4.4,.6,1.75],[-1.5,4.8,1,1.8],[.2,4.1,-1.7,1.7],[-1,3.6,-.6,1.3],[.6,3.5,1.7,1.3]],[Tt(.2,.36,3.8)]),ae,Rt,200),mr(Ot([],[Tt(.14,.26,2.4),Ut(1.9,3.4,1.5,.62),Ut(1.5,3,3.5,.8),Ut(1.05,2.8,5.3,1)]),ae,C,200),mr(Ot([[0,0,0,1]],[]),ae,Wt,200,t));{let L=new bs(1,0);L.scale(1.15,.85,1.05);let N=L.attributes.position.count;L.setAttribute("color",new ye(new Float32Array(N*3).fill(1),3)),r.add(mr(L,new _e({vertexColors:!0,flatShading:!0}),Ft,200))}let gt=document.createElement("canvas");gt.width=gt.height=128;let It=gt.getContext("2d");It.fillStyle="#d9d9d9",It.fillRect(0,0,128,128);for(let L=0;L<8;L++)for(let N=-1;N<8;N++){let H=N*16+L%2*8,V=L*16,X=196+Math.floor(i()*60);It.fillStyle=`rgb(${X},${X},${X})`,It.fillRect(H+.5,V,15,15),It.fillStyle="rgba(0,0,0,.42)",It.fillRect(H,V+13.5,16,2.5),It.fillStyle="rgba(0,0,0,.2)",It.fillRect(H,V,1,16)}let Gt=new Ui(gt);Gt.wrapS=Gt.wrapT=Nn,Gt.colorSpace=We,Gt.anisotropy=4,r.add(w.mesh(Cc(new _e({vertexColors:!0}),.5,.26)),y.mesh(new _e({vertexColors:!0,map:Gt})));let Jt=(L,N)=>{let H=(gr(Math.floor(v(N)),0,m-1)*m+gr(Math.floor(v(L)),0,m-1))*4;return[R[H],R[H+1],R[H+2]]},Pt=8,se=t?5:3,ee=t?70:45,Me=(2*se+1)**2*ee,W=new Ls,St=[];for(let L=0;L<8;L++){let N=L*.785+.3,H=Math.cos(N*2.3)*.36,V=Math.sin(N*3.1)*.36,X=.02,nt=.17+L%3*.08,$=Math.cos(N)*.1,Y=Math.sin(N)*.1;W.tri([H-Math.cos(N)*X,0,V-Math.sin(N)*X],[H+Math.cos(N)*X,0,V+Math.sin(N)*X],[H+$,nt,V+Y],"#ffffff"),St.push(.72,.72,1.3)}let it=W.geo(),lt=it.attributes.normal,Lt=it.attributes.color;for(let L=0;L<lt.count;L++)lt.setXYZ(L,0,1,0),Lt.setXYZ(L,St[L],St[L],St[L]);let Ct=new _e({vertexColors:!0,side:je});Ct.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",ne.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))};let qt=new _i(it,Ct,Me);qt.frustumCulled=!1,qt.receiveShadow=t,qt.count=0,r.add(qt);let Ee=new le,Ve=new Pe,fe=new I,hi=new I,wi=new I(0,1,0),Us=new Vt,Ns=1e9,Ci=1e9;function zs(L){let N=Math.floor(L.x/Pt),H=Math.floor(L.z/Pt);if(N===Ns&&H===Ci)return;Ns=N,Ci=H;let V=0,X=(N+.5)*Pt,nt=(H+.5)*Pt,$=(se+.5)*Pt;for(let Y=H-se;Y<=H+se;Y++)for(let q=N-se;q<=N+se;q++){let tt=Vn((q+500)*1009+(Y+500)*9176);for(let b=0;b<ee;b++){let D=(q+tt())*Pt,F=(Y+tt())*Pt,O=tt()*6.28,U=tt(),K=Math.hypot(D-X,F-nt)/$;if(K>1||Math.abs(D)>595||Math.abs(F)>595)continue;let st=T(D,F),dt=Jt(D,F);if(dt[0]-dt[2]<24||dt[1]<dt[0]-4&&!(st&&st[4]!=="plow")||st&&st[4]==="plow"||x(D,F)<0&&dt[1]<dt[0]||h.inside(fe.set(D,c(D,F)+.1,F)))continue;let pt=st&&st[4]!=="pasture",ut=(pt?1.5:1)*(.75+U*.6)*(1-Ds(.72,1,K));ut<.1||(Ee.compose(fe.set(D,c(D,F)-.03,F),Ve.setFromAxisAngle(wi,O),hi.set(ut,ut*(pt?1.35:1),ut)),qt.setMatrixAt(V,Ee),Us.setRGB(dt[0]/255*1.06,dt[1]/255*1.08,dt[2]/255,We),qt.setColorAt(V,Us),V++)}}qt.count=V,qt.instanceMatrix.needsUpdate=!0,qt.instanceColor&&(qt.instanceColor.needsUpdate=!0)}return r.add(new Ro(16774888,.75)),h.buildNav(),{size:Xn,terrain:l,world:h,coverPts:u,trees:f,veg:{g:S,n:120,c:10},prints:d,img:M,update:zs,fog:[1.6,1.75]}}var Iu=["Cole","Ramirez","Novak","Hayes","Brooks","Ortiz","Kowalski","Reyes","Mason","Silva"],ci=(r,t,e)=>r<t?t:r>e?e:r;var Pu=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,ti=new I,Lu=new I,xr=new I,yx=new I;function Du(r,t,e,i,n){let s=r.x-e.x,o=r.y-e.y,a=r.z-e.z,l=s*t.x+o*t.y+a*t.z,c=s*s+o*o+a*a-i*i,h=l*l-c;if(h<0)return-1;let u=-l-Math.sqrt(h);return u>=0&&u<=n?u:-1}var ea=class{constructor(t,e,i=!0){this.mode=t,this.team=e,this.ai=i,this.pos=new I,this.yaw=0,this.pitch=0,this.hp=100,this.dead=!1,this.deadT=0,this.crouch=0,this.prone=0,this.stride=0,this.hide=this.show=0,this.moveAmt=0,this.vel=new I,i&&(this.mesh=xu(e===0?"blue":"red"),t.scene.add(this.mesh)),this.state="move",this.goal=new I,this.target=null,this.seen=0,this.react=0,this.fireT=0,this.burst=0,this.burstGap=0,this.supp=0,this.thinkT=Math.random()*.3,this.cover=null,this.coverT=0,this.skill=.5,this.lastSeenPos=new I,this.stuckT=0,this.mag=30,this.reloadT=0}gap(t){return this.mode.world.gap(this.pos,t)}eye(t){return t.set(this.pos.x,this.pos.y+(1.55-this.crouch*.5)*(1-this.prone)+.42*this.prone,this.pos.z)}chest(t){return t.set(this.pos.x,this.pos.y+(1.2-this.crouch*.45)*(1-this.prone)+.28*this.prone,this.pos.z)}hitParts(){let t=this.crouch,e=this.pos;if(this.prone>.5){let i=Math.sin(this.yaw),n=Math.cos(this.yaw),s=(o,a,l,c)=>[new I(e.x-i*o,e.y+a,e.z-n*o),l,c];return[s(.12,.36,.14,3),s(-.25,.22,.22,1),s(-.75,.18,.2,.7)]}return this.downed?[[new I(e.x,e.y+.25,e.z),.55,1]]:[[new I(e.x,e.y+1.62-t*.5,e.z),.14,3],[new I(e.x,e.y+1.3-t*.45,e.z),.27,1],[new I(e.x,e.y+.95-t*.38,e.z),.25,.9],[new I(e.x,e.y+.5-t*.25,e.z),.22,.6]]}damage(t,e,i,n=!1){if(!this.dead){if(this.downed){t>=8&&this.mode.kill(this,e);return}if(this.hp-=t,this.supp=Math.min(1,this.supp+.5),e&&this.ai&&!ge(this.target)&&e.team!==this.team&&(this.target=e,this.seen=1,this.react=.2,this.squad&&this.squad.report(e,this)),this.hp<=0){let s=this.ai?.55:this.mode.units.some(o=>o.team===0&&ge(o))?.75:0;!n&&t<120&&Math.random()<s?this.mode.down(this,e):this.mode.kill(this,e)}else this.ai||this.mode.onPlayerHurt(i)}}},Uu={day:{top:4161488,hor:13228518,near:120,far:700,sun:[.5,.75,.3],col:16773596,pow:2.4,amb:1.1},sunset:{top:4675983,hor:15642760,near:90,far:620,sun:[-.8,.26,-.35],col:16756848,pow:2.5,amb:.85},fog:{top:10464179,hor:12173765,near:25,far:230,sun:[.3,.9,.2],col:15331058,pow:1.1,amb:1.5}},vx={easy:.12,normal:.38,hard:.7},Lc={type:"battle",friends:7,enemies:12,tickets:1,skill:"normal",time:"day",map:"town"},yr=class{constructor(t,e){this.setup=Object.assign({},Lc,e),this.game=t,this.audio=t.audio,this.input=t.input,this.time=0;let i=t.settings.quality==="high",n=this.scene=new Ms;this.camera=new $e(72,1,.05,2500);let s=Uu[this.setup.time]||Uu.day,o=new I(...s.sun).normalize();n.add(zo(s.top,s.hor,o)),n.fog=new _s(s.hor,s.near,s.far),this.lights=Fo(n,o,s.pow,i?{size:2048,range:70}:null),this.lights.sun.color.set(s.col),this.lights.hemi.intensity=s.amb,this.sunDir=o;let a=this.setup.map!=="village",l=this.map=a?Cu(n,i):Au(n,i);this.c=a?Pc[this.setup.map]||Pc.town:{x:0,z:0,r:105},this.terrain=l.terrain,this.world=l.world,this.coverPts=l.coverPts,this.trees=l.trees,this.half=l.size/2,n.fog.near*=l.fog[0],n.fog.far*=l.fog[1],this.tac=new Vo(this),this.treeGrid=new Map;for(let h of this.trees){let u=Math.floor(h.x/20)+","+Math.floor(h.z/20);this.treeGrid.has(u)||this.treeGrid.set(u,[]),this.treeGrid.get(u).push(h)}this.fx=new Is(n),this.fx.setGround((h,u)=>this.terrain.height(h,u)),this.supp=0,this.sway=0,this.audio.windOn(.06),this.tracers=new Cs(120,16764784,.03),n.add(this.tracers.mesh),this.shots=[],this.nades=[],this.smokes=[],this.units=[],this.squads=[],this.markers=[],this.callT=0,this.nameI=0,this.friends=new dr(this,0,"Alpha"),this.squads.push(this.friends),this.playerRevT=0,this.climb=0,this.enemyLeft=0,this.over=!1,this.player=new ea(this,0,!1),this.player.ammo=30,this.player.reserve=210,this.player.nades=3,this.viewRifle=yu(),this.camera.add(this.viewRifle),n.add(this.camera),this.viewRifle.scale.setScalar(.85),this.ads=0,this.recoil=0,this.recoilYaw=0,this.fireT=0,this.reloadT=0,this.bob=0,this.hurtT=0,this.regenT=0,this.respawnT=0,this.wave=0,this.kills=0,this.waveT=0,this.spawnPlayer();let c=this.setup;this.alphaSize=Math.min(c.friends,5);for(let h=0;h<this.alphaSize;h++)this.spawnUnit(0,ti.set(this.player.pos.x+(h-1)*3,0,this.player.pos.z+4),.7);this.spawnForce(0,c.friends-this.alphaSize),this.hud=t.ui.groundHud(),t.input.setLayout("ground"),c.type==="battle"?(this.ticketsLeft=[c.friends*c.tickets,c.enemies*c.tickets],this.reinT=6,this.waveStart=0,this.spawnForce(1,c.enemies),t.ui.message(`${c.friends+1} against ${c.enemies}`,3.5)):this.nextWave(),this.started=!0}spawnPlayer(){let t=this.player;t.hp=100,t.dead=!1,t.downed=!1,t.crouch=0,t.bleed=0,t.reviveT=0;let e=this.c,i=e.r,n=new I(e.x,0,e.z+i),s=-1,o=(this.units||[]).filter(a=>a.team===1&&!a.dead);for(let a=0;a<12;a++){let l=a/12*Math.PI*2,c=new I(e.x+Math.sin(l)*i,0,e.z+Math.cos(l)*i),h=o.length?Math.min(...o.map(u=>u.pos.distanceTo(ti.set(c.x,u.pos.y,c.z)))):a===0?1e9:0;h>s&&(s=h,n=c)}if(this.world.place(t.pos.set(n.x,0,n.z)),t.pos.y=this.terrain.height(t.pos.x,t.pos.z),t.vy=0,t.vault=null,t.yaw=Math.atan2(t.pos.x-e.x,t.pos.z-e.z),t.pitch=0,this.started){let a=this.friends.members.filter(l=>!l.dead).length;for(let l=a;l<(this.setup.type==="waves"?Math.min(2,this.alphaSize):0);l++)this.spawnUnit(0,ti.set(t.pos.x+(l-.5)*4,0,t.pos.z+3),.7);this.friends.order="follow"}t.ammo=30,t.reserve=210,t.nades=3,this.reloadT=0}spawnUnit(t,e,i,n){let s=new ea(this,t,!0);return(n||(t===0?this.friends:null))?.add(s),t===0&&(s.name=Iu[this.nameI++%Iu.length]),this.world.place(s.pos.set(e.x,0,e.z)),s.pos.y=this.terrain.height(s.pos.x,s.pos.z),s.skill=i,s.yaw=Math.atan2(s.pos.x-this.c.x,s.pos.z-this.c.z),s.goal.copy(s.pos),this.units.push(s),s}spawnForce(t,e){if(e<=0)return;let i=t===0?.6:vx[this.setup.skill]+this.wave*.04,n=["Bravo","Charlie","Delta","Echo"];for(let s=0;s*4<e;s++){let o=(t===0?0:Math.PI)+(Math.random()-.5)*2,a=this.c.r+(t===0?15:60),l=this.c.x+Math.sin(o)*a,c=this.c.z+Math.cos(o)*a,h=new dr(this,t,t===0?n[s%4]:"Hostile "+(s+1),!0);this.squads.push(h),h.anchor.set(this.c.x+(Math.random()-.5)*60,0,this.c.z+(Math.random()-.5)*60),h.replanT=12;for(let u=0;u<Math.min(4,e-s*4);u++)this.spawnUnit(t,ti.set(l+(Math.random()-.5)*10,0,c+(Math.random()-.5)*10),ci(i+Math.random()*.2,0,.95),h)}this.waveStart=this.time}battleUpdate(t){let e=this.ticketsLeft,i=this.setup,n=this.player;if(this.reinT-=t,this.reinT<=0){this.reinT=4;for(let s of[0,1]){let o=s===0?i.friends:i.enemies,a=this.units.filter(c=>c.team===s&&!c.dead).length,l=Math.min(o-a,e[s]);if(!(l<=0||l<4&&l<e[s]&&a>o*.5)){if(l=Math.min(l,8),e[s]-=l,s===0){let c=Math.min(l,this.alphaSize-this.friends.members.filter(h=>!h.dead).length);for(l-=Math.max(0,c);c>0;c--)this.spawnUnit(0,ti.set(this.c.x+(Math.random()-.5)*24,0,this.c.z+this.c.r+15),.7)}this.spawnForce(s,l),this.game.ui.killfeed(s===0?"Friendly reinforcements arrived":"Enemy reinforcements spotted")}}this.squads=this.squads.filter(s=>s===this.friends||s.members.some(o=>!o.dead)),this.friends.members=this.friends.members.filter(s=>!s.dead)}this.enemyLeft===0&&e[1]<=0&&this.finish(!0)}finish(t){this.over||(this.over=!0,this.overT=2.5,this.won=t,this.game.ui.message(t?"Victory":"Defeat",3,t?"good":"bad"))}nextWave(){this.wave++,this.waveStart=this.time;let t=Math.min(Math.round(this.setup.enemies*(.5+this.wave*.25)),30);this.game.ui.message(`Wave ${this.wave}, ${t} enemies coming`,3.5),this.spawnForce(1,t);let e=this.friends.members.filter(n=>!n.dead).length;this.spawnForce(0,this.setup.friends-this.alphaSize-this.units.filter(n=>n.team===0&&!n.dead&&n.squad!==this.friends).length);for(let n=e;n<this.alphaSize;n++)this.spawnUnit(0,ti.set(this.player.pos.x+(Math.random()-.5)*8,0,this.player.pos.z+4),.7);this.squads=this.squads.filter(n=>n===this.friends||n.members.some(s=>!s.dead)),this.friends.members=this.friends.members.filter(n=>!n.dead);let i=this.player;i.dead||(i.reserve=Math.max(i.reserve,150),i.nades=Math.max(i.nades,2))}groundY(t,e){return this.terrain.height(t,e)}raycast(t,e,i,n){let s={t:i,type:null};{let l=this.world.ray(t,e,i);l>=0&&(s={t:l,type:"wall"})}let o=Math.ceil(i/20);for(let l=0;l<=o;l++){let c=t.x+e.x*l*20,h=t.z+e.z*l*20,u=this.treeGrid.get(Math.floor(c/20)+","+Math.floor(h/20));if(u)for(let d of u){let f=Du(t,e,xr.set(d.x,this.groundY(d.x,d.z)+1.2,d.z),d.r+.1,s.t);f>=0&&f<s.t&&(s={t:f,type:"wall"})}}let a=this.player.dead?this.units:this.units.concat([this.player]);for(let l of a){if(l===n||l.dead)continue;let c=t.x+e.x*s.t/2,h=t.z+e.z*s.t/2;if(!(Math.abs(l.pos.x-c)>Math.abs(e.x)*s.t/2+2||Math.abs(l.pos.z-h)>Math.abs(e.z)*s.t/2+2))for(let[u,d,f]of l.hitParts()){let g=Du(t,e,u,d,s.t);g>=0&&g<s.t&&(s={t:g,type:"unit",unit:l,mul:f})}}for(let l=.5;l<s.t;l+=1.5)if(t.y+e.y*l<this.groundY(t.x+e.x*l,t.z+e.z*l)){s={t:l,type:"ground"};break}return s}los(t,e){let i=yx.copy(e).sub(t),n=i.length();return n<.7?!0:(i.divideScalar(n),!this.raycastStatic(t,i,n-.6))}raycastStatic(t,e,i){if(this.world.ray(t,e,i,!0)>=0)return!0;if(!this.seeSmoke)for(let o of this.smokes){let a=ci((o.pos.x-t.x)*e.x+(o.pos.y+1.4-t.y)*e.y+(o.pos.z-t.z)*e.z,0,i),l=t.x+e.x*a-o.pos.x,c=t.y+e.y*a-o.pos.y-1.4,h=t.z+e.z*a-o.pos.z;if(l*l+c*c+h*h<o.r*o.r)return!0}let n=this.map.veg,s=0;for(let o=2;o<i;o+=3){let a=t.x+e.x*o,l=t.z+e.z*o,c=t.y+e.y*o-this.groundY(a,l);if(c<.2||n&&c<7&&n.g[Math.floor((l+this.half)/n.c)*n.n+Math.floor((a+this.half)/n.c)]&&(s+=3)>42)return!0}return!1}collide(t,e=.35){this.world.collide(t,e);let i=this.treeGrid.get(Math.floor(t.x/20)+","+Math.floor(t.z/20));if(i)for(let s of i){let o=t.x-s.x,a=t.z-s.z,l=Math.hypot(o,a),c=s.r+e;l<c&&l>1e-4&&(t.x=s.x+o/l*c,t.z=s.z+a/l*c)}let n=this.half-(this.half>400?35:5);t.x=ci(t.x,-n,n),t.z=ci(t.z,-n,n),t.y=this.world.surface(t.x,t.z,t.y)}shoot(t,e,i,n,s){let o=this.raycast(e,i,400,t),a=ti.copy(e).addScaledVector(i,o.t);if(s&&this.shots.push({pos:e.clone().addScaledVector(i,2),vel:i.clone().multiplyScalar(420),life:o.t/420,tracer:!0,len:3}),o.type==="unit"){let c=o.unit;t.ai&&c.team===t.team||c.damage(n*o.mul,t,i,o.mul>2),this.fx.blood(a),this.audio.impact(a,"unit"),t===this.player&&(this.audio.hit(),this.game.ui.hitmark(o.mul>2))}else o.type&&(this.fx.dust(a,1,o.type),o.type==="wall"&&this.fx.spark(a),this.audio.impact(a,o.type));for(let c of this.units){if(!ge(c)||c.team===t.team||!c.squad||c.squad.contacts.has(t))continue;let h=c.pos.distanceTo(e);if(h<140&&Math.random()<.5){let u={unit:t,pos:new I(e.x+(Math.random()-.5)*h*.15,e.y,e.z+(Math.random()-.5)*h*.15),t:this.time,first:this.time,eye:new I(e.x,e.y,e.z)};c.squad.alarm=this.time,c.squad.contacts.set(t,u)}}let l=this.units.concat([this.player]);for(let c of l){if(c===t||c.dead||c.team===t.team)continue;let h=c.eye(Lu),u=ci(xr.copy(h).sub(e).dot(i),0,o.t);if(xr.copy(e).addScaledVector(i,u).distanceTo(h)<2.2){if(c.supp=Math.min(1,c.supp+(c.ai?.14:.25)),c===this.player){let d=xr.copy(e).addScaledVector(i,u);this.audio.crack(this.audio.where(d).pan,d.distanceTo(h)),this.supp=Math.min(1,this.supp+.22)}c.ai&&!ge(c.target)&&c.squad&&ge(t)&&c.squad.report(t,c)}}}throwNade(t,e,i,n=null,s=3){let o={pos:t.clone(),vel:n||e.clone().multiplyScalar(17).add(new I(0,4,0)),t:s,owner:i};return o.mesh=new Kt(new ni(.07,8,6),new _e({color:3885612})),this.scene.add(o.mesh),this.nades.push(o),o}throwSmoke(t,e){let i=t.eye(new I),n=1.5,s=new I((e.x-i.x)/n,(this.groundY(e.x,e.z)-i.y)/n+9.81*n/2,(e.z-i.z)/n);this.throwNade(i,s,t,s,2.1).smoke=!0}explode(t,e){this.seeSmoke=!0,this.fx.explosion(t,.45,null,{ground:!0,cam:this.camera.position}),this.audio.explosion(t,.7);let i=t.distanceTo(this.camera.position);i<25&&(this.supp=Math.min(1,this.supp+(25-i)/15));for(let n of this.units.concat([this.player])){if(n.dead)continue;let s=(n.downed?ti.copy(n.pos).setY(n.pos.y+.3):n.chest(ti)).distanceTo(t);s<9&&this.los(Lu.copy(t).setY(t.y+.4),n.chest(xr))?n.damage(Math.round(160*(1-s/9)**1.3),e,ti.copy(n.pos).sub(t).normalize()):s<20&&(n.supp=1)}this.seeSmoke=!1}kill(t,e){if(t.dead)return;e&&(this.lastHit=this.time);let i=t.downed;t.dead=!0,t.downed=!1,t.hp=0,t.ai&&(t.deadT=i?1:0),this.onDeath(t,e,i)}down(t,e){if(this.lastHit=this.time,t.downed=!0,t.hp=0,t.bleed=t.ai?t.team===1?22:40:35,t.reviveT=0,t.downedBy=e,t.medic=null,t.order&&t.order.type==="revive"&&t.order.target&&(t.order.target.medic=null),t.order=null,t.target=null,t.cover&&(t.cover.taken=null,t.cover=null),t===this.player){this.game.ui.message("",0),this.audio.hurt(),this.audio.deafen(.6),this.crouching=!1,this.ads=0,this.adsToggle=!1;return}e===this.player&&t.team===1&&(this.kills++,t.credited=!0,this.game.ui.killfeed("Enemy wounded")),t.team===0&&this.callout(t,Math.random()<.5?"I'm hit! I'm hit!":"Medic! I need a medic!")}revive(t,e){if(t.downed=!1,t.hp=40,t.reviveT=0,t.medic=null,t.bleed=0,t===this.player){this.game.ui.message("Back on your feet",2.5,"good");return}t.team===0&&e===this.player?this.callout(t,"Thanks, I owe you one."):t.team===0&&this.callout(e,`${t.name} is back up!`)}foesOf(t){let e=this.units.filter(i=>i.team!==t&&ge(i));return t===1&&ge(this.player)&&e.push(this.player),e}bearing(t){let e=this.player,i=t.x-e.pos.x,n=t.z-e.pos.z,s=Math.atan2(-i,-n)-e.yaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let o=s*180/Math.PI,a=Math.round(Math.hypot(i,n)/10)*10;return{dir:Math.abs(o)<25?"front":Math.abs(o)>150?"behind":o>0?o<70?"front-left":"left":o>-70?"front-right":"right",d:Math.max(10,a)}}callout(t,e){!t||t.squad!==this.friends||(this.game.ui.callout((t.name||"Squad")+": "+e),this.audio.radio&&this.audio.radio())}callContact(t,e){if(this.time-this.callT<2.5){this.markers.push({unit:e,pos:e.pos.clone(),t:4});return}this.callT=this.time;let i=this.bearing(e.pos),n=[...this.friends.contacts.values()].filter(s=>this.time-s.t<3).length;this.callout(t,`Contact ${i.dir}, ${i.d} meters${n>1?`, ${n} hostiles`:""}!`),this.markers.push({unit:e,pos:e.pos.clone(),t:4})}onDeath(t,e,i){t===this.player?(this.game.ui.message(i?"Bled out":"Killed",3.5,"bad"),this.respawnT=4,this.audio.hurt(),this.audio.deafen(.8)):(e===this.player&&!t.credited?(t.team===1&&this.kills++,this.game.ui.killfeed(t.team===1?"Enemy killed":"Friendly fire!")):t.team===1&&!i&&this.game.ui.killfeed("Squad got one"),t.squad===this.friends&&this.game.ui.killfeed(`${t.name} was killed`),t.cover&&(t.cover.taken=null,t.cover=null))}onPlayerHurt(t){window.buzz&&window.buzz(40),this.audio.hurt(),this.supp=Math.min(1,this.supp+.35),this.hurtT=0,this.regenT=0,t&&this.game.ui.damageDir(t,this.player.yaw)}playerUpdate(t){let e=this.player,i=this.input,n=this.game.settings,s=i.gb;if(e.dead){if(this.over)return;if(this.setup.type==="battle"&&this.ticketsLeft[0]<=0){let y=this.friends.alive().concat(this.units.filter(G=>G.team===0&&ge(G)&&G.squad!==this.friends));if(!y.length){this.finish(!1);return}if(this.respawnT-=t,this.respawnT>0)return;let A=y[0],B=A.pos.clone(),k=A.yaw;A.cover&&(A.cover.taken=null),A.dead=!0,this.scene.remove(A.mesh),this.units.splice(this.units.indexOf(A),1),A.squad.members.splice(A.squad.members.indexOf(A),1),this.spawnPlayer(),e.pos.copy(B),e.yaw=k,this.game.ui.message("You took over for "+(A.name||"a soldier"),2.5);return}this.respawnT-=t,this.respawnT<=0&&(this.setup.type==="battle"&&this.ticketsLeft[0]--,this.spawnPlayer());return}let o=i.layouts.ground,a=this.friends,l=a.alive()[0];if(s.oFollow.pressed){a.order="follow",a.house=a.breach=null;for(let y of a.alive())y.order&&y.order.type!=="revive"&&(y.order=null);this.callout(l,"Roger, on you.")}if(s.oHold.pressed){a.order="hold",a.anchor.copy(e.pos),a.breach=null,a.house=this.world.houseAt(e.pos);for(let y of a.alive())y.order&&y.order.type!=="revive"&&(y.order=null);this.callout(l,a.house?"Copy, taking the windows.":"Copy, holding here.")}if(s.oMove.pressed){let y=this.camera.getWorldPosition(new I),A=this.camera.getWorldDirection(new I),B=this.raycast(y,A,250,e),k=this.world.houseAt({x:y.x+A.x*(B.t+.3),z:y.z+A.z*(B.t+.3)},.5),G=y.addScaledVector(A,Math.min(B.t,250)-1.5);a.order="move",a.anchor.set(G.x,0,G.z),a.breach=null,a.house=k,k&&a.anchor.set(k.mid.x,0,k.mid.z);for(let Z of a.alive())Z.order&&Z.order.type!=="revive"&&(Z.order=null);let et=this.bearing(G);this.callout(l,k?`Copy, we're taking that house, ${et.d} meters.`:`Moving to position, ${et.d} meters.`),this.markers.push({unit:null,pos:G.clone(),t:3,order:!0})}for(let[y,A]of[[s.oFollow,"follow"],[s.oHold,"hold"],[s.oMove,"move"]])y.e.classList.toggle("cur",this.friends.order===A);if(o.classList.toggle("nosquad",this.alphaSize===0),e.downed){o.classList.add("downed"),o.classList.remove("canrevive"),e.beingRevived||(e.bleed-=t),e.beingRevived=!1,e.vel.set(0,0,0),i.consumeLook(),(s.giveup.pressed||e.bleed<=0)&&this.kill(e,e.downedBy);return}o.classList.remove("downed");let c=null,h=2.4;for(let y of this.units)if(y.team===0&&y.downed&&!y.dead){let A=Math.hypot(y.pos.x-e.pos.x,y.pos.z-e.pos.z);A<h&&(h=A,c=y)}o.classList.toggle("canrevive",!!c),c&&s.revive.down?(c.beingRevived=!0,this.playerRevT+=t,this.revTarget=c,this.playerRevT>=3&&(this.revive(c,e),this.playerRevT=0)):this.playerRevT=0;let u=i.consumeLook(),d=.0042*n.sensitivity*(this.ads>.5?.55:1);e.yaw-=u.dx*d,e.pitch-=u.dy*d*(n.invertLook?-1:1),i.key("ArrowLeft")&&(e.yaw+=t*2),i.key("ArrowRight")&&(e.yaw-=t*2),i.key("ArrowUp")&&(e.pitch+=t*1.5),i.key("ArrowDown")&&(e.pitch-=t*1.5),u.dy>0&&(this.climb=Math.max(0,this.climb-u.dy*d)),e.pitch=ci(e.pitch,-1.35,1.35);let f=i.gStick.x,g=i.gStick.y;i.key("KeyW")&&(g=-1),i.key("KeyS")&&(g=1),i.key("KeyA")&&(f=-1),i.key("KeyD")&&(f=1);let x=Math.min(1,Math.hypot(f,g));(s.crouch.pressed||i.key("KeyC")&&!this._kc)&&(this.crouching=!this.crouching),this._kc=i.key("KeyC");let m=x>.92&&g<-.6&&this.ads<.2&&!this.crouching,p=m?6.2:this.crouching?2:this.ads>.5?2.4:3.8,M=Math.sin(e.yaw),_=Math.cos(e.yaw),v=(f*_+g*M)*p,T=(-f*M+g*_)*p;if(e.vel.x+=(v-e.vel.x)*ci(t*10,0,1),e.vel.z+=(T-e.vel.z)*ci(t*10,0,1),e.vault){let y=e.vault;y.t+=t/.55;let A=Math.min(1,y.t),B=A*A*(3-2*A);e.pos.set(y.a.x+(y.b.x-y.a.x)*B,y.a.y+(y.b.y-y.a.y)*B+Math.sin(A*Math.PI)*y.h,y.a.z+(y.b.z-y.a.z)*B),A>=1&&(e.vault=null,e.vy=0)}else{let y=e.pos.y,A=e.pos.x,B=e.pos.z;e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.collide(e.pos);let k=e.pos.y;k<y-.4||e.vy<0?(e.vy=(e.vy||0)-15*t,e.pos.y=Math.max(k,y+e.vy*t),e.pos.y<=k&&(e.vy=0)):e.pos.y=y+(k-y)*ci(t*16,0,1);let G=Math.hypot(e.pos.x-A,e.pos.z-B),et=Math.hypot(v,T);if(this.pushT=x>.6&&G<et*t*.45?(this.pushT||0)+t:0,this.pushT>.16){let Z=this.canVault(e.pos,v/et,T/et);Z&&(e.vault=Z,this.pushT=0,this.audio.click())}}e.crouch+=((this.crouching?1:0)-e.crouch)*ci(t*8,0,1);let E=Math.hypot(e.vel.x,e.vel.z);this.bob+=E*t*(m?1.6:1.9);let R=s.ads.down||i.key("KeyQ")||this.adsToggle&&!n.holdAim;s.ads.pressed&&!n.holdAim&&(this.adsToggle=!this.adsToggle);let P=n.holdAim?s.ads.down||i.key("KeyQ"):this.adsToggle||i.key("KeyQ");if(this.ads+=((P&&this.reloadT<=0&&!m?1:0)-this.ads)*ci(t*12,0,1),(s.reload.pressed||i.key("KeyR"))&&e.ammo<30&&e.reserve>0&&this.reloadT<=0&&this.startReload(),this.reloadT>0){let y=1-this.reloadT/2.2;this.reloadStage===0&&y>.12&&(this.reloadStage=1,this.audio.mag(!0)),this.reloadStage===1&&y>.62&&(this.reloadStage=2,this.audio.mag(!1)),this.reloadStage===2&&y>.84&&(this.reloadStage=3,this.audio.click())}if(this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)){let y=Math.min(30-e.ammo,e.reserve);e.ammo+=y,e.reserve-=y}if(this.fireT-=t,(s.fire.down||s.fire2.down||i.key("Space"))&&this.fireT<=0&&this.reloadT<=0&&!m)if(e.ammo>0){this.fireT=.092,e.ammo--;let y=this.ads>.5,A=(y?.002:.018)+E*(y?.002:.004)+this.recoil*(y?.03:.12)+this.supp*.008,B=new I(Pu()*A,Pu()*A,-1).normalize().applyQuaternion(this.camera.quaternion),k=this.camera.getWorldPosition(new I);this.shoot(e,k,B,34,(this.shotN=(this.shotN||0)+1)%3===0),this.recoil+=.035;let G=.0062*n.recoil*(this.crouching?.75:1)*(.85+Math.random()*.3);e.pitch+=G,this.climb+=G*.75,this.recoilYaw+=(Math.random()-.5)*.0026*n.recoil,this.audio.myRifle(),this.flash=.05;let et=this.viewRifle.userData.muzzle.getWorldPosition(new I);this.fx.muzzle(et,.3,B,!1),e.ammo===0&&e.reserve>0&&this.startReload()}else this.fireT<=0&&(this.audio.click(),this.fireT=.3,e.reserve>0&&this.startReload());if((s.nade.pressed||i.key("KeyG")&&!this._kg)&&e.nades>0){e.nades--;let y=new I(0,.25,-1).normalize().applyQuaternion(this.camera.quaternion);this.throwNade(this.camera.getWorldPosition(new I),y,e)}if(this._kg=i.key("KeyG"),this.recoil*=Math.exp(-t*9),this.fireT<-.04&&this.climb>0){let y=this.climb*(1-Math.exp(-t*7));e.pitch-=y,this.climb-=y}e.yaw+=this.recoilYaw,this.recoilYaw*=.6,this.hurtT+=t,this.hurtT>6&&e.hp<100&&(e.hp=Math.min(100,e.hp+t*6)),s.pause.pressed&&this.game.pause()}canVault(t,e,i){let n=this.world,s=0;Math.abs(e)>Math.abs(i)?(i=0,e=Math.sign(e)):(e=0,i=Math.sign(i));for(let l of n.near(t.x+e*.6,t.z+i*.6)){let c=t.x+e*.6,h=t.z+i*.6;c>l.x0&&c<l.x1&&h>l.z0&&h<l.z1&&l.y1>t.y+.5&&l.y0<t.y+1&&(s=Math.max(s,l.y1-t.y))}if(s<.5||s>1.35)return null;let o=new I(t.x,t.y+s+.45,t.z),a=new I(e,0,i);if(n.ray(o,a,1.9,!0)>=0)return null;for(let l=1.2;l<=2.4;l+=.3){let c=t.x+e*l,h=t.z+i*l,u=n.surface(c,h,t.y+.3);if(n.room(c,h,u,.34)&&Math.abs(u-t.y)<1.2)return{a:t.clone(),b:new I(c,u,h),t:0,h:s*.72}}return null}startReload(){this.reloadT>0||(this.reloadT=2.2,this.reloadStage=0)}updateCamera(t){let e=this.player,i=this.camera;this.supp=Math.max(0,this.supp-t*.28);let n=e.dead?.35:e.downed?.45:1.62-e.crouch*.55,s=Math.sin(this.bob*2)*.035*(1-this.ads*.8),o=Math.cos(this.bob)*.025*(1-this.ads*.8),a=this.fx.shake*.05+this.supp*.006,l=this.time,c=Math.sin(l*1.1)*.0025*(1+this.supp*3)*(this.ads>.5?.6:1),h=Math.sin(l*1.7)*.002*(1+this.supp*3);i.position.set(e.pos.x+(Math.random()-.5)*a,e.pos.y+n+s+(Math.random()-.5)*a,e.pos.z),i.rotation.set(e.pitch+h+(Math.random()-.5)*a*.5,e.yaw+c+(Math.random()-.5)*a*.5,e.dead?.6:e.downed?.35+Math.sin(this.time*.8)*.05:0,"YXZ"),i.fov=72-this.ads*30,i.updateProjectionMatrix();let u=this.viewRifle,d=this.ads,f=u.userData.sightY*.85,g=this.recoil*2,x=0,m=0,p=-.09,M=-.06;if(this.reloadT>0){let v=1-this.reloadT/2.2,T=Math.min(1,v/.15),E=Math.min(1,Math.max(0,(1-v)/.12)),R=Math.min(T,E);x=.55*R,g+=-.25*R,m=-.06*R,v>.1&&v<.62&&(M=-.06-Math.min(1,(v-.1)/.12)*.35),v>=.45&&v<.62&&(M=-.41+(v-.45)/.17*.35)}u.position.set(.19*(1-d)+o+c*2,-.19*(1-d)-f*d+m,-.38+d*.02+this.recoil*.35),u.rotation.set(g,.05*(1-d),x),u.userData.mag.position.set(0,M,p),u.visible=!e.dead&&!e.downed;let _=this.lights.sun;_.position.copy(e.pos).addScaledVector(this.sunDir,150),_.target.position.copy(e.pos),this.fx.setScale(innerHeight,i.fov),this.audio.setListener(i.position,i.getWorldDirection(ti))}update(t){this.time+=t,this.input.update(),this.world.budget=2,this.tac.budget=1,this.playerUpdate(t),this.map.update(this.player.pos);for(let i of this.units)Go(this,i,t);for(let i of this.markers)i.t-=t,ge(i.unit)&&i.pos.copy(i.unit.pos);this.markers=this.markers.filter(i=>i.t>0&&ge(i.unit)),this.units=this.units.filter(i=>i.dead&&i.deadT>25?(this.scene.remove(i.mesh),!1):!0);for(let i of this.nades){i.t-=t,i.vel.y-=9.81*t;let n=i.pos.clone();i.pos.addScaledVector(i.vel,t);let s=this.world.surface(i.pos.x,i.pos.z,i.pos.y);i.pos.y<s+.07&&(i.pos.y=s+.07,i.vel.y=Math.abs(i.vel.y)*.3,i.vel.x*=.6,i.vel.z*=.6),this.world.inside(i.pos)&&(i.pos.copy(n),i.vel.x*=-.4,i.vel.z*=-.4),i.mesh.position.copy(i.pos),i.t<=0&&(i.smoke?this.smokes.push({pos:i.pos.clone(),t:0,r:.5,e:0}):this.explode(i.pos,i.owner),this.scene.remove(i.mesh))}this.nades=this.nades.filter(i=>i.t>0);for(let i of this.smokes)i.t+=t,i.r=4.6*ci(i.t/2,.1,1)*ci((19-i.t)/3,0,1),i.t<15&&(i.e-=t)<=0&&(i.e=.22,this.fx.smokeScreen(i.pos,4.6*ci(i.t/2,.3,1)));this.smokes=this.smokes.filter(i=>i.t<19);for(let i of this.shots)i.pos.addScaledVector(i.vel,t),i.life-=t;this.shots=this.shots.filter(i=>i.life>0),this.tracers.sync(this.shots);let e=this.units.filter(i=>i.team===1&&ge(i)).length;if(e===0)for(let i of this.units)i.team===1&&i.downed&&this.kill(i,null);if(this.enemyLeft=e,this.over){if(this.overT-=t,this.overT<=0){this.game.endBattle(this.won,[["Your kills",this.kills],["Your side left",this.units.filter(i=>i.team===0&&ge(i)).length+(ge(this.player)?1:0)],["Enemies left",e],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.setup.type==="battle"?this.battleUpdate(t):e===0&&(this.waveT+=t,this.waveT>5?(this.waveT=0,this.nextWave()):this.waveT<t*1.5&&this.game.ui.message("Clear. Next wave soon",3,"good"));this.fx.update(t),this.updateCamera(t),this.drawHud(e)}drawHud(t){let e=this.player,i=Math.hypot(e.vel.x,e.vel.z);this.hud.set({hp:Math.round(e.hp),ammo:e.ammo,reserve:e.reserve,nades:e.nades,reload:this.reloadT>0?1-this.reloadT/2.2:0,spread:this.ads>.5?0:14+i*3+this.recoil*200,ads:this.ads>.5,heading:(-e.yaw*180/Math.PI%360+360)%360,wave:this.wave,enemies:t,kills:this.kills,battle:this.setup.type==="battle"?{us:this.units.filter(a=>a.team===0&&ge(a)).length+(ge(e)?1:0)+this.ticketsLeft[0],them:t+this.ticketsLeft[1]}:null,crouch:this.crouching,dead:e.dead,supp:this.supp,downed:e.downed,bleed:Math.max(0,Math.ceil(e.bleed||0)),beingRevived:!!(e.downed&&e.medic&&e.medic.reviving===e),revProg:this.playerRevT/3,roster:this.friends.members.filter(a=>!a.dead).map(a=>({name:a.name,state:a.downed?"down":a.order&&a.order.type==="revive"?"medic":"ok"})),order:this.friends.order});let n=[],s=new Set;for(let a of this.units)a.team===0&&!a.dead&&a.target&&a.seen>0&&s.add(a.target);for(let a of this.units)a.dead||a.team===1&&!s.has(a)&&!this.friends.contacts.has(a)&&!(this.los(this.camera.position,a.chest(ti))&&a.pos.distanceTo(e.pos)<150)||n.push({dx:a.pos.x-e.pos.x,dz:a.pos.z-e.pos.z,team:a.team});this.hud.radar(n,e.yaw,this.map,e.pos);let o=[];for(let a of this.markers)ti.copy(a.pos).setY(a.pos.y+(a.order?.5:1.9)).project(this.camera),o.push({x:(ti.x*.5+.5)*innerWidth,y:(-ti.y*.5+.5)*innerHeight,behind:ti.z>1,d:Math.round(a.pos.distanceTo(e.pos)),a:Math.min(1,a.t),order:a.order});this.hud.markers(o)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var _x="v0.6.3 sharper soldiers",Mx={control:"joystick",invert:!1,sensitivity:1,holdAim:!1,quality:"high",volume:.8,invertLook:!1,recoil:1,btnOpacity:1,layouts:{},groundSetup:Lc,airSetup:Ec},Dc=class{constructor(){this.settings=Object.assign({},Mx);try{Object.assign(this.settings,JSON.parse(localStorage.getItem("sh-settings")||"{}"))}catch{}let t=document.getElementById("app");this.renderer=new fo({antialias:this.settings.quality==="high",powerPreference:"high-performance"}),this.renderer.outputColorSpace=We,this.renderer.toneMapping=cc,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=lc,t.appendChild(this.renderer.domElement),this.audio=new Yo,this.audio.setVolume(this.settings.volume),this.ui=new $o(t,this),this.input=new Xo(t),this.input.applyLayout(this.settings.layouts),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.mode=null,this.paused=!1,this.menuScene(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode&&!this.paused&&this.pause(),this.audio.ctx&&(document.hidden?this.audio.ctx.suspend():this.audio.ctx.resume())}),window.onAndroidBack=()=>this.mode?(this.paused?this.quit():this.pause(),!0):!1,this.last=performance.now(),this.renderer.setAnimationLoop(e=>this.frame(e)),window.__game=this,window.__ai=Go}saveSettings(){localStorage.setItem("sh-settings",JSON.stringify(this.settings)),this.audio.setVolume(this.settings.volume),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.applyQuality(),this.mode instanceof Wn&&this.input.setTilt(this.settings.control==="tilt")}applyQuality(){let t=this.settings.quality==="high";this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,t?1.6:1)),this.renderer.shadowMap.enabled=t,this.resize()}menuScene(){this.ui.mainMenu(_x),this.input.setLayout("none"),this.backdrop=new Wn(this,{combat:!1,backdrop:!0}),this.input.setLayout("none"),this.backdrop.hud.remove(),this.audio.silence(),this.ui.message("",0),this.applyQuality()}start(t){this.audio.start(),this.audio.setVolume(this.settings.volume);try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}this.ui.clearMenus(),this.ui.loading(!0),setTimeout(()=>{this.backdrop&&(this.backdrop.dispose(),this.backdrop=null),this.mode&&(this.mode.dispose(),this.mode=null),this.kind=t,this.mode=t==="ground"?new yr(this,this.settings.groundSetup):new Wn(this,{combat:t==="air",runway:t==="free",setup:this.settings.airSetup}),this.paused=!1,this.ui.loading(!1),this.resize(),document.body.classList.add("ingame")},30)}pause(){!this.mode||this.paused||(this.paused=!0,this.audio.silence(),this.input.setLayout("none"),this.ui.pauseMenu(()=>this.resume(),()=>this.quit()))}endBattle(t,e){if(!this.mode||this.paused)return;this.paused=!0,this.audio.silence(),this.input.setLayout("none");let i=this.kind;this.ui.endScreen(t,e,()=>this.start(i),()=>{this.quit(),this.ui.setup(i)},()=>this.quit())}resume(){this.ui.clearMenus(),this.paused=!1,this.input.setLayout(this.mode instanceof yr?"ground":"jet"),this.mode instanceof Wn&&this.audio.engineOn(),this.last=performance.now()}quit(){if(window.__updateReady&&window.Android&&Android.reload){Android.reload();return}this.ui.clearMenus(),this.mode.dispose(),this.mode=null,this.paused=!1,document.body.classList.remove("ingame"),this.menuScene()}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e);let i=this.mode||this.backdrop;i&&i.resize(t,e)}frame(t){let e=Math.min(.05,(t-this.last)/1e3);this.last=t;let i=this.mode;if(i&&!this.paused){let n=e>.02?2:1;for(let s=0;s<n;s++)i.update(e/n);this.input.endFrame(),this.renderer.render(i.scene,i.camera)}else!i&&this.backdrop?(this.backdropFly(e),this.renderer.render(this.backdrop.scene,this.backdrop.camera)):i&&this.renderer.render(i.scene,i.camera);this.ui.tick(e)}backdropFly(t){let e=this.backdrop,i=e.player;e.time+=t,i.inp.throttle=.7,i.inp.pitch=.02+Math.sin(e.time*.3)*.05,i.inp.roll=Math.sin(e.time*.2)*.12,i.pos.y<900&&(i.inp.pitch=.3),i.physics(t),(Math.hypot(i.pos.x,i.pos.z)>5e3||!i.alive)&&(i.alive=!0,e.spawnPlayer());let n=e.camera,s=e.time*.12;n.position.copy(i.pos).add(new I(Math.sin(s)*30,7+Math.sin(s*.7)*4,Math.cos(s)*30)),n.up.set(0,1,0),n.lookAt(i.pos),n.setViewOffset(innerWidth,innerHeight,-innerWidth*.24,0,innerWidth,innerHeight),n.fov=42,n.updateProjectionMatrix(),e.fx.update(t)}};window.buzz=r=>{try{window.Android&&Android.vibrate?Android.vibrate(r):navigator.vibrate&&navigator.vibrate(r)}catch{}};new Dc;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
