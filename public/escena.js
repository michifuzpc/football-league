(()=>{var Wt=i=>document.querySelector(i),Kc="\xA1Gol Benchips! \u26BD As\xED se vive un penal en Football League. #ReadySetGo",Cp=["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4","video/webm;codecs=vp8,opus","video/webm"];function Sh(i,e,t){let n=Wt("#transmission"),s=n.getContext("2d",{alpha:!1}),r=Wt("#publish"),o=Wt("#preview"),a=Wt("#downloadGoal"),c=Wt("#shareStatus"),l=Wt("#openGoal"),u=Wt("#shareGoal"),h,d,f,g=0;Wt("#caption").value=Kc,l.onclick=()=>{d&&(c.textContent="",r.showModal(),o.currentTime=0,o.play().catch(()=>{}))},Wt("#closeGoal").onclick=()=>r.close(),r.onclose=()=>o.pause(),Wt("#copyGoal").onclick=async()=>{try{await navigator.clipboard.writeText(Kc),c.textContent="Texto copiado"}catch{Wt("#caption").select(),c.textContent="Copia el texto seleccionado."}},u.onclick=async()=>{o.pause();let M={files:[d],text:Kc,title:"\xA1Gol Benchips!"};try{if(!navigator.canShare?.(M)){c.textContent="Este navegador no permite compartir archivos directamente. Descarga el video y copia el texto para publicarlo en tu red social.";return}await navigator.share(M),c.textContent="Video enviado al men\xFA de compartir. Confirma la publicaci\xF3n en la red elegida."}catch(_){c.textContent=_.name==="AbortError"?"Se cancel\xF3 el env\xEDo.":"Descarga el video y copia el texto para compartirlo manualmente."}};function y(M=!1){let _=h;_&&(h=null,_.keep=M,_.rec.state!=="inactive"&&_.rec.stop())}function p(){y(),Wt("#clipStatus").textContent="",n.hidden=!1,g=0;let M;try{let _=Cp.find(D=>MediaRecorder.isTypeSupported(D));M=n.captureStream(30);let b=t.recordTrack();b&&M.addTrack(b);let C=new MediaRecorder(M,{..._?{mimeType:_}:{},videoBitsPerSecond:45e5}),R={rec:C,keep:!1},E=[];C.ondataavailable=D=>{D.data.size&&E.push(D.data)},C.onerror=()=>{Wt("#clipStatus").textContent="Error al grabar el penal."},C.onstop=()=>{if(M.getTracks().forEach(O=>O.stop()),!R.keep)return;if(!E.length){Wt("#clipStatus").textContent="No se pudo guardar el gol.";return}let D=(C.mimeType||E[0].type).split(";")[0];d=new File(E,["Gol-Benchips."+(D==="video/mp4"?"mp4":"webm")],{type:D}),f&&URL.revokeObjectURL(f),f=URL.createObjectURL(d),o.src=a.href=f,a.download=d.name,l.hidden=!1,Wt("#clipStatus").textContent="Gol grabado"},C.start(),h=R}catch{M?.getTracks().forEach(_=>_.stop()),Wt("#clipStatus").textContent="Grabaci\xF3n no disponible en este navegador."}}function m(M,_,b,C,R="#061a32f5"){s.fillStyle=R,s.beginPath(),s.roundRect(M,_,b,C,14),s.fill()}function v(M,_,b,C,R="white"){s.font="bold "+C+"px Arial",s.fillStyle=R,s.textAlign="center",s.fillText(M,_,b)}function S(M,_,b,C,R){try{e.draw(s,M,_,b,C,R)}catch{v(M[0],_+C/2,b+R*.6,22,"#061a32")}}function x(M,_){if(_-g<30)return;g=_,s.drawImage(i,0,0,1280,720);let b=M.flight,C="#bcfa52";if(M.elapsed<0){m(305,503,670,173),v("PRAGMATIC Y HOLISTEC PRESENTAN EL PENAL",640,544,22,C),m(333,561,614,96,"white"),S(e.placements.anuncio[0],378,571,310,76),S(e.placements.anuncio[1],715,564,168,90);return}if(b.goal||(m(401,22,478,74),v("PENALES   "+M.count+" / 5     \xB7     GOLES   "+M.goals,640,67,25,C)),!b.result)return;b.goal&&(m(401,22,478,106),v("\xA1GOL!    "+M.goals+" / "+M.count,517,85,30,C),S(e.placements.gol[0],633,39,228,72)),m(232,488,816,180),v(b.goal?"\xA1Gol Benchips!":"Benchips \xB7 "+b.result,640,532,32,C),[["VELOCIDAD",b.kmh+" km/h"],["POTENCIA",Math.round(M.power*100)+" %"],["ZONA",b.zone||"Atajado"]].forEach(([E,D],O)=>{let P=[360,595,864][O];v(E,P,579,18,"#a9c6df"),v(D,P,622,O===2?25:30)})}function T(){y(),n.hidden=!0}return{start:p,stop:y,draw:x,hide:T}}var On=i=>2.4-.14*i-.105*Math.sin(Math.PI*i/2.44),zi=(i,e)=>2.44+.22*(i/3.66)**4*e-.075*Math.sin(Math.PI*e);var Jc=(i,e,t)=>Math.max(e,Math.min(i,t));function Go(i,e,t){let n=e?1:-1;return{side:e,sign:n,line:t,x:i.x,y:i.y,d:(i.z-t)*n,vx:i.vx,vy:i.vy,vd:Math.abs(i.vz),impact:null}}function Th(i,e){return e<=0||e>=1.7?0:i.amplitude*Math.sin(14*e)*Math.exp(-4.2*e)*Math.min(1,(1.7-e)*5)}function ko(i,e,t){let n=i;if(!n.impact)for(let a=0;a<8;a++){let c=t/8;n.vy-=9.81*c,n.x+=n.vx*c,n.y+=n.vy*c,n.d+=n.vd*c,n.y<.15&&(n.y=.15,n.vy=Math.abs(n.vy)*.35);let l=Math.abs(n.x)>=3.66-.15,u=zi(n.x,Jc(n.d/On(n.y),0,1)),h=n.y>=u-.15,d=n.d>=On(n.y)-.15;if(!l&&!h&&!d)continue;let f=Math.hypot(n.vx,n.vy,n.vd)||1,g=Jc(f/30,.08,1.2),y=l?Math.sign(n.x)*3.66:n.x,p=h?u:n.y,m=d?On(p):n.d,v=.52*n.vx/f+(l?.86*Math.sign(y):0),S=.42*n.vy/f+(h?.84:0),x=.72*n.vd/f+(d?.28:0),T=Math.hypot(v,S,x)||1;n.impact={x:y,y:p,d:m,nx:v/T,ny:S/T,nd:x/T,age:0,amplitude:1.45*g},n.x=Jc(y,-3.51,3.51),n.y=Math.min(p,u-.15),n.d=Math.min(m,On(n.y)-.15);break}let s=n.x,r=n.y,o=n.d;if(n.impact){let a=n.impact;a.age+=t;let c=a.age,l=Th(a,Math.min(c,.215)),u=Math.max(0,c-.105),h=a.amplitude*(1-Math.exp(-u*3));s+=a.nx*(l-.48*h),r=Math.max(.15,r+a.ny*l-4.905*u**2),o=Math.max(.15,o+a.nd*(l-.69*h))}Object.assign(e,{x:s,y:r,z:n.line+n.sign*o})}function wh(i,e,t,n){if(!t){e.set(i);return}for(let s=0;s<i.length;s+=3){let r=i[s],o=i[s+1],a=-i[s+2],c=Math.hypot(n*r-t.x,o-t.y,a-t.d),l=t.age-c/13,u=Math.hypot(Math.abs(r)-3.66,o-zi(3.66,1),a-On(zi(3.66,1))),h=Math.min(1,a/.5,o/.28,u/.46),d=Th(t,l)*Math.exp(-c*1.22)*h;e[s]=r+n*d*t.nx,e[s+1]=o+d*t.ny,e[s+2]=-a-d*t.nd}}function Ah(i,e,t,n){let s=15+t*19,r=11/s,o=(e-.15)/r+4.905*r+Math.max(0,t-.85)*6,a={x:0,y:.15,z:11,vx:i/r,vy:o,vz:-s},c=Math.round(3.6*Math.hypot(a.vx,a.vy,a.vz)),l="",u=null,h="";function d(f){if(u){ko(u,a,f);return}if(l==="Atajado"||a.z<-6)return;let g=a.z;if(a.x+=f*a.vx,a.z+=f*a.vz,a.y+=a.vy*f-4.905*f*f,a.vy-=9.81*f,a.y<.15&&(a.y=.15,a.vy=Math.abs(a.vy)*.45),g>.42&&a.z<=.42&&Math.abs(a.x-n*1.85)<1.1&&a.y<(n?1.85:2.12)){l="Atajado",a.z=.42;return}if(!l&&a.z<=-.15){let y=(-.15-a.z)/s,p=a.x-a.vx*y,m=a.y-a.vy*y-4.905*y*y;h=(p<-1.2?"Izquierda":p>1.2?"Derecha":"Centro")+" \xB7 "+(m>1.22?"Arriba":"Abajo"),Math.abs(p)<=3.51&&m<=2.29?(l="\xA1Gol!",u=Go(a,0,0)):l="Fuera"}}return{b:a,kmh:c,step:d,get result(){return l},get goal(){return u},get zone(){return h}}}var fd=0,Pl=1,pd=2;var mo=1,md=2,_r=3,ei=0,rn=1,At=2,ws=0,xr=1,Dl=2,Ll=3,Ul=4,gd=5;var As=100,_d=101,xd=102,vd=103,yd=104,bd=200,Md=201,Sd=202,Td=203,Nl=204,Fl=205,wd=206,Ad=207,Ed=208,Rd=209,Cd=210,Id=211,Pd=212,Dd=213,Ld=214,ma=0,ga=1,_a=2,tr=3,xa=4,va=5,ya=6,ba=7,ka=0,Ud=1,Nd=2,ti=0,Ol=1,Bl=2,zl=3,Gl=4,kl=5,Zl=6,Vl=7,Ml="attached",Fd="detached",Hl=300,Es=301,vr=302,Za=303,Va=304,jn=1e3,Rn=1001,nr=1002,bt=1003,Ha=1004;var Rs=1005;var It=1006,yr=1007;var Pn=1008;var gn=1009,Wl=1010,Xl=1011,br=1012,Wa=1013,Hn=1014,Tn=1015,Wn=1016,Xa=1017,qa=1018,Cs=1020,ql=35902,Yl=35899,jl=1021,Kl=1022,Dn=1023,xi=1026,Ci=1027,Ya=1028,ja=1029,Ki=1030,Ka=1031;var Ja=1033,go=33776,_o=33777,xo=33778,vo=33779,Qa=35840,$a=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,yo=37490,ac=37491,cc=37808,lc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,vc=37819,yc=37820,bc=37821,Mc=36492,Sc=36494,Tc=36495,wc=36283,Ac=36284,bo=36285,Ec=36286,Mo=2200,Rc=2201,Od=2202,ps=2300,ms=2301,fa=2302,Sl=2303,hs=2400,ds=2401,kr=2402,Cc=2500,Bd=2501,Jl=0,So=1,Mr=2,zd=3200;var To=0,Gd=1,Ii="",tt="srgb",en="srgb-linear",Zr="linear",it="srgb";var pa=7680;var kd=519,Zd=512,Vd=513,Hd=514,Ql=515,Wd=516,Xd=517,$l=518,eu=519,tu=35044,nu=35048;var iu="300 es",Cn=2e3,ir=2001;function Ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){let i=sr("canvas");return i.style.display="block",i}var Eh={},rr=null;function Vr(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function Yd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=Yd(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Yd(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fs(...i){let e=i.join(" ");e in Eh||(Eh[e]=!0,Ae(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd={[ma]:ma,[_a]:ya,[xa]:xa,[tr]:va,[ga]:ga,[ya]:_a,[ba]:ba,[va]:tr},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=1234567,zr=Math.PI/180,gs=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function su(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lp(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function Up(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function Np(i,e=1){return e-Math.abs(su(i,e*2)-e)}function Fp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zp(i,e){return i+Math.random()*(e-i)}function Gp(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(Rh=i);let e=Rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zp(i){return i*zr}function Vp(i){return i*gs}function Hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ru(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(i,e){if(e.constructor===Float32Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function au(i,e){if(e.constructor===Float32Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var on={DEG2RAD:zr,RAD2DEG:gs,generateUUID:ni,clamp:je,euclideanModulo:su,mapLinear:Dp,inverseLerp:Lp,lerp:Gr,damp:Up,pingpong:Np,smoothstep:Fp,smootherstep:Op,randInt:Bp,randFloat:zp,randFloatSpread:Gp,seededRandom:kp,degToRad:Zp,radToDeg:Vp,isPowerOfTwo:Hp,ceilPowerOfTwo:Wp,floorPowerOfTwo:ru,setQuaternionFromProperEuler:Xp,normalize:au,denormalize:ou},Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(h!==y||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*y;p<0&&(d=-d,f=-f,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+y*a}else{c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+y*a;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new F,Ch=new zt,Oe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],v=s[1],S=s[4],x=s[7],T=s[2],M=s[5],_=s[8];return r[0]=o*y+a*v+c*T,r[3]=o*p+a*S+c*M,r[6]=o*m+a*x+c*_,r[1]=l*y+u*v+h*T,r[4]=l*p+u*S+h*M,r[7]=l*m+u*x+h*_,r[2]=d*y+f*v+g*T,r[5]=d*p+f*S+g*M,r[8]=d*m+f*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(e,t)),this}rotate(e){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-e)),this}translate(e,t){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$c=new Oe,Ih=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qp(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),i}var Xe=qp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=sr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(el(s[o].image)):r.push(el(s[o]))}else r=el(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var jp=0,tl=new F,Pt=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=It,o=Pn,a=Dn,c=gn,l=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ni(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Hl;Pt.DEFAULT_ANISOTROPY=1;var ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(f+1)/2,T=(m+1)/2,M=(u+d)/4,_=(h+y)/4,b=(g+p)/4;return S>x&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,y,p)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,y=l*h;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,Jp)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Gi.crossVectors(n,xn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Gi.crossVectors(n,xn)),Gi.normalize(),Zo.crossVectors(xn,Gi),s[0]=Gi.x,s[4]=Zo.x,s[8]=xn.x,s[1]=Gi.y,s[5]=Zo.y,s[9]=xn.y,s[2]=Gi.z,s[6]=Zo.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],v=n[3],S=n[7],x=n[11],T=n[15],M=s[0],_=s[4],b=s[8],C=s[12],R=s[1],E=s[5],D=s[9],O=s[13],P=s[2],B=s[6],V=s[10],Z=s[14],ee=s[3],W=s[7],Q=s[11],J=s[15];return r[0]=o*M+a*R+c*P+l*ee,r[4]=o*_+a*E+c*B+l*W,r[8]=o*b+a*D+c*V+l*Q,r[12]=o*C+a*O+c*Z+l*J,r[1]=u*M+h*R+d*P+f*ee,r[5]=u*_+h*E+d*B+f*W,r[9]=u*b+h*D+d*V+f*Q,r[13]=u*C+h*O+d*Z+f*J,r[2]=g*M+y*R+p*P+m*ee,r[6]=g*_+y*E+p*B+m*W,r[10]=g*b+y*D+p*V+m*Q,r[14]=g*C+y*O+p*Z+m*J,r[3]=v*M+S*R+x*P+T*ee,r[7]=v*_+S*E+x*B+T*W,r[11]=v*b+S*D+x*V+T*Q,r[15]=v*C+S*O+x*Z+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],v=c*f-l*d,S=a*f-l*h,x=a*d-c*h,T=o*f-l*u,M=o*d-c*u,_=o*h-a*u;return t*(y*v-p*S+m*x)-n*(g*v-p*T+m*M)+s*(g*S-y*T+m*_)-r*(g*x-y*M+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],v=t*a-n*o,S=t*c-s*o,x=t*l-r*o,T=n*c-s*a,M=n*l-r*a,_=s*l-r*c,b=u*y-h*g,C=u*p-d*g,R=u*m-f*g,E=h*p-d*y,D=h*m-f*y,O=d*m-f*p,P=v*O-S*D+x*E+T*R-M*C+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(a*O-c*D+l*E)*B,e[1]=(s*D-n*O-r*E)*B,e[2]=(y*_-p*M+m*T)*B,e[3]=(d*M-h*_-f*T)*B,e[4]=(c*R-o*O-l*C)*B,e[5]=(t*O-s*R+r*C)*B,e[6]=(p*x-g*_-m*S)*B,e[7]=(u*_-d*x+f*S)*B,e[8]=(o*D-a*R+l*b)*B,e[9]=(n*R-t*D-r*b)*B,e[10]=(g*M-y*x+m*v)*B,e[11]=(h*x-u*M-f*v)*B,e[12]=(a*C-o*E-c*b)*B,e[13]=(t*E-n*C+s*b)*B,e[14]=(y*S-g*T-p*v)*B,e[15]=(u*T-h*S+d*v)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,y=o*u,p=o*h,m=a*h,v=c*l,S=c*u,x=c*h,T=n.x,M=n.y,_=n.z;return s[0]=(1-(y+m))*T,s[1]=(f+x)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+S)*_,s[9]=(p-v)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/a,h=1/c;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Cn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===Cn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ir)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Cn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===Cn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===ir)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new F,Bn=new Ze,Kp=new F(0,0,0),Jp=new F(1,1,1),Gi=new F,Zo=new F,xn=new F,Dh=new Ze,Lh=new zt,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qp=0,Uh=new F,Zs=new zt,hi=new Ze,Vo=new F,Ir=new F,$p=new F,em=new zt,Nh=new F(1,0,0),Fh=new F(0,1,0),Oh=new F(0,0,1),Bh={type:"added"},tm={type:"removed"},Vs={type:"childadded",child:null},nl={type:"childremoved",child:null},at=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Kn,n=new zt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Oe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Oh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ir,Vo,this.up):hi.lookAt(Vo,Ir,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(hi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};at.DEFAULT_UP=new F(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=su(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=il(o,r,e+1/3),this.g=il(o,r,e),this.b=il(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=tt){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return Xe.workingToColorSpace(qt.copy(this),e),Math.round(je(qt.r*255,0,255))*65536+Math.round(je(qt.g*255,0,255))*256+Math.round(je(qt.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=tt){Xe.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Ho);let n=Gr(ki.h,Ho.h,t),s=Gr(ki.s,Ho.s,t),r=Gr(ki.l,Ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new _e;_e.NAMES=Jd;var Xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new F,di=new F,sl=new F,fi=new F,Hs=new F,Ws=new F,zh=new F,rl=new F,ol=new F,al=new F,cl=new ot,ll=new ot,ul=new ot,Xi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),di.subVectors(n,t),sl.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(di),c=zn.dot(sl),l=di.dot(di),u=di.dot(sl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return cl.setScalar(0),ll.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(ul,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),di.subVectors(e,t),zn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),zn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ws.subVectors(r,n),rl.subVectors(e,n);let c=Hs.dot(rl),l=Ws.dot(rl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,s);let u=Hs.dot(ol),h=Ws.dot(ol);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Hs,o);al.subVectors(e,r);let f=Hs.dot(al),g=Ws.dot(al);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ws,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return zh.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(zh,a);let m=1/(p+y+d);return o=y*m,a=d*m,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Xo.subVectors(this.max,Pr),Xs.subVectors(e.a,Pr),qs.subVectors(e.b,Pr),Ys.subVectors(e.c,Pr),Zi.subVectors(qs,Xs),Vi.subVectors(Ys,qs),as.subVectors(Xs,Ys);let t=[0,-Zi.z,Zi.y,0,-Vi.z,Vi.y,0,-as.z,as.y,Zi.z,0,-Zi.x,Vi.z,0,-Vi.x,as.z,0,-as.x,-Zi.y,Zi.x,0,-Vi.y,Vi.x,0,-as.y,as.x,0];return!hl(t,Xs,qs,Ys,Xo)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,Xs,qs,Ys,Xo))?!1:(qo.crossVectors(Zi,Vi),t=[qo.x,qo.y,qo.z],hl(t,Xs,qs,Ys,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new F,new F,new F,new F,new F,new F,new F,new F],Gn=new F,Wo=new bn,Xs=new F,qs=new F,Ys=new F,Zi=new F,Vi=new F,as=new F,Pr=new F,Xo=new F,qo=new F,cs=new F;function hl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var wt=new F,Yo=new Fe,im=0,vt=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):au(e,this.array)}};var Yr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sm=new bn,Dr=new F,dl=new F,fn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(dl)),this.expandByPoint(Dr.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rm=0,En=new Ze,fl=new at,js=new F,vn=new bn,Lr=new bn,Bt=new F,ct=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?jr:Yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(vn.min,Lr.min),vn.expandByPoint(Bt),Bt.addVectors(vn.max,Lr.max),vn.expandByPoint(Bt)):(vn.expandByPoint(Lr.min),vn.expandByPoint(Lr.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Bt.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),Bt.add(js)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new F,c[C]=new F;let u=new F,h=new F,d=new F,f=new Fe,g=new Fe,y=new Fe,p=new F,m=new F;function v(C,R,E){l[C]=l[R]=l[E]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,E),h.sub(u),d.sub(u),g.sub(f),y.sub(f);let D=1/(g.x*y.y-y.x*g.y);isFinite(D)&&(p.copy(h).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(D),a[C].add(p),a[R].add(p),a[E].add(p),c[C].add(m),c[R].add(m),c[E].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){let E=S[C],D=E.start,O=E.count;for(let P=D,B=D+O;P<B;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new F,T=new F,M=new F,_=new F;function b(C){M.fromBufferAttribute(s,C),_.copy(M);let R=a[C];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),T.crossVectors(_,R);let D=T.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,R=n.count;C<R;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let y=0,p=c.length;y<p;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new vt(d,u,h)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $t=new F,lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ou(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):au(e,this.data.array)}},pl=new F,om=new F,am=new Oe,kn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||am.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cm=0,tn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=xr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var mi=new F,ml=new F,jo=new F,Ko=new F,_s=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Ko.dot(this.direction),c=-Ko.dot(jo),l=Ko.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ml).addScaledVector(jo,d),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,p=t.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,x=Math.abs(c),T=Math.abs(l),M=Math.abs(u),_,b,C,R,E,D,O,P,B,V,Z,ee;if(x>=T&&x>=M?(C=c,D=h,B=g,ee=m,c>=0?(_=l,b=u,R=d,E=f,O=y,P=p,V=v,Z=S):(_=u,b=l,R=f,E=d,O=p,P=y,V=S,Z=v)):T>=M?(C=l,D=d,B=y,ee=v,l>=0?(_=u,b=c,R=f,E=h,O=p,P=g,V=S,Z=m):(_=c,b=u,R=h,E=f,O=g,P=p,V=m,Z=S)):(C=u,D=f,B=p,ee=S,u>=0?(_=c,b=l,R=h,E=d,O=g,P=y,V=m,Z=v):(_=l,b=c,R=d,E=h,O=y,P=g,V=v,Z=m)),C===0)return null;let W=_/C,Q=b/C,J=1/C,xe=R-W*D,De=E-Q*D,Y=O-W*B,de=P-Q*B,ve=V-W*ee,Re=Z-Q*ee,fe=ve*de-Re*Y,Le=xe*Re-De*ve,gt=Y*De-de*xe;if(s){if(fe<0||Le<0||gt<0)return null}else if((fe<0||Le<0||gt<0)&&(fe>0||Le>0||gt>0))return null;let Ie=fe+Le+gt;if(Ie===0)return null;let Ue=J*(fe*D+Le*B+gt*ee);return(Ie>0?Ue<0:Ue>0)?null:this.at(Ue/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class extends tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kh=new Ze,ls=new _s,Jo=new fn,Zh=new F,Qo=new F,$o=new F,ea=new F,gl=new F,ta=new F,Vh=new F,na=new F,Ke=class extends at{constructor(e=new ct,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gl.fromBufferAttribute(h,e),o?ta.addScaledVector(gl,u):ta.addScaledVector(gl.sub(t),u))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Jo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Jo,Zh)===null||ls.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&(kh.copy(r).invert(),ls.copy(e.ray).applyMatrix4(kh),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,T=S;x<T;x+=3){let M=a.getX(x),_=a.getX(x+1),b=a.getX(x+2);s=ia(this,m,e,n,l,u,h,M,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let v=a.getX(p),S=a.getX(p+1),x=a.getX(p+2);s=ia(this,o,e,n,l,u,h,v,S,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,T=S;x<T;x+=3){let M=x,_=x+1,b=x+2;s=ia(this,m,e,n,l,u,h,M,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let v=p,S=p+1,x=p+2;s=ia(this,o,e,n,l,u,h,v,S,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function lm(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ei,a),c===null)return null;na.copy(a),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Qo),i.getVertexPosition(c,$o),i.getVertexPosition(l,ea);let u=lm(i,e,t,n,Qo,$o,ea,Vh);if(u){let h=new F;Xi.getBarycoord(Vh,Qo,$o,ea,h),s&&(u.uv=Xi.getInterpolatedAttribute(s,a,c,l,h,new Fe)),r&&(u.uv1=Xi.getInterpolatedAttribute(r,a,c,l,h,new Fe)),o&&(u.normal=Xi.getInterpolatedAttribute(o,a,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Xi.getNormal(Qo,$o,ea,d.normal),u.face=d,u.barycoord=h}return u}var Ur=new ot,Hh=new ot,Wh=new ot,um=new ot,Xh=new Ze,sa=new F,_l=new fn,qh=new Ze,xl=new _s,Kr=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ml,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(s),e.ray.intersectsSphere(_l)!==!1&&(qh.copy(s).invert(),xl.copy(e.ray).applyMatrix4(qh),!(this.boundingBox!==null&&xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ml?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hh.fromBufferAttribute(s.attributes.skinIndex,e),Wh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ur.copy(t),t.set(0,0,0,0)):(Ur.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wh.getComponent(r);if(o!==0){let a=Hh.getComponent(r);Xh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(um.copy(Ur).applyMatrix4(Xh),o)}}return t.isVector4&&(t.w=Ur.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},hr=class extends Pt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=bt,u=bt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=new Ze,hm=new Ze,Jr=class i{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:hm;Yh.multiplyMatrices(a,t[r]),Yh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hr(t,e,e,Dn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ae("Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Vn=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new Ze,jh=new Ze,ra=[],Kh=new bn,dm=new Ze,Nr=new Ke,Fr=new fn,vi=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Kh.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Fr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),jh.multiplyMatrices(n,Ks),Nr.matrixWorld=jh,Nr.raycast(e,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,t.push(c)}ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Ya,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},us=new fn,fm=new Fe(.5,.5),oa=new F,qi=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],v=r[12],S=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,f-u,m-g,T-v).normalize(),s[1].setComponents(l+o,f+u,m+g,T+v).normalize(),s[2].setComponents(l+a,f+h,m+y,T+S).normalize(),s[3].setComponents(l-a,f-h,m-y,T-S).normalize(),n)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,f-d,m-p,T-x).normalize();else if(s[4].setComponents(l-c,f-d,m-p,T-x).normalize(),t===Cn)s[5].setComponents(l+c,f+d,m+p,T+x).normalize();else if(t===ir)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=fm.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jh=new Ze,wa=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yi=class extends tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new F,Ea=new F,Qh=new Ze,Or=new _s,aa=new fn,vl=new F,$h=new F,xs=class extends at{constructor(e=new ct,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Aa.fromBufferAttribute(t,s-1),Ea.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Ea);e.setAttribute("lineDistance",new Ye(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Qh.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=l){let m=u.getX(y),v=u.getX(y+1),S=ca(this,e,Or,c,m,v,y);S&&t.push(S)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(f),m=ca(this,e,Or,c,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=l){let m=ca(this,e,Or,c,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ca(this,e,Or,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Aa.fromBufferAttribute(a,s),Ea.fromBufferAttribute(a,r),t.distanceSqToSegment(Aa,Ea,vl,$h)>n)return;vl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vl);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ed=new F,td=new F,yi=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ed.fromBufferAttribute(t,s),td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(td);e.setAttribute("lineDistance",new Ye(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qr=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dr=class extends tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nd=new Ze,Tl=new _s,la=new fn,ua=new F,$r=class extends at{constructor(e=new ct,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;nd.copy(s).invert(),Tl.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let p=l.getX(g);ua.fromBufferAttribute(h,p),id(ua,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)ua.fromBufferAttribute(h,g),id(ua,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function id(i,e,t,n,s,r,o){let a=Tl.distanceSqToPoint(i);if(a<t){let c=new F;Tl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var eo=class extends Pt{constructor(e=[],t=Es,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nn=class extends Pt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Pt{constructor(e,t,n=Hn,s,r,o,a=bt,c=bt,l,u=xi,h=1){if(u!==xi&&u!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends bi{constructor(e,t=Hn,n=Es,s,r,o=bt,a=bt,c,l=xi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function g(y,p,m,v,S,x,T,M,_,b,C){let R=x/_,E=T/b,D=x/2,O=T/2,P=M/2,B=_+1,V=b+1,Z=0,ee=0,W=new F;for(let Q=0;Q<V;Q++){let J=Q*E-O;for(let xe=0;xe<B;xe++){let De=xe*R-D;W[y]=De*v,W[p]=J*S,W[m]=P,l.push(W.x,W.y,W.z),W[y]=0,W[p]=0,W[m]=M>0?1:-1,u.push(W.x,W.y,W.z),h.push(xe/_),h.push(1-Q/b),Z+=1}}for(let Q=0;Q<b;Q++)for(let J=0;J<_;J++){let xe=d+J+B*Q,De=d+J+B*(Q+1),Y=d+(J+1)+B*(Q+1),de=d+(J+1)+B*Q;c.push(xe,De,de),c.push(De,Y,de),ee+=6}a.addGroup(f,ee,C),f+=ee,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var io=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,u=new Fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,y=[],p=n/2,m=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function v(){let x=new F,T=new F,M=0,_=(t-e)/n;for(let b=0;b<=r;b++){let C=[],R=b/r,E=R*(t-e)+e;for(let D=0;D<=s;D++){let O=D/s,P=O*c+a,B=Math.sin(P),V=Math.cos(P);T.x=E*B,T.y=-R*n+p,T.z=E*V,h.push(T.x,T.y,T.z),x.set(B,_,V).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-R),C.push(g++)}y.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let R=y[C][b],E=y[C+1][b],D=y[C+1][b+1],O=y[C][b+1];(e>0||C!==0)&&(u.push(R,E,O),M+=3),(t>0||C!==r-1)&&(u.push(E,D,O),M+=3)}l.addGroup(m,M,0),m+=M}function S(x){let T=g,M=new Fe,_=new F,b=0,C=x===!0?e:t,R=x===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let E=g;for(let D=0;D<=s;D++){let P=D/s*c+a,B=Math.cos(P),V=Math.sin(P);_.x=C*V,_.y=p*R,_.z=C*B,h.push(_.x,_.y,_.z),d.push(0,R,0),M.x=B*.5+.5,M.y=V*.5*R+.5,f.push(M.x,M.y),g++}for(let D=0;D<s;D++){let O=T+D,P=E+D;x===!0?u.push(P,P+1,O):u.push(P+1,P,O),b+=3}l.addGroup(m,b,x===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class i extends Jn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new F,x=new F,T=new F;for(let M=0;M<t.length;M+=3)f(t[M+0],S),f(t[M+1],x),f(t[M+2],T),c(S,x,T,v)}function c(v,S,x,T){let M=T+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let C=v.clone().lerp(x,b/M),R=S.clone().lerp(x,b/M),E=M-b;for(let D=0;D<=E;D++)D===0&&b===M?_[b][D]=C:_[b][D]=C.clone().lerp(R,D/E)}for(let b=0;b<M;b++)for(let C=0;C<2*(M-b)-1;C++){let R=Math.floor(C/2);C%2===0?(d(_[b][R+1]),d(_[b+1][R]),d(_[b][R])):(d(_[b][R+1]),d(_[b+1][R+1]),d(_[b+1][R]))}}function l(v){let S=new F;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],T=o[v+4],M=Math.max(S,x,T),_=Math.min(S,x,T);M>.9&&_<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let x=v*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let v=new F,S=new F,x=new F,T=new F,M=new Fe,_=new Fe,b=new Fe;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),M.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),T.copy(v).add(S).add(x).divideScalar(3);let E=p(T);y(M,R+0,v,E),y(_,R+2,S,E),y(b,R+4,x,E)}}function y(v,S,x,T){T<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var vs=class i extends Ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pn=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let v=m*d-o;for(let S=0;S<l;S++){let x=S*h-r;g.push(x,-v,0),y.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let S=v+l*m,x=v+l*(m+1),T=v+1+l*(m+1),M=v+1+l*m;f.push(S,x,M),f.push(x,T,M)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ys=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new F,g=new Fe;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let v=m+p,S=v,x=v+n+1,T=v+n+2,M=v+1;a.push(S,x,M),a.push(x,T,M)}}this.setIndex(a),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mi=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new F,d=new F,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,x=o+S*a,T=e*Math.cos(x),M=Math.sqrt(e*e-T*T),_=0;m===0&&o===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;h.x=-M*Math.cos(R),h.y=T,h.z=M*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),p.push(C+_,1-S),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=u[m][v+1],x=u[m][v],T=u[m+1][v],M=u[m+1][v+1];(m!==0||o>0)&&f.push(S,x,M),(m!==n-1||c<Math.PI)&&f.push(x,T,M)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new F,f=new F,g=new F;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,S=(s+1)*(y-1)+p,x=(s+1)*y+p;c.push(m,v,x),c.push(v,S,x)}this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sd(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Qd={clone:Is,merge:Yt},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ca=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sn=class extends tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ia=class extends tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function _m(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function rd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function xm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends Qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hs,endingEnd:hs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ds:r=e,a=2*t-n;break;case kr:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ds:o=e,c=2*n-t;break;case kr:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*y+.5*g,x=f*p-f*y;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+v*o[l+T]+S*o[c+T]+x*o[h+T];return r}},ro=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},La=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends Qn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*y+o[c+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let y=o[l+g],p=o[c+g],m=f*d+g*2,v=h[m],S=h[m+1],x=e*d+g*2,T=u[x],M=u[x+1],_=ym(n,t,v,T,s);r[g]=$d(_,y,S,M,p)}return r}};function $d(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ym(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$d(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=vm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Br(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Br(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Br(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ne("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Pp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ms;var Ti=class extends mn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ps;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var wi=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="number";var Na=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)zt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ai=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends mn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ps;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ji.prototype.ValueTypeName="vector";var bs=class{constructor(e="",t=-1,n=[],s=Cc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Mm(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=_m(c);c=rd(c,1,u),l=rd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function bm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return oo;case"quaternion":return Ai;case"bool":case"boolean":return Ti;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=bm(i.type);if(i.times===void 0){let n=[],s=[];xm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Br(i.settings)&&(t.settings={inTangents:Wi(i.settings.inTangents,Float32Array),outTangents:Wi(i.settings.outTangents,Float32Array)}),t}var Yn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new Fa,$n=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},wl=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=gi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,p=new ReadableStream({start(m){v();function v(){h.read().then(({done:S,value:x})=>{if(S)m.close();else{y+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let M=0,_=u.length;M<_;M++){let b=u[M];b.onProgress&&b.onProgress(T)}m.enqueue(x),v()}},S=>{m.error(S)})}}});return new Response(p)}else throw new wl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Yn.add(`file:${e}`,l);let u=gi[e];delete gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Js=new WeakMap,Oa=class extends $n{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Js.get(o);h===void 0&&(h=[],Js.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=sr("img");function c(){u(),t&&t(this);let h=Js.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Yn.remove(`image:${e}`);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ao=class extends $n{constructor(e){super(e)}load(e,t,n,s){let r=new Pt,o=new Oa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends at{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},co=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yl=new Ze,ld=new F,ud=new F,mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ha=new F,da=new zt,qn=new F,lo=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,da,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ha,da,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new F,hd=new Fe,dd=new Fe,Rt=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,hd,dd),t.subVectors(dd,hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Al=class extends mr{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uo=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Al}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},El=class extends mr{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends mr{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new Rl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ri=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bl=new WeakMap,fo=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{bl.has(o)===!0?(s&&s(bl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bl.set(c,l),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=-90,$s=1,gr=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(Qs,$s,e,t);s.layers=this.layers,this.add(s);let r=new Rt(Qs,$s,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Qs,$s,e,t);o.layers=this.layers,this.add(o);let a=new Rt(Qs,$s,e,t);a.layers=this.layers,this.add(a);let c=new Rt(Qs,$s,e,t);c.layers=this.layers,this.add(c);let l=new Rt(Qs,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var za=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){zt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;zt.multiplyQuaternionsFlat(e,o,e,t,e,n),zt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},lu="\\[\\]\\.:\\/",Sm=new RegExp("["+lu+"]","g"),uu="[^"+lu+"]",Tm="[^"+lu.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",uu),Am=/(WCOD+)?/.source.replace("WCOD",Tm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Cm=new RegExp("^"+wm+Am+Em+Rm+"$"),Im=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(e){let t=Cm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Cl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ga=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:hs,endingEnd:hs};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Rc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Bd:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Cc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Od;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Mo){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=ds,s.endingEnd=ds):(e?s.endingStart=this.zeroSlopeAtStart?ds:hs:s.endingStart=kr,t?s.endingEnd=this.zeroSlopeAtEnd?ds:hs:s.endingEnd=kr)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Pm=new Float32Array(1),po=class extends Zn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;g=new za(lt.create(n,f,y),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ro(new Float32Array(2),new Float32Array(2),1,Pm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?bs.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Cc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Ga(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?bs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Il=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function hu(i,e,t,n){let s=Dm(n);switch(t){case jl:return i*e;case Ya:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:case tc:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case yo:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bo:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case gn:case Wl:return{byteLength:1,components:1};case br:case Xl:case Wn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Hn:case Wa:case Tn:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Um(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
}`,Lg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Gm,aomap_fragment:km,aomap_pars_fragment:Zm,batching_pars_vertex:Vm,batching_vertex:Hm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:$m,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:cg,emissivemap_pars_fragment:lg,colorspace_fragment:ug,colorspace_pars_fragment:hg,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Tg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Lg,lights_fragment_maps:Ug,lights_fragment_end:Ng,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Gg,map_fragment:kg,map_pars_fragment:Zg,map_particle_fragment:Vg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:$g,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:c0,packing:l0,premultiplied_alpha_fragment:u0,project_vertex:h0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:b0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:T0,specularmap_pars_fragment:w0,tonemapping_fragment:A0,tonemapping_pars_fragment:E0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:D0,worldpos_vertex:L0,background_vert:U0,background_frag:N0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:z0,depth_vert:G0,depth_frag:k0,distance_vert:Z0,distance_frag:V0,equirect_vert:H0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:j0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:Q0,meshmatcap_frag:$0,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:c_,points_frag:l_,shadow_vert:u_,shadow_frag:h_,sprite_vert:d_,sprite_frag:f_},me={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},si={basic:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Yt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Yt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new _e(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Yt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Yt([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Yt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Yt([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Yt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Yt([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Yt([me.common,me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Yt([me.lights,me.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};si.physical={uniforms:Yt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Pc={r:0,b:0,g:0},p_=new Ze,Tf=new Oe;Tf.set(-1,0,0,0,1,0,0,0,1);function m_(i,e,t,n,s,r){let o=new _e(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=e.get(S,x)}return S}function g(v){let S=!1,x=f(v);x===null?p(o,a):x&&x.isColor&&(p(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,S){let x=f(S);x&&x.isCubeTexture?(l===void 0&&(l=new Ke(new Mn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Is(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tf),l.material.toneMapped=Xe.getTransfer(x.colorSpace)!==it,(u!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ke(new pn(2,2),new In({name:"BackgroundMaterial",uniforms:Is(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,S){v.getRGB(Pc,cu(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:y,dispose:m}}function g_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,D,O,P,B){let V=!1,Z=h(E,P,O,D);r!==Z&&(r=Z,l(r.object)),V=f(E,P,O,B),V&&g(E,P,O,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(E,D,O,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,D,O,P){let B=P.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let Z=E.isInstancedMesh===!0?E.id:0,ee=V[Z];ee===void 0&&(ee={},V[Z]=ee);let W=ee[O.id];W===void 0&&(W={},ee[O.id]=W);let Q=W[B];return Q===void 0&&(Q=d(c()),W[B]=Q),Q}function d(E){let D=[],O=[],P=[];for(let B=0;B<t;B++)D[B]=0,O[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:P,object:E,attributes:{},index:null}}function f(E,D,O,P){let B=r.attributes,V=D.attributes,Z=0,ee=O.getAttributes();for(let W in ee)if(ee[W].location>=0){let J=B[W],xe=V[W];if(xe===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),J===void 0||J.attribute!==xe||xe&&J.data!==xe.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function g(E,D,O,P){let B={},V=D.attributes,Z=0,ee=O.getAttributes();for(let W in ee)if(ee[W].location>=0){let J=V[W];J===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(J=E.instanceColor));let xe={};xe.attribute=J,J&&J.data&&(xe.data=J.data),B[W]=xe,Z++}r.attributes=B,r.attributesNum=Z,r.index=P}function y(){let E=r.newAttributes;for(let D=0,O=E.length;D<O;D++)E[D]=0}function p(E){m(E,0)}function m(E,D){let O=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;O[E]=1,P[E]===0&&(i.enableVertexAttribArray(E),P[E]=1),B[E]!==D&&(i.vertexAttribDivisor(E,D),B[E]=D)}function v(){let E=r.newAttributes,D=r.enabledAttributes;for(let O=0,P=D.length;O<P;O++)D[O]!==E[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function S(E,D,O,P,B,V,Z){Z===!0?i.vertexAttribIPointer(E,D,O,B,V):i.vertexAttribPointer(E,D,O,P,B,V)}function x(E,D,O,P){y();let B=P.attributes,V=O.getAttributes(),Z=D.defaultAttributeValues;for(let ee in V){let W=V[ee];if(W.location>=0){let Q=B[ee];if(Q===void 0&&(ee==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),ee==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){let J=Q.normalized,xe=Q.itemSize,De=e.get(Q);if(De===void 0)continue;let Y=De.buffer,de=De.type,ve=De.bytesPerElement,Re=de===i.INT||de===i.UNSIGNED_INT||Q.gpuType===Wa;if(Q.isInterleavedBufferAttribute){let fe=Q.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,gt=Q.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ie=0;Ie<W.locationSize;Ie++)m(W.location+Ie,fe.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)p(W.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ie=0;Ie<W.locationSize;Ie++)S(W.location+Ie,xe/W.locationSize,de,J,Le*ve,(gt+xe/W.locationSize*Ie)*ve,Re)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe,Q.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<W.locationSize;fe++)p(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let fe=0;fe<W.locationSize;fe++)S(W.location+fe,xe/W.locationSize,de,J,xe*ve,xe/W.locationSize*fe*ve,Re)}}else if(Z!==void 0){let J=Z[ee];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(W.location,J);break;case 3:i.vertexAttrib3fv(W.location,J);break;case 4:i.vertexAttrib4fv(W.location,J);break;default:i.vertexAttrib1fv(W.location,J)}}}}v()}function T(){C();for(let E in n){let D=n[E];for(let O in D){let P=D[O];for(let B in P){let V=P[B];for(let Z in V)u(V[Z].object),delete V[Z];delete P[B]}}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let O in D){let P=D[O];for(let B in P){let V=P[B];for(let Z in V)u(V[Z].object),delete V[Z];delete P[B]}}delete n[E.id]}function _(E){for(let D in n){let O=n[D];for(let P in O){let B=O[P];if(B[E.id]===void 0)continue;let V=B[E.id];for(let Z in V)u(V[Z].object),delete V[Z];delete B[E.id]}}}function b(E){for(let D in n){let O=n[D],P=E.isInstancedMesh===!0?E.id:0,B=O[P];if(B!==void 0){for(let V in B){let Z=B[V];for(let ee in Z)u(Z[ee].object),delete Z[ee];delete B[V]}delete O[P],Object.keys(O).length===0&&delete n[D]}}}function C(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function __(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function x_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Dn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==gn&&_!==Tn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ae("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:T,samples:M}}function v_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new kn,a=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let v=r?0:n,S=v*4,x=m.clippingState||null;c.value=x,x=u(g,d,S,f);for(let T=0;T!==S;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,x=f;S!==y;++S,x+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Eo=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ws});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=It),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},tf=256,y_=3,b_=20,wf=256,Af=16,M_=3,S_=new F,T_=new _e,Lc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Ke(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=S_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(T_));let p=new gr(n,s,u);return p.position.copy(a),p.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tf,ru(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===vr?this._setSize(e.image.length===0?tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),n=Math.log2(e)-y_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=A_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-M_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function nf(i,e,t){return new Eo(i,{minFilter:Pn,generateMipmaps:e,type:Wn,colorSpace:en,depthBuffer:t})}function Ro(i,e,t){return new In({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:rn,blending:ws,depthTest:!1,depthWrite:!1})}function w_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function A_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function E_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function R_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Za||f===Va)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Eo(g.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Za||f===Va,y=f===Es||f===vr;if(g||y){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Lc(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new Lc(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,f){return f===Za?d.mapping=Es:f===Va&&(d.mapping=vr),d}function c(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function C_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fs("WebGLRenderer: "+n+" extension not supported."),s}}}function I_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function h(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.array.length:p.array.length/3-1,S=p.count>=65535?jr:Yr,x=new S(Math.ceil(v/3)*6,1),T=x.array;if(y!==null){let _=y.array;m=y.version;for(let b=0,C=0;b<v;b+=3){let R=_[b+0],E=_[b+1],D=_[b+2];T[C++]=R,T[C++]=E,T[C++]=E,T[C++]=D,T[C++]=D,T[C++]=R}}else{m=p.version;for(let _=0,b=0;_<v;_+=3){let C=_+0,R=_+1,E=_+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=E,T[b++]=E,T[b++]=C}}x.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,x)}function d(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function P_(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function D_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*T*4*h),_=new Hr(M,x,T,h);_.type=Tn,_.needsUpdate=!0;let b=S*4;for(let R=0;R<h;R++){let E=p[R],D=m[R],O=v[R],P=x*T*4*R;for(let B=0;B<E.count;B++){let V=B*b;f===!0&&(s.fromBufferAttribute(E,B),M[P+V+0]=s.x,M[P+V+1]=s.y,M[P+V+2]=s.z,M[P+V+3]=0),g===!0&&(s.fromBufferAttribute(D,B),M[P+V+4]=s.x,M[P+V+5]=s.y,M[P+V+6]=s.z,M[P+V+7]=0),y===!0&&(s.fromBufferAttribute(O,B),M[P+V+8]=s.x,M[P+V+9]=s.y,M[P+V+10]=s.z,M[P+V+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Fe(x,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U_(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var N_={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function F_(i,e,t,n,s,r){let o=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ct;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(u,h),f=new Ss(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,v=null,S=[],x=!1;this.setSize=function(T,M){o.setSize(T,M),a!==null&&a.setSize(T,M),c!==null&&c.setSize(T,M);for(let _=0;_<S.length;_++){let b=S[_];b.setSize&&b.setSize(T,M)}},this.setEffects=function(T){S=T,x=S.length>0&&S[0].isRenderPass===!0;let M=o.width,_=o.height;S.length>0&&a===null&&(a=new yn(M,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(M,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new bi(M,_),r===!0&&(l.format=Ci,l.type=Cs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<S.length;C++){let R=S[C];R.setSize&&R.setSize(M,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,M){if(p||T.toneMapping===ti&&S.length===0)return!1;if(v=M,M!==null){let _=M.width,b=M.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return x===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(T,M){T.toneMapping=m,p=!0;let _=o,b=a;for(let C=0;C<S.length;C++){let R=S[C];R.enabled!==!1&&(R.render(T,b,_,M),R.needsSwap!==!1&&(_=b,b=b===a?c:a))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,h.defines={},Xe.getTransfer(g)===it&&(h.defines.SRGB_TRANSFER="");let C=N_[y];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ef=new Pt,Rf=new bi(1,1),Cf=new to(1),If=new Hr,Pf=new Ta,Df=new eo,of=[],af=[],cf=new Float32Array(16),lf=new Float32Array(9),uf=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function k_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),Lt(t,n)}}function Z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),Lt(t,n)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),Lt(t,n)}}function H_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Fc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function Q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fc(Rf):r=Ef,t.setTexture2D(e||r,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pf,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fc(Cf):r=Df,t.setTextureCube(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||If,s)}function nx(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return G_;case 35674:return k_;case 35675:return Z_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return j_;case 36295:return K_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(i,e){i.uniform1fv(this.addr,e)}function sx(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function rx(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function ax(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cx(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lx(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ux(i,e){i.uniform1iv(this.addr,e)}function hx(i,e){i.uniform2iv(this.addr,e)}function dx(i,e){i.uniform3iv(this.addr,e)}function fx(i,e){i.uniform4iv(this.addr,e)}function px(i,e){i.uniform1uiv(this.addr,e)}function mx(i,e){i.uniform2uiv(this.addr,e)}function gx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function xx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fc(Rf):o=Ef;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function vx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pf,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fc(Cf):o=Df;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||If,r[o])}function Mx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return bx}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function Sx(i,e,t){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hf(t,l===void 0?new pu(a,i,e):new mu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new gu(a),hf(t,h)),t=h}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Sx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tx=37297,wx=0;function Ax(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ff=new Oe;function Ex(i){Xe._getMatrix(ff,Xe.workingColorSpace,i);let e=`mat3( ${ff.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Zr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(e),a)}else return r}function Rx(i,e){let t=Ex(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[Gl]:"ACESFilmic",[Zl]:"AgX",[Vl]:"Neutral",[kl]:"Custom"};function Ix(i,e){let t=Cx[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new F;function Px(){Xe.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Lx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ao(i){return i!==""}function mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Nx,Fx)}function Fx(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(Ox,Bx)}function Bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zx={[mo]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[vr]:"ENVMAP_MODE_REFRACTION"};function Zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[ka]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Zx(t),h=Hx(t),d=Dx(t),f=Lx(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ao).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ao).join(`
`),p.length>0&&(p+=`
`)):(y=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),p=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?We.tonemapping_pars_fragment:"",t.toneMapping!==ti?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),o=_u(o),o=mf(o,t),o=gf(o,t),a=_u(a),a=mf(a,t),a=gf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+o,S=m+p+a,x=df(s,s.VERTEX_SHADER,v),T=df(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",P=E.trim(),B=D.trim(),V=O.trim(),Z=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,T);else{let W=pf(s,x,"vertex"),Q=pf(s,T,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+Q)}else P!==""?Ae("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(ee=!1);ee&&(R.diagnostics={runnable:Z,programLog:P,vertexShader:{log:B,prefix:y},fragmentShader:{log:V,prefix:p}})}s.deleteShader(x),s.deleteShader(T),_=new Sr(s,g),b=Ux(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Tx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=T,this}var Xx=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function qx(i){return i===Ki||i===yo||i===bo}function Yx(i,e,t,n,s,r){let o=new Wr,a=new xu,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,C,R,E,D){let O=R.fog,P=E.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=e.get(_.envMap||B,V),ee=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Ae("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=Q!==void 0?Q.length:0,xe=0;P.morphAttributes.position!==void 0&&(xe=1),P.morphAttributes.normal!==void 0&&(xe=2),P.morphAttributes.color!==void 0&&(xe=3);let De,Y,de,ve;if(ee){let pe=si[ee];De=pe.vertexShader,Y=pe.fragmentShader}else{De=_.vertexShader,Y=_.fragmentShader;let pe=a.getVertexShaderStage(_),rt=a.getFragmentShaderStage(_);a.update(_,pe,rt),de=pe.id,ve=rt.id}let Re=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Le=E.isInstancedMesh===!0,gt=E.isBatchedMesh===!0,Ie=!!_.map,Ue=!!_.matcap,st=!!Z,ze=st&&Z.isPMREMTexture===!0,pt=!!_.aoMap,yt=!!_.lightMap,Nt=!!_.bumpMap&&_.wireframe===!1,nt=!!_.normalMap,An=!!_.displacementMap,ft=!!_.emissiveMap,dn=!!_.metalnessMap,_n=!!_.roughnessMap,Zt=_.anisotropy>0,N=_.clearcoat>0,Jt=_.diffuseRoughness>0,ut=_.dispersion>0,mt=_.retroreflectivity>0,he=_.iridescence>0,Et=_.sheen>0,Pe=_.transmission>0,Ge=Zt&&!!_.anisotropyMap,I=N&&!!_.clearcoatMap,w=N&&!!_.clearcoatNormalMap,G=N&&!!_.clearcoatRoughnessMap,te=Jt&&!!_.diffuseRoughnessMap,$=he&&!!_.iridescenceMap,se=he&&!!_.iridescenceThicknessMap,le=Et&&!!_.sheenColorMap,q=Et&&!!_.sheenRoughnessMap,j=!!_.specularMap,oe=!!_.specularColorMap,L=!!_.specularIntensityMap,K=Pe&&!!_.transmissionMap,X=Pe&&!!_.thicknessMap,ae=!!_.gradientMap,ie=!!_.alphaMap,re=_.alphaTest>0,Ee=!!_.alphaHash,He=!!_.extensions,ne=ti;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ce=ze?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Ve={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:De,fragmentShader:Y,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:gt,batchingColor:gt&&E._colorsTexture!==null,instancing:Le,instancingColor:Le&&E.instanceColor!==null,instancingMorph:Le&&E.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:Ue,envMap:st,envMapMode:st&&Z.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ce.length-1:null,envMapSize:ze?Ce[0].width:null,aoMap:pt,lightMap:yt,bumpMap:Nt,normalMap:nt,displacementMap:An,emissiveMap:ft,normalMapObjectSpace:nt&&_.normalMapType===Gd,normalMapTangentSpace:nt&&_.normalMapType===To,packedNormalMap:nt&&_.normalMapType===To&&qx(_.normalMap.format),metalnessMap:dn,roughnessMap:_n,anisotropy:Zt,anisotropyMap:Ge,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Jt,diffuseRoughnessMap:te,dispersion:ut,retroreflection:mt,iridescence:he,iridescenceMap:$,iridescenceThicknessMap:se,sheen:Et,sheenColorMap:le,sheenRoughnessMap:q,specularMap:j,specularColorMap:oe,specularIntensityMap:L,transmission:Pe,transmissionMap:K,thicknessMap:X,gradientMap:ae,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:Ee,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:pt&&f(_.aoMap.channel),lightMapUv:yt&&f(_.lightMap.channel),bumpMapUv:Nt&&f(_.bumpMap.channel),normalMapUv:nt&&f(_.normalMap.channel),displacementMapUv:An&&f(_.displacementMap.channel),emissiveMapUv:ft&&f(_.emissiveMap.channel),metalnessMapUv:dn&&f(_.metalnessMap.channel),roughnessMapUv:_n&&f(_.roughnessMap.channel),anisotropyMapUv:Ge&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:oe&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:ie&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(nt||Zt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(Ie||ie),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&nt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:xe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===At,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:He&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=d[_.type],C;if(b){let R=si[b];C=Qd.clone(R.uniforms)}else C=_.uniforms;return C}function S(_,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new Wx(i,b,_,s),l.push(C),u.set(b,C)),C}function x(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:T,programs:l,dispose:M}}function jx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,y,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function c(d,f,g,y,p,m,v){v.reversedDepth===!0&&(p=-p);let S=a(d,f,g,y,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(d,f,g,y,p,m){let v=a(d,f,g,y,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||Kx),n.length>1&&n.sort(f||vf),s.length>1&&s.sort(f||vf)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new _e};break;case"SpotLight":t={position:new F,direction:new F,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function $x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ev=0;function tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nv(i){let e=new Qx,t=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Ze,o=new Ze;function a(l){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,v=0,S=0,x=0,T=0,M=0,_=0,b=0,C=0,R=0;l.sort(tv);for(let D=0,O=l.length;D<O;D++){let P=l[D],B=P.color,V=P.intensity,Z=P.distance,ee=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ki?ee=P.shadow.map.texture:ee=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*V,h+=B.g*V,d+=B.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],V);R++}else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,J=t.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=ee;let xe=Q.getViewportCount();for(let De=0;De<xe;De++)n.sunShadowMatrix[y+De]=Q.getMatrix(De),n.sunShadowCascade[y+De]=Q._cascadeData[De];y+=xe,g++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,J=t.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=Z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;let Q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=ee,_++}v++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=W,S++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Q=P.shadow,J=t.get(P);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,J.shadowCameraNear=Q.camera.near,J.shadowCameraFar=Q.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[x]=W,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==x||E.numSunShadows!==g||E.numDirectionalShadows!==T||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==b||E.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,E.sunLength=f,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=x,E.numSunShadows=g,E.numDirectionalShadows=T,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=b,E.numLightProbes=R,n.version=ev++)}function c(l,u){let h=0,d=0,f=0,g=0,y=0,p=0,m=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let x=l[v];if(x.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(m),h++}else if(x.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(x.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function bf(i){let e=new nv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function iv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bf(i),e.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,ov=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],av=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mf=new Ze,wo=new F,fu=new F;function cv(i,e,t){let n=new qi,s=new Fe,r=new Fe,o=new ot,a=new Ia,c=new Pa,l={},u=t.maxTextureSize,h={[ei]:rn,[rn]:ei,[At]:At},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ke(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let m=this.type;this.render=function(M,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===md&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ws),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==this.type;O&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=M.length;P<B;P++){let V=M[P],Z=V.shadow;if(Z===void 0){Ae("WebGLShadowMap:",V,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ee=Z.getFrameExtents();s.multiply(ee),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,Z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=W,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===_r){if(V.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new yn(s.x,s.y,{format:Ki,type:Wn,minFilter:It,magFilter:It,generateMipmaps:!1}),Z.map.texture.name=V.name+".shadowMap",Z.map.depthTexture=new bi(s.x,s.y,Tn),Z.map.depthTexture.name=V.name+".shadowMapDepth",Z.map.depthTexture.format=xi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=bt,Z.map.depthTexture.magFilter=bt}else V.isPointLight?(Z.map=new Eo(s.x),Z.map.depthTexture=new to(s.x,Hn)):(Z.map=new yn(s.x,s.y),Z.map.depthTexture=new bi(s.x,s.y,Hn)),Z.map.depthTexture.name=V.name+".shadowMap",Z.map.depthTexture.format=xi,this.type===mo?(Z.map.depthTexture.compareFunction=W?$l:Ql,Z.map.depthTexture.minFilter=It,Z.map.depthTexture.magFilter=It):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=bt,Z.map.depthTexture.magFilter=bt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let Q=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();V.isPointLight!==!0&&Z.updateMatrices(V,b);let J=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let xe=0;xe<Q;xe++){let De=Z.getCamera(xe);if(V.isPointLight){let Y=Z.camera,de=Z.matrix,ve=V.distance||Y.far;ve!==Y.far&&(Y.far=ve,Y.updateProjectionMatrix()),wo.setFromMatrixPosition(V.matrixWorld),Y.position.copy(wo),fu.copy(Y.position),fu.add(ov[xe]),Y.up.copy(av[xe]),Y.lookAt(fu),Y.updateMatrixWorld(),de.makeTranslation(-wo.x,-wo.y,-wo.z),Mf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Mf,Y.coordinateSystem,Y.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(Z.map),i.clear());let Y=Z.getViewport(xe);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}n=Z.getFrustum(xe),x(_,b,De,V,J,this.type)}Z.isPointLightShadow!==!0&&this.type===_r&&v(Z,b),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,E)};function v(M,_){let b=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:Ki,type:Wn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,b,f,y,null)}function S(M,_,b,C){let R=null,E=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)R=E;else if(R=b.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,O=_.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let B=P[O];B===void 0&&(B=R.clone(),P[O]=B,_.addEventListener("dispose",T)),R=B}if(R.visible=_.visible,R.wireframe=_.wireframe,C===_r?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=b}return R}function x(M,_,b,C,R,E){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===_r)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=e.update(M),B=M.material;if(Array.isArray(B)){let V=P.groups;for(let Z=0,ee=V.length;Z<ee;Z++){let W=V[Z],Q=B[W.materialIndex];if(Q&&Q.visible){let J=S(M,Q,C,E);M.onBeforeShadow(i,M,_,b,P,J,W),i.renderBufferDirect(b,null,P,J,M,W),M.onAfterShadow(i,M,_,b,P,J,W)}}}else if(B.visible){let V=S(M,B,C,E);M.onBeforeShadow(i,M,_,b,P,V,null),i.renderBufferDirect(b,null,P,V,M,null),M.onAfterShadow(i,M,_,b,P,V,null)}}let O=M.children;for(let P=0,B=O.length;P<B;P++)x(O[P],_,b,C,R,E)}function T(M){M.target.removeEventListener("dispose",T);for(let b in l){let C=l[b],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function lv(i,e){function t(){let L=!1,K=new ot,X=null,ae=new ot(0,0,0,0);return{setMask:function(ie){X!==ie&&!L&&(i.colorMask(ie,ie,ie,ie),X=ie)},setLocked:function(ie){L=ie},setClear:function(ie,re,Ee,He,ne){ne===!0&&(ie*=He,re*=He,Ee*=He),K.set(ie,re,Ee,He),ae.equals(K)===!1&&(i.clearColor(ie,re,Ee,He),ae.copy(K))},reset:function(){L=!1,X=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,X=null,ae=null,ie=null;return{setReversed:function(re){if(K!==re){let Ee=e.get("EXT_clip_control");re?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),K=re;let He=ie;ie=null,this.setClear(He)}},getReversed:function(){return K},setTest:function(re){re?fe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(re){X!==re&&!L&&(i.depthMask(re),X=re)},setFunc:function(re){if(K&&(re=Kd[re]),ae!==re){switch(re){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=re}},setLocked:function(re){L=re},setClear:function(re){ie!==re&&(ie=re,K&&(re=1-re),i.clearDepth(re))},reset:function(){L=!1,X=null,ae=null,ie=null,K=!1}}}function s(){let L=!1,K=null,X=null,ae=null,ie=null,re=null,Ee=null,He=null,ne=null;return{setTest:function(Ce){L||(Ce?fe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ce){K!==Ce&&!L&&(i.stencilMask(Ce),K=Ce)},setFunc:function(Ce,Ve,pe){(X!==Ce||ae!==Ve||ie!==pe)&&(i.stencilFunc(Ce,Ve,pe),X=Ce,ae=Ve,ie=pe)},setOp:function(Ce,Ve,pe){(re!==Ce||Ee!==Ve||He!==pe)&&(i.stencilOp(Ce,Ve,pe),re=Ce,Ee=Ve,He=pe)},setLocked:function(Ce){L=Ce},setClear:function(Ce){ne!==Ce&&(i.clearStencil(Ce),ne=Ce)},reset:function(){L=!1,K=null,X=null,ae=null,ie=null,re=null,Ee=null,He=null,ne=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,S=null,x=null,T=null,M=null,_=null,b=new _e(0,0,0),C=0,R=!1,E=null,D=null,O=null,P=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=ee>=2);let Q=null,J={},xe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Y=new ot().fromArray(xe),de=new ot().fromArray(De);function ve(L,K,X,ae){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(L,re),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<X;Ee++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(K+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let Re={};Re[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(tr),Nt(!1),nt(Pl),fe(i.CULL_FACE),pt(ws);function fe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Le(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function gt(L,K){return d[L]!==K?(i.bindFramebuffer(L,K),d[L]=K,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ie(L,K){let X=g,ae=!1;if(L){X=f.get(K),X===void 0&&(X=[],f.set(K,X));let ie=L.textures;if(X.length!==ie.length||X[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ee=ie.length;re<Ee;re++)X[re]=i.COLOR_ATTACHMENT0+re;X.length=ie.length,ae=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ae=!0);ae&&i.drawBuffers(X)}function Ue(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let st={[As]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};st[vd]=i.MIN,st[yd]=i.MAX;let ze={[bd]:i.ZERO,[Md]:i.ONE,[Sd]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(L,K,X,ae,ie,re,Ee,He,ne,Ce){if(L===ws){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),L!==gd){if(L!==m||Ce!==R){if((v!==As||T!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,T=As),Ce)switch(L){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}S=null,x=null,M=null,_=null,b.set(0,0,0),C=0,m=L,R=Ce}return}ie=ie||K,re=re||X,Ee=Ee||ae,(K!==v||ie!==T)&&(i.blendEquationSeparate(st[K],st[ie]),v=K,T=ie),(X!==S||ae!==x||re!==M||Ee!==_)&&(i.blendFuncSeparate(ze[X],ze[ae],ze[re],ze[Ee]),S=X,x=ae,M=re,_=Ee),(He.equals(b)===!1||ne!==C)&&(i.blendColor(He.r,He.g,He.b,ne),b.copy(He),C=ne),m=L,R=!1}function yt(L,K){L.side===At?Le(i.CULL_FACE):fe(i.CULL_FACE);let X=L.side===rn;K&&(X=!X),Nt(X),L.blending===xr&&L.transparent===!1?pt(ws):pt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;a.setTest(ae),ae&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(L){E!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),E=L)}function nt(L){L!==fd?(fe(i.CULL_FACE),L!==D&&(L===Pl?i.cullFace(i.BACK):L===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),D=L}function An(L){L!==O&&(Z&&i.lineWidth(L),O=L)}function ft(L,K,X){L?(fe(i.POLYGON_OFFSET_FILL),(P!==K||B!==X)&&(P=K,B=X,o.getReversed()&&(K=-K,X=-X),i.polygonOffset(K,X))):Le(i.POLYGON_OFFSET_FILL)}function dn(L){L?fe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function _n(L){L===void 0&&(L=i.TEXTURE0+V-1),Q!==L&&(i.activeTexture(L),Q=L)}function Zt(L,K,X){X===void 0&&(Q===null?X=i.TEXTURE0+V-1:X=Q);let ae=J[X];ae===void 0&&(ae={type:void 0,texture:void 0},J[X]=ae),(ae.type!==L||ae.texture!==K)&&(Q!==X&&(i.activeTexture(X),Q=X),i.bindTexture(L,K||Re[L]),ae.type=L,ae.texture=K)}function N(){let L=J[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function mt(){try{i.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function he(){try{i.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Ge(){try{i.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function I(){try{i.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function w(){try{i.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function G(){try{i.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function te(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function $(L,K){h[L]!==K&&(i.pixelStorei(L,K),h[L]=K)}function se(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function le(L){de.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),de.copy(L))}function q(L,K){let X=l.get(K);X===void 0&&(X=new WeakMap,l.set(K,X));let ae=X.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(K,L.name),i.uniformBlockBinding(K,ae,ae),X.set(L,ae))}function j(L,K,X){let ie=l.get(K).get(L);c[ie]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,X),c[ie]=X)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,J={},d={},c={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,S=null,x=null,T=null,M=null,_=null,b=new _e(0,0,0),C=0,R=!1,E=null,D=null,O=null,P=null,B=null,Y.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Le,bindFramebuffer:gt,drawBuffers:Ie,useProgram:Ue,setBlending:pt,setMaterial:yt,setFlipSided:Nt,setCullFace:nt,setLineWidth:An,setPolygonOffset:ft,setScissorTest:dn,activeTexture:_n,bindTexture:Zt,unbindTexture:N,compressedTexImage2D:Jt,compressedTexImage3D:ut,texImage2D:w,texImage3D:G,pixelStorei:$,getParameter:te,updateUBOMapping:q,uniformBlockBinding:j,texStorage2D:Ge,texStorage3D:I,texSubImage2D:mt,texSubImage3D:he,compressedTexSubImage2D:Et,compressedTexSubImage3D:Pe,scissor:se,viewport:le,reset:oe}}function uv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return p?new OffscreenCanvas(I,w):sr("canvas")}function v(I,w,G){let te=1,$=Ge(I);if(($.width>G||$.height>G)&&(te=G/Math.max($.width,$.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let se=Math.floor(te*$.width),le=Math.floor(te*$.height);d===void 0&&(d=m(se,le));let q=w?m(se,le):d;return q.width=se,q.height=le,q.getContext("2d").drawImage(I,0,0,se,le),Ae("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+se+"x"+le+")."),q}else return"data"in I&&Ae("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function S(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,w,G,te,$,se=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let le;te&&(le=e.get("EXT_texture_norm16"),le||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=w;if(w===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8),G===i.UNSIGNED_SHORT&&le&&(q=le.R16_EXT),G===i.SHORT&&le&&(q=le.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),w===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8),G===i.UNSIGNED_SHORT&&le&&(q=le.RG16_EXT),G===i.SHORT&&le&&(q=le.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&le&&(q=le.RGB16_EXT),G===i.SHORT&&le&&(q=le.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),w===i.RGBA){let j=se?Zr:Xe.getTransfer($);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=j===it?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&le&&(q=le.RGBA16_EXT),G===i.SHORT&&le&&(q=le.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(I,w){let G;return I?w===null||w===Hn||w===Cs?G=i.DEPTH24_STENCIL8:w===Tn?G=i.DEPTH32F_STENCIL8:w===br&&(G=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===Cs?G=i.DEPTH_COMPONENT24:w===Tn?G=i.DEPTH_COMPONENT32F:w===br&&(G=i.DEPTH_COMPONENT16),G}function b(I,w){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==bt&&I.minFilter!==It?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);n.get(I).__ref=w,g.add(w),y.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function E(I){O(I.target)}function D(I){P(I.target)}function O(I){I.removeEventListener("dispose",E),R(I),V(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",D),R(I),ee(I)}function B(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):O(w))}g.clear(),h.clear()}function V(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,te=f.get(G);if(te){let $=te[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&Z(I),Object.keys(te).length===0&&f.delete(G)}n.remove(I)}function Z(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,te=f.get(G);delete te[w.__cacheKey],o.memory.textures--}function ee(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&O(G),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let se=0;se<w.__webglFramebuffer[$].length;se++)i.deleteFramebuffer(w.__webglFramebuffer[$][se]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let te=I.textures;for(let $=0,se=te.length;$<se;$++){let le=n.get(te[$]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(te[$])}n.remove(I)}let W=0;function Q(){W=0}function J(){return W}function xe(I){W=I}function De(){let I=W;return I>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function de(I,w){let G=n.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let te=I.image;if(te===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function ve(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){yt(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Re(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){yt(G,I,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function fe(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Nt(G,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Le={[jn]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},gt={[bt]:i.NEAREST,[Ha]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Ie={[Zd]:i.NEVER,[eu]:i.ALWAYS,[Vd]:i.LESS,[Ql]:i.LEQUAL,[Hd]:i.EQUAL,[$l]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function Ue(I,w){if(w.type===Tn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===It||w.magFilter===yr||w.magFilter===Rs||w.magFilter===Pn||w.minFilter===It||w.minFilter===yr||w.minFilter===Rs||w.minFilter===Pn)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Le[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Le[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Le[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,gt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bt||w.minFilter!==Rs&&w.minFilter!==Pn||w.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E),C(w));let te=w.source,$=f.get(te);$===void 0&&($={},f.set(te,$));let se=Y(w);if(se!==I.__cacheKey){$[se]===void 0&&($[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[se].usedTimes++;let le=$[I.__cacheKey];le!==void 0&&($[I.__cacheKey].usedTimes--,le.usedTimes===0&&Z(w)),I.__cacheKey=se,I.__webglTexture=$[se].texture}return G}function ze(I,w,G){return Math.floor(Math.floor(I/G)/w)}function pt(I,w,G,te){let se=I.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,te,w.data);else{se.sort((L,K)=>L.start-K.start);let le=0;for(let L=1;L<se.length;L++){let K=se[le],X=se[L],ae=K.start+K.count,ie=ze(X.start,w.width,4),re=ze(K.start,w.width,4);X.start<=ae+1&&ie===re&&ze(X.start+X.count-1,w.width,4)===ie?K.count=Math.max(K.count,X.start+X.count-K.start):(++le,se[le]=X)}se.length=le+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let L=0,K=se.length;L<K;L++){let X=se[L],ae=Math.floor(X.start/4),ie=Math.ceil(X.count/4),re=ae%w.width,Ee=Math.floor(ae/w.width),He=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,re,Ee,He,ne,G,te,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function yt(I,w,G){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);let $=st(I,w),se=w.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+G);let le=n.get(se);if(se.version!==le.__version||$===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ne=Xe.getPrimaries(Xe.workingColorSpace),Ce=w.colorSpace===Ii?null:Xe.getPrimaries(w.colorSpace),Ve=w.colorSpace===Ii||ne===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,s.maxTextureSize);j=Pe(w,j);let oe=r.convert(w.format,w.colorSpace),L=r.convert(w.type),K=M(w.internalFormat,oe,L,w.normalized,w.colorSpace,w.isVideoTexture);Ue(te,w);let X,ae=w.mipmaps,ie=w.isVideoTexture!==!0,re=le.__version===void 0||$===!0,Ee=se.dataReady,He=b(w,j);if(w.isDepthTexture)K=_(w.format===Ci,w.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,K,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,K,j.width,j.height,0,oe,L,null));else if(w.isDataTexture)if(ae.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,He,K,ae[0].width,ae[0].height);for(let ne=0,Ce=ae.length;ne<Ce;ne++)X=ae[ne],ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,X.width,X.height,oe,L,X.data):t.texImage2D(i.TEXTURE_2D,ne,K,X.width,X.height,0,oe,L,X.data);w.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,He,K,j.width,j.height),Ee&&pt(w,j,oe,L)):t.texImage2D(i.TEXTURE_2D,0,K,j.width,j.height,0,oe,L,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,K,ae[0].width,ae[0].height,j.depth);for(let ne=0,Ce=ae.length;ne<Ce;ne++)if(X=ae[ne],w.format!==Dn)if(oe!==null)if(ie){if(Ee)if(w.layerUpdates.size>0){let Ve=hu(X.width,X.height,w.format,w.type);for(let pe of w.layerUpdates){let rt=X.data.subarray(pe*Ve/X.data.BYTES_PER_ELEMENT,(pe+1)*Ve/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,pe,X.width,X.height,1,oe,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,j.depth,oe,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,K,X.width,X.height,j.depth,0,X.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,X.width,X.height,j.depth,oe,L,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,K,X.width,X.height,j.depth,0,oe,L,X.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,He,K,ae[0].width,ae[0].height);for(let ne=0,Ce=ae.length;ne<Ce;ne++)X=ae[ne],w.format!==Dn?oe!==null?ie?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,K,X.width,X.height,0,X.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,X.width,X.height,oe,L,X.data):t.texImage2D(i.TEXTURE_2D,ne,K,X.width,X.height,0,oe,L,X.data)}else if(w.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,K,j.width,j.height,j.depth),Ee)if(w.layerUpdates.size>0){let ne=hu(j.width,j.height,w.format,w.type);for(let Ce of w.layerUpdates){let Ve=j.data.subarray(Ce*ne/j.data.BYTES_PER_ELEMENT,(Ce+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,j.width,j.height,1,oe,L,Ve)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,L,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,j.width,j.height,j.depth,0,oe,L,j.data);else if(w.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,He,K,j.width,j.height,j.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,L,j.data)):t.texImage3D(i.TEXTURE_3D,0,K,j.width,j.height,j.depth,0,oe,L,j.data);else if(w.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,He,K,j.width,j.height);else{let ne=j.width,Ce=j.height;for(let Ve=0;Ve<He;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,K,ne,Ce,0,oe,L,null),ne>>=1,Ce>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),j.parentNode!==ne){ne.appendChild(j),h.add(w),ne.onpaint=Ce=>{let Ve=Ce.changedElements;for(let pe of h)Ve.includes(pe.image)&&(pe.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Ve=i.RGBA,pe=i.RGBA,rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,pe,rt,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ie&&re){let ne=Ge(ae[0]);t.texStorage2D(i.TEXTURE_2D,He,K,ne.width,ne.height)}for(let ne=0,Ce=ae.length;ne<Ce;ne++)X=ae[ne],ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,L,X):t.texImage2D(i.TEXTURE_2D,ne,K,oe,L,X);w.generateMipmaps=!1}else if(ie){if(re){let ne=Ge(j);t.texStorage2D(i.TEXTURE_2D,He,K,ne.width,ne.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,L,j)}else t.texImage2D(i.TEXTURE_2D,0,K,oe,L,j);S(w)&&w.mipmapsAutoUpdate===!0&&x(te),le.__version=se.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Nt(I,w,G){if(w.image.length!==6)return;let te=st(I,w),$=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let se=n.get($);if($.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+G);let le=Xe.getPrimaries(Xe.workingColorSpace),q=w.colorSpace===Ii?null:Xe.getPrimaries(w.colorSpace),j=w.colorSpace===Ii||le===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let oe=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,K=[];for(let pe=0;pe<6;pe++)!oe&&!L?K[pe]=v(w.image[pe],!0,s.maxCubemapSize):K[pe]=L?w.image[pe].image:w.image[pe],K[pe]=Pe(w,K[pe]);let X=K[0],ae=r.convert(w.format,w.colorSpace),ie=r.convert(w.type),re=M(w.internalFormat,ae,ie,w.normalized,w.colorSpace),Ee=w.isVideoTexture!==!0,He=se.__version===void 0||te===!0,ne=$.dataReady,Ce=b(w,X);Ue(i.TEXTURE_CUBE_MAP,w);let Ve;if(w.isDepthTexture){if(re=_(w.format===Ci,w.type),He)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,X.width,X.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,X.width,X.height,0,ae,ie,null)}else if(oe){Ee&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,re,X.width,X.height);for(let pe=0;pe<6;pe++){Ve=K[pe].mipmaps;for(let rt=0;rt<Ve.length;rt++){let Ft=Ve[rt];w.format!==Dn?ae!==null?Ee?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,0,0,Ft.width,Ft.height,ae,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,re,Ft.width,Ft.height,0,Ft.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,0,0,Ft.width,Ft.height,ae,ie,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt,re,Ft.width,Ft.height,0,ae,ie,Ft.data)}}}else{if(Ve=w.mipmaps,Ee&&He){Ve.length>0&&Ce++;let pe=Ge(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,re,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(L){Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,K[pe].width,K[pe].height,ae,ie,K[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,K[pe].width,K[pe].height,0,ae,ie,K[pe].data);for(let rt=0;rt<Ve.length;rt++){let Oi=Ve[rt].image[pe].image;Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,0,0,Oi.width,Oi.height,ae,ie,Oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,re,Oi.width,Oi.height,0,ae,ie,Oi.data)}}else{Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ae,ie,K[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,re,ae,ie,K[pe]);for(let rt=0;rt<Ve.length;rt++){let Ft=Ve[rt];Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,0,0,ae,ie,Ft.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,rt+1,re,ae,ie,Ft.image[pe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),se.__version=$.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function nt(I,w,G,te,$,se){let le=r.convert(G.format,G.colorSpace),q=r.convert(G.type),j=M(G.internalFormat,le,q,G.normalized,G.colorSpace),oe=n.get(w),L=n.get(G);if(L.__renderTarget=w,!oe.__hasExternalTextures){let K=Math.max(1,w.width>>se),X=Math.max(1,w.height>>se);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,se,j,K,X,w.depth,0,le,q,null):t.texImage2D($,se,j,K,X,0,le,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,$,L.__webglTexture,0,mt(w)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,$,L.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function An(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let te=w.depthTexture,$=te&&te.isDepthTexture?te.type:null,se=_(w.stencilBuffer,$),le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(w),se,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(w),se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,I)}else{let te=w.textures;for(let $=0;$<te.length;$++){let se=te[$],le=r.convert(se.format,se.colorSpace),q=r.convert(se.type),j=M(se.internalFormat,le,q,se.normalized,se.colorSpace);he(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(I,w,G){let te=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(w.depthTexture);$.__renderTarget=w;let se=te?w.depthTexture.image[0]:w.depthTexture.image;(!$.__webglTexture||se.width!==w.width||se.height!==w.height)&&(se.width=w.width,se.height=w.height,w.depthTexture.needsUpdate=!0),te?fe(w.depthTexture,0):de(w.depthTexture,0);let le=$.__webglTexture,q=mt(w),j=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,oe=w.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===xi)he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,le,0);else if(w.depthTexture.format===Ci)he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",$)};te.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=te}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)ft(w.__webglFramebuffer[te],I,te);else I.texture.mipmaps.length>0?ft(w.__webglFramebuffer[0],I,0):ft(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),An(w.__webglDepthbuffer[te],I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),An(w.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(I,w,G){let te=n.get(I);w!==void 0&&nt(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&dn(I)}function Zt(I){let w=I.texture,G=n.get(I),te=n.get(w);I.addEventListener("dispose",D),C(I);let $=I.textures,se=I.isWebGLCubeRenderTarget===!0,le=$.length>1;if(le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,o.memory.textures++),se){G.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps.length>0){G.__webglFramebuffer[q]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[q][j]=i.createFramebuffer()}else G.__webglFramebuffer[q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)G.__webglFramebuffer[q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(le)for(let q=0,j=$.length;q<j;q++){let oe=n.get($[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&he(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let j=$[q];G.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[q]);let oe=r.convert(j.format,j.colorSpace),L=r.convert(j.type),K=M(j.internalFormat,oe,L,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),X=mt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,K,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,G.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),An(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)nt(G.__webglFramebuffer[q][j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else nt(G.__webglFramebuffer[q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);S(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(le){for(let q=0,j=$.length;q<j;q++){let oe=$[q],L=n.get(oe),K=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,L.__webglTexture),Ue(K,oe),nt(G.__webglFramebuffer,I,oe,i.COLOR_ATTACHMENT0+q,K,0),S(oe)&&x(K)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,te.__webglTexture),Ue(q,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)nt(G.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,q,j);else nt(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,q,0);S(w)?x(q):w.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&dn(I)}function N(I){let w=I.textures;for(let G=0,te=w.length;G<te;G++){let $=w[G];if(S($)&&$.mipmapsAutoUpdate===!0){let se=T(I),le=n.get($).__webglTexture;t.bindTexture(se,le),x(se),t.unbindTexture()}}}let Jt=[];function ut(I){if(I.samples>0){if(he(I)===!1){let w=I.textures,G=I.width,te=I.height,$=i.COLOR_BUFFER_BIT,se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(I),q=w.length>1;if(q)for(let oe=0;oe<w.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<w.length;oe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let L=n.get(w[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,$,i.NEAREST),c===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+oe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Jt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<w.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let L=n.get(w[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function mt(I){return Math.min(s.maxSamples,I.samples)}function he(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Et(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Pe(I,w){let G=I.colorSpace,te=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==en&&G!==Ii&&(Xe.getTransfer(G)===it?(te!==Dn||$!==gn)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",G)),w}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=Q,this.getTextureUnits=J,this.setTextureUnits=xe,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=fe,this.rebindTextures=_n,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=he,this.dispose=B}function hv(i,e){function t(n,s=Ii){let r,o=Xe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===Dn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===go||n===_o||n===xo||n===vo)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===$a||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===yo||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===bo||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:dv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Zn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new yu,m={},v=t.getContextAttributes(),S=null,x=null,T=[],M=[],_=new Fe,b=null,C=null,R=new Rt;R.viewport=new ot;let E=new Rt;E.viewport=new ot;let D=[R,E],O=new Ba,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=T[Y];return de===void 0&&(de=new ar,T[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=T[Y];return de===void 0&&(de=new ar,T[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=T[Y];return de===void 0&&(de=new ar,T[Y]=de),de.getHandSpace()};function V(Y){let de=M.indexOf(Y.inputSource);if(de===-1)return;let ve=T[de];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,l||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<T.length;Y++){let de=M[Y];de!==null&&(M[Y]=null,T[Y].disconnect(de))}P=null,B=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(S),f=null,d=null,h=null,s=null,x=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Ci:xi,Re=v.stencil?Cs:Hn);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new yn(d.textureWidth,d.textureHeight,{format:Dn,type:gn,depthTexture:new bi(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new yn(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(Y){for(let de=0;de<Y.removed.length;de++){let ve=Y.removed[de],Re=M.indexOf(ve);Re>=0&&(M[Re]=null,T[Re].disconnect(ve))}for(let de=0;de<Y.added.length;de++){let ve=Y.added[de],Re=M.indexOf(ve);if(Re===-1){for(let Le=0;Le<T.length;Le++)if(Le>=M.length){M.push(ve),Re=Le;break}else if(M[Le]===null){M[Le]=ve,Re=Le;break}if(Re===-1)break}let fe=T[Re];fe&&fe.connect(ve)}}function W(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let de=Y.near,ve=Y.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),O.near=E.near=R.near=de,O.far=E.far=R.far=ve,(P!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,B=O.far),O.layers.mask=Y.layers.mask|6,R.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let Re=Y.parent,fe=O.cameras;W(O,Re);for(let Le=0;Le<fe.length;Le++)W(fe[Le],Re);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,O,Re)};function Q(Y,de,ve){ve===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(Y){return m[Y]};let J=null;function xe(Y,de){if(u=de.getViewerPose(l||o),g=de,u!==null){let ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Re=!1;ve.length!==O.cameras.length&&(O.cameras.length=0,Re=!0);for(let Ie=0;Ie<ve.length;Ie++){let Ue=ve[Ie],st=null;if(f!==null)st=f.getViewport(Ue);else{let pt=h.getViewSubImage(d,Ue);st=pt.viewport,Ie===0&&(e.setRenderTargetTextures(x,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(x))}let ze=D[Ie];ze===void 0&&(ze=new Rt,ze.layers.enable(Ie),ze.viewport=new ot,D[Ie]=ze),ze.matrix.fromArray(Ue.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ue.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(st.x,st.y,st.width,st.height),Ie===0&&(O.matrix.copy(ze.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Re===!0&&O.cameras.push(ze)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Ie=h.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Ie=0;Ie<ve.length;Ie++){let Ue=ve[Ie].camera;if(Ue){let st=m[Ue];st||(st=new no,m[Ue]=st);let ze=h.getCameraImage(Ue);st.sourceTexture=ze}}}}for(let ve=0;ve<T.length;ve++){let Re=M[ve],fe=T[ve];Re!==null&&fe!==void 0&&fe.update(Re,de,l||o)}J&&J(Y,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let De=new Sf;De.setAnimationLoop(xe),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},pv=new Ze,Lf=new Oe;Lf.set(-1,0,0,0,1,0,0,0,1);function mv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,cu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,x=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,e,t,n){let s={},r={};function o(v,S){let x=S.program;n.uniformBlockBinding(v,x,s[v.id])}function a(v,S){let x=s[v.id];x===void 0&&(g(v),x=c(v),s[v.id]=x,v.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let S=i.createBuffer(),x=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],x=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=x.length;M<_;M++){let b=x[M];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)u(b[C],M,C,T);else u(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,x,T){if(d(v,S,x,T)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let R=_[C],E=y(R,!0);h(R,v.__data,b),b+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function d(v,S,x,T){let M=v.value,_=S+"_"+x;if(Array.isArray(M)){T[_]===void 0&&(T[_]=[]);let b=T[_],C=!1;for(let R=0;R<M.length;R++)f(M[R],b,R)===!0&&(C=!0);return C}return f(M,T,_)}function f(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let T=S[x];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let S=v.uniforms,x=0,T=16;for(let _=0,b=S.length;_<b;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,E=C.length;R<E;R++){let D=C[R],O=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[_])||Array.isArray(D.value),B=x;for(let Z=0,ee=O.length;Z<ee;Z++){let W=O[Z],Q=y(W,P),J=x%T,xe=J%Q.boundary,De=J+xe;x+=xe,De!==0&&T-De<Q.storage&&(x+=T-De),Z===0&&(B=x),x+=Q.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((x-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let M=x%T;return M>0&&(x+=T-M),v.__size=x,v.__cache={},this}function y(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function xv(){return ii===null&&(ii=new hr(_v,16,16,Ki,Wn),ii.name="DFG_LUT",ii.minFilter=It,ii.magFilter=It,ii.wrapS=Rn,ii.wrapT=Rn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Uc=class{constructor(e={}){let{canvas:t=qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,p=new Set([Ja,Ka,ja]),m=new Set([gn,Hn,br,Cs,Xa,qa]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},T=null,M=null,_=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,E=!1,D=null,O=null,P=null,B=null;this._outputColorSpace=tt;let V=0,Z=0,ee=null,W=-1,Q=null,J=new ot,xe=new ot,De=null,Y=new _e(0),de=0,ve=t.width,Re=t.height,fe=1,Le=null,gt=null,Ie=new ot(0,0,ve,Re),Ue=new ot(0,0,ve,Re),st=!1,ze=new qi,pt=new wa,yt=!1,Nt=!1,nt=new Ze,An=new F,ft=new ot,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function Zt(){return ee===null?fe:1}let N=n;function Jt(A,U){return t.getContext(A,U)}let ut,mt,he,Et,Pe,Ge,I,w,G,te,$,se,le,q,j,oe,L,K,X,ae,ie,re,Ee;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let U="webgl2";if(N=Jt(U,A),N===null)throw Jt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne("WebGLRenderer: "+A.message),A}function He(){ut=new C_(N),ut.init(),ie=new hv(N,ut),mt=new x_(N,ut,e,ie),he=new lv(N,ut),mt.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),O=N.createFramebuffer(),P=N.createFramebuffer(),B=N.createFramebuffer(),Et=new D_(N),Pe=new jx,Ge=new uv(N,ut,he,Pe,mt,ie,Et),I=new R_(R),w=new Um(N),re=new g_(N,w),G=new I_(N,w,Et,re),te=new U_(N,G,w,re,Et),K=new L_(N,mt,Ge),j=new v_(Pe),$=new Yx(R,I,ut,mt,re,j),se=new mv(R,Pe),le=new Jx,q=new iv(ut),L=new m_(R,I,he,te,g,c),oe=new cv(R,te,mt),Ee=new gv(N,Et,mt,he),X=new __(N,ut,Et),ae=new P_(N,ut,Et),Et.programs=$.programs,R.capabilities=mt,R.extensions=ut,R.properties=Pe,R.renderLists=le,R.shadowMap=oe,R.state=he,R.info=Et}y!==gn&&(C=new F_(y,t.width,t.height,a,s,r));let ne=new bu(R,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(ve,Re,!1))},this.getSize=function(A){return A.set(ve,Re)},this.setSize=function(A,U,H=!0){if(ne.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=A,Re=U,t.width=Math.floor(A*fe),t.height=Math.floor(U*fe),H===!0&&(t.style.width=A+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(ve*fe,Re*fe).floor()},this.setDrawingBufferSize=function(A,U,H){ve=A,Re=U,fe=H,t.width=Math.floor(A*H),t.height=Math.floor(U*H),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===gn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Ie)},this.setViewport=function(A,U,H,z){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,U,H,z),he.viewport(J.copy(Ie).multiplyScalar(Zt()).round())},this.getScissor=function(A){return A.copy(Ue)},this.setScissor=function(A,U,H,z){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,U,H,z),he.scissor(xe.copy(Ue).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){he.setScissorTest(st=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,H=!0){let z=0;if(A){let k=!1;if(ee!==null){let ue=ee.texture.format;k=p.has(ue)}if(k){let ue=ee.texture.type,ye=m.has(ue),ce=L.getClearColor(),ge=L.getClearAlpha(),we=ce.r,ke=ce.g,Je=ce.b;ye?(v[0]=we,v[1]=ke,v[2]=Je,v[3]=ge,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=we,S[1]=ke,S[2]=Je,S[3]=ge,N.clearBufferiv(N.COLOR,0,S))}else z|=N.COLOR_BUFFER_BIT}U&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),L.dispose(),le.dispose(),q.dispose(),Ge.dispose(),Pe.dispose(),I.dispose(),te.dispose(),G.dispose(),re.dispose(),Ee.dispose(),$.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",fh),ne.removeEventListener("sessionend",ph),ss.stop()};function Ce(A){A.preventDefault(),Vr("WebGLRenderer: Context Lost."),E=!0}function Ve(){Vr("WebGLRenderer: Context Restored."),E=!1;let A=Et.autoReset,U=oe.enabled,H=oe.autoUpdate,z=oe.needsUpdate,k=oe.type;He(),Et.autoReset=A,oe.enabled=U,oe.autoUpdate=H,oe.needsUpdate=z,oe.type=k}function pe(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){let U=A.target;U.removeEventListener("dispose",rt),Ft(U)}function Ft(A){Oi(A),Pe.remove(A)}function Oi(A){let U=Pe.get(A).programs;U!==void 0&&(U.forEach(function(H){$.releaseProgram(H)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,H,z,k,ue){U===null&&(U=dn);let ye=k.isMesh&&k.matrixWorld.determinantAffine()<0,ce=Ap(A,U,H,z,k);he.setMaterial(z,ye);let ge=H.index,we=1;if(z.wireframe===!0){if(ge=G.getWireframeAttribute(H),ge===void 0)return;we=2}let ke=H.drawRange,Je=H.attributes.position,Me=ke.start*we,Qe=(ke.start+ke.count)*we;ue!==null&&(Me=Math.max(Me,ue.start*we),Qe=Math.min(Qe,(ue.start+ue.count)*we)),ge!==null?(Me=Math.max(Me,0),Qe=Math.min(Qe,ge.count)):Je!=null&&(Me=Math.max(Me,0),Qe=Math.min(Qe,Je.count));let Tt=Qe-Me;if(Tt<0||Tt===1/0)return;re.setup(k,z,ce,H,ge);let dt,ht=X;if(ge!==null&&(dt=w.get(ge),ht=ae,ht.setIndex(dt)),k.isMesh)z.wireframe===!0?(he.setLineWidth(z.wireframeLinewidth*Zt()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(k.isLine){let Vt=z.linewidth;Vt===void 0&&(Vt=1),he.setLineWidth(Vt*Zt()),k.isLineSegments?ht.setMode(N.LINES):k.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else k.isPoints?ht.setMode(N.POINTS):k.isSprite&&ht.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Vt=k._multiDrawStarts,Se=k._multiDrawCounts,Qt=k._multiDrawCount,et=ge?w.get(ge).bytesPerElement:1,rs=Pe.get(z).currentProgram.getUniforms();for(let Ht=0;Ht<Qt;Ht++)rs.setValue(N,"_gl_DrawID",Ht),ht.render(Vt[Ht]/et,Se[Ht])}else if(k.isInstancedMesh)ht.renderInstances(Me,Tt,k.count);else if(H.isInstancedBufferGeometry){let Vt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Se=Math.min(H.instanceCount,Vt);ht.renderInstances(Me,Tt,Se)}else ht.render(Me,Tt)};function dh(A,U,H,z){D!==null&&A.isNodeMaterial&&D.setObject(z,A),yt===!0&&j.setState(A,H,!1),A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Cr(A,U,z),A.side=ei,A.needsUpdate=!0,Cr(A,U,z),A.side=At):Cr(A,U,z)}this.compile=function(A,U,H=null){H===null&&(H=A),D!==null&&D.renderStart(A,U,H),M=q.get(H),M.init(U),b.push(M),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),A!==H&&A.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Nt=this.localClippingEnabled,yt=j.init(this.clippingPlanes,Nt),yt===!0&&j.setGlobalState(this.clippingPlanes,U),D!==null&&oe.render(M.state.shadowsArray,H,U);let z=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ue=k.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){let ce=ue[ye];dh(ce,H,U,k),z.add(ce)}else dh(ue,H,U,k),z.add(ue)}),M=b.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(A,U,H=null){let z=this.compile(A,U,H);return new Promise(k=>{function ue(){if(z.forEach(function(ye){let ge=Pe.get(ye).currentProgram;(ge===void 0||ge.isReady())&&z.delete(ye)}),z.size===0){k(A);return}setTimeout(ue,10)}ut.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Yc=null;function Tp(A){Yc&&Yc(A)}function fh(){ss.stop()}function ph(){ss.start()}let ss=new Sf;ss.setAnimationLoop(Tp),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(A){Yc=A,ne.setAnimationLoop(A),A===null?ss.stop():ss.start()},ne.addEventListener("sessionstart",fh),ne.addEventListener("sessionend",ph),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;D!==null&&D.renderStart(A,U);let H=ne.enabled===!0&&ne.isPresenting===!0,z=C!==null&&(ee===null||H)&&C.begin(R,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,ee),M=q.get(A,b.length),M.init(U),M.state.textureUnits=Ge.getTextureUnits(),b.push(M),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):ze.setFromProjectionMatrix(nt,Cn,U.reversedDepth),Nt=this.localClippingEnabled,yt=j.init(this.clippingPlanes,Nt),T=le.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let ye=R.xr.getDepthSensingMesh();ye!==null&&jc(ye,U,-1/0,R.sortObjects)}jc(A,U,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Le,gt),_n=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,_n&&L.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),yt===!0&&j.beginShadows();let k=M.state.shadowsArray;if(oe.render(k,A,U),yt===!0&&j.endShadows(),(z&&C.hasRenderPass())===!1){let ye=T.opaque,ce=T.transmissive;if(M.setupLights(),U.isArrayCamera){let ge=U.cameras;if(ce.length>0)for(let we=0,ke=ge.length;we<ke;we++){let Je=ge[we];gh(ye,ce,A,Je)}_n&&L.render(A);for(let we=0,ke=ge.length;we<ke;we++){let Je=ge[we];mh(T,A,Je,Je.viewport)}}else ce.length>0&&gh(ye,ce,A,U),_n&&L.render(A),mh(T,A,U)}ee!==null&&Z===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),z&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),re.resetDefaultState(),W=-1,Q=null,b.pop(),b.length>0?(M=b[b.length-1],Ge.setTextureUnits(M.state.textureUnits),yt===!0&&j.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function jc(A,U,H,z){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let ye=U.isArrayCamera?pt:ze;if(!A.frustumCulled||A.intersectsFrustum(ye)){z&&ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);let ce=te.update(A),ge=A.material;ge.visible&&T.push(A,ce,ge,H,ft.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let ye=U.isArrayCamera?pt:ze;if(!A.frustumCulled||A.intersectsFrustum(ye)){let ce=te.update(A),ge=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ft.copy(A.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),ft.copy(ce.boundingSphere.center)),ft.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(ge)){let we=ce.groups;for(let ke=0,Je=we.length;ke<Je;ke++){let Me=we[ke],Qe=ge[Me.materialIndex];Qe&&Qe.visible&&T.push(A,ce,Qe,H,ft.z,Me,U)}}else ge.visible&&T.push(A,ce,ge,H,ft.z,null,U)}}}let ue=A.children;for(let ye=0,ce=ue.length;ye<ce;ye++)jc(ue[ye],U,H,z)}function mh(A,U,H,z){let{opaque:k,transmissive:ue,transparent:ye}=A;M.setupLightsView(H),yt===!0&&j.setGlobalState(R.clippingPlanes,H),z&&he.viewport(J.copy(z)),k.length>0&&Bo(k,U,H),ue.length>0&&Bo(ue,U,H),ye.length>0&&Bo(ye,U,H),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function gh(A,U,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Me=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new yn(1,1,{generateMipmaps:!0,type:Me?Wn:gn,minFilter:Pn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ue=M.state.transmissionRenderTarget[z.id],ye=z.viewport||J;ue.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),ge=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor(Y),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),_n&&L.render(H);let ke=R.toneMapping;R.toneMapping=ti;let Je=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),yt===!0&&j.setGlobalState(R.clippingPlanes,z),Bo(A,H,z),Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Qe=0,Tt=U.length;Qe<Tt;Qe++){let dt=U[Qe],{object:ht,geometry:Vt,material:Se,group:Qt}=dt;if(Se.side===At&&ht.layers.test(z.layers)){let et=Se.side;Se.side=rn,Se.needsUpdate=!0,_h(ht,H,z,Vt,Se,Qt),Se.side=et,Se.needsUpdate=!0,Me=!0}}Me===!0&&(Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue))}R.setRenderTarget(ce,ge,we),R.setClearColor(Y,de),Je!==void 0&&(z.viewport=Je),R.toneMapping=ke}function Bo(A,U,H){let z=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ue=A.length;k<ue;k++){let ye=A[k],{object:ce,geometry:ge,group:we}=ye,ke=ye.material;ke.allowOverride===!0&&z!==null&&(ke=z),ce.layers.test(H.layers)&&_h(ce,U,H,ge,ke,we)}}function _h(A,U,H,z,k,ue){D!==null&&k.isNodeMaterial&&D.setObject(A,k),A.onBeforeRender(R,U,H,z,k,ue),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(R,U,H,z,A,ue),k.transparent===!0&&k.side===At&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,R.renderBufferDirect(H,U,z,k,A,ue),k.side=ei,k.needsUpdate=!0,R.renderBufferDirect(H,U,z,k,A,ue),k.side=At):R.renderBufferDirect(H,U,z,k,A,ue),A.onAfterRender(R,U,H,z,k,ue)}function xh(A){let U=0;for(let H of A)H.texture!==null&&U++;return U}function Cr(A,U,H){U.isScene!==!0&&(U=dn);let z=Pe.get(A),k=M.state.lights,ue=M.state.shadowsArray,ye=k.state.version,ce=$.getParameters(A,k.state,ue,U,H,M.state.lightProbeGridArray),ge=$.getProgramCacheKey(ce),we=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=I.get(A.envMap||z.environment,ke),z.envMapRotation=z.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,we===void 0&&(A.addEventListener("dispose",rt),we=new Map,z.programs=we,z.programVariants=new Map);let Je=we.get(ge);if(Je!==void 0){if(z.currentProgram===Je&&z.lightsStateVersion===ye)return yh(A,ce),Je}else ce.uniforms=$.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,H,ce),A.onBeforeCompile(ce,R),Je=$.acquireProgram(ce,ge),we.set(ge,Je),z.uniforms=ce.uniforms;let Me=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Me.clippingPlanes=j.uniform),yh(A,ce),z.needsLights=Rp(A),z.lightsStateVersion=ye,z.needsLights&&(Me.ambientLightColor.value=k.state.ambient,Me.lightProbe.value=k.state.probe,Me.sunLights.value=k.state.sun,Me.sunLightShadows.value=k.state.sunShadow,Me.directionalLights.value=k.state.directional,Me.directionalLightShadows.value=k.state.directionalShadow,Me.spotLights.value=k.state.spot,Me.spotLightShadows.value=k.state.spotShadow,Me.rectAreaLights.value=k.state.rectArea,Me.ltc_1.value=k.state.rectAreaLTC1,Me.ltc_2.value=k.state.rectAreaLTC2,Me.pointLights.value=k.state.point,Me.pointLightShadows.value=k.state.pointShadow,Me.hemisphereLights.value=k.state.hemi,Me.sunShadowMatrix.value=k.state.sunShadowMatrix,Me.sunShadowCascade.value=k.state.sunShadowCascade,Me.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Me.spotLightMatrix.value=k.state.spotLightMatrix,Me.spotLightMap.value=k.state.spotLightMap,Me.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=xh(M.state.lightProbeGridArray),z.currentProgram=Je,z.uniformsList=null,Je}function wp(A,U,H,z,k){let ue=Pe.get(A),ye=ue.currentProgram.id+","+z+","+k,ce=ue.programVariants.get(ye);return ce===void 0?(ce=Cr(A,U,H),ue.programVariants.set(ye,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=z,ue.toneMapping=k),ce}function vh(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Sr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function yh(A,U){let H=Pe.get(A);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Ap(A,U,H,z,k){U.isScene!==!0&&(U=dn),Ge.resetTextureUnits();let ue=U.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ce=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xe.workingColorSpace,ge=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,we=I.get(z.envMap||ye,ge),ke=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Je=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Me=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,Tt=!!H.morphAttributes.color,dt=ti;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(dt=R.toneMapping);let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Vt=ht!==void 0?ht.length:0,Se=Pe.get(z),Qt=M.state.lights;if(yt===!0&&(Nt===!0||A!==Q)){let _t=A===Q&&z.id===W;j.setState(z,A,_t)}let et=!1,rs=!1;z.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Qt.state.version||k.isBatchedMesh&&Se.batching===!1||!k.isBatchedMesh&&Se.batching===!0||k.isBatchedMesh&&Se.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Se.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Se.instancing===!1||!k.isInstancedMesh&&Se.instancing===!0||k.isSkinnedMesh&&Se.skinning===!1||!k.isSkinnedMesh&&Se.skinning===!0||k.isInstancedMesh&&Se.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Se.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Se.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Se.instancingMorph===!1&&k.morphTexture!==null||Se.envMap!==we||z.fog===!0&&Se.fog!==ue||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==j.numPlanes||Se.numIntersection!==j.numIntersection)||Se.vertexAlphas!==ke||Se.vertexTangents!==Je||Se.morphTargets!==Me||Se.morphNormals!==Qe||Se.morphColors!==Tt||Se.morphTargetsCount!==Vt||Se.numLightProbeGrids!==xh(M.state.lightProbeGridArray)?et=!0:(Se.outputColorSpace!==ce||Se.toneMapping!==dt)&&(rs=!0):(et=!0,Se.__version=z.version);let Ht=Se.currentProgram;(et===!0||rs===!0)&&(Ht=rs===!0?wp(z,U,k,ce,dt):Cr(z,U,k),D&&z.isNodeMaterial&&D.onUpdateProgram(z,Ht,Se));let zo=!1,Bi=!1,os=!1,$e=Ht.getUniforms(),kt=Se.uniforms;if(he.useProgram(Ht.program)&&(zo=!0,Bi=!0,os=!0),z.id!==W&&(W=z.id,Bi=!0),zo||Q!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),$e.setValue(N,"projectionMatrix",A.projectionMatrix),$e.setValue(N,"viewMatrix",A.matrixWorldInverse);let Ot=$e.map.cameraPosition;Ot!==void 0&&Ot.setValue(N,An.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&$e.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&$e.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,Bi=!0,os=!0)}if(Se.needsLights&&(Qt.state.sunShadowMap.length>0&&$e.setValue(N,"sunShadowMap",Qt.state.sunShadowMap,Ge),Qt.state.directionalShadowMap.length>0&&$e.setValue(N,"directionalShadowMap",Qt.state.directionalShadowMap,Ge),Qt.state.spotShadowMap.length>0&&$e.setValue(N,"spotShadowMap",Qt.state.spotShadowMap,Ge),Qt.state.pointShadowMap.length>0&&$e.setValue(N,"pointShadowMap",Qt.state.pointShadowMap,Ge)),k.isSkinnedMesh){$e.setOptional(N,k,"bindMatrix"),$e.setOptional(N,k,"bindMatrixInverse");let _t=k.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),$e.setValue(N,"boneTexture",_t.boneTexture,Ge))}k.isBatchedMesh&&($e.setOptional(N,k,"batchingTexture"),$e.setValue(N,"batchingTexture",k._matricesTexture,Ge),$e.setOptional(N,k,"batchingIdTexture"),$e.setValue(N,"batchingIdTexture",k._indirectTexture,Ge),$e.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&$e.setValue(N,"batchingColorTexture",k._colorsTexture,Ge));let Fn=H.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&K.update(k,H,Ht),(Bi||Se.receiveShadow!==k.receiveShadow)&&(Se.receiveShadow=k.receiveShadow,$e.setValue(N,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(kt.envMapIntensity.value=U.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=xv()),Bi){if($e.setValue(N,"toneMappingExposure",R.toneMappingExposure),Se.needsLights&&Ep(kt,os),ue&&z.fog===!0&&se.refreshFogUniforms(kt,ue),se.refreshMaterialUniforms(kt,z,fe,Re,M.state.transmissionRenderTarget[A.id]),Se.needsLights&&Se.numLightProbeGrids>0){let _t=x,Ot=0;for(let ui of M.state.lightProbeGridArray)ui.texture!==null&&(_t.textures[Ot]=ui.texture,_t.min[Ot]=ui.boundingBox.min,_t.max[Ot]=ui.boundingBox.max,_t.resolution[Ot]=ui.resolution,Ot++);for(let ui in _t)_t[ui].length=Ot;kt.probesSH.value=_t.textures,kt.probesMin.value=_t.min,kt.probesMax.value=_t.max,kt.probesResolution.value=_t.resolution}Sr.upload(N,vh(Se),kt,Ge)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Sr.upload(N,vh(Se),kt,Ge),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&$e.setValue(N,"center",k.center),$e.setValue(N,"modelViewMatrix",k.modelViewMatrix),$e.setValue(N,"normalMatrix",k.normalMatrix),$e.setValue(N,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let _t=z.uniformsGroups;for(let Ot=0,ui=_t.length;Ot<ui;Ot++){let Mh=_t[Ot];Ee.update(Mh,Ht),Ee.bind(Mh,Ht)}}return Ht}function Ep(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Rp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,U,H){let z=Pe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Pe.get(A.texture).__webglTexture=U,Pe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let H=Pe.get(A);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,H=0){ee=A,V=U,Z=H;let z=null,k=!1,ue=!1;if(A){let ce=Pe.get(A);if(ce.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(N.FRAMEBUFFER,ce.__webglFramebuffer),J.copy(A.viewport),xe.copy(A.scissor),De=A.scissorTest,he.viewport(J),he.scissor(xe),he.setScissorTest(De),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(ce.__hasExternalTextures)Ge.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(ce.__boundDepthTexture!==ke){if(ke!==null&&Pe.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}let ge=A.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ue=!0);let we=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(we[U])?z=we[U][H]:z=we[U],k=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?z=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(we)?z=we[H]:z=we,J.copy(A.viewport),xe.copy(A.scissor),De=A.scissorTest}else J.copy(Ie).multiplyScalar(fe).floor(),xe.copy(Ue).multiplyScalar(fe).floor(),De=st;if(H!==0&&(z=O),he.bindFramebuffer(N.FRAMEBUFFER,z)&&he.drawBuffers(A,z),he.viewport(J),he.scissor(xe),he.setScissorTest(De),k){let ce=Pe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,ce.__webglTexture,H)}else if(ue){let ce=U;for(let ge=0;ge<A.textures.length;ge++){let we=Pe.get(A.textures[ge]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ge,we.__webglTexture,H,ce)}}else if(A!==null&&H!==0){let ce=Pe.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,H)}W=-1};function bh(A){let U=Pe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=mt.textureFormatReadable(A.format),U.__typeReadable=mt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,H,z,k,ue,ye,ce=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(ge=ge[ye],Array.isArray(ge)&&(ge=ge[0])),ge){he.bindFramebuffer(N.FRAMEBUFFER,ge);try{let we=A.textures[ce],ke=we.format,Je=we.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);let Me=bh(we);if(Me.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-z&&H>=0&&H<=A.height-k&&N.readPixels(U,H,z,k,ie.convert(ke),ie.convert(Je),ue)}finally{let we=ee!==null?Pe.get(ee).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(A,U,H,z,k,ue,ye,ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(ge=ge[ye],Array.isArray(ge)&&(ge=ge[0])),ge)if(U>=0&&U<=A.width-z&&H>=0&&H<=A.height-k){he.bindFramebuffer(N.FRAMEBUFFER,ge);let we=A.textures[ce],ke=we.format,Je=we.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);let Me=bh(we);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(U,H,z,k,ie.convert(ke),ie.convert(Je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Tt=ee!==null?Pe.get(ee).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Tt);let dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await jd(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Qe),N.deleteSync(dt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,H=0){let z=Math.pow(2,-H),k=Math.floor(A.image.width*z),ue=Math.floor(A.image.height*z),ye=U!==null?U.x:0,ce=U!==null?U.y:0;Ge.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,ye,ce,k,ue),he.unbindTexture()},this.copyTextureToTexture=function(A,U,H=null,z=null,k=0,ue=0){let ye,ce,ge,we,ke,Je,Me,Qe,Tt,dt=A.isCompressedTexture?A.mipmaps[ue]:A.image;if(H!==null)ye=H.max.x-H.min.x,ce=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,ke=H.min.y,Je=H.isBox3?H.min.z:0;else{let $e=Math.pow(2,-k);ye=Math.floor(dt.width*$e),ce=Math.floor(dt.height*$e),A.isDataArrayTexture?ge=dt.depth:A.isData3DTexture?ge=Math.floor(dt.depth*$e):ge=1,we=0,ke=0,Je=0}z!==null?(Me=z.x,Qe=z.y,Tt=z.z):(Me=0,Qe=0,Tt=0);let ht=ie.convert(U.format),Vt=ie.convert(U.type),Se;U.isData3DTexture?(Ge.setTexture3D(U,0),Se=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Se=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Se=N.TEXTURE_2D),he.activeTexture(N.TEXTURE0),he.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),he.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),he.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let Qt=he.getParameter(N.UNPACK_ROW_LENGTH),et=he.getParameter(N.UNPACK_IMAGE_HEIGHT),rs=he.getParameter(N.UNPACK_SKIP_PIXELS),Ht=he.getParameter(N.UNPACK_SKIP_ROWS),zo=he.getParameter(N.UNPACK_SKIP_IMAGES);he.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),he.pixelStorei(N.UNPACK_SKIP_PIXELS,we),he.pixelStorei(N.UNPACK_SKIP_ROWS,ke),he.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let Bi=A.isDataArrayTexture||A.isData3DTexture,os=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let $e=Pe.get(A),kt=Pe.get(U),Fn=Pe.get($e.__renderTarget),_t=Pe.get(kt.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,Fn.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ot=0;Ot<ge;Ot++)Bi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,k,Je+Ot),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,ue,Tt+Ot)),N.blitFramebuffer(we,ke,we+ye,ke+ce,Me,Qe,Me+ye,Qe+ce,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||Pe.has(A)){let $e=Pe.get(A),kt=Pe.get(U);he.bindFramebuffer(N.READ_FRAMEBUFFER,P),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Fn=0;Fn<ge;Fn++)Bi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.__webglTexture,k,Je+Fn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$e.__webglTexture,k),os?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,ue,Tt+Fn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,ue),k!==0?N.blitFramebuffer(we,ke,we+ye,ke+ce,Me,Qe,Me+ye,Qe+ce,N.COLOR_BUFFER_BIT,N.NEAREST):os?N.copyTexSubImage3D(Se,ue,Me,Qe,Tt+Fn,we,ke,ye,ce):N.copyTexSubImage2D(Se,ue,Me,Qe,we,ke,ye,ce);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else os?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Se,ue,Me,Qe,Tt,ye,ce,ge,ht,Vt,dt.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,ue,Me,Qe,Tt,ye,ce,ge,ht,dt.data):N.texSubImage3D(Se,ue,Me,Qe,Tt,ye,ce,ge,ht,Vt,dt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Me,Qe,ye,ce,ht,Vt,dt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Me,Qe,dt.width,dt.height,ht,dt.data):N.texSubImage2D(N.TEXTURE_2D,ue,Me,Qe,ye,ce,ht,Vt,dt);he.pixelStorei(N.UNPACK_ROW_LENGTH,Qt),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),he.pixelStorei(N.UNPACK_SKIP_PIXELS,rs),he.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),he.pixelStorei(N.UNPACK_SKIP_IMAGES,zo),ue===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Se),he.unbindTexture()},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){V=0,Z=0,ee=null,he.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function Oc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ct;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Uf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let y=0;y<o[u].length;++y)f.push(o[u][y][d]);let g=Uf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Uf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let y=u.getComponent(d,g);a.setComponent(d+h,g,y)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Mu(i,e){if(e===Jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Mr||e===So){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Mr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Nf(i){let e=new Map,t=new Map,n=i.clone();return Ff(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ff(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ff(i.children[n],e.children[n],t)}var Bc=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new zc(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new zc(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ri.extractUrlBase(e);o=Ri.resolveURL(l,this.path)}else o=Ri.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new pr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kf){try{o[qe.KHR_BINARY_GLTF]=new Hu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new Eu;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new Wu(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new Xu;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new qu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function vv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function xt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Au=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],en);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ts(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ho(u),l.distance=h;break;case"spot":l=new uo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Eu=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,tt))}return Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(r,r)}return Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],en)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,tt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],en),Promise.all(s)}},Fu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],en),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,tt)),Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ku=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Zu=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},zc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Vu=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let y=new Ze,p=new F,m=new zt,v=new F(1,1,1),S=new vi(g.geometry,g.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,T),c.SCALE&&v.fromBufferAttribute(c.SCALE,T),S.setMatrixAt(T,y.compose(p,m,v));let x=null;for(let T in c)if(T==="_COLOR_0"){let M=c[T];S.instanceColor=new Vn(M.array,M.itemSize,M.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(x===null){let _=S.geometry;x=new ct,x.name=_.name;for(let b in _.attributes)x.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)x.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&x.setIndex(_.index),x.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)x.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(x.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(x.boundingSphere=_.boundingSphere.clone()),x.drawRange.start=_.drawRange.start,x.drawRange.count=_.drawRange.count,x.userData=Object.assign({},_.userData),S.geometry=x}let M=c[T];x.setAttribute(T,new Vn(M.array,M.itemSize,M.normalized))}at.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},kf="glTF",Co=12,Of={JSON:1313821514,BIN:5130562},Hu=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Co,r=new DataView(e,Co),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Of.JSON){let l=new Uint8Array(e,Co+o,a);this.content=n.decode(l)}else if(c===Of.BIN){let l=Co+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=ju[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ju[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=wr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],p=c[g];p!==void 0&&(y.normalized=p)}h(f)},a,l,en,d)})})}},Xu=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qu=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},Gc=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,y=g-l,p=-2*f+3*d,m=f-d,v=1-p,S=m-d+h;for(let x=0;x!==a;x++){let T=o[y+x+a],M=o[y+x+c]*u,_=o[g+x+a],b=o[g+x]*u;r[x]=v*T+S*M+p*_+m*b}return r}},yv=new zt,Yu=class extends Gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yv.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bf={9728:bt,9729:It,9984:Ha,9985:yr,9986:Rs,9987:Pn},zf={33071:Rn,33648:nr,10497:jn},Su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bv={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},Tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Sv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Tv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wv(i){let e,t=i.extensions&&i.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wu(t.attributes):e=i.indices+":"+wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wu(i.targets[n]);return e}function wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ku(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Av(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ev=new Ze,Ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ps(r,a,s),ri(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ri.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Su[s.type],a=wr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Su[s.type],l=wr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(f&&f!==h){let m=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=t.cache.get(v);S||(y=new l(a,m*f,s.count*f/u),S=new cr(y,f/u),t.cache.add(v,S)),p=new lr(S,c,d%f/u,g)}else a===null?y=new l(s.count*c):y=new l(a,d,s.count*c),p=new vt(y,c,g);if(s.sparse!==void 0){let m=Su.SCALAR,v=wr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new v(o[1],S,s.sparse.count*m),M=new l(o[2],x,s.sparse.count*c);a!==null&&(p=new vt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,b=T.length;_<b;_++){let C=T[_];if(p.setX(C,M[_*c]),c>=2&&p.setY(C,M[_*c+1]),c>=3&&p.setZ(C,M[_*c+2]),c>=4&&p.setW(C,M[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Bf[d.magFilter]||It,u.minFilter=Bf[d.minFilter]||Pn,u.wrapS=zf[d.wrapS]||jn,u.wrapT=zf[d.wrapT]||jn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==It,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let y=f;t.isImageBitmapLoader===!0&&(y=function(p){let m=new Pt(p);m.needsUpdate=!0,f(m)}),t.load(Ri.resolveURL(d,r.path),y,void 0,g)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),ri(d,o),d.userData.mimeType=o.mimeType||Av(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new dr,tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Yi,tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Si}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){let h=s[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],en),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=At);let u=r.alphaMode||Tu.OPAQUE;if(u===Tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Mt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mt){let h=r.emissiveFactor;a.emissive=new _e().setRGB(h[0],h[1],h[2],en)}return r.emissiveTexture!==void 0&&o!==Mt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,tt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ri(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ps(s,h,r),h})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Gf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=wv(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Gf(new ct,l,t),l.mode===Ln.TRIANGLE_STRIP?d=d.then(f=>Mu(f,So)):l.mode===Ln.TRIANGLE_FAN&&(d=d.then(f=>Mu(f,Mr))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Mv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],p=o[f],m,v=l[f];if(p.mode===Ln.TRIANGLES||p.mode===Ln.TRIANGLE_STRIP||p.mode===Ln.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&x?new Kr(y,v):new Ke(y,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Ln.LINES)m=new yi(y,v);else if(p.mode===Ln.LINE_STRIP)m=new xs(y,v);else if(p.mode===Ln.LINE_LOOP)m=new Qr(y,v);else if(p.mode===Ln.POINTS)m=new $r(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Tv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ri(m,r),p.extensions&&Ps(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ps(s,h[0],r),h[0];let d=new Ct;r.extensions&&Ps(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rt(on.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ss(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new Ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],p=h[4],m=[];for(let S=0,x=d.length;S<x;S++){let T=d[S],M=f[S],_=g[S],b=y[S],C=p[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,M,_,b,C);if(R)for(let E=0;E<R.length;E++)m.push(R[E])}let v=new bs(r,void 0,m);return ri(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ev)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new F().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ur:l.length>1?u=new Ct:l.length===1?u=l[0]:u=new at,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ri(u,r),r.extensions&&Ps(n,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ct;n.name&&(r.name=s.createUniqueName(n.name)),ri(r,n),n.extensions&&Ps(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Nf(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof tn||d instanceof Pt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ji[r.path]===Ji.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Ji[r.path]){case Ji.weights:u=wi;break;case Ji.rotation:u=Ai;break;case Ji.translation:case Ji.scale:u=ji;break;default:n.itemSize===1?u=wi:u=ji;break}let h=s.interpolation!==void 0?bv[s.interpolation]:ms,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new u(c[f]+"."+Ji[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ku(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ai?Yu:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Rv(i,e,t){let n=e.attributes,s=new bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=Ku(wr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=Ku(wr[d.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Gf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=ju[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Xe.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),ri(i,e),Rv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Sv(i,e.targets,t):i})}var kc=[{archivo:"modelos/local01.glb",arquero:!0,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Atajada",segundos:1.9,avanceZ_m:0,origenZ_m:0},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.88,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.06,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Despeje en carrera",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local02.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8475,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0396,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local03.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9409,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0982,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local04.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7984,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0089,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local05.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9718,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1176,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local06.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7895,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0033,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local07.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9576,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1086,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local08.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8252,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0256,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local09.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9051,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0758,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local10.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8878,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0649,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/local11.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8403,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0351,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival01.glb",arquero:!0,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Atajada",segundos:1.9,avanceZ_m:0,origenZ_m:0},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9466,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1017,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Despeje en carrera",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival02.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.795,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0067,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival03.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9726,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1181,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival04.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7916,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0045,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival05.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.953,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.1058,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival06.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8316,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0297,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival07.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8975,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.071,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival08.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8955,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0697,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival09.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.8334,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0308,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival10.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.9518,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.105,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]},{archivo:"modelos/rival11.glb",arquero:!1,animaciones:[{nombre:"Reposo",segundos:2.4,avanceZ_m:0,origenZ_m:0},{nombre:"Caminar",segundos:1.08,avanceZ_m:0,origenZ_m:0},{nombre:"Correr",segundos:.52,avanceZ_m:0,origenZ_m:0},{nombre:"Pase",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro",segundos:3.61,avanceZ_m:1.71,origenZ_m:0,contacto_s:1.16,balonInicialDeGolpe_m:[-.105,.11,1.21]},{nombre:"Tiro libre",segundos:4.15,avanceZ_m:3.8313,origenZ_m:0,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,3.365]},{nombre:"Control orientado",segundos:.82,avanceZ_m:0,origenZ_m:0},{nombre:"Toque derecho",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[-.13,.11,.32]},{nombre:"Toque izquierdo",segundos:.54,avanceZ_m:0,origenZ_m:0,contacto_s:.26,balonInicialDeGolpe_m:[.13,.11,.32]},{nombre:"Conducci\xF3n corta",segundos:4.7922,avanceZ_m:12.4,origenZ_m:0},{nombre:"Desmarque diagonal",segundos:.56,avanceZ_m:0,origenZ_m:0},{nombre:"Remate de primera",segundos:2.8,avanceZ_m:0,origenZ_m:0,contacto_s:.35,balonInicialDeGolpe_m:[-.12,.11,.37]},{nombre:"Paso defensivo",segundos:.96,avanceZ_m:0,origenZ_m:0},{nombre:"Dominadas alternadas",segundos:1.16,avanceZ_m:0,origenZ_m:0},{nombre:"Toques de muslo",segundos:1.28,avanceZ_m:0,origenZ_m:0},{nombre:"Vuelta al mundo",segundos:1.36,avanceZ_m:0,origenZ_m:0},{nombre:"Levantada con empeine",segundos:1.45,avanceZ_m:0,origenZ_m:0,contacto_s:.566,balonInicialDeGolpe_m:[-.136,.315,.34]},{nombre:"Volea lateral",segundos:3.06,avanceZ_m:0,origenZ_m:0,contacto_s:.61,balonInicialDeGolpe_m:[-.42,.51,.56]},{nombre:"Toque de tal\xF3n",segundos:1.28,avanceZ_m:0,origenZ_m:0,contacto_s:.64,balonInicialDeGolpe_m:[-.174,.437,-.505]},{nombre:"Carrera con bal\xF3n",segundos:3.0049,avanceZ_m:13.92,origenZ_m:0},{nombre:"Festejo \xB7 Baile",segundos:3.6,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Manos a las orejas",segundos:2.85,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 Brazos al cielo",segundos:3.15,avanceZ_m:0,origenZ_m:0},{nombre:"Festejo \xB7 A dormir",segundos:3.2,avanceZ_m:0,origenZ_m:0},{nombre:"Penal",segundos:4.15,avanceZ_m:3.8313,origenZ_m:4.635,contacto_s:1.7,balonInicialDeGolpe_m:[.012,.11,8]},{nombre:"Postura A",segundos:2.4,avanceZ_m:0,origenZ_m:0}]}];var Iv=new Bc,Pv="public/jugadores/",Dv=["Festejo \xB7 Baile","Festejo \xB7 Manos a las orejas","Festejo \xB7 Brazos al cielo","Festejo \xB7 A dormir"];async function Zf(i){let e=await fetch(Pv+i);if(!e.ok)throw new Error(i);return e}async function Vf(i,e=!1){let t=i.archivo.split("/").pop(),[n,s]=await Promise.all([Zf(t+".gz"),e?null:Zf(t.replace(".glb",".lod"))]),r=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=await Iv.parseAsync(r,""),a=s?new Uint32Array(await s.arrayBuffer()):null,c=[],l=0;for(let v=0;a&&v<o.parser.json.meshes.length;v++){let S=a[l++];c.push(new vt(a.subarray(l,l+S),1)),l+=S}let u=o.scene;u.name=t,u.getObjectByName("Balon").removeFromParent();let h=[];u.traverse(v=>{if(!v.isMesh||(v.geometry.computeVertexNormals(),v.isSkinnedMesh&&(v.frustumCulled=!1),e))return;let S=c[o.parser.associations.get(v).meshes];h.push({geo:v.geometry,high:v.geometry.index,low:S})});let d=new po(u),f=new Map;for(let v of o.animations){v.tracks=v.tracks.filter(x=>!x.name.startsWith("Balon."));let S=v.tracks.find(x=>x.name==="Pelvis.position");if(S&&!e)for(let x=2;x<S.values.length;x+=3)S.values[x]=0;f.set(v.name,d.clipAction(v))}if(e)return{root:u,actions:f,mixer:d};let g,y;function p(v,S,x){y!==v&&(d.stopAllAction(),g=null,y=v,u.rotation.y=Math.atan2(v.dx,v.dz));let T="Reposo",M=1,_=0,b=!1,C=S.goal;if(C&&C.hero===v&&S.wait<=1.65){let D=(1.65-S.wait)*2;T=D<.78?"Correr":Dv[C.style],D>=.78&&(b=!0,M=f.get(T).getClip().duration/2.52)}else C?C.side===v.team&&(T="Festejo \xB7 Brazos al cielo"):v.motionTime>0?(T=v.motion,b=!0,_=i.animaciones.find(D=>D.nombre===T)?.contacto_s||0):!S.setPiece&&v.speed>.1&&(S.owner===v?(T=v.speed>7?"Carrera con bal\xF3n":"Conducci\xF3n corta",M=Math.min(1.65,v.speed/(v.speed>7?4.55:2.54))):(T=v.speed<3?"Caminar":"Correr",M=on.clamp(v.speed/(v.speed<3?1.6:6.5),.7,1.45)));let R=f.get(T)??f.get("Reposo");R!==g&&(R.reset().setLoop(b?Mo:Rc,b?1:1/0),R.clampWhenFinished=b,R.time=_,g&&(!b&&/^(Caminar|Correr|Carrera|Conducción)/.test(g.getClip().name)&&/^(Caminar|Correr|Carrera|Conducción)/.test(T)&&(R.time=g.time/g.getClip().duration*R.getClip().duration),R.crossFadeFrom(g,_?.055:.17,!1)),R.play(),g=R),R.timeScale=M,d.update(x),u.position.set(v.x,.012,v.z);let E=Math.atan2(v.dx,v.dz)-u.rotation.y;u.rotation.y+=Math.atan2(Math.sin(E),Math.cos(E))*(1-Math.exp(-20*x)),u.visible=!0}function m(v){let S=u.position.distanceToSquared(v.position)<144;for(let{geo:x,high:T,low:M}of h)x.index=S?T:M}return{root:u,animate:p,detail:m}}async function Hf(i){let e=[],t=0,n=0;async function s(){for(;t<kc.length;){let r=t++;e[r]=await Vf(kc[r]),i(++n)}}return await Promise.all(Array.from({length:4},s)),e}async function Io(i,e){let{root:t,actions:n,mixer:s}=await Vf(kc[i],!0),r=e==="keeper",o=e==="italy",a=new _e(r?2106671:o?1263292:16764690),c=new _e(r?1448230:o?16776174:1589167),l=new _e(r?12173255:o?16448255:34638);t.traverse(v=>{if(!v.isMesh||v.name==="Cabeza"||v.name.startsWith("Botin"))return;let S=v.geometry.attributes.color,x=v.name.startsWith("Muslo")||v.parent.name==="Pelvis",T=v.name.startsWith("Pierna");if(v.name.startsWith("Antebrazo")&&!r)return;let _=new _e;for(let b=0;b<S.count;b++){_.fromBufferAttribute(S,b);let{r:C,g:R,b:E}=_,D=E>.35&&R>.35&&C>.35,O=E>C*1.4&&E>R,P=C>R*4&&C>E*3,B=R>C*1.4&&R>E*3;r?B&&_.copy(a).multiplyScalar(.55+R*.6):x?(o?O:D)&&_.copy(c).multiplyScalar(o?Math.min(1.1,E*32):E*1.3):T?(o?O:P)&&_.copy(o?a:l).multiplyScalar(o?E*2.2:C*2.2):(o?O:P)?_.copy(a).multiplyScalar(o?R>E*.4?.95:Math.min(E*20,1.2):Math.min(C*2.25,1.2)):!o&&D&&_.copy(l),S.setXYZ(b,_.r,_.g,_.b)}});let u=n.get(r?"Atajada":o?"Penal":"Festejo \xB7 Brazos al cielo");u.setLoop(Mo,1).play(),u.clampWhenFinished=!0;let h=t.getObjectByName("Pelvis"),d=t.getObjectByName("Cabeza"),f=t.getObjectByName("Torso"),g=d.quaternion.clone(),y=f.quaternion.clone(),p=h.position.clone();function m(v){d.quaternion.copy(g),f.quaternion.copy(y),h.position.copy(p),u.paused=!1,s.setTime(Math.max(0,Math.min(u.getClip().duration-.001,v))),g.copy(d.quaternion),y.copy(f.quaternion),p.copy(h.position)}return{root:t,pelvis:h,head:d,torso:f,sample:m}}var Po=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Wf={easy:"Pases sencillos y remates cercanos.",normal:"A\xF1ade paredes y cambios de ritmo. Anticipa tras 3 repeticiones.",hard:"A\xF1ade triangulaciones y tiros con efecto. Anticipa tras 2 repeticiones."};function Xf(i,e){let t=i==="hard",n=i==="easy",s=t?2:3,r=new Map,o=[],a=[],c=null,l=null;function u(m,v){m.push(v),m.length>4&&m.shift()}function h(m=[]){if(n||m.length<s)return null;let v=m.at(-1);return m.filter(S=>S===v).length>=s?v:null}function d(){a=[],c=null,l=null}function f(m){m!==c&&d(),c=null}function g(m,v){n||(r.has(m)||r.set(m,[]),u(r.get(m),v))}function y(m,v){if(!m||m.team)return null;let S=h(r.get(m));if(!S)return null;let x=S.x*.75+m.x*.25,T=S.z*.75+m.z*.25;return{marker:e.filter(_=>_.team&&_.slot&&_!==v).sort((_,b)=>Po(_,{x,z:T})-Po(b,{x,z:T}))[0],x,z:T}}function p(m,v,S){let x=Math.hypot(m.x,S);if(x<17)return{type:"shoot",curve:0};if(n)return{type:"run"};if(t&&x<25&&S>12)return{type:"shoot",curve:m.x<0?-1:1};let T=e.filter(b=>!b.team),M=T.some(b=>b.z>=m.z&&b.z-m.z<7&&Math.abs(b.x-m.x)<3),_=a.length?t?.14:.31:t?.55:1.05;if(v>=_&&a.length<(t?3:2)&&(M||a.length||v>1.65)){let b=e.filter(E=>E.team&&E.slot&&E!==m&&Po(E,m)>3&&Po(E,m)<21&&E.z>m.z-6),C=E=>{let D=Po(E,m);return T.some(B=>{let V=((B.x-m.x)*(E.x-m.x)+(B.z-m.z)*(E.z-m.z))/(D*D);return V>.08&&V<1.08&&Math.hypot(B.x-m.x-V*(E.x-m.x),B.z-m.z-V*(E.z-m.z))<1.35})?-1/0:(E===a[0]?t&&a.length===1?-10:14:0)+E.z-m.z-.48*D},R=b.sort((E,D)=>C(D)-C(E))[0];if(R&&Number.isFinite(C(R)))return a.push(m),l=m,c=R,{type:"pass",target:R}}return{type:"run",burst:!M&&v<1.45}}return{reset:d,receive:f,observePass:g,cover:y,attack:p,observeShot:m=>u(o,Math.sign(m)),keeperBias:()=>(h(o)??0)*(t?1.05:.65),get receiver(){return c},get runner(){return l}}}var Qu=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function qf(i,e,t){let{hero:n,style:s,sign:r}=i.goal,o=e[i.players.indexOf(n)],{root:a}=o,c=(1.65-i.wait)*2,l=Qu((c-.72)/.65),u=1-Qu(c/1.2),h=n.x<0?1:-1,d=3.2*(1-u),f=n.x+h*d,g=n.z-r*d*.42;a.position.set(f,.02,g),a.rotation.y=Math.atan2(h,-r*.42);let y=a.rotation.y+Math.PI+.28-.17*c,p=3.9-(s===0?1.05:2.12)*Qu(c/2.3),m=f-Math.sin(y)*p,v=g-Math.cos(y)*p;t(m,1.18+.35*l,v,f,1.02+(s===0?.1:.37)*l,g,36);for(let S of e){if(S===o)continue;let x=S.root.position.x-f,T=S.root.position.z-g,M=(x*(m-f)+T*(v-g))/p;M>-.3&&M<p&&Math.abs(x*(v-g)-T*(m-f))<p*.85&&(S.root.visible=!1)}}function Yf(i){let e=new Audio("public/audio/tribuna.wav"),t=new Audio("public/audio/grito.wav");e.loop=!0,e.volume=.23;let n=!0,s=!1,r=0;function o(f){f.play().catch(g=>{g.name!=="AbortError"&&(i.title="Audio no disponible. Pulsa H para reintentar.")})}function a(){s=!1,e.pause(),t.pause(),r=0}let c,l;function u(){try{if(!c){c=new AudioContext,l=c.createMediaStreamDestination();for(let f of[e,t]){let g=c.createMediaElementSource(f);g.connect(c.destination),g.connect(l)}}return c.resume(),l.stream.getAudioTracks()[0].clone()}catch{return null}}function h(){c?.resume(),s=!0,n&&o(e)}function d(f){if(!s)return;let g=f.startsWith("gol"),y=g?1:f==="atajada"?.62:f==="tiro"?.35:0;!y||y<=r||(r=y,n&&(t.volume=.62*y,t.playbackRate=g?1:.95,(g||t.paused)&&(t.currentTime=0,o(t))))}return i.onclick=()=>{n=!n,i.setAttribute("aria-pressed",String(n)),i.textContent=n?"Afici\xF3n \xB7 ON":"Afici\xF3n \xB7 OFF",i.title=n?"Silenciar afici\xF3n (H)":"Activar afici\xF3n (H)",n?s&&h():(e.pause(),t.pause())},{pause:a,start:h,react:d,recordTrack:u,update(f){return r=Math.max(0,r-f*.37),r}}}function jf(i,e,t){let n=new Sn({color:16777215,side:At}),s=new Jn(.033,.04,1.65,12),r=new Mi(.046,10,8),o=new ys(.94,1.06,32,1,0,Math.PI/2),a=new pn(.62,.4,16,4);a.translate(.31,0,0);let c=a.attributes.position,l=c.array.slice();for(let u of[-1,1])for(let h of[0,t]){let d=new Ct;d.name="Bander\xEDn de c\xF3rner",d.position.set(u*e,0,h);let f=new Ke(s,n);f.position.y=.825;let g=new Ke(r,n);g.position.y=1.65;let y=new Ke(a,n);y.position.y=1.42,y.rotation.y=u===1?.45:Math.PI-.45;let p=new Ke(o,n);p.rotation.x=Math.PI/2,p.scale.set(-u,h===0?1:-1,1),p.position.y=.009,d.add(f,g,y,p),i.add(d)}return u=>{for(let h=0;h<c.count;h++){let d=l[3*h],f=l[3*h+1];c.setY(h,f+d*(.045*Math.sin(9*d-4*u)-.12)),c.setZ(h,d*.16*Math.sin(13*d+2*f-5*u))}c.needsUpdate=!0,a.computeVertexNormals()}}function Kf(){let i=document.createElement("canvas"),e=1024;i.width=i.height=e;let t=i.getContext("2d"),n=t.createImageData(e,e),s=815,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;function o(u){let h=Float32Array.from({length:u*u},()=>r()-.5),d=(f,g)=>h[g%u*u+f%u];return(f,g)=>{let y=f*u/e,p=g*u/e,m=Math.floor(y),v=Math.floor(p),S=y-m,x=p-v;return(d(m,v)*(1-S)+d(m+1,v)*S)*(1-x)+(d(m,v+1)*(1-S)+d(m+1,v+1)*S)*x}}let a=o(9),c=o(64);for(let u=0;u<e;u++){let h=3*Math.sin(u*Math.PI/32)+1.6*Math.sin(u*Math.PI/8);for(let d=0;d<e;d++){let f=4*(u*e+d),g=h+a(d,u)*21+c(d,u)*30+(r()-.5)*56;n.data[f]=92+g,n.data[f+1]=145+g,n.data[f+2]=55+g*.65,n.data[f+3]=255}}t.putImageData(n,0,0);for(let u of["#c4d87480","#32541d99","#82ac4f85"]){t.beginPath(),t.strokeStyle=u;for(let h=0;h<48e3;h++){let d=r()*e,f=r()*e;t.moveTo(d,f),t.lineTo(d+r()*4-2,f+1+r()*5)}t.stroke()}let l=new nn(i);return l.wrapS=l.wrapT=jn,l.repeat.set(10,.5),l.colorSpace=tt,l.anisotropy=8,[14149077,16053733].map(u=>new Sn({map:l,color:u}))}var Jf={inicio:"\xA1Arranca el partido! Mueven los azules.",pase:"La toca en corto.",pase2:"Busca un compa\xF1ero.",largo:"\xA1Pelota larga!",largo2:"\xA1La manda en largo!",azul:"Recupera el equipo azul.",rojo:"La recuperan los rojos.",tiro:"\xA1Le pega!",tiro2:"\xA1Remate!",atajada:"\xA1Qu\xE9 buena parada del arquero!",atajada2:"\xA1Se queda con ella el portero!",fuera:"\xA1Se fue desviado!",golAzul:"\xA1Gooool! \xA1Gol del equipo azul!",golAzul2:"\xA1Gooool! \xA1Marcan los azules!",golRojo:"\xA1Gooool! \xA1Gol del equipo rojo!",golRojo2:"\xA1Gooool! \xA1Marcan los rojos!",minuto:"Entramos en el \xFAltimo minuto.",cierre:"\xA1Quedan diez segundos!",empate:"\xA1Final del partido! Se reparten los puntos.",ganaAzul:"\xA1Termin\xF3 el encuentro! \xA1Victoria del equipo azul!",ganaRojo:"\xA1Se acab\xF3! Los rojos se llevan la victoria.",lluvia:"Empieza a llover sobre el estadio.",sol:"Vuelve a salir el sol.",sigue:"Sigue el partido."};function Qf(i){let e=new Audio,t=new Set(["golAzul","golRojo","atajada","pase","largo","tiro"]),n={},s=!0,r=0,o=-1/0,a="",c,l,u;function h(){e.pause(),r=0,o=-1/0,a=""}function d(p){if(!s||l)return;let m=p.startsWith("gol")?5:["empate","ganaAzul","ganaRojo"].includes(p)?6:["atajada","fuera"].includes(p)?4:p==="tiro"?3:["inicio","minuto","cierre","lluvia","sol"].includes(p)?2:1,v=performance.now();if(!e.paused&&m<=r||m<3&&v-o<(m===1?4200:1900)||m<3&&a===p&&v-o<8500)return;let S=n[p]??0;n[p]=S+1;let x=t.has(p)&&S%2?p+"2":p;o=v,r=m,a=p,e.src="public/audio/narrador/"+x+".wav",e.play().catch(T=>{T.name!=="AbortError"&&(i.title="No se pudo reproducir la voz. Pulsa N para volver a activarla.")}),i.dataset.frase=Jf[x]}function f(p){h(),c=p,l=!1,u=!1,d("inicio")}function g(p,m){if(!(p.wait&&p.time>0||l)){if(p.time)c>10&&p.time<=10?d("cierre"):c>60&&p.time<=60?d("minuto"):m!==u&&d(m?"lluvia":"sol");else{let[v,S]=p.score;d(v===S?"empate":v>S?"ganaAzul":"ganaRojo"),l=!0}u=m,c=p.time}}function y(p){s=!s,i.setAttribute("aria-pressed",String(s)),i.textContent=s?"Narrador \xB7 ON":"Narrador \xB7 OFF",i.title=s?"Silenciar narrador (N)":"Activar narrador (N)",s?p&&d("sigue"):h()}return{start:f,stop:h,say:d,update:g,toggle:y}}function $f(){let i=new Ct,e=[],t=[];function n(r,o,a,c=e,l=12){let u=new F(...r),h=new F(...o),d=new Jn(a,a,u.distanceTo(h),l);d.applyQuaternion(new zt().setFromUnitVectors(new F(0,1,0),h.clone().sub(u).normalize())),d.translate(...u.lerp(h,.5).toArray()),c.push(d)}let s=On(0);n([-3.72,2.5,0],[3.72,2.5,0],.06,e,32),n([-3.66,.022,-s],[3.66,.022,-s],.022);for(let r of[-1,1]){let o=r*3.72;n([o,0,0],[o,2.5,0],.06,e,32),e.push(new Mi(.06,24,16).translate(o,2.5,0)),n([o,0,0],[o,.045,0],.077,t),n([r*3.66,.022,0],[r*3.66,.022,-s],.022);for(let c=1;c<20;c++){let l=c*2.44/20;n([o,l,-.042],[r*3.66,l,-.06],.008,t,6)}for(let c=0;c<=5;c++){let l=-s*c/5;n([r*3.66,0,l],[r*3.66,.036,l],.032,t)}let a=zi(r*3.66,1);n([r*3.66,a,-On(a)],[r*5.2,2.96,-5.3],.006),n([r*5.2,0,-5.3],[r*5.2,3,-5.3],.031,t)}for(let r=0;r<=60;r++){let o=7.32*r/60-3.66;n([o,2.5,-.04],[o,2.44,-.06],.008,t,6),r%5===0&&n([o,0,-s],[o,.036,-s],.033,t)}for(let[r,o]of[[e,16777215],[t,10858938]]){let a=Oc(r);i.add(new Ke(a,new Si({color:o,roughness:.42,metalness:.12}))),r.forEach(c=>c.dispose())}return i}function ep(){let i=[],e=[];function t(s,r,o){for(let a=0;a<=r;a++)for(let c=0;c<=s;c++){let l=i.length/3;i.push(...o(c/s,a/r)),c&&e.push(l-1,l),a&&e.push(l-s-1,l)}}t(60,20,(s,r)=>{let o=7.32*s-3.66,a=zi(o,1)*r;return[o,a,-On(a)]});for(let s of[-3.66,3.66])t(18,20,(r,o)=>{let a=zi(s,r)*o;return[s,a,-r*On(a)]});t(60,18,(s,r)=>{let o=7.32*s-3.66,a=zi(o,r);return[o,a,-r*On(a)]});let n=new ct;return n.setAttribute("position",new Ye(i,3).setUsage(nu)),n.setIndex(e),new yi(n,new Yi({color:16777215,transparent:!0,opacity:.73,depthWrite:!1}))}function tp(i,e,t,n){let s=[8799532,13076573,15842193,14129267,6634541,14525561],r=v=>v[Math.floor(n()*v.length)],o={value:0},a={value:0};i.userData.animateFans=(v,S)=>{o.value=v,a.value=S};function c(v=null){let S=new Sn({map:v});return S.onBeforeCompile=x=>{x.uniforms.fanTime=o,x.uniforms.cheer=a,x.vertexShader=`attribute float fanColorPhase; uniform float fanTime,cheer;
`+x.vertexShader.replace("#include <project_vertex>",`
    vec4 fan=instanceMatrix*vec4(transformed,1.);
    float phase=fanColorPhase;
    float wave=sin(fanTime*4.+phase);
    fan.y+=.045*wave+cheer*.28*abs(sin(8.*fanTime+phase));
    fan.x+=.044*sin(fanTime*2.8+phase);
    vec4 mvPosition=modelViewMatrix*fan;
    gl_Position=projectionMatrix*mvPosition;`)},S}function l(v){let S=document.createElement("canvas");S.width=512,S.height=128;let x=S.getContext("2d"),T=new nn(S);T.colorSpace=tt;let M=c(T);function _(b,C){x.fillStyle=b,x.fillRect(0,0,512,128);for(let R=0;R<512;R+=80)x.fillStyle=C,x.fillRect(R,0,v==="scarf"?31:13,128);x.fillStyle=C,x.fillRect(0,0,512,8),x.fillRect(0,120,512,8),v==="scarf"&&(x.fillStyle=b,x.fillRect(60,12,392,104),x.fillStyle=C,x.font="900 78px Arial",x.textAlign="center",x.fillText("\xA1VAMOS!",256,94)),T.needsUpdate=!0}return{material:M,paint:_}}let u=c(),h=[0,1].map(()=>({solid:c(),jersey:l("shirt"),scarf:l("scarf")}));i.userData.setFanKits=v=>{h.forEach(({solid:S,jersey:x,scarf:T},M)=>{let[_,b]=v[M];S.color.setHex(_);let C="#"+S.color.getHexString(),R="#"+new _e(b).lerp(new _e(16777215),.09).getHexString();x.paint(C,R),T.paint(C,R)})};let d=new Jn(.56,.46,1,7),f=new vs(.5,0),g=new Mn,y=new at;function p(v,S,x=u){if(!S.length)return;let T=new ct;T.index=v.index,T.attributes={...v.attributes},T.setAttribute("fanColorPhase",new Vn(Float32Array.from(S,_=>_[9]),1));let M=new vi(T,x,S.length);S.forEach(([_,b,C,R,E,D,O,P,B],V)=>{y.position.set(_,b,C),y.scale.set(R,E,D),y.rotation.set(0,P,B,"YXZ"),y.updateMatrix(),M.setMatrixAt(V,y.matrix),M.setColorAt(V,new _e(O))}),i.add(M)}let m=0;return e.forEach(([v,S,x,T,M],_)=>{for(let b=0;b<4;b++){let{solid:C,jersey:R,scarf:E}=h[Math.floor(b/2)],D=[],O=[],P=[],B=[],V=[],Z=[],ee=[];for(let W=0;W<M;W++){let Q=(W+.45)/M,J=v+(x-v)*Q,xe=S+(T-S)*Q;for(let De=0;De<16;De++){let Y=b*64+De*4,de=t(Y,J,xe),ve=t(Y+4,J,xe),Re=de.distanceTo(ve),fe=Math.floor((Re-.65)/.505);for(let Le=0;Le<fe;Le++){let gt=.5+((Le+.5+n()*.16)/fe-.5)*(1-.65/Re),Ie=De*4+gt*4;if(Math.abs(W-M*.42)<1.5&&Ie%8<1.65)continue;let Ue=t(Y+gt*4,J,xe),st=b%2===0?Math.abs(Ue.x)<21.5:Math.abs(Ue.z)<24.6;if(_===1&&st&&xe>13.8&&xe<25.7)continue;let ze=Math.atan2(-Ue.x,-Ue.z),pt=xe+.35+n()*.16,yt=new _e().setScalar(.68+.32*n()),Nt=r(s),nt=Ue.x*3.41+Ue.z*1.72,An=n()<.47,ft=n()<.35,dn=ft&&Le%3===0;(An?Z:D).push([Ue.x,pt,Ue.z,.45,.69,.33,yt,ze,n()*.12-.06,nt]),O.push([Ue.x,pt+.47,Ue.z,.265,.34,.285,Nt,ze,0,nt]),B.push([Ue.x,pt+.555,Ue.z,.296,.225,.315,r([1577748,4532509,3548447,13344356,1317157]),ze,0,nt]),dn&&V.push([Ue.x,pt+.9,Ue.z,.99,.168,.036,16777215,ze,0,nt]);for(let Zt of[-1,1]){let N=Zt*Math.cos(ze),Jt=-Zt*Math.sin(ze),ut=ft?.287:.207;P.push([Ue.x+N*ut,pt+(ft?.54:0),Ue.z+Jt*ut,.105,ft?.685:.54,.105,Nt,ze,Zt*(ft?-.33:.08),nt]),ft&&ee.push([Ue.x+N*.394,pt+.86,Ue.z+Jt*.394,.128,.155,.12,Nt,ze,0,nt])}}}}p(d,D,C),p(d,Z,R.material),p(f,O),p(f,B),p(g,P),p(f,ee),p(g,V,E.material),m+=O.length}}),m}var np=(...i)=>new F(...i),Di=14804447,ip=12168597,Uv=2109514;function wn(i,e,t){let n=Math.floor(i/64)%4,s=i%64,r=n%2?40:22,o=n%2?22:40,a=Math.PI/48*(s<12?s-12:s>52?s-52:0),c=r*on.clamp((s-32)/20,-1,1)+Math.sin(a)*e,l=-o-e*Math.cos(a);return np(c,t,l).applyAxisAngle(np(0,1,0),-n*Math.PI/2)}function Nv(i,e){let t=document.createElement("canvas");t.width=2048,t.height=e*24;let n=t.getContext("2d");n.fillStyle="#c7ced3",n.fillRect(0,0,t.width,t.height);let s=["#971d41","#1844bb","#911f46"][i];for(let o=0;o<e;o++){let a=o*24;n.fillStyle="#758298",n.fillRect(0,a,2048,3);for(let c=0;c<256;c++){if(c%16<2)continue;let l=c*8;n.fillStyle=i===2&&(c<35||c>221)?"#94afc6":s,n.fillRect(l,a+3,8,20),n.fillStyle="rgba(0,0,26,"+(.08+Math.random()*.34)+")",n.fillRect(l,a+6,7,16),n.fillStyle="#ffffff32",n.fillRect(l,a+4,7,3)}if(o===Math.floor(e*.58))for(let c=0;c<2048;c+=256)n.fillStyle="#f3ede5",n.fillRect(c,a-6,51,46),n.fillStyle="#182034",n.fillRect(c+5,a+4,41,34)}let r=new nn(t);return r.colorSpace=tt,r.anisotropy=8,new Mt({map:r,side:At})}function Fv(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d");e.font="900 340px Arial",e.textAlign="center",e.fillStyle="#ffda18",e.fillText("Hackathon",1024,371,1990);let t=new nn(i);return t.colorSpace=tt,t.anisotropy=8,new Mt({map:t,transparent:!0,depthWrite:!1,side:At})}function sp(){let i=new Ct,e=new Map;function t(p,m,v,S,x=v){let T=new Mn(v,x,p.distanceTo(m)),M=new at;M.position.lerpVectors(p,m,.5),M.lookAt(m),M.updateMatrix(),T.applyMatrix4(M.matrix),e.has(S)||e.set(S,[]),e.get(S).push(T)}function n(p,m,v,S,x,T,M=0,_=64,b=0,C=1){let R=[],E=[],D=[];for(let P=M;P<=_;P++){let B=T*64+P,V=(P-M)/(_-M);R.push(...wn(B,p,m).toArray(),...wn(B,v,S).toArray()),E.push(V,b,V,C);let Z=2*(P-M);P>M&&D.push(Z-2,Z-1,Z,Z-1,Z+1,Z)}let O=new ct;O.setAttribute("position",new Ye(R,3)),O.setAttribute("uv",new Ye(E,2)),O.setIndex(D),O.computeVertexNormals(),i.add(new Ke(O,x))}let s=p=>new Sn({color:p,side:At}),r=s(Di),o=s(ip),a=s(Uv),c=[[25,1,42,11,23],[41,13,59,26,27],[58,28,76,43,26]];c.forEach(([p,m,v,S,x],T)=>{let M=Nv(T,x);for(let _=0;_<4;_++){n(p,m,v,S,M,_),n(p,m-1.5,p,m,r,_),n(v,S,v,S+1,a,_),n(v,S+1,v,S+1.5,r,_),T<2&&n(v,S,v-1,S+2,o,_);for(let b=_*64;b<(_+1)*64;b+=4)t(wn(b,p,m+.06),wn(b,v,S+.06),.5,Di,.14)}}),n(58,29.6,76,44.6,Fv(),3,12,52);for(let p=0;p<4;p++){n(76,-.8,76,43,p===1?a:o,p);for(let m=4;m<42;m+=6)n(76.1,m,76.1,m+1.2,a,p)}for(let p=0;p<256;p+=2)t(wn(p,76.6,0),wn(p,76.6,44),1.4,ip),t(wn(p,76,44),wn(p,76,46),.18,Di),t(wn(p,76,46),wn(p+2,76,46),.16,Di);n(33,45,79,46,s(12898255),1,9,55);for(let p=73;p<=119;p+=2){let m=wn(p,33,45.3),v=wn(p,79,46.3),S=m.clone().lerp(v,.66);S.y+=4.3,t(m,v,.48,Di),t(m,S,.4,Di),t(S,v,.4,Di);for(let x=1;x<9;x++){let T=x/9,M=T<.66?m.clone().lerp(S,T/.66):S.clone().lerp(v,(T-.66)/.34);t(m.clone().lerp(v,(x-1)/9),M,.2,Di),t(m.clone().lerp(v,T),M,.18,Di)}}for(let[p,m]of e)i.add(new Ke(Oc(m),s(p))),m.forEach(v=>v.dispose());let l=new Ke(new io(185,96),s(8884113));l.rotation.x=-Math.PI/2,l.position.y=-.8,i.add(l);let u=new Ke(new pn(1600,1600),s(4418627));u.rotation.x=-Math.PI/2,u.position.y=-1,i.add(u);let h=941;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function f(p,m,v){let S=new vi(p,s(16777215),m),x=new at;for(let T=0;T<m;T++){let[M,_,b,C,R,E,D,O=0]=v(T);x.position.set(M,_,b),x.scale.set(C,R,E),x.rotation.y=O,x.updateMatrix(),S.setMatrixAt(T,x.matrix),S.setColorAt(T,new _e(D))}i.add(S)}i.userData.attendance=tp(i,c,wn,d);let g=new Mn;f(g,4,p=>p<2?[0,-.76,p?143:-143,800,.06,16,5527908]:[p===2?129:-129,-.76,0,15,.06,800,5527908]);let y=[];for(let p=-12;p<=12;p++)for(let m=-10;m<=10;m++){if(Math.abs(p)<5&&Math.abs(m)<6)continue;let v=5+d()*13;y.push([p*34,v/2-1,m*31,15+d()*13,v,10+d()*10,d()>.5?13874833:13078386])}return f(g,y.length,p=>y[p]),f(g,y.length,p=>{let[m,v,S,x,T,M]=y[p];return[m,v+T/2,S,x+.4,1,M+.4,10571575]}),f(new vs(1,0),1850,p=>{let m=d()*Math.PI*2,v=p<480?1+d()*.04:1.4+d()*1.8,S=1.7+d()*3;return[Math.cos(m)*118*v,1+S*.5,Math.sin(m)*135*v,S,S*1.3,S,[2315063,4746280,3369017][p%3]]}),f(g,320,p=>[p%80*3.1-122,.05,(p<160?1:-1)*(125+6*(Math.floor(p/80)%2)),1.7,1.55,4,[16053739,3162970,7813161,7370618][p%4]]),i}function rp(i){let e=document.createElement("canvas");e.width=1440,e.height=480;let t=e.getContext("2d"),n=new nn(e);n.colorSpace=tt,n.anisotropy=8;let s=new Mt({map:n}),r=new pn(25.2,8.4,84,24),o=r.attributes.position,a=o.array.slice();function c(){t.fillStyle="#0a1e42",t.fillRect(0,0,1440,480),t.fillStyle="#bcfa52";for(let h of[10,460])t.fillRect(0,h,1440,10);i.draw(t,i.placements.tifo[0],95,33,1250,414);for(let h of[0,1]){t.save(),t.translate(h*1440,0),h&&t.scale(-1,1);for(let d=-1;d<6;d++)t.fillStyle=d%2?"#bcfa52":"#2371db",t.beginPath(),t.moveTo(0,84+d*60),t.lineTo(95,33+d*60),t.lineTo(95,62+d*60),t.lineTo(0,113+d*60),t.fill();t.restore()}n.needsUpdate=!0}function l(h,d){let f=d%2===0,g=new Ke(r,s);g.name="Tifo \xB7 Anthony Baldoceda \xB7 "+["Norte","Oeste","Sur","Este"][d],g.position.set(0,20.4,f?-68:-70),g.rotation.x=-.88,g.scale.set(f?1.7:1.95,2.22,1),h.add(g)}function u(h){for(let d=0;d<o.count;d++){let f=a[d*3],g=a[d*3+1],y=Math.sin(f*2.1+g*.45-h*1.8),p=Math.sin(f*.8-g*.6+h*2.3);o.setZ(d,.09*y+.18*p),o.setY(d,g+.06*p)}o.needsUpdate=!0}return{mount:l,paint:c,wave:u}}function Ov(){let e=new Float32Array(156e3);for(let r=0;r<26e3;r++){let o=[Math.random()*98-49,Math.random(),Math.random()*135-15];e.set(o,r*6),e.set(o,r*6+3)}let t=new ct;t.setAttribute("position",new vt(e,3));let n=new In({uniforms:{elapsed:{value:0},strength:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),s=new yi(t,n);return s.frustumCulled=!1,s}function op(i,e,t,n){let s=Ov();i.add(s);let r=i.background.clone(),o=i.fog.color.clone(),a=e.color.clone(),c=new _e(6848150),l=new _e(9414588),u=new _e(13097983),h=e.intensity,d=i.fog.density,f=t.opacity,g,y,p,m;function v(){let M=on.smoothstep(y,0,1);i.background.copy(r).lerp(c,M),i.fog.color.copy(o).lerp(l,M),i.fog.density=d+.009*M,e.intensity=h*(1-.74*M),e.color.copy(a).lerp(u,M),t.opacity=f*(1-.65*M);let _=on.smoothstep(y,.27,1);s.visible=_>0,s.material.uniforms.elapsed.value=g,s.material.uniforms.strength.value=_;let b=y===0?"\u2600 Sol":y===1?"\u2602 Lluvia":p?"Sol \u2192 Lluvia":"Lluvia \u2192 Sol";n.textContent!==b&&(n.textContent=b),n.title=p?"Volver al sol (T)":"Activar lluvia (T)"}function S(){g=y=p=0,m=!1,v()}function x(){m=!0,p=1-p,v()}function T(M){g+=M,!m&&g>=10&&(p=1),y=on.clamp(y+(p?M:-M)/4,0,1),v()}return S(),{reset:S,toggle:x,update:T,get raining(){return y>.35}}}window.createSponsors=function(i){let e=[["Pragmatic",24,150,345,120],["Holistec",475,121,177,177],["GPer\xFA",761,118,338,182],["PJG System",27,404,338,107],["Imports King",486,380,152,156],["Anthony Baldoceda",760,395,338,125]],t={vallas:e,anuncio:e.slice(0,2),tifo:[e[5]],gol:[e[3]],estadisticas:[["Benchips"]]},n=new Image;n.src=i;let s=n.decode();function r(o,[a,c,l,u,h],d,f,g,y){if(o.save(),o.fillStyle="white",o.fillRect(d,f,g,y),u){let p=Math.min(g/u,y/h);o.drawImage(n,c,l,u,h,d+(g-u*p)/2,f+(y-h*p)/2,u*p,h*p)}else o.fillStyle="#12234a",o.textAlign="center",o.textBaseline="middle",o.font="bold "+Math.min(g/5,y/2)+"px sans-serif",o.fillText(a,d+g/2,f+y/2);o.restore()}return{ready:s,placements:t,draw:r}};var ap="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAK2BGoDASIAAhEBAxEB/8QAHgABAAICAgMBAAAAAAAAAAAAAAcIBgkBBQMECgL/xABqEAABAwMCAwQEBgsKBwsJBgcAAQIDBAUGBxEIEiEJEzFBFCJRYTI4V3GBkRUYGSNCdXaVsrPTFhczUmKCobG00iQ3WHKSwdElNTZDU1ZzdJOWokZVY2SUo8Lh8DRUZoTE1CZERWWDw/H/xAAcAQEAAgMBAQEAAAAAAAAAAAAAAQQCAwUGBwj/xAA4EQEAAgECBAMFBwQCAgMBAAAAAQIDBBEFEiExE0FRIjJhcbEGFFKBkaHRFTM0wULhByMWgvBy/9oADAMBAAIRAxEAPwDamAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//Z";function $u(i,e){let t=Math.hypot(i.vx,i.vz),n=i.y>.15||i.vy>0,s=n?i.spin*.006*e:0,r=n?1/(1+.009*Math.hypot(t,i.vy)*e):Math.max(0,1-(2.15+.014*t*t)*e/(t||1)),o=Math.cos(s)*r,a=Math.sin(s)*r,c=i.vx*o-i.vz*a;if(i.vz=i.vx*a+i.vz*o,i.vx=c,i.spin*=Math.exp(-(n?.5:4)*e),i.x+=i.vx*e,i.z+=i.vz*e,n&&(i.y+=i.vy*e-9.81*e*e/2,i.vy-=9.81*e,i.y<=.15)){i.y=.15;let l=-i.vy;i.vy=l>1.25?l*.56:0;let u=1-Math.min(.21,l*.023);i.vx*=u,i.vz*=u}n||(i.wx=i.vz/.15,i.wz=-i.vx/.15),i.roll+=i.wx*e,i.turn+=i.wz*e,i.yaw+=i.spin*e}function cp(i,e,t){let n=e.speed,s=n>8?1.12:n>0?.78:.5,r=e.x+e.dx*s-i.x,o=e.z+e.dz*s-i.z,a=Math.hypot(r,o);i.nextTouch-=t;let c=i.vx*e.dx+i.vz*e.dz<-.1;if(i.nextTouch<=0||c||a>1.45||!n&&Math.hypot(i.vx,i.vz)>1.6){let l=n>8?.29:.21,u=Math.min(1/l,6/(a||1));i.vx=e.dx*n+r*u,i.vz=e.dz*n+o*u,n&&(i.vx+=.48*e.dx,i.vz+=.48*e.dz),i.nextTouch=l}$u(i,t)}var St=110,ai=37.5,cn=St/2,Un=(i,e,t)=>Math.max(e,Math.min(t,i)),an=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),lp=[[0,2],[-21,19],[-7,16],[7,16],[21,19],[-14,32],[0,29],[14,32],[-20,46],[20,46],[0,52]],Ds=i=>i.team?1:-1;function th({time:i,duration:e}){let t=Math.floor(5400*(1-i/e)+1e-7),n=s=>String(s).padStart(2,"0");return n(Math.floor(t/60))+":"+n(t%60)}var eh={easy:{press:5.4,run:5,keeper:3.6,power:.48,aim:4.6,passAfter:4.6},normal:{press:7,run:6.1,keeper:5,power:.68,aim:3.1,passAfter:3.5},hard:{press:8.5,run:7.4,keeper:6.5,power:.84,aim:2.95,passAfter:2.4}};function up(i=()=>{},e=90,t="normal"){let n=Object.hasOwn(eh,t)?eh[t]:eh.normal,s=Array.from({length:22},(x,T)=>({team:+(T>=11),slot:T%11})),r=Xf(t,s),o={x:0,z:cn,y:.15},a={players:s,ball:o,score:[0,0],duration:e,time:e,wait:0,charge:0},c=(x,T,M)=>s.filter(_=>_.team===x&&_.slot&&_!==M).sort((_,b)=>an(_,T)-an(b,T))[0],l=a.stats=Array.from({length:2},()=>({possession:0,passes:0,shots:0,saves:0,corners:0})),u=null;function h(x,T,M){x.motion=T,x.motionTime=M}function d(x){u!==null&&!x.slot&&x.team!==u&&h(x,"Atajada",1.25),r.receive(x),u!==null&&!x.slot&&x.team!==u?(l[x.team].saves++,i("atajada")):a.owner&&a.owner.team!==x.team&&i(x.team?"rojo":"azul"),u=null,a.last=x,a.owner=x,a.hold=0,a.charge=0,x.team?a.active=c(0,x):a.active=x,o.vx*=.17,o.vz*=.17,o.vy=Math.min(0,o.vy*.14),o.spin=0,o.nextTouch=0}function f(x){r.reset(),a.goal=null;for(let M of s){let[_,b]=lp[M.slot];Object.assign(M,{x:_,z:M.team?b:St-b,dx:0,dz:Ds(M),stride:0,kick:0,speed:0,motionTime:0})}a.active=s[10];let T=s[x*11+10];s[(1-x)*11+10].z=cn+Ds(T)*9.5,T.z=cn-Ds(T)*.57,a.owner=null,u=null,Object.assign(o,{x:0,y:.15,z:cn,vx:0,vy:0,vz:0,spin:0,wx:0,wz:0,roll:0,turn:0,yaw:0}),d(T)}f(0);function g(x,T,M,_,b,C=0){h(x,u!==null?"Tiro":x.slot?"Pase":"Despeje en carrera",.56);let R=Math.hypot(T-o.x,M-o.z)||1;x.dx=(T-o.x)/R,x.dz=(M-o.z)/R,x.kick=.28,Object.assign(o,{vx:x.dx*_,vz:x.dz*_,vy:b,spin:C,wx:x.dz*_*2,wz:-x.dx*_*2}),a.owner=null,a.last=x,a.charge=0}function y(x,T=!1,M=null){let _=E=>{let D=an(E,x)||1;return((E.x-x.x)*x.dx+(E.z-x.z)*x.dz)/D-Math.abs(D-(T?27:13))*.034},b=M??s.filter(E=>E!==x&&E.team===x.team&&E.slot).sort((E,D)=>_(D)-_(E))[0];x.team||r.observePass(x,b),l[x.team].passes++,i(T?"largo":"pase"),u=null;let C=an(b,o),R=T?Un(15+C*.36,20,31):Un(11+C*.52,12,22);g(x,b.x,b.z,R,T?Un(C*5.15/R,3.2,8):0),x.team||(a.active=b)}function p(x,T=0){l[x.team].shots++,i("tiro"),u=x.team;let M=x.team?Math.sin(a.time*4)*n.aim:Un(x.dx*4-x.x*.12,-3.15,3.15);x.team||r.observeShot(M);let _=x.team?n.power:a.charge,b=x.team&&T?T*.091*an(o,{x:0,z:St}):M;g(x,b,x.team?St:0,20+_*14,1.8+_*3.5,T*37)}function m(x,T,M,_){r.reset();let b=_<cn?0:St,C=b===0?1:-1,R=M<0?-1:1,E=x==="banda",D=x==="esquina",O=R*(E?ai:D?ai-.45:4.7),P=E?Un(_,0,St):b+C*(D?.45:5.5),B=x==="arco"?s[T*11]:c(T,{x:O,z:P});a.owner=null,a.charge=0,u=null,Object.assign(o,{x:O,z:P,y:E?1.93:.15,vx:0,vy:0,vz:0,spin:0,wx:0,wz:0});for(let J of s)J.motionTime=J.stride=J.kick=J.speed=0,J.team!==T&&(x==="arco"&&Math.abs(J.x)<20.2&&Math.abs(J.z-b)<16.6&&(J.z=b+C*17),an(J,o)<(E?2:9.15)&&(J.x=O-R*(E?2.5:9.5)));let V=E||D?-R:0,Z=E?0:C;Object.assign(B,{x:O-.47*V,z:P-.47*Z,dx:V,dz:Z});let ee=c(T,o,B);ee.x=R*(E?29:D?26:12),ee.z=E?Un(P+Ds(B)*4,3,St-3):b+C*(D?6:19);let W=E?{x:R*20,z:Un(P+Ds(B)*13,6,St-6)}:{x:R*(D?2:8),z:b+C*(D?10:41)},Q=s.filter(J=>J.team===T&&J.slot&&J!==ee&&J!==B).sort((J,xe)=>an(J,W)-an(xe,W))[0];Object.assign(Q,W),a.active=T?c(0,o):B,D&&l[T].corners++,a.setPiece={type:x,team:T,taker:B,short:ee,long:Q,elapsed:0}}function v(x){let{type:T,taker:M,short:_,long:b}=a.setPiece,C=x?b:_,R=T==="banda",E=an(C,o),D=R?x?15:10:x?28:17,O=R?x?5.8:3.2:x?E*5.35/D:0;a.setPiece=null,i(x?"largo":"pase"),g(M,C.x,C.z,D,O),M.team||(a.active=C)}function S(x){let T=Math.abs(o.x)>ai+.15?(Math.sign(o.x)*(ai+.15)-x.x)/(o.x-x.x):1/0,M=+(o.z>cn),_=o.z<-.15||o.z>St+.15?((M?St+.15:-.15)-x.z)/(o.z-x.z):1/0;if(T===1/0&&_===1/0)return!1;let b=1-a.last.team;if(T+1e-9<_)m("banda",b,o.x,x.z+T*(o.z-x.z));else{let C=x.x+_*(o.x-x.x),R=x.y+_*(o.y-x.y);Math.abs(C)+.15<=3.66&&R+.15<=2.44?(i(M?"golRojo":"golAzul"),a.owner=null,a.goal=Go(o,M,M?St:0),a.goal.hero=a.last.team===M?a.last:c(M,o),a.goal.style=(a.goal.hero.slot+a.score[M])%4,a.score[M]++,a.restart=1-M,a.wait=2):(u!==null&&i("fuera"),m(b===M?"esquina":"arco",b,C,o.z))}return!0}return a.action=(x,T=0)=>{if(a.wait||a.time<=0)return;if(a.setPiece){!a.setPiece.team&&(x==="j"||x==="l")&&v(x==="l");return}let M=a.active;if(x===" "&&(a.owner===M||!a.owner&&an(M,o)<1.32&&o.vy<=0&&o.y<1.2)){u=null;let _=M.speed*.82;g(M,o.x+M.dx,o.z+M.dz,_,4.6),h(M,"Levantada con empeine",.49),o.wx=-M.dz*13,o.wz=M.dx*13;return}a.owner===M?((x==="j"||x==="l")&&y(M,x==="l"),x==="shoot"&&p(M,T)):(!a.owner||a.owner.team)&&(x==="q"&&(a.active=c(0,o,M)),x==="j"&&an(M,o)<2.25&&o.y<1.6&&d(M))},a.step=(x,T,M=x)=>{if(a.time<=0)return;if(a.time=Math.max(0,a.time-M),a.time<1e-8&&(a.time=0),a.wait>0){ko(a.goal,o,x),a.wait=Math.max(0,a.wait-x),a.wait||f(a.restart);return}if(a.setPiece){let E=a.setPiece;E.elapsed+=x,E.team&&E.elapsed>=1.6&&v(E.type!=="banda");return}a.owner&&(l[a.owner.team].possession+=x),a.hold+=x;let _=[c(0,o,a.active),c(1,o)],b=r.cover(a.owner,_[1]);for(let E of s){let D=Ds(E),O=E.team?0:St,P=0,B=0,V=5.6;if(E===a.active&&E.slot)P=T.x,B=T.z,V=T.sprint?9:6.7,T.power&&a.owner===E&&(a.charge=Math.min(1,a.charge+x*1.4));else if(!E.slot)P=Un(o.x*.48+(E.team&&a.last.team===0?r.keeperBias():0),-3,3)-E.x,B=O+D*(Math.abs(O-o.z)<12?2.8:1.4)-E.z,V=E.team?n.keeper:5;else if(E===a.owner){P=-E.x*.4,B=St-O-E.z,V=E.team?n.run:6.1;let ee=r.attack(E,a.hold,B);ee.type==="shoot"?p(E,ee.curve):ee.type==="pass"?y(E,!1,ee.target):a.hold>n.passAfter&&Math.abs(B)>38?(r.reset(),y(E)):ee.burst&&(V+=1.35)}else if(E===b?.marker)P=b.x-E.x,B=b.z-E.z,V=n.press;else if(E===r.receiver)V=0;else if(E===r.runner&&E.z<St-8)P=-E.x*.04,B=1,V=n.run;else if(E===_[E.team]&&a.owner?.team!==E.team)P=o.x-E.x,B=o.z-E.z,V=E.team?n.press:7;else{let[ee,W]=lp[E.slot],Q=Un((o.z-O)*D*.64+W-29,6,St-6);P=Un(ee+o.x*.32,-31,31)-E.x,B=O+Q*D-E.z}let Z=Math.hypot(P,B);if(E.motionTime=Math.max(0,E.motionTime-x),E.kick=Math.max(0,E.kick-x),E.speed=0,Z>.12){E.dx=P/Z,E.dz=B/Z;let ee=Math.min(Z,V*x);E.speed=ee/x,E.x=Un(E.x+E.dx*ee,-ai+.4,ai-.4),E.z=Un(E.z+E.dz*ee,.6,St-.6),E.stride+=ee*2}else E.stride=0}let C=a.owner,R={x:o.x,y:o.y,z:o.z};if(C?cp(o,C,x):$u(o,x),!S(R))if(C){if(!C.slot&&a.hold>.6)C.dx=0,C.dz=Ds(C),y(C,!0);else if(a.hold>.6&&C.slot){let E=s.find(D=>D.team!==C.team&&an(D,o)<(D.slot?.81:1.6));E&&d(E)}}else{let E=s.find(D=>!D.kick&&(!D.slot||o.vy<=0)&&an(D,o)<(D.slot?.88:1.35)&&o.y<(D.slot?1.16:2.1));E&&!E.slot&&u!==null&&E.team!==u&&an(E,o)>.96&&Math.hypot(o.vx,o.vz)>18?(l[E.team].saves++,h(E,"Atajada",1.25),a.last=E,E.kick=.35,u=null,o.vx=(o.x<E.x?-1:1)*14,o.vz*=.36,o.vy=3.5):E?d(E):Math.hypot(o.vx,o.vz)<3&&an(a.active,o)>10&&(a.active=c(0,o))}},a}var Do=[["Transmisi\xF3n",()=>[23,12,17,0,1,7.6,32]],["T\xE1ctica a\xE9rea",()=>[0,29,10,0,0,7.5,43]],["Tras el lanzador",({x:i,z:e})=>[i+1.9,2.25,e+4.5,0,1,5,44]],["Desde el arco",()=>[2.9,1.65,.24,-.45,1.35,11,61]],["Lateral",()=>[-18,2.5,8,0,1.35,8,34]],["A ras de c\xE9sped",()=>[2.1,.31,18.5,-.3,1.45,5,61]],["Gr\xFAa orbital",({time:i})=>{let e=(i/13-.5)*Math.PI*1.22;return[19*Math.sin(e),7,7+19*Math.cos(e),0,1,7,39]}],["Estadio",()=>[226,183,-116,0,12,55,39]],["Porter\xEDa",()=>[9,1.68,-4.25,1.65,1.29,-.7,34]]];var Te=i=>document.querySelector(i),dp=Te("canvas"),is=Te("#menu"),Ni=Te("#back"),Ls=Te("#play"),ih=new Audio("public/ambiente.m4a"),fp=new Uc({canvas:dp,antialias:!0}),hn=new qr,Nn=new Rt(35,16/9,.04,160);hn.background=new _e(10083066);hn.fog=new Xr(13429503,.009);hn.add(new co(16775935,10005142,1.85));var ah=new Ts(16772559,2.15);ah.position.set(-6,10,4);hn.add(ah);var Li=16776174,hp=1197244,zv=16763400,Gv=1382438,{sin:ci,cos:sh,PI:Qi}=Math,Wc=i=>Math.max(0,Math.min(1,i)),Zc=i=>Wc(i)**2*(3-2*Wc(i)),kv=new Mn,Zv=new Mi(.5,16,12),Uo=new Map;function es(i,e,t=0,n=0,s=0){return i.add(e),e.position.set(t,n,s),e}function Ar(i,...e){return es(i,new Ct,...e)}function Lo(i,e,t,n,s,r,o,a,c=kv){Uo.has(e)||Uo.set(e,e.isMaterial?e:new Sn({color:e}));let l=es(i,new Ke(c,Uo.get(e)),t,n,s);return l.scale.set(r,o,a),l}var Ui=(...i)=>Lo(...i,Zv);function Vv(i,e,t,n,s,r,o,a,c="white"){let l=document.createElement("canvas");l.width=512,l.height=128;let u=l.getContext("2d");a&&(u.fillStyle=a,u.fillRect(0,0,512,128)),u.fillStyle=c,u.font="900 102px Arial",u.textAlign="center",u.fillText(e,256,101,475);let h=new nn(l);return h.colorSpace=tt,es(i,new Ke(new pn(r,o),new Mt({map:h,transparent:!0})),t,n,s)}var $i=window.createSponsors(ap),Hv=[...$i.placements.vallas,...$i.placements.estadisticas],rh=Hv.map(i=>{let e=document.createElement("canvas");e.width=960,e.height=240;let t=e.getContext("2d"),n=new nn(e);n.colorSpace=tt,n.anisotropy=Math.min(8,fp.capabilities.getMaxAnisotropy());function s(r){let[o,,,a,c]=i;t.fillStyle="#101e37",t.fillRect(0,0,960,240),t.fillStyle="white",t.fillRect(4,5,952,230),!r||!a?$i.draw(t,[o],5,6,950,228):a/c<1.5?($i.draw(t,i,24,6,240,228),t.fillStyle="#101e37",t.textAlign="center",t.textBaseline="middle",t.font="900 107px Arial",t.fillText(o.toUpperCase(),602,123,640)):$i.draw(t,i,5,6,950,228),n.needsUpdate=!0}return s(!1),{paint:s,material:new Mt({map:n,fog:!1})}}),Oo=rp($i);$i.ready.then(()=>{Oo.paint(),rh.forEach(i=>i.paint(!0)),is.hidden||Er(0,!0)}).catch(i=>console.warn("Vallas con texto provisional",i));function Wv(i,e){let t=e%2?21:14,n=6/i.scale.x,s=new pn(n,1.5);for(let r=0;r<t;r++){let o=rh[(r+e*2)%rh.length];es(i,new Ke(s,o.material),(r-(t-1)/2)*n,.75,-42)}}var Xv=Kf(),qv=[[1647937,1318452],[11536667,14737382]],Yv=[[hp,Li],[zv,hp]],Os=sp();Os.position.z=cn;hn.add(Os);var ch=jf(hn,ai,St);function pp(i){let e=Ar(i);for(let r=-4;r<cn/5;r++)Lo(e,Xv[Math.abs(r%2)],0,-.06,r*5+2.5,100,.1,5);for(let[r,o]of[[40.32,16.5],[18.32,5.5],[ai*2,cn]]){Lo(e,Li,0,0,o,r,.01,.12);for(let a of[-1,1])Lo(e,Li,a*r/2,0,o/2,.12,.01,o)}Lo(e,Li,0,0,0,2*ai,.01,.12),Ui(e,Li,0,0,11,.25,.02,.25);let t=new fr(9.15,.055,5,80,1.84);es(e,new Ke(t,Uo.get(Li)),0,.008,11).rotation.set(Qi/2,0,.65),e.add($f());let n=ep(),s=n.geometry;e.add(n);{let r=e.clone();r.rotation.y=Qi,r.position.z=St,i.add(r);let o=r.children[e.children.indexOf(n)];o.geometry=s.clone();let a=s.attributes.position.array.slice();i.userData.nets=[n,o].map((c,l)=>{c.frustumCulled=!1;let u=c.geometry.attributes.position,h=!1;return d=>{!h&&!d||(wh(a,u.array,d,l?-1:1),u.needsUpdate=!0,h=!!d)}}),es(i,new Ke(new fr(9.15,.063,6,96),Uo.get(Li)),0,.01,cn).rotation.x=Qi/2,Ui(i,Li,0,.01,cn,.38,.02,.38)}for(let r=0;r<4;r++){let o=Ar(i,0,0,cn);r%2===0&&(o.position.z+=r===0?-20:20),o.rotation.y=r*Qi/2,Wv(o,r),Oo.mount(o,r)}}var qc=new Mt({color:1057584,transparent:!0,opacity:.29}),zs=Ar(hn);pp(zs);var Xn;async function jv(){let[i,e,t,...n]=await Promise.all([Io(9,"italy"),Io(2,"italy"),Io(11,"keeper"),...Array.from({length:7},(r,o)=>Io(12+o,"brazil"))]);for(let r of[i,t,...n])zs.add(r.root),Ui(r.root,qc,.15,.012,-.08,.86,.008,.49),r===i&&(r.root.rotation.y=Qi);i.head.geometry.dispose(),i.head.geometry=e.head.geometry;let s=Ar(i.head,0,.043,-.105);for(let r=0;r<8;r++){let o=.084-r*.006;Ui(s,2693394,.009*ci(r*2),-r*.031,-.025-.04*ci(r*.4),o,.067,o)}Ui(s,1322356,0,-.045,-.046,.087,.023,.089),Vv(i.torso,"BAGGIO",0,.409,-.124,.31,.07).rotation.y=Qi,Xn={ten:i,keeper:t,brazil:n,tail:s}}var jt=Ar(hn);Ui(jt,Li,0,0,0,.222,.222,.222);for(let i of["x","y","z"])for(let e of[-1,1])Ui(jt,Gv,0,0,0,.082,.082,.082).position[i]=e*.083;var ts=Ui(hn,qc,0,.02,11,.24,.01,.2);function ln(i,e,t,n,s,r,o){Nn.near=e>100?4:.15,Nn.far=950,Nn.position.set(i,e,t),Nn.lookAt(n,s,r),Nn.fov=o,Nn.updateProjectionMatrix()}var un=Te("#camera");Do.forEach(([i],e)=>un.add(new Option(e+1+" \xB7 "+i,String(e+1))));un.onchange=()=>{is.hidden||Er(0,!0)};document.addEventListener("keydown",i=>{if(Fs.open||Te("#publish").open||i.target.closest("#menu select")||i.altKey||i.ctrlKey||i.metaKey||i.repeat)return;let e=i.key.toLowerCase()==="c";if(!e&&!/^\d$/.test(i.key))return;let t=e?(un.selectedIndex+1)%un.length:Number(i.key);t>=un.length||(i.preventDefault(),un.selectedIndex=t,un.onchange())});function lh(){let i=hn.fog.density;hn.fog.density*=un.selectedIndex===8?.045:.61,fp.render(hn,Nn),hn.fog.density=i}function Er(i,e=!1){e&&Os.userData.setFanKits(Yv),Os.userData.animateFans(i,Zc((i-9)/.8)),Oo.wave(i),ch(i);let t=i-8.46,n=15.85,s=-1.22;if(Xn){let{ten:a,keeper:c,tail:l}=Xn,u=Wc((i-6.46)/2);a.sample(t<0?.55*Wc(i/6.46)+1.15*u:1.7+t);let h=a.pelvis.position.z;s=.01-a.pelvis.position.x-1.77*(1-u),n=19-h+1.49*(1-u),a.pelvis.position.x=a.pelvis.position.z=0,a.root.position.set(s,0,n);let d=Zc((i-10.25)/1.2);a.head.rotation.x+=.06*ci(i*2)+.49*d,a.torso.rotation.x+=.12*d,l.rotation.x=.18*ci(i*12)*ci(Qi*u)-.38*d,c.sample((t+.32)*1.26),c.root.position.x=c.pelvis.position.x*.54}let r=Math.max(0,t);jt.position.set(-1.6*r,.115+8.92*r-4.905*r*r,11-21*r),jt.rotation.set(-24*r,0,0),ts.position.set(jt.position.x,.02,jt.position.z),jt.visible=ts.visible=r<1.59,Xn?.brazil.forEach((a,c)=>{let l=Math.max(0,i-11);a.sample(Math.max(0,i-9.75-c*.054)),a.root.position.set((c-3)*1.68,0,43-c%3*1.6+l*(1.85+c%3*.18));for(let u of[-1,1]){let h=u*ci(l*10+c)*Zc(l*3);a.root.getObjectByName("Muslo"+u).rotation.x+=.66*h,a.root.getObjectByName("Pierna"+u).rotation.x+=.82*Math.max(0,-h)}});let o=Do[un.selectedIndex-1];if(o)ln(...o[1]({x:s,z:n,time:i}));else if(e)ln(-4.3,1.71,19.9,-1.15,1.04,12,31);else if(i<.61)ln(24,13,20,0,.5,7,29);else if(i<4.83)ln(-1.96,1.61,13.06,-1.22,1.39,15.85,24+3*ci(i*.8));else if(i<10.05){let a=Zc((i-7.32)/2.19);ln(24-6*a,13-4*a,20-9*a,0,.61+a,7.75-7.75*a,30-11*a)}else i<11.6?ln(.57,1.77,12.38,s,1.49,n,26):ln(-1.1,1.49,51+(i-11.6)*.9,0,1.23,43+(i-11)*1.85,49);lh()}var Rr;function uh(){be&&(No.hide(),be=null,Xn.keeper.root.scale.x=1,Te("#penalty").hidden=!0,Fo.visible=!1,Xn.brazil.forEach(i=>i.root.visible=!0),zs.userData.nets[0](null)),Jv(),cancelAnimationFrame(Rr),ih.pause(),is.hidden=!1,Ni.hidden=!0,Er(0,!0),Ls.focus()}async function hh(){Ls.disabled=!0,Te("#pens").disabled=!0,Ls.textContent="Cargando\u2026";try{await jv(),is.hidden||Er(0,!0),Ls.textContent="Cinem\xE1tica"}catch(i){console.error(i),Ls.textContent="Reintentar cinem\xE1tica"}finally{Ls.disabled=!1,Te("#pens").disabled=!1}}Ls.onclick=()=>{if(Te("#start").disabled)return;if(!Xn)return hh();is.hidden=!0,Ni.hidden=!1,Ni.focus(),ih.currentTime=0,ih.play().catch(()=>{});let i=performance.now();function e(t){let n=(t-i)/1e3;if(n>=13)return uh();Er(n),Rr=requestAnimationFrame(e)}e(i)};Ni.onclick=uh;document.addEventListener("keydown",i=>{i.key==="Escape"&&is.hidden&&!Fs.open&&!Te("#publish").open&&uh()});Er(0,!0);hh();var Us=Ar(hn),mp=Te("#hud"),Gt=new Set;Us.visible=!1;var Kt=Yf(Te("#fans")),ns=Qf(Te("#narrator"));Te("#narrator").onclick=()=>ns.toggle(Be&&!Ut&&Be.time>0);var Bs=op(hn,ah,qc,Te("#weather"));Te("#weather").onclick=()=>{Be?.time>0&&!Ut&&Bs.toggle()};var Be,Ns,Xc,Ut,Fi,Hc;async function Kv(){let i=Te("#start");i.disabled=!0,Te("#pens").disabled=!0;try{Ns=await Hf(e=>{i.textContent="Cargando "+e+" / 22"})}finally{i.disabled=!1,Te("#pens").disabled=!Xn,i.textContent="\u25B6\u3000Jugar"}pp(Us);for(let e of Ns)Us.add(e.root),Ui(e.root,qc,.17,.005,-.1,.86,.008,.49);Xc=es(Us,new Ke(new so(.29,.45,5),new Mt({color:12384850}))),Xc.rotation.z=Qi}function Jv(){Kt.pause(),ns.stop(),Bs.reset(),Be=null,Gt.clear(),mp.hidden=!0,Us.visible=!1,zs.visible=!0,jt.scale.setScalar(1),ts.scale.set(.24,.01,.2)}function gp(){let{x:i,z:e}=Be.ball;if(un.selectedIndex===8)return ln(...Do[7][1]()),Math.atan2(Nn.position.x,Nn.position.z-cn);if(un.selectedIndex===9){let l=e<cn?0:St,u=l?1:-1,h=Math.abs(e-l)<16;return ln(-u*9,1.68,l+u*4.25,h?-u*1.65:i,1.29,h?l+u*.7:e,h?34:45),Math.atan2(Nn.position.x-i,Nn.position.z-e)}if(Be.goal&&un.selectedIndex===0){let{sign:l,line:u}=Be.goal;return ln(-l*3.6,3.05,u+l*7.6,0,1.1,u+l,43),0}let t=Be.time*.16,n=[[0,18,22],[17,15,9],[0,32,.1],[0,5,9],[0,4,-10],[-21,9,0],[3,1.7,8],[16*ci(t),11,16*sh(t)]],[s,r,o]=n[un.selectedIndex],a=Math.max(-41,Math.min(41,i+s)),c=Math.max(-5,Math.min(St+6,e+o));return ln(a,r,c,i,.55,e,un.selectedIndex===2?51:55),Math.atan2(a-i,c-e)}function Qv(i){let{players:e,active:t,score:n,time:s,wait:r,charge:o}=Be;Us.userData.nets.forEach((h,d)=>h(Be.goal?.side===d?Be.goal.impact:null)),Oo.wave(Be.duration-s),ch(Be.duration-s),Te("#weather").disabled=Ut||!s;for(let h=0;h<e.length;h++){let d=e[h];Ns[h].animate(d,Be,i)}Xc.visible=!r,Xc.position.set(t.x,2.36,t.z);let a=Be.ball;jt.position.set(a.x,a.y,a.z),ts.position.set(a.x,.02,a.z),jt.rotation.set(a.roll,a.yaw,a.turn),Te("#clock").textContent=th(Be),Te("#goals").textContent=n[0]+" \u2013 "+n[1];let c=Be.setPiece,l=c?{banda:"Saque de banda",arco:"Saque de arco",esquina:"Tiro de esquina"}[c.type]+(c.team?" \xB7 Rojo (CPU)":" \xB7 Azul \xB7 J corto / L largo"):"",u=s?Ut?"Pausa \xB7 P para continuar":r?"\xA1GOL! \xB7 PJG SYSTEM":c?l:s>Be.duration-3?"Azul \xB7 Sigue el indicador verde":"":"Final \xB7 "+(n[0]===n[1]?"Empate":n[0]>n[1]?"Ganaste":"Gan\xF3 la CPU")+" \xB7 R para repetir";Te("#banner").style.top=(r||c)&&!Ut&&s?"73%":s>Be.duration-3&&!Ut?"72%":"42%",Te("#banner").hidden=!u,Te("#banner").textContent=u,Te("#power").hidden=!o,Te("#power").value=o,Be.goal&&r<=1.65?qf(Be,Ns,ln):gp();for(let h of Ns)h.detail(Nn);lh()}var $v=new URLSearchParams(location.search).has("rendimiento"),nh=0,Vc=0;function _p(i){$v&&!Ut&&(nh++,i-Vc>=2e3&&(Vc&&console.info(Ns.length+" jugadores \xB7 "+Math.round(nh*1e3/(i-Vc))+" FPS"),Vc=i,nh=0));let e=Math.max(0,(i-Fi)/1e3),t=Math.min(.2,e);if(Fi=i,!Ut&&Be.time>0){let n=gp(),s=(l,u)=>Number(Gt.has(l)||Gt.has(u)),r=s("d","arrowright")-s("a","arrowleft"),o=s("s","arrowdown")-s("w","arrowup"),a={x:r*sh(n)+o*ci(n),z:o*sh(n)-r*ci(n),sprint:Gt.has("shift"),power:Gt.has("k")};Bs.update(t);let c=Be.wait>0;for(Hc+=t*(c?.5:1),c||(Be.time=Math.max(0,Be.time-e));Hc>=1/60;)Be.step(1/60,a,0),Hc-=1/60;ns.update(Be,Bs.raining),Os.userData.animateFans(Be.duration-Be.time,Kt.update(t)),Be.time||Kt.pause()}Qv(Ut||!Be.time?0:t),Rr=requestAnimationFrame(_p)}var oh=Te("#difficulty");oh.onchange=()=>{Te("#strategy").textContent=Wf[oh.value]};oh.onchange();Te("#start").onclick=async()=>{if(cancelAnimationFrame(Rr),!Ns){let i=Te("#menu [role=alert]");i.textContent="";try{await Kv()}catch(e){console.error(e),i.textContent="No se pudo cargar la plantilla. Pulsa Jugar para reintentar.";return}}Os.userData.setFanKits(qv),Bs.reset(),Be=up(i=>{ns.say(i),Kt.react(i)},Number(Te("#duration").value),Te("#difficulty").value),Ut=!1,Gt.clear(),Kt.start(),ns.start(Be.duration),is.hidden=!0,mp.hidden=!1,Ni.hidden=!1,Ni.focus(),zs.visible=!1,Us.visible=!0,jt.visible=ts.visible=!0,jt.scale.setScalar(1.4),ts.scale.set(.336,.01,.28),Fi=performance.now(),Hc=0,_p(Fi)};document.addEventListener("keydown",i=>{if(!Be||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.key.toLowerCase();if(e==="e"&&!i.repeat){i.preventDefault(),vp();return}if(!(Fs.open||Te("#publish").open)&&((e.startsWith("arrow")||e===" ")&&i.preventDefault(),!i.repeat)){if(e==="h"){Te("#fans").click();return}if(e==="n"){Te("#narrator").click();return}if(e==="p"){Ut=!Ut,Ut?(ns.stop(),Kt.pause()):Be.time&&Kt.start(),Gt.clear();return}if(e==="r"&&!Be.time){Te("#start").click();return}if(!Ut){if(e==="t"){Te("#weather").click();return}Gt.add(e),Be.action(e)}}});document.addEventListener("keyup",i=>{let e=i.key.toLowerCase();Be&&!Ut&&Gt.has(e)&&e==="k"&&Be.action("shoot",Number(Gt.has("x"))-Number(Gt.has("z"))),Gt.delete(e)});window.addEventListener("blur",()=>{Gt.clear(),Be&&(Ut=!0,ns.stop(),Kt.pause())});var Fs=Te("#numbers"),xp=!1;function vp(){if(Fs.open){Fs.close();return}if(!Be)return;xp=!Ut&&Be.time>0,Ut=!0,Gt.clear(),Kt.pause(),ns.stop();let[i,e]=Be.stats,t=i.possession+e.possession,n=t?Math.round(100*i.possession/t):null,s=[["Goles",...Be.score],["Posesi\xF3n",n===null?"\u2014":n+"%",n===null?"\u2014":100-n+"%"],["Pases intentados",i.passes,e.passes],["Remates",i.shots,e.shots],["Atajadas",i.saves,e.saves],["Tiros de esquina",i.corners,e.corners]];Te("#statsClock").textContent=th(Be),Te("#numbers tbody").innerHTML=s.map(([r,o,a])=>"<tr><td>"+o+"</td><td>"+r+"</td><td>"+a+"</td></tr>").join(""),Fs.showModal()}Te("#stats").onclick=Te("#closeStats").onclick=vp;Fs.onclose=()=>{xp&&Be&&document.hasFocus()&&(Ut=!1,Fi=performance.now(),Kt.start()),Ni.focus()};var No=Sh(dp,$i,Kt),be=null,Fo=es(zs,new Ke(new ys(.19,.24,40),new Mt({color:12844866,depthTest:!1,side:At})));Fo.visible=!1;Fo.renderOrder=100;var li=Te("#shootPen");function yp(){No.hide(),Te("#penalty").classList.remove("live"),Te("#clipStatus").textContent="",Object.assign(be,{x:0,y:1.15,power:0,charging:!1,elapsed:0,flight:null,reported:!1,finished:!1}),Te("#penPower").hidden=!1,Te("#penInfo").textContent="Flechas o WASD para apuntar \xB7 Mant\xE9n K o el bot\xF3n y suelta",Te("#penSponsor").textContent="Pragmatic + Holistec",li.textContent="Mant\xE9n para tirar",li.disabled=!1,Gt.clear()}Te("#pens").onclick=()=>{if(!Xn)return hh();Te("#start").disabled||(cancelAnimationFrame(Rr),is.hidden=!0,Ni.hidden=!1,Te("#penalty").hidden=!1,Xn.brazil.forEach(i=>i.root.visible=!1),be={count:0,goals:0,time:0},yp(),Ni.focus(),Kt.start(),Fi=performance.now(),Sp(Fi))};function bp(){if(be){if(be.finished){be.count===5&&(be.count=0,be.goals=0),yp();return}be.flight||(be.charging=!0)}}function Mp(){be?.charging&&(be.charging=!1,be.elapsed=-2.6,No.start(),Te("#penalty").classList.add("live"),be.direction=Math.floor(Math.random()*3)-1,be.flight=Ah(be.x,be.y,be.power,be.direction),li.disabled=!0,li.textContent="En juego",Te("#penInfo").textContent="Lanzamiento en curso")}li.onpointerdown=i=>{li.setPointerCapture(i.pointerId),bp()};li.onpointerup=Mp;li.onpointercancel=()=>{be&&(be.charging=!1)};document.addEventListener("keydown",i=>{if(!be||Te("#publish").open||i.ctrlKey||i.metaKey||i.altKey)return;let e=i.key.toLowerCase();(e.startsWith("arrow")||e===" "||e==="enter")&&i.preventDefault(),!i.repeat&&(e==="k"||e===" "||e==="enter"?bp():e==="t"?Bs.toggle():e==="h"?Te("#fans").click():Gt.add(e))});document.addEventListener("keyup",i=>{be&&["k"," ","enter"].includes(i.key.toLowerCase())&&Mp()});window.addEventListener("blur",()=>{be&&(be.charging=!1)});function Sp(i){let e=Math.min(.1,(i-Fi)/1e3);Fi=i;let{ten:t,keeper:n}=Xn;be.time+=e;let s=be.flight;if(s)be.elapsed+=e;else{let c=(l,u)=>Number(Gt.has(l)||Gt.has(u));be.x=on.clamp(be.x+e*3.5*(c("d","arrowright")-c("a","arrowleft")),-4,4),be.y=on.clamp(be.y+e*2*(c("w","arrowup")-c("s","arrowdown")),.19,2.7),be.charging&&(be.power=Math.min(1,be.power+e*.82))}let r=Math.max(0,be.elapsed);if(t.sample(Math.min(4.1,r)),t.root.position.set(.01,0,19),n.sample(be.direction&&r>1.43?Math.min(1.9,(r-1.43)*1.35):0),n.root.scale.x=s&&be.direction?be.direction:1,n.root.position.x=(be.direction||0)*n.pelvis.position.x*.54,s&&r>1.7){r-e<=1.7&&Kt.react("tiro");for(let c=Math.min(e,r-1.7);c>0;c-=1/120)s.step(Math.min(c,1/120));s.result&&!be.reported&&(be.reported=!0,be.resultAt=r,be.count++,s.goal?(be.goals++,Kt.react("golAzul")):s.result==="Atajado"&&Kt.react("atajada"),Te("#penSponsor").textContent=s.goal?"\xA1GOL! \xB7 PJG SYSTEM":s.result,Te("#penInfo").textContent="Benchips \xB7 "+s.kmh+" km/h \xB7 "+Math.round(be.power*100)+" % \xB7 "+(s.zone||s.result),Te("#penPower").hidden=!0),be.reported&&r>be.resultAt+2.65&&!be.finished&&(No.stop(!!s.goal),be.finished=!0,li.disabled=!1,li.textContent=be.count===5?"Nueva serie \xB7 Enter":"Siguiente penal \xB7 Enter")}Te("#penPower progress").value=be.power,Te("#penScore").textContent="Penales "+be.count+"/5 \xB7 Goles "+be.goals,Fo.visible=!s,Fo.position.set(be.x,be.y,.05);let o=s?.b??{x:0,y:.15,z:11};jt.visible=ts.visible=!0,jt.scale.setScalar(1.35),jt.position.set(o.x,o.y,o.z),ts.position.set(o.x,.02,o.z),jt.rotation.x=(o.z-11)*5,zs.userData.nets[0](s?.goal?.impact),Bs.update(e),Os.userData.animateFans(be.time,Kt.update(e)),Oo.wave(be.time),ch(be.time);let a=Do[un.selectedIndex-1];be.elapsed<0?ln(0,13,18+be.elapsed*2,0,18,-33,34):a?ln(...a[1]({x:.01-t.pelvis.position.x,z:19-t.pelvis.position.z,time:be.time})):ln(-2.6,3.1,21.5,0,.7,5,33),lh(),s&&No.draw(be,i),Rr=requestAnimationFrame(Sp)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
