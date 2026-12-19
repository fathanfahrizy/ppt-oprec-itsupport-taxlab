{
const D = {"kind": "it", "stages": [["Pengumpulan berkas", "Upload berkas pendaftaran lewat link resmi.", false], ["Lolos berkas", "Diumumkan lewat Instagram TaxLab dan grup WhatsApp calon asisten.", false], ["Tes pengetahuan", "Perpajakan dasar, soal IT sesuai skill yang dibutuhkan, dan tes Excel.", false], ["Hasil tes pengetahuan", "Pengumuman hasil seleksi tertulis.", false], ["Tes design dan wawancara asisten", "Tes design, lanjut wawancara.", false], ["Hasil tes design dan wawancara asisten", "Pengumuman hasil tes design dan wawancara.", false], ["Wawancara staff", "Tanya jawab bareng Staff Lab.", false], ["Final asisten & IT", "Pengumuman akhir Oprec 2027.", false]]};
let onScene = false, sc = null;
const ltb = document.getElementById('ltb');

// layar sempit / HP berdiri: layout responsif; layar lebar: slide 16:9 yang diskalakan
const mq=matchMedia('(max-width: 820px), (max-aspect-ratio: 1/1), (max-height: 520px)');
const isMob=()=>mq.matches;document.documentElement.classList.toggle('mob',isMob());
Reveal.initialize({disableLayout:isMob(),fragments:!isMob(),hash:false,history:false,width:1600,height:900,margin:.04,center:false,controls:true,progress:true,
  transition:'fade',backgroundTransition:'fade',
  keyboardCondition:e=>!(onScene && /^Key[WASD]$/.test(e.code))});

const onMq=()=>{document.documentElement.classList.toggle('mob',isMob());Reveal.configure({disableLayout:isMob(),fragments:!isMob()});Reveal.layout();};
mq.addEventListener?mq.addEventListener('change',onMq):mq.addListener(onMq);
// guilloche rosette (pola uang kertas)
{const svg=document.querySelector('.rose');if(svg){let h='';
 for(let k=0;k<18;k++){const R=230,r=63+k*1.3,d=120+k*4,rot=k*Math.PI/36;let p=[];
  for(let t=0;t<=Math.PI*2*21;t+=.04){const x=(R-r)*Math.cos(t)+d*Math.cos((R-r)/r*t),y=(R-r)*Math.sin(t)-d*Math.sin((R-r)/r*t);
   p.push((x*Math.cos(rot)-y*Math.sin(rot)).toFixed(1)+','+(x*Math.sin(rot)+y*Math.cos(rot)).toFixed(1));}
  h+='<polyline points="'+p.join(' ')+'"/>';}
 svg.innerHTML=h;}}

// QR
try{const q=qrcode(0,'M');q.addData('https://bit.ly/OprecTaxlab2027');q.make();
 document.getElementById('qr').innerHTML=q.createSvgTag({cellSize:8,margin:0,scalable:true});}catch(e){}

// checklist berkas
{const bs=[...document.querySelectorAll('.ck')],cn=document.getElementById('cn'),st=document.getElementById('stamp');
 bs.forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));
  const n=bs.filter(x=>x.dataset.req==='1'&&x.classList.contains('on')).length;cn.textContent=n;st.classList.toggle('on',n===6);const dv=document.getElementById('drv');dv.classList.toggle('on',n===6);dv.tabIndex=n===6?0:-1;}));}

// skill: cuma satu yang terbuka sekaligus supaya tetap muat di slide
for(const sel of ['.sk details','.pg details']){const ds=[...document.querySelectorAll(sel)];ds.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)ds.forEach(o=>{if(o!==d)o.open=false;});}));}


// slide "Tax Laboratory itu apa sih?": pilih prodi
{const cs=[...document.querySelectorAll('.ab .pc')],ps=[...document.querySelectorAll('.ab .pp2')];
 cs.forEach(c=>c.addEventListener('click',()=>{cs.forEach(x=>{const on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});ps.forEach(p=>p.classList.toggle('on',p.dataset.k===c.dataset.k));}));}
// poster gantung: goyang pelan, drag buat muter, klik buat balik
{const stg=document.getElementById('stg'),hg=document.getElementById('hg'),bk=document.getElementById('pbk'),pg=stg&&stg.closest('section');
 if(stg){try{const q=qrcode(0,'M');q.addData('https://bit.ly/OprecTaxlab2027');q.make();document.getElementById('qr2').innerHTML=q.createSvgTag({cellSize:6,margin:0,scalable:true});}catch(e){}
 const END=new Date('2026-12-26T23:59:00+07:00').getTime(),el=k=>document.getElementById(k),p2=v=>String(v).padStart(2,'0');let lastS=-1;
 function tick(){const ms=END-Date.now();if(ms<=0){bk.classList.add('over');return;}const t=Math.floor(ms/1000);if(t===lastS)return;lastS=t;
  el('cdD').textContent=p2(Math.floor(t/86400));el('cdH').textContent=p2(Math.floor(t%86400/3600));el('cdM').textContent=p2(Math.floor(t%3600/60));el('cdS').textContent=p2(t%60);}
 let ry=0,vel=0,target=null,drag=null,moved=0,run=false;
 stg.addEventListener('pointerdown',e=>{drag={x:e.clientX,id:e.pointerId};moved=0;target=null;vel=0;stg.classList.add('dg');try{stg.setPointerCapture(e.pointerId);}catch(_){}});
 stg.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;drag.x=e.clientX;moved+=Math.abs(dx);ry+=dx*.6;vel=dx*.6;});
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;drag=null;stg.classList.remove('dg');if(moved<6)target=Math.round(ry/180)*180+180;};
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>stg.addEventListener(t,up));
 function frame(t){if(!run)return;tick();
  if(!drag){if(target!==null){ry+=(target-ry)*.12;if(Math.abs(target-ry)<.3){ry=target;target=null;}}
   else{ry+=vel;vel*=.92;if(Math.abs(vel)<.15){vel=0;const snap=Math.round(ry/180)*180;ry+=(snap-ry)*.06;}}}
  const sw=Math.sin(t/900)*2.2,tw=drag||target!==null||Math.abs(vel)>.15?0:Math.sin(t/1300)*7;
  hg.style.transform='rotateZ('+sw+'deg) rotateY('+(ry+tw)+'deg)';requestAnimationFrame(frame);}
 const chk=()=>{const on=Reveal.getCurrentSlide()===pg;if(on&&!run){run=true;requestAnimationFrame(frame);}else if(!on)run=false;};
 Reveal.on('ready',chk);Reveal.on('slidechanged',chk);}}
// mode ringan: pohon hierarki tahap
const sec=document.querySelector('section.al'),tks=document.getElementById('tks');
tks.innerHTML=D.stages.map(()=>'<i></i>').join('');
const IC=['<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 13l2 2 4-4"/>','<path d="M5 3h10l4 4v14H5z"/><circle cx="12" cy="13" r="3.5"/><path d="M10.5 13l1 1 2-2"/>','<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>','<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V2.5h6V4"/><path d="M8.5 10h7M8.5 14h7M8.5 18h4"/>','<rect x="3" y="3" width="13" height="9" rx="1"/><circle cx="17" cy="15" r="2.5"/><path d="M12.5 22c0-2.6 2-4.5 4.5-4.5s4.5 1.9 4.5 4.5"/><path d="M7 16l3-4"/>','<path d="M6 3h9l4 4v14H6z"/><circle cx="12.5" cy="11" r="2.5"/><path d="M8.5 18c.6-2 2.1-3 4-3s3.4 1 4 3"/>','<path d="M4 4h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>','<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'];
const RD='M0 300 C 160 300 170 225 335 225 S 505 375 670 375 S 840 225 1005 225 S 1175 375 1340 340 L 1380 320';
const tree=document.getElementById('tree');
tree.innerHTML='<svg class="rw" viewBox="0 0 1380 580" preserveAspectRatio="none" aria-hidden="true"><path class="road" d="'+RD+'"/><path class="mid" d="'+RD+'"/><g id="cns"></g></svg>'+
 D.stages.map((s,i)=>{const top=i%2===0,k=i>>1,x=top?k*335:120+k*335;
  return '<div class="c'+(s[2]?' lk':'')+'" style="left:'+x+'px;'+(top?'top:0':'bottom:0')+'" data-i="'+i+'"><div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+IC[i]+'</svg><span class="no">'+(i+1)+'</span></div><b>'+s[0]+'</b><p>'+s[1]+'</p></div>';}).join('');
function wire(){const p=tree.querySelector('.road'),g=document.getElementById('cns');if(!p||!tree.offsetHeight)return;const L=p.getTotalLength();let h='';
 tree.querySelectorAll('.c').forEach(c=>{const x=c.offsetLeft+60,top=c.offsetTop<200;let best=null;
  for(let l=0;l<=L;l+=4){const q=p.getPointAtLength(l);if(!best||Math.abs(q.x-x)<Math.abs(best.x-x))best=q;}
  const y1=top?c.offsetTop+c.offsetHeight:c.offsetTop,y2=top?best.y-24:best.y+24;
  h+='<line class="cn" x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+y2+'"/>';});g.innerHTML=h;}
const isLite=()=>sec.classList.contains('lo');
function setLite(on){sec.classList.toggle('lo',on);ltb.textContent=on?'Mode 3D':'Mode ringan';if(on)requestAnimationFrame(wire);check(Reveal.getCurrentSlide());}
ltb.addEventListener('click',e=>{e.stopPropagation();setLite(!isLite());ltb.blur();});
if(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0)sec.classList.add('touch');
const joy={x:0,y:0};
{const base=document.getElementById('joy'),kn=document.getElementById('knob');let id=null;
 const mv=e=>{const r=base.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}
  joy.x=dx;joy.y=-dy;const k=r.width/base.offsetWidth;const tr=base.offsetWidth*.29;kn.style.transform='translate('+(dx*tr)+'px,'+(dy*tr)+'px)';};
 const up=()=>{id=null;joy.x=joy.y=0;kn.style.transform='';};
 base.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();id=e.pointerId;try{base.setPointerCapture(id);}catch(_){}mv(e);});
 base.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e);});
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>base.addEventListener(t,e=>{if(e.pointerId===id)up();}));}

const fail=()=>{sec.classList.add('lo');ltb.textContent='Mode 3D';onScene=false;};
let loading=null;
function add(src){return new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=no;document.head.appendChild(e);});}
// Three.js + scene baru dimuat saat mendekati slide 3D, jadi deck terbuka lebih cepat
function loadScene(){if(!loading)loading=add('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js').then(()=>add('js/scene.js'));return loading;}
const alurIdx=[...document.querySelectorAll('.slides>section')].indexOf(sec);
function check(s){onScene=!!s&&s.classList.contains('al')&&!isLite();
 if(Reveal.getIndices().h>=alurIdx-1)loadScene().catch(()=>{});
 if(!onScene){if(sc)sc.stop();return;}
 if(sc){sc.start();return;}
 loadScene().then(()=>{if(!sc){try{sc=window.initScene();}catch(e){console.error(e);fail();return;}}if(onScene)sc.start();}).catch(fail);}
Reveal.on('ready',e=>check(e.currentSlide));Reveal.on('slidechanged',e=>check(e.currentSlide));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&sc)sc.stop();else check(Reveal.getCurrentSlide());});


window.APP={D,tks,joy,get onScene(){return onScene;}};
}
