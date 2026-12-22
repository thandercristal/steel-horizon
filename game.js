(()=>{var fc="170";var Yu=0,Hc=1,$u=2;var Jh=1,pc=2,qi=3,vn=0,ti=1,Ye=2,gn=0,xn=1,_n=2,Vc=3,Gc=4,Zu=5,Dn=100,Ju=101,Ku=102,ju=103,Qu=104,td=200,ed=201,id=202,nd=203,Va=204,Ga=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,ud=213,dd=214,Wa=0,qa=1,Xa=2,xs=3,Ya=4,$a=5,Za=6,Ja=7,Uo=0,fd=1,pd=2,yn=0,md=1,gd=2,xd=3,mc=4,yd=5,vd=6,_d=7;var Kh=300,ys=301,vs=302,Ka=303,ja=304,No=306,kn=1e3,zn=1001,Qa=1002,xi=1003,Md=1004;var Er=1005;var bi=1006,la=1007;var Yi=1008;var Ji=1009,jh=1010,Qh=1011,ir=1012,gc=1013,Fn=1014,Ni=1015,pr=1016,xc=1017,yc=1018,_s=1020,tu=35902,eu=1021,iu=1022,Ri=1023,nu=1024,su=1025,ps=1026,Ms=1027,vc=1028,_c=1029,ru=1030,Mc=1031;var bc=1033,Qr=33776,to=33777,eo=33778,io=33779,tl=35840,el=35841,il=35842,nl=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,yl=37819,vl=37820,_l=37821,no=36492,Ml=36494,bl=36495,ou=36283,wl=36284,Sl=36285,El=36286;var so=2300,Tl=2301,ca=2302,Wc=2400,qc=2401,Xc=2402;var bd=3200,wd=3201;var zo=0,Sd=1,mn="",Xe="srgb",Rs="srgb-linear",ko="linear",we="srgb";var Kn=7680;var Yc=519,Ed=512,Td=513,Ad=514,au=515,Rd=516,Cd=517,Id=518,Pd=519,$c=35044,Fo=35048;var Zc="300 es",$i=2e3,ro=2001,Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ha=Math.PI/180,Al=180/Math.PI;function Cs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function Ze(r,t,e){return Math.max(t,Math.min(e,r))}function Ld(r,t){return(r%t+t)%t}function ua(r,t,e){return(1-e)*r+e*t}function Gs(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ri(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var _t=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class r{constructor(t,e,i,n,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],M=n[1],v=n[4],y=n[7],T=n[2],S=n[5],C=n[8];return s[0]=o*x+a*M+l*T,s[3]=o*g+a*v+l*S,s[6]=o*p+a*y+l*C,s[1]=c*x+h*M+u*T,s[4]=c*g+h*v+u*S,s[7]=c*p+h*y+u*C,s[2]=d*x+f*M+m*T,s[5]=d*g+f*v+m*S,s[8]=d*p+f*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new oe;function lu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function oo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Dd(){let r=oo("canvas");return r.style.display="block",r}var Jc={};function Js(r){r in Jc||(Jc[r]=!0,console.warn(r))}function Ud(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Nd(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zd(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fe={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(r.r=ms(r.r),r.g=ms(r.g),r.b=ms(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mn?ko:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Zi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ms(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Kc=[.64,.33,.3,.6,.15,.06],jc=[.2126,.7152,.0722],Qc=[.3127,.329],th=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[Rs]:{primaries:Kc,whitePoint:Qc,transfer:ko,toXYZ:th,fromXYZ:eh,luminanceCoefficients:jc,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Kc,whitePoint:Qc,transfer:we,toXYZ:th,fromXYZ:eh,luminanceCoefficients:jc,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var jn,Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{jn===void 0&&(jn=oo("canvas")),jn.width=t.width,jn.height=t.height;let i=jn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=jn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kd=0,ao=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(fa(n[o].image)):s.push(fa(n[o]))}else s=fa(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function fa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Rl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,oi=class r extends Mn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=zn,n=zn,s=bi,o=Yi,a=Ri,l=Ji,c=r.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Cs(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Kh;oi.DEFAULT_ANISOTROPY=1;var Ne=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,T=(p+1)/2,S=(h+d)/4,C=(u+x)/4,A=(m+g)/4;return v>y&&v>T?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=S/i,s=C/i):y>T?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=S/n,s=A/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=C/s,n=A/s),this.set(i,n,s,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Mn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new oi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ao(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lo=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xi,this.minFilter=xi,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=xi,this.minFilter=xi,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,p*M);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let y=a*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new I,ih=new Pe,ji=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Ar.subVectors(this.max,Ws),Qn.subVectors(t.a,Ws),ts.subVectors(t.b,Ws),es.subVectors(t.c,Ws),cn.subVectors(ts,Qn),hn.subVectors(es,ts),Tn.subVectors(Qn,es);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-Tn.z,Tn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,Tn.z,0,-Tn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-Tn.y,Tn.x,0];return!ma(e,Qn,ts,es,Ar)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,Qn,ts,es,Ar))?!1:(Rr.crossVectors(cn,hn),e=[Rr.x,Rr.y,Rr.z],ma(e,Qn,ts,es,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bi=[new I,new I,new I,new I,new I,new I,new I,new I],Ei=new I,Tr=new ji,Qn=new I,ts=new I,es=new I,cn=new I,hn=new I,Tn=new I,Ws=new I,Ar=new I,Rr=new I,An=new I;function ma(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){An.fromArray(r,s);let a=n.x*Math.abs(An.x)+n.y*Math.abs(An.y)+n.z*Math.abs(An.z),l=t.dot(An),c=e.dot(An),h=i.dot(An);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Od=new ji,qs=new I,ga=new I,bn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Od.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(qs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ga)),this.expandByPoint(qs.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new I,xa=new I,Cr=new I,un=new I,ya=new I,Ir=new I,va=new I,co=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){xa.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),un.copy(this.origin).sub(xa);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=un.dot(this.direction),l=-un.dot(Cr),c=un.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(xa).addScaledVector(Cr,d),f}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,s){ya.subVectors(e,t),Ir.subVectors(i,t),va.crossVectors(ya,Ir);let o=this.direction.dot(va),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;un.subVectors(this.origin,t);let l=a*this.direction.dot(Ir.crossVectors(un,Ir));if(l<0)return null;let c=a*this.direction.dot(ya.cross(un));if(c<0||l+c>o)return null;let h=-a*un.dot(va);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class r{constructor(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g)}set(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/is.setFromMatrixColumn(t,0).length(),s=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,Hd)}lookAt(t,e,i){let n=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),dn.crossVectors(i,mi),dn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),dn.crossVectors(i,mi)),dn.normalize(),Pr.crossVectors(mi,dn),n[0]=dn.x,n[4]=Pr.x,n[8]=mi.x,n[1]=dn.y,n[5]=Pr.y,n[9]=mi.y,n[2]=dn.z,n[6]=Pr.z,n[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],M=i[3],v=i[7],y=i[11],T=i[15],S=n[0],C=n[4],A=n[8],b=n[12],_=n[1],R=n[5],U=n[9],k=n[13],B=n[2],Q=n[6],$=n[10],tt=n[14],j=n[3],Mt=n[7],bt=n[11],Ut=n[15];return s[0]=o*S+a*_+l*B+c*j,s[4]=o*C+a*R+l*Q+c*Mt,s[8]=o*A+a*U+l*$+c*bt,s[12]=o*b+a*k+l*tt+c*Ut,s[1]=h*S+u*_+d*B+f*j,s[5]=h*C+u*R+d*Q+f*Mt,s[9]=h*A+u*U+d*$+f*bt,s[13]=h*b+u*k+d*tt+f*Ut,s[2]=m*S+x*_+g*B+p*j,s[6]=m*C+x*R+g*Q+p*Mt,s[10]=m*A+x*U+g*$+p*bt,s[14]=m*b+x*k+g*tt+p*Ut,s[3]=M*S+v*_+y*B+T*j,s[7]=M*C+v*R+y*Q+T*Mt,s[11]=M*A+v*U+y*$+T*bt,s[15]=M*b+v*k+y*tt+T*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-n*c*u-s*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+s*o*d-n*o*f+n*c*h-s*l*h)+g*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*c-x*d*c+x*l*f-a*g*f-u*l*p+a*d*p,v=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*x*c-m*u*c+m*a*f-o*x*f-h*a*p+o*u*p,T=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,S=e*M+i*v+n*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=M*C,t[1]=(x*d*s-u*g*s-x*n*f+i*g*f+u*n*p-i*d*p)*C,t[2]=(a*g*s-x*l*s+x*n*c-i*g*c-a*n*p+i*l*p)*C,t[3]=(u*l*s-a*d*s-u*n*c+i*d*c+a*n*f-i*l*f)*C,t[4]=v*C,t[5]=(h*g*s-m*d*s+m*n*f-e*g*f-h*n*p+e*d*p)*C,t[6]=(m*l*s-o*g*s-m*n*c+e*g*c+o*n*p-e*l*p)*C,t[7]=(o*d*s-h*l*s+h*n*c-e*d*c-o*n*f+e*l*f)*C,t[8]=y*C,t[9]=(m*u*s-h*x*s-m*i*f+e*x*f+h*i*p-e*u*p)*C,t[10]=(o*x*s-m*a*s+m*i*c-e*x*c-o*i*p+e*a*p)*C,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=T*C,t[13]=(h*x*n-m*u*n+m*i*d-e*x*d-h*i*g+e*u*g)*C,t[14]=(m*a*n-o*x*n-m*i*l+e*x*l+o*i*g-e*a*g)*C,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,m=s*u,x=o*h,g=o*u,p=a*u,M=l*c,v=l*h,y=l*u,T=i.x,S=i.y,C=i.z;return n[0]=(1-(x+p))*T,n[1]=(f+y)*T,n[2]=(m-v)*T,n[3]=0,n[4]=(f-y)*S,n[5]=(1-(d+p))*S,n[6]=(g+M)*S,n[7]=0,n[8]=(m+v)*C,n[9]=(g-M)*C,n[10]=(1-(d+x))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=is.set(n[0],n[1],n[2]).length(),o=is.set(n[4],n[5],n[6]).length(),a=is.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ti.copy(this);let c=1/s,h=1/o,u=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,e.setFromRotationMatrix(Ti),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=$i){let l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,m;if(a===$i)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ro)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=$i){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),d=(e+t)*c,f=(i+n)*h,m,x;if(a===$i)m=(o+s)*u,x=-2*u;else if(a===ro)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},is=new I,Ti=new le,Bd=new I(0,0,0),Hd=new I(1,1,1),dn=new I,Pr=new I,mi=new I,nh=new le,sh=new Pe,He=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,rh=new I,ns=new Pe,Vi=new le,Lr=new I,Xs=new I,Gd=new I,Wd=new Pe,oh=new I(1,0,0),ah=new I(0,1,0),lh=new I(0,0,1),ch={type:"added"},qd={type:"removed"},ss={type:"childadded",child:null},_a={type:"childremoved",child:null},Fe=class r extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new I,e=new He,i=new Pe,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new le},normalMatrix:{value:new oe}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lr.copy(t):Lr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Xs,Lr,this.up):Vi.lookAt(Lr,Xs,this.up),this.quaternion.setFromRotationMatrix(Vi),n&&(Vi.extractRotation(n.matrixWorld),ns.setFromRotationMatrix(Vi),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Fe.DEFAULT_UP=new I(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new I,Gi=new I,Ma=new I,Wi=new I,rs=new I,os=new I,hh=new I,ba=new I,wa=new I,Sa=new I,Ea=new Ne,Ta=new Ne,Aa=new Ne,Un=class r{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ai.subVectors(t,e),n.cross(Ai);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ai.subVectors(n,e),Gi.subVectors(i,e),Ma.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(Gi),l=Ai.dot(Ma),c=Gi.dot(Gi),h=Gi.dot(Ma),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return Ea.setScalar(0),Ta.setScalar(0),Aa.setScalar(0),Ea.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,i),Aa.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Ea,s.x),o.addScaledVector(Ta,s.y),o.addScaledVector(Aa,s.z),o}static isFrontFacing(t,e,i,n){return Ai.subVectors(i,e),Gi.subVectors(t,e),Ai.cross(Gi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),Ai.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;rs.subVectors(n,i),os.subVectors(s,i),ba.subVectors(t,i);let l=rs.dot(ba),c=os.dot(ba);if(l<=0&&c<=0)return e.copy(i);wa.subVectors(t,n);let h=rs.dot(wa),u=os.dot(wa);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(rs,o);Sa.subVectors(t,s);let f=rs.dot(Sa),m=os.dot(Sa);if(m>=0&&f<=m)return e.copy(s);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(os,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return hh.subVectors(s,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(hh,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ra(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=Ld(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ra(o,s,t+1/3),this.g=Ra(o,s,t),this.b=Ra(o,s,t-1/3)}return fe.toWorkingColorSpace(this,n),this}setStyle(t,e=Xe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return fe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(Ze(Qe.r*255,0,255))*65536+Math.round(Ze(Qe.g*255,0,255))*256+Math.round(Ze(Qe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Qe.copy(this),e);let i=Qe.r,n=Qe.g,s=Qe.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Xe){fe.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,n=Qe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Dr);let i=ua(fn.h,Dr.h,e),n=ua(fn.s,Dr.s,e),s=ua(fn.l,Dr.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Gt;Gt.NAMES=cu;var Xd=0,zi=class extends Mn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Cs(),this.name="",this.blending=xn,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xn&&(i.blending=this.blending),this.side!==vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==Dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ii=class extends zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new I,Ur=new _t,ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$c,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ri(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ri(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array),n=ri(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ri(e,this.array),i=ri(i,this.array),n=ri(n,this.array),s=ri(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}};var uo=class extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fo=class extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yd=0,Mi=new le,Ca=new Fe,as=new I,gi=new ji,Ys=new ji,qe=new I,Ee=class r extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new oe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(gi.min,Ys.min),gi.expandByPoint(qe),qe.addVectors(gi.max,Ys.max),gi.expandByPoint(qe)):(gi.expandByPoint(Ys.min),gi.expandByPoint(Ys.max))}gi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),qe.add(as)),n=Math.max(n,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,d=new _t,f=new _t,m=new _t,x=new I,g=new I;function p(A,b,_){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(x),a[b].add(x),a[_].add(x),l[A].add(g),l[b].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){let _=M[A],R=_.start,U=_.count;for(let k=R,B=R+U;k<B;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new I,y=new I,T=new I,S=new I;function C(A){T.fromBufferAttribute(n,A),S.copy(T);let b=a[A];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let R=y.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,b=M.length;A<b;++A){let _=M[A],R=_.start,U=_.count;for(let k=R,B=R+U;k<B;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,s=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uh=new le,Rn=new co,Nr=new bn,dh=new I,zr=new I,kr=new I,Fr=new I,Ia=new I,Or=new I,fh=new I,Br=new I,$t=class extends Fe{constructor(t=new Ee,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Or.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ia.fromBufferAttribute(u,t),o?Or.addScaledVector(Ia,h):Or.addScaledVector(Ia.sub(e),h))}e.add(Or)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(s),Rn.copy(t.ray).recast(t.near),!(Nr.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(Nr,dh)===null||Rn.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(s).invert(),Rn.copy(t.ray).applyMatrix4(uh),!(i.boundingBox!==null&&Rn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=a.getX(y),C=a.getX(y+1),A=a.getX(y+2);n=Hr(this,p,t,i,c,h,u,S,C,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);n=Hr(this,o,t,i,c,h,u,M,v,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=y,C=y+1,A=y+2;n=Hr(this,p,t,i,c,h,u,S,C,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=g,v=g+1,y=g+2;n=Hr(this,o,t,i,c,h,u,M,v,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function $d(r,t,e,i,n,s,o,a){let l;if(t.side===ti?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===vn,a),l===null)return null;Br.copy(a),Br.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:r}}function Hr(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,zr),r.getVertexPosition(l,kr),r.getVertexPosition(c,Fr);let h=$d(r,t,e,i,zr,kr,Fr,fh);if(h){let u=new I;Un.getBarycoord(fh,zr,kr,Fr,u),n&&(h.uv=Un.getInterpolatedAttribute(n,a,l,c,u,new _t)),s&&(h.uv1=Un.getInterpolatedAttribute(s,a,l,c,u,new _t)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Un.getNormal(zr,kr,Fr,d.normal),h.face=d,h.barycoord=u}return h}var Le=class r extends Ee{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function m(x,g,p,M,v,y,T,S,C,A,b){let _=y/C,R=T/A,U=y/2,k=T/2,B=S/2,Q=C+1,$=A+1,tt=0,j=0,Mt=new I;for(let bt=0;bt<$;bt++){let Ut=bt*R-k;for(let Zt=0;Zt<Q;Zt++){let ie=Zt*_-U;Mt[x]=ie*M,Mt[g]=Ut*v,Mt[p]=B,c.push(Mt.x,Mt.y,Mt.z),Mt[x]=0,Mt[g]=0,Mt[p]=S>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),u.push(Zt/C),u.push(1-bt/A),tt+=1}}for(let bt=0;bt<A;bt++)for(let Ut=0;Ut<C;Ut++){let Zt=d+Ut+Q*bt,ie=d+Ut+Q*(bt+1),rt=d+(Ut+1)+Q*(bt+1),xt=d+(Ut+1)+Q*bt;l.push(Zt,ie,xt),l.push(ie,rt,xt),j+=6}a.addGroup(f,j,b),f+=j,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ei(r){let t={};for(let e=0;e<r.length;e++){let i=bs(r[e]);for(let n in i)t[n]=i[n]}return t}function Zd(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function hu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Jd={clone:bs,merge:ei},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},po=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pn=new I,ph=new _t,mh=new _t,Je=class extends po{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pn.x,pn.y).multiplyScalar(-t/pn.z),pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pn.x,pn.y).multiplyScalar(-t/pn.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ls=-90,cs=1,Pl=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Je(ls,cs,t,e);n.layers=this.layers,this.add(n);let s=new Je(ls,cs,t,e);s.layers=this.layers,this.add(s);let o=new Je(ls,cs,t,e);o.layers=this.layers,this.add(o);let a=new Je(ls,cs,t,e);a.layers=this.layers,this.add(a);let l=new Je(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new Je(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},mo=class extends oi{constructor(t,e,i,n,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ll=class extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new mo(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Le(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:gn});s.uniforms.tEquirect.value=e;let o=new $t(n,s),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=bi),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Pa=new I,Qd=new I,tf=new oe,Xi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Pa.subVectors(i,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Pa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tf.getNormalMatrix(t),n=this.coplanarPoint(Pa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cn=new bn,Vr=new I,nr=class{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,s=new Xi,o=new Xi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i){let i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],m=n[9],x=n[10],g=n[11],p=n[12],M=n[13],v=n[14],y=n[15];if(i[0].setComponents(l-s,d-c,g-f,y-p).normalize(),i[1].setComponents(l+s,d+c,g+f,y+p).normalize(),i[2].setComponents(l+o,d+h,g+m,y+M).normalize(),i[3].setComponents(l-o,d-h,g-m,y-M).normalize(),i[4].setComponents(l-a,d-u,g-x,y-v).normalize(),e===$i)i[5].setComponents(l+a,d+u,g+x,y+v).normalize();else if(e===ro)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(t){return Cn.center.set(0,0,0),Cn.radius=.7071067811865476,Cn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Vr.x=n.normal.x>0?t.max.x:t.min.x,Vr.y=n.normal.y>0?t.max.y:t.min.y,Vr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uu(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ef(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var li=class r extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*d-o;for(let v=0;v<c;v++){let y=v*u-s;m.push(y,-M,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,y=M+c*(p+1),T=M+1+c*(p+1),S=M+1+c*p;f.push(v,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:xf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:Mf,color_fragment:bf,color_pars_fragment:wf,color_pars_vertex:Sf,color_vertex:Ef,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:Df,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:zf,envmap_pars_fragment:kf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Zf,envmap_vertex:Of,fog_vertex:Bf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:qf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:Yf,lights_pars_begin:$f,lights_toon_fragment:Jf,lights_toon_pars_fragment:Kf,lights_phong_fragment:jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:ip,lights_fragment_maps:np,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:xp,morphtarget_pars_vertex:yp,morphtarget_vertex:vp,normal_fragment_begin:_p,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:wp,normal_vertex:Sp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Up,dithering_pars_fragment:Np,roughnessmap_fragment:zp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:Bp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:qp,specularmap_fragment:Xp,specularmap_pars_fragment:Yp,tonemapping_fragment:$p,tonemapping_pars_fragment:Zp,transmission_fragment:Jp,transmission_pars_fragment:Kp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:t0,worldpos_vertex:e0,background_vert:i0,background_frag:n0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:y0,meshlambert_frag:v0,meshmatcap_vert:_0,meshmatcap_frag:M0,meshnormal_vert:b0,meshnormal_frag:w0,meshphong_vert:S0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:I0,points_frag:P0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},At={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ui={basic:{uniforms:ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:ei([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:ei([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:ei([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:ei([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:ei([At.points,At.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:ei([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:ei([At.common,At.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:ei([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:ei([At.sprite,At.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:ei([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:ei([At.lights,At.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Ui.physical={uniforms:ei([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Gr={r:0,b:0,g:0},In=new He,z0=new le;function k0(r,t,e,i,n,s,o){let a=new Gt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,y=m(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===No)?(h===void 0&&(h=new $t(new Le(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:bs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),In.copy(v.backgroundRotation),In.x*=-1,In.y*=-1,In.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(In)),h.material.toneMapped=fe.getTransfer(y.colorSpace)!==we,(u!==y||d!==y.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new li(2,2),new ai({name:"BackgroundMaterial",uniforms:bs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=fe.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Gr,hu(r)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:g}}function F0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(_,R,U,k,B){let Q=!1,$=u(k,U,R);s!==$&&(s=$,c(s.object)),Q=f(_,k,U,B),Q&&m(_,k,U,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(_,R,U,k),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,R,U){let k=U.wireframe===!0,B=i[_.id];B===void 0&&(B={},i[_.id]=B);let Q=B[R.id];Q===void 0&&(Q={},B[R.id]=Q);let $=Q[k];return $===void 0&&($=d(l()),Q[k]=$),$}function d(_){let R=[],U=[],k=[];for(let B=0;B<e;B++)R[B]=0,U[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:k,object:_,attributes:{},index:null}}function f(_,R,U,k){let B=s.attributes,Q=R.attributes,$=0,tt=U.getAttributes();for(let j in tt)if(tt[j].location>=0){let bt=B[j],Ut=Q[j];if(Ut===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(Ut=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(Ut=_.instanceColor)),bt===void 0||bt.attribute!==Ut||Ut&&bt.data!==Ut.data)return!0;$++}return s.attributesNum!==$||s.index!==k}function m(_,R,U,k){let B={},Q=R.attributes,$=0,tt=U.getAttributes();for(let j in tt)if(tt[j].location>=0){let bt=Q[j];bt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(bt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(bt=_.instanceColor));let Ut={};Ut.attribute=bt,bt&&bt.data&&(Ut.data=bt.data),B[j]=Ut,$++}s.attributes=B,s.attributesNum=$,s.index=k}function x(){let _=s.newAttributes;for(let R=0,U=_.length;R<U;R++)_[R]=0}function g(_){p(_,0)}function p(_,R){let U=s.newAttributes,k=s.enabledAttributes,B=s.attributeDivisors;U[_]=1,k[_]===0&&(r.enableVertexAttribArray(_),k[_]=1),B[_]!==R&&(r.vertexAttribDivisor(_,R),B[_]=R)}function M(){let _=s.newAttributes,R=s.enabledAttributes;for(let U=0,k=R.length;U<k;U++)R[U]!==_[U]&&(r.disableVertexAttribArray(U),R[U]=0)}function v(_,R,U,k,B,Q,$){$===!0?r.vertexAttribIPointer(_,R,U,B,Q):r.vertexAttribPointer(_,R,U,k,B,Q)}function y(_,R,U,k){x();let B=k.attributes,Q=U.getAttributes(),$=R.defaultAttributeValues;for(let tt in Q){let j=Q[tt];if(j.location>=0){let Mt=B[tt];if(Mt===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(Mt=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(Mt=_.instanceColor)),Mt!==void 0){let bt=Mt.normalized,Ut=Mt.itemSize,Zt=t.get(Mt);if(Zt===void 0)continue;let ie=Zt.buffer,rt=Zt.type,xt=Zt.bytesPerElement,kt=rt===r.INT||rt===r.UNSIGNED_INT||Mt.gpuType===gc;if(Mt.isInterleavedBufferAttribute){let yt=Mt.data,Vt=yt.stride,Qt=Mt.offset;if(yt.isInstancedInterleavedBuffer){for(let Jt=0;Jt<j.locationSize;Jt++)p(j.location+Jt,yt.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Jt=0;Jt<j.locationSize;Jt++)g(j.location+Jt);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let Jt=0;Jt<j.locationSize;Jt++)v(j.location+Jt,Ut/j.locationSize,rt,bt,Vt*xt,(Qt+Ut/j.locationSize*Jt)*xt,kt)}else{if(Mt.isInstancedBufferAttribute){for(let yt=0;yt<j.locationSize;yt++)p(j.location+yt,Mt.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let yt=0;yt<j.locationSize;yt++)g(j.location+yt);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let yt=0;yt<j.locationSize;yt++)v(j.location+yt,Ut/j.locationSize,rt,bt,Ut*xt,Ut/j.locationSize*yt*xt,kt)}}else if($!==void 0){let bt=$[tt];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(j.location,bt);break;case 3:r.vertexAttrib3fv(j.location,bt);break;case 4:r.vertexAttrib4fv(j.location,bt);break;default:r.vertexAttrib1fv(j.location,bt)}}}}M()}function T(){A();for(let _ in i){let R=i[_];for(let U in R){let k=R[U];for(let B in k)h(k[B].object),delete k[B];delete R[U]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let R=i[_.id];for(let U in R){let k=R[U];for(let B in k)h(k[B].object),delete k[B];delete R[U]}delete i[_.id]}function C(_){for(let R in i){let U=i[R];if(U[_.id]===void 0)continue;let k=U[_.id];for(let B in k)h(k[B].object),delete k[B];delete U[_.id]}}function A(){b(),o=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function O0(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B0(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(C){return!(C!==Ri&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ji&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ni&&!A)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function H0(r){let t=this,e=null,i=0,n=!1,s=!1,o=new Xi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{let M=s?0:i,v=M*4,y=p.clippingState||null;l.value=y,y=h(m,d,v,f);for(let T=0;T!==v;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function V0(r){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=ys:a===ja&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===ja)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var go=class extends po{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ds=4,gh=[.125,.215,.35,.446,.526,.582],Nn=20,La=new go,xh=new Gt,Da=null,Ua=0,Na=0,za=!1,Ln=(1+Math.sqrt(5))/2,hs=1/Ln,yh=[new I(-Ln,hs,0),new I(Ln,hs,0),new I(-hs,0,Ln),new I(hs,0,Ln),new I(0,Ln,-hs),new I(0,Ln,hs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ua,Na),this._renderer.xr.enabled=za,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:pr,format:Ri,colorSpace:Rs,depthBuffer:!1},n=vh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(s)),this._blurMaterial=W0(s,t,e)}return n}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,i,n){let a=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xh),h.toneMapping=yn,h.autoClear=!1;let f=new ii({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),m=new $t(new Le,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(xh),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Wr(n,M*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ys||t.mapping===vs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Wr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,La)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yh[(n-s-1)%yh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Nn-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Nn;g>Nn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nn}`);let p=[],M=0;for(let C=0;C<Nn;++C){let A=C/x,b=Math.exp(-A*A/2);p.push(b),C===0?M+=b:C<g&&(M+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-i;let y=this._sizeLods[n],T=3*y*(n>v-ds?n-v+ds:0),S=4*(this._cubeSize-y);Wr(e,T,S,3*y,2*y),l.setRenderTarget(e),l.render(u,La)}};function G0(r){let t=[],e=[],i=[],n=r,s=r-ds+1+gh.length;for(let o=0;o<s;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>r-ds?l=gh[o-r+ds-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let S=0;S<f;S++){let C=S%3*2/3-1,A=S>2?0:-1,b=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(b,x*m*S),v.set(d,g*m*S);let _=[S,S,S,S,S,S];y.set(_,p*m*S)}let T=new Ee;T.setAttribute("position",new ge(M,x)),T.setAttribute("uv",new ge(v,g)),T.setAttribute("faceIndex",new ge(y,p)),t.push(T),n>ds&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vh(r,t,e){let i=new Ki(r,t,e);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function W0(r,t,e){let i=new Float32Array(Nn),n=new I(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:wc(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function _h(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Mh(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function q0(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ka||l===ja,h=l===ys||l===vs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xo(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new xo(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function X0(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Y0(r,t,e,i){let n={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete n[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let T=M[v+0],S=M[v+1],C=M[v+2];d.push(T,S,S,C,C,T)}}else if(m!==void 0){let M=m.array;x=m.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let T=v+0,S=v+1,C=v+2;d.push(T,S,S,C,C,T)}}else return;let g=new(lu(d)?fo:uo)(d,1);g.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $0(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z0(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function J0(r,t,e){let i=new WeakMap,n=new Ne;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*u),C=new lo(S,y,T,u);C.type=Ni,C.needsUpdate=!0;let A=v*4;for(let _=0;_<u;_++){let R=g[_],U=p[_],k=M[_],B=y*T*4*_;for(let Q=0;Q<R.count;Q++){let $=Q*A;f===!0&&(n.fromBufferAttribute(R,Q),S[B+$+0]=n.x,S[B+$+1]=n.y,S[B+$+2]=n.z,S[B+$+3]=0),m===!0&&(n.fromBufferAttribute(U,Q),S[B+$+4]=n.x,S[B+$+5]=n.y,S[B+$+6]=n.z,S[B+$+7]=0),x===!0&&(n.fromBufferAttribute(k,Q),S[B+$+8]=n.x,S[B+$+9]=n.y,S[B+$+10]=n.z,S[B+$+11]=k.itemSize===4?n.w:1)}}d={count:u,texture:C,size:new _t(y,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function K0(r,t,e,i){let n=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var yo=class extends oi{constructor(t,e,i,n,s,o,a,l,c,h=ps){if(h!==ps&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ps&&(i=Fn),i===void 0&&h===Ms&&(i=_s),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xi,this.minFilter=l!==void 0?l:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new oi,bh=new yo(1,1),fu=new lo,pu=new Il,mu=new mo,wh=[],Sh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function Is(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=wh[n];if(s===void 0&&(s=new Float32Array(n),wh[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ge(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Oo(r,t){let e=Sh[t];e===void 0&&(e=new Int32Array(t),Sh[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function j0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Q0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),Ge(e,t)}}function tm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),Ge(e,t)}}function em(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),Ge(e,t)}}function im(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Ah.set(i),r.uniformMatrix2fv(this.addr,!1,Ah),Ge(e,i)}}function nm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Th.set(i),r.uniformMatrix3fv(this.addr,!1,Th),Ge(e,i)}}function sm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,i))return;Eh.set(i),r.uniformMatrix4fv(this.addr,!1,Eh),Ge(e,i)}}function rm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function om(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),Ge(e,t)}}function am(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),Ge(e,t)}}function lm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),Ge(e,t)}}function cm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function hm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),Ge(e,t)}}function um(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),Ge(e,t)}}function dm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),Ge(e,t)}}function fm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(bh.compareFunction=au,s=bh):s=du,e.setTexture2D(t||s,n)}function pm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||pu,n)}function mm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||mu,n)}function gm(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||fu,n)}function xm(r){switch(r){case 5126:return j0;case 35664:return Q0;case 35665:return tm;case 35666:return em;case 35674:return im;case 35675:return nm;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return om;case 35668:case 35672:return am;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function ym(r,t){r.uniform1fv(this.addr,t)}function vm(r,t){let e=Is(t,this.size,2);r.uniform2fv(this.addr,e)}function _m(r,t){let e=Is(t,this.size,3);r.uniform3fv(this.addr,e)}function Mm(r,t){let e=Is(t,this.size,4);r.uniform4fv(this.addr,e)}function bm(r,t){let e=Is(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function wm(r,t){let e=Is(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Sm(r,t){let e=Is(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Em(r,t){r.uniform1iv(this.addr,t)}function Tm(r,t){r.uniform2iv(this.addr,t)}function Am(r,t){r.uniform3iv(this.addr,t)}function Rm(r,t){r.uniform4iv(this.addr,t)}function Cm(r,t){r.uniform1uiv(this.addr,t)}function Im(r,t){r.uniform2uiv(this.addr,t)}function Pm(r,t){r.uniform3uiv(this.addr,t)}function Lm(r,t){r.uniform4uiv(this.addr,t)}function Dm(r,t,e){let i=this.cache,n=t.length,s=Oo(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||du,s[o])}function Um(r,t,e){let i=this.cache,n=t.length,s=Oo(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||pu,s[o])}function Nm(r,t,e){let i=this.cache,n=t.length,s=Oo(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||mu,s[o])}function zm(r,t,e){let i=this.cache,n=t.length,s=Oo(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||fu,s[o])}function km(r){switch(r){case 5126:return ym;case 35664:return vm;case 35665:return _m;case 35666:return Mm;case 35674:return bm;case 35675:return wm;case 35676:return Sm;case 5124:case 35670:return Em;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return zm}}var Dl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xm(e.type)}},Ul=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=km(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},ka=/(\w+)(\])?(\[|\.)?/g;function Rh(r,t){r.seq.push(t),r.map[t.id]=t}function Fm(r,t,e){let i=r.name,n=i.length;for(ka.lastIndex=0;;){let s=ka.exec(i),o=ka.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Rh(e,c===void 0?new Dl(a,r,t):new Ul(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Nl(a),Rh(e,u)),e=u}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);Fm(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Ch(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Om=37297,Bm=0;function Hm(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ih=new oe;function Vm(r){fe._getMatrix(Ih,fe.workingColorSpace,r);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(r)){case ko:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ph(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Hm(r.getShaderSource(t),o)}else return n}function Gm(r,t){let e=Vm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(r,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case xd:e="Cineon";break;case mc:e="ACESFilmic";break;case vd:e="AgX";break;case _d:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new I;function qm(){fe.getLuminanceCoefficients(qr);let r=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Ym(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $m(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ks(r){return r!==""}function Lh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(r){return r.replace(Zm,Km)}var Jm=new Map;function Km(r,t){let e=ne[t];if(e===void 0){let i=Jm.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zl(e)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(r){return r.replace(jm,Qm)}function Qm(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Nh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function tg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function eg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ys:case vs:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function ng(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Uo:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function sg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function rg(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tg(e),c=eg(e),h=ig(e),u=ng(e),d=sg(e),f=Xm(e),m=Ym(s),x=n.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ks).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(g=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?ne.tonemapping_pars_fragment:"",e.toneMapping!==yn?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=zl(o),o=Lh(o,e),o=Dh(o,e),a=zl(a),a=Lh(a,e),a=Dh(a,e),o=Uh(o),a=Uh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+o,y=M+p+a,T=Ch(n,n.VERTEX_SHADER,v),S=Ch(n,n.FRAGMENT_SHADER,y);n.attachShader(x,T),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function C(R){if(r.debug.checkShaderErrors){let U=n.getProgramInfoLog(x).trim(),k=n.getShaderInfoLog(T).trim(),B=n.getShaderInfoLog(S).trim(),Q=!0,$=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,T,S);else{let tt=Ph(n,T,"vertex"),j=Ph(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+tt+`
`+j)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||B==="")&&($=!1);$&&(R.diagnostics={runnable:Q,programLog:U,vertexShader:{log:k,prefix:g},fragmentShader:{log:B,prefix:p}})}n.deleteShader(T),n.deleteShader(S),A=new gs(n,x),b=$m(n,x)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(x,Om)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var og=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Fl(t),e.set(t,i)),i}},Fl=class{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}};function ag(r,t,e,i,n,s,o){let a=new ho,l=new kl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,R,U,k){let B=U.fog,Q=k.geometry,$=b.isMeshStandardMaterial?U.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),j=tt&&tt.mapping===No?tt.image.height:null,Mt=m[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ut=bt!==void 0?bt.length:0,Zt=0;Q.morphAttributes.position!==void 0&&(Zt=1),Q.morphAttributes.normal!==void 0&&(Zt=2),Q.morphAttributes.color!==void 0&&(Zt=3);let ie,rt,xt,kt;if(Mt){let me=Ui[Mt];ie=me.vertexShader,rt=me.fragmentShader}else ie=b.vertexShader,rt=b.fragmentShader,l.update(b),xt=l.getVertexShaderID(b),kt=l.getFragmentShaderID(b);let yt=r.getRenderTarget(),Vt=r.state.buffers.depth.getReversed(),Qt=k.isInstancedMesh===!0,Jt=k.isBatchedMesh===!0,he=!!b.map,ht=!!b.matcap,ft=!!tt,F=!!b.aoMap,Ot=!!b.lightMap,mt=!!b.bumpMap,Ft=!!b.normalMap,wt=!!b.displacementMap,qt=!!b.emissiveMap,Rt=!!b.metalnessMap,P=!!b.roughnessMap,E=b.anisotropy>0,J=b.clearcoat>0,ot=b.dispersion>0,ct=b.iridescence>0,at=b.sheen>0,Bt=b.transmission>0,Tt=E&&!!b.anisotropyMap,Nt=J&&!!b.clearcoatMap,ae=J&&!!b.clearcoatNormalMap,gt=J&&!!b.clearcoatRoughnessMap,It=ct&&!!b.iridescenceMap,Wt=ct&&!!b.iridescenceThicknessMap,te=at&&!!b.sheenColorMap,Lt=at&&!!b.sheenRoughnessMap,se=!!b.specularMap,ee=!!b.specularColorMap,be=!!b.specularIntensityMap,W=Bt&&!!b.transmissionMap,St=Bt&&!!b.thicknessMap,it=!!b.gradientMap,lt=!!b.alphaMap,Dt=b.alphaTest>0,Ct=!!b.alphaHash,Xt=!!b.extensions,Te=yn;b.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Te=r.toneMapping);let We={shaderID:Mt,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:rt,defines:b.defines,customVertexShaderID:xt,customFragmentShaderID:kt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Jt,batchingColor:Jt&&k._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&k.instanceColor!==null,instancingMorph:Qt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?r.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Rs,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:ht,envMap:ft,envMapMode:ft&&tt.mapping,envMapCubeUVHeight:j,aoMap:F,lightMap:Ot,bumpMap:mt,normalMap:Ft,displacementMap:d&&wt,emissiveMap:qt,normalMapObjectSpace:Ft&&b.normalMapType===Sd,normalMapTangentSpace:Ft&&b.normalMapType===zo,metalnessMap:Rt,roughnessMap:P,anisotropy:E,anisotropyMap:Tt,clearcoat:J,clearcoatMap:Nt,clearcoatNormalMap:ae,clearcoatRoughnessMap:gt,dispersion:ot,iridescence:ct,iridescenceMap:It,iridescenceThicknessMap:Wt,sheen:at,sheenColorMap:te,sheenRoughnessMap:Lt,specularMap:se,specularColorMap:ee,specularIntensityMap:be,transmission:Bt,transmissionMap:W,thicknessMap:St,gradientMap:it,opaque:b.transparent===!1&&b.blending===xn&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Dt,alphaHash:Ct,combine:b.combine,mapUv:he&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:Ot&&x(b.lightMap.channel),bumpMapUv:mt&&x(b.bumpMap.channel),normalMapUv:Ft&&x(b.normalMap.channel),displacementMapUv:wt&&x(b.displacementMap.channel),emissiveMapUv:qt&&x(b.emissiveMap.channel),metalnessMapUv:Rt&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:Tt&&x(b.anisotropyMap.channel),clearcoatMapUv:Nt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:te&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(b.sheenRoughnessMap.channel),specularMapUv:se&&x(b.specularMap.channel),specularColorMapUv:ee&&x(b.specularColorMap.channel),specularIntensityMapUv:be&&x(b.specularIntensityMap.channel),transmissionMapUv:W&&x(b.transmissionMap.channel),thicknessMapUv:St&&x(b.thicknessMap.channel),alphaMapUv:lt&&x(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ft||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(he||lt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:k.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Zt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Te,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===we,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===we,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ye,flipSided:b.side===ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(_,b),v(_,b),_.push(r.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=m[b.type],R;if(_){let U=Ui[_];R=Jd.clone(U.uniforms)}else R=b.uniforms;return R}function T(b,_){let R;for(let U=0,k=h.length;U<k;U++){let B=h[U];if(B.cacheKey===_){R=B,++R.usedTimes;break}}return R===void 0&&(R=new rg(r,_,b,s),h.push(R)),R}function S(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:A}}function lg(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function cg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function zh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function kh(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||cg),i.length>1&&i.sort(d||zh),n.length>1&&n.sort(d||zh)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function hg(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new kh,r.set(i,[o])):n>=s.length?(o=new kh,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function ug(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function dg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var fg=0;function pg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function mg(r){let t=new ug,e=dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,s=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,v=0,y=0,T=0,S=0,C=0;c.sort(pg);for(let b=0,_=c.length;b<_;b++){let R=c[b],U=R.color,k=R.intensity,B=R.distance,Q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],k);C++}else if(R.isDirectionalLight){let $=t.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,j=e.get(R);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=R.shadow.matrix,M++}i.directional[f]=$,f++}else if(R.isSpotLight){let $=t.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(U).multiplyScalar(k),$.distance=B,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[x]=$;let tt=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,tt.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[x]=tt.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=Q,y++}x++}else if(R.isRectAreaLight){let $=t.get(R);$.color.copy(U).multiplyScalar(k),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=$,g++}else if(R.isPointLight){let $=t.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){let tt=R.shadow,j=e.get(R);j.shadowIntensity=tt.intensity,j.shadowBias=tt.bias,j.shadowNormalBias=tt.normalBias,j.shadowRadius=tt.radius,j.shadowMapSize=tt.mapSize,j.shadowCameraNear=tt.camera.near,j.shadowCameraFar=tt.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=R.shadow.matrix,v++}i.point[m]=$,m++}else if(R.isHemisphereLight){let $=t.get(R);$.skyColor.copy(R.color).multiplyScalar(k),$.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=$,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==T||A.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,A.directionalLength=f,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=T,A.numLightProbes=C,i.version=fg++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Fh(r){let t=new mg(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function gg(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Fh(r),t.set(n,[a])):s>=o.length?(a=new Fh(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ol=class extends zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function vg(r,t,e){let i=new nr,n=new _t,s=new _t,o=new Ne,a=new Ol({depthPacking:wd}),l=new Bl,c={},h=e.maxTextureSize,u={[vn]:ti,[ti]:vn,[Ye]:Ye},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:xg,fragmentShader:yg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(S,C,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=r.getRenderTarget(),_=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(gn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let k=p!==qi&&this.type===qi,B=p===qi&&this.type!==qi;for(let Q=0,$=S.length;Q<$;Q++){let tt=S[Q],j=tt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;n.copy(j.mapSize);let Mt=j.getFrameExtents();if(n.multiply(Mt),s.copy(j.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Mt.x),n.x=s.x*Mt.x,j.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Mt.y),n.y=s.y*Mt.y,j.mapSize.y=s.y)),j.map===null||k===!0||B===!0){let Ut=this.type!==qi?{minFilter:xi,magFilter:xi}:{};j.map!==null&&j.map.dispose(),j.map=new Ki(n.x,n.y,Ut),j.map.texture.name=tt.name+".shadowMap",j.camera.updateProjectionMatrix()}r.setRenderTarget(j.map),r.clear();let bt=j.getViewportCount();for(let Ut=0;Ut<bt;Ut++){let Zt=j.getViewport(Ut);o.set(s.x*Zt.x,s.y*Zt.y,s.x*Zt.z,s.y*Zt.w),U.viewport(o),j.updateMatrices(tt,Ut),i=j.getFrustum(),y(C,A,j.camera,tt,this.type)}j.isPointLightShadow!==!0&&this.type===qi&&M(j,A),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,_,R)};function M(S,C){let A=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ki(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(C,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(C,null,A,f,x,null)}function v(S,C,A,b){let _=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)_=R;else if(_=A.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let U=_.uuid,k=C.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let Q=B[k];Q===void 0&&(Q=_.clone(),B[k]=Q,C.addEventListener("dispose",T)),_=Q}if(_.visible=C.visible,_.wireframe=C.wireframe,b===qi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=r.properties.get(_);U.light=A}return _}function y(S,C,A,b,_){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===qi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let k=t.update(S),B=S.material;if(Array.isArray(B)){let Q=k.groups;for(let $=0,tt=Q.length;$<tt;$++){let j=Q[$],Mt=B[j.materialIndex];if(Mt&&Mt.visible){let bt=v(S,Mt,b,_);S.onBeforeShadow(r,S,C,A,k,bt,j),r.renderBufferDirect(A,null,k,bt,S,j),S.onAfterShadow(r,S,C,A,k,bt,j)}}}else if(B.visible){let Q=v(S,B,b,_);S.onBeforeShadow(r,S,C,A,k,Q,null),r.renderBufferDirect(A,null,k,Q,S,null),S.onAfterShadow(r,S,C,A,k,Q,null)}}let U=S.children;for(let k=0,B=U.length;k<B;k++)y(U[k],C,A,b,_)}function T(S){S.target.removeEventListener("dispose",T);for(let A in c){let b=c[A],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var _g={[Wa]:qa,[Xa]:Za,[Ya]:Ja,[xs]:$a,[qa]:Wa,[Za]:Xa,[Ja]:Ya,[$a]:xs};function Mg(r,t){function e(){let W=!1,St=new Ne,it=null,lt=new Ne(0,0,0,0);return{setMask:function(Dt){it!==Dt&&!W&&(r.colorMask(Dt,Dt,Dt,Dt),it=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,Ct,Xt,Te,We){We===!0&&(Dt*=Te,Ct*=Te,Xt*=Te),St.set(Dt,Ct,Xt,Te),lt.equals(St)===!1&&(r.clearColor(Dt,Ct,Xt,Te),lt.copy(St))},reset:function(){W=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let W=!1,St=!1,it=null,lt=null,Dt=null;return{setReversed:function(Ct){if(St!==Ct){let Xt=t.get("EXT_clip_control");St?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Te=Dt;Dt=null,this.setClear(Te)}St=Ct},getReversed:function(){return St},setTest:function(Ct){Ct?yt(r.DEPTH_TEST):Vt(r.DEPTH_TEST)},setMask:function(Ct){it!==Ct&&!W&&(r.depthMask(Ct),it=Ct)},setFunc:function(Ct){if(St&&(Ct=_g[Ct]),lt!==Ct){switch(Ct){case Wa:r.depthFunc(r.NEVER);break;case qa:r.depthFunc(r.ALWAYS);break;case Xa:r.depthFunc(r.LESS);break;case xs:r.depthFunc(r.LEQUAL);break;case Ya:r.depthFunc(r.EQUAL);break;case $a:r.depthFunc(r.GEQUAL);break;case Za:r.depthFunc(r.GREATER);break;case Ja:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}lt=Ct}},setLocked:function(Ct){W=Ct},setClear:function(Ct){Dt!==Ct&&(St&&(Ct=1-Ct),r.clearDepth(Ct),Dt=Ct)},reset:function(){W=!1,it=null,lt=null,Dt=null,St=!1}}}function n(){let W=!1,St=null,it=null,lt=null,Dt=null,Ct=null,Xt=null,Te=null,We=null;return{setTest:function(me){W||(me?yt(r.STENCIL_TEST):Vt(r.STENCIL_TEST))},setMask:function(me){St!==me&&!W&&(r.stencilMask(me),St=me)},setFunc:function(me,fi,Si){(it!==me||lt!==fi||Dt!==Si)&&(r.stencilFunc(me,fi,Si),it=me,lt=fi,Dt=Si)},setOp:function(me,fi,Si){(Ct!==me||Xt!==fi||Te!==Si)&&(r.stencilOp(me,fi,Si),Ct=me,Xt=fi,Te=Si)},setLocked:function(me){W=me},setClear:function(me){We!==me&&(r.clearStencil(me),We=me)},reset:function(){W=!1,St=null,it=null,lt=null,Dt=null,Ct=null,Xt=null,Te=null,We=null}}}let s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,y=null,T=null,S=null,C=new Gt(0,0,0),A=0,b=!1,_=null,R=null,U=null,k=null,B=null,Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,tt=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=tt>=1):j.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=tt>=2);let Mt=null,bt={},Ut=r.getParameter(r.SCISSOR_BOX),Zt=r.getParameter(r.VIEWPORT),ie=new Ne().fromArray(Ut),rt=new Ne().fromArray(Zt);function xt(W,St,it,lt){let Dt=new Uint8Array(4),Ct=r.createTexture();r.bindTexture(W,Ct),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xt=0;Xt<it;Xt++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,lt,0,r.RGBA,r.UNSIGNED_BYTE,Dt):r.texImage2D(St+Xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Dt);return Ct}let kt={};kt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),kt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),kt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(r.DEPTH_TEST),o.setFunc(xs),mt(!1),Ft(Hc),yt(r.CULL_FACE),F(gn);function yt(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function Vt(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function Qt(W,St){return u[W]!==St?(r.bindFramebuffer(W,St),u[W]=St,W===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=St),W===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=St),!0):!1}function Jt(W,St){let it=f,lt=!1;if(W){it=d.get(St),it===void 0&&(it=[],d.set(St,it));let Dt=W.textures;if(it.length!==Dt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let Ct=0,Xt=Dt.length;Ct<Xt;Ct++)it[Ct]=r.COLOR_ATTACHMENT0+Ct;it.length=Dt.length,lt=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,lt=!0);lt&&r.drawBuffers(it)}function he(W){return m!==W?(r.useProgram(W),m=W,!0):!1}let ht={[Dn]:r.FUNC_ADD,[Ju]:r.FUNC_SUBTRACT,[Ku]:r.FUNC_REVERSE_SUBTRACT};ht[ju]=r.MIN,ht[Qu]=r.MAX;let ft={[td]:r.ZERO,[ed]:r.ONE,[id]:r.SRC_COLOR,[Va]:r.SRC_ALPHA,[ld]:r.SRC_ALPHA_SATURATE,[od]:r.DST_COLOR,[sd]:r.DST_ALPHA,[nd]:r.ONE_MINUS_SRC_COLOR,[Ga]:r.ONE_MINUS_SRC_ALPHA,[ad]:r.ONE_MINUS_DST_COLOR,[rd]:r.ONE_MINUS_DST_ALPHA,[cd]:r.CONSTANT_COLOR,[hd]:r.ONE_MINUS_CONSTANT_COLOR,[ud]:r.CONSTANT_ALPHA,[dd]:r.ONE_MINUS_CONSTANT_ALPHA};function F(W,St,it,lt,Dt,Ct,Xt,Te,We,me){if(W===gn){x===!0&&(Vt(r.BLEND),x=!1);return}if(x===!1&&(yt(r.BLEND),x=!0),W!==Zu){if(W!==g||me!==b){if((p!==Dn||y!==Dn)&&(r.blendEquation(r.FUNC_ADD),p=Dn,y=Dn),me)switch(W){case xn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _n:r.blendFunc(r.ONE,r.ONE);break;case Vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case xn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _n:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,v=null,T=null,S=null,C.set(0,0,0),A=0,g=W,b=me}return}Dt=Dt||St,Ct=Ct||it,Xt=Xt||lt,(St!==p||Dt!==y)&&(r.blendEquationSeparate(ht[St],ht[Dt]),p=St,y=Dt),(it!==M||lt!==v||Ct!==T||Xt!==S)&&(r.blendFuncSeparate(ft[it],ft[lt],ft[Ct],ft[Xt]),M=it,v=lt,T=Ct,S=Xt),(Te.equals(C)===!1||We!==A)&&(r.blendColor(Te.r,Te.g,Te.b,We),C.copy(Te),A=We),g=W,b=!1}function Ot(W,St){W.side===Ye?Vt(r.CULL_FACE):yt(r.CULL_FACE);let it=W.side===ti;St&&(it=!it),mt(it),W.blending===xn&&W.transparent===!1?F(gn):F(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let lt=W.stencilWrite;a.setTest(lt),lt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),qt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):Vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){_!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),_=W)}function Ft(W){W!==Yu?(yt(r.CULL_FACE),W!==R&&(W===Hc?r.cullFace(r.BACK):W===$u?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Vt(r.CULL_FACE),R=W}function wt(W){W!==U&&($&&r.lineWidth(W),U=W)}function qt(W,St,it){W?(yt(r.POLYGON_OFFSET_FILL),(k!==St||B!==it)&&(r.polygonOffset(St,it),k=St,B=it)):Vt(r.POLYGON_OFFSET_FILL)}function Rt(W){W?yt(r.SCISSOR_TEST):Vt(r.SCISSOR_TEST)}function P(W){W===void 0&&(W=r.TEXTURE0+Q-1),Mt!==W&&(r.activeTexture(W),Mt=W)}function E(W,St,it){it===void 0&&(Mt===null?it=r.TEXTURE0+Q-1:it=Mt);let lt=bt[it];lt===void 0&&(lt={type:void 0,texture:void 0},bt[it]=lt),(lt.type!==W||lt.texture!==St)&&(Mt!==it&&(r.activeTexture(it),Mt=it),r.bindTexture(W,St||kt[W]),lt.type=W,lt.texture=St)}function J(){let W=bt[Mt];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ot(){try{r.compressedTexImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{r.compressedTexImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{r.texSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{r.texSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Nt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{r.texStorage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{r.texStorage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{r.texImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(){try{r.texImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(W){ie.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),ie.copy(W))}function Lt(W){rt.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),rt.copy(W))}function se(W,St){let it=c.get(St);it===void 0&&(it=new WeakMap,c.set(St,it));let lt=it.get(W);lt===void 0&&(lt=r.getUniformBlockIndex(St,W.name),it.set(W,lt))}function ee(W,St){let lt=c.get(St).get(W);l.get(St)!==lt&&(r.uniformBlockBinding(St,lt,W.__bindingPointIndex),l.set(St,lt))}function be(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Mt=null,bt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,y=null,T=null,S=null,C=new Gt(0,0,0),A=0,b=!1,_=null,R=null,U=null,k=null,B=null,ie.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:yt,disable:Vt,bindFramebuffer:Qt,drawBuffers:Jt,useProgram:he,setBlending:F,setMaterial:Ot,setFlipSided:mt,setCullFace:Ft,setLineWidth:wt,setPolygonOffset:qt,setScissorTest:Rt,activeTexture:P,bindTexture:E,unbindTexture:J,compressedTexImage2D:ot,compressedTexImage3D:ct,texImage2D:It,texImage3D:Wt,updateUBOMapping:se,uniformBlockBinding:ee,texStorage2D:ae,texStorage3D:gt,texSubImage2D:at,texSubImage3D:Bt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Nt,scissor:te,viewport:Lt,reset:be}}function Oh(r,t,e,i){let n=bg(i);switch(e){case eu:return r*t;case nu:return r*t;case su:return r*t*2;case vc:return r*t/n.components*n.byteLength;case _c:return r*t/n.components*n.byteLength;case ru:return r*t*2/n.components*n.byteLength;case Mc:return r*t*2/n.components*n.byteLength;case iu:return r*t*3/n.components*n.byteLength;case Ri:return r*t*4/n.components*n.byteLength;case bc:return r*t*4/n.components*n.byteLength;case Qr:case to:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case eo:case io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case el:case nl:return Math.max(r,16)*Math.max(t,8)/4;case tl:case il:return Math.max(r,8)*Math.max(t,8)/2;case sl:case rl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case no:case Ml:case bl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ou:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Sl:case El:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(r){switch(r){case Ji:case jh:return{byteLength:1,components:1};case ir:case Qh:case pr:return{byteLength:2,components:1};case xc:case yc:return{byteLength:2,components:4};case Fn:case gc:case Ni:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function wg(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return f?new OffscreenCanvas(P,E):oo("canvas")}function x(P,E,J){let ot=1,ct=Rt(P);if((ct.width>J||ct.height>J)&&(ot=J/Math.max(ct.width,ct.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let at=Math.floor(ot*ct.width),Bt=Math.floor(ot*ct.height);u===void 0&&(u=m(at,Bt));let Tt=E?m(at,Bt):u;return Tt.width=at,Tt.height=Bt,Tt.getContext("2d").drawImage(P,0,0,at,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+at+"x"+Bt+")."),Tt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,E,J,ot,ct=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=E;if(E===r.RED&&(J===r.FLOAT&&(at=r.R32F),J===r.HALF_FLOAT&&(at=r.R16F),J===r.UNSIGNED_BYTE&&(at=r.R8)),E===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.R8UI),J===r.UNSIGNED_SHORT&&(at=r.R16UI),J===r.UNSIGNED_INT&&(at=r.R32UI),J===r.BYTE&&(at=r.R8I),J===r.SHORT&&(at=r.R16I),J===r.INT&&(at=r.R32I)),E===r.RG&&(J===r.FLOAT&&(at=r.RG32F),J===r.HALF_FLOAT&&(at=r.RG16F),J===r.UNSIGNED_BYTE&&(at=r.RG8)),E===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.RG8UI),J===r.UNSIGNED_SHORT&&(at=r.RG16UI),J===r.UNSIGNED_INT&&(at=r.RG32UI),J===r.BYTE&&(at=r.RG8I),J===r.SHORT&&(at=r.RG16I),J===r.INT&&(at=r.RG32I)),E===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.RGB8UI),J===r.UNSIGNED_SHORT&&(at=r.RGB16UI),J===r.UNSIGNED_INT&&(at=r.RGB32UI),J===r.BYTE&&(at=r.RGB8I),J===r.SHORT&&(at=r.RGB16I),J===r.INT&&(at=r.RGB32I)),E===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),J===r.UNSIGNED_INT&&(at=r.RGBA32UI),J===r.BYTE&&(at=r.RGBA8I),J===r.SHORT&&(at=r.RGBA16I),J===r.INT&&(at=r.RGBA32I)),E===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),E===r.RGBA){let Bt=ct?ko:fe.getTransfer(ot);J===r.FLOAT&&(at=r.RGBA32F),J===r.HALF_FLOAT&&(at=r.RGBA16F),J===r.UNSIGNED_BYTE&&(at=Bt===we?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(P,E){let J;return P?E===null||E===Fn||E===_s?J=r.DEPTH24_STENCIL8:E===Ni?J=r.DEPTH32F_STENCIL8:E===ir&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fn||E===_s?J=r.DEPTH_COMPONENT24:E===Ni?J=r.DEPTH_COMPONENT32F:E===ir&&(J=r.DEPTH_COMPONENT16),J}function T(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==xi&&P.minFilter!==bi?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&h.delete(E)}function C(P){let E=P.target;E.removeEventListener("dispose",C),_(E)}function A(P){let E=i.get(P);if(E.__webglInit===void 0)return;let J=P.source,ot=d.get(J);if(ot){let ct=ot[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(P),Object.keys(ot).length===0&&d.delete(J)}i.remove(P)}function b(P){let E=i.get(P);r.deleteTexture(E.__webglTexture);let J=P.source,ot=d.get(J);delete ot[E.__cacheKey],o.memory.textures--}function _(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let ct=0;ct<E.__webglFramebuffer[ot].length;ct++)r.deleteFramebuffer(E.__webglFramebuffer[ot][ct]);else r.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)r.deleteFramebuffer(E.__webglFramebuffer[ot]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=P.textures;for(let ot=0,ct=J.length;ot<ct;ot++){let at=i.get(J[ot]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(J[ot])}i.remove(P)}let R=0;function U(){R=0}function k(){let P=R;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),R+=1,P}function B(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Q(P,E){let J=i.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){let ot=P.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(J,P,E);return}}e.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+E)}function $(P,E){let J=i.get(P);if(P.version>0&&J.__version!==P.version){rt(J,P,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+E)}function tt(P,E){let J=i.get(P);if(P.version>0&&J.__version!==P.version){rt(J,P,E);return}e.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+E)}function j(P,E){let J=i.get(P);if(P.version>0&&J.__version!==P.version){xt(J,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+E)}let Mt={[kn]:r.REPEAT,[zn]:r.CLAMP_TO_EDGE,[Qa]:r.MIRRORED_REPEAT},bt={[xi]:r.NEAREST,[Md]:r.NEAREST_MIPMAP_NEAREST,[Er]:r.NEAREST_MIPMAP_LINEAR,[bi]:r.LINEAR,[la]:r.LINEAR_MIPMAP_NEAREST,[Yi]:r.LINEAR_MIPMAP_LINEAR},Ut={[Ed]:r.NEVER,[Pd]:r.ALWAYS,[Td]:r.LESS,[au]:r.LEQUAL,[Ad]:r.EQUAL,[Id]:r.GEQUAL,[Rd]:r.GREATER,[Cd]:r.NOTEQUAL};function Zt(P,E){if(E.type===Ni&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bi||E.magFilter===la||E.magFilter===Er||E.magFilter===Yi||E.minFilter===bi||E.minFilter===la||E.minFilter===Er||E.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Mt[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Mt[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Mt[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,bt[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,bt[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===xi||E.minFilter!==Er&&E.minFilter!==Yi||E.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ie(P,E){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let ot=E.source,ct=d.get(ot);ct===void 0&&(ct={},d.set(ot,ct));let at=B(E);if(at!==P.__cacheKey){ct[at]===void 0&&(ct[at]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ct[at].usedTimes++;let Bt=ct[P.__cacheKey];Bt!==void 0&&(ct[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&b(E)),P.__cacheKey=at,P.__webglTexture=ct[at].texture}return J}function rt(P,E,J){let ot=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=r.TEXTURE_3D);let ct=ie(P,E),at=E.source;e.bindTexture(ot,P.__webglTexture,r.TEXTURE0+J);let Bt=i.get(at);if(at.version!==Bt.__version||ct===!0){e.activeTexture(r.TEXTURE0+J);let Tt=fe.getPrimaries(fe.workingColorSpace),Nt=E.colorSpace===mn?null:fe.getPrimaries(E.colorSpace),ae=E.colorSpace===mn||Tt===Nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let gt=x(E.image,!1,n.maxTextureSize);gt=qt(E,gt);let It=s.convert(E.format,E.colorSpace),Wt=s.convert(E.type),te=v(E.internalFormat,It,Wt,E.colorSpace,E.isVideoTexture);Zt(ot,E);let Lt,se=E.mipmaps,ee=E.isVideoTexture!==!0,be=Bt.__version===void 0||ct===!0,W=at.dataReady,St=T(E,gt);if(E.isDepthTexture)te=y(E.format===Ms,E.type),be&&(ee?e.texStorage2D(r.TEXTURE_2D,1,te,gt.width,gt.height):e.texImage2D(r.TEXTURE_2D,0,te,gt.width,gt.height,0,It,Wt,null));else if(E.isDataTexture)if(se.length>0){ee&&be&&e.texStorage2D(r.TEXTURE_2D,St,te,se[0].width,se[0].height);for(let it=0,lt=se.length;it<lt;it++)Lt=se[it],ee?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Lt.width,Lt.height,It,Wt,Lt.data):e.texImage2D(r.TEXTURE_2D,it,te,Lt.width,Lt.height,0,It,Wt,Lt.data);E.generateMipmaps=!1}else ee?(be&&e.texStorage2D(r.TEXTURE_2D,St,te,gt.width,gt.height),W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt.width,gt.height,It,Wt,gt.data)):e.texImage2D(r.TEXTURE_2D,0,te,gt.width,gt.height,0,It,Wt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ee&&be&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,te,se[0].width,se[0].height,gt.depth);for(let it=0,lt=se.length;it<lt;it++)if(Lt=se[it],E.format!==Ri)if(It!==null)if(ee){if(W)if(E.layerUpdates.size>0){let Dt=Oh(Lt.width,Lt.height,E.format,E.type);for(let Ct of E.layerUpdates){let Xt=Lt.data.subarray(Ct*Dt/Lt.data.BYTES_PER_ELEMENT,(Ct+1)*Dt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,Ct,Lt.width,Lt.height,1,It,Xt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,gt.depth,It,Lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,te,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?W&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,Lt.width,Lt.height,gt.depth,It,Wt,Lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,te,Lt.width,Lt.height,gt.depth,0,It,Wt,Lt.data)}else{ee&&be&&e.texStorage2D(r.TEXTURE_2D,St,te,se[0].width,se[0].height);for(let it=0,lt=se.length;it<lt;it++)Lt=se[it],E.format!==Ri?It!==null?ee?W&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(r.TEXTURE_2D,it,te,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,Lt.width,Lt.height,It,Wt,Lt.data):e.texImage2D(r.TEXTURE_2D,it,te,Lt.width,Lt.height,0,It,Wt,Lt.data)}else if(E.isDataArrayTexture)if(ee){if(be&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,te,gt.width,gt.height,gt.depth),W)if(E.layerUpdates.size>0){let it=Oh(gt.width,gt.height,E.format,E.type);for(let lt of E.layerUpdates){let Dt=gt.data.subarray(lt*it/gt.data.BYTES_PER_ELEMENT,(lt+1)*it/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,It,Wt,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,It,Wt,gt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,te,gt.width,gt.height,gt.depth,0,It,Wt,gt.data);else if(E.isData3DTexture)ee?(be&&e.texStorage3D(r.TEXTURE_3D,St,te,gt.width,gt.height,gt.depth),W&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,It,Wt,gt.data)):e.texImage3D(r.TEXTURE_3D,0,te,gt.width,gt.height,gt.depth,0,It,Wt,gt.data);else if(E.isFramebufferTexture){if(be)if(ee)e.texStorage2D(r.TEXTURE_2D,St,te,gt.width,gt.height);else{let it=gt.width,lt=gt.height;for(let Dt=0;Dt<St;Dt++)e.texImage2D(r.TEXTURE_2D,Dt,te,it,lt,0,It,Wt,null),it>>=1,lt>>=1}}else if(se.length>0){if(ee&&be){let it=Rt(se[0]);e.texStorage2D(r.TEXTURE_2D,St,te,it.width,it.height)}for(let it=0,lt=se.length;it<lt;it++)Lt=se[it],ee?W&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,It,Wt,Lt):e.texImage2D(r.TEXTURE_2D,it,te,It,Wt,Lt);E.generateMipmaps=!1}else if(ee){if(be){let it=Rt(gt);e.texStorage2D(r.TEXTURE_2D,St,te,it.width,it.height)}W&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,It,Wt,gt)}else e.texImage2D(r.TEXTURE_2D,0,te,It,Wt,gt);g(E)&&p(ot),Bt.__version=at.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,J){if(E.image.length!==6)return;let ot=ie(P,E),ct=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+J);let at=i.get(ct);if(ct.version!==at.__version||ot===!0){e.activeTexture(r.TEXTURE0+J);let Bt=fe.getPrimaries(fe.workingColorSpace),Tt=E.colorSpace===mn?null:fe.getPrimaries(E.colorSpace),Nt=E.colorSpace===mn||Bt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ae=E.isCompressedTexture||E.image[0].isCompressedTexture,gt=E.image[0]&&E.image[0].isDataTexture,It=[];for(let lt=0;lt<6;lt++)!ae&&!gt?It[lt]=x(E.image[lt],!0,n.maxCubemapSize):It[lt]=gt?E.image[lt].image:E.image[lt],It[lt]=qt(E,It[lt]);let Wt=It[0],te=s.convert(E.format,E.colorSpace),Lt=s.convert(E.type),se=v(E.internalFormat,te,Lt,E.colorSpace),ee=E.isVideoTexture!==!0,be=at.__version===void 0||ot===!0,W=ct.dataReady,St=T(E,Wt);Zt(r.TEXTURE_CUBE_MAP,E);let it;if(ae){ee&&be&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,se,Wt.width,Wt.height);for(let lt=0;lt<6;lt++){it=It[lt].mipmaps;for(let Dt=0;Dt<it.length;Dt++){let Ct=it[Dt];E.format!==Ri?te!==null?ee?W&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Ct.width,Ct.height,te,Ct.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,se,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,0,0,Ct.width,Ct.height,te,Lt,Ct.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt,se,Ct.width,Ct.height,0,te,Lt,Ct.data)}}}else{if(it=E.mipmaps,ee&&be){it.length>0&&St++;let lt=Rt(It[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,se,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It[lt].width,It[lt].height,te,Lt,It[lt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,se,It[lt].width,It[lt].height,0,te,Lt,It[lt].data);for(let Dt=0;Dt<it.length;Dt++){let Xt=it[Dt].image[lt].image;ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,Xt.width,Xt.height,te,Lt,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,se,Xt.width,Xt.height,0,te,Lt,Xt.data)}}else{ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,te,Lt,It[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,se,te,Lt,It[lt]);for(let Dt=0;Dt<it.length;Dt++){let Ct=it[Dt];ee?W&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,0,0,te,Lt,Ct.image[lt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Dt+1,se,te,Lt,Ct.image[lt])}}}g(E)&&p(r.TEXTURE_CUBE_MAP),at.__version=ct.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function kt(P,E,J,ot,ct,at){let Bt=s.convert(J.format,J.colorSpace),Tt=s.convert(J.type),Nt=v(J.internalFormat,Bt,Tt,J.colorSpace),ae=i.get(E),gt=i.get(J);if(gt.__renderTarget=E,!ae.__hasExternalTextures){let It=Math.max(1,E.width>>at),Wt=Math.max(1,E.height>>at);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,at,Nt,It,Wt,E.depth,0,Bt,Tt,null):e.texImage2D(ct,at,Nt,It,Wt,0,Bt,Tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Ft(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,ct,gt.__webglTexture,0,mt(E)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,ct,gt.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(P,E,J){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){let ot=E.depthTexture,ct=ot&&ot.isDepthTexture?ot.type:null,at=y(E.stencilBuffer,ct),Bt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=mt(E);Ft(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,at,E.width,E.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,at,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,at,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Bt,r.RENDERBUFFER,P)}else{let ot=E.textures;for(let ct=0;ct<ot.length;ct++){let at=ot[ct],Bt=s.convert(at.format,at.colorSpace),Tt=s.convert(at.type),Nt=v(at.internalFormat,Bt,Tt,at.colorSpace),ae=mt(E);J&&Ft(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,Nt,E.width,E.height):Ft(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,Nt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Nt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Vt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=i.get(E.depthTexture);ot.__renderTarget=E,(!ot.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q(E.depthTexture,0);let ct=ot.__webglTexture,at=mt(E);if(E.depthTexture.format===ps)Ft(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0);else if(E.depthTexture.format===Ms)Ft(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Qt(P){let E=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",ct)};ot.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=ot}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Vt(E.__webglFramebuffer,P)}else if(J){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=r.createRenderbuffer(),yt(E.__webglDepthbuffer[ot],P,!1);else{let ct=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,at)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),yt(E.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(P,E,J){let ot=i.get(P);E!==void 0&&kt(ot.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&Qt(P)}function he(P){let E=P.texture,J=i.get(P),ot=i.get(E);P.addEventListener("dispose",C);let ct=P.textures,at=P.isWebGLCubeRenderTarget===!0,Bt=ct.length>1;if(Bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=E.version,o.memory.textures++),at){J.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[Tt]=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)J.__webglFramebuffer[Tt][Nt]=r.createFramebuffer()}else J.__webglFramebuffer[Tt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)J.__webglFramebuffer[Tt]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Bt)for(let Tt=0,Nt=ct.length;Tt<Nt;Tt++){let ae=i.get(ct[Tt]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Ft(P)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ct.length;Tt++){let Nt=ct[Tt];J.__webglColorRenderbuffer[Tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Tt]);let ae=s.convert(Nt.format,Nt.colorSpace),gt=s.convert(Nt.type),It=v(Nt.internalFormat,ae,gt,Nt.colorSpace,P.isXRRenderTarget===!0),Wt=mt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,It,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,J.__webglColorRenderbuffer[Tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),yt(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),Zt(r.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)kt(J.__webglFramebuffer[Tt][Nt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Nt);else kt(J.__webglFramebuffer[Tt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Tt=0,Nt=ct.length;Tt<Nt;Tt++){let ae=ct[Tt],gt=i.get(ae);e.bindTexture(r.TEXTURE_2D,gt.__webglTexture),Zt(r.TEXTURE_2D,ae),kt(J.__webglFramebuffer,P,ae,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,0),g(ae)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let Tt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ot.__webglTexture),Zt(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let Nt=0;Nt<E.mipmaps.length;Nt++)kt(J.__webglFramebuffer[Nt],P,E,r.COLOR_ATTACHMENT0,Tt,Nt);else kt(J.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,Tt,0);g(E)&&p(Tt),e.unbindTexture()}P.depthBuffer&&Qt(P)}function ht(P){let E=P.textures;for(let J=0,ot=E.length;J<ot;J++){let ct=E[J];if(g(ct)){let at=M(P),Bt=i.get(ct).__webglTexture;e.bindTexture(at,Bt),p(at),e.unbindTexture()}}}let ft=[],F=[];function Ot(P){if(P.samples>0){if(Ft(P)===!1){let E=P.textures,J=P.width,ot=P.height,ct=r.COLOR_BUFFER_BIT,at=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Bt=i.get(P),Tt=E.length>1;if(Tt)for(let Nt=0;Nt<E.length;Nt++)e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Nt=0;Nt<E.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),Tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[Nt]);let ae=i.get(E[Nt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ae,0)}r.blitFramebuffer(0,0,J,ot,0,0,J,ot,ct,r.NEAREST),l===!0&&(ft.length=0,F.length=0,ft.push(r.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(at),F.push(at),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Tt)for(let Nt=0;Nt<E.length;Nt++){e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[Nt]);let ae=i.get(E[Nt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,ae,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function mt(P){return Math.min(n.maxSamples,P.samples)}function Ft(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wt(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function qt(P,E){let J=P.colorSpace,ot=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Rs&&J!==mn&&(fe.getTransfer(J)===we?(ot!==Ri||ct!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=tt,this.setTextureCube=j,this.rebindTextures=Jt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Ft}function Sg(r,t){function e(i,n=mn){let s,o=fe.getTransfer(n);if(i===Ji)return r.UNSIGNED_BYTE;if(i===xc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return r.BYTE;if(i===Qh)return r.SHORT;if(i===ir)return r.UNSIGNED_SHORT;if(i===gc)return r.INT;if(i===Fn)return r.UNSIGNED_INT;if(i===Ni)return r.FLOAT;if(i===pr)return r.HALF_FLOAT;if(i===eu)return r.ALPHA;if(i===iu)return r.RGB;if(i===Ri)return r.RGBA;if(i===nu)return r.LUMINANCE;if(i===su)return r.LUMINANCE_ALPHA;if(i===ps)return r.DEPTH_COMPONENT;if(i===Ms)return r.DEPTH_STENCIL;if(i===vc)return r.RED;if(i===_c)return r.RED_INTEGER;if(i===ru)return r.RG;if(i===Mc)return r.RG_INTEGER;if(i===bc)return r.RGBA_INTEGER;if(i===Qr||i===to||i===eo||i===io)if(o===we)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===il||i===nl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===rl)return o===we?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ol)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===yl||i===vl||i===_l)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===al)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ul)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===no||i===Ml||i===bl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===no)return o===we?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===wl||i===Sl||i===El)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===no)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===El)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_s?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Hl=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new oi,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ai({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Mn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new Vl,g=e.getContextAttributes(),p=null,M=null,v=[],y=[],T=new _t,S=null,C=new Je;C.viewport=new Ne;let A=new Je;A.viewport=new Ne;let b=[C,A],_=new Hl,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=v[rt];return xt===void 0&&(xt=new js,v[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=v[rt];return xt===void 0&&(xt=new js,v[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=v[rt];return xt===void 0&&(xt=new js,v[rt]=xt),xt.getHandSpace()};function k(rt){let xt=y.indexOf(rt.inputSource);if(xt===-1)return;let kt=v[xt];kt!==void 0&&(kt.update(rt.inputSource,rt.frame,c||o),kt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function B(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",Q);for(let rt=0;rt<v.length;rt++){let xt=y[rt];xt!==null&&(y[rt]=null,v[rt].disconnect(xt))}R=null,U=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,M=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){s=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(rt){if(n=rt,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",B),n.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),n.renderState.layers===void 0){let xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ki(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let xt=null,kt=null,yt=null;g.depth&&(yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=g.stencil?Ms:ps,kt=g.stencil?_s:Fn);let Vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Vt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ki(d.textureWidth,d.textureHeight,{format:Ri,type:Ji,depthTexture:new yo(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),ie.setContext(n),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(rt){for(let xt=0;xt<rt.removed.length;xt++){let kt=rt.removed[xt],yt=y.indexOf(kt);yt>=0&&(y[yt]=null,v[yt].disconnect(kt))}for(let xt=0;xt<rt.added.length;xt++){let kt=rt.added[xt],yt=y.indexOf(kt);if(yt===-1){for(let Qt=0;Qt<v.length;Qt++)if(Qt>=y.length){y.push(kt),yt=Qt;break}else if(y[Qt]===null){y[Qt]=kt,yt=Qt;break}if(yt===-1)break}let Vt=v[yt];Vt&&Vt.connect(kt)}}let $=new I,tt=new I;function j(rt,xt,kt){$.setFromMatrixPosition(xt.matrixWorld),tt.setFromMatrixPosition(kt.matrixWorld);let yt=$.distanceTo(tt),Vt=xt.projectionMatrix.elements,Qt=kt.projectionMatrix.elements,Jt=Vt[14]/(Vt[10]-1),he=Vt[14]/(Vt[10]+1),ht=(Vt[9]+1)/Vt[5],ft=(Vt[9]-1)/Vt[5],F=(Vt[8]-1)/Vt[0],Ot=(Qt[8]+1)/Qt[0],mt=Jt*F,Ft=Jt*Ot,wt=yt/(-F+Ot),qt=wt*-F;if(xt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(qt),rt.translateZ(wt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Vt[10]===-1)rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Rt=Jt+wt,P=he+wt,E=mt-qt,J=Ft+(yt-qt),ot=ht*he/P*Rt,ct=ft*he/P*Rt;rt.projectionMatrix.makePerspective(E,J,ot,ct,Rt,P),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function Mt(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(n===null)return;let xt=rt.near,kt=rt.far;x.texture!==null&&(x.depthNear>0&&(xt=x.depthNear),x.depthFar>0&&(kt=x.depthFar)),_.near=A.near=C.near=xt,_.far=A.far=C.far=kt,(R!==_.near||U!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,U=_.far),C.layers.mask=rt.layers.mask|2,A.layers.mask=rt.layers.mask|4,_.layers.mask=C.layers.mask|A.layers.mask;let yt=rt.parent,Vt=_.cameras;Mt(_,yt);for(let Qt=0;Qt<Vt.length;Qt++)Mt(Vt[Qt],yt);Vt.length===2?j(_,C,A):_.projectionMatrix.copy(C.projectionMatrix),bt(rt,_,yt)};function bt(rt,xt,kt){kt===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(kt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Al*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(rt){l=rt,d!==null&&(d.fixedFoveation=rt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Ut=null;function Zt(rt,xt){if(h=xt.getViewerPose(c||o),m=xt,h!==null){let kt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let yt=!1;kt.length!==_.cameras.length&&(_.cameras.length=0,yt=!0);for(let Qt=0;Qt<kt.length;Qt++){let Jt=kt[Qt],he=null;if(f!==null)he=f.getViewport(Jt);else{let ft=u.getViewSubImage(d,Jt);he=ft.viewport,Qt===0&&(t.setRenderTargetTextures(M,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(M))}let ht=b[Qt];ht===void 0&&(ht=new Je,ht.layers.enable(Qt),ht.viewport=new Ne,b[Qt]=ht),ht.matrix.fromArray(Jt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Jt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(he.x,he.y,he.width,he.height),Qt===0&&(_.matrix.copy(ht.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),yt===!0&&_.cameras.push(ht)}let Vt=n.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){let Qt=u.getDepthInformation(kt[0]);Qt&&Qt.isValid&&Qt.texture&&x.init(t,Qt,n.renderState)}}for(let kt=0;kt<v.length;kt++){let yt=y[kt],Vt=v[kt];yt!==null&&Vt!==void 0&&Vt.update(yt,xt,c||o)}Ut&&Ut(rt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),m=null}let ie=new uu;ie.setAnimationLoop(Zt),this.setAnimationLoop=function(rt){Ut=rt},this.dispose=function(){}}},Pn=new He,Rg=new le;function Cg(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,hu(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ti&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ti&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(g.envMap.value=v,Pn.copy(y),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),g.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Pn)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ig(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=n[M.id];y===void 0&&(m(M),y=h(M),n[M.id]=y,M.addEventListener("dispose",g));let T=v.program;i.updateUBOMapping(M,T);let S=t.render.frame;s[M.id]!==S&&(d(M),s[M.id]=S)}function h(M){let v=u();M.__bindingPointIndex=v;let y=r.createBuffer(),T=M.__size,S=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,T,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=n[M.id],y=M.uniforms,T=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,C=y.length;S<C;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,_=A.length;b<_;b++){let R=A[b];if(f(R,S,b,T)===!0){let U=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],B=0;for(let Q=0;Q<k.length;Q++){let $=k[Q],tt=x($);typeof $=="number"||typeof $=="boolean"?(R.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,U+B,R.__data)):$.isMatrix3?(R.__data[0]=$.elements[0],R.__data[1]=$.elements[1],R.__data[2]=$.elements[2],R.__data[3]=0,R.__data[4]=$.elements[3],R.__data[5]=$.elements[4],R.__data[6]=$.elements[5],R.__data[7]=0,R.__data[8]=$.elements[6],R.__data[9]=$.elements[7],R.__data[10]=$.elements[8],R.__data[11]=0):($.toArray(R.__data,B),B+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,y,T){let S=M.value,C=v+"_"+y;if(T[C]===void 0)return typeof S=="number"||typeof S=="boolean"?T[C]=S:T[C]=S.clone(),!0;{let A=T[C];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[C]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(M){let v=M.uniforms,y=0,T=16;for(let C=0,A=v.length;C<A;C++){let b=Array.isArray(v[C])?v[C]:[v[C]];for(let _=0,R=b.length;_<R;_++){let U=b[_],k=Array.isArray(U.value)?U.value:[U.value];for(let B=0,Q=k.length;B<Q;B++){let $=k[B],tt=x($),j=y%T,Mt=j%tt.boundary,bt=j+Mt;y+=Mt,bt!==0&&T-bt<tt.storage&&(y+=T-bt),U.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=tt.storage}}}let S=y%T;return S>0&&(y+=T-S),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function p(){for(let M in n)r.deleteBuffer(n[M]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}var vo=class{constructor(t={}){let{canvas:e=Dd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=yn,this.toneMappingExposure=1;let y=this,T=!1,S=0,C=0,A=null,b=-1,_=null,R=new Ne,U=new Ne,k=null,B=new Gt(0),Q=0,$=e.width,tt=e.height,j=1,Mt=null,bt=null,Ut=new Ne(0,0,$,tt),Zt=new Ne(0,0,$,tt),ie=!1,rt=new nr,xt=!1,kt=!1,yt=new le,Vt=new le,Qt=new I,Jt=new Ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function ft(){return A===null?j:1}let F=i;function Ot(w,D){return e.getContext(w,D)}try{let w={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){let D="webgl2";if(F=Ot(D,w),F===null)throw Ot(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let mt,Ft,wt,qt,Rt,P,E,J,ot,ct,at,Bt,Tt,Nt,ae,gt,It,Wt,te,Lt,se,ee,be,W;function St(){mt=new X0(F),mt.init(),ee=new Sg(F,mt),Ft=new B0(F,mt,t,ee),wt=new Mg(F,mt),Ft.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),qt=new Z0(F),Rt=new lg,P=new wg(F,mt,wt,Rt,Ft,ee,qt),E=new V0(y),J=new q0(y),ot=new ef(F),be=new F0(F,ot),ct=new Y0(F,ot,qt,be),at=new K0(F,ct,ot,qt),te=new J0(F,Ft,P),gt=new H0(Rt),Bt=new ag(y,E,J,mt,Ft,be,gt),Tt=new Cg(y,Rt),Nt=new hg,ae=new gg(mt),Wt=new k0(y,E,J,wt,at,f,l),It=new vg(y,at,Ft),W=new Ig(F,qt,Ft,wt),Lt=new O0(F,mt,qt),se=new $0(F,mt,qt),qt.programs=Bt.programs,y.capabilities=Ft,y.extensions=mt,y.properties=Rt,y.renderLists=Nt,y.shadowMap=It,y.state=wt,y.info=qt}St();let it=new Gl(y,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize($,tt,!1))},this.getSize=function(w){return w.set($,tt)},this.setSize=function(w,D,O=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,tt=D,e.width=Math.floor(w*j),e.height=Math.floor(D*j),O===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set($*j,tt*j).floor()},this.setDrawingBufferSize=function(w,D,O){$=w,tt=D,j=O,e.width=Math.floor(w*O),e.height=Math.floor(D*O),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,D,O,H){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,D,O,H),wt.viewport(R.copy(Ut).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(Zt)},this.setScissor=function(w,D,O,H){w.isVector4?Zt.set(w.x,w.y,w.z,w.w):Zt.set(w,D,O,H),wt.scissor(U.copy(Zt).multiplyScalar(j).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){wt.setScissorTest(ie=w)},this.setOpaqueSort=function(w){Mt=w},this.setTransparentSort=function(w){bt=w},this.getClearColor=function(w){return w.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(w=!0,D=!0,O=!0){let H=0;if(w){let N=!1;if(A!==null){let K=A.texture.format;N=K===bc||K===Mc||K===_c}if(N){let K=A.texture.type,st=K===Ji||K===Fn||K===ir||K===_s||K===xc||K===yc,dt=Wt.getClearColor(),pt=Wt.getClearAlpha(),ut=dt.r,Et=dt.g,zt=dt.b;st?(m[0]=ut,m[1]=Et,m[2]=zt,m[3]=pt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=ut,x[1]=Et,x[2]=zt,x[3]=pt,F.clearBufferiv(F.COLOR,0,x))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT),O&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Nt.dispose(),ae.dispose(),Rt.dispose(),E.dispose(),J.dispose(),at.dispose(),be.dispose(),W.dispose(),Bt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Fs),it.removeEventListener("sessionend",Os),Li.stop()};function lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=qt.autoReset,D=It.enabled,O=It.autoUpdate,H=It.needsUpdate,N=It.type;St(),qt.autoReset=w,It.enabled=D,It.autoUpdate=O,It.needsUpdate=H,It.type=N}function Ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xt(w){let D=w.target;D.removeEventListener("dispose",Xt),Te(D)}function Te(w){We(w),Rt.remove(w)}function We(w){let D=Rt.get(w).programs;D!==void 0&&(D.forEach(function(O){Bt.releaseProgram(O)}),w.isShaderMaterial&&Bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,O,H,N,K){D===null&&(D=he);let st=N.isMesh&&N.matrixWorld.determinant()<0,dt=Y(w,D,O,H,N);wt.setMaterial(H,st);let pt=O.index,ut=1;if(H.wireframe===!0){if(pt=ct.getWireframeAttribute(O),pt===void 0)return;ut=2}let Et=O.drawRange,zt=O.attributes.position,re=Et.start*ut,xe=(Et.start+Et.count)*ut;K!==null&&(re=Math.max(re,K.start*ut),xe=Math.min(xe,(K.start+K.count)*ut)),pt!==null?(re=Math.max(re,0),xe=Math.min(xe,pt.count)):zt!=null&&(re=Math.max(re,0),xe=Math.min(xe,zt.count));let ye=xe-re;if(ye<0||ye===1/0)return;be.setup(N,H,dt,O,pt);let Ae,ue=Lt;if(pt!==null&&(Ae=ot.get(pt),ue=se,ue.setIndex(Ae)),N.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*ft()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(N.isLine){let vt=H.linewidth;vt===void 0&&(vt=1),wt.setLineWidth(vt*ft()),N.isLineSegments?ue.setMode(F.LINES):N.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else N.isPoints?ue.setMode(F.POINTS):N.isSprite&&ue.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ue.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ue.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let vt=N._multiDrawStarts,Se=N._multiDrawCounts,Yt=N._multiDrawCount,si=pt?ot.get(pt).bytesPerElement:1,Jn=Rt.get(H).currentProgram.getUniforms();for(let pi=0;pi<Yt;pi++)Jn.setValue(F,"_gl_DrawID",pi),ue.render(vt[pi]/si,Se[pi])}else if(N.isInstancedMesh)ue.renderInstances(re,ye,N.count);else if(O.isInstancedBufferGeometry){let vt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Se=Math.min(O.instanceCount,vt);ue.renderInstances(re,ye,Se)}else ue.render(re,ye)};function me(w,D,O){w.transparent===!0&&w.side===Ye&&w.forceSinglePass===!1?(w.side=ti,w.needsUpdate=!0,X(w,D,O),w.side=vn,w.needsUpdate=!0,X(w,D,O),w.side=Ye):X(w,D,O)}this.compile=function(w,D,O=null){O===null&&(O=w),p=ae.get(O),p.init(D),v.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==O&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let H=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let K=N.material;if(K)if(Array.isArray(K))for(let st=0;st<K.length;st++){let dt=K[st];me(dt,O,N),H.add(dt)}else me(K,O,N),H.add(K)}),v.pop(),p=null,H},this.compileAsync=function(w,D,O=null){let H=this.compile(w,D,O);return new Promise(N=>{function K(){if(H.forEach(function(st){Rt.get(st).currentProgram.isReady()&&H.delete(st)}),H.size===0){N(w);return}setTimeout(K,10)}mt.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let fi=null;function Si(w){fi&&fi(w)}function Fs(){Li.stop()}function Os(){Li.start()}let Li=new uu;Li.setAnimationLoop(Si),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){fi=w,it.setAnimationLoop(w),w===null?Li.stop():Li.start()},it.addEventListener("sessionstart",Fs),it.addEventListener("sessionend",Os),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,D,A),p=ae.get(w,v.length),p.init(D),v.push(p),Vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),rt.setFromProjectionMatrix(Vt),kt=this.localClippingEnabled,xt=gt.init(this.clippingPlanes,kt),g=Nt.get(w,M.length),g.init(),M.push(g),it.enabled===!0&&it.isPresenting===!0){let K=y.xr.getDepthSensingMesh();K!==null&&Bs(K,D,-1/0,y.sortObjects)}Bs(w,D,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Mt,bt),ht=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ht&&Wt.addToRenderList(g,w),this.info.render.frame++,xt===!0&&gt.beginShadows();let O=p.state.shadowsArray;It.render(O,w,D),xt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,N=g.transmissive;if(p.setupLights(),D.isArrayCamera){let K=D.cameras;if(N.length>0)for(let st=0,dt=K.length;st<dt;st++){let pt=K[st];z(H,N,w,pt)}ht&&Wt.render(w);for(let st=0,dt=K.length;st<dt;st++){let pt=K[st];L(g,w,pt,pt.viewport)}}else N.length>0&&z(H,N,w,D),ht&&Wt.render(w),L(g,w,D);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,D),be.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],xt===!0&&gt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Bs(w,D,O,H){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)O=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||rt.intersectsSprite(w)){H&&Jt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Vt);let st=at.update(w),dt=w.material;dt.visible&&g.push(w,st,dt,O,Jt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||rt.intersectsObject(w))){let st=at.update(w),dt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Jt.copy(w.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),Jt.copy(st.boundingSphere.center)),Jt.applyMatrix4(w.matrixWorld).applyMatrix4(Vt)),Array.isArray(dt)){let pt=st.groups;for(let ut=0,Et=pt.length;ut<Et;ut++){let zt=pt[ut],re=dt[zt.materialIndex];re&&re.visible&&g.push(w,st,re,O,Jt.z,zt)}}else dt.visible&&g.push(w,st,dt,O,Jt.z,null)}}let K=w.children;for(let st=0,dt=K.length;st<dt;st++)Bs(K[st],D,O,H)}function L(w,D,O,H){let N=w.opaque,K=w.transmissive,st=w.transparent;p.setupLightsView(O),xt===!0&&gt.setGlobalState(y.clippingPlanes,O),H&&wt.viewport(R.copy(H)),N.length>0&&V(N,D,O),K.length>0&&V(K,D,O),st.length>0&&V(st,D,O),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function z(w,D,O,H){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ki(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?pr:Ji,minFilter:Yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let K=p.state.transmissionRenderTarget[H.id],st=H.viewport||R;K.setSize(st.z,st.w);let dt=y.getRenderTarget();y.setRenderTarget(K),y.getClearColor(B),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),ht&&Wt.render(O);let pt=y.toneMapping;y.toneMapping=yn;let ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),xt===!0&&gt.setGlobalState(y.clippingPlanes,H),V(w,O,H),P.updateMultisampleRenderTarget(K),P.updateRenderTargetMipmap(K),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let zt=0,re=D.length;zt<re;zt++){let xe=D[zt],ye=xe.object,Ae=xe.geometry,ue=xe.material,vt=xe.group;if(ue.side===Ye&&ye.layers.test(H.layers)){let Se=ue.side;ue.side=ti,ue.needsUpdate=!0,G(ye,O,H,Ae,ue,vt),ue.side=Se,ue.needsUpdate=!0,Et=!0}}Et===!0&&(P.updateMultisampleRenderTarget(K),P.updateRenderTargetMipmap(K))}y.setRenderTarget(dt),y.setClearColor(B,Q),ut!==void 0&&(H.viewport=ut),y.toneMapping=pt}function V(w,D,O){let H=D.isScene===!0?D.overrideMaterial:null;for(let N=0,K=w.length;N<K;N++){let st=w[N],dt=st.object,pt=st.geometry,ut=H===null?st.material:H,Et=st.group;dt.layers.test(O.layers)&&G(dt,D,O,pt,ut,Et)}}function G(w,D,O,H,N,K){w.onBeforeRender(y,D,O,H,N,K),w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,D,O,H,w,K),N.transparent===!0&&N.side===Ye&&N.forceSinglePass===!1?(N.side=ti,N.needsUpdate=!0,y.renderBufferDirect(O,D,H,N,w,K),N.side=vn,N.needsUpdate=!0,y.renderBufferDirect(O,D,H,N,w,K),N.side=Ye):y.renderBufferDirect(O,D,H,N,w,K),w.onAfterRender(y,D,O,H,N,K)}function X(w,D,O){D.isScene!==!0&&(D=he);let H=Rt.get(w),N=p.state.lights,K=p.state.shadowsArray,st=N.state.version,dt=Bt.getParameters(w,N.state,K,D,O),pt=Bt.getProgramCacheKey(dt),ut=H.programs;H.environment=w.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(w.isMeshStandardMaterial?J:E).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,ut===void 0&&(w.addEventListener("dispose",Xt),ut=new Map,H.programs=ut);let Et=ut.get(pt);if(Et!==void 0){if(H.currentProgram===Et&&H.lightsStateVersion===st)return Z(w,dt),Et}else dt.uniforms=Bt.getUniforms(w),w.onBeforeCompile(dt,y),Et=Bt.acquireProgram(dt,pt),ut.set(pt,Et),H.uniforms=dt.uniforms;let zt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=gt.uniform),Z(w,dt),H.needsLights=et(w),H.lightsStateVersion=st,H.needsLights&&(zt.ambientLightColor.value=N.state.ambient,zt.lightProbe.value=N.state.probe,zt.directionalLights.value=N.state.directional,zt.directionalLightShadows.value=N.state.directionalShadow,zt.spotLights.value=N.state.spot,zt.spotLightShadows.value=N.state.spotShadow,zt.rectAreaLights.value=N.state.rectArea,zt.ltc_1.value=N.state.rectAreaLTC1,zt.ltc_2.value=N.state.rectAreaLTC2,zt.pointLights.value=N.state.point,zt.pointLightShadows.value=N.state.pointShadow,zt.hemisphereLights.value=N.state.hemi,zt.directionalShadowMap.value=N.state.directionalShadowMap,zt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,zt.spotShadowMap.value=N.state.spotShadowMap,zt.spotLightMatrix.value=N.state.spotLightMatrix,zt.spotLightMap.value=N.state.spotLightMap,zt.pointShadowMap.value=N.state.pointShadowMap,zt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Et,H.uniformsList=null,Et}function nt(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=gs.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Z(w,D){let O=Rt.get(w);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function Y(w,D,O,H,N){D.isScene!==!0&&(D=he),P.resetTextureUnits();let K=D.fog,st=H.isMeshStandardMaterial?D.environment:null,dt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Rs,pt=(H.isMeshStandardMaterial?J:E).get(H.envMap||st),ut=H.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Et=!!O.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!O.morphAttributes.position,re=!!O.morphAttributes.normal,xe=!!O.morphAttributes.color,ye=yn;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=y.toneMapping);let Ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=Ae!==void 0?Ae.length:0,vt=Rt.get(H),Se=p.state.lights;if(xt===!0&&(kt===!0||w!==_)){let _i=w===_&&H.id===b;gt.setState(H,w,_i)}let Yt=!1;H.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==Se.state.version||vt.outputColorSpace!==dt||N.isBatchedMesh&&vt.batching===!1||!N.isBatchedMesh&&vt.batching===!0||N.isBatchedMesh&&vt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&vt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&vt.instancing===!1||!N.isInstancedMesh&&vt.instancing===!0||N.isSkinnedMesh&&vt.skinning===!1||!N.isSkinnedMesh&&vt.skinning===!0||N.isInstancedMesh&&vt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&vt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&vt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&vt.instancingMorph===!1&&N.morphTexture!==null||vt.envMap!==pt||H.fog===!0&&vt.fog!==K||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==gt.numPlanes||vt.numIntersection!==gt.numIntersection)||vt.vertexAlphas!==ut||vt.vertexTangents!==Et||vt.morphTargets!==zt||vt.morphNormals!==re||vt.morphColors!==xe||vt.toneMapping!==ye||vt.morphTargetsCount!==ue)&&(Yt=!0):(Yt=!0,vt.__version=H.version);let si=vt.currentProgram;Yt===!0&&(si=X(H,D,N));let Jn=!1,pi=!1,Hs=!1,Re=si.getUniforms(),Di=vt.uniforms;if(wt.useProgram(si.program)&&(Jn=!0,pi=!0,Hs=!0),H.id!==b&&(b=H.id,pi=!0),Jn||_!==w){wt.buffers.depth.getReversed()?(yt.copy(w.projectionMatrix),Nd(yt),zd(yt),Re.setValue(F,"projectionMatrix",yt)):Re.setValue(F,"projectionMatrix",w.projectionMatrix),Re.setValue(F,"viewMatrix",w.matrixWorldInverse);let an=Re.map.cameraPosition;an!==void 0&&an.setValue(F,Qt.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&Re.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Re.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,pi=!0,Hs=!0)}if(N.isSkinnedMesh){Re.setOptional(F,N,"bindMatrix"),Re.setOptional(F,N,"bindMatrixInverse");let _i=N.skeleton;_i&&(_i.boneTexture===null&&_i.computeBoneTexture(),Re.setValue(F,"boneTexture",_i.boneTexture,P))}N.isBatchedMesh&&(Re.setOptional(F,N,"batchingTexture"),Re.setValue(F,"batchingTexture",N._matricesTexture,P),Re.setOptional(F,N,"batchingIdTexture"),Re.setValue(F,"batchingIdTexture",N._indirectTexture,P),Re.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&Re.setValue(F,"batchingColorTexture",N._colorsTexture,P));let Vs=O.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&te.update(N,O,si),(pi||vt.receiveShadow!==N.receiveShadow)&&(vt.receiveShadow=N.receiveShadow,Re.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Di.envMap.value=pt,Di.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(Di.envMapIntensity.value=D.environmentIntensity),pi&&(Re.setValue(F,"toneMappingExposure",y.toneMappingExposure),vt.needsLights&&q(Di,Hs),K&&H.fog===!0&&Tt.refreshFogUniforms(Di,K),Tt.refreshMaterialUniforms(Di,H,j,tt,p.state.transmissionRenderTarget[w.id]),gs.upload(F,nt(vt),Di,P)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(gs.upload(F,nt(vt),Di,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Re.setValue(F,"center",N.center),Re.setValue(F,"modelViewMatrix",N.modelViewMatrix),Re.setValue(F,"normalMatrix",N.normalMatrix),Re.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let _i=H.uniformsGroups;for(let an=0,ln=_i.length;an<ln;an++){let Bc=_i[an];W.update(Bc,si),W.bind(Bc,si)}}return si}function q(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function et(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,D,O){Rt.get(w.texture).__webglTexture=D,Rt.get(w.depthTexture).__webglTexture=O;let H=Rt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=O===void 0,H.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let O=Rt.get(w);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,O=0){A=w,S=D,C=O;let H=!0,N=null,K=!1,st=!1;if(w){let pt=Rt.get(w);if(pt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(pt.__hasExternalTextures)P.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let zt=w.depthTexture;if(pt.__boundDepthTexture!==zt){if(zt!==null&&Rt.has(zt)&&(w.width!==zt.image.width||w.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let ut=w.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(st=!0);let Et=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?N=Et[D][O]:N=Et[D],K=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?N=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(Et)?N=Et[O]:N=Et,R.copy(w.viewport),U.copy(w.scissor),k=w.scissorTest}else R.copy(Ut).multiplyScalar(j).floor(),U.copy(Zt).multiplyScalar(j).floor(),k=ie;if(wt.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&wt.drawBuffers(w,N),wt.viewport(R),wt.scissor(U),wt.setScissorTest(k),K){let pt=Rt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,O)}else if(st){let pt=Rt.get(w.texture),ut=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,O||0,ut)}b=-1},this.readRenderTargetPixels=function(w,D,O,H,N,K,st){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st]),dt){wt.bindFramebuffer(F.FRAMEBUFFER,dt);try{let pt=w.texture,ut=pt.format,Et=pt.type;if(!Ft.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-H&&O>=0&&O<=w.height-N&&F.readPixels(D,O,H,N,ee.convert(ut),ee.convert(Et),K)}finally{let pt=A!==null?Rt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(w,D,O,H,N,K,st){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&st!==void 0&&(dt=dt[st]),dt){let pt=w.texture,ut=pt.format,Et=pt.type;if(!Ft.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-H&&O>=0&&O<=w.height-N){wt.bindFramebuffer(F.FRAMEBUFFER,dt);let zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,zt),F.bufferData(F.PIXEL_PACK_BUFFER,K.byteLength,F.STREAM_READ),F.readPixels(D,O,H,N,ee.convert(ut),ee.convert(Et),0);let re=A!==null?Rt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,re);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ud(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,K),F.deleteBuffer(zt),F.deleteSync(xe),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,O=0){w.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let H=Math.pow(2,-O),N=Math.floor(w.image.width*H),K=Math.floor(w.image.height*H),st=D!==null?D.x:0,dt=D!==null?D.y:0;P.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,O,0,0,st,dt,N,K),wt.unbindTexture()},this.copyTextureToTexture=function(w,D,O=null,H=null,N=0){w.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,O=null);let K,st,dt,pt,ut,Et,zt,re,xe,ye=w.isCompressedTexture?w.mipmaps[N]:w.image;O!==null?(K=O.max.x-O.min.x,st=O.max.y-O.min.y,dt=O.isBox3?O.max.z-O.min.z:1,pt=O.min.x,ut=O.min.y,Et=O.isBox3?O.min.z:0):(K=ye.width,st=ye.height,dt=ye.depth||1,pt=0,ut=0,Et=0),H!==null?(zt=H.x,re=H.y,xe=H.z):(zt=0,re=0,xe=0);let Ae=ee.convert(D.format),ue=ee.convert(D.type),vt;D.isData3DTexture?(P.setTexture3D(D,0),vt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(P.setTexture2DArray(D,0),vt=F.TEXTURE_2D_ARRAY):(P.setTexture2D(D,0),vt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Se=F.getParameter(F.UNPACK_ROW_LENGTH),Yt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),si=F.getParameter(F.UNPACK_SKIP_PIXELS),Jn=F.getParameter(F.UNPACK_SKIP_ROWS),pi=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ye.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,pt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ut),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Et);let Hs=w.isDataArrayTexture||w.isData3DTexture,Re=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Di=Rt.get(w),Vs=Rt.get(D),_i=Rt.get(Di.__renderTarget),an=Rt.get(Vs.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,_i.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let ln=0;ln<dt;ln++)Hs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,N,Et+ln),w.isDepthTexture?(Re&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(D).__webglTexture,N,xe+ln),F.blitFramebuffer(pt,ut,K,st,zt,re,K,st,F.DEPTH_BUFFER_BIT,F.NEAREST)):Re?F.copyTexSubImage3D(vt,N,zt,re,xe+ln,pt,ut,K,st):F.copyTexSubImage2D(vt,N,zt,re,xe+ln,pt,ut,K,st);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Re?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(vt,N,zt,re,xe,K,st,dt,Ae,ue,ye.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(vt,N,zt,re,xe,K,st,dt,Ae,ye.data):F.texSubImage3D(vt,N,zt,re,xe,K,st,dt,Ae,ue,ye):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,zt,re,K,st,Ae,ue,ye.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,zt,re,ye.width,ye.height,Ae,ye.data):F.texSubImage2D(F.TEXTURE_2D,N,zt,re,K,st,Ae,ue,ye);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,si),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,pi),N===0&&D.generateMipmaps&&F.generateMipmap(vt),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,D,O=null,H=null,N=0){return w.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,H=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,O,H,N)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){S=0,C=0,A=null,wt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ws=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sr=class extends oi{constructor(t=null,e=1,i=1,n,s,o,a,l,c=xi,h=xi,u,d){super(null,o,a,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new le,Bh=new le,Xr=[],Hh=new ji,Pg=new le,$s=new $t,Zs=new bn,ci=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,us),Hh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,us),Zs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(i),t.ray.intersectsSphere(Zs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,us),Bh.multiplyMatrices(i,us),$s.matrixWorld=Bh,$s.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){let l=Xr[o];l.instanceId=s,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(n*this.count),n,this.count,vc,Ni));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wl=class extends zi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new le,ql=new co,Yr=new bn,$r=new I,_o=class extends Fe{constructor(t=new Ee,e=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(n),Yr.radius+=s,t.ray.intersectsSphere(Yr)===!1)return;Vh.copy(n).invert(),ql.copy(t.ray).applyMatrix4(Vh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);$r.fromBufferAttribute(u,g),Gh($r,g,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)$r.fromBufferAttribute(u,m),Gh($r,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Gh(r,t,e,i,n,s,o){let a=ql.distanceSqToPoint(r);if(a<e){let l=new I;ql.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ki=class extends oi{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new _t:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new I,n=[],s=[],o=[],a=new I,l=new le;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ze(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Ze(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),o[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},or=class extends wi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends or{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sc(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+i*a}}}var Zr=new I,Fa=new Sc,Oa=new Sc,Ba=new Sc,Yl=class extends wi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Zr.subVectors(n[0],n[1]).add(n[0]),c=Zr);let u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Zr.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Fa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Oa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Ba.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Oa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ba.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Fa.calc(l),Oa.calc(l),Ba.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wh(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function Lg(r,t){let e=1-r;return e*e*t}function Dg(r,t){return 2*(1-r)*r*t}function Ug(r,t){return r*r*t}function Qs(r,t,e,i){return Lg(r,t)+Dg(r,e)+Ug(r,i)}function Ng(r,t){let e=1-r;return e*e*e*t}function zg(r,t){let e=1-r;return 3*e*e*r*t}function kg(r,t){return 3*(1-r)*r*r*t}function Fg(r,t){return r*r*r*t}function tr(r,t,e,i,n){return Ng(r,t)+zg(r,e)+kg(r,i)+Fg(r,n)}var Mo=class extends wi{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(tr(t,n.x,s.x,o.x,a.x),tr(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends wi{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(tr(t,n.x,s.x,o.x,a.x),tr(t,n.y,s.y,o.y,a.y),tr(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends wi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends wi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends wi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Qs(t,n.x,s.x,o.x),Qs(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends wi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Qs(t,n.x,s.x,o.x),Qs(t,n.y,s.y,o.y),Qs(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Wh(a,l.x,c.x,h.x,u.x),Wh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Yl,CubicBezierCurve:Mo,CubicBezierCurve3:$l,EllipseCurve:or,LineCurve:bo,LineCurve3:Zl,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Jl,SplineCurve:So}),jl=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Kl[n.type]().fromJSON(n))}return this}},ar=class extends jl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new bo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new wo(this.currentPoint.clone(),new _t(t,e),new _t(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let a=new Mo(this.currentPoint.clone(),new _t(t,e),new _t(i,n),new _t(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new So(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){let c=new or(t,e,i,n,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class r extends Ee{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ze(n,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new _t,f=new I,m=new I,x=new I,g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=e;M++){let v=i+M*h*n,y=Math.sin(v),T=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),d.x=M/e,d.y=S/(t.length-1),a.push(d.x,d.y);let C=l[3*S+0]*y,A=l[3*S+1],b=l[3*S+0]*T;c.push(C,A,b)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,T=y,S=y+t.length,C=y+t.length+1,A=y+1;s.push(T,S,A),s.push(C,A,S)}this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Eo=class r extends lr{constructor(t=1,e=1,i=4,n=8){let s=new ar;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},cr=class r extends Ee{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new I,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hi=class r extends Ee{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){let y=new I,T=new I,S=0,C=(e-t)/i;for(let A=0;A<=s;A++){let b=[],_=A/s,R=_*(e-t)+t;for(let U=0;U<=n;U++){let k=U/n,B=k*l+a,Q=Math.sin(B),$=Math.cos(B);T.x=R*Q,T.y=-_*i+g,T.z=R*$,u.push(T.x,T.y,T.z),y.set(Q,C,$).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-_),b.push(m++)}x.push(b)}for(let A=0;A<n;A++)for(let b=0;b<s;b++){let _=x[b][A],R=x[b+1][A],U=x[b+1][A+1],k=x[b][A+1];(t>0||b!==0)&&(h.push(_,R,k),S+=3),(e>0||b!==s-1)&&(h.push(R,U,k),S+=3)}c.addGroup(p,S,0),p+=S}function v(y){let T=m,S=new _t,C=new I,A=0,b=y===!0?t:e,_=y===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),m++;let R=m;for(let U=0;U<=n;U++){let B=U/n*l+a,Q=Math.cos(B),$=Math.sin(B);C.x=b*$,C.y=g*_,C.z=b*Q,u.push(C.x,C.y,C.z),d.push(0,_,0),S.x=Q*.5+.5,S.y=$*.5*_+.5,f.push(S.x,S.y),m++}for(let U=0;U<n;U++){let k=T+U,B=R+U;y===!0?h.push(B,B+1,k):h.push(B+1,B,k),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class r extends hi{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class r extends Ee{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new I,y=new I,T=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],y),f(e[S+2],T),l(v,y,T,M)}function l(M,v,y,T){let S=T+1,C=[];for(let A=0;A<=S;A++){C[A]=[];let b=M.clone().lerp(y,A/S),_=v.clone().lerp(y,A/S),R=S-A;for(let U=0;U<=R;U++)U===0&&A===S?C[A][U]=b:C[A][U]=b.clone().lerp(_,U/R)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let _=Math.floor(b/2);b%2===0?(d(C[A][_+1]),d(C[A+1][_]),d(C[A][_])):(d(C[A][_+1]),d(C[A+1][_+1]),d(C[A+1][_]))}}function c(M){let v=new I;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let M=new I;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let y=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],T=o[M+4],S=Math.max(v,y,T),C=Math.min(v,y,T);S>.9&&C<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let M=new I,v=new I,y=new I,T=new I,S=new _t,C=new _t,A=new _t;for(let b=0,_=0;b<s.length;b+=9,_+=6){M.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),T.copy(M).add(v).add(y).divideScalar(3);let R=g(T);x(S,_+0,M,R),x(C,_+2,v,R),x(A,_+4,y,R)}}function x(M,v,y,T){T<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Es=class r extends To{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var On=class extends ar{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ar().fromJSON(n))}return this}},Og={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=gu(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(i&&(s=Wg(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<n;m+=e)u=r[m],d=r[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return hr(s,o,e,a,l,f,0),o}};function gu(r,t,e,i,n){let s,o;if(n===ex(r,t,e,i)>0)for(s=t;s<e;s+=i)o=qh(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=qh(s,r[s],r[s+1],o);return o&&Bo(o,o.next)&&(dr(o),o=o.next),o}function Bn(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Bo(e,e.next)||Ie(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function hr(r,t,e,i,n,s,o){if(!r)return;!o&&s&&Zg(r,i,n,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?Hg(r,i,n,s):Bg(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),dr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Vg(Bn(r),t,e),hr(r,t,e,i,n,s,2)):o===2&&Gg(r,t,e,i,n,s):hr(Bn(r),t,e,i,n,s,1);break}}}function Bg(r){let t=r.prev,e=r,i=r.next;if(Ie(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=n>s?n>o?n:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&fs(n,a,s,l,o,c,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hg(r,t,e,i){let n=r.prev,s=r,o=r.next;if(Ie(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Ql(f,m,t,e,i),M=Ql(x,g,t,e,i),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==n&&v!==o&&fs(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==n&&y!==o&&fs(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==n&&v!==o&&fs(a,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==n&&y!==o&&fs(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vg(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!Bo(n,s)&&xu(n,i,i.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),dr(i),dr(i.next),i=r=s),i=i.next}while(i!==r);return Bn(i)}function Gg(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let l=yu(o,a);o=Bn(o,o.next),l=Bn(l,l.next),hr(o,t,e,i,n,s,0),hr(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function Wg(r,t,e,i){let n=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=gu(r,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(Kg(c));for(n.sort(qg),s=0;s<n.length;s++)e=Xg(n[s],e);return e}function qg(r,t){return r.x-t.x}function Xg(r,t){let e=Yg(r,t);if(!e)return t;let i=yu(e,r);return Bn(i,i.next),Bn(e,e.next)}function Yg(r,t){let e=t,i=-1/0,n,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===s))return n}e=e.next}while(e!==t);if(!n)return null;let a=n,l=n.x,c=n.y,h=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&fs(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),ur(e,r)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&$g(n,e)))&&(n=e,h=u)),e=e.next;while(e!==a);return n}function $g(r,t){return Ie(r.prev,r,t.prev)<0&&Ie(t.next,r,r.next)<0}function Zg(r,t,e,i){let n=r;do n.z===0&&(n.z=Ql(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Jg(n)}function Jg(r){let t,e,i,n,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(o>1);return r}function Ql(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Kg(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function fs(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function jg(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Qg(r,t)&&(ur(r,t)&&ur(t,r)&&tx(r,t)&&(Ie(r.prev,r,t.prev)||Ie(r,t.prev,t))||Bo(r,t)&&Ie(r.prev,r,r.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Bo(r,t){return r.x===t.x&&r.y===t.y}function xu(r,t,e,i){let n=Kr(Ie(r,t,e)),s=Kr(Ie(r,t,i)),o=Kr(Ie(e,i,r)),a=Kr(Ie(e,i,t));return!!(n!==s&&o!==a||n===0&&Jr(r,e,t)||s===0&&Jr(r,i,t)||o===0&&Jr(e,r,i)||a===0&&Jr(e,t,i))}function Jr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Kr(r){return r>0?1:r<0?-1:0}function Qg(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ur(r,t){return Ie(r.prev,r,r.next)<0?Ie(r,t,r.next)>=0&&Ie(r,r.prev,t)>=0:Ie(r,t,r.prev)<0||Ie(r,r.next,t)<0}function tx(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function yu(r,t){let e=new tc(r.i,r.x,r.y),i=new tc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function qh(r,t,e,i){let n=new tc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function dr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function tc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ex(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var er=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];Xh(t),Yh(i,t);let o=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Yh(i,e[l]);let a=Og.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Xh(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Yh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Ts=class r extends Ee{constructor(t=new On([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(n,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ix,v,y=!1,T,S,C,A;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,T=p.computeFrenetFrames(h,!1),S=new I,C=new I,A=new I),d||(g=0,f=0,m=0,x=0);let b=a.extractPoints(c),_=b.shape,R=b.holes;if(!er.isClockWise(_)){_=_.reverse();for(let ht=0,ft=R.length;ht<ft;ht++){let F=R[ht];er.isClockWise(F)&&(R[ht]=F.reverse())}}let k=er.triangulateShape(_,R),B=_;for(let ht=0,ft=R.length;ht<ft;ht++){let F=R[ht];_=_.concat(F)}function Q(ht,ft,F){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ft,F)}let $=_.length,tt=k.length;function j(ht,ft,F){let Ot,mt,Ft,wt=ht.x-ft.x,qt=ht.y-ft.y,Rt=F.x-ht.x,P=F.y-ht.y,E=wt*wt+qt*qt,J=wt*P-qt*Rt;if(Math.abs(J)>Number.EPSILON){let ot=Math.sqrt(E),ct=Math.sqrt(Rt*Rt+P*P),at=ft.x-qt/ot,Bt=ft.y+wt/ot,Tt=F.x-P/ct,Nt=F.y+Rt/ct,ae=((Tt-at)*P-(Nt-Bt)*Rt)/(wt*P-qt*Rt);Ot=at+wt*ae-ht.x,mt=Bt+qt*ae-ht.y;let gt=Ot*Ot+mt*mt;if(gt<=2)return new _t(Ot,mt);Ft=Math.sqrt(gt/2)}else{let ot=!1;wt>Number.EPSILON?Rt>Number.EPSILON&&(ot=!0):wt<-Number.EPSILON?Rt<-Number.EPSILON&&(ot=!0):Math.sign(qt)===Math.sign(P)&&(ot=!0),ot?(Ot=-qt,mt=wt,Ft=Math.sqrt(E)):(Ot=wt,mt=qt,Ft=Math.sqrt(E/2))}return new _t(Ot/Ft,mt/Ft)}let Mt=[];for(let ht=0,ft=B.length,F=ft-1,Ot=ht+1;ht<ft;ht++,F++,Ot++)F===ft&&(F=0),Ot===ft&&(Ot=0),Mt[ht]=j(B[ht],B[F],B[Ot]);let bt=[],Ut,Zt=Mt.concat();for(let ht=0,ft=R.length;ht<ft;ht++){let F=R[ht];Ut=[];for(let Ot=0,mt=F.length,Ft=mt-1,wt=Ot+1;Ot<mt;Ot++,Ft++,wt++)Ft===mt&&(Ft=0),wt===mt&&(wt=0),Ut[Ot]=j(F[Ot],F[Ft],F[wt]);bt.push(Ut),Zt=Zt.concat(Ut)}for(let ht=0;ht<g;ht++){let ft=ht/g,F=f*Math.cos(ft*Math.PI/2),Ot=m*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Ft=B.length;mt<Ft;mt++){let wt=Q(B[mt],Mt[mt],Ot);yt(wt.x,wt.y,-F)}for(let mt=0,Ft=R.length;mt<Ft;mt++){let wt=R[mt];Ut=bt[mt];for(let qt=0,Rt=wt.length;qt<Rt;qt++){let P=Q(wt[qt],Ut[qt],Ot);yt(P.x,P.y,-F)}}}let ie=m+x;for(let ht=0;ht<$;ht++){let ft=d?Q(_[ht],Zt[ht],ie):_[ht];y?(C.copy(T.normals[0]).multiplyScalar(ft.x),S.copy(T.binormals[0]).multiplyScalar(ft.y),A.copy(v[0]).add(C).add(S),yt(A.x,A.y,A.z)):yt(ft.x,ft.y,0)}for(let ht=1;ht<=h;ht++)for(let ft=0;ft<$;ft++){let F=d?Q(_[ft],Zt[ft],ie):_[ft];y?(C.copy(T.normals[ht]).multiplyScalar(F.x),S.copy(T.binormals[ht]).multiplyScalar(F.y),A.copy(v[ht]).add(C).add(S),yt(A.x,A.y,A.z)):yt(F.x,F.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){let ft=ht/g,F=f*Math.cos(ft*Math.PI/2),Ot=m*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Ft=B.length;mt<Ft;mt++){let wt=Q(B[mt],Mt[mt],Ot);yt(wt.x,wt.y,u+F)}for(let mt=0,Ft=R.length;mt<Ft;mt++){let wt=R[mt];Ut=bt[mt];for(let qt=0,Rt=wt.length;qt<Rt;qt++){let P=Q(wt[qt],Ut[qt],Ot);y?yt(P.x,P.y+v[h-1].y,v[h-1].x+F):yt(P.x,P.y,u+F)}}}rt(),xt();function rt(){let ht=n.length/3;if(d){let ft=0,F=$*ft;for(let Ot=0;Ot<tt;Ot++){let mt=k[Ot];Vt(mt[2]+F,mt[1]+F,mt[0]+F)}ft=h+g*2,F=$*ft;for(let Ot=0;Ot<tt;Ot++){let mt=k[Ot];Vt(mt[0]+F,mt[1]+F,mt[2]+F)}}else{for(let ft=0;ft<tt;ft++){let F=k[ft];Vt(F[2],F[1],F[0])}for(let ft=0;ft<tt;ft++){let F=k[ft];Vt(F[0]+$*h,F[1]+$*h,F[2]+$*h)}}i.addGroup(ht,n.length/3-ht,0)}function xt(){let ht=n.length/3,ft=0;kt(B,ft),ft+=B.length;for(let F=0,Ot=R.length;F<Ot;F++){let mt=R[F];kt(mt,ft),ft+=mt.length}i.addGroup(ht,n.length/3-ht,1)}function kt(ht,ft){let F=ht.length;for(;--F>=0;){let Ot=F,mt=F-1;mt<0&&(mt=ht.length-1);for(let Ft=0,wt=h+g*2;Ft<wt;Ft++){let qt=$*Ft,Rt=$*(Ft+1),P=ft+Ot+qt,E=ft+mt+qt,J=ft+mt+Rt,ot=ft+Ot+Rt;Qt(P,E,J,ot)}}}function yt(ht,ft,F){l.push(ht),l.push(ft),l.push(F)}function Vt(ht,ft,F){Jt(ht),Jt(ft),Jt(F);let Ot=n.length/3,mt=M.generateTopUV(i,n,Ot-3,Ot-2,Ot-1);he(mt[0]),he(mt[1]),he(mt[2])}function Qt(ht,ft,F,Ot){Jt(ht),Jt(ft),Jt(Ot),Jt(ft),Jt(F),Jt(Ot);let mt=n.length/3,Ft=M.generateSideWallUV(i,n,mt-6,mt-3,mt-2,mt-1);he(Ft[0]),he(Ft[1]),he(Ft[3]),he(Ft[1]),he(Ft[2]),he(Ft[3])}function Jt(ht){n.push(l[ht*3+0]),n.push(l[ht*3+1]),n.push(l[ht*3+2])}function he(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return nx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Kl[n.type]().fromJSON(n)),new r(i,t.options)}},ix={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new _t(s,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],m=t[n*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(d,1-m),new _t(x,1-p)]:[new _t(a,1-l),new _t(h,1-u),new _t(f,1-m),new _t(g,1-p)]}};function nx(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ao=class r extends To{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ro=class r extends Ee{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new I,m=new _t;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let p=s+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let p=0;p<i;p++){let M=p+g,v=M,y=M+i+1,T=M+i+2,S=M+1;a.push(v,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ni=class r extends Ee{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let M=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(n+S*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(n+S*s)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+y,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let v=h[p][M+1],y=h[p][M],T=h[p+1][M],S=h[p+1][M+1];(p!==0||o>0)&&f.push(v,y,S),(p!==i-1||l<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(x,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class extends zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Co=class extends zi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pe=class extends zi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function sx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var As=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends As{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case qc:s=t,a=2*e-i;break;case Xc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:o=t,l=2*i-e;break;case Xc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let T=0;T!==a;++T)s[T]=p*o[h+T]+M*o[c+T]+v*o[l+T]+y*o[u+T];return s}},ic=class extends As{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},nc=class extends As{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ci=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&sx(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ca,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Tl;var Vn=class extends Ci{constructor(t,e,i){super(t,e,i)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=so;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Ci{};sc.prototype.ValueTypeName="color";var rc=class extends Ci{};rc.prototype.ValueTypeName="number";var oc=class extends As{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(s,0,o,c-a,o,c,l);return s}},Io=class extends Ci{InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ci{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=so;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Ci{};ac.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},rx=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Po=class extends fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ha=new le,$h=new I,Zh=new I,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var uc=class extends hc{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Do=class extends fr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ec="\\[\\]\\.:\\/",ox=new RegExp("["+Ec+"]","g"),Tc="[^"+Ec+"]",ax="[^"+Ec.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",Tc),cx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),dx=new RegExp("^"+lx+cx+hx+ux+"$"),fx=["material","materials","bones","map"],dc=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(t){let e=dx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);fx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=dc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);var wn=class{constructor({size:t,segments:e,heightFn:i,colorFn:n}){this.size=t,this.seg=e,this.half=t/2,this.step=t/e;let s=e+1;this.h=new Float32Array(s*s);for(let u=0;u<s;u++)for(let d=0;d<s;d++){let f=-this.half+d*this.step,m=-this.half+u*this.step;this.h[u*s+d]=i(f,m)}let o=new li(t,t,e,e);o.rotateX(-Math.PI/2);let a=o.attributes.position;for(let u=0;u<a.count;u++){let d=Math.round((a.getX(u)+this.half)/this.step),f=Math.round((a.getZ(u)+this.half)/this.step);a.setY(u,this.h[f*s+d])}o.computeVertexNormals();let l=o.attributes.normal,c=new Float32Array(a.count*3),h=new Gt;for(let u=0;u<a.count;u++)n(h,a.getX(u),a.getY(u),a.getZ(u),l.getY(u)),c[u*3]=h.r,c[u*3+1]=h.g,c[u*3+2]=h.b;o.setAttribute("color",new ge(c,3)),this.mesh=new $t(o,new pe({vertexColors:!0})),this.mesh.receiveShadow=!0}height(t,e){let i=this.seg+1,n=(t+this.half)/this.step,s=(e+this.half)/this.step;n<0&&(n=0),s<0&&(s=0),n>this.seg-1e-4&&(n=this.seg-1e-4),s>this.seg-1e-4&&(s=this.seg-1e-4);let o=Math.floor(n),a=Math.floor(s),l=n-o,c=s-a,h=this.h[a*i+o],u=this.h[a*i+o+1],d=this.h[(a+1)*i+o],f=this.h[(a+1)*i+o+1];return l+c<=1?h+(u-h)*l+(d-h)*c:f+(d-f)*(1-l)+(u-f)*(1-c)}segmentHit(t,e,i=4){let n=t.distanceTo(e),s=Math.max(2,Math.ceil(n/i)),o=t.y-this.height(t.x,t.z);for(let a=1;a<=s;a++){let l=a/s,c=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l,u=t.z+(e.z-t.z)*l,d=h-this.height(c,u);if(d<=0)return(a-1+o/(o-d+1e-6))/s;o=d}return-1}};function Ho(r,t,e){let i=new ni(1,32,16),n=new ai({side:ti,depthWrite:!1,fog:!1,uniforms:{top:{value:new Gt(r)},hor:{value:new Gt(t)},sun:{value:e.clone().normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sun; varying vec3 vDir;
      void main(){ float h = max(vDir.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55));
        if (vDir.y < 0.0) c = hor * 0.92;
        float s = max(dot(normalize(vDir), sun), 0.0);
        c += vec3(1.0,0.92,0.75) * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.18);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new $t(i,n);return s.scale.setScalar(1e3),s.renderOrder=-1,s.frustumCulled=!1,s.onBeforeRender=(o,a,l)=>s.position.copy(l.position),s}function Vo(r,t,e=2.4,i=null){let n=new Po(13624575,5918784,1.1);r.add(n);let s=new Lo(16773596,e);if(s.position.copy(t).multiplyScalar(400),r.add(s),r.add(s.target),i){s.castShadow=!0,s.shadow.mapSize.set(i.size,i.size);let o=s.shadow.camera;o.left=-i.range,o.right=i.range,o.top=i.range,o.bottom=-i.range,o.near=10,o.far=900,s.shadow.bias=-5e-4,s.shadow.normalBias=.04}return{hemi:n,sun:s}}function Go(r,t,e,i=[.8,1.6]){let n=new hi(.18,.28,2.2,5);n.translate(0,1.1,0);let s=new Qi(1.6,4.6,6);s.translate(0,4.2,0);let o=new Qi(1.25,3.2,6);o.translate(0,5.9,0);let a=new ci(n,new pe({color:5914672}),r),l=new ci(px([s,o]),new pe({color:16777215}),r),c=new le,h=new Pe,u=new I,d=new I,f=new Gt,m=0,x=[];for(let p=0;m<r&&p<r*20;p++){let M=t(e);if(!M)continue;let v=i[0]+e()*(i[1]-i[0]);d.set(M.x,M.y-.2,M.z),h.setFromAxisAngle(new I(0,1,0),e()*6.28),u.set(v,v*(.85+e()*.4),v),c.compose(d,h,u),a.setMatrixAt(m,c),l.setMatrixAt(m,c),f.setHSL(.27+e()*.08,.45+e()*.2,.2+e()*.1),l.setColorAt(m,f),x.push({x:M.x,z:M.z,r:.45*v}),m++}a.count=m,l.count=m,a.castShadow=l.castShadow=!0;let g=new Me;return g.add(a,l),{group:g,spots:x}}function px(r){let t=r.map(a=>a.index?a.toNonIndexed():a),e=0;for(let a of t)e+=a.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),s=0;for(let a of t)a.attributes.normal||a.computeVertexNormals(),i.set(a.attributes.position.array,s*3),n.set(a.attributes.normal.array,s*3),s+=a.attributes.position.count;let o=new Ee;return o.setAttribute("position",new ge(i,3)),o.setAttribute("normal",new ge(n,3)),o}function Sn(r){let t=r.map(({geo:l,color:c})=>({g:l.index?l.toNonIndexed():l,c:new Gt(c)})),e=0;for(let l of t)e+=l.g.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e*3),o=0;for(let{g:l,c}of t){l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position.count;i.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3);for(let u=0;u<h;u++)s[(o+u)*3]=c.r,s[(o+u)*3+1]=c.g,s[(o+u)*3+2]=c.b;o+=h}let a=new Ee;return a.setAttribute("position",new ge(i,3)),a.setAttribute("normal",new ge(n,3)),a.setAttribute("color",new ge(s,3)),a}var De=(r,t)=>new _t(r,t);function vu(r){r.scale(-1,1,1);for(let t in r.attributes){let e=r.attributes[t],i=e.itemSize,n=e.array;for(let s=0;s<e.count;s+=3)for(let o=0;o<i;o++){let a=(s+1)*i+o,l=(s+2)*i+o,c=n[a];n[a]=n[l],n[l]=c}}}function Mu(r="player"){let t={player:{body:9214118,dark:6121587,accent:4148055,tail:3029574},enemy:{body:10127986,dark:7036235,accent:5917242,tail:9054754}}[r],e=new Me,i=[],n=[De(0,-7.6),De(.5,-7.6),De(.62,-7),De(.78,-5.5),De(.86,-2),De(.9,1.5),De(.84,3.4),De(.66,5),De(.42,6.3),De(.18,7.3),De(.02,7.9)],s=new lr(n,14);s.rotateX(-Math.PI/2),s.scale(1,.92,1),i.push({geo:s,color:t.body});let o=new Le(.7,.45,6.5);o.translate(0,.62,.6),i.push({geo:o,color:t.body});let a=new On([De(0,2.6),De(0,-2.6),De(4.9,-.7),De(4.9,.55)]);for(let y of[1,-1]){let T=new Ts(a,{depth:.16,bevelEnabled:!1});T.rotateX(Math.PI/2),T.translate(.55,.05,.9),y<0&&vu(T),i.push({geo:T,color:t.body});let S=new Le(.12,.12,2);S.translate(y*5.5,0,1.3),i.push({geo:S,color:t.dark});let C=new Ts(new On([De(0,1.3),De(0,-.9),De(2.4,.2),De(2.4,.9)]),{depth:.1,bevelEnabled:!1});C.rotateX(Math.PI/2),C.translate(.6,-.05,6.3),y<0&&vu(C),i.push({geo:C,color:t.dark});let A=new Le(.55,.7,3.6);A.translate(y*.75,-.35,-1.2),i.push({geo:A,color:t.dark})}let l=new Ts(new On([De(0,0),De(3.3,0),De(3.3+1,3.1),De(3.3+1-1.2,3.1)]),{depth:.14,bevelEnabled:!1});l.rotateY(-Math.PI/2),l.translate(.07,.7,4),i.push({geo:l,color:t.tail});let c=new hi(.58,.5,.9,12,1,!0);c.rotateX(Math.PI/2),c.translate(0,0,7.9),i.push({geo:c,color:2763306});let h=new $t(Sn(i),new Hn({vertexColors:!0,roughness:.55,metalness:.35,side:Ye}));h.castShadow=!0,e.add(h);let u=new $t(new ni(1,14,10),new Hn({color:1780282,roughness:.08,metalness:.9}));u.scale.set(.5,.48,1.85),u.position.set(0,.62,-4),e.add(u);let d=new hi(.09,.09,2.8,8);d.rotateX(Math.PI/2);let f=new Hn({color:15263970,roughness:.5});e.userData.missiles=[];for(let y of[5.5,-5.5,3.3,-3.3,2,-2]){let T=new $t(d,f);T.position.set(y,y===5.5||y===-5.5?0:-.35,1),e.add(T),e.userData.missiles.push(T)}let m=new Qi(.48,4,12,1,!0);m.rotateX(Math.PI/2),m.translate(0,0,9.9);let x=new $t(m,new ii({color:16751421,transparent:!0,opacity:.85,blending:_n,depthWrite:!1})),g=new $t(m,new ii({color:10470655,transparent:!0,opacity:.9,blending:_n,depthWrite:!1}));g.scale.set(.55,.55,.6),e.add(x,g),e.userData.flame=x,e.userData.core=g;let p=new ni(.12,6,4),M=new $t(p,new ii({color:16724016}));M.position.set(-5.5,0,.4);let v=new $t(p,new ii({color:3211104}));return v.position.set(5.5,0,.4),e.add(M,v),e}function bu(r,t,e,i){let n=r.userData.flame,s=r.userData.core,o=.9+Math.sin(i*60)*.06+Math.random()*.05,a=e?1.25*o:.15+t*.35;n.scale.set(e?1:.7,e?1:.7,a),n.visible=t>.05,n.material.opacity=e?.85:.35,s.scale.set(.55,.55,a*.6),n.position.z=7.9*(1-a),s.position.z=7.9*(1-a*.6)}function wu(){let r=new Me,t=new $t(new hi(.1,.1,2.9,8),new Hn({color:15658730,roughness:.4}));t.rotation.x=Math.PI/2,r.add(t);let e=new Le(.6,.02,.3);for(let i=0;i<2;i++){let n=new $t(e,t.material);n.position.z=1.2,n.rotation.z=i*Math.PI/2,r.add(n)}return r}var mx=new I(0,1,0);function Fi(r,t,e,i=6){let n=new I().subVectors(t,r),s=n.length(),o=new Eo(e,Math.max(.01,s-e*2*.3),3,i),a=new Pe().setFromUnitVectors(mx,n.clone().normalize());return o.applyMatrix4(new le().compose(r.clone().add(t).multiplyScalar(.5),a,new I(1,1,1))),o}var de=(r,t,e,i,n,s,o=0)=>{let a=new Le(r,t,e);return o&&a.rotateX(o),a.translate(i,n,s),a},$e=(r,t,e)=>new I(r,t,e),_u={};function Wo(r){let t=_u[r]||(_u[r]=gx(r)),e=new Map,i=a=>{let l=a.isMesh?new $t(a.geometry,a.material):a.type==="Group"?new Me:new Fe;l.position.copy(a.position),l.rotation.copy(a.rotation),l.castShadow=a.castShadow,e.set(a,l);for(let c of a.children)l.add(i(c));return l},n=i(t),s=t.userData.parts,o=a=>e.get(a);return n.userData.muzzle=o(t.userData.muzzle),n.userData.parts={hips:o(s.hips),torso:o(s.torso),head:o(s.head),aim:o(s.aim),legs:s.legs.map(a=>({leg:o(a.leg),shin:o(a.shin)}))},n.userData.fall=Math.random()<.5?"back":Math.random()<.5?"left":"right",n}function gx(r){let t=r==="blue"?{uni:5595199,uni2:4739642,vest:3884081,gear:3094056,helm:5002816,band:3108824}:{uni:10126946,uni2:8811599,vest:7167298,gear:5654835,helm:8022089,band:12595242},e=12094314,i=2827808,n=2500652,s=2959910,o=new pe({vertexColors:!0}),a=(C,A)=>{let b=new $t(Sn(C),o);return b.castShadow=!0,A.add(b),b},l=new Me,c=new Me;c.position.y=.95,l.add(c),a([{geo:de(.34,.2,.22,0,0,0),color:t.uni2},{geo:de(.36,.05,.24,0,.08,0),color:t.gear}],c);let h=new Me;c.add(h),a([{geo:Fi($e(0,.12,0),$e(0,.46,0),.17,8),color:t.uni},{geo:de(.4,.34,.27,0,.32,0),color:t.vest},{geo:de(.1,.12,.06,-.12,.25,-.15),color:t.gear},{geo:de(.1,.12,.06,0,.25,-.15),color:t.gear},{geo:de(.1,.12,.06,.12,.25,-.15),color:t.gear},{geo:de(.3,.34,.14,0,.32,.19),color:t.gear},{geo:de(.12,.05,.12,.2,.47,0),color:t.band}],h);let u=new Me;u.position.y=.6,h.add(u);let d=new ni(.15,10,7,0,Math.PI*2,0,Math.PI*.55);d.scale(1,.9,1.08),d.translate(0,.07,.01);let f=new ni(.11,8,6);f.scale(.92,1.12,1),f.translate(0,.02,-.01),a([{geo:Fi($e(0,-.12,0),$e(0,-.02,0),.06),color:e},{geo:f,color:e},{geo:d,color:t.helm},{geo:de(.24,.025,.26,0,.07,.01),color:t.helm},{geo:de(.16,.035,.02,0,.11,-.15),color:1776928}],u);let m=new Me;m.position.set(0,.47,0),h.add(m);let x=$e(.19,0,.02),g=$e(.22,-.2,-.08),p=$e(.09,-.09,-.24),M=$e(-.19,0,.02),v=$e(-.17,-.17,-.28),y=$e(.05,-.06,-.5);a([{geo:Fi(x,g,.055),color:t.uni},{geo:Fi(g,p,.05),color:t.uni},{geo:Fi(M,v,.055),color:t.uni},{geo:Fi(v,y,.05),color:t.uni},{geo:new ni(.045,6,4).translate(p.x,p.y,p.z),color:s},{geo:new ni(.045,6,4).translate(y.x,y.y,y.z),color:s}],m);let T=new Me;T.position.set(.09,-.05,0),m.add(T),a([{geo:de(.05,.08,.36,0,0,-.32),color:n},{geo:de(.045,.055,.26,0,.005,-.6),color:3816758},{geo:de(.02,.02,.2,0,.01,-.82),color:n},{geo:de(.035,.12,.06,0,-.1,-.36,.25),color:n},{geo:de(.03,.09,.04,0,-.07,-.2,-.3),color:n},{geo:de(.04,.08,.2,0,-.02,-.06),color:3816758},{geo:de(.035,.04,.08,0,.065,-.34),color:1381653}],T),l.userData.muzzle=new Fe,l.userData.muzzle.position.set(0,.01,-.93),T.add(l.userData.muzzle);let S=[];for(let C of[1,-1]){let A=new Me;A.position.set(C*.1,-.02,0),c.add(A),a([{geo:Fi($e(0,0,0),$e(0,-.44,0),.085),color:t.uni2},{geo:de(.1,.12,.05,C*.07,-.22,0,0),color:t.gear}],A);let b=new Me;b.position.y=-.44,A.add(b),a([{geo:Fi($e(0,0,0),$e(0,-.4,0),.07),color:t.uni2},{geo:de(.11,.1,.06,0,-.02,-.07),color:t.gear},{geo:de(.12,.1,.27,0,-.45,-.04),color:i}],b),S.push({leg:A,shin:b})}return l.userData.parts={hips:c,torso:h,head:u,aim:m,legs:S},l.userData.fall=Math.random()<.5?"back":Math.random()<.5?"left":"right",l}function Ps(r,t,e,i,n,s=0,o=1,a=0){let l=r.userData.parts,c=Math.sin(t)*(.45+e*.35)*Math.min(1,e*1.5);if(l.legs[0].leg.rotation.x=c-i*1.15,l.legs[1].leg.rotation.x=-c-i*.35,l.legs[0].shin.rotation.x=Math.max(0,-Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+i*1.55,l.legs[1].shin.rotation.x=Math.max(0,Math.sin(t+1.2)*.9*Math.min(1,e*1.5))+i*1.25,l.hips.position.y=.95-i*.36+Math.abs(Math.cos(t))*.035*e,l.hips.rotation.y=Math.sin(t)*.08*e,l.torso.rotation.x=-i*.28-e*.12,l.torso.rotation.y=-Math.sin(t)*.1*e,l.aim.rotation.x=n*o+(1-o)*-.55+i*.28+e*.12,l.head.rotation.x=n*.5+i*.2,s>0){let h=Math.min(1,s),u=h*h*(3-2*h),d=r.userData.fall;r.rotation.x=d==="back"?-u*1.5:-u*.2,r.rotation.z=d==="left"?u*1.45:d==="right"?-u*1.45:0,l.hips.position.y=.95-u*.8,l.aim.rotation.x=-u*.9,l.legs[0].shin.rotation.x=u*.6}else if(r.rotation.x=0,r.rotation.z=0,a>.01){let h=a;r.rotation.order="YXZ",r.rotation.x=-h*1.5,l.aim.rotation.x+=h*(1.28-l.aim.rotation.x+n),l.head.rotation.x+=h*1.05,l.torso.rotation.x+=h*.22,l.hips.position.y-=h*.05;let u=Math.sin(t*1.6)*.35*Math.min(1,e*6)*h;l.legs[0].leg.rotation.x=u*.4,l.legs[1].leg.rotation.x=-u*.4,l.legs[0].leg.rotation.z=h*.22,l.legs[1].leg.rotation.z=-h*.22}else l.legs[0].leg.rotation.z=l.legs[1].leg.rotation.z=0}function Su(){let r=new Me,t=new pe({vertexColors:!0,emissive:2763824}),e=(x,g=r)=>{let p=new $t(Sn(x),t);return g.add(p),p},i=5790818,n=6975070,s=3422012;e([{geo:de(.05,.07,.3,0,0,-.02),color:i},{geo:de(.046,.05,.2,0,-.05,.02),color:i},{geo:de(.028,.012,.42,0,.041,-.08),color:s},{geo:de(.056,.06,.3,0,.002,-.31),color:n},{geo:de(.06,.012,.28,0,-.03,-.31),color:s},{geo:de(.022,.022,.2,0,.004,-.55),color:s},{geo:de(.032,.032,.06,0,.004,-.66),color:s},{geo:de(.032,.085,.045,0,-.1,.07,-.35),color:s},{geo:de(.034,.025,.07,0,-.07,-0),color:s},{geo:de(.03,.05,.16,0,-.01,.21),color:n},{geo:de(.042,.09,.08,0,-.02,.3),color:n},{geo:de(.012,.02,.05,.03,.02,.06),color:s}]);let o=new Me;o.position.set(0,-.06,-.09),r.add(o),e([{geo:de(.03,.1,.06,0,-.04,0,.12),color:s},{geo:de(.031,.04,.062,0,-.1,.012,.25),color:s}],o);let a=new Me;a.position.set(0,.075,-.04),r.add(a);let l=new hi(.024,.024,.05,16,1,!0);l.rotateX(Math.PI/2);let c=new $t(l,new pe({color:1842464,side:Ye}));a.add(c);let h=new $t(new Le(.03,.022,.05),new pe({color:1842464}));h.position.y=-.028,a.add(h);let u=new $t(new cr(.022,16),new ii({color:8368383,transparent:!0,opacity:.08,depthWrite:!1}));u.position.z=-.02,a.add(u);let d=new $t(new cr(.0016,10),new ii({color:16722464,depthTest:!1}));d.position.z=-.024,d.renderOrder=5,a.add(d);let f=3814702,m=5595199;return e([{geo:Fi($e(.09,-.16,.36),$e(.02,-.11,.1),.04),color:m},{geo:new ni(.036,8,6).scale(1,.9,1.3).translate(.005,-.095,.07),color:f},{geo:Fi($e(-.13,-.2,.05),$e(-.02,-.05,-.3),.042),color:m},{geo:new ni(.038,8,6).scale(1.1,.9,1.4).translate(-.012,-.04,-.33),color:f}]),r.userData.muzzle=new Fe,r.userData.muzzle.position.set(0,.004,-.7),r.add(r.userData.muzzle),r.userData.mag=o,r.userData.sight=a,r.userData.sightY=.075,r}function mr(r,t,e,i,n){let s=[],o=new Le(r,e,t);o.translate(0,e/2,0),s.push({geo:o,color:i});let a=new Le(r+.4,.25,t+.4);a.translate(0,e+.12,0),s.push({geo:a,color:n});let l=(f,m,x,g)=>{let p=new Le(x,.5,g);p.translate(f,e+.5,m),s.push({geo:p,color:i})};l(0,t/2,r,.2),l(0,-t/2,r,.2),l(r/2,0,.2,t),l(-r/2,0,.2,t);let c=2764339,h=Math.max(1,Math.round(e/3));for(let f=0;f<h;f++){let m=1.6+f*3;for(let x=-r/2+1.5;x<r/2-1;x+=2.6)for(let g of[1,-1]){let p=new Le(1,1.1,.06);p.translate(x,m,g*(t/2+.01)),s.push({geo:p,color:c})}for(let x=-t/2+1.5;x<t/2-1;x+=2.6)for(let g of[1,-1]){let p=new Le(.06,1.1,1);p.translate(g*(r/2+.01),m,x),s.push({geo:p,color:c})}}let u=new Le(1.2,2.1,.08);u.translate(0,1.05,t/2+.02),s.push({geo:u,color:3877406});let d=new $t(Sn(s),new pe({vertexColors:!0}));return d.castShadow=d.receiveShadow=!0,d}var Ke=(r,t,e)=>r<t?t:r>e?e:r,Kt=(r,t)=>r+Math.random()*(t-r),Ac=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,jt=(r=0,t=0,e=0)=>new I(r,t,e),en=jt(),qo=jt(),tn=jt(),ce=r=>r&&!r.dead&&!r.downed;function Xo(r,t,e){let i=t-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return r+Ke(i,-e,e)}var Ht=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),Au=r=>!r.taken||!ce(r.taken),Rc=r=>{let t=r.pos.clone();return t.up=r.mode.world.upper(r.pos),t},gr=r=>r.order&&r.order.type==="revive",En=4,Yo=class{constructor(t){this.M=t;let e=t.world,i=this.n=Math.floor(e.size/En),n=this.cost=new Float32Array(i*i).fill(2.6);this.half=e.half,this.rep=new Int32Array(i*i).fill(-2),this.grid=new Map,this.g=new Float32Array(i*i),this.from=new Int32Array(i*i),this.seen=new Uint32Array(i*i),this.run=0,this.see=new Uint8Array(i*i),this.seeRun=new Uint32Array(i*i),this.budget=0;for(let o of t.coverPts){let a=Math.floor(o.p.x/8)+","+Math.floor(o.p.z/8);(this.grid.get(a)||this.grid.set(a,[]).get(a)).push(o);let l=Math.floor((o.p.x+this.half)/En),c=Math.floor((o.p.z+this.half)/En);for(let h=-2;h<=2;h++)for(let u=-2;u<=2;u++){let d=l+u,f=c+h;if(d<0||f<0||d>=i||f>=i)continue;let m=1+.42*Math.max(Math.abs(u),Math.abs(h));m<n[f*i+d]&&(n[f*i+d]=m)}}let s=t.map.veg;if(s)for(let o=0;o<i;o++)for(let a=0;a<i;a++)s.g[Math.min(s.n-1,Math.floor(o*En/s.c))*s.n+Math.min(s.n-1,Math.floor(a*En/s.c))]&&(n[o*i+a]=Math.min(n[o*i+a],1.1))}idx(t){let e=this.n,i=n=>Ke(Math.floor((n+this.half)/En),0,e-1);return i(t.z)*e+i(t.x)}spot(t){if(this.rep[t]!==-2)return this.rep[t];let e=this.M.world,i=this.n,n=(t%i+.5)*En-this.half,s=((t/i|0)+.5)*En-this.half,o=-1,a=1e9;for(let l=-2;l<2;l++)for(let c=-2;c<2;c++){let h=e.cellAt(n+c+.5,s+l+.5),u=c*c+l*l;!e.nav[h]&&u<a&&(a=u,o=h)}return this.rep[t]=o}at(t){let e=this.M.world;return jt(t%e.N+.5-e.half,0,(t/e.N|0)+.5-e.half)}coversNear(t,e){let i=[],n=Math.floor((t.x-e)/8),s=Math.floor((t.x+e)/8),o=Math.floor((t.z-e)/8),a=Math.floor((t.z+e)/8);for(let l=o;l<=a;l++)for(let c=n;c<=s;c++)for(let h of this.grid.get(c+","+l)||[])Ht(h.p,t)<e&&i.push(h);return i}route(t,e,i=[]){let n=this.n,s=this.M.world,o=++this.run,{g:a,from:l,seen:c,cost:h}=this,u=this.idx(t),d=this.idx(e),f=d%n,m=d/n|0,x=[],g=jt(),p=_=>Math.hypot(_%n-f,(_/n|0)-m)*1.25,M=(_,R)=>{let U=x.length;for(x.push([R,_]);U;){let k=U-1>>1;if(x[k][0]<=R)break;x[U]=x[k],U=k}x[U]=[R,_]},v=()=>{let _=x[0],R=x.pop(),U=x.length;if(U){let k=0;for(;;){let B=2*k+1;if(B>=U||(B+1<U&&x[B+1][0]<x[B][0]&&B++,x[B][0]>=R[0]))break;x[k]=x[B],k=B}x[k]=R}return _[1]},y=_=>{if(!i.length)return 0;if(this.seeRun[_]===o)return this.see[_];this.seeRun[_]=o;let R=this.spot(_),U=0;if(R>=0){let k=this.at(R);g.set(k.x,s.height(k.x,k.z)+1.1,k.z);for(let B of i)if(this.M.los(B,g)){U=1;break}}return this.see[_]=U};a[u]=0,l[u]=-1,c[u]=o,M(u,p(u));let T=u,S=p(u),C=0;for(;x.length&&C++<1500;){let _=v();if(_===d){T=_;break}let R=p(_);R<S&&(S=R,T=_);let U=_%n,k=_/n|0,B=this.spot(_),Q=B>=0?this.at(B):t;for(let $=-1;$<=1;$++)for(let tt=-1;tt<=1;tt++){if(!tt&&!$)continue;let j=U+tt,Mt=k+$;if(j<1||Mt<1||j>=n-1||Mt>=n-1)continue;let bt=Mt*n+j,Ut=this.spot(bt);if(Ut<0)continue;let Zt=a[_]+(tt&&$?1.414:1)*(h[bt]+y(bt)*3);if(c[bt]===o&&a[bt]<=Zt+.01)continue;let ie=this.at(Ut);s.clear(Q.x,Q.z,ie.x,ie.z)&&(c[bt]=o,a[bt]=Zt,l[bt]=_,M(bt,Zt+p(bt)))}}let A=[];for(let _=T;_>=0;_=l[_]){let R=this.spot(_);R>=0&&A.push(this.at(R))}A.reverse(),T===d&&A.push(jt(e.x,0,e.z)),A.length||A.push(jt(t.x,0,t.z)),A.length<2&&A.push(jt(e.x,0,e.z));let b=0;A[0].d=0;for(let _=1;_<A.length;_++)b+=Ht(A[_],A[_-1]),A[_].d=b;return A.len=b,A}peek(t,e){let i=this.M.world,n=t.p.y;if(this.M.los(en.set(t.p.x,n+1.5,t.p.z),e))return{up:!0};let s=e.x-t.p.x,o=e.z-t.p.z,a=Math.hypot(s,o)||1,l=Math.random()<.5?1:-1;for(let c of[l,-l])for(let h of[.9,1.5,2.1]){let u=t.p.x-o/a*c*h,d=t.p.z+s/a*c*h;if(i.nav[i.cellAt(u,d)]||!i.clear(t.p.x,t.p.z,u,d))break;if(this.M.los(en.set(u,n+1.35,d),e))return{x:u,z:d}}return null}pick(t,e,i,n,s=1e9,o=9){let a=[],l=this.M,c=t.squad,h=c&&!c.auto&&c.order==="follow"?{h:l.world.houseAt(l.player.pos)}:null;for(let m of this.coversNear(e,i)){if(!Au(m)&&m.taken!==t)continue;let x=0;for(let g of n)Ht(m.p,g.eye)<o&&(x=1e3);m.p.up&&h&&m.p.up!==h.h||x||n[0]&&Ht(m.p,n[0].eye)>s||a.push([t.gap(m.p)+Ht(m.p,e)*.5,m])}a.sort((m,x)=>m[0]-x[0]);let u=null,d=1e9,f=0;for(let[m,x]of a.slice(0,14)){let g=m,p=null;tn.set(x.p.x,x.p.y+.8,x.p.z);let M=!1;for(let v=0;v<n.length;v++)if(l.los(n[v].eye,tn)){if(!v){M=!0;break}g+=9}if(!M&&(n[0]&&(p=this.peek(x,n[0].eye),p||(g+=22)),g<d&&(d=g,u={c:x,pk:p}),p&&++f>=3))break}return u}},xr=class{constructor(t,e,i,n=e===1){this.mode=t,this.team=e,this.name=i,this.auto=n,this.members=[],this.contacts=new Map,this.order=n?"assault":"follow",this.anchor=jt(),this.thinkT=Math.random()*.5,this.threat=null,this.replanT=0,this.support=n&&Math.random()<.25,this.obj=null,this.objT=0,this.path=null,this.prog=0,this.turn="A",this.turnT=0,this.manT=Kt(2,4),this.backT=0,this.alarm=0,this.start=0,this.house=null,this.garT=0,this.breach=null,this.mor=1,this.nAlive=0,this.rout=0,this.routed=!1,this.hunt=!1,this.huntT=0,this.smokeT=Kt(5,15),this.smokes=2,this.helpT=Kt(6,12),this.helper=null,this.fixT=0}add(t){t.squad=this,t.ft=this.members.length%2===0?"A":"B",this.members.push(t),this.start=Math.max(this.start,this.members.length)}alive(){return this.members.filter(ce)}centroid(t){let e=this.alive();if(t.set(0,0,0),!e.length)return t;for(let i of e)t.add(i.pos);return t.divideScalar(e.length)}report(t,e){let i=this.mode.time,n=this.contacts.get(t);n||(n={unit:t,pos:t.pos.clone(),t:i,first:i,eye:jt()},this.contacts.set(t,n),this.auto||this.mode.callContact(e,t)),n.pos.copy(t.pos),t.eye(n.eye||(n.eye=jt())),n.t=n.los=i,this.alarm=i}give(t,e,i=!1){t.cover&&t.cover!==e.c&&(t.cover.taken=null),t.cover=e.c,e.c.taken=t,t.order={type:"cover",point:e.c.p,cover:e.c,pk:e.pk,dash:i},t.hide=Kt(.2,.9),t.show=0}think(t){let e=this.mode,i=e.tac,n=e.time,s=this.alive();for(let[d,f]of this.contacts)f.eye||(f.eye=jt(f.pos.x,f.pos.y+1.4,f.pos.z)),(!ce(d)||n-f.t>35)&&this.contacts.delete(d);if(!s.length)return;let o=this.centroid(jt()),a=[...this.contacts.values()].map(d=>[Ht(d.pos,o)+(n-d.t)*5,d]).sort((d,f)=>d[0]-f[0]).map(d=>d[1]);this.threat=a[0]||null,this.smokeT-=t,this.medics(s),this.morale(t,s,a),this.breach&&this.clearHouse(t,a);let l=s.filter(d=>!gr(d)&&!(this.breach&&this.breach.team.includes(d)));if(!l.length)return;if(this.rout>0){this.runAway(t,l,a,o);return}let c=e.cq&&this.auto&&this.obj&&Ht(o,this.obj)>45?110:1e9,h=l.reduce((d,f)=>d+f.supp,0)/l.length>.3,u=a.filter(d=>(h||Ht(d.pos,o)<c)&&n-(d.los||-99)<13||n-d.t<13&&(h||Ht(d.pos,o)<55));u.length?this.fight(t,l,u.slice(0,3),o):this.travel(t,l,o)}morale(t,e,i){let n=this.mode,s=e.length;s<this.nAlive&&(this.mor-=.85*(this.nAlive-s)/Math.max(3,this.start)),this.nAlive=s;let o=e.reduce((a,l)=>a+l.supp,0)/s;this.mor=Ke(this.mor+t*(n.time-this.alarm>12?.015:.003)-(o>.4?t*.02:0),0,1),this.auto&&!this.routed&&!this.rout&&this.mor<.45&&i.length&&n.foesOf(this.team===0?1:0).length>4&&(this.rout=Kt(22,32),this.routed=!0,this.house=this.breach=this.path=null,this.away=null,this.fixT=0,this.team===1&&n.friends.alive()[0]&&Ht(e[0].pos,n.player.pos)<150&&n.callout(n.friends.alive()[0],"They're pulling back!"))}runAway(t,e,i,n){let s=this.mode,o=s.tac;if(this.rout-=t,!this.away){let a=i[0]?i[0].pos:s.c,l=Ht(n,a)||1;this.away=s.world.place(jt(n.x+(n.x-a.x)/l*50,0,n.z+(n.z-a.z)/l*50));for(let c of e){let h=o.pick(c,this.away,22,i.slice(0,2));h?this.give(c,h,!0):c.order={type:"march",point:this.ring(this.away,e.indexOf(c),5),hurry:!0}}}for(let a of e)if(!a.order){let l=o.pick(a,this.away,22,this.guess(40));l?this.give(a,l,!0):a.order={type:"kneel",point:this.ring(this.away,e.indexOf(a),5)}}this.rout<=0&&(this.rout=0,this.mor=Math.max(this.mor,.65),this.obj=null,this.objT=0)}screen(t,e,i,n){let s=this.mode;if(this.smokeT>0||this.smokes<=0||s.smokes.length+s.nades.filter(h=>h.smoke).length>=4)return!1;let o=Ht(e,i)||1,a=jt(e.x+(i.x-e.x)/o*n,0,e.z+(i.z-e.z)/o*n);if(s.world.houseAt(a,1))return!1;let l=null,c=30;for(let h of t){let u=Ht(h.pos,a);u<c&&u>4&&!s.world.houseAt(h.pos)&&h.supp<.8&&(c=u,l=h)}return l?(s.throwSmoke(l,a),this.smokes--,this.smokeT=Kt(28,40),this.team===0&&s.callout(l,"Popping smoke!"),!0):!1}hear(t,e){let i=this.mode.time,n=this.contacts.get(t);if(n&&i-n.t<2)return;let s=e*.18,o=jt(t.pos.x+Kt(-s,s),t.pos.y,t.pos.z+Kt(-s,s));n?(n.pos.copy(o),n.eye.set(o.x,o.y+1.4,o.z),n.t=i):this.contacts.set(t,{unit:t,pos:o,t:i,first:i,eye:jt(o.x,o.y+1.4,o.z)}),this.alarm=Math.max(this.alarm,i-10)}askHelp(t,e,i){let n=this.mode,s=null,o=170;for(let u of n.squads){if(u===this||u.team!==this.team||!u.auto||u.rout>0||u.breach||u.flankT>n.time||u.alive().length<2||n.time-(u.lastFight||-99)<8)continue;let d=Ht(u.centroid(qo),t.pos);d<o&&(o=d,s=u)}if(!s)return;let a=s.centroid(jt()),l=(t.pos.x-e.x)/i,c=(t.pos.z-e.z)/i,h=(a.x-t.pos.x)*-c+(a.z-t.pos.z)*l>0?1:-1;s.obj=n.world.place(jt(t.pos.x-c*h*45+l*6,0,t.pos.z+l*h*45+c*6)),s.path=null,s.held=!1,s.house=null,s.objT=60,s.flankT=n.time+60,s.strike=t.pos.clone(),this.helper=s,this.fixT=n.time+32,this.team===0&&n.friends.alive()[0]&&n.callout(n.friends.alive()[0],`${s.name} is going round their ${h>0?"left":"right"}!`)}medics(t){let e=this.mode,i=this.members.filter(n=>n.downed&&!n.dead);!this.auto&&e.player.downed&&!e.player.dead&&i.push(e.player);for(let n of i){if(n.medic&&ce(n.medic)&&gr(n.medic))continue;let s=null,o=70;for(let a of t){if(gr(a))continue;let l=a.gap(n.pos)+a.supp*25;l<o&&(o=l,s=a)}s&&(this.threat&&!e.world.houseAt(n.pos)&&e.los(this.threat.eye,tn.set(n.pos.x,n.pos.y+.7,n.pos.z))&&this.screen(t,n.pos,this.threat.eye,Math.min(6,Ht(n.pos,this.threat.eye)*.4)),n.medic=s,s.order={type:"revive",target:n},this.team===0&&e.callout(s,n===e.player?"Hang on, I'm coming to you!":`Man down! I've got ${n.name}.`))}}window(t,e,i){let n=this.mode,s=i[0].eye,o=s.x-e.mid.x,a=s.z-e.mid.z,l=Math.hypot(o,a)||1,c=null,h=1e9,u=this.alive().filter(f=>f.cover&&f.cover.p.up===e).length,d=this.alive().filter(f=>f.cover&&f.cover.house===e&&!f.cover.p.up).length;for(let f of e.win){if(!Au(f)&&f.taken!==t)continue;let m=(f.nx*o+f.nz*a)/l,x=-9*m+t.gap(f.p)*.25+(f===t.cover?-3:0)+(f.p.up?u-d-1:d-u)*2,g=null;x>=h||(m>0&&(n.los(en.set(f.p.x,f.p.y+1.5,f.p.z),s)?g={up:!0}:x+=5),x<h&&(h=x,c={c:f,pk:g}))}return c}garrison(t,e){let i=this.house;for(let n of t){let s=n.order,o=s&&s.type==="cover"&&s.cover;if(n.chk=(n.chk||0)-.5,o&&o.house===i&&(s.pk||n.chk>0)){n.chk<=0&&(n.chk=Kt(2,3.5),this.mode.los(en.set(o.p.x,o.p.y+1.5,o.p.z),e[0].eye)||(s.pk=null));continue}n.chk=Kt(3,5);let a=this.window(n,i,e);if(a){if(a.c===n.cover&&o){s.pk=a.pk;continue}this.give(n,a,this.mode.time-this.alarm<20)}else(!s||s.type!=="kneel")&&(n.order={type:"kneel",point:this.mode.world.place(jt(i.mid.x,0,i.mid.z))})}}startBreach(t,e,i){let n=this.mode,s=e.slice().sort((h,u)=>Ht(h.pos,t.mid)-Ht(u.pos,t.mid)),o=s.slice(0,e.length>4?3:2),a=null,l=1e9;for(let h of t.doors){let u=Ht(o[0].pos,h.at);tn.set(h.side[0].x,t.y+1,h.side[0].z);for(let d of i)n.los(d.eye,tn)&&(u+=12);u<l&&(l=u,a=h)}this.breach={H:t,door:a,team:o,ph:0,t:0,fl:0};let c=o.map((h,u)=>({type:"stack",point:jt(a.side[u].x,0,a.side[u].z),dash:!0}));o.forEach((h,u)=>{h.cover&&(h.cover.taken=null,h.cover=null),h.order=c[u]}),this.team===0&&n.callout(o[0],"They're in that house. Stack up on the door!")}clearHouse(t,e){let i=this.breach,n=this.mode,s=i.H;i.t+=t,i.team=i.team.filter(d=>ce(d)&&d.squad===this&&!gr(d));let o=i.team,a=()=>{for(let d of o)d.order=null;this.breach=null,this.manT=Kt(2,4)};if(!o.length){a();return}let l=n.units.concat([n.player]).some(d=>ce(d)&&d.team===this.team&&n.world.houseAt(d.pos)===s),c=d=>{i.ph=d,i.t=0},h=(d,f,m)=>{let g=jt(d.x,s.y+1.35,d.z),p=jt((f.x-d.x)/.75,(m?3.4:-.6)/.75+9.8*.75/2,(f.z-d.z)/.75);n.throwNade(g,p,o[0],p,m?1.7:2),this.team===0&&n.callout(o[0],"Frag in!")},u=d=>o.forEach((f,m)=>{let x=s.rooms[d];f.sw=m,f.swN=0,f.order={type:"clear",point:x[m%x.length]},f.chk=5});if(i.ph===0){let d=o.filter(f=>f.gap(f.order.point)<1).length;d===o.length||d&&i.t>7?(l||h(i.door.at,s.mid),c(l?2:1),l&&u(0)):i.t>13&&a()}else if(i.ph===1)i.t>2.4&&(c(2),u(0),this.team===0&&n.callout(o[o.length-1],"Go, go, go!"));else if(i.ph===2){let d=!0,f=s.rooms[i.fl],m=Math.min(3,Math.ceil(f.length/o.length)+1);for(let x of o)(!x.order||x.order.type!=="clear")&&(x.order={type:"clear",point:f[(x.sw+x.swN)%f.length]}),x.chk-=t,!(x.seen>0&&x.target&&ce(x.target)&&n.world.houseAt(x.target.pos)===s)&&(x.gap(x.order.point)<1||x.chk<=0)&&x.swN<m&&(x.swN++,x.chk=5,x.swN<m&&(x.order={type:"clear",point:f[(x.sw+x.swN)%f.length]})),x.swN<m&&(d=!1);if(d||i.t>22)if(i.fl===0&&s.fl>1)i.fl=1,c(3),o.forEach((x,g)=>{x.order={type:"stack",point:jt(s.foot[0].x,0,s.foot[0].z)}});else{for(let[x,g]of this.contacts)n.world.houseAt(g.pos)===s&&n.time-g.t>3&&this.contacts.delete(x);this.house=s,this.garT=Kt(25,50),this.team===0&&n.callout(o[0],[...this.contacts.values()].some(x=>n.world.houseAt(x.pos)===s)?"Still hostiles in here!":"House clear!"),a()}}else if(i.ph===3){let d=e.some(x=>n.world.upper(x.pos)===s),f=s.foot[1];(o.some(x=>x.gap(s.foot[0])<1.3)||i.t>6)&&(d&&!n.units.concat([n.player]).some(x=>ce(x)&&x.team===this.team&&n.world.upper(x.pos)===s)?(h(f,{x:s.exit.x+(s.exit.x-f.x)*.25,z:s.exit.z+(s.exit.z-f.z)*.25},!0),c(4)):(c(2),u(1)))}else i.t>2.1&&(c(2),u(1))}travel(t,e,i){let n=this.mode,s=n.tac,o=n.time,a=o-this.alarm<25;if(!this.auto&&this.order==="follow")return this.escort(e,a);if(this.objT-=t,this.auto?this.threat&&!this.support&&!(n.cq&&(!this.pt||Ht(this.threat.pos,this.pt.pos)>this.pt.r+25))&&(!this.obj||Ht(this.obj,this.threat.pos)>30)&&o-this.threat.t<25?(this.obj=this.mode.world.place(this.threat.pos.clone()),this.path=null,this.held=!1,this.objT=40,this.house=null,this.hunt=!0,this.huntT=0):(!this.obj||this.objT<=0)&&this.choose(i):(!this.obj||Ht(this.obj,this.anchor)>2)&&(this.obj=this.anchor.clone(),this.path=null),n.cq&&this.pt&&this.auto&&!this.took&&this.pt.owner===this.team&&Math.abs(this.pt.p)>=1&&Ht(i,this.obj)<30&&(this.took=!0,this.objT=Math.random()<.3?Kt(40,70):Kt(4,12)),this.path&&this.prog>=this.path.len-1&&Ht(i,this.obj)>=24&&Ht(i,this.path[this.path.length-1])<16&&(this.path=null),Ht(i,this.obj)<14||this.path&&this.prog>=this.path.len-1&&Ht(i,this.obj)<24){if(this.house){this.garrison(e,this.guess(40)),this.auto&&!this.held&&(this.held=!0,n.cq||(this.objT=this.support?Kt(60,90):Kt(30,50)));return}if(this.strike){this.obj=n.world.place(this.strike),this.strike=null,this.path=null,this.hunt=!0,this.huntT=0,this.objT=40;return}if(this.auto&&this.hunt){if(this.huntT+=t,this.huntT<18){let d=n.world.houses.find(f=>Ht(f.mid,this.obj)<16);e.forEach((f,m)=>{if(f.order&&f.order.type==="clear"&&f.gap(f.order.point)>1.2&&f.order.till>o)return;let x;if(d&&m%2===0){let g=d.rooms[Math.floor(Math.random()*d.rooms.length)],p=g[Math.floor(Math.random()*g.length)];x=jt(p.x,0,p.z),x.up=p.up}else{let g=Math.random()*6.283,p=Kt(6,22);x=n.world.place(jt(this.obj.x+Math.cos(g)*p,0,this.obj.z+Math.sin(g)*p))}f.cover&&(f.cover.taken=null,f.cover=null),f.order={type:"clear",point:x,till:o+9}});return}this.hunt=!1,n.cq||(this.objT=Math.min(this.objT,6));for(let d of e)d.order=null}for(let d of e)if(!d.order||d.order.type!=="cover"&&d.order.type!=="kneel"||Ht(d.order.point,this.obj)>24){let f=s.pick(d,this.obj,n.cq?13:18,this.guess(12));f?this.give(d,f):d.order={type:"kneel",point:this.ring(this.obj,e.indexOf(d),5)}}this.auto&&!this.held&&(this.held=!0,n.cq||(this.objT=this.support?Kt(40,70):Kt(8,16)));return}if(!this.path){if(s.budget<=0)return;s.budget--;let d=Ht(i,this.obj),f=d>110?n.world.place(jt(i.x+(this.obj.x-i.x)*85/d,0,i.z+(this.obj.z-i.z)*85/d)):this.obj;this.path=s.route(i,f),this.prog=3,this.held=!1}let l=this.path,c=Math.max(...e.map(d=>d.order&&d.order.point?d.gap(d.order.point):0));if(!a){c<13&&(this.prog=Math.min(l.len,this.prog+(n.cq?5.5:3.7)*t)),e.forEach((d,f)=>{d.order={type:"march",point:this.along(l,this.prog-f*5.5,(f%2?1:-1)*2.2)}});return}this.turnT+=t;let h=e.filter(d=>d.ft===this.turn),u=h.every(d=>d.order&&d.order.point&&d.gap(d.order.point)<1.3);if(!h.length||u&&this.turnT>1.2||this.turnT>8){this.turn=this.turn==="A"?"B":"A",this.turnT=0;let d=e.filter(m=>m.ft===this.turn);this.prog=Math.min(l.len,this.prog+(d.length===e.length?10:12));let f=this.along(l,this.prog,0);d.forEach((m,x)=>{let g=s.pick(m,f,9,this.guess(30));g?this.give(m,g,!0):m.order={type:"kneel",point:this.along(l,this.prog-x*4,x%2?2.5:-2.5),dash:!0}})}for(let d of e)if(!d.order||d.order.type==="march"){let f=s.pick(d,d.pos,9,this.guess(30));f?this.give(d,f):d.order={type:"kneel",point:Rc(d)}}}choose(t){let e=this.mode,i=e.tac,n=e.c;this.path=null,this.held=!1,this.objT=Kt(55,85);let s;if(e.cq){e.cq.assign(this,t);return}let o=e.foesOf(this.team),a=this.team===1&&(e.enemyLeft<=3||e.time-(e.waveStart||0)>150);if(a&&ce(e.player))s=e.player.pos,this.objT=25,this.support=!1;else if(!this.visited)s=jt(n.x+Kt(-38,38),0,n.z+Kt(-38,38)+(this.team===1?-12:12)),this.visited=!0;else{let l=o.length?o[Math.floor(Math.random()*o.length)].pos:n,c=Ht(l,t)||1,h=this.support?Ke((c-65)/c,0,1):Ke((c-25)/c,.2,1);s=jt(t.x+(l.x-t.x)*h+Kt(-22,22),0,t.z+(l.z-t.z)*h+Kt(-22,22))}if(this.obj=e.world.place(jt(s.x,0,s.z)),this.house=null,!(a&&!this.support&&e.enemyLeft<=3)&&Math.random()<(this.support?.9:.5)){let l=null,c=this.support?60:45;for(let h of e.world.houses){let u=Ht(h.mid,this.obj)-(h.fl>1?8:0);u<c&&h.win.length>3&&!e.squads.some(d=>d!==this&&d.team===this.team&&d.house===h)&&(c=u,l=h)}l&&(this.house=l,this.garT=this.support?Kt(60,100):Kt(30,55),this.obj=e.world.place(jt(l.mid.x,0,l.mid.z)))}}escort(t,e){let i=this.mode,n=i.tac,s=i.player,o=Math.hypot(s.vel.x,s.vel.z)>1.5;this.calm=o?0:(this.calm||0)+.5,this.anchor.copy(s.pos),this.path=this.obj=null;let a=[[-4,4],[4,5],[-7,9],[7,10],[0,12],[-3,15]],l=Math.sin(s.yaw),c=Math.cos(s.yaw);t.forEach((h,u)=>{let d=a[u%6],f=jt(s.pos.x+d[0]*c+d[1]*l,0,s.pos.z-d[0]*l+d[1]*c),m=Ht(h.pos,s.pos);if(this.calm<1.5||m>26){h.order={type:"march",point:i.world.place(f),hurry:m>16};return}if(h.order&&(h.order.type==="cover"||h.order.type==="kneel")&&Ht(h.order.point,s.pos)<20)return;let x=n.pick(h,f,9,this.guess(40));x&&Ht(x.c.p,s.pos)>1.5?this.give(h,x):h.order={type:"kneel",point:i.world.place(f)}})}ring(t,e,i){let n=e*2.4;return this.mode.world.place(jt(t.x+Math.cos(n)*i,0,t.z+Math.sin(n)*i))}along(t,e,i){e=Ke(e,0,t.len);let n=1;for(;n<t.length-1&&t[n].d<e;)n++;let s=t[n-1],o=t[n],a=o.d-s.d||1,l=Ke((e-s.d)/a,0,1),c=(o.x-s.x)/a,h=(o.z-s.z)/a,u=this.mode.world,d=s.x+(o.x-s.x)*l,f=s.z+(o.z-s.z)*l,m=jt(d-h*i,0,f+c*i);return u.nav[u.cellAt(m.x,m.z)]||!u.clear(d,f,m.x,m.z)?jt(d,0,f):m}guess(t){let e=this.threat;if(e)return[e];let i=this.mode,n=this.centroid(qo),s=i.cq?i.cq.front(this.team,n):i.c,o=Math.hypot(s.x-n.x,s.z-n.z),a=this.team===0?-1:1,l=o>30?(s.x-n.x)/o:0,c=o>30?(s.z-n.z)/o:a,h=n.x+l*(t+30),u=n.z+c*(t+30);return[{eye:jt(h,i.terrain.height(h,u)+1.5,u)}]}fight(t,e,i,n){let s=this.mode,o=s.tac,a=i[0],l=Ht(n,a.pos),c=s.player,h=this.auto?null:this.order==="follow"?c.pos:this.anchor;this.path=null,this.alarm=s.time,s.cq||(this.objT=Math.min(this.objT,20)),this.lastFight=s.time,this.strike=null,this.auto&&!this.support&&!(s.cq&&(!this.pt||Ht(a.pos,this.pt.pos)>this.pt.r+20))&&(this.obj=a.pos.clone(),this.hunt=!0,this.huntT=0,s.cq||(this.objT=50));let u=U=>U.order&&U.order.type==="cover",d=s.world,f=d.houseAt(a.pos);if(f&&!this.breach&&f.doors.length&&(this.brT=(this.brT||0)-t)<=0&&e.length>1&&Ht(n,f.mid)<45&&(this.auto?!this.support&&!(this.house&&d.houseAt(n)===this.house):this.order==="move"&&this.house===f)&&e.reduce((U,k)=>U+k.supp,0)/e.length<.7&&(this.brT=Kt(18,28),this.startBreach(f,e,i),e=e.filter(U=>!this.breach.team.includes(U)),!e.length))return;if(this.auto&&!this.house&&!this.breach&&!f&&(this.hsT=(this.hsT||0)-t)<=0&&(this.hsT=25,Math.random()<(this.support?.9:.45))){let U=null,k=26;for(let B of d.houses){let Q=Ht(B.mid,n);Q<k&&B.win.length>3&&Ht(B.mid,a.pos)>22&&!s.squads.some($=>$.house===B)&&(k=Q,U=B)}U&&(this.house=U,this.garT=this.support?Kt(50,80):Kt(20,40))}if(this.house&&!this.breach&&f!==this.house&&Ht(n,this.house.mid)<30){if(this.garT-=t,s.cq&&this.auto&&this.pt&&Ht(this.house.mid,this.pt.pos)>this.pt.r&&(this.garT-=t*2),!this.auto||this.garT>0){this.garrison(e,i);for(let U of e)U.coverFire=!1;return}this.house=null,this.manT=0}for(let U of e){U.chk=(U.chk||0)-t;let k=U.order,B=h?this.order==="follow"?24:18:0,Q=!u(U);if(!Q&&U.chk<=0&&(U.chk=Kt(1.6,2.6),tn.set(k.cover.p.x,k.cover.p.y+.8,k.cover.p.z),s.los(a.eye,tn)?Q=!0:!k.pk&&U.gap(k.point)<1.5?(k.pk=o.peek(k.cover,a.eye),!k.pk&&!this.support&&(Q=!0,U.nudge=!0)):k.pk&&!k.pk.up&&!s.los(tn.set(k.pk.x,k.cover.p.y+1.35,k.pk.z),a.eye)&&(k.pk=o.peek(k.cover,a.eye)),B&&Ht(k.point,h)>B+5&&(Q=!0)),!Q||U.order&&U.order.type==="prone"&&U.chk>0)continue;let $=B&&Ht(U.pos,h)>B?h:U.pos,tt=Ht(U.pos,a.pos);U.nudge&&!B&&tt>25&&($=jt(U.pos.x+(a.pos.x-U.pos.x)/tt*11,0,U.pos.z+(a.pos.z-U.pos.z)/tt*11)),U.nudge=!1;let j=o.pick(U,$,B&&$===h?14:17,i);j?this.give(U,j,!0):U.order={type:"prone",point:B&&$===h?this.ring(h,e.indexOf(U),6):Rc(U)},U.chk=Kt(1.6,2.6)}this.backT-=t;let m=e.length;if(this.auto&&!this.routed&&this.mor<.6&&m<=this.start/2&&i.length>=m+1&&this.backT<=0&&s.enemyLeft>3){this.backT=60,this.house=null;let U=22/(l||1),k=s.world.place(jt(n.x-(a.pos.x-n.x)*U,0,n.z-(a.pos.z-n.z)*U)),B=!1;for(let Q of e){let $=o.pick(Q,k,13,i);$&&(this.give(Q,$,!0),B=!0)}if(B){this.manT=Kt(12,18),this.team===0&&s.callout(e[0],"Falling back!");return}}let x=e.filter(U=>U.order.dash&&U.gap(U.order.point)>1.5);for(let U of e)U.coverFire=x.length>0&&!x.includes(U);this.manT-=t,this.auto&&(this.helpT-=t)<=0&&l<130&&l>25&&(this.helpT=Kt(35,50),this.askHelp(a,n,l));let g=this.fixT>s.time&&this.helper&&this.helper.alive().length>1&&this.helper.strike;if(g)for(let U of e)U.coverFire=!0;let p=s.time-(s.lastHit||0)>16,M=g?!1:this.auto?!this.support||p||l>80||s.enemyLeft<=3:this.order==="move"&&Ht(n,this.anchor)>9,v=s.cq&&this.auto&&this.pt&&Ht(n,this.pt.pos)<this.pt.r,y=s.cq&&this.auto&&this.obj&&this.pt&&!v;if(v&&!f&&Ht(a.pos,this.pt.pos)>this.pt.r+25||this.manT>0||!(M||y&&!g)||x.length||o.budget<=0)return;if(e.reduce((U,k)=>U+k.supp,0)/m>(p?.8:.6)){this.manT=1;return}let S=e.filter(U=>U.ft===this.turn),C=S.length?S:e,A=jt();for(let U of C)A.add(U.pos);A.divideScalar(C.length),o.budget--;let b=a.pos;if(!this.auto)b=this.anchor;else if(y&&!f&&(this.turn==="A"||Ht(n,this.obj)>60)&&Ht(n,this.obj)>12)b=this.obj;else if(this.turn==="B"&&l>30&&m>=3&&!f){this.side||(this.side=Math.random()<.5?1:-1,this.team===0&&s.callout(C[0],`Going ${this.side>0?"right":"left"}, cover me!`));let U=(a.pos.x-n.x)/l,k=(a.pos.z-n.z)/l,B=Ke(l*.6,22,45);b=s.world.place(jt(a.pos.x-k*this.side*B-U*8,0,a.pos.z+U*this.side*B-k*8)),Ht(A,b)<12&&(b=a.pos)}{let U=Ht(A,b);U>65&&(b=s.world.place(jt(A.x+(b.x-A.x)*60/U,0,A.z+(b.z-A.z)*60/U)))}let _=o.route(A,b,i.map(U=>U.eye)),R=0;for(let U of p||f||y?[24,16,11]:[17,11,24]){let k=this.along(_,Math.min(_.len,U),0);for(let B of C){if(B.order.dash&&B.gap(B.order.point)>1.5)continue;let Q=o.pick(B,k,9,i,1e9,7);Q&&Q.c!==B.cover&&Ht(Q.c.p,b)<Ht(B.pos,b)-3&&(this.give(B,Q,!0),R++)}if(R)break}if(!R&&l>28&&s.time-(a.los||-99)<5&&this.screen(e,A,a.eye,Math.min(20,l*.45))){this.manT=3.6;return}!R&&(l>24||!this.auto)&&C.forEach((U,k)=>{U.supp>.7||(U.cover&&(U.cover.taken=null,U.cover=null),U.order={type:"prone",point:this.along(_,Math.min(_.len,Kt(10,14)),(k-(C.length-1)/2)*3.5),dash:!0},U.chk=Kt(4,6.5),R++)}),this.turn=this.turn==="A"?"B":"A",this.manT=R?p||f||y?Kt(1.2,2.5):Kt(2.2,4.2):1.5,R&&this.team===0&&Math.random()<.6&&s.callout(C[0],Math.random()<.5?"Moving, cover me!":"Moving up!")}};function $o(r,t,e){if(t.dead){t.deadT+=e,Ps(t.mesh,0,0,0,0,t.deadT*2.5);return}if(t.downed){bx(r,t,e);return}t.supp=Math.max(0,t.supp-e*.3);let i=t.squad,n=r.time,s=r.world;yx(r,t,e),i&&(i.thinkT-=e/Math.max(1,i.alive().length))<=0&&(i.thinkT=.5,i.think(.5));let o=t.order||(t.order={type:"kneel",point:Rc(t)}),a=i&&i.threat,l=a&&n-a.t<12,c=o.point||null,h=0,u=.55,d=0,f=!1,m=c?t.gap(c):0;if(o.type==="revive"){let T=o.target;if(!T.downed||T.dead)return t.order=null,t.reviving&&(t.reviving=null),Tu(r,t,e,0);t.gap(T.pos)>1.1?(c=T.pos,h=5.4,u=1):(c=null,d=1,t.reviving=T,T.beingRevived=!0,T.reviveT=(T.reviveT||0)+e,t.yaw=Xo(t.yaw,Math.atan2(t.pos.x-T.pos.x,t.pos.z-T.pos.z),e*5),T.reviveT>=4&&(r.revive(T,t),t.order=null,t.reviving=null))}else{t.reviving&&(t.reviving.beingRevived=!1,t.reviving=null);let T=m>u;o.type==="march"?(h=o.hurry||m>12?5.6:m>4?r.cq?5.2:3.8:2.4,u=1.1):o.type==="prone"?(f=m<3,h=T?m>3?5.2:.9:0):o.type==="clear"?(h=m>9?5:3,u=.6):(h=o.dash||l?5.6:3.6,(!T||m<1.4&&o.type==="kneel")&&(h=0,d=1)),t.dirt=(t.dirt||0)-e,t.dirtCd=(t.dirtCd||0)-e,T&&m>6&&t.supp>.6&&t.dirtCd<=0&&(t.dirt=Kt(1.2,2.6),t.dirtCd=6),t.dirt>0&&(f=!0,h=0)}let x=o.type!=="cover",g=null;o.type==="cover"&&(t.gap(o.point)<.7||t.leaning&&t.gap(o.point)<3)?(l&&o.pk&&t.reloadT<=0?t.show>0?(t.show-=e,x=!0,o.pk.up?d=0:(g=o.pk,d=.35),(t.supp>.75||t.show<=0)&&(t.show=0,t.hide=Kt(.35,1.1)*(t.coverFire?.5:1)*(1+(1-i.mor)*1.4)+t.supp*1.5)):(t.hide-=e*(t.seen>0&&t.supp<.45?3:1),d=1,t.hide<=0&&(t.show=Kt(2,3.8)*(t.coverFire?1.6:1),t.burst=0,t.burstGap=Kt(0,.15)),t.mag<11&&t.reloadT<=0&&(t.reloadT=2.5)):d=o.cover.house&&t.supp<.3&&t.reloadT<=0&&!t.ducks?0:1,g?(c=g,h=3,u=.3,t.leaning=!0):t.leaning&&(c=o.point,h=3.6,u=.4,t.gap(o.point)<.5&&(t.leaning=!1))):t.leaning=!1;let M=!1;for(let T of r.nades)if(!T.smoke&&T.t<2.6&&Ht(T.pos,t.pos)<7.5&&Math.abs(T.pos.y-t.pos.y)<2.6&&(Ht(T.pos,t.pos)<1.5||r.los(en.copy(T.pos).setY(T.pos.y+.4),t.chest(tn)))){let S=Ht(T.pos,t.pos)||1;c=qo.set(t.pos.x+(t.pos.x-T.pos.x)/S*5,0,t.pos.z+(t.pos.z-T.pos.z)/S*5),c.up=s.upper(t.pos),s.onStairs(t.pos)&&(c.up=null),M=!0,h=6,u=.3,d=0,f=!1,x=!1,t.team===0&&!t.yell&&(t.yell=!0,r.callout(t,"Grenade!"))}f&&!(o.type==="prone"||t.dirt>0)&&(f=!1);let v=!1;if(t.seen>0&&ce(t.target)&&c&&h>0&&!M&&!g&&!t.leaning&&o.type!=="revive"&&t.reloadT<=0){let T=t.pos.distanceTo(t.target.pos);T<16?(v=!0,h=o.type==="clear"?1.2:0,d=.4):i.rout>0&&T>30||(T<60&&m>3?(v=!0,h=Math.min(h,2.8)):m>4&&(t.haltCd=(t.haltCd||0)-e,t.haltCd<=0&&(t.halt=Kt(1.3,2.4),t.haltCd=t.halt+Kt(1.8,3)),(t.halt=(t.halt||0)-e)>0&&(v=!0,h=0,d=.5))),v&&(x=!0)}let y=0;if(t.vel.set(0,0,0),o.type==="revive"&&c&&(c.up=s.upper(c)),f&&s.onStairs(t.pos)&&(f=!1),c&&h>0){let T=c.x-t.pos.x,S=c.z-t.pos.z,C=Math.hypot(T,S);if(t.gap(c)>u){C=C||1,t.navT=(t.navT||0)-e;let A=!t.navGoal||Math.hypot(t.navGoal.x-c.x,t.navGoal.z-c.z)>1.5||t.navGoal.up!==(c.up||null);for((t.navT<=0||A&&t.navT<.9)&&s.budget>0&&(t.navT=1.2+Math.random()*.6,t.navGoal={x:c.x,z:c.z,up:c.up||null},t.route=s.walk(t.pos,c),t.route&&s.budget--);t.route&&t.route.length&&Ht(t.pos,t.route[0])<.45;)t.route.shift();let b=t.route&&t.route[0];b&&(T=b.x-t.pos.x,S=b.z-t.pos.z,C=Math.hypot(T,S)||1);let _=f?Math.min(h,.9):h*(t.prone>.4?.25:1),R=t.pos.x,U=t.pos.z,k=T/C,B=S/C;for(let Q of i.members)if(Q!==t&&ce(Q)){let $=t.pos.x-Q.pos.x,tt=t.pos.z-Q.pos.z,j=Math.hypot($,tt);j<1.5&&j>.01&&(k+=$/j*(1.5-j)*.7,B+=tt/j*(1.5-j)*.7)}t.pos.x+=k*_*e,t.pos.z+=B*_*e,r.collide(t.pos),t.vel.set((t.pos.x-R)/e,0,(t.pos.z-U)/e),y=Math.hypot(t.vel.x,t.vel.z),y<_*.3?(t.stuckT+=e,t.stuckT>1.2&&(t.pos.x+=Kt(-.4,.4),t.pos.z+=Kt(-.4,.4),r.collide(t.pos),t.stuckT>2.5&&(t.stuckT=0,gr(t)||(t.order=null),t.route=null,t.navT=0))):t.stuckT=0,!g&&!v&&!(t.leaning&&l)&&(t.yaw=Xo(t.yaw,Math.atan2(-T,-S),e*8))}}else t.stuckT=0;t.crouch+=((y>2.5?Math.min(d,.3):d)-t.crouch)*Ke(e*7,0,1),t.prone+=((f?1:0)-t.prone)*Ke(e*5,0,1),Mx(r,t,e,x&&(h<3.1||o.type==="prone"),y,a,l),y<.4&&!t.reviving&&!t.aiming?xx(r,t,e,i):t.aiming||(t.pitch+=(0-t.pitch)*Ke(e*4,0,1)),Tu(r,t,e,y)}var Eu=[0,.7,-.7,1.5,Math.PI];function xx(r,t,e,i){if(t.scanT=(t.scanT||0)-e,t.scanT<=0){t.scanT=Kt(1.8,4);let n=t.order&&t.order.type==="cover"&&t.order.cover.house?t.order.cover:null,s=i.members.indexOf(t)%5,o;if(t.scanP=0,n)o=Math.atan2(-n.nx,-n.nz)+Kt(-.6,.6);else{let l=i.guess(40)[0].eye;o=Math.atan2(t.pos.x-l.x,t.pos.z-l.z)+(r.time-i.alarm<12?Eu[s]*.4:Eu[s])+Kt(-.35,.35)}let a=r.world.houses.filter(l=>{let c=Ht(l.mid,t.pos);return c>9&&c<90});if(t.scanP=n&&n.p.up?-.12:0,a.length&&Math.random()<.6)for(let l=0;l<4;l++){let c=a[Math.floor(Math.random()*a.length)],h=c.win[Math.floor(Math.random()*c.win.length)];if(!h)continue;let u=h.p.x-t.pos.x,d=h.p.z-t.pos.z,f=Math.hypot(u,d);if(u*h.nx+d*h.nz>0)continue;let m=Math.atan2(-u,-d);if(Math.cos(m-o)<.55)continue;let x=t.eye(jt()),g=jt(h.p.x,h.p.y+1.3,h.p.z);if(r.los(x,g)){o=m,t.scanP=Math.atan2(g.y-x.y,f);break}}t.scan=o}t.scan!==void 0&&(t.yaw=Xo(t.yaw,t.scan,e*1.9)),t.pitch+=((t.scanP||0)-t.pitch)*Ke(e*3,0,1)}function yx(r,t,e){if(t.thinkT-=e,t.thinkT>0)return;t.thinkT=.2+Math.random()*.12;let i=t.squad,n=t.eye(jt()),s=-Math.sin(t.yaw),o=-Math.cos(t.yaw),a=null,l=1e9,c=1,h=!1;for(let u of r.foesOf(t.team)){let d=u.pos.x-t.pos.x,f=u.pos.z-t.pos.z,m=Math.hypot(d,f)||.1;if(m>230)continue;let x=i.contacts.has(u),g=Math.hypot(u.vel.x,u.vel.z),p=(d*s+f*o)/m;if(p>-.1||m<4||x){let M=(u.prone>.5?.4:u.crouch>.5?.62:1)*(g>3?1.15:1);if(m<195*M*(x?1.25:1)){let v=r.los(n,u.chest(en));if(v||r.los(n,u.eye(en))){i.report(u,t);let y=m-(u===t.target?14:0)-(u.target===t?12:0)-(m<25?30:0);for(let T of i.members)T!==t&&T.target===u&&T.seen>0&&ce(T)&&(y+=22);y<l&&(l=y,a=u,c=p,h=!v);continue}}}!(u.crouch>.5)&&(g>3&&m<17||g>1.8&&m<8)&&Math.random()<.35&&(i.hear(u,m),vx(t)&&!(t.seen>0)&&(t.scan=Math.atan2(-d,-f)+Kt(-.15,.15),t.scanP=0,t.scanT=2))}if(a){if(t.head=h,a!==t.target||t.seen<=0){let u=t.pos.distanceTo(a.pos),d=t.target===a||r.time-i.alarm<8;t.react=(.16+(1-t.skill)*.55+Math.random()*.22)*Ke(u/70,.45,1.15)*(d?.7:1)+(c<.3?.35:0),t.target=a,t.burst=0,t.burstGap=0}t.seen=1}else t.seen=0,t.target&&!ce(t.target)&&(t.target=null)}var vx=r=>Math.hypot(r.vel.x,r.vel.z)<.5;function _x(r,t,e){let i=t.distanceTo(e);if(i<6)return r.los(t,e);let n=qo.copy(e).sub(t).divideScalar(i);return!r.raycastStatic(t,n,Math.max(5,i-4))}function Mx(r,t,e,i,n,s,o){if(t.aiming=!1,t.react>0&&(t.react-=e),t.reloadT>0){t.reloadT-=e,t.reloadT<=0&&(t.mag=30);return}if(t.reviving)return;let a=r.time,l=t.squad,c=t.target&&ce(t.target)&&t.seen>0,h=null,u=!1,d=t.eye(jt());if(c)h=t.head?t.target.eye(jt()):t.target.chest(jt());else if(l){if(t.bcT=(t.bcT||0)-e,t.bcT<=0&&(t.bcT=.45,t.bc=null,i)){let M=[...l.contacts.values()].filter(y=>y.los&&a-y.los<8&&Ht(y.pos,t.pos)<150).sort((y,T)=>T.los-y.los),v=l.members.indexOf(t);for(let y=0;y<Math.min(3,M.length);y++){let T=M[(y+v)%Math.min(3,M.length)];if(_x(r,d,en.copy(T.eye))){t.bc=T;break}}}t.bc&&a-t.bc.los<8&&(h=jt(t.bc.eye.x,t.bc.eye.y-.25,t.bc.eye.z),u=!0)}if(!h){o&&t.order&&t.order.type==="cover"&&t.order.pk&&t.show>0&&t.show<1.6&&t.bcT>.4&&(t.blk=(t.blk||0)+1),t.blk>2&&(t.blk=0,t.order.pk=null,t.chk=0,t.show=0);return}t.blk=0;let f=h.x-t.pos.x,m=h.z-t.pos.z,x=Math.hypot(f,m),g=Math.atan2(-f,-m),p=Math.atan2(h.y-d.y,x);if(n<3.2&&(t.aiming=!0,t.yaw=Xo(t.yaw,g,e*7),t.pitch+=Ke(p-t.pitch,-e*4,e*4)),!(!i||t.react>0&&!u)&&!(t.crouch>.6&&t.prone<.5&&t.order&&t.order.type==="cover")&&!(Math.cos(t.yaw-g)<.985||Math.abs(t.pitch-p)>.09)){if(t.fireT-=e,t.burst>0){if(t.fireT<=0){let M=h.sub(d).normalize();if(r.world.ray(d,M,Math.min(x-.8,7),!0)>=0){t.burst=0,t.burstGap=.4,t.bc=null;return}t.burst--,t.fireT=u?.15:.11,t.mag--;let v=c?t.target:null;t.aimT=c?Math.min(1,(t.aimT||0)+.12):0;let y=(.003+(1-t.skill)*.0095)*(1-.45*t.aimT)+t.supp*.01+(n>1?.012:0)-(t.prone>.5?.0015:0)+(v&&Math.hypot(v.vel.x,v.vel.z)>2?.006:0)+(v&&(v.crouch>.5||v.prone>.5)?.003:0)+x*5e-5+(u?.014:0);M.x+=Ac()*y,M.y+=Ac()*y*.8,M.z+=Ac()*y,M.normalize(),r.shoot(t,d,M,v===r.player?9+t.skill*9:40+t.skill*8,Math.random()<.5),r.audio.gunshot(d),r.fx.muzzle(t.mesh.userData.muzzle.getWorldPosition(jt()),.35,M),t.mag<=0&&(t.reloadT=2.6,t.burst=0,t.show=0,t.hide=2.8,t.team===0&&Math.random()<.5&&r.callout(t,"Reloading!"))}}else if((t.burstGap-=e)<=0){let M=Math.random();t.burst=u?2+Math.floor(M*3):x<14?7+Math.floor(M*6):x<40?4+Math.floor(M*4):x<90?3+Math.floor(M*3):2+Math.floor(M*2),t.burstGap=(u?t.coverFire?.9:2.2:x<14?.12:x<40?.3:x<90?.35:.4)*(t.coverFire?.6:1)+Math.random()*(x<14?.2:.5)+t.supp*.8}!t.nadeUsed&&u&&x>10&&x<30&&Math.random()<e*.3&&!r.world.houseAt(t.pos)&&(t.nadeUsed=!0,r.throwNade(d,en.set(f,0,m).normalize().setY(.38).normalize(),t),t.team===0&&r.callout(t,"Frag out!"))}}function Tu(r,t,e,i){t.moveAmt+=(Ke(i/5,0,1)-t.moveAmt)*Ke(e*8,0,1),t.stride+=i*e*2.3;let n=r.time-(t.squad?t.squad.alarm:0)<20;t.ready=(t.ready||0)+((n&&i<4.5?1:0)-(t.ready||0))*Ke(e*6,0,1);let s=t.prone*.85;t.mesh.position.set(t.pos.x+Math.sin(t.yaw)*s,t.pos.y+t.prone*.12,t.pos.z+Math.cos(t.yaw)*s),t.mesh.rotation.y=t.yaw,Ps(t.mesh,t.stride,t.moveAmt,t.crouch*(1-t.prone),t.pitch,0,t.ready,t.prone)}function bx(r,t,e){if(t.beingRevived||(t.bleed-=e),t.beingRevived=!1,t.prone=0,t.bleed<=0){r.kill(t,t.downedBy);return}t.mesh.position.copy(t.pos),t.mesh.rotation.y=t.yaw,Ps(t.mesh,0,0,0,0,1,0),t.mesh.userData.parts.aim.rotation.x=-.9+Math.sin(r.time*2+t.pos.x)*.15}var nn=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,sn=r=>`<svg viewBox="0 0 24 24" fill="currentColor">${r}</svg>`,rn={fire:sn('<path d="M8.6 17.2V11c0-3.6 1.5-6.8 3.4-9.2 1.900 2.400 3.400 5.600 3.400 9.200v6.200z"/><path d="M8.600 18.800h6.800V21a1 1 0 0 1-1 1H9.600a1 1 0 0 1-1-1z"/>'),aim:nn('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),reload:nn('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20.300 2.600v4.600h-4.600"/><path d="M10 9h4l.6 6.500h-4z" fill="currentColor" stroke-width="1"/>'),crouch:sn('<circle cx="10" cy="5.200" r="2.500"/><path d="M8.300 8.700h4.200l1.400 3.200h4.600v2.200h-6l-.7-1.500-.5 2.700 4.400 1.200c.7.200 1.100.700 1.100 1.400V22h-2.500v-3.100l-5.200-.8L7 22H4.200l2.300-5.600z"/>'),stand:sn('<circle cx="12" cy="4" r="2.500"/><path d="M9.200 7.300h5.600l.6 7h-1.700L13.300 22h-2.600l-.4-7.700H8.600z"/>'),nade:sn('<path d="M12 9c3.500 0 6 2.700 6 6.300S15.500 22 12 22s-6-3.100-6-6.700S8.500 9 12 9z"/><path d="M10 5h4.500l4.300 3.300-1.300 1.800-4-2.700H10z"/><path d="M6.800 2.600a2.700 2.700 0 1 0 .01 0zm0 1.700a1 1 0 1 1-.01 0z" fill-rule="evenodd"/>'),pause:sn('<rect x="6" y="4.500" width="4.200" height="15" rx=".8"/><rect x="13.800" y="4.500" width="4.200" height="15" rx=".8"/>'),follow:nn('<path d="M5 13l7-7 7 7M5 20l7-7 7 7"/>'),hold:nn('<path d="M12 3l7.500 2.600v5.800c0 4.600-3 7.900-7.500 9.600-4.500-1.700-7.500-5-7.500-9.600V5.600z"/>'),move:sn('<path d="M5 2.500h2.200V22H5z"/><path d="M8.300 3.500h11.200L16.600 8l2.900 4.500H8.300z"/>'),revive:sn('<path d="M9.300 3h5.400v6.300H21v5.400h-6.300V21H9.300v-6.300H3V9.300h6.300z"/>'),msl:sn('<path d="M12 1.500c1.500 1.600 2.200 3.500 2.200 5.500v3.300l3.300 3v2.200l-3.300-1v3.300l2.300 2v2l-3.300-.8h-2.400l-3.300.8v-2l2.300-2v-3.300l-3.300 1v-2.200l3.300-3V7c0-2 .7-3.900 2.200-5.500z"/>'),flr:nn('<path d="M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5M5.300 5.300l3.200 3.200M15.500 15.500l3.200 3.200M18.700 5.300l-3.200 3.200M8.500 15.500l-3.200 3.200"/>'),gun:sn('<path d="M3 10.300h12V8.800h2.200v1.500H22v3.400h-4.800v1.500H15v-1.500H3z"/><path d="M3 5.500h8v2.200H3zM3 16.300h8v2.200H3z"/>'),cam:nn('<path d="M3 8h4l1.700-2.800h6.600L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.300"/>'),tgt:nn('<path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/><path d="M12 9l3 3-3 3-3-3z" fill="currentColor"/>'),level:nn('<path d="M2.500 12h5.500l2 3h4l2-3h5.500"/><path d="M12 5v3"/>'),back:nn('<path d="M15 4l-8 8 8 8"/>'),soldier:'<svg viewBox="0 0 14 30" fill="currentColor"><path d="M4 5.200C4 3 5.200 1.600 7 1.600S10 3 10 5.200zM5 5.800h4v1.600a2 2 0 0 1-4 0zM3.200 9.800h7.600l.9 5.800-1.700.3v2.800L10.500 29H7.900L7 20.500 6.100 29H3.500L4 18.700v-2.800l-1.700-.3z"/><path d="M1 14.300l11.600-3.200.4 1.400L1.400 15.700z"/></svg>',jet:'<svg viewBox="0 0 30 34" fill="currentColor"><path d="M15 1c1.200 2.300 1.700 5 1.800 8.500L28 19.500v3l-10.900-2.700-.3 6 4.200 3.700V32L15 30.500 9 32v-2.500l4.200-3.700-.3-6L2 22.500v-3L13.200 9.500C13.300 6 13.800 3.300 15 1z"/></svg>'};var yi=(r,t,e,i)=>{let n=document.createElement(r);return t&&(n.className=t),i&&(n.innerHTML=i),(e||document.body).appendChild(n),n},Zo=class{constructor(t,e){this.zone=yi("div","zone "+e,t),this.base=yi("div","stick-base",this.zone),this.knob=yi("div","stick-knob",this.base),this.x=0,this.y=0,this.id=null,this.r=60;let i=this.zone;i.addEventListener("pointerdown",s=>{if(this.id!==null)return;this.id=s.pointerId,i.setPointerCapture(s.pointerId);let o=i.getBoundingClientRect();this.cx=s.clientX,this.cy=s.clientY,this.base.style.left=s.clientX-o.left+"px",this.base.style.top=s.clientY-o.top+"px",this.base.classList.add("active"),this.move(s)}),i.addEventListener("pointermove",s=>{s.pointerId===this.id&&this.move(s)});let n=s=>{s.pointerId===this.id&&(this.id=null,this.x=this.y=0,this.knob.style.transform="",this.base.classList.remove("active"),this.base.style.left="",this.base.style.top="")};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}move(t){let e=t.clientX-this.cx,i=t.clientY-this.cy,n=Math.hypot(e,i);n>this.r&&(e*=this.r/n,i*=this.r/n),this.x=e/this.r,this.y=i/this.r;let s=1/(this.scale||1);this.knob.style.transform=`translate(${e*s}px, ${i*s}px)`}},yr=class{constructor(t,e,i,n=null){this.e=yi("div","btn "+e,t,i),this.down=!1,this.pressed=!1,this.id=null,this.e.addEventListener("pointerdown",o=>{o.stopPropagation(),this.id=o.pointerId,this.e.setPointerCapture(o.pointerId),this.down=!0,this.pressed=!0,this.e.classList.add("on"),this.sx=this.px=o.clientX,this.sy=this.py=o.clientY}),n&&this.e.addEventListener("pointermove",o=>{if(o.pointerId!==this.id)return;n.dx+=o.clientX-this.px,n.dy+=o.clientY-this.py,this.px=o.clientX,this.py=o.clientY;let a=o.clientX-this.sx,l=o.clientY-this.sy,c=Math.hypot(a,l)||1,h=Math.min(c,34)/c;this.e.style.transform=`translate(${a*h}px, ${l*h}px)`});let s=o=>{o.pointerId===this.id&&(this.down=!1,this.id=null,this.e.classList.remove("on"),n&&(this.e.style.transform=""))};for(let o of["pointerup","pointercancel","lostpointercapture"])this.e.addEventListener(o,s)}icon(t){if(this._i!==t){this._i=t;let e=this.e.querySelector("svg");e&&(e.outerHTML=rn[t])}}count(t){this._n!==t&&(this._n=t,this.em||(this.em=yi("em","",this.e)),this.em.textContent=t,this.e.classList.toggle("empty",t<=0))}},Cc=class{constructor(t,e){this.e=yi("div","slider "+e,t),this.fill=yi("div","slider-fill",this.e),this.thumb=yi("div","slider-thumb",this.e),this.lab=yi("div","slider-label",this.e),this.value=.6,this.id=null;let i=s=>{let o=this.e.getBoundingClientRect();this.value=Math.min(1,Math.max(0,1-(s.clientY-o.top)/o.height)),this.draw()};this.e.addEventListener("pointerdown",s=>{s.stopPropagation(),this.id=s.pointerId,this.e.setPointerCapture(s.pointerId),i(s)}),this.e.addEventListener("pointermove",s=>{s.pointerId===this.id&&i(s)});let n=s=>{s.pointerId===this.id&&(this.id=null)};this.e.addEventListener("pointerup",n),this.e.addEventListener("pointercancel",n),this.draw()}draw(){let t=this.value*100;this.fill.style.height=t+"%",this.thumb.style.bottom=`calc(${t}% - 14px)`,this.e.classList.toggle("ab",this.value>.92),this.lab.textContent=this.value>.92?"AB":Math.round(this.value*100)+"%"}},Jo=class{constructor(t){this.root=yi("div","controls",t),this.layouts={},this.keys=new Set,this.tilt={roll:0,pitch:0,ok:!1},this.calib=null,this.grav=null,this.look={dx:0,dy:0},this.mode="none",this.useTilt=!1;let e=this.layouts.jet=yi("div","layout jet",this.root);this.jStick=new Zo(e,"left"),this.throttle=new Cc(e,"throttle"),this.items={jet:[{key:"stick",name:"Joystick",e:this.jStick.base,stick:this.jStick},{key:"throttle",name:"Throttle",e:this.throttle.e}],ground:[]};let i=(u,d,f,m)=>{let x=new yr(e,d,rn[f]);return this.items.jet.push({key:u,name:m,e:x.e}),x};this.jb={gun:i("gun","gun big","gun","Cannon"),msl:i("msl","msl","msl","Missile"),flr:i("flr","flr","flr","Flares"),cam:i("cam","cam sq","cam","Camera"),tgt:i("tgt","tgt sq","tgt","Next target"),pause:i("pause","pause sq","pause","Pause"),recal:i("recal","recal sq","level","Set level")};let n=this.layouts.ground=yi("div","layout ground",this.root);this.gStick=new Zo(n,"left");let s=this.lookPad=yi("div","zone right",n),o=null,a=0,l=0;s.addEventListener("pointerdown",u=>{o===null&&(o=u.pointerId,s.setPointerCapture(u.pointerId),a=u.clientX,l=u.clientY)}),s.addEventListener("pointermove",u=>{u.pointerId===o&&(this.look.dx+=u.clientX-a,this.look.dy+=u.clientY-l,a=u.clientX,l=u.clientY)});let c=u=>{u.pointerId===o&&(o=null)};s.addEventListener("pointerup",c),s.addEventListener("pointercancel",c),this.items.ground.push({key:"stick",name:"Joystick",e:this.gStick.base,stick:this.gStick});let h=(u,d,f,m,x)=>{let g=new yr(n,d,rn[f]||f,x);return this.items.ground.push({key:u,name:m,e:g.e}),g};this.gb={fire:h("fire","fire big","fire","Fire",this.look),fire2:h("fire2","fire2","fire","Left fire",this.look),ads:h("ads","ads","aim","Aim",this.look),reload:h("reload","reload","reload","Reload"),crouch:h("crouch","crouch","crouch","Crouch"),nade:h("nade","nade","nade","Grenade"),pause:h("pause","pause sq","pause","Pause"),oFollow:h("o1","order sq o1","follow","Follow me"),oHold:h("o2","order sq o2","hold","Hold here"),oMove:h("o3","order sq o3","move","Move there"),map:new yr(n,"mapbtn",""),revive:h("revive","revive2","revive","Revive"),giveup:h("giveup","giveup word","Give up and respawn","Give up")},addEventListener("keydown",u=>this.keys.add(u.code)),addEventListener("keyup",u=>this.keys.delete(u.code)),addEventListener("mousemove",u=>{document.pointerLockElement&&(this.look.dx+=u.movementX,this.look.dy+=u.movementY)}),addEventListener("devicemotion",u=>{let d=u.accelerationIncludingGravity;!d||d.x===null||(this.grav=[d.x,d.y,d.z],this.tilt.ok=!0)}),this.setLayout("none")}applyLayout(t){for(let e in this.items)for(let i of this.items[e]){let n=(t[e]||{})[i.key],s=i.e.style;if(i.stick){let o=i.stick.zone.style;if(i.stick.r=60*(n?n.s:1),n)o.setProperty("--sx",n.x*100+"vw"),o.setProperty("--sy",n.y*100+"vh"),o.setProperty("--ss",n.s);else for(let a of["--sx","--sy","--ss"])o.removeProperty(a);i.stick.scale=n?n.s:1}else n?(s.left=n.x*100+"%",s.top=n.y*100+"%",s.right=s.bottom="auto",s.translate="-50% -50%",s.scale=n.s):s.left=s.top=s.right=s.bottom=s.translate=s.scale=""}}setLayout(t){this.mode=t;for(let e of[this.jb,this.gb])for(let i in e){let n=e[i];n.down=n.pressed=!1,n.id=null,n.e.classList.remove("on"),n.e.style.transform=""}this.look.dx=this.look.dy=0;for(let e in this.layouts)this.layouts[e].style.display=e===t?"block":"none";this.layouts.jet.classList.toggle("tiltmode",this.useTilt)}setTilt(t){this.useTilt=t,this.layouts.jet.classList.toggle("tiltmode",t),this.calibrate()}screenGravity(){if(!this.grav)return null;let[t,e,i]=this.grav,n=(screen.orientation&&screen.orientation.angle||window.orientation||0)*Math.PI/180,s=t*Math.cos(n)-e*Math.sin(n),o=t*Math.sin(n)+e*Math.cos(n);return[s,o,i]}calibrate(){this.pollAndroid();let t=this.screenGravity();this.calib=t?{roll:-Math.atan2(t[0],Math.hypot(t[1],t[2])),pitch:Math.atan2(t[1],t[2])}:null}pollAndroid(){if(window.Android&&Android.gravity){let t=Android.gravity().split(",").map(Number);t.length===3&&!t.some(isNaN)&&(this.grav=t,this.tilt.ok=!0)}}update(){if(this.useTilt){this.pollAndroid();let t=this.screenGravity();if(t){this.calib||this.calibrate();let e=-Math.atan2(t[0],Math.hypot(t[1],t[2]))-this.calib.roll,i=Math.atan2(t[1],t[2])-this.calib.pitch,n=s=>Math.abs(s)<.03?0:s-Math.sign(s)*.03;this.tilt.roll=Math.max(-1,Math.min(1,n(e)/.55)),this.tilt.pitch=Math.max(-1,Math.min(1,n(i)/.45))}}}key(t){return this.keys.has(t)}consumeLook(){let t={dx:this.look.dx,dy:this.look.dy};return this.look.dx=this.look.dy=0,t}endFrame(){for(let t of[this.jb,this.gb])for(let e in t)t[e].pressed=!1}};var Ko=class{constructor(){this.ctx=null,this.vol=.8,this.tones={},this.lx=0,this.ly=0,this.lz=0,this.fx=0,this.fz=-1,this.ring=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=this.vol,this.ears=e.createBiquadFilter(),this.ears.type="lowpass",this.ears.frequency.value=2e4,this.ears.Q.value=.5;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=8,i.ratio.value=5,i.attack.value=.002,i.release.value=.2,this.dry=e.createGain(),this.dry.connect(this.ears),this.master.connect(this.dry),this.ears.connect(i),i.connect(e.destination);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),o=s.getChannelData(0);for(let h=0;h<n;h++)o[h]=Math.random()*2-1;this.noise=s;let a=Math.floor(e.sampleRate*2.4),l=e.createBuffer(2,a,e.sampleRate);for(let h=0;h<2;h++){let u=l.getChannelData(h);for(let d=0;d<a;d++){let f=d/e.sampleRate,m=(Math.random()*2-1)*Math.pow(1-d/a,3.2)*.35;for(let[x,g]of[[.18+h*.03,.5],[.42-h*.04,.35],[.85+h*.05,.22]])f>x&&f<x+.06&&(m+=(Math.random()*2-1)*g*(1-(f-x)/.06));u[d]=m}}this.verb=e.createConvolver(),this.verb.buffer=l;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=2800,this.verbIn=e.createGain(),this.verbIn.gain.value=.9,this.verbIn.connect(c),c.connect(this.verb),this.verb.connect(this.ears),this.tin=e.createOscillator(),this.tin.frequency.value=3900,this.tinG=e.createGain(),this.tinG.gain.value=0,this.tin.connect(this.tinG),this.tinG.connect(i),this.tin.start()}setVolume(t){this.vol=t,this.master&&(this.master.gain.value=t)}_noise(t=!1){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=t,e}get t(){return this.ctx.currentTime}setListener(t,e){this.lx=t.x,this.ly=t.y,this.lz=t.z;let i=Math.hypot(e.x,e.z)||1;this.fx=e.x/i,this.fz=e.z/i}where(t){let e=t.x-this.lx,i=t.y-this.ly,n=t.z-this.lz,s=Math.hypot(e,i,n),o=Math.hypot(e,n)||1,a=(e*-this.fz+n*this.fx)/o;return{dist:s,delay:s/343,pan:Math.max(-.85,Math.min(.85,a*.85))}}out(t,e,i,n){let s=this.ctx,o=s.createGain();o.gain.value=t;let a=o;if(e&&s.createStereoPanner){let l=s.createStereoPanner();l.pan.value=e,o.connect(l),a=l}if(a.connect(this.master),i>0){let l=s.createGain();l.gain.value=i,a.connect(l),l.connect(this.verbIn)}return o}nburst(t,e,{dur:i=.05,freq:n=1500,q:s=.7,type:o="bandpass",gain:a=1,attack:l=.001,decay:c=.08,sweepTo:h=0}){let u=this.ctx,d=this._noise(),f=u.createBiquadFilter(),m=u.createGain();f.type=o,f.frequency.setValueAtTime(n,e),f.Q.value=s,h&&f.frequency.exponentialRampToValueAtTime(h,e+i+c),m.gain.setValueAtTime(1e-4,e),m.gain.linearRampToValueAtTime(a,e+l),m.gain.setValueAtTime(a,e+l+i),m.gain.exponentialRampToValueAtTime(1e-4,e+l+i+c),d.connect(f),f.connect(m),m.connect(t),d.start(e,Math.random()*1.5),d.stop(e+l+i+c+.05)}osc(t,e,{f0:i=120,f1:n=50,dur:s=.12,gain:o=.6,type:a="sine"}){let l=this.ctx,c=l.createOscillator(),h=l.createGain();c.type=a,c.frequency.setValueAtTime(i,e),c.frequency.exponentialRampToValueAtTime(Math.max(n,1),e+s),h.gain.setValueAtTime(o,e),h.gain.exponentialRampToValueAtTime(1e-4,e+s),c.connect(h),h.connect(t),c.start(e),c.stop(e+s+.05)}myRifle(){if(!this.ctx)return;let t=this.t,e=this.out(1,0,.55,t);this.nburst(e,t,{dur:.006,freq:3200,q:.5,gain:1,decay:.05}),this.nburst(e,t,{dur:.01,freq:900,q:.7,gain:.8,decay:.12,type:"lowpass",sweepTo:200}),this.osc(e,t,{f0:160,f1:45,dur:.11,gain:.9}),this.nburst(e,t+.012,{dur:.004,freq:6500,q:3,gain:.18,decay:.02})}gunshot(t,e=1){if(!this.ctx)return;let i=this.where(t),n=this.t+i.delay,s=Math.max(0,1-i.dist/60),o=Math.min(1,i.dist/300),a=Math.min(1,9/(8+i.dist))*e,l=this.out(a,i.pan,.35+o*1.4,n),c=4200*(1-o*.85)+300;this.nburst(l,n,{dur:.008,freq:c,q:.5,gain:.6+s*.5,decay:.06+o*.25,type:o>.4?"lowpass":"bandpass"}),this.osc(l,n,{f0:130,f1:45,dur:.1+o*.2,gain:.5+o*.4}),i.dist>120&&this.nburst(l,n+.25+Math.random()*.3,{dur:.05,freq:500,q:.4,gain:.25,decay:.5,type:"lowpass"})}crack(t=0,e=1){if(!this.ctx)return;let i=this.t,n=this.out(Math.max(.25,1-e/3),t,.15,i);this.nburst(n,i,{dur:.003,freq:5500,q:.8,gain:1,decay:.025,type:"highpass"}),this.nburst(n,i+.004,{dur:.03,freq:2600,q:4,gain:.25,decay:.05,sweepTo:900})}cannon(t){if(!this.ctx)return;if(!t){let s=this.t,o=this.out(.7,0,.2,s);this.nburst(o,s,{dur:.02,freq:700,q:.6,gain:.9,decay:.04}),this.osc(o,s,{f0:90,f1:40,dur:.05,gain:.5});return}let e=this.where(t),i=this.t+e.delay,n=this.out(Math.min(.8,300/(200+e.dist)),e.pan,.6,i);this.nburst(n,i,{dur:.05,freq:380,q:.5,gain:.8,decay:.15,type:"lowpass"})}impact(t,e){if(!this.ctx)return;let i=this.where(t);if(i.dist>60)return;let n=this.t,s=this.out(Math.min(.6,4/(3+i.dist)),i.pan,.1,n);e==="wall"?this.nburst(s,n,{dur:.005,freq:2400,q:2,gain:.7,decay:.05}):e==="unit"?(this.osc(s,n,{f0:220,f1:70,dur:.06,gain:.7}),this.nburst(s,n,{dur:.01,freq:600,q:1,gain:.5,decay:.05,type:"lowpass"})):this.nburst(s,n,{dur:.01,freq:900,q:.7,gain:.5,decay:.12,type:"lowpass"})}explosion(t,e=1){if(!this.ctx)return;let i=this.where(t),n=this.t+i.delay,s=Math.min(1.2,30*e/(25+i.dist)),o=Math.min(1,i.dist/600),a=this.out(s,i.pan,.6+o*1.2,n);if(this.nburst(a,n,{dur:.02,freq:3e3*(1-o)+300,q:.5,gain:1-o*.6,decay:.15,type:"lowpass"}),this.nburst(a,n,{dur:.25*e,freq:1600*(1-o*.8)+120,q:.4,gain:1,decay:1.4+e*.6+o,type:"lowpass",sweepTo:90}),this.osc(a,n,{f0:70,f1:22,dur:.9+e*.4,gain:1}),i.dist<120)for(let l=0;l<7;l++)this.nburst(a,n+.25+Math.random()*1.2,{dur:.004,freq:1800+Math.random()*2500,q:2,gain:.15+Math.random()*.15,decay:.03});i.dist<25*e&&this.deafen(Math.min(1,(25*e-i.dist)/(18*e)),i.delay)}deafen(t,e=0){if(!this.ctx||t<=0)return;let i=this.t+e,n=this.ears.frequency,s=this.tinG.gain;n.cancelScheduledValues(i),n.setValueAtTime(Math.max(350,2e4*(1-t)**2+350),i),n.setTargetAtTime(2e4,i+.6+t*2.5,1.2),s.cancelScheduledValues(i),s.setValueAtTime(.06*t,i),s.setTargetAtTime(0,i+.5,1+t*1.5)}flyby(t,e){if(!this.ctx)return;let i=this.where(t),n=this.t,s=this.out(Math.min(.9,e),i.pan,.5,n);this.nburst(s,n,{dur:.6,freq:2200,q:.5,gain:1,attack:.35,decay:1.4,type:"bandpass",sweepTo:280})}engineOn(){if(!this.ctx||this.eng)return;let t=this.ctx,e=this._noise(!0),i=t.createBiquadFilter(),n=t.createGain();i.type="bandpass",i.Q.value=.7,i.frequency.value=500;let s=t.createOscillator();s.type="sawtooth",s.frequency.value=90;let o=t.createGain();o.gain.value=.05;let a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=1200;let l=this._noise(!0),c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=160;let h=t.createGain();h.gain.value=0,e.connect(i),i.connect(n),s.connect(o),o.connect(a),a.connect(n),l.connect(c),c.connect(h),h.connect(n),n.gain.value=0,n.connect(this.master),e.start(),s.start(),l.start(),this.eng={n:e,f:i,g:n,o:s,lp:a,rum:l,rg:h}}engine(t,e,i){if(!this.eng)return;let n=this.ctx.currentTime,s=this.eng;s.g.gain.setTargetAtTime(.1+t*.2+(e?.16:0),n,.15),s.f.frequency.setTargetAtTime(300+t*900+(e?500:0)+i*.4,n,.2),s.o.frequency.setTargetAtTime(70+t*120,n,.2),s.rg.gain.setTargetAtTime(e?1.6:.4+t*.6,n,.3)}engineOff(){if(this.eng){try{this.eng.n.stop(),this.eng.o.stop(),this.eng.rum.stop()}catch{}this.eng.g.disconnect(),this.eng=null}}windOn(t=.05){if(!this.ctx||this.wind)return;let e=this.ctx,i=this._noise(!0),n=e.createBiquadFilter(),s=e.createGain(),o=e.createOscillator(),a=e.createGain();n.type="lowpass",n.frequency.value=420,s.gain.value=t,o.frequency.value=.13,a.gain.value=t*.6,o.connect(a),a.connect(s.gain),i.connect(n),n.connect(s),s.connect(this.master),i.start(),o.start(),this.wind={n:i,lfo:o,g:s}}windOff(){if(this.wind){try{this.wind.n.stop(),this.wind.lfo.stop()}catch{}this.wind.g.disconnect(),this.wind=null}}burst(t){if(!this.ctx)return;let e=this.t;this.nburst(this.out(t.gain||.4,t.pan||0,0,e),e,Object.assign({},t,{gain:1,decay:t.decay||.06}))}thump(t=60,e=.6,i=.25){if(!this.ctx)return;let n=this.t;this.osc(this.out(e,0,0,n),n,{f0:t*2,f1:t*.5,dur:i,gain:1})}launch(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.5,0,.5,t),t,{dur:.7,freq:2400,q:.3,type:"highpass",gain:1,attack:.03,decay:.8,sweepTo:700})}flare(){if(!this.ctx)return;let t=this.t;this.nburst(this.out(.3,0,.1,t),t,{dur:.04,freq:3200,q:1,gain:1,decay:.12})}hit(){this.beep(1900,.035,.11,"triangle")}radio(){if(!this.ctx)return;let t=this.t,e=this.out(.18,0,0,t);this.nburst(e,t,{dur:.05,freq:2200,q:1.5,gain:1,decay:.03}),this.osc(e,t+.06,{f0:1400,f1:1400,dur:.04,gain:.5,type:"square"})}hurt(){if(!this.ctx)return;let t=this.t,e=this.out(.7,0,0,t);this.osc(e,t,{f0:110,f1:40,dur:.18,gain:1}),this.nburst(e,t,{dur:.02,freq:400,q:.8,gain:.6,decay:.15,type:"lowpass"})}click(){this.beep(700,.025,.12,"square")}mag(t){if(!this.ctx)return;let e=this.t,i=this.out(.5,.15,.05,e);this.nburst(i,e,{dur:.01,freq:t?1300:2200,q:3,gain:1,decay:.05}),this.nburst(i,e+.05,{dur:.008,freq:t?900:3e3,q:4,gain:.7,decay:.04})}beep(t,e,i=.15,n="sine"){if(!this.ctx)return;let s=this.ctx,o=s.currentTime,a=s.createOscillator(),l=s.createGain();a.type=n,a.frequency.value=t,l.gain.setValueAtTime(i,o),l.gain.setValueAtTime(1e-4,o+e),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+e+.02)}tone(t,e){if(!this.ctx)return;let i=this.tones[t];if(e&&!i){let n=this.ctx,s=n.createOscillator(),o=n.createGain(),a=n.createOscillator(),l=n.createGain(),c={seek:[420,"triangle",.05,9],lock:[1050,"sine",.07,0],warn:[880,"square",.05,7]}[t];s.type=c[1],s.frequency.value=c[0],o.gain.value=c[2],c[3]&&(a.frequency.value=c[3],l.gain.value=c[2],a.connect(l),l.connect(o.gain),a.start()),s.connect(o),o.connect(this.master),s.start(),this.tones[t]={o:s,g:o,lfo:a,lfoOn:!!c[3]}}else if(!e&&i){try{i.o.stop(),i.lfoOn&&i.lfo.stop()}catch{}i.g.disconnect(),delete this.tones[t]}}silence(){for(let t in this.tones)this.tone(t,!1);this.engineOff(),this.windOff(),this.ctx&&(this.ears.frequency.cancelScheduledValues(this.t),this.ears.frequency.value=2e4,this.tinG.gain.cancelScheduledValues(this.t),this.tinG.gain.value=0)}};var Pt=(r,t,e,i)=>{let n=document.createElement(r);return t&&(n.className=t),i!==void 0&&(n.innerHTML=i),(e||document.body).appendChild(n),n},Ru=r=>Math.round(r*100)+"%",Ue=(r,t)=>{r._v!==t&&(r._v=t,r.textContent=t)},Cu={town:"town",farms:"farmland",ridge:"ridge",village:"desert village"},wx={day:"daylight",sunset:"sunset",fog:"fog"},jo=class{constructor(t,e){this.root=t,this.game=e,this.msg=Pt("div","msg",t),this.feed=Pt("div","feed",t),this.hit=Pt("div","hitmark",t,"<i></i><i></i><i></i><i></i>"),this.dmg=Pt("div","dmgdir",t),this.rotate=Pt("div","rotate",t,"Turn your phone<br>sideways"),this.msgT=0}clearMenus(){document.body.classList.remove("panel"),this.menu&&(this.menu.remove(),this.menu=null)}plate(t="",e=!1){return this.clearMenus(),document.body.classList.add("panel"),this.menu=Pt("div","menu"+(e?" dim":""),this.root),Pt("div","plate "+t,this.menu)}head(t,e,i){let n=Pt("div","head",t);i&&(Pt("i","",n,rn.back).onclick=i);let s=Pt("span","",n,e);return i&&(s.onclick=i),n}mainMenu(t){t=this.version=t||this.version;let e=this.game.settings,i=e.groundSetup,n=e.airSetup,s=this.plate();Pt("div","title",s,"Steel<br>Horizon");let o=(c,h,u)=>{Pt("div","mode",s,`<b>${c}</b><span>${h}</span>`).onclick=u};o("Ground battle",i.type==="conquest"?`Conquest, ${(i.cf??19)+1} against ${i.ce??20}, ${i.cmap==="town"?"town":"whole valley"}`:`${i.friends+1} against ${i.enemies}, ${Cu[i.map]||Cu.town}, ${wx[i.time]}${i.type==="waves"?", endless waves":""}`,()=>this.setup("ground")),o("Air battle",`${n.wingmen+1} against ${n.enemies}${n.type==="waves"?", endless waves":""}`,()=>this.setup("air")),o("Free flight","Take off and go anywhere",()=>this.game.start("free"));let a=Pt("div","links",s),l=()=>this.mainMenu();Pt("div","link",a,"Settings").onclick=()=>this.settings(l),Pt("div","link",a,"Move buttons").onclick=()=>this.editPick(l),Pt("div","link",a,"How to play").onclick=()=>this.help(l),Pt("div","version",this.menu,t)}opt(t,e,i,n,s){let o=Pt("div","opt",t);Pt("label","",o,e);let a=Pt("div","seg",o);for(let[l,c]of i){let h=Pt("div",n()===l?"on":"",a,c);h.onclick=()=>{s(l),[...a.children].forEach(u=>u.className=""),h.className="on"}}}setup(t){let e=this.game,i=t+"Setup",n=e.settings[i]=Object.assign(t==="ground"?{cmap:"valley",cf:19,ce:20,ct:200}:{},e.settings[i]),s=t==="ground",o=this.plate("wide");this.menu.classList.add(t),this.head(o,s?"Ground battle":"Air battle",()=>this.mainMenu());let a=Pt("div","opts",o),l=Pt("div","field",this.menu);Pt("div","cta start",this.menu,"Start battle").onclick=()=>e.start(t);let c=(m,x,g)=>{let p="",M=s?rn.soldier:rn.jet;for(let v=0;v<m;v++)p+=`<i class="${g&&v===m-1?"me":""}">${M}</i>`;for(let v=0;v<x;v++)p+=`<i class="res0">${M}</i>`;return p},h=(m,x,g,p)=>`<div class="army ${m}"><b>${x}<small>${p}${g?`, ${g} in reserve`:""}</small></b><div class="ranks">${c(x,Math.min(g,s?48-x:0),m==="us")}</div></div>`,u=()=>{if(s&&n.type==="conquest"){l.innerHTML=h("them",n.ce,0,`enemies, ${n.ct} strength`)+h("us",n.cf+1,0,`with you, ${n.ct} strength`);return}let m=s?n.friends:n.wingmen,x=s&&n.type==="battle"?n.tickets:0;l.innerHTML=h("them",n.enemies,n.enemies*x,n.type==="waves"?"in the first waves":"enemies")+h("us",m+1,m*x,m?"with you":"just you")},d=(m,x,g)=>this.opt(a,m,g,()=>n[x],p=>{let M=x==="type";n[x]=p,e.saveSettings(),M&&f(),u()}),f=()=>{a.innerHTML="";let m=s&&n.type==="conquest";s&&d("Battle type","type",[["conquest","Conquest"],["battle","One battle"],["waves","Waves"]]),m&&(d("Where","cmap",[["valley","Whole valley"],["town","Town"]]),d("Your side","cf",[[14,"15"],[19,"20"],[24,"25"],[29,"30"]]),d("Enemies","ce",[[15,"15"],[20,"20"],[25,"25"],[30,"30"]]),d("Length","ct",[[100,"Short"],[200,"Normal"],[400,"Long"]])),s&&!m&&d("Where","map",[["town","Town"],["farms","Farmland"],["ridge","Ridge"],["village","Desert village"]]),s||d("Battle type","type",[["battle","One battle"],["waves","Endless waves"]]),m||(s?(d("Your side","friends",[[0,"Alone"],[3,"3"],[7,"7"],[11,"11"],[15,"15"]]),d(n.type==="waves"?"Wave size":"Enemies","enemies",[[6,"6"],[12,"12"],[18,"18"],[24,"24"]]),n.type==="battle"&&d("Reserves","tickets",[[0,"None"],[1,"Some"],[3,"Many"]])):(d("Wingmen","wingmen",[[0,"None"],[1,"1"],[2,"2"],[4,"4"]]),d("Enemy jets","enemies",[[1,"1"],[2,"2"],[3,"3"],[5,"5"],[8,"8"]]))),d("Enemy skill","skill",[["easy","Easy"],["normal","Normal"],["hard","Hard"]]),s&&d("Conditions","time",[["day","Day"],["sunset","Sunset"],["fog","Fog"]])};f(),u()}endScreen(t,e,i,n,s){let o=this.plate("",!0);Pt("div","res "+(t?"":"bad"),o,t?"Victory":"Defeat");for(let[l,c]of e)Pt("div","stat",o,`<span>${l}</span><b>${c}</b>`);let a=Pt("div","links",o);Pt("div","link",a,"Change setup").onclick=n,Pt("div","link",a,"Main menu").onclick=s,Pt("div","cta start",this.menu,"Play again").onclick=i}settings(t){let e=this.game.settings,i=this.plate("wide",!!this.game.mode),n=()=>this.game.saveSettings();this.head(i,"Settings",t);let s=Pt("div","opts",i),o=(l,c,h)=>this.opt(s,l,h,()=>e[c],u=>{e[c]=u,n()}),a=(l,c,h,u)=>{let d=Pt("div","opt",s);Pt("label","",d,l);let f=Pt("div","rng",d),m=Pt("input","",f);m.type="range",m.min=h,m.max=u,m.step=.05,m.value=e[c];let x=Pt("span","",f,Ru(e[c]));m.oninput=()=>{e[c]=parseFloat(m.value),x.textContent=Ru(e[c]),n()}};Pt("div","group",s,"Aiming"),a("Sensitivity","sensitivity",.5,1.6),a("Recoil","recoil",0,1.5),o("Aim button","holdAim",[[!1,"Tap to switch"],[!0,"Hold"]]),Pt("div","group",s,"Flying"),o("Steer with","control",[["joystick","Joystick"],["tilt","Tilting the phone"]]),o("Stick up","invert",[[!1,"Nose down"],[!0,"Nose up"]]),Pt("div","group",s,"Screen and sound"),a("Button visibility","btnOpacity",.3,1),o("Graphics","quality",[["low","Smoother"],["high","Better looking"]]),o("Frame limit","fps",[[60,"60, cooler"],[120,"120, smoother"]]),a("Volume","volume",0,1)}help(t){let e=this.plate("full");this.head(e,"How to play",t);let i=(n,s)=>`<p><i>${rn[n]}</i><span>${s}</span></p>`;Pt("div","help",e,`<h3>On the ground</h3>
      <p>Move with the left stick and push it all the way up to sprint. Drag anywhere on the right to look around. Keep walking into a low wall or a window to climb over it. Houses are open: go in, use the stairs, shoot from the windows.</p>
      ${i("fire","Shoot. Keep holding and drag down to fight the recoil. There is a second one on the left.")}${i("aim","Aim down the sight. Much more accurate than firing from the hip.")}${i("crouch","Crouch. Smaller target, steadier gun, and it hides you behind low walls.")}${i("reload","Reload.")}${i("nade","Throw a grenade.")}
      <h3>Your squad</h3>${i("follow","Follow you.")}${i("hold","Stay and defend where you are standing.")}${i("move","Go to the spot you are aiming at.")}${i("revive","Hold next to a wounded squadmate to patch him up. If you go down, one of them comes for you.")}
      <h3>Conquest</h3><p>Stand near a flag to take the point. More soldiers there take it faster, and nobody can take it while both sides are equally strong. The numbers at the top are each army's strength: every loss costs 1, and the side with fewer points keeps losing more. At 0 it is over.</p><p>Tap the small round map to open the big one. After you die, choose where to go back in: the base, or any point of yours with no enemies near it.</p>
      <h3>In the air</h3>
      <p>The left stick (or tilting) steers. The slider on the right is the throttle, and past the yellow line is afterburner.</p>
      ${i("gun","Cannon. Put the circle a little ahead of the target.")}${i("msl","Missile. Keep a jet inside the dashed circle until the tone is steady, then fire.")}${i("flr","Flares. Drop them and turn hard when you get a missile warning.")}${i("tgt","Next target.")}${i("cam","Change the camera.")}${i("level","With tilt steering: makes the way you hold the phone now the new level.")}
      <p>To take off, go to full throttle and pull up gently at 160 knots. If you stall, push the nose down.</p>`)}pauseMenu(t,e){let i=this.plate("",!0),n=()=>this.pauseMenu(t,e);Pt("div","title",i,"Paused");let s=Pt("div","cmds",i);Pt("div","cta",s,"Resume").onclick=t,Pt("div","link",s,"Settings").onclick=()=>this.settings(n),Pt("div","link",s,"Move buttons").onclick=()=>this.edit(this.game.kind==="ground"?"ground":"jet",n),Pt("div","link",s,"Quit to main menu").onclick=e}editPick(t){let e=this.plate();this.head(e,"Move buttons",t);for(let[i,n,s]of[["ground","On the ground","Fire, aim, crouch, squad orders"],["jet","In the air","Cannon, missiles, flares, throttle"]])Pt("div","mode",e,`<b>${n}</b><span>${s}</span>`).onclick=()=>this.edit(i,()=>this.editPick(t))}edit(t,e){this.clearMenus(),document.body.classList.add("panel");let i=this.game.input,n=this.game.settings,s=this.menu=Pt("div","editor",this.root);i.setLayout(t),i.root.classList.add("editing");let o=i.items[t],a=Pt("div","edbar",s),l=Pt("div","nm",a,"Drag a button"),c=null,h=()=>n.layouts[t]=n.layouts[t]||{},u=g=>{if(!c)return;let p=c.e.getBoundingClientRect(),M=h()[c.key]=Object.assign({x:(p.x+p.width/2)/innerWidth,y:(p.y+p.height/2)/innerHeight,s:1},h()[c.key]);M.s=Math.min(1.8,Math.max(.6,+(M.s+g).toFixed(2))),i.applyLayout(n.layouts)};Pt("div","",a,"Smaller").onclick=()=>u(-.1),Pt("div","",a,"Bigger").onclick=()=>u(.1),Pt("div","",a,"Reset all").onclick=()=>{n.layouts[t]={},i.applyLayout(n.layouts)},Pt("div","ok",a,"Done").onclick=()=>{c&&c.e.classList.remove("sel"),i.root.classList.remove("editing"),i.setLayout("none"),this.game.saveSettings(),e()};let d=null,f=0,m=0;s.addEventListener("pointerdown",g=>{if(g.target!==s||d!==null)return;let p=null,M=1e9;for(let v of o){let y=v.e.getBoundingClientRect();if(!y.width)continue;let T=y.x+y.width/2,S=y.y+y.height/2,C=Math.abs(g.clientX-T)<y.width/2+10&&Math.abs(g.clientY-S)<y.height/2+10,A=Math.hypot(g.clientX-T,g.clientY-S);C&&A<M&&(M=A,p=v,f=T-g.clientX,m=S-g.clientY)}p&&(c&&c.e.classList.remove("sel"),c=p,c.e.classList.add("sel"),l.textContent=c.name,d=g.pointerId,s.setPointerCapture(d))}),s.addEventListener("pointermove",g=>{if(g.pointerId!==d)return;let p=c.e.getBoundingClientRect(),M=p.width/2,v=p.height/2,y=(S,C,A)=>Math.max(C,Math.min(A,S)),T=h()[c.key]=Object.assign({s:1},h()[c.key]);T.x=y(g.clientX+f,M,innerWidth-M)/innerWidth,T.y=y(g.clientY+m,v,innerHeight-v)/innerHeight,i.applyLayout(n.layouts)});let x=g=>{g.pointerId===d&&(d=null)};s.addEventListener("pointerup",x),s.addEventListener("pointercancel",x)}loading(t){t?this.load=Pt("div","loading",this.root,"Loading"):this.load&&(this.load.remove(),this.load=null)}message(t,e=2,i=""){this.msg.textContent=t,this.msg.className="msg show "+i,this.msgT=e}callout(t){let e=t.indexOf(":"),i=Pt("div","kf",this.feed,`<b>${t.slice(0,e)}</b> ${t.slice(e+1)}`);this.trim(i)}killfeed(t){this.trim(Pt("div","kf",this.feed,t))}trim(t){for(setTimeout(()=>t.remove(),4e3);this.feed.children.length>2;)this.feed.firstChild.remove()}hitmark(t){this.hit.className="hitmark show"+(t?" head":""),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hit.className="hitmark",120)}damageDir(t,e){let i=Math.atan2(t.x,t.z)-e;this.dmg.style.transform=`translate(-50%,-50%) rotate(${-i*180/Math.PI}deg)`,this.dmg.classList.add("show"),clearTimeout(this._dt),this._dt=setTimeout(()=>this.dmg.classList.remove("show"),700)}tick(t){this.msgT>0&&(this.msgT-=t,this.msgT<=0&&(this.msg.className="msg"))}makeRadar(t,e){let i=Pt("canvas","radar",t),n=280,s=n/2,o=s-4;i.width=i.height=n;let a=i.getContext("2d"),l=["#8cc8f5","#ff8068","#f6b91a"];return(c,h,u,d,f)=>{a.clearRect(0,0,n,n),a.save(),a.beginPath(),a.arc(s,s,o,0,7),a.clip(),a.fillStyle="rgba(16,22,25,0.55)",a.fillRect(0,0,n,n);let m=o/e;if(u){a.save(),a.translate(s,s),a.rotate(h),a.scale(m,m);let p=e*1.05,M=u.img;if(M){let v=M.width/u.size;a.globalAlpha=.8,a.drawImage(M,(d.x-p+u.size/2)*v,(d.z-p+u.size/2)*v,2*p*v,2*p*v,-p,-p,2*p,2*p),a.globalAlpha=1}a.fillStyle=M?"rgba(238,241,238,0.88)":"rgba(238,241,238,0.38)";for(let v of u.prints){let y=v.x0-d.x,T=v.z0-d.z;Math.abs(y)<e*1.2&&Math.abs(T)<e*1.2&&a.fillRect(y,T,v.x1-v.x0,v.z1-v.z0)}a.restore()}else{a.strokeStyle="rgba(185,255,206,0.3)",a.lineWidth=2;for(let p of[.33,.67])a.beginPath(),a.arc(s,s,o*p,0,7),a.stroke()}a.fillStyle="rgba(238,241,238,0.1)",a.beginPath(),a.moveTo(s,s),a.arc(s,s,o,-Math.PI/2-.62,-Math.PI/2+.62),a.fill();let x=Math.sin(h),g=Math.cos(h);if(f)for(let p of f){let M=p.x-d.x,v=p.z-d.z,y=(M*g-v*x)*m,T=(M*x+v*g)*m,S=Math.hypot(y,T),C=o-17;a.strokeStyle=a.fillStyle=p.owner===0?l[0]:p.owner===1?l[1]:"#eef1ee",S<C+p.r*m&&(a.lineWidth=3,a.beginPath(),a.arc(s+y,s+T,p.r*m,0,7),a.stroke()),S>C&&(y*=C/S,T*=C/S),a.beginPath(),a.arc(s+y,s+T,15,0,7),a.fill(),a.fillStyle="#182024",a.font='800 24px "Barlow Condensed", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(p.id,s+y,s+T+1)}for(let p of c){let M=(p.dx*g-p.dz*x)*m,v=(p.dx*x+p.dz*g)*m,y=Math.hypot(M,v),T=o-10;y>T&&(M*=T/y,v*=T/y),a.fillStyle=l[p.team],a.beginPath(),a.arc(s+M,s+v,p.team===2?6:8,0,7),a.fill()}a.fillStyle="#fff",a.beginPath(),a.moveTo(s,s-13),a.lineTo(s-9,s+10),a.lineTo(s,s+5),a.lineTo(s+9,s+10),a.fill(),a.restore(),a.strokeStyle="rgba(238,241,238,0.5)",a.lineWidth=3,a.beginPath(),a.arc(s,s,o,0,7),a.stroke()}}mapScreen(t){let e=Pt("div","mapscr",this.root),i=Pt("div","mapbox",e),n=Pt("canvas","",i),s=n.getContext("2d"),o=Pt("div","mapside",e),a=n.width=n.height=760,l=a/(2*t.view),c=S=>(S+t.view)*l;document.body.classList.add("mapopen"),Pt("div","maph",o,t.spawn?"Where do you go in?":"Battle map");let h=Pt("div","maplist",o),u=Pt("div","cta",o,t.spawn?"Go":"Back to the fight"),d={},f={},m=["#8cc8f5","#ff8068","#eef1ee"],x=null,g=0,p=t.state(),M=S=>{!t.spawn||p.points.find(A=>A.id===S)&&!t.state().points.find(A=>A.id===S).ok||(x=S,T(!0))},v=t.spawn?[{id:"base",name:"Base",x:p.base.x,z:p.base.z},...p.points]:p.points;for(let S of v){let C=d[S.id]=Pt("div","maprow",h,`<b>${S.id==="base"?"":S.id}</b><span>${S.name}</span><em></em>`);C.onclick=()=>M(S.id);let A=f[S.id]=Pt("div","pin",i,S.id==="base"?"Base":S.id);A.style.left=c(S.x)/a*100+"%",A.style.top=c(S.z)/a*100+"%",A.onclick=()=>M(S.id)}u.onclick=()=>t.done(x);let y=document.createElement("canvas");y.width=y.height=a;{let S=y.getContext("2d"),C=t.map.img,A=C.width/t.map.size;S.drawImage(C,(t.map.size/2-t.view)*A,(t.map.size/2-t.view)*A,2*t.view*A,2*t.view*A,0,0,a,a),S.fillStyle="rgba(238,241,238,.9)";for(let b of t.map.prints)S.fillRect(c(b.x0),c(b.z0),Math.max(1.5,(b.x1-b.x0)*l),Math.max(1.5,(b.z1-b.z0)*l))}let T=S=>{let C=performance.now();if(!S&&C-g<200)return;g=C;let A=t.state();s.drawImage(y,0,0);for(let b of A.points)s.lineWidth=4,s.strokeStyle=m[b.owner<0?2:b.owner],s.beginPath(),s.arc(c(b.x),c(b.z),b.r*l,0,7),s.stroke(),s.globalAlpha=.22,s.fillStyle=s.strokeStyle,s.fill(),s.globalAlpha=1;for(let b of A.units)s.fillStyle=m[b.team],s.strokeStyle="#182024",s.lineWidth=1.5,s.beginPath(),s.arc(c(b.x),c(b.z),5.5,0,7),s.fill(),s.stroke();if(A.me&&(s.save(),s.translate(c(A.me.x),c(A.me.z)),s.rotate(-A.me.yaw),s.fillStyle="#f6b91a",s.strokeStyle="#182024",s.lineWidth=2,s.beginPath(),s.moveTo(0,-15),s.lineTo(-10,11),s.lineTo(0,6),s.lineTo(10,11),s.closePath(),s.fill(),s.stroke(),s.restore()),t.spawn&&(!x||x!=="base"&&!A.points.find(b=>b.id===x).ok)){let b=A.points.filter(_=>_.ok);x=b.length?b.sort((_,R)=>Math.hypot(_.x,_.z)-Math.hypot(R.x,R.z))[0].id:"base"}for(let b of v){let _=A.points.find(B=>B.id===b.id),R=_?_.owner:0,U=_?_.fight?"Fighting":_.owner===0?t.spawn&&!_.ok?"Enemies near":"Ours":_.owner===1?"Enemy":"Nobody":"Always free",k=" o"+R+(t.spawn&&x===b.id?" sel":"")+(t.spawn&&_&&!_.ok?" no":"");d[b.id].className="maprow"+k,Ue(d[b.id].lastChild,U),f[b.id].className="pin"+k}t.spawn&&(Ue(u,A.wait>0?"Go in "+Math.ceil(A.wait):"Go"),u.classList.toggle("wait",A.wait>0))};return T(!0),{tick:()=>T(!1),remove:()=>{document.body.classList.remove("mapopen"),e.remove()}}}airHud(){let t=Pt("div","hud air",this.root),e='<s class="hz" style="top:0"></s>';for(let h=10;h<=80;h+=10)e+=`<s data-d="${h}" data-y="${-h}"></s><s class="neg" data-d="-${h}" data-y="${h}"></s>`;t.innerHTML=`<div class="ladder"><div data-k="lad">${e}</div></div><div class="seeker"></div>
      <div class="tape left"><b data-k="speed"></b><span>knots</span><span data-k="g"></span></div><div class="tape right"><b data-k="alt"></b><span>metres</span></div>
      <div class="hdg" data-k="hdg"></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div><div class="bandits" data-k="ban"></div><div class="kills" data-k="kills"></div>
      <div class="warnbox" data-k="warn"></div><div class="pipper" data-k="pip"></div><div class="fpm" data-k="fpm"><i></i></div>`;let i={};t.querySelectorAll("[data-k]").forEach(h=>i[h.dataset.k]=h);let n=this.makeRadar(t,6e3),s=[],o=this.game.input.jb,a=[...i.lad.querySelectorAll("[data-y]")],l=0,c=(h,u)=>{h.style.display=u.behind?"none":"",h.style.transform=`translate(${u.x}px,${u.y}px)`};return{set:h=>{Ue(i.speed,h.speed),Ue(i.alt,h.alt),Ue(i.hdg,String(h.hdg).padStart(3,"0")),Ue(i.g,h.g+" G"),o.gun.count(h.ammo),o.msl.count(h.msl),o.flr.count(h.flr),Ue(i.kills,h.kills?h.kills+(h.kills===1?" kill":" kills"):""),Ue(i.ban,h.wave?"Wave "+h.wave:h.left>0?h.left+(h.left===1?" bandit left":" bandits left"):""),i.hp.style.width=h.hp+"%",i.hpb.className="bar"+(h.hp<40?" low":"");let u=h.warn?"Missile":h.pullup?"Pull up":h.stall?"Stall":"";Ue(i.warn,u),i.warn.className="warnbox"+(u?" on":"")},ladder:(h,u,d)=>{if(Math.abs(d-l)>.05){l=d;for(let f of a)f.style.top=f.dataset.y*d+"px"}i.lad.style.transform=`rotate(${h}rad) translateY(${u*d}px)`},pipper:h=>c(i.pip,h),fpm:h=>c(i.fpm,h),targets:h=>{for(;s.length<h.length;)s.push(Pt("div","tbox",t,"<span></span>"));s.forEach((u,d)=>{let f=h[d];if(!f){u.style.display="none";return}u.style.display="";let m=f.x,x=f.y,g=innerWidth,p=innerHeight,M=f.behind||m<0||x<0||m>g||x>p;if(M){let v=m-g/2,y=x-p/2;f.behind&&(v=-v,y=-y);let T=Math.atan2(y,v);m=g/2+Math.cos(T)*p*.58,x=p/2+Math.sin(T)*p*.34,u.style.setProperty("--a",T+Math.PI/2+"rad")}u.className="tbox"+(M?" off":"")+(f.lock===2?" locked":f.lock===1?" seek":"")+(f.sel?" sel":"")+(f.dead?" dead":""),u.style.transform=`translate(${m}px,${x}px)`,Ue(u.firstChild,(f.dist/1e3).toFixed(1)+" km")})},radar:n,remove:()=>t.remove()}}groundHud(){let t=Pt("div","hud gnd",this.root),e="";for(let l=-360;l<=720;l+=15){let c=(l%360+360)%360,h={0:"N",90:"E",180:"S",270:"W"}[c];e+=`<span class="${h?"cdl":c%45?"tk":""}">${h||(c%45?"":c)}</span>`}t.innerHTML=`<div class="vignette" data-k="vig"></div><div class="suppfx" data-k="sup"></div>
      <div class="xhair" data-k="x"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="compass"><div class="cstrip" data-k="strip">${e}</div><div class="cmark"></div></div>
      <div class="force" data-k="force"><span class="u" data-k="us"></span><div><i data-k="ub"></i><i data-k="tb"></i></div><span class="t" data-k="them"></span></div>
      <div class="pts" data-k="pts"></div><div class="capb" data-k="cap"><span data-k="capt"></span><div class="bar"><i data-k="capf"></i></div></div>
      <div class="roster" data-k="ros"></div><div class="kills" data-k="kills"></div>
      <div class="vitals"><div class="row"><b data-k="ammo"></b><small data-k="res"></small></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div></div>
      <div class="relbar bar" data-k="rel"><i data-k="relf"></i></div>
      <div class="downbox" data-k="down"><b data-k="dt"></b><span data-k="ds"></span></div>`;let i={};t.querySelectorAll("[data-k]").forEach(l=>i[l.dataset.k]=l);let n=this.makeRadar(t,110),s=[],o=[],a=this.game.input.gb;return{set:l=>{if(i.x.style.setProperty("--s",Math.min(60,l.spread)+"px"),i.x.style.display=l.ads||l.dead||l.downed?"none":"",i.strip.style.transform=`translateX(${-(l.heading+360)*(40/15)}px)`,Ue(i.ammo,l.ammo),Ue(i.res,l.reserve),i.ammo.className=l.ammo<=6?"low":"",a.nade.count(l.nades),a.crouch.icon(l.crouch?"stand":"crouch"),a.ads.e.classList.toggle("cur",l.ads),i.hp.style.width=l.hp+"%",i.hpb.className="bar"+(l.hp<35?" low":""),i.force.className="force"+(l.battle?"":" wv"),l.battle?(Ue(i.us,l.battle.us),Ue(i.them,l.battle.them),i.ub.style.flex=l.battle.us,i.tb.style.flex=l.battle.them):(Ue(i.us,"Wave "+l.wave),Ue(i.them,l.enemies+" left")),Ue(i.kills,l.kills?l.kills+(l.kills===1?" kill":" kills"):""),a.map.e.style.display=l.cq?"":"none",l.cq){let d=l.cq.points.map(f=>`<b class="o${f.owner}${f.n[0]&&f.n[1]?" hot":""}">${f.id}</b>`).join("");i.pts._h!==d&&(i.pts._h=d,i.pts.innerHTML=d)}let c=l.cq&&l.cq.here;if(i.cap.style.display=c&&!(c.owner===0&&c.p>=1)?"":"none",c){let d=c.n;Ue(i.capt,d[0]&&d[1]?d[0]>d[1]?`Pushing them out of ${c.name}`:d[0]<d[1]?`Outnumbered at ${c.name}`:`Fighting over ${c.name}`:`Taking ${c.name}`),i.capf.style.width=Math.abs(c.p)*100+"%",i.capf.style.background=c.p<0?"var(--them)":"var(--us)"}let h=l.revProg>0?l.revProg:l.reload;i.rel.style.display=h>0?"":"none",h>0&&(i.relf.style.width=h*100+"%"),i.vig.style.opacity=l.dead?.85:l.downed?.75:Math.max(0,(60-l.hp)/60)*.8,i.sup.style.opacity=Math.min(.9,l.supp*1.1),i.down.style.display=l.downed?"":"none",l.downed&&(Ue(i.dt,"Wounded, "+l.bleed+" s"),Ue(i.ds,l.beingRevived?"You are being patched up":"Hold on, a squadmate is coming"));let u=l.roster.map(d=>`<div class="rm ${d.state}">${d.name}</div>`).join("");i.ros._h!==u&&(i.ros._h=u,i.ros.innerHTML=u)},radar:n,points:l=>{for(;o.length<l.length;)o.push(Pt("div","ptm",t,"<b></b><span></span>"));o.forEach((c,h)=>{let u=l[h],d=!u||u.behind||u.d<25;c.style.display=d?"none":"",!d&&(c.className="ptm o"+u.owner,c.style.transform=`translate(${u.x}px,${u.y}px)`,Ue(c.firstChild,u.id),Ue(c.lastChild,u.d+" m"))})},markers:l=>{for(;s.length<l.length;)s.push(Pt("div","cmk",t,"<span></span>"));s.forEach((c,h)=>{let u=l[h];if(!u||u.behind){c.style.display="none";return}c.style.display="",c.style.opacity=u.a,c.className="cmk"+(u.order?" ord":""),c.style.transform=`translate(${u.x}px,${u.y}px)`,Ue(c.firstChild,u.d+" m")})},remove:()=>t.remove()}}};function Ls(r=1){let t=new Uint8Array(512),e=new Uint8Array(256);for(let h=0;h<256;h++)e[h]=h;let i=r>>>0||1,n=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let h=255;h>0;h--){let u=Math.floor(n()*(h+1)),d=e[h];e[h]=e[u],e[u]=d}for(let h=0;h<512;h++)t[h]=e[h&255];let s=(h,u,d)=>{switch(h&7){case 0:return u+d;case 1:return-u+d;case 2:return u-d;case 3:return-u-d;case 4:return u;case 5:return-u;case 6:return d;default:return-d}},o=h=>h*h*h*(h*(h*6-15)+10);function a(h,u){let d=Math.floor(h)&255,f=Math.floor(u)&255,m=h-Math.floor(h),x=u-Math.floor(u),g=o(m),p=o(x),M=t[t[d]+f],v=t[t[d]+f+1],y=t[t[d+1]+f],T=t[t[d+1]+f+1],S=s(M,m,x)+g*(s(y,m-1,x)-s(M,m,x)),C=s(v,m,x-1)+g*(s(T,m-1,x-1)-s(v,m,x-1));return(S+p*(C-S))*.7071}function l(h,u,d=5,f=2,m=.5){let x=1,g=1,p=0,M=0;for(let v=0;v<d;v++)p+=x*a(h*g,u*g),M+=x,x*=m,g*=f;return p/M}function c(h,u,d=5){let f=1,m=1,x=0,g=0;for(let p=0;p<d;p++){let M=1-Math.abs(a(h*m,u*m));x+=f*M*M,g+=f,f*=.5,m*=2}return x/g}return{noise:a,fbm:l,ridged:c,rnd:n}}function Wn(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sx(){let r=document.createElement("canvas");r.width=r.height=64;let t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ki(r)}var Qo=class{constructor(t,e,i){this.max=t,this.n=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.rgb=new Float32Array(t*3),this.drag=new Float32Array(t),this.rise=new Float32Array(t);let n=new Ee;n.setAttribute("position",new ge(this.pos,3).setUsage(Fo)),n.setAttribute("color",new ge(this.col,4).setUsage(Fo)),n.setAttribute("size",new ge(this.size,1).setUsage(Fo));let s=new ai({uniforms:{map:{value:i},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform sampler2D map; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }",transparent:!0,depthWrite:!1,blending:e?_n:xn});this.points=new _o(n,s),this.points.frustumCulled=!1,n.setDrawRange(0,0)}emit(t,e,i,n,s,o,a=1,l=.5,c=0){let h=this.n<this.max?this.n++:Math.floor(Math.random()*this.max);this.pos[h*3]=t.x,this.pos[h*3+1]=t.y,this.pos[h*3+2]=t.z,this.vel[h*3]=e.x,this.vel[h*3+1]=e.y,this.vel[h*3+2]=e.z,this.life[h]=0,this.maxLife[h]=i,this.s0[h]=n,this.s1[h]=s,this.a0[h]=a,this.rgb[h*3]=o.r,this.rgb[h*3+1]=o.g,this.rgb[h*3+2]=o.b,this.drag[h]=l,this.rise[h]=c}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){this.copy(this.n-1,e),this.n--;continue}let n=Math.exp(-this.drag[e]*t);this.vel[e*3]*=n,this.vel[e*3+1]=this.vel[e*3+1]*n+this.rise[e]*t,this.vel[e*3+2]*=n,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let s=this.life[e]/this.maxLife[e];this.size[e]=this.s0[e]+(this.s1[e]-this.s0[e])*s,this.col[e*4]=this.rgb[e*3],this.col[e*4+1]=this.rgb[e*3+1],this.col[e*4+2]=this.rgb[e*3+2],this.col[e*4+3]=this.a0[e]*(1-s)*Math.min(1,s*12+.3),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=i.attributes.size.needsUpdate=!0}copy(t,e){for(let i=0;i<3;i++)this.pos[e*3+i]=this.pos[t*3+i],this.vel[e*3+i]=this.vel[t*3+i],this.rgb[e*3+i]=this.rgb[t*3+i];this.life[e]=this.life[t],this.maxLife[e]=this.maxLife[t],this.s0[e]=this.s0[t],this.s1[e]=this.s1[t],this.a0[e]=this.a0[t],this.drag[e]=this.drag[t],this.rise[e]=this.rise[t]}clear(){this.n=0,this.points.geometry.setDrawRange(0,0)}},Ds=class{constructor(t,e,i){this.max=t,this.list=[];let n=new Le(i,i,1);n.translate(0,0,.5),this.mesh=new ci(n,new ii({color:e,transparent:!0,opacity:.95,blending:_n,depthWrite:!1,fog:!1}),t),this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new le,this.q=new Pe,this.s=new I,this.z=new I(0,0,-1)}sync(t){let e=0;for(let i of t){if(!i.tracer||e>=this.max)continue;let n=i.vel.length();n<1||(this.q.setFromUnitVectors(this.z,this.s.copy(i.vel).divideScalar(n)),this.s.set(1,1,Math.min(i.len||30,n*.03)),this.m.compose(i.pos,this.q,this.s),this.mesh.setMatrixAt(e++,this.m))}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}},Us=class{constructor(t){let e=Sx();this.fire=new Qo(2500,!0,e),this.smoke=new Qo(3e3,!1,e),t.add(this.smoke.points,this.fire.points),this.tmp=new I,this.c=new Gt,this.shake=0,this.debMax=180,this.deb=[],this.debMesh=new ci(new Le(1,1,1),new pe({color:3814704}),this.debMax),this.debMesh.count=0,this.debMesh.frustumCulled=!1,t.add(this.debMesh),this.m4=new le,this.q=new Pe,this.e=new He,this.sv=new I;let i=new Ro(.82,1,40);i.rotateX(-Math.PI/2),this.rings=[];for(let c=0;c<6;c++){let h=new $t(i,new ii({color:16773853,transparent:!0,opacity:0,depthWrite:!1,side:Ye,fog:!1}));h.visible=!1,t.add(h),this.rings.push({m:h,t:1,max:1,size:1})}let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(15,12,10,0.95)"),o.addColorStop(.55,"rgba(25,20,16,0.7)"),o.addColorStop(1,"rgba(30,25,20,0)"),s.fillStyle=o,s.fillRect(0,0,64,64);let a=new ki(n),l=new li(1,1);l.rotateX(-Math.PI/2),this.scorch=[],this.scorchI=0;for(let c=0;c<24;c++){let h=new $t(l,new ii({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.visible=!1,t.add(h),this.scorch.push(h)}}setGround(t){this.groundFn=t}addShake(t,e,i){let n=t.distanceTo(i);this.shake=Math.min(1.5,this.shake+e*30/(10+n*n*.05))}setScale(t,e){let i=t/(2*Math.tan(e*Math.PI/360));this.fire.points.material.uniforms.scale.value=i,this.smoke.points.material.uniforms.scale.value=i}update(t){this.fire.update(t),this.smoke.update(t),this.shake*=Math.exp(-t*4);let e=0;for(let i=this.deb.length-1;i>=0;i--){let n=this.deb[i];if(n.life-=t,n.life<=0){this.deb.splice(i,1);continue}if(n.vel.y-=9.81*t,n.pos.addScaledVector(n.vel,t),n.rot.x+=n.spin.x*t,n.rot.y+=n.spin.y*t,this.groundFn){let s=this.groundFn(n.pos.x,n.pos.z)+n.s*.4;n.pos.y<s&&(n.pos.y=s,n.vel.y*=-.3,n.vel.x*=.5,n.vel.z*=.5,n.spin.multiplyScalar(.5))}}for(let i of this.deb){if(e>=this.debMax)break;this.e.set(i.rot.x,i.rot.y,0),this.q.setFromEuler(this.e),this.sv.setScalar(i.s*Math.min(1,i.life*2)),this.m4.compose(i.pos,this.q,this.sv),this.debMesh.setMatrixAt(e++,this.m4)}this.debMesh.count=e,this.debMesh.instanceMatrix.needsUpdate=!0;for(let i of this.rings){if(i.t>=i.max){i.m.visible=!1;continue}i.t+=t;let n=i.t/i.max;i.m.scale.setScalar(i.size*(.5+n*9)),i.m.material.opacity=.55*(1-n)*(1-n)}}clear(){this.fire.clear(),this.smoke.clear(),this.deb.length=0,this.debMesh.count=0}rand(t,e){return t.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)}explosion(t,e=1,i=null,n={}){let s=this.tmp,o=this.c,a=n.ground;o.setRGB(1,.92,.75),this.fire.emit(t,s.set(0,0,0),.12,18*e,30*e,o,1,0);for(let l=0;l<30*e;l++)this.rand(s,46*e),a&&(s.y=Math.abs(s.y)*.8),i&&s.addScaledVector(i,.3),o.setHSL(.05+Math.random()*.07,1,.45+Math.random()*.25),this.fire.emit(t,s,.35+Math.random()*.5,3.5*e,11*e,o,1,3.2);for(let l=0;l<16*e;l++)this.rand(s,170*e),a&&(s.y=Math.abs(s.y)),o.setRGB(1,.78,.4),this.fire.emit(t,s,.45+Math.random()*.4,.9,.3,o,1,1.2,-9);for(let l=0;l<22*e;l++){this.rand(s,22*e),a&&(s.y=Math.abs(s.y)*.6+4*e),i&&s.addScaledVector(i,.15);let c=.12+Math.random()*.18;o.setRGB(c,c*.95,c*.9),this.smoke.emit(t,s,4+Math.random()*5,5*e,22*e,o,.8,.9,1.6)}if(a){for(let u=0;u<26*e;u++){let d=Math.random()*Math.PI*2,f=(20+Math.random()*18)*e;s.set(Math.cos(d)*f,1+Math.random()*2,Math.sin(d)*f),o.setRGB(.55,.5,.42),this.smoke.emit(t,s,2.5+Math.random()*2,2.5*e,10*e,o,.55,2.2,.3)}for(let u=0;u<14*e&&this.deb.length<this.debMax;u++)this.deb.push({pos:t.clone(),vel:this.rand(new I,26*e).setY((8+Math.random()*16)*e),rot:new I(Math.random()*6,Math.random()*6,0),spin:this.rand(new I,18),s:.12+Math.random()*.35*e,life:4+Math.random()*3});let l=this.rings.find(u=>u.t>=u.max)||this.rings[0];l.t=0,l.max=.45,l.size=e,l.m.position.set(t.x,t.y+.3,t.z),l.m.visible=!0;let c=this.scorch[this.scorchI++%this.scorch.length],h=this.groundFn?this.groundFn(t.x,t.z):t.y;c.position.set(t.x,h+.06,t.z),c.scale.setScalar(5*e+Math.random()*2),c.rotation.y=Math.random()*6,c.visible=!0}n.cam&&this.addShake(t,e,n.cam)}smallBlast(t,e=1){let i=this.tmp,n=this.c;for(let s=0;s<10;s++)this.rand(i,8*e),n.setHSL(.07,1,.55),this.fire.emit(t,i,.25,1.2*e,3*e,n,1,3);for(let s=0;s<12;s++)this.rand(i,5*e),i.y=Math.abs(i.y),n.setRGB(.35,.32,.28),this.smoke.emit(t,i,1.6,1.5*e,6*e,n,.7,1.5,.8)}smokeScreen(t,e){for(let i=0;i<3;i++){let n=Math.random()*6.283,s=Math.sqrt(Math.random())*e*.75,o=.72+Math.random()*.14;this.c.setRGB(o,o,o),this.sv.set(t.x+Math.cos(n)*s,t.y+.5+Math.random()*e*.45,t.z+Math.sin(n)*s),this.smoke.emit(this.sv,this.rand(this.tmp,.7),5.5,e*1.3,e*2.3,this.c,1.5,.6,.05)}}trailSmoke(t,e,i=.5,n=.85){this.c.setRGB(n,n,n),this.smoke.emit(t,this.rand(this.tmp,1.5),2.2,e,e*3.5,this.c,i,.5,.5)}trailFire(t,e){this.c.setHSL(.08,1,.6),this.fire.emit(t,this.rand(this.tmp,3),.18,e,e*.4,this.c,1,1)}flareGlow(t){this.c.setRGB(1,.85,.6),this.fire.emit(t,this.rand(this.tmp,2),.12,6,2,this.c,1,1)}dust(t,e=1,i="dirt"){let n=this.tmp,s=i==="wall"?[.72,.68,.6]:[.5,.44,.34];for(let o=0;o<6;o++)this.rand(n,3*e),n.y=Math.abs(n.y)*1.8,this.c.setRGB(s[0],s[1],s[2]),this.smoke.emit(t,n,.7+Math.random()*.5,.2*e,1*e,this.c,.65,3,-2);for(let o=0;o<3;o++)this.rand(n,6*e),n.y=Math.abs(n.y)*2+2,this.c.setRGB(s[0]*.7,s[1]*.7,s[2]*.7),this.fire.points&&this.smoke.emit(t,n,.5,.08*e,.08*e,this.c,1,.5,-9.8)}spark(t){for(let e=0;e<4;e++)this.rand(this.tmp,8),this.c.setRGB(1,.8,.4),this.fire.emit(t,this.tmp,.15,.25,.1,this.c,1,2)}blood(t){for(let e=0;e<5;e++)this.rand(this.tmp,2.5),this.c.setRGB(.45,.04,.03),this.smoke.emit(t,this.tmp,.5,.15,.5,this.c,.9,3,-6)}muzzle(t,e=1,i=null,n=!0){this.c.setRGB(1,.78,.4),this.fire.emit(t,this.tmp.set(0,0,0),.045,.55*e,.9*e,this.c,1,0),i&&(this.c.setRGB(1,.6,.25),this.fire.emit(t,this.tmp.copy(i).multiplyScalar(6),.04,.35*e,.5*e,this.c,1,0)),n&&(this.c.setRGB(.6,.6,.6),this.smoke.emit(t,this.rand(this.tmp,.6).setY(.5),.8,.16*e,.6*e,this.c,.25,1.5,.4))}};var on=9.81,Ex=1.94384,_e={x:-1800,z:1200,len:2600,wid:45,h:40},ze=(r,t,e)=>r<t?t:r>e?e:r,Iu=(r,t,e)=>{let i=ze((e-r)/(t-r),0,1);return i*i*(3-2*i)},Oe=new I,Oi=new I,qn=new I,ui=new Pe,ea=new Pe,Pu=new I(1,0,0),ta=new I(0,1,0),Tx=new I(0,0,1),vr=class{constructor(t,e,i,n=i?0:1){this.mode=t,this.isPlayer=i,this.team=n,this.mesh=Mu(e),t.scene.add(this.mesh),this.pos=new I,this.vel=new I,this.q=new Pe,this.fwd=new I,this.up=new I,this.right=new I,this.inp={pitch:0,roll:0,yaw:0,throttle:.75},this.reset()}reset(){this.hp=100,this.alive=!0,this.dead=!1,this.deadT=0,this.grounded=!1,this.missiles=6,this.flares=30,this.ammo=510,this.gunT=0,this.flareT=0,this.g=1,this.stall=!1,this.spin=new I,this.mesh.visible=!0,this.mesh.userData.missiles.forEach(t=>t.visible=!0),this.lastHitBy=null,this.smokeT=0}place(t,e,i){this.pos.copy(t),this.q.setFromAxisAngle(ta,e),this.updateAxes(),this.vel.copy(this.fwd).multiplyScalar(i),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q)}updateAxes(){this.fwd.set(0,0,-1).applyQuaternion(this.q),this.up.set(0,1,0).applyQuaternion(this.q),this.right.set(1,0,0).applyQuaternion(this.q)}get speed(){return this.vel.length()}groundAt(t,e){return Math.max(this.mode.terrain.height(t,e),0)}physics(t){let e=this.inp,i=Math.max(this.speed,.1),n=ze((i-45)/70,0,1);this.stall=!this.grounded&&i<58;let s=e.pitch,o=e.roll,a=e.yaw;this.dead&&(s=.2,o=this.spin.x,a=.3);let l=this.grounded?s*1.2:s*Math.min(1.4*(.3+.7*n),9.5*on/i),c=-o*3.3*(.35+.65*n),h=-a*.4*(.3+.7*n);if(this.grounded?(ui.setFromAxisAngle(ta,(-o*.5+-a*.4)*ze(i/30,0,1)*t),this.q.premultiply(ui),s>0&&i>70&&(ui.setFromAxisAngle(Pu,l*.5*t),this.q.multiply(ui))):(ui.setFromAxisAngle(Pu,l*t),this.q.multiply(ui),ui.setFromAxisAngle(Tx,c*t),this.q.multiply(ui),ui.setFromAxisAngle(ta,h*t),this.q.multiply(ui)),this.updateAxes(),!this.grounded){let v=Oe.copy(this.vel).divideScalar(i),y=(this.stall?1.6:.25)*t;ui.setFromUnitVectors(this.fwd,v),ea.identity().slerp(ui,ze(y,0,1)),this.q.premultiply(ea)}this.q.normalize(),this.updateAxes();let u=e.throttle>.92&&!this.dead,d=this.dead?0:Math.min(e.throttle,.92)/.92*6.8+(u?5.2:0),f=74e-6*i*i*(this.grounded&&e.throttle<.05?3:1),m=Oi.copy(this.vel);this.vel.addScaledVector(this.fwd,d*t),this.vel.addScaledVector(Oe.copy(this.vel).normalize(),-f*t),this.grounded||(this.vel.y-=on*t,this.dead||this.vel.addScaledVector(this.up,on*Math.max(0,this.up.y)*n*n*t));let x=this.vel.length();if(x>1&&!this.grounded){let v=Oe.copy(this.vel).divideScalar(x),y=Math.acos(ze(v.dot(this.fwd),-1,1)),T=(this.dead?.2:3.2)*n*n+.05,S=Math.min(y,y*(1-Math.exp(-T*t)));y>1e-5&&(qn.crossVectors(v,this.fwd).normalize(),ui.setFromAxisAngle(qn,S),this.vel.applyQuaternion(ui),this.vel.multiplyScalar(1-S*.12))}let g=m.sub(this.vel).multiplyScalar(-1/t);if(g.y+=on,this.g+=(g.dot(this.up)/on-this.g)*ze(t*6,0,1),this.grounded){let v=this.vel.dot(this.fwd),y=e.throttle<.05?6:.4,T=Math.max(0,v-Math.sign(v)*y*t);this.vel.copy(this.fwd).multiplyScalar(T),this.vel.y=Math.max(0,this.vel.y);let S=new He().setFromQuaternion(this.q,"YXZ");S.z*=Math.exp(-6*t),S.x<0&&(S.x=0),this.q.setFromEuler(S),S.x>.06&&T>75&&(this.grounded=!1)}this.pos.addScaledVector(this.vel,t);let p=this.groundAt(this.pos.x,this.pos.z),M=1.7;if(this.pos.y<p+M){let v=Math.abs(this.pos.x-_e.x)<_e.wid/2+5&&Math.abs(this.pos.z-_e.z)<_e.len/2,y=new He().setFromQuaternion(this.q,"YXZ");!this.dead&&v&&this.vel.y>-7&&Math.abs(y.z)<.4&&y.x>-.08&&y.x<.4?(this.pos.y=p+M,this.grounded||this.mode.onLand(this),this.grounded=!0,this.vel.y=0):(this.pos.y=p+M,this.crash())}this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.q),bu(this.mesh,this.dead?0:e.throttle,u,this.mode.time),this.ab=u,this.smokeT-=t,(this.hp<55||this.dead)&&this.smokeT<=0&&(this.smokeT=this.dead?.03:.06,Oe.copy(this.fwd).multiplyScalar(6).negate().add(this.pos),this.mode.fx.trailSmoke(Oe,this.dead?6:3.5,this.dead?.8:.45,this.dead?.15:.35),(this.dead||this.hp<25)&&this.mode.fx.trailFire(Oe,this.dead?5:3))}damage(t,e){this.dead||(this.hp-=t,this.lastHitBy=e,this.isPlayer&&window.buzz&&window.buzz(t>30?250:30),this.hp<=0&&this.kill(e))}kill(t){this.dead||(this.hp=0,this.dead=!0,this.spin.x=(Math.random()<.5?-1:1)*(.5+Math.random()*.8),this.mode.fx.explosion(this.pos,1.2,this.vel,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,1.6),this.mode.onKill(this,t))}crash(){this.alive&&(this.alive=!1,this.dead=!0,this.mesh.visible=!1,this.vel.set(0,0,0),this.mode.fx.explosion(this.pos,2,null,{ground:!0,cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,2.2),this.hp>0&&(this.hp=0,this.mode.onKill(this,this.lastHitBy)),this.mode.onCrash(this))}fireGun(t){if(this.gunT-=t,this.gunT>0||this.ammo<=0||this.dead)return!1;this.gunT=.05,this.ammo=Math.max(0,this.ammo-5);let e=.004;Oe.copy(this.fwd).add(Oi.set((Math.random()-.5)*e,(Math.random()-.5)*e,(Math.random()-.5)*e)).normalize();let i=Oi.copy(this.pos).addScaledVector(this.fwd,8).addScaledVector(this.right,.9);return this.mode.bullets.push({pos:i.clone(),prev:i.clone(),vel:Oe.clone().multiplyScalar(1050).add(this.vel),life:2.2,owner:this,tracer:!0,len:26}),this.mode.fx.muzzle(i,2.5),!0}fireMissile(t){if(this.missiles<=0||this.dead)return!1;this.missiles--;let e=this.mesh.userData.missiles[this.missiles];e&&(e.visible=!1);let i=new Ic(this.mode,this,t);return i.pos.copy(e?e.getWorldPosition(Oe):this.pos).addScaledVector(this.up,-.6),i.vel.copy(this.vel).addScaledVector(this.up,-6),this.mode.missiles.push(i),this.mode.audio.launch(),!0}dropFlares(){if(!(this.flares<=0||this.dead||this.flareT>0)){this.flareT=.35,this.flares-=2;for(let t of[-1,1]){let e={pos:this.pos.clone().addScaledVector(this.fwd,-6),vel:this.vel.clone().multiplyScalar(.6).addScaledVector(this.right,t*22).addScaledVector(this.up,-14),life:3.5,owner:this,isFlare:!0};this.mode.flares.push(e);for(let i of this.mode.missiles)i.target===this&&i.pos.distanceTo(this.pos)<3500&&Math.random()<.42&&(i.target=e)}this.mode.audio.flare()}}},Ic=class{constructor(t,e,i){this.mode=t,this.owner=e,this.target=i,this.pos=new I,this.vel=new I,this.life=14,this.burn=3.2,this.minD=1e9,this.armed=.35,this.mesh=wu(),t.scene.add(this.mesh)}update(t){this.life-=t,this.armed-=t;let e=this.vel.length(),i=Oe.copy(this.vel).divideScalar(Math.max(e,1));this.burn>0&&(this.burn-=t,this.vel.addScaledVector(i,260*t)),this.vel.addScaledVector(i,-22e-5*e*e*t),this.vel.y-=on*t*.3;let n=this.target;if(n&&(n.isFlare?n.life>0:!n.dead)){let s=Oi.copy(n.pos).sub(this.pos),o=s.length();if(i.dot(s)/o<Math.cos(1.1))this.target=null;else if(this.armed<.15){let a=qn.copy(n.vel).sub(this.vel),l=new I().crossVectors(s,a).divideScalar(Math.max(o*o,1)),c=new I().crossVectors(l,this.vel).multiplyScalar(4.2);c.addScaledVector(i,-c.dot(i));let h=38*on;if(c.length()>h&&c.setLength(h),this.vel.addScaledVector(c,t),n.isFlare){if(o<10)return this.detonate(null,99)}else if(o<this.minD&&(this.minD=o),o<12||o>this.minD+2&&this.minD<26)return this.detonate(n,Math.min(o,this.minD))}}return this.pos.addScaledVector(this.vel,t),this.mesh.position.copy(this.pos),this.mesh.quaternion.setFromUnitVectors(Oi.set(0,0,-1),Oe.copy(this.vel).normalize()),this.burn>0&&(this.mode.fx.trailSmoke(this.pos,1.8,.55,.92),this.mode.fx.trailFire(this.pos,1.6)),this.pos.y<Math.max(this.mode.terrain.height(this.pos.x,this.pos.z),0)||this.life<=0?this.detonate(null,99):!0}detonate(t,e){return this.mode.fx.explosion(this.pos,.6,null,{cam:this.mode.camera.position}),this.mode.audio.explosion(this.pos,.9),t&&!t.dead&&t.damage(e<10?110:75,this.owner),this.mode.scene.remove(this.mesh),!1}},ia=class{constructor(t,e){this.d=new I,this.t1=new I,this.t2=new I,this.t3=new I,this.ac=t,this.skill=e,this.lock=0,this.mslCd=6+Math.random()*6,this.jinkT=0,this.jink=0,this.target=null,this.reTarget=0}update(t,e){let i=this.ac,n=i.inp;if(i.dead)return;if(this.reTarget-=t,!this.target||this.target.dead||this.reTarget<=0){this.reTarget=4;let y=null,T=1e9;for(let S of e.planes)if(S.team!==i.team&&!S.dead){let C=S.pos.distanceTo(i.pos);C<T&&(T=C,y=S)}this.target=y}let s=this.target,o=this.t1,a=this.t2,l=this.t3,c=this.d.set(0,.15,0).add(i.fwd).normalize(),h=.85,u=!1;if(s){let y=o.copy(s.pos).sub(i.pos),T=y.length(),S=T/(i.speed+1050),C=a.copy(s.pos).addScaledVector(s.vel,S*.95).sub(i.pos);c.copy(T<1600?C:y).normalize();let A=Math.acos(ze(i.fwd.dot(c),-1,1));h=T>1800||i.speed<190?1:.88,T<950&&A<.05*(1.2-this.skill*.4)&&T>60&&(u=!0);let b=Math.acos(ze(i.fwd.dot(y.normalize()),-1,1));T>700&&T<3800&&b<.35?this.lock+=t:this.lock=Math.max(0,this.lock-t*2),this.mslCd-=t,this.lock>2.2&&this.mslCd<=0&&i.missiles>4-Math.round(this.skill*2)&&(i.fireMissile(s),this.mslCd=14+Math.random()*10,this.lock=0)}let d=null;for(let y of e.missiles)if(y.target===i&&y.pos.distanceTo(i.pos)<2200){d=y;break}if(d){Math.random()<t*(1.5+this.skill*2)&&i.dropFlares();let y=o.copy(i.pos).sub(d.pos).normalize();c.crossVectors(y,ta).normalize(),c.dot(i.fwd)<0&&c.negate(),c.y-=.1,c.normalize(),h=1,u=!1}if(this.jinkT-=t,this.jinkT<=0&&(this.jinkT=1.5+Math.random()*2,this.jink=(Math.random()-.5)*2),s&&!d){let y=o.copy(i.pos).sub(s.pos);y.length()<1500&&s.fwd.dot(y.normalize())>.9&&i.fwd.dot(s.fwd)>.3&&(c.addScaledVector(i.right,this.jink*.8).normalize(),h=1)}let f=l.copy(i.pos).addScaledVector(i.vel,5),m=Math.min(i.pos.y-i.groundAt(i.pos.x,i.pos.z),f.y-i.groundAt(f.x,f.z));(m<420||i.pos.y<250)&&(c.y=Math.max(c.y,.6*(1-m/420)+.25),c.normalize()),i.pos.y>5500&&(c.y=Math.min(c.y,-.2),c.normalize());let x=Math.hypot(i.pos.x,i.pos.z);x>6500&&(c.x-=i.pos.x/x,c.z-=i.pos.z/x,c.normalize()),ea.copy(i.q).invert();let g=Oi.copy(c).applyQuaternion(ea),p=Math.atan2(g.x,Math.max(g.y,-.2)+.05),M=.6+this.skill*.6;n.roll+=(ze(p*2.2,-1,1)-n.roll)*ze(t*5*M,0,1);let v=Math.atan2(g.y,-g.z);n.pitch+=(ze(v*3+(Math.abs(p)<.6?.1:0),-.4,1)-n.pitch)*ze(t*5*M,0,1),n.yaw=ze(g.x*2,-1,1)*.5,n.throttle=h,u&&i.fireGun(t)&&(this.gs=(this.gs||0)+1)%2===0&&i.pos.distanceTo(e.camera.position)<2500&&e.audio.cannon(i.pos)}},Ax={easy:.1,normal:.35,hard:.7},Pc={type:"battle",wingmen:1,enemies:3,skill:"normal"},Xn=class{constructor(t,e){this.game=t,this.opts=e,this.setup=Object.assign({},Pc,e.setup),this.audio=t.audio,this.input=t.input,this.time=0;let i=this.scene=new Ss,n=t.settings.quality==="high";this.camera=new Je(65,1,1,6e4);let s=new I(.45,.55,-.35).normalize();i.add(Ho(4029398,12243948,s)),i.fog=new ws(12243948,2500,n?26e3:18e3),Vo(i,s,2.6);let o=Ls(7),a=(d,f)=>{let m=o.fbm(d/2600,f/2600,5),x=o.ridged(d/1700+5,f/1700+5,4),g=m*650+150+Math.max(0,m+.2)*x*1250;g-=Iu(5200,7600,Math.hypot(d,f))*900;let p=Math.max(0,Math.abs(d-_e.x)-160),M=Math.max(0,Math.abs(f-_e.z)-_e.len/2-250),v=Iu(0,600,Math.hypot(p,M));return _e.h*(1-v)+g*v},l=(d,f,m,x,g)=>{let p=o.noise(f/90,x/90)*.04;m<6?d.setRGB(.76+p,.7+p,.52):g<.78||m>900?d.setRGB(.42+p,.4+p,.37+p):d.setRGB(.25+p+m*8e-5,.4+p-m*1e-4,.18+p),m>1150&&g>.7&&d.setRGB(.92,.94,.97)};this.terrain=new wn({size:16e3,segments:n?256:180,heightFn:a,colorFn:l}),i.add(this.terrain.mesh);let c=new $t(new li(8e4,8e4),new Co({color:3042454,shininess:80,specular:8956620,transparent:!0,opacity:.92}));c.rotation.x=-Math.PI/2,c.position.y=.5,i.add(c);let h=Wn(3),u=Go(n?4e3:2e3,d=>{let f=(d()-.5)*12e3,m=(d()-.5)*12e3,x=this.terrain.height(f,m);return x<15||x>700||Math.abs(f-_e.x)<300&&Math.abs(m-_e.z)<1700?null:o.fbm(f/900,m/900,3)>.05?{x:f,y:x,z:m}:null},h,[3,5.5]);i.add(u.group),this.buildAirfield(),this.fx=new Us(i),this.fx.setGround((d,f)=>Math.max(this.terrain.height(d,f),0)),this.tracers=new Ds(300,16765562,.35),i.add(this.tracers.mesh),this.bullets=[],this.missiles=[],this.flares=[],this.planes=[],this.flareMesh=new Me,i.add(this.flareMesh),this.player=new vr(this,"player",!0),this.planes.push(this.player),this.pilots=[],this.wave=0,this.kills=0,this.waveT=0,this.respawnT=0,this.camMode=0,this.camPos=new I,this.camInit=!1,this.lockT=0,this.lockTarget=null,this.selIdx=0,this.selTarget=null,this.spawnPlayer(),this.hud=t.ui.airHud(),t.input.setLayout("jet"),t.input.setTilt(t.settings.control==="tilt"),this.audio.engineOn(),e.combat?this.nextWave():e.backdrop||this.game.ui.message(e.runway?"Full throttle, then pull up gently":"Free flight",4)}buildAirfield(){let t=document.createElement("canvas");t.width=64,t.height=1024;let e=t.getContext("2d");e.fillStyle="#3b3d40",e.fillRect(0,0,64,1024),e.fillStyle="#e8e8e0";for(let a=0;a<1024;a+=64)e.fillRect(30,a,4,34);e.fillRect(2,0,3,1024),e.fillRect(59,0,3,1024);for(let a=0;a<6;a++)e.fillRect(8+a*8,6,5,40),e.fillRect(8+a*8,978,5,40);let i=new ki(t);i.anisotropy=4;let n=new $t(new li(_e.wid,_e.len),new pe({map:i}));n.rotation.x=-Math.PI/2,n.position.set(_e.x,_e.h+.15,_e.z),this.scene.add(n);let s=new $t(new li(160,500),new pe({color:5593180}));s.rotation.x=-Math.PI/2,s.position.set(_e.x+130,_e.h+.1,_e.z),this.scene.add(s);for(let a=0;a<4;a++){let l=mr(40,30,12,9278102,7106934);l.position.set(_e.x+210,_e.h,_e.z-180+a*120),l.rotation.y=Math.PI/2,this.scene.add(l)}let o=mr(8,8,26,13223613,5593438);o.position.set(_e.x+120,_e.h,_e.z+320),this.scene.add(o)}spawnPlayer(){let t=this.player;t.reset(),t.grounded=!1,this.opts.runway&&!this.opts.combat?(t.place(new I(_e.x,_e.h+1.7,_e.z+_e.len/2-120),0,0),t.grounded=!0,t.inp.throttle=0,this.input.throttle.value=0):(t.place(new I(_e.x,1400,_e.z+1500),0,220),t.inp.throttle=.8,this.input.throttle.value=.8),this.input.throttle.draw(),t.mesh.userData.missiles.forEach(e=>e.visible=!0),this.camInit=!1}nextWave(){this.wave++;let t=this.setup,e=t.type==="waves",i=Math.min(e?t.enemies+this.wave-1:t.enemies,10);this.game.ui.message(e?`Wave ${this.wave}, ${i} bandits`:`${1+t.wingmen} against ${i}`,3.5);let n=this.planes.filter(o=>o.team===0&&!o.isPlayer&&!o.dead).length;for(let o=n;o<t.wingmen;o++){let a=new vr(this,"player",!1,0),l=this.player,c=o%2?-1:1;a.place(l.pos.clone().addScaledVector(l.right,c*(70+50*(o>>1))).addScaledVector(l.fwd,-60),0,220),a.q.copy(l.q),a.updateAxes(),a.vel.copy(a.fwd).multiplyScalar(220),this.planes.push(a),this.pilots.push(new ia(a,.55))}for(let o=0;o<i;o++){let a=new vr(this,"enemy",!1),l=Math.random()*Math.PI*2,c=5500+Math.random()*1500,h=new I(this.player.pos.x+Math.sin(l)*c,1300+Math.random()*1800,this.player.pos.z+Math.cos(l)*c);h.x=ze(h.x,-6e3,6e3),h.z=ze(h.z,-6e3,6e3);let u=Math.atan2(-(this.player.pos.x-h.x),-(this.player.pos.z-h.z));a.place(h,u,230),this.planes.push(a),this.pilots.push(new ia(a,ze(Ax[t.skill]+(e?this.wave*.06:0)+Math.random()*.2,0,1)))}let s=this.player;s.dead||(s.missiles=6,s.flares=30,s.ammo=510,s.hp=Math.max(s.hp,100),s.mesh.userData.missiles.forEach(o=>o.visible=!0))}onKill(t,e){t===this.player?(this.deaths=(this.deaths||0)+1,this.game.ui.message("Shot down",3,"bad"),this.respawnT=3.5):e===this.player&&(this.kills++,this.game.ui.message("Splash one",2,"good"),this.audio.beep(1400,.15,.15))}onCrash(t){t===this.player&&this.respawnT<=0&&(this.game.ui.message("Crashed",3,"bad"),this.respawnT=3.5)}onLand(t){t===this.player&&!this._landedMsg&&(this.game.ui.message("Touchdown",2,"good"),this._landedMsg=!0,setTimeout(()=>this._landedMsg=!1,8e3))}controls(t){let e=this.input,i=this.player,n=this.game.settings;e.update();let s,o;n.control==="tilt"&&e.tilt.ok?(o=e.tilt.roll,s=e.tilt.pitch):(o=e.jStick.x,s=e.jStick.y),e.key("KeyA")&&(o=-1),e.key("KeyD")&&(o=1),e.key("KeyW")&&(s=-1),e.key("KeyS")&&(s=1),n.invert&&(s=-s);let a=h=>Math.sign(h)*Math.pow(Math.abs(h),1.4),l=n.sensitivity;i.inp.roll=ze(a(o)*l,-1,1),i.inp.pitch=ze(a(s)*l,-1,1),i.inp.yaw=0,e.key("KeyQ")&&(i.inp.yaw=-1),e.key("KeyE")&&(i.inp.yaw=1),e.key("ShiftLeft")&&(e.throttle.value=Math.min(1,e.throttle.value+t*.5),e.throttle.draw()),e.key("ControlLeft")&&(e.throttle.value=Math.max(0,e.throttle.value-t*.5),e.throttle.draw()),i.inp.throttle=e.throttle.value;let c=e.jb;if((c.gun.down||e.key("Space"))&&i.fireGun(t)&&this.audio.cannon(),c.msl.pressed||e.key("KeyF")&&!this._kf){let h=this.lockTarget&&this.lockT>=1?this.lockTarget:null;i.fireMissile(h)&&this.game.ui.message(h?"Fox two":"Fired without a lock",1.2)}this._kf=e.key("KeyF"),(c.flr.down||e.key("KeyR"))&&i.dropFlares(),(c.cam.pressed||e.key("KeyC")&&!this._kc)&&(this.camMode=(this.camMode+1)%3),this._kc=e.key("KeyC"),c.tgt.pressed&&this.cycleTarget(),c.recal.pressed&&(e.calibrate(),this.game.ui.message("This is level now",1)),c.pause.pressed&&this.game.pause()}cycleTarget(){let t=this.planes.filter(e=>e.team!==0&&!e.dead);t.length&&(this.selIdx=(this.selIdx+1)%t.length,this.selTarget=t[this.selIdx],this.lockT=0)}updateLock(t){let e=this.player;if(e.dead){this.lockT=0,this.lockTarget=null;return}let i=null,n=.94,s=Math.cos(.33),o=l=>{if(l.dead||l.team===0)return;let c=Oe.copy(l.pos).sub(e.pos),h=c.length();if(h>5e3||h<250)return;let u=e.fwd.dot(c.divideScalar(h));u>s&&(u>n||l===this.selTarget)&&(n=l===this.selTarget?2:u,i=l)};for(let l of this.planes)o(l);i!==this.lockTarget&&(this.lockTarget=i,this.lockT=0),i&&(this.lockT+=t),this.audio.tone("seek",!!i&&this.lockT<1&&e.missiles>0),this.audio.tone("lock",!!i&&this.lockT>=1&&e.missiles>0);let a=this.missiles.some(l=>l.target===e&&l.owner!==e&&l.pos.distanceTo(e.pos)<4e3);this.audio.tone("warn",a&&!e.dead),this.missileWarn=a}update(t){this.time+=t,this.controls(t);for(let e of this.pilots)e.update(t,this);for(let e of this.planes)e.alive&&e.physics(t);for(let e=this.bullets.length-1;e>=0;e--){let i=this.bullets[e];i.prev.copy(i.pos),i.vel.y-=on*t,i.pos.addScaledVector(i.vel,t),i.life-=t;let n=!1;for(let s of this.planes){if(s===i.owner||!s.alive||s.team===i.owner.team)continue;let o=Oe.copy(i.pos).sub(i.prev),a=Oi.copy(s.pos).sub(i.prev),l=ze(a.dot(o)/Math.max(o.lengthSq(),1e-6),0,1);if(qn.copy(i.prev).addScaledVector(o,l).distanceToSquared(s.pos)<7.5*7.5){s.damage(7,i.owner),n=!0,this.fx.spark(qn),i.owner===this.player&&(this.audio.hit(),this.game.ui.hitmark());break}}!n&&i.pos.y<Math.max(this.terrain.height(i.pos.x,i.pos.z),0)&&(n=!0,this.fx.dust(i.pos,6)),(n||i.life<=0)&&this.bullets.splice(e,1)}this.tracers.sync(this.bullets),this.missiles=this.missiles.filter(e=>e.update(t));for(let e of this.flares)e.life-=t,e.vel.y-=on*t*.5,e.vel.multiplyScalar(1-t*.6),e.pos.addScaledVector(e.vel,t),this.fx.flareGlow(e.pos);this.flares=this.flares.filter(e=>e.life>0);for(let e of this.planes)e.flareT-=t;for(let e=this.planes.length-1;e>=0;e--){let i=this.planes[e];i.isPlayer||i.alive||(i.deadT+=t,i.deadT>2&&(this.scene.remove(i.mesh),this.planes.splice(e,1),this.pilots=this.pilots.filter(n=>n.ac!==i)))}if(this.updateLock(t),this.opts.combat&&this.setup.type==="battle"){if(!this.planes.some(e=>e.team===1&&!e.dead)&&(this.waveT||this.game.ui.message("Victory",3,"good"),this.waveT+=t,this.waveT>3)){this.game.endBattle(!0,[["Your kills",this.kills],["Times shot down",this.deaths||0],["Wingmen left",this.planes.filter(e=>e.team===0&&!e.isPlayer&&!e.dead).length],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.opts.combat&&!this.planes.some(e=>e.team===1)&&(this.waveT+=t,this.waveT>4&&(this.waveT=0,this.nextWave()));this.respawnT>0&&(this.respawnT-=t,this.respawnT<=0&&(this.player.alive||(this.player.mesh.visible=!0),this.player.alive=!0,this.spawnPlayer())),this.audio.engine(this.player.dead?0:this.player.inp.throttle,this.player.ab,this.player.speed),this.fx.update(t),this.updateCamera(t),this.drawHud()}updateCamera(t){let e=this.player,i=this.camera;if(this.camMode===1)i.position.copy(e.pos).addScaledVector(e.up,.95).addScaledVector(e.fwd,-3.6),i.quaternion.copy(e.q),i.fov=75,e.mesh.visible=!1;else{e.alive&&(e.mesh.visible=!0);let s=this.camMode===2?60:24,o=this.camMode===2?14:5.5,a=Oe.copy(e.pos).addScaledVector(e.fwd,-s).addScaledVector(e.up,o);this.camInit||(this.camPos.copy(a),this.camInit=!0),this.camPos.lerp(a,ze(t*9,0,1)),i.position.copy(this.camPos),i.up.copy(e.up),i.lookAt(Oi.copy(e.pos).addScaledVector(e.fwd,40).addScaledVector(e.up,2)),i.fov=65+ze((e.speed-200)/25,0,10);let l=Math.max(this.terrain.height(i.position.x,i.position.z),0)+2;i.position.y<l&&(i.position.y=l)}let n=this.fx.shake*.6;n>.01&&i.position.add(Oe.set((Math.random()-.5)*n,(Math.random()-.5)*n,(Math.random()-.5)*n)),i.updateProjectionMatrix(),this.audio.setListener(i.position,i.getWorldDirection(qn));for(let s of this.planes){if(s===e||!s.alive)continue;let o=s.pos.distanceTo(i.position);s.flyCd=(s.flyCd||0)-t,o<160&&s.flyCd<=0&&Oe.copy(s.vel).sub(e.vel).length()>90&&(s.flyCd=4,this.audio.flyby(s.pos,1-o/200))}}project(t,e){Oe.copy(t).project(this.camera);let i=Oe.z>1;return e.x=(Oe.x*.5+.5)*innerWidth,e.y=(-Oe.y*.5+.5)*innerHeight,e.behind=i,e}drawHud(){let t=this.hud,e=this.player,i=new He().setFromQuaternion(e.q,"YXZ"),n=(-i.y*180/Math.PI%360+360)%360;t.set({speed:Math.round(e.speed*Ex),alt:Math.round(e.pos.y),hdg:Math.round(n),g:e.g.toFixed(1),thr:e.inp.throttle,ab:e.ab,ammo:e.ammo,msl:e.missiles,flr:e.flares,hp:Math.max(0,e.hp),kills:this.kills,wave:this.opts.combat&&this.setup.type==="waves"?this.wave:0,left:this.opts.combat&&this.setup.type==="battle"?this.planes.filter(c=>c.team===1&&!c.dead).length:-1,stall:e.stall&&!e.dead,pullup:!e.dead&&!e.grounded&&(e.pos.y-e.groundAt(e.pos.x,e.pos.z)<250&&e.vel.y<-25||e.pos.y-e.groundAt(e.pos.x,e.pos.z)+e.vel.y*4<0),warn:this.missileWarn,cockpit:this.camMode===1});let s=this.camera.getWorldDirection(qn),o=new He().setFromQuaternion(this.camera.quaternion,"YXZ");t.ladder(o.z,Math.asin(ze(s.y,-1,1))*57.296,innerHeight/this.camera.fov);let a={};this.project(Oi.copy(e.pos).addScaledVector(e.fwd,600),a),t.pipper(a),this.project(Oi.copy(e.pos).addScaledVector(e.vel,3),a),t.fpm(a);let l=[];for(let c of this.planes)c.team===0||!c.alive||(this.project(c.pos,a),l.push({x:a.x,y:a.y,behind:a.behind,dist:c.pos.distanceTo(e.pos),lock:c===this.lockTarget?this.lockT>=1?2:1:0,sel:c===this.selTarget,dead:c.dead}));t.targets(l),t.radar(this.planes.filter(c=>c.alive&&c!==e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:c.team})).concat(this.missiles.filter(c=>c.target===e).map(c=>({dx:c.pos.x-e.pos.x,dz:c.pos.z-e.pos.z,team:2}))),i.y)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var Ns=class{constructor(t,e){this.size=t,this.half=t/2,this.height=e,this.n=Math.ceil(t/8),this.boxes=[],this.cells=Array.from({length:this.n*this.n},()=>[]),this.stamp=0,this.nav=null,this.houses=[],this.hg=new Map}ci(t){let e=Math.floor((t+this.half)/8);return e<0?0:e>=this.n?this.n-1:e}add(t){t.s=0,this.boxes.push(t);for(let e=this.ci(t.z0-.5);e<=this.ci(t.z1+.5);e++)for(let i=this.ci(t.x0-.5);i<=this.ci(t.x1+.5);i++)this.cells[e*this.n+i].push(t);return t}ray(t,e,i,n=!1){let s=++this.stamp,o=e.x?1/e.x:1e12,a=e.y?1/e.y:1e12,l=e.z?1/e.z:1e12,c=Math.floor((t.x+this.half)/8),h=Math.floor((t.z+this.half)/8),u=e.x>0?1:-1,d=e.z>0?1:-1,f=Math.abs(8*o),m=Math.abs(8*l),x=e.x?((c+(e.x>0?1:0))*8-this.half-t.x)*o:1e12,g=e.z?((h+(e.z>0?1:0))*8-this.half-t.z)*l:1e12,p=0,M=-1,v=i;for(;p<=v;){if(c>=0&&h>=0&&c<this.n&&h<this.n)for(let y of this.cells[h*this.n+c]){if(y.s===s)continue;y.s=s;let T=(y.x0-t.x)*o,S=(y.x1-t.x)*o,C=T<S?T:S,A=T<S?S:T;if(T=(y.y0-t.y)*a,S=(y.y1-t.y)*a,C=Math.max(C,T<S?T:S),A=Math.min(A,T<S?S:T),T=(y.z0-t.z)*l,S=(y.z1-t.z)*l,C=Math.max(C,T<S?T:S),A=Math.min(A,T<S?S:T),!(A<0||C>A||C>v)&&(M=v=Math.max(0,C),n))return M}x<g?(p=x,x+=f,c+=u):(p=g,g+=m,h+=d)}return M}near(t,e){return this.cells[this.ci(e)*this.n+this.ci(t)]}surface(t,e,i){let n=this.height(t,e);for(let s of this.near(t,e))s.walk&&s.y1>n&&s.y1<=i+.85&&t>s.x0&&t<s.x1&&e>s.z0&&e<s.z1&&(n=s.y1);return n}inside(t){for(let e of this.near(t.x,t.z))if(t.x>e.x0&&t.x<e.x1&&t.z>e.z0&&t.z<e.z1&&t.y>e.y0&&t.y<e.y1)return e;return null}collide(t,e){for(let i=0;i<2;i++)for(let n of this.near(t.x,t.z)){if(n.y1<=t.y+(n.walk?.95:.5)||n.y0>t.y+1.7)continue;let s=t.x<n.x0?n.x0:t.x>n.x1?n.x1:t.x,o=t.z<n.z0?n.z0:t.z>n.z1?n.z1:t.z,a=t.x-s,l=t.z-o,c=a*a+l*l;if(c>=e*e)continue;if(c>1e-8){let x=e/Math.sqrt(c);t.x=s+a*x,t.z=o+l*x;continue}let h=t.x-n.x0,u=n.x1-t.x,d=t.z-n.z0,f=n.z1-t.z,m=Math.min(h,u,d,f);m===h?t.x=n.x0-e:m===u?t.x=n.x1+e:m===d?t.z=n.z0-e:t.z=n.z1+e}}room(t,e,i,n=.3){for(let s of this.near(t,e))if(s.y1>i+.5&&s.y0<i+1.7&&t>s.x0-n&&t<s.x1+n&&e>s.z0-n&&e<s.z1+n)return!1;return!0}addHouse(t){this.houses.push(t);for(let e=this.ci(t.z0-1);e<=this.ci(t.z1+1);e++)for(let i=this.ci(t.x0-1);i<=this.ci(t.x1+1);i++){let n=e*this.n+i;(this.hg.get(n)||this.hg.set(n,[]).get(n)).push(t)}return t}houseAt(t,e=0){let i=this.hg.get(this.ci(t.z)*this.n+this.ci(t.x));if(i){for(let n of i)if(t.x>n.x0-e&&t.x<n.x1+e&&t.z>n.z0-e&&t.z<n.z1+e)return n}return null}upper(t){let e=this.houseAt(t);return e&&e.fl>1&&t.y>e.y+2.9?e:null}onStairs(t){let e=this.houseAt(t),i=e&&e.zone;return i&&t.y<e.y+2.9&&(t.y>e.y+.25||t.x>e.strip.x0&&t.x<e.strip.x1&&t.z>e.strip.z0&&t.z<e.strip.z1)&&t.x>i.x0&&t.x<i.x1&&t.z>i.z0&&t.z<i.z1?e:null}gap(t,e){return Math.hypot(t.x-e.x,t.z-e.z)+(this.upper(t)!==(e.up||null)?7:0)}upstairs(t,e,i){let n=t.hole,s=(h,u)=>{let d=0,f=1;for(let[m,x,g,p]of[[h.x,u.x-h.x,n.x0,n.x1],[h.z,u.z-h.z,n.z0,n.z1]]){if(Math.abs(x)<1e-6){if(m<=g||m>=p)return!1;continue}let M=(g-m)/x,v=(p-m)/x;M>v&&([M,v]=[v,M]),d=Math.max(d,M),f=Math.min(f,v)}return d<f},[o,a]=t.corners,l=[i],c=1e9;for(let h of[[],[o],[a],[o,a],[a,o]]){let u=[e,...h,i],d=0,f=!0;for(let m=1;m<u.length;m++)s(u[m-1],u[m])&&(f=!1),d+=Math.hypot(u[m].x-u[m-1].x,u[m].z-u[m-1].z);f||(d+=100),d<c&&(c=d,l=[...h,i])}return l}walk(t,e){let i=e.up||null,n=this.onStairs(t),s=this.upper(t);if(!i&&!s&&!n)return this.path(t,e);let o=(d,f)=>this.path(d,f)||[{x:f.x,z:f.z}],a={x:e.x,z:e.z},l=d=>[...o(d,i.foot[0]),i.foot[1],i.exit,...this.upstairs(i,i.exit,a)];if(s&&s===i)return this.upstairs(i,t,a);if(n&&n===i)return[i.exit,...this.upstairs(i,i.exit,a)];let c=s||n,h=c?[...s?this.upstairs(c,t,c.exit):[],c.foot[1],c.foot[0]]:[],u=c?c.foot[0]:t;return[...h,...i?l(u):o(u,a)]}buildNav(){let t=this.N=Math.floor(this.size),e=this.nav=new Uint8Array(t*t),i=.44;for(let n of this.boxes){let s=this.height((n.x0+n.x1)/2,(n.z0+n.z1)/2);if(n.y1<s+.55||n.y0>s+1.7)continue;let o=l=>Math.ceil(l+this.half-.5),a=l=>Math.floor(l+this.half-.5);for(let l=Math.max(0,o(n.z0-i));l<=Math.min(t-1,a(n.z1+i));l++)for(let c=Math.max(0,o(n.x0-i));c<=Math.min(t-1,a(n.x1+i));c++)e[l*t+c]=1}this.g=new Float32Array(t*t),this.from=new Int32Array(t*t),this.seen=new Uint32Array(t*t),this.run=0,this.budget=0}cellAt(t,e){let i=this.N,n=Math.min(i-1,Math.max(0,Math.floor(t+this.half)));return Math.min(i-1,Math.max(0,Math.floor(e+this.half)))*i+n}free(t,e,i=14){let n=this.N,s=this.cellAt(t,e);if(!this.nav[s])return s;let o=s%n,a=s/n|0;for(let l=1;l<=i;l++){let c=-1,h=1e9;for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){if(Math.max(Math.abs(d),Math.abs(u))!==l)continue;let f=o+d,m=a+u;if(f<0||m<0||f>=n||m>=n||this.nav[m*n+f])continue;let x=d*d+u*u;x<h&&(h=x,c=m*n+f)}if(c>=0)return c}return s}freeNear(t){let e=this.N,i=this.cellAt(t.x,t.z);if(!this.nav[i])return i;let n=i%e,s=i/e|0,o=this.height(t.x,t.z)+.75,a=[];for(let l=-3;l<=3;l++)for(let c=-3;c<=3;c++){let h=n+c,u=s+l;if(h<0||u<0||h>=e||u>=e||this.nav[u*e+h])continue;let d=h+.5-this.half-t.x,f=u+.5-this.half-t.z;a.push([Math.hypot(d,f),d,f,u*e+h])}a.sort((l,c)=>l[0]-c[0]);for(let[l,c,h,u]of a)if(this.ray({x:t.x,y:o,z:t.z},{x:c/l,y:0,z:h/l},l,!0)<0)return u;return a.length?a[0][3]:this.free(t.x,t.z)}place(t){if(this.nav[this.cellAt(t.x,t.z)]){let e=this.free(t.x,t.z);t.x=e%this.N+.5-this.half,t.z=(e/this.N|0)+.5-this.half}return t}clear(t,e,i,n){let s=Math.hypot(i-t,n-e),o=Math.ceil(s/.25);for(let a=1;a<o;a++)if(this.nav[this.cellAt(t+(i-t)*a/o,e+(n-e)*a/o)])return!1;return!0}path(t,e,i=5e3){if(this.clear(t.x,t.z,e.x,e.z))return null;let n=this.N,s=this.nav,o=++this.run,a=this.g,l=this.from,c=this.seen,h=this.freeNear(t),u=this.freeNear(e),d=u%n,f=u/n|0,m=b=>{let _=Math.abs(b%n-d),R=Math.abs((b/n|0)-f);return(_>R?_+.41*R:R+.41*_)*1.15},x=[h],g=[m(h)];a[h]=0,l[h]=-1,c[h]=o;let p=h,M=g[0],v=0,y=(b,_)=>{let R=x.length;for(x.push(b),g.push(_);R;){let U=R-1>>1;if(g[U]<=_)break;x[R]=x[U],g[R]=g[U],R=U}x[R]=b,g[R]=_},T=()=>{let b=x[0],_=x.pop(),R=g.pop(),U=x.length;if(U){let k=0;for(;;){let B=2*k+1;if(B>=U||(B+1<U&&g[B+1]<g[B]&&B++,g[B]>=R))break;x[k]=x[B],g[k]=g[B],k=B}x[k]=_,g[k]=R}return b};for(;x.length&&v++<i;){let b=T();if(b===u){p=b;break}let _=b%n,R=b/n|0,U=m(b);U<M&&(M=U,p=b);for(let k=-1;k<=1;k++)for(let B=-1;B<=1;B++){if(!B&&!k)continue;let Q=_+B,$=R+k;if(Q<1||$<1||Q>=n-1||$>=n-1)continue;let tt=$*n+Q;if(s[tt]||B&&k&&(s[R*n+Q]||s[$*n+_]))continue;let j=a[b]+(B&&k?1.414:1);c[tt]===o&&a[tt]<=j+.01||(c[tt]=o,a[tt]=j,l[tt]=b,y(tt,j+m(tt)))}}let S=[];for(let b=p;b>=0;b=l[b])S.push({x:b%n+.5-this.half,z:(b/n|0)+.5-this.half});S.reverse(),p===u&&S.push({x:e.x,z:e.z});let C=[],A=0;for(S.length&&s[this.cellAt(t.x,t.z)]&&C.push(S[0]);A<S.length-1;){let b=Math.min(S.length-1,A+40);for(;b>A+1&&!this.clear(S[A].x,S[A].z,S[b].x,S[b].z);)b--;C.push(S[b]),A=b}return C}};var Lc=640,Dc=12,Rx=(r,t,e)=>r<t?t:r>e?e:r,Lu=(r,t,e)=>{let i=Rx((e-r)/(t-r),0,1);return i*i*(3-2*i)};function Du(r,t){let e=Ls(21),i=(g,p)=>{let M=e.fbm(g/220,p/220,4)*16+e.fbm(g/60,p/60,2)*1.5+Dc,v=Math.hypot(g,p);return M=Dc+.5+(M-Dc-.5)*Lu(70,120,v),M+=Lu(250,320,Math.max(Math.abs(g),Math.abs(p)))*25,M},n=(g,p,M,v,y)=>{let T=e.noise(p/12,v/12)*.05,S=e.fbm(p/40,v/40,2);Math.hypot(p,v)<90&&S>-.1?g.setRGB(.52+T,.45+T,.33+T):y<.85?g.setRGB(.45+T,.42+T,.36+T):g.setRGB(.32+T+S*.05,.44+T,.2+T)},s=new wn({size:Lc,segments:t?220:160,heightFn:i,colorFn:n});r.add(s.mesh);let o=new Ns(Lc,(g,p)=>s.height(g,p)),a=[],l=Wn(5),c=(g,p,M,v,y,T=0)=>{if(T){let A=M;M=v,v=A}let S=s.height(g,p),C={x0:g-M/2,x1:g+M/2,z0:p-v/2,z1:p+v/2,y0:S-1,y1:S+y};o.add(C);for(let[A,b]of[[g-M/2-.7,p],[g+M/2+.7,p],[g,p-v/2-.7],[g,p+v/2+.7],[g-M/2-.7,p-v/2+.8],[g+M/2+.7,p+v/2-.8],[g-M/2+.8,p+v/2+.7],[g+M/2-.8,p-v/2-.7]])a.push({p:new I(A,s.height(A,b),b),h:y,taken:null});return{b:C,y:S}},h=[[14207920,9398860],[13222320,7303023],[12562062,8211254],[14735042,6119526]],u=[];for(let g=0;g<14;g++)for(let p=0;p<30;p++){let M=l()*Math.PI*2,v=12+l()*62,y=Math.round(Math.cos(M)*v),T=Math.round(Math.sin(M)*v),S=7+Math.floor(l()*6),C=6+Math.floor(l()*5),A=l()<.3?6.4:3.4;if(u.some(k=>Math.abs(k.x-y)<(k.w+S)/2+5&&Math.abs(k.z-T)<(k.d+C)/2+5))continue;u.push({x:y,z:T,w:S,d:C});let[b,_]=h[Math.floor(l()*h.length)],{y:R}=c(y,T,S,C,A),U=mr(S,C,A,b,_);U.position.set(y,R-.6,T),r.add(U);break}let d=[],f=(g,p,M,v,y,T)=>{if(u.some(A=>Math.abs(A.x-g)<(A.w+M)/2+1&&Math.abs(A.z-p)<(A.d+v)/2+1))return;let{y:S}=c(g,p,M,v,y),C=new Le(M,y+1,v);C.translate(g,S+(y-1)/2,p),d.push({geo:C,color:T})};for(let g=0;g<26;g++){let p=l()*6.28,M=8+l()*85,v=l()<.5;f(Math.cos(p)*M,Math.sin(p)*M,v?5+l()*4:.5,v?.5:5+l()*4,1.1,11050374)}for(let g=0;g<18;g++){let p=l()*6.28,M=10+l()*110;f(Math.cos(p)*M,Math.sin(p)*M,1.2,1.2,1.2,8019e3)}for(let g=0;g<12;g++){let p=l()*6.28,M=20+l()*140,v=l()<.5;f(Math.cos(p)*M,Math.sin(p)*M,v?3.2:.9,v?.9:3.2,.95,9142624)}for(let g=0;g<5;g++){let p=l()*6.28,M=20+l()*60;f(Math.cos(p)*M,Math.sin(p)*M,2,4.4,1.5,4013882)}if(d.length){let g=new $t(Sn(d),new pe({vertexColors:!0}));g.castShadow=g.receiveShadow=!0,r.add(g)}let m=[];for(let g=0;g<40;g++){let p=(l()-.5)*560,M=(l()-.5)*560;if(Math.hypot(p,M)<110)continue;let v=.8+l()*1.6,y=s.height(p,M),T=new Es(v,0);T.scale(1.3,.8,1.1),T.translate(p,y+v*.3,M),m.push({geo:T,color:8223346}),o.add({x0:p-v,x1:p+v,z0:M-v,z1:M+v,y0:y-1,y1:y+v*.9}),a.push({p:new I(p+v+.6,y,M),h:v*.9,taken:null})}if(m.length){let g=new $t(Sn(m),new pe({vertexColors:!0,flatShading:!0}));g.castShadow=!0,r.add(g)}let x=Go(t?500:300,g=>{let p=(g()-.5)*600,M=(g()-.5)*600;return Math.hypot(p,M)<110?null:{x:p,y:s.height(p,M),z:M}},l,[1,1.8]);return r.add(x.group),o.buildNav(),{size:Lc,terrain:s,world:o,coverPts:a,trees:x.spots,veg:null,prints:o.boxes,img:null,update(){},fog:[1,1]}}var _r=new Gt,zs=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,n,s){let o=e[0]-t[0],a=e[1]-t[1],l=e[2]-t[2],c=i[0]-t[0],h=i[1]-t[1],u=i[2]-t[2],d=a*u-l*h,f=l*c-o*u,m=o*h-a*c,x=Math.hypot(d,f,m)||1;d/=x,f/=x,m/=x,_r.set(n);for(let g of[t,e,i])this.p.push(g[0],g[1],g[2]),this.n.push(d,f,m),this.c.push(_r.r,_r.g,_r.b);s&&this.u.push(...s[0],...s[1],...s[2])}quad(t,e,i,n,s,o){this.tri(t,e,i,s,o&&[o[0],o[1],o[2]]),this.tri(t,i,n,s,o&&[o[0],o[2],o[3]])}box(t,e,i,n,s,o,a,l=!1){let c=[t,i,o],h=[e,i,o],u=[e,n,o],d=[t,n,o],f=[t,i,s],m=[e,i,s],x=[e,n,s],g=[t,n,s];this.quad(c,h,u,d,a),this.quad(m,f,g,x,a),this.quad(h,m,x,u,a),this.quad(f,c,d,g,a),this.quad(d,u,x,g,a),l&&this.quad(f,m,h,c,a)}geo(){let t=new Ee,e=(i,n,s)=>t.setAttribute(i,new ge(new Float32Array(n),s));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),this.u.length&&e("uv",this.u,2),t}mesh(t){let e=new $t(this.geo(),t);return e.castShadow=e.receiveShadow=!0,e}},Uc=null;function Cx(){if(Uc)return Uc;let r=256,t=new Float32Array(r*r),e=9,i=()=>(e=e*16807%2147483647)/2147483647;for(let[o,a]of[[4,.3],[16,.3],[64,.3],[128,.25]]){let l=Array.from({length:o*o},i),c=r/o;for(let h=0;h<r;h++)for(let u=0;u<r;u++){let d=u/c,f=h/c,m=d|0,x=f|0,g=d-m,p=f-x;g=g*g*(3-2*g),p=p*p*(3-2*p);let M=(v,y)=>l[y%o*o+v%o];t[h*r+u]+=a*((M(m,x)*(1-g)+M(m+1,x)*g)*(1-p)+(M(m,x+1)*(1-g)+M(m+1,x+1)*g)*p)}}let n=new Uint8Array(r*r*4);for(let o=0;o<r*r;o++)n[o*4]=n[o*4+1]=n[o*4+2]=Math.min(255,t[o]/1.15*255),n[o*4+3]=255;let s=Uc=new sr(n,r,r);return s.wrapS=s.wrapT=kn,s.magFilter=bi,s.minFilter=Yi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function Nc(r,t=.35,e=.35){return r.onBeforeCompile=i=>{i.uniforms.dtx={value:Cx()},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(position, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D dtx;`).replace("#include <color_fragment>",`#include <color_fragment>
      { vec3 wn = abs(cross(dFdx(vWp), dFdy(vWp))); vec2 q = wn.y > wn.x && wn.y > wn.z ? vWp.xz : (wn.x > wn.z ? vWp.zy : vWp.xy);
        float a = texture2D(dtx, q * ${t.toFixed(4)}).r, b = texture2D(dtx, q * ${(t*.13).toFixed(4)}).r; diffuseColor.rgb *= 1.0 + (a - 0.5) * ${(e*1.6).toFixed(3)} + (b - 0.5) * ${e.toFixed(3)}; }`)},r.customProgramCacheKey=()=>"dt"+t+"_"+e,r}function Mr(r,t,e,i=130,n=!0){let s=new Me,o=new Map,a=new le,l=new Pe,c=new I,h=new I,u=new I(0,1,0);for(let d of e){let f=Math.floor(d.x/i)+","+Math.floor(d.z/i);(o.get(f)||o.set(f,[]).get(f)).push(d)}for(let d of o.values()){let f=new ci(r,t,d.length);d.forEach((m,x)=>{a.compose(c.set(m.x,m.y,m.z),l.setFromAxisAngle(u,m.r||0),h.set(m.s,m.sy||m.s,m.s)),f.setMatrixAt(x,a),f.setColorAt(x,_r.set(m.c||16777215))}),f.castShadow=n,f.computeBoundingSphere(),s.add(f)}return s}var $n=1200,zc=$n/2,br=(r,t,e)=>r<t?t:r>e?e:r,ks=(r,t,e)=>{let i=br((e-r)/(t-r),0,1);return i*i*(3-2*i)},Yn=[{n:"town",x:0,z:0,r:122,b:60},{n:"west farm",x:-330,z:160,r:42,b:40},{n:"east farm",x:300,z:230,r:42,b:40},{n:"hamlet",x:-270,z:-260,r:40,b:40},{n:"outpost",x:200,z:-290,r:30,b:45}],kc={town:{x:0,z:0,r:135},farms:{x:-330,z:160,r:105},ridge:{x:200,z:-290,r:105}},na=[[6.4,[[-620,70],[-480,95],[-390,95],[-300,88],[-210,40],[-122,0],[122,0],[200,-8],[290,60],[360,150],[470,180],[620,160]]],[5.2,[[40,0],[40,-112],[70,-190],[150,-245],[200,-262],[290,-330],[330,-450],[350,-620]]],[5.2,[[-34,0],[-34,112],[-60,200],[-40,330],[-90,450],[-80,620]]],[3.6,[[-390,95],[-345,125],[-335,165]]],[3.6,[[360,150],[325,190],[305,225]]],[3.6,[[40,-112],[-60,-175],[-170,-205],[-262,-240],[-330,-330],[-400,-480]]]],sa=[[-215,-75,150,100,"wheat"],[-430,5,170,110,"plow"],[-195,185,140,130,"barley"],[-445,300,170,120,"wheat"],[-250,330,160,110,"rape"],[165,130,130,120,"wheat"],[455,60,170,110,"rape"],[450,310,150,140,"plow"],[210,375,200,110,"barley"],[45,235,120,120,"pasture"],[-110,-300,110,110,"plow"],[-430,-140,150,120,"barley"],[-60,-120,100,76,"pasture"],[330,-80,150,90,"pasture"],[60,420,90,110,"wheat"]],Uu=[[-440,-430,150,100],[430,-440,150,110],[90,-430,130,85],[500,-150,80,110],[-535,190,50,90],[330,500,190,70],[-330,500,150,70],[285,-215,60,40],[110,-300,40,60]],Ix={wheat:"#b8a066",plow:"#7a6248",barley:"#98a066",rape:"#bdb04a",pasture:"#7c8a52"};function Nu(r,t){let e=Ls(77),i=Wn(11),n=(L,z,V,G)=>{let X=G[0]-V[0],nt=G[1]-V[1],Z=br(((L-V[0])*X+(z-V[1])*nt)/(X*X+nt*nt),0,1);return Math.hypot(L-V[0]-X*Z,z-V[1]-nt*Z)},s=(L,z)=>{let V=1e9;for(let[G,X]of na)for(let nt=1;nt<X.length;nt++)V=Math.min(V,n(L,z,X[nt-1],X[nt])-G/2);return V},o=(L,z)=>14+e.fbm(L/420,z/420,3)*22+30*Math.exp(-((n(L,z,[60,-400],[330,-230])/95)**2))+13*Math.exp(-((n(L,z,[-560,230],[-430,420])/90)**2))+ks(480,600,Math.max(Math.abs(L),Math.abs(z)))*34;for(let L of Yn)L.y=o(L.x,L.z);let a=(L,z)=>{let V=o(L,z)+e.fbm(L/70,z/70,3)*3.2*ks(2,26,s(L,z));for(let G of Yn)V=G.y+(V-G.y)*ks(G.r,G.r+G.b,Math.hypot(L-G.x,z-G.z));return V},l=new wn({size:$n,segments:t?260:200,heightFn:a,colorFn:L=>L.setRGB(1,1,1)}),c=(L,z)=>l.height(L,z),h=new Ns($n,c),u=[],d=[],f=[],m=(L,z,V)=>{let G={p:new I(L,c(L,z),z),h:V,taken:null};return u.push(G),G},x=(L,z)=>{let V=1e9;for(let G of Yn)V=Math.min(V,Math.hypot(L-G.x,z-G.z)-G.r);return V},g=2048,p=g/$n,M=document.createElement("canvas");M.width=M.height=g;let v=M.getContext("2d",{willReadFrequently:!0}),y=L=>(L+zc)*p;{let z=v.createImageData(512,512),V=document.createElement("canvas");V.width=V.height=512;for(let G=0;G<512;G++)for(let X=0;X<512;X++){let nt=(X+.5)/512*$n-zc,Z=(G+.5)/512*$n-zc,Y=e.fbm(nt/60,Z/60,3),q=Math.hypot(c(nt+3,Z)-c(nt-3,Z),c(nt,Z+3)-c(nt,Z-3))/6,et=ks(.42,.65,q),w=(G*512+X)*4,D=0;for(let K of Uu)D=Math.max(D,1-ks(.8,1.15,Math.hypot((nt-K[0])/K[2],(Z-K[1])/K[3])));let O=116+Y*36,H=121+Y*22,N=74+Y*16;z.data[w]=(O+(124-O)*et)*(1-D*.32),z.data[w+1]=(H+(116-H)*et)*(1-D*.34),z.data[w+2]=(N+(98-N)*et)*(1-D*.2),z.data[w+3]=255}V.getContext("2d").putImageData(z,0,0),v.imageSmoothingQuality="high",v.drawImage(V,0,0,g,g)}let T=(L,z,V=0)=>sa.find(G=>Math.abs(L-G[0])<G[2]/2-V&&Math.abs(z-G[1])<G[3]/2-V);for(let[L,z,V,G,X]of sa){let nt=y(L-V/2),Z=y(z-G/2);if(v.fillStyle=Ix[X],v.globalAlpha=.93,v.fillRect(nt,Z,V*p,G*p),v.globalAlpha=1,X!=="pasture"){let Y=V<G,q=Math.round((Y?V:G)/2.2);for(let et=0;et<q;et++)v.fillStyle=et%2?"rgba(255,240,190,.09)":"rgba(40,25,5,.16)",Y?v.fillRect(nt+et*V*p/q,Z,V*p/q*.55,G*p):v.fillRect(nt,Z+et*G*p/q,V*p,G*p/q*.55)}}v.lineJoin=v.lineCap="round";let S=(L,z,V,G)=>{v.strokeStyle=V,v.lineWidth=z*p,v.setLineDash(G?G.map(X=>X*p):[]),v.beginPath(),L.forEach((X,nt)=>v[nt?"lineTo":"moveTo"](y(X[0]),y(X[1]))),v.stroke()};for(let[L,z]of na)S(z,L+3.4,"rgba(128,112,82,.55)");v.fillStyle="#8f8a7e";for(let L of Yn)if(L.n==="town")v.fillRect(y(-104),y(-7.5),208*p,15*p),v.fillRect(y(32),y(-104),16*p,104*p),v.fillRect(y(-42),0+y(0),16*p,104*p),v.fillRect(y(-21),y(-25),42*p,48*p);else{let z=v.createRadialGradient(y(L.x),y(L.z),4,y(L.x),y(L.z),L.r*p);z.addColorStop(0,"rgba(133,115,84,.95)"),z.addColorStop(.6,"rgba(128,112,80,.6)"),z.addColorStop(1,"rgba(120,110,70,0)"),v.fillStyle=z,v.fillRect(y(L.x-L.r),y(L.z-L.r),2*L.r*p,2*L.r*p)}for(let[L,z]of na)L>4?S(z,L,"#5d5e5e"):(S(z,L,"#8d7a58"),S(z,.8,"#7b8148"));S(na[0][1],.22,"#d9d6c6",[3,4]),v.setLineDash([]),v.strokeStyle="rgba(70,66,58,.35)",v.lineWidth=1;for(let L=0;L<=21;L++)v.beginPath(),v.moveTo(y(-21+L*2),y(4)),v.lineTo(y(-21+L*2),y(23)),v.moveTo(y(-21+L*2),y(-25)),v.lineTo(y(-21+L*2),y(-4)),v.stroke();let C=v.getImageData(0,0,g,g).data,A=new ki(M);A.colorSpace=Xe,A.anisotropy=8,l.mesh.material.dispose(),l.mesh.material=Nc(new pe({map:A}),.42,.42),r.add(l.mesh);let b=new zs,_=new zs,R=(L,z,V,G,X,nt,Z)=>h.add(Object.assign({x0:L,x1:z,y0:V,y1:G,z0:X,z1:nt},Z)),U=(L,z)=>"#"+new Gt(L).multiplyScalar(z).getHexString(),k=(L,z,V,G)=>{let X=(Z,Y)=>G===0?[L+Z,z+Y]:G===1?[L+Y,z-Z]:G===2?[L-Z,z-Y]:[L-Y,z+Z];return{T:X,bx:(Z,Y,q,et,w,D,O,H)=>{let N=X(Z,w),K=X(Y,D),st=Math.min(N[0],K[0]),dt=Math.max(N[0],K[0]),pt=Math.min(N[1],K[1]),ut=Math.max(N[1],K[1]);O&&b.box(st,dt,V+q,V+et,pt,ut,O,q>1),H&&R(st,dt,V+q,V+et,pt,ut,H===!0?null:H)},v:(Z,Y,q)=>{let et=X(Z,q);return[et[0],V+Y,et[1]]}}},B=(L,z,V,G,X,nt,Z,Y,q,et,w,D)=>{let O=(N,K,st,dt,pt,ut,Et=0)=>z==="x"?L.bx(N,K,st,dt,X-Et,nt+Et,pt,ut):L.bx(X-Et,nt+Et,st,dt,N,K,pt,ut),H=V;for(let N of et.slice().sort((K,st)=>K.c-st.c)){let K=N.c-N.w/2,st=N.c+N.w/2;if(K>H&&O(H,K,Z,Z+Y,q,!0),N.y0>0&&O(K,st,Z,Z+N.y0,q,!0),N.y1<Y&&O(K,st,Z+N.y1,Z+Y,q,!0),H=st,w){let dt=w.c;if(O(K-.12,K,Z+N.y0,Z+N.y1+.12,dt,null,.04),O(st,st+.12,Z+N.y0,Z+N.y1+.12,dt,null,.04),O(K,st,Z+N.y1,Z+N.y1+.12,dt,null,.04),N.y0>0&&O(K-.15,st+.15,Z+N.y0-.09,Z+N.y0,dt,null,.09),N.y0>0&&w.sh)for(let[pt,ut]of[[K-.12-N.w*.5,K-.14],[st+.14,st+.12+N.w*.5]]){let Et=D>0?nt:X-.07,zt=Et+.07;z==="x"?L.bx(pt,ut,Z+N.y0-.02,Z+N.y1+.05,Et,zt,w.sh):L.bx(Et,zt,Z+N.y0-.02,Z+N.y1+.05,pt,ut,w.sh)}}}H<G&&O(H,G,Z,Z+Y,q,!0)},Q=(L,z,V,G,X,nt,Z,Y=.45)=>{let q=z/2,et=V/2,w=Y*X/et,D=_,O=pt=>pt/2.4,H=[[-q-Y,G-w,et+Y],[q+Y,G-w,et+Y],[q+Y,G+X,0],[-q-Y,G+X,0]].map(pt=>L.v(...pt)),N=[[q+Y,G-w,-et-Y],[-q-Y,G-w,-et-Y],[-q-Y,G+X,0],[q+Y,G+X,0]].map(pt=>L.v(...pt)),K=Math.hypot(et,X),st=[[0,0],[O(z),0],[O(z),O(K)],[0,O(K)]];D.quad(...H,nt,st),D.quad(...N,nt,st);let dt=pt=>[pt[0],pt[1]-.12,pt[2]];D.quad(...H.map(dt).reverse(),U(nt,.5),st),D.quad(...N.map(dt).reverse(),U(nt,.5),st),b.tri(L.v(-q,G,-et),L.v(-q,G,et),L.v(-q,G+X-.1,0),Z),b.tri(L.v(q,G,et),L.v(q,G,-et),L.v(q,G+X-.1,0),Z),L.bx(-q,q,G,G+X*.55,-et*.5,et*.5,null,!0)},$=3.05,tt=.3,j=(L,z=1.1)=>({c:L,w:z,y0:.95,y1:2.2}),Mt=L=>({c:L,w:1.6,y0:0,y1:2.25});function bt(L,z,V){for(let[G,X]of[[-z/2-.7,-V/2+.9],[z/2+.7,V/2-.9],[-z/2+.9,V/2+.7],[z/2-.9,-V/2-.7],[z/2+.7,-V/2+.9],[-z/2-.7,V/2-.9]]){let nt=L.T(G,X);m(nt[0],nt[1],3)}}function Ut(L,z,V){let G=L.T(-z/2,-V/2),X=L.T(z/2,V/2);d.push({x0:Math.min(G[0],X[0]),x1:Math.max(G[0],X[0]),z0:Math.min(G[1],X[1]),z1:Math.max(G[1],X[1])})}let Zt=(L,z,V,G,X,nt)=>{let Z=z/2,Y=V/2,q=(D,O)=>{let H=L.T(D,O);return{x:H[0],z:H[1]}},et=(D,O,H,N)=>{let K=q(D,H),st=q(O,N);return{x0:Math.min(K.x,st.x),x1:Math.max(K.x,st.x),z0:Math.min(K.z,st.z),z1:Math.max(K.z,st.z)}},w=h.addHouse({...et(-Z,Z,-Y,Y),y:G,fl:X,mid:q(.5,.5),win:[],rooms:[[q(Z-1.5,.5),q(-Z+1.5,Y-1.5),q(Z-1.5,-Y+1.5),q(.5,Y-1.5)]],doors:nt.map(([D,O])=>({in:q(D,O*(Y-1.5)),at:q(D,O*Y),side:[q(D-1.5,O*(Y+.75)),q(D+1.5,O*(Y+.75)),q(D-2.6,O*(Y+.8)),q(D+2.6,O*(Y+.8))]}))});if(w.window=(D,O,H,N,K)=>{let st=q(D,O),dt=q(H,N),pt=q(0,0),ut;K?(ut={p:new I(st.x,G+$,st.z),h:.95,taken:null},ut.p.up=w,u.push(ut)):ut=m(st.x,st.z,.95),ut.house=w,ut.nx=dt.x-pt.x,ut.nz=dt.z-pt.z,w.win.push(ut)},X>1){let D=-Z+1.5,O=D+2.95,H=-Y+.3,N=H+1.35;w.zone=et(-Z,O,-Y,N+.25),w.strip=et(-Z,D+.1,-Y,N-.1),w.hole=et(D-.33,O+.1,-Y-1,N+.4),w.foot=[q(D,N+.85),q(D-.6,H+.68)],w.exit=q(O+.5,H+.68),w.corners=[q(O+.5,N+.55),q(D-.55,N+.55)],w.inHole=(K,st)=>K>D-.4&&K<O+.2&&st<N+.4,w.rooms.push([q(Z-1.3,.5),q(-Z+1.4,Y-1.4),q(Z-1.3,-Y+1.3),q(0,Y-1.4)].map(K=>Object.assign(K,{up:w})))}return w},ie=(L,z,V,G,X,nt=1.2)=>(X%2&&([V,G]=[G,V]),d.some(Z=>L-V/2-nt<Z.x1&&L+V/2+nt>Z.x0&&z-G/2-nt<Z.z1&&z+G/2+nt>Z.z0));function rt(L,z,V,G,X,nt,Z){let Y=k(L,z,c(L,z)+.02,V),q=G/2,et=X/2,w=nt>1,D=.12+nt*$,O={c:Z.trim,sh:Z.sh};Ut(Y,G,X),bt(Y,G,X),Y.bx(-q,q,-1.2,.12,-et,et,Z.floor||"#7d6248",{walk:!0}),Y.bx(-q-.06,q+.06,-1.2,.5,et,et+.06,Z.base),Y.bx(-q-.06,q+.06,-1.2,.5,-et-.06,-et,Z.base),Y.bx(-q-.06,-q,-1.2,.5,-et,et,Z.base),Y.bx(q,q+.06,-1.2,.5,-et,et,Z.base);let H,N=-q+2.5+Math.floor(i()*(G-5)),K=[];for(let ut=-q+1.6;ut<=q-1.5;ut+=2.4)K.push(ut);let st=.5*(i()<.5?-1:1),dt=-q+tt+1.2,pt=-et+tt;for(let ut=0;ut<nt;ut++){let Et=.12+ut*$,zt=ut?K.map(vt=>j(vt)):[Mt(N),...K.filter(vt=>Math.abs(vt-N)>2.05).map(vt=>j(vt))],re=ut||!w?K.map(vt=>j(vt)).filter(vt=>ut||Math.abs(vt.c-st)>2):K.filter(vt=>vt>dt+4.4).map(vt=>j(vt));if(!ut){let vt=w?q-2.5+q%1:st,Se=re.filter(Yt=>Math.abs(Yt.c-vt)>2.05);re.length=0,re.push(Mt(vt),...Se),H=Zt(Y,G,X,Y.v(0,.12,0)[1],nt,[[N,1],[vt,-1]])}B(Y,"x",-q,q,et-tt,et,Et,$,Z.wall,zt,O,1),B(Y,"x",-q,q,-et,-et+tt,Et,$,Z.wall,re,O,-1);let xe=X>7?[j(et*.4),j(-et*.4+(w?.6:0))]:[j(.2)];B(Y,"z",-et+tt,et-tt,-q,-q+tt,Et,$,Z.wall,xe,O,-1),B(Y,"z",-et+tt,et-tt,q-tt,q,Et,$,Z.wall,xe,O,1);for(let[vt,Se]of[[zt,1],[re,-1]])for(let Yt of vt){let si=Se*(et-tt-.7);Yt.y0&&!(ut&&H.inHole(Yt.c,si))&&H.window(Yt.c,si,0,Se,ut)}for(let vt of xe)for(let Se of[-1,1]){let Yt=Se*(q-tt-.7);ut&&H.inHole(Yt,vt.c)||H.window(Yt,vt.c,Se,0,ut)}let ye=Et+$-.2,Ae=Et+$,ue="#8a6c4c";if(w&&ut===0){let vt=dt+2.95,Se=pt+1.35;Y.bx(-q+tt,dt,ye,Ae,-et+tt,et-tt,ue,{walk:!0}),Y.bx(vt,q-tt,ye,Ae,-et+tt,et-tt,ue,{walk:!0}),Y.bx(dt,vt,ye,Ae,Se,et-tt,ue,{walk:!0});for(let Yt=0;Yt<9;Yt++)Y.bx(dt+Yt*.31,Yt===8?vt+.02:dt+(Yt+1)*.31+.02,.12,.12+(Yt+1)*.31,pt,Se,Yt%2?"#7a5c40":"#84664a",{walk:!0});Y.bx(dt,vt,Ae+.8,Ae+.88,Se,Se+.07,"#5d442e");for(let Yt=0;Yt<4;Yt++)Y.bx(dt+Yt*.95,dt+Yt*.95+.06,Ae,Ae+.8,Se,Se+.06,"#5d442e");Y.bx(dt,vt,Ae,Ae+.9,Se,Se+.07,null,!0)}else Y.bx(-q+tt,q-tt,ye,Ae,-et+tt,et-tt,ue,{walk:!0})}{let ut=q-1.7,Et=et-1.9;if(Math.abs(ut-N)>2.2){Y.bx(ut-.7,ut+.7,.84,.92,Et-.45,Et+.45,"#6e5034");for(let[zt,re]of[[-.6,-.36],[.54,-.36],[-.6,.3],[.54,.3]])Y.bx(ut+zt,ut+zt+.07,.12,.84,Et+re,Et+re+.07,"#5b412a");Y.bx(ut-.7,ut+.7,.12,.92,Et-.45,Et+.45,null,!0)}}if(Z.flat)Y.bx(-q-.2,q+.2,D,D+.25,-et-.2,et+.2,U(Z.wall,.8),{walk:!0});else{Q(Y,G,X,D,X*.42,Z.roof,Z.wall);let ut=q*.55;Y.bx(ut-.35,ut+.35,D,D+X*.42+.7,-et*.35-.35,-et*.35+.35,"#8a5a44")}}function xt(L,z,V,G=12,X=18){let nt=k(L,z,c(L,z)+.02,V),Z=G/2,Y=X/2,q="#7c4a34",et={c:.5,w:4,y0:0,y1:3.4};Ut(nt,G,X),bt(nt,G,X),nt.bx(-Z,Z,-1.2,.08,-Y,Y,"#8b7a58",{walk:!0});for(let[D,O,H]of[[Y-tt,Y,1],[-Y,-Y+tt,-1]])B(nt,"x",-Z,Z,D,O,.08,4.2,q,[et],{c:"#d8d2c2"},H);for(let[D,O,H]of[[-Z,-Z+tt,-1],[Z-tt,Z,1]])B(nt,"z",-Y+tt,Y-tt,D,O,.08,4.2,q,[j(-4),j(4)],{c:"#d8d2c2"},H);{let D=Zt(nt,G,X,nt.v(0,.08,0)[1],1,[[et.c,1],[et.c,-1]]);for(let O of D.doors)O.side=O.side.map((H,N)=>{let K=[-2.7,2.7,-3.8,3.8][N],st=nt.T(et.c+K,(O===D.doors[0]?1:-1)*(Y+.75));return{x:st[0],z:st[1]}});for(let O of[-1,1])for(let H of[-4,4])[[-1,-4],[1,4]].some(N=>N[0]===O&&N[1]===H)||D.window(O*(Z-tt-.7),H,O,0,0)}let w=k(L,z,c(L,z)+.02,(V+1)%4);Q(w,X,G,4.28,3.6,"#6d5a52",q);for(let[D,O]of[[-Z+1.6,-4],[-Z+1.6,-2.5],[Z-1.6,3],[Z-1.6,4.6]])nt.bx(D-.9,D+.9,.08,1.2,O-.7,O+.7,"#c2a255",!0);{let D=nt.T(-Z+1.6,-1);m(D[0],D[1],1.2);let O=nt.T(Z-1.6,1.6);m(O[0],O[1],1.2)}}let kt=(L,z,V,G,X=1.05,nt="#8f897b",Z=.45)=>{let Y=L===V,q=Math.abs(Y?G-z:V-L),et=Math.max(1,Math.round(q/4)),w=Math.sign(Y?G-z:V-L)*q/et;for(let D=0;D<et;D++){let O=(Y?z:L)+w*D,H=O+w,N=Math.min(O,H),K=Math.max(O,H),st=(N+K)/2,dt=Y?L:st,pt=Y?st:z;if(s(dt,pt)<1.2||ie(dt,pt,Y?1:4,Y?4:1,0,0))continue;let ut=c(dt,pt),Et=Y?[L-Z/2,L+Z/2,N,K]:[N,K,z-Z/2,z+Z/2];b.box(Et[0],Et[1],ut-.8,ut+X,Et[2],Et[3],nt),b.box(Et[0]-.05,Et[1]+.05,ut+X,ut+X+.09,Et[2]-.05,Et[3]+.05,U(nt,.82)),R(Et[0],Et[1],ut-1,ut+X+.05,Et[2],Et[3]);for(let zt of[-1,1])m(Y?L+zt*.85:st,Y?st:z+zt*.85,X)}},yt=(L,z,V,G,X,nt)=>{if(ie(L,z,V,G,0,.3))return;let Z=c(L,z);b.box(L-V/2,L+V/2,Z-.5,Z+X,z-G/2,z+G/2,nt),R(L-V/2,L+V/2,Z-1,Z+X,z-G/2,z+G/2);for(let[Y,q]of[[V/2+.7,0],[-V/2-.7,0],[0,G/2+.7],[0,-G/2-.7]])m(L+Y,z+q,X);return Z},Vt=(L,z,V)=>{for(let nt=0;nt<4;nt++)for(let Z=0;Z<6-nt%2;Z++){let Y=-1.7+(Z+nt%2*.5)*.5666666666666667,q=c(L,z)+nt*.25;V?b.box(L-.28,L+.28,q,q+.24,z+Y+.02,z+Y+3.4/6-.02,Z%2?"#a3946c":"#958660"):b.box(L+Y+.02,L+Y+3.4/6-.02,q,q+.24,z-.28,z+.28,Z%2?"#a3946c":"#958660")}let X=c(L,z);V?R(L-.3,L+.3,X-1,X+1,z-3.4/2,z+3.4/2):R(L-3.4/2,L+3.4/2,X-1,X+1,z-.3,z+.3);for(let nt of[-1,1])m(V?L+nt:L,V?z:z+nt,1)},Qt=(L,z,V,G)=>{if(ie(L,z,V?2:4.4,V?4.4:2,0,.4))return;let X=k(L,z,c(L,z),V?0:1);X.bx(-.9,.9,.35,.95,-2.1,2.1,G),X.bx(-.78,.78,.95,1.45,-1.1,1,"#22262a"),X.bx(-.8,.8,1.42,1.5,-.95,.85,G);for(let nt of[-.86,.66])for(let Z of[-1.5,1.05])X.bx(nt,nt+.2,0,.62,Z,Z+.62,"#1b1b1b");X.bx(-.9,.9,-.5,1.4,-2.1,2.1,null,!0);for(let[nt,Z]of[[1.6,0],[-1.6,0],[0,2.8],[0,-2.8]]){let Y=X.T(nt,Z);m(Y[0],Y[1],1.3)}},Jt=["#d9cdb4","#cdbb98","#d3c6bb","#c6a58a","#bfc3b8","#dcd6c8"],he=["#9a6450","#8d5c4a","#85604f","#6a6b6e"],ht=["#4d6b58","#4b5f77","#7a3d33","#5b4a3a",null],ft=L=>L[Math.floor(i()*L.length)],F=()=>({wall:ft(Jt),roof:ft(he),trim:"#e9e4d6",sh:ft(ht),base:"#857d70"}),Ot=(L,z,V,G,X,nt)=>{let Z=z;for(;Z<V;){let Y=ft([8,8,10,10,12]),q=Math.round(Z+Y/2),et=L==="x"?q:G,w=L==="x"?G:q,D=8;if(q+Y/2>V)break;if(nt.some(([O,H])=>q+Y/2>O&&q-Y/2<H)){Z+=2;continue}ie(et,w,Y,D,X)||rt(et,w,X,Y,D,i()<.6?2:1,F()),Z=q+Y/2+ft([2,3,4])}};{let L=k(0,-38,c(0,-38)+.02,0),z="#b9b1a0";Ut(L,12,22),bt(L,12,22),L.bx(-6,6,-1.2,.12,-11,11,"#8b8578",{walk:!0});let V=Y=>({c:Y,w:1.2,y0:1.5,y1:5}),G={c:"#d8d2c2"};B(L,"x",-6,6,11-tt,11,.12,7,z,[{c:.5,w:2.4,y0:0,y1:3.2}],G,1),B(L,"x",-6,6,-11,-11+tt,.12,7,z,[Mt(3.5)],G,-1);for(let[Y,q,et]of[[-6,-6+tt,-1],[6-tt,6,1]])B(L,"z",-11+tt,11-tt,Y,q,.12,7,z,[-7,-2.5,2,6.5].map(V),G,et);Q(k(0,-38,c(0,-38)+.02,1),22,12,7.12,5.6,"#5a5b60",z);for(let Y=0;Y<5;Y++)for(let q of[-1,1])L.bx(q*3-1.5,q*3+1.5,.12,.95,-6+Y*2.6,-5.6+Y*2.6,"#6a4c32",!0);L.bx(-1.3,1.3,.12,1.1,-9.2,-8.4,"#cfc8b8",!0);let X=k(-9,-30,c(0,-38),0);Ut(X,6,6),bt(X,6,6),X.bx(-3,3,-1,19,-3,3,z,!0),X.bx(-3.2,3.2,12,12.4,-3.2,3.2,"#d8d2c2"),X.bx(-3.3,3.3,19,19.5,-3.3,3.3,"#d8d2c2");for(let Y of[-1,1])X.bx(-.8,.8,14,17.4,Y*3-.03,Y*3+.03,"#26282b"),X.bx(Y*3-.03,Y*3+.03,14,17.4,-.8,.8,"#26282b");let nt=X.v(0,30,0),Z=[[-3.5,3.5],[3.5,3.5],[3.5,-3.5],[-3.5,-3.5]].map(Y=>X.v(Y[0],19.5,Y[1]));for(let Y=0;Y<4;Y++)_.tri(Z[Y],Z[(Y+1)%4],nt,"#4f5358",[[0,0],[3,0],[1.5,4]])}rt(2,31,2,16,10,2,{wall:"#cbb894",roof:"#5e5f63",trim:"#efe9da",sh:"#4b5f77",base:"#857d70"});let mt=[[-42,-26],[32,48]];Ot("x",-106,104,-12,0,[[-23,23],mt[1]]),Ot("x",-106,104,12,2,[[-23,23],mt[0]]),Ot("z",-104,-22,52,3,[]),Ot("z",-104,-22,28,1,[[-52,-24]]),Ot("z",22,104,-46,1,[]),Ot("z",42,104,-22,3,[]);for(let[L,z,V]of[[-78,-36,0],[-60,-52,1],[84,-34,0],[82,34,2],[66,44,2],[-82,38,2]])ie(L,z,10,8,V)||rt(L,z,V,10,8,1+(i()<.4),F());for(let[L,z,V,G]of[[-100,-24,-66,-24],[-100,-24,-100,-60],[62,-26,100,-26],[100,-26,100,-66],[-104,26,-64,26],[60,26,104,26],[104,26,104,60],[-62,60,-62,96],[16,44,16,80],[16,80,-12,80],[70,-50,70,-90]])kt(L,z,V,G);for(let[L,z,V,G]of[[-57,2,0,"#5b6a78"],[14,9,1,"#7a2f28"],[66,-2.2,0,"#3f4a44"],[41,-58,1,"#8a8a86"],[-35,62,1,"#6e6a52"],[-12,-14,0,"#30363c"],[91,2.4,0,"#4a3f36"]])Qt(L,z,V,G);for(let[L,z,V]of[[-22,1.5,1],[24,-1.5,1],[6,-12,0],[-8,12,0],[40,-24,0],[-34,26,0],[-88,0,1],[88,-1,1],[44,-88,0],[-30,90,0]])Vt(L,z,V);yt(4,11,3.2,3.2,.9,"#a8a294");for(let L=0;L<22;L++){let z=Math.round((i()-.5)*190),V=Math.round((i()-.5)*190);Math.hypot(z,V)<105&&s(z,V)>1.5&&yt(z,V,1.1,1.1,1.1,ft(["#7a5c38","#86663f","#5c6a4c"]))}for(let L of[Yn[1],Yn[2]]){let{x:z,z:V}=L,G=L.n==="west farm"?1:-1;rt(z-G*16,V-18,0,12,8,2,{...F(),wall:"#c9b79a"}),xt(z+G*18,V+2,0),xt(z-G*18,V+16,1,10,14),kt(z-30,V-32,z+30,V-32),kt(z-32,V-30,z-32,V+6),kt(z+32,V-30,z+32,V+30),Vt(z,V-24,0),Vt(z+G*3,V+24,0),Qt(z+G*4,V-8,1,"#8c3b2c");let X=c(z,V),nt=[];for(let q=0;q<12;q++)nt.push([Math.cos(q/6*Math.PI)*2.2,-Math.sin(q/6*Math.PI)*2.2]);let Z=z+G*30,Y=V-14;for(let q=0;q<12;q++){let et=nt[q],w=nt[(q+1)%12];b.quad([Z+et[0],X-1,Y+et[1]],[Z+w[0],X-1,Y+w[1]],[Z+w[0],X+9,Y+w[1]],[Z+et[0],X+9,Y+et[1]],"#a9adad"),b.tri([Z+et[0],X+9,Y+et[1]],[Z+w[0],X+9,Y+w[1]],[Z,X+11,Y],"#8d9293")}R(Z-1.9,Z+1.9,X-1,X+10,Y-1.9,Y+1.9)}for(let[L,z,V,G]of[[-284,-276,1,10],[-256,-278,0,8],[-250,-242,3,10],[-286,-244,1,8],[-268,-302,0,12]])rt(L,z,V,G,8,1+(i()<.5),F());kt(-300,-290,-300,-236),kt(-240,-290,-240,-256),Vt(-268,-258,0);{let L={wall:"#8f938c",trim:"#7c807a",sh:null,base:"#7c807a",floor:"#7f827d",flat:!0};rt(188,-302,0,8,6,1,L),rt(214,-298,3,8,6,1,L);let z=c(200,-290),V="#b9bcbc";for(let[G,X]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.box(200+G-.09,200+G+.09,z-1,z+34,-290+X-.09,-290+X+.09,V);for(let G=2;G<34;G+=2.5)b.box(199,201,z+G,z+G+.09,-291.05,-290.95,G%5?V:"#a8412f"),b.box(199,201,z+G,z+G+.09,-289.05,-288.95,V),b.box(198.95,199.05,z+G,z+G+.09,-291,-289,V),b.box(200.95,201.05,z+G,z+G+.09,-291,-289,G%5?V:"#a8412f");R(198.9,201.1,z-1,z+3,-291.1,-288.9);for(let[G,X,nt]of[[186,-276,0],[198,-272,0],[212,-277,0],[178,-290,1],[178,-302,1],[226,-288,1],[194,-314,0],[208,-313,0]])Vt(G,X,nt);for(let[G,X]of[[206,-284],[193,-289],[204,-304]])yt(G,X,1.4,1.4,1.2,"#5c6a4c")}for(let L of sa)if(L[4]==="barley"||L[4]==="pasture")for(let z=0;z<7;z++){let V=Math.round(L[0]+(i()-.5)*(L[2]-16)),G=Math.round(L[1]+(i()-.5)*(L[3]-16));x(V,G)>4&&s(V,G)>3&&yt(V,G,1.5,1.3,1.25,"#b99a50")}let Ft=[],wt=(L,z)=>{if(x(L,z)<6||s(L,z)<3||ie(L,z,4,4,0))return;let V=c(L,z),G=i();if(G<.55){let X=.8+i()*.55;Ft.push({x:L,y:V+.25,z,s:X,sy:X*.95,r:i()*6,c:ft(["#8d897e","#7f7c73","#979183"])}),R(L-X,L+X,V-1,V+X*1.05,z-X,z+X);for(let[nt,Z]of[[X+.7,0],[-X-.7,0],[0,X+.7],[0,-X-.7]])m(L+nt,z+Z,1)}else{let X=i()<.5,nt=2.4+i(),Z=G<.8?.75:1,Y=G<.8?"#6d5941":"#7d7050",q=G<.8?.35:.7,et=X?[L-q,L+q,z-nt,z+nt]:[L-nt,L+nt,z-q,z+q];b.box(et[0],et[1],V-.4,V+Z,et[2],et[3],Y),R(et[0],et[1],V-1,V+Math.max(Z,.85),et[2],et[3]);for(let w of[-1,1])for(let D of[-1.3,0,1.3])m(X?L+w*(q+.7):L+D,X?z+D:z+w*(q+.7),1)}};for(let L=0;L<330;L++)wt((i()-.5)*1060,(i()-.5)*1060);for(let L of Yn.slice(1))for(let z=0;z<26;z++){let V=i()*6.283,G=L.r+8+i()*95;wt(L.x+Math.cos(V)*G,L.z+Math.sin(V)*G)}for(let L=0;L<46;L++){let z=i()*6.283,V=128+i()*80;wt(Math.cos(z)*V,Math.sin(z)*V)}let qt=[],Rt=[],P=[],E=new Uint8Array(120*120),J=["#6b7d46","#77874c","#637542","#828c52"],ot=["#4c6446","#465d42","#556c4a"],ct=(L,z,V,G,X)=>{x(z,V)<2&&L!==Rt||s(z,V)<2.2||ie(z,V,2,2,0,1)||(L.push({x:z,y:c(z,V)-.15,z:V,s:G,sy:G*(.88+i()*.3),r:i()*6.3,c:X}),f.push({x:z,z:V,r:.34*G}))};for(let[L,z,V,G]of sa)for(let[X,nt,Z,Y]of[[L-V/2,z-G/2,L+V/2,z-G/2],[L-V/2,z+G/2,L+V/2,z+G/2],[L-V/2,z-G/2,L-V/2,z+G/2],[L+V/2,z-G/2,L+V/2,z+G/2]]){if(i()<.22)continue;let q=X===Z,et=q?Y-nt:Z-X,w=Math.floor(et/4),D=Math.floor(i()*w);if(i()<.25){q?kt(X,nt+2,X,nt+et*.6):kt(X+2,nt,X+et*.6,nt);continue}for(let H=0;H<w;H++){if(Math.abs(H-D)<2||H%11===5)continue;let N=q?X:X+H*4+2,K=q?nt+H*4+2:nt;if(s(N,K)<4||x(N,K)<3||ie(N,K,5,5,0))continue;let st=c(N,K),dt=1.5;R(q?N-.6:N-2,q?N+.6:N+2,st-1,st+dt,q?K-2:K-.6,q?K+2:K+.6);for(let pt of[-1.2,1.2])m(q?N+pt:N,q?K:K+pt,dt);for(let pt=0;pt<4;pt++){let ut=-1.6+pt*1.05;qt.push({x:q?N+(i()-.5)*.4:N+ut,y:st+.55,z:q?K+ut:K+(i()-.5)*.4,s:.95+i()*.3,sy:1+i()*.35,r:i()*6,c:ft(J)})}H%4===1&&i()<.6&&ct(Rt,q?N+1.4:N,q?K:K+1.4,.9+i()*.6,ft(J))}}for(let[L,z,V,G]of Uu){let X=Math.floor(Math.PI*V*G/(t?85:150));for(let nt=0;nt<X;nt++){let Z=i()*6.283,Y=Math.sqrt(i()),q=L+Math.cos(Z)*Y*V,et=z+Math.sin(Z)*Y*G;Math.max(Math.abs(q),Math.abs(et))>585||T(q,et,-3)||(i()<.45?ct(P,q,et,1.1+i()*.7,ft(ot)):ct(Rt,q,et,.9+i()*.6,ft(J)),i()<.3&&s(q,et)>3&&qt.push({x:q+2,y:c(q+2,et)+.25,z:et,s:.6+i()*.5,r:i()*6,c:ft(J)}))}for(let nt=0;nt<120;nt++)for(let Z=0;Z<120;Z++)Math.hypot((Z*10-595-L)/V,(nt*10-595-z)/G)<.95&&(E[nt*120+Z]=1)}for(let L=0;L<26;L++){let z=(i()-.5)*220,V=(i()-.5)*220;Math.hypot(z,V)<118&&ct(Rt,z,V,.8+i()*.4,ft(J))}for(let L=0;L<150;L++){let z=(i()-.5)*1100,V=(i()-.5)*1100;!T(z,V,-2)&&x(z,V)>5&&ct(Rt,z,V,.8+i()*.7,ft(J))}let at=(L,z,V,G,X)=>{let nt=new Ao(G,X).toNonIndexed(),Z=nt.attributes.position,Y=nt.attributes.normal;for(let q=0;q<Z.count;q++){let et=Z.getX(q),w=Z.getY(q),D=Z.getZ(q),O=Math.hypot(et,w,D),H=1+.16*Math.sin(et*9+w*7+D*11+L*5);Y.setXYZ(q,et/O,w/O,D/O),Z.setXYZ(q,L+et*H,z+w*.86*H,V+D*H)}return nt},Bt=(L,z)=>{let V=[],G=[],X=[],nt=new Gt,Z=L.length?Math.max(...L.map(et=>et[1]+et[3])):1;for(let et of L){let w=at(...et,et[4]||0),D=w.attributes.position,O=w.attributes.normal;for(let H=0;H<D.count;H++){V.push(D.getX(H),D.getY(H),D.getZ(H)),G.push(O.getX(H),O.getY(H),O.getZ(H));let N=.5+.62*br((D.getY(H)-et[1]+et[3])/(2*et[3]),0,1)*(.7+.3*D.getY(H)/Z);X.push(N,N,N)}}for(let et of z){let w=et.attributes.position,D=et.attributes.normal,O=et.userData.c;nt.set(O||"#8a7a68");for(let H=0;H<w.count;H++)V.push(w.getX(H),w.getY(H),w.getZ(H)),G.push(D.getX(H),D.getY(H),D.getZ(H)),X.push(nt.r,nt.g,nt.b)}let Y=new Ee,q=(et,w)=>Y.setAttribute(et,new ge(new Float32Array(w),3));return q("position",V),q("normal",G),q("color",X),Y},Tt=(L,z,V)=>{let G=new hi(L,z,V,5,1,!0).toNonIndexed();return G.translate(0,V/2,0),G},Nt=(L,z,V,G)=>{let X=new Qi(L,z,7,1,!0).toNonIndexed();return X.translate(0,V+z/2,0),X.userData.c="#"+new Gt(G,G,G).getHexString(),X},ae=new pe({vertexColors:!0});r.add(Mr(Bt([[0,6,0,2.2,1],[1.7,4.4,.6,1.75],[-1.5,4.8,1,1.8],[.2,4.1,-1.7,1.7],[-1,3.6,-.6,1.3],[.6,3.5,1.7,1.3]],[Tt(.2,.36,3.8)]),ae,Rt,200),Mr(Bt([],[Tt(.14,.26,2.4),Nt(1.9,3.4,1.5,.62),Nt(1.5,3,3.5,.8),Nt(1.05,2.8,5.3,1)]),ae,P,200),Mr(Bt([[0,0,0,1]],[]),ae,qt,200,t));{let L=new Es(1,0);L.scale(1.15,.85,1.05);let z=L.attributes.position.count;L.setAttribute("color",new ge(new Float32Array(z*3).fill(1),3)),r.add(Mr(L,new pe({vertexColors:!0,flatShading:!0}),Ft,200))}let gt=document.createElement("canvas");gt.width=gt.height=128;let It=gt.getContext("2d");It.fillStyle="#d9d9d9",It.fillRect(0,0,128,128);for(let L=0;L<8;L++)for(let z=-1;z<8;z++){let V=z*16+L%2*8,G=L*16,X=196+Math.floor(i()*60);It.fillStyle=`rgb(${X},${X},${X})`,It.fillRect(V+.5,G,15,15),It.fillStyle="rgba(0,0,0,.42)",It.fillRect(V,G+13.5,16,2.5),It.fillStyle="rgba(0,0,0,.2)",It.fillRect(V,G,1,16)}let Wt=new ki(gt);Wt.wrapS=Wt.wrapT=kn,Wt.colorSpace=Xe,Wt.anisotropy=4,r.add(b.mesh(Nc(new pe({vertexColors:!0}),.5,.26)),_.mesh(new pe({vertexColors:!0,map:Wt})));let te=(L,z)=>{let V=(br(Math.floor(y(z)),0,g-1)*g+br(Math.floor(y(L)),0,g-1))*4;return[C[V],C[V+1],C[V+2]]},Lt=8,se=t?5:3,ee=t?70:45,be=(2*se+1)**2*ee,W=new zs,St=[];for(let L=0;L<8;L++){let z=L*.785+.3,V=Math.cos(z*2.3)*.36,G=Math.sin(z*3.1)*.36,X=.02,nt=.17+L%3*.08,Z=Math.cos(z)*.1,Y=Math.sin(z)*.1;W.tri([V-Math.cos(z)*X,0,G-Math.sin(z)*X],[V+Math.cos(z)*X,0,G+Math.sin(z)*X],[V+Z,nt,G+Y],"#ffffff"),St.push(.72,.72,1.3)}let it=W.geo(),lt=it.attributes.normal,Dt=it.attributes.color;for(let L=0;L<lt.count;L++)lt.setXYZ(L,0,1,0),Dt.setXYZ(L,St[L],St[L],St[L]);let Ct=new pe({vertexColors:!0,side:Ye});Ct.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",ne.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))};let Xt=new ci(it,Ct,be);Xt.frustumCulled=!1,Xt.receiveShadow=t,Xt.count=0,r.add(Xt);let Te=new le,We=new Pe,me=new I,fi=new I,Si=new I(0,1,0),Fs=new Gt,Os=1e9,Li=1e9;function Bs(L){let z=Math.floor(L.x/Lt),V=Math.floor(L.z/Lt);if(z===Os&&V===Li)return;Os=z,Li=V;let G=0,X=(z+.5)*Lt,nt=(V+.5)*Lt,Z=(se+.5)*Lt;for(let Y=V-se;Y<=V+se;Y++)for(let q=z-se;q<=z+se;q++){let et=Wn((q+500)*1009+(Y+500)*9176);for(let w=0;w<ee;w++){let D=(q+et())*Lt,O=(Y+et())*Lt,H=et()*6.28,N=et(),K=Math.hypot(D-X,O-nt)/Z;if(K>1||Math.abs(D)>595||Math.abs(O)>595)continue;let st=T(D,O),dt=te(D,O);if(dt[0]-dt[2]<24||dt[1]<dt[0]-4&&!(st&&st[4]!=="plow")||st&&st[4]==="plow"||x(D,O)<0&&dt[1]<dt[0]||h.inside(me.set(D,c(D,O)+.1,O)))continue;let pt=st&&st[4]!=="pasture",ut=(pt?1.5:1)*(.75+N*.6)*(1-ks(.72,1,K));ut<.1||(Te.compose(me.set(D,c(D,O)-.03,O),We.setFromAxisAngle(Si,H),fi.set(ut,ut*(pt?1.35:1),ut)),Xt.setMatrixAt(G,Te),Fs.setRGB(dt[0]/255*1.06,dt[1]/255*1.08,dt[2]/255,Xe),Xt.setColorAt(G,Fs),G++)}}Xt.count=G,Xt.instanceMatrix.needsUpdate=!0,Xt.instanceColor&&(Xt.instanceColor.needsUpdate=!0)}return r.add(new Do(16774888,.75)),h.buildNav(),{size:$n,terrain:l,world:h,coverPts:u,trees:f,veg:{g:E,n:120,c:10},prints:d,img:M,update:Bs,fog:[1.6,1.75]}}function ku(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Ee,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=zu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=zu(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function zu(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new ge(o,e,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var Fu=(r,t,e)=>r<t?t:r>e?e:r,vi=(r,t)=>r+Math.random()*(t-r),Pi=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),Zn=(r=0,t=0,e=0)=>new I(r,t,e),Ou={valley:{view:455,base:[[-30,385],[-45,-405]],points:[["A","West farm",-330,160,36,0],["B","Hamlet",-268,-258,36,1],["C","Town",0,10,38,-1],["D","East farm",300,230,36,0],["E","Outpost",200,-288,34,1]]},town:{view:235,base:[[-25,200],[45,-200]],points:[["A","West end",-80,-2,28,-1],["B","Square",0,10,28,-1],["C","East end",80,0,28,-1]]}},ra=class{constructor(t){let e=t.setup,i=Ou[e.cmap]||Ou.valley;this.M=t,this.view=i.view,this.tickets=[e.ct,e.ct],this.full=e.ct,this.capT=0,this.bleedT=4,this.reinT=5,this.alphaT=0,this.lost=[0,0],this.base=i.base.map(o=>t.world.place(Zn(o[0],0,o[1]))),this.points=i.points.map(([o,a,l,c,h,u])=>({id:o,name:a,x:l,z:c,r:h,owner:u,p:u===0?1:u===1?-1:0,n:[0,0],pos:Zn(l,0,c)}));let n=new hi(.05,.07,8,6),s=new li(2.4,1.4);s.translate(1.25,0,0);for(let o of this.points){let a=t.world.place(o.pos.clone()),l=o.flag=new Me;l.position.set(a.x,t.terrain.height(a.x,a.z),a.z);let c=new $t(n,new pe({color:12172733}));c.position.y=4,o.cloth=new $t(s,new pe({side:Ye,emissive:2236962})),l.add(c,o.cloth),t.scene.add(l),o.pos.y=l.position.y}this.flags()}flags(){for(let t of this.points)t.cloth.material.color.set(t.p>.02?3901149:t.p<-.02?13647918:15132383),t.cloth.position.y=1.6+Math.abs(t.p)*5.5}held(t){return this.points.filter(e=>e.owner===t).length}front(t,e){let i=this.base[1-t],n=1e9;for(let s of this.points)if(s.owner!==t){let o=Pi(s.pos,e);o<n&&(n=o,i=s.pos)}return i}near(t,e,i){let n=this.M,s=0;for(let o of n.units)o.team===t&&ce(o)&&Pi(o.pos,e)<i&&s++;return t===0&&ce(n.player)&&Pi(n.player.pos,e)<i&&s++,s}canSpawn(t,e){return e.owner===t&&this.near(1-t,e.pos,e.r+12)===0}spot(t,e){let i=this.base[t];if(!e)return Bu(this.M,i.x+vi(-10,10),i.z+vi(-10,10));let n=Pi(i,e.pos)||1,s=Math.atan2(i.x-e.x,i.z-e.z)+vi(-.7,.7),o=Math.min(e.r+8,n);return Bu(this.M,e.x+Math.sin(s)*o,e.z+Math.cos(s)*o)}pickSpawn(t){let e=null,i=Pi(this.base[t],this.front(t,this.base[t]))+vi(0,120);for(let n of this.points)if(this.canSpawn(t,n)){let s=Pi(n.pos,this.front(t,n.pos))+vi(0,160);s<i&&(i=s,e=n)}return e}squads(t,e){let i=this.M;for(;e>0;){let n=Math.min(4,e);e-=n,i.spawnForce(t,n,this.spot(t,this.pickSpawn(t)))}}start(){let t=this.M,e=t.setup;this.squads(0,e.friends-t.alphaSize),this.squads(1,e.enemies)}assign(t,e){let i=this.M,n=t.team,s=this.points[0],o=1e9;for(let c of this.points){let h=i.squads.filter(m=>m!==t&&m.team===n&&m.auto&&m.pt===c&&m.alive().length>1).length,u=c.n[1-n],d=c.owner===n&&Math.abs(c.p)>.98,f=Pi(c.pos,e)*.7+vi(0,110)+(d?h*260:h===1?-50:h>1?(h-1)*110:0);d?f+=u?-60:this.near(1-n,c.pos,130)?90:300:c.n[n]&&(f-=40),f<o&&(o=f,s=c)}t.pt=s,t.took=!1,t.objT=200;let a=Math.random()*6.283,l=Math.sqrt(Math.random())*s.r*.55;if(t.obj=i.world.place(Zn(s.x+Math.cos(a)*l,0,s.z+Math.sin(a)*l)),t.house=null,Math.random()<.5){let c=i.world.houses.filter(h=>Pi(h.mid,s.pos)<s.r-5&&h.win.length>3&&!i.squads.some(u=>u!==t&&u.house===h));if(c.length){let h=c[Math.floor(Math.random()*c.length)];t.house=h,t.garT=vi(40,80),t.obj=i.world.place(Zn(h.mid.x,0,h.mid.z))}}}onDeath(t){this.tickets[t.team]=Math.max(0,this.tickets[t.team]-1),this.lost[t.team]++}update(t){let e=this.M,i=e.setup,n=this.tickets,s=e.game.ui;if((this.capT-=t)<=0){this.capT=.25;for(let o of this.points){o.n[0]=this.near(0,o.pos,o.r),o.n[1]=this.near(1,o.pos,o.r);let a=Fu(o.n[0]-o.n[1],-4,4),l=o.p,c=o.owner;a&&(o.p=Fu(o.p+Math.sign(a)*(.025+.022*Math.abs(a))*.25*(o.n[0]&&o.n[1]?.5:1),-1,1),(l>0&&o.p<=0||l<0&&o.p>=0)&&o.owner>=0&&(s.killfeed(o.owner===0?`We are losing ${o.name}`:`${o.name} is up for grabs`),o.owner=-1),Math.abs(o.p)>=1&&c!==(o.p>0?0:1)&&(o.owner=o.p>0?0:1,s.message(o.owner===0?`${o.name} is ours`:`The enemy took ${o.name}`,2.6,o.owner===0?"good":"bad"),e.map3d&&(e.map3d.dirty=!0)))}this.flags()}if((this.bleedT-=t)<=0){this.bleedT=5;let o=this.held(0)-this.held(1);if(o){let a=o>0?1:0;n[a]=Math.max(0,n[a]-Math.min(2,Math.abs(o)))}}if((this.reinT-=t)<=0){this.reinT=5,e.squads=e.squads.filter(a=>a===e.friends||a.members.some(l=>!l.dead)),e.friends.members=e.friends.members.filter(a=>!a.dead);for(let a of[0,1]){let l=a===0?i.friends-e.alphaSize:i.enemies,c=e.units.filter(u=>u.team===a&&!u.dead&&u.squad!==e.friends).length,h=Math.min(l-c,8,n[a]);(h>=3||h>0&&c<l*.5)&&this.squads(a,h)}this.alphaT+=5;let o=e.player;this.alphaT>=20&&ce(o)&&n[0]>0&&(this.alphaT=0,this.fillAlpha(o.pos))}n[1]<=0?e.finish(!0):n[0]<=0&&e.finish(!1)}fillAlpha(t){let e=this.M,i=e.alphaSize-e.friends.members.filter(a=>!a.dead).length;if(i<=0)return;let n=null,s=Pi(this.base[0],t);for(let a of this.points)if(this.canSpawn(0,a)){let l=Pi(a.pos,t);l<s&&(s=l,n=a)}let o=this.spot(0,n);for(let a=0;a<i;a++)e.spawnUnit(0,Zn(o.x+vi(-4,4),0,o.z+vi(-4,4)),.7)}deploy(t){let e=this.M,i=e.player,n=this.spot(0,t&&this.canSpawn(0,t)?t:null);e.spawnPlayer(n);let s=this.front(0,i.pos);i.yaw=Math.atan2(i.pos.x-s.x,i.pos.z-s.z);for(let a of e.friends.alive())Pi(a.pos,i.pos)>70&&(e.world.place(a.pos.set(n.x+vi(-6,6),0,n.z+vi(-6,6))),a.pos.y=e.terrain.height(a.pos.x,a.pos.z),a.cover&&(a.cover.taken=null,a.cover=null),a.order=a.route=null);let o=e.alphaSize-e.friends.members.filter(a=>!a.dead).length;for(let a=0;a<o;a++)e.spawnUnit(0,Zn(n.x+vi(-6,6),0,n.z+vi(-6,6)),.7);this.alphaT=0}},Bu=(r,t,e)=>r.world.place(Zn(t,0,e)),Hu={stand:[0,0,0,0,0,1,0],run:[1.2,1,.1,0,0,.4,0],crouch:[0,0,1,0,0,1,0],prone:[0,0,0,0,0,1,1],dead:[0,0,0,0,2.5,0,0]},oa=class{constructor(t,e=64){this.set={},this.m=new le;let i=new pe({vertexColors:!0});for(let n of[0,1])for(let s in Hu){let o=Wo(n?"red":"blue");o.userData.fall="back",Ps(o,...Hu[s]),o.updateMatrixWorld(!0);let a=[];o.traverse(c=>{if(c.isMesh&&c.visible){let h=c.geometry.clone().applyMatrix4(c.matrixWorld);h.index&&(h=h.toNonIndexed());for(let u in h.attributes)["position","normal","color"].includes(u)||h.deleteAttribute(u);a.push(h)}});let l=this.set[n+s]=new ci(ku(a),i,e);l.count=0,l.frustumCulled=!1,t.add(l),o.traverse(c=>c.geometry&&c.geometry.dispose())}this.max=e}sync(t,e,i){for(let n in this.set)this.set[n].count=0;for(let n of t){let s=n.pos.distanceToSquared(e)>i*i;if(n.mesh.visible=!s,!s)continue;let o=Math.hypot(n.vel.x,n.vel.z),a=this.set[n.team+(n.dead||n.downed?"dead":n.prone>.5?"prone":o>1.5?"run":n.crouch>.5?"crouch":"stand")];a.count>=this.max||(this.m.makeRotationY(n.yaw).setPosition(n.mesh.position),a.setMatrixAt(a.count++,this.m))}for(let n in this.set)this.set[n].instanceMatrix.needsUpdate=!0}};var Vu=["Cole","Ramirez","Novak","Hayes","Brooks","Ortiz","Kowalski","Reyes","Mason","Silva"],di=(r,t,e)=>r<t?t:r>e?e:r;var Gu=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,Be=new I,Wu=new I,wr=new I,Px=new I;function qu(r,t,e,i,n){let s=r.x-e.x,o=r.y-e.y,a=r.z-e.z,l=s*t.x+o*t.y+a*t.z,c=s*s+o*o+a*a-i*i,h=l*l-c;if(h<0)return-1;let u=-l-Math.sqrt(h);return u>=0&&u<=n?u:-1}var aa=class{constructor(t,e,i=!0){this.mode=t,this.team=e,this.ai=i,this.pos=new I,this.yaw=0,this.pitch=0,this.hp=100,this.dead=!1,this.deadT=0,this.crouch=0,this.prone=0,this.stride=0,this.hide=this.show=0,this.moveAmt=0,this.vel=new I,i&&(this.mesh=Wo(e===0?"blue":"red"),t.scene.add(this.mesh)),this.state="move",this.goal=new I,this.target=null,this.seen=0,this.react=0,this.fireT=0,this.burst=0,this.burstGap=0,this.supp=0,this.thinkT=Math.random()*.3,this.cover=null,this.coverT=0,this.skill=.5,this.lastSeenPos=new I,this.stuckT=0,this.mag=30,this.reloadT=0}gap(t){return this.mode.world.gap(this.pos,t)}eye(t){return t.set(this.pos.x,this.pos.y+(1.55-this.crouch*.5)*(1-this.prone)+.42*this.prone,this.pos.z)}chest(t){return t.set(this.pos.x,this.pos.y+(1.2-this.crouch*.45)*(1-this.prone)+.28*this.prone,this.pos.z)}hitParts(){let t=this.crouch,e=this.pos;if(this.prone>.5){let i=Math.sin(this.yaw),n=Math.cos(this.yaw),s=(o,a,l,c)=>[new I(e.x-i*o,e.y+a,e.z-n*o),l,c];return[s(.12,.36,.14,3),s(-.25,.22,.22,1),s(-.75,.18,.2,.7)]}return this.downed?[[new I(e.x,e.y+.25,e.z),.55,1]]:[[new I(e.x,e.y+1.62-t*.5,e.z),.14,3],[new I(e.x,e.y+1.3-t*.45,e.z),.27,1],[new I(e.x,e.y+.95-t*.38,e.z),.25,.9],[new I(e.x,e.y+.5-t*.25,e.z),.22,.6]]}damage(t,e,i,n=!1){if(!this.dead){if(this.downed){t>=8&&this.mode.kill(this,e);return}if(this.hp-=t,this.supp=Math.min(1,this.supp+.5),e&&this.ai&&!ce(this.target)&&e.team!==this.team&&(this.target=e,this.seen=1,this.react=.2,this.squad&&this.squad.report(e,this)),this.hp<=0){let s=this.ai?.55:this.mode.units.some(o=>o.team===0&&ce(o))?.75:0;!n&&t<120&&Math.random()<s?this.mode.down(this,e):this.mode.kill(this,e)}else this.ai||this.mode.onPlayerHurt(i)}}},Xu={day:{top:4161488,hor:13228518,near:120,far:700,sun:[.5,.75,.3],col:16773596,pow:2.4,amb:1.1},sunset:{top:4675983,hor:15642760,near:90,far:620,sun:[-.8,.26,-.35],col:16756848,pow:2.5,amb:.85},fog:{top:10464179,hor:12173765,near:25,far:230,sun:[.3,.9,.2],col:15331058,pow:1.1,amb:1.5}},Lx={easy:.12,normal:.38,hard:.7},Fc={type:"battle",friends:7,enemies:12,tickets:1,skill:"normal",time:"day",map:"town",cmap:"valley",cf:19,ce:20,ct:200},Sr=class{constructor(t,e){this.setup=Object.assign({},Fc,e),this.setup.type==="conquest"&&Object.assign(this.setup,{map:"town",friends:this.setup.cf,enemies:this.setup.ce}),this.game=t,this.audio=t.audio,this.input=t.input,this.time=0;let i=t.settings.quality==="high",n=this.scene=new Ss;this.camera=new Je(72,1,.05,2500);let s=Xu[this.setup.time]||Xu.day,o=new I(...s.sun).normalize();n.add(Ho(s.top,s.hor,o)),n.fog=new ws(s.hor,s.near,s.far),this.lights=Vo(n,o,s.pow,i?{size:2048,range:70}:null),this.lights.sun.color.set(s.col),this.lights.hemi.intensity=s.amb,this.sunDir=o;let a=this.setup.map!=="village",l=this.map=a?Nu(n,i):Du(n,i);this.c=a?kc[this.setup.map]||kc.town:{x:0,z:0,r:105},this.terrain=l.terrain,this.world=l.world,this.coverPts=l.coverPts,this.trees=l.trees,this.half=l.size/2,n.fog.near*=l.fog[0],n.fog.far*=l.fog[1],this.tac=new Yo(this),this.treeGrid=new Map;for(let h of this.trees){let u=Math.floor(h.x/20)+","+Math.floor(h.z/20);this.treeGrid.has(u)||this.treeGrid.set(u,[]),this.treeGrid.get(u).push(h)}this.fx=new Us(n),this.fx.setGround((h,u)=>this.terrain.height(h,u)),this.supp=0,this.sway=0,this.audio.windOn(.06),this.tracers=new Ds(120,16764784,.03),n.add(this.tracers.mesh),this.shots=[],this.nades=[],this.smokes=[],this.units=[],this.squads=[],this.markers=[],this.callT=0,this.nameI=0,this.cq=this.setup.type==="conquest"?new ra(this):null,this.far=new oa(n),this.frame=0,this.friends=new xr(this,0,"Alpha"),this.squads.push(this.friends),this.playerRevT=0,this.climb=0,this.enemyLeft=0,this.over=!1,this.player=new aa(this,0,!1),this.player.ammo=30,this.player.reserve=210,this.player.nades=3,this.viewRifle=Su(),this.camera.add(this.viewRifle),n.add(this.camera),this.viewRifle.scale.setScalar(.85),this.ads=0,this.recoil=0,this.recoilYaw=0,this.fireT=0,this.reloadT=0,this.bob=0,this.hurtT=0,this.regenT=0,this.respawnT=0,this.wave=0,this.kills=0,this.waveT=0;let c=this.setup;if(this.alphaSize=Math.min(c.friends,5),this.cq){this.player.dead=!0,this.player.pos.copy(this.cq.base[0]),this.player.pos.y=this.terrain.height(this.player.pos.x,this.player.pos.z),this.hud=t.ui.groundHud(),t.input.setLayout("ground"),this.cq.start(),this.started=!0,this.openMap(!0);return}this.spawnPlayer();for(let h=0;h<this.alphaSize;h++)this.spawnUnit(0,Be.set(this.player.pos.x+(h-1)*3,0,this.player.pos.z+4),.7);this.spawnForce(0,c.friends-this.alphaSize),this.hud=t.ui.groundHud(),t.input.setLayout("ground"),c.type==="battle"?(this.ticketsLeft=[c.friends*c.tickets,c.enemies*c.tickets],this.reinT=6,this.waveStart=0,this.spawnForce(1,c.enemies),t.ui.message(`${c.friends+1} against ${c.enemies}`,3.5)):this.nextWave(),this.started=!0}openMap(t=!1){this.mapUi||(this.input.setLayout("none"),this.mapUi=this.game.ui.mapScreen({map:this.map,view:this.cq.view,spawn:t,state:()=>({points:this.cq.points.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,r:e.r,owner:e.owner,p:e.p,ok:this.cq.canSpawn(0,e),fight:e.n[0]>0&&e.n[1]>0})),base:this.cq.base[0],tickets:this.cq.tickets,wait:Math.max(0,this.respawnT),me:ce(this.player)?{x:this.player.pos.x,z:this.player.pos.z,yaw:this.player.yaw}:null,units:this.blips().map(e=>({x:e.pos.x,z:e.pos.z,team:e.team}))}),done:e=>{t&&this.respawnT>0||(this.closeMap(),t&&this.cq.deploy(this.cq.points.find(i=>i.id===e)||null))}}))}closeMap(){this.mapUi&&(this.mapUi.remove(),this.mapUi=null,this.game.paused||this.input.setLayout("ground"))}spawnPlayer(t=null){let e=this.player;e.hp=100,e.dead=!1,e.downed=!1,e.crouch=0,e.bleed=0,e.reviveT=0;let i=this.c,n=i.r,s=new I(i.x,0,i.z+n),o=-1,a=(this.units||[]).filter(l=>l.team===1&&!l.dead);for(let l=0;l<12;l++){let c=l/12*Math.PI*2,h=new I(i.x+Math.sin(c)*n,0,i.z+Math.cos(c)*n),u=a.length?Math.min(...a.map(d=>d.pos.distanceTo(Be.set(h.x,d.pos.y,h.z)))):l===0?1e9:0;u>o&&(o=u,s=h)}if(t&&(s=t),this.world.place(e.pos.set(s.x,0,s.z)),e.pos.y=this.terrain.height(e.pos.x,e.pos.z),e.vy=0,e.vault=null,e.yaw=Math.atan2(e.pos.x-i.x,e.pos.z-i.z),e.pitch=0,this.started){let l=this.friends.members.filter(c=>!c.dead).length;for(let c=l;c<(this.setup.type==="waves"?Math.min(2,this.alphaSize):0);c++)this.spawnUnit(0,Be.set(e.pos.x+(c-.5)*4,0,e.pos.z+3),.7);this.friends.order="follow"}e.ammo=30,e.reserve=210,e.nades=3,this.reloadT=0}spawnUnit(t,e,i,n){let s=new aa(this,t,!0);return(n||(t===0?this.friends:null))?.add(s),t===0&&(s.name=Vu[this.nameI++%Vu.length]),this.world.place(s.pos.set(e.x,0,e.z)),s.pos.y=this.terrain.height(s.pos.x,s.pos.z),s.skill=i,s.yaw=Math.atan2(s.pos.x-this.c.x,s.pos.z-this.c.z),s.goal.copy(s.pos),this.units.push(s),s}spawnForce(t,e,i=null){if(e<=0)return;let n=t===0?.6:Lx[this.setup.skill]+this.wave*.04,s=["Bravo","Charlie","Delta","Echo"];for(let o=0;o*4<e;o++){let a=(t===0?0:Math.PI)+(Math.random()-.5)*2,l=this.c.r+(t===0?15:60),c=i?i.x:this.c.x+Math.sin(a)*l,h=i?i.z:this.c.z+Math.cos(a)*l,u=new xr(this,t,t===0?s[i?(this.sqN=(this.sqN||0)+1)%4:o%4]:"Hostile "+(o+1),!0);this.squads.push(u),u.anchor.set(this.c.x+(Math.random()-.5)*60,0,this.c.z+(Math.random()-.5)*60),u.replanT=12;for(let d=0;d<Math.min(4,e-o*4);d++)this.spawnUnit(t,Be.set(c+(Math.random()-.5)*10,0,h+(Math.random()-.5)*10),di(n+Math.random()*.2,0,.95),u)}this.waveStart=this.time}battleUpdate(t){let e=this.ticketsLeft,i=this.setup,n=this.player;if(this.reinT-=t,this.reinT<=0){this.reinT=4;for(let s of[0,1]){let o=s===0?i.friends:i.enemies,a=this.units.filter(c=>c.team===s&&!c.dead).length,l=Math.min(o-a,e[s]);if(!(l<=0||l<4&&l<e[s]&&a>o*.5)){if(l=Math.min(l,8),e[s]-=l,s===0){let c=Math.min(l,this.alphaSize-this.friends.members.filter(h=>!h.dead).length);for(l-=Math.max(0,c);c>0;c--)this.spawnUnit(0,Be.set(this.c.x+(Math.random()-.5)*24,0,this.c.z+this.c.r+15),.7)}this.spawnForce(s,l),this.game.ui.killfeed(s===0?"Friendly reinforcements arrived":"Enemy reinforcements spotted")}}this.squads=this.squads.filter(s=>s===this.friends||s.members.some(o=>!o.dead)),this.friends.members=this.friends.members.filter(s=>!s.dead)}this.enemyLeft===0&&e[1]<=0&&this.finish(!0)}finish(t){this.over||(this.closeMap(),this.over=!0,this.overT=2.5,this.won=t,this.game.ui.message(t?"Victory":"Defeat",3,t?"good":"bad"))}nextWave(){this.wave++,this.waveStart=this.time;let t=Math.min(Math.round(this.setup.enemies*(.5+this.wave*.25)),30);this.game.ui.message(`Wave ${this.wave}, ${t} enemies coming`,3.5),this.spawnForce(1,t);let e=this.friends.members.filter(n=>!n.dead).length;this.spawnForce(0,this.setup.friends-this.alphaSize-this.units.filter(n=>n.team===0&&!n.dead&&n.squad!==this.friends).length);for(let n=e;n<this.alphaSize;n++)this.spawnUnit(0,Be.set(this.player.pos.x+(Math.random()-.5)*8,0,this.player.pos.z+4),.7);this.squads=this.squads.filter(n=>n===this.friends||n.members.some(s=>!s.dead)),this.friends.members=this.friends.members.filter(n=>!n.dead);let i=this.player;i.dead||(i.reserve=Math.max(i.reserve,150),i.nades=Math.max(i.nades,2))}groundY(t,e){return this.terrain.height(t,e)}raycast(t,e,i,n){let s={t:i,type:null};{let l=this.world.ray(t,e,i);l>=0&&(s={t:l,type:"wall"})}let o=Math.ceil(i/20);for(let l=0;l<=o;l++){let c=t.x+e.x*l*20,h=t.z+e.z*l*20,u=this.treeGrid.get(Math.floor(c/20)+","+Math.floor(h/20));if(u)for(let d of u){let f=qu(t,e,wr.set(d.x,this.groundY(d.x,d.z)+1.2,d.z),d.r+.1,s.t);f>=0&&f<s.t&&(s={t:f,type:"wall"})}}let a=this.player.dead?this.units:this.units.concat([this.player]);for(let l of a){if(l===n||l.dead)continue;let c=t.x+e.x*s.t/2,h=t.z+e.z*s.t/2;if(!(Math.abs(l.pos.x-c)>Math.abs(e.x)*s.t/2+2||Math.abs(l.pos.z-h)>Math.abs(e.z)*s.t/2+2))for(let[u,d,f]of l.hitParts()){let m=qu(t,e,u,d,s.t);m>=0&&m<s.t&&(s={t:m,type:"unit",unit:l,mul:f})}}for(let l=.5;l<s.t;l+=1.5)if(t.y+e.y*l<this.groundY(t.x+e.x*l,t.z+e.z*l)){s={t:l,type:"ground"};break}return s}los(t,e){let i=Px.copy(e).sub(t),n=i.length();return n<.7?!0:(i.divideScalar(n),!this.raycastStatic(t,i,n-.6))}raycastStatic(t,e,i){if(this.world.ray(t,e,i,!0)>=0)return!0;if(!this.seeSmoke)for(let o of this.smokes){let a=di((o.pos.x-t.x)*e.x+(o.pos.y+1.4-t.y)*e.y+(o.pos.z-t.z)*e.z,0,i),l=t.x+e.x*a-o.pos.x,c=t.y+e.y*a-o.pos.y-1.4,h=t.z+e.z*a-o.pos.z;if(l*l+c*c+h*h<o.r*o.r)return!0}let n=this.map.veg,s=0;for(let o=2;o<i;o+=3){let a=t.x+e.x*o,l=t.z+e.z*o,c=t.y+e.y*o-this.groundY(a,l);if(c<.2||n&&c<7&&n.g[Math.floor((l+this.half)/n.c)*n.n+Math.floor((a+this.half)/n.c)]&&(s+=3)>42)return!0}return!1}collide(t,e=.35){this.world.collide(t,e);let i=this.treeGrid.get(Math.floor(t.x/20)+","+Math.floor(t.z/20));if(i)for(let s of i){let o=t.x-s.x,a=t.z-s.z,l=Math.hypot(o,a),c=s.r+e;l<c&&l>1e-4&&(t.x=s.x+o/l*c,t.z=s.z+a/l*c)}let n=this.half-(this.half>400?35:5);t.x=di(t.x,-n,n),t.z=di(t.z,-n,n),t.y=this.world.surface(t.x,t.z,t.y)}shoot(t,e,i,n,s){let o=this.raycast(e,i,400,t),a=Be.copy(e).addScaledVector(i,o.t);if(s&&this.shots.push({pos:e.clone().addScaledVector(i,2),vel:i.clone().multiplyScalar(420),life:o.t/420,tracer:!0,len:3}),o.type==="unit"){let c=o.unit;t.ai&&c.team===t.team||c.damage(n*o.mul,t,i,o.mul>2),this.fx.blood(a),this.audio.impact(a,"unit"),t===this.player&&(this.audio.hit(),this.game.ui.hitmark(o.mul>2))}else o.type&&(this.fx.dust(a,1,o.type),o.type==="wall"&&this.fx.spark(a),this.audio.impact(a,o.type));for(let c of this.units){if(!ce(c)||c.team===t.team||!c.squad||c.squad.contacts.has(t))continue;let h=c.pos.distanceTo(e);if(h<140&&Math.random()<.5){let u={unit:t,pos:new I(e.x+(Math.random()-.5)*h*.15,e.y,e.z+(Math.random()-.5)*h*.15),t:this.time,first:this.time,eye:new I(e.x,e.y,e.z)};c.squad.alarm=this.time,c.squad.contacts.set(t,u)}}let l=this.units.concat([this.player]);for(let c of l){if(c===t||c.dead||c.team===t.team)continue;let h=c.eye(Wu),u=di(wr.copy(h).sub(e).dot(i),0,o.t);if(wr.copy(e).addScaledVector(i,u).distanceTo(h)<2.2){if(c.supp=Math.min(1,c.supp+(c.ai?.14:.25)),c===this.player){let d=wr.copy(e).addScaledVector(i,u);this.audio.crack(this.audio.where(d).pan,d.distanceTo(h)),this.supp=Math.min(1,this.supp+.22)}c.ai&&!ce(c.target)&&c.squad&&ce(t)&&c.squad.report(t,c)}}}throwNade(t,e,i,n=null,s=3){let o={pos:t.clone(),vel:n||e.clone().multiplyScalar(17).add(new I(0,4,0)),t:s,owner:i};return o.mesh=new $t(new ni(.07,8,6),new pe({color:3885612})),this.scene.add(o.mesh),this.nades.push(o),o}throwSmoke(t,e){let i=t.eye(new I),n=1.5,s=new I((e.x-i.x)/n,(this.groundY(e.x,e.z)-i.y)/n+9.81*n/2,(e.z-i.z)/n);this.throwNade(i,s,t,s,2.1).smoke=!0}explode(t,e){this.seeSmoke=!0,this.fx.explosion(t,.45,null,{ground:!0,cam:this.camera.position}),this.audio.explosion(t,.7);let i=t.distanceTo(this.camera.position);i<25&&(this.supp=Math.min(1,this.supp+(25-i)/15));for(let n of this.units.concat([this.player])){if(n.dead)continue;let s=(n.downed?Be.copy(n.pos).setY(n.pos.y+.3):n.chest(Be)).distanceTo(t);s<9&&this.los(Wu.copy(t).setY(t.y+.4),n.chest(wr))?n.damage(Math.round(160*(1-s/9)**1.3),e,Be.copy(n.pos).sub(t).normalize()):s<20&&(n.supp=1)}this.seeSmoke=!1}kill(t,e){if(t.dead)return;e&&(this.lastHit=this.time),this.cq&&this.cq.onDeath(t);let i=t.downed;t.dead=!0,t.downed=!1,t.hp=0,t.ai&&(t.deadT=i?1:0),this.onDeath(t,e,i)}down(t,e){if(this.lastHit=this.time,t.downed=!0,t.hp=0,t.bleed=t.ai?t.team===1?22:40:35,t.reviveT=0,t.downedBy=e,t.medic=null,t.order&&t.order.type==="revive"&&t.order.target&&(t.order.target.medic=null),t.order=null,t.target=null,t.cover&&(t.cover.taken=null,t.cover=null),t===this.player){this.game.ui.message("",0),this.audio.hurt(),this.audio.deafen(.6),this.crouching=!1,this.ads=0,this.adsToggle=!1;return}e===this.player&&t.team===1&&(this.kills++,t.credited=!0,this.game.ui.killfeed("Enemy wounded")),t.team===0&&this.callout(t,Math.random()<.5?"I'm hit! I'm hit!":"Medic! I need a medic!")}revive(t,e){if(t.downed=!1,t.hp=40,t.reviveT=0,t.medic=null,t.bleed=0,t===this.player){this.game.ui.message("Back on your feet",2.5,"good");return}t.team===0&&e===this.player?this.callout(t,"Thanks, I owe you one."):t.team===0&&this.callout(e,`${t.name} is back up!`)}foesOf(t){let e=this.foes||(this.foes=[null,null]);if(e[t]&&this.foesT===this.time)return e[t];this.foesT!==this.time&&(e[0]=e[1]=null,this.foesT=this.time);let i=e[t]=this.units.filter(n=>n.team!==t&&ce(n));return t===1&&ce(this.player)&&i.push(this.player),i}bearing(t){let e=this.player,i=t.x-e.pos.x,n=t.z-e.pos.z,s=Math.atan2(-i,-n)-e.yaw;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let o=s*180/Math.PI,a=Math.round(Math.hypot(i,n)/10)*10;return{dir:Math.abs(o)<25?"front":Math.abs(o)>150?"behind":o>0?o<70?"front-left":"left":o>-70?"front-right":"right",d:Math.max(10,a)}}callout(t,e){!t||t.squad!==this.friends||(this.game.ui.callout((t.name||"Squad")+": "+e),this.audio.radio&&this.audio.radio())}callContact(t,e){if(this.time-this.callT<2.5){this.markers.push({unit:e,pos:e.pos.clone(),t:4});return}this.callT=this.time;let i=this.bearing(e.pos),n=[...this.friends.contacts.values()].filter(s=>this.time-s.t<3).length;this.callout(t,`Contact ${i.dir}, ${i.d} meters${n>1?`, ${n} hostiles`:""}!`),this.markers.push({unit:e,pos:e.pos.clone(),t:4})}onDeath(t,e,i){t===this.player?(this.game.ui.message(i?"Bled out":"Killed",3.5,"bad"),this.respawnT=4,this.audio.hurt(),this.audio.deafen(.8)):(e===this.player&&!t.credited?(t.team===1&&this.kills++,this.game.ui.killfeed(t.team===1?"Enemy killed":"Friendly fire!")):t.team===1&&!i&&this.game.ui.killfeed("Squad got one"),t.squad===this.friends&&this.game.ui.killfeed(`${t.name} was killed`),t.cover&&(t.cover.taken=null,t.cover=null))}onPlayerHurt(t){window.buzz&&window.buzz(40),this.audio.hurt(),this.supp=Math.min(1,this.supp+.35),this.hurtT=0,this.regenT=0,t&&this.game.ui.damageDir(t,this.player.yaw)}playerUpdate(t){let e=this.player,i=this.input,n=this.game.settings,s=i.gb;if(e.dead){if(this.over)return;if(this.setup.type==="battle"&&this.ticketsLeft[0]<=0){let _=this.friends.alive().concat(this.units.filter(B=>B.team===0&&ce(B)&&B.squad!==this.friends));if(!_.length){this.finish(!1);return}if(this.respawnT-=t,this.respawnT>0)return;let R=_[0],U=R.pos.clone(),k=R.yaw;R.cover&&(R.cover.taken=null),R.dead=!0,this.scene.remove(R.mesh),this.units.splice(this.units.indexOf(R),1),R.squad.members.splice(R.squad.members.indexOf(R),1),this.spawnPlayer(),e.pos.copy(U),e.yaw=k,this.game.ui.message("You took over for "+(R.name||"a soldier"),2.5);return}if(this.cq){this.respawnT-=t,this.respawnT<2.6&&this.openMap(!0);return}this.respawnT-=t,this.respawnT<=0&&(this.setup.type==="battle"&&this.ticketsLeft[0]--,this.spawnPlayer());return}let o=i.layouts.ground;this.cq&&(s.map.pressed||i.key("KeyM"))&&this.openMap();let a=this.friends,l=a.alive()[0];if(s.oFollow.pressed){a.order="follow",a.house=a.breach=null;for(let _ of a.alive())_.order&&_.order.type!=="revive"&&(_.order=null);this.callout(l,"Roger, on you.")}if(s.oHold.pressed){a.order="hold",a.anchor.copy(e.pos),a.breach=null,a.house=this.world.houseAt(e.pos);for(let _ of a.alive())_.order&&_.order.type!=="revive"&&(_.order=null);this.callout(l,a.house?"Copy, taking the windows.":"Copy, holding here.")}if(s.oMove.pressed){let _=this.camera.getWorldPosition(new I),R=this.camera.getWorldDirection(new I),U=this.raycast(_,R,250,e),k=this.world.houseAt({x:_.x+R.x*(U.t+.3),z:_.z+R.z*(U.t+.3)},.5),B=_.addScaledVector(R,Math.min(U.t,250)-1.5);a.order="move",a.anchor.set(B.x,0,B.z),a.breach=null,a.house=k,k&&a.anchor.set(k.mid.x,0,k.mid.z);for(let $ of a.alive())$.order&&$.order.type!=="revive"&&($.order=null);let Q=this.bearing(B);this.callout(l,k?`Copy, we're taking that house, ${Q.d} meters.`:`Moving to position, ${Q.d} meters.`),this.markers.push({unit:null,pos:B.clone(),t:3,order:!0})}for(let[_,R]of[[s.oFollow,"follow"],[s.oHold,"hold"],[s.oMove,"move"]])_.e.classList.toggle("cur",this.friends.order===R);if(o.classList.toggle("nosquad",this.alphaSize===0),e.downed){o.classList.add("downed"),o.classList.remove("canrevive"),e.beingRevived||(e.bleed-=t),e.beingRevived=!1,e.vel.set(0,0,0),i.consumeLook(),(s.giveup.pressed||e.bleed<=0)&&this.kill(e,e.downedBy);return}o.classList.remove("downed");let c=null,h=2.4;for(let _ of this.units)if(_.team===0&&_.downed&&!_.dead){let R=Math.hypot(_.pos.x-e.pos.x,_.pos.z-e.pos.z);R<h&&(h=R,c=_)}o.classList.toggle("canrevive",!!c),c&&s.revive.down?(c.beingRevived=!0,this.playerRevT+=t,this.revTarget=c,this.playerRevT>=3&&(this.revive(c,e),this.playerRevT=0)):this.playerRevT=0;let u=i.consumeLook(),d=.0042*n.sensitivity*(this.ads>.5?.55:1);e.yaw-=u.dx*d,e.pitch-=u.dy*d*(n.invertLook?-1:1),i.key("ArrowLeft")&&(e.yaw+=t*2),i.key("ArrowRight")&&(e.yaw-=t*2),i.key("ArrowUp")&&(e.pitch+=t*1.5),i.key("ArrowDown")&&(e.pitch-=t*1.5),u.dy>0&&(this.climb=Math.max(0,this.climb-u.dy*d)),e.pitch=di(e.pitch,-1.35,1.35);let f=i.gStick.x,m=i.gStick.y;i.key("KeyW")&&(m=-1),i.key("KeyS")&&(m=1),i.key("KeyA")&&(f=-1),i.key("KeyD")&&(f=1);let x=Math.min(1,Math.hypot(f,m));(s.crouch.pressed||i.key("KeyC")&&!this._kc)&&(this.crouching=!this.crouching),this._kc=i.key("KeyC");let g=x>.92&&m<-.6&&this.ads<.2&&!this.crouching,p=g?6.2:this.crouching?2:this.ads>.5?2.4:3.8,M=Math.sin(e.yaw),v=Math.cos(e.yaw),y=(f*v+m*M)*p,T=(-f*M+m*v)*p;if(e.vel.x+=(y-e.vel.x)*di(t*10,0,1),e.vel.z+=(T-e.vel.z)*di(t*10,0,1),e.vault){let _=e.vault;_.t+=t/.55;let R=Math.min(1,_.t),U=R*R*(3-2*R);e.pos.set(_.a.x+(_.b.x-_.a.x)*U,_.a.y+(_.b.y-_.a.y)*U+Math.sin(R*Math.PI)*_.h,_.a.z+(_.b.z-_.a.z)*U),R>=1&&(e.vault=null,e.vy=0)}else{let _=e.pos.y,R=e.pos.x,U=e.pos.z;e.pos.x+=e.vel.x*t,e.pos.z+=e.vel.z*t,this.collide(e.pos);let k=e.pos.y;k<_-.4||e.vy<0?(e.vy=(e.vy||0)-15*t,e.pos.y=Math.max(k,_+e.vy*t),e.pos.y<=k&&(e.vy=0)):e.pos.y=_+(k-_)*di(t*16,0,1);let B=Math.hypot(e.pos.x-R,e.pos.z-U),Q=Math.hypot(y,T);if(this.pushT=x>.6&&B<Q*t*.45?(this.pushT||0)+t:0,this.pushT>.16){let $=this.canVault(e.pos,y/Q,T/Q);$&&(e.vault=$,this.pushT=0,this.audio.click())}}e.crouch+=((this.crouching?1:0)-e.crouch)*di(t*8,0,1);let S=Math.hypot(e.vel.x,e.vel.z);this.bob+=S*t*(g?1.6:1.9);let C=s.ads.down||i.key("KeyQ")||this.adsToggle&&!n.holdAim;s.ads.pressed&&!n.holdAim&&(this.adsToggle=!this.adsToggle);let A=n.holdAim?s.ads.down||i.key("KeyQ"):this.adsToggle||i.key("KeyQ");if(this.ads+=((A&&this.reloadT<=0&&!g?1:0)-this.ads)*di(t*12,0,1),(s.reload.pressed||i.key("KeyR"))&&e.ammo<30&&e.reserve>0&&this.reloadT<=0&&this.startReload(),this.reloadT>0){let _=1-this.reloadT/2.2;this.reloadStage===0&&_>.12&&(this.reloadStage=1,this.audio.mag(!0)),this.reloadStage===1&&_>.62&&(this.reloadStage=2,this.audio.mag(!1)),this.reloadStage===2&&_>.84&&(this.reloadStage=3,this.audio.click())}if(this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)){let _=Math.min(30-e.ammo,e.reserve);e.ammo+=_,e.reserve-=_}if(this.fireT-=t,(s.fire.down||s.fire2.down||i.key("Space"))&&this.fireT<=0&&this.reloadT<=0&&!g)if(e.ammo>0){this.fireT=.092,e.ammo--;let _=this.ads>.5,R=(_?.002:.018)+S*(_?.002:.004)+this.recoil*(_?.03:.12)+this.supp*.008,U=new I(Gu()*R,Gu()*R,-1).normalize().applyQuaternion(this.camera.quaternion),k=this.camera.getWorldPosition(new I);this.shoot(e,k,U,34,(this.shotN=(this.shotN||0)+1)%3===0),this.recoil+=.035;let B=.0062*n.recoil*(this.crouching?.75:1)*(.85+Math.random()*.3);e.pitch+=B,this.climb+=B*.75,this.recoilYaw+=(Math.random()-.5)*.0026*n.recoil,this.audio.myRifle(),this.flash=.05;let Q=this.viewRifle.userData.muzzle.getWorldPosition(new I);this.fx.muzzle(Q,.3,U,!1),e.ammo===0&&e.reserve>0&&this.startReload()}else this.fireT<=0&&(this.audio.click(),this.fireT=.3,e.reserve>0&&this.startReload());if((s.nade.pressed||i.key("KeyG")&&!this._kg)&&e.nades>0){e.nades--;let _=new I(0,.25,-1).normalize().applyQuaternion(this.camera.quaternion);this.throwNade(this.camera.getWorldPosition(new I),_,e)}if(this._kg=i.key("KeyG"),this.recoil*=Math.exp(-t*9),this.fireT<-.04&&this.climb>0){let _=this.climb*(1-Math.exp(-t*7));e.pitch-=_,this.climb-=_}e.yaw+=this.recoilYaw,this.recoilYaw*=.6,this.hurtT+=t,this.hurtT>6&&e.hp<100&&(e.hp=Math.min(100,e.hp+t*6)),s.pause.pressed&&this.game.pause()}canVault(t,e,i){let n=this.world,s=0;Math.abs(e)>Math.abs(i)?(i=0,e=Math.sign(e)):(e=0,i=Math.sign(i));for(let l of n.near(t.x+e*.6,t.z+i*.6)){let c=t.x+e*.6,h=t.z+i*.6;c>l.x0&&c<l.x1&&h>l.z0&&h<l.z1&&l.y1>t.y+.5&&l.y0<t.y+1&&(s=Math.max(s,l.y1-t.y))}if(s<.5||s>1.35)return null;let o=new I(t.x,t.y+s+.45,t.z),a=new I(e,0,i);if(n.ray(o,a,1.9,!0)>=0)return null;for(let l=1.2;l<=2.4;l+=.3){let c=t.x+e*l,h=t.z+i*l,u=n.surface(c,h,t.y+.3);if(n.room(c,h,u,.34)&&Math.abs(u-t.y)<1.2)return{a:t.clone(),b:new I(c,u,h),t:0,h:s*.72}}return null}startReload(){this.reloadT>0||(this.reloadT=2.2,this.reloadStage=0)}updateCamera(t){let e=this.player,i=this.camera;this.supp=Math.max(0,this.supp-t*.28);let n=e.dead?.35:e.downed?.45:1.62-e.crouch*.55,s=Math.sin(this.bob*2)*.035*(1-this.ads*.8),o=Math.cos(this.bob)*.025*(1-this.ads*.8),a=this.fx.shake*.05+this.supp*.006,l=this.time,c=Math.sin(l*1.1)*.0025*(1+this.supp*3)*(this.ads>.5?.6:1),h=Math.sin(l*1.7)*.002*(1+this.supp*3);i.position.set(e.pos.x+(Math.random()-.5)*a,e.pos.y+n+s+(Math.random()-.5)*a,e.pos.z),i.rotation.set(e.pitch+h+(Math.random()-.5)*a*.5,e.yaw+c+(Math.random()-.5)*a*.5,e.dead?.6:e.downed?.35+Math.sin(this.time*.8)*.05:0,"YXZ"),i.fov=72-this.ads*30,i.updateProjectionMatrix();let u=this.viewRifle,d=this.ads,f=u.userData.sightY*.85,m=this.recoil*2,x=0,g=0,p=-.09,M=-.06;if(this.reloadT>0){let y=1-this.reloadT/2.2,T=Math.min(1,y/.15),S=Math.min(1,Math.max(0,(1-y)/.12)),C=Math.min(T,S);x=.55*C,m+=-.25*C,g=-.06*C,y>.1&&y<.62&&(M=-.06-Math.min(1,(y-.1)/.12)*.35),y>=.45&&y<.62&&(M=-.41+(y-.45)/.17*.35)}u.position.set(.19*(1-d)+o+c*2,-.19*(1-d)-f*d+g,-.38+d*.02+this.recoil*.35),u.rotation.set(m,.05*(1-d),x),u.userData.mag.position.set(0,M,p),u.visible=!e.dead&&!e.downed;let v=this.lights.sun;v.position.copy(e.pos).addScaledVector(this.sunDir,150),v.target.position.copy(e.pos),this.fx.setScale(innerHeight,i.fov),this.audio.setListener(i.position,i.getWorldDirection(Be))}update(t){this.time+=t,this.input.update(),this.world.budget=2,this.tac.budget=1,this.playerUpdate(t),this.map.update(this.player.pos),this.frame++;let e=this.player.pos;for(let n=0;n<this.units.length;n++){let s=this.units[n];s.lag=(s.lag||0)+t;let o=(s.pos.x-e.x)**2+(s.pos.z-e.z)**2;(!this.cq||o<14400||(this.frame+n)%(o>48400?3:2)===0)&&($o(this,s,s.lag),s.lag=0)}this.far.sync(this.units,this.camera.position,this.ads>.5?190:120);for(let n of this.markers)n.t-=t,ce(n.unit)&&n.pos.copy(n.unit.pos);this.markers=this.markers.filter(n=>n.t>0&&ce(n.unit)),this.units=this.units.filter(n=>n.dead&&n.deadT>(this.cq?14:25)?(this.scene.remove(n.mesh),!1):!0);for(let n of this.nades){n.t-=t,n.vel.y-=9.81*t;let s=n.pos.clone();n.pos.addScaledVector(n.vel,t);let o=this.world.surface(n.pos.x,n.pos.z,n.pos.y);n.pos.y<o+.07&&(n.pos.y=o+.07,n.vel.y=Math.abs(n.vel.y)*.3,n.vel.x*=.6,n.vel.z*=.6),this.world.inside(n.pos)&&(n.pos.copy(s),n.vel.x*=-.4,n.vel.z*=-.4),n.mesh.position.copy(n.pos),n.t<=0&&(n.smoke?this.smokes.push({pos:n.pos.clone(),t:0,r:.5,e:0}):this.explode(n.pos,n.owner),this.scene.remove(n.mesh))}this.nades=this.nades.filter(n=>n.t>0);for(let n of this.smokes)n.t+=t,n.r=4.6*di(n.t/2,.1,1)*di((19-n.t)/3,0,1),n.t<15&&(n.e-=t)<=0&&(n.e=.22,this.fx.smokeScreen(n.pos,4.6*di(n.t/2,.3,1)));this.smokes=this.smokes.filter(n=>n.t<19);for(let n of this.shots)n.pos.addScaledVector(n.vel,t),n.life-=t;this.shots=this.shots.filter(n=>n.life>0),this.tracers.sync(this.shots);let i=this.units.filter(n=>n.team===1&&ce(n)).length;if(i===0)for(let n of this.units)n.team===1&&n.downed&&this.kill(n,null);if(this.enemyLeft=i,this.over){if(this.overT-=t,this.overT<=0){this.game.endBattle(this.won,this.cq?[["Your kills",this.kills],["Points you held",this.cq.held(0)+" of "+this.cq.points.length],["Your losses",this.cq.lost[0]],["Enemy losses",this.cq.lost[1]],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]:[["Your kills",this.kills],["Your side left",this.units.filter(n=>n.team===0&&ce(n)).length+(ce(this.player)?1:0)],["Enemies left",i],["Time",Math.floor(this.time/60)+":"+String(Math.floor(this.time%60)).padStart(2,"0")]]);return}}else this.cq?this.cq.update(t):this.setup.type==="battle"?this.battleUpdate(t):i===0&&(this.waveT+=t,this.waveT>5?(this.waveT=0,this.nextWave()):this.waveT<t*1.5&&this.game.ui.message("Clear. Next wave soon",3,"good"));this.fx.update(t),this.updateCamera(t),this.drawHud(i)}blips(){let t=this.player,e=new Set;for(let i of this.units)i.team===0&&!i.dead&&i.target&&i.seen>0&&e.add(i.target);return this.units.filter(i=>!i.dead&&(i.team===0||e.has(i)||this.friends.contacts.has(i)||!t.dead&&(i.pos.x-t.pos.x)**2+(i.pos.z-t.pos.z)**2<22500&&this.los(this.camera.position,i.chest(Be))))}drawHud(t){let e=this.player,i=this.cq;if(this.mapUi){this.mapUi.tick();return}let n=Math.hypot(e.vel.x,e.vel.z);this.hud.set({hp:Math.round(e.hp),ammo:e.ammo,reserve:e.reserve,nades:e.nades,reload:this.reloadT>0?1-this.reloadT/2.2:0,spread:this.ads>.5?0:14+n*3+this.recoil*200,ads:this.ads>.5,heading:(-e.yaw*180/Math.PI%360+360)%360,wave:this.wave,enemies:t,kills:this.kills,cq:i?{points:i.points,here:ce(e)?i.points.find(a=>Math.hypot(a.x-e.pos.x,a.z-e.pos.z)<a.r):null}:null,battle:i?{us:i.tickets[0],them:i.tickets[1]}:this.setup.type==="battle"?{us:this.units.filter(a=>a.team===0&&ce(a)).length+(ce(e)?1:0)+this.ticketsLeft[0],them:t+this.ticketsLeft[1]}:null,crouch:this.crouching,dead:e.dead,supp:this.supp,downed:e.downed,bleed:Math.max(0,Math.ceil(e.bleed||0)),beingRevived:!!(e.downed&&e.medic&&e.medic.reviving===e),revProg:this.playerRevT/3,roster:this.friends.members.filter(a=>!a.dead).map(a=>({name:a.name,state:a.downed?"down":a.order&&a.order.type==="revive"?"medic":"ok"})),order:this.friends.order});let s=this.blips().map(a=>({dx:a.pos.x-e.pos.x,dz:a.pos.z-e.pos.z,team:a.team}));this.hud.radar(s,e.yaw,this.map,e.pos,i&&i.points),i&&this.hud.points(i.points.map(a=>(Be.set(a.pos.x,a.pos.y+9,a.pos.z).project(this.camera),{id:a.id,owner:a.owner,x:(Be.x*.5+.5)*innerWidth,y:(-Be.y*.5+.5)*innerHeight,behind:Be.z>1,d:Math.round(Math.hypot(a.x-e.pos.x,a.z-e.pos.z))})));let o=[];for(let a of this.markers)Be.copy(a.pos).setY(a.pos.y+(a.order?.5:1.9)).project(this.camera),o.push({x:(Be.x*.5+.5)*innerWidth,y:(-Be.y*.5+.5)*innerHeight,behind:Be.z>1,d:Math.round(a.pos.distanceTo(e.pos)),a:Math.min(1,a.t),order:a.order});this.hud.markers(o)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fx.setScale(e,this.camera.fov)}dispose(){this.mapUi&&(this.mapUi.remove(),this.mapUi=null),this.audio.silence(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.hud.remove()}};var Dx="v0.7.1 cooler phone",Ux={control:"joystick",invert:!1,sensitivity:1,holdAim:!1,quality:"high",volume:.8,invertLook:!1,recoil:1,fps:60,btnOpacity:1,layouts:{},groundSetup:Fc,airSetup:Pc},Oc=class{constructor(){this.settings=Object.assign({},Ux);try{Object.assign(this.settings,JSON.parse(localStorage.getItem("sh-settings")||"{}"))}catch{}let t=document.getElementById("app");this.renderer=new vo({antialias:this.settings.quality==="high",powerPreference:"high-performance"}),this.renderer.outputColorSpace=Xe,this.renderer.toneMapping=mc,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pc,t.appendChild(this.renderer.domElement),this.audio=new Ko,this.audio.setVolume(this.settings.volume),this.ui=new jo(t,this),this.input=new Jo(t),this.input.applyLayout(this.settings.layouts),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.mode=null,this.paused=!1,this.menuScene(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode&&!this.paused&&this.pause(),this.audio.ctx&&(document.hidden?this.audio.ctx.suspend():this.audio.ctx.resume())}),window.onAndroidBack=()=>this.mode?(this.paused?this.quit():this.pause(),!0):!1,this.last=performance.now(),this.renderer.setAnimationLoop(e=>this.frame(e)),window.__game=this,window.__ai=$o}saveSettings(){localStorage.setItem("sh-settings",JSON.stringify(this.settings)),this.audio.setVolume(this.settings.volume),document.documentElement.style.setProperty("--bo",this.settings.btnOpacity),this.applyQuality(),this.mode instanceof Xn&&this.input.setTilt(this.settings.control==="tilt")}applyQuality(){let t=this.settings.quality==="high";this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,t?1.6:1)),this.renderer.shadowMap.enabled=t,this.resize()}menuScene(){this.ui.mainMenu(Dx),this.input.setLayout("none"),this.backdrop=new Xn(this,{combat:!1,backdrop:!0}),this.input.setLayout("none"),this.backdrop.hud.remove(),this.audio.silence(),this.ui.message("",0),this.applyQuality()}start(t){this.audio.start(),this.audio.setVolume(this.settings.volume);try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}this.ui.clearMenus(),this.ui.loading(!0),setTimeout(()=>{this.backdrop&&(this.backdrop.dispose(),this.backdrop=null),this.mode&&(this.mode.dispose(),this.mode=null),this.kind=t,this.mode=t==="ground"?new Sr(this,this.settings.groundSetup):new Xn(this,{combat:t==="air",runway:t==="free",setup:this.settings.airSetup}),this.paused=!1,this.ui.loading(!1),this.resize(),document.body.classList.add("ingame")},30)}pause(){!this.mode||this.paused||(this.paused=!0,this.audio.silence(),this.input.setLayout("none"),this.ui.pauseMenu(()=>this.resume(),()=>this.quit()))}endBattle(t,e){if(!this.mode||this.paused)return;this.paused=!0,this.audio.silence(),this.input.setLayout("none");let i=this.kind;this.ui.endScreen(t,e,()=>this.start(i),()=>{this.quit(),this.ui.setup(i)},()=>this.quit())}resume(){this.ui.clearMenus(),this.paused=!1,this.input.setLayout(this.mode instanceof Sr?this.mode.mapUi?"none":"ground":"jet"),this.mode instanceof Xn&&this.audio.engineOn(),this.last=performance.now()}quit(){if(window.__updateReady&&window.Android&&Android.reload){Android.reload();return}this.ui.clearMenus(),this.mode.dispose(),this.mode=null,this.paused=!1,document.body.classList.remove("ingame"),this.menuScene()}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e);let i=this.mode||this.backdrop;i&&i.resize(t,e)}frame(t){let e=this.mode&&this.paused?120:this.settings.fps===120?0:16.666666666666668;if(e){if(t<this.next-1.5)return;this.next=Math.max(t,(this.next||0)+e),this.next-t<e*.5&&(this.next+=e)}let i=Math.min(.05,(t-this.last)/1e3);this.last=t;let n=this.mode;if(n&&!this.paused){let s=i>.02?2:1;for(let o=0;o<s;o++)n.update(i/s);this.input.endFrame(),this.renderer.render(n.scene,n.camera)}else!n&&this.backdrop?(this.backdropFly(i),this.renderer.render(this.backdrop.scene,this.backdrop.camera)):n&&this.renderer.render(n.scene,n.camera);this.ui.tick(i)}backdropFly(t){let e=this.backdrop,i=e.player;e.time+=t,i.inp.throttle=.7,i.inp.pitch=.02+Math.sin(e.time*.3)*.05,i.inp.roll=Math.sin(e.time*.2)*.12,i.pos.y<900&&(i.inp.pitch=.3),i.physics(t),(Math.hypot(i.pos.x,i.pos.z)>5e3||!i.alive)&&(i.alive=!0,e.spawnPlayer());let n=e.camera,s=e.time*.12;n.position.copy(i.pos).add(new I(Math.sin(s)*30,7+Math.sin(s*.7)*4,Math.cos(s)*30)),n.up.set(0,1,0),n.lookAt(i.pos),n.setViewOffset(innerWidth,innerHeight,-innerWidth*.24,0,innerWidth,innerHeight),n.fov=42,n.updateProjectionMatrix(),e.fx.update(t)}};window.buzz=r=>{try{window.Android&&Android.vibrate?Android.vibrate(r):navigator.vibrate&&navigator.vibrate(r)}catch{}};new Oc;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
