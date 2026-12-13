{
const D = {"kind": "it", "stages": [["Pengumpulan berkas", "Upload berkas pendaftaran lewat link resmi.", false], ["Lolos berkas", "Diumumkan lewat Instagram TaxLab dan grup WhatsApp calon asisten.", false], ["Tes pengetahuan", "Perpajakan dasar + Tech Challenge. Materinya masih dikunci sampai hari-H.", true], ["Hasil tes pengetahuan", "Pengumuman hasil seleksi tertulis.", false], ["Tes design & wawancara", "Tes design, lanjut wawancara.", false], ["Hasil wawancara 1", "Pengumuman seleksi tahap dua.", false], ["Wawancara staff", "Tanya jawab bareng Staff Lab.", false], ["Final asisten & IT", "Pengumuman akhir Oprec 2027/2028.", false]]};
let onScene = false, sc = null;
const ltb = document.getElementById('ltb');

// layar sempit / HP berdiri: layout responsif; layar lebar: slide 16:9 yang diskalakan
const mq=matchMedia('(max-width: 820px), (max-aspect-ratio: 1/1)');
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
{const ds=[...document.querySelectorAll('.sk details')];ds.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)ds.forEach(o=>{if(o!==d)o.open=false;});}));}
// mode ringan: pohon hierarki tahap
const sec=document.querySelector('section.al'),tks=document.getElementById('tks');
tks.innerHTML=D.stages.map(()=>'<i></i>').join('');
const G=[['Administrasi',[0,1]],['Tes pengetahuan',[2,3]],['Tes keahlian & wawancara',[4,5]],['Tahap akhir',[6,7]]];
document.getElementById('tree').innerHTML='<p class="root">Alur seleksi · 8 tahap</p><div class="bus"></div><div class="cols">'+
 G.map(g=>'<div class="col"><p class="gp">'+g[0]+'</p><div class="ch">'+g[1].map(i=>{const s=D.stages[i];
  return '<div class="it'+(s[2]?' lk':'')+'"><span>Tahap '+(i+1)+'</span><b>'+s[0]+'</b><p>'+s[1]+'</p></div>';}).join('')+'</div></div>').join('')+
 '</div><p class="nt">Jadwal tiap tahap diumumkan menyusul.</p>';
const isLite=()=>sec.classList.contains('lo');
function setLite(on){sec.classList.toggle('lo',on);ltb.textContent=on?'Mode 3D':'Mode ringan';check(Reveal.getCurrentSlide());}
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
