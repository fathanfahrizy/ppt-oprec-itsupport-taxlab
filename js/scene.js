window.initScene=(function(){
const {D,tks,joy}=APP;
function tex(lines,o){const c=document.createElement('canvas');c.width=1024;c.height=576;const g=c.getContext('2d');
 g.fillStyle=o.bg;g.fillRect(0,0,1024,576);
 g.fillStyle=o.acc;g.font='600 44px Inter, sans-serif';g.fillText(lines[0],64,100);
 if(o.lock){g.strokeStyle='#f7941d';g.lineWidth=22;g.beginPath();g.arc(512,250,70,Math.PI,0);g.stroke();g.fillStyle='#f7941d';g.fillRect(412,250,200,150);
  g.fillStyle=o.bg;g.beginPath();g.arc(512,310,20,0,7);g.fill();g.fillRect(504,315,16,45);
  g.fillStyle='#f4efe7';g.font='800 64px "Schibsted Grotesk", sans-serif';g.textAlign='center';g.fillText('Tech Challenge',512,490);}
 else{g.fillStyle=o.ink;g.font='800 84px "Schibsted Grotesk", sans-serif';let y=230,w='',out=[];
  lines[1].split(' ').forEach(x=>{if(g.measureText(w+x).width>820){out.push(w);w='';}w+=x+' ';});out.push(w);
  out.forEach(l=>{g.fillText(l.trim(),64,y);y+=92;});
  if(lines[2]){g.fillStyle=o.acc;g.font='900 200px "Schibsted Grotesk", sans-serif';g.textAlign='right';g.fillText(lines[2],975,530);}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}

function initScene(){
 const T=THREE,wrap=document.getElementById('stage3d');
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.25));wrap.appendChild(ren.domElement);
 const scene=new T.Scene();scene.background=new T.Color(0x2b0d4f);scene.fog=new T.Fog(0x2b0d4f,12,55);
 const cam=new T.PerspectiveCamera(62,16/9,.05,120);cam.rotation.order='YXZ';
 const fit=()=>{const w=wrap.clientWidth||1600,h=wrap.clientHeight||900;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?80:62;cam.updateProjectionMatrix();};fit();
 const ro=new ResizeObserver(fit);ro.observe(wrap);
 scene.add(new T.HemisphereLight(0xfff3e4,0x4a2380,2.2));const dl=new T.DirectionalLight(0xffffff,1.3);dl.position.set(3,8,5);scene.add(dl);
 const M=(c,e)=>new T.MeshStandardMaterial({color:c,roughness:.85,emissive:e||0});
 const B=(par,w,h,d,m,x,y,z)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);par.add(b);return b;};
 const SP=5.4,Z0=-3,zLast=Z0-7*SP,zFin=zLast-6,zEnd=zFin-4,L=4-zEnd,zc=(4+zEnd)/2;
 const fl=new T.Mesh(new T.PlaneGeometry(12,L),M(0x2e1052));fl.rotation.x=-Math.PI/2;fl.position.z=zc;scene.add(fl);
 for(let z=4;z>zEnd;z-=1.5)B(scene,12,.005,.03,M(0x3d1868),0,.003,z);
 B(scene,.05,.006,L-6,M(0xf7941d,0x7a3f00),0,.004,zc+3);
 [-6,6].forEach(x=>B(scene,.2,4.2,L,M(0x33115a),x,2.1,zc));B(scene,12,4.2,.2,M(0x33115a),0,2.1,zEnd);
 for(let z=2;z>zEnd+2;z-=4)B(scene,.5,.06,2.4,M(0xfff1dd,0xffe9cc),0,4.15,z);
 const mPa=M(0xf4efe7),mOr=M(0xf7941d),mPu=M(0x3a1466),mDk=M(0x1a0830),mLed=M(0xf7941d,0xf7941d);
 const plane=(par,w,h,map,x,y,z)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));p.position.set(x,y,z);par.add(p);return p;};
 const st=D.stages.map((s,i)=>{const side=i%2?1:-1,g=new T.Group();g.position.set(side*4.5,0,Z0-i*SP);g.rotation.y=side<0?1.15:-1.15;scene.add(g);
  const lk=!!s[2],label=(D.kind==='it'?'Meja ':'Loket ')+(i+1);
  if(D.kind==='loket'){
   B(g,2.8,1.1,1.1,mPa,0,.55,0);B(g,2.9,.06,1.2,mOr,0,1.13,0);B(g,3.2,3.1,.12,mPu,0,1.55,-.95);
   plane(g,2.5,1.4,tex([label,s[0],String(i+1)],{bg:'#2b0d4f',ink:'#f4efe7',acc:'#f7941d'}),0,2.3,-.86);
  }else{
   B(g,2.6,.07,1.2,mPa,0,.8,0);[-1.2,1.2].forEach(x=>B(g,.06,.78,1.1,mPu,x,.39,0));
   B(g,.5,.05,.35,mDk,0,.86,-.3);B(g,.08,.4,.08,mDk,0,1.06,-.32);B(g,1.8,1.06,.08,mDk,0,1.75,-.32);
   plane(g,1.66,.94,tex([label,s[0],String(i+1)],{bg:lk?'#12061f':'#1d0c33',ink:'#f4efe7',acc:'#f7941d',lock:lk}),0,1.75,-.27);
   B(g,.9,.03,.3,mDk,0,.85,.22);B(g,.25,.85,.5,mDk,.9,.43,-.15);B(g,.02,.3,.02,mLed,.9,.5,.11);
   if(i%2===0){B(g,.7,2.2,.7,mDk,-1.95,1.1,-.2);for(let k=0;k<6;k++)B(g,.4,.03,.02,mLed,-1.95,.5+k*.28,.16);}
  }
  return {z:Z0-i*SP,s,i};});
 // area finish
 const ring=new T.Mesh(new T.CircleGeometry(1.6,64),new T.MeshBasicMaterial({color:0xf7941d,transparent:true,opacity:.35}));ring.rotation.x=-Math.PI/2;ring.position.set(0,.01,zFin);scene.add(ring);
 const rim=new T.Mesh(new T.RingGeometry(1.55,1.7,64),new T.MeshBasicMaterial({color:0xf7941d}));rim.rotation.x=-Math.PI/2;rim.position.set(0,.012,zFin);scene.add(rim);
 [-2.2,2.2].forEach(x=>B(scene,.18,3.4,.18,mOr,x,1.7,zFin));B(scene,4.6,.18,.18,mOr,0,3.4,zFin);
 plane(scene,3.6,2.02,tex(['Finish','Lanjut ke pendaftaran',''],{bg:'#2b0d4f',ink:'#f4efe7',acc:'#f7941d'}),0,1.95,zEnd+.12);

 const card=document.getElementById('card'),hint=document.getElementById('hint'),ticks=[...tks.children],cv=ren.domElement;
 const keys={};let yaw=0,pitch=-.04,run=false,last=0,drag=null,moved=false,cur=-2,done=false;
 const reset=()=>{cam.position.set(0,1.65,3.5);yaw=0;pitch=-.04;done=false;cur=-2;};reset();
 // pakai e.code (tidak terpengaruh Shift/Caps/layout) + catat waktu terakhir tombol terdeteksi
 const KC={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d'},seen={};
 const clear=()=>{for(const k in keys)keys[k]=0;};
 const kd=e=>{const k=KC[e.code];if(!k)return;if(e.metaKey||e.ctrlKey||e.altKey){clear();return;}
  if(APP.onScene){if(!keys[k])seen[k]=performance.now();keys[k]=1;e.preventDefault();}};
 const ku=e=>{const k=KC[e.code];if(k)keys[k]=0;if(e.key==='Meta'||e.key==='Control'||e.key==='Alt')clear();};
 addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);document.addEventListener('keyup',ku,true);
 addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);addEventListener('contextmenu',clear);
 // pengaman: kalau keyup hilang, tombol dianggap lepas 10 detik setelah mulai ditekan
 const watchdog=t=>{for(const k in keys)if(keys[k]&&t-(seen[k]||0)>10000)keys[k]=0;};
 const end=()=>{drag=null;wrap.classList.remove('dg');};
 cv.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;e.preventDefault();drag={x:e.clientX,y:e.clientY,id:e.pointerId};wrap.classList.add('dg');try{cv.setPointerCapture(e.pointerId);}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(e.pointerType==='mouse'&&!e.buttons){end();return;}yaw-=(e.clientX-drag.x)*.0045;pitch=Math.max(-.6,Math.min(.5,pitch-(e.clientY-drag.y)*.003));drag={x:e.clientX,y:e.clientY,id:e.pointerId};});
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>cv.addEventListener(t,e=>{if(drag&&e.pointerId===drag.id)end();}));
 function show(n,t,d,c){document.getElementById('cn2').textContent=n;document.getElementById('ct').textContent=t;document.getElementById('cd').textContent=d;card.className='card on '+(c||'');}
 function frame(t){if(!run)return;const dt=Math.min(.05,(t-(last||t))/1000);last=t;watchdog(performance.now());
  const dz=v=>Math.abs(v)<.15?0:v,f=Math.max(-1,Math.min(1,(keys.w||0)-(keys.s||0)+dz(joy.y))),sd=Math.max(-1,Math.min(1,(keys.d||0)-(keys.a||0)+dz(joy.x)));
  if(f||sd){if(!moved){moved=true;hint.style.opacity=.35;}
   const sp=4.2*dt,sy=Math.sin(yaw),cy=Math.cos(yaw);
   cam.position.x+=(-sy*f+cy*sd)*sp;cam.position.z+=(-cy*f-sy*sd)*sp;}
  cam.position.x=Math.max(-2.3,Math.min(2.3,cam.position.x));cam.position.z=Math.max(zFin-1.5,Math.min(4,cam.position.z));
  cam.position.y=1.65+((f||sd)?Math.sin(t/140)*.02:0);cam.rotation.set(pitch,yaw,0);
  ring.material.opacity=.25+.15*Math.sin(t/300);
  const pz=cam.position.z;
  if(Math.abs(pz-zFin)<1.6&&Math.abs(cam.position.x)<1.6){if(!done){done=true;show('Finish','Semua tahap udah kamu lewati','Lanjut ke cara daftar…','fin');setTimeout(()=>{if(APP.onScene)Reveal.next();},700);}}
  else{let best=-1,bd=2.7;st.forEach(o=>{const d=Math.abs(o.z-pz);if(d<bd){bd=d;best=o.i;}});
   if(best<0&&pz<zLast-2.7)best=8;
   if(best!==cur){cur=best;if(best<0)card.className='card';else if(best===8)show('Finish di depan','Masuk lingkaran oranye','Langsung lanjut ke slide berikutnya.','fin');
    else{const s=st[best].s;show('Tahap '+(best+1)+' dari 8',s[0],s[1],s[2]?'lk':'');ticks[best].classList.add('v');}}}
  ren.render(scene,cam);requestAnimationFrame(frame);}
 return {start(){if(run)return;if(done||cam.position.z<zFin+3)reset();run=true;last=0;requestAnimationFrame(frame);},stop(){run=false;end();joy.x=joy.y=0;for(const k in keys)keys[k]=0;}};
}
return initScene;
})();
