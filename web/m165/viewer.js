/*! Three.js r160 | Copyright The Three.js Authors | MIT License. */
/* The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(()=>{var Aa=(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,r=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),a=0,l=0;a<n;){var o=i[e.charCodeAt(a++)],c=i[e.charCodeAt(a++)],h=i[e.charCodeAt(a++)],u=i[e.charCodeAt(a++)];r[l++]=o<<2|c>>4,r[l++]=c<<4|h>>2,r[l++]=h<<6|u}return r}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wl=0,Ea=1,Tl=2;var Qo=1,fa=2,un=3,Rn=0,Ue=1,Ke=2;var wn=0,mi=1,wa=2,Ta=3,Ca=4,Cl=5,zn=100,Rl=101,Pl=102,Ra=103,Pa=104,Ll=200,Il=201,Ul=202,Dl=203,Lr=204,Ir=205,Nl=206,Ol=207,Fl=208,Bl=209,zl=210,kl=211,Hl=212,Vl=213,Gl=214,Wl=0,Xl=1,ql=2,Ss=3,Yl=4,Zl=5,Jl=6,jl=7,$o=0,Kl=1,Ql=2,Tn=0,$l=1,tc=2,ec=3,pa=4,nc=5,ic=6;var tl=300,xi=301,vi=302,Ur=303,Dr=304,Ys=306,Nr=1e3,Qe=1001,Or=1002,Fe=1003,La=1004;var tr=1005;var We=1006,sc=1007;var Gi=1008;var Cn=1009,rc=1010,ac=1011,ma=1012,el=1013,bn=1014,An=1015,Wi=1016,nl=1017,il=1018,Hn=1020,oc=1021,$e=1023,lc=1024,cc=1025,Vn=1026,yi=1027,hc=1028,sl=1029,uc=1030,rl=1031,al=1033,er=33776,nr=33777,ir=33778,sr=33779,Ia=35840,Ua=35841,Da=35842,Na=35843,ol=36196,Oa=37492,Fa=37496,Ba=37808,za=37809,ka=37810,Ha=37811,Va=37812,Ga=37813,Wa=37814,Xa=37815,qa=37816,Ya=37817,Za=37818,Ja=37819,ja=37820,Ka=37821,rr=36492,Qa=36494,$a=36495,dc=36283,to=36284,eo=36285,no=36286;var bs=2300,As=2301,ar=2302,io=2400,so=2401,ro=2402;var ll=3e3,Gn=3001,fc=3200,pc=3201,cl=0,mc=1,Xe="",Se="srgb",pn="srgb-linear",ga="display-p3",Zs="display-p3-linear",Es="linear",pe="srgb",ws="rec709",Ts="p3";var Jn=7680;var ao=519,gc=512,_c=513,xc=514,hl=515,vc=516,yc=517,Mc=518,Sc=519,oo=35044;var lo="300 es",Fr=1035,dn=2e3,Cs=2001,Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],co=1234567,zi=Math.PI/180,Xi=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function _a(i,t){return(i%t+t)%t}function bc(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ac(i,t,e){return i!==t?(e-i)/(t-i):0}function ki(i,t,e){return(1-e)*i+e*t}function Ec(i,t,e,n){return ki(i,t,1-Math.exp(-e*n))}function wc(i,t=1){return t-Math.abs(_a(i,t*2)-t)}function Tc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cc(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rc(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pc(i,t){return i+Math.random()*(t-i)}function Lc(i){return i*(.5-Math.random())}function Ic(i){i!==void 0&&(co=i);let t=co+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uc(i){return i*zi}function Dc(i){return i*Xi}function Br(i){return(i&i-1)===0&&i!==0}function Nc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rs(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Oc(i,t,e,n,r){let a=Math.cos,l=Math.sin,o=a(e/2),c=l(e/2),h=a((t+n)/2),u=l((t+n)/2),f=a((t-n)/2),p=l((t-n)/2),_=a((n-t)/2),x=l((n-t)/2);switch(r){case"XYX":i.set(o*u,c*f,c*p,o*h);break;case"YZY":i.set(c*p,o*u,c*f,o*h);break;case"ZXZ":i.set(c*f,c*p,o*u,o*h);break;case"XZX":i.set(o*u,c*x,c*_,o*h);break;case"YXY":i.set(c*_,o*u,c*x,o*h);break;case"ZYZ":i.set(c*x,c*_,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ri={DEG2RAD:zi,RAD2DEG:Xi,generateUUID:Ci,clamp:Le,euclideanModulo:_a,mapLinear:bc,inverseLerp:Ac,lerp:ki,damp:Ec,pingpong:wc,smoothstep:Tc,smootherstep:Cc,randInt:Rc,randFloat:Pc,randFloatSpread:Lc,seededRandom:Ic,degToRad:Uc,radToDeg:Dc,isPowerOfTwo:Br,ceilPowerOfTwo:Nc,floorPowerOfTwo:Rs,setQuaternionFromProperEuler:Oc,normalize:Ne,denormalize:ui},ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*n-l*r+t.x,this.y=a*r+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,r,a,l,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,l,o,c,h)}set(t,e,n,r,a,l,o,c,h){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=a,u[5]=c,u[6]=n,u[7]=l,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,l=n[0],o=n[3],c=n[6],h=n[1],u=n[4],f=n[7],p=n[2],_=n[5],x=n[8],M=r[0],g=r[3],d=r[6],w=r[1],S=r[4],I=r[7],O=r[2],U=r[5],L=r[8];return a[0]=l*M+o*w+c*O,a[3]=l*g+o*S+c*U,a[6]=l*d+o*I+c*L,a[1]=h*M+u*w+f*O,a[4]=h*g+u*S+f*U,a[7]=h*d+u*I+f*L,a[2]=p*M+_*w+x*O,a[5]=p*g+_*S+x*U,a[8]=p*d+_*I+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*l*u-e*o*h-n*a*u+n*o*c+r*a*h-r*l*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],o=t[5],c=t[6],h=t[7],u=t[8],f=u*l-o*h,p=o*c-u*a,_=h*a-l*c,x=e*f+n*p+r*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(r*h-u*n)*M,t[2]=(o*n-r*l)*M,t[3]=p*M,t[4]=(u*e-r*c)*M,t[5]=(r*a-o*e)*M,t[6]=_*M,t[7]=(n*c-h*e)*M,t[8]=(l*e-n*a)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,a,l,o){let c=Math.cos(a),h=Math.sin(a);return this.set(n*c,n*h,-n*(c*l+h*o)+l+t,-r*h,r*c,-r*(-h*l+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(or.makeScale(t,e)),this}rotate(t){return this.premultiply(or.makeRotation(-t)),this}translate(t,e){return this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},or=new Kt;function ul(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fc(){let i=Ps("canvas");return i.style.display="block",i}var ho={};function Hi(i){i in ho||(ho[i]=!0,console.warn(i))}var uo=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fo=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$i={[pn]:{transfer:Es,primaries:ws,toReference:i=>i,fromReference:i=>i},[Se]:{transfer:pe,primaries:ws,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Zs]:{transfer:Es,primaries:Ts,toReference:i=>i.applyMatrix3(fo),fromReference:i=>i.applyMatrix3(uo)},[ga]:{transfer:pe,primaries:Ts,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fo),fromReference:i=>i.applyMatrix3(uo).convertLinearToSRGB()}},Bc=new Set([pn,Zs]),le={enabled:!0,_workingColorSpace:pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bc.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=$i[t].toReference,r=$i[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return $i[i].primaries},getTransfer:function(i){return i===Xe?Es:$i[i].transfer}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jn,Ls=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{jn===void 0&&(jn=Ps("canvas")),jn.width=t.width,jn.height=t.height;let n=jn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=jn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=gi(a[l]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zc=0,Is=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=Ci(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,o=r.length;l<o;l++)r[l].isDataTexture?a.push(cr(r[l].image)):a.push(cr(r[l]))}else a=cr(r);n.url=a}return e||(t.images[this.uuid]=n),n}};function cr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ls.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kc=0,ze=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qe,r=Qe,a=We,l=Gi,o=$e,c=Cn,h=i.DEFAULT_ANISOTROPY,u=Xe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=Ci(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Hi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Gn?Se:Xe),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Qe:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Qe:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Hi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Se?Gn:ll}set encoding(t){Hi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Gn?Se:Xe}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=tl;ze.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*e+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*e+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*e+l[7]*n+l[11]*r+l[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,a,c=t.elements,h=c[0],u=c[4],f=c[8],p=c[1],_=c[5],x=c[9],M=c[2],g=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(h+_+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,I=(_+1)/2,O=(d+1)/2,U=(u+p)/4,L=(f+M)/4,nt=(x+g)/4;return S>I&&S>O?S<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(S),r=U/n,a=L/n):I>O?I<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(I),n=U/r,a=nt/r):O<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(O),n=L/a,r=nt/a),this.set(n,r,a,e),this}let w=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(g-x)/w,this.y=(f-M)/w,this.z=(p-u)/w,this.w=Math.acos((h+_+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends Pn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let r={width:t,height:e,depth:1};n.encoding!==void 0&&(Hi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Gn?Se:Xe),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ze(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Is(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Us=class extends ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,a,l,o){let c=n[r+0],h=n[r+1],u=n[r+2],f=n[r+3],p=a[l+0],_=a[l+1],x=a[l+2],M=a[l+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=_,t[e+2]=x,t[e+3]=M;return}if(f!==M||c!==p||h!==_||u!==x){let g=1-o,d=c*p+h*_+u*x+f*M,w=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let O=Math.sqrt(S),U=Math.atan2(O,d*w);g=Math.sin(g*U)/O,o=Math.sin(o*U)/O}let I=o*w;if(c=c*g+p*I,h=h*g+_*I,u=u*g+x*I,f=f*g+M*I,g===1-o){let O=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=O,h*=O,u*=O,f*=O}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,a,l){let o=n[r],c=n[r+1],h=n[r+2],u=n[r+3],f=a[l],p=a[l+1],_=a[l+2],x=a[l+3];return t[e]=o*x+u*f+c*_-h*p,t[e+1]=c*x+u*p+h*f-o*_,t[e+2]=h*x+u*_+o*p-c*f,t[e+3]=u*x-o*f-c*p-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,a=t._z,l=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(r/2),f=o(a/2),p=c(n/2),_=c(r/2),x=c(a/2);switch(l){case"XYZ":this._x=p*u*f+h*_*x,this._y=h*_*f-p*u*x,this._z=h*u*x+p*_*f,this._w=h*u*f-p*_*x;break;case"YXZ":this._x=p*u*f+h*_*x,this._y=h*_*f-p*u*x,this._z=h*u*x-p*_*f,this._w=h*u*f+p*_*x;break;case"ZXY":this._x=p*u*f-h*_*x,this._y=h*_*f+p*u*x,this._z=h*u*x+p*_*f,this._w=h*u*f-p*_*x;break;case"ZYX":this._x=p*u*f-h*_*x,this._y=h*_*f+p*u*x,this._z=h*u*x-p*_*f,this._w=h*u*f+p*_*x;break;case"YZX":this._x=p*u*f+h*_*x,this._y=h*_*f+p*u*x,this._z=h*u*x-p*_*f,this._w=h*u*f-p*_*x;break;case"XZY":this._x=p*u*f-h*_*x,this._y=h*_*f-p*u*x,this._z=h*u*x+p*_*f,this._w=h*u*f+p*_*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],a=e[8],l=e[1],o=e[5],c=e[9],h=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){let _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(u-c)*_,this._y=(a-h)*_,this._z=(l-r)*_}else if(n>o&&n>f){let _=2*Math.sqrt(1+n-o-f);this._w=(u-c)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(a+h)/_}else if(o>f){let _=2*Math.sqrt(1+o-n-f);this._w=(a-h)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(c+u)/_}else{let _=2*Math.sqrt(1+f-n-o);this._w=(l-r)/_,this._x=(a+h)/_,this._y=(c+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,a=t._z,l=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+l*o+r*h-a*c,this._y=r*u+l*c+a*o-n*h,this._z=a*u+l*h+n*c-r*o,this._w=l*u-n*o-r*c-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,a=this._z,l=this._w,o=l*t._w+n*t._x+r*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=l,this._x=n,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let _=1-e;return this._w=_*l+e*this._w,this._x=_*n+e*this._x,this._y=_*r+e*this._y,this._z=_*a+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),f=Math.sin((1-e)*u)/h,p=Math.sin(e*u)/h;return this._w=l*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=a*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(e*Math.cos(r),n*Math.sin(a),n*Math.cos(a),e*Math.sin(r))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(po.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(po.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*r,this.y=a[1]*e+a[4]*n+a[7]*r,this.z=a[2]*e+a[5]*n+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,a=t.x,l=t.y,o=t.z,c=t.w,h=2*(l*r-o*n),u=2*(o*e-a*r),f=2*(a*n-l*e);return this.x=e+c*h+l*f-o*u,this.y=n+c*u+o*h-a*f,this.z=r+c*f+a*u-l*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r,this.y=a[1]*e+a[5]*n+a[9]*r,this.z=a[2]*e+a[6]*n+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,a=t.z,l=e.x,o=e.y,c=e.z;return this.x=r*c-a*o,this.y=a*l-n*c,this.z=n*o-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hr.copy(this).projectOnVector(t),this.sub(hr)}reflect(t){return this.sub(hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hr=new q,po=new sn,qe=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,o=a.count;l<o;l++)t.isMesh===!0?t.getVertexPosition(l,Ye):Ye.fromBufferAttribute(a,l),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ts.copy(n.boundingBox)),ts.applyMatrix4(t.matrixWorld),this.union(ts)}let r=t.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Di),es.subVectors(this.max,Di),Kn.subVectors(t.a,Di),Qn.subVectors(t.b,Di),$n.subVectors(t.c,Di),xn.subVectors(Qn,Kn),vn.subVectors($n,Qn),Dn.subVectors(Kn,$n);let e=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-Dn.z,Dn.y,xn.z,0,-xn.x,vn.z,0,-vn.x,Dn.z,0,-Dn.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-Dn.y,Dn.x,0];return!ur(e,Kn,Qn,$n,es)||(e=[1,0,0,0,1,0,0,0,1],!ur(e,Kn,Qn,$n,es))?!1:(ns.crossVectors(xn,vn),e=[ns.x,ns.y,ns.z],ur(e,Kn,Qn,$n,es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},an=[new q,new q,new q,new q,new q,new q,new q,new q],Ye=new q,ts=new qe,Kn=new q,Qn=new q,$n=new q,xn=new q,vn=new q,Dn=new q,Di=new q,es=new q,ns=new q,Nn=new q;function ur(i,t,e,n,r){for(let a=0,l=i.length-3;a<=l;a+=3){Nn.fromArray(i,a);let o=r.x*Math.abs(Nn.x)+r.y*Math.abs(Nn.y)+r.z*Math.abs(Nn.z),c=t.dot(Nn),h=e.dot(Nn),u=n.dot(Nn);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Hc=new qe,Ni=new q,dr=new q,qi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hc.setFromPoints(t).getCenter(n);let r=0;for(let a=0,l=t.length;a<l;a++)r=Math.max(r,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ni.subVectors(t,this.center);let e=Ni.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ni,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ni.copy(t.center).add(dr)),this.expandByPoint(Ni.copy(t.center).sub(dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new q,fr=new q,is=new q,yn=new q,pr=new q,ss=new q,mr=new q,Ds=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){fr.copy(t).add(e).multiplyScalar(.5),is.copy(e).sub(t).normalize(),yn.copy(this.origin).sub(fr);let a=t.distanceTo(e)*.5,l=-this.direction.dot(is),o=yn.dot(this.direction),c=-yn.dot(is),h=yn.lengthSq(),u=Math.abs(1-l*l),f,p,_,x;if(u>0)if(f=l*c-o,p=l*o-c,x=a*u,f>=0)if(p>=-x)if(p<=x){let M=1/u;f*=M,p*=M,_=f*(f+l*p+2*o)+p*(l*f+p+2*c)+h}else p=a,f=Math.max(0,-(l*p+o)),_=-f*f+p*(p+2*c)+h;else p=-a,f=Math.max(0,-(l*p+o)),_=-f*f+p*(p+2*c)+h;else p<=-x?(f=Math.max(0,-(-l*a+o)),p=f>0?-a:Math.min(Math.max(-a,-c),a),_=-f*f+p*(p+2*c)+h):p<=x?(f=0,p=Math.min(Math.max(-a,-c),a),_=p*(p+2*c)+h):(f=Math.max(0,-(l*a+o)),p=f>0?a:Math.min(Math.max(-a,-c),a),_=-f*f+p*(p+2*c)+h);else p=l>0?-a:a,f=Math.max(0,-(l*p+o)),_=-f*f+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(fr).addScaledVector(is,p),_}intersectSphere(t,e){on.subVectors(t.center,this.origin);let n=on.dot(this.direction),r=on.dot(on)-n*n,a=t.radius*t.radius;if(r>a)return null;let l=Math.sqrt(a-r),o=n-l,c=n+l;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,a,l,o,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,r=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,r=(t.min.x-p.x)*h),u>=0?(a=(t.min.y-p.y)*u,l=(t.max.y-p.y)*u):(a=(t.max.y-p.y)*u,l=(t.min.y-p.y)*u),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,r,a){pr.subVectors(e,t),ss.subVectors(n,t),mr.crossVectors(pr,ss);let l=this.direction.dot(mr),o;if(l>0){if(r)return null;o=1}else if(l<0)o=-1,l=-l;else return null;yn.subVectors(this.origin,t);let c=o*this.direction.dot(ss.crossVectors(yn,ss));if(c<0)return null;let h=o*this.direction.dot(pr.cross(yn));if(h<0||c+h>l)return null;let u=-o*yn.dot(mr);return u<0?null:this.at(u/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,r,a,l,o,c,h,u,f,p,_,x,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,l,o,c,h,u,f,p,_,x,M,g)}set(t,e,n,r,a,l,o,c,h,u,f,p,_,x,M,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=a,d[5]=l,d[9]=o,d[13]=c,d[2]=h,d[6]=u,d[10]=f,d[14]=p,d[3]=_,d[7]=x,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/ti.setFromMatrixColumn(t,0).length(),a=1/ti.setFromMatrixColumn(t,1).length(),l=1/ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,a=t.z,l=Math.cos(n),o=Math.sin(n),c=Math.cos(r),h=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let p=l*u,_=l*f,x=o*u,M=o*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=_+x*h,e[5]=p-M*h,e[9]=-o*c,e[2]=M-p*h,e[6]=x+_*h,e[10]=l*c}else if(t.order==="YXZ"){let p=c*u,_=c*f,x=h*u,M=h*f;e[0]=p+M*o,e[4]=x*o-_,e[8]=l*h,e[1]=l*f,e[5]=l*u,e[9]=-o,e[2]=_*o-x,e[6]=M+p*o,e[10]=l*c}else if(t.order==="ZXY"){let p=c*u,_=c*f,x=h*u,M=h*f;e[0]=p-M*o,e[4]=-l*f,e[8]=x+_*o,e[1]=_+x*o,e[5]=l*u,e[9]=M-p*o,e[2]=-l*h,e[6]=o,e[10]=l*c}else if(t.order==="ZYX"){let p=l*u,_=l*f,x=o*u,M=o*f;e[0]=c*u,e[4]=x*h-_,e[8]=p*h+M,e[1]=c*f,e[5]=M*h+p,e[9]=_*h-x,e[2]=-h,e[6]=o*c,e[10]=l*c}else if(t.order==="YZX"){let p=l*c,_=l*h,x=o*c,M=o*h;e[0]=c*u,e[4]=M-p*f,e[8]=x*f+_,e[1]=f,e[5]=l*u,e[9]=-o*u,e[2]=-h*u,e[6]=_*f+x,e[10]=p-M*f}else if(t.order==="XZY"){let p=l*c,_=l*h,x=o*c,M=o*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=p*f+M,e[5]=l*u,e[9]=_*f-x,e[2]=x*f-_,e[6]=o*u,e[10]=M*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vc,t,Gc)}lookAt(t,e,n){let r=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Mn.crossVectors(n,ke),Mn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Mn.crossVectors(n,ke)),Mn.normalize(),rs.crossVectors(ke,Mn),r[0]=Mn.x,r[4]=rs.x,r[8]=ke.x,r[1]=Mn.y,r[5]=rs.y,r[9]=ke.y,r[2]=Mn.z,r[6]=rs.z,r[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,l=n[0],o=n[4],c=n[8],h=n[12],u=n[1],f=n[5],p=n[9],_=n[13],x=n[2],M=n[6],g=n[10],d=n[14],w=n[3],S=n[7],I=n[11],O=n[15],U=r[0],L=r[4],nt=r[8],m=r[12],T=r[1],z=r[5],s=r[9],mt=r[13],F=r[2],R=r[6],P=r[10],tt=r[14],Q=r[3],rt=r[7],ht=r[11],it=r[15];return a[0]=l*U+o*T+c*F+h*Q,a[4]=l*L+o*z+c*R+h*rt,a[8]=l*nt+o*s+c*P+h*ht,a[12]=l*m+o*mt+c*tt+h*it,a[1]=u*U+f*T+p*F+_*Q,a[5]=u*L+f*z+p*R+_*rt,a[9]=u*nt+f*s+p*P+_*ht,a[13]=u*m+f*mt+p*tt+_*it,a[2]=x*U+M*T+g*F+d*Q,a[6]=x*L+M*z+g*R+d*rt,a[10]=x*nt+M*s+g*P+d*ht,a[14]=x*m+M*mt+g*tt+d*it,a[3]=w*U+S*T+I*F+O*Q,a[7]=w*L+S*z+I*R+O*rt,a[11]=w*nt+S*s+I*P+O*ht,a[15]=w*m+S*mt+I*tt+O*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[12],l=t[1],o=t[5],c=t[9],h=t[13],u=t[2],f=t[6],p=t[10],_=t[14],x=t[3],M=t[7],g=t[11],d=t[15];return x*(+a*c*f-r*h*f-a*o*p+n*h*p+r*o*_-n*c*_)+M*(+e*c*_-e*h*p+a*l*p-r*l*_+r*h*u-a*c*u)+g*(+e*h*f-e*o*_-a*l*f+n*l*_+a*o*u-n*h*u)+d*(-r*o*u-e*c*f+e*o*p+r*l*f-n*l*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],o=t[5],c=t[6],h=t[7],u=t[8],f=t[9],p=t[10],_=t[11],x=t[12],M=t[13],g=t[14],d=t[15],w=f*g*h-M*p*h+M*c*_-o*g*_-f*c*d+o*p*d,S=x*p*h-u*g*h-x*c*_+l*g*_+u*c*d-l*p*d,I=u*M*h-x*f*h+x*o*_-l*M*_-u*o*d+l*f*d,O=x*f*c-u*M*c-x*o*p+l*M*p+u*o*g-l*f*g,U=e*w+n*S+r*I+a*O;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/U;return t[0]=w*L,t[1]=(M*p*a-f*g*a-M*r*_+n*g*_+f*r*d-n*p*d)*L,t[2]=(o*g*a-M*c*a+M*r*h-n*g*h-o*r*d+n*c*d)*L,t[3]=(f*c*a-o*p*a-f*r*h+n*p*h+o*r*_-n*c*_)*L,t[4]=S*L,t[5]=(u*g*a-x*p*a+x*r*_-e*g*_-u*r*d+e*p*d)*L,t[6]=(x*c*a-l*g*a-x*r*h+e*g*h+l*r*d-e*c*d)*L,t[7]=(l*p*a-u*c*a+u*r*h-e*p*h-l*r*_+e*c*_)*L,t[8]=I*L,t[9]=(x*f*a-u*M*a-x*n*_+e*M*_+u*n*d-e*f*d)*L,t[10]=(l*M*a-x*o*a+x*n*h-e*M*h-l*n*d+e*o*d)*L,t[11]=(u*o*a-l*f*a-u*n*h+e*f*h+l*n*_-e*o*_)*L,t[12]=O*L,t[13]=(u*M*r-x*f*r+x*n*p-e*M*p-u*n*g+e*f*g)*L,t[14]=(x*o*r-l*M*r-x*n*c+e*M*c+l*n*g-e*o*g)*L,t[15]=(l*f*r-u*o*r+u*n*c-e*f*c-l*n*p+e*o*p)*L,this}scale(t){let e=this.elements,n=t.x,r=t.y,a=t.z;return e[0]*=n,e[4]*=r,e[8]*=a,e[1]*=n,e[5]*=r,e[9]*=a,e[2]*=n,e[6]*=r,e[10]*=a,e[3]*=n,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),a=1-n,l=t.x,o=t.y,c=t.z,h=a*l,u=a*o;return this.set(h*l+n,h*o-r*c,h*c+r*o,0,h*o+r*c,u*o+n,u*c-r*l,0,h*c-r*o,u*c+r*l,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,a,l){return this.set(1,n,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,a=e._x,l=e._y,o=e._z,c=e._w,h=a+a,u=l+l,f=o+o,p=a*h,_=a*u,x=a*f,M=l*u,g=l*f,d=o*f,w=c*h,S=c*u,I=c*f,O=n.x,U=n.y,L=n.z;return r[0]=(1-(M+d))*O,r[1]=(_+I)*O,r[2]=(x-S)*O,r[3]=0,r[4]=(_-I)*U,r[5]=(1-(p+d))*U,r[6]=(g+w)*U,r[7]=0,r[8]=(x+S)*L,r[9]=(g-w)*L,r[10]=(1-(p+M))*L,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,a=ti.set(r[0],r[1],r[2]).length(),l=ti.set(r[4],r[5],r[6]).length(),o=ti.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],Ze.copy(this);let h=1/a,u=1/l,f=1/o;return Ze.elements[0]*=h,Ze.elements[1]*=h,Ze.elements[2]*=h,Ze.elements[4]*=u,Ze.elements[5]*=u,Ze.elements[6]*=u,Ze.elements[8]*=f,Ze.elements[9]*=f,Ze.elements[10]*=f,e.setFromRotationMatrix(Ze),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,r,a,l,o=dn){let c=this.elements,h=2*a/(e-t),u=2*a/(n-r),f=(e+t)/(e-t),p=(n+r)/(n-r),_,x;if(o===dn)_=-(l+a)/(l-a),x=-2*l*a/(l-a);else if(o===Cs)_=-l/(l-a),x=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,a,l,o=dn){let c=this.elements,h=1/(e-t),u=1/(n-r),f=1/(l-a),p=(e+t)*h,_=(n+r)*u,x,M;if(o===dn)x=(l+a)*f,M=-2*f;else if(o===Cs)x=a*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ti=new q,Ze=new xe,Vc=new q(0,0,0),Gc=new q(1,1,1),Mn=new q,rs=new q,ke=new q,mo=new xe,go=new sn,Mi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,a=r[0],l=r[4],o=r[8],c=r[1],h=r[5],u=r[9],f=r[2],p=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return go.setFromEuler(this),this.setFromQuaternion(go,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wc=0,_o=new q,ei=new sn,ln=new xe,as=new q,Oi=new q,Xc=new q,qc=new sn,xo=new q(1,0,0),vo=new q(0,1,0),yo=new q(0,0,1),Yc={type:"added"},Zc={type:"removed"},Be=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Mi,n=new sn,r=new q(1,1,1);function a(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xe},normalMatrix:{value:new Kt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.multiply(ei),this}rotateOnWorldAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.premultiply(ei),this}rotateX(t){return this.rotateOnAxis(xo,t)}rotateY(t){return this.rotateOnAxis(vo,t)}rotateZ(t){return this.rotateOnAxis(yo,t)}translateOnAxis(t,e){return _o.copy(t).applyQuaternion(this.quaternion),this.position.add(_o.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xo,t)}translateY(t){return this.translateOnAxis(vo,t)}translateZ(t){return this.translateOnAxis(yo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?as.copy(t):as.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Oi,as,this.up):ln.lookAt(as,Oi,this.up),this.quaternion.setFromRotationMatrix(ln),r&&(ln.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ln),this.quaternion.premultiply(ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Yc)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zc)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,Xc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,qc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++){let a=e[n];(a.matrixWorldAutoUpdate===!0||t===!0)&&a.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];a(t.shapes,f)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(a(t.materials,this.material[c]));r.material=o}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(t.animations,c))}}if(e){let o=l(t.geometries),c=l(t.materials),h=l(t.textures),u=l(t.images),f=l(t.shapes),p=l(t.skeletons),_=l(t.animations),x=l(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),_.length>0&&(n.animations=_),x.length>0&&(n.nodes=x)}return n.object=r,n;function l(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Be.DEFAULT_UP=new q(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=new q,cn=new q,gr=new q,hn=new q,ni=new q,ii=new q,Mo=new q,_r=new q,xr=new q,vr=new q,os=!1,di=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Je.subVectors(t,e),r.cross(Je);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,n,r,a){Je.subVectors(r,e),cn.subVectors(n,e),gr.subVectors(t,e);let l=Je.dot(Je),o=Je.dot(cn),c=Je.dot(gr),h=cn.dot(cn),u=cn.dot(gr),f=l*h-o*o;if(f===0)return a.set(0,0,0),null;let p=1/f,_=(h*c-o*u)*p,x=(l*u-o*c)*p;return a.set(1-_-x,x,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getUV(t,e,n,r,a,l,o,c){return os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),os=!0),this.getInterpolation(t,e,n,r,a,l,o,c)}static getInterpolation(t,e,n,r,a,l,o,c){return this.getBarycoord(t,e,n,r,hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,hn.x),c.addScaledVector(l,hn.y),c.addScaledVector(o,hn.z),c)}static isFrontFacing(t,e,n,r){return Je.subVectors(n,e),cn.subVectors(t,e),Je.cross(cn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Je.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,r,a){return os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),os=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,r,a)}getInterpolation(t,e,n,r,a){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,a=this.c,l,o;ni.subVectors(r,n),ii.subVectors(a,n),_r.subVectors(t,n);let c=ni.dot(_r),h=ii.dot(_r);if(c<=0&&h<=0)return e.copy(n);xr.subVectors(t,r);let u=ni.dot(xr),f=ii.dot(xr);if(u>=0&&f<=u)return e.copy(r);let p=c*f-u*h;if(p<=0&&c>=0&&u<=0)return l=c/(c-u),e.copy(n).addScaledVector(ni,l);vr.subVectors(t,a);let _=ni.dot(vr),x=ii.dot(vr);if(x>=0&&_<=x)return e.copy(a);let M=_*h-c*x;if(M<=0&&h>=0&&x<=0)return o=h/(h-x),e.copy(n).addScaledVector(ii,o);let g=u*x-_*f;if(g<=0&&f-u>=0&&_-x>=0)return Mo.subVectors(a,r),o=(f-u)/(f-u+(_-x)),e.copy(r).addScaledVector(Mo,o);let d=1/(g+M+p);return l=M*d,o=p*d,e.copy(n).addScaledVector(ni,l).addScaledVector(ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function yr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=le.workingColorSpace){if(t=_a(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,l=2*n-a;this.r=yr(l,a,t+1/3),this.g=yr(l,a,t),this.b=yr(l,a,t-1/3)}return le.toWorkingColorSpace(this,r),this}setStyle(t,e=Se){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=r[1],o=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=dl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return le.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Le(Pe.r*255,0,255))*65536+Math.round(Le(Pe.g*255,0,255))*256+Math.round(Le(Pe.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Pe.copy(this),e);let n=Pe.r,r=Pe.g,a=Pe.b,l=Math.max(n,r,a),o=Math.min(n,r,a),c,h,u=(o+l)/2;if(o===l)c=0,h=0;else{let f=l-o;switch(h=u<=.5?f/(l+o):f/(2-l-o),l){case n:c=(r-a)/f+(r<a?6:0);break;case r:c=(a-n)/f+2;break;case a:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Se){le.fromWorkingColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,r=Pe.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(ls);let n=ki(Sn.h,ls.h,e),r=ki(Sn.s,ls.s,e),a=ki(Sn.l,ls.l,e);return this.setHSL(n,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*r,this.g=a[1]*e+a[4]*n+a[7]*r,this.b=a[2]*e+a[5]*n+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Qt;Qt.NAMES=dl;var Jc=0,Wn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=mi,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lr,this.blendDst=Ir,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ir&&(n.blendDst=this.blendDst),this.blendEquation!==zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let l=[];for(let o in a){let c=a[o];delete c.metadata,l.push(c)}return l}if(e){let a=r(t.textures),l=r(t.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ln=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new q,cs=new ne,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),r=Ne(r,this.array),a=Ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oo&&(t.usage=this.usage),t}};var Ns=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fn=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}};var jc=0,Ge=new xe,Mr=new Be,si=new q,He=new qe,Fi=new qe,Ee=new q,gn=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ul(t)?Os:Ns)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Kt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return Mr.lookAt(t),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(t){let e=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new fn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let a=e[n];He.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){let o=e[a];Fi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(He.min,Fi.min),He.expandByPoint(Ee),Ee.addVectors(He.max,Fi.max),He.expandByPoint(Ee)):(He.expandByPoint(Fi.min),He.expandByPoint(Fi.max))}He.getCenter(n);let r=0;for(let a=0,l=t.count;a<l;a++)Ee.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(Ee));if(e)for(let a=0,l=e.length;a<l;a++){let o=e[a],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Ee.fromBufferAttribute(o,h),c&&(si.fromBufferAttribute(t,h),Ee.add(si)),r=Math.max(r,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,r=e.position.array,a=e.normal.array,l=e.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let T=0;T<o;T++)h[T]=new q,u[T]=new q;let f=new q,p=new q,_=new q,x=new ne,M=new ne,g=new ne,d=new q,w=new q;function S(T,z,s){f.fromArray(r,T*3),p.fromArray(r,z*3),_.fromArray(r,s*3),x.fromArray(l,T*2),M.fromArray(l,z*2),g.fromArray(l,s*2),p.sub(f),_.sub(f),M.sub(x),g.sub(x);let mt=1/(M.x*g.y-g.x*M.y);isFinite(mt)&&(d.copy(p).multiplyScalar(g.y).addScaledVector(_,-M.y).multiplyScalar(mt),w.copy(_).multiplyScalar(M.x).addScaledVector(p,-g.x).multiplyScalar(mt),h[T].add(d),h[z].add(d),h[s].add(d),u[T].add(w),u[z].add(w),u[s].add(w))}let I=this.groups;I.length===0&&(I=[{start:0,count:n.length}]);for(let T=0,z=I.length;T<z;++T){let s=I[T],mt=s.start,F=s.count;for(let R=mt,P=mt+F;R<P;R+=3)S(n[R+0],n[R+1],n[R+2])}let O=new q,U=new q,L=new q,nt=new q;function m(T){L.fromArray(a,T*3),nt.copy(L);let z=h[T];O.copy(z),O.sub(L.multiplyScalar(L.dot(z))).normalize(),U.crossVectors(nt,z);let mt=U.dot(u[T])<0?-1:1;c[T*4]=O.x,c[T*4+1]=O.y,c[T*4+2]=O.z,c[T*4+3]=mt}for(let T=0,z=I.length;T<z;++T){let s=I[T],mt=s.start,F=s.count;for(let R=mt,P=mt+F;R<P;R+=3)m(n[R+0]),m(n[R+1]),m(n[R+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,_=n.count;p<_;p++)n.setXYZ(p,0,0,0);let r=new q,a=new q,l=new q,o=new q,c=new q,h=new q,u=new q,f=new q;if(t)for(let p=0,_=t.count;p<_;p+=3){let x=t.getX(p+0),M=t.getX(p+1),g=t.getX(p+2);r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,M),l.fromBufferAttribute(e,g),u.subVectors(l,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),o.add(u),c.add(u),h.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,_=e.count;p<_;p+=3)r.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),l.fromBufferAttribute(e,p+2),u.subVectors(l,a),f.subVectors(r,a),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,f=o.normalized,p=new h.constructor(c.length*u),_=0,x=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?_=c[M]*o.data.stride+o.offset:_=c[M]*u;for(let d=0;d<u;d++)p[x++]=h[_++]}return new we(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],h=t(c,n);e.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let c=[],h=a[o];for(let u=0,f=h.length;u<f;u++){let p=h[u],_=t(p,n);c.push(_)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let o=0,c=l.length;o<c;o++){let h=l[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},a=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f];u.push(_.toJSON(t.data))}u.length>0&&(r[c]=u,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(e))}let a=t.morphAttributes;for(let h in a){let u=[],f=a[h];for(let p=0,_=f.length;p<_;p++)u.push(f[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let h=0,u=l.length;h<u;h++){let f=l[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},So=new xe,On=new Ds,hs=new qi,bo=new q,ri=new q,ai=new q,oi=new q,Sr=new q,us=new q,ds=new ne,fs=new ne,ps=new ne,Ao=new q,Eo=new q,wo=new q,ms=new q,gs=new q,ce=class extends Be{constructor(t=new gn,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,l=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){us.set(0,0,0);for(let c=0,h=a.length;c<h;c++){let u=o[c],f=a[c];u!==0&&(Sr.fromBufferAttribute(f,t),l?us.addScaledVector(Sr,u):us.addScaledVector(Sr.sub(e),u))}e.add(us)}return e}raycast(t,e){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(a),On.copy(t.ray).recast(t.near),!(hs.containsPoint(On.origin)===!1&&(On.intersectSphere(hs,bo)===null||On.origin.distanceToSquared(bo)>(t.far-t.near)**2))&&(So.copy(a).invert(),On.copy(t.ray).applyMatrix4(So),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,n){let r,a=this.geometry,l=this.material,o=a.index,c=a.attributes.position,h=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,p=a.groups,_=a.drawRange;if(o!==null)if(Array.isArray(l))for(let x=0,M=p.length;x<M;x++){let g=p[x],d=l[g.materialIndex],w=Math.max(g.start,_.start),S=Math.min(o.count,Math.min(g.start+g.count,_.start+_.count));for(let I=w,O=S;I<O;I+=3){let U=o.getX(I),L=o.getX(I+1),nt=o.getX(I+2);r=_s(this,d,t,n,h,u,f,U,L,nt),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let x=Math.max(0,_.start),M=Math.min(o.count,_.start+_.count);for(let g=x,d=M;g<d;g+=3){let w=o.getX(g),S=o.getX(g+1),I=o.getX(g+2);r=_s(this,l,t,n,h,u,f,w,S,I),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(l))for(let x=0,M=p.length;x<M;x++){let g=p[x],d=l[g.materialIndex],w=Math.max(g.start,_.start),S=Math.min(c.count,Math.min(g.start+g.count,_.start+_.count));for(let I=w,O=S;I<O;I+=3){let U=I,L=I+1,nt=I+2;r=_s(this,d,t,n,h,u,f,U,L,nt),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let x=Math.max(0,_.start),M=Math.min(c.count,_.start+_.count);for(let g=x,d=M;g<d;g+=3){let w=g,S=g+1,I=g+2;r=_s(this,l,t,n,h,u,f,w,S,I),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Kc(i,t,e,n,r,a,l,o){let c;if(t.side===Ue?c=n.intersectTriangle(l,a,r,!0,o):c=n.intersectTriangle(r,a,l,t.side===Rn,o),c===null)return null;gs.copy(o),gs.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(gs);return h<e.near||h>e.far?null:{distance:h,point:gs.clone(),object:i}}function _s(i,t,e,n,r,a,l,o,c,h){i.getVertexPosition(o,ri),i.getVertexPosition(c,ai),i.getVertexPosition(h,oi);let u=Kc(i,t,e,n,ri,ai,oi,ms);if(u){r&&(ds.fromBufferAttribute(r,o),fs.fromBufferAttribute(r,c),ps.fromBufferAttribute(r,h),u.uv=di.getInterpolation(ms,ri,ai,oi,ds,fs,ps,new ne)),a&&(ds.fromBufferAttribute(a,o),fs.fromBufferAttribute(a,c),ps.fromBufferAttribute(a,h),u.uv1=di.getInterpolation(ms,ri,ai,oi,ds,fs,ps,new ne),u.uv2=u.uv1),l&&(Ao.fromBufferAttribute(l,o),Eo.fromBufferAttribute(l,c),wo.fromBufferAttribute(l,h),u.normal=di.getInterpolation(ms,ri,ai,oi,Ao,Eo,wo,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:h,normal:new q,materialIndex:0};di.getNormal(ri,ai,oi,f.normal),u.face=f}return u}var Xn=class i extends gn{constructor(t=1,e=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};let o=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let c=[],h=[],u=[],f=[],p=0,_=0;x("z","y","x",-1,-1,n,e,t,l,a,0),x("z","y","x",1,-1,n,e,-t,l,a,1),x("x","z","y",1,1,t,n,e,r,l,2),x("x","z","y",1,-1,t,n,-e,r,l,3),x("x","y","z",1,-1,t,e,n,r,a,4),x("x","y","z",-1,-1,t,e,-n,r,a,5),this.setIndex(c),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(f,2));function x(M,g,d,w,S,I,O,U,L,nt,m){let T=I/L,z=O/nt,s=I/2,mt=O/2,F=U/2,R=L+1,P=nt+1,tt=0,Q=0,rt=new q;for(let ht=0;ht<P;ht++){let it=ht*z-mt;for(let ot=0;ot<R;ot++){let K=ot*T-s;rt[M]=K*w,rt[g]=it*S,rt[d]=F,h.push(rt.x,rt.y,rt.z),rt[M]=0,rt[g]=0,rt[d]=U>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(ot/L),f.push(1-ht/nt),tt+=1}}for(let ht=0;ht<nt;ht++)for(let it=0;it<L;it++){let ot=p+it+R*ht,K=p+it+R*(ht+1),$=p+(it+1)+R*(ht+1),xt=p+(it+1)+R*ht;c.push(ot,K,xt),c.push(K,$,xt),Q+=6}o.addGroup(_,Q,m),_+=Q,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let r in n)t[r]=n[r]}return t}function Qc(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fl(i){return i.getRenderTarget()===null?i.outputColorSpace:le.workingColorSpace}var $c={clone:Si,merge:Oe},th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=th,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Qc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fs=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ie=class extends Fs{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,r,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zi*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let c=l.fullWidth,h=l.fullHeight;a+=l.offsetX*r/c,e-=l.offsetY*n/h,r*=l.width/c,n*=l.height/h}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},li=-90,ci=1,Hr=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ie(li,ci,t,e);r.layers=this.layers,this.add(r);let a=new Ie(li,ci,t,e);a.layers=this.layers,this.add(a);let l=new Ie(li,ci,t,e);l.layers=this.layers,this.add(l);let o=new Ie(li,ci,t,e);o.layers=this.layers,this.add(o);let c=new Ie(li,ci,t,e);c.layers=this.layers,this.add(c);let h=new Ie(li,ci,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,a,l,o,c]=e;for(let h of e)this.remove(h);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,l,o,c,h,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,a),t.setRenderTarget(n,1,r),t.render(e,l),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,h),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,_),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Bs=class extends ze{constructor(t,e,n,r,a,l,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:xi,super(t,e,n,r,a,l,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vr=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];e.encoding!==void 0&&(Hi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Gn?Se:Xe),this.texture=new Bs(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xn(5,5,5),a=new _n({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:wn});a.uniforms.tEquirect.value=e;let l=new ce(r,a),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=We),new Hr(1,10,this).update(t,l),e.minFilter=o,l.geometry.dispose(),l.material.dispose(),this}clear(t,e,n,r){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,n,r);t.setRenderTarget(a)}},br=new q,nh=new q,ih=new Kt,je=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=br.subVectors(n,e).cross(nh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(br),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ih.getNormalMatrix(t),r=this.coplanarPoint(br).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fn=new qi,xs=new q,Zi=class{constructor(t=new je,e=new je,n=new je,r=new je,a=new je,l=new je){this.planes=[t,e,n,r,a,l]}set(t,e,n,r,a,l){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(l),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn){let n=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],_=r[8],x=r[9],M=r[10],g=r[11],d=r[12],w=r[13],S=r[14],I=r[15];if(n[0].setComponents(c-a,p-h,g-_,I-d).normalize(),n[1].setComponents(c+a,p+h,g+_,I+d).normalize(),n[2].setComponents(c+l,p+u,g+x,I+w).normalize(),n[3].setComponents(c-l,p-u,g-x,I-w).normalize(),n[4].setComponents(c-o,p-f,g-M,I-S).normalize(),e===dn)n[5].setComponents(c+o,p+f,g+M,I+S).normalize();else if(e===Cs)n[5].setComponents(o,f,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){return Fn.center.set(0,0,0),Fn.radius=.7071067811865476,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(xs.x=r.normal.x>0?t.max.x:t.min.x,xs.y=r.normal.y>0?t.max.y:t.min.y,xs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(xs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pl(){let i=null,t=!1,e=null,n=null;function r(a,l){e(a,l),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function sh(i,t){let e=t.isWebGL2,n=new WeakMap;function r(h,u){let f=h.array,p=h.usage,_=f.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,f,p),h.onUploadCallback();let M;if(f instanceof Float32Array)M=i.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)M=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else M=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=i.SHORT;else if(f instanceof Uint32Array)M=i.UNSIGNED_INT;else if(f instanceof Int32Array)M=i.INT;else if(f instanceof Int8Array)M=i.BYTE;else if(f instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,u,f){let p=u.array,_=u._updateRange,x=u.updateRanges;if(i.bindBuffer(f,h),_.count===-1&&x.length===0&&i.bufferSubData(f,0,p),x.length!==0){for(let M=0,g=x.length;M<g;M++){let d=x[M];e?i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}_.count!==-1&&(e?i.bufferSubData(f,_.offset*p.BYTES_PER_ELEMENT,p,_.offset,_.count):i.bufferSubData(f,_.offset*p.BYTES_PER_ELEMENT,p.subarray(_.offset,_.offset+_.count)),_.count=-1),u.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let p=n.get(h);(!p||p.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);if(f===void 0)n.set(h,r(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(f.buffer,h,u),f.version=h.version}}return{get:l,remove:o,update:c}}var bi=class i extends gn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let a=t/2,l=e/2,o=Math.floor(n),c=Math.floor(r),h=o+1,u=c+1,f=t/o,p=e/c,_=[],x=[],M=[],g=[];for(let d=0;d<u;d++){let w=d*p-l;for(let S=0;S<h;S++){let I=S*f-a;x.push(I,-w,0),M.push(0,0,1),g.push(S/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<o;w++){let S=w+h*d,I=w+h*(d+1),O=w+1+h*(d+1),U=w+1+h*d;_.push(S,I,U),_.push(I,O,U)}this.setIndex(_),this.setAttribute("position",new fn(x,3)),this.setAttribute("normal",new fn(M,3)),this.setAttribute("uv",new fn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ah=`#ifdef USE_ALPHAHASH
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
#endif`,oh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ch=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uh=`#ifdef USE_AOMAP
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
#endif`,dh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fh=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,ph=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_h=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xh=`#ifdef USE_IRIDESCENCE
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
#endif`,vh=`#ifdef USE_BUMPMAP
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
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Th=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ch=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Rh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ph=`vec3 transformedNormal = objectNormal;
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
#endif`,Lh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ih=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oh=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Fh=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qh=`#ifdef USE_GRADIENTMAP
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
}`,Yh=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kh=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Qh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,$h=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iu=`PhysicalMaterial material;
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
#endif`,su=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,ru=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,au=`#if defined( RE_IndirectDiffuse )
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
#endif`,ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,uu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,du=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mu=`#if defined( USE_POINTS_UV )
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
#endif`,gu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_u=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,yu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Mu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Su=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tu=`#ifdef USE_NORMALMAP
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
#endif`,Cu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ru=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Du=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ou=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Hu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xu=`#ifdef USE_SKINNING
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
#endif`,qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yu=`#ifdef USE_SKINNING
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
#endif`,Zu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ju=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ju=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ku=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qu=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$u=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,id=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rd=`uniform sampler2D t2D;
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,od=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hd=`#include <common>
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
}`,ud=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,dd=`#define DISTANCE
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
}`,fd=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,md=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gd=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_d=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xd=`#include <common>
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
}`,vd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yd=`#define LAMBERT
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
}`,Md=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sd=`#define MATCAP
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
}`,bd=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ad=`#define NORMAL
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
}`,Ed=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wd=`#define PHONG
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
}`,Td=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cd=`#define STANDARD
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
}`,Rd=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pd=`#define TOON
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
}`,Ld=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Id=`uniform float size;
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
}`,Ud=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Nd=`uniform vec3 color;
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
}`,Od=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Fd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jt={alphahash_fragment:rh,alphahash_pars_fragment:ah,alphamap_fragment:oh,alphamap_pars_fragment:lh,alphatest_fragment:ch,alphatest_pars_fragment:hh,aomap_fragment:uh,aomap_pars_fragment:dh,batching_pars_vertex:fh,batching_vertex:ph,begin_vertex:mh,beginnormal_vertex:gh,bsdfs:_h,iridescence_fragment:xh,bumpmap_pars_fragment:vh,clipping_planes_fragment:yh,clipping_planes_pars_fragment:Mh,clipping_planes_pars_vertex:Sh,clipping_planes_vertex:bh,color_fragment:Ah,color_pars_fragment:Eh,color_pars_vertex:wh,color_vertex:Th,common:Ch,cube_uv_reflection_fragment:Rh,defaultnormal_vertex:Ph,displacementmap_pars_vertex:Lh,displacementmap_vertex:Ih,emissivemap_fragment:Uh,emissivemap_pars_fragment:Dh,colorspace_fragment:Nh,colorspace_pars_fragment:Oh,envmap_fragment:Fh,envmap_common_pars_fragment:Bh,envmap_pars_fragment:zh,envmap_pars_vertex:kh,envmap_physical_pars_fragment:Qh,envmap_vertex:Hh,fog_vertex:Vh,fog_pars_vertex:Gh,fog_fragment:Wh,fog_pars_fragment:Xh,gradientmap_pars_fragment:qh,lightmap_fragment:Yh,lightmap_pars_fragment:Zh,lights_lambert_fragment:Jh,lights_lambert_pars_fragment:jh,lights_pars_begin:Kh,lights_toon_fragment:$h,lights_toon_pars_fragment:tu,lights_phong_fragment:eu,lights_phong_pars_fragment:nu,lights_physical_fragment:iu,lights_physical_pars_fragment:su,lights_fragment_begin:ru,lights_fragment_maps:au,lights_fragment_end:ou,logdepthbuf_fragment:lu,logdepthbuf_pars_fragment:cu,logdepthbuf_pars_vertex:hu,logdepthbuf_vertex:uu,map_fragment:du,map_pars_fragment:fu,map_particle_fragment:pu,map_particle_pars_fragment:mu,metalnessmap_fragment:gu,metalnessmap_pars_fragment:_u,morphcolor_vertex:xu,morphnormal_vertex:vu,morphtarget_pars_vertex:yu,morphtarget_vertex:Mu,normal_fragment_begin:Su,normal_fragment_maps:bu,normal_pars_fragment:Au,normal_pars_vertex:Eu,normal_vertex:wu,normalmap_pars_fragment:Tu,clearcoat_normal_fragment_begin:Cu,clearcoat_normal_fragment_maps:Ru,clearcoat_pars_fragment:Pu,iridescence_pars_fragment:Lu,opaque_fragment:Iu,packing:Uu,premultiplied_alpha_fragment:Du,project_vertex:Nu,dithering_fragment:Ou,dithering_pars_fragment:Fu,roughnessmap_fragment:Bu,roughnessmap_pars_fragment:zu,shadowmap_pars_fragment:ku,shadowmap_pars_vertex:Hu,shadowmap_vertex:Vu,shadowmask_pars_fragment:Gu,skinbase_vertex:Wu,skinning_pars_vertex:Xu,skinning_vertex:qu,skinnormal_vertex:Yu,specularmap_fragment:Zu,specularmap_pars_fragment:Ju,tonemapping_fragment:ju,tonemapping_pars_fragment:Ku,transmission_fragment:Qu,transmission_pars_fragment:$u,uv_pars_fragment:td,uv_pars_vertex:ed,uv_vertex:nd,worldpos_vertex:id,background_vert:sd,background_frag:rd,backgroundCube_vert:ad,backgroundCube_frag:od,cube_vert:ld,cube_frag:cd,depth_vert:hd,depth_frag:ud,distanceRGBA_vert:dd,distanceRGBA_frag:fd,equirect_vert:pd,equirect_frag:md,linedashed_vert:gd,linedashed_frag:_d,meshbasic_vert:xd,meshbasic_frag:vd,meshlambert_vert:yd,meshlambert_frag:Md,meshmatcap_vert:Sd,meshmatcap_frag:bd,meshnormal_vert:Ad,meshnormal_frag:Ed,meshphong_vert:wd,meshphong_frag:Td,meshphysical_vert:Cd,meshphysical_frag:Rd,meshtoon_vert:Pd,meshtoon_frag:Ld,points_vert:Id,points_frag:Ud,shadow_vert:Dd,shadow_frag:Nd,sprite_vert:Od,sprite_frag:Fd},Mt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},nn={basic:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Oe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Oe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Oe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Oe([Mt.points,Mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Oe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Oe([Mt.common,Mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Oe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Oe([Mt.sprite,Mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Oe([Mt.common,Mt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Oe([Mt.lights,Mt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};nn.physical={uniforms:Oe([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var vs={r:0,b:0,g:0};function Bd(i,t,e,n,r,a,l){let o=new Qt(0),c=a===!0?0:1,h,u,f=null,p=0,_=null;function x(g,d){let w=!1,S=d.isScene===!0?d.background:null;S&&S.isTexture&&(S=(d.backgroundBlurriness>0?e:t).get(S)),S===null?M(o,c):S&&S.isColor&&(M(S,1),w=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,l):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===Ys)?(u===void 0&&(u=new ce(new Xn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Si(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,U,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=le.getTransfer(S.colorSpace)!==pe,(f!==S||p!==S.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,p=S.version,_=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new ce(new bi(2,2),new _n({name:"BackgroundMaterial",uniforms:Si(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=le.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,_=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function M(g,d){g.getRGB(vs,fl(i)),n.buffers.color.setClear(vs.r,vs.g,vs.b,d,l)}return{getClearColor:function(){return o},setClearColor:function(g,d=1){o.set(g),c=d,M(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,M(o,c)},render:x}}function zd(i,t,e,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:t.get("OES_vertex_array_object"),l=n.isWebGL2||a!==null,o={},c=g(null),h=c,u=!1;function f(F,R,P,tt,Q){let rt=!1;if(l){let ht=M(tt,P,R);h!==ht&&(h=ht,_(h.object)),rt=d(F,tt,P,Q),rt&&w(F,tt,P,Q)}else{let ht=R.wireframe===!0;(h.geometry!==tt.id||h.program!==P.id||h.wireframe!==ht)&&(h.geometry=tt.id,h.program=P.id,h.wireframe=ht,rt=!0)}Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(rt||u)&&(u=!1,nt(F,R,P,tt),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function p(){return n.isWebGL2?i.createVertexArray():a.createVertexArrayOES()}function _(F){return n.isWebGL2?i.bindVertexArray(F):a.bindVertexArrayOES(F)}function x(F){return n.isWebGL2?i.deleteVertexArray(F):a.deleteVertexArrayOES(F)}function M(F,R,P){let tt=P.wireframe===!0,Q=o[F.id];Q===void 0&&(Q={},o[F.id]=Q);let rt=Q[R.id];rt===void 0&&(rt={},Q[R.id]=rt);let ht=rt[tt];return ht===void 0&&(ht=g(p()),rt[tt]=ht),ht}function g(F){let R=[],P=[],tt=[];for(let Q=0;Q<r;Q++)R[Q]=0,P[Q]=0,tt[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:tt,object:F,attributes:{},index:null}}function d(F,R,P,tt){let Q=h.attributes,rt=R.attributes,ht=0,it=P.getAttributes();for(let ot in it)if(it[ot].location>=0){let $=Q[ot],xt=rt[ot];if(xt===void 0&&(ot==="instanceMatrix"&&F.instanceMatrix&&(xt=F.instanceMatrix),ot==="instanceColor"&&F.instanceColor&&(xt=F.instanceColor)),$===void 0||$.attribute!==xt||xt&&$.data!==xt.data)return!0;ht++}return h.attributesNum!==ht||h.index!==tt}function w(F,R,P,tt){let Q={},rt=R.attributes,ht=0,it=P.getAttributes();for(let ot in it)if(it[ot].location>=0){let $=rt[ot];$===void 0&&(ot==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),ot==="instanceColor"&&F.instanceColor&&($=F.instanceColor));let xt={};xt.attribute=$,$&&$.data&&(xt.data=$.data),Q[ot]=xt,ht++}h.attributes=Q,h.attributesNum=ht,h.index=tt}function S(){let F=h.newAttributes;for(let R=0,P=F.length;R<P;R++)F[R]=0}function I(F){O(F,0)}function O(F,R){let P=h.newAttributes,tt=h.enabledAttributes,Q=h.attributeDivisors;P[F]=1,tt[F]===0&&(i.enableVertexAttribArray(F),tt[F]=1),Q[F]!==R&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,R),Q[F]=R)}function U(){let F=h.newAttributes,R=h.enabledAttributes;for(let P=0,tt=R.length;P<tt;P++)R[P]!==F[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function L(F,R,P,tt,Q,rt,ht){ht===!0?i.vertexAttribIPointer(F,R,P,Q,rt):i.vertexAttribPointer(F,R,P,tt,Q,rt)}function nt(F,R,P,tt){if(n.isWebGL2===!1&&(F.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();let Q=tt.attributes,rt=P.getAttributes(),ht=R.defaultAttributeValues;for(let it in rt){let ot=rt[it];if(ot.location>=0){let K=Q[it];if(K===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let $=K.normalized,xt=K.itemSize,gt=e.get(K);if(gt===void 0)continue;let H=gt.buffer,bt=gt.type,Rt=gt.bytesPerElement,Ot=n.isWebGL2===!0&&(bt===i.INT||bt===i.UNSIGNED_INT||K.gpuType===el);if(K.isInterleavedBufferAttribute){let Yt=K.data,j=Yt.stride,ve=K.offset;if(Yt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<ot.locationSize;Lt++)O(ot.location+Lt,Yt.meshPerAttribute);F.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Yt.meshPerAttribute*Yt.count)}else for(let Lt=0;Lt<ot.locationSize;Lt++)I(ot.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Lt=0;Lt<ot.locationSize;Lt++)L(ot.location+Lt,xt/ot.locationSize,bt,$,j*Rt,(ve+xt/ot.locationSize*Lt)*Rt,Ot)}else{if(K.isInstancedBufferAttribute){for(let Yt=0;Yt<ot.locationSize;Yt++)O(ot.location+Yt,K.meshPerAttribute);F.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Yt=0;Yt<ot.locationSize;Yt++)I(ot.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Yt=0;Yt<ot.locationSize;Yt++)L(ot.location+Yt,xt/ot.locationSize,bt,$,xt*Rt,xt/ot.locationSize*Yt*Rt,Ot)}}else if(ht!==void 0){let $=ht[it];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(ot.location,$);break;case 3:i.vertexAttrib3fv(ot.location,$);break;case 4:i.vertexAttrib4fv(ot.location,$);break;default:i.vertexAttrib1fv(ot.location,$)}}}}U()}function m(){s();for(let F in o){let R=o[F];for(let P in R){let tt=R[P];for(let Q in tt)x(tt[Q].object),delete tt[Q];delete R[P]}delete o[F]}}function T(F){if(o[F.id]===void 0)return;let R=o[F.id];for(let P in R){let tt=R[P];for(let Q in tt)x(tt[Q].object),delete tt[Q];delete R[P]}delete o[F.id]}function z(F){for(let R in o){let P=o[R];if(P[F.id]===void 0)continue;let tt=P[F.id];for(let Q in tt)x(tt[Q].object),delete tt[Q];delete P[F.id]}}function s(){mt(),u=!0,h!==c&&(h=c,_(h.object))}function mt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:s,resetDefaultState:mt,dispose:m,releaseStatesOfGeometry:T,releaseStatesOfProgram:z,initAttributes:S,enableAttribute:I,disableUnusedAttributes:U}}function kd(i,t,e,n){let r=n.isWebGL2,a;function l(u){a=u}function o(u,f){i.drawArrays(a,u,f),e.update(f,a,1)}function c(u,f,p){if(p===0)return;let _,x;if(r)_=i,x="drawArraysInstanced";else if(_=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[x](a,u,f,p),e.update(f,a,p)}function h(u,f,p){if(p===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<p;x++)this.render(u[x],f[x]);else{_.multiDrawArraysWEBGL(a,u,0,f,0,p);let x=0;for(let M=0;M<p;M++)x+=f[M];e.update(x,a,1)}}this.setMode=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Hd(i,t,e){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=a(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=l||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,I=l||t.has("OES_texture_float"),O=S&&I,U=l?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:l,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:a,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:w,vertexTextures:S,floatFragmentTextures:I,floatVertexTextures:O,maxSamples:U}}function Vd(i){let t=this,e=null,n=0,r=!1,a=!1,l=new je,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let _=f.length!==0||p||n!==0||r;return r=p,n=f.length,_},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,_){let x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||a&&!g)a?u(null):h();else{let w=a?0:n,S=w*4,I=d.clippingState||null;c.value=I,I=u(x,p,S,_);for(let O=0;O!==S;++O)I[O]=e[O];d.clippingState=I,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,_,x){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=c.value,x!==!0||g===null){let d=_+M*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,I=_;S!==M;++S,I+=4)l.copy(f[S]).applyMatrix4(w,o),l.normal.toArray(g,I),g[I+3]=l.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function Gd(i){let t=new WeakMap;function e(l,o){return o===Ur?l.mapping=xi:o===Dr&&(l.mapping=vi),l}function n(l){if(l&&l.isTexture){let o=l.mapping;if(o===Ur||o===Dr)if(t.has(l)){let c=t.get(l).texture;return e(c,l.mapping)}else{let c=l.image;if(c&&c.height>0){let h=new Vr(c.height/2);return h.fromEquirectangularTexture(i,l),t.set(l,h),l.addEventListener("dispose",r),e(h.texture,l.mapping)}else return null}}return l}function r(l){let o=l.target;o.removeEventListener("dispose",r);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}var zs=class extends Fs{constructor(t=-1,e=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-t,l=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,l=a+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,l,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fi=4,To=[.125,.215,.35,.446,.526,.582],kn=20,Ar=new zs,Co=new Qt,Er=null,wr=0,Tr=0,Bn=(1+Math.sqrt(5))/2,hi=1/Bn,Ro=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,Bn,hi),new q(0,Bn,-hi),new q(hi,0,Bn),new q(-hi,0,Bn),new q(Bn,hi,0),new q(-Bn,hi,0)],Ai=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Er=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,r,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Io(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Er,wr,Tr),t.scissorTest=!1,ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Er=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Wi,format:$e,colorSpace:pn,depthBuffer:!1},r=Po(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Po(t,e,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wd(a)),this._blurMaterial=Xd(a,t,e)}return r}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Ar)}_sceneToCubeUV(t,e,n,r){let o=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Co),u.toneMapping=Tn,u.autoClear=!1;let _=new Ln({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),x=new ce(new Xn,_),M=!1,g=t.background;g?g.isColor&&(_.color.copy(g),t.background=null,M=!0):(_.color.copy(Co),M=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,c[d],0),o.lookAt(h[d],0,0)):w===1?(o.up.set(0,0,c[d]),o.lookAt(0,h[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,h[d]));let S=this._cubeSize;ys(r,w*S,d>2?S:0,S,S),u.setRenderTarget(r),M&&u.render(x,o),u.render(t,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===xi||t.mapping===vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Io()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lo());let a=r?this._cubemapMaterial:this._equirectMaterial,l=new ce(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let c=this._cubeSize;ys(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(l,Ar)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Ro[(r-1)%Ro.length];this._blur(t,r-1,r,a,l)}e.autoClear=n}_blur(t,e,n,r,a){let l=this._pingPongRenderTarget;this._halfBlur(t,l,e,n,r,"latitudinal",a),this._halfBlur(l,t,n,n,r,"longitudinal",a)}_halfBlur(t,e,n,r,a,l,o){let c=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ce(this._lodPlanes[r],h),p=h.uniforms,_=this._sizeLods[n]-1,x=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*kn-1),M=a/x,g=isFinite(a)?1+Math.floor(u*M):kn;g>kn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${kn}`);let d=[],w=0;for(let L=0;L<kn;++L){let nt=L/M,m=Math.exp(-nt*nt/2);d.push(m),L===0?w+=m:L<g&&(w+=2*m)}for(let L=0;L<d.length;L++)d[L]=d[L]/w;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=l==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=x,p.mipInt.value=S-n;let I=this._sizeLods[r],O=3*I*(r>S-fi?r-S+fi:0),U=4*(this._cubeSize-I);ys(e,O,U,3*I,2*I),c.setRenderTarget(e),c.render(f,Ar)}};function Wd(i){let t=[],e=[],n=[],r=i,a=i-fi+1+To.length;for(let l=0;l<a;l++){let o=Math.pow(2,r);e.push(o);let c=1/o;l>i-fi?c=To[l-i+fi-1]:l===0&&(c=0),n.push(c);let h=1/(o-2),u=-h,f=1+h,p=[u,u,f,u,f,f,u,u,f,f,u,f],_=6,x=6,M=3,g=2,d=1,w=new Float32Array(M*x*_),S=new Float32Array(g*x*_),I=new Float32Array(d*x*_);for(let U=0;U<_;U++){let L=U%3*2/3-1,nt=U>2?0:-1,m=[L,nt,0,L+2/3,nt,0,L+2/3,nt+1,0,L,nt,0,L+2/3,nt+1,0,L,nt+1,0];w.set(m,M*x*U),S.set(p,g*x*U);let T=[U,U,U,U,U,U];I.set(T,d*x*U)}let O=new gn;O.setAttribute("position",new we(w,M)),O.setAttribute("uv",new we(S,g)),O.setAttribute("faceIndex",new we(I,d)),t.push(O),r>fi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Po(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Xd(i,t,e){let n=new Float32Array(kn),r=new q(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xa(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Lo(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xa(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Io(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function xa(){return`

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
	`}function qd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===Ur||c===Dr,u=c===xi||c===vi;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Ai(i)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(h&&f&&f.height>0||u&&f&&r(f)){e===null&&(e=new Ai(i));let p=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",a),p.texture}else return null}}}return o}function r(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function a(o){let c=o.target;c.removeEventListener("dispose",a);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:l}}function Yd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let r=e(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Zd(i,t,e,n){let r={},a=new WeakMap;function l(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);for(let x in p.morphAttributes){let M=p.morphAttributes[x];for(let g=0,d=M.length;g<d;g++)t.remove(M[g])}p.removeEventListener("dispose",l),delete r[p.id];let _=a.get(p);_&&(t.remove(_),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",l),r[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let x in p)t.update(p[x],i.ARRAY_BUFFER);let _=f.morphAttributes;for(let x in _){let M=_[x];for(let g=0,d=M.length;g<d;g++)t.update(M[g],i.ARRAY_BUFFER)}}function h(f){let p=[],_=f.index,x=f.attributes.position,M=0;if(_!==null){let w=_.array;M=_.version;for(let S=0,I=w.length;S<I;S+=3){let O=w[S+0],U=w[S+1],L=w[S+2];p.push(O,U,U,L,L,O)}}else if(x!==void 0){let w=x.array;M=x.version;for(let S=0,I=w.length/3-1;S<I;S+=3){let O=S+0,U=S+1,L=S+2;p.push(O,U,U,L,L,O)}}else return;let g=new(ul(p)?Os:Ns)(p,1);g.version=M;let d=a.get(f);d&&t.remove(d),a.set(f,g)}function u(f){let p=a.get(f);if(p){let _=f.index;_!==null&&p.version<_.version&&h(f)}else h(f);return a.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Jd(i,t,e,n){let r=n.isWebGL2,a;function l(_){a=_}let o,c;function h(_){o=_.type,c=_.bytesPerElement}function u(_,x){i.drawElements(a,x,o,_*c),e.update(x,a,1)}function f(_,x,M){if(M===0)return;let g,d;if(r)g=i,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](a,x,o,_*c,M),e.update(x,a,M)}function p(_,x,M){if(M===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<M;d++)this.render(_[d]/c,x[d]);else{g.multiDrawElementsWEBGL(a,x,0,o,_,0,M);let d=0;for(let w=0;w<M;w++)d+=x[w];e.update(d,a,1)}}this.setMode=l,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function jd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,o){switch(e.calls++,l){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Kd(i,t){return i[0]-t[0]}function Qd(i,t){return Math.abs(t[1])-Math.abs(i[1])}function $d(i,t,e){let n={},r=new Float32Array(8),a=new WeakMap,l=new de,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,f){let p=h.morphTargetInfluences;if(t.isWebGL2===!0){let _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=_!==void 0?_.length:0,M=a.get(u);if(M===void 0||M.count!==x){let F=function(){s.dispose(),a.delete(u),u.removeEventListener("dispose",F)};M!==void 0&&M.texture.dispose();let w=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,I=u.morphAttributes.color!==void 0,O=u.morphAttributes.position||[],U=u.morphAttributes.normal||[],L=u.morphAttributes.color||[],nt=0;w===!0&&(nt=1),S===!0&&(nt=2),I===!0&&(nt=3);let m=u.attributes.position.count*nt,T=1;m>t.maxTextureSize&&(T=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let z=new Float32Array(m*T*4*x),s=new Us(z,m,T,x);s.type=An,s.needsUpdate=!0;let mt=nt*4;for(let R=0;R<x;R++){let P=O[R],tt=U[R],Q=L[R],rt=m*T*4*R;for(let ht=0;ht<P.count;ht++){let it=ht*mt;w===!0&&(l.fromBufferAttribute(P,ht),z[rt+it+0]=l.x,z[rt+it+1]=l.y,z[rt+it+2]=l.z,z[rt+it+3]=0),S===!0&&(l.fromBufferAttribute(tt,ht),z[rt+it+4]=l.x,z[rt+it+5]=l.y,z[rt+it+6]=l.z,z[rt+it+7]=0),I===!0&&(l.fromBufferAttribute(Q,ht),z[rt+it+8]=l.x,z[rt+it+9]=l.y,z[rt+it+10]=l.z,z[rt+it+11]=Q.itemSize===4?l.w:1)}}M={count:x,texture:s,size:new ne(m,T)},a.set(u,M),u.addEventListener("dispose",F)}let g=0;for(let w=0;w<p.length;w++)g+=p[w];let d=u.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",p),f.getUniforms().setValue(i,"morphTargetsTexture",M.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",M.size)}else{let _=p===void 0?0:p.length,x=n[u.id];if(x===void 0||x.length!==_){x=[];for(let S=0;S<_;S++)x[S]=[S,0];n[u.id]=x}for(let S=0;S<_;S++){let I=x[S];I[0]=S,I[1]=p[S]}x.sort(Qd);for(let S=0;S<8;S++)S<_&&x[S][1]?(o[S][0]=x[S][0],o[S][1]=x[S][1]):(o[S][0]=Number.MAX_SAFE_INTEGER,o[S][1]=0);o.sort(Kd);let M=u.morphAttributes.position,g=u.morphAttributes.normal,d=0;for(let S=0;S<8;S++){let I=o[S],O=I[0],U=I[1];O!==Number.MAX_SAFE_INTEGER&&U?(M&&u.getAttribute("morphTarget"+S)!==M[O]&&u.setAttribute("morphTarget"+S,M[O]),g&&u.getAttribute("morphNormal"+S)!==g[O]&&u.setAttribute("morphNormal"+S,g[O]),r[S]=U,d+=U):(M&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),g&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),r[S]=0)}let w=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",w),f.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:c}}function tf(i,t,e,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var ks=class extends ze{constructor(t,e,n,r,a,l,o,c,h,u){if(u=u!==void 0?u:Vn,u!==Vn&&u!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vn&&(n=bn),n===void 0&&u===yi&&(n=Hn),super(null,r,a,l,o,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=c!==void 0?c:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ml=new ze,gl=new ks(1,1);gl.compareFunction=hl;var _l=new Us,xl=new kr,vl=new Bs,Uo=[],Do=[],No=new Float32Array(16),Oo=new Float32Array(9),Fo=new Float32Array(4);function Pi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,a=Uo[r];if(a===void 0&&(a=new Float32Array(r),Uo[r]=a),t!==0){n.toArray(a,0);for(let l=1,o=0;l!==t;++l)o+=e,i[l].toArray(a,o)}return a}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Js(i,t){let e=Do[t];e===void 0&&(e=new Int32Array(t),Do[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ef(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function rf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function af(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(be(e,n))return;Fo.set(n),i.uniformMatrix2fv(this.addr,!1,Fo),Ae(e,n)}}function of(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(be(e,n))return;Oo.set(n),i.uniformMatrix3fv(this.addr,!1,Oo),Ae(e,n)}}function lf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(be(e,n))return;No.set(n),i.uniformMatrix4fv(this.addr,!1,No),Ae(e,n)}}function cf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function uf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function df(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function ff(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function mf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function gf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function _f(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a=this.type===i.SAMPLER_2D_SHADOW?gl:ml;e.setTexture2D(t||a,r)}function xf(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||xl,r)}function vf(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||vl,r)}function yf(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||_l,r)}function Mf(i){switch(i){case 5126:return ef;case 35664:return nf;case 35665:return sf;case 35666:return rf;case 35674:return af;case 35675:return of;case 35676:return lf;case 5124:case 35670:return cf;case 35667:case 35671:return hf;case 35668:case 35672:return uf;case 35669:case 35673:return df;case 5125:return ff;case 36294:return pf;case 36295:return mf;case 36296:return gf;case 35678:case 36198:case 36298:case 36306:case 35682:return _f;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return vf;case 36289:case 36303:case 36311:case 36292:return yf}}function Sf(i,t){i.uniform1fv(this.addr,t)}function bf(i,t){let e=Pi(t,this.size,2);i.uniform2fv(this.addr,e)}function Af(i,t){let e=Pi(t,this.size,3);i.uniform3fv(this.addr,e)}function Ef(i,t){let e=Pi(t,this.size,4);i.uniform4fv(this.addr,e)}function wf(i,t){let e=Pi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tf(i,t){let e=Pi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cf(i,t){let e=Pi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rf(i,t){i.uniform1iv(this.addr,t)}function Pf(i,t){i.uniform2iv(this.addr,t)}function Lf(i,t){i.uniform3iv(this.addr,t)}function If(i,t){i.uniform4iv(this.addr,t)}function Uf(i,t){i.uniform1uiv(this.addr,t)}function Df(i,t){i.uniform2uiv(this.addr,t)}function Nf(i,t){i.uniform3uiv(this.addr,t)}function Of(i,t){i.uniform4uiv(this.addr,t)}function Ff(i,t,e){let n=this.cache,r=t.length,a=Js(e,r);be(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let l=0;l!==r;++l)e.setTexture2D(t[l]||ml,a[l])}function Bf(i,t,e){let n=this.cache,r=t.length,a=Js(e,r);be(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||xl,a[l])}function zf(i,t,e){let n=this.cache,r=t.length,a=Js(e,r);be(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let l=0;l!==r;++l)e.setTextureCube(t[l]||vl,a[l])}function kf(i,t,e){let n=this.cache,r=t.length,a=Js(e,r);be(n,a)||(i.uniform1iv(this.addr,a),Ae(n,a));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||_l,a[l])}function Hf(i){switch(i){case 5126:return Sf;case 35664:return bf;case 35665:return Af;case 35666:return Ef;case 35674:return wf;case 35675:return Tf;case 35676:return Cf;case 5124:case 35670:return Rf;case 35667:case 35671:return Pf;case 35668:case 35672:return Lf;case 35669:case 35673:return If;case 5125:return Uf;case 36294:return Df;case 36295:return Nf;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Ff;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return kf}}var Gr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mf(e.type)}},Wr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hf(e.type)}},Xr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let o=r[a];o.setValue(t,e[o.id],n)}}},Cr=/(\w+)(\])?(\[|\.)?/g;function Bo(i,t){i.seq.push(t),i.map[t.id]=t}function Vf(i,t,e){let n=i.name,r=n.length;for(Cr.lastIndex=0;;){let a=Cr.exec(n),l=Cr.lastIndex,o=a[1],c=a[2]==="]",h=a[3];if(c&&(o=o|0),h===void 0||h==="["&&l+2===r){Bo(e,h===void 0?new Gr(o,i,t):new Wr(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Xr(o),Bo(e,f)),e=f}}}var _i=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Vf(a,l,this)}}setValue(t,e,n,r){let a=this.map[e];a!==void 0&&a.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let a=0,l=e.length;a!==l;++a){let o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,a=t.length;r!==a;++r){let l=t[r];l.id in e&&n.push(l)}return n}};function zo(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gf=37297,Wf=0;function Xf(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=r;l<a;l++){let o=l+1;n.push(`${o===t?">":" "} ${o}: ${e[l]}`)}return n.join(`
`)}function qf(i){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(i),n;switch(t===e?n="":t===Ts&&e===ws?n="LinearDisplayP3ToLinearSRGB":t===ws&&e===Ts&&(n="LinearSRGBToLinearDisplayP3"),i){case pn:case Zs:return[n,"LinearTransferOETF"];case Se:case ga:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ko(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xf(i.getShaderSource(t),l)}else return r}function Yf(i,t){let e=qf(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Zf(i,t){let e;switch(t){case $l:e="Linear";break;case tc:e="Reinhard";break;case ec:e="OptimizedCineon";break;case pa:e="ACESFilmic";break;case ic:e="AgX";break;case nc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Jf(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(pi).join(`
`)}function jf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(pi).join(`
`)}function Kf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(t,r),l=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[l]={type:a.type,location:i.getAttribLocation(t,l),locationSize:o}}return e}function pi(i){return i!==""}function Ho(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vo(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $f=/^[ \t]*#include +<([\w\d./]+)>/gm;function qr(i){return i.replace($f,ep)}var tp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ep(i,t){let e=jt[t];if(e===void 0){let n=tp.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qr(e)}var np=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Go(i){return i.replace(np,ip)}function ip(i,t,e,n){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Wo(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function rp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xi:case vi:t="ENVMAP_TYPE_CUBE";break;case Ys:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ap(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vi:t="ENVMAP_MODE_REFRACTION";break}return t}function op(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $o:t="ENVMAP_BLENDING_MULTIPLY";break;case Kl:t="ENVMAP_BLENDING_MIX";break;case Ql:t="ENVMAP_BLENDING_ADD";break}return t}function lp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cp(i,t,e,n){let r=i.getContext(),a=e.defines,l=e.vertexShader,o=e.fragmentShader,c=sp(e),h=rp(e),u=ap(e),f=op(e),p=lp(e),_=e.isWebGL2?"":Jf(e),x=jf(e),M=Kf(a),g=r.createProgram(),d,w,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(pi).join(`
`),d.length>0&&(d+=`
`),w=[_,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(pi).join(`
`),w.length>0&&(w+=`
`)):(d=[Wo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pi).join(`
`),w=[_,Wo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?Zf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Yf("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pi).join(`
`)),l=qr(l),l=Ho(l,e),l=Vo(l,e),o=qr(o),o=Ho(o,e),o=Vo(o,e),l=Go(l),o=Go(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let I=S+d+l,O=S+w+o,U=zo(r,r.VERTEX_SHADER,I),L=zo(r,r.FRAGMENT_SHADER,O);r.attachShader(g,U),r.attachShader(g,L),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function nt(s){if(i.debug.checkShaderErrors){let mt=r.getProgramInfoLog(g).trim(),F=r.getShaderInfoLog(U).trim(),R=r.getShaderInfoLog(L).trim(),P=!0,tt=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,U,L);else{let Q=ko(r,U,"vertex"),rt=ko(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+mt+`
`+Q+`
`+rt)}else mt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",mt):(F===""||R==="")&&(tt=!1);tt&&(s.diagnostics={runnable:P,programLog:mt,vertexShader:{log:F,prefix:d},fragmentShader:{log:R,prefix:w}})}r.deleteShader(U),r.deleteShader(L),m=new _i(r,g),T=Qf(r,g)}let m;this.getUniforms=function(){return m===void 0&&nt(this),m};let T;this.getAttributes=function(){return T===void 0&&nt(this),T};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(g,Gf)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wf++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=U,this.fragmentShader=L,this}var hp=0,Yr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(n),l=this._getShaderCacheForMaterial(t);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zr(t),e.set(t,n)),n}},Zr=class{constructor(t){this.id=hp++,this.code=t,this.usedTimes=0}};function up(i,t,e,n,r,a,l){let o=new Yi,c=new Yr,h=[],u=r.isWebGL2,f=r.logarithmicDepthBuffer,p=r.vertexTextures,_=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return m===0?"uv":`uv${m}`}function g(m,T,z,s,mt){let F=s.fog,R=mt.geometry,P=m.isMeshStandardMaterial?s.environment:null,tt=(m.isMeshStandardMaterial?e:t).get(m.envMap||P),Q=tt&&tt.mapping===Ys?tt.image.height:null,rt=x[m.type];m.precision!==null&&(_=r.getMaxPrecision(m.precision),_!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",_,"instead."));let ht=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,it=ht!==void 0?ht.length:0,ot=0;R.morphAttributes.position!==void 0&&(ot=1),R.morphAttributes.normal!==void 0&&(ot=2),R.morphAttributes.color!==void 0&&(ot=3);let K,$,xt,gt;if(rt){let Pt=nn[rt];K=Pt.vertexShader,$=Pt.fragmentShader}else K=m.vertexShader,$=m.fragmentShader,c.update(m),xt=c.getVertexShaderID(m),gt=c.getFragmentShaderID(m);let H=i.getRenderTarget(),bt=mt.isInstancedMesh===!0,Rt=mt.isBatchedMesh===!0,Ot=!!m.map,Yt=!!m.matcap,j=!!tt,ve=!!m.aoMap,Lt=!!m.lightMap,zt=!!m.bumpMap,Ct=!!m.normalMap,re=!!m.displacementMap,Wt=!!m.emissiveMap,A=!!m.metalnessMap,y=!!m.roughnessMap,Y=m.anisotropy>0,lt=m.clearcoat>0,ut=m.iridescence>0,ft=m.sheen>0,It=m.transmission>0,_t=Y&&!!m.anisotropyMap,Et=lt&&!!m.clearcoatMap,Bt=lt&&!!m.clearcoatNormalMap,Xt=lt&&!!m.clearcoatRoughnessMap,dt=ut&&!!m.iridescenceMap,ie=ut&&!!m.iridescenceThicknessMap,Z=ft&&!!m.sheenColorMap,st=ft&&!!m.sheenRoughnessMap,at=!!m.specularMap,ct=!!m.specularColorMap,At=!!m.specularIntensityMap,Ut=It&&!!m.transmissionMap,E=It&&!!m.thicknessMap,D=!!m.gradientMap,C=!!m.alphaMap,v=m.alphaTest>0,N=!!m.alphaHash,k=!!m.extensions,X=!!R.attributes.uv1,V=!!R.attributes.uv2,et=!!R.attributes.uv3,pt=Tn;return m.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(pt=i.toneMapping),{isWebGL2:u,shaderID:rt,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:$,defines:m.defines,customVertexShaderID:xt,customFragmentShaderID:gt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:_,batching:Rt,instancing:bt,instancingColor:bt&&mt.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pn,map:Ot,matcap:Yt,envMap:j,envMapMode:j&&tt.mapping,envMapCubeUVHeight:Q,aoMap:ve,lightMap:Lt,bumpMap:zt,normalMap:Ct,displacementMap:p&&re,emissiveMap:Wt,normalMapObjectSpace:Ct&&m.normalMapType===mc,normalMapTangentSpace:Ct&&m.normalMapType===cl,metalnessMap:A,roughnessMap:y,anisotropy:Y,anisotropyMap:_t,clearcoat:lt,clearcoatMap:Et,clearcoatNormalMap:Bt,clearcoatRoughnessMap:Xt,iridescence:ut,iridescenceMap:dt,iridescenceThicknessMap:ie,sheen:ft,sheenColorMap:Z,sheenRoughnessMap:st,specularMap:at,specularColorMap:ct,specularIntensityMap:At,transmission:It,transmissionMap:Ut,thicknessMap:E,gradientMap:D,opaque:m.transparent===!1&&m.blending===mi,alphaMap:C,alphaTest:v,alphaHash:N,combine:m.combine,mapUv:Ot&&M(m.map.channel),aoMapUv:ve&&M(m.aoMap.channel),lightMapUv:Lt&&M(m.lightMap.channel),bumpMapUv:zt&&M(m.bumpMap.channel),normalMapUv:Ct&&M(m.normalMap.channel),displacementMapUv:re&&M(m.displacementMap.channel),emissiveMapUv:Wt&&M(m.emissiveMap.channel),metalnessMapUv:A&&M(m.metalnessMap.channel),roughnessMapUv:y&&M(m.roughnessMap.channel),anisotropyMapUv:_t&&M(m.anisotropyMap.channel),clearcoatMapUv:Et&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Z&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:st&&M(m.sheenRoughnessMap.channel),specularMapUv:at&&M(m.specularMap.channel),specularColorMapUv:ct&&M(m.specularColorMap.channel),specularIntensityMapUv:At&&M(m.specularIntensityMap.channel),transmissionMapUv:Ut&&M(m.transmissionMap.channel),thicknessMapUv:E&&M(m.thicknessMap.channel),alphaMapUv:C&&M(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ct||Y),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUv1s:X,vertexUv2s:V,vertexUv3s:et,pointsUvs:mt.isPoints===!0&&!!R.attributes.uv&&(Ot||C),fog:!!F,useFog:m.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:mt.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ot,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ot&&m.map.isVideoTexture===!0&&le.getTransfer(m.map.colorSpace)===pe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ke,flipSided:m.side===Ue,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:k&&m.extensions.derivatives===!0,extensionFragDepth:k&&m.extensions.fragDepth===!0,extensionDrawBuffers:k&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:k&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:k&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}}function d(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let z in m.defines)T.push(z),T.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(w(T,m),S(T,m),T.push(i.outputColorSpace)),T.push(m.customProgramCacheKey),T.join()}function w(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapCubeUVHeight),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.morphAttributeCount),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbes),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function S(m,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),m.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),m.push(o.mask)}function I(m){let T=x[m.type],z;if(T){let s=nn[T];z=$c.clone(s.uniforms)}else z=m.uniforms;return z}function O(m,T){let z;for(let s=0,mt=h.length;s<mt;s++){let F=h[s];if(F.cacheKey===T){z=F,++z.usedTimes;break}}return z===void 0&&(z=new cp(i,T,m,a),h.push(z)),z}function U(m){if(--m.usedTimes===0){let T=h.indexOf(m);h[T]=h[h.length-1],h.pop(),m.destroy()}}function L(m){c.remove(m)}function nt(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:I,acquireProgram:O,releaseProgram:U,releaseShaderCache:L,programs:h,dispose:nt}}function dp(){let i=new WeakMap;function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function e(a){i.delete(a)}function n(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:r}}function fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qo(){let i=[],t=0,e=[],n=[],r=[];function a(){t=0,e.length=0,n.length=0,r.length=0}function l(f,p,_,x,M,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:_,groupOrder:x,renderOrder:f.renderOrder,z:M,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=_,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=M,d.group=g),t++,d}function o(f,p,_,x,M,g){let d=l(f,p,_,x,M,g);_.transmission>0?n.push(d):_.transparent===!0?r.push(d):e.push(d)}function c(f,p,_,x,M,g){let d=l(f,p,_,x,M,g);_.transmission>0?n.unshift(d):_.transparent===!0?r.unshift(d):e.unshift(d)}function h(f,p){e.length>1&&e.sort(f||fp),n.length>1&&n.sort(p||Xo),r.length>1&&r.sort(p||Xo)}function u(){for(let f=t,p=i.length;f<p;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:a,push:o,unshift:c,finish:u,sort:h}}function pp(){let i=new WeakMap;function t(n,r){let a=i.get(n),l;return a===void 0?(l=new qo,i.set(n,[l])):r>=a.length?(l=new qo,a.push(l)):l=a[r],l}function e(){i=new WeakMap}return{get:t,dispose:e}}function mp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Qt};break;case"SpotLight":e={position:new q,direction:new q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function gp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _p=0;function xp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vp(i,t){let e=new mp,n=gp(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new q);let a=new q,l=new xe,o=new xe;function c(u,f){let p=0,_=0,x=0;for(let s=0;s<9;s++)r.probe[s].set(0,0,0);let M=0,g=0,d=0,w=0,S=0,I=0,O=0,U=0,L=0,nt=0,m=0;u.sort(xp);let T=f===!0?Math.PI:1;for(let s=0,mt=u.length;s<mt;s++){let F=u[s],R=F.color,P=F.intensity,tt=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=R.r*P*T,_+=R.g*P*T,x+=R.b*P*T;else if(F.isLightProbe){for(let rt=0;rt<9;rt++)r.probe[rt].addScaledVector(F.sh.coefficients[rt],P);m++}else if(F.isDirectionalLight){let rt=e.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity*T),F.castShadow){let ht=F.shadow,it=n.get(F);it.shadowBias=ht.bias,it.shadowNormalBias=ht.normalBias,it.shadowRadius=ht.radius,it.shadowMapSize=ht.mapSize,r.directionalShadow[M]=it,r.directionalShadowMap[M]=Q,r.directionalShadowMatrix[M]=F.shadow.matrix,I++}r.directional[M]=rt,M++}else if(F.isSpotLight){let rt=e.get(F);rt.position.setFromMatrixPosition(F.matrixWorld),rt.color.copy(R).multiplyScalar(P*T),rt.distance=tt,rt.coneCos=Math.cos(F.angle),rt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),rt.decay=F.decay,r.spot[d]=rt;let ht=F.shadow;if(F.map&&(r.spotLightMap[L]=F.map,L++,ht.updateMatrices(F),F.castShadow&&nt++),r.spotLightMatrix[d]=ht.matrix,F.castShadow){let it=n.get(F);it.shadowBias=ht.bias,it.shadowNormalBias=ht.normalBias,it.shadowRadius=ht.radius,it.shadowMapSize=ht.mapSize,r.spotShadow[d]=it,r.spotShadowMap[d]=Q,U++}d++}else if(F.isRectAreaLight){let rt=e.get(F);rt.color.copy(R).multiplyScalar(P),rt.halfWidth.set(F.width*.5,0,0),rt.halfHeight.set(0,F.height*.5,0),r.rectArea[w]=rt,w++}else if(F.isPointLight){let rt=e.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity*T),rt.distance=F.distance,rt.decay=F.decay,F.castShadow){let ht=F.shadow,it=n.get(F);it.shadowBias=ht.bias,it.shadowNormalBias=ht.normalBias,it.shadowRadius=ht.radius,it.shadowMapSize=ht.mapSize,it.shadowCameraNear=ht.camera.near,it.shadowCameraFar=ht.camera.far,r.pointShadow[g]=it,r.pointShadowMap[g]=Q,r.pointShadowMatrix[g]=F.shadow.matrix,O++}r.point[g]=rt,g++}else if(F.isHemisphereLight){let rt=e.get(F);rt.skyColor.copy(F.color).multiplyScalar(P*T),rt.groundColor.copy(F.groundColor).multiplyScalar(P*T),r.hemi[S]=rt,S++}}w>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Mt.LTC_FLOAT_1,r.rectAreaLTC2=Mt.LTC_FLOAT_2):(r.rectAreaLTC1=Mt.LTC_HALF_1,r.rectAreaLTC2=Mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Mt.LTC_FLOAT_1,r.rectAreaLTC2=Mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Mt.LTC_HALF_1,r.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=p,r.ambient[1]=_,r.ambient[2]=x;let z=r.hash;(z.directionalLength!==M||z.pointLength!==g||z.spotLength!==d||z.rectAreaLength!==w||z.hemiLength!==S||z.numDirectionalShadows!==I||z.numPointShadows!==O||z.numSpotShadows!==U||z.numSpotMaps!==L||z.numLightProbes!==m)&&(r.directional.length=M,r.spot.length=d,r.rectArea.length=w,r.point.length=g,r.hemi.length=S,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=U+L-nt,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=nt,r.numLightProbes=m,z.directionalLength=M,z.pointLength=g,z.spotLength=d,z.rectAreaLength=w,z.hemiLength=S,z.numDirectionalShadows=I,z.numPointShadows=O,z.numSpotShadows=U,z.numSpotMaps=L,z.numLightProbes=m,r.version=_p++)}function h(u,f){let p=0,_=0,x=0,M=0,g=0,d=f.matrixWorldInverse;for(let w=0,S=u.length;w<S;w++){let I=u[w];if(I.isDirectionalLight){let O=r.directional[p];O.direction.setFromMatrixPosition(I.matrixWorld),a.setFromMatrixPosition(I.target.matrixWorld),O.direction.sub(a),O.direction.transformDirection(d),p++}else if(I.isSpotLight){let O=r.spot[x];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(d),O.direction.setFromMatrixPosition(I.matrixWorld),a.setFromMatrixPosition(I.target.matrixWorld),O.direction.sub(a),O.direction.transformDirection(d),x++}else if(I.isRectAreaLight){let O=r.rectArea[M];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(d),o.identity(),l.copy(I.matrixWorld),l.premultiply(d),o.extractRotation(l),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),M++}else if(I.isPointLight){let O=r.point[_];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(d),_++}else if(I.isHemisphereLight){let O=r.hemi[g];O.direction.setFromMatrixPosition(I.matrixWorld),O.direction.transformDirection(d),g++}}}return{setup:c,setupView:h,state:r}}function Yo(i,t){let e=new vp(i,t),n=[],r=[];function a(){n.length=0,r.length=0}function l(f){n.push(f)}function o(f){r.push(f)}function c(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:a,state:{lightsArray:n,shadowsArray:r,lights:e},setupLights:c,setupLightsView:h,pushLight:l,pushShadow:o}}function yp(i,t){let e=new WeakMap;function n(a,l=0){let o=e.get(a),c;return o===void 0?(c=new Yo(i,t),e.set(a,[c])):l>=o.length?(c=new Yo(i,t),o.push(c)):c=o[l],c}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jr=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jr=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sp=`uniform sampler2D shadow_pass;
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
}`;function bp(i,t,e){let n=new Zi,r=new ne,a=new ne,l=new de,o=new Jr({depthPacking:pc}),c=new jr,h={},u=e.maxTextureSize,f={[Rn]:Ue,[Ue]:Rn,[Ke]:Ke},p=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Mp,fragmentShader:Sp}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let x=new gn;x.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ce(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let d=this.type;this.render=function(U,L,nt){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;let m=i.getRenderTarget(),T=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),s=i.state;s.setBlending(wn),s.buffers.color.setClear(1,1,1,1),s.buffers.depth.setTest(!0),s.setScissorTest(!1);let mt=d!==un&&this.type===un,F=d===un&&this.type!==un;for(let R=0,P=U.length;R<P;R++){let tt=U[R],Q=tt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let rt=Q.getFrameExtents();if(r.multiply(rt),a.copy(Q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/rt.x),r.x=a.x*rt.x,Q.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/rt.y),r.y=a.y*rt.y,Q.mapSize.y=a.y)),Q.map===null||mt===!0||F===!0){let it=this.type!==un?{minFilter:Fe,magFilter:Fe}:{};Q.map!==null&&Q.map.dispose(),Q.map=new mn(r.x,r.y,it),Q.map.texture.name=tt.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let ht=Q.getViewportCount();for(let it=0;it<ht;it++){let ot=Q.getViewport(it);l.set(a.x*ot.x,a.y*ot.y,a.x*ot.z,a.y*ot.w),s.viewport(l),Q.updateMatrices(tt,it),n=Q.getFrustum(),I(L,nt,Q.camera,tt,this.type)}Q.isPointLightShadow!==!0&&this.type===un&&w(Q,nt),Q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(m,T,z)};function w(U,L){let nt=t.update(M);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,_.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new mn(r.x,r.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(L,null,nt,p,M,null),_.uniforms.shadow_pass.value=U.mapPass.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(L,null,nt,_,M,null)}function S(U,L,nt,m){let T=null,z=nt.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(z!==void 0)T=z;else if(T=nt.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let s=T.uuid,mt=L.uuid,F=h[s];F===void 0&&(F={},h[s]=F);let R=F[mt];R===void 0&&(R=T.clone(),F[mt]=R,L.addEventListener("dispose",O)),T=R}if(T.visible=L.visible,T.wireframe=L.wireframe,m===un?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:f[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,nt.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let s=i.properties.get(T);s.light=nt}return T}function I(U,L,nt,m,T){if(U.visible===!1)return;if(U.layers.test(L.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&T===un)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,U.matrixWorld);let mt=t.update(U),F=U.material;if(Array.isArray(F)){let R=mt.groups;for(let P=0,tt=R.length;P<tt;P++){let Q=R[P],rt=F[Q.materialIndex];if(rt&&rt.visible){let ht=S(U,rt,m,T);U.onBeforeShadow(i,U,L,nt,mt,ht,Q),i.renderBufferDirect(nt,null,mt,ht,U,Q),U.onAfterShadow(i,U,L,nt,mt,ht,Q)}}}else if(F.visible){let R=S(U,F,m,T);U.onBeforeShadow(i,U,L,nt,mt,R,null),i.renderBufferDirect(nt,null,mt,R,U,null),U.onAfterShadow(i,U,L,nt,mt,R,null)}}let s=U.children;for(let mt=0,F=s.length;mt<F;mt++)I(s[mt],L,nt,m,T)}function O(U){U.target.removeEventListener("dispose",O);for(let nt in h){let m=h[nt],T=U.target.uuid;T in m&&(m[T].dispose(),delete m[T])}}}function Ap(i,t,e){let n=e.isWebGL2;function r(){let v=!1,N=new de,k=null,X=new de(0,0,0,0);return{setMask:function(V){k!==V&&!v&&(i.colorMask(V,V,V,V),k=V)},setLocked:function(V){v=V},setClear:function(V,et,pt,vt,Pt){Pt===!0&&(V*=vt,et*=vt,pt*=vt),N.set(V,et,pt,vt),X.equals(N)===!1&&(i.clearColor(V,et,pt,vt),X.copy(N))},reset:function(){v=!1,k=null,X.set(-1,0,0,0)}}}function a(){let v=!1,N=null,k=null,X=null;return{setTest:function(V){V?Rt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(V){N!==V&&!v&&(i.depthMask(V),N=V)},setFunc:function(V){if(k!==V){switch(V){case Wl:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=V}},setLocked:function(V){v=V},setClear:function(V){X!==V&&(i.clearDepth(V),X=V)},reset:function(){v=!1,N=null,k=null,X=null}}}function l(){let v=!1,N=null,k=null,X=null,V=null,et=null,pt=null,vt=null,Pt=null;return{setTest:function(Tt){v||(Tt?Rt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Tt){N!==Tt&&!v&&(i.stencilMask(Tt),N=Tt)},setFunc:function(Tt,qt,te){(k!==Tt||X!==qt||V!==te)&&(i.stencilFunc(Tt,qt,te),k=Tt,X=qt,V=te)},setOp:function(Tt,qt,te){(et!==Tt||pt!==qt||vt!==te)&&(i.stencilOp(Tt,qt,te),et=Tt,pt=qt,vt=te)},setLocked:function(Tt){v=Tt},setClear:function(Tt){Pt!==Tt&&(i.clearStencil(Tt),Pt=Tt)},reset:function(){v=!1,N=null,k=null,X=null,V=null,et=null,pt=null,vt=null,Pt=null}}}let o=new r,c=new a,h=new l,u=new WeakMap,f=new WeakMap,p={},_={},x=new WeakMap,M=[],g=null,d=!1,w=null,S=null,I=null,O=null,U=null,L=null,nt=null,m=new Qt(0,0,0),T=0,z=!1,s=null,mt=null,F=null,R=null,P=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,rt=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(ht)[1]),Q=rt>=1):ht.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),Q=rt>=2);let it=null,ot={},K=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),xt=new de().fromArray(K),gt=new de().fromArray($);function H(v,N,k,X){let V=new Uint8Array(4),et=i.createTexture();i.bindTexture(v,et),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<k;pt++)n&&(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)?i.texImage3D(N,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,V):i.texImage2D(N+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,V);return et}let bt={};bt[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(bt[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Rt(i.DEPTH_TEST),c.setFunc(Ss),Wt(!1),A(Ea),Rt(i.CULL_FACE),Ct(wn);function Rt(v){p[v]!==!0&&(i.enable(v),p[v]=!0)}function Ot(v){p[v]!==!1&&(i.disable(v),p[v]=!1)}function Yt(v,N){return _[v]!==N?(i.bindFramebuffer(v,N),_[v]=N,n&&(v===i.DRAW_FRAMEBUFFER&&(_[i.FRAMEBUFFER]=N),v===i.FRAMEBUFFER&&(_[i.DRAW_FRAMEBUFFER]=N)),!0):!1}function j(v,N){let k=M,X=!1;if(v)if(k=x.get(N),k===void 0&&(k=[],x.set(N,k)),v.isWebGLMultipleRenderTargets){let V=v.texture;if(k.length!==V.length||k[0]!==i.COLOR_ATTACHMENT0){for(let et=0,pt=V.length;et<pt;et++)k[et]=i.COLOR_ATTACHMENT0+et;k.length=V.length,X=!0}}else k[0]!==i.COLOR_ATTACHMENT0&&(k[0]=i.COLOR_ATTACHMENT0,X=!0);else k[0]!==i.BACK&&(k[0]=i.BACK,X=!0);X&&(e.isWebGL2?i.drawBuffers(k):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(k))}function ve(v){return g!==v?(i.useProgram(v),g=v,!0):!1}let Lt={[zn]:i.FUNC_ADD,[Rl]:i.FUNC_SUBTRACT,[Pl]:i.FUNC_REVERSE_SUBTRACT};if(n)Lt[Ra]=i.MIN,Lt[Pa]=i.MAX;else{let v=t.get("EXT_blend_minmax");v!==null&&(Lt[Ra]=v.MIN_EXT,Lt[Pa]=v.MAX_EXT)}let zt={[Ll]:i.ZERO,[Il]:i.ONE,[Ul]:i.SRC_COLOR,[Lr]:i.SRC_ALPHA,[zl]:i.SRC_ALPHA_SATURATE,[Fl]:i.DST_COLOR,[Nl]:i.DST_ALPHA,[Dl]:i.ONE_MINUS_SRC_COLOR,[Ir]:i.ONE_MINUS_SRC_ALPHA,[Bl]:i.ONE_MINUS_DST_COLOR,[Ol]:i.ONE_MINUS_DST_ALPHA,[kl]:i.CONSTANT_COLOR,[Hl]:i.ONE_MINUS_CONSTANT_COLOR,[Vl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(v,N,k,X,V,et,pt,vt,Pt,Tt){if(v===wn){d===!0&&(Ot(i.BLEND),d=!1);return}if(d===!1&&(Rt(i.BLEND),d=!0),v!==Cl){if(v!==w||Tt!==z){if((S!==zn||U!==zn)&&(i.blendEquation(i.FUNC_ADD),S=zn,U=zn),Tt)switch(v){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}I=null,O=null,L=null,nt=null,m.set(0,0,0),T=0,w=v,z=Tt}return}V=V||N,et=et||k,pt=pt||X,(N!==S||V!==U)&&(i.blendEquationSeparate(Lt[N],Lt[V]),S=N,U=V),(k!==I||X!==O||et!==L||pt!==nt)&&(i.blendFuncSeparate(zt[k],zt[X],zt[et],zt[pt]),I=k,O=X,L=et,nt=pt),(vt.equals(m)===!1||Pt!==T)&&(i.blendColor(vt.r,vt.g,vt.b,Pt),m.copy(vt),T=Pt),w=v,z=!1}function re(v,N){v.side===Ke?Ot(i.CULL_FACE):Rt(i.CULL_FACE);let k=v.side===Ue;N&&(k=!k),Wt(k),v.blending===mi&&v.transparent===!1?Ct(wn):Ct(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),c.setFunc(v.depthFunc),c.setTest(v.depthTest),c.setMask(v.depthWrite),o.setMask(v.colorWrite);let X=v.stencilWrite;h.setTest(X),X&&(h.setMask(v.stencilWriteMask),h.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),h.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Y(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(v){s!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),s=v)}function A(v){v!==wl?(Rt(i.CULL_FACE),v!==mt&&(v===Ea?i.cullFace(i.BACK):v===Tl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),mt=v}function y(v){v!==F&&(Q&&i.lineWidth(v),F=v)}function Y(v,N,k){v?(Rt(i.POLYGON_OFFSET_FILL),(R!==N||P!==k)&&(i.polygonOffset(N,k),R=N,P=k)):Ot(i.POLYGON_OFFSET_FILL)}function lt(v){v?Rt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ut(v){v===void 0&&(v=i.TEXTURE0+tt-1),it!==v&&(i.activeTexture(v),it=v)}function ft(v,N,k){k===void 0&&(it===null?k=i.TEXTURE0+tt-1:k=it);let X=ot[k];X===void 0&&(X={type:void 0,texture:void 0},ot[k]=X),(X.type!==v||X.texture!==N)&&(it!==k&&(i.activeTexture(k),it=k),i.bindTexture(v,N||bt[v]),X.type=v,X.texture=N)}function It(){let v=ot[it];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function _t(){try{i.compressedTexImage2D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Bt(){try{i.texSubImage2D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Xt(){try{i.texSubImage3D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Z(){try{i.texStorage2D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function at(){try{i.texImage2D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function At(v){xt.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),xt.copy(v))}function Ut(v){gt.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),gt.copy(v))}function E(v,N){let k=f.get(N);k===void 0&&(k=new WeakMap,f.set(N,k));let X=k.get(v);X===void 0&&(X=i.getUniformBlockIndex(N,v.name),k.set(v,X))}function D(v,N){let X=f.get(N).get(v);u.get(N)!==X&&(i.uniformBlockBinding(N,X,v.__bindingPointIndex),u.set(N,X))}function C(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},it=null,ot={},_={},x=new WeakMap,M=[],g=null,d=!1,w=null,S=null,I=null,O=null,U=null,L=null,nt=null,m=new Qt(0,0,0),T=0,z=!1,s=null,mt=null,F=null,R=null,P=null,xt.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:Rt,disable:Ot,bindFramebuffer:Yt,drawBuffers:j,useProgram:ve,setBlending:Ct,setMaterial:re,setFlipSided:Wt,setCullFace:A,setLineWidth:y,setPolygonOffset:Y,setScissorTest:lt,activeTexture:ut,bindTexture:ft,unbindTexture:It,compressedTexImage2D:_t,compressedTexImage3D:Et,texImage2D:at,texImage3D:ct,updateUBOMapping:E,uniformBlockBinding:D,texStorage2D:Z,texStorage3D:st,texSubImage2D:Bt,texSubImage3D:Xt,compressedTexSubImage2D:dt,compressedTexSubImage3D:ie,scissor:At,viewport:Ut,reset:C}}function Ep(i,t,e,n,r,a,l){let o=r.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,y){return _?new OffscreenCanvas(A,y):Ps("canvas")}function M(A,y,Y,lt){let ut=1;if((A.width>lt||A.height>lt)&&(ut=lt/Math.max(A.width,A.height)),ut<1||y===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ft=y?Rs:Math.floor,It=ft(ut*A.width),_t=ft(ut*A.height);f===void 0&&(f=x(It,_t));let Et=Y?x(It,_t):f;return Et.width=It,Et.height=_t,Et.getContext("2d").drawImage(A,0,0,It,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+It+"x"+_t+")."),Et}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return Br(A.width)&&Br(A.height)}function d(A){return o?!1:A.wrapS!==Qe||A.wrapT!==Qe||A.minFilter!==Fe&&A.minFilter!==We}function w(A,y){return A.generateMipmaps&&y&&A.minFilter!==Fe&&A.minFilter!==We}function S(A){i.generateMipmap(A)}function I(A,y,Y,lt,ut=!1){if(o===!1)return y;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft=y;if(y===i.RED&&(Y===i.FLOAT&&(ft=i.R32F),Y===i.HALF_FLOAT&&(ft=i.R16F),Y===i.UNSIGNED_BYTE&&(ft=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ft=i.R8UI),Y===i.UNSIGNED_SHORT&&(ft=i.R16UI),Y===i.UNSIGNED_INT&&(ft=i.R32UI),Y===i.BYTE&&(ft=i.R8I),Y===i.SHORT&&(ft=i.R16I),Y===i.INT&&(ft=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(ft=i.RG32F),Y===i.HALF_FLOAT&&(ft=i.RG16F),Y===i.UNSIGNED_BYTE&&(ft=i.RG8)),y===i.RGBA){let It=ut?Es:le.getTransfer(lt);Y===i.FLOAT&&(ft=i.RGBA32F),Y===i.HALF_FLOAT&&(ft=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ft=It===pe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function O(A,y,Y){return w(A,Y)===!0||A.isFramebufferTexture&&A.minFilter!==Fe&&A.minFilter!==We?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function U(A){return A===Fe||A===La||A===tr?i.NEAREST:i.LINEAR}function L(A){let y=A.target;y.removeEventListener("dispose",L),m(y),y.isVideoTexture&&u.delete(y)}function nt(A){let y=A.target;y.removeEventListener("dispose",nt),z(y)}function m(A){let y=n.get(A);if(y.__webglInit===void 0)return;let Y=A.source,lt=p.get(Y);if(lt){let ut=lt[y.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&T(A),Object.keys(lt).length===0&&p.delete(Y)}n.remove(A)}function T(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let Y=A.source,lt=p.get(Y);delete lt[y.__cacheKey],l.memory.textures--}function z(A){let y=A.texture,Y=n.get(A),lt=n.get(y);if(lt.__webglTexture!==void 0&&(i.deleteTexture(lt.__webglTexture),l.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(Y.__webglFramebuffer[ut]))for(let ft=0;ft<Y.__webglFramebuffer[ut].length;ft++)i.deleteFramebuffer(Y.__webglFramebuffer[ut][ft]);else i.deleteFramebuffer(Y.__webglFramebuffer[ut]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[ut])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ut=0;ut<Y.__webglFramebuffer.length;ut++)i.deleteFramebuffer(Y.__webglFramebuffer[ut]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ut=0;ut<Y.__webglColorRenderbuffer.length;ut++)Y.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[ut]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ut=0,ft=y.length;ut<ft;ut++){let It=n.get(y[ut]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),l.memory.textures--),n.remove(y[ut])}n.remove(y),n.remove(A)}let s=0;function mt(){s=0}function F(){let A=s;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),s+=1,A}function R(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function P(A,y){let Y=n.get(A);if(A.isVideoTexture&&re(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let lt=A.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Y,A,y);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function tt(A,y){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){xt(Y,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function Q(A,y){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){xt(Y,A,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function rt(A,y){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){gt(Y,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let ht={[Nr]:i.REPEAT,[Qe]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},it={[Fe]:i.NEAREST,[La]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ot={[gc]:i.NEVER,[Sc]:i.ALWAYS,[_c]:i.LESS,[hl]:i.LEQUAL,[xc]:i.EQUAL,[Mc]:i.GEQUAL,[vc]:i.GREATER,[yc]:i.NOTEQUAL};function K(A,y,Y){if(Y?(i.texParameteri(A,i.TEXTURE_WRAP_S,ht[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ht[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ht[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[y.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==Qe||y.wrapT!==Qe)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,U(y.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,U(y.minFilter)),y.minFilter!==Fe&&y.minFilter!==We&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===Fe||y.minFilter!==tr&&y.minFilter!==Gi||y.type===An&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===Wi&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(A,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function $(A,y){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",L));let lt=y.source,ut=p.get(lt);ut===void 0&&(ut={},p.set(lt,ut));let ft=R(y);if(ft!==A.__cacheKey){ut[ft]===void 0&&(ut[ft]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,Y=!0),ut[ft].usedTimes++;let It=ut[A.__cacheKey];It!==void 0&&(ut[A.__cacheKey].usedTimes--,It.usedTimes===0&&T(y)),A.__cacheKey=ft,A.__webglTexture=ut[ft].texture}return Y}function xt(A,y,Y){let lt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(lt=i.TEXTURE_3D);let ut=$(A,y),ft=y.source;e.bindTexture(lt,A.__webglTexture,i.TEXTURE0+Y);let It=n.get(ft);if(ft.version!==It.__version||ut===!0){e.activeTexture(i.TEXTURE0+Y);let _t=le.getPrimaries(le.workingColorSpace),Et=y.colorSpace===Xe?null:le.getPrimaries(y.colorSpace),Bt=y.colorSpace===Xe||_t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Xt=d(y)&&g(y.image)===!1,dt=M(y.image,Xt,!1,r.maxTextureSize);dt=Wt(y,dt);let ie=g(dt)||o,Z=a.convert(y.format,y.colorSpace),st=a.convert(y.type),at=I(y.internalFormat,Z,st,y.colorSpace,y.isVideoTexture);K(lt,y,ie);let ct,At=y.mipmaps,Ut=o&&y.isVideoTexture!==!0&&at!==ol,E=It.__version===void 0||ut===!0,D=O(y,dt,ie);if(y.isDepthTexture)at=i.DEPTH_COMPONENT,o?y.type===An?at=i.DEPTH_COMPONENT32F:y.type===bn?at=i.DEPTH_COMPONENT24:y.type===Hn?at=i.DEPTH24_STENCIL8:at=i.DEPTH_COMPONENT16:y.type===An&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Vn&&at===i.DEPTH_COMPONENT&&y.type!==ma&&y.type!==bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=bn,st=a.convert(y.type)),y.format===yi&&at===i.DEPTH_COMPONENT&&(at=i.DEPTH_STENCIL,y.type!==Hn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Hn,st=a.convert(y.type))),E&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,at,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,at,dt.width,dt.height,0,Z,st,null));else if(y.isDataTexture)if(At.length>0&&ie){Ut&&E&&e.texStorage2D(i.TEXTURE_2D,D,at,At[0].width,At[0].height);for(let C=0,v=At.length;C<v;C++)ct=At[C],Ut?e.texSubImage2D(i.TEXTURE_2D,C,0,0,ct.width,ct.height,Z,st,ct.data):e.texImage2D(i.TEXTURE_2D,C,at,ct.width,ct.height,0,Z,st,ct.data);y.generateMipmaps=!1}else Ut?(E&&e.texStorage2D(i.TEXTURE_2D,D,at,dt.width,dt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Z,st,dt.data)):e.texImage2D(i.TEXTURE_2D,0,at,dt.width,dt.height,0,Z,st,dt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ut&&E&&e.texStorage3D(i.TEXTURE_2D_ARRAY,D,at,At[0].width,At[0].height,dt.depth);for(let C=0,v=At.length;C<v;C++)ct=At[C],y.format!==$e?Z!==null?Ut?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ct.width,ct.height,dt.depth,Z,ct.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,C,at,ct.width,ct.height,dt.depth,0,ct.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?e.texSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ct.width,ct.height,dt.depth,Z,st,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,C,at,ct.width,ct.height,dt.depth,0,Z,st,ct.data)}else{Ut&&E&&e.texStorage2D(i.TEXTURE_2D,D,at,At[0].width,At[0].height);for(let C=0,v=At.length;C<v;C++)ct=At[C],y.format!==$e?Z!==null?Ut?e.compressedTexSubImage2D(i.TEXTURE_2D,C,0,0,ct.width,ct.height,Z,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,C,at,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?e.texSubImage2D(i.TEXTURE_2D,C,0,0,ct.width,ct.height,Z,st,ct.data):e.texImage2D(i.TEXTURE_2D,C,at,ct.width,ct.height,0,Z,st,ct.data)}else if(y.isDataArrayTexture)Ut?(E&&e.texStorage3D(i.TEXTURE_2D_ARRAY,D,at,dt.width,dt.height,dt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Z,st,dt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,dt.width,dt.height,dt.depth,0,Z,st,dt.data);else if(y.isData3DTexture)Ut?(E&&e.texStorage3D(i.TEXTURE_3D,D,at,dt.width,dt.height,dt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Z,st,dt.data)):e.texImage3D(i.TEXTURE_3D,0,at,dt.width,dt.height,dt.depth,0,Z,st,dt.data);else if(y.isFramebufferTexture){if(E)if(Ut)e.texStorage2D(i.TEXTURE_2D,D,at,dt.width,dt.height);else{let C=dt.width,v=dt.height;for(let N=0;N<D;N++)e.texImage2D(i.TEXTURE_2D,N,at,C,v,0,Z,st,null),C>>=1,v>>=1}}else if(At.length>0&&ie){Ut&&E&&e.texStorage2D(i.TEXTURE_2D,D,at,At[0].width,At[0].height);for(let C=0,v=At.length;C<v;C++)ct=At[C],Ut?e.texSubImage2D(i.TEXTURE_2D,C,0,0,Z,st,ct):e.texImage2D(i.TEXTURE_2D,C,at,Z,st,ct);y.generateMipmaps=!1}else Ut?(E&&e.texStorage2D(i.TEXTURE_2D,D,at,dt.width,dt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Z,st,dt)):e.texImage2D(i.TEXTURE_2D,0,at,Z,st,dt);w(y,ie)&&S(lt),It.__version=ft.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function gt(A,y,Y){if(y.image.length!==6)return;let lt=$(A,y),ut=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);let ft=n.get(ut);if(ut.version!==ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);let It=le.getPrimaries(le.workingColorSpace),_t=y.colorSpace===Xe?null:le.getPrimaries(y.colorSpace),Et=y.colorSpace===Xe||It===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Bt=y.isCompressedTexture||y.image[0].isCompressedTexture,Xt=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let C=0;C<6;C++)!Bt&&!Xt?dt[C]=M(y.image[C],!1,!0,r.maxCubemapSize):dt[C]=Xt?y.image[C].image:y.image[C],dt[C]=Wt(y,dt[C]);let ie=dt[0],Z=g(ie)||o,st=a.convert(y.format,y.colorSpace),at=a.convert(y.type),ct=I(y.internalFormat,st,at,y.colorSpace),At=o&&y.isVideoTexture!==!0,Ut=ft.__version===void 0||lt===!0,E=O(y,ie,Z);K(i.TEXTURE_CUBE_MAP,y,Z);let D;if(Bt){At&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,E,ct,ie.width,ie.height);for(let C=0;C<6;C++){D=dt[C].mipmaps;for(let v=0;v<D.length;v++){let N=D[v];y.format!==$e?st!==null?At?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v,0,0,N.width,N.height,st,N.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v,ct,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v,0,0,N.width,N.height,st,at,N.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v,ct,N.width,N.height,0,st,at,N.data)}}}else{D=y.mipmaps,At&&Ut&&(D.length>0&&E++,e.texStorage2D(i.TEXTURE_CUBE_MAP,E,ct,dt[0].width,dt[0].height));for(let C=0;C<6;C++)if(Xt){At?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,dt[C].width,dt[C].height,st,at,dt[C].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ct,dt[C].width,dt[C].height,0,st,at,dt[C].data);for(let v=0;v<D.length;v++){let k=D[v].image[C].image;At?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v+1,0,0,k.width,k.height,st,at,k.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v+1,ct,k.width,k.height,0,st,at,k.data)}}else{At?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,st,at,dt[C]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ct,st,at,dt[C]);for(let v=0;v<D.length;v++){let N=D[v];At?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v+1,0,0,st,at,N.image[C]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,v+1,ct,st,at,N.image[C])}}}w(y,Z)&&S(i.TEXTURE_CUBE_MAP),ft.__version=ut.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function H(A,y,Y,lt,ut,ft){let It=a.convert(Y.format,Y.colorSpace),_t=a.convert(Y.type),Et=I(Y.internalFormat,It,_t,Y.colorSpace);if(!n.get(y).__hasExternalTextures){let Xt=Math.max(1,y.width>>ft),dt=Math.max(1,y.height>>ft);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,ft,Et,Xt,dt,y.depth,0,It,_t,null):e.texImage2D(ut,ft,Et,Xt,dt,0,It,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Ct(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ut,n.get(Y).__webglTexture,0,zt(y)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,ut,n.get(Y).__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(A,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer&&!y.stencilBuffer){let lt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||Ct(y)){let ut=y.depthTexture;ut&&ut.isDepthTexture&&(ut.type===An?lt=i.DEPTH_COMPONENT32F:ut.type===bn&&(lt=i.DEPTH_COMPONENT24));let ft=zt(y);Ct(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,lt,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,lt,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,lt,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(y.depthBuffer&&y.stencilBuffer){let lt=zt(y);Y&&Ct(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,y.width,y.height):Ct(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let lt=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ut=0;ut<lt.length;ut++){let ft=lt[ut],It=a.convert(ft.format,ft.colorSpace),_t=a.convert(ft.type),Et=I(ft.internalFormat,It,_t,ft.colorSpace),Bt=zt(y);Y&&Ct(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Et,y.width,y.height):Ct(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Et,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Et,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),P(y.depthTexture,0);let lt=n.get(y.depthTexture).__webglTexture,ut=zt(y);if(y.depthTexture.format===Vn)Ct(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(y.depthTexture.format===yi)Ct(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Ot(A){let y=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Rt(y.__webglFramebuffer,A)}else if(Y){y.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[lt]),y.__webglDepthbuffer[lt]=i.createRenderbuffer(),bt(y.__webglDepthbuffer[lt],A,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),bt(y.__webglDepthbuffer,A,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(A,y,Y){let lt=n.get(A);y!==void 0&&H(lt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ot(A)}function j(A){let y=A.texture,Y=n.get(A),lt=n.get(y);A.addEventListener("dispose",nt),A.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=y.version,l.memory.textures++);let ut=A.isWebGLCubeRenderTarget===!0,ft=A.isWebGLMultipleRenderTargets===!0,It=g(A)||o;if(ut){Y.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(o&&y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[_t]=[];for(let Et=0;Et<y.mipmaps.length;Et++)Y.__webglFramebuffer[_t][Et]=i.createFramebuffer()}else Y.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let _t=0;_t<y.mipmaps.length;_t++)Y.__webglFramebuffer[_t]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ft)if(r.drawBuffers){let _t=A.texture;for(let Et=0,Bt=_t.length;Et<Bt;Et++){let Xt=n.get(_t[Et]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),l.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&Ct(A)===!1){let _t=ft?y:[y];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<_t.length;Et++){let Bt=_t[Et];Y.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);let Xt=a.convert(Bt.format,Bt.colorSpace),dt=a.convert(Bt.type),ie=I(Bt.internalFormat,Xt,dt,Bt.colorSpace,A.isXRRenderTarget===!0),Z=zt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),K(i.TEXTURE_CUBE_MAP,y,It);for(let _t=0;_t<6;_t++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let Et=0;Et<y.mipmaps.length;Et++)H(Y.__webglFramebuffer[_t][Et],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Et);else H(Y.__webglFramebuffer[_t],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);w(y,It)&&S(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){let _t=A.texture;for(let Et=0,Bt=_t.length;Et<Bt;Et++){let Xt=_t[Et],dt=n.get(Xt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),K(i.TEXTURE_2D,Xt,It),H(Y.__webglFramebuffer,A,Xt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),w(Xt,It)&&S(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?_t=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(_t,lt.__webglTexture),K(_t,y,It),o&&y.mipmaps&&y.mipmaps.length>0)for(let Et=0;Et<y.mipmaps.length;Et++)H(Y.__webglFramebuffer[Et],A,y,i.COLOR_ATTACHMENT0,_t,Et);else H(Y.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,_t,0);w(y,It)&&S(_t),e.unbindTexture()}A.depthBuffer&&Ot(A)}function ve(A){let y=g(A)||o,Y=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let lt=0,ut=Y.length;lt<ut;lt++){let ft=Y[lt];if(w(ft,y)){let It=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,_t=n.get(ft).__webglTexture;e.bindTexture(It,_t),S(It),e.unbindTexture()}}}function Lt(A){if(o&&A.samples>0&&Ct(A)===!1){let y=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],Y=A.width,lt=A.height,ut=i.COLOR_BUFFER_BIT,ft=[],It=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(A),Et=A.isWebGLMultipleRenderTargets===!0;if(Et)for(let Bt=0;Bt<y.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Bt=0;Bt<y.length;Bt++){ft.push(i.COLOR_ATTACHMENT0+Bt),A.depthBuffer&&ft.push(It);let Xt=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(Xt===!1&&(A.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Et&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Bt]),Xt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[It]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[It])),Et){let dt=n.get(y[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,Y,lt,0,0,Y,lt,ut,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Bt=0;Bt<y.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Bt]);let Xt=n.get(y[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function zt(A){return Math.min(r.maxSamples,A.samples)}function Ct(A){let y=n.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(A){let y=l.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Wt(A,y){let Y=A.colorSpace,lt=A.format,ut=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Fr||Y!==pn&&Y!==Xe&&(le.getTransfer(Y)===pe?o===!1?t.has("EXT_sRGB")===!0&&lt===$e?(A.format=Fr,A.minFilter=We,A.generateMipmaps=!1):y=Ls.sRGBToLinear(y):(lt!==$e||ut!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}this.allocateTextureUnit=F,this.resetTextureUnits=mt,this.setTexture2D=P,this.setTexture2DArray=tt,this.setTexture3D=Q,this.setTextureCube=rt,this.rebindTextures=Yt,this.setupRenderTarget=j,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Ct}function wp(i,t,e){let n=e.isWebGL2;function r(a,l=Xe){let o,c=le.getTransfer(l);if(a===Cn)return i.UNSIGNED_BYTE;if(a===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(a===il)return i.UNSIGNED_SHORT_5_5_5_1;if(a===rc)return i.BYTE;if(a===ac)return i.SHORT;if(a===ma)return i.UNSIGNED_SHORT;if(a===el)return i.INT;if(a===bn)return i.UNSIGNED_INT;if(a===An)return i.FLOAT;if(a===Wi)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(a===oc)return i.ALPHA;if(a===$e)return i.RGBA;if(a===lc)return i.LUMINANCE;if(a===cc)return i.LUMINANCE_ALPHA;if(a===Vn)return i.DEPTH_COMPONENT;if(a===yi)return i.DEPTH_STENCIL;if(a===Fr)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(a===hc)return i.RED;if(a===sl)return i.RED_INTEGER;if(a===uc)return i.RG;if(a===rl)return i.RG_INTEGER;if(a===al)return i.RGBA_INTEGER;if(a===er||a===nr||a===ir||a===sr)if(c===pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(a===er)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===nr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===ir)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===sr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(a===er)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===nr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===ir)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===sr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Ia||a===Ua||a===Da||a===Na)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(a===Ia)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Ua)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Da)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Na)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===ol)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(a===Oa||a===Fa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(a===Oa)return c===pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(a===Fa)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Ba||a===za||a===ka||a===Ha||a===Va||a===Ga||a===Wa||a===Xa||a===qa||a===Ya||a===Za||a===Ja||a===ja||a===Ka)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(a===Ba)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===za)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===ka)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Ha)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Va)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Ga)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Wa)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Xa)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===qa)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Ya)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Za)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ja)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===ja)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Ka)return c===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===rr||a===Qa||a===$a)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(a===rr)return c===pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Qa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===$a)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===dc||a===to||a===eo||a===no)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(a===rr)return o.COMPRESSED_RED_RGTC1_EXT;if(a===to)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===eo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===no)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Hn?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[a]!==void 0?i[a]:null}return{convert:r}}var Kr=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},En=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,a=null,l=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){l=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),d=this._getHandJoint(h,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=u.position.distanceTo(f.position),_=.02,x=.005;h.inputState.pinching&&p>_+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=_-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qr=class extends Pn{constructor(t,e){super();let n=this,r=null,a=1,l=null,o="local-floor",c=1,h=null,u=null,f=null,p=null,_=null,x=null,M=e.getContextAttributes(),g=null,d=null,w=[],S=[],I=new ne,O=null,U=new Ie;U.layers.enable(1),U.viewport=new de;let L=new Ie;L.layers.enable(2),L.viewport=new de;let nt=[U,L],m=new Kr;m.layers.enable(1),m.layers.enable(2);let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=w[K];return $===void 0&&($=new Vi,w[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=w[K];return $===void 0&&($=new Vi,w[K]=$),$.getGripSpace()},this.getHand=function(K){let $=w[K];return $===void 0&&($=new Vi,w[K]=$),$.getHandSpace()};function s(K){let $=S.indexOf(K.inputSource);if($===-1)return;let xt=w[$];xt!==void 0&&(xt.update(K.inputSource,K.frame,h||l),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function mt(){r.removeEventListener("select",s),r.removeEventListener("selectstart",s),r.removeEventListener("selectend",s),r.removeEventListener("squeeze",s),r.removeEventListener("squeezestart",s),r.removeEventListener("squeezeend",s),r.removeEventListener("end",mt),r.removeEventListener("inputsourceschange",F);for(let K=0;K<w.length;K++){let $=S[K];$!==null&&(S[K]=null,w[K].disconnect($))}T=null,z=null,t.setRenderTarget(g),_=null,p=null,f=null,r=null,d=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",s),r.addEventListener("selectstart",s),r.addEventListener("selectend",s),r.addEventListener("squeeze",s),r.addEventListener("squeezestart",s),r.addEventListener("squeezeend",s),r.addEventListener("end",mt),r.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(I),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let $={antialias:r.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,e,$),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),d=new mn(_.framebufferWidth,_.framebufferHeight,{format:$e,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let $=null,xt=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=M.stencil?yi:Vn,xt=M.stencil?Hn:bn);let H={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:a};f=new XRWebGLBinding(r,e),p=f.createProjectionLayer(H),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new mn(p.textureWidth,p.textureHeight,{format:$e,type:Cn,depthTexture:new ks(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0});let bt=t.properties.get(d);bt.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),h=null,l=await r.requestReferenceSpace(o),ot.setContext(r),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function F(K){for(let $=0;$<K.removed.length;$++){let xt=K.removed[$],gt=S.indexOf(xt);gt>=0&&(S[gt]=null,w[gt].disconnect(xt))}for(let $=0;$<K.added.length;$++){let xt=K.added[$],gt=S.indexOf(xt);if(gt===-1){for(let bt=0;bt<w.length;bt++)if(bt>=S.length){S.push(xt),gt=bt;break}else if(S[bt]===null){S[bt]=xt,gt=bt;break}if(gt===-1)break}let H=w[gt];H&&H.connect(xt)}}let R=new q,P=new q;function tt(K,$,xt){R.setFromMatrixPosition($.matrixWorld),P.setFromMatrixPosition(xt.matrixWorld);let gt=R.distanceTo(P),H=$.projectionMatrix.elements,bt=xt.projectionMatrix.elements,Rt=H[14]/(H[10]-1),Ot=H[14]/(H[10]+1),Yt=(H[9]+1)/H[5],j=(H[9]-1)/H[5],ve=(H[8]-1)/H[0],Lt=(bt[8]+1)/bt[0],zt=Rt*ve,Ct=Rt*Lt,re=gt/(-ve+Lt),Wt=re*-ve;$.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(re),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let A=Rt+re,y=Ot+re,Y=zt-Wt,lt=Ct+(gt-Wt),ut=Yt*Ot/y*A,ft=j*Ot/y*A;K.projectionMatrix.makePerspective(Y,lt,ut,ft,A,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function Q(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;m.near=L.near=U.near=K.near,m.far=L.far=U.far=K.far,(T!==m.near||z!==m.far)&&(r.updateRenderState({depthNear:m.near,depthFar:m.far}),T=m.near,z=m.far);let $=K.parent,xt=m.cameras;Q(m,$);for(let gt=0;gt<xt.length;gt++)Q(xt[gt],$);xt.length===2?tt(m,U,L):m.projectionMatrix.copy(U.projectionMatrix),rt(K,m,$)};function rt(K,$,xt){xt===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(p===null&&_===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=K)};let ht=null;function it(K,$){if(u=$.getViewerPose(h||l),x=$,u!==null){let xt=u.views;_!==null&&(t.setRenderTargetFramebuffer(d,_.framebuffer),t.setRenderTarget(d));let gt=!1;xt.length!==m.cameras.length&&(m.cameras.length=0,gt=!0);for(let H=0;H<xt.length;H++){let bt=xt[H],Rt=null;if(_!==null)Rt=_.getViewport(bt);else{let Yt=f.getViewSubImage(p,bt);Rt=Yt.viewport,H===0&&(t.setRenderTargetTextures(d,Yt.colorTexture,p.ignoreDepthValues?void 0:Yt.depthStencilTexture),t.setRenderTarget(d))}let Ot=nt[H];Ot===void 0&&(Ot=new Ie,Ot.layers.enable(H),Ot.viewport=new de,nt[H]=Ot),Ot.matrix.fromArray(bt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(bt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),H===0&&(m.matrix.copy(Ot.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),gt===!0&&m.cameras.push(Ot)}}for(let xt=0;xt<w.length;xt++){let gt=S[xt],H=w[xt];gt!==null&&H!==void 0&&H.update(gt,$,h||l)}ht&&ht(K,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let ot=new pl;ot.setAnimationLoop(it),this.setAnimationLoop=function(K){ht=K},this.dispose=function(){}}};function Cp(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,fl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,w,S,I){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(g,d):d.isMeshToonMaterial?(a(g,d),f(g,d)):d.isMeshPhongMaterial?(a(g,d),u(g,d)):d.isMeshStandardMaterial?(a(g,d),p(g,d),d.isMeshPhysicalMaterial&&_(g,d,I)):d.isMeshMatcapMaterial?(a(g,d),x(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),M(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(l(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,w,S):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ue&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ue&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let w=t.get(d).envMap;if(w&&(g.envMap.value=w,g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let S=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*S,e(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,w,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*w,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function _(g,d,w){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ue&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){let w=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Rp(i,t,e,n){let r={},a={},l=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,S){let I=S.program;n.uniformBlockBinding(w,I)}function h(w,S){let I=r[w.id];I===void 0&&(x(w),I=u(w),r[w.id]=I,w.addEventListener("dispose",g));let O=S.program;n.updateUBOMapping(w,O);let U=t.render.frame;a[w.id]!==U&&(p(w),a[w.id]=U)}function u(w){let S=f();w.__bindingPointIndex=S;let I=i.createBuffer(),O=w.__size,U=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,O,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,I),I}function f(){for(let w=0;w<o;w++)if(l.indexOf(w)===-1)return l.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let S=r[w.id],I=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let U=0,L=I.length;U<L;U++){let nt=Array.isArray(I[U])?I[U]:[I[U]];for(let m=0,T=nt.length;m<T;m++){let z=nt[m];if(_(z,U,m,O)===!0){let s=z.__offset,mt=Array.isArray(z.value)?z.value:[z.value],F=0;for(let R=0;R<mt.length;R++){let P=mt[R],tt=M(P);typeof P=="number"||typeof P=="boolean"?(z.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,s+F,z.__data)):P.isMatrix3?(z.__data[0]=P.elements[0],z.__data[1]=P.elements[1],z.__data[2]=P.elements[2],z.__data[3]=0,z.__data[4]=P.elements[3],z.__data[5]=P.elements[4],z.__data[6]=P.elements[5],z.__data[7]=0,z.__data[8]=P.elements[6],z.__data[9]=P.elements[7],z.__data[10]=P.elements[8],z.__data[11]=0):(P.toArray(z.__data,F),F+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,s,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(w,S,I,O){let U=w.value,L=S+"_"+I;if(O[L]===void 0)return typeof U=="number"||typeof U=="boolean"?O[L]=U:O[L]=U.clone(),!0;{let nt=O[L];if(typeof U=="number"||typeof U=="boolean"){if(nt!==U)return O[L]=U,!0}else if(nt.equals(U)===!1)return nt.copy(U),!0}return!1}function x(w){let S=w.uniforms,I=0,O=16;for(let L=0,nt=S.length;L<nt;L++){let m=Array.isArray(S[L])?S[L]:[S[L]];for(let T=0,z=m.length;T<z;T++){let s=m[T],mt=Array.isArray(s.value)?s.value:[s.value];for(let F=0,R=mt.length;F<R;F++){let P=mt[F],tt=M(P),Q=I%O;Q!==0&&O-Q<tt.boundary&&(I+=O-Q),s.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),s.__offset=I,I+=tt.storage}}}let U=I%O;return U>0&&(I+=O-U),w.__size=I,w.__cache={},this}function M(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let I=l.indexOf(S.__bindingPointIndex);l.splice(I,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete a[S.id]}function d(){for(let w in r)i.deleteBuffer(r[w]);l=[],r={},a={}}return{bind:c,update:h,dispose:d}}var Ji=class{constructor(t={}){let{canvas:e=Fc(),context:n=null,depth:r=!0,stencil:a=!0,alpha:l=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=l;let _=new Uint32Array(4),x=new Int32Array(4),M=null,g=null,d=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this._useLegacyLights=!1,this.toneMapping=Tn,this.toneMappingExposure=1;let S=this,I=!1,O=0,U=0,L=null,nt=-1,m=null,T=new de,z=new de,s=null,mt=new Qt(0),F=0,R=e.width,P=e.height,tt=1,Q=null,rt=null,ht=new de(0,0,R,P),it=new de(0,0,R,P),ot=!1,K=new Zi,$=!1,xt=!1,gt=null,H=new xe,bt=new ne,Rt=new q,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Yt(){return L===null?tt:1}let j=n;function ve(b,B){for(let G=0;G<b.length;G++){let J=b[G],W=e.getContext(J,B);if(W!==null)return W}return null}try{let b={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",C,!1),e.addEventListener("webglcontextrestored",v,!1),e.addEventListener("webglcontextcreationerror",N,!1),j===null){let B=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&B.shift(),j=ve(B,b),j===null)throw ve(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&j instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),j.getShaderPrecisionFormat===void 0&&(j.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Lt,zt,Ct,re,Wt,A,y,Y,lt,ut,ft,It,_t,Et,Bt,Xt,dt,ie,Z,st,at,ct,At,Ut;function E(){Lt=new Yd(j),zt=new Hd(j,Lt,t),Lt.init(zt),ct=new wp(j,Lt,zt),Ct=new Ap(j,Lt,zt),re=new jd(j),Wt=new dp,A=new Ep(j,Lt,Ct,Wt,zt,ct,re),y=new Gd(S),Y=new qd(S),lt=new sh(j,zt),At=new zd(j,Lt,lt,zt),ut=new Zd(j,lt,re,At),ft=new tf(j,ut,lt,re),Z=new $d(j,zt,A),Xt=new Vd(Wt),It=new up(S,y,Y,Lt,zt,At,Xt),_t=new Cp(S,Wt),Et=new pp,Bt=new yp(Lt,zt),ie=new Bd(S,y,Y,Ct,ft,p,c),dt=new bp(S,ft,zt),Ut=new Rp(j,re,zt,Ct),st=new kd(j,Lt,re,zt),at=new Jd(j,Lt,re,zt),re.programs=It.programs,S.capabilities=zt,S.extensions=Lt,S.properties=Wt,S.renderLists=Et,S.shadowMap=dt,S.state=Ct,S.info=re}E();let D=new Qr(S,j);this.xr=D,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let b=Lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(b){b!==void 0&&(tt=b,this.setSize(R,P,!1))},this.getSize=function(b){return b.set(R,P)},this.setSize=function(b,B,G=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=b,P=B,e.width=Math.floor(b*tt),e.height=Math.floor(B*tt),G===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(R*tt,P*tt).floor()},this.setDrawingBufferSize=function(b,B,G){R=b,P=B,tt=G,e.width=Math.floor(b*G),e.height=Math.floor(B*G),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(ht)},this.setViewport=function(b,B,G,J){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,B,G,J),Ct.viewport(T.copy(ht).multiplyScalar(tt).floor())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,B,G,J){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,B,G,J),Ct.scissor(z.copy(it).multiplyScalar(tt).floor())},this.getScissorTest=function(){return ot},this.setScissorTest=function(b){Ct.setScissorTest(ot=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){rt=b},this.getClearColor=function(b){return b.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(b=!0,B=!0,G=!0){let J=0;if(b){let W=!1;if(L!==null){let yt=L.texture.format;W=yt===al||yt===rl||yt===sl}if(W){let yt=L.texture.type,wt=yt===Cn||yt===bn||yt===ma||yt===Hn||yt===nl||yt===il,Dt=ie.getClearColor(),Nt=ie.getClearAlpha(),Ht=Dt.r,kt=Dt.g,Vt=Dt.b;wt?(_[0]=Ht,_[1]=kt,_[2]=Vt,_[3]=Nt,j.clearBufferuiv(j.COLOR,0,_)):(x[0]=Ht,x[1]=kt,x[2]=Vt,x[3]=Nt,j.clearBufferiv(j.COLOR,0,x))}else J|=j.COLOR_BUFFER_BIT}B&&(J|=j.DEPTH_BUFFER_BIT),G&&(J|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",C,!1),e.removeEventListener("webglcontextrestored",v,!1),e.removeEventListener("webglcontextcreationerror",N,!1),Et.dispose(),Bt.dispose(),Wt.dispose(),y.dispose(),Y.dispose(),ft.dispose(),At.dispose(),Ut.dispose(),It.dispose(),D.dispose(),D.removeEventListener("sessionstart",Pt),D.removeEventListener("sessionend",Tt),gt&&(gt.dispose(),gt=null),qt.stop()};function C(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function v(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=re.autoReset,B=dt.enabled,G=dt.autoUpdate,J=dt.needsUpdate,W=dt.type;E(),re.autoReset=b,dt.enabled=B,dt.autoUpdate=G,dt.needsUpdate=J,dt.type=W}function N(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function k(b){let B=b.target;B.removeEventListener("dispose",k),X(B)}function X(b){V(b),Wt.remove(b)}function V(b){let B=Wt.get(b).programs;B!==void 0&&(B.forEach(function(G){It.releaseProgram(G)}),b.isShaderMaterial&&It.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,G,J,W,yt){B===null&&(B=Ot);let wt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=ee(b,B,G,J,W);Ct.setMaterial(J,wt);let Nt=G.index,Ht=1;if(J.wireframe===!0){if(Nt=ut.getWireframeAttribute(G),Nt===void 0)return;Ht=2}let kt=G.drawRange,Vt=G.attributes.position,ae=kt.start*Ht,ye=(kt.start+kt.count)*Ht;yt!==null&&(ae=Math.max(ae,yt.start*Ht),ye=Math.min(ye,(yt.start+yt.count)*Ht)),Nt!==null?(ae=Math.max(ae,0),ye=Math.min(ye,Nt.count)):Vt!=null&&(ae=Math.max(ae,0),ye=Math.min(ye,Vt.count));let me=ye-ae;if(me<0||me===1/0)return;At.setup(W,J,Dt,G,Nt);let De,ue=st;if(Nt!==null&&(De=lt.get(Nt),ue=at,ue.setIndex(De)),W.isMesh)J.wireframe===!0?(Ct.setLineWidth(J.wireframeLinewidth*Yt()),ue.setMode(j.LINES)):ue.setMode(j.TRIANGLES);else if(W.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),Ct.setLineWidth(Jt*Yt()),W.isLineSegments?ue.setMode(j.LINES):W.isLineLoop?ue.setMode(j.LINE_LOOP):ue.setMode(j.LINE_STRIP)}else W.isPoints?ue.setMode(j.POINTS):W.isSprite&&ue.setMode(j.TRIANGLES);if(W.isBatchedMesh)ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ue.renderInstances(ae,me,W.count);else if(G.isInstancedBufferGeometry){let Jt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Zn=Math.min(G.instanceCount,Jt);ue.renderInstances(ae,me,Zn)}else ue.render(ae,me)};function et(b,B,G){b.transparent===!0&&b.side===Ke&&b.forceSinglePass===!1?(b.side=Ue,b.needsUpdate=!0,Gt(b,B,G),b.side=Rn,b.needsUpdate=!0,Gt(b,B,G),b.side=Ke):Gt(b,B,G)}this.compile=function(b,B,G=null){G===null&&(G=b),g=Bt.get(G),g.init(),w.push(g),G.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),b!==G&&b.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights(S._useLegacyLights);let J=new Set;return b.traverse(function(W){let yt=W.material;if(yt)if(Array.isArray(yt))for(let wt=0;wt<yt.length;wt++){let Dt=yt[wt];et(Dt,G,W),J.add(Dt)}else et(yt,G,W),J.add(yt)}),w.pop(),g=null,J},this.compileAsync=function(b,B,G=null){let J=this.compile(b,B,G);return new Promise(W=>{function yt(){if(J.forEach(function(wt){Wt.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){W(b);return}setTimeout(yt,10)}Lt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let pt=null;function vt(b){pt&&pt(b)}function Pt(){qt.stop()}function Tt(){qt.start()}let qt=new pl;qt.setAnimationLoop(vt),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){pt=b,D.setAnimationLoop(b),b===null?qt.stop():qt.start()},D.addEventListener("sessionstart",Pt),D.addEventListener("sessionend",Tt),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(B),B=D.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,B,L),g=Bt.get(b,w.length),g.init(),w.push(g),H.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(H),xt=this.localClippingEnabled,$=Xt.init(this.clippingPlanes,xt),M=Et.get(b,d.length),M.init(),d.push(M),te(b,B,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(Q,rt),this.info.render.frame++,$===!0&&Xt.beginShadows();let G=g.state.shadowsArray;if(dt.render(G,b,B),$===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(M,b),g.setupLights(S._useLegacyLights),B.isArrayCamera){let J=B.cameras;for(let W=0,yt=J.length;W<yt;W++){let wt=J[W];_e(M,b,wt,wt.viewport)}}else _e(M,b,B);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(S,b,B),At.resetDefaultState(),nt=-1,m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null,d.pop(),d.length>0?M=d[d.length-1]:M=null};function te(b,B,G,J){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){J&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(H);let wt=ft.update(b),Dt=b.material;Dt.visible&&M.push(b,wt,Dt,G,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){let wt=ft.update(b),Dt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Rt.copy(wt.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(H)),Array.isArray(Dt)){let Nt=wt.groups;for(let Ht=0,kt=Nt.length;Ht<kt;Ht++){let Vt=Nt[Ht],ae=Dt[Vt.materialIndex];ae&&ae.visible&&M.push(b,wt,ae,G,Rt.z,Vt)}}else Dt.visible&&M.push(b,wt,Dt,G,Rt.z,null)}}let yt=b.children;for(let wt=0,Dt=yt.length;wt<Dt;wt++)te(yt[wt],B,G,J)}function _e(b,B,G,J){let W=b.opaque,yt=b.transmissive,wt=b.transparent;g.setupLightsView(G),$===!0&&Xt.setGlobalState(S.clippingPlanes,G),yt.length>0&&oe(W,yt,B,G),J&&Ct.viewport(T.copy(J)),W.length>0&&St(W,B,G),yt.length>0&&St(yt,B,G),wt.length>0&&St(wt,B,G),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function oe(b,B,G,J){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let yt=zt.isWebGL2;gt===null&&(gt=new mn(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")?Wi:Cn,minFilter:Gi,samples:yt?4:0})),S.getDrawingBufferSize(bt),yt?gt.setSize(bt.x,bt.y):gt.setSize(Rs(bt.x),Rs(bt.y));let wt=S.getRenderTarget();S.setRenderTarget(gt),S.getClearColor(mt),F=S.getClearAlpha(),F<1&&S.setClearColor(16777215,.5),S.clear();let Dt=S.toneMapping;S.toneMapping=Tn,St(b,G,J),A.updateMultisampleRenderTarget(gt),A.updateRenderTargetMipmap(gt);let Nt=!1;for(let Ht=0,kt=B.length;Ht<kt;Ht++){let Vt=B[Ht],ae=Vt.object,ye=Vt.geometry,me=Vt.material,De=Vt.group;if(me.side===Ke&&ae.layers.test(J.layers)){let ue=me.side;me.side=Ue,me.needsUpdate=!0,Ft(ae,G,J,ye,me,De),me.side=ue,me.needsUpdate=!0,Nt=!0}}Nt===!0&&(A.updateMultisampleRenderTarget(gt),A.updateRenderTargetMipmap(gt)),S.setRenderTarget(wt),S.setClearColor(mt,F),S.toneMapping=Dt}function St(b,B,G){let J=B.isScene===!0?B.overrideMaterial:null;for(let W=0,yt=b.length;W<yt;W++){let wt=b[W],Dt=wt.object,Nt=wt.geometry,Ht=J===null?wt.material:J,kt=wt.group;Dt.layers.test(G.layers)&&Ft(Dt,B,G,Nt,Ht,kt)}}function Ft(b,B,G,J,W,yt){b.onBeforeRender(S,B,G,J,W,yt),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(S,B,G,J,b,yt),W.transparent===!0&&W.side===Ke&&W.forceSinglePass===!1?(W.side=Ue,W.needsUpdate=!0,S.renderBufferDirect(G,B,J,W,b,yt),W.side=Rn,W.needsUpdate=!0,S.renderBufferDirect(G,B,J,W,b,yt),W.side=Ke):S.renderBufferDirect(G,B,J,W,b,yt),b.onAfterRender(S,B,G,J,W,yt)}function Gt(b,B,G){B.isScene!==!0&&(B=Ot);let J=Wt.get(b),W=g.state.lights,yt=g.state.shadowsArray,wt=W.state.version,Dt=It.getParameters(b,W.state,yt,B,G),Nt=It.getProgramCacheKey(Dt),Ht=J.programs;J.environment=b.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(b.isMeshStandardMaterial?Y:y).get(b.envMap||J.environment),Ht===void 0&&(b.addEventListener("dispose",k),Ht=new Map,J.programs=Ht);let kt=Ht.get(Nt);if(kt!==void 0){if(J.currentProgram===kt&&J.lightsStateVersion===wt)return $t(b,Dt),kt}else Dt.uniforms=It.getUniforms(b),b.onBuild(G,Dt,S),b.onBeforeCompile(Dt,S),kt=It.acquireProgram(Dt,Nt),Ht.set(Nt,kt),J.uniforms=Dt.uniforms;let Vt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=Xt.uniform),$t(b,Dt),J.needsLights=he(b),J.lightsStateVersion=wt,J.needsLights&&(Vt.ambientLightColor.value=W.state.ambient,Vt.lightProbe.value=W.state.probe,Vt.directionalLights.value=W.state.directional,Vt.directionalLightShadows.value=W.state.directionalShadow,Vt.spotLights.value=W.state.spot,Vt.spotLightShadows.value=W.state.spotShadow,Vt.rectAreaLights.value=W.state.rectArea,Vt.ltc_1.value=W.state.rectAreaLTC1,Vt.ltc_2.value=W.state.rectAreaLTC2,Vt.pointLights.value=W.state.point,Vt.pointLightShadows.value=W.state.pointShadow,Vt.hemisphereLights.value=W.state.hemi,Vt.directionalShadowMap.value=W.state.directionalShadowMap,Vt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Vt.spotShadowMap.value=W.state.spotShadowMap,Vt.spotLightMatrix.value=W.state.spotLightMatrix,Vt.spotLightMap.value=W.state.spotLightMap,Vt.pointShadowMap.value=W.state.pointShadowMap,Vt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=kt,J.uniformsList=null,kt}function Zt(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=_i.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function $t(b,B){let G=Wt.get(b);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function ee(b,B,G,J,W){B.isScene!==!0&&(B=Ot),A.resetTextureUnits();let yt=B.fog,wt=J.isMeshStandardMaterial?B.environment:null,Dt=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pn,Nt=(J.isMeshStandardMaterial?Y:y).get(J.envMap||wt),Ht=J.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Vt=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,ye=!!G.morphAttributes.color,me=Tn;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(me=S.toneMapping);let De=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ue=De!==void 0?De.length:0,Jt=Wt.get(J),Zn=g.state.lights;if($===!0&&(xt===!0||b!==m)){let Ve=b===m&&J.id===nt;Xt.setState(J,b,Ve)}let fe=!1;J.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Zn.state.version||Jt.outputColorSpace!==Dt||W.isBatchedMesh&&Jt.batching===!1||!W.isBatchedMesh&&Jt.batching===!0||W.isInstancedMesh&&Jt.instancing===!1||!W.isInstancedMesh&&Jt.instancing===!0||W.isSkinnedMesh&&Jt.skinning===!1||!W.isSkinnedMesh&&Jt.skinning===!0||W.isInstancedMesh&&Jt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Jt.instancingColor===!1&&W.instanceColor!==null||Jt.envMap!==Nt||J.fog===!0&&Jt.fog!==yt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Xt.numPlanes||Jt.numIntersection!==Xt.numIntersection)||Jt.vertexAlphas!==Ht||Jt.vertexTangents!==kt||Jt.morphTargets!==Vt||Jt.morphNormals!==ae||Jt.morphColors!==ye||Jt.toneMapping!==me||zt.isWebGL2===!0&&Jt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Jt.__version=J.version);let en=Jt.currentProgram;fe===!0&&(en=Gt(J,B,W));let Ii=!1,Ui=!1,Ks=!1,Ce=en.getUniforms(),Un=Jt.uniforms;if(Ct.useProgram(en.program)&&(Ii=!0,Ui=!0,Ks=!0),J.id!==nt&&(nt=J.id,Ui=!0),Ii||m!==b){Ce.setValue(j,"projectionMatrix",b.projectionMatrix),Ce.setValue(j,"viewMatrix",b.matrixWorldInverse);let Ve=Ce.map.cameraPosition;Ve!==void 0&&Ve.setValue(j,Rt.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&Ce.setValue(j,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ce.setValue(j,"isOrthographic",b.isOrthographicCamera===!0),m!==b&&(m=b,Ui=!0,Ks=!0)}if(W.isSkinnedMesh){Ce.setOptional(j,W,"bindMatrix"),Ce.setOptional(j,W,"bindMatrixInverse");let Ve=W.skeleton;Ve&&(zt.floatVertexTextures?(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ce.setValue(j,"boneTexture",Ve.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Ce.setOptional(j,W,"batchingTexture"),Ce.setValue(j,"batchingTexture",W._matricesTexture,A));let Qs=G.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0&&zt.isWebGL2===!0)&&Z.update(W,G,en),(Ui||Jt.receiveShadow!==W.receiveShadow)&&(Jt.receiveShadow=W.receiveShadow,Ce.setValue(j,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Un.envMap.value=Nt,Un.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ui&&(Ce.setValue(j,"toneMappingExposure",S.toneMappingExposure),Jt.needsLights&&se(Un,Ks),yt&&J.fog===!0&&_t.refreshFogUniforms(Un,yt),_t.refreshMaterialUniforms(Un,J,tt,P,gt),_i.upload(j,Zt(Jt),Un,A)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(_i.upload(j,Zt(Jt),Un,A),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ce.setValue(j,"center",W.center),Ce.setValue(j,"modelViewMatrix",W.modelViewMatrix),Ce.setValue(j,"normalMatrix",W.normalMatrix),Ce.setValue(j,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Ve=J.uniformsGroups;for(let $s=0,El=Ve.length;$s<El;$s++)if(zt.isWebGL2){let ba=Ve[$s];Ut.update(ba,en),Ut.bind(ba,en)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return en}function se(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function he(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,B,G){Wt.get(b.texture).__webglTexture=B,Wt.get(b.depthTexture).__webglTexture=G;let J=Wt.get(b);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=G===void 0,J.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,B){let G=Wt.get(b);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,G=0){L=b,O=B,U=G;let J=!0,W=null,yt=!1,wt=!1;if(b){let Nt=Wt.get(b);Nt.__useDefaultFramebuffer!==void 0?(Ct.bindFramebuffer(j.FRAMEBUFFER,null),J=!1):Nt.__webglFramebuffer===void 0?A.setupRenderTarget(b):Nt.__hasExternalTextures&&A.rebindTextures(b,Wt.get(b.texture).__webglTexture,Wt.get(b.depthTexture).__webglTexture);let Ht=b.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(wt=!0);let kt=Wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?W=kt[B][G]:W=kt[B],yt=!0):zt.isWebGL2&&b.samples>0&&A.useMultisampledRTT(b)===!1?W=Wt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[G]:W=kt,T.copy(b.viewport),z.copy(b.scissor),s=b.scissorTest}else T.copy(ht).multiplyScalar(tt).floor(),z.copy(it).multiplyScalar(tt).floor(),s=ot;if(Ct.bindFramebuffer(j.FRAMEBUFFER,W)&&zt.drawBuffers&&J&&Ct.drawBuffers(b,W),Ct.viewport(T),Ct.scissor(z),Ct.setScissorTest(s),yt){let Nt=Wt.get(b.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,G)}else if(wt){let Nt=Wt.get(b.texture),Ht=B||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Nt.__webglTexture,G||0,Ht)}nt=-1},this.readRenderTargetPixels=function(b,B,G,J,W,yt,wt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Ct.bindFramebuffer(j.FRAMEBUFFER,Dt);try{let Nt=b.texture,Ht=Nt.format,kt=Nt.type;if(Ht!==$e&&ct.convert(Ht)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Vt=kt===Wi&&(Lt.has("EXT_color_buffer_half_float")||zt.isWebGL2&&Lt.has("EXT_color_buffer_float"));if(kt!==Cn&&ct.convert(kt)!==j.getParameter(j.IMPLEMENTATION_COLOR_READ_TYPE)&&!(kt===An&&(zt.isWebGL2||Lt.has("OES_texture_float")||Lt.has("WEBGL_color_buffer_float")))&&!Vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-J&&G>=0&&G<=b.height-W&&j.readPixels(B,G,J,W,ct.convert(Ht),ct.convert(kt),yt)}finally{let Nt=L!==null?Wt.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(j.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(b,B,G=0){let J=Math.pow(2,-G),W=Math.floor(B.image.width*J),yt=Math.floor(B.image.height*J);A.setTexture2D(B,0),j.copyTexSubImage2D(j.TEXTURE_2D,G,0,0,b.x,b.y,W,yt),Ct.unbindTexture()},this.copyTextureToTexture=function(b,B,G,J=0){let W=B.image.width,yt=B.image.height,wt=ct.convert(G.format),Dt=ct.convert(G.type);A.setTexture2D(G,0),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,G.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,G.unpackAlignment),B.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,J,b.x,b.y,W,yt,wt,Dt,B.image.data):B.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,J,b.x,b.y,B.mipmaps[0].width,B.mipmaps[0].height,wt,B.mipmaps[0].data):j.texSubImage2D(j.TEXTURE_2D,J,b.x,b.y,wt,Dt,B.image),J===0&&G.generateMipmaps&&j.generateMipmap(j.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,B,G,J,W=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let yt=b.max.x-b.min.x+1,wt=b.max.y-b.min.y+1,Dt=b.max.z-b.min.z+1,Nt=ct.convert(J.format),Ht=ct.convert(J.type),kt;if(J.isData3DTexture)A.setTexture3D(J,0),kt=j.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)A.setTexture2DArray(J,0),kt=j.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,J.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,J.unpackAlignment);let Vt=j.getParameter(j.UNPACK_ROW_LENGTH),ae=j.getParameter(j.UNPACK_IMAGE_HEIGHT),ye=j.getParameter(j.UNPACK_SKIP_PIXELS),me=j.getParameter(j.UNPACK_SKIP_ROWS),De=j.getParameter(j.UNPACK_SKIP_IMAGES),ue=G.isCompressedTexture?G.mipmaps[W]:G.image;j.pixelStorei(j.UNPACK_ROW_LENGTH,ue.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ue.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,b.min.x),j.pixelStorei(j.UNPACK_SKIP_ROWS,b.min.y),j.pixelStorei(j.UNPACK_SKIP_IMAGES,b.min.z),G.isDataTexture||G.isData3DTexture?j.texSubImage3D(kt,W,B.x,B.y,B.z,yt,wt,Dt,Nt,Ht,ue.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),j.compressedTexSubImage3D(kt,W,B.x,B.y,B.z,yt,wt,Dt,Nt,ue.data)):j.texSubImage3D(kt,W,B.x,B.y,B.z,yt,wt,Dt,Nt,Ht,ue),j.pixelStorei(j.UNPACK_ROW_LENGTH,Vt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ae),j.pixelStorei(j.UNPACK_SKIP_PIXELS,ye),j.pixelStorei(j.UNPACK_SKIP_ROWS,me),j.pixelStorei(j.UNPACK_SKIP_IMAGES,De),W===0&&J.generateMipmaps&&j.generateMipmap(kt),Ct.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){O=0,U=0,L=null,Ct.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ga?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===Zs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Se?Gn:ll}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Gn?Se:pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},$r=class extends Ji{};$r.prototype.isWebGL1Renderer=!0;var Hs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ei=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Vs=class extends ze{constructor(t,e,n,r,a,l,o,c,h){super(t,e,n,r,a,l,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ms(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],a=e[n-1];e:{t:{let l;n:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=e[++n],t<r)break t}l=e.length;break n}if(!(t>=a)){let o=e[1];t<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=a,a=e[--n-1],t>=a)break t}l=n,n=0;break n}break e}for(;n<l;){let o=n+l>>>1;t<e[o]?l=o:n=o+1}if(r=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=t*r;for(let l=0;l!==r;++l)e[l]=n[a+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends wi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:io,endingEnd:io}}intervalChanged_(t,e,n){let r=this.parameterPositions,a=t-2,l=t+1,o=r[a],c=r[l];if(o===void 0)switch(this.getSettings_().endingStart){case so:a=t,o=2*e-n;break;case ro:a=r.length-2,o=e+r[a]-r[a+1];break;default:a=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case so:l=t,c=2*n-e;break;case ro:l=1,c=n+r[1]-r[0];break;default:l=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=a*u,this._offsetNext=l*u}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,_=this._weightNext,x=(n-e)/(r-e),M=x*x,g=M*x,d=-p*g+2*p*M-p*x,w=(1+p)*g+(-1.5-2*p)*M+(-.5+p)*x+1,S=(-1-_)*g+(1.5+_)*M+.5*x,I=_*g-_*M;for(let O=0;O!==o;++O)a[O]=d*l[u+O]+w*l[h+O]+S*l[c+O]+I*l[f+O];return a}},ea=class extends wi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(r-e),f=1-u;for(let p=0;p!==o;++p)a[p]=l[h+p]*f+l[c+p]*u;return a}},na=class extends wi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},tn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bs:e=this.InterpolantFactoryMethodDiscrete;break;case As:e=this.InterpolantFactoryMethodLinear;break;case ar:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return ar}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<t;)++a;for(;l!==-1&&n[l]>e;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let o=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*o,l*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let o=0;o!==a;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(l!==null&&l>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,l),t=!1;break}l=c}if(r!==void 0&&Pp(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ar,a=t.length-1,l=1;for(let o=1;o<a;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(r)c=!0;else{let f=o*n,p=f-n,_=f+n;for(let x=0;x!==n;++x){let M=e[f+x];if(M!==e[p+x]||M!==e[_+x]){c=!0;break}}}if(c){if(o!==l){t[l]=t[o];let f=o*n,p=l*n;for(let _=0;_!==n;++_)e[p+_]=e[f+_]}++l}}if(a>0){t[l]=t[a];for(let o=a*n,c=l*n,h=0;h!==n;++h)e[c+h]=e[o+h];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=As;var qn=class extends tn{};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=bs;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends tn{};ia.prototype.ValueTypeName="color";var sa=class extends tn{};sa.prototype.ValueTypeName="number";var ra=class extends wi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,o=this.valueSize,c=(n-e)/(r-e),h=t*o;for(let u=h+o;h!==u;h+=4)sn.slerpFlat(a,0,l,h-o,l,h,c);return a}},ji=class extends tn{InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.DefaultInterpolation=As;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends tn{};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=bs;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends tn{};aa.prototype.ValueTypeName="vector";var oa=class{constructor(t,e,n){let r=this,a=!1,l=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,l,o),a=!0},this.itemEnd=function(u){l++,r.onProgress!==void 0&&r.onProgress(u,l,o),l===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=h.length;f<p;f+=2){let _=h[f],x=h[f+1];if(_.global&&(_.lastIndex=0),_.test(u))return x}return null}}},Lp=new oa,la=class{constructor(t){this.manager=t!==void 0?t:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,a){n.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Gs=class extends Ki{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rr=new xe,Zo=new q,Jo=new q,Ws=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Zo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zo),Jo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jo),e.updateMatrixWorld(),Rr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jo=new xe,Bi=new q,Pr=new q,ca=class extends Ws{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bi),Pr.copy(n.position),Pr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pr),n.updateMatrixWorld(),r.makeTranslation(-Bi.x,-Bi.y,-Bi.z),jo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo)}},Xs=class extends Ki{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ca}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ha=class extends Ws{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Ki{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new ha}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var va="\\[\\]\\.:\\/",Ip=new RegExp("["+va+"]","g"),ya="[^"+va+"]",Up="[^"+va.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",ya),Np=/(WCOD+)?/.source.replace("WCOD",Up),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ya),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ya),Bp=new RegExp("^"+Dp+Np+Op+Fp+"$"),zp=["material","materials","bones","map"],ua=class{constructor(t,e,n){let r=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);zp.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let l=0;l<a.length;l++){let o=a[l];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let l=t[r];if(l===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(c=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=ua;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jp=new Float32Array(1);var qs=class{constructor(t,e,n=0,r=1/0){this.ray=new Ds(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Yi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return da(t,this,n,e),n.sort(Ko),n}intersectObjects(t,e=!0,n=[]){for(let r=0,a=t.length;r<a;r++)da(t[r],this,n,e);return n.sort(Ko),n}};function Ko(i,t){return i.distance-t.distance}function da(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)da(r[a],t,e,!0)}}var Qi=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var js=class extends Ei{constructor(t=null){super();let e=new Xn;e.deleteAttribute("uv");let n=new In({side:Ue}),r=new In,a=5;t!==null&&t._useLegacyLights===!1&&(a=900);let l=new Xs(16777215,a,28,2);l.position.set(.418,16.199,.3),this.add(l);let o=new ce(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new ce(e,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new ce(e,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let u=new ce(e,r);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let f=new ce(e,r);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let p=new ce(e,r);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);let _=new ce(e,r);_.position.set(-2.193,-.369,-5.547),_.rotation.set(0,.516,0),_.scale.set(3.875,3.487,2.986),this.add(_);let x=new ce(e,Li(50));x.position.set(-16.116,14.37,8.208),x.scale.set(.1,2.428,2.739),this.add(x);let M=new ce(e,Li(50));M.position.set(-16.109,18.021,-8.207),M.scale.set(.1,2.425,2.751),this.add(M);let g=new ce(e,Li(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let d=new ce(e,Li(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let w=new ce(e,Li(20));w.position.set(3.235,11.486,-12.541),w.scale.set(2.5,2,.1),this.add(w);let S=new ce(e,Li(100));S.position.set(0,20,0),S.scale.set(1,.1,1),this.add(S)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Li(i){let t=new Ln;return t.color.setScalar(i),t}var yl=Aa("AGFzbQEAAAABSwdgBX9/f39/AGAAAGANfX19fX19fX19fX19fQBgCH9/fX19fX19AGAHf39/f39/fQBgAn19AX1gEX9/f39/f399fX9/f39/f31/AAMKCQACAwEABAUGAQUDAQAgBr0BGn8BQQELfwFBAQt/AUEAC38BQQALfwFBAAt/AUEAC38BQYAEC30BQwAAIEELfQFDAAAAAAt9AUMAAAAAC30BQwAAAAALfQFDAAAAAAt9AUMAAAAAC30BQwAAAAALfQFDAAAAAAt9AUMAAAAAC30BQwAAAAALfQFDAAAAAAt9AUMAAAAAC30BQwAAAAALfQFDAACAPwt9AUMAAAAAC30BQwAAAAALfQFDAAAAAAt9AUNmZmY/C30BQ83MzD8LB0wJBm91dHB1dAAAA2NhbQABCmluaXRTaGFkb3cAAgVjbGVhcgADBHBvc2UABARjYXN0AAUEZHJhdwAHBmZpbmlzaAAIBm1lbW9yeQIADAECCtRECRYAIAAkACABJAEgAiQCIAMkAyAEJAQLNgAgACQIIAEkCSACJAogAyQLIAQkDCAFJA0gBiQOIAckDyAIJBAgCSQRIAokEiALJBMgDCQUC0sBAX8gACQFIAEkBiACJAcgAyQVIAQkFiAFJBcgBiQYIAckGQNAIAgjBiMGbEgEQCAAIAhBAnRqQwA8HMY4AgAgCEEBaiEIDAELCwv3EAIMfQp/IwNBACMAIwFsQQJ0Igz8CwAjBEEAIAz8CwADQCAOIwFIBEAjAbIiAEMAAAA/lCAOsiIBk0MAAAC/kiMUlSECIAEgAJUhBEEAIQ0DQCANIwBIBEAjESMLIA2yIgBDAAAAP5IjALIiAUMAAAA/lJMjFJUiBZSSIw4gApSSIQYgBEMAAABBlCIDQwAAZUOSIAAgAZVDFK4Hv5IiACAAlEMAAPBAlCIHkyIAIQEgA0MAAGFDkiAHkyEDIxIjDCAFlJIjDyAClJIiB0NvEoO6XSMJIxVecQRAQ9ejkD8jCCMVIwmTIAeVIgcgBpSSIgYjFpMjGEOPwpU/lEOamZk+l5UiCCAIlCMKIAcjEyMNIAWUkiMQIAKUkpSSIgUjF5MjGUPXo5A/lEOamZk+l5UiCCAIlJJDFK7HPpSTQwAAAACXQwAAgD+WIgggCJQhCCABIwdDAAAAP5QiASAFi14gBosgAV1xBH0gBiMVIgkjFZMiCkNcj8I+lJMjB5VDAAAAP5IjBrIiAZT8ACEQIAYjFSILIxWTQ1yPwj6UkyMHlUMAAAA/kiABlPwAIREgBiMVIgYjFZNDXI/CPpSTIweVQwAAAD+SIAGU/AAhDAJ9IAlDj8L1PJIhCUMAAAAAIAUgCkO4HoU+lJMjB5VDAAAAP5IgAZT8ACISIBByQQBIIBAjBk5yIBIjBk5yDQAaQwAAgD9DAAAAACAJIwUgEiMGbCAQakECdGoqAgBdGwshCiAQQQNqIRMgEkEDayEUIBJBA2ohFSAKIAqSIBBBA2siDyASckEASCAPIwZOciASIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAJIwUgEiMGbCAPakECdGoqAgBdGwuSIBIgE3JBAEggEyMGTnIgEiMGTnIEfUMAAAAABUMAAIA/QwAAAAAgCSMFIBIjBmwgE2pBAnRqKgIAXRsLkiAQIBRyQQBIIBAjBk5yIBQjBk5yBH1DAAAAAAVDAACAP0MAAAAAIAkjBSAUIwZsIBBqQQJ0aioCAF0bC5IgECAVckEASCAQIwZOciAVIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAJIwUgFSMGbCAQakECdGoqAgBdGwuSIA8gFHJBAEggDyMGTnIgFCMGTnIEfUMAAAAABUMAAIA/QwAAAAAgCSMFIBQjBmwgD2pBAnRqKgIAXRsLkiATIBVyQQBIIBMjBk5yIBUjBk5yBH1DAAAAAAVDAACAP0MAAAAAIAkjBSAVIwZsIBNqQQJ0aioCAF0bC5JDAAAAPpQhCQJ9IAtDj8L1PJIhCkMAAAAAIAUgCyMVk0O4HoU+lJMjB5VDAAAAP5IgAZT8ACIPIBFyQQBIIBEjBk5yIA8jBk5yDQAaQwAAgD9DAAAAACAKIwUgDyMGbCARakECdGoqAgBdGwshCyARQQdqIRAgD0EHayESIA9BB2ohEyAJIAsgC5IgEUEHayIUIA9yQQBIIBQjBk5yIA8jBk5yBH1DAAAAAAVDAACAP0MAAAAAIAojBSAPIwZsIBRqQQJ0aioCAF0bC5IgDyAQckEASCAQIwZOciAPIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAKIwUgDyMGbCAQakECdGoqAgBdGwuSIBEgEnJBAEggESMGTnIgEiMGTnIEfUMAAAAABUMAAIA/QwAAAAAgCiMFIBIjBmwgEWpBAnRqKgIAXRsLkiARIBNyQQBIIBEjBk5yIBMjBk5yBH1DAAAAAAVDAACAP0MAAAAAIAojBSATIwZsIBFqQQJ0aioCAF0bC5IgEiAUckEASCAUIwZOciASIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAKIwUgEiMGbCAUakECdGoqAgBdGwuSIBAgE3JBAEggECMGTnIgEyMGTnIEfUMAAAAABUMAAIA/QwAAAAAgCiMFIBMjBmwgEGpBAnRqKgIAXRsLkkMAAAA+lJIhCQJ9IAZDj8L1PJIhCkMAAAAAIAUgBiMVk0O4HoU+lJMjB5VDAAAAP5IgAZT8ACIPIAxyQQBIIAwjBk5yIA8jBk5yDQAaQwAAgD9DAAAAACAKIwUgDyMGbCAMakECdGoqAgBdGwshASAMQQtqIRAgD0ELayERIA9BC2ohEiAJIAEgAZIgDEELayITIA9yQQBIIBMjBk5yIA8jBk5yBH1DAAAAAAVDAACAP0MAAAAAIAojBSAPIwZsIBNqQQJ0aioCAF0bC5IgDyAQckEASCAQIwZOciAPIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAKIwUgDyMGbCAQakECdGoqAgBdGwuSIAwgEXJBAEggDCMGTnIgESMGTnIEfUMAAAAABUMAAIA/QwAAAAAgCiMFIBEjBmwgDGpBAnRqKgIAXRsLkiAMIBJyQQBIIAwjBk5yIBIjBk5yBH1DAAAAAAVDAACAP0MAAAAAIAojBSASIwZsIAxqQQJ0aioCAF0bC5IgESATckEASCATIwZOciARIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAKIwUgESMGbCATakECdGoqAgBdGwuSIBAgEnJBAEggECMGTnIgEiMGTnIEfUMAAAAABUMAAIA/QwAAAAAgCiMFIBIjBmwgEGpBAnRqKgIAXRsLkkMAAAA+lJJDn6qqPpQFQwAAAAALQwAAHEIgB0NYObQ8lEMAAAAAl0MAAIA/lkMAAMBAlJOUIAhDAAD4QZSSIgWTIQEgAyAFQ4/CdT+UkyEDIAAgBZMhAAsjAiAOIwBsIA1qQQJ0aiABQwAAAACXQwAAf0OW/AFBgICAeHIgAEMAAAAAl0MAAH9DlvwBQQh0ciADQwAAAACXQwAAf0OW/AFBEHRyNgIAIA1BAWohDQwBCwsgDkEBaiEODAELCwujAgIDfwZ9A0AgAyAFSgRAIAVBDGwiByAAaiIGKgIAIQggASAHaiIHKgIAIQkgByoCBCEKIAcqAgghCyACIAVBGGxqIgcgBCoCACAIlCAEKgIQIAYqAgQiDJSSIAQqAiAgBioCCCINlJIgBCoCMJI4AgAgByAEKgIEIAiUIAQqAhQgDJSSIAQqAiQgDZSSIAQqAjSSOAIEIAcgBCoCCCAIlCAEKgIYIAyUkiAEKgIoIA2UkiAEKgI4kjgCCCAHIAQqAgAgCZQgBCoCECAKlJIgBCoCICALlJI4AgwgByAEKgIEIAmUIAQqAhQgCpSSIAQqAiQgC5SSOAIQIAcgBCoCCCAJlCAEKgIYIAqUkiAEKgIoIAuUkjgCFCAFQQFqIQUMAQsLC/0FAgh/DH0DQCABIAdKBEAgBCAHQQR0aiIIIAAgB0EYbGoiCSoCACAJKgIEIxWTQ1yPwj6UkyMHlUMAAAA/kiMGsiIPlDgCACAIIAkqAgggCSoCBCMVk0O4HoU+lJMjB5VDAAAAP5IgD5Q4AgQgCCAJKgIEOAIIIAggBUEASAR9QwA8HMYFIAkgBUECdGoqAgALOAIMIAdBAWohBwwBCwtBACEHA0AgAyAHSgRAIAQgAiAHQQFqQQJ0aigCAEEEdGohDCAEIAIgB0ECakECdGooAgBBBHRqIQ0CQCAGIAQgAiAHQQJ0aigCAEEEdGoiDioCDF0EfyAGIAwqAgxdBUEACwR/IAYgDSoCDF0FQQALDQAgDCoCACITIA4qAgAiEZMgDSoCBCIUIA4qAgQiGZMiD5QgDSoCACIVIBGTIAwqAgQiEiAZk5STIhCLQwrXozxdDQAgEyAVliARlkMAAAC/ko38ACIAQQAgAEEAThshASMGQQFrIgAgEyAVlyARl0MAAAC/ko78ACIIIAAgCEgbIQkgACASIBSXIBmXQwAAAL+SjvwAIgggACAISBshCiAPQwAAgD8gEJUiFpQhFyAZIBKTIBaUIRggEiAUliAZlkMAAAC/ko38ACIAQQAgAEEAThshCANAIAggCkwEQCABskMAAAA/kiARkyIPIBQgGZOUIAiyQwAAAD+SIBmTIhogFSARk5STIBaUIRAgEyARkyAalCASIBmTIA+UkyAWlCEPIAEhAANAIAAgCUwEQAJAIBBDAAAAAF1DAACAPyAQkyAPkyIaQwAAAABdciAPQwAAAABdcg0AIAVBAE4EfyAaIA4qAgyUIBAgDCoCDJSSIA8gDSoCDJSSIAZeBUEACw0AIBogDioCCJQgECAMKgIIlJIgDyANKgIIlJIiGiMFIAgjBmwgAGpBAnRqIgsqAgBeBEAgCyAaOAIACwsgAEEBaiEAIBAgF5IhECAPIBiSIQ8MAQsLIAhBAWohCAwBCwsLIAdBA2ohBwwBCwsL+wYDBX8CfAF+IAGLQwAAAEBfBEAgAUMAAABAWwRAIAAgAJQPCyABQwAAAD9bBEAgAJGLQwAAgH8gAEMAAID/XBsPCyABQwAAgL9bBEBDAACAPyAAlQ8LIAFDAACAP1sEQCAADwsgAUMAAAAAWwRAQwAAgD8PCwsCfSABvCIGQQF0IgRBAWtB////d08iBSAAvCICQYCAgARrQYCAgPgHT3IEQCAFBEBDAACAPyAERQ0CGkMAAMB/IAJBgICA/ANGDQIaIAAgAZIgBEGAgIB4SyACQQF0IgJBgICAeEtyDQIaQwAAwH8gAkGAgID4B0YNAhpDAAAAACAGQR92RSACQYCAgPgHSUYNAhogASABlAwCCyACQQF0QQFrQf///3dPBEBDAACAPyAAIACUIgCMIAAgAkEfdgR/An9BACAGQRd2Qf8BcSICQf8ASQ0AGkECIAJBlgFLDQAaQQAgBkEBQZYBIAJrdCICQQFrcQ0AGkEBIAIgBnENABpBAgtBAUYFQQALGyIAlSAAIAZBAEgbDAILIAJBAEgEQAJ/QQAgBkEXdkH/AXEiA0H/AEkNABpBAiADQZYBSw0AGkEAIAZBAUGWASADa3QiA0EBa3ENABpBASADIAZxDQAaQQILIgNFBEAgACAAkyIAIACVDAMLQYCABEEAIANBAUYbIQMgAkH/////B3EhAgsgAkGAgIAESQRAIABDAAAAS5S8Qf////8HcUGAgIDcAGshAgsLIAIgAkGAgMz5A2siAkGAgIB8cSIEa767IAJBE3ZBD3FBBHRBgAhqIgIrAwCiRAAAAAAAAPC/oCIHIAeiIQggAbsgB0QLbknJFnbSP6JEesZ1oGkZ17+gIAggCKKiIAdEK7gqZUcV9z+iIAIrAwggBEEXdbegoCAHRN26p2wKx94/okTI9r5IRxXnv6AgCKKgoKIiB71CL4hC//8Dg0K/gQJaBEBDAACA/0MAAIB/IAMbIAdEcdXR////X0BkDQEaQwAAAIBDAAAAACADGyAHRAAAAAAAwGLAZQ0BGgsgB0QAAAAAAADoQqAiCL0hCSAHIAhEAAAAAAAA6MKgoSIHRNZSDP9CLuY/okQAAAAAAADwP6AgB0SUI5FL+GqsP6JE88T6UM6/zj+gIAcgB6KioCAJp0EfcUEDdEGACmopAwAgCSADrXxCL4Z8v6K2CwvKFgIVfQl/IAZB/wFxsyEUIAZBCHZB/wFxsyETIAZBEHZB/wFxsyESA0AgAiAtSgRAIAAgLUEYbGoiKyoCACEkICsqAgwhIyArKgIQISIgKyoCFCEhQwAAgD8gJCMIkyIZIxGUICsqAgQiGCMJkyIWIxKUkiArKgIIIhcjCpMiFSMTlJIiEUMK1yM8l5UhICAFIC1BBXRqIiojALJDAAAAP5QgGSMLlCAWIwyUkiAVIw2UkiMUlCAglJI4AgAgKiMBskMAAAA/lCAZIw6UIBYjD5SSIBUjEJSSIxSUICCUkzgCBCAqQwAAgL8gICARQylcDz1dGzgCCCAjIBmMQwAAgD8gGSAZlCAWIBaUkiAVIBWUkpFDbxKDOpeVIhGUIh+UICIgFowgEZQiHpSSICEgFYwgEZQiHZSSiyEcICJDAAAAP5RDAAAAP5JDPQpXPpRDSOH6PpIhGyAjQw4tsj6UICJD5/tpP5SSICFDIbByPpSSQwAAAACXQ/Yo3D6UIRoCfSAYQ65HYT2SIRZDAAAAACAXIBgjFZMiFUO4HoU+lJMjB5VDAAAAP5IjBrIiEZT8ACIpICQgFUNcj8I+lJMjB5VDAAAAP5IgEZT8ACIockEASCAoIwZOciApIwZOcg0AGkMAAIA/QwAAAAAgFiMFICkjBmwgKGpBAnRqKgIAXRsLIREgKEEBaiEnIClBAWshJiApQQFqIQZDAACAPyARIBGSIChBAWsiLCApckEASCAsIwZOciApIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAWIwUgKSMGbCAsakECdGoqAgBdGwuSICcgKXJBAEggJyMGTnIgKSMGTnIEfUMAAAAABUMAAIA/QwAAAAAgFiMFICkjBmwgJ2pBAnRqKgIAXRsLkiAmIChyQQBIICgjBk5yICYjBk5yBH1DAAAAAAVDAACAP0MAAAAAIBYjBSAmIwZsIChqQQJ0aioCAF0bC5IgBiAockEASCAoIwZOciAGIwZOcgR9QwAAAAAFQwAAgD9DAAAAACAWIwUgBiMGbCAoakECdGoqAgBdGwuSICYgLHJBAEggLCMGTnIgJiMGTnIEfUMAAAAABUMAAIA/QwAAAAAgFiMFICYjBmwgLGpBAnRqKgIAXRsLkiAGICdyQQBIICcjBk5yIAYjBk5yBH1DAAAAAAVDAACAP0MAAAAAIBYjBSAGIwZsICdqQQJ0aioCAF0bC5JDAAAAPpRDFK4HP5STIRkgIyAflCAiIB6UkiAhIB2UkiIRIBGSIhggI5QgH5MhFyAjIB9DDi2yPpIiFpQgIiAeQ+f7aT+SIhWUkiAhIB1DIbByPpIiEZSSQwAAgD8gFiAWlCAVIBWUkiARIBGUkpFDCtcjPJeVlEMAAAAAl0MAAIA/lkMAAIA/IAiTQwAAcEKUQwAAAEGSEAYgB0MAAFBClEMAAKhBkpQgGZRDAACAPyAYICKUIB6TIhZDZmYmv5KLIAhDexSuPpRDAACAPpKVk0MAAAAAl0MAAIA/liIRIBGUQ4XrET+UQwAAgD8gF0N7FC4/lCAYICGUIB2TIhVD46U7P5SSQ3sULr6SiyAIQ6RwvT6UQz0KVz6SlZNDAAAAAJdDAACAP5YgFkOamVk/lEOamRk/kkMAAAAAl0MAAIA/lkMpXA8/lEOuR+E+kpQiESARlEPsUTg/lJJDAACAPyAXQz0KVz+UIBVDg8AKP5STQ3sUrj6SiyAIQ83MTD6UQ7geBT6SlZNDAAAAAJdDAACAP5YiESARlEP2KNw+lJIgB5RDAAC2QiAIQwAA+EGUk5SSIAdDAACoQZRDAACAQJJDAACAPyAcQwAAAACXQwAAgD+Wk0MAAEBAEAaUkiERIBsgGiAZlJIgI0PD9Wg/lCAiQzMzsz6UkiAhQwrXIz6UkkMAAAAAl0MpXA8+lJIgI0MpXE+/lCAiQ4/C9T6UkiAhQ3sUrj6Uk0MAAAAAl0M9Ctc9lJJDAACAPyAHQ83MzD2Uk5RDAACAPyAHQylcDz6UQ83MTD4gFpNDAAAAAJdDAACAP5aUk5QhJSAQBEBDMzNzPyElQwAAAAAhEQsgDQRAIBFDAACAPyAcQwAAAACXQwAAgD+Wk0MAAEBAEAZDAACQQZRDAACAQJKSIRELICogJTgCDCAqIBE4AhAgKiABBH0gASAtQQN0aioCACAglAVDAAAAAAs4AhQgKiABBH0gASAtQQF0QQFqQQJ0aioCACAglAVDAAAAAAs4AhggKiAOQQBIBH1DAAAAAAUgKyAOQQJ0aioCACAglAs4AhwgLUEBaiEtDAELCwNAIAQgLkoEQAJAIAUgAyAuQQFqQQJ0aigCAEEFdGoiKyoCCCIiQwAAAABfIAUgAyAuQQJ0aigCAEEFdGoiKioCCCIhQwAAAABfciAFIAMgLkECakECdGooAgBBBXRqIikqAggiIEMAAAAAX3INACArKgIAIh8gKioCACIekyApKgIEIh0gKioCBCIckyIIlCApKgIAIhsgHpMgKyoCBCIaIByTlJMiB4tDCtcjPV0NACAaIB2WIByWQwAAAL+SjfwAIgBBACAAQQBOGyIAIwFBAWsiAiAaIB2XIByXQwAAAL+SjvwAIgEgASACShsiKEogGyAfliAelkMAAAC/ko38ACIBQQAgAUEAThsiAiMAQQFrIgYgGyAflyAel0MAAAC/ko78ACIBIAEgBkobIidKcg0AIAhDAACAPyAHlSIZlCEYIBwgGpMgGZQhFwNAIAAgKEwEQCACskMAAAA/kiAekyIIIB0gHJOUIACyQwAAAD+SIByTIgcgGyAek5STIBmUISUgHyAekyAHlCAaIByTIAiUkyAZlCEkIAIhAQNAIAEgJ0wEQAJAICVDF7fRuF1DAACAPyAlkyAkkyIWQxe30bhdciAkQxe30bhdcg0AIBYgIZQgJSAilJIgJCAglJIiIyMDIAAjAGwgAWoiJkECdGoqAgBdDQAgDkEATgR/IBYgKioCHJQgJSArKgIclJIgJCApKgIclJIgDyAjlF4FQQALDQAgEyEIIBIhESAJBH0gCSALQQFrIhBDAACAPyAWICoqAhiUICUgKyoCGJSSICQgKSoCGJSSICOVkyALspT8ACIGIAYgEEobIgZBACAGQQBOGyAKbCAKQQFrIhAgFiAqKgIUlCAlICsqAhSUkiAkICkqAhSUkiAjlSAKspT8ACIGIAYgEEobIgZBACAGQQBOG2pBAnRqKAIAIgZBGHZB4ABJDQEgCCAGQQh2Qf8BcbNDAAB/Q5WUIQggESAGQRB2Qf8BcbNDAAB/Q5WUIREgFCAGQf8BcbNDAAB/Q5WUBSAUCyEHIA0EQCAIQx+Faz+UQwAAQEGSIQggEUMfhWs/lEMAAOBAkiERIAdDH4VrP5RDAACIQZIhBwsgDkEATgRAIAdDAABaQyAHk0NvEoM7IA8gFiAqKgIclCAlICsqAhyUkiAkICkqAhyUkiAjlZOTQwrXIzuVQwAAAACXQwAAgD+WQ2ZmJj+UIhWUkiEHIBFDAACGQiARkyAVlJIhESAIQwAABkMgCJMgFZSSIQgLICZBAnQiBiMCaiAHIBYgKioCDJQgJSArKgIMlJIgJCApKgIMlJIiFZQgFiAqKgIQlCAlICsqAhCUkiAkICkqAhCUkiIHkkMAAAAAl0MAAH9DlvwBQYCAgHhyIAggFZQgB5JDAAAAAJdDAAB/Q5b8AUEIdHIgESAVlCAHkkMAAAAAl0MAAH9DlvwBQRB0cjYCACMDIAZqICM4AgAjBCAGaiAMNgIACyABQQFqIQEgJSAYkiElICQgF5IhJAwBCwsgAEEBaiEADAELCwsgLkEDaiEuDAELCwvRDAIDfQd/QQJBByMBskMAACpDlfwAIgMgA0EHShsiAyADQQJIGyEFQQEhBANAIAQjAUEBa0gEQEEBIQMDQCADIwBBAWtIBEACQCMDIAQjAGwiBiADaiIHQQJ0aioCACIAQwAAAABfDQBDAACAPyAAlSIAIxSVIAWylCEBIAVBAXQhCEMAAIA/An1DAAAAACADIAVrIgkgBHJBAEggCSMATnIgBCMBTnINABpDAAAAACMDIAYgCWpBAnRqKgIAIgJDAAAAAF8NABpDAAAAACAAQwAAgD8gApWTIAGVIgJDZmamP18gAkMAAJhBYHINABogAkNmZqa/kkPsUbg+lEMAAAAAl0MAAIA/lkMAAJhBIAKTQ4/C9T2UQwAAAACXQwAAgD+WlAsCfUMAAAAAIAMgBWoiBiAEckEASCAGIwBOciAEIwFOcg0AGkMAAAAAIwMgBCMAbCAGakECdGoqAgAiAkMAAAAAXw0AGkMAAAAAIABDAACAPyAClZMgAZUiAkNmZqY/XyACQwAAmEFgcg0AGiACQ2Zmpr+SQ+xRuD6UQwAAAACXQwAAgD+WQwAAmEEgApNDj8L1PZRDAAAAAJdDAACAP5aUC5ICfUMAAAAAIAMgBCAFayIGckEASCADIwBOciAGIwFOcg0AGkMAAAAAIwMgBiMAbCADakECdGoqAgAiAkMAAAAAXw0AGkMAAAAAIABDAACAPyAClZMgAZUiAkNmZqY/XyACQwAAmEFgcg0AGiACQ2Zmpr+SQ+xRuD6UQwAAAACXQwAAgD+WQwAAmEEgApNDj8L1PZRDAAAAAJdDAACAP5aUC5ICfUMAAAAAIAMgBCAFaiIGckEASCADIwBOciAGIwFOcg0AGkMAAAAAIwMgBiMAbCADakECdGoqAgAiAkMAAAAAXw0AGkMAAAAAIABDAACAPyAClZMgAZUiAkNmZqY/XyACQwAAmEFgcg0AGiACQ2Zmpr+SQ+xRuD6UQwAAAACXQwAAgD+WQwAAmEEgApNDj8L1PZRDAAAAAJdDAACAP5aUC5ICfUMAAAAAIAQgCGsiBiADIAhrIglyQQBIIAkjAE5yIAYjAU5yDQAaQwAAAAAjAyAGIwBsIAlqQQJ0aioCACICQwAAAABfDQAaQwAAAAAgAEMAAIA/IAKVkyABIAGSlSICQ2Zmpj9fIAJDAACYQWByDQAaIAJDZmamv5JD7FG4PpRDAAAAAJdDAACAP5ZDAACYQSACk0OPwvU9lEMAAAAAl0MAAIA/lpQLAn1DAAAAACAEIAhqIgYgAyAIaiIJckEASCAJIwBOciAGIwFOcg0AGkMAAAAAIwMgBiMAbCAJakECdGoqAgAiAkMAAAAAXw0AGkMAAAAAIABDAACAPyAClZMgASABkpUiAkNmZqY/XyACQwAAmEFgcg0AGiACQ2Zmpr+SQ+xRuD6UQwAAAACXQwAAgD+WQwAAmEEgApNDj8L1PZRDAAAAAJdDAACAP5aUC5ICfUMAAAAAIAQgCGsiBiADIAhqIglyQQBIIAkjAE5yIAYjAU5yDQAaQwAAAAAjAyAGIwBsIAlqQQJ0aioCACICQwAAAABfDQAaQwAAAAAgAEMAAIA/IAKVkyABIAGSlSICQ2Zmpj9fIAJDAACYQWByDQAaIAJDZmamv5JD7FG4PpRDAAAAAJdDAACAP5ZDAACYQSACk0OPwvU9lEMAAAAAl0MAAIA/lpQLkgJ9QwAAAAAgBCAIaiIGIAMgCGsiCHJBAEggCCMATnIgBiMBTnINABpDAAAAACMDIAYjAGwgCGpBAnRqKgIAIgJDAAAAAF8NABpDAAAAACAAQwAAgD8gApWTIAEgAZKVIgBDZmamP18gAEMAAJhBYHINABogAENmZqa/kkPsUbg+lEMAAAAAl0MAAIA/lkMAAJhBIACTQ4/C9T2UQwAAAACXQwAAgD+WlAuSQxSuRz+UkkMxCCw9lJMiAENkO38/Xg0AIwIgB0ECdGoiBigCACEHIAYgACAHQf8BcbOUQwAAAACXQwAAf0OW/AFBgICAeHIgACAHQQh2Qf8BcbOUQwAAAACXQwAAf0OW/AFBCHRyIAAgB0EQdkH/AXGzlEMAAAAAl0MAAH9DlvwBQRB0cjYCAAsgA0EBaiEDDAELCyAEQQFqIQQMAQsLCwuJBAIAQYAIC4ACvvP4eexh9j8ZMJZbxv7evz2Ir0rtcfU/pPzUMmgL27+wEPDwOZX0P3u3HwqLQde/hQO4sJXJ8z97z20a6Z3Tv6VkiAwZDfM/Mbby85sd0L+gjgt7Il7yP/B6OxsdfMm/PzQaSkq78T+fPK+T4/nCv7rlivBYI/E/XI14v8tgub+nAJlBP5XwP85fR7adb6q/AAAAAAAA8D8AAAAAAAAAAKxHmv2MYO4/PfUkn8o4sz+gagIfs6TsP7qROFSpdsQ/5vxqVzYg6z/S5MRKC4TOPy2qoWPRwuk/HGXG8EUG1D/tQXgD5oboP/ifGyycjtg/YkhT9dxn5z/Me7FOpODcPwBBhgoL+gHwP3SFFdOw2e8/D4n5bFi17z9RWxLQAZPvP3tRfTy4cu8/qrloMYdU7z84YnVuejjvP+HeH/WdHu8/FbcxCv4G7z/LqTo3p/HuPyI0Ekym3u4/LYlhYAjO7j8nKjbV2r/uP4JPnVYrtO4/KVRI3Qer7j+FVTqwfqTuP807f2aeoO4/dF/s6HWf7j+HAetzFKHuPxPOTJmJpe4/26AqQuWs7j/lxc2wN7fuP5Dwo4KRxO4/XSU+sgPV7j+t01qZn+juP0de+/J2/+4/nFKF3ZsZ7z9pkO/cIDfvP4ek+9wYWO8/X5t7M5d87z/akKSir6TvP0BFblt20O8/");function Ml(){for(var i,t=new Uint8Array(123),e=25;e>=0;--e)t[48+e]=52+e,t[65+e]=e,t[97+e]=26+e;t[43]=62,t[47]=63;function n(d,w,S){for(var I,O,U=0,L=w,nt=S.length,m=w+(nt*3>>2)-(S[nt-2]=="=")-(S[nt-1]=="=");U<nt;U+=4)I=t[S.charCodeAt(U+1)],O=t[S.charCodeAt(U+2)],d[L++]=t[S.charCodeAt(U)]<<2|I>>4,L<m&&(d[L++]=I<<4|O>>2),L<m&&(d[L++]=O<<6|t[S.charCodeAt(U+3)]);return d}function r(d){n(i,1024,"vvP4eexh9j8ZMJZbxv7evz2Ir0rtcfU/pPzUMmgL27+wEPDwOZX0P3u3HwqLQde/hQO4sJXJ8z97z20a6Z3Tv6VkiAwZDfM/Mbby85sd0L+gjgt7Il7yP/B6OxsdfMm/PzQaSkq78T+fPK+T4/nCv7rlivBYI/E/XI14v8tgub+nAJlBP5XwP85fR7adb6q/AAAAAAAA8D8AAAAAAAAAAKxHmv2MYO4/PfUkn8o4sz+gagIfs6TsP7qROFSpdsQ/5vxqVzYg6z/S5MRKC4TOPy2qoWPRwuk/HGXG8EUG1D/tQXgD5oboP/ifGyycjtg/YkhT9dxn5z/Me7FOpODcPw=="),n(i,1286,"8D90hRXTsNnvPw+J+WxYte8/UVsS0AGT7z97UX08uHLvP6q5aDGHVO8/OGJ1bno47z/h3h/1nR7vPxW3MQr+Bu8/y6k6N6fx7j8iNBJMpt7uPy2JYWAIzu4/Jyo21dq/7j+CT51WK7TuPylUSN0Hq+4/hVU6sH6k7j/NO39mnqDuP3Rf7Oh1n+4/hwHrcxSh7j8TzkyZiaXuP9ugKkLlrO4/5cXNsDe37j+Q8KOCkcTuP10lPrID1e4/rdNamZ/o7j9HXvvydv/uP5xShd2bGe8/aZDv3CA37z+HpPvcGFjvP1+bezOXfO8/2pCkoq+k7z9ARW5bdtDvPw==")}var a=new ArrayBuffer(16),l=new Int32Array(a),o=new Float32Array(a),c=new Float64Array(a);function h(d){return l[d]}function u(d,w){l[d]=w}function f(){return c[0]}function p(d){c[0]=d}function _(d,w,S){if(d=d>>>0,S=S>>>0,d+S>i.length)throw"trap: invalid memory.fill";i.fill(w,d,d+S)}function x(d){o[2]=d}function M(){return o[2]}function g(d){var w=new ArrayBuffer(2097152),S=new Int8Array(w),I=new Int16Array(w),O=new Int32Array(w),U=new Uint8Array(w),L=new Uint16Array(w),nt=new Uint32Array(w),m=new Float32Array(w),T=new Float64Array(w),z=Math.imul,s=Math.fround,mt=Math.abs,F=Math.clz32,R=Math.min,P=Math.max,tt=Math.floor,Q=Math.ceil,rt=Math.trunc,ht=Math.sqrt,it=1,ot=1,K=0,$=0,xt=0,gt=0,H=512,bt=s(10),Rt=s(0),Ot=s(0),Yt=s(0),j=s(0),ve=s(0),Lt=s(0),zt=s(0),Ct=s(0),re=s(0),Wt=s(0),A=s(0),y=s(0),Y=s(1),lt=s(0),ut=s(0),ft=s(0),It=s(.8999999761581421),_t=s(1.600000023841858);function Et(E,D,C,v,N){E=E|0,D=D|0,C=C|0,v=v|0,N=N|0,it=E,ot=D,K=C,$=v,xt=N}function Bt(E,D,C,v,N,k,X,V,et,pt,vt,Pt,Tt){E=s(E),D=s(D),C=s(C),v=s(v),N=s(N),k=s(k),X=s(X),V=s(V),et=s(et),pt=s(pt),vt=s(vt),Pt=s(Pt),Tt=s(Tt),Rt=E,Ot=D,Yt=C,j=v,ve=N,Lt=k,zt=X,Ct=V,re=et,Wt=pt,A=vt,y=Pt,Y=Tt}function Xt(E,D,C,v,N,k,X,V){E=E|0,D=D|0,C=s(C),v=s(v),N=s(N),k=s(k),X=s(X),V=s(V);var et=0;for(gt=E,H=D,bt=C,lt=v,ut=N,ft=k,It=X,_t=V;;){if((z(H,H)|0)>(et|0)){m[(et<<2)+E>>2]=-9999,et=et+1|0;continue}break}}function dt(){var E=s(0),D=s(0),C=0,v=s(0),N=0,k=s(0),X=0,V=0,et=0,pt=s(0),vt=0,Pt=0,Tt=s(0),qt=0,te=0,_e=0,oe=s(0),St=s(0),Ft=s(0),Gt=s(0),Zt=s(0),$t=s(0),ee=s(0),se=s(0);for(C=z(it,ot)<<2,_($,0,C),_(xt,0,C);;){if((ot|0)>(_e|0)){for(E=s(ot|0),v=s(_e|0),St=s(s(s(s(E*s(.5))-v)+s(-.5))/Y),$t=s(v/E),te=0;;){if((it|0)>(te|0)){if(E=s(te|0),v=s(it|0),D=s(s(s(E+s(.5))-s(v*s(.5)))/Y),k=s(s(Wt+s(j*D))+s(zt*St)),Tt=s($t*s(8)),E=s(s(E/v)+s(-.5299999713897705)),v=s(s(E*E)*s(7.5)),oe=s(s(Tt+s(229))-v),E=oe,Ft=s(s(Tt+s(225))-v),v=s(s(A+s(ve*D))+s(Ct*St)),v<s(-.0010000000474974513)&Ot>lt){if(Gt=s(s(lt-Ot)/v),v=s(Rt+s(Gt*k)),k=s(s(v-ut)/s(P(s(It*s(1.1699999570846558)),s(.30000001192092896)))),Tt=s(Yt+s(Gt*s(s(y+s(Lt*D))+s(re*St)))),D=s(s(Tt-ft)/s(P(s(_t*s(1.1299999952316284)),s(.30000001192092896)))),D=s(R(s(P(s(s(1.1299999952316284)-s(s(s(k*k)+s(D*D))*s(.38999998569488525))),s(0))),s(1))),ee=s(D*D),se=E,D=s(bt*s(.5)),D>s(mt(Tt))&D>s(mt(v))){D=lt,E=s(D-lt),k=s(H|0),C=~~s(s(s(s(v-s(E*s(.3799999952316284)))/bt)+s(.5))*k),pt=lt,et=~~s(s(s(s(v-s(s(pt-lt)*s(.3799999952316284)))/bt)+s(.5))*k),Zt=lt,Pt=~~s(s(s(s(v-s(s(Zt-lt)*s(.3799999952316284)))/bt)+s(.5))*k),v=s(D+s(.029999999329447746)),N=~~s(s(s(s(Tt-s(E*s(.25999999046325684)))/bt)+s(.5))*k),D=s(0);e:{if((N|C)<0|(C|0)>=(H|0)|(N|0)>=(H|0))break e;D=v<m[gt+(C+z(N,H)<<2)>>2]?s(1):s(0)}X=C+3|0,V=N-3|0,vt=N+3|0,D=s(D+D),qt=C-3|0,(qt|N)<0|(qt|0)>=(H|0)|(N|0)>=(H|0)?E=s(0):E=v<m[gt+(qt+z(N,H)<<2)>>2]?s(1):s(0),D=s(D+E),(N|X)<0|(X|0)>=(H|0)|(N|0)>=(H|0)?E=s(0):E=v<m[gt+(X+z(N,H)<<2)>>2]?s(1):s(0),D=s(D+E),(C|V)<0|(C|0)>=(H|0)|(V|0)>=(H|0)?E=s(0):E=v<m[gt+(C+z(V,H)<<2)>>2]?s(1):s(0),D=s(D+E),(C|vt)<0|(C|0)>=(H|0)|(H|0)<=(vt|0)?E=s(0):E=v<m[gt+(C+z(H,vt)<<2)>>2]?s(1):s(0),D=s(D+E),(V|qt)<0|(qt|0)>=(H|0)|(V|0)>=(H|0)?E=s(0):E=v<m[gt+(qt+z(V,H)<<2)>>2]?s(1):s(0),D=s(D+E),(X|vt)<0|(X|0)>=(H|0)|(H|0)<=(vt|0)?E=s(0):E=v<m[gt+(X+z(H,vt)<<2)>>2]?s(1):s(0),v=s(s(D+E)*s(.125)),D=s(pt+s(.029999999329447746)),C=~~s(s(s(s(Tt-s(s(pt-lt)*s(.25999999046325684)))/bt)+s(.5))*k),E=s(0);e:{if((C|et)<0|(et|0)>=(H|0)|(C|0)>=(H|0))break e;E=D<m[gt+(et+z(C,H)<<2)>>2]?s(1):s(0)}N=et+7|0,X=C-7|0,V=C+7|0,pt=s(E+E),vt=et-7|0,(vt|C)<0|(vt|0)>=(H|0)|(C|0)>=(H|0)?E=s(0):E=D<m[gt+(vt+z(C,H)<<2)>>2]?s(1):s(0),pt=s(pt+E),(C|N)<0|(N|0)>=(H|0)|(C|0)>=(H|0)?E=s(0):E=D<m[gt+(N+z(C,H)<<2)>>2]?s(1):s(0),pt=s(pt+E),(X|et)<0|(et|0)>=(H|0)|(X|0)>=(H|0)?E=s(0):E=D<m[gt+(et+z(X,H)<<2)>>2]?s(1):s(0),pt=s(pt+E),(V|et)<0|(et|0)>=(H|0)|(V|0)>=(H|0)?E=s(0):E=D<m[gt+(et+z(V,H)<<2)>>2]?s(1):s(0),pt=s(pt+E),(X|vt)<0|(vt|0)>=(H|0)|(X|0)>=(H|0)?E=s(0):E=D<m[gt+(vt+z(X,H)<<2)>>2]?s(1):s(0),pt=s(pt+E),(N|V)<0|(N|0)>=(H|0)|(V|0)>=(H|0)?E=s(0):E=D<m[gt+(N+z(V,H)<<2)>>2]?s(1):s(0),v=s(v+s(s(pt+E)*s(.125))),D=s(Zt+s(.029999999329447746)),C=~~s(s(s(s(Tt-s(s(Zt-lt)*s(.25999999046325684)))/bt)+s(.5))*k),E=s(0);e:{if((C|Pt)<0|(Pt|0)>=(H|0)|(C|0)>=(H|0))break e;E=D<m[gt+(Pt+z(C,H)<<2)>>2]?s(1):s(0)}et=Pt+11|0,N=C-11|0,X=C+11|0,k=s(E+E),V=Pt-11|0,(V|C)<0|(V|0)>=(H|0)|(C|0)>=(H|0)?E=s(0):E=D<m[gt+(V+z(C,H)<<2)>>2]?s(1):s(0),k=s(k+E),(C|et)<0|(et|0)>=(H|0)|(C|0)>=(H|0)?E=s(0):E=D<m[gt+(et+z(C,H)<<2)>>2]?s(1):s(0),k=s(k+E),(N|Pt)<0|(Pt|0)>=(H|0)|(N|0)>=(H|0)?E=s(0):E=D<m[gt+(Pt+z(N,H)<<2)>>2]?s(1):s(0),k=s(k+E),(X|Pt)<0|(Pt|0)>=(H|0)|(X|0)>=(H|0)?E=s(0):E=D<m[gt+(Pt+z(X,H)<<2)>>2]?s(1):s(0),k=s(k+E),(N|V)<0|(V|0)>=(H|0)|(N|0)>=(H|0)?E=s(0):E=D<m[gt+(V+z(N,H)<<2)>>2]?s(1):s(0),k=s(k+E),(X|et)<0|(et|0)>=(H|0)|(X|0)>=(H|0)?E=s(0):E=D<m[gt+(et+z(X,H)<<2)>>2]?s(1):s(0),E=s(s(v+s(s(k+E)*s(.125)))*s(.33333298563957214))}else E=s(0);v=s(s(E*s(s(39)-s(s(R(s(P(s(Gt*s(.02199999988079071)),s(0))),s(1)))*s(6))))+s(ee*s(31))),E=s(se-v),Ft=s(Ft-s(v*s(.9599999785423279))),oe=s(oe-v)}O[K+(z(it,_e)+te<<2)>>2]=~~s(R(s(P(E,s(0))),s(255)))>>>0|-16777216|~~s(R(s(P(oe,s(0))),s(255)))>>>0<<8|~~s(R(s(P(Ft,s(0))),s(255)))>>>0<<16,te=te+1|0;continue}break}_e=_e+1|0;continue}break}}function ie(E,D,C,v,N){E=E|0,D=D|0,C=C|0,v=v|0,N=N|0;for(var k=0,X=0,V=0,et=s(0),pt=s(0),vt=s(0),Pt=s(0),Tt=s(0),qt=s(0);;){if((v|0)>(X|0)){k=z(X,12),V=k+E|0,et=m[V>>2],k=D+k|0,pt=m[k>>2],vt=m[k+4>>2],Pt=m[k+8>>2],k=z(X,24)+C|0,Tt=m[V+4>>2],qt=m[V+8>>2],m[k>>2]=s(s(s(m[N>>2]*et)+s(m[N+16>>2]*Tt))+s(m[N+32>>2]*qt))+m[N+48>>2],m[k+4>>2]=s(s(s(m[N+4>>2]*et)+s(m[N+20>>2]*Tt))+s(m[N+36>>2]*qt))+m[N+52>>2],m[k+8>>2]=s(s(s(m[N+8>>2]*et)+s(m[N+24>>2]*Tt))+s(m[N+40>>2]*qt))+m[N+56>>2],m[k+12>>2]=s(s(m[N>>2]*pt)+s(m[N+16>>2]*vt))+s(m[N+32>>2]*Pt),m[k+16>>2]=s(s(m[N+4>>2]*pt)+s(m[N+20>>2]*vt))+s(m[N+36>>2]*Pt),m[k+20>>2]=s(s(m[N+8>>2]*pt)+s(m[N+24>>2]*vt))+s(m[N+40>>2]*Pt),X=X+1|0;continue}break}}function Z(E,D,C,v,N,k,X){E=E|0,D=D|0,C=C|0,v=v|0,N=N|0,k=k|0,X=s(X);for(var V=0,et=s(0),pt=0,vt=s(0),Pt=0,Tt=0,qt=s(0),te=s(0),_e=s(0),oe=0,St=s(0),Ft=0,Gt=s(0),Zt=s(0),$t=s(0),ee=s(0),se=0,he=0,b=s(0),B=s(0);;){if((D|0)>(pt|0)){Tt=(pt<<4)+N|0,V=z(pt,24)+E|0,vt=s(H|0),m[Tt>>2]=s(s(s(m[V>>2]-s(s(m[V+4>>2]-lt)*s(.3799999952316284)))/bt)+s(.5))*vt,m[Tt+4>>2]=s(s(s(m[V+8>>2]-s(s(m[V+4>>2]-lt)*s(.25999999046325684)))/bt)+s(.5))*vt,m[Tt+8>>2]=m[V+4>>2],m[Tt+12>>2]=(k|0)<0?s(-9999):m[V+(k<<2)>>2],pt=pt+1|0;continue}break}for(pt=0;;){if((v|0)>(pt|0)){Tt=(O[(pt+1<<2)+C>>2]<<4)+N|0,V=(O[(pt+2<<2)+C>>2]<<4)+N|0,oe=(O[(pt<<2)+C>>2]<<4)+N|0;e:{if(m[Tt+12>>2]>X&m[oe+12>>2]>X&m[V+12>>2]>X||(Gt=m[Tt>>2],_e=m[oe>>2],Zt=m[V+4>>2],vt=m[oe+4>>2],qt=s(Zt-vt),$t=m[V>>2],St=m[Tt+4>>2],et=s(s(s(Gt-_e)*qt)-s(s($t-_e)*s(St-vt))),s(mt(et))<s(.019999999552965164)))break e;for(E=~~s(Q(s(s(R(s(R(Gt,$t)),_e))+s(-.5)))),D=(E|0)>=0?E:0,E=H-1|0,Pt=~~s(tt(s(s(P(s(P(Gt,$t)),_e))+s(-.5)))),se=(E|0)<(Pt|0)?E:Pt,Pt=~~s(tt(s(s(P(s(P(St,Zt)),vt))+s(-.5)))),he=(E|0)<(Pt|0)?E:Pt,ee=s(s(1)/et),b=s(qt*ee),B=s(s(vt-St)*ee),E=~~s(Q(s(s(R(s(R(St,Zt)),vt))+s(-.5)))),Pt=(E|0)>=0?E:0;;){if((Pt|0)<=(he|0)){for(et=s(s(s(D|0)+s(.5))-_e),te=s(s(s(Pt|0)+s(.5))-vt),qt=s(s(s(et*s(Zt-vt))-s(te*s($t-_e)))*ee),et=s(s(s(s(Gt-_e)*te)-s(s(St-vt)*et))*ee),E=D;;){if((E|0)<=(se|0)){te=s(s(s(1)-qt)-et);t:{if(qt<s(0)|te<s(0)|et<s(0)||((k|0)>=0?Ft=s(s(s(te*m[oe+12>>2])+s(qt*m[Tt+12>>2]))+s(et*m[V+12>>2]))>X:Ft=0,Ft))break t;te=s(s(s(te*m[oe+8>>2])+s(qt*m[Tt+8>>2]))+s(et*m[V+8>>2])),Ft=gt+(z(H,Pt)+E<<2)|0,te>m[Ft>>2]&&(m[Ft>>2]=te)}E=E+1|0,qt=s(qt+b),et=s(et+B);continue}break}Pt=Pt+1|0;continue}break}}pt=pt+3|0;continue}break}}function st(E,D){var C=0,v=0,N=s(0),k=0,X=0,V=0,et=0,pt=0,vt=0;if(s(mt(D))<=s(2)){if(D==s(2))return s(E*E);if(D==s(.5))return E!=s(-1/0)?s(mt(s(ht(E)))):s(1/0);if(D==s(-1))return s(s(1)/E);if(D==s(1))return E;if(D==s(0))return s(1)}X=(x(D),h(2)),C=X<<1,pt=C-1>>>0>=4278190079,v=(x(E),h(2));e:{if(pt|v-8388608>>>0>=2130706432){if(pt){if(N=s(1),!C||(N=s(NaN),(v|0)==1065353216)||(V=C>>>0>4278190080,C=v<<1,N=s(E+D),V|C>>>0>4278190080)||(N=s(NaN),(C|0)==2130706432)||(N=s(0),(!(X>>>31|0)|0)==(C>>>0<2130706432|0)))break e;N=s(D*D);break e}if((v<<1)-1>>>0>=4278190079){if(E=s(E*E),D=s(-E),v>>>31|0){v=X>>>23&255,C=0;t:{if(v>>>0<127||(C=2,v>>>0>150)||(v=1<<150-v,C=0,v-1&X)||(C=1,v&X))break t;C=2}v=(C|0)==1}else v=0;E=v?D:E,N=(X|0)<0?s(s(1)/E):E;break e}if((v|0)<0){V=X>>>23&255,C=0;t:{if(V>>>0<127||(C=2,V>>>0>150)||(V=1<<150-V,C=0,V-1&X)||(C=1,X&V))break t;C=2}if(!C){E=s(E-E),N=s(E/E);break e}V=(C|0)==1?65536:0,v=v&2147483647}v>>>0<8388608&&(v=(x(s(E*s(8388608))),(h(2)&2147483647)-192937984|0))}if(X=v,C=v-1060306944|0,v=C&-8388608,C=((C>>>19&15)<<4)+1024|0,k=(u(2,X-v|0),+M()*T[C>>3]+-1),et=k*k,k=+D*((k*.288457581109214+-.36092606229713164)*(et*et)+(k*1.4426950408774342+(T[C+8>>3]+ +(v>>23))+(k*.480898481472577+-.7213474675006291)*et)),p(+k),C=h(1)|0,h(0)|0,(C>>>15&65535)>>>0>=32959&&(N=s(V?-1/0:1/0),k>127.99999995700433||(N=s(V?-0:0),k<=-150)))break e;et=k+0xc00000000000,p(+et),h(1)|0,X=h(0)|0,k=k-(et+-0xc00000000000),k=k*.6931471806916203+1+(k*.05550361559341535+.2402284522445722)*(k*k),v=((X&31)<<3)+1280|0,pt=O[v>>2],vt=O[v+4>>2],C=X+V|0,X=0,v=X+pt|0,C=(C<<15)+vt|0,u(0,v|0),u(1,C|0),N=s(k*+f())}return N}function at(E,D,C,v,N,k,X,V,et,pt,vt,Pt,Tt,qt,te,_e,oe){E=E|0,D=D|0,C=C|0,v=v|0,N=N|0,k=k|0,X=X|0,V=s(V),et=s(et),pt=pt|0,vt=vt|0,Pt=Pt|0,Tt=Tt|0,qt=qt|0,te=te|0,_e=s(_e),oe=oe|0;var St=s(0),Ft=0,Gt=s(0),Zt=s(0),$t=s(0),ee=s(0),se=s(0),he=0,b=s(0),B=s(0),G=s(0),J=s(0),W=s(0),yt=0,wt=0,Dt=s(0),Nt=0,Ht=0,kt=0,Vt=s(0),ae=0,ye=0,me=s(0),De=s(0),ue=s(0),Jt=s(0),Zn=s(0),fe=s(0),en=s(0),Ii=s(0);for(ue=s((X&255)>>>0),Zn=s((X>>>8&255)>>>0),fe=s((X>>>16&255)>>>0);;){if((C|0)>(Nt|0)){wt=z(Nt,24)+E|0,Dt=m[wt>>2],B=m[wt+12>>2],$t=m[wt+16>>2],J=m[wt+20>>2],St=s(Dt-Rt),W=m[wt+4>>2],ee=s(W-Ot),Zt=m[wt+8>>2],se=s(Zt-Yt),b=s(s(s(St*Wt)+s(ee*A))+s(se*y)),G=s(s(1)/s(P(b,s(.009999999776482582)))),X=(Nt<<5)+k|0,m[X>>2]=s(s(it|0)*s(.5))+s(s(s(s(s(St*j)+s(ee*ve))+s(se*Lt))*Y)*G),m[X+4>>2]=s(s(ot|0)*s(.5))-s(s(s(s(s(St*zt)+s(ee*Ct))+s(se*re))*Y)*G),m[X+8>>2]=b<s(.03500000014901161)?s(-1):G,Gt=s(-St),St=s(s(1)/s(P(s(ht(s(s(s(St*St)+s(ee*ee))+s(se*se)))),s(.0010000000474974513)))),b=s(Gt*St),ee=s(s(-ee)*St),se=s(s(-se)*St),Vt=s(mt(s(s(s(B*b)+s($t*ee))+s(J*se)))),me=s(s(s(s($t*s(.5))+s(.5))*s(.20999999344348907))+s(.49000000953674316)),De=s(s(P(s(s(s(B*s(.3479999899864197))+s($t*s(.9139999747276306)))+s(J*s(.2370000034570694))),s(0)))*s(.4300000071525574)),St=s(W+s(.054999999701976776)),W=s(W-lt),Gt=s(s(s(Zt-s(W*s(.25999999046325684)))/bt)+s(.5)),Zt=s(H|0),he=~~s(Gt*Zt),Ft=~~s(s(s(s(Dt-s(W*s(.3799999952316284)))/bt)+s(.5))*Zt),Gt=s(0);e:{if((he|Ft)<0|(Ft|0)>=(H|0)|(he|0)>=(H|0))break e;Gt=St<m[gt+(Ft+z(he,H)<<2)>>2]?s(1):s(0)}Ht=Ft+1|0,yt=he-1|0,kt=he+1|0,Zt=s(Gt+Gt),ae=Ft-1|0,(he|ae)<0|(H|0)<=(ae|0)|(he|0)>=(H|0)?Gt=s(0):Gt=St<m[gt+(z(he,H)+ae<<2)>>2]?s(1):s(0),Zt=s(Zt+Gt),(he|Ht)<0|(Ht|0)>=(H|0)|(he|0)>=(H|0)?Gt=s(0):Gt=St<m[gt+(Ht+z(he,H)<<2)>>2]?s(1):s(0),Zt=s(Zt+Gt),(Ft|yt)<0|(Ft|0)>=(H|0)|(yt|0)>=(H|0)?Gt=s(0):Gt=St<m[gt+(Ft+z(yt,H)<<2)>>2]?s(1):s(0),Zt=s(Zt+Gt),(Ft|kt)<0|(Ft|0)>=(H|0)|(kt|0)>=(H|0)?Gt=s(0):Gt=St<m[gt+(Ft+z(kt,H)<<2)>>2]?s(1):s(0),Zt=s(Zt+Gt),(yt|ae)<0|(H|0)<=(ae|0)|(yt|0)>=(H|0)?Gt=s(0):Gt=St<m[gt+(z(yt,H)+ae<<2)>>2]?s(1):s(0),Gt=s(Zt+Gt),(Ht|kt)<0|(Ht|0)>=(H|0)|(kt|0)>=(H|0)?St=s(0):St=St<m[gt+(Ht+z(kt,H)<<2)>>2]?s(1):s(0),Gt=s(s(1)-s(s(s(Gt+St)*s(.125))*s(.5299999713897705))),St=s(s(s(B*b)+s($t*ee))+s(J*se)),St=s(St+St),Dt=s(s(St*B)-b),b=s(b+s(.3479999899864197)),W=s(ee+s(.9139999747276306)),Zt=s(se+s(.2370000034570694)),Zt=st(s(R(s(P(s(s(s(s(B*b)+s($t*W))+s(J*Zt))*s(s(1)/s(P(s(ht(s(s(s(b*b)+s(W*W))+s(Zt*Zt)))),s(.009999999776482582))))),s(0))),s(1))),s(s(s(s(1)-et)*s(60))+s(8))),ee=s(s(St*$t)-ee),b=s(R(s(P(s(s(1)-s(s(mt(s(ee+s(-.6499999761581421))))/s(s(et*s(.3400000035762787))+s(.25)))),s(0))),s(1))),St=s(s(St*J)-se),se=s(s(R(s(P(s(s(1)-s(s(mt(s(s(s(Dt*s(.6800000071525574))+s(St*s(.7329999804496765)))+s(-.17000000178813934))))/s(s(et*s(.3700000047683716))+s(.20999999344348907)))),s(0))),s(1)))*s(s(s(R(s(P(s(s(ee*s(.8500000238418579))+s(.6000000238418579)),s(0))),s(1)))*s(.5600000023841858))+s(.4399999976158142))),St=s(R(s(P(s(s(1)-s(s(mt(s(s(s(Dt*s(.8399999737739563))-s(St*s(.5419999957084656)))+s(.3400000035762787))))/s(s(et*s(.20000000298023224))+s(.12999999523162842)))),s(0))),s(1))),St=s(s(s(s(Zt*s(s(V*s(52))+s(21)))*Gt)+s(s(s(s(s(s(b*b)*s(.5699999928474426))+s(s(se*se)*s(.7200000286102295)))+s(s(St*St)*s(.4300000071525574)))*V)*s(s(91)-s(et*s(31)))))+s(s(s(V*s(21))+s(4))*st(s(s(1)-s(R(s(P(Vt,s(0))),s(1)))),s(3)))),$t=s(s(s(s(s(me+s(De*Gt))+s(s(P(s(s(s(B*s(.9100000262260437))+s($t*s(.3499999940395355)))+s(J*s(.1599999964237213))),s(0)))*s(.14000000059604645)))+s(s(P(s(s(s(B*s(-.8100000023841858))+s($t*s(.47999998927116394)))-s(J*s(.3400000035762787))),s(0)))*s(.10499999672174454)))*s(s(1)-s(V*s(.10000000149011612))))*s(s(1)-s(s(V*s(.14000000059604645))*s(R(s(P(s(s(.20000000298023224)-ee),s(0))),s(1)))))),oe&&($t=s(.949999988079071),St=s(0)),qt&&(St=s(St+s(s(st(s(s(1)-s(R(s(P(Vt,s(0))),s(1)))),s(3))*s(18))+s(4)))),m[X+12>>2]=$t,m[X+16>>2]=St,D?St=s(m[(Nt<<3)+D>>2]*G):St=s(0),m[X+20>>2]=St,D?St=s(m[((Nt<<1)+1<<2)+D>>2]*G):St=s(0),m[X+24>>2]=St,(te|0)<0?St=s(0):St=s(m[wt+(te<<2)>>2]*G),m[X+28>>2]=St,Nt=Nt+1|0;continue}break}for(;;){if((N|0)>(ye|0)){X=(O[(ye+1<<2)+v>>2]<<5)+k|0,me=m[X+8>>2],oe=(O[(ye<<2)+v>>2]<<5)+k|0,De=m[oe+8>>2],he=(O[(ye+2<<2)+v>>2]<<5)+k|0,Jt=m[he+8>>2];e:{if(me<=s(0)|De<=s(0)|Jt<=s(0)||(Gt=m[X>>2],ee=m[oe>>2],Dt=m[he+4>>2],J=m[oe+4>>2],V=s(Dt-J),W=m[he>>2],b=m[X+4>>2],et=s(s(s(Gt-ee)*V)-s(s(W-ee)*s(b-J))),s(mt(et))<s(.03999999910593033))||(E=~~s(Q(s(s(R(J,s(R(b,Dt))))+s(-.5)))),E=(E|0)>=0?E:0,D=ot-1|0,C=~~s(tt(s(s(P(J,s(P(b,Dt))))+s(-.5)))),Nt=(D|0)<(C|0)?D:C,D=~~s(Q(s(s(R(ee,s(R(W,Gt))))+s(-.5)))),C=(D|0)>=0?D:0,D=it-1|0,Ft=~~s(tt(s(s(P(ee,s(P(W,Gt))))+s(-.5)))),wt=(D|0)<(Ft|0)?D:Ft,(E|0)>(Nt|0)|(C|0)>(wt|0)))break e;for(Vt=s(s(1)/et),en=s(V*Vt),Ii=s(s(J-b)*Vt);;){if((E|0)<=(Nt|0)){for(V=s(s(s(C|0)+s(.5))-ee),et=s(s(s(E|0)+s(.5))-J),$t=s(s(s(V*s(Dt-J))-s(et*s(W-ee)))*Vt),B=s(s(s(s(Gt-ee)*et)-s(s(b-J)*V))*Vt),D=C;;){if((D|0)<=(wt|0)){G=s(s(s(1)-$t)-B);t:{if($t<s(-9999999747378752e-20)|G<s(-9999999747378752e-20)|B<s(-9999999747378752e-20)||(se=s(s(s(G*De)+s($t*me))+s(B*Jt)),Ht=z(it,E)+D|0,se<m[$+(Ht<<2)>>2])||((te|0)>=0?Ft=s(s(s(G*m[oe+28>>2])+s($t*m[X+28>>2]))+s(B*m[he+28>>2]))>s(_e*se):Ft=0,Ft))break t;if(et=Zn,St=fe,pt){if(Ft=Pt-1|0,yt=~~s(s(s(1)-s(s(s(s(G*m[oe+24>>2])+s($t*m[X+24>>2]))+s(B*m[he+24>>2]))/se))*s(Pt|0)),Ft=(Ft|0)<(yt|0)?Ft:yt,kt=z((Ft|0)>=0?Ft:0,vt),Ft=vt-1|0,yt=~~s(s(s(s(s(G*m[oe+20>>2])+s($t*m[X+20>>2]))+s(B*m[he+20>>2]))/se)*s(vt|0)),Ft=(Ft|0)<(yt|0)?Ft:yt,Ft=O[(kt+((Ft|0)>=0?Ft:0)<<2)+pt>>2],Ft>>>24>>>0<96)break t;et=s(et*s(s((Ft>>>8&255)>>>0)/s(255))),St=s(St*s(s((Ft>>>16&255)>>>0)/s(255))),V=s(ue*s(s((Ft&255)>>>0)/s(255)))}else V=ue;qt&&(et=s(s(et*s(.9200000166893005))+s(12)),St=s(s(St*s(.9200000166893005))+s(7)),V=s(s(V*s(.9200000166893005))+s(17))),(te|0)>=0&&(Zt=s(s(R(s(P(s(s(s(.004000000189989805)-s(_e-s(s(s(s(G*m[oe+28>>2])+s($t*m[X+28>>2]))+s(B*m[he+28>>2]))/se)))/s(.0024999999441206455)),s(0))),s(1)))*s(.6499999761581421)),V=s(V+s(s(s(218)-V)*Zt)),St=s(St+s(s(s(67)-St)*Zt)),et=s(et+s(s(s(134)-et)*Zt))),Ft=Ht<<2,Zt=V,V=s(s(s(G*m[oe+12>>2])+s($t*m[X+12>>2]))+s(B*m[he+12>>2])),G=s(s(s(G*m[oe+16>>2])+s($t*m[X+16>>2]))+s(B*m[he+16>>2])),O[Ft+K>>2]=~~s(R(s(P(s(s(Zt*V)+G),s(0))),s(255)))>>>0|-16777216|~~s(R(s(P(s(s(et*V)+G),s(0))),s(255)))>>>0<<8|~~s(R(s(P(s(s(St*V)+G),s(0))),s(255)))>>>0<<16,m[Ft+$>>2]=se,O[Ft+xt>>2]=Tt}D=D+1|0,$t=s($t+en),B=s(B+Ii);continue}break}E=E+1|0;continue}break}}ye=ye+3|0;continue}break}}function ct(){var E=s(0),D=s(0),C=0,v=s(0),N=0,k=s(0),X=0,V=0,et=0,pt=s(0),vt=0,Pt=0,Tt=s(0);for(N=~~s(s(ot|0)/s(170)),N=(N|0)>7?7:N,vt=(N|0)<2?2:N,V=1;;){if((ot-1|0)>(V|0)){for(N=1;;){if((it-1|0)>(N|0)){et=z(it,V),Pt=et+N|0,E=m[$+(Pt<<2)>>2];e:{if(E<=s(0))break e;pt=s(s(1)/E),k=s(s(pt/Y)*s(vt|0)),X=vt<<1,C=N-vt|0,D=s(0);t:{if((C|V)<0|(C|0)>=(it|0)|(ot|0)<=(V|0)||(E=m[$+(C+et<<2)>>2],D=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/k),D=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;D=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}C=N+vt|0,v=s(0);t:{if((C|V)<0|(C|0)>=(it|0)|(ot|0)<=(V|0)||(E=m[$+(C+z(it,V)<<2)>>2],v=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/k),v=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;v=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}v=s(D+v),C=V-vt|0,D=s(0);t:{if((C|N)<0|(it|0)<=(N|0)|(C|0)>=(ot|0)||(E=m[$+(z(C,it)+N<<2)>>2],D=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/k),D=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;D=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}v=s(v+D),C=V+vt|0,D=s(0);t:{if((C|N)<0|(it|0)<=(N|0)|(C|0)>=(ot|0)||(E=m[$+(z(C,it)+N<<2)>>2],D=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/k),D=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;D=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}Tt=s(v+D),C=V-X|0,et=N-X|0,D=s(0);t:{if((C|et)<0|(et|0)>=(it|0)|(C|0)>=(ot|0)||(E=m[$+(et+z(C,it)<<2)>>2],D=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/s(k+k)),D=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;D=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}C=V+X|0,et=N+X|0,v=s(0);t:{if((C|et)<0|(et|0)>=(it|0)|(C|0)>=(ot|0)||(E=m[$+(et+z(C,it)<<2)>>2],v=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/s(k+k)),v=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;v=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}v=s(D+v),C=V-X|0,et=N+X|0,D=s(0);t:{if((C|et)<0|(et|0)>=(it|0)|(C|0)>=(ot|0)||(E=m[$+(et+z(C,it)<<2)>>2],D=s(0),E<=s(0))||(E=s(s(pt-s(s(1)/E))/s(k+k)),D=s(0),E<=s(1.2999999523162842)|E>=s(19)))break t;D=s(s(R(s(P(s(s(E+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-E)*s(.11999999731779099)),s(0))),s(1))))}v=s(v+D),C=V+X|0,X=N-X|0,D=s(0);t:{if((C|X)<0|(X|0)>=(it|0)|(C|0)>=(ot|0)||(E=m[$+(X+z(C,it)<<2)>>2],D=s(0),E<=s(0))||(k=s(s(pt-s(s(1)/E))/s(k+k)),D=s(0),k<=s(1.2999999523162842)|k>=s(19)))break t;D=s(s(R(s(P(s(s(k+s(-1.2999999523162842))*s(.36000001430511475)),s(0))),s(1)))*s(R(s(P(s(s(s(19)-k)*s(.11999999731779099)),s(0))),s(1))))}if(E=s(s(1)-s(s(Tt+s(s(v+D)*s(.7799999713897705)))*s(.041999999433755875))),E>s(.996999979019165))break e;C=K+(Pt<<2)|0,X=O[C>>2],O[C>>2]=~~s(R(s(P(s(E*s((X&255)>>>0)),s(0))),s(255)))>>>0|-16777216|~~s(R(s(P(s(E*s((X>>>8&255)>>>0)),s(0))),s(255)))>>>0<<8|~~s(R(s(P(s(E*s((X>>>16&255)>>>0)),s(0))),s(255)))>>>0<<16}N=N+1|0;continue}break}V=V+1|0;continue}break}}i=U,r(d);function At(){return w.byteLength/65536|0}function Ut(E){E=E|0;var D=At()|0,C=D+E|0;if(D<C&&C<65536){var v=new ArrayBuffer(z(C,65536)),N=new Int8Array(v);N.set(S),S=new Int8Array(v),I=new Int16Array(v),O=new Int32Array(v),U=new Uint8Array(v),L=new Uint16Array(v),nt=new Uint32Array(v),m=new Float32Array(v),T=new Float64Array(v),w=v,i=U}return D}return{output:Et,cam:Bt,initShadow:Xt,clear:dt,pose:ie,cast:Z,draw:at,finish:ct,memory:Object.create(Object.prototype,{grow:{value:Ut},buffer:{get:function(){return w}}})}}return g({})}async function Vp(){try{return(await WebAssembly.instantiate(yl,{})).instance.exports}catch{return Ml()}}async function Sl(i,t,e,n){let r=i.getContext("2d",{alpha:!1}),a=await Vp();if(!r)throw new Error("\u672A\u80FD\u521D\u59CB\u5316\u4E09\u7EF4\u7ED8\u56FE\u533A");let l=a.memory,o=65536;function c(R){if(!R)return 0;let P=o;return o=o+R+15&-16,o>l.buffer.byteLength&&l.grow(Math.ceil((o-l.buffer.byteLength)/65536)),P}function h(R,P){if(!R?.length)return 0;let tt=c(R.length*P.BYTES_PER_ELEMENT);return new P(l.buffer,tt,R.length).set(R),tt}let u=new Map;for(let[R,P]of e)try{let tt=document.createElement("canvas");tt.width=P.naturalWidth||P.width,tt.height=P.naturalHeight||P.height;let Q=tt.getContext("2d",{willReadFrequently:!0});Q.drawImage(P,0,0);let rt=Q.getImageData(0,0,tt.width,tt.height).data;u.set(R,{ptr:h(rt,Uint8Array),w:tt.width,h:tt.height})}catch{}let f=512,p=c(f*f*4),_=c(64),x=0,M=t.map(R=>{let P=R.object.geometry,tt=P.attributes.position.count,Q=R.baseColor;return x=Math.max(x,tt),{rec:R,n:tt,pos:h(P.attributes.position.array,Float32Array),nor:h(P.attributes.normal.array,Float32Array),uv:R.def.texture?h(P.attributes.uv?.array,Float32Array):0,idx:h(P.index.array,Uint32Array),count:P.index.count,world:c(tt*24),stamp:-1,color:Math.round(Q[0])|Math.round(Q[1])<<8|Math.round(Q[2])<<16,texture:u.get(R.def.texture)}}),g=c(x*32),d=o,w=0,S=0,I=0,O=0,U=0,L=0,nt="",m=40,T,z;function s(R,P){S=R,I=P,w<R*P&&(o=d,w=Math.ceil(R*P*1.07),O=c(w*4),U=c(w*4),L=c(w*4)),i.width=R,i.height=P,T=r.createImageData(R,P),z=l.buffer,a.output(R,P,O,U,L)}function mt(R,P){let tt=performance.now(),Q=P.interacting,rt=Q?Math.min(window.devicePixelRatio||1,1.25):Math.min(Math.max(window.devicePixelRatio||1,1.55),1.85),ht=Q?Math.max(135e3,Math.min(43e4,32e4*45/Math.max(29,m))):138e4,it=Math.min(rt,Math.sqrt(ht/(P.w*P.h))),ot=Math.max(2,Math.round(P.w*it)),K=Math.max(2,Math.round(P.h*it));(ot!==S||K!==I)&&s(ot,K);let $=R.matrixWorld.elements;a.cam($[12],$[13],$[14],$[0],$[1],$[2],$[4],$[5],$[6],-$[8],-$[9],-$[10],K*.5/Math.tan(R.fov*Math.PI/360));let xt=P.cut>0?"xyz".indexOf(P.axis):-1,gt=P.limit;if(nt!==P.shadowStamp){let H=n.getSize(P.tmp3),bt=n.getCenter(P.tmp4);a.initShadow(p,f,Math.max(14,2*(P.extent+3)),n.min.y-.009,bt.x,bt.z,H.x*.5,H.z*.5);for(let Rt of M)Rt.rec.group.visible&&(Rt.rec.group.userData.version!==Rt.stamp&&(new Float32Array(l.buffer,_,16).set(Rt.rec.group.matrix.elements),a.pose(Rt.pos,Rt.nor,Rt.world,Rt.n,_),Rt.stamp=Rt.rec.group.userData.version),Rt.rec.def.alpha||a.cast(Rt.world,Rt.n,Rt.idx,Rt.count,g,xt,gt));nt=P.shadowStamp}a.clear();for(let H of M){if(!H.rec.group.visible)continue;let bt=H.texture;a.draw(H.world,H.uv,H.n,H.idx,H.count,g,H.color,H.rec.def.metal??0,H.rec.def.rough??.5,bt?.ptr||0,bt?.w||0,bt?.h||0,H.rec.numeric,+(H.rec.part===P.selected),xt,gt,+!!H.rec.def.unlit)}Q||a.finish(),z!==l.buffer&&(T=r.createImageData(ot,K),z=l.buffer),T.data.set(new Uint8ClampedArray(l.buffer,O,ot*K*4)),r.putImageData(T,0,0),Q&&(m=m*.65+(performance.now()-tt)*.35)}function F(R,P){return R<0||P<0||R>=1||P>=1||!S?0:new Int32Array(l.buffer,L,S*I)[Math.floor(P*I)*S+Math.floor(R*S)]}return{render:mt,pick:F}}var Te=(i=0,t=0,e=0)=>new q(i,t,e),rn=(i,t,e)=>Math.min(e,Math.max(t,i)),Ma=[0,0,0],Gp={x:0,y:1,z:2},bl={detail:[.74,1.35,1.1],iso:[1,.205,.57],side:[1,.045,.005],front:[.003,.045,1],rear:[-.003,.045,-1],top:[.003,1,.002],back:[-1,.16,-.5]},Wp=["move","rotate","pivot"],Al=Math.PI/180;async function Sa(i,t){let e=await(t?t(i):i);if(!e)return null;if(typeof e=="string"||e instanceof URL){let n=new Image;return n.decoding="async",n.crossOrigin="anonymous",await new Promise((r,a)=>{n.onload=r,n.onerror=a,n.src=String(e)}),n}if(typeof Blob<"u"&&e instanceof Blob){if(globalThis.createImageBitmap)return await Sa(await createImageBitmap(e));let n=URL.createObjectURL(e);try{return await Sa(n)}finally{URL.revokeObjectURL(n)}}if(typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}return e}function Xp(i,t,e){let n=new Ji({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=Se,n.toneMapping=pa,n.toneMappingExposure=1.03,n.localClippingEnabled=!0,n.shadowMap.enabled=!0,n.shadowMap.type=fa,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let r=new Ai(n),a=new js,l=r.fromScene(a,.038);t.environment=l.texture,a.dispose(),r.dispose(),t.background=new Qt("#e0e2df"),t.fog=new Hs(14738143,.027);let o=new Gs(16775662,9803662,1.22),c=new Ti(16774371,3.1);c.position.set(5.3,10,4.4),c.target.position.set(0,2,0),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.camera.near=.1,c.shadow.camera.far=24,c.shadow.bias=-35e-5,c.shadow.normalBias=.014;let h=new Ti(15397887,1.6);h.position.set(-4,6,-4);let u=new Ti(16776436,1.15);u.position.set(8,3,1.4),t.add(o,c,c.target,h,u);let f=new ce(new bi(160,160),new In({color:15000540,roughness:.99,metalness:0,envMapIntensity:.26}));f.rotation.x=-Math.PI/2,f.position.y=e.min.y-.015,f.receiveShadow=!0,t.add(f);let p=document.createElement("canvas");p.width=128,p.height=128;let _=p.getContext("2d"),x=_.createRadialGradient(64,64,6,64,64,64);x.addColorStop(0,"rgba(34,39,38,.33)"),x.addColorStop(.51,"rgba(40,44,44,.27)"),x.addColorStop(1,"rgba(50,50,50,0)"),_.fillStyle=x,_.fillRect(0,0,128,128);let M=new Vs(p),g=e.getSize(Te()),d=e.getCenter(Te()),w=new ce(new bi(g.x*1.65,g.z*1.55),new Ln({map:M,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));w.rotation.x=-Math.PI/2,w.position.set(d.x,e.min.y-.012,d.z),t.add(w);let S="",I=0,O=0,U=0;return{render(L,nt){let m=Math.min(window.devicePixelRatio||1,2,Math.sqrt(27e5/Math.max(1,nt.w*nt.h)));if((I!==nt.w||O!==nt.h||U!==m)&&(n.setPixelRatio(m),n.setSize(nt.w,nt.h,!1),I=nt.w,O=nt.h,U=m),nt.shadowStamp!==S){let T=Math.max(4.6,nt.extent*.9);Object.assign(c.shadow.camera,{left:-T,right:T,top:T,bottom:-T}),c.shadow.camera.updateProjectionMatrix(),n.shadowMap.needsUpdate=!0,S=nt.shadowStamp,w.visible=nt.visibleCount>3}n.render(t,L)},dispose(){M.dispose(),f.geometry.dispose(),f.material.dispose(),w.geometry.dispose(),w.material.dispose(),l.dispose(),n.dispose()}}}function qp(i){let t=new Ei,e=new Map,n=[],r=[null],a=i.materials||{},l=new qe;for(let o of i.meshes||[]){if(!o.pos?.length||!o.idx?.length)continue;let c=o.part,h=a[o.mat]||{color:"#b1b2ad",rough:.6,metal:.1},u=e.get(c);u||(u=new En,u.matrixAutoUpdate=!1,u.name=c,u.userData={version:0,bounds:new qe,signature:"",numeric:r.length},e.set(c,u),r.push(c),t.add(u));let f=new gn;f.setAttribute("position",new we(o.pos instanceof Float32Array?o.pos:new Float32Array(o.pos),3)),f.setIndex(ArrayBuffer.isView(o.idx)?new we(o.idx,1):o.idx),o.nor?.length===o.pos.length?f.setAttribute("normal",new we(o.nor instanceof Float32Array?o.nor:new Float32Array(o.nor),3)):f.computeVertexNormals(),o.uv?.length===o.pos.length/3*2&&f.setAttribute("uv",new we(o.uv instanceof Float32Array?o.uv:new Float32Array(o.uv),2)),f.computeBoundingBox(),f.computeBoundingSphere(),u.userData.bounds.union(f.boundingBox),l.union(f.boundingBox);let p=new Qt(h.color||"#aaaaaa"),_=new In({color:p,roughness:rn(h.rough??.5,.08,1),metalness:rn(h.metal??.2,0,1),side:Ke,envMapIntensity:1.02,alphaTest:h.alpha?.34:0});h.texture&&(_.polygonOffset=!0,_.polygonOffsetFactor=-1,_.polygonOffsetUnits=-1);let x=new ce(f,_);x.name=c,x.userData.part=c,x.castShadow=!h.alpha,x.receiveShadow=!0,u.add(x);let M=p.clone().convertLinearToSRGB();n.push({object:x,group:u,part:c,numeric:u.userData.numeric,def:h,baseColor:[M.r*255,M.g*255,M.b*255]})}return l.isEmpty()&&(l.min.set(-.8,0,-1.6),l.max.set(.8,5.55,1.6)),{scene:t,groups:e,records:n,idsByIndex:r,base:l}}async function Yp(i,t,e={}){if(!i?.appendChild)throw new Error("\u7F3A\u5C11\u4E09\u7EF4\u89C6\u53E3\u5BB9\u5668");let{scene:n,groups:r,records:a,idsByIndex:l,base:o}=qp(t),c=new Ie(31,1,.025,180),h=[...new Set(a.map(Z=>Z.def.texture).filter(Boolean))],u=await Promise.all(h.map(async Z=>{try{return[Z,await Sa(Z,e.getImage)]}catch{return[Z,null]}})),f=new Map(u.filter(Z=>Z[1])),p=new Map,_=new WeakMap;for(let[Z,st]of f){let at=new ze(st);at.colorSpace=Se,at.anisotropy=4,at.needsUpdate=!0,p.set(Z,at)}let x=new je(Te(-1,0,0),0),M={value:new de(1,0,0,1e6)};for(let Z of a){let st=Z.object.material;st.map=p.get(Z.def.texture)||null,st.map&&(st.alphaTest=.32),st.clipShadows=!0,st.onBeforeCompile=at=>{at.uniforms.sdlSection=M,at.vertexShader=`varying vec3 sdlWorld;
`+at.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
sdlWorld=(modelMatrix*vec4(transformed,1.0)).xyz;`),at.fragmentShader=`varying vec3 sdlWorld; uniform vec4 sdlSection;
`+at.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float sdlDist=sdlSection.w-dot(sdlSection.xyz,sdlWorld); float sdlBand=1.0-smoothstep(0.0015,0.004,sdlDist); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.67,.24,.055),sdlBand*.72);`)}}function g(){let Z=document.createElement("canvas");return Object.assign(Z.style,{display:"block",width:"100%",height:"100%",touchAction:"none",userSelect:"none",cursor:"grab",outline:"none"}),Z.tabIndex=0,Z.setAttribute("role","img"),Z.setAttribute("aria-label","\u53EF\u65CB\u8F6C\u7684\u94BB\u673A\u4E09\u7EF4\u6A21\u578B\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C\u7B49\u53F7\u6216\u51CF\u53F7\u7F29\u653E\uFF0CHome \u590D\u4F4D\u3002"),Z}let d=g(),w,S="software";if(e.renderer!=="software"&&e.forceSoftware!==!0)try{(d.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"})||d.getContext("webgl",{antialias:!0,alpha:!1,powerPreference:"high-performance"}))&&(w=Xp(d,n,o),S="webgl")}catch(Z){e.onDiagnostic?.({stage:"webgl-initialization",error:Z}),d=g()}w||(d=g(),w=await Sl(d,a,f,o)),i.appendChild(d);let I=0,O=0,U=0,L=0,nt=!1,m=null,T=-1e5,z=Te(),s=new Qi(10,Math.PI*.47,1.1),mt=Te(),F=Te(),R=Te(),P=Te(),tt=new sn,Q=new Mi,rt=new xe,ht=new xe,it=new qs,ot={poses:{},visible:null,selected:null,cut:0,sectionAxis:"x"},K=1,$=5,xt=1/0,gt=r.size,H=o.clone(),bt=new Map,Rt=Z=>{let st=new qe,at=Z==null?null:new Set(typeof Z=="string"?[Z]:Z);for(let[ct,At]of r)At.visible&&(!at||at.has(ct))&&st.union(At.userData.bounds.clone().applyMatrix4(At.matrix));return st},Ot=Z=>{let st=[];for(let at of[Z.min.x,Z.max.x])for(let ct of[Z.min.y,Z.max.y])for(let At of[Z.min.z,Z.max.z])st.push(Te(at,ct,At));return st};function Yt(){c.position.copy(mt.setFromSpherical(s)).add(z),c.up.set(0,1,0),c.lookAt(z),c.updateMatrixWorld(),c.updateProjectionMatrix()}function j(){try{e.onChange?.()}catch(Z){console.warn("\u4E09\u7EF4\u89C2\u5BDF\u56DE\u8C03",Z)}}function ve(Z){if(nt)return;if(U=0,m){let at=rn((Z-m.start)/m.duration,0,1),ct=1-(1-at)**3;z.lerpVectors(m.from,m.to,ct),s.radius=Ri.lerp(m.r0,m.r1,ct),s.theta=Ri.lerp(m.t0,m.t1,ct),s.phi=Ri.lerp(m.p0,m.p1,ct),at>=1&&(m=null)}Yt();let st=!!(m||bt.size||performance.now()-T<135);w.render(c,{w:I,h:O,cut:ot.cut,axis:ot.sectionAxis,limit:xt,selected:ot.selected,shadowStamp:K,extent:$,visibleCount:gt,tmp3:R,tmp4:P,interacting:st}),j(),m&&Lt()}function Lt(){!nt&&!U&&I&&O&&(U=requestAnimationFrame(ve))}function zt(){T=performance.now(),clearTimeout(L),L=setTimeout(Lt,155),Lt()}function Ct(Z=null,st="iso",at=!0,ct=null){let At=Rt(Z);At.isEmpty()&&(At=Rt(null)),At.isEmpty()&&(At=o),ct&&(At=new qe(Te(...ct[0]),Te(...ct[1])));let Ut=st==="current"?Te().setFromSpherical(s).normalize():Te(...bl[st]||bl.iso).normalize(),E=At.getCenter(Te()),D=Te().crossVectors(Te(0,1,0),Ut).normalize(),C=Te().crossVectors(Ut,D).normalize(),v=.15,N=Math.tan(c.fov*Al*.5),k=N*c.aspect,X=new Set(typeof Z=="string"?[Z]:Z||[]),V=[];for(let[vt,Pt]of r)Pt.visible&&(!X.size||X.has(vt))&&V.push(...Ot(Pt.userData.bounds).map(Tt=>Tt.applyMatrix4(Pt.matrix)));(ct||!V.length)&&(V=Ot(At));let et=ct?1.09:Z?.length>22?1.12:Z?.length?1.22:1.13;for(let vt of V)vt.sub(E),v=Math.max(v,vt.dot(Ut)+et*Math.max(Math.abs(vt.dot(D))/k,Math.abs(vt.dot(C))/N));v=rn(v,.31,60);let pt=new Qi().setFromVector3(Ut);if(at&&I&&O){let vt=Ri.euclideanModulo(pt.theta-s.theta+Math.PI,Math.PI*2)-Math.PI;m={start:performance.now(),duration:425,from:z.clone(),to:E,r0:s.radius,r1:v,p0:s.phi,p1:pt.phi,t0:s.theta,t1:s.theta+vt},zt()}else m=null,z.copy(E),s.set(v,pt.phi,pt.theta),Yt(),Lt()}function re(Z){if(!Z||typeof Z!="object")return;let st=ot;ot={...ot,...Z},ot.cut=rn(Number(ot.cut)||0,0,1),ot.sectionAxis in Gp||(ot.sectionAxis="x");let at=!1;if("poses"in Z||"visible"in Z){let ct=ot.visible==null?null:new Set(ot.visible);gt=0;for(let[At,Ut]of r){let E=!ct||ct.has(At);Ut.visible!==E&&(Ut.visible=E,at=!0),E&&gt++;let D=ot.poses?.[At],C=D?Wp.map(X=>D[X]?.join(",")||"").join("|"):"";if(C===Ut.userData.signature)continue;Ut.userData.signature=C,Ut.userData.version++;let v=D?.pivot||Ma,N=D?.rotate||Ma,k=D?.move||Ma;Q.set(...N,"XYZ"),tt.setFromEuler(Q),rt.makeRotationFromQuaternion(tt),ht.makeTranslation(-v[0],-v[1],-v[2]),Ut.matrix.makeTranslation(v[0]+k[0],v[1]+k[1],v[2]+k[2]).multiply(rt).multiply(ht),Ut.matrixWorldNeedsUpdate=!0,at=!0}}if(at||st.cut!==ot.cut||st.sectionAxis!==ot.sectionAxis){H=Rt(null),H.isEmpty()&&(H=o.clone());let ct=ot.sectionAxis;xt=ot.cut>0?Ri.lerp(H.max[ct]+1e-4,H.min[ct]-1e-4,ot.cut):1e6,x.normal.set(0,0,0),x.normal[ct]=-1,x.constant=xt,M.value.set(-x.normal.x,-x.normal.y,-x.normal.z,xt);for(let At of a){let Ut=At.object.material;!!Ut.clippingPlanes?.length!=!!ot.cut&&(Ut.clippingPlanes=ot.cut?[x]:null,Ut.needsUpdate=!0)}$=Math.max(4,H.getSize(R).length()/2,Math.abs(H.min.x),Math.abs(H.max.x),Math.abs(H.min.z),Math.abs(H.max.z)),K++}if("selected"in Z&&st.selected!==ot.selected)for(let ct of a){let At=ct.object.material;ct.part===ot.selected?(At.emissive.set(16106120),At.emissiveIntensity=.12):(At.emissive.set(0),At.emissiveIntensity=0)}at||st.cut!==ot.cut?zt():Lt()}let Wt=0;function A(){let Z=i.getBoundingClientRect(),st=Math.round(Z.width),at=Math.round(Z.height);!st||!at||st===I&&at===O||(I=st,O=at,c.aspect=I/O,c.updateProjectionMatrix(),Wt?Math.min(c.aspect,1)<Math.min(Wt,1)&&(s.radius*=Math.min(Wt,1)/Math.min(c.aspect,1)):Ct(null,"iso",!1),Wt=c.aspect,Lt())}let y=null;globalThis.ResizeObserver?(y=new ResizeObserver(A),y.observe(i)):window.addEventListener("resize",A),A();function Y(Z){m=null,s.radius=rn(s.radius/(Number(Z)||1),.18,72),zt()}function lt(Z,st){s.theta-=Z*2*Math.PI/Math.max(460,I),s.phi=rn(s.phi-st*3.6/Math.max(360,O),.018,Math.PI-.022),zt()}function ut(Z,st){Yt();let at=c.matrixWorld.elements,ct=2*s.radius*Math.tan(c.fov*Al/2)/Math.max(1,O);z.addScaledVector(mt.set(at[0],at[1],at[2]),-Z*ct),z.addScaledVector(mt.set(at[4],at[5],at[6]),st*ct),zt()}function ft(Z,st){let at=d.getBoundingClientRect(),ct=(Z-at.left)/at.width,At=(st-at.top)/at.height;if(S==="software")return l[w.pick(ct,At)]??null;n.updateMatrixWorld(!0),Yt(),it.setFromCamera(new ne(2*ct-1,1-2*At),c);for(let Ut of it.intersectObjects(a.filter(E=>E.group.visible).map(E=>E.object),!1)){if(ot.cut>0&&Ut.point[ot.sectionAxis]>xt)continue;let E=Ut.object.material,D=E.map?.image;if(Ut.uv&&E.alphaTest&&D){if(!_.has(D))try{let v=document.createElement("canvas");v.width=D.naturalWidth||D.width,v.height=D.naturalHeight||D.height;let N=v.getContext("2d",{willReadFrequently:!0});N.drawImage(D,0,0),_.set(D,N.getImageData(0,0,v.width,v.height))}catch{_.set(D,null)}let C=_.get(D);if(C){let v=rn(Math.floor(Ut.uv.x*C.width),0,C.width-1),N=rn(Math.floor((1-Ut.uv.y)*C.height),0,C.height-1);if(C.data[4*(N*C.width+v)+3]/255<E.alphaTest)continue}}return Ut.object.userData.part}return null}let It=[];function _t(Z,st,at){d.addEventListener(Z,st,at),It.push([Z,st,at])}let Et=null,Bt=!1;_t("pointerdown",Z=>{if(!(Z.button>2)){if(m=null,bt.size||(Bt=!1),bt.set(Z.pointerId,{x:Z.clientX,y:Z.clientY,sx:Z.clientX,sy:Z.clientY,pan:Z.button!==0||Z.shiftKey,moved:!1}),bt.size===2){Bt=!0;let[st,at]=[...bt.values()];Et={x:(st.x+at.x)/2,y:(st.y+at.y)/2,d:Math.hypot(st.x-at.x,st.y-at.y)}}try{d.setPointerCapture?.(Z.pointerId)}catch{}d.style.cursor="grabbing"}}),_t("pointermove",Z=>{let st=bt.get(Z.pointerId);if(!st)return;let at=Z.clientX-st.x,ct=Z.clientY-st.y;if(st.x=Z.clientX,st.y=Z.clientY,Math.hypot(st.x-st.sx,st.y-st.sy)>4&&(st.moved=!0),bt.size>=2){let[At,Ut]=[...bt.values()],E={x:(At.x+Ut.x)/2,y:(At.y+Ut.y)/2,d:Math.hypot(At.x-Ut.x,At.y-Ut.y)};Et&&(ut(E.x-Et.x,E.y-Et.y),Et.d>2&&E.d>2&&Y(E.d/Et.d)),Et=E}else st.moved&&(st.pan||Z.shiftKey?ut(at,ct):lt(at,ct))});function Xt(Z,st){let at=bt.get(Z.pointerId);if(at){if(bt.delete(Z.pointerId),bt.size<2&&(Et=null),st&&!Bt&&!at.pan&&!at.moved){let ct=ft(Z.clientX,Z.clientY);ct!=null&&e.onPick?.(ct)}bt.size||(d.style.cursor="grab",Lt())}}_t("pointerup",Z=>Xt(Z,!0)),_t("pointercancel",Z=>Xt(Z,!1)),_t("lostpointercapture",Z=>Xt(Z,!1)),_t("contextmenu",Z=>Z.preventDefault()),_t("wheel",Z=>{Z.preventDefault(),Y(Math.exp(-rn(Z.deltaY*(Z.deltaMode===1?15:1),-300,300)*.0015))},{passive:!1}),_t("keydown",Z=>{let st=Z.key;["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","Home"].includes(st)&&(Z.preventDefault(),m=null,st==="Home"?Ct():st==="+"||st==="="?Y(1.16):st==="-"?Y(1/1.16):lt(st==="ArrowRight"?22:st==="ArrowLeft"?-22:0,st==="ArrowUp"?18:st==="ArrowDown"?-18:0))});function dt(Z,st){if(!Z)return{x:0,y:0,visible:!1};F.set(Z[0],Z[1],Z[2]);let at=st?r.get(st):null;at&&F.applyMatrix4(at.matrix);let ct=!ot.cut||F[ot.sectionAxis]<=xt;return F.project(c),{x:(F.x/2+.5)*I,y:(.5-F.y/2)*O,visible:ct&&(!at||at.visible)&&F.z>=-1&&F.z<=1&&Math.abs(F.x)<=1&&Math.abs(F.y)<=1}}function ie(){if(!nt){nt=!0,cancelAnimationFrame(U),clearTimeout(L),y?.disconnect(),y||window.removeEventListener("resize",A);for(let[Z,st,at]of It)d.removeEventListener(Z,st,at);w.dispose?.();for(let Z of a)Z.object.geometry.dispose(),Z.object.material.dispose();for(let Z of p.values())Z.dispose();d.remove()}}return{setState:re,focus:Ct,zoom:Y,project:dt,reset:()=>Ct(null,"iso",!0),dispose:ie,getMode:()=>S}}globalThis.RigView={create:Yp};})();
