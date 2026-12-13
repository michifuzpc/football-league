(()=>{var Xt=i=>document.querySelector(i),Kc="\xA1Gol Benchips! \u26BD As\xED se vive un penal en Football League. #ReadySetGo",Pp=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp8,opus","video/webm"];function Sh(i,e,t){let n=Xt("#transmission"),s=n.getContext("2d",{alpha:!1}),r=Xt("#publish"),o=Xt("#preview"),a=Xt("#downloadGoal"),c=Xt("#shareStatus"),l=Xt("#openGoal"),u=Xt("#shareGoal"),h,d,f,_=0;Xt("#caption").value=Kc,l.onclick=()=>{d&&(c.textContent="",r.showModal(),o.currentTime=0,o.play().catch(()=>{}))},Xt("#closeGoal").onclick=()=>r.close(),r.onclose=()=>o.pause(),Xt("#copyGoal").onclick=async()=>{try{await navigator.clipboard.writeText(Kc),c.textContent="Texto copiado"}catch{Xt("#caption").select(),c.textContent="Copia el texto seleccionado."}},u.onclick=async()=>{o.pause();let v={files:[d],text:Kc,title:"\xA1Gol Benchips!"};try{if(!navigator.canShare?.(v)){c.textContent="Este navegador no permite compartir archivos directamente. Descarga el video y copia el texto para publicarlo en tu red social.";return}await navigator.share(v),c.textContent="Video enviado al men\xFA de compartir. Confirma la publicaci\xF3n en la red elegida."}catch(g){c.textContent=g.name==="AbortError"?"Se cancel\xF3 el env\xEDo.":"Descarga el video y copia el texto para compartirlo manualmente."}};function b(v=!1){let g=h;g&&(h=null,g.keep=v,g.rec.state!=="inactive"&&g.rec.stop())}function m(){b(),Xt("#clipStatus").textContent="",n.hidden=!1,_=0;let v;try{let g=Pp.find(U=>MediaRecorder.isTypeSupported(U));v=n.captureStream(30);let y=t.recordTrack();y&&v.addTrack(y);let R=new MediaRecorder(v,{...g?{mimeType:g}:{},videoBitsPerSecond:45e5}),E={rec:R,keep:!1},P=[];R.ondataavailable=U=>{U.data.size&&P.push(U.data)},R.onerror=()=>{Xt("#clipStatus").textContent="Error al grabar el penal."},R.onstop=()=>{if(v.getTracks().forEach(I=>I.stop()),!E.keep)return;if(!P.length){Xt("#clipStatus").textContent="No se pudo guardar el gol.";return}let U=(R.mimeType||P[0].type).split(";")[0];d=new File(P,["Gol-Benchips."+(U==="video/mp4"?"mp4":"webm")],{type:U}),f&&URL.revokeObjectURL(f),f=URL.createObjectURL(d),o.src=a.href=f,a.download=d.name,l.hidden=!1,Xt("#clipStatus").textContent="Gol grabado"},R.start(),h=E}catch{v?.getTracks().forEach(g=>g.stop()),Xt("#clipStatus").textContent="Grabaci\xF3n no disponible en este navegador."}}function p(v,g,y,R,E="#061a32f5"){s.fillStyle=E,s.beginPath(),s.roundRect(v,g,y,R,14),s.fill()}function x(v,g,y,R,E="white"){s.font="bold "+R+"px Arial",s.fillStyle=E,s.textAlign="center",s.fillText(v,g,y)}function S(v,g,y,R,E){try{e.draw(s,v,g,y,R,E)}catch{x(v[0],g+R/2,y+E*.6,22,"#061a32")}}function M(v,g){if(g-_<30)return;_=g,s.drawImage(i,0,0,1280,720);let y=v.flight,R="#bcfa52";if(v.elapsed<0){p(305,503,670,173),x("PRAGMATIC Y HOLISTEC PRESENTAN EL PENAL",640,544,22,R),p(333,561,614,96,"white"),S(e.placements.anuncio[0],378,571,310,76),S(e.placements.anuncio[1],715,564,168,90);return}if(y.goal||(p(401,22,478,74),x("PENALES   "+v.count+" / 5     \xB7     GOLES   "+v.goals,640,67,25,R)),!y.result)return;y.goal&&(p(401,22,478,106),x("\xA1GOL!    "+v.goals+" / "+v.count,517,85,30,R),S(e.placements.gol[0],633,39,228,72)),p(232,488,816,180),x(y.goal?"\xA1Gol Benchips!":"Benchips \xB7 "+y.result,640,532,32,R),[["VELOCIDAD",y.kmh+" km/h"],["POTENCIA",Math.round(v.power*100)+" %"],["ZONA",y.zone||"Atajado"]].forEach(([P,U],I)=>{let D=[360,595,864][I];x(P,D,579,18,"#a9c6df"),x(U,D,622,I===2?25:30)})}function A(){b(),n.hidden=!0}return{start:m,stop:b,draw:M,hide:A}}var kn=i=>2.4-.14*i-.105*Math.sin(Math.PI*i/2.44),ki=(i,e)=>2.44+.22*(i/3.66)**4*e-.075*Math.sin(Math.PI*e);var Jc=(i,e,t)=>Math.max(e,Math.min(i,t));function Go(i,e,t){let n=e?1:-1;return{side:e,sign:n,line:t,x:i.x,y:i.y,d:(i.z-t)*n,vx:i.vx,vy:i.vy,vd:Math.abs(i.vz),impact:null}}function Th(i,e){return e<=0||e>=1.7?0:i.amplitude*Math.sin(14*e)*Math.exp(-4.2*e)*Math.min(1,(1.7-e)*5)}function ko(i,e,t){let n=i;if(!n.impact)for(let a=0;a<8;a++){let c=t/8;n.vy-=9.81*c,n.x+=n.vx*c,n.y+=n.vy*c,n.d+=n.vd*c,n.y<.15&&(n.y=.15,n.vy=Math.abs(n.vy)*.35);let l=Math.abs(n.x)>=3.66-.15,u=ki(n.x,Jc(n.d/kn(n.y),0,1)),h=n.y>=u-.15,d=n.d>=kn(n.y)-.15;if(!l&&!h&&!d)continue;let f=Math.hypot(n.vx,n.vy,n.vd)||1,_=Jc(f/30,.08,1.2),b=l?Math.sign(n.x)*3.66:n.x,m=h?u:n.y,p=d?kn(m):n.d,x=.52*n.vx/f+(l?.86*Math.sign(b):0),S=.42*n.vy/f+(h?.84:0),M=.72*n.vd/f+(d?.28:0),A=Math.hypot(x,S,M)||1;n.impact={x:b,y:m,d:p,nx:x/A,ny:S/A,nd:M/A,age:0,amplitude:1.45*_},n.x=Jc(b,-3.51,3.51),n.y=Math.min(m,u-.15),n.d=Math.min(p,kn(n.y)-.15);break}let s=n.x,r=n.y,o=n.d;if(n.impact){let a=n.impact;a.age+=t;let c=a.age,l=Th(a,Math.min(c,.215)),u=Math.max(0,c-.105),h=a.amplitude*(1-Math.exp(-u*3));s+=a.nx*(l-.48*h),r=Math.max(.15,r+a.ny*l-4.905*u**2),o=Math.max(.15,o+a.nd*(l-.69*h))}Object.assign(e,{x:s,y:r,z:n.line+n.sign*o})}function wh(i,e,t,n){if(!t){e.set(i);return}for(let s=0;s<i.length;s+=3){let r=i[s],o=i[s+1],a=-i[s+2],c=Math.hypot(n*r-t.x,o-t.y,a-t.d),l=t.age-c/13,u=Math.hypot(Math.abs(r)-3.66,o-ki(3.66,1),a-kn(ki(3.66,1))),h=Math.min(1,a/.5,o/.28,u/.46),d=Th(t,l)*Math.exp(-c*1.22)*h;e[s]=r+n*d*t.nx,e[s+1]=o+d*t.ny,e[s+2]=-a-d*t.nd}}function Ah(i,e,t,n){let s=15+t*19,r=11/s,o=(e-.15)/r+4.905*r+Math.max(0,t-.85)*6,a={x:0,y:.15,z:11,vx:i/r,vy:o,vz:-s},c=Math.round(3.6*Math.hypot(a.vx,a.vy,a.vz)),l="",u=null,h="";function d(f){if(u){ko(u,a,f);return}if(l==="Atajado"||a.z<-6)return;let _=a.z;if(a.x+=f*a.vx,a.z+=f*a.vz,a.y+=a.vy*f-4.905*f*f,a.vy-=9.81*f,a.y<.15&&(a.y=.15,a.vy=Math.abs(a.vy)*.45),_>.42&&a.z<=.42&&Math.abs(a.x-n*1.85)<1.1&&a.y<(n?1.85:2.12)){l="Atajado",a.z=.42;return}if(!l&&a.z<=-.15){let b=(-.15-a.z)/s,m=a.x-a.vx*b,p=a.y-a.vy*b-4.905*b*b;h=(m<-1.2?"Izquierda":m>1.2?"Derecha":"Centro")+" \xB7 "+(p>1.22?"Arriba":"Abajo"),Math.abs(m)<=3.51&&p<=2.29?(l="\xA1Gol!",u=Go(a,0,0)):l="Fuera"}}return{b:a,kmh:c,step:d,get result(){return l},get goal(){return u},get zone(){return h}}}var fd=0,Pl=1,pd=2;var mo=1,md=2,_r=3,si=0,on=1,Et=2,ws=0,xr=1,Dl=2,Ll=3,Ul=4,gd=5;var As=100,_d=101,xd=102,vd=103,yd=104,bd=200,Md=201,Sd=202,Td=203,Nl=204,Fl=205,wd=206,Ad=207,Ed=208,Rd=209,Cd=210,Id=211,Pd=212,Dd=213,Ld=214,ma=0,ga=1,_a=2,tr=3,xa=4,va=5,ya=6,ba=7,ka=0,Ud=1,Nd=2,ri=0,Ol=1,Bl=2,zl=3,Gl=4,kl=5,Zl=6,Vl=7,Ml="attached",Fd="detached",Hl=300,Es=301,vr=302,Za=303,Va=304,$n=1e3,Cn=1001,nr=1002,Mt=1003,Ha=1004;var Rs=1005;var Pt=1006,yr=1007;var Un=1008;var gn=1009,Wl=1010,Xl=1011,br=1012,Wa=1013,Yn=1014,wn=1015,jn=1016,Xa=1017,qa=1018,Cs=1020,ql=35902,Yl=35899,jl=1021,Kl=1022,Nn=1023,bi=1026,Di=1027,Ya=1028,ja=1029,Ji=1030,Ka=1031;var Ja=1033,go=33776,_o=33777,xo=33778,vo=33779,Qa=35840,$a=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,yo=37490,ac=37491,cc=37808,lc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,vc=37819,yc=37820,bc=37821,Mc=36492,Sc=36494,Tc=36495,wc=36283,Ac=36284,bo=36285,Ec=36286,Mo=2200,Rc=2201,Od=2202,ms=2300,gs=2301,fa=2302,Sl=2303,ds=2400,fs=2401,kr=2402,Cc=2500,Bd=2501,Jl=0,So=1,Mr=2,zd=3200;var To=0,Gd=1,Li="",tt="srgb",tn="srgb-linear",Zr="linear",it="srgb";var pa=7680;var kd=519,Zd=512,Vd=513,Hd=514,Ql=515,Wd=516,Xd=517,$l=518,eu=519,tu=35044,nu=35048;var iu="300 es",In=2e3,ir=2001;function Dp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=sr("canvas");return i.style.display="block",i}var Eh={},rr=null;function Vr(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function Yd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Yd(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Yd(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ps(...i){let e=i.join(" ");e in Eh||(Eh[e]=!0,Ee(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd={[ma]:ma,[_a]:ya,[xa]:xa,[tr]:va,[ga]:ga,[ya]:_a,[ba]:ba,[va]:tr},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=1234567,zr=Math.PI/180,_s=180/Math.PI;function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function su(i,e){return(i%e+e)%e}function Up(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Np(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function Fp(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function Op(i,e=1){return e-Math.abs(su(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kp(i,e){return i+Math.random()*(e-i)}function Zp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(Rh=i);let e=Rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hp(i){return i*zr}function Wp(i){return i*_s}function Xp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*f,a*u,a*l);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(i,e){if(e.constructor===Float32Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function au(i,e){if(e.constructor===Float32Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var an={DEG2RAD:zr,RAD2DEG:_s,generateUUID:oi,clamp:je,euclideanModulo:su,mapLinear:Up,inverseLerp:Np,lerp:Gr,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:zp,randInt:Gp,randFloat:kp,randFloatSpread:Zp,seededRandom:Vp,degToRad:Hp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:qp,floorPowerOfTwo:ru,setQuaternionFromProperEuler:Yp,normalize:au,denormalize:ou},Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],_=r[o+2],b=r[o+3];if(h!==b||c!==d||l!==f||u!==_){let m=c*d+l*f+u*_+h*b;m<0&&(d=-d,f=-f,_=-_,b=-b,m=-m);let p=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);p=Math.sin(p*x)/S,a=Math.sin(a*x)/S,c=c*p+d*a,l=l*p+f*a,u=u*p+_*a,h=h*p+b*a}else{c=c*p+d*a,l=l*p+f*a,u=u*p+_*a,h=h*p+b*a;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*f-l*d,e[t+1]=c*_+u*d+l*h-a*f,e[t+2]=l*_+u*f+a*d-c*h,e[t+3]=u*_-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*_,this._y=l*f*h-d*u*_,this._z=l*u*_+d*f*h,this._w=l*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+l*f*_,this._y=l*f*h-d*u*_,this._z=l*u*_-d*f*h,this._w=l*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-l*f*_,this._y=l*f*h+d*u*_,this._z=l*u*_+d*f*h,this._w=l*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-l*f*_,this._y=l*f*h+d*u*_,this._z=l*u*_-d*f*h,this._w=l*u*h+d*f*_;break;case"YZX":this._x=d*u*h+l*f*_,this._y=l*f*h+d*u*_,this._z=l*u*_-d*f*h,this._w=l*u*h-d*f*_;break;case"XZY":this._x=d*u*h-l*f*_,this._y=l*f*h-d*u*_,this._z=l*u*_+d*f*h,this._w=l*u*h+d*f*_;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new O,Ch=new At,Oe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],b=s[0],m=s[3],p=s[6],x=s[1],S=s[4],M=s[7],A=s[2],v=s[5],g=s[8];return r[0]=o*b+a*x+c*A,r[3]=o*m+a*S+c*v,r[6]=o*p+a*M+c*g,r[1]=l*b+u*x+h*A,r[4]=l*m+u*S+h*v,r[7]=l*p+u*M+h*g,r[2]=d*b+f*x+_*A,r[5]=d*m+f*S+_*v,r[8]=d*p+f*M+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,_=t*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(e,t)),this}rotate(e){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-e)),this}translate(e,t){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$c=new Oe,Ih=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let i={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tn]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),i}var Xe=jp();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=sr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kp=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var Jp=0,tl=new O,Dt=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Pt,o=Un,a=Nn,c=gn,l=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=oi(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Hl;Dt.DEFAULT_ANISOTROPY=1;var ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],_=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(f+1)/2,A=(p+1)/2,v=(u+d)/4,g=(h+b)/4,y=(_+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-_)*(m-_)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(h-b)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,_,b,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,_,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,_=a*u,b=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+_*l,t[5]=d-b*l,t[9]=-a*c,t[2]=b-d*l,t[6]=_+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,_=l*u,b=l*h;t[0]=d+b*a,t[4]=_*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=b+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,_=l*u,b=l*h;t[0]=d-b*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=b-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,_=a*u,b=a*h;t[0]=c*u,t[4]=_*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,_=a*c,b=a*l;t[0]=c*u,t[4]=b-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+_,t[10]=d-b*h}else if(e.order==="XZY"){let d=o*c,f=o*l,_=a*c,b=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,$p)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Zi.crossVectors(n,vn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Zi.crossVectors(n,vn)),Zi.normalize(),Zo.crossVectors(vn,Zi),s[0]=Zi.x,s[4]=Zo.x,s[8]=vn.x,s[1]=Zi.y,s[5]=Zo.y,s[9]=vn.y,s[2]=Zi.z,s[6]=Zo.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],b=n[6],m=n[10],p=n[14],x=n[3],S=n[7],M=n[11],A=n[15],v=s[0],g=s[4],y=s[8],R=s[12],E=s[1],P=s[5],U=s[9],I=s[13],D=s[2],z=s[6],V=s[10],B=s[14],ee=s[3],H=s[7],X=s[11],$=s[15];return r[0]=o*v+a*E+c*D+l*ee,r[4]=o*g+a*P+c*z+l*H,r[8]=o*y+a*U+c*V+l*X,r[12]=o*R+a*I+c*B+l*$,r[1]=u*v+h*E+d*D+f*ee,r[5]=u*g+h*P+d*z+f*H,r[9]=u*y+h*U+d*V+f*X,r[13]=u*R+h*I+d*B+f*$,r[2]=_*v+b*E+m*D+p*ee,r[6]=_*g+b*P+m*z+p*H,r[10]=_*y+b*U+m*V+p*X,r[14]=_*R+b*I+m*B+p*$,r[3]=x*v+S*E+M*D+A*ee,r[7]=x*g+S*P+M*z+A*H,r[11]=x*y+S*U+M*V+A*X,r[15]=x*R+S*I+M*B+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],b=e[7],m=e[11],p=e[15],x=c*f-l*d,S=a*f-l*h,M=a*d-c*h,A=o*f-l*u,v=o*d-c*u,g=o*h-a*u;return t*(b*x-m*S+p*M)-n*(_*x-m*A+p*v)+s*(_*S-b*A+p*g)-r*(_*M-b*v+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],b=e[13],m=e[14],p=e[15],x=t*a-n*o,S=t*c-s*o,M=t*l-r*o,A=n*c-s*a,v=n*l-r*a,g=s*l-r*c,y=u*b-h*_,R=u*m-d*_,E=u*p-f*_,P=h*m-d*b,U=h*p-f*b,I=d*p-f*m,D=x*I-S*U+M*P+A*E-v*R+g*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(a*I-c*U+l*P)*z,e[1]=(s*U-n*I-r*P)*z,e[2]=(b*g-m*v+p*A)*z,e[3]=(d*v-h*g-f*A)*z,e[4]=(c*E-o*I-l*R)*z,e[5]=(t*I-s*E+r*R)*z,e[6]=(m*M-_*g-p*S)*z,e[7]=(u*g-d*M+f*S)*z,e[8]=(o*U-a*E+l*y)*z,e[9]=(n*E-t*U-r*y)*z,e[10]=(_*v-b*M+p*x)*z,e[11]=(h*M-u*v-f*x)*z,e[12]=(a*R-o*P-c*y)*z,e[13]=(t*P-n*R+s*y)*z,e[14]=(b*S-_*A-m*x)*z,e[15]=(u*A-h*S+d*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,_=r*h,b=o*u,m=o*h,p=a*h,x=c*l,S=c*u,M=c*h,A=n.x,v=n.y,g=n.z;return s[0]=(1-(b+p))*A,s[1]=(f+M)*A,s[2]=(_-S)*A,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(d+p))*v,s[6]=(m+x)*v,s[7]=0,s[8]=(_+S)*g,s[9]=(m-x)*g,s[10]=(1-(d+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let l=1/o,u=1/a,h=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,b;if(c)_=r/(o-r),b=o*r/(o-r);else if(a===In)_=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===ir)_=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,b;if(c)_=1/(o-r),b=o/(o-r);else if(a===In)_=-2/(o-r),b=-(o+r)/(o-r);else if(a===ir)_=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new O,Zn=new Ze,Qp=new O(0,0,0),$p=new O(1,1,1),Zi=new O,Zo=new O,vn=new O,Dh=new Ze,Lh=new At,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,Uh=new O,Zs=new At,pi=new Ze,Vo=new O,Ir=new O,tm=new O,nm=new At,Nh=new O(1,0,0),Fh=new O(0,1,0),Oh=new O(0,0,1),Bh={type:"added"},im={type:"removed"},Vs={type:"childadded",child:null},nl={type:"childremoved",child:null},at=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Pn,n=new At,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Oe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Oh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Ir,Vo,this.up):pi.lookAt(Vo,Ir,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(pi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};at.DEFAULT_UP=new O(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=su(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=il(o,r,e+1/3),this.g=il(o,r,e),this.b=il(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=tt){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return Xe.workingToColorSpace(Yt.copy(this),e),Math.round(je(Yt.r*255,0,255))*65536+Math.round(je(Yt.g*255,0,255))*256+Math.round(je(Yt.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=tt){Xe.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ho);let n=Gr(Vi.h,Ho.h,t),s=Gr(Vi.s,Ho.s,t),r=Gr(Vi.l,Ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new xe;xe.NAMES=Jd;var Xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new O,mi=new O,sl=new O,gi=new O,Hs=new O,Ws=new O,zh=new O,rl=new O,ol=new O,al=new O,cl=new ot,ll=new ot,ul=new ot,Yi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),mi.subVectors(n,t),sl.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(mi),c=Vn.dot(sl),l=mi.dot(mi),u=mi.dot(sl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,_=(o*u-a*c)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return cl.setScalar(0),ll.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),mi.subVectors(e,t),Vn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Vn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ws.subVectors(r,n),rl.subVectors(e,n);let c=Hs.dot(rl),l=Ws.dot(rl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,s);let u=Hs.dot(ol),h=Ws.dot(ol);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Hs,o);al.subVectors(e,r);let f=Hs.dot(al),_=Ws.dot(al);if(_>=0&&f<=_)return t.copy(r);let b=f*l-c*_;if(b<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Ws,a);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return zh.subVectors(r,s),a=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(zh,a);let p=1/(m+b+d);return o=b*p,a=d*p,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Xo.subVectors(this.max,Pr),Xs.subVectors(e.a,Pr),qs.subVectors(e.b,Pr),Ys.subVectors(e.c,Pr),Hi.subVectors(qs,Xs),Wi.subVectors(Ys,qs),cs.subVectors(Xs,Ys);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return!hl(t,Xs,qs,Ys,Xo)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,Xs,qs,Ys,Xo))?!1:(qo.crossVectors(Hi,Wi),t=[qo.x,qo.y,qo.z],hl(t,Xs,qs,Ys,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,Wo=new Mn,Xs=new O,qs=new O,Ys=new O,Hi=new O,Wi=new O,cs=new O,Pr=new O,Xo=new O,qo=new O,ls=new O;function hl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var wt=new O,Yo=new Fe,rm=0,vt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):au(e,this.array)}};var Yr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},om=new Mn,Dr=new O,dl=new O,fn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):om.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(dl)),this.expandByPoint(Dr.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},am=0,Rn=new Ze,fl=new at,js=new O,yn=new Mn,Lr=new Mn,zt=new O,ct=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?jr:Yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(yn.min,Lr.min),yn.expandByPoint(zt),zt.addVectors(yn.max,Lr.max),yn.expandByPoint(zt)):(yn.expandByPoint(Lr.min),yn.expandByPoint(Lr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zt.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),zt.add(js)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new O,c[R]=new O;let u=new O,h=new O,d=new O,f=new Fe,_=new Fe,b=new Fe,m=new O,p=new O;function x(R,E,P){l[R]=l[E]=l[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),_.fromBufferAttribute(r,E),b.fromBufferAttribute(r,P),h.sub(u),d.sub(u),_.sub(f),b.sub(f);let U=1/(_.x*b.y-b.x*_.y);isFinite(U)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(d,-_.y).multiplyScalar(U),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-b.x).multiplyScalar(U),a[R].add(m),a[E].add(m),a[P].add(m),c[R].add(p),c[E].add(p),c[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let P=S[R],U=P.start,I=P.count;for(let D=U,z=U+I;D<z;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new O,A=new O,v=new O,g=new O;function y(R){v.fromBufferAttribute(s,R),g.copy(v);let E=a[R];M.copy(E),M.sub(v.multiplyScalar(v.dot(E))).normalize(),A.crossVectors(g,E);let U=A.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,U)}for(let R=0,E=n.count;R<E;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,_=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?f=c[b]*a.data.stride+a.offset:f=c[b]*u;for(let p=0;p<u;p++)d[_++]=l[f++]}return new vt(d,u,h)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var en=new O,lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):au(e,this.data.array)}},pl=new O,cm=new O,lm=new Oe,Wn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lm.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},um=0,nn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=xr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new O,ml=new O,jo=new O,Ko=new O,xs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Ko.dot(this.direction),c=-Ko.dot(jo),l=Ko.lengthSq(),u=Math.abs(1-o*o),h,d,f,_;if(u>0)if(h=o*c-a,d=o*a-c,_=r*u,h>=0)if(d>=-_)if(d<=_){let b=1/u;h*=b,d*=b,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=_?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ml).addScaledVector(jo,d),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,_=t.x-o.x,b=t.y-o.y,m=t.z-o.z,p=n.x-o.x,x=n.y-o.y,S=n.z-o.z,M=Math.abs(c),A=Math.abs(l),v=Math.abs(u),g,y,R,E,P,U,I,D,z,V,B,ee;if(M>=A&&M>=v?(R=c,U=h,z=_,ee=p,c>=0?(g=l,y=u,E=d,P=f,I=b,D=m,V=x,B=S):(g=u,y=l,E=f,P=d,I=m,D=b,V=S,B=x)):A>=v?(R=l,U=d,z=b,ee=x,l>=0?(g=u,y=c,E=f,P=h,I=m,D=_,V=S,B=p):(g=c,y=u,E=h,P=f,I=_,D=m,V=p,B=S)):(R=u,U=f,z=m,ee=S,u>=0?(g=c,y=l,E=h,P=d,I=_,D=b,V=p,B=x):(g=l,y=c,E=d,P=h,I=b,D=_,V=x,B=p)),R===0)return null;let H=g/R,X=y/R,$=1/R,_e=E-H*U,ve=P-X*U,Y=I-H*z,de=D-X*z,ye=V-H*ee,Ce=B-X*ee,fe=ye*de-Ce*Y,Le=_e*Ce-ve*ye,gt=Y*ve-de*_e;if(s){if(fe<0||Le<0||gt<0)return null}else if((fe<0||Le<0||gt<0)&&(fe>0||Le>0||gt>0))return null;let Pe=fe+Le+gt;if(Pe===0)return null;let Ue=$*(fe*U+Le*z+gt*ee);return(Pe>0?Ue<0:Ue>0)?null:this.at(Ue/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new Ze,us=new xs,Jo=new fn,Zh=new O,Qo=new O,$o=new O,ea=new O,gl=new O,ta=new O,Vh=new O,na=new O,Ke=class extends at{constructor(e=new ct,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gl.fromBufferAttribute(h,e),o?ta.addScaledVector(gl,u):ta.addScaledVector(gl.sub(t),u))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Jo.containsPoint(us.origin)===!1&&(us.intersectSphere(Jo,Zh)===null||us.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),us.copy(e.ray).applyMatrix4(kh),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=d.length;_<b;_++){let m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,A=S;M<A;M+=3){let v=a.getX(M),g=a.getX(M+1),y=a.getX(M+2);s=ia(this,p,e,n,l,u,h,v,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let m=_,p=b;m<p;m+=3){let x=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=ia(this,o,e,n,l,u,h,x,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,b=d.length;_<b;_++){let m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,A=S;M<A;M+=3){let v=M,g=M+1,y=M+2;s=ia(this,p,e,n,l,u,h,v,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=_,p=b;m<p;m+=3){let x=m,S=m+1,M=m+2;s=ia(this,o,e,n,l,u,h,x,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function hm(i,e,t,n,s,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;na.copy(a),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Qo),i.getVertexPosition(c,$o),i.getVertexPosition(l,ea);let u=hm(i,e,t,n,Qo,$o,ea,Vh);if(u){let h=new O;Yi.getBarycoord(Vh,Qo,$o,ea,h),s&&(u.uv=Yi.getInterpolatedAttribute(s,a,c,l,h,new Fe)),r&&(u.uv1=Yi.getInterpolatedAttribute(r,a,c,l,h,new Fe)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Yi.getNormal(Qo,$o,ea,d.normal),u.face=d,u.barycoord=h}return u}var Ur=new ot,Hh=new ot,Wh=new ot,dm=new ot,Xh=new Ze,sa=new O,_l=new fn,qh=new Ze,xl=new xs,Kr=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ml,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(s),e.ray.intersectsSphere(_l)!==!1&&(qh.copy(s).invert(),xl.copy(e.ray).applyMatrix4(qh),!(this.boundingBox!==null&&xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ml?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hh.fromBufferAttribute(s.attributes.skinIndex,e),Wh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ur.copy(t),t.set(0,0,0,0)):(Ur.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wh.getComponent(r);if(o!==0){let a=Hh.getComponent(r);Xh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(dm.copy(Ur).applyMatrix4(Xh),o)}}return t.isVector4&&(t.w=Ur.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},hr=class extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Mt,u=Mt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=new Ze,fm=new Ze,Jr=class i{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:fm;Yh.multiplyMatrices(a,t[r]),Yh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hr(t,e,e,Nn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ee("Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Dn=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new Ze,jh=new Ze,ra=[],Kh=new Mn,pm=new Ze,Nr=new Ke,Fr=new fn,Mi=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Kh.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Fr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),jh.multiplyMatrices(n,Ks),Nr.matrixWorld=jh,Nr.raycast(e,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,t.push(c)}ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Ya,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new fn,mm=new Fe(.5,.5),oa=new O,ji=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],b=r[9],m=r[10],p=r[11],x=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,f-u,p-_,A-x).normalize(),s[1].setComponents(l+o,f+u,p+_,A+x).normalize(),s[2].setComponents(l+a,f+h,p+b,A+S).normalize(),s[3].setComponents(l-a,f-h,p-b,A-S).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,p-m,A-M).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-M).normalize(),t===In)s[5].setComponents(l+c,f+d,p+m,A+M).normalize();else if(t===ir)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=mm.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jh=new Ze,wa=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ki=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new O,Ea=new O,Qh=new Ze,Or=new xs,aa=new fn,vl=new O,$h=new O,vs=class extends at{constructor(e=new ct,t=new Ki){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Aa.fromBufferAttribute(t,s-1),Ea.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Ea);e.setAttribute("lineDistance",new Ye(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Qh.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let b=f,m=_-1;b<m;b+=l){let p=u.getX(b),x=u.getX(b+1),S=ca(this,e,Or,c,p,x,b);S&&t.push(S)}if(this.isLineLoop){let b=u.getX(_-1),m=u.getX(f),p=ca(this,e,Or,c,b,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let b=f,m=_-1;b<m;b+=l){let p=ca(this,e,Or,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=ca(this,e,Or,c,_-1,f,_-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Aa.fromBufferAttribute(a,s),Ea.fromBufferAttribute(a,r),t.distanceSqToSegment(Aa,Ea,vl,$h)>n)return;vl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vl);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ed=new O,td=new O,Si=class extends vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ed.fromBufferAttribute(t,s),td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(td);e.setAttribute("lineDistance",new Ye(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qr=class extends vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dr=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nd=new Ze,Tl=new xs,la=new fn,ua=new O,$r=class extends at{constructor(e=new ct,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;nd.copy(s).invert(),Tl.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let _=d,b=f;_<b;_++){let m=l.getX(_);ua.fromBufferAttribute(h,m),id(ua,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,b=f;_<b;_++)ua.fromBufferAttribute(h,_),id(ua,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function id(i,e,t,n,s,r,o){let a=Tl.distanceSqToPoint(i);if(a<t){let c=new O;Tl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var eo=class extends Dt{constructor(e=[],t=Es,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sn=class extends Dt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends Dt{constructor(e,t,n=Yn,s,r,o,a=Mt,c=Mt,l,u=bi,h=1){if(u!==bi&&u!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends Ti{constructor(e,t=Yn,n=Es,s,r,o=Mt,a=Mt,c,l=bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function _(b,m,p,x,S,M,A,v,g,y,R){let E=M/g,P=A/y,U=M/2,I=A/2,D=v/2,z=g+1,V=y+1,B=0,ee=0,H=new O;for(let X=0;X<V;X++){let $=X*P-I;for(let _e=0;_e<z;_e++){let ve=_e*E-U;H[b]=ve*x,H[m]=$*S,H[p]=D,l.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[p]=v>0?1:-1,u.push(H.x,H.y,H.z),h.push(_e/g),h.push(1-X/y),B+=1}}for(let X=0;X<y;X++)for(let $=0;$<g;$++){let _e=d+$+z*X,ve=d+$+z*(X+1),Y=d+($+1)+z*(X+1),de=d+($+1)+z*X;c.push(_e,ve,de),c.push(ve,Y,de),ee+=6}a.addGroup(f,ee,R),f+=ee,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var io=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new Fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],_=0,b=[],m=n/2,p=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function x(){let M=new O,A=new O,v=0,g=(t-e)/n;for(let y=0;y<=r;y++){let R=[],E=y/r,P=E*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,D=I*c+a,z=Math.sin(D),V=Math.cos(D);A.x=P*z,A.y=-E*n+m,A.z=P*V,h.push(A.x,A.y,A.z),M.set(z,g,V).normalize(),d.push(M.x,M.y,M.z),f.push(I,1-E),R.push(_++)}b.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let E=b[R][y],P=b[R+1][y],U=b[R+1][y+1],I=b[R][y+1];(e>0||R!==0)&&(u.push(E,P,I),v+=3),(t>0||R!==r-1)&&(u.push(P,U,I),v+=3)}l.addGroup(p,v,0),p+=v}function S(M){let A=_,v=new Fe,g=new O,y=0,R=M===!0?e:t,E=M===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),_++;let P=_;for(let U=0;U<=s;U++){let D=U/s*c+a,z=Math.cos(D),V=Math.sin(D);g.x=R*V,g.y=m*E,g.z=R*z,h.push(g.x,g.y,g.z),d.push(0,E,0),v.x=z*.5+.5,v.y=V*.5*E+.5,f.push(v.x,v.y),_++}for(let U=0;U<s;U++){let I=A+U,D=P+U;M===!0?u.push(D,D+1,I):u.push(D+1,D,I),y+=3}l.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends ei{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new O,M=new O,A=new O;for(let v=0;v<t.length;v+=3)f(t[v+0],S),f(t[v+1],M),f(t[v+2],A),c(S,M,A,x)}function c(x,S,M,A){let v=A+1,g=[];for(let y=0;y<=v;y++){g[y]=[];let R=x.clone().lerp(M,y/v),E=S.clone().lerp(M,y/v),P=v-y;for(let U=0;U<=P;U++)U===0&&y===v?g[y][U]=R:g[y][U]=R.clone().lerp(E,U/P)}for(let y=0;y<v;y++)for(let R=0;R<2*(v-y)-1;R++){let E=Math.floor(R/2);R%2===0?(d(g[y][E+1]),d(g[y+1][E]),d(g[y][E])):(d(g[y][E+1]),d(g[y+1][E+1]),d(g[y+1][E]))}}function l(x){let S=new O;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(x),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let x=new O;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let M=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;o.push(M,1-A)}_(),h()}function h(){for(let x=0;x<o.length;x+=6){let S=o[x+0],M=o[x+2],A=o[x+4],v=Math.max(S,M,A),g=Math.min(S,M,A);v>.9&&g<.1&&(S<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,S){let M=x*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function _(){let x=new O,S=new O,M=new O,A=new O,v=new Fe,g=new Fe,y=new Fe;for(let R=0,E=0;R<r.length;R+=9,E+=6){x.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),v.set(o[E+0],o[E+1]),g.set(o[E+2],o[E+3]),y.set(o[E+4],o[E+5]),A.copy(x).add(S).add(M).divideScalar(3);let P=m(A);b(v,E+0,x,P),b(g,E+2,S,P),b(y,E+4,M,P)}}function b(x,S,M,A){A<0&&x.x===1&&(o[S]=x.x-1),M.x===0&&M.z===0&&(o[S]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ys=class i extends Ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pn=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],_=[],b=[],m=[];for(let p=0;p<u;p++){let x=p*d-o;for(let S=0;S<l;S++){let M=S*h-r;_.push(M,-x,0),b.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let S=x+l*p,M=x+l*(p+1),A=x+1+l*(p+1),v=x+1+l*p;f.push(S,M,v),f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(b,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bs=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new O,_=new Fe;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let p=0;p<n;p++){let x=p+m,S=x,M=x+n+1,A=x+n+2,v=x+1;a.push(S,M,v),a.push(M,A,v)}}this.setIndex(a),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var wi=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,d=new O,f=[],_=[],b=[],m=[];for(let p=0;p<=n;p++){let x=[],S=p/n,M=o+S*a,A=e*Math.cos(M),v=Math.sqrt(e*e-A*A),g=0;p===0&&o===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let R=y/t,E=s+R*r;h.x=-v*Math.cos(E),h.y=A,h.z=v*Math.sin(E),_.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(R+g,1-S),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let S=u[p][x+1],M=u[p][x],A=u[p+1][x],v=u[p+1][x+1];(p!==0||o>0)&&f.push(S,M,v),(p!==n-1||c<Math.PI)&&f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(b,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new O,f=new O,_=new O;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),_.subVectors(f,d).normalize(),u.push(_.x,_.y,_.z),h.push(p/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let p=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,S=(s+1)*(b-1)+m,M=(s+1)*b+m;c.push(p,x,M),c.push(x,S,M)}this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sd(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Qd={clone:Is,merge:jt},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ca=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends Ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tn=class extends nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ia=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function rd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function ym(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ds,endingEnd:ds}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fs:r=e,a=2*t-n;break;case kr:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fs:o=e,c=2*n-t;break;case kr:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),b=_*_,m=b*_,p=-d*m+2*d*b-d*_,x=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*_+1,S=(-1-f)*m+(1.5+f)*b+.5*_,M=f*m-f*b;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+x*o[l+A]+S*o[c+A]+M*o[h+A];return r}},ro=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},La=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends ti{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(n-t)/(s-t),b=1-_;for(let m=0;m!==a;++m)r[m]=o[l+m]*b+o[c+m]*_;return r}let d=a*2,f=e-1;for(let _=0;_!==a;++_){let b=o[l+_],m=o[c+_],p=f*d+_*2,x=h[p],S=h[p+1],M=e*d+_*2,A=u[M],v=u[M+1],g=Mm(n,t,x,A,s);r[_]=$d(g,b,S,v,m)}return r}};function $d(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Mm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$d(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=bm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Br(e.settings)&&(n.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Br(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Br(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ne("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Lp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let b=t[h+_];if(b!==t[d+_]||b!==t[f+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=gs;var Ei=class extends mn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ms;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var Ri=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="number";var Na=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)At.slerpFlat(r,0,o,l-a,o,l,c);return r}},qn=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ms;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ni.prototype.ValueTypeName="vector";var Ii=class{constructor(e="",t=-1,n=[],s=Cc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tm(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=vm(c);c=rd(c,1,u),l=rd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return ni;case"color":return oo;case"quaternion":return qn;case"bool":case"boolean":return Ei;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sm(i.type);if(i.times===void 0){let n=[],s=[];ym(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Br(i.settings)&&(t.settings={inTangents:qi(i.settings.inTangents,Float32Array),outTangents:qi(i.settings.outTangents,Float32Array)}),t}var Qn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],_=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new Fa,ii=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},wl=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:s});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ee("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=vi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0,b=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:S,value:M})=>{if(S)p.close();else{b+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:_,loaded:b,total:f});for(let v=0,g=u.length;v<g;v++){let y=u[v];y.onProgress&&y.onProgress(A)}p.enqueue(M),x()}},S=>{p.error(S)})}}});return new Response(m)}else throw new wl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(_=>f.decode(_))}}}).then(l=>{Qn.add(`file:${e}`,l);let u=vi[e];delete vi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=vi[e];if(u===void 0)throw this.manager.itemError(e),l;delete vi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Js=new WeakMap,Oa=class extends ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Js.get(o);h===void 0&&(h=[],Js.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=sr("img");function c(){u(),t&&t(this);let h=Js.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Qn.remove(`image:${e}`);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let _=d[f];_.onError&&_.onError(h)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ao=class extends ii{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,o=new Oa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends at{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},co=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yl=new Ze,ld=new O,ud=new O,mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ha=new O,da=new At,Jn=new O,lo=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,da,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ha,da,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new O,hd=new Fe,dd=new Fe,Ct=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,hd,dd),t.subVectors(dd,hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Al=class extends mr{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Al}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},El=class extends mr{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends mr{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new Rl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bl=new WeakMap,fo=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ee("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ee("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{bl.has(o)===!0?(s&&s(bl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Qn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bl.set(c,l),Qn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=-90,$s=1,gr=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Qs,$s,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Qs,$s,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Qs,$s,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Qs,$s,e,t);a.layers=this.layers,this.add(a);let c=new Ct(Qs,$s,e,t);c.layers=this.layers,this.add(c);let l=new Ct(Qs,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ba=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var za=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){At.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;At.multiplyQuaternionsFlat(e,o,e,t,e,n),At.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},lu="\\[\\]\\.:\\/",wm=new RegExp("["+lu+"]","g"),uu="[^"+lu+"]",Am="[^"+lu.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",uu),Rm=/(WCOD+)?/.source.replace("WCOD",Am),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Pm=new RegExp("^"+Em+Rm+Cm+Im+"$"),Dm=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Cl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ga=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ds,endingEnd:ds};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Rc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Bd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Cc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Od;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Mo){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=fs,s.endingEnd=fs):(e?s.endingStart=this.zeroSlopeAtStart?fs:ds:s.endingStart=kr,t?s.endingEnd=this.zeroSlopeAtEnd?fs:ds:s.endingEnd=kr)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Lm=new Float32Array(1),po=class extends Xn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,_=u[f];if(_!==void 0)++_.referenceCount,o[h]=_;else{if(_=o[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,c,f));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;_=new za(lt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,c,f),o[h]=_}a[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ro(new Float32Array(2),new Float32Array(2),1,Lm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Ii.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Cc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Ga(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ii.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Il=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function hu(i,e,t,n){let s=Um(n);switch(t){case jl:return i*e;case Ya:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case yo:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(i){switch(i){case gn:case Wl:return{byteLength:1,components:1};case br:case Xl:case jn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Yn:case Wa:case wn:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],b=h[f];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let b=h[f];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform float backgroundBlurriness;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,H0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,l_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Om,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:Gm,alphatest_fragment:km,alphatest_pars_fragment:Zm,aomap_fragment:Vm,aomap_pars_fragment:Hm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:jm,iridescence_fragment:Km,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:eg,clipping_planes_vertex:tg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:cg,displacementmap_vertex:lg,emissivemap_fragment:ug,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Rg,envmap_vertex:xg,fog_vertex:vg,fog_pars_vertex:yg,fog_fragment:bg,fog_pars_fragment:Mg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:Tg,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Eg,lights_toon_fragment:Cg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Pg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Ng,lights_fragment_maps:Fg,lights_fragment_end:Og,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Zg,map_fragment:Vg,map_pars_fragment:Hg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:jg,morphcolor_vertex:Kg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Qg,morphtarget_vertex:$g,normal_fragment_begin:e0,normal_fragment_maps:t0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:l0,opaque_fragment:u0,packing:h0,premultiplied_alpha_fragment:d0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:b0,skinbase_vertex:M0,skinning_pars_vertex:S0,skinning_vertex:T0,skinnormal_vertex:w0,specularmap_fragment:A0,specularmap_pars_fragment:E0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:D0,uv_pars_vertex:L0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:G0,cube_frag:k0,depth_vert:Z0,depth_frag:V0,distance_vert:H0,distance_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:j0,meshbasic_vert:K0,meshbasic_frag:J0,meshlambert_vert:Q0,meshlambert_frag:$0,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:c_,meshtoon_frag:l_,points_vert:u_,points_frag:h_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},me={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ci={basic:{uniforms:jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:jt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:jt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new xe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:jt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:jt([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:jt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:jt([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:jt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:jt([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:jt([me.common,me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:jt([me.lights,me.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ci.physical={uniforms:jt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Pc={r:0,b:0,g:0},g_=new Ze,Tf=new Oe;Tf.set(-1,0,0,0,1,0,0,0,1);function __(i,e,t,n,s,r){let o=new xe(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let M=x.backgroundBlurriness>0;S=e.get(S,M)}return S}function _(x){let S=!1,M=f(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(x,S){let M=f(S);M&&M.isCubeTexture?(l===void 0&&(l=new Ke(new Sn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Is(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,v,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tf),l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==it,(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ke(new pn(2,2),new Ln({name:"BackgroundMaterial",uniforms:Is(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(M.colorSpace)!==it,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB(Pc,cu(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:_,addToRenderList:b,dispose:p}}function x_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(P,U,I,D,z){let V=!1,B=h(P,D,I,U);r!==B&&(r=B,l(r.object)),V=f(P,D,I,z),V&&_(P,D,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(P,U,I,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,I,D){let z=D.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let B=P.isInstancedMesh===!0?P.id:0,ee=V[B];ee===void 0&&(ee={},V[B]=ee);let H=ee[I.id];H===void 0&&(H={},ee[I.id]=H);let X=H[z];return X===void 0&&(X=d(c()),H[z]=X),X}function d(P){let U=[],I=[],D=[];for(let z=0;z<t;z++)U[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,U,I,D){let z=r.attributes,V=U.attributes,B=0,ee=I.getAttributes();for(let H in ee)if(ee[H].location>=0){let $=z[H],_e=V[H];if(_e===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor)),$===void 0||$.attribute!==_e||_e&&$.data!==_e.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function _(P,U,I,D){let z={},V=U.attributes,B=0,ee=I.getAttributes();for(let H in ee)if(ee[H].location>=0){let $=V[H];$===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let _e={};_e.attribute=$,$&&$.data&&(_e.data=$.data),z[H]=_e,B++}r.attributes=z,r.attributesNum=B,r.index=D}function b(){let P=r.newAttributes;for(let U=0,I=P.length;U<I;U++)P[U]=0}function m(P){p(P,0)}function p(P,U){let I=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),z[P]!==U&&(i.vertexAttribDivisor(P,U),z[P]=U)}function x(){let P=r.newAttributes,U=r.enabledAttributes;for(let I=0,D=U.length;I<D;I++)U[I]!==P[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function S(P,U,I,D,z,V,B){B===!0?i.vertexAttribIPointer(P,U,I,z,V):i.vertexAttribPointer(P,U,I,D,z,V)}function M(P,U,I,D){b();let z=D.attributes,V=I.getAttributes(),B=U.defaultAttributeValues;for(let ee in V){let H=V[ee];if(H.location>=0){let X=z[ee];if(X===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let $=X.normalized,_e=X.itemSize,ve=e.get(X);if(ve===void 0)continue;let Y=ve.buffer,de=ve.type,ye=ve.bytesPerElement,Ce=de===i.INT||de===i.UNSIGNED_INT||X.gpuType===Wa;if(X.isInterleavedBufferAttribute){let fe=X.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,gt=X.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Pe=0;Pe<H.locationSize;Pe++)p(H.location+Pe,fe.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<H.locationSize;Pe++)m(H.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Pe=0;Pe<H.locationSize;Pe++)S(H.location+Pe,_e/H.locationSize,de,$,Le*ye,(gt+_e/H.locationSize*Pe)*ye,Ce)}else{if(X.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)p(H.location+fe,X.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let fe=0;fe<H.locationSize;fe++)m(H.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let fe=0;fe<H.locationSize;fe++)S(H.location+fe,_e/H.locationSize,de,$,_e*ye,_e/H.locationSize*fe*ye,Ce)}}else if(B!==void 0){let $=B[ee];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(H.location,$);break;case 3:i.vertexAttrib3fv(H.location,$);break;case 4:i.vertexAttrib4fv(H.location,$);break;default:i.vertexAttrib1fv(H.location,$)}}}}x()}function A(){R();for(let P in n){let U=n[P];for(let I in U){let D=U[I];for(let z in D){let V=D[z];for(let B in V)u(V[B].object),delete V[B];delete D[z]}}delete n[P]}}function v(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let I in U){let D=U[I];for(let z in D){let V=D[z];for(let B in V)u(V[B].object),delete V[B];delete D[z]}}delete n[P.id]}function g(P){for(let U in n){let I=n[U];for(let D in I){let z=I[D];if(z[P.id]===void 0)continue;let V=z[P.id];for(let B in V)u(V[B].object),delete V[B];delete z[P.id]}}}function y(P){for(let U in n){let I=n[U],D=P.isInstancedMesh===!0?P.id:0,z=I[D];if(z!==void 0){for(let V in z){let B=z[V];for(let ee in B)u(B[ee].object),delete B[ee];delete z[V]}delete I[D],Object.keys(I).length===0&&delete n[U]}}}function R(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function v_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function y_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Nn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let y=g===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==gn&&g!==wn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ee("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:v}}function b_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wn,a=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,S=x*4,M=p.clippingState||null;c.value=M,M=u(_,d,S,f);for(let A=0;A!==S;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,_!==!0||m===null){let p=f+b*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==b;++S,M+=4)o.copy(h[S]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Eo=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ws});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Pt),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tf=256,M_=3,S_=20,wf=256,Af=16,T_=3,w_=new O,A_=new xe,Lc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Ke(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=w_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,_=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(A_));let m=new gr(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=_,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tf,ru(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===vr?this._setSize(e.image.length===0?tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),n=Math.log2(e)-M_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=R_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-T_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function nf(i,e,t){return new Eo(i,{minFilter:Un,generateMipmaps:e,type:jn,colorSpace:tn,depthBuffer:t})}function Ro(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:on,blending:ws,depthTest:!1,depthWrite:!1})}function E_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function R_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function C_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function sf(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Za||f===Va)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let b=new Eo(_.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Za||f===Va,b=f===Es||f===vr;if(_||b){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Lc(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return _&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Lc(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Za?d.mapping=Es:f===Va&&(d.mapping=vr),d}function c(d){let f=0,_=6;for(let b=0;b<_;b++)d[b]!==void 0&&f++;return f===_}function l(d){let f=d.target;f.removeEventListener("dispose",l);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function P_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ps("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let b=r.get(_);b&&(e.remove(b),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function u(_){let b=_.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function h(_){let b=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,S=m.count>=65535?jr:Yr,M=new S(Math.ceil(x/3)*6,1),A=M.array;if(b!==null){let g=b.array;p=b.version;for(let y=0,R=0;y<x;y+=3){let E=g[y+0],P=g[y+1],U=g[y+2];A[R++]=E,A[R++]=P,A[R++]=P,A[R++]=U,A[R++]=U,A[R++]=E}}else{p=m.version;for(let g=0,y=0;g<x;g+=3){let R=g+0,E=g+1,P=g+2;A[y++]=R,A[y++]=E,A[y++]=E,A[y++]=P,A[y++]=P,A[y++]=R}}M.version=p;let v=r.get(_);v&&e.remove(v),r.set(_,M)}function d(_){let b=r.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&h(_)}else h(_);return r.get(_)}function f(){for(let _ in s){let b=s[_].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function L_(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function U_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N_(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;f===!0&&(S=1),_===!0&&(S=2),b===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*A*4*h),g=new Hr(v,M,A,h);g.type=wn,g.needsUpdate=!0;let y=S*4;for(let E=0;E<h;E++){let P=m[E],U=p[E],I=x[E],D=M*A*4*E;for(let z=0;z<P.count;z++){let V=z*y;f===!0&&(s.fromBufferAttribute(P,z),v[D+V+0]=s.x,v[D+V+1]=s.y,v[D+V+2]=s.z,v[D+V+3]=0),_===!0&&(s.fromBufferAttribute(U,z),v[D+V+4]=s.x,v[D+V+5]=s.y,v[D+V+6]=s.z,v[D+V+7]=0),b===!0&&(s.fromBufferAttribute(I,z),v[D+V+8]=s.x,v[D+V+9]=s.y,v[D+V+10]=s.z,v[D+V+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new Fe(M,A)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F_(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var O_={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function B_(i,e,t,n,s,r){let o=new bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ct;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(u,h),f=new Ss(-1,1,1,-1,0,1),_=null,b=null,m=!1,p,x=null,S=[],M=!1;this.setSize=function(A,v){o.setSize(A,v),a!==null&&a.setSize(A,v),c!==null&&c.setSize(A,v);for(let g=0;g<S.length;g++){let y=S[g];y.setSize&&y.setSize(A,v)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let v=o.width,g=o.height;S.length>0&&a===null&&(a=new bn(v,g,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new bn(v,g,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&l===null&&(l=new Ti(v,g),r===!0&&(l.format=Di,l.type=Cs)),o.dispose(),o.depthTexture=y?l:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<S.length;R++){let E=S[R];E.setSize&&E.setSize(v,g),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(A,v){if(m||A.toneMapping===ri&&S.length===0)return!1;if(x=v,v!==null){let g=v.width,y=v.height;(o.width!==g||o.height!==y)&&this.setSize(g,y)}return M===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(A,v){A.toneMapping=p,m=!0;let g=o,y=a;for(let R=0;R<S.length;R++){let E=S[R];E.enabled!==!1&&(E.render(A,y,g,v),E.needsSwap!==!1&&(g=y,y=y===a?c:a))}if(_!==A.outputColorSpace||b!==A.toneMapping){_=A.outputColorSpace,b=A.toneMapping,h.defines={},Xe.getTransfer(_)===it&&(h.defines.SRGB_TRANSFER="");let R=O_[b];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(x),A.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ef=new Dt,Rf=new Ti(1,1),Cf=new to(1),If=new Hr,Pf=new Ta,Df=new eo,of=[],af=[],cf=new Float32Array(16),lf=new Float32Array(9),uf=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),Ut(t,n)}}function H_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),Ut(t,n)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),Ut(t,n)}}function X_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function K_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Fc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(Rf):r=Ef,t.setTexture2D(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pf,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(Cf):r=Df,t.setTextureCube(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||If,s)}function sx(i){switch(i){case 5126:return z_;case 35664:return G_;case 35665:return k_;case 35666:return Z_;case 35674:return V_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return j_;case 5125:return K_;case 36294:return J_;case 36295:return Q_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,e){i.uniform1fv(this.addr,e)}function ox(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function ax(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function lx(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hx(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dx(i,e){i.uniform1iv(this.addr,e)}function fx(i,e){i.uniform2iv(this.addr,e)}function px(i,e){i.uniform3iv(this.addr,e)}function mx(i,e){i.uniform4iv(this.addr,e)}function gx(i,e){i.uniform1uiv(this.addr,e)}function _x(i,e){i.uniform2uiv(this.addr,e)}function xx(i,e){i.uniform3uiv(this.addr,e)}function vx(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fc(Rf):o=Ef;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pf,r[o])}function Mx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fc(Cf):o=Df;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Sx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||If,r[o])}function Tx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return ux;case 35676:return hx;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return xx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function wx(i,e,t){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hf(t,l===void 0?new pu(a,i,e):new mu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new gu(a),hf(t,h)),t=h}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);wx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Ex=0;function Rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ff=new Oe;function Cx(i){Xe._getMatrix(ff,Xe.workingColorSpace,i);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Zr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(e),a)}else return r}function Ix(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[Gl]:"ACESFilmic",[Zl]:"AgX",[Vl]:"Neutral",[kl]:"Custom"};function Dx(i,e){let t=Px[e];return t===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new O;function Lx(){Xe.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ao(i){return i!==""}function mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Ox,Bx)}function Bx(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(zx,Gx)}function Gx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var kx={[mo]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Zx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[vr]:"ENVMAP_MODE_REFRACTION"};function Hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[ka]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Zx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hx(t),h=Xx(t),d=Ux(t),f=Nx(r),_=s.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ao).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(b=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?We.tonemapping_pars_fragment:"",t.toneMapping!==ri?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),o=_u(o),o=mf(o,t),o=gf(o,t),a=_u(a),a=mf(a,t),a=gf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+b+o,S=p+m+a,M=df(s,s.VERTEX_SHADER,x),A=df(s,s.FRAGMENT_SHADER,S);s.attachShader(_,M),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(A)||"",D=P.trim(),z=U.trim(),V=I.trim(),B=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,A);else{let H=pf(s,M,"vertex"),X=pf(s,A,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+H+`
`+X)}else D!==""?Ee("WebGLProgram: Program Info Log:",D):(z===""||V==="")&&(ee=!1);ee&&(E.diagnostics={runnable:B,programLog:D,vertexShader:{log:z,prefix:b},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(A),g=new Sr(s,_),y=Fx(s,_)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,Ax)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ex++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var Yx=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}};function jx(i){return i===Ji||i===yo||i===bo}function Kx(i,e,t,n,s,r){let o=new Wr,a=new xu,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,y,R,E,P,U){let I=E.fog,D=P.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||z,V),ee=d[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Ee("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=X!==void 0?X.length:0,_e=0;D.morphAttributes.position!==void 0&&(_e=1),D.morphAttributes.normal!==void 0&&(_e=2),D.morphAttributes.color!==void 0&&(_e=3);let ve,Y,de,ye;if(ee){let pe=ci[ee];ve=pe.vertexShader,Y=pe.fragmentShader}else{ve=g.vertexShader,Y=g.fragmentShader;let pe=a.getVertexShaderStage(g),rt=a.getFragmentShaderStage(g);a.update(g,pe,rt),de=pe.id,ye=rt.id}let Ce=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Le=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,Pe=!!g.map,Ue=!!g.matcap,st=!!B,ze=st&&B.isPMREMTexture===!0,pt=!!g.aoMap,bt=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,En=!!g.displacementMap,dt=!!g.emissiveMap,dn=!!g.metalnessMap,xn=!!g.roughnessMap,Vt=g.anisotropy>0,F=g.clearcoat>0,Qt=g.diffuseRoughness>0,ut=g.dispersion>0,mt=g.retroreflectivity>0,he=g.iridescence>0,Rt=g.sheen>0,De=g.transmission>0,Ge=Vt&&!!g.anisotropyMap,C=F&&!!g.clearcoatMap,T=F&&!!g.clearcoatNormalMap,k=F&&!!g.clearcoatRoughnessMap,te=Qt&&!!g.diffuseRoughnessMap,Q=he&&!!g.iridescenceMap,se=he&&!!g.iridescenceThicknessMap,le=Rt&&!!g.sheenColorMap,j=Rt&&!!g.sheenRoughnessMap,K=!!g.specularMap,oe=!!g.specularColorMap,L=!!g.specularIntensityMap,J=De&&!!g.transmissionMap,q=De&&!!g.thicknessMap,ae=!!g.gradientMap,ie=!!g.alphaMap,re=g.alphaTest>0,Re=!!g.alphaHash,He=!!g.extensions,ne=ri;g.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ie=ze?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ve={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:ve,fragmentShader:Y,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:Le,instancingColor:Le&&P.instanceColor!==null,instancingMorph:Le&&P.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Ue,envMap:st,envMapMode:st&&B.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ie.length-1:null,envMapSize:ze?Ie[0].width:null,aoMap:pt,lightMap:bt,bumpMap:Ft,normalMap:nt,displacementMap:En,emissiveMap:dt,normalMapObjectSpace:nt&&g.normalMapType===Gd,normalMapTangentSpace:nt&&g.normalMapType===To,packedNormalMap:nt&&g.normalMapType===To&&jx(g.normalMap.format),metalnessMap:dn,roughnessMap:xn,anisotropy:Vt,anisotropyMap:Ge,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Qt,diffuseRoughnessMap:te,dispersion:ut,retroreflection:mt,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:se,sheen:Rt,sheenColorMap:le,sheenRoughnessMap:j,specularMap:K,specularColorMap:oe,specularIntensityMap:L,transmission:De,transmissionMap:J,thicknessMap:q,gradientMap:ae,opaque:g.transparent===!1&&g.blending===xr&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:Re,combine:g.combine,mapUv:Pe&&f(g.map.channel),aoMapUv:pt&&f(g.aoMap.channel),lightMapUv:bt&&f(g.lightMap.channel),bumpMapUv:Ft&&f(g.bumpMap.channel),normalMapUv:nt&&f(g.normalMap.channel),displacementMapUv:En&&f(g.displacementMap.channel),emissiveMapUv:dt&&f(g.emissiveMap.channel),metalnessMapUv:dn&&f(g.metalnessMap.channel),roughnessMapUv:xn&&f(g.roughnessMap.channel),anisotropyMapUv:Ge&&f(g.anisotropyMap.channel),clearcoatMapUv:C&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:oe&&f(g.specularColorMap.channel),specularIntensityMapUv:L&&f(g.specularIntensityMap.channel),transmissionMapUv:J&&f(g.transmissionMap.channel),thicknessMapUv:q&&f(g.thicknessMap.channel),alphaMapUv:ie&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(nt||Vt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Pe||ie),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:_e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&Xe.getTransfer(g.map.colorSpace)===it,decodeVideoTextureEmissive:dt&&g.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(g.emissiveMap.colorSpace)===it,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Et,flipSided:g.side===on,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:He&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&g.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function b(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)y.push(R),y.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(y,g),p(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let y=d[g.type],R;if(y){let E=ci[y];R=Qd.clone(E.uniforms)}else R=g.uniforms;return R}function S(g,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new qx(i,y,g,s),l.push(R),u.set(y,R)),R}function M(g){if(--g.usedTimes===0){let y=l.indexOf(g);l[y]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){a.remove(g)}function v(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:v}}function Jx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,b,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:_,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=_,x.materialVariant=o(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function c(d,f,_,b,m,p,x){x.reversedDepth===!0&&(m=-m);let S=a(d,f,_,b,m,p);_.transmission>0?n.push(S):_.transparent===!0?s.push(S):t.push(S)}function l(d,f,_,b,m,p){let x=a(d,f,_,b,m,p);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||Qx),n.length>1&&n.sort(f||vf),s.length>1&&s.sort(f||vf)}function h(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function $x(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new xe};break;case"SpotLight":t={position:new O,direction:new O,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nv=0;function iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sv(i){let e=new ev,t=tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ze,o=new Ze;function a(l){let u=0,h=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,_=0,b=0,m=0,p=0,x=0,S=0,M=0,A=0,v=0,g=0,y=0,R=0,E=0;l.sort(iv);for(let U=0,I=l.length;U<I;U++){let D=l[U],z=D.color,V=D.intensity,B=D.distance,ee=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ji?ee=D.shadow.map.texture:ee=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*V,h+=z.g*V,d+=z.b*V;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],V);E++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,$=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=$,n.sunShadowMap[_]=ee;let _e=X.getViewportCount();for(let ve=0;ve<_e;ve++)n.sunShadowMatrix[b+ve]=X.getMatrix(ve),n.sunShadowCascade[b+ve]=X._cascadeData[ve];b+=_e,_++}n.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,$=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=H,m++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(z).multiplyScalar(V),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[x]=H;let X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[x]=X.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=ee,g++}x++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(z).multiplyScalar(V),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=H,S++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let X=D.shadow,$=t.get(D);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=ee,n.pointShadowMatrix[p]=D.shadow.matrix,v++}n.point[p]=H,p++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(V),H.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[M]=H,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==S||P.hemiLength!==M||P.numSunShadows!==_||P.numDirectionalShadows!==A||P.numPointShadows!==v||P.numSpotShadows!==g||P.numSpotMaps!==y||P.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=x,P.rectAreaLength=S,P.hemiLength=M,P.numSunShadows=_,P.numDirectionalShadows=A,P.numPointShadows=v,P.numSpotShadows=g,P.numSpotMaps=y,P.numLightProbes=E,n.version=nv++)}function c(l,u){let h=0,d=0,f=0,_=0,b=0,m=0,p=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let M=l[x];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(M.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(M.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function bf(i){let e=new sv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bf(i),e.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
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
}`,cv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],lv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Mf=new Ze,wo=new O,fu=new O;function uv(i,e,t){let n=new ji,s=new Fe,r=new Fe,o=new ot,a=new Ia,c=new Pa,l={},u=t.maxTextureSize,h={[si]:on,[on]:si,[Et]:Et},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:ov,fragmentShader:av}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new ct;_.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let p=this.type;this.render=function(v,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===md&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ws),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=p!==this.type;I&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=v.length;D<z;D++){let V=v[D],B=V.shadow;if(B===void 0){Ee("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===_r){if(V.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new bn(s.x,s.y,{format:Ji,type:jn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Ti(s.x,s.y,wn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=bi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt}else V.isPointLight?(B.map=new Eo(s.x),B.map.depthTexture=new to(s.x,Yn)):(B.map=new bn(s.x,s.y),B.map.depthTexture=new Ti(s.x,s.y,Yn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=bi,this.type===mo?(B.map.depthTexture.compareFunction=H?$l:Ql,B.map.depthTexture.minFilter=Pt,B.map.depthTexture.magFilter=Pt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Mt,B.map.depthTexture.magFilter=Mt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,y);let $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let _e=0;_e<X;_e++){let ve=B.getCamera(_e);if(V.isPointLight){let Y=B.camera,de=B.matrix,ye=V.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),wo.setFromMatrixPosition(V.matrixWorld),Y.position.copy(wo),fu.copy(Y.position),fu.add(cv[_e]),Y.up.copy(lv[_e]),Y.lookAt(fu),Y.updateMatrixWorld(),de.makeTranslation(-wo.x,-wo.y,-wo.z),Mf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Mf,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(_e);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}n=B.getFrustum(_e),M(g,y,ve,V,$,this.type)}B.isPointLightShadow!==!0&&this.type===_r&&x(B,y),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,P)};function x(v,g){let y=e.update(b);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new bn(s.x,s.y,{format:Ji,type:jn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,y,d,b,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,y,f,b,null)}function S(v,g,y,R){let E=null,P=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)E=P;else if(E=y.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=E.uuid,I=g.uuid,D=l[U];D===void 0&&(D={},l[U]=D);let z=D[I];z===void 0&&(z=E.clone(),D[I]=z,g.addEventListener("dispose",A)),E=z}if(E.visible=g.visible,E.wireframe=g.wireframe,R===_r?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:h[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=y}return E}function M(v,g,y,R,E,P){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&P===_r)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let D=e.update(v),z=v.material;if(Array.isArray(z)){let V=D.groups;for(let B=0,ee=V.length;B<ee;B++){let H=V[B],X=z[H.materialIndex];if(X&&X.visible){let $=S(v,X,R,P);v.onBeforeShadow(i,v,g,y,D,$,H),i.renderBufferDirect(y,null,D,$,v,H),v.onAfterShadow(i,v,g,y,D,$,H)}}}else if(z.visible){let V=S(v,z,R,P);v.onBeforeShadow(i,v,g,y,D,V,null),i.renderBufferDirect(y,null,D,V,v,null),v.onAfterShadow(i,v,g,y,D,V,null)}}let I=v.children;for(let D=0,z=I.length;D<z;D++)M(I[D],g,y,R,E,P)}function A(v){v.target.removeEventListener("dispose",A);for(let y in l){let R=l[y],E=v.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function hv(i,e){function t(){let L=!1,J=new ot,q=null,ae=new ot(0,0,0,0);return{setMask:function(ie){q!==ie&&!L&&(i.colorMask(ie,ie,ie,ie),q=ie)},setLocked:function(ie){L=ie},setClear:function(ie,re,Re,He,ne){ne===!0&&(ie*=He,re*=He,Re*=He),J.set(ie,re,Re,He),ae.equals(J)===!1&&(i.clearColor(ie,re,Re,He),ae.copy(J))},reset:function(){L=!1,q=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,q=null,ae=null,ie=null;return{setReversed:function(re){if(J!==re){let Re=e.get("EXT_clip_control");re?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),J=re;let He=ie;ie=null,this.setClear(He)}},getReversed:function(){return J},setTest:function(re){re?fe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(re){q!==re&&!L&&(i.depthMask(re),q=re)},setFunc:function(re){if(J&&(re=Kd[re]),ae!==re){switch(re){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=re}},setLocked:function(re){L=re},setClear:function(re){ie!==re&&(ie=re,J&&(re=1-re),i.clearDepth(re))},reset:function(){L=!1,q=null,ae=null,ie=null,J=!1}}}function s(){let L=!1,J=null,q=null,ae=null,ie=null,re=null,Re=null,He=null,ne=null;return{setTest:function(Ie){L||(Ie?fe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ie){J!==Ie&&!L&&(i.stencilMask(Ie),J=Ie)},setFunc:function(Ie,Ve,pe){(q!==Ie||ae!==Ve||ie!==pe)&&(i.stencilFunc(Ie,Ve,pe),q=Ie,ae=Ve,ie=pe)},setOp:function(Ie,Ve,pe){(re!==Ie||Re!==Ve||He!==pe)&&(i.stencilOp(Ie,Ve,pe),re=Ie,Re=Ve,He=pe)},setLocked:function(Ie){L=Ie},setClear:function(Ie){ne!==Ie&&(i.clearStencil(Ie),ne=Ie)},reset:function(){L=!1,J=null,q=null,ae=null,ie=null,re=null,Re=null,He=null,ne=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,_=[],b=null,m=!1,p=null,x=null,S=null,M=null,A=null,v=null,g=null,y=new xe(0,0,0),R=0,E=!1,P=null,U=null,I=null,D=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=ee>=2);let X=null,$={},_e=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Y=new ot().fromArray(_e),de=new ot().fromArray(ve);function ye(L,J,q,ae){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(L,re),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<q;Re++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(J+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let Ce={};Ce[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(tr),Ft(!1),nt(Pl),fe(i.CULL_FACE),pt(ws);function fe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Le(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function gt(L,J){return d[L]!==J?(i.bindFramebuffer(L,J),d[L]=J,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=J),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Pe(L,J){let q=_,ae=!1;if(L){q=f.get(J),q===void 0&&(q=[],f.set(J,q));let ie=L.textures;if(q.length!==ie.length||q[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Re=ie.length;re<Re;re++)q[re]=i.COLOR_ATTACHMENT0+re;q.length=ie.length,ae=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ae=!0);ae&&i.drawBuffers(q)}function Ue(L){return b!==L?(i.useProgram(L),b=L,!0):!1}let st={[As]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};st[vd]=i.MIN,st[yd]=i.MAX;let ze={[bd]:i.ZERO,[Md]:i.ONE,[Sd]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(L,J,q,ae,ie,re,Re,He,ne,Ie){if(L===ws){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),L!==gd){if(L!==p||Ie!==E){if((x!==As||A!==As)&&(i.blendEquation(i.FUNC_ADD),x=As,A=As),Ie)switch(L){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}S=null,M=null,v=null,g=null,y.set(0,0,0),R=0,p=L,E=Ie}return}ie=ie||J,re=re||q,Re=Re||ae,(J!==x||ie!==A)&&(i.blendEquationSeparate(st[J],st[ie]),x=J,A=ie),(q!==S||ae!==M||re!==v||Re!==g)&&(i.blendFuncSeparate(ze[q],ze[ae],ze[re],ze[Re]),S=q,M=ae,v=re,g=Re),(He.equals(y)===!1||ne!==R)&&(i.blendColor(He.r,He.g,He.b,ne),y.copy(He),R=ne),p=L,E=!1}function bt(L,J){L.side===Et?Le(i.CULL_FACE):fe(i.CULL_FACE);let q=L.side===on;J&&(q=!q),Ft(q),L.blending===xr&&L.transparent===!1?pt(ws):pt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;a.setTest(ae),ae&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function nt(L){L!==fd?(fe(i.CULL_FACE),L!==U&&(L===Pl?i.cullFace(i.BACK):L===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),U=L}function En(L){L!==I&&(B&&i.lineWidth(L),I=L)}function dt(L,J,q){L?(fe(i.POLYGON_OFFSET_FILL),(D!==J||z!==q)&&(D=J,z=q,o.getReversed()&&(J=-J,q=-q),i.polygonOffset(J,q))):Le(i.POLYGON_OFFSET_FILL)}function dn(L){L?fe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function xn(L){L===void 0&&(L=i.TEXTURE0+V-1),X!==L&&(i.activeTexture(L),X=L)}function Vt(L,J,q){q===void 0&&(X===null?q=i.TEXTURE0+V-1:q=X);let ae=$[q];ae===void 0&&(ae={type:void 0,texture:void 0},$[q]=ae),(ae.type!==L||ae.texture!==J)&&(X!==q&&(i.activeTexture(q),X=q),i.bindTexture(L,J||Ce[L]),ae.type=L,ae.texture=J)}function F(){let L=$[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function mt(){try{i.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function he(){try{i.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Ge(){try{i.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function T(){try{i.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function k(){try{i.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function te(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function Q(L,J){h[L]!==J&&(i.pixelStorei(L,J),h[L]=J)}function se(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function le(L){de.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),de.copy(L))}function j(L,J){let q=l.get(J);q===void 0&&(q=new WeakMap,l.set(J,q));let ae=q.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,ae,ae),q.set(L,ae))}function K(L,J,q){let ie=l.get(J).get(L);c[ie]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,q),c[ie]=q)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,$={},d={},c={},f=new WeakMap,_=[],b=null,m=!1,p=null,x=null,S=null,M=null,A=null,v=null,g=null,y=new xe(0,0,0),R=0,E=!1,P=null,U=null,I=null,D=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Le,bindFramebuffer:gt,drawBuffers:Pe,useProgram:Ue,setBlending:pt,setMaterial:bt,setFlipSided:Ft,setCullFace:nt,setLineWidth:En,setPolygonOffset:dt,setScissorTest:dn,activeTexture:xn,bindTexture:Vt,unbindTexture:F,compressedTexImage2D:Qt,compressedTexImage3D:ut,texImage2D:T,texImage3D:k,pixelStorei:Q,getParameter:te,updateUBOMapping:j,uniformBlockBinding:K,texStorage2D:Ge,texStorage3D:C,texSubImage2D:mt,texSubImage3D:he,compressedTexSubImage2D:Rt,compressedTexSubImage3D:De,scissor:se,viewport:le,reset:oe}}function dv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,h=new Set,d,f=new WeakMap,_=new Set,b=new FinalizationRegistry(C=>_.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return m?new OffscreenCanvas(C,T):sr("canvas")}function x(C,T,k){let te=1,Q=Ge(C);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(te*Q.width),le=Math.floor(te*Q.height);d===void 0&&(d=p(se,le));let j=T?p(se,le):d;return j.width=se,j.height=le,j.getContext("2d").drawImage(C,0,0,se,le),Ee("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+se+"x"+le+")."),j}else return"data"in C&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,T,k,te,Q,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let le;te&&(le=e.get("EXT_texture_norm16"),le||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8),k===i.UNSIGNED_SHORT&&le&&(j=le.R16_EXT),k===i.SHORT&&le&&(j=le.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),T===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8),k===i.UNSIGNED_SHORT&&le&&(j=le.RG16_EXT),k===i.SHORT&&le&&(j=le.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&le&&(j=le.RGB16_EXT),k===i.SHORT&&le&&(j=le.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let K=se?Zr:Xe.getTransfer(Q);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=K===it?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&le&&(j=le.RGBA16_EXT),k===i.SHORT&&le&&(j=le.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(C,T){let k;return C?T===null||T===Yn||T===Cs?k=i.DEPTH24_STENCIL8:T===wn?k=i.DEPTH32F_STENCIL8:T===br&&(k=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yn||T===Cs?k=i.DEPTH_COMPONENT24:T===wn?k=i.DEPTH_COMPONENT32F:T===br&&(k=i.DEPTH_COMPONENT16),k}function y(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mt&&C.minFilter!==Pt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,_.add(T),b.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(_.delete(T),b.unregister(T))}function P(C){I(C.target)}function U(C){D(C.target)}function I(C){C.removeEventListener("dispose",P),E(C),V(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",U),E(C),ee(C)}function z(){for(let C of _){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):I(T))}_.clear(),h.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let k=C.source,te=f.get(k);if(te){let Q=te[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(te).length===0&&f.delete(k)}n.remove(C)}function B(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let k=C.source,te=f.get(k);delete te[T.__cacheKey],o.memory.textures--}function ee(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&I(k),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let se=0;se<T.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=C.textures;for(let Q=0,se=te.length;Q<se;Q++){let le=n.get(te[Q]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(te[Q])}n.remove(C)}let H=0;function X(){H=0}function $(){return H}function _e(C){H=C}function ve(){let C=H;return C>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function Y(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function de(C,T){let k=n.get(C);if(C.isVideoTexture&&Rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let te=C.image;if(te===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(k,C,T);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function ye(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){bt(k,C,T);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function Ce(C,T){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){bt(k,C,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function fe(C,T){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Ft(k,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Le={[$n]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},gt={[Mt]:i.NEAREST,[Ha]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},Pe={[Zd]:i.NEVER,[eu]:i.ALWAYS,[Vd]:i.LESS,[Ql]:i.LEQUAL,[Hd]:i.EQUAL,[$l]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function Ue(C,T){if(T.type===wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pt||T.magFilter===yr||T.magFilter===Rs||T.magFilter===Un||T.minFilter===Pt||T.minFilter===yr||T.minFilter===Rs||T.minFilter===Un)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,gt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,gt[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mt||T.minFilter!==Rs&&T.minFilter!==Un||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function st(C,T){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",P),R(T));let te=T.source,Q=f.get(te);Q===void 0&&(Q={},f.set(te,Q));let se=Y(T);if(se!==C.__cacheKey){Q[se]===void 0&&(Q[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[se].usedTimes++;let le=Q[C.__cacheKey];le!==void 0&&(Q[C.__cacheKey].usedTimes--,le.usedTimes===0&&B(T)),C.__cacheKey=se,C.__webglTexture=Q[se].texture}return k}function ze(C,T,k){return Math.floor(Math.floor(C/k)/T)}function pt(C,T,k,te){let se=C.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,te,T.data);else{se.sort((L,J)=>L.start-J.start);let le=0;for(let L=1;L<se.length;L++){let J=se[le],q=se[L],ae=J.start+J.count,ie=ze(q.start,T.width,4),re=ze(J.start,T.width,4);q.start<=ae+1&&ie===re&&ze(q.start+q.count-1,T.width,4)===ie?J.count=Math.max(J.count,q.start+q.count-J.start):(++le,se[le]=q)}se.length=le+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let L=0,J=se.length;L<J;L++){let q=se[L],ae=Math.floor(q.start/4),ie=Math.ceil(q.count/4),re=ae%T.width,Re=Math.floor(ae/T.width),He=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,re,Re,He,ne,k,te,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function bt(C,T,k){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let Q=st(C,T),se=T.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+k);let le=n.get(se);if(se.version!==le.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ne=Xe.getPrimaries(Xe.workingColorSpace),Ie=T.colorSpace===Li?null:Xe.getPrimaries(T.colorSpace),Ve=T.colorSpace===Li||ne===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=x(T.image,!1,s.maxTextureSize);K=De(T,K);let oe=r.convert(T.format,T.colorSpace),L=r.convert(T.type),J=v(T.internalFormat,oe,L,T.normalized,T.colorSpace,T.isVideoTexture);Ue(te,T);let q,ae=T.mipmaps,ie=T.isVideoTexture!==!0,re=le.__version===void 0||Q===!0,Re=se.dataReady,He=y(T,K);if(T.isDepthTexture)J=g(T.format===Di,T.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,J,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,J,K.width,K.height,0,oe,L,null));else if(T.isDataTexture)if(ae.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,He,J,ae[0].width,ae[0].height);for(let ne=0,Ie=ae.length;ne<Ie;ne++)q=ae[ne],ie?Re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,L,q.data):t.texImage2D(i.TEXTURE_2D,ne,J,q.width,q.height,0,oe,L,q.data);T.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,He,J,K.width,K.height),Re&&pt(T,K,oe,L)):t.texImage2D(i.TEXTURE_2D,0,J,K.width,K.height,0,oe,L,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,J,ae[0].width,ae[0].height,K.depth);for(let ne=0,Ie=ae.length;ne<Ie;ne++)if(q=ae[ne],T.format!==Nn)if(oe!==null)if(ie){if(Re)if(T.layerUpdates.size>0){let Ve=hu(q.width,q.height,T.format,T.type);for(let pe of T.layerUpdates){let rt=q.data.subarray(pe*Ve/q.data.BYTES_PER_ELEMENT,(pe+1)*Ve/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,pe,q.width,q.height,1,oe,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,K.depth,oe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,J,q.width,q.height,K.depth,0,q.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,K.depth,oe,L,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,J,q.width,q.height,K.depth,0,oe,L,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,He,J,ae[0].width,ae[0].height);for(let ne=0,Ie=ae.length;ne<Ie;ne++)q=ae[ne],T.format!==Nn?oe!==null?ie?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,J,q.width,q.height,0,q.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,L,q.data):t.texImage2D(i.TEXTURE_2D,ne,J,q.width,q.height,0,oe,L,q.data)}else if(T.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,J,K.width,K.height,K.depth),Re)if(T.layerUpdates.size>0){let ne=hu(K.width,K.height,T.format,T.type);for(let Ie of T.layerUpdates){let Ve=K.data.subarray(Ie*ne/K.data.BYTES_PER_ELEMENT,(Ie+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,K.width,K.height,1,oe,L,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,oe,L,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,oe,L,K.data);else if(T.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,He,J,K.width,K.height,K.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,oe,L,K.data)):t.texImage3D(i.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,oe,L,K.data);else if(T.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,He,J,K.width,K.height);else{let ne=K.width,Ie=K.height;for(let Ve=0;Ve<He;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,J,ne,Ie,0,oe,L,null),ne>>=1,Ie>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),K.parentNode!==ne){ne.appendChild(K),h.add(T),ne.onpaint=Ie=>{let Ve=Ie.changedElements;for(let pe of h)Ve.includes(pe.image)&&(pe.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Ve=i.RGBA,pe=i.RGBA,rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,pe,rt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ie&&re){let ne=Ge(ae[0]);t.texStorage2D(i.TEXTURE_2D,He,J,ne.width,ne.height)}for(let ne=0,Ie=ae.length;ne<Ie;ne++)q=ae[ne],ie?Re&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,L,q):t.texImage2D(i.TEXTURE_2D,ne,J,oe,L,q);T.generateMipmaps=!1}else if(ie){if(re){let ne=Ge(K);t.texStorage2D(i.TEXTURE_2D,He,J,ne.width,ne.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,L,K)}else t.texImage2D(i.TEXTURE_2D,0,J,oe,L,K);S(T)&&T.mipmapsAutoUpdate===!0&&M(te),le.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ft(C,T,k){if(T.image.length!==6)return;let te=st(C,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let se=n.get(Q);if(Q.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let le=Xe.getPrimaries(Xe.workingColorSpace),j=T.colorSpace===Li?null:Xe.getPrimaries(T.colorSpace),K=T.colorSpace===Li||le===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let oe=T.isCompressedTexture||T.image[0].isCompressedTexture,L=T.image[0]&&T.image[0].isDataTexture,J=[];for(let pe=0;pe<6;pe++)!oe&&!L?J[pe]=x(T.image[pe],!0,s.maxCubemapSize):J[pe]=L?T.image[pe].image:T.image[pe],J[pe]=De(T,J[pe]);let q=J[0],ae=r.convert(T.format,T.colorSpace),ie=r.convert(T.type),re=v(T.internalFormat,ae,ie,T.normalized,T.colorSpace),Re=T.isVideoTexture!==!0,He=se.__version===void 0||te===!0,ne=Q.dataReady,Ie=y(T,q);Ue(i.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(re=g(T.format===Di,T.type),He)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,q.width,q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,q.width,q.height,0,ae,ie,null)}else if(oe){Re&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,re,q.width,q.height);for(let pe=0;pe<6;pe++){Ve=J[pe].mipmaps;for(let rt=0;rt<Ve.length;rt++){let Ot=Ve[rt];T.format!==Nn?ae!==null?Re?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,0,0,Ot.width,Ot.height,ae,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,re,Ot.width,Ot.height,0,Ot.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,0,0,Ot.width,Ot.height,ae,ie,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,re,Ot.width,Ot.height,0,ae,ie,Ot.data)}}}else{if(Ve=T.mipmaps,Re&&He){Ve.length>0&&Ie++;let pe=Ge(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,re,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(L){Re?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,J[pe].width,J[pe].height,ae,ie,J[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,J[pe].width,J[pe].height,0,ae,ie,J[pe].data);for(let rt=0;rt<Ve.length;rt++){let zi=Ve[rt].image[pe].image;Re?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,0,0,zi.width,zi.height,ae,ie,zi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,re,zi.width,zi.height,0,ae,ie,zi.data)}}else{Re?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ae,ie,J[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,ae,ie,J[pe]);for(let rt=0;rt<Ve.length;rt++){let Ot=Ve[rt];Re?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,0,0,ae,ie,Ot.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,re,ae,ie,Ot.image[pe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),se.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function nt(C,T,k,te,Q,se){let le=r.convert(k.format,k.colorSpace),j=r.convert(k.type),K=v(k.internalFormat,le,j,k.normalized,k.colorSpace),oe=n.get(T),L=n.get(k);if(L.__renderTarget=T,!oe.__hasExternalTextures){let J=Math.max(1,T.width>>se),q=Math.max(1,T.height>>se);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,se,K,J,q,T.depth,0,le,j,null):t.texImage2D(Q,se,K,J,q,0,le,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,L.__webglTexture,0,mt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,L.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function En(C,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let te=T.depthTexture,Q=te&&te.isDepthTexture?te.type:null,se=g(T.stencilBuffer,Q),le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(T),se,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,C)}else{let te=T.textures;for(let Q=0;Q<te.length;Q++){let se=te[Q],le=r.convert(se.format,se.colorSpace),j=r.convert(se.type),K=v(se.internalFormat,le,j,se.normalized,se.colorSpace);he(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(T),K,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,T,k){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let se=te?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||se.width!==T.width||se.height!==T.height)&&(se.width=T.width,se.height=T.height,T.depthTexture.needsUpdate=!0),te?fe(T.depthTexture,0):de(T.depthTexture,0);let le=Q.__webglTexture,j=mt(T),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,oe=T.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===bi)he(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,le,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,le,0);else if(T.depthTexture.format===Di)he(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,le,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(C){let T=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=te}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)dt(T.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?dt(T.__webglFramebuffer[0],C,0):dt(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),En(T.__webglDepthbuffer[te],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),En(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(C,T,k){let te=n.get(C);T!==void 0&&nt(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&dn(C)}function Vt(C){let T=C.texture,k=n.get(C),te=n.get(T);C.addEventListener("dispose",U),R(C);let Q=C.textures,se=C.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),se){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let K=0;K<T.mipmaps.length;K++)k.__webglFramebuffer[j][K]=i.createFramebuffer()}else k.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)k.__webglFramebuffer[j]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(le)for(let j=0,K=Q.length;j<K;j++){let oe=n.get(Q[j]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&he(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let K=Q[j];k.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let oe=r.convert(K.format,K.colorSpace),L=r.convert(K.type),J=v(K.internalFormat,oe,L,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),q=mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,J,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,k.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),En(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)nt(k.__webglFramebuffer[j][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else nt(k.__webglFramebuffer[j],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(le){for(let j=0,K=Q.length;j<K;j++){let oe=Q[j],L=n.get(oe),J=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,L.__webglTexture),Ue(J,oe),nt(k.__webglFramebuffer,C,oe,i.COLOR_ATTACHMENT0+j,J,0),S(oe)&&M(J)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),Ue(j,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)nt(k.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,j,K);else nt(k.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,j,0);S(T)?M(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&dn(C)}function F(C){let T=C.textures;for(let k=0,te=T.length;k<te;k++){let Q=T[k];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let se=A(C),le=n.get(Q).__webglTexture;t.bindTexture(se,le),M(se),t.unbindTexture()}}}let Qt=[];function ut(C){if(C.samples>0){if(he(C)===!1){let T=C.textures,k=C.width,te=C.height,Q=i.COLOR_BUFFER_BIT,se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(C),j=T.length>1;if(j)for(let oe=0;oe<T.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<T.length;oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let L=n.get(T[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,Q,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+oe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let oe=0;oe<T.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let L=n.get(T[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function mt(C){return Math.min(s.maxSamples,C.samples)}function he(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rt(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function De(C,T){let k=C.colorSpace,te=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==tn&&k!==Li&&(Xe.getTransfer(k)===it?(te!==Nn||Q!==gn)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",k)),T}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=ve,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=_e,this.setTexture2D=de,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=fe,this.rebindTextures=xn,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=he,this.dispose=z}function fv(i,e){function t(n,s=Li){let r,o=Xe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===Nn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===go||n===_o||n===xo||n===vo)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===$a||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===yo||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===bo||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,_=null,b=typeof XRWebGLBinding<"u",m=new yu,p={},x=t.getContextAttributes(),S=null,M=null,A=[],v=[],g=new Fe,y=null,R=null,E=new Ct;E.viewport=new ot;let P=new Ct;P.viewport=new ot;let U=[E,P],I=new Ba,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=A[Y];return de===void 0&&(de=new ar,A[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=A[Y];return de===void 0&&(de=new ar,A[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=A[Y];return de===void 0&&(de=new ar,A[Y]=de),de.getHandSpace()};function V(Y){let de=v.indexOf(Y.inputSource);if(de===-1)return;let ye=A[de];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<A.length;Y++){let de=v[Y];de!==null&&(v[Y]=null,A[Y].disconnect(de))}D=null,z=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(S),f=null,d=null,h=null,s=null,M=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=x.stencil?Di:bi,Ce=x.stencil?Cs:Yn);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new bn(d.textureWidth,d.textureHeight,{format:Nn,type:gn,depthTexture:new Ti(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Y){for(let de=0;de<Y.removed.length;de++){let ye=Y.removed[de],Ce=v.indexOf(ye);Ce>=0&&(v[Ce]=null,A[Ce].disconnect(ye))}for(let de=0;de<Y.added.length;de++){let ye=Y.added[de],Ce=v.indexOf(ye);if(Ce===-1){for(let Le=0;Le<A.length;Le++)if(Le>=v.length){v.push(ye),Ce=Le;break}else if(v[Le]===null){v[Le]=ye,Ce=Le;break}if(Ce===-1)break}let fe=A[Ce];fe&&fe.connect(ye)}}function H(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let de=Y.near,ye=Y.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),I.near=P.near=E.near=de,I.far=P.far=E.far=ye,(D!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,z=I.far),I.layers.mask=Y.layers.mask|6,E.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Ce=Y.parent,fe=I.cameras;H(I,Ce);for(let Le=0;Le<fe.length;Le++)H(fe[Le],Ce);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,I,Ce)};function X(Y,de,ye){ye===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_s*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let $=null;function _e(Y,de){if(u=de.getViewerPose(l||o),_=de,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ce=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,Ce=!0);for(let Pe=0;Pe<ye.length;Pe++){let Ue=ye[Pe],st=null;if(f!==null)st=f.getViewport(Ue);else{let pt=h.getViewSubImage(d,Ue);st=pt.viewport,Pe===0&&(e.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(M))}let ze=U[Pe];ze===void 0&&(ze=new Ct,ze.layers.enable(Pe),ze.viewport=new ot,U[Pe]=ze),ze.matrix.fromArray(Ue.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ue.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(st.x,st.y,st.width,st.height),Pe===0&&(I.matrix.copy(ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ce===!0&&I.cameras.push(ze)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Pe=h.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(fe&&fe.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let Pe=0;Pe<ye.length;Pe++){let Ue=ye[Pe].camera;if(Ue){let st=p[Ue];st||(st=new no,p[Ue]=st);let ze=h.getCameraImage(Ue);st.sourceTexture=ze}}}}for(let ye=0;ye<A.length;ye++){let Ce=v[ye],fe=A[ye];Ce!==null&&fe!==void 0&&fe.update(Ce,de,l||o)}$&&$(Y,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}let ve=new Sf;ve.setAnimationLoop(_e),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},gv=new Ze,Lf=new Oe;Lf.set(-1,0,0,0,1,0,0,0,1);function _v(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,M=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,e,t,n){let s={},r={};function o(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,S){let M=s[x.id];M===void 0&&(_(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(x,A);let v=e.render.frame;r[x.id]!==v&&(l(x),r[x.id]=v)}function c(x){let S=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,g=M.length;v<g;v++){let y=M[v];if(Array.isArray(y))for(let R=0,E=y.length;R<E;R++)u(y[R],v,R,A);else u(y,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,M,A){if(d(x,S,M,A)===!0){let v=x.__offset,g=x.value;if(Array.isArray(g)){let y=0;for(let R=0;R<g.length;R++){let E=g[R],P=b(E,!0);h(E,x.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function h(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,A){let v=x.value,g=S+"_"+M;if(Array.isArray(v)){A[g]===void 0&&(A[g]=[]);let y=A[g],R=!1;for(let E=0;E<v.length;E++)f(v[E],y,E)===!0&&(R=!0);return R}return f(v,A,g)}function f(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let A=S[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){let S=x.uniforms,M=0,A=16;for(let g=0,y=S.length;g<y;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let E=0,P=R.length;E<P;E++){let U=R[E],I=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(S[g])||Array.isArray(U.value),z=M;for(let B=0,ee=I.length;B<ee;B++){let H=I[B],X=b(H,D),$=M%A,_e=$%X.boundary,ve=$+_e;M+=_e,ve!==0&&A-ve<X.storage&&(M+=A-ve),B===0&&(z=M),M+=X.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((M-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let v=M%A;return v>0&&(M+=A-v),x.__size=M,x.__cache={},this}function b(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function yv(){return ai===null&&(ai=new hr(vv,16,16,Ji,jn),ai.name="DFG_LUT",ai.minFilter=Pt,ai.magFilter=Pt,ai.wrapS=Cn,ai.wrapT=Cn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Uc=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let b=f,m=new Set([Ja,Ka,ja]),p=new Set([gn,Yn,br,Cs,Xa,qa]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,v=null,g=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,U=null,I=null,D=null,z=null;this._outputColorSpace=tt;let V=0,B=0,ee=null,H=-1,X=null,$=new ot,_e=new ot,ve=null,Y=new xe(0),de=0,ye=t.width,Ce=t.height,fe=1,Le=null,gt=null,Pe=new ot(0,0,ye,Ce),Ue=new ot(0,0,ye,Ce),st=!1,ze=new ji,pt=new wa,bt=!1,Ft=!1,nt=new Ze,En=new O,dt=new ot,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xn=!1;function Vt(){return ee===null?fe:1}let F=n;function Qt(w,N){return t.getContext(w,N)}let ut,mt,he,Rt,De,Ge,C,T,k,te,Q,se,le,j,K,oe,L,J,q,ae,ie,re,Re;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){let N="webgl2";if(F=Qt(N,w),F===null)throw Qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(w){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne("WebGLRenderer: "+w.message),w}function He(){ut=new P_(F),ut.init(),ie=new fv(F,ut),mt=new y_(F,ut,e,ie),he=new hv(F,ut),mt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),I=F.createFramebuffer(),D=F.createFramebuffer(),z=F.createFramebuffer(),Rt=new U_(F),De=new Jx,Ge=new dv(F,ut,he,De,mt,ie,Rt),C=new I_(E),T=new Fm(F),re=new x_(F,T),k=new D_(F,T,Rt,re),te=new F_(F,k,T,re,Rt),J=new N_(F,mt,Ge),K=new b_(De),Q=new Kx(E,C,ut,mt,re,K),se=new _v(E,De),le=new $x,j=new rv(ut),L=new __(E,C,he,te,_,c),oe=new uv(E,te,mt),Re=new xv(F,Rt,mt,he),q=new v_(F,ut,Rt),ae=new L_(F,ut,Rt),Rt.programs=Q.programs,E.capabilities=mt,E.extensions=ut,E.properties=De,E.renderLists=le,E.shadowMap=oe,E.state=he,E.info=Rt}b!==gn&&(R=new B_(b,t.width,t.height,a,s,r));let ne=new bu(E,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w!==void 0&&(fe=w,this.setSize(ye,Ce,!1))},this.getSize=function(w){return w.set(ye,Ce)},this.setSize=function(w,N,W=!0){if(ne.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=w,Ce=N,t.width=Math.floor(w*fe),t.height=Math.floor(N*fe),W===!0&&(t.style.width=w+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(ye*fe,Ce*fe).floor()},this.setDrawingBufferSize=function(w,N,W){ye=w,Ce=N,fe=W,t.width=Math.floor(w*W),t.height=Math.floor(N*W),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(b===gn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(Pe)},this.setViewport=function(w,N,W,G){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,N,W,G),he.viewport($.copy(Pe).multiplyScalar(Vt()).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,N,W,G){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,N,W,G),he.scissor(_e.copy(Ue).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(w){he.setScissorTest(st=w)},this.setOpaqueSort=function(w){Le=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,W=!0){let G=0;if(w){let Z=!1;if(ee!==null){let ue=ee.texture.format;Z=m.has(ue)}if(Z){let ue=ee.texture.type,be=p.has(ue),ce=L.getClearColor(),ge=L.getClearAlpha(),Ae=ce.r,ke=ce.g,Je=ce.b;be?(x[0]=Ae,x[1]=ke,x[2]=Je,x[3]=ge,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=Ae,S[1]=ke,S[2]=Je,S[3]=ge,F.clearBufferiv(F.COLOR,0,S))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),L.dispose(),le.dispose(),j.dispose(),Ge.dispose(),De.dispose(),C.dispose(),te.dispose(),k.dispose(),re.dispose(),Re.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",fh),ne.removeEventListener("sessionend",ph),rs.stop()};function Ie(w){w.preventDefault(),Vr("WebGLRenderer: Context Lost."),P=!0}function Ve(){Vr("WebGLRenderer: Context Restored."),P=!1;let w=Rt.autoReset,N=oe.enabled,W=oe.autoUpdate,G=oe.needsUpdate,Z=oe.type;He(),Rt.autoReset=w,oe.enabled=N,oe.autoUpdate=W,oe.needsUpdate=G,oe.type=Z}function pe(w){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){let N=w.target;N.removeEventListener("dispose",rt),Ot(N)}function Ot(w){zi(w),De.remove(w)}function zi(w){let N=De.get(w).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,W,G,Z,ue){N===null&&(N=dn);let be=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ce=Rp(w,N,W,G,Z);he.setMaterial(G,be);let ge=W.index,Ae=1;if(G.wireframe===!0){if(ge=k.getWireframeAttribute(W),ge===void 0)return;Ae=2}let ke=W.drawRange,Je=W.attributes.position,Se=ke.start*Ae,Qe=(ke.start+ke.count)*Ae;ue!==null&&(Se=Math.max(Se,ue.start*Ae),Qe=Math.min(Qe,(ue.start+ue.count)*Ae)),ge!==null?(Se=Math.max(Se,0),Qe=Math.min(Qe,ge.count)):Je!=null&&(Se=Math.max(Se,0),Qe=Math.min(Qe,Je.count));let Tt=Qe-Se;if(Tt<0||Tt===1/0)return;re.setup(Z,G,ce,W,ge);let ft,ht=q;if(ge!==null&&(ft=T.get(ge),ht=ae,ht.setIndex(ft)),Z.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*Vt()),ht.setMode(F.LINES)):ht.setMode(F.TRIANGLES);else if(Z.isLine){let Ht=G.linewidth;Ht===void 0&&(Ht=1),he.setLineWidth(Ht*Vt()),Z.isLineSegments?ht.setMode(F.LINES):Z.isLineLoop?ht.setMode(F.LINE_LOOP):ht.setMode(F.LINE_STRIP)}else Z.isPoints?ht.setMode(F.POINTS):Z.isSprite&&ht.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ht.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ht=Z._multiDrawStarts,Te=Z._multiDrawCounts,$t=Z._multiDrawCount,et=ge?T.get(ge).bytesPerElement:1,os=De.get(G).currentProgram.getUniforms();for(let Wt=0;Wt<$t;Wt++)os.setValue(F,"_gl_DrawID",Wt),ht.render(Ht[Wt]/et,Te[Wt])}else if(Z.isInstancedMesh)ht.renderInstances(Se,Tt,Z.count);else if(W.isInstancedBufferGeometry){let Ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Ht);ht.renderInstances(Se,Tt,Te)}else ht.render(Se,Tt)};function dh(w,N,W,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),bt===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===Et&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,Cr(w,N,G),w.side=si,w.needsUpdate=!0,Cr(w,N,G),w.side=Et):Cr(w,N,G)}this.compile=function(w,N,W=null){W===null&&(W=w),U!==null&&U.renderStart(w,N,W),v=j.get(W),v.init(N),y.push(v),W.traverseVisible(function(Z){Z.isLight&&Z.layers.test(N.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),w!==W&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(N.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),Ft=this.localClippingEnabled,bt=K.init(this.clippingPlanes,Ft),bt===!0&&K.setGlobalState(this.clippingPlanes,N),U!==null&&oe.render(v.state.shadowsArray,W,N);let G=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ue=Z.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let ce=ue[be];dh(ce,W,N,Z),G.add(ce)}else dh(ue,W,N,Z),G.add(ue)}),v=y.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,N,W=null){let G=this.compile(w,N,W);return new Promise(Z=>{function ue(){if(G.forEach(function(be){let ge=De.get(be).currentProgram;(ge===void 0||ge.isReady())&&G.delete(be)}),G.size===0){Z(w);return}setTimeout(ue,10)}ut.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Yc=null;function Ap(w){Yc&&Yc(w)}function fh(){rs.stop()}function ph(){rs.start()}let rs=new Sf;rs.setAnimationLoop(Ap),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(w){Yc=w,ne.setAnimationLoop(w),w===null?rs.stop():rs.start()},ne.addEventListener("sessionstart",fh),ne.addEventListener("sessionend",ph),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(w,N);let W=ne.enabled===!0&&ne.isPresenting===!0,G=R!==null&&(ee===null||W)&&R.begin(E,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,N,ee),v=j.get(w,y.length),v.init(N),v.state.textureUnits=Ge.getTextureUnits(),y.push(v),nt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pt.setFromArrayCamera(N):ze.setFromProjectionMatrix(nt,In,N.reversedDepth),Ft=this.localClippingEnabled,bt=K.init(this.clippingPlanes,Ft),A=le.get(w,g.length),A.init(),g.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let be=E.xr.getDepthSensingMesh();be!==null&&jc(be,N,-1/0,E.sortObjects)}jc(w,N,0,E.sortObjects),A.finish(),U!==null&&U.updateLights(v.state.lightsArray),E.sortObjects===!0&&A.sort(Le,gt),xn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,xn&&L.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),bt===!0&&K.beginShadows();let Z=v.state.shadowsArray;if(oe.render(Z,w,N),bt===!0&&K.endShadows(),(G&&R.hasRenderPass())===!1){let be=A.opaque,ce=A.transmissive;if(v.setupLights(),N.isArrayCamera){let ge=N.cameras;if(ce.length>0)for(let Ae=0,ke=ge.length;Ae<ke;Ae++){let Je=ge[Ae];gh(be,ce,w,Je)}xn&&L.render(w);for(let Ae=0,ke=ge.length;Ae<ke;Ae++){let Je=ge[Ae];mh(A,w,Je,Je.viewport)}}else ce.length>0&&gh(be,ce,w,N),xn&&L.render(w),mh(A,w,N)}ee!==null&&B===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),G&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,N),re.resetDefaultState(),H=-1,X=null,y.pop(),y.length>0?(v=y[y.length-1],Ge.setTextureUnits(v.state.textureUnits),bt===!0&&K.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,U!==null&&U.renderEnd()};function jc(w,N,W,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){let be=N.isArrayCamera?pt:ze;if(!w.frustumCulled||w.intersectsFrustum(be)){G&&dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);let ce=te.update(w),ge=w.material;ge.visible&&A.push(w,ce,ge,W,dt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let be=N.isArrayCamera?pt:ze;if(!w.frustumCulled||w.intersectsFrustum(be)){let ce=te.update(w),ge=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),dt.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),dt.copy(ce.boundingSphere.center)),dt.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(ge)){let Ae=ce.groups;for(let ke=0,Je=Ae.length;ke<Je;ke++){let Se=Ae[ke],Qe=ge[Se.materialIndex];Qe&&Qe.visible&&A.push(w,ce,Qe,W,dt.z,Se,N)}}else ge.visible&&A.push(w,ce,ge,W,dt.z,null,N)}}}let ue=w.children;for(let be=0,ce=ue.length;be<ce;be++)jc(ue[be],N,W,G)}function mh(w,N,W,G){let{opaque:Z,transmissive:ue,transparent:be}=w;v.setupLightsView(W),bt===!0&&K.setGlobalState(E.clippingPlanes,W),G&&he.viewport($.copy(G)),Z.length>0&&Bo(Z,N,W),ue.length>0&&Bo(ue,N,W),be.length>0&&Bo(be,N,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function gh(w,N,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[G.id]===void 0){let Se=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[G.id]=new bn(1,1,{generateMipmaps:!0,type:Se?jn:gn,minFilter:Un,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ue=v.state.transmissionRenderTarget[G.id],be=G.viewport||$;ue.setSize(be.z*E.transmissionResolutionScale,be.w*E.transmissionResolutionScale);let ce=E.getRenderTarget(),ge=E.getActiveCubeFace(),Ae=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(Y),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),xn&&L.render(W);let ke=E.toneMapping;E.toneMapping=ri;let Je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),v.setupLightsView(G),bt===!0&&K.setGlobalState(E.clippingPlanes,G),Bo(w,W,G),Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Qe=0,Tt=N.length;Qe<Tt;Qe++){let ft=N[Qe],{object:ht,geometry:Ht,material:Te,group:$t}=ft;if(Te.side===Et&&ht.layers.test(G.layers)){let et=Te.side;Te.side=on,Te.needsUpdate=!0,_h(ht,W,G,Ht,Te,$t),Te.side=et,Te.needsUpdate=!0,Se=!0}}Se===!0&&(Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue))}E.setRenderTarget(ce,ge,Ae),E.setClearColor(Y,de),Je!==void 0&&(G.viewport=Je),E.toneMapping=ke}function Bo(w,N,W){let G=N.isScene===!0?N.overrideMaterial:null;for(let Z=0,ue=w.length;Z<ue;Z++){let be=w[Z],{object:ce,geometry:ge,group:Ae}=be,ke=be.material;ke.allowOverride===!0&&G!==null&&(ke=G),ce.layers.test(W.layers)&&_h(ce,N,W,ge,ke,Ae)}}function _h(w,N,W,G,Z,ue){U!==null&&Z.isNodeMaterial&&U.setObject(w,Z),w.onBeforeRender(E,N,W,G,Z,ue),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(E,N,W,G,w,ue),Z.transparent===!0&&Z.side===Et&&Z.forceSinglePass===!1?(Z.side=on,Z.needsUpdate=!0,E.renderBufferDirect(W,N,G,Z,w,ue),Z.side=si,Z.needsUpdate=!0,E.renderBufferDirect(W,N,G,Z,w,ue),Z.side=Et):E.renderBufferDirect(W,N,G,Z,w,ue),w.onAfterRender(E,N,W,G,Z,ue)}function xh(w){let N=0;for(let W of w)W.texture!==null&&N++;return N}function Cr(w,N,W){N.isScene!==!0&&(N=dn);let G=De.get(w),Z=v.state.lights,ue=v.state.shadowsArray,be=Z.state.version,ce=Q.getParameters(w,Z.state,ue,N,W,v.state.lightProbeGridArray),ge=Q.getProgramCacheKey(ce),Ae=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,ke),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ae===void 0&&(w.addEventListener("dispose",rt),Ae=new Map,G.programs=Ae,G.programVariants=new Map);let Je=Ae.get(ge);if(Je!==void 0){if(G.currentProgram===Je&&G.lightsStateVersion===be)return yh(w,ce),Je}else ce.uniforms=Q.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,W,ce),w.onBeforeCompile(ce,E),Je=Q.acquireProgram(ce,ge),Ae.set(ge,Je),G.uniforms=ce.uniforms;let Se=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Se.clippingPlanes=K.uniform),yh(w,ce),G.needsLights=Ip(w),G.lightsStateVersion=be,G.needsLights&&(Se.ambientLightColor.value=Z.state.ambient,Se.lightProbe.value=Z.state.probe,Se.sunLights.value=Z.state.sun,Se.sunLightShadows.value=Z.state.sunShadow,Se.directionalLights.value=Z.state.directional,Se.directionalLightShadows.value=Z.state.directionalShadow,Se.spotLights.value=Z.state.spot,Se.spotLightShadows.value=Z.state.spotShadow,Se.rectAreaLights.value=Z.state.rectArea,Se.ltc_1.value=Z.state.rectAreaLTC1,Se.ltc_2.value=Z.state.rectAreaLTC2,Se.pointLights.value=Z.state.point,Se.pointLightShadows.value=Z.state.pointShadow,Se.hemisphereLights.value=Z.state.hemi,Se.sunShadowMatrix.value=Z.state.sunShadowMatrix,Se.sunShadowCascade.value=Z.state.sunShadowCascade,Se.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Se.spotLightMatrix.value=Z.state.spotLightMatrix,Se.spotLightMap.value=Z.state.spotLightMap,Se.pointShadowMatrix.value=Z.state.pointShadowMatrix),G.numLightProbeGrids=xh(v.state.lightProbeGridArray),G.currentProgram=Je,G.uniformsList=null,Je}function Ep(w,N,W,G,Z){let ue=De.get(w),be=ue.currentProgram.id+","+G+","+Z,ce=ue.programVariants.get(be);return ce===void 0?(ce=Cr(w,N,W),ue.programVariants.set(be,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=G,ue.toneMapping=Z),ce}function vh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Sr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function yh(w,N){let W=De.get(w);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Rp(w,N,W,G,Z){N.isScene!==!0&&(N=dn),Ge.resetTextureUnits();let ue=N.fog,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ce=ee===null?E.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xe.workingColorSpace,ge=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ae=C.get(G.envMap||be,ge),ke=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Je=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Se=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color,ft=ri;G.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ft=E.toneMapping);let ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=ht!==void 0?ht.length:0,Te=De.get(G),$t=v.state.lights;if(bt===!0&&(Ft===!0||w!==X)){let _t=w===X&&G.id===H;K.setState(G,w,_t)}let et=!1,os=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==$t.state.version||Z.isBatchedMesh&&Te.batching===!1||!Z.isBatchedMesh&&Te.batching===!0||Z.isBatchedMesh&&Te.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Te.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Te.instancing===!1||!Z.isInstancedMesh&&Te.instancing===!0||Z.isSkinnedMesh&&Te.skinning===!1||!Z.isSkinnedMesh&&Te.skinning===!0||Z.isInstancedMesh&&Te.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Te.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Te.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Te.instancingMorph===!1&&Z.morphTexture!==null||Te.envMap!==Ae||G.fog===!0&&Te.fog!==ue||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Je||Te.morphTargets!==Se||Te.morphNormals!==Qe||Te.morphColors!==Tt||Te.morphTargetsCount!==Ht||Te.numLightProbeGrids!==xh(v.state.lightProbeGridArray)?et=!0:(Te.outputColorSpace!==ce||Te.toneMapping!==ft)&&(os=!0):(et=!0,Te.__version=G.version);let Wt=Te.currentProgram;(et===!0||os===!0)&&(Wt=os===!0?Ep(G,N,Z,ce,ft):Cr(G,N,Z),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Wt,Te));let zo=!1,Gi=!1,as=!1,$e=Wt.getUniforms(),kt=Te.uniforms;if(he.useProgram(Wt.program)&&(zo=!0,Gi=!0,as=!0),G.id!==H&&(H=G.id,Gi=!0),zo||X!==w){he.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),$e.setValue(F,"projectionMatrix",w.projectionMatrix),$e.setValue(F,"viewMatrix",w.matrixWorldInverse);let Bt=$e.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,En.setFromMatrixPosition(w.matrixWorld)),mt.logarithmicDepthBuffer&&$e.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&$e.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,Gi=!0,as=!0)}if(Te.needsLights&&($t.state.sunShadowMap.length>0&&$e.setValue(F,"sunShadowMap",$t.state.sunShadowMap,Ge),$t.state.directionalShadowMap.length>0&&$e.setValue(F,"directionalShadowMap",$t.state.directionalShadowMap,Ge),$t.state.spotShadowMap.length>0&&$e.setValue(F,"spotShadowMap",$t.state.spotShadowMap,Ge),$t.state.pointShadowMap.length>0&&$e.setValue(F,"pointShadowMap",$t.state.pointShadowMap,Ge)),Z.isSkinnedMesh){$e.setOptional(F,Z,"bindMatrix"),$e.setOptional(F,Z,"bindMatrixInverse");let _t=Z.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),$e.setValue(F,"boneTexture",_t.boneTexture,Ge))}Z.isBatchedMesh&&($e.setOptional(F,Z,"batchingTexture"),$e.setValue(F,"batchingTexture",Z._matricesTexture,Ge),$e.setOptional(F,Z,"batchingIdTexture"),$e.setValue(F,"batchingIdTexture",Z._indirectTexture,Ge),$e.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&$e.setValue(F,"batchingColorTexture",Z._colorsTexture,Ge));let Gn=W.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&J.update(Z,W,Wt),(Gi||Te.receiveShadow!==Z.receiveShadow)&&(Te.receiveShadow=Z.receiveShadow,$e.setValue(F,"receiveShadow",Z.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(kt.envMapIntensity.value=N.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=yv()),Gi){if($e.setValue(F,"toneMappingExposure",E.toneMappingExposure),Te.needsLights&&Cp(kt,as),ue&&G.fog===!0&&se.refreshFogUniforms(kt,ue),se.refreshMaterialUniforms(kt,G,fe,Ce,v.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){let _t=M,Bt=0;for(let fi of v.state.lightProbeGridArray)fi.texture!==null&&(_t.textures[Bt]=fi.texture,_t.min[Bt]=fi.boundingBox.min,_t.max[Bt]=fi.boundingBox.max,_t.resolution[Bt]=fi.resolution,Bt++);for(let fi in _t)_t[fi].length=Bt;kt.probesSH.value=_t.textures,kt.probesMin.value=_t.min,kt.probesMax.value=_t.max,kt.probesResolution.value=_t.resolution}Sr.upload(F,vh(Te),kt,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Sr.upload(F,vh(Te),kt,Ge),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&$e.setValue(F,"center",Z.center),$e.setValue(F,"modelViewMatrix",Z.modelViewMatrix),$e.setValue(F,"normalMatrix",Z.normalMatrix),$e.setValue(F,"modelMatrix",Z.matrixWorld),G.uniformsGroups!==void 0){let _t=G.uniformsGroups;for(let Bt=0,fi=_t.length;Bt<fi;Bt++){let Mh=_t[Bt];Re.update(Mh,Wt),Re.bind(Mh,Wt)}}return Wt}function Cp(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Ip(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,N,W){let G=De.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),De.get(w.texture).__webglTexture=N,De.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let W=De.get(w);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,W=0){ee=w,V=N,B=W;let G=null,Z=!1,ue=!1;if(w){let ce=De.get(w);if(ce.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,ce.__webglFramebuffer),$.copy(w.viewport),_e.copy(w.scissor),ve=w.scissorTest,he.viewport($),he.scissor(_e),he.setScissorTest(ve),H=-1;return}else if(ce.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(ce.__hasExternalTextures)Ge.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(ce.__boundDepthTexture!==ke){if(ke!==null&&De.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}let ge=w.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ue=!0);let Ae=De.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ae[N])?G=Ae[N][W]:G=Ae[N],Z=!0):w.samples>0&&Ge.useMultisampledRTT(w)===!1?G=De.get(w).__webglMultisampledFramebuffer:Array.isArray(Ae)?G=Ae[W]:G=Ae,$.copy(w.viewport),_e.copy(w.scissor),ve=w.scissorTest}else $.copy(Pe).multiplyScalar(fe).floor(),_e.copy(Ue).multiplyScalar(fe).floor(),ve=st;if(W!==0&&(G=I),he.bindFramebuffer(F.FRAMEBUFFER,G)&&he.drawBuffers(w,G),he.viewport($),he.scissor(_e),he.setScissorTest(ve),Z){let ce=De.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,W)}else if(ue){let ce=N;for(let ge=0;ge<w.textures.length;ge++){let Ae=De.get(w.textures[ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ge,Ae.__webglTexture,W,ce)}}else if(w!==null&&W!==0){let ce=De.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,W)}H=-1};function bh(w){let N=De.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=mt.textureFormatReadable(w.format),N.__typeReadable=mt.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,W,G,Z,ue,be,ce=0){if(!(w&&w.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(ge=ge[be],Array.isArray(ge)&&(ge=ge[0])),ge){he.bindFramebuffer(F.FRAMEBUFFER,ge);try{let Ae=w.textures[ce],ke=Ae.format,Je=Ae.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let Se=bh(Ae);if(Se.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&W>=0&&W<=w.height-Z&&F.readPixels(N,W,G,Z,ie.convert(ke),ie.convert(Je),ue)}finally{let Ae=ee!==null?De.get(ee).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,N,W,G,Z,ue,be,ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&be!==void 0&&(ge=ge[be],Array.isArray(ge)&&(ge=ge[0])),ge)if(N>=0&&N<=w.width-G&&W>=0&&W<=w.height-Z){he.bindFramebuffer(F.FRAMEBUFFER,ge);let Ae=w.textures[ce],ke=Ae.format,Je=Ae.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let Se=bh(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(N,W,G,Z,ie.convert(ke),ie.convert(Je),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Tt=ee!==null?De.get(ee).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,Tt);let ft=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jd(F,ft,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qe),F.deleteSync(ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,W=0){let G=Math.pow(2,-W),Z=Math.floor(w.image.width*G),ue=Math.floor(w.image.height*G),be=N!==null?N.x:0,ce=N!==null?N.y:0;Ge.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,be,ce,Z,ue),he.unbindTexture()},this.copyTextureToTexture=function(w,N,W=null,G=null,Z=0,ue=0){let be,ce,ge,Ae,ke,Je,Se,Qe,Tt,ft=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(W!==null)be=W.max.x-W.min.x,ce=W.max.y-W.min.y,ge=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,ke=W.min.y,Je=W.isBox3?W.min.z:0;else{let $e=Math.pow(2,-Z);be=Math.floor(ft.width*$e),ce=Math.floor(ft.height*$e),w.isDataArrayTexture?ge=ft.depth:w.isData3DTexture?ge=Math.floor(ft.depth*$e):ge=1,Ae=0,ke=0,Je=0}G!==null?(Se=G.x,Qe=G.y,Tt=G.z):(Se=0,Qe=0,Tt=0);let ht=ie.convert(N.format),Ht=ie.convert(N.type),Te;N.isData3DTexture?(Ge.setTexture3D(N,0),Te=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Te=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Te=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let $t=he.getParameter(F.UNPACK_ROW_LENGTH),et=he.getParameter(F.UNPACK_IMAGE_HEIGHT),os=he.getParameter(F.UNPACK_SKIP_PIXELS),Wt=he.getParameter(F.UNPACK_SKIP_ROWS),zo=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,ft.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),he.pixelStorei(F.UNPACK_SKIP_ROWS,ke),he.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);let Gi=w.isDataArrayTexture||w.isData3DTexture,as=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let $e=De.get(w),kt=De.get(N),Gn=De.get($e.__renderTarget),_t=De.get(kt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,Gn.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Bt=0;Bt<ge;Bt++)Gi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(w).__webglTexture,Z,Je+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(N).__webglTexture,ue,Tt+Bt)),F.blitFramebuffer(Ae,ke,Ae+be,ke+ce,Se,Qe,Se+be,Qe+ce,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||De.has(w)){let $e=De.get(w),kt=De.get(N);he.bindFramebuffer(F.READ_FRAMEBUFFER,D),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Gn=0;Gn<ge;Gn++)Gi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,Z,Je+Gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,Z),as?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,ue,Tt+Gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,ue),Z!==0?F.blitFramebuffer(Ae,ke,Ae+be,ke+ce,Se,Qe,Se+be,Qe+ce,F.COLOR_BUFFER_BIT,F.NEAREST):as?F.copyTexSubImage3D(Te,ue,Se,Qe,Tt+Gn,Ae,ke,be,ce):F.copyTexSubImage2D(Te,ue,Se,Qe,Ae,ke,be,ce);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else as?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Te,ue,Se,Qe,Tt,be,ce,ge,ht,Ht,ft.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,ue,Se,Qe,Tt,be,ce,ge,ht,ft.data):F.texSubImage3D(Te,ue,Se,Qe,Tt,be,ce,ge,ht,Ht,ft):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,Se,Qe,be,ce,ht,Ht,ft.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,Se,Qe,ft.width,ft.height,ht,ft.data):F.texSubImage2D(F.TEXTURE_2D,ue,Se,Qe,be,ce,ht,Ht,ft);he.pixelStorei(F.UNPACK_ROW_LENGTH,$t),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,et),he.pixelStorei(F.UNPACK_SKIP_PIXELS,os),he.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),he.pixelStorei(F.UNPACK_SKIP_IMAGES,zo),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),he.unbindTexture()},this.initRenderTarget=function(w){De.get(w).__webglFramebuffer===void 0&&Ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ge.setTextureCube(w,0):w.isData3DTexture?Ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ge.setTexture2DArray(w,0):Ge.setTexture2D(w,0),he.unbindTexture()},this.resetState=function(){V=0,B=0,ee=null,he.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var Uf=1.05;function Nf(){let i=[0,.12,.25,.5,.66,.83,Uf],e=[new ni("Pelvis.position",i,[.905,.696,.22,.205,.44,.705,.905].flatMap(n=>[0,n,0]))],t=(n,s)=>e.push(new qn(n+".quaternion",i,s.flatMap(([r,o=0,a=0])=>new At().setFromEuler(new Pn(r,o,a)).toArray())));t("Pelvis",[[0],[0,.07,.08],[0,.17,.24],[0,.18,.26],[0,.1,.14],[0],[0]]),t("Torso",[[.1],[-.23],[-.72,-.17,.16],[-.63,-.18,.18],[.16],[.54],[.08]]),t("Cabeza",[[0],[.22],[.58],[.54],[0],[-.24],[0]]),t("Muslo1",[[0],[-.97],[-1.52],[-1.53],[-1.6],[-1.21],[0]]),t("Pierna1",[[0],[.49],[.1],[.13],[1.14],[1.29],[.08]]),t("Botin1",[[0],[-.1],[.13],[.13],[.23],[.05],[0]]),t("Muslo-1",[[0],[-.68],[-2.04,-.55,-.59],[-2.1,-.55,-.64],[-1.84,-.32,-.41],[-.52],[0]]),t("Pierna-1",[[.1],[1.49],[2.55],[2.6],[2.32],[1.32],[.09]]);for(let n of[-1,1])t("Brazo"+n,[[0,0,n*.2],[.14,0,n*.9],[.6,0,n*1.15],[.61,0,n*.98],[.24,0,n*.65],[-.54,0,n*.57],[0,0,n*.2]]),t("Antebrazo"+n,[[-.2],[-.6],[-.18],[-.2],[-.42],[-.68],[-.26]]);return new Ii("Barrida",Uf,e)}function Oc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ct;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in h.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(h.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in h.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(h.morphAttributes[_]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,u),l+=_}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)h.push(f.getX(_)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Ff(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let b=0;b<o[u].length;++b)f.push(o[u][b][d]);let _=Ff(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}}return c}function Ff(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let _=0;_<t;_++){let b=u.getComponent(d,_);a.setComponent(d+h,_,b)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Mu(i,e){if(e===Jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mr||e===So){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Of(i){let e=new Map,t=new Map,n=i.clone();return Bf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Bf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Bf(i.children[n],e.children[n],t)}var Bc=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new zc(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Pi.extractUrlBase(e);o=Pi.resolveURL(l,this.path)}else o=Pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new pr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Vf){try{o[qe.KHR_BINARY_GLTF]=new Hu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new Eu;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new Wu(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new Xu;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new qu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function bv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function xt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Au=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],tn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ts(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ho(u),l.distance=h;break;case"spot":l=new uo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Eu=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let s=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,tt))}return Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(r,r)}return Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,tt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(r[0],r[1],r[2],tn),Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(r[0],r[1],r[2],tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,tt)),Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ku=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Zu=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Vu=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let _ of h){let b=new Ze,m=new O,p=new At,x=new O(1,1,1),S=new Mi(_.geometry,_.material,d);for(let A=0;A<d;A++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,A),c.SCALE&&x.fromBufferAttribute(c.SCALE,A),S.setMatrixAt(A,b.compose(m,p,x));let M=null;for(let A in c)if(A==="_COLOR_0"){let v=c[A];S.instanceColor=new Dn(v.array,v.itemSize,v.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let g=S.geometry;M=new ct,M.name=g.name;for(let y in g.attributes)M.setAttribute(y,g.attributes[y]);for(let y in g.morphAttributes)M.morphAttributes[y]=g.morphAttributes[y];g.index!==null&&M.setIndex(g.index),M.morphTargetsRelative=g.morphTargetsRelative;for(let y of g.groups)M.addGroup(y.start,y.count,y.materialIndex);g.boundingBox!==null&&(M.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(M.boundingSphere=g.boundingSphere.clone()),M.drawRange.start=g.drawRange.start,M.drawRange.count=g.drawRange.count,M.userData=Object.assign({},g.userData),S.geometry=M}let v=c[A];M.setAttribute(A,new Dn(v.array,v.itemSize,v.normalized))}at.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Vf="glTF",Co=12,zf={JSON:1313821514,BIN:5130562},Hu=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Co,r=new DataView(e,Co),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===zf.JSON){let l=new Uint8Array(e,Co+o,a);this.content=n.decode(l)}else if(c===zf.BIN){let l=Co+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=ju[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ju[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=wr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let _ in f.attributes){let b=f.attributes[_],m=c[_];m!==void 0&&(b.normalized=m)}h(f)},a,l,tn,d)})})}},Xu=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qu=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},Gc=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,_=e*l,b=_-l,m=-2*f+3*d,p=f-d,x=1-m,S=p-d+h;for(let M=0;M!==a;M++){let A=o[b+M+a],v=o[b+M+c]*u,g=o[_+M+a],y=o[_+M]*u;r[M]=x*A+S*v+m*g+p*y}return r}},Mv=new At,Yu=class extends Gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Mv.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gf={9728:Mt,9729:Pt,9984:Ha,9985:yr,9986:Rs,9987:Un},kf={33071:Cn,33648:nr,10497:$n},Su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sv={CUBICSPLINE:void 0,LINEAR:gs,STEP:ms},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Av(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ev(i){let e,t=i.extensions&&i.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=i.indices+":"+wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wu(i.targets[n]);return e}function wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cv=new Ze,Ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ps(r,a,s),ui(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Pi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Su[s.type],a=wr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Su[s.type],l=wr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,b,m;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(x);S||(b=new l(a,p*f,s.count*f/u),S=new cr(b,f/u),t.cache.add(x,S)),m=new lr(S,c,d%f/u,_)}else a===null?b=new l(s.count*c):b=new l(a,d,s.count*c),m=new vt(b,c,_);if(s.sparse!==void 0){let p=Su.SCALAR,x=wr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new x(o[1],S,s.sparse.count*p),v=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,y=A.length;g<y;g++){let R=A[g];if(m.setX(R,v[g*c]),c>=2&&m.setY(R,v[g*c+1]),c>=3&&m.setZ(R,v[g*c+2]),c>=4&&m.setW(R,v[g*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Gf[d.magFilter]||Pt,u.minFilter=Gf[d.minFilter]||Un,u.wrapS=kf[d.wrapS]||$n,u.wrapT=kf[d.wrapT]||$n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Mt&&u.minFilter!==Pt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,_){t.parse(d,f,_)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,_){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Dt(m);p.needsUpdate=!0,f(p)}),t.load(Pi.resolveURL(d,r.path),b,void 0,_)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),ui(d,o),d.userData.mimeType=o.mimeType||Rv(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new dr,nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ki,nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ai}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){let h=s[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],tn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let u=r.alphaMode||Tu.OPAQUE;if(u===Tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==St&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let h=r.emissiveFactor;a.emissive=new xe().setRGB(h[0],h[1],h[2],tn)}return r.emissiveTexture!==void 0&&o!==St&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,tt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ui(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ps(s,h,r),h})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Zf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Ev(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Zf(new ct,l,t),l.mode===Fn.TRIANGLE_STRIP?d=d.then(f=>Mu(f,So)):l.mode===Fn.TRIANGLE_FAN&&(d=d.then(f=>Mu(f,Mr))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Tv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,_=u.length;f<_;f++){let b=u[f],m=o[f],p,x=l[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,M=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&M?new Kr(b,x):new Ke(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Fn.LINES)p=new Si(b,x);else if(m.mode===Fn.LINE_STRIP)p=new vs(b,x);else if(m.mode===Fn.LINE_LOOP)p=new Qr(b,x);else if(m.mode===Fn.POINTS)p=new $r(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Av(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ui(p,r),m.extensions&&Ps(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ps(s,h[0],r),h[0];let d=new It;r.extensions&&Ps(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(an.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new Ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],_=s.samplers[f.sampler],b=f.target,m=b.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,x=s.parameters!==void 0?s.parameters[_.output]:_.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(_),u.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],_=h[2],b=h[3],m=h[4],p=[];for(let S=0,M=d.length;S<M;S++){let A=d[S],v=f[S],g=_[S],y=b[S],R=m[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let E=n._createAnimationTracks(A,v,g,y,R);if(E)for(let P=0;P<E.length;P++)p.push(E[P])}let x=new Ii(r,void 0,p);return ui(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Cv)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,_=h[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ur:l.length>1?u=new It:l.length===1?u=l[0]:u=new at,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ui(u,r),r.extensions&&Ps(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),ui(r,n),n.extensions&&Ps(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Of(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof nn||d instanceof Dt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Qi[r.path]===Qi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Qi[r.path]){case Qi.weights:u=Ri;break;case Qi.rotation:u=qn;break;case Qi.translation:case Qi.scale:u=ni;break;default:n.itemSize===1?u=Ri:u=ni;break}let h=s.interpolation!==void 0?Sv[s.interpolation]:gs,d=this._getArrayFromAccessor(n);for(let f=0,_=c.length;f<_;f++){let b=new u(c[f]+"."+Qi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),o.push(b)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ku(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qn?Yu:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Iv(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Ku(wr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){let b=Ku(wr[d.componentType]);c.multiplyScalar(b)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Zf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=ju[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Xe.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),ui(i,e),Iv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?wv(i,e.targets,t):i})}var kc=[{archivo:"modelos/local01.glb",arquero:!0,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Atajada",segundos:1.9,avanceZ_m:0,origenZ_m:0},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.88,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.06,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Despeje en carrera",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local02.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8475,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0396,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local03.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9409,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0982,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local04.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7984,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0089,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local05.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9718,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1176,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local06.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7895,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0033,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local07.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9576,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1086,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local08.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8252,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0256,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local09.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9051,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0758,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local10.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8878,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0649,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local11.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8403,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0351,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival01.glb",arquero:!0,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Atajada",segundos:1.9,avanceZ_m:0,origenZ_m:0},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9466,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1017,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Despeje en carrera",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival02.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.795,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0067,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival03.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9726,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1181,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival04.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7916,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0045,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival05.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.953,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1058,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival06.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8316,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0297,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival07.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8975,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.071,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival08.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8955,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0697,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival09.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8334,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0308,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival10.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9518,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.105,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival11.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7922,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0049,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]}];var Dv=new Bc,Lv="public/jugadores/",Uv=["Festejo \xB7 Baile","Festejo \xB7 Manos a las orejas","Festejo \xB7 Brazos al cielo","Festejo \xB7 A dormir"];async function Hf(i){let e=await fetch(Lv+i);if(!e.ok)throw new Error(i);return e}async function Wf(i,e=!1){let t=i.archivo.split("/").pop(),[n,s]=await Promise.all([Hf(t+".bin"),e?null:Hf(t.replace(".glb",".lod"))]),r=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=await Dv.parseAsync(r,""),a=s?new Uint32Array(await s.arrayBuffer()):null,c=[],l=0;for(let x=0;a&&x<o.parser.json.meshes.length;x++){let S=a[l++];c.push(new vt(a.subarray(l,l+S),1)),l+=S}let u=o.scene;u.name=t,u.getObjectByName("Balon").removeFromParent();let h=[];u.traverse(x=>{if(!x.isMesh||(x.geometry.computeVertexNormals(),x.isSkinnedMesh&&(x.frustumCulled=!1),e))return;let S=c[o.parser.associations.get(x).meshes];h.push({geo:x.geometry,high:x.geometry.index,low:S})});let d=new po(u),f=new Map;for(let x of o.animations){x.tracks=x.tracks.filter(M=>!M.name.startsWith("Balon."));let S=x.tracks.find(M=>M.name==="Pelvis.position");if(S&&!e)for(let M=2;M<S.values.length;M+=3)S.values[M]=0;f.set(x.name,d.clipAction(x))}if(e)return{root:u,actions:f,mixer:d};f.set("Barrida",d.clipAction(Nf()));let _,b;function m(x,S,M){b!==x&&(d.stopAllAction(),_=null,b=x,u.rotation.y=Math.atan2(x.dx,x.dz));let A="Reposo",v=1,g=0,y=!1,R=S.goal;if(R&&R.hero===x&&S.wait<=1.65){let U=(1.65-S.wait)*2;A=U<.78?"Correr":Uv[R.style],U>=.78&&(y=!0,v=f.get(A).getClip().duration/2.52)}else R?R.side===x.team&&(A="Festejo \xB7 Brazos al cielo"):x.slide?(A="Barrida",y=!0):x.motionTime>0?(A=x.motion,y=!0,g=i.animaciones.find(U=>U.nombre===A)?.contacto_s||0):!S.setPiece&&x.speed>.1&&(S.owner===x?(A=x.speed>7?"Carrera con bal\xF3n":"Conducci\xF3n corta",v=Math.min(1.65,x.speed/(x.speed>7?4.55:2.54))):(A=x.speed<3?"Caminar":"Correr",v=an.clamp(x.speed/(x.speed<3?1.6:6.5),.7,1.45)));let E=f.get(A)??f.get("Reposo");E!==_&&(E.reset().setLoop(y?Mo:Rc,y?1:1/0),E.clampWhenFinished=y,E.time=g,_&&(!y&&/^(Caminar|Correr|Carrera|Conducción)/.test(_.getClip().name)&&/^(Caminar|Correr|Carrera|Conducción)/.test(A)&&(E.time=_.time/_.getClip().duration*E.getClip().duration),E.crossFadeFrom(_,A==="Barrida"?.08:g?.055:.17,!1)),E.play(),_=E),A==="Barrida"&&(E.time=x.slide.age,v=0),E.timeScale=v,d.update(M),u.position.set(x.x,.012,x.z);let P=Math.atan2(x.dx,x.dz)-u.rotation.y;u.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-20*M)),u.visible=!0}function p(x){let S=u.position.distanceToSquared(x.position)<144;for(let{geo:M,high:A,low:v}of h)M.index=S?A:v}return{root:u,animate:m,detail:p}}async function Xf(i){let e=[],t=0,n=0;async function s(){for(;t<kc.length;){let r=t++;e[r]=await Wf(kc[r]),i(++n)}}return await Promise.all(Array.from({length:4},s)),e}async function Io(i,e){let{root:t,actions:n,mixer:s}=await Wf(kc[i],!0),r=e==="keeper",o=e==="italy",a=new xe(r?2106671:o?1263292:16764690),c=new xe(r?1448230:o?16776174:1589167),l=new xe(r?12173255:o?16448255:34638);t.traverse(x=>{if(!x.isMesh||x.name==="Cabeza"||x.name.startsWith("Botin"))return;let S=x.geometry.attributes.color,M=x.name.startsWith("Muslo")||x.parent.name==="Pelvis",A=x.name.startsWith("Pierna");if(x.name.startsWith("Antebrazo")&&!r)return;let g=new xe;for(let y=0;y<S.count;y++){g.fromBufferAttribute(S,y);let{r:R,g:E,b:P}=g,U=P>.35&&E>.35&&R>.35,I=P>R*1.4&&P>E,D=R>E*4&&R>P*3,z=E>R*1.4&&E>P*3;r?z&&g.copy(a).multiplyScalar(.55+E*.6):M?(o?I:U)&&g.copy(c).multiplyScalar(o?Math.min(1.1,P*32):P*1.3):A?(o?I:D)&&g.copy(o?a:l).multiplyScalar(o?P*2.2:R*2.2):(o?I:D)?g.copy(a).multiplyScalar(o?E>P*.4?.95:Math.min(P*20,1.2):Math.min(R*2.25,1.2)):!o&&U&&g.copy(l),S.setXYZ(y,g.r,g.g,g.b)}});let u=n.get(r?"Atajada":o?"Penal":"Festejo \xB7 Brazos al cielo");u.setLoop(Mo,1).play(),u.clampWhenFinished=!0;let h=t.getObjectByName("Pelvis"),d=t.getObjectByName("Cabeza"),f=t.getObjectByName("Torso"),_=d.quaternion.clone(),b=f.quaternion.clone(),m=h.position.clone();function p(x){d.quaternion.copy(_),f.quaternion.copy(b),h.position.copy(m),u.paused=!1,s.setTime(Math.max(0,Math.min(u.getClip().duration-.001,x))),_.copy(d.quaternion),b.copy(f.quaternion),m.copy(h.position)}return{root:t,pelvis:h,head:d,torso:f,sample:p}}var Po=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),qf={easy:"Pases sencillos y remates cercanos.",normal:"A\xF1ade paredes y cambios de ritmo. Anticipa tras 3 repeticiones.",hard:"A\xF1ade triangulaciones y tiros con efecto. Anticipa tras 2 repeticiones."};function Yf(i,e){let t=i==="hard",n=i==="easy",s=t?2:3,r=new Map,o=[],a=[],c=null,l=null;function u(p,x){p.push(x),p.length>4&&p.shift()}function h(p=[]){if(n||p.length<s)return null;let x=p.at(-1);return p.filter(S=>S===x).length>=s?x:null}function d(){a=[],c=null,l=null}function f(p){p!==c&&d(),c=null}function _(p,x){n||(r.has(p)||r.set(p,[]),u(r.get(p),x))}function b(p,x){if(!p||p.team)return null;let S=h(r.get(p));if(!S)return null;let M=S.x*.75+p.x*.25,A=S.z*.75+p.z*.25;return{marker:e.filter(g=>g.team&&g.slot&&g!==x).sort((g,y)=>Po(g,{x:M,z:A})-Po(y,{x:M,z:A}))[0],x:M,z:A}}function m(p,x,S){let M=Math.hypot(p.x,S);if(M<17)return{type:"shoot",curve:0};if(n)return{type:"run"};if(t&&M<25&&S>12)return{type:"shoot",curve:p.x<0?-1:1};let A=e.filter(y=>!y.team),v=A.some(y=>y.z>=p.z&&y.z-p.z<7&&Math.abs(y.x-p.x)<3),g=a.length?t?.14:.31:t?.55:1.05;if(x>=g&&a.length<(t?3:2)&&(v||a.length||x>1.65)){let y=e.filter(P=>P.team&&P.slot&&P!==p&&Po(P,p)>3&&Po(P,p)<21&&P.z>p.z-6),R=P=>{let U=Po(P,p);return A.some(z=>{let V=((z.x-p.x)*(P.x-p.x)+(z.z-p.z)*(P.z-p.z))/(U*U);return V>.08&&V<1.08&&Math.hypot(z.x-p.x-V*(P.x-p.x),z.z-p.z-V*(P.z-p.z))<1.35})?-1/0:(P===a[0]?t&&a.length===1?-10:14:0)+P.z-p.z-.48*U},E=y.sort((P,U)=>R(U)-R(P))[0];if(E&&Number.isFinite(R(E)))return a.push(p),l=p,c=E,{type:"pass",target:E}}return{type:"run",burst:!v&&x<1.45}}return{reset:d,receive:f,observePass:_,cover:b,attack:m,observeShot:p=>u(o,Math.sign(p)),keeperBias:()=>(h(o)??0)*(t?1.05:.65),get receiver(){return c},get runner(){return l}}}var Qu=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function jf(i,e,t){let{hero:n,style:s,sign:r}=i.goal,o=e[i.players.indexOf(n)],{root:a}=o,c=(1.65-i.wait)*2,l=Qu((c-.72)/.65),u=1-Qu(c/1.2),h=n.x<0?1:-1,d=3.2*(1-u),f=n.x+h*d,_=n.z-r*d*.42;a.position.set(f,.02,_),a.rotation.y=Math.atan2(h,-r*.42);let b=a.rotation.y+Math.PI+.28-.17*c,m=3.9-(s===0?1.05:2.12)*Qu(c/2.3),p=f-Math.sin(b)*m,x=_-Math.cos(b)*m;t(p,1.18+.35*l,x,f,1.02+(s===0?.1:.37)*l,_,36);for(let S of e){if(S===o)continue;let M=S.root.position.x-f,A=S.root.position.z-_,v=(M*(p-f)+A*(x-_))/m;v>-.3&&v<m&&Math.abs(M*(x-_)-A*(p-f))<m*.85&&(S.root.visible=!1)}}function Kf(i){let e=new Audio("public/audio/tribuna.wav"),t=new Audio("public/audio/grito.wav");e.loop=!0,e.volume=.23;let n=!0,s=!1,r=0;function o(f){f.play().catch(_=>{_.name!=="AbortError"&&(i.title="Audio no disponible. Pulsa H para reintentar.")})}function a(){s=!1,e.pause(),t.pause(),r=0}let c,l;function u(){try{if(!c){c=new AudioContext,l=c.createMediaStreamDestination();for(let f of[e,t]){let _=c.createMediaElementSource(f);_.connect(c.destination),_.connect(l)}}return c.resume(),l.stream.getAudioTracks()[0].clone()}catch{return null}}function h(){c?.resume(),s=!0,n&&o(e)}function d(f){if(!s)return;let _=f.startsWith("gol"),b=_?1:f==="atajada"?.62:f==="tiro"?.35:0;!b||b<=r||(r=b,n&&(t.volume=.62*b,t.playbackRate=_?1:.95,(_||t.paused)&&(t.currentTime=0,o(t))))}return i.onclick=()=>{n=!n,i.setAttribute("aria-pressed",String(n)),i.textContent=n?"Afici\xF3n \xB7 ON":"Afici\xF3n \xB7 OFF",i.title=n?"Silenciar afici\xF3n (H)":"Activar afici\xF3n (H)",n?s&&h():(e.pause(),t.pause())},{pause:a,start:h,react:d,recordTrack:u,update(f){return r=Math.max(0,r-f*.37),r}}}function Jf(i,e,t){let n=new Tn({color:16777215,side:Et}),s=new ei(.033,.04,1.65,12),r=new wi(.046,10,8),o=new bs(.94,1.06,32,1,0,Math.PI/2),a=new pn(.62,.4,16,4);a.translate(.31,0,0);let c=a.attributes.position,l=c.array.slice();for(let u of[-1,1])for(let h of[0,t]){let d=new It;d.name="Bander\xEDn de c\xF3rner",d.position.set(u*e,0,h);let f=new Ke(s,n);f.position.y=.825;let _=new Ke(r,n);_.position.y=1.65;let b=new Ke(a,n);b.position.y=1.42,b.rotation.y=u===1?.45:Math.PI-.45;let m=new Ke(o,n);m.rotation.x=Math.PI/2,m.scale.set(-u,h===0?1:-1,1),m.position.y=.009,d.add(f,_,b,m),i.add(d)}return u=>{for(let h=0;h<c.count;h++){let d=l[3*h],f=l[3*h+1];c.setY(h,f+d*(.045*Math.sin(9*d-4*u)-.12)),c.setZ(h,d*.16*Math.sin(13*d+2*f-5*u))}c.needsUpdate=!0,a.computeVertexNormals()}}function Qf(){let i=document.createElement("canvas"),e=1024;i.width=i.height=e;let t=i.getContext("2d"),n=t.createImageData(e,e),s=815,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;function o(u){let h=Float32Array.from({length:u*u},()=>r()-.5),d=(f,_)=>h[_%u*u+f%u];return(f,_)=>{let b=f*u/e,m=_*u/e,p=Math.floor(b),x=Math.floor(m),S=b-p,M=m-x;return(d(p,x)*(1-S)+d(p+1,x)*S)*(1-M)+(d(p,x+1)*(1-S)+d(p+1,x+1)*S)*M}}let a=o(9),c=o(64);for(let u=0;u<e;u++){let h=3*Math.sin(u*Math.PI/32)+1.6*Math.sin(u*Math.PI/8);for(let d=0;d<e;d++){let f=4*(u*e+d),_=h+a(d,u)*21+c(d,u)*30+(r()-.5)*56;n.data[f]=92+_,n.data[f+1]=145+_,n.data[f+2]=55+_*.65,n.data[f+3]=255}}t.putImageData(n,0,0);for(let u of["#c4d87480","#32541d99","#82ac4f85"]){t.beginPath(),t.strokeStyle=u;for(let h=0;h<48e3;h++){let d=r()*e,f=r()*e;t.moveTo(d,f),t.lineTo(d+r()*4-2,f+1+r()*5)}t.stroke()}let l=new sn(i);return l.wrapS=l.wrapT=$n,l.repeat.set(10,.5),l.colorSpace=tt,l.anisotropy=8,[14149077,16053733].map(u=>new Tn({map:l,color:u}))}var $f={inicio:"\xA1Arranca el partido! Mueven los azules.",pase:"La toca en corto.",pase2:"Busca un compa\xF1ero.",largo:"\xA1Pelota larga!",largo2:"\xA1La manda en largo!",azul:"Recupera el equipo azul.",rojo:"La recuperan los rojos.",tiro:"\xA1Le pega!",tiro2:"\xA1Remate!",atajada:"\xA1Qu\xE9 buena parada del arquero!",atajada2:"\xA1Se queda con ella el portero!",fuera:"\xA1Se fue desviado!",golAzul:"\xA1Gooool! \xA1Gol del equipo azul!",golAzul2:"\xA1Gooool! \xA1Marcan los azules!",golRojo:"\xA1Gooool! \xA1Gol del equipo rojo!",golRojo2:"\xA1Gooool! \xA1Marcan los rojos!",minuto:"Entramos en el \xFAltimo minuto.",cierre:"\xA1Quedan diez segundos!",empate:"\xA1Final del partido! Se reparten los puntos.",ganaAzul:"\xA1Termin\xF3 el encuentro! \xA1Victoria del equipo azul!",ganaRojo:"\xA1Se acab\xF3! Los rojos se llevan la victoria.",lluvia:"Empieza a llover sobre el estadio.",sol:"Vuelve a salir el sol.",sigue:"Sigue el partido."};function ep(i){let e=new Audio,t=new Set(["golAzul","golRojo","atajada","pase","largo","tiro"]),n={},s=!0,r=0,o=-1/0,a="",c,l,u;function h(){e.pause(),r=0,o=-1/0,a=""}function d(m){if(!s||l)return;let p=m.startsWith("gol")?5:["empate","ganaAzul","ganaRojo"].includes(m)?6:["atajada","fuera"].includes(m)?4:m==="tiro"?3:["inicio","minuto","cierre","lluvia","sol"].includes(m)?2:1,x=performance.now();if(!e.paused&&p<=r||p<3&&x-o<(p===1?4200:1900)||p<3&&a===m&&x-o<8500)return;let S=n[m]??0;n[m]=S+1;let M=t.has(m)&&S%2?m+"2":m;o=x,r=p,a=m,e.src="public/audio/narrador/"+M+".wav",e.play().catch(A=>{A.name!=="AbortError"&&(i.title="No se pudo reproducir la voz. Pulsa N para volver a activarla.")}),i.dataset.frase=$f[M]}function f(m){h(),c=m,l=!1,u=!1,d("inicio")}function _(m,p){if(!(m.wait&&m.time>0||l)){if(m.time)c>10&&m.time<=10?d("cierre"):c>60&&m.time<=60?d("minuto"):p!==u&&d(p?"lluvia":"sol");else{let[x,S]=m.score;d(x===S?"empate":x>S?"ganaAzul":"ganaRojo"),l=!0}u=p,c=m.time}}function b(m){s=!s,i.setAttribute("aria-pressed",String(s)),i.textContent=s?"Narrador \xB7 ON":"Narrador \xB7 OFF",i.title=s?"Silenciar narrador (N)":"Activar narrador (N)",s?m&&d("sigue"):h()}return{start:f,stop:h,say:d,update:_,toggle:b}}function tp(){let i=new It,e=[],t=[];function n(r,o,a,c=e,l=12){let u=new O(...r),h=new O(...o),d=new ei(a,a,u.distanceTo(h),l);d.applyQuaternion(new At().setFromUnitVectors(new O(0,1,0),h.clone().sub(u).normalize())),d.translate(...u.lerp(h,.5).toArray()),c.push(d)}let s=kn(0);n([-3.72,2.5,0],[3.72,2.5,0],.06,e,32),n([-3.66,.022,-s],[3.66,.022,-s],.022);for(let r of[-1,1]){let o=r*3.72;n([o,0,0],[o,2.5,0],.06,e,32),e.push(new wi(.06,24,16).translate(o,2.5,0)),n([o,0,0],[o,.045,0],.077,t),n([r*3.66,.022,0],[r*3.66,.022,-s],.022);for(let c=1;c<20;c++){let l=c*2.44/20;n([o,l,-.042],[r*3.66,l,-.06],.008,t,6)}for(let c=0;c<=5;c++){let l=-s*c/5;n([r*3.66,0,l],[r*3.66,.036,l],.032,t)}let a=ki(r*3.66,1);n([r*3.66,a,-kn(a)],[r*5.2,2.96,-5.3],.006),n([r*5.2,0,-5.3],[r*5.2,3,-5.3],.031,t)}for(let r=0;r<=60;r++){let o=7.32*r/60-3.66;n([o,2.5,-.04],[o,2.44,-.06],.008,t,6),r%5===0&&n([o,0,-s],[o,.036,-s],.033,t)}for(let[r,o]of[[e,16777215],[t,10858938]]){let a=Oc(r);i.add(new Ke(a,new Ai({color:o,roughness:.42,metalness:.12}))),r.forEach(c=>c.dispose())}return i}function np(){let i=[],e=[];function t(s,r,o){for(let a=0;a<=r;a++)for(let c=0;c<=s;c++){let l=i.length/3;i.push(...o(c/s,a/r)),c&&e.push(l-1,l),a&&e.push(l-s-1,l)}}t(60,20,(s,r)=>{let o=7.32*s-3.66,a=ki(o,1)*r;return[o,a,-kn(a)]});for(let s of[-3.66,3.66])t(18,20,(r,o)=>{let a=ki(s,r)*o;return[s,a,-r*kn(a)]});t(60,18,(s,r)=>{let o=7.32*s-3.66,a=ki(o,r);return[o,a,-r*kn(a)]});let n=new ct;return n.setAttribute("position",new Ye(i,3).setUsage(nu)),n.setIndex(e),new Si(n,new Ki({color:16777215,transparent:!0,opacity:.73,depthWrite:!1}))}function ip(i,e,t,n){let s=[8799532,13076573,15842193,14129267,6634541,14525561],r=p=>p[Math.floor(n()*p.length)],o={value:0},a=[{value:0},{value:0}];i.userData.animateFans=(p,x,S=x)=>{o.value=p,a[0].value=x,a[1].value=S};function c(p,x=null){let S=new Tn({map:x});return S.onBeforeCompile=M=>{M.uniforms.fanTime=o,M.uniforms.cheer=p,M.vertexShader=`attribute float fanColorPhase,fanDrop; uniform float fanTime,cheer;
`+M.vertexShader.replace("#include <project_vertex>",`
    vec4 fan=instanceMatrix*vec4(transformed,1.);
    float phase=fanColorPhase;
    float wave=sin(fanTime*4.+phase);
    float quiet=max(0.,-cheer);
    fan.y+=(1.-quiet)*.045*wave+max(0.,cheer)*.28*abs(sin(8.*fanTime+phase));
    fan.y-=quiet*(.075+fanDrop);
    fan.x+=(1.-quiet)*.044*sin(fanTime*2.8+phase);
    vec4 mvPosition=modelViewMatrix*fan;
    gl_Position=projectionMatrix*mvPosition;`)},S}function l(p,x){let S=document.createElement("canvas");S.width=512,S.height=128;let M=S.getContext("2d"),A=new sn(S);A.colorSpace=tt;let v=c(x,A);function g(y,R){M.fillStyle=y,M.fillRect(0,0,512,128);for(let E=0;E<512;E+=80)M.fillStyle=R,M.fillRect(E,0,p==="scarf"?31:13,128);M.fillStyle=R,M.fillRect(0,0,512,8),M.fillRect(0,120,512,8),p==="scarf"&&(M.fillStyle=y,M.fillRect(60,12,392,104),M.fillStyle=R,M.font="900 78px Arial",M.textAlign="center",M.fillText("\xA1VAMOS!",256,94)),A.needsUpdate=!0}return{material:v,paint:g}}let u=a.map(p=>({plain:c(p),solid:c(p),jersey:l("shirt",p),scarf:l("scarf",p)}));i.userData.setFanKits=p=>{u.forEach(({solid:x,jersey:S,scarf:M},A)=>{let[v,g]=p[A];x.color.setHex(v);let y="#"+x.color.getHexString(),R="#"+new xe(g).lerp(new xe(16777215),.09).getHexString();S.paint(y,R),M.paint(y,R)})};let h=new ei(.56,.46,1,7),d=new ys(.5,0),f=new Sn,_=new at;function b(p,x,S){if(!x.length)return;let M=new ct;M.index=p.index,M.attributes={...p.attributes},M.setAttribute("fanColorPhase",new Dn(Float32Array.from(x,v=>v[9]),1)),M.setAttribute("fanDrop",new Dn(Float32Array.from(x,v=>v[10]??0),1));let A=new Mi(M,S,x.length);x.forEach(([v,g,y,R,E,P,U,I,D],z)=>{_.position.set(v,g,y),_.scale.set(R,E,P),_.rotation.set(0,I,D,"YXZ"),_.updateMatrix(),A.setMatrixAt(z,_.matrix),A.setColorAt(z,new xe(U))}),i.add(A)}let m=0;return e.forEach(([p,x,S,M,A],v)=>{for(let g=0;g<4;g++){let{plain:y,solid:R,jersey:E,scarf:P}=u[Math.floor(g/2)],U=[],I=[],D=[],z=[],V=[],B=[],ee=[];for(let H=0;H<A;H++){let X=(H+.45)/A,$=p+(S-p)*X,_e=x+(M-x)*X;for(let ve=0;ve<16;ve++){let Y=g*64+ve*4,de=t(Y,$,_e),ye=t(Y+4,$,_e),Ce=de.distanceTo(ye),fe=Math.floor((Ce-.65)/.505);for(let Le=0;Le<fe;Le++){let gt=.5+((Le+.5+n()*.16)/fe-.5)*(1-.65/Ce),Pe=ve*4+gt*4;if(Math.abs(H-A*.42)<1.5&&Pe%8<1.65)continue;let Ue=t(Y+gt*4,$,_e),st=g%2===0?Math.abs(Ue.x)<21.5:Math.abs(Ue.z)<24.6;if(v===1&&st&&_e>13.8&&_e<25.7)continue;let ze=Math.atan2(-Ue.x,-Ue.z),pt=_e+.35+n()*.16,bt=new xe().setScalar(.68+.32*n()),Ft=r(s),nt=Ue.x*3.41+Ue.z*1.72,En=n()<.47,dt=n()<.35,dn=dt&&Le%3===0;(En?B:U).push([Ue.x,pt,Ue.z,.45,.69,.33,bt,ze,n()*.12-.06,nt]),I.push([Ue.x,pt+.47,Ue.z,.265,.34,.285,Ft,ze,0,nt]),z.push([Ue.x,pt+.555,Ue.z,.296,.225,.315,r([1577748,4532509,3548447,13344356,1317157]),ze,0,nt]),dn&&V.push([Ue.x,pt+.9,Ue.z,.99,.168,.036,16777215,ze,0,nt,.93]);for(let Vt of[-1,1]){let F=Vt*Math.cos(ze),Qt=-Vt*Math.sin(ze),ut=dt?.287:.207;D.push([Ue.x+F*ut,pt+(dt?.54:0),Ue.z+Qt*ut,.105,dt?.685:.54,.105,Ft,ze,Vt*(dt?-.33:.08),nt,dt?.49:0]),dt&&ee.push([Ue.x+F*.394,pt+.86,Ue.z+Qt*.394,.128,.155,.12,Ft,ze,0,nt,.93])}}}}b(h,U,R),b(h,B,E.material),b(d,I,y),b(d,z,y),b(f,D,y),b(d,ee,y),b(f,V,P.material),m+=I.length}}),m}var sp=(...i)=>new O(...i),Ui=14804447,rp=12168597,Fv=2109514;function An(i,e,t){let n=Math.floor(i/64)%4,s=i%64,r=n%2?40:22,o=n%2?22:40,a=Math.PI/48*(s<12?s-12:s>52?s-52:0),c=r*an.clamp((s-32)/20,-1,1)+Math.sin(a)*e,l=-o-e*Math.cos(a);return sp(c,t,l).applyAxisAngle(sp(0,1,0),-n*Math.PI/2)}function Ov(i,e){let t=document.createElement("canvas");t.width=2048,t.height=e*24;let n=t.getContext("2d");n.fillStyle="#c7ced3",n.fillRect(0,0,t.width,t.height);let s=["#971d41","#1844bb","#911f46"][i];for(let o=0;o<e;o++){let a=o*24;n.fillStyle="#758298",n.fillRect(0,a,2048,3);for(let c=0;c<256;c++){if(c%16<2)continue;let l=c*8;n.fillStyle=i===2&&(c<35||c>221)?"#94afc6":s,n.fillRect(l,a+3,8,20),n.fillStyle="rgba(0,0,26,"+(.08+Math.random()*.34)+")",n.fillRect(l,a+6,7,16),n.fillStyle="#ffffff32",n.fillRect(l,a+4,7,3)}if(o===Math.floor(e*.58))for(let c=0;c<2048;c+=256)n.fillStyle="#f3ede5",n.fillRect(c,a-6,51,46),n.fillStyle="#182034",n.fillRect(c+5,a+4,41,34)}let r=new sn(t);return r.colorSpace=tt,r.anisotropy=8,new St({map:r,side:Et})}function Bv(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d");e.font="900 340px Arial",e.textAlign="center",e.fillStyle="#ffda18",e.fillText("Hackathon",1024,371,1990);let t=new sn(i);return t.colorSpace=tt,t.anisotropy=8,new St({map:t,transparent:!0,depthWrite:!1,side:Et})}function op(){let i=new It,e=new Map;function t(m,p,x,S,M=x){let A=new Sn(x,M,m.distanceTo(p)),v=new at;v.position.lerpVectors(m,p,.5),v.lookAt(p),v.updateMatrix(),A.applyMatrix4(v.matrix),e.has(S)||e.set(S,[]),e.get(S).push(A)}function n(m,p,x,S,M,A,v=0,g=64,y=0,R=1){let E=[],P=[],U=[];for(let D=v;D<=g;D++){let z=A*64+D,V=(D-v)/(g-v);E.push(...An(z,m,p).toArray(),...An(z,x,S).toArray()),P.push(V,y,V,R);let B=2*(D-v);D>v&&U.push(B-2,B-1,B,B-1,B+1,B)}let I=new ct;I.setAttribute("position",new Ye(E,3)),I.setAttribute("uv",new Ye(P,2)),I.setIndex(U),I.computeVertexNormals(),i.add(new Ke(I,M))}let s=m=>new Tn({color:m,side:Et}),r=s(Ui),o=s(rp),a=s(Fv),c=[[25,1,42,11,23],[41,13,59,26,27],[58,28,76,43,26]];c.forEach(([m,p,x,S,M],A)=>{let v=Ov(A,M);for(let g=0;g<4;g++){n(m,p,x,S,v,g),n(m,p-1.5,m,p,r,g),n(x,S,x,S+1,a,g),n(x,S+1,x,S+1.5,r,g),A<2&&n(x,S,x-1,S+2,o,g);for(let y=g*64;y<(g+1)*64;y+=4)t(An(y,m,p+.06),An(y,x,S+.06),.5,Ui,.14)}}),n(58,29.6,76,44.6,Bv(),3,12,52);for(let m=0;m<4;m++){n(76,-.8,76,43,m===1?a:o,m);for(let p=4;p<42;p+=6)n(76.1,p,76.1,p+1.2,a,m)}for(let m=0;m<256;m+=2)t(An(m,76.6,0),An(m,76.6,44),1.4,rp),t(An(m,76,44),An(m,76,46),.18,Ui),t(An(m,76,46),An(m+2,76,46),.16,Ui);n(33,45,79,46,s(12898255),1,9,55);for(let m=73;m<=119;m+=2){let p=An(m,33,45.3),x=An(m,79,46.3),S=p.clone().lerp(x,.66);S.y+=4.3,t(p,x,.48,Ui),t(p,S,.4,Ui),t(S,x,.4,Ui);for(let M=1;M<9;M++){let A=M/9,v=A<.66?p.clone().lerp(S,A/.66):S.clone().lerp(x,(A-.66)/.34);t(p.clone().lerp(x,(M-1)/9),v,.2,Ui),t(p.clone().lerp(x,A),v,.18,Ui)}}for(let[m,p]of e)i.add(new Ke(Oc(p),s(m))),p.forEach(x=>x.dispose());let l=new Ke(new io(185,96),s(8884113));l.rotation.x=-Math.PI/2,l.position.y=-.8,i.add(l);let u=new Ke(new pn(1600,1600),s(4418627));u.rotation.x=-Math.PI/2,u.position.y=-1,i.add(u);let h=941;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function f(m,p,x){let S=new Mi(m,s(16777215),p),M=new at;for(let A=0;A<p;A++){let[v,g,y,R,E,P,U,I=0]=x(A);M.position.set(v,g,y),M.scale.set(R,E,P),M.rotation.y=I,M.updateMatrix(),S.setMatrixAt(A,M.matrix),S.setColorAt(A,new xe(U))}i.add(S)}i.userData.attendance=ip(i,c,An,d);let _=new Sn;f(_,4,m=>m<2?[0,-.76,m?143:-143,800,.06,16,5527908]:[m===2?129:-129,-.76,0,15,.06,800,5527908]);let b=[];for(let m=-12;m<=12;m++)for(let p=-10;p<=10;p++){if(Math.abs(m)<5&&Math.abs(p)<6)continue;let x=5+d()*13;b.push([m*34,x/2-1,p*31,15+d()*13,x,10+d()*10,d()>.5?13874833:13078386])}return f(_,b.length,m=>b[m]),f(_,b.length,m=>{let[p,x,S,M,A,v]=b[m];return[p,x+A/2,S,M+.4,1,v+.4,10571575]}),f(new ys(1,0),1850,m=>{let p=d()*Math.PI*2,x=m<480?1+d()*.04:1.4+d()*1.8,S=1.7+d()*3;return[Math.cos(p)*118*x,1+S*.5,Math.sin(p)*135*x,S,S*1.3,S,[2315063,4746280,3369017][m%3]]}),f(_,320,m=>[m%80*3.1-122,.05,(m<160?1:-1)*(125+6*(Math.floor(m/80)%2)),1.7,1.55,4,[16053739,3162970,7813161,7370618][m%4]]),i}function ap(i){let e=document.createElement("canvas");e.width=1440,e.height=480;let t=e.getContext("2d"),n=new sn(e);n.colorSpace=tt,n.anisotropy=8;let s=new St({map:n}),r=new pn(25.2,8.4,84,24),o=r.attributes.position,a=o.array.slice();function c(){t.fillStyle="#0a1e42",t.fillRect(0,0,1440,480),t.fillStyle="#bcfa52";for(let h of[10,460])t.fillRect(0,h,1440,10);i.draw(t,i.placements.tifo[0],95,33,1250,414);for(let h of[0,1]){t.save(),t.translate(h*1440,0),h&&t.scale(-1,1);for(let d=-1;d<6;d++)t.fillStyle=d%2?"#bcfa52":"#2371db",t.beginPath(),t.moveTo(0,84+d*60),t.lineTo(95,33+d*60),t.lineTo(95,62+d*60),t.lineTo(0,113+d*60),t.fill();t.restore()}n.needsUpdate=!0}function l(h,d){let f=d%2===0,_=new Ke(r,s);_.name="Tifo \xB7 Anthony Baldoceda \xB7 "+["Norte","Oeste","Sur","Este"][d],_.position.set(0,20.4,f?-68:-70),_.rotation.x=-.88,_.scale.set(f?1.7:1.95,2.22,1),h.add(_)}function u(h){for(let d=0;d<o.count;d++){let f=a[d*3],_=a[d*3+1],b=Math.sin(f*2.1+_*.45-h*1.8),m=Math.sin(f*.8-_*.6+h*2.3);o.setZ(d,.09*b+.18*m),o.setY(d,_+.06*m)}o.needsUpdate=!0}return{mount:l,paint:c,wave:u}}function zv(){let e=new Float32Array(156e3);for(let r=0;r<26e3;r++){let o=[Math.random()*98-49,Math.random(),Math.random()*135-15];e.set(o,r*6),e.set(o,r*6+3)}let t=new ct;t.setAttribute("position",new vt(e,3));let n=new Ln({uniforms:{elapsed:{value:0},strength:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
   uniform float elapsed;
   varying float opacity;
   void main(){
    float tail=mod(float(gl_VertexID),2.);
    float speed=15.+4.*fract(position.x*5.32);
    float h=37.*fract(position.y-elapsed*speed/37.)+tail*.42;
    vec3 p=vec3(position.x-.24*h,h,position.z+.09*h);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    float d=-eye.z;
    opacity=(1.-tail*.8)*smoothstep(2.,9.,d)*(1.-smoothstep(26.,52.,d));
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   varying float opacity;
   uniform float strength;
   void main(){
    gl_FragColor=vec4(.86,.94,1.,opacity*strength*.61);
   }`}),s=new Si(t,n);return s.frustumCulled=!1,s}function cp(i,e,t,n){let s=zv();i.add(s);let r=i.background.clone(),o=i.fog.color.clone(),a=e.color.clone(),c=new xe(6848150),l=new xe(9414588),u=new xe(13097983),h=e.intensity,d=i.fog.density,f=t.opacity,_,b,m,p;function x(){let v=an.smoothstep(b,0,1);i.background.copy(r).lerp(c,v),i.fog.color.copy(o).lerp(l,v),i.fog.density=d+.009*v,e.intensity=h*(1-.74*v),e.color.copy(a).lerp(u,v),t.opacity=f*(1-.65*v);let g=an.smoothstep(b,.27,1);s.visible=g>0,s.material.uniforms.elapsed.value=_,s.material.uniforms.strength.value=g;let y=b===0?"\u2600 Sol":b===1?"\u2602 Lluvia":m?"Sol \u2192 Lluvia":"Lluvia \u2192 Sol";n.textContent!==y&&(n.textContent=y),n.title=m?"Volver al sol (T)":"Activar lluvia (T)"}function S(){_=b=m=0,p=!1,x()}function M(){p=!0,m=1-m,x()}function A(v){_+=v,!p&&_>=10&&(m=1),b=an.clamp(b+(m?v:-v)/4,0,1),x()}return S(),{reset:S,toggle:M,update:A,get raining(){return b>.35}}}window.createSponsors=function(i){let e=[["Pragmatic",24,150,345,120],["Holistec",475,121,177,177],["GPer\xFA",761,118,338,182],["PJG System",27,404,338,107],["Imports King",486,380,152,156],["Anthony Baldoceda",760,395,338,125]],t={vallas:e,anuncio:e.slice(0,2),tifo:[e[5]],gol:[e[3]],estadisticas:[["Benchips"]]},n=new Image;n.src=i;let s=n.decode();function r(o,[a,c,l,u,h],d,f,_,b){if(o.save(),o.fillStyle="white",o.fillRect(d,f,_,b),u){let m=Math.min(_/u,b/h);o.drawImage(n,c,l,u,h,d+(_-u*m)/2,f+(b-h*m)/2,u*m,h*m)}else o.fillStyle="#12234a",o.textAlign="center",o.textBaseline="middle",o.font="bold "+Math.min(_/5,b/2)+"px sans-serif",o.fillText(a,d+_/2,f+b/2);o.restore()}return{ready:s,placements:t,draw:r}};var lp="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAK2BGoDASIAAhEBAxEB/8QAHgABAAICAgMBAAAAAAAAAAAAAAcIBgkBBQMECgL/xABqEAABAwMCAwQEBgsKBwsJBgcAAQIDBAUGBxEIEiEJEzFBFCJRYTI4V3GBkRUYGSNCdXaVsrPTFhczUmKCobG00iQ3WHKSwdElNTZDU1ZzdJOWokZVY2SUo8Lh8DRUZoTE1CZERWWDw/H/xAAcAQEAAgMBAQEAAAAAAAAAAAAAAQQCAwUGBwj/xAA4EQEAAgECBAMFBwQCAgMBAAAAAQIDBBEFEiExE0FRIjJhcbEGFFKBkaHRFTM0wULhByMWgvBy/9oADAMBAAIRAxEAPwDamAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//Z";function $u(i,e){let t=Math.hypot(i.vx,i.vz),n=i.y>.15||i.vy>0,s=n?i.spin*.006*e:0,r=n?1/(1+.009*Math.hypot(t,i.vy)*e):Math.max(0,1-(2.15+.014*t*t)*e/(t||1)),o=Math.cos(s)*r,a=Math.sin(s)*r,c=i.vx*o-i.vz*a;if(i.vz=i.vx*a+i.vz*o,i.vx=c,i.spin*=Math.exp(-(n?.5:4)*e),i.x+=i.vx*e,i.z+=i.vz*e,n&&(i.y+=i.vy*e-9.81*e*e/2,i.vy-=9.81*e,i.y<=.15)){i.y=.15;let l=-i.vy;i.vy=l>1.25?l*.56:0;let u=1-Math.min(.21,l*.023);i.vx*=u,i.vz*=u}n||(i.wx=i.vz/.15,i.wz=-i.vx/.15),i.roll+=i.wx*e,i.turn+=i.wz*e,i.yaw+=i.spin*e}function up(i,e,t){let n=e.speed,s=n>8?1.12:n>0?.78:.5,r=e.x+e.dx*s-i.x,o=e.z+e.dz*s-i.z,a=Math.hypot(r,o);i.nextTouch-=t;let c=i.vx*e.dx+i.vz*e.dz<-.1;if(i.nextTouch<=0||c||a>1.45||!n&&Math.hypot(i.vx,i.vz)>1.6){let l=n>8?.29:.21,u=Math.min(1/l,6/(a||1));i.vx=e.dx*n+r*u,i.vz=e.dz*n+o*u,n&&(i.vx+=.48*e.dx,i.vz+=.48*e.dz),i.nextTouch=l}$u(i,t)}var yt=110,Bn=37.5,cn=yt/2,_n=(i,e,t)=>Math.max(e,Math.min(t,i)),Zt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),hp=[[0,2],[-21,19],[-7,16],[7,16],[21,19],[-14,32],[0,29],[14,32],[-20,46],[20,46],[0,52]],Ds=i=>i.team?1:-1;function th({time:i,duration:e}){let t=Math.floor(5400*(1-i/e)+1e-7),n=s=>String(s).padStart(2,"0");return n(Math.floor(t/60))+":"+n(t%60)}var eh={easy:{press:5.4,run:5,keeper:3.6,power:.48,aim:4.6,passAfter:4.6},normal:{press:7,run:6.1,keeper:5,power:.68,aim:3.1,passAfter:3.5},hard:{press:8.5,run:7.4,keeper:6.5,power:.84,aim:2.95,passAfter:2.4}};function dp(i=()=>{},e=90,t="normal"){let n=Object.hasOwn(eh,t)?eh[t]:eh.normal,s=Array.from({length:22},(v,g)=>({team:+(g>=11),slot:g%11})),r=Yf(t,s),o={x:0,z:cn,y:.15},a={players:s,ball:o,score:[0,0],duration:e,time:e,wait:0,charge:0},c=(v,g,y)=>s.filter(R=>R.team===v&&R.slot&&R!==y).sort((R,E)=>Zt(R,g)-Zt(E,g))[0],l=a.stats=Array.from({length:2},()=>({possession:0,passes:0,shots:0,saves:0,corners:0,slides:0,blocks:0})),u=null;function h(v,g,y){v.motion=g,v.motionTime=y}function d(v){u!==null&&!v.slot&&v.team!==u&&h(v,"Atajada",1.25),r.receive(v),u!==null&&!v.slot&&v.team!==u?(l[v.team].saves++,i("atajada")):a.owner&&a.owner.team!==v.team&&i(v.team?"rojo":"azul"),u=null,a.last=v,a.owner=v,a.hold=0,a.charge=0,v.team?a.active=c(0,v):a.active=v,o.vx*=.17,o.vz*=.17,o.vy=Math.min(0,o.vy*.14),o.spin=0,o.nextTouch=0}function f(v){r.reset(),a.goal=null;for(let y of s){let[R,E]=hp[y.slot];Object.assign(y,{x:R,z:y.team?E:yt-E,dx:0,dz:Ds(y),stride:0,kick:0,speed:0,motionTime:0,slide:null})}a.active=s[10];let g=s[v*11+10];s[(1-v)*11+10].z=cn+Ds(g)*9.5,g.z=cn-Ds(g)*.57,a.owner=null,u=null,Object.assign(o,{x:0,y:.15,z:cn,vx:0,vy:0,vz:0,spin:0,wx:0,wz:0,roll:0,turn:0,yaw:0}),d(g)}f(0);function _(v,g,y,R,E,P=0){h(v,u!==null?"Tiro":v.slot?"Pase":"Despeje en carrera",.56);let U=Math.hypot(g-o.x,y-o.z)||1;v.dx=(g-o.x)/U,v.dz=(y-o.z)/U,v.kick=.28,Object.assign(o,{vx:v.dx*R,vz:v.dz*R,vy:E,spin:P,wx:v.dz*R*2,wz:-v.dx*R*2}),a.owner=null,a.last=v,a.charge=0}function b(v,g=!1,y=null){let R=I=>{let D=Zt(I,v)||1;return((I.x-v.x)*v.dx+(I.z-v.z)*v.dz)/D-Math.abs(D-(g?27:13))*.034},E=y??s.filter(I=>I!==v&&I.team===v.team&&I.slot).sort((I,D)=>R(D)-R(I))[0];v.team||r.observePass(v,E),l[v.team].passes++,i(g?"largo":"pase"),u=null;let P=Zt(E,o),U=g?_n(15+P*.36,20,31):_n(11+P*.52,12,22);_(v,E.x,E.z,U,g?_n(P*5.15/U,3.2,8):0),v.team||(a.active=E)}function m(v,g=0){l[v.team].shots++,i("tiro"),u=v.team;let y=v.team?Math.sin(a.time*4)*n.aim:_n(v.dx*4-v.x*.12,-3.15,3.15);v.team||r.observeShot(y);let R=v.team?n.power:a.charge,E=v.team&&g?g*.091*Zt(o,{x:0,z:yt}):y;_(v,E,v.team?yt:0,20+R*14,1.8+R*3.5,g*37)}function p(v,g,y,R){r.reset();let E=R<cn?0:yt,P=E===0?1:-1,U=y<0?-1:1,I=v==="banda",D=v==="esquina",z=U*(I?Bn:D?Bn-.45:4.7),V=I?_n(R,0,yt):E+P*(D?.45:5.5),B=v==="arco"?s[g*11]:c(g,{x:z,z:V});a.owner=null,a.charge=0,u=null,Object.assign(o,{x:z,z:V,y:I?1.93:.15,vx:0,vy:0,vz:0,spin:0,wx:0,wz:0});for(let ve of s)ve.slide=null,ve.motionTime=ve.stride=ve.kick=ve.speed=0,ve.team!==g&&(v==="arco"&&Math.abs(ve.x)<20.2&&Math.abs(ve.z-E)<16.6&&(ve.z=E+P*17),Zt(ve,o)<(I?2:9.15)&&(ve.x=z-U*(I?2.5:9.5)));let ee=I||D?-U:0,H=I?0:P;Object.assign(B,{x:z-.47*ee,z:V-.47*H,dx:ee,dz:H});let X=c(g,o,B);X.x=U*(I?29:D?26:12),X.z=I?_n(V+Ds(B)*4,3,yt-3):E+P*(D?6:19);let $=I?{x:U*20,z:_n(V+Ds(B)*13,6,yt-6)}:{x:U*(D?2:8),z:E+P*(D?10:41)},_e=s.filter(ve=>ve.team===g&&ve.slot&&ve!==X&&ve!==B).sort((ve,Y)=>Zt(ve,$)-Zt(Y,$))[0];Object.assign(_e,$),a.active=g?c(0,o):B,D&&l[g].corners++,a.setPiece={type:v,team:g,taker:B,short:X,long:_e,elapsed:0}}function x(v){let{type:g,taker:y,short:R,long:E}=a.setPiece,P=v?E:R,U=g==="banda",I=Zt(P,o),D=U?v?15:10:v?28:17,z=U?v?5.8:3.2:v?I*5.35/D:0;a.setPiece=null,i(v?"largo":"pase"),_(y,P.x,P.z,D,z),y.team||(a.active=P)}function S(v){let g=Math.abs(o.x)>Bn+.15?(Math.sign(o.x)*(Bn+.15)-v.x)/(o.x-v.x):1/0,y=+(o.z>cn),R=o.z<-.15||o.z>yt+.15?((y?yt+.15:-.15)-v.z)/(o.z-v.z):1/0;if(g===1/0&&R===1/0)return!1;let E=1-a.last.team;if(g+1e-9<R)p("banda",E,o.x,v.z+g*(o.z-v.z));else{let P=v.x+R*(o.x-v.x),U=v.y+R*(o.y-v.y);Math.abs(P)+.15<=3.66&&U+.15<=2.44?(i(y?"golRojo":"golAzul"),a.owner=null,a.goal=Go(o,y,y?yt:0),a.goal.hero=a.last.team===y?a.last:c(y,o),a.goal.style=(a.goal.hero.slot+a.score[y])%4,a.score[y]++,a.restart=1-y,a.wait=2):(u!==null&&i("fuera"),p(E===y?"esquina":"arco",E,P,o.z))}return!0}function M(v){if(!v.slot||v.slide||v.kick||a.owner?.team===v.team)return;let g=o.x-v.x,y=o.z-v.z,R=Math.hypot(g,y);R>.001&&(v.dx=g/R,v.dz=y/R),v.slide={age:0,hit:!1,initial:8.4+.32*v.speed},v.motionTime=v.speed=0,l[v.team].slides++}function A(v){let g=v.slide;if(!g||g.hit||g.age<.105||g.age>.59||o.y>.44||a.owner?.team===v.team)return!1;let y=o.x-v.x,R=o.z-v.z,E=y*v.dx+R*v.dz,P=y*v.dz-R*v.dx,U=.42+.51*Math.min(1,(g.age-.105)/.14);if(E<-.09||E>U+.23||Math.abs(P-.09)>.43)return!1;g.hit=!0,l[v.team].blocks++,a.owner&&(a.owner.kick=.36),a.owner=null,a.last=v,a.hold=a.charge=0,u=null,r.reset();let I=P<0?-3:3,D=6+Math.min(4,Math.hypot(o.vx,o.vz)*.18);return o.vx=v.dx*D+v.dz*I,o.vz=v.dz*D-v.dx*I,o.vy=1.15,o.spin=0,o.wx=o.vz/.15,o.wz=-o.vx/.15,!0}return a.action=(v,g=0)=>{if(a.wait||a.time<=0)return;if(a.setPiece){!a.setPiece.team&&(v==="j"||v==="l")&&x(v==="l");return}let y=a.active;if(v==="b"){M(y);return}if(!y.slide){if(v===" "&&(a.owner===y||!a.owner&&Zt(y,o)<1.32&&o.vy<=0&&o.y<1.2)){u=null;let R=y.speed*.82;_(y,o.x+y.dx,o.z+y.dz,R,4.6),h(y,"Levantada con empeine",.49),o.wx=-y.dz*13,o.wz=y.dx*13;return}a.owner===y?((v==="j"||v==="l")&&b(y,v==="l"),v==="shoot"&&m(y,g)):(!a.owner||a.owner.team)&&(v==="q"&&(a.active=c(0,o,y)),v==="j"&&Zt(y,o)<2.25&&o.y<1.6&&d(y))}},a.step=(v,g,y=v)=>{if(a.time<=0)return;if(a.time=Math.max(0,a.time-y),a.time<1e-8&&(a.time=0),a.wait>0){ko(a.goal,o,v),a.wait=Math.max(0,a.wait-v),a.wait||f(a.restart);return}if(a.setPiece){let I=a.setPiece;I.elapsed+=v,I.team&&I.elapsed>=1.6&&x(I.type!=="banda");return}a.owner&&(l[a.owner.team].possession+=v),a.hold+=v;let R=[c(0,o,a.active),c(1,o)],E=r.cover(a.owner,R[1]);for(let I of s){let D=Ds(I),z=I.team?0:yt;if(t==="hard"&&I===R[1]&&a.owner?.team===0&&a.hold>.8&&I.speed>5&&o.y<.35&&Zt(I,o)>2.9&&Zt(I,o)<3.3&&I.dx*a.owner.dx+I.dz*a.owner.dz<-.45&&M(I),I.slide){let X=I.slide,$=X.initial*Math.max(0,1-X.age/.62);I.x=_n(I.x+I.dx*$*v,-Bn+.4,Bn-.4),I.z=_n(I.z+I.dz*$*v,.6,yt-.6),X.age+=v,X.age>=1.05&&(I.slide=null);continue}let V=0,B=0,ee=5.6;if(I===a.active&&I.slot)V=g.x,B=g.z,ee=g.sprint?9:6.7,g.power&&a.owner===I&&(a.charge=Math.min(1,a.charge+v*1.4));else if(!I.slot)V=_n(o.x*.48+(I.team&&a.last.team===0?r.keeperBias():0),-3,3)-I.x,B=z+D*(Math.abs(z-o.z)<12?2.8:1.4)-I.z,ee=I.team?n.keeper:5;else if(I===a.owner){V=-I.x*.4,B=yt-z-I.z,ee=I.team?n.run:6.1;let X=r.attack(I,a.hold,B);X.type==="shoot"?m(I,X.curve):X.type==="pass"?b(I,!1,X.target):a.hold>n.passAfter&&Math.abs(B)>38?(r.reset(),b(I)):X.burst&&(ee+=1.35)}else if(I===E?.marker)V=E.x-I.x,B=E.z-I.z,ee=n.press;else if(I===r.receiver)ee=0;else if(I===r.runner&&I.z<yt-8)V=-I.x*.04,B=1,ee=n.run;else if(I===R[I.team]&&a.owner?.team!==I.team)V=o.x-I.x,B=o.z-I.z,ee=I.team?n.press:7;else{let[X,$]=hp[I.slot],_e=_n((o.z-z)*D*.64+$-29,6,yt-6);V=_n(X+o.x*.32,-31,31)-I.x,B=z+_e*D-I.z}let H=Math.hypot(V,B);if(I.motionTime=Math.max(0,I.motionTime-v),I.kick=Math.max(0,I.kick-v),I.speed=0,H>.12){I.dx=V/H,I.dz=B/H;let X=Math.min(H,ee*v);I.speed=X/v,I.x=_n(I.x+I.dx*X,-Bn+.4,Bn-.4),I.z=_n(I.z+I.dz*X,.6,yt-.6),I.stride+=X*2}else I.stride=0}let P=a.owner,U={x:o.x,y:o.y,z:o.z};if(P?up(o,P,v):$u(o,v),!(S(U)||s.some(A)))if(P){if(!P.slot&&a.hold>.6)P.dx=0,P.dz=Ds(P),b(P,!0);else if(a.hold>.6&&P.slot){let I=s.find(D=>!D.slide&&D.team!==P.team&&Zt(D,o)<(D.slot?.81:1.6));I&&d(I)}}else{let I=s.find(D=>!D.slide&&!D.kick&&(!D.slot||o.vy<=0)&&Zt(D,o)<(D.slot?.88:1.35)&&o.y<(D.slot?1.16:2.1));I&&!I.slot&&u!==null&&I.team!==u&&Zt(I,o)>.96&&Math.hypot(o.vx,o.vz)>18?(l[I.team].saves++,h(I,"Atajada",1.25),a.last=I,I.kick=.35,u=null,o.vx=(o.x<I.x?-1:1)*14,o.vz*=.36,o.vy=3.5):I?d(I):Math.hypot(o.vx,o.vz)<3&&Zt(a.active,o)>10&&(a.active=c(0,o))}},a}var Do=[["Transmisi\xF3n",()=>[23,12,17,0,1,7.6,32]],["T\xE1ctica a\xE9rea",()=>[0,29,10,0,0,7.5,43]],["Tras el lanzador",({x:i,z:e})=>[i+1.9,2.25,e+4.5,0,1,5,44]],["Desde el arco",()=>[2.9,1.65,.24,-.45,1.35,11,61]],["Lateral",()=>[-18,2.5,8,0,1.35,8,34]],["A ras de c\xE9sped",()=>[2.1,.31,18.5,-.3,1.45,5,61]],["Gr\xFAa orbital",({time:i})=>{let e=(i/13-.5)*Math.PI*1.22;return[19*Math.sin(e),7,7+19*Math.cos(e),0,1,7,39]}],["Estadio",()=>[226,183,-116,0,12,55,39]],["Porter\xEDa",()=>[9,1.68,-4.25,1.65,1.29,-.7,34]]];var we=i=>document.querySelector(i),pp=we("canvas"),ss=we("#menu"),Oi=we("#back"),Ls=we("#play"),ih=new Audio("public/ambiente.m4a"),mp=new Uc({canvas:pp,antialias:!0}),hn=new qr,zn=new Ct(35,16/9,.04,160);hn.background=new xe(10083066);hn.fog=new Xr(13429503,.009);hn.add(new co(16775935,10005142,1.85));var ah=new Ts(16772559,2.15);ah.position.set(-6,10,4);hn.add(ah);var Ni=16776174,fp=1197244,kv=16763400,Zv=1382438,{sin:hi,cos:sh,PI:$i}=Math,Wc=i=>Math.max(0,Math.min(1,i)),Zc=i=>Wc(i)**2*(3-2*Wc(i)),Vv=new Sn,Hv=new wi(.5,16,12),Uo=new Map;function ts(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}function Ar(i,...e){return ts(i,new It,...e)}function Lo(i,e,t,n,s,r,o,a,c=Vv){Uo.has(e)||Uo.set(e,e.isMaterial?e:new Tn({color:e}));let l=ts(i,new Ke(c,Uo.get(e)),t,n,s);return l.scale.set(r,o,a),l}var Fi=(...i)=>Lo(...i,Hv);function Wv(i,e,t,n,s,r,o,a,c="white"){let l=document.createElement("canvas");l.width=512,l.height=128;let u=l.getContext("2d");a&&(u.fillStyle=a,u.fillRect(0,0,512,128)),u.fillStyle=c,u.font="900 102px Arial",u.textAlign="center",u.fillText(e,256,101,475);let h=new sn(l);return h.colorSpace=tt,ts(i,new Ke(new pn(r,o),new St({map:h,transparent:!0})),t,n,s)}var es=window.createSponsors(lp),Xv=[...es.placements.vallas,...es.placements.estadisticas],rh=Xv.map(i=>{let e=document.createElement("canvas");e.width=960,e.height=240;let t=e.getContext("2d"),n=new sn(e);n.colorSpace=tt,n.anisotropy=Math.min(8,mp.capabilities.getMaxAnisotropy());function s(r){let[o,,,a,c]=i;t.fillStyle="#101e37",t.fillRect(0,0,960,240),t.fillStyle="white",t.fillRect(4,5,952,230),!r||!a?es.draw(t,[o],5,6,950,228):a/c<1.5?(es.draw(t,i,24,6,240,228),t.fillStyle="#101e37",t.textAlign="center",t.textBaseline="middle",t.font="900 107px Arial",t.fillText(o.toUpperCase(),602,123,640)):es.draw(t,i,5,6,950,228),n.needsUpdate=!0}return s(!1),{paint:s,material:new St({map:n,fog:!1})}}),Oo=ap(es);es.ready.then(()=>{Oo.paint(),rh.forEach(i=>i.paint(!0)),ss.hidden||Er(0,!0)}).catch(i=>console.warn("Vallas con texto provisional",i));function qv(i,e){let t=e%2?21:14,n=6/i.scale.x,s=new pn(n,1.5);for(let r=0;r<t;r++){let o=rh[(r+e*2)%rh.length];ts(i,new Ke(s,o.material),(r-(t-1)/2)*n,.75,-42)}}var Yv=Qf(),jv=[[1647937,1318452],[11536667,14737382]],Kv=[[fp,Ni],[kv,fp]],Os=op();Os.position.z=cn;hn.add(Os);var ch=Jf(hn,Bn,yt);function gp(i){let e=Ar(i);for(let r=-4;r<cn/5;r++)Lo(e,Yv[Math.abs(r%2)],0,-.06,r*5+2.5,100,.1,5);for(let[r,o]of[[40.32,16.5],[18.32,5.5],[Bn*2,cn]]){Lo(e,Ni,0,0,o,r,.01,.12);for(let a of[-1,1])Lo(e,Ni,a*r/2,0,o/2,.12,.01,o)}Lo(e,Ni,0,0,0,2*Bn,.01,.12),Fi(e,Ni,0,0,11,.25,.02,.25);let t=new fr(9.15,.055,5,80,1.84);ts(e,new Ke(t,Uo.get(Ni)),0,.008,11).rotation.set($i/2,0,.65),e.add(tp());let n=np(),s=n.geometry;e.add(n);{let r=e.clone();r.rotation.y=$i,r.position.z=yt,i.add(r);let o=r.children[e.children.indexOf(n)];o.geometry=s.clone();let a=s.attributes.position.array.slice();i.userData.nets=[n,o].map((c,l)=>{c.frustumCulled=!1;let u=c.geometry.attributes.position,h=!1;return d=>{!h&&!d||(wh(a,u.array,d,l?-1:1),u.needsUpdate=!0,h=!!d)}}),ts(i,new Ke(new fr(9.15,.063,6,96),Uo.get(Ni)),0,.01,cn).rotation.x=$i/2,Fi(i,Ni,0,.01,cn,.38,.02,.38)}for(let r=0;r<4;r++){let o=Ar(i,0,0,cn);r%2===0&&(o.position.z+=r===0?-20:20),o.rotation.y=r*$i/2,qv(o,r),Oo.mount(o,r)}}var qc=new St({color:1057584,transparent:!0,opacity:.29}),zs=Ar(hn);gp(zs);var Kn;async function Jv(){let[i,e,t,...n]=await Promise.all([Io(9,"italy"),Io(2,"italy"),Io(11,"keeper"),...Array.from({length:7},(r,o)=>Io(12+o,"brazil"))]);for(let r of[i,t,...n])zs.add(r.root),Fi(r.root,qc,.15,.012,-.08,.86,.008,.49),r===i&&(r.root.rotation.y=$i);i.head.geometry.dispose(),i.head.geometry=e.head.geometry;let s=Ar(i.head,0,.043,-.105);for(let r=0;r<8;r++){let o=.084-r*.006;Fi(s,2693394,.009*hi(r*2),-r*.031,-.025-.04*hi(r*.4),o,.067,o)}Fi(s,1322356,0,-.045,-.046,.087,.023,.089),Wv(i.torso,"BAGGIO",0,.409,-.124,.31,.07).rotation.y=$i,Kn={ten:i,keeper:t,brazil:n,tail:s}}var Kt=Ar(hn);Fi(Kt,Ni,0,0,0,.222,.222,.222);for(let i of["x","y","z"])for(let e of[-1,1])Fi(Kt,Zv,0,0,0,.082,.082,.082).position[i]=e*.083;var ns=Fi(hn,qc,0,.02,11,.24,.01,.2);function ln(i,e,t,n,s,r,o){zn.near=e>100?4:.15,zn.far=950,zn.position.set(i,e,t),zn.lookAt(n,s,r),zn.fov=o,zn.updateProjectionMatrix()}var un=we("#camera");Do.forEach(([i],e)=>un.add(new Option(e+1+" \xB7 "+i,String(e+1))));un.onchange=()=>{ss.hidden||Er(0,!0)};document.addEventListener("keydown",i=>{if(Fs.open||we("#publish").open||i.target.closest("#menu select")||i.altKey||i.ctrlKey||i.metaKey||i.repeat)return;let e=i.key.toLowerCase()==="c";if(!e&&!/^\d$/.test(i.key))return;let t=e?(un.selectedIndex+1)%un.length:Number(i.key);t>=un.length||(i.preventDefault(),un.selectedIndex=t,un.onchange())});function lh(){let i=hn.fog.density;hn.fog.density*=un.selectedIndex===8?.045:.61,mp.render(hn,zn),hn.fog.density=i}function Er(i,e=!1){e&&Os.userData.setFanKits(Kv);let t=Zc((i-9)/.8);Os.userData.animateFans(i,-t,t),Oo.wave(i),ch(i);let n=i-8.46,s=15.85,r=-1.22;if(Kn){let{ten:c,keeper:l,tail:u}=Kn,h=Wc((i-6.46)/2);c.sample(n<0?.55*Wc(i/6.46)+1.15*h:1.7+n);let d=c.pelvis.position.z;r=.01-c.pelvis.position.x-1.77*(1-h),s=19-d+1.49*(1-h),c.pelvis.position.x=c.pelvis.position.z=0,c.root.position.set(r,0,s);let f=Zc((i-10.25)/1.2);c.head.rotation.x+=.06*hi(i*2)+.49*f,c.torso.rotation.x+=.12*f,u.rotation.x=.18*hi(i*12)*hi($i*h)-.38*f,l.sample((n+.32)*1.26),l.root.position.x=l.pelvis.position.x*.54}let o=Math.max(0,n);Kt.position.set(-1.6*o,.115+8.92*o-4.905*o*o,11-21*o),Kt.rotation.set(-24*o,0,0),ns.position.set(Kt.position.x,.02,Kt.position.z),Kt.visible=ns.visible=o<1.59,Kn?.brazil.forEach((c,l)=>{let u=Math.max(0,i-11);c.sample(Math.max(0,i-9.75-l*.054)),c.root.position.set((l-3)*1.68,0,43-l%3*1.6+u*(1.85+l%3*.18));for(let h of[-1,1]){let d=h*hi(u*10+l)*Zc(u*3);c.root.getObjectByName("Muslo"+h).rotation.x+=.66*d,c.root.getObjectByName("Pierna"+h).rotation.x+=.82*Math.max(0,-d)}});let a=Do[un.selectedIndex-1];if(a)ln(...a[1]({x:r,z:s,time:i}));else if(e)ln(-4.3,1.71,19.9,-1.15,1.04,12,31);else if(i<.61)ln(24,13,20,0,.5,7,29);else if(i<4.83)ln(-1.96,1.61,13.06,-1.22,1.39,15.85,24+3*hi(i*.8));else if(i<10.05){let c=Zc((i-7.32)/2.19);ln(24-6*c,13-4*c,20-9*c,0,.61+c,7.75-7.75*c,30-11*c)}else i<11.6?ln(.57,1.77,12.38,r,1.49,s,26):ln(-1.1,1.49,51+(i-11.6)*.9,0,1.23,43+(i-11)*1.85,49);lh()}var Rr;function uh(){Me&&(No.hide(),Me=null,Kn.keeper.root.scale.x=1,we("#penalty").hidden=!0,Fo.visible=!1,Kn.brazil.forEach(i=>i.root.visible=!0),zs.userData.nets[0](null)),$v(),cancelAnimationFrame(Rr),ih.pause(),ss.hidden=!1,Oi.hidden=!0,Er(0,!0),Ls.focus()}async function hh(){Ls.disabled=!0,we("#pens").disabled=!0,Ls.textContent="Cargando\u2026";try{await Jv(),ss.hidden||Er(0,!0),Ls.textContent="Cinem\xE1tica"}catch(i){console.error(i),Ls.textContent="Reintentar cinem\xE1tica"}finally{Ls.disabled=!1,we("#pens").disabled=!1}}Ls.onclick=()=>{if(we("#start").disabled)return;if(!Kn)return hh();ss.hidden=!0,Oi.hidden=!1,Oi.focus(),ih.currentTime=0,ih.play().catch(()=>{});let i=performance.now();function e(t){let n=(t-i)/1e3;if(n>=13)return uh();Er(n),Rr=requestAnimationFrame(e)}e(i)};Oi.onclick=uh;document.addEventListener("keydown",i=>{i.key==="Escape"&&ss.hidden&&!Fs.open&&!we("#publish").open&&uh()});Er(0,!0);hh();var Us=Ar(hn),_p=we("#hud"),Gt=new Set;Us.visible=!1;var Jt=Kf(we("#fans")),is=ep(we("#narrator"));we("#narrator").onclick=()=>is.toggle(Be&&!Nt&&Be.time>0);var Bs=cp(hn,ah,qc,we("#weather"));we("#weather").onclick=()=>{Be?.time>0&&!Nt&&Bs.toggle()};var Be,Ns,Xc,Nt,Bi,Hc;async function Qv(){let i=we("#start");i.disabled=!0,we("#pens").disabled=!0;try{Ns=await Xf(e=>{i.textContent="Cargando "+e+" / 22"})}finally{i.disabled=!1,we("#pens").disabled=!Kn,i.textContent="\u25B6\u3000Jugar"}gp(Us);for(let e of Ns)Us.add(e.root),Fi(e.root,qc,.17,.005,-.1,.86,.008,.49);Xc=ts(Us,new Ke(new so(.29,.45,5),new St({color:12384850}))),Xc.rotation.z=$i}function $v(){Jt.pause(),is.stop(),Bs.reset(),Be=null,Gt.clear(),_p.hidden=!0,Us.visible=!1,zs.visible=!0,Kt.scale.setScalar(1),ns.scale.set(.24,.01,.2)}function xp(){let{x:i,z:e}=Be.ball;if(un.selectedIndex===8)return ln(...Do[7][1]()),Math.atan2(zn.position.x,zn.position.z-cn);if(un.selectedIndex===9){let l=e<cn?0:yt,u=l?1:-1,h=Math.abs(e-l)<16;return ln(-u*9,1.68,l+u*4.25,h?-u*1.65:i,1.29,h?l+u*.7:e,h?34:45),Math.atan2(zn.position.x-i,zn.position.z-e)}if(Be.goal&&un.selectedIndex===0){let{sign:l,line:u}=Be.goal;return ln(-l*3.6,3.05,u+l*7.6,0,1.1,u+l,43),0}let t=Be.time*.16,n=[[0,18,22],[17,15,9],[0,32,.1],[0,5,9],[0,4,-10],[-21,9,0],[3,1.7,8],[16*hi(t),11,16*sh(t)]],[s,r,o]=n[un.selectedIndex],a=Math.max(-41,Math.min(41,i+s)),c=Math.max(-5,Math.min(yt+6,e+o));return ln(a,r,c,i,.55,e,un.selectedIndex===2?51:55),Math.atan2(a-i,c-e)}function ey(i){let{players:e,active:t,score:n,time:s,wait:r,charge:o}=Be;Us.userData.nets.forEach((h,d)=>h(Be.goal?.side===d?Be.goal.impact:null)),Oo.wave(Be.duration-s),ch(Be.duration-s),we("#weather").disabled=Nt||!s;for(let h=0;h<e.length;h++){let d=e[h];Ns[h].animate(d,Be,i)}Xc.visible=!r,Xc.position.set(t.x,2.36,t.z);let a=Be.ball;Kt.position.set(a.x,a.y,a.z),ns.position.set(a.x,.02,a.z),Kt.rotation.set(a.roll,a.yaw,a.turn),we("#clock").textContent=th(Be),we("#goals").textContent=n[0]+" \u2013 "+n[1];let c=Be.setPiece,l=c?{banda:"Saque de banda",arco:"Saque de arco",esquina:"Tiro de esquina"}[c.type]+(c.team?" \xB7 Rojo (CPU)":" \xB7 Azul \xB7 J corto / L largo"):"",u=s?Nt?"Pausa \xB7 P para continuar":r?"\xA1GOL! \xB7 PJG SYSTEM":c?l:s>Be.duration-3?"Azul \xB7 Sigue el indicador verde":"":"Final \xB7 "+(n[0]===n[1]?"Empate":n[0]>n[1]?"Ganaste":"Gan\xF3 la CPU")+" \xB7 R para repetir";we("#banner").style.top=(r||c)&&!Nt&&s?"73%":s>Be.duration-3&&!Nt?"72%":"42%",we("#banner").hidden=!u,we("#banner").textContent=u,we("#power").hidden=!o,we("#power").value=o,Be.goal&&r<=1.65?jf(Be,Ns,ln):xp();for(let h of Ns)h.detail(zn);lh()}var ty=new URLSearchParams(location.search).has("rendimiento"),nh=0,Vc=0;function vp(i){ty&&!Nt&&(nh++,i-Vc>=2e3&&(Vc&&console.info(Ns.length+" jugadores \xB7 "+Math.round(nh*1e3/(i-Vc))+" FPS"),Vc=i,nh=0));let e=Math.max(0,(i-Bi)/1e3),t=Math.min(.2,e);if(Bi=i,!Nt&&Be.time>0){let n=xp(),s=(l,u)=>Number(Gt.has(l)||Gt.has(u)),r=s("d","arrowright")-s("a","arrowleft"),o=s("s","arrowdown")-s("w","arrowup"),a={x:r*sh(n)+o*hi(n),z:o*sh(n)-r*hi(n),sprint:Gt.has("shift"),power:Gt.has("k")};Bs.update(t);let c=Be.wait>0;for(Hc+=t*(c?.5:1),c||(Be.time=Math.max(0,Be.time-e));Hc>=1/60;)Be.step(1/60,a,0),Hc-=1/60;is.update(Be,Bs.raining),Os.userData.animateFans(Be.duration-Be.time,Jt.update(t)),Be.time||Jt.pause()}ey(Nt||!Be.time?0:t),Rr=requestAnimationFrame(vp)}var oh=we("#difficulty");oh.onchange=()=>{we("#strategy").textContent=qf[oh.value]};oh.onchange();we("#start").onclick=async()=>{if(cancelAnimationFrame(Rr),!Ns){let i=we("#menu [role=alert]");i.textContent="";try{await Qv()}catch(e){console.error(e),i.textContent="No se pudo cargar la plantilla. Pulsa Jugar para reintentar.";return}}Os.userData.setFanKits(jv),Bs.reset(),Be=dp(i=>{is.say(i),Jt.react(i)},Number(we("#duration").value),we("#difficulty").value),Nt=!1,Gt.clear(),Jt.start(),is.start(Be.duration),ss.hidden=!0,_p.hidden=!1,Oi.hidden=!1,Oi.focus(),zs.visible=!1,Us.visible=!0,Kt.visible=ns.visible=!0,Kt.scale.setScalar(1.4),ns.scale.set(.336,.01,.28),Bi=performance.now(),Hc=0,vp(Bi)};document.addEventListener("keydown",i=>{if(!Be||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.key.toLowerCase();if(e==="e"&&!i.repeat){i.preventDefault(),bp();return}if(!(Fs.open||we("#publish").open)&&((e.startsWith("arrow")||e===" ")&&i.preventDefault(),!i.repeat)){if(e==="h"){we("#fans").click();return}if(e==="n"){we("#narrator").click();return}if(e==="p"){Nt=!Nt,Nt?(is.stop(),Jt.pause()):Be.time&&Jt.start(),Gt.clear();return}if(e==="r"&&!Be.time){we("#start").click();return}if(!Nt){if(e==="t"){we("#weather").click();return}Gt.add(e),Be.action(e)}}});document.addEventListener("keyup",i=>{let e=i.key.toLowerCase();Be&&!Nt&&Gt.has(e)&&e==="k"&&Be.action("shoot",Number(Gt.has("x"))-Number(Gt.has("z"))),Gt.delete(e)});window.addEventListener("blur",()=>{Gt.clear(),Be&&(Nt=!0,is.stop(),Jt.pause())});var Fs=we("#numbers"),yp=!1;function bp(){if(Fs.open){Fs.close();return}if(!Be)return;yp=!Nt&&Be.time>0,Nt=!0,Gt.clear(),Jt.pause(),is.stop();let[i,e]=Be.stats,t=i.possession+e.possession,n=t?Math.round(100*i.possession/t):null,s=[["Goles",...Be.score],["Posesi\xF3n",n===null?"\u2014":n+"%",n===null?"\u2014":100-n+"%"],["Pases intentados",i.passes,e.passes],["Remates",i.shots,e.shots],["Atajadas",i.saves,e.saves],["Barridas con contacto",i.blocks+" / "+i.slides,e.blocks+" / "+e.slides],["Tiros de esquina",i.corners,e.corners]];we("#statsClock").textContent=th(Be),we("#numbers tbody").innerHTML=s.map(([r,o,a])=>"<tr><td>"+o+"</td><td>"+r+"</td><td>"+a+"</td></tr>").join(""),Fs.showModal()}we("#stats").onclick=we("#closeStats").onclick=bp;Fs.onclose=()=>{yp&&Be&&document.hasFocus()&&(Nt=!1,Bi=performance.now(),Jt.start()),Oi.focus()};var No=Sh(pp,es,Jt),Me=null,Fo=ts(zs,new Ke(new bs(.19,.24,40),new St({color:12844866,depthTest:!1,side:Et})));Fo.visible=!1;Fo.renderOrder=100;var di=we("#shootPen");function Mp(){No.hide(),we("#penalty").classList.remove("live"),we("#clipStatus").textContent="",Object.assign(Me,{x:0,y:1.15,power:0,charging:!1,elapsed:0,flight:null,reported:!1,finished:!1}),we("#penPower").hidden=!1,we("#penInfo").textContent="Flechas o WASD para apuntar \xB7 Mant\xE9n K o el bot\xF3n y suelta",we("#penSponsor").textContent="Pragmatic + Holistec",di.textContent="Mant\xE9n para tirar",di.disabled=!1,Gt.clear()}we("#pens").onclick=()=>{if(!Kn)return hh();we("#start").disabled||(cancelAnimationFrame(Rr),ss.hidden=!0,Oi.hidden=!1,we("#penalty").hidden=!1,Kn.brazil.forEach(i=>i.root.visible=!1),Me={count:0,goals:0,time:0},Mp(),Oi.focus(),Jt.start(),Bi=performance.now(),wp(Bi))};function Sp(){if(Me){if(Me.finished){Me.count===5&&(Me.count=0,Me.goals=0),Mp();return}Me.flight||(Me.charging=!0)}}function Tp(){Me?.charging&&(Me.charging=!1,Me.elapsed=-2.6,No.start(),we("#penalty").classList.add("live"),Me.direction=Math.floor(Math.random()*3)-1,Me.flight=Ah(Me.x,Me.y,Me.power,Me.direction),di.disabled=!0,di.textContent="En juego",we("#penInfo").textContent="Lanzamiento en curso")}di.onpointerdown=i=>{di.setPointerCapture(i.pointerId),Sp()};di.onpointerup=Tp;di.onpointercancel=()=>{Me&&(Me.charging=!1)};document.addEventListener("keydown",i=>{if(!Me||we("#publish").open||i.ctrlKey||i.metaKey||i.altKey)return;let e=i.key.toLowerCase();(e.startsWith("arrow")||e===" "||e==="enter")&&i.preventDefault(),!i.repeat&&(e==="k"||e===" "||e==="enter"?Sp():e==="t"?Bs.toggle():e==="h"?we("#fans").click():Gt.add(e))});document.addEventListener("keyup",i=>{Me&&["k"," ","enter"].includes(i.key.toLowerCase())&&Tp()});window.addEventListener("blur",()=>{Me&&(Me.charging=!1)});function wp(i){let e=Math.min(.1,(i-Bi)/1e3);Bi=i;let{ten:t,keeper:n}=Kn;Me.time+=e;let s=Me.flight;if(s)Me.elapsed+=e;else{let c=(l,u)=>Number(Gt.has(l)||Gt.has(u));Me.x=an.clamp(Me.x+e*3.5*(c("d","arrowright")-c("a","arrowleft")),-4,4),Me.y=an.clamp(Me.y+e*2*(c("w","arrowup")-c("s","arrowdown")),.19,2.7),Me.charging&&(Me.power=Math.min(1,Me.power+e*.82))}let r=Math.max(0,Me.elapsed);if(t.sample(Math.min(4.1,r)),t.root.position.set(.01,0,19),n.sample(Me.direction&&r>1.43?Math.min(1.9,(r-1.43)*1.35):0),n.root.scale.x=s&&Me.direction?Me.direction:1,n.root.position.x=(Me.direction||0)*n.pelvis.position.x*.54,s&&r>1.7){r-e<=1.7&&Jt.react("tiro");for(let c=Math.min(e,r-1.7);c>0;c-=1/120)s.step(Math.min(c,1/120));s.result&&!Me.reported&&(Me.reported=!0,Me.resultAt=r,Me.count++,s.goal?(Me.goals++,Jt.react("golAzul")):s.result==="Atajado"&&Jt.react("atajada"),we("#penSponsor").textContent=s.goal?"\xA1GOL! \xB7 PJG SYSTEM":s.result,we("#penInfo").textContent="Benchips \xB7 "+s.kmh+" km/h \xB7 "+Math.round(Me.power*100)+" % \xB7 "+(s.zone||s.result),we("#penPower").hidden=!0),Me.reported&&r>Me.resultAt+2.65&&!Me.finished&&(No.stop(!!s.goal),Me.finished=!0,di.disabled=!1,di.textContent=Me.count===5?"Nueva serie \xB7 Enter":"Siguiente penal \xB7 Enter")}we("#penPower progress").value=Me.power,we("#penScore").textContent="Penales "+Me.count+"/5 \xB7 Goles "+Me.goals,Fo.visible=!s,Fo.position.set(Me.x,Me.y,.05);let o=s?.b??{x:0,y:.15,z:11};Kt.visible=ns.visible=!0,Kt.scale.setScalar(1.35),Kt.position.set(o.x,o.y,o.z),ns.position.set(o.x,.02,o.z),Kt.rotation.x=(o.z-11)*5,zs.userData.nets[0](s?.goal?.impact),Bs.update(e),Os.userData.animateFans(Me.time,Jt.update(e)),Oo.wave(Me.time),ch(Me.time);let a=Do[un.selectedIndex-1];Me.elapsed<0?ln(0,13,18+Me.elapsed*2,0,18,-33,34):a?ln(...a[1]({x:.01-t.pelvis.position.x,z:19-t.pelvis.position.z,time:Me.time})):ln(-2.6,3.1,21.5,0,.7,5,33),lh(),s&&No.draw(Me,i),Rr=requestAnimationFrame(wp)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
