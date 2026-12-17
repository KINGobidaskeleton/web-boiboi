/*! Tóc Mây · mục sản phẩm 3D — module nhúng (Three.js r128)
 *  Dùng: <section id="tm3d"></section> + tm3d.css + three.js & các module hậu kỳ + tm3d-data.js + tm3d.js
 *  Tuỳ chọn: window.TM3D_BASE = đường dẫn thư mục chứa assets/ (mặc định: cùng thư mục với tm3d.js)
 */
(function(){
const SCRIPT_DIR=((document.currentScript&&document.currentScript.src)||'').replace(/[^/]*$/,'');
const BASE=window.TM3D_BASE!==undefined?window.TM3D_BASE:SCRIPT_DIR;
const A=s=>/^(https?:|data:|blob:|\/)/.test(s)?s:BASE+s;
function boot(){
const root=document.getElementById('tm3d');if(!root||root.dataset.tmReady)return;root.dataset.tmReady='1';root.classList.add('tm3d');
const SOLO=document.documentElement.classList.contains('tm-solo');
root.innerHTML=`<div class="tm-loader" id="tm-loader"><div><img src="${A('assets/logo.svg')}" alt="">Đang chuẩn bị khu vườn<i></i></div></div>
<canvas id="tm-gl"></canvas>


<div class="tm-ui tm-top">
  <div class="tm-brand"><img src="${A('assets/logo.svg')}" alt="">TÓC MÂY</div>
  <button class="tm-pill" id="tm-btnAll">Xem tất cả</button>
</div>
<div class="tm-ui tm-hero" id="tm-hero">
  <small>Sản phẩm</small>
  <h1>Mềm như mây, <b>tự tin</b> như bạn.</h1>
  <p>Một khu vườn anh đào, mười hai sản phẩm, từ bình minh tới khi đèn lồng thắp sáng. Cuộn để dạo bước.</p>
  <div class="tm-hint"><i></i><span class="tm-hint-t">Cuộn để bắt đầu</span></div>
</div>


<div class="tm-ui tm-card" id="tm-card">
  <div class="tm-num"><span id="tm-cNum">01</span><sup id="tm-cTot">/ 12</sup></div>
  <div class="tm-cat" id="tm-cCat"></div>
  <h2 id="tm-cName"></h2>
  <p class="d" id="tm-cDesc"></p>
  <div class="tm-tags" id="tm-cTags"></div>
  <div class="tm-meta" id="tm-cMeta"></div>
  <div class="tm-sw" id="tm-cSw"></div>
  <div class="tm-det"><div class="tm-det-h"><span id="tm-dLab">Ảnh</span><span class="tm-dnav"><button id="tm-dPrev" aria-label="Ảnh trước">‹</button><button id="tm-dNext" aria-label="Ảnh sau">›</button></span></div><b class="tm-dcap" id="tm-dCap"></b><div class="tm-thumbs" id="tm-cTh"></div></div>
  <div class="tm-row"><div class="tm-price" id="tm-cPrice"></div><button class="tm-cta" id="tm-cBtn">Xem chi tiết</button></div>
</div>
<div class="tm-ui tm-rail" id="tm-rail"></div>
<div class="tm-ui tm-chips" id="tm-chips"></div>
<div class="tm-ui tm-count" id="tm-count"><div id="tm-cnt"></div><div class="tm-shot"><i></i><span id="tm-shotl"></span></div></div>
<div class="tm-ui tm-note" id="tm-note">Cuộn: đổi sản phẩm · ‹ › hoặc ← →: xem ảnh khác</div>
<div class="tm-ui tm-toast" id="tm-toast">Bản mẫu: nút này sẽ mở hộp chi tiết sản phẩm có sẵn của web.</div>


<div id="tm-ov"><button class="tm-pill" id="tm-ovClose">Đóng ✕</button><h3>Tất cả <b>sản phẩm</b></h3><div class="tm-grid" id="tm-grid"></div></div>

<button class="tm-pbtn" id="tm-pPrev" aria-label="Ảnh trước"><span>‹</span></button><button class="tm-pbtn" id="tm-pNext" aria-label="Ảnh sau"><span>›</span></button>
<button class="tm-q" id="tm-q" title="Chất lượng đồ họa">Tự động</button>`;

const PRODUCTS=(window.TM3D_PRODUCTS||[]).map(p=>Object.assign({},p,{src:A(p.src),sets:Object.fromEntries(Object.entries(p.sets).map(([k,v])=>[k,v.map(A)]))}));
const SWATCH={chestnut:'#8a4b2f',honey:'#c99a4b',plumBrown:'#6b3a42',brownDark:'#3b2a22',black:'#1c1717',silver:'#b9bcc4',roseAsh:'#c39a9a',wine:'#6e1f33'};
const COLOR_VI={chestnut:'Hạt dẻ',honey:'Mật ong',plumBrown:'Nâu mận',brownDark:'Nâu đậm',black:'Đen',silver:'Bạc',roseAsh:'Hồng tro',wine:'Đỏ rượu'};
const N=PRODUCTS.length;
const $=id=>document.getElementById('tm-'+id);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MOBILE=matchMedia('(max-width:780px)').matches||/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
let NAV=()=>{},SETCOLOR=()=>{};
const money=n=>n.toLocaleString('vi-VN')+'₫';

/* ===== Điều hướng từng bước: mỗi lần cuộn = 1 sản phẩm; ảnh chi tiết đổi bằng tay ===== */
$('cTot').textContent='/ '+String(N).padStart(2,'0');
function detailList(i){const p=PRODUCTS[i];return p.sets[chosen[p.id]]||p.sets._;}
const detIdx=PRODUCTS.map(()=>0);
let stop=-1,journey=null,queued=null;           /* stop = -1 là màn mở đầu */
function goTo(i){NAV(i);}
function setDetail(j){const i=stop;if(i<0||journey)return;const n=detailList(i).length;detIdx[i]=((j%n)+n)%n;}
const nextImg=d=>setDetail(detIdx[Math.max(0,stop)]+d);

/* ---------- UI ---------- */
const rail=$('rail'),grid=$('grid'),chips=$('chips');
PRODUCTS.forEach((p,i)=>{
  const b=document.createElement('button');b.setAttribute('aria-label',p.name);b.onclick=()=>goTo(i);rail.appendChild(b);
  const g=document.createElement('button');g.className='tm-gc';
  g.innerHTML=`<img src="${p.src}" alt="${p.name}" loading="lazy"><div><b>${p.name}</b><span>${p.cat}</span><em>${money(p.price)}</em></div>`;
  g.onclick=()=>{if(parent!==window){parent.postMessage({type:'tocmay:menu3d-open',id:p.id},location.origin);return;}$('ov').classList.remove('open');goTo(i);};grid.appendChild(g);
});
[...new Set(PRODUCTS.map(p=>p.cat))].forEach(c=>{
  const first=PRODUCTS.findIndex(p=>p.cat===c),cnt=PRODUCTS.filter(p=>p.cat===c).length;
  const b=document.createElement('button');b.textContent=`${c} · ${cnt}`;b.dataset.c=c;b.onclick=()=>goTo(first);chips.appendChild(b);
});
$('btnAll').onclick=()=>$('ov').classList.add('open');
$('ovClose').onclick=()=>$('ov').classList.remove('open');
const EMBED=parent!==window;let toastT;
if(EMBED){const ab=$('cBtn');ab.textContent='Thêm vào giỏ';let t;ab.onclick=()=>{const p=PRODUCTS[activeIdx];
  parent.postMessage({type:'tocmay:menu3d-add',id:p.id,color:chosen[p.id]||(p.colors&&p.colors[0])||''},location.origin);
  ab.textContent='Đã thêm ✓';clearTimeout(t);t=setTimeout(()=>ab.textContent='Thêm vào giỏ',1600);};
  addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent)return;const d=e.data||{};
    if(d.type==='tocmay:menu3d-filter'){const f=d.filter,P=PRODUCTS;let i=-1;
      if(f==='female')i=P.findIndex(p=>p.cat==='Nữ');else if(f==='male')i=P.findIndex(p=>p.cat==='Nam');
      else if(f==='care')i=P.findIndex(p=>p.care);else if(f==='short')i=P.findIndex(p=>p.length==='Ngắn');
      else if(f==='long')i=P.findIndex(p=>p.length==='Dài');if(i>=0)goTo(i);else if(f==='all')goTo(0);}});
  parent.postMessage({type:'tocmay:menu3d-ready'},location.origin);
}else $('cBtn').onclick=()=>{const t=$('toast');t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)};
['dPrev','pPrev'].forEach(id=>$(id).onclick=()=>nextImg(-1));['dNext','pNext'].forEach(id=>$(id).onclick=()=>nextImg(1));
let activeIdx=0;
const ovOpen=()=>$('ov').classList.contains('open');
function step(d){const base=journey?journey.to:stop;NAV(base+d);}
/* nhúng trong trang: section phải nằm khớp khung nhìn mới giữ cuộn; ở đầu/cuối danh sách thì trả cuộn cho trang */
function engaged(){if(SOLO)return true;const r=root.getBoundingClientRect();return Math.abs(r.top)<3&&r.bottom>=innerHeight-3;}
function atEdge(d){return !journey&&((d<0&&stop<=-1)||(d>0&&stop>=N-1));}
let snapT=0;function snapIn(d){const r=root.getBoundingClientRect();if(!((r.top>0&&d>0)||(r.top<0&&d<0)))return false;if(Math.abs(r.top)<innerHeight*.45&&performance.now()-snapT>700){snapT=performance.now();(window.TM3D_scrollBy||(dy=>scrollBy({top:dy,behavior:reduce?'auto':'smooth'})))(r.top);return true;}return performance.now()-snapT<700;}
addEventListener('keydown',e=>{
  if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(!engaged())return;
  if(e.key==='Escape')$('ov').classList.remove('open');if(ovOpen())return;
  if(!SOLO&&atEdge(['ArrowDown','PageDown',' '].includes(e.key)?1:['ArrowUp','PageUp'].includes(e.key)?-1:0))return;
  if(['ArrowDown','PageDown',' '].includes(e.key)){step(1);e.preventDefault();}
  else if(['ArrowUp','PageUp'].includes(e.key)){step(-1);e.preventDefault();}
  else if(e.key==='ArrowRight'){nextImg(1);e.preventDefault();}
  else if(e.key==='ArrowLeft'){nextImg(-1);e.preventDefault();}
  else if(e.key==='Home'){NAV(-1);}else if(e.key==='End'){NAV(N-1);}
});
/* con lăn / touchpad: 1 cử chỉ = 1 bước, bỏ qua đuôi quán tính */
let wLast=0,wAbs=0,wAcc=0,needFresh=false,lastInput=0;
root.addEventListener('wheel',e=>{if(ovOpen())return;
  const now=e.timeStamp||performance.now(),d=(e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*root.clientHeight:e.deltaY),a=Math.abs(d);
  if(!SOLO&&!engaged()){if(snapIn(d))e.preventDefault();return;}
  const fresh=now-wLast>240||a>wAbs*1.8+6;wLast=now;wAbs=a;if(fresh){needFresh=false;wAcc=0;}
  if(!SOLO&&atEdge(d)&&!needFresh){if(EMBED){e.preventDefault();parent.postMessage({type:'tocmay:menu3d-wheel',dy:d},location.origin);}return;}
  e.preventDefault();lastInput=performance.now();if(needFresh)return;
  wAcc+=d;if(Math.abs(wAcc)>=28){const busy=journey&&(performance.now()-journey.t0)/journey.dur<.72;if(!busy)step(Math.sign(wAcc));wAcc=0;needFresh=true;}
},{passive:false});
/* vuốt: dọc = sản phẩm, ngang = ảnh */
let tx0=0,ty0=0,tOn=false;
root.addEventListener('touchstart',e=>{lastInput=performance.now();if(ovOpen()||e.touches.length>1){tOn=false;return;}tOn=true;tx0=e.touches[0].clientX;ty0=e.touches[0].clientY;},{passive:true});
root.addEventListener('touchmove',e=>{if(!tOn||SOLO)return;const dy=e.touches[0].clientY-ty0;if(engaged()&&!atEdge(dy<0?1:-1))e.preventDefault();},{passive:false});
root.addEventListener('touchend',e=>{if(!tOn)return;tOn=false;if(!engaged())return;const t=e.changedTouches[0],dx=t.clientX-tx0,dy=t.clientY-ty0;
  if(Math.abs(dy)>45&&Math.abs(dy)>Math.abs(dx)*1.2){if(SOLO||!atEdge(dy<0?1:-1))step(dy<0?1:-1);}else if(Math.abs(dx)>45)nextImg(dx<0?1:-1);},{passive:true});
if(matchMedia('(pointer:coarse)').matches){const ht=document.querySelector('.tm-hint-t');if(ht)ht.textContent='Vuốt lên để bắt đầu';}
if(matchMedia('(pointer:coarse)').matches)$('note').textContent='Vuốt lên/xuống: đổi sản phẩm · trái/phải: xem ảnh khác';

const chosen={};
let shown=-1,detShown='';
function buildThumbs(i){const th=$('cTh');th.innerHTML='';detShown='';
  detailList(i).forEach((src,j)=>{const b=document.createElement('button');b.style.backgroundImage=`url(${src})`;b.title=PRODUCTS[i].caps[j]||'';b.setAttribute('aria-label',b.title);b.innerHTML='<i></i>';b.onclick=()=>setDetail(j);th.appendChild(b);});}
function updateDetail(i,j){const key=i+':'+j+':'+detailList(i).length;if(key===detShown)return;detShown=key;
  const n=detailList(i).length;$('cTh').querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===j));
  $('dLab').textContent=`Ảnh ${j+1} / ${n}`;$('dCap').textContent=PRODUCTS[i].caps[j]||'';}
function markRail(i){rail.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));if(i>=0)chips.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===PRODUCTS[i].cat));}
function showCard(i){
  const card=$('card'),p=PRODUCTS[i];activeIdx=i;
  rail.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));
  chips.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===p.cat));
  if(shown===i)return;shown=i;
  $('cNum').textContent=String(i+1).padStart(2,'0');
  $('cCat').textContent=p.cat;$('cName').textContent=p.name;$('cDesc').textContent=p.desc;
  $('cPrice').textContent=money(p.price);
  const tags=p.care?[p.careType,p.careSize]:[p.length,p.texture];
  $('cTags').innerHTML=tags.filter(Boolean).map(t=>`<span>${t}</span>`).join('');
  $('cMeta').innerHTML=p.care?(p.careUse?`<b>Cách dùng:</b> ${p.careUse}`:''):[p.material?`<b>Chất liệu:</b> ${p.material}`:'',p.acc.length?`<b>Kèm theo:</b> ${p.acc.join(', ')}`:''].filter(Boolean).join('<br>');
  const sw=$('cSw');sw.innerHTML='';
  if(!p.care){
    const avail=p.colors.filter((c,k)=>k===0||p.sets[c]);
    if(avail.length>1){
      sw.insertAdjacentHTML('beforeend','<span>Màu</span>');
      avail.forEach(c=>{
        const b=document.createElement('button');b.style.background=SWATCH[c]||'#999';b.title=COLOR_VI[c]||c;b.setAttribute('aria-label',COLOR_VI[c]||c);
        if((chosen[p.id]||p.colors[0])===c)b.classList.add('on');
        b.onclick=()=>{chosen[p.id]=c;sw.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');SETCOLOR(i);detIdx[i]=Math.min(detIdx[i],detailList(i).length-1);buildThumbs(i);};
        sw.appendChild(b);
      });
    }
  }
  buildThumbs(i);
  card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');
  card.classList.toggle('right',i%2===1);
  $('cnt').innerHTML=`<b>${String(i+1).padStart(2,'0')}</b> / ${String(N).padStart(2,'0')} · ${p.name}`;
}


/* khởi tạo cảnh 3D: ngay nếu là trang riêng, còn khi nhúng thì đợi section sắp vào màn hình */
let started=false;
function start(){if(started)return;started=true;requestAnimationFrame(()=>requestAnimationFrame(initScene));}
if(SOLO)start();else new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){start();o.disconnect();}},{rootMargin:'100% 0px'}).observe(root);
function initScene(){
/* =====================================================================
   CẢNH 3D · bản "realistic"
   HDR tuyến tính → độ sâu trường ảnh → bloom → ACES + color grade → FXAA
   ===================================================================== */
let VW=Math.max(1,root.clientWidth),VH=Math.max(1,root.clientHeight);
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:false,powerPreference:'high-performance'});}
catch(err){$('loader').classList.add('done');root.insertAdjacentHTML('beforeend','<p style="position:fixed;inset:0;display:grid;place-items:center;z-index:50;padding:30px;text-align:center;background:#f5ece6">Trình duyệt này không hỗ trợ WebGL nên không hiển thị được cảnh 3D.</p>');throw err;}
/* ---------- mức chất lượng: tự nhận theo máy, đổi được bằng nút ---------- */
function detectTier(){const q=new URLSearchParams(location.search).get('q');if(q in{low:1,med:1,high:1})return{low:0,med:1,high:2}[q];
  if(MOBILE)return 0;let gpu='';try{const gl=renderer.getContext(),ex=gl.getExtension('WEBGL_debug_renderer_info');gpu=ex?gl.getParameter(ex.UNMASKED_RENDERER_WEBGL):'';}catch(e){}
  if(/swiftshader|llvmpipe|software|microsoft basic/i.test(gpu))return 0;if(/apple|nvidia|geforce|rtx|gtx|radeon rx|radeon pro|arc/i.test(gpu))return 2;
  if(/intel|uhd|iris|mali|adreno|powervr|radeon\(tm\) graphics|vega/i.test(gpu))return 1;return(navigator.hardwareConcurrency||4)>=8?2:1;}
const AUTO_TIER=detectTier();let tierMode='auto',TIER=AUTO_TIER;
const TQ=[{pr:.8,sh:1024,dof:[6,1.5],god:0,water:0,bloom:4,label:'Thấp'},{pr:1,sh:2048,dof:[9,1.15],god:1,water:1,bloom:2,label:'Vừa'},{pr:1.25,sh:4096,dof:[12,.9],god:1,water:1,bloom:2,label:'Cao'}];
const DENS=[.45,.75,1][AUTO_TIER];          /* mật độ cây/cỏ chốt lúc dựng cảnh */
let PR=Math.min(devicePixelRatio,TQ[TIER].pr),dyn=1;
renderer.setPixelRatio(1);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(45,1,0.1,1500);
const UP=new THREE.Vector3(0,1,0),V=(x,y,z)=>new THREE.Vector3(x,y,z);
scene.fog=new THREE.FogExp2(0xffffff,.006);

let _s=20261215;
function rnd(){_s|=0;_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const R=(a,b)=>a+(b-a)*rnd();
const sm=t=>t*t*(3-2*t),clamp01=t=>Math.max(0,Math.min(1,t)),lerp=(a,b,t)=>a+(b-a)*t;
const lin=h=>new THREE.Color(h).convertSRGBToLinear();

/* ---------------- texture thủ tục (nhiễu lặp liền mạch) ---------------- */
const h2=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
function vn(x,y,p){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const m=a=>((a%p)+p)%p,a=h2(m(xi),m(yi)),b=h2(m(xi+1),m(yi)),c=h2(m(xi),m(yi+1)),d=h2(m(xi+1),m(yi+1));
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y,p,o=5){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*vn(x*f,y*f,p*f);a*=.5;f*=2;}return s/(1-Math.pow(.5,o));}
const BAKE=new URLSearchParams(location.search).has('bake');window.__bake=[];
const BAKED=window.TM3D_BAKED||{};
function texFile(file,srgb,repeat){const t=new THREE.TextureLoader().load(A('assets/tex/'+file),()=>{texPending--;});texPending++;if(srgb)t.encoding=THREE.sRGBEncoding;if(repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping;}t._tm={file,srgb};return t;}
let texPending=0;
function genTex(name,w,h,fn,nStr=0){
  if(!BAKE&&BAKED[name])return{map:texFile(name+'.jpg',true,true),normalMap:BAKED[name].n?texFile(name+'_n.png',false,true):null};
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),img=g.createImageData(w,h),H=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=fn(x/w,y/h),i=(y*w+x)*4;img.data[i]=o[0];img.data[i+1]=o[1];img.data[i+2]=o[2];img.data[i+3]=255;H[y*w+x]=o[3]||0;}
  g.putImageData(img,0,0);const map=new THREE.CanvasTexture(c);map.encoding=THREE.sRGBEncoding;map.wrapS=map.wrapT=THREE.RepeatWrapping;
  let normalMap=null;
  if(nStr){const c2=document.createElement('canvas');c2.width=w;c2.height=h;const g2=c2.getContext('2d'),im2=g2.createImageData(w,h);
    const at=(x,y)=>H[((y+h)%h)*w+((x+w)%w)];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(at(x+1,y)-at(x-1,y))*nStr,dy=(at(x,y+1)-at(x,y-1))*nStr,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;
      im2.data[i]=(-dx/l*.5+.5)*255;im2.data[i+1]=(dy/l*.5+.5)*255;im2.data[i+2]=(1/l*.5+.5)*255;im2.data[i+3]=255;}
    g2.putImageData(im2,0,0);normalMap=new THREE.CanvasTexture(c2);normalMap.wrapS=normalMap.wrapT=THREE.RepeatWrapping;}
  if(BAKE)__bake.push({name,map:c,normal:normalMap&&normalMap.image});
  return{map,normalMap};
}
const S=256;
const clr=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
/* rêu */
const TX_MOSS=genTex('moss',S,S,(u,v)=>{const n=fbm(u*8,v*8,8),d=fbm(u*32+5,v*32,32,3),s=h2(Math.floor(u*S),Math.floor(v*S));
  let c=clr([62,74,40],[118,128,70],n);c=clr(c,[136,146,88],d*.5);if(s>.985)c=clr(c,[230,200,205],.6);
  return[...c.map(x=>x*(.85+.3*d)),n*.6+d*.4];},5);
/* sỏi trắng cào */
const TX_GRAVEL=genTex('gravel',S,S,(u,v)=>{const g=fbm(u*64,v*64,64,2),r=.5+.5*Math.sin(v*Math.PI*2*10+fbm(u*4,v*4,4,2)*1.4),k=h2(Math.floor(u*S*.5),Math.floor(v*S*.5));
  const b=185+g*55-(1-r)*30+(k-.5)*30;return[b*1.01,b*.98,b*.95,r*.7+g*.3];},6);
/* đá */
const TX_STONE=genTex('stone',S,S,(u,v)=>{const n=fbm(u*6,v*6,6),d=fbm(u*40,v*40,40,3),l=fbm(u*3+9,v*3,3,3);
  let c=clr([118,112,108],[176,170,164],n*.7+d*.3);c=clr(c,[104,112,82],Math.max(0,l-.58)*2.2);return[...c,n*.5+d*.5];},4);
/* vỏ cây anh đào: vằn ngang đặc trưng */
const TX_BARK=genTex('bark',S/2,S,(u,v)=>{const n=fbm(u*4,v*16,4),st=Math.pow(Math.abs(Math.sin((v*40+fbm(u*2,v*8,2,2)*3)*Math.PI)),6),d=fbm(u*24,v*48,24,3);
  let c=clr([52,34,33],[96,66,62],n*.7+d*.3);c=clr(c,[140,110,104],st*.35);return[...c,n*.5+d*.3-st*.4];},5);
/* gỗ sẫm */
const TX_WOOD=genTex('wood',S/4,S,(u,v)=>{const g=.5+.5*Math.sin((u*14+fbm(u*2,v*4,2,3)*3)*Math.PI*2),d=fbm(u*8,v*40,8,3);
  const c=clr([34,22,24],[78,52,52],g*.6+d*.4);return[...c,g*.5+d*.5];},3);
/* son đỏ torii, hơi bạc màu */
const TX_LACQ=genTex('lacq',S/4,S/2,(u,v)=>{const n=fbm(u*6,v*12,6),d=fbm(u*30,v*60,30,2);const c=clr([150,38,30],[196,66,46],n*.7+d*.3);return[...c,d];},1.5);
/* giấy washi */
const TX_WASHI=genTex('washi',256,256,(u,v)=>{const f=fbm(u*30,v*30,30,3),fl=Math.pow(fbm(u*90,v*6,90,2),3);const b=238+f*14-fl*20;return[b,b*.975,b*.95,f];},1);
/* sóng nước */
const TX_WATER=genTex('water',256,256,(u,v)=>{const n=fbm(u*8,v*8,8,4);return[n*255,n*255,n*255,n];},10).normalMap;

/* canvas vẽ tay: cụm hoa anh đào, cỏ, cánh hoa */
function drawTex(name,w,h,draw,lin){if(!BAKE&&BAKED[name]){const t=texFile(name+'.png',!lin,false);return t;}const c=document.createElement('canvas');if(BAKE)__bake.push({name,png:c});c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function flower(g,x,y,r,rot,shade){
  g.save();g.translate(x,y);g.rotate(rot);
  for(let i=0;i<5;i++){g.save();g.rotate(i*Math.PI*2/5);
    const gr=g.createLinearGradient(0,0,0,-r);gr.addColorStop(0,`rgb(${232*shade|0},${120*shade|0},${150*shade|0})`);gr.addColorStop(.35,`rgb(${250*shade|0},${200*shade|0},${214*shade|0})`);gr.addColorStop(1,`rgb(${255*shade|0},${238*shade|0},${242*shade|0})`);
    g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.55,-r*.25,r*.5,-r*.9,r*.14,-r);g.lineTo(0,-r*.86);g.lineTo(-r*.14,-r);g.bezierCurveTo(-r*.5,-r*.9,-r*.55,-r*.25,0,0);g.fill();g.restore();}
  g.strokeStyle=`rgba(${200*shade|0},${90*shade|0},${110*shade|0},.9)`;g.lineWidth=Math.max(.6,r*.05);
  for(let i=0;i<9;i++){const a=R(0,6.3),l=r*R(.28,.45);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.stroke();g.fillStyle='#f3d27a';g.fillRect(Math.cos(a)*l-1,Math.sin(a)*l-1,2,2);}
  g.restore();
}
const TX_BLOSSOM=drawTex('blossom',512,512,(g,w)=>{
  g.strokeStyle='rgba(70,42,40,1)';g.lineCap='round';
  for(let i=0;i<7;i++){g.lineWidth=R(2,5);g.beginPath();const a=R(0,6.3);g.moveTo(w/2,w/2);g.quadraticCurveTo(w/2+Math.cos(a+.4)*120,w/2+Math.sin(a+.4)*120,w/2+Math.cos(a)*230,w/2+Math.sin(a)*230);g.stroke();}
  for(let i=0;i<420;i++){const a=R(0,6.3),d=Math.pow(rnd(),.6)*215,sh=i<220?R(.62,.82):R(.9,1.04);
    flower(g,w/2+Math.cos(a)*d,w/2+Math.sin(a)*d,R(11,20)*(1-d/600),R(0,6.3),sh);
    if(rnd()<.08){g.fillStyle='#b5536a';g.beginPath();g.ellipse(w/2+Math.cos(a)*d+8,w/2+Math.sin(a)*d,4,6,R(0,3),0,7);g.fill();}}
});
const TX_GRASS=drawTex('grass',512,512,(g,w,h)=>{
  for(let i=0;i<320;i++){const x=R(40,w-40),hh=R(.4,.97)*h,bend=R(-70,70),wd=R(2,4.2),t=R(0,1);
    const gr=g.createLinearGradient(0,h,0,h-hh);gr.addColorStop(0,`rgb(${70+t*20|0},${86+t*25|0},${44|0})`);gr.addColorStop(1,`rgb(${120+t*40|0},${140+t*40|0},${70+t*20|0})`);
    g.fillStyle=gr;g.beginPath();g.moveTo(x-wd,h);g.quadraticCurveTo(x+bend*.3,h-hh*.5,x+bend,h-hh);g.quadraticCurveTo(x+bend*.3+wd*.4,h-hh*.5,x+wd,h);g.fill();}
});
const TX_PETAL=drawTex('petal',64,64,(g)=>{const gr=g.createRadialGradient(32,48,2,32,30,34);gr.addColorStop(0,'#e98aa6');gr.addColorStop(.4,'#f8cfdb');gr.addColorStop(1,'#fff3f6');
  g.fillStyle=gr;g.beginPath();g.moveTo(32,62);g.bezierCurveTo(60,50,62,14,38,4);g.lineTo(32,10);g.lineTo(26,4);g.bezierCurveTo(2,14,4,50,32,62);g.fill();});
const TX_SOFT=drawTex('soft',128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);},1);
TX_SOFT.encoding=THREE.LinearEncoding;
const TX_AO=drawTex('ao',128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(0,0,0,.75)');r.addColorStop(.5,'rgba(0,0,0,.35)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);});

/* ---------------- lối đi & vị trí khung trưng bày ---------------- */
const C=s=>V(Math.sin(s*0.035)*9+Math.sin(s*0.012+1)*5,0,-s);
const TAN=s=>C(s+0.5).sub(C(s-0.5)).normalize();
const RIGHT=s=>{const t=TAN(s);return V(-t.z,0,t.x)};
const GAP=22,S0=14,PH=3.1,PY=0.62+PH/2;
const ST=PRODUCTS.map((p,k)=>{const s=S0+k*GAP,sg=k%2?-1:1,c=C(s),r=RIGHT(s),t=TAN(s);
  const O=c.clone().addScaledVector(r,sg*5.5),f=r.clone().multiplyScalar(-sg).addScaledVector(t,-1.1).normalize();
  return{s,sg,O,yaw:Math.atan2(f.x,f.z)};});
const END=ST[N-1].s+40;
const toW=(k,x,y,z)=>V(x,y,z).applyAxisAngle(UP,ST[k].yaw).add(ST[k].O);
const toL=(k,p)=>p.clone().sub(ST[k].O).applyAxisAngle(UP,-ST[k].yaw);

/* ---------------- gom instancing ---------------- */
const batches=new Map();
function B(geo,mat,m,col,cast=true){const e=m.elements,key=geo.uuid+mat.uuid+'|'+Math.floor(e[12]/48)+','+Math.floor(e[14]/48);let b=batches.get(key);if(!b){b={geo,mat,ms:[],cols:[],cast};batches.set(key,b);}b.ms.push(m);if(col)b.cols.push(col);}
const M=(p,ry=0,sc=[1,1,1],rx=0,rz=0)=>new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sc[0],sc[1],sc[2]));
const Ml=(k,x,y,z,sc,ry=0)=>M(toW(k,x,y,z),ST[k].yaw+ry,sc);
const depthMats=new Map();
function flush(){batches.forEach(b=>{
  const g=b.geo.clone();if(!b.geo.boundingSphere)b.geo.computeBoundingSphere();const gr=b.geo.boundingSphere.radius+b.geo.boundingSphere.center.length();
  const ctr=V(),p=V(),sc=V(),q=new THREE.Quaternion();b.ms.forEach(m=>ctr.add(p.setFromMatrixPosition(m)));ctr.multiplyScalar(1/b.ms.length);
  let rad=0;b.ms.forEach(m=>{m.decompose(p,q,sc);rad=Math.max(rad,p.distanceTo(ctr)+gr*Math.max(sc.x,sc.y,sc.z));});
  g.boundingSphere=new THREE.Sphere(ctr,rad+.5);
  const im=new THREE.InstancedMesh(g,b.mat,b.ms.length);b.ms.forEach((m,i)=>im.setMatrixAt(i,m));
  if(b.cols.length===b.ms.length)b.cols.forEach((c,i)=>im.setColorAt(i,c));
  im.castShadow=b.cast;im.receiveShadow=true;if(depthMats.has(b.mat))im.customDepthMaterial=depthMats.get(b.mat);scene.add(im);});batches.clear();}

/* ---------------- gió cho cỏ & hoa (vertex shader) ---------------- */
const windU={value:0},SUNV={value:V(0,1,0)},SUNC={value:new THREE.Color()};
function windy(mat,amt,trans=0){mat.customProgramCacheKey=()=>'tmw'+amt+'_'+trans;mat.onBeforeCompile=sh=>{sh.uniforms.uWind=windU;
  if(trans&&mat.isMeshStandardMaterial){sh.uniforms.uSunV=SUNV;sh.uniforms.uSunC=SUNC;sh.fragmentShader='uniform vec3 uSunV;uniform vec3 uSunC;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  {float bl=pow(max(dot(normalize(-vViewPosition),uSunV),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*(bl*${trans.toFixed(2)}+.06);}`);}sh.vertexShader='uniform float uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',
  `#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 ip=vec3(instanceMatrix[3][0],instanceMatrix[3][1],instanceMatrix[3][2]);
  float wv=sin(uWind*1.6+ip.x*.35+ip.z*.25)+.5*sin(uWind*3.1+ip.z*.7);
  transformed.x+=wv*${amt.toFixed(3)}*max(0.,position.y+.5);transformed.z+=wv*${(amt*.6).toFixed(3)}*max(0.,position.y+.5);
  #endif`);};
  return mat;}

/* ---------------- hình học & vật liệu ---------------- */
const box=new THREE.BoxGeometry(1,1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,20),cyl6=new THREE.CylinderGeometry(.5,.5,1,6),sph=new THREE.SphereGeometry(1,16,12);
const roof6=new THREE.ConeGeometry(1,1,6);
const branchG=new THREE.CylinderGeometry(.7,1,1,10,1);branchG.translate(0,.5,0);
function rockGeo(seed){const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i));const n=1+.28*(fbm(v.x*1.3+seed,v.y*1.3+v.z*.7,64,3)-.5)*2;v.multiplyScalar(n);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;}
const rocks=[rockGeo(1),rockGeo(7),rockGeo(13)];
function stepGeo(seed){const g=new THREE.CylinderGeometry(.5,.55,1,18,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),r=Math.hypot(p.getX(i),p.getZ(i));if(r>.01){const k=1+.12*Math.sin(a*3+seed)+.06*Math.sin(a*7+seed*2);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}}g.computeVertexNormals();return g;}
const steps=[stepGeo(1),stepGeo(4)];
const card3=(()=>{const g=new THREE.BufferGeometry(),pos=[],uv=[],idx=[];for(let i=0;i<3;i++){const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a),b=pos.length/3;
  pos.push(-c*.5,-.5,-s*.5, c*.5,-.5,s*.5, c*.5,.5,s*.5, -c*.5,.5,-s*.5);uv.push(0,0,1,0,1,1,0,1);idx.push(b,b+1,b+2,b,b+2,b+3);}
  const h=pos.length/3;pos.push(-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5);uv.push(0,0,1,0,1,1,0,1);idx.push(h,h+2,h+1,h,h+3,h+2);
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);return g;})();
const grassG=(()=>{const g=new THREE.BufferGeometry(),pos=[],uv=[],idx=[];for(let i=0;i<2;i++){const a=i*Math.PI/2,c=Math.cos(a),s=Math.sin(a),b=pos.length/3;
  pos.push(-c*.5,0,-s*.5,c*.5,0,s*.5,c*.5,1,s*.5,-c*.5,1,-s*.5);uv.push(0,0,1,0,1,1,0,1);idx.push(b,b+1,b+2,b,b+2,b+3);}
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
  g.setAttribute('normal',new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_,i)=>i%3===1?1:0),3));return g;})();

const Std=(o)=>new THREE.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0},o));
const rep=(t,x,y)=>{if(t._tm){const c=texFile(t._tm.file,t._tm.srgb,true);c.repeat.set(x,y);return c;}const c=t.clone();c.needsUpdate=true;c.repeat.set(x,y);return c;};
const mStone=Std({map:TX_STONE.map,normalMap:TX_STONE.normalMap,roughness:.92});
const mStoneLight=Std({map:TX_STONE.map,normalMap:TX_STONE.normalMap,color:lin('#ffffff').multiplyScalar(1.25),roughness:.9});
const mWood=Std({map:TX_WOOD.map,normalMap:TX_WOOD.normalMap,roughness:.55,normalScale:new THREE.Vector2(.6,.6)});
const mRed=Std({map:TX_LACQ.map,normalMap:TX_LACQ.normalMap,roughness:.42,normalScale:new THREE.Vector2(.3,.3)});
const mBlack=Std({color:0x151012,roughness:.5});
const mPaper=Std({map:TX_WASHI.map,normalMap:TX_WASHI.normalMap,roughness:.95,normalScale:new THREE.Vector2(.4,.4)});
const mRope=Std({color:lin('#7a5a46'),roughness:1});
const mBark=Std({map:TX_BARK.map,normalMap:TX_BARK.normalMap,roughness:.95});
const mBloom=windy(Std({map:TX_BLOSSOM,alphaTest:.45,side:THREE.DoubleSide,roughness:.75,emissive:lin('#f2a7bb'),emissiveIntensity:.14}),.06,.9);
depthMats.set(mBloom,windy(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:TX_BLOSSOM,alphaTest:.45}),.06));
const mGrass=windy(Std({map:TX_GRASS,alphaTest:.35,side:THREE.DoubleSide,roughness:.95}),.12,.5);
const mRock=Std({map:TX_STONE.map,normalMap:TX_STONE.normalMap,roughness:.95});
const mStep=Std({map:TX_STONE.map,normalMap:TX_STONE.normalMap,color:lin('#ffffff').multiplyScalar(1.15),roughness:.85});
const mFire=Std({color:lin('#f6e3cf'),map:TX_WASHI.map,emissive:lin('#ffa860'),emissiveIntensity:.3,roughness:1});
const mChochin=Std({color:lin('#f2c9a8'),emissive:lin('#ff8a4c'),emissiveIntensity:.2,roughness:1});
const mAO=new THREE.MeshBasicMaterial({map:TX_AO,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const PAL=['#ffffff','#fff2f5','#ffe6ec','#f9d9e2','#ffffff'].map(c=>lin(c));
const aoPlane=new THREE.PlaneGeometry(1,1);aoPlane.rotateX(-Math.PI/2);
const AO=(x,z,r,y=.03)=>B(aoPlane,mAO,M(V(x,y,z),0,[r,1,r]),null,false);

/* ---------------- bầu trời vật lý giả lập (tuyến tính, có mây) ---------------- */
const skyU={top:{value:new THREE.Color()},hor:{value:new THREE.Color()},bot:{value:new THREE.Color()},sunCol:{value:new THREE.Color()},sunDir:{value:V(0,1,0)},sunAmt:{value:1},time:{value:0},cloud:{value:.5},disc:{value:1}};
const skyMat=new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 top,hor,bot,sunCol,sunDir;uniform float sunAmt,time,cloud,disc;varying vec3 vP;
  float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
  void main(){vec3 d=normalize(vP);float h=d.y;vec3 sd=normalize(sunDir);
    vec3 c=h>0.?mix(hor,top,pow(smoothstep(0.,.65,h),.6)):mix(hor,bot,smoothstep(0.,.12,-h));
    float s=max(dot(d,sd),0.);
    c+=sunCol*(pow(s,6.)*.18+pow(s,48.)*.5+pow(s,600.)*1.5)*sunAmt;
    if(h>0.){vec2 uv=d.xz/(h+.08)*.9+vec2(time*.004,time*.0015);float n=fbm(uv*1.6);float n2=fbm(uv*1.6+vec2(.15,.1)*sd.xz);
      float cov=smoothstep(.62-cloud*.3,.95,n)*smoothstep(.0,.2,h);
      float lit=clamp((n-n2)*4.+.55,0.,1.);
      vec3 cc=mix(hor*.75+top*.25,hor*1.15+sunCol*.35*sunAmt,lit)+sunCol*pow(s,5.)*.8*sunAmt;
      c=mix(c,cc,cov*.9);}
    c+=sunCol*smoothstep(.99955-disc*.0004,.99985-disc*.0002,s)*20.*sunAmt;
    gl_FragColor=vec4(c,1.);
    #include <encodings_fragment>
  }`});
const sky=new THREE.Mesh(new THREE.SphereGeometry(900,48,24),skyMat);sky.renderOrder=-10;scene.add(sky);
const envScene=new THREE.Scene(),envSky=new THREE.Mesh(sky.geometry,skyMat);envScene.add(envSky);
const envGround=new THREE.Mesh(new THREE.CircleGeometry(800,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x445533}));envGround.position.y=-2;envScene.add(envGround);
const pmrem=new THREE.PMREMGenerator(renderer);const envCache=new Map();let envKey=null;
function applySky(k){skyU.top.value.copy(k.top).multiplyScalar(k.sky);skyU.hor.value.copy(k.hor).multiplyScalar(k.sky);skyU.bot.value.copy(k.bot).multiplyScalar(k.sky*.8);
  skyU.sunCol.value.copy(k.sun);skyU.sunDir.value.copy(k.dir);skyU.sunAmt.value=k.sa;skyU.cloud.value=k.cloud;skyU.disc.value=k.night;}
function envFor(key){if(envCache.has(key)){const v=envCache.get(key);envCache.delete(key);envCache.set(key,v);return v;}
  applySky(sampleK(clamp01(key/Math.max(1,N-1))));envGround.material.color.copy(skyU.hor.value).multiplyScalar(.25);
  const rt=pmrem.fromScene(envScene,.03,.1,2000);envCache.set(key,rt);
  if(envCache.size>4){const [k0,v0]=envCache.entries().next().value;if(v0.texture!==scene.environment){v0.dispose();envCache.delete(k0);}}return rt;}
{const n=1200,a=new Float32Array(n*3);for(let i=0;i<n;i++){const u=rnd()*Math.PI*2,v=R(.04,1),r=Math.sqrt(1-v*v);a[i*3]=Math.cos(u)*r*800;a[i*3+1]=v*800;a[i*3+2]=Math.sin(u)*r*800;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 var stars=new THREE.Points(g,new THREE.PointsMaterial({color:new THREE.Color(2.2,2.2,2.4),size:1.6,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,fog:false}));stars.renderOrder=-9;scene.add(stars);}

/* ---------------- núi xa (phối cảnh khí quyển) ---------------- */
const MC=V(C(150).x,0,-150),mtns=[];
[[440,96,0,1],[360,54,1,2],[300,34,2,2]].forEach(([rad,hgt,layer,rep2])=>{
  const c=document.createElement('canvas');c.width=4096;c.height=512;const g=c.getContext('2d'),w=4096,h=512;
  const pts=[];for(let x=0;x<=w;x+=4){const u=x/w;let y=[.56,.46,.42][layer]+[.16,.24,.28][layer]*((fbm(u*6*rep2,layer*3.1,6*rep2,6))-.5)*2;pts.push([x,Math.min(.97,Math.max(.1,y))*h]);}
  const gr=g.createLinearGradient(0,h*.1,0,h);gr.addColorStop(0,'rgb(150,150,150)');gr.addColorStop(.7,'rgb(205,205,205)');gr.addColorStop(1,'rgb(255,255,255)');
  g.fillStyle=gr;g.beginPath();g.moveTo(0,h);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(w,h);g.fill();
  if(layer===0){const cx=w*.62,pk=h*.05,bw=w*.12;g.beginPath();g.moveTo(cx-bw,h);g.bezierCurveTo(cx-bw*.45,h*.6,cx-bw*.1,pk+h*.05,cx-bw*.05,pk);g.lineTo(cx+bw*.05,pk);g.bezierCurveTo(cx+bw*.1,pk+h*.05,cx+bw*.45,h*.6,cx+bw,h);g.fill();
    g.fillStyle='rgb(255,255,255)';g.beginPath();g.moveTo(cx-bw*.05,pk);g.lineTo(cx+bw*.05,pk);for(let i=0;i<=12;i++){const xx=cx+bw*.22-bw*.44*i/12;g.lineTo(xx,pk+h*(.17+(i%2?.06:0)+R(-.02,.02)));}g.closePath();g.fill();}
  const tex=new THREE.CanvasTexture(c);
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,hgt,160,1,true),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,fog:false,side:THREE.BackSide}));
  m.position.set(MC.x,hgt/2-3,MC.z);m.rotation.y=layer*1.3+2.2;m.renderOrder=-8+layer;scene.add(m);mtns.push(m);
});

/* ---------------- mặt đất rêu (biến thiên màu theo vùng) & lối sỏi ---------------- */
{const g=new THREE.PlaneGeometry(1600,1600,160,160);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),n=fbm(x*.02,z*.02,1e4,4),d=fbm(x*.07+3,z*.07,1e4,3);const c=new THREE.Color().setRGB(.75+n*.45,.75+n*.4,.7+n*.3);if(d>.62)c.lerp(new THREE.Color(1.25,1.08,.95),(d-.62)*2.5);col.push(c.r,c.g,c.b);}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 const ground=new THREE.Mesh(g,Std({map:rep(TX_MOSS.map,320,320),normalMap:rep(TX_MOSS.normalMap,320,320),vertexColors:true,roughness:1}));
 ground.position.set(MC.x,0,MC.z);ground.receiveShadow=true;scene.add(ground);}
{const pos=[],uv=[],idx=[];let n=0;
 for(let s=-30;s<=END;s+=1){const c=C(s),r=RIGHT(s);for(const sx of[-1,1]){const q=c.clone().addScaledVector(r,sx*2.3);pos.push(q.x,.014,q.z);uv.push(sx<0?0:1.6,s*.35);}if(n)idx.push(2*n-2,2*n-1,2*n,2*n-1,2*n+1,2*n);n++;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,Std({map:TX_GRAVEL.map,normalMap:TX_GRAVEL.normalMap,roughness:.95}));m.receiveShadow=true;scene.add(m);
 /* viền đá nhỏ hai bên lối sỏi */
 for(let s=-20;s<END;s+=.55)for(const sx of[-1,1]){const q=C(s).addScaledVector(RIGHT(s),sx*R(2.3,2.45)),sc=R(.12,.22);B(rocks[rnd()*3|0],mRock,M(V(q.x,sc*.35,q.z),R(0,6),[sc*1.3,sc*.7,sc]));}}
for(let s=-20;s<END;s+=1.2){const c=C(s).addScaledVector(RIGHT(s),R(-.4,.4));c.y=.06;const sx=R(.8,1.1);B(steps[rnd()*2|0],mStep,M(c,R(0,6),[sx,.12,sx*R(.75,.95)]));AO(c.x,c.z,sx*1.5,.02);}

/* ---------------- cây anh đào ---------------- */
const trees=[];
function grow(p,d,len,r,depth,size){
  /* mỗi cành chia 2 đoạn hơi cong cho tự nhiên */
  const mid=p.clone().addScaledVector(d,len*.5).add(V(R(-.12,.12),R(-.05,.08),R(-.12,.12)).multiplyScalar(len)),e=p.clone().addScaledVector(d,len);
  for(const [a,b,ra] of[[p,mid,r],[mid,e,r*.84]]){const dd=b.clone().sub(a),l=dd.length();B(branchG,mBark,new THREE.Matrix4().compose(a,new THREE.Quaternion().setFromUnitVectors(UP,dd.normalize()),V(ra,l*1.02,ra)));}
  if(depth<=1){const n=depth===0?3:1;for(let i=0;i<n;i++){const q=e.clone().add(V(R(-.7,.7),R(-.25,.55),R(-.7,.7)).multiplyScalar(size)),sc=R(1.5,2.3)*size;
      B(card3,mBloom,new THREE.Matrix4().compose(q,new THREE.Quaternion().setFromEuler(new THREE.Euler(R(-.5,.5),R(0,6.3),R(-.5,.5))),V(sc,sc*R(.7,.95),sc)),PAL[rnd()*PAL.length|0]);}}
  if(depth===0)return;
  const kids=depth>=3?3:2+(rnd()<.45?1:0);
  for(let i=0;i<kids;i++){const az=rnd()*Math.PI*2+i*2.1,sp=depth>=3?R(.55,.95):R(.45,.8);
    const nd=d.clone().add(V(Math.cos(az)*sp,depth>=3?R(-.05,.2):R(.05,.35),Math.sin(az)*sp)).normalize();
    grow(e,nd,len*R(.66,.8),r*.6,depth-1,size);}
}
function tree(x,z,size){
  trees.push(V(x,0,z));
  grow(V(x,0,z),V(R(-.18,.18),1,R(-.18,.18)).normalize(),1.9*size,.26*size,4,size);
  AO(x,z,4.5*size);
  for(let i=0;i<4;i++){const sc=R(.25,.5);B(rocks[rnd()*3|0],mRock,M(V(x+R(-1.2,1.2),sc*.15,z+R(-1.2,1.2)),R(0,6),[sc*1.4,sc*.5,sc]));}
}
function free(x,z,margin=0){
  const c=C(-z);if(Math.abs(x-c.x)<4.6+margin)return false;
  for(let k=0;k<N;k++){const v=toL(k,V(x,0,z));if(v.z>-1.5&&(Math.hypot(v.x,v.z)<10+margin||(v.z<25&&Math.abs(v.x)<4.5+.65*v.z)))return false;}
  for(const t of trees)if(Math.hypot(t.x-x,t.z-z)<4.2)return false;
  return true;
}
ST.forEach((st,k)=>{for(const sx of[-1,1]){const p=toW(k,sx*R(4,6.2),0,-R(2.6,6));tree(p.x,p.z,R(1.05,1.35));}});
const want=[Math.round(18*DENS),Math.round(22*DENS)];
for(let n=0,a=0;n<want[0]&&a<800;a++){const s=R(-10,END-20),x=C(s).x+(rnd()<.5?-1:1)*R(5.2,10);if(free(x,-s)){tree(x,-s,R(.95,1.3));n++;}}
for(let n=0,a=0;n<want[1]&&a<800;a++){const s=R(-20,END),x=C(s).x+(rnd()<.5?-1:1)*R(15,42);if(free(x,-s,2)){tree(x,-s,R(1.2,1.8));n++;}}
for(let i=0;i<120;i++){const s=R(-10,END),x=C(s).x+(rnd()<.5?-1:1)*R(3,26);if(free(x,-s,-3)){const sc=R(.3,1.1);B(rocks[rnd()*3|0],mRock,M(V(x,sc*.2,-s),R(0,6),[sc*R(1,1.6),sc*R(.5,.8),sc]));AO(x,-s,sc*3);}}

/* ---------------- cỏ: tập trung quanh khung trưng bày & mép lối ---------------- */
{const n=Math.round(9000*DENS);let placed=0;
 for(let a=0;a<n*3&&placed<n;a++){let p;
  if(rnd()<.6){const k=rnd()*N|0;p=toW(k,R(-10,10),0,R(-8,10));const l=toL(k,p);if(Math.abs(l.x)<3.4&&l.z>-1.4&&l.z<1.4)continue;}
  else{const s=R(-10,END);p=C(s).addScaledVector(RIGHT(s),(rnd()<.5?-1:1)*R(2.6,9));}
  const c=C(-p.z);if(Math.abs(p.x-c.x)<2.5)continue;
  const sc=R(.35,.75);B(grassG,mGrass,M(V(p.x,0,p.z),R(0,6),[sc*R(.8,1.3),sc,sc]),new THREE.Color().setRGB(R(.75,1.1),R(.8,1.1),R(.7,.95)),false);placed++;}}

/* ---------------- đèn đá kasuga ---------------- */
const glowA=[],glowB=[];
function lantern(p,yaw,s=1){
  const L=(y,g,m,sc)=>B(g,m,M(V(p.x,y*s,p.z),yaw,sc.map(v=>v*s)));
  L(.08,cyl6,mStone,[.78,.16,.78]);L(.2,cyl6,mStone,[.6,.1,.6]);L(.62,cyl,mStone,[.24,.78,.24]);
  L(1.06,cyl6,mStone,[.74,.1,.74]);L(1.14,cyl6,mStone,[.66,.08,.66]);
  L(1.38,cyl6,mFire,[.46,.4,.46]);for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;B(box,mStone,M(V(p.x+Math.cos(a)*.24*s,1.38*s,p.z+Math.sin(a)*.24*s),yaw,[.06*s,.42*s,.06*s]));}
  L(1.62,cyl6,mStone,[.7,.06,.7]);L(1.78,roof6,mStone,[.6,.28,.6]);L(1.97,sph,mStone,[.08,.1,.08]);
  glowA.push(p.x,1.38*s,p.z);AO(p.x,p.z,1.8*s);
}

/* Ảnh sản phẩm: bù ngược tone-mapping ACES để màu ảnh hiển thị đúng như file gốc */
const EXPU={value:1};
const Ii=new THREE.Matrix3().fromArray([.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777]).invert();
const Oi=new THREE.Matrix3().fromArray([1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602]).invert();
const PHOTO_FS=`uniform sampler2D map,mapB;uniform float has,hasB,mixv,dim,exposure;uniform mat3 Ii,Oi;varying vec2 vUv;
  vec3 s2l(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
  vec3 invRRT(vec3 y){vec3 A=1.-.983729*y,B=.0245786-.432951*y,C=-.000090537-.238081*y;return(-B+sqrt(max(B*B-4.*A*C,0.)))/(2.*A);}
  void main(){vec3 c=has>.5?texture2D(map,vUv).rgb:vec3(.93,.88,.86);if(mixv>0.&&hasB>.5){vec2 q=(vUv-.5)*(1.-mixv*.04)+.5;c=mix(c,texture2D(mapB,q).rgb,smoothstep(0.,1.,mixv));}
    vec3 y=min(s2l(c*dim),vec3(.88));vec3 v=max(Oi*y,0.);v=invRRT(v);vec3 x=max(Ii*v,0.)*.6/exposure;gl_FragColor=vec4(x,1.);}`;
/* ---------------- khung trưng bày ---------------- */
const photoMats=[],plaq=[];
const loader=new THREE.TextureLoader(),texCache={};
function getTex(src,cb){if(texCache[src]){cb(texCache[src]);return;}loader.load(src,t=>{t.anisotropy=renderer.capabilities.getMaxAnisotropy();texCache[src]=t;cb(t);});}
ST.forEach((st,k)=>{
  const p=PRODUCTS[k],PW=PH*Math.min(p.aspect,1),px=PW/2+.55;
  B(box,mStoneLight,Ml(k,0,.18,0,[PW+2.4,.36,1.7]));B(box,mStoneLight,Ml(k,0,.42,0,[PW+1.5,.12,1.2]));
  {const c=toW(k,0,0,0);AO(c.x,c.z,PW+4.5,.02);}
  for(const sx of[-1,1]){
    B(box,mWood,Ml(k,sx*px,2.68,0,[.18,4.4,.18]));
    B(box,mRope,Ml(k,sx*PW*.35,3.96,0,[.02,.42,.02]),null,false);
    B(sph,mFire,Ml(k,sx*px,3.9,.17,[.1,.13,.1]),null,false);glowA.push(...toW(k,sx*px,3.9,.17).toArray());
    lantern(toW(k,sx*(px+1.35),0,1.5),st.yaw,.95);
  }
  B(box,mWood,Ml(k,0,4.72,0,[PW+2.1,.2,.3]));B(box,mBlack,Ml(k,0,4.86,0,[PW+2.4,.1,.36]));B(box,mWood,Ml(k,0,4.2,0,[PW+1.1,.13,.13]));
  B(box,mPaper,Ml(k,0,PY,-.03,[PW+.26,PH+.26,.05]));
  const front=new THREE.ShaderMaterial({uniforms:{map:{value:null},has:{value:0},mapB:{value:null},hasB:{value:0},mixv:{value:0},dim:{value:1},exposure:EXPU,Ii:{value:Ii},Oi:{value:Oi}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:PHOTO_FS});
  const ph=new THREE.Mesh(new THREE.BoxGeometry(PW,PH,.06),[mPaper,mPaper,mPaper,mPaper,front,mPaper]);
  ph.position.copy(toW(k,0,PY,.02));ph.rotation.y=st.yaw;ph.castShadow=true;ph.receiveShadow=true;scene.add(ph);photoMats.push(front);
  getTex(p.src,t=>{front.uniforms.map.value=t;front.uniforms.has.value=1;});
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;const tex=new THREE.CanvasTexture(cv);tex.encoding=THREE.sRGBEncoding;plaq.push([cv,k,tex]);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.32),new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:1}));
  pl.position.copy(toW(k,0,.19,.856));pl.rotation.y=st.yaw;scene.add(pl);
  for(let i=0;i<6;i++){const sc=R(.25,.6),q=toW(k,R(-4,4),0,(i%2?1:-1)*R(1.5,2.8));B(rocks[rnd()*3|0],mRock,M(V(q.x,sc*.2,q.z),R(0,6),[sc*1.4,sc*.6,sc]));AO(q.x,q.z,sc*2.6);}
});
function drawPlaques(){plaq.forEach(([cv,k,tex])=>{const g=cv.getContext('2d');g.clearRect(0,0,512,96);g.fillStyle='rgba(58,36,40,.85)';g.font='600 40px Montserrat, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(k+1).padStart(2,'0')+'   '+PRODUCTS[k].name.toUpperCase(),256,50);tex.needsUpdate=true;});}
drawPlaques();if(document.fonts)document.fonts.ready.then(drawPlaques);
const PS=PRODUCTS.map(()=>({want:null}));
function showImg(i,src){const ps=PS[i];if(ps.want===src)return;ps.want=src;
  getTex(src,t=>{if(ps.want!==src)return;const u=photoMats[i].uniforms;if(u.map.value===t)return;
    u.mapB.value=u.map.value;u.hasB.value=u.has.value;u.map.value=t;u.has.value=1;u.mixv.value=u.hasB.value?1:0;});}
function setColor(i){PS[i].want=null;}

/* =====================================================================
   HẬU CẢNH NHIỀU LỚP: hàng rào tre · bụi cắt tỉa · đèn lồng · rừng trúc ·
   nhà trà · chùa tháp · đồi thấp · rừng anh đào xa
   ===================================================================== */
const TX_BAMBOO=genTex('bamboo',64,256,(u,v)=>{const node=Math.pow(Math.abs(Math.sin(v*Math.PI*6)),40),n=fbm(u*4,v*16,4,3),st=fbm(u*30,v*4,30,2);
  let c=clr([96,128,52],[150,170,80],n*.7+st*.3);c=clr(c,[200,196,120],node*.7);return[...c,n*.3-node*.6];},3);
const TX_CANE=genTex('cane',64,256,(u,v)=>{const node=Math.pow(Math.abs(Math.sin(v*Math.PI*5)),40),n=fbm(u*4,v*16,4,3),st=fbm(u*30,v*4,30,2);
  let c=clr([160,128,78],[214,184,120],n*.6+st*.4);c=clr(c,[110,84,50],node*.8);return[...c,n*.3-node*.6];},3);
const TX_SHRUB=genTex('shrub',S,S,(u,v)=>{const n=fbm(u*10,v*10,10),d=fbm(u*48,v*48,48,3),sp=h2(Math.floor(u*S/2),Math.floor(v*S/2));
  let c=clr([28,52,26],[78,108,52],n*.5+d*.5);if(d>.62)c=clr(c,[120,140,70],(d-.62)*2);return[...c,d*.8+n*.2];},6);
const TX_ROOF=genTex('roof',S/2,S/2,(u,v)=>{const row=Math.pow(Math.abs(Math.sin(v*Math.PI*14)),.5),col=Math.pow(Math.abs(Math.sin(u*Math.PI*20)),8),n=fbm(u*8,v*8,8,3);
  const b=38+n*26+row*16-col*10;return[b,b*.95,b*1.02,row*.6-col*.3];},5);
const TX_LEAF=drawTex('leaf',256,256,(g,w)=>{for(let i=0;i<70;i++){const x=R(30,w-30),y=R(30,w-30),a=R(0,6.3),l=R(30,62),t=R(0,1);
  g.save();g.translate(x,y);g.rotate(a);const gr=g.createLinearGradient(0,0,l,0);gr.addColorStop(0,`rgb(${60+t*30|0},${96+t*30|0},${40})`);gr.addColorStop(1,`rgb(${120+t*40|0},${150+t*30|0},${70})`);
  g.fillStyle=gr;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-l*.13,l,0);g.quadraticCurveTo(l*.5,l*.13,0,0);g.fill();g.restore();}});
const mBamboo=Std({map:TX_BAMBOO.map,normalMap:TX_BAMBOO.normalMap,roughness:.45});
const mCane=Std({map:TX_CANE.map,normalMap:TX_CANE.normalMap,roughness:.6});
const mShrub=Std({map:TX_SHRUB.map,normalMap:TX_SHRUB.normalMap,roughness:.95,normalScale:new THREE.Vector2(1.4,1.4)});
const mRoof=Std({map:TX_ROOF.map,normalMap:TX_ROOF.normalMap,roughness:.55,metalness:.1});
const mPlaster=Std({color:lin('#efe7dc'),map:TX_WASHI.map,roughness:.95});
const mLeaf=windy(Std({map:TX_LEAF,alphaTest:.45,side:THREE.DoubleSide,roughness:.8}),.1,.7);
depthMats.set(mLeaf,windy(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:TX_LEAF,alphaTest:.45}),.1));
const cone4=new THREE.ConeGeometry(1,1,4);cone4.rotateY(Math.PI/4);
const ico0=new THREE.IcosahedronGeometry(1,0),ico1=new THREE.IcosahedronGeometry(1,2);
const mAzalea=Std({color:0xffffff,roughness:.7,emissive:lin('#ff9ab8'),emissiveIntensity:.08});
const mChochinR=Std({color:lin('#d9534f'),emissive:lin('#ff5a3c'),emissiveIntensity:.15,roughness:1});
const AZ=['#e86f9a','#f29bb8','#d94f7c','#ffffff','#f6c1d3'].map(c=>lin(c));
const yAxis=UP,qFrom=(a,b)=>new THREE.Quaternion().setFromUnitVectors(yAxis,b.clone().sub(a).normalize());
const rod=(a,b,r,mat)=>B(cyl,mat,new THREE.Matrix4().compose(a.clone().lerp(b,.5),qFrom(a,b),V(r*2,a.distanceTo(b),r*2)));
/* có nằm trong tầm máy của khung khác / trên lối đi không */
function clearOf(x,z,own=-1,margin=0){
  if(Math.abs(x-C(-z).x)<4.4+margin)return false;
  for(let k=0;k<N;k++){if(k===own)continue;const v=toL(k,V(x,0,z));if(v.z>-1.5&&(Math.hypot(v.x,v.z)<9.5+margin||(v.z<24&&Math.abs(v.x)<4.5+.65*v.z)))return false;}
  return true;
}
function shrub(p,sc,flowers){
  const s=[sc*R(1.1,1.5),sc*R(.6,.8),sc*R(1,1.4)];B(ico1,mShrub,M(V(p.x,s[1]*.55,p.z),R(0,6),s));
  if(flowers)for(let i=0;i<Math.round(14*sc);i++){const a=R(0,6.3),e=R(.1,1.2),q=V(Math.cos(a)*Math.cos(e)*s[0],Math.sin(e)*s[1]+s[1]*.55,Math.sin(a)*Math.cos(e)*s[2]);
    B(ico0,mAzalea,M(V(p.x+q.x,q.y,p.z+q.z),R(0,6),[.09,.07,.09]),AZ[rnd()*AZ.length|0],false);}
  AO(p.x,p.z,s[0]*2.4);
}
function bambooClump(p,n,h){for(let i=0;i<n;i++){const a=R(0,6.3),r=R(0,1.6),x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r,hh=h*R(.75,1.1),lean=V(R(-.12,.12),1,R(-.12,.12)).normalize();
  const top=V(x,0,z).addScaledVector(lean,hh);rod(V(x,0,z),top,R(.05,.09),mBamboo);
  for(let j=0;j<3;j++){const q=V(x,0,z).addScaledVector(lean,hh*R(.6,1)),sc=R(1.4,2.2);B(card3,mLeaf,M(q,R(0,6),[sc,sc*.7,sc],R(-.4,.4)));}}
  AO(p.x,p.z,4);}
function chochinString(a,b,y,n){rod(V(a.x,0,a.z),V(a.x,y+.3,a.z),.06,mWood);rod(V(b.x,0,b.z),V(b.x,y+.3,b.z),.06,mWood);
  const d=b.clone().sub(a),mid=a.clone().lerp(b,.5);B(box,mRope,M(V(mid.x,y+.25,mid.z),Math.atan2(d.x,d.z),[.02,.02,d.length()]),null,false);
  for(let i=1;i<n;i++){const w=a.clone().lerp(b,i/n),sag=Math.sin(Math.PI*i/n)*.35;B(sph,i%2?mChochinR:mChochin,M(V(w.x,y-sag,w.z),0,[.22,.3,.22]),null,false);glowB.push(w.x,y-sag,w.z);}}
function fence(k,x0,x1,z){ /* hàng rào tre yotsume-gaki phía sau khung */
  for(let x=x0;x<=x1+.01;x+=2){rod(toW(k,x,0,z),toW(k,x,1.75,z),.06,mCane);}
  for(const y of[.45,.95,1.45])rod(toW(k,x0,y,z+.06),toW(k,x1,y,z+.06),.028,mCane);
  for(let x=x0+.1;x<x1;x+=.2)rod(toW(k,x,0,z-.05),toW(k,x,R(1.48,1.58),z-.05),.022,mCane);
}
function teahouse(p,yaw){ /* nhà trà: tường trát, cột gỗ, mái hông ngói, hiên */
  const P=(x,y,z)=>V(x,y,z).applyAxisAngle(UP,yaw).add(p),Bx=(x,y,z,s,m)=>B(box,m,M(P(x,y,z),yaw,s));
  Bx(0,.3,0,[7.4,.6,5.4],mStoneLight);Bx(0,1.9,0,[6,2.6,4],mPlaster);
  for(const sx of[-1,0,1])for(const sz of[-1,1])Bx(sx*3,1.9,sz*2,[.22,2.7,.22],mWood);
  Bx(0,3.15,2.02,[6.2,.2,.1],mWood);Bx(0,.95,2.6,[6.8,.12,1.2],mWood);
  for(let i=0;i<6;i++)Bx(-2.5+i,1.9,2.03,[.04,2.3,.02],mWood);
  B(cone4,mRoof,M(P(0,4.25,0),yaw,[6.2,2.1,4.6]));Bx(0,5.25,0,[2.4,.25,.3],mBlack);
  AO(p.x,p.z,12);
}
function pagoda(p,yaw,s=1){ /* chùa tháp 5 tầng */
  const P=(y)=>V(p.x,y*s,p.z);B(box,mStoneLight,M(P(.5),yaw,[8*s,1*s,8*s]));let y=1,w=5.2;
  for(let i=0;i<5;i++){const h=i?2.1:2.8;B(box,mRed,M(P(y+h/2),yaw,[w*s,h*s,w*s]));B(box,mPlaster,M(P(y+h*.62),yaw,[(w+.04)*s,h*.3*s,(w+.04)*s]));
    y+=h;B(cone4,mRoof,M(P(y+.45),yaw,[w*.95*s,1.1*s,w*.95*s]));B(box,mBlack,M(P(y+.08),yaw,[(w+2.6)*s,.22*s,(w+2.6)*s]));y+=.5;w*=.86;}
  B(cyl,mBlack,M(P(y+2.4),yaw,[.3*s,5*s,.3*s]));for(let i=0;i<7;i++)B(cyl,mBlack,M(P(y+1+i*.55),yaw,[.9*s,.08*s,.9*s]));B(sph,mFire,M(P(y+5.1),0,[.25*s,.35*s,.25*s]),null,false);
  AO(p.x,p.z,16*s);
}
/* từng khung: lớp hậu cảnh riêng */
ST.forEach((st,k)=>{
  fence(k,-8,8,-7.6);
  chochinString(toW(k,-6.4,0,-6.4),toW(k,6.4,0,-6.4),3.35,9);
  for(let i=0;i<7;i++){const x=(i%2?1:-1)*R(2.6,7.4),z=-R(3.2,7),p=toW(k,x,0,z);shrub(p,R(.55,1.05),rnd()<.65);}
  for(let i=0;i<(DENS<.5?1:2);i++){const p=toW(k,(i?1:-1)*R(3,8),0,-R(11,16));if(clearOf(p.x,p.z,k))bambooClump(p,Math.round(12*Math.max(.6,DENS)),R(7,9.5));}
  if(k%3===1){const p=toW(k,R(-4,4),0,-R(21,25));if(clearOf(p.x,p.z,k,2))teahouse(p,st.yaw+R(-.3,.3));}
});
/* bụi hoa dọc lối đi */
for(let s=0;s<END;s+=2.6)for(const sx of[-1,1]){if(rnd()<.45)continue;const q=C(s).addScaledVector(RIGHT(s),sx*R(3.1,4.6));if(clearOf(q.x,q.z,-1,-1.5))shrub(q,R(.35,.7),rnd()<.6);}
/* chùa tháp, đồi thấp, rừng anh đào xa */
[[38,1,52],[110,-1,58],[178,1,48],[246,-1,55]].forEach(([s,sd,off])=>{if(s>END)return;const q=C(s).addScaledVector(RIGHT(s),sd*off);pagoda(q,R(0,1.5),R(.95,1.2));});
{const mHill=Std({map:rep(TX_MOSS.map,60,60),color:lin('#8f9d74'),roughness:1});
 for(let i=0;i<9;i++){const s=R(-20,END+20),sd=i%2?1:-1,q=C(s).addScaledVector(RIGHT(s),sd*R(80,130)),r=R(40,70);
  const h=new THREE.Mesh(sph,mHill);h.scale.set(r,R(8,16),r*R(.6,1));h.position.set(q.x,-2,q.z);h.receiveShadow=true;scene.add(h);}}
for(let n=0,a=0;n<Math.round(26*DENS)&&a<900;a++){const s=R(-20,END+10),x=C(s).x+(rnd()<.5?-1:1)*R(44,78);if(free(x,-s,3)){tree(x,-s,R(1.5,2.2));n++;}}

/* cành hoa tiền cảnh cho góc máy số 8 */
if(N>7){const tip=toW(7,-1.9,3.7,5.3),a=toW(7,-4.6,4.6,6.2);
 B(branchG,mBark,new THREE.Matrix4().compose(a,new THREE.Quaternion().setFromUnitVectors(UP,tip.clone().sub(a).normalize()),V(.09,tip.distanceTo(a),.09)));
 for(let i=0;i<7;i++){const q=tip.clone().add(V(R(-1.2,1.2),R(-.4,.5),R(-.7,.7))),sc=R(1.2,1.8);B(card3,mBloom,M(q,R(0,6),[sc,sc*.8,sc],R(-.4,.4)),PAL[0]);}}

/* ---------------- hành lang torii ---------------- */
const TUN=new Set([3,6,9].filter(k=>k<N-1));
TUN.forEach(k=>{
  const s0=ST[k].s+7,s1=ST[k+1].s-9;
  for(let s=s0;s<=s1+.01;s+=1.65){
    const c=C(s),t=TAN(s),r=RIGHT(s),yaw=Math.atan2(t.x,t.z);
    for(const sx of[-1,1]){const q=c.clone().addScaledVector(r,sx*2.4);
      B(cyl,mRed,M(V(q.x,2.15,q.z),yaw,[.36,4.3,.36]));B(cyl,mBlack,M(V(q.x,.17,q.z),yaw,[.44,.34,.44]));AO(q.x,q.z,1.3);}
    B(box,mRed,M(V(c.x,4.38,c.z),yaw,[6.3,.24,.32]));B(box,mBlack,M(V(c.x,4.56,c.z),yaw,[6.7,.13,.4]));
    B(box,mRed,M(V(c.x,3.75,c.z),yaw,[5.4,.18,.18]));B(box,mBlack,M(V(c.x,4.06,c.z),yaw,[.22,.55,.14]));
  }
  for(const s of[s0-1.2,s1+1.2])for(const sx of[-1,1])lantern(C(s).addScaledVector(RIGHT(s),sx*3.3),0);
});

/* ---------------- dây đèn lồng giấy ---------------- */
for(let k=0;k<N-1;k++){if(TUN.has(k))continue;
  const sd=k%2?1:-1,s0=ST[k].s+7,s1=ST[k+1].s-7;let prev=null;
  for(let s=s0;s<=s1+.01;s+=(s1-s0)/2){
    const q=C(s).addScaledVector(RIGHT(s),sd*3.4);B(box,mWood,M(V(q.x,1.65,q.z),0,[.12,3.3,.12]));AO(q.x,q.z,.8);
    if(prev){const d=q.clone().sub(prev),mid=prev.clone().lerp(q,.5);B(box,mRope,M(V(mid.x,3.15,mid.z),Math.atan2(d.x,d.z),[.02,.02,d.length()]),null,false);
      const n=Math.round(d.length()/1.3);for(let i=1;i<n;i++){const w=prev.clone().lerp(q,i/n),sag=Math.sin(Math.PI*i/n)*.22;
        B(sph,mChochin,M(V(w.x,2.82-sag,w.z),0,[.2,.27,.2]),null,false);glowB.push(w.x,2.82-sag,w.z);}}
    prev=q;
  }
}

/* ---------------- hồ nước phản chiếu ---------------- */
const ponds=[];
[[2,5.6,2.6,2.8],[7,-5.2,3.2,2.4],[10,.3,4.3,2.3]].filter(a=>a[0]<N).forEach(([k,x,z,r])=>{
  const p=toW(k,x,0,z);
  const w=new THREE.Water(new THREE.CircleGeometry(r,48),{textureWidth:TIER>1?512:256,textureHeight:TIER>1?512:256,waterNormals:TX_WATER,sunDirection:V(0,1,0),sunColor:0xffffff,waterColor:0x1d2a2a,distortionScale:1.2,fog:true});
  TX_WATER.wrapS=TX_WATER.wrapT=THREE.RepeatWrapping;w.material.uniforms.size.value=6;
  w.rotation.x=-Math.PI/2;w.position.set(p.x,.06,p.z);scene.add(w);ponds.push(w);
  {const ob=w.onBeforeRender;w.onBeforeRender=function(...a){if((frameNo&1)===0||!w.userData.done){ob.apply(this,a);w.userData.done=1;}};}
  const pl=new THREE.Mesh(w.geometry,Std({color:0x2a3336,roughness:.08,metalness:.9,envMapIntensity:1.2}));pl.rotation.x=-Math.PI/2;pl.position.copy(w.position);scene.add(pl);w.userData.plain=pl;
  for(let i=0;i<26;i++){const a=i/26*Math.PI*2,rr=r+R(-.05,.25),sc=R(.25,.55);B(rocks[rnd()*3|0],mRock,M(V(p.x+Math.cos(a)*rr,sc*.2,p.z+Math.sin(a)*rr),R(0,6),[sc*1.3,sc*.6,sc]));}
  AO(p.x,p.z,r*2.6,.025);
});

/* ---------------- cánh hoa ---------------- */
const petalG=new THREE.PlaneGeometry(.2,.2);
const petalM=windy(Std({map:TX_PETAL,alphaTest:.4,side:THREE.DoubleSide,roughness:.7,emissive:lin('#f2a7bb'),emissiveIntensity:.12}),0,.8);
{const n=Math.round(3600*DENS),im=new THREE.InstancedMesh(petalG,petalM,n),d=new THREE.Object3D();
 for(let i=0;i<n;i++){let q;if(rnd()<.6){const k=rnd()*N|0;q=toW(k,R(-8,8),0,R(-6,9));}else{const s=R(-10,END);q=C(s).addScaledVector(RIGHT(s),R(-6,6));}
  d.position.set(q.x,.02+rnd()*.02,q.z);d.rotation.set(-Math.PI/2+R(-.3,.3),0,R(0,6));d.scale.setScalar(R(.8,1.3));d.updateMatrix();im.setMatrixAt(i,d.matrix);}
 im.receiveShadow=true;scene.add(im);}
const PC=Math.round(360*Math.max(.45,DENS)),falling=new THREE.InstancedMesh(petalG,petalM,PC),pd=[];
for(let i=0;i<PC;i++)pd.push({x:R(0,36),y:R(0,13),z:R(0,36),v:R(.35,.8),sw:R(0,6),sa:R(.3,.9),rx:R(0,6),ry:R(0,6),sx:R(-2,2),sy:R(-2,2),s:R(.8,1.3)});
falling.castShadow=false;scene.add(falling);

/* ---------------- đom đóm, quầng đèn, sương ---------------- */
const FC=160,ff=new Float32Array(FC*3),ffd=[];for(let i=0;i<FC;i++)ffd.push([R(0,30),R(.3,3.2),R(0,30),R(0,6)]);
const ffG=new THREE.BufferGeometry();ffG.setAttribute('position',new THREE.BufferAttribute(ff,3));
const fireflies=new THREE.Points(ffG,new THREE.PointsMaterial({map:TX_SOFT,color:new THREE.Color(6,5,1.6),size:.22,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(fireflies);
const mkGlow=(arr,size,color)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));const q=new THREE.Points(g,new THREE.PointsMaterial({map:TX_SOFT,color,size,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(q);return q;};
const glowsA=mkGlow(glowA,1.6,new THREE.Color(3,1.5,.6)),glowsB=mkGlow(glowB,1.1,new THREE.Color(3,1.2,.45));
const mists=[];
for(let i=0;i<Math.round(30*DENS);i++){const s=R(-10,END),q=C(s).addScaledVector(RIGHT(s),R(-16,16));
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:TX_SOFT,transparent:true,opacity:.18,depthWrite:false}));sp.position.set(q.x,R(.4,1.4),q.z);sp.scale.set(R(20,34),R(2.5,4.5),1);scene.add(sp);mists.push(sp);}

/* ---------------- ánh sáng ---------------- */
const hemi=new THREE.HemisphereLight(0xffffff,0x334422,.2);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,2);sun.castShadow=true;
sun.shadow.mapSize.set(TQ[TIER].sh,TQ[TIER].sh);renderer.shadowMap.autoUpdate=false;
Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:180});sun.shadow.bias=-.00025;sun.shadow.normalBias=.04;
scene.add(sun,sun.target);
const warm=new THREE.PointLight(0xffa860,0,18,2);scene.add(warm);

flush();

/* ---------------- thời gian trong ngày (màu sRGB → tuyến tính) ---------------- */
const KF=[
 [0,  {top:'#9fb3d6',hor:'#f6d2c4',bot:'#cdb5a8',sun:'#ffc49a',si:2.6,sky:1.0,mtn:'#8d86a3',dir:[-.62,.16,.55],sa:1.2,night:0,exp:1.0,fog:.0045,cloud:.45,bloom:.35,god:.45}],
 [.28,{top:'#6f9bd6',hor:'#e9eef4',bot:'#d8d2c8',sun:'#fff1de',si:3.4,sky:1.15,mtn:'#7e8aa6',dir:[.35,.85,.35],sa:.7,night:0,exp:.95,fog:.0055,cloud:.55,bloom:.25,god:.14}],
 [.55,{top:'#7d8fc0',hor:'#f7c08e',bot:'#c9a690',sun:'#ff9d55',si:3.0,sky:1.05,mtn:'#8e6f78',dir:[.85,.12,-.25],sa:1.3,night:.05,exp:1.05,fog:.0075,cloud:.6,bloom:.45,god:.55}],
 [.7, {top:'#2e2d55',hor:'#d27f72',bot:'#4c3a45',sun:'#ff7a5c',si:1.2,sky:.8,mtn:'#3c2a3c',dir:[.92,.02,-.3],sa:1.2,night:.55,exp:1.25,fog:.0075,cloud:.55,bloom:.7,god:.3}],
 [.84,{top:'#0b1024',hor:'#2b2a45',bot:'#120f18',sun:'#a9b8ff',si:.3,sky:.5,mtn:'#0b0c16',dir:[-.35,.55,-.6],sa:.55,night:1,exp:1.35,fog:.0065,cloud:.35,bloom:1,god:.1}],
 [1,null]];KF[5][1]=KF[4][1];
const CK=['top','hor','bot','sun','mtn'],NK=['si','sky','sa','night','exp','fog','cloud','bloom','god'];
KF.forEach(k=>{const o=k[1];if(o._c)return;o._c=1;CK.forEach(n=>o[n]=lin(o[n]));o.dir=V(...o.dir).normalize();});
const K={};CK.forEach(n=>K[n]=new THREE.Color());K.dir=V();
function sampleK(t){let i=0;while(i<KF.length-2&&t>KF[i+1][0])i++;const a=KF[i],b=KF[i+1],f=sm(clamp01((t-a[0])/(b[0]-a[0]||1)));
  CK.forEach(n=>K[n].copy(a[1][n]).lerp(b[1][n],f));NK.forEach(n=>K[n]=lerp(a[1][n],b[1][n],f));K.dir.copy(a[1].dir).lerp(b[1].dir,f).normalize();return K;}
const TOD=t=>t<.2?'Bình minh':t<.45?'Ban ngày':t<.66?'Hoàng hôn':t<.76?'Chạng vạng':'Đêm';

/* =====================================================================
   12 GÓC MÁY (giữ nguyên bố cục, thêm khẩu độ cho độ sâu trường ảnh)
   ===================================================================== */
const SHOTS=[
 {n:'Toàn cảnh · đẩy vào',f:h=>({p:[.8,3.1,13.5-3.5*h],fov:40,ap:.8})},
 {n:'Góc thấp ngước lên',f:h=>({p:[2.4,.35+.35*h,6.4],ly:2.75,fov:46,ap:.7})},
 {n:'Tele nén hậu cảnh',f:h=>({p:[-1.8+3.4*h,2.2,17.5],fov:17,ap:1.6})},
 {n:'Cần cẩu hạ xuống',f:h=>({p:[2.6,9.2-3.4*h,5.6],fov:42,ap:.8})},
 {n:'Quay vòng quanh',f:h=>{const a=-.95+1*h;return{p:[Math.sin(a)*7.6,2.3,Math.cos(a)*7.6],fov:38,ap:1}}},
 {n:'Nghiêng Dutch',f:h=>({p:[-3.1,2.7,7.4-1.2*h],fov:34,roll:.15-.05*h,ap:1})},
 {n:'Dolly zoom',f:h=>{const d=5+8*h;return{p:[0,2.3,d],fov:2*Math.atan(2.4/d)*180/Math.PI,ap:.6+.8*h}}},
 {n:'Khung tiền cảnh',f:h=>({p:[-2.2+.9*h,2.05,9.2],fov:31,ap:1.3})},
 {n:'Lia từ cạnh bên',f:h=>{const a=1.2-.75*h;return{p:[Math.sin(a)*7.2,2.2,Math.cos(a)*7.2],fov:36,ap:1.1}}},
 {n:'Cao ba phần tư',f:h=>({p:[5.6-1.2*h,5.4,6.6],fov:38,ap:.9})},
 {n:'Sát mặt nước',f:h=>({p:[.4,.32,8.8-2.6*h],ly:2,fov:32,ap:1.4})},
 {n:'Kéo lùi toàn vườn',f:h=>({p:[0,2.5+6*h,7+17*h],ly:2.2+.6*h,fov:38+8*h,ap:1-.7*h})}
];
let narrow=false;
function sig(k,h){const S=SHOTS[k%SHOTS.length].f(h),sc=narrow?2.15:1;let y=PY+(S.p[1]-PY)*(narrow?1.2:1);y=Math.max(.26,y);
  return{pos:toW(k,S.p[0]*sc,y,S.p[2]*sc),tgt:toW(k,0,S.ly??PY,0),fov:S.fov,roll:S.roll||0,ap:S.ap??1};}
/* bố cục: vùng trống còn lại cho ảnh (ngoài thẻ thông tin), tính theo tỉ lệ màn hình */
const LAY={cx:[.5,.5],rw:[1,1],cy:.5,rh:1,cardTop:0};
function layout(){const w=VW,h=VH,cl=(a,x,b)=>Math.max(a,Math.min(b,x));
  narrow=w/h<.85||w<520;root.classList.toggle('stack',narrow);
  if(!narrow){const big=w>1000,lm=big?cl(18,.06*w,96):16,rm=big?cl(64,.09*w,130):46,cw=big?Math.min(430,.4*w):Math.min(380,.42*w);
    let a=lm+cw+18,b=w-40;LAY.cx[0]=(a+b)/2/w;LAY.rw[0]=(b-a)/w;
    a=26;b=w-rm-cw-18;LAY.cx[1]=(a+b)/2/w;LAY.rw[1]=(b-a)/w;
    LAY.cy=(72+h-66)/2/h;LAY.rh=(h-138)/h;}
  else{const top=78,bot=(LAY.cardTop||h*.55)-12;LAY.cx[0]=LAY.cx[1]=.5;LAY.rw[0]=LAY.rw[1]=.92;LAY.cy=(top+bot)/2/h;LAY.rh=Math.max(.2,(bot-top)/h);}}
function closeShot(k,u){const p=PRODUCTS[k],PW=PH*Math.min(p.aspect,1),fov=narrow?34:30,tn=Math.tan(fov*Math.PI/360),s=k%2;
  let d=Math.max(PH/(Math.min(.74,LAY.rh*.92)*2*tn),PW/(LAY.rw[s]*.9*2*tn*camera.aspect));d*=1.06-.08*u;
  const a=((k%3)-1)*.14+(u-.5)*.07,el=.035;
  return{pos:toW(k,Math.sin(a)*d,PY+Math.sin(el)*d,Math.cos(a)*d),tgt:toW(k,0,PY,0),fov,roll:0,ap:1.6,fw:PW/(2*d*tn*camera.aspect),fh:PH/(2*d*tn),s};}
/* ---------- hành trình camera: 1 đường bay liền mạch cho mỗi lần chuyển sản phẩm ---------- */
const VX=k=>k<0?0:.5-LAY.cx[k%2],VY=k=>k<0?0:.5-LAY.cy;
const introPose=()=>({pos:V(C(0).x+11,17,27),tgt:V(C(40).x,0,-40),fov:46,roll:0,ap:.15});
const rest=k=>k<0?introPose():closeShot(k,1);
function buildSeg(a){ /* đoạn bay từ điểm dừng a tới a+1 (a=-1: từ màn mở đầu) */
  const A=rest(a),b=a+1,Bc=closeShot(b,1),sg=[sig(b,0),sig(b,.5),sig(b,1)];
  const P=[A.pos],Tg=[A.tgt],F=[[A.fov,A.roll,A.ap]],VO=[[VX(a),VY(a)]];let via=0,tun=false;
  if(a>=0&&TUN.has(a)){tun=true;const sa=ST[a].s+5,sb=ST[b].s-5;
    for(let i=0;i<=4;i++){const s=lerp(sa,sb,i/4),c=C(s);c.y=2.05;P.push(c);const la=C(s+8);la.y=2;Tg.push(la);F.push([56,0,.2]);VO.push([0,VY(b)*.5]);via++;}}
  else{const m=A.pos.clone().lerp(sg[0].pos,.5);m.y=a<0?m.y+3:Math.max(A.pos.y,sg[0].pos.y,3)+10;
    P.push(m);Tg.push(A.tgt.clone().lerp(sg[0].tgt,.5));F.push([lerp(A.fov,sg[0].fov,.5)+5,0,.3]);VO.push([lerp(VX(a),VX(b),.5),lerp(VY(a),VY(b),.5)]);via=1;}
  sg.forEach(s=>{P.push(s.pos);Tg.push(s.tgt);F.push([s.fov,s.roll,s.ap]);VO.push([VX(b),VY(b)]);});
  P.push(Bc.pos);Tg.push(Bc.tgt);F.push([Bc.fov,0,Bc.ap]);VO.push([VX(b),VY(b)]);
  const cr=arr=>new THREE.CatmullRomCurve3(arr,false,'catmullrom',.5);
  const pc=new THREE.CatmullRomCurve3(P,false,'centripetal');pc.arcLengthDivisions=400;
  return{a,pc,tc:cr(Tg),fc:cr(F.map(f=>V(f[0],f[1]*50,f[2]*20))),vc:cr(VO.map(o=>V(o[0]*100,o[1]*100,0))),n:P.length,via,tun,len:pc.getLength()};
}
function navigate(to){
  to=Math.max(-1,Math.min(N-1,to));
  if(journey){if(to!==journey.to)queued=to;return;}
  if(to===stop)return;
  const dir=to>stop?1:-1,segs=[];let D=0;
  for(let k=stop;k!==to;k+=dir){const sg=buildSeg(dir>0?k:k-1);segs.push({sg,dir,c0:D});D+=sg.len;}
  const dur=reduce?10:(segs.length===1?Math.min(3.3,Math.max(2.1,1.6+D/42)):Math.min(5.2,Math.max(2.8,2.2+D/90)))*1000;
  if(to>=0)envFor(to);
  journey={from:stop,to,segs,D,t0:performance.now(),dur};markRail(to);
}
/* tăng tốc nhanh (phản hồi ngay khi cuộn) rồi hạ tốc dài và êm khi tới nơi */
const easeJ=t=>{const a=t*t*t*(t*(t*6-15)+10),b=1-Math.pow(1-t,3);return lerp(a,b,.35);};
const st={pos:V(),tgt:V(),fov:45,roll:0,vx:0,vy:0,ap:1,label:'',tod:0,t:1,moving:false},tmpF=V(),tmpO=V();
function evalCam(now){
  if(journey){
    const t=clamp01((now-journey.t0)/journey.dur),e=easeJ(t),dist=e*journey.D;
    let s=journey.segs[0];for(const q of journey.segs)if(dist>=q.c0)s=q;
    const p=clamp01((dist-s.c0)/s.sg.len),u=s.dir>0?p:1-p,sg=s.sg,tt=sg.pc.getUtoTmapping(u);
    sg.pc.getPoint(tt,st.pos);sg.tc.getPoint(tt,st.tgt);sg.fc.getPoint(tt,tmpF);sg.vc.getPoint(tt,tmpO);
    st.fov=tmpF.x;st.roll=tmpF.y/50;st.ap=Math.max(.1,tmpF.z/20);st.vx=tmpO.x/100;st.vy=tmpO.y/100;
    const idx=tt*(sg.n-1),b=sg.a+1;
    st.label=idx<sg.via+.6?(sg.a<0?'Mở cảnh · flycam':sg.tun?'Bay xuyên cổng torii':'Chuyển cảnh · cần cẩu'):idx<sg.via+3?SHOTS[b%SHOTS.length].n:'Tiến vào cận cảnh';
    st.tod=clamp01((sg.a+u)/Math.max(1,N-1));st.t=t;st.moving=true;
    if(t>=1){stop=journey.to;journey=null;const q=queued;queued=null;if(q!==null&&q!==stop)navigate(q);}
  }else{
    const r=rest(stop);st.pos.copy(r.pos);st.tgt.copy(r.tgt);st.fov=r.fov;st.roll=r.roll;st.ap=r.ap;st.vx=VX(stop);st.vy=VY(stop);
    st.tod=clamp01(Math.max(0,stop)/Math.max(1,N-1));st.t=1;st.moving=false;
    st.label=stop<0?'Mở cảnh':'Cận cảnh · '+(PRODUCTS[stop].caps[detIdx[stop]]||'');
  }
  return st;
}

/* =====================================================================
   HẬU KỲ: render HDR → DOF → bloom → grade (ACES) → FXAA
   ===================================================================== */
const HF=renderer.capabilities.isWebGL2||renderer.extensions.has('OES_texture_half_float')?THREE.HalfFloatType:THREE.UnsignedByteType;
const rtScene=new THREE.WebGLRenderTarget(1,1,{type:HF,depthBuffer:true});rtScene.depthTexture=new THREE.DepthTexture(1,1);rtScene.depthTexture.type=THREE.UnsignedIntType;
const rtDof=new THREE.WebGLRenderTarget(1,1,{type:HF,depthBuffer:false});
const rtLdr=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false});
const QV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const dofMat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tC:{value:null},tD:{value:null},near:{value:.1},far:{value:1500},focus:{value:8},ap:{value:10},px:{value:new THREE.Vector2()},maxR:{value:12},stepR:{value:.9}},vertexShader:QV,
  fragmentShader:`#include <packing>
  uniform sampler2D tC,tD;uniform float near,far,focus,ap,maxR,stepR;uniform vec2 px;varying vec2 vUv;
  float dep(vec2 uv){return -perspectiveDepthToViewZ(texture2D(tD,uv).x,near,far);}
  float coc(float d){return clamp(abs(d-focus)/d*ap,0.,maxR);}
  void main(){float cd=dep(vUv),cs=coc(cd);vec3 col=texture2D(tC,vUv).rgb;if(cs<.4){gl_FragColor=vec4(col,1.);return;}float tot=1.,rad=stepR;float ang=0.;
    for(int i=0;i<110;i++){if(rad>=maxR)break;vec2 tc=vUv+vec2(cos(ang),sin(ang))*px*rad;vec3 sc=texture2D(tC,tc).rgb;float sd=dep(tc),ss=coc(sd);
      if(sd>cd)ss=clamp(ss,0.,cs*2.);float m=smoothstep(rad-.5,rad+.5,ss);col+=mix(col/tot,sc,m);tot+=1.;rad+=stepR/rad;ang+=2.39996;}
    gl_FragColor=vec4(col/tot,1.);}`});
const rtGod=new THREE.WebGLRenderTarget(1,1,{depthBuffer:false});
const godMat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tD:{value:null},sun:{value:new THREE.Vector2()},vis:{value:0}},vertexShader:QV,
  fragmentShader:`uniform sampler2D tD;uniform vec2 sun;uniform float vis;varying vec2 vUv;
  void main(){vec2 d=sun-vUv;float L=length(d);vec2 st=d/36.;vec2 uv=vUv;float acc=0.,w=1.;
    for(int i=0;i<36;i++){acc+=step(.99999,texture2D(tD,uv).x)*w;w*=.95;uv+=st;}
    gl_FragColor=vec4(vec3(acc/14.*vis*smoothstep(1.3,.0,L)),1.);}`});
const gradeMat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tC:{value:null},tG:{value:null},godC:{value:new THREE.Color()},exposure:{value:1},time:{value:0},res:{value:new THREE.Vector2()},night:{value:0}},vertexShader:QV,
  fragmentShader:`uniform sampler2D tC,tG;uniform vec3 godC;uniform float exposure,time,night;uniform vec2 res;varying vec2 vUv;
  vec3 RRT(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
  vec3 aces(vec3 c){const mat3 I=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));const mat3 O=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));c*=exposure/.6;c=I*c;c=RRT(c);c=O*c;return clamp(c,0.,1.);}
  vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
  void main(){vec2 dc=vUv-.5;float r2=dot(dc,dc);float ca=.006*r2;
    vec3 c=vec3(texture2D(tC,vUv+dc*ca).r,texture2D(tC,vUv).g,texture2D(tC,vUv-dc*ca).b);
    c+=godC*texture2D(tG,vUv).r;
    c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c*vec3(.97,.96,1.04),c*vec3(1.03,1.,.96),smoothstep(.15,.75,l));
    c=mix(vec3(l),c,1.06);c=srgb(c);
    c*=1.-.32*smoothstep(.12,.62,r2*1.9);
    float g=fract(sin(dot(vUv*res+fract(time)*91.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*(.025+night*.02);
    gl_FragColor=vec4(c,1.);}`});
const fxaaMat=new THREE.ShaderMaterial(THREE.FXAAShader);fxaaMat.depthTest=fxaaMat.depthWrite=false;
const quad=new THREE.FullScreenQuad();
const bloom=new THREE.UnrealBloomPass(new THREE.Vector2(256,256),.3,.55,2.2);

function resize(){
  VW=Math.max(1,root.clientWidth);VH=Math.max(1,root.clientHeight);
  const w=VW,h=VH,sc=PR*dyn,W=Math.round(w*sc),H=Math.round(h*sc),q=TQ[TIER];
  renderer.setPixelRatio(PR);renderer.setSize(w,h,false);
  camera.aspect=w/h;
  rtScene.setSize(W,H);rtDof.setSize(W,H);rtLdr.setSize(W,H);rtGod.setSize(Math.max(1,W>>2),Math.max(1,H>>2));bloom.setSize(Math.round(W/q.bloom),Math.round(H/q.bloom));
  dofMat.uniforms.maxR.value=q.dof[0];dofMat.uniforms.stepR.value=q.dof[1];
  dofMat.uniforms.px.value.set(1/W,1/H);gradeMat.uniforms.res.value.set(W,H);fxaaMat.uniforms.resolution.value.set(1/W,1/H);
  layout();
}
let lastCT=0,ctT=0;
function watchCard(now){if(!narrow||now-ctT<250)return;ctT=now;const r=$('card').getBoundingClientRect().top-root.getBoundingClientRect().top;if(Math.abs(r-lastCT)>6){lastCT=r;LAY.cardTop=r;layout();}}
new ResizeObserver(()=>resize()).observe(root);addEventListener('resize',resize);resize();
let mx=0,my=0;root.addEventListener('pointermove',e=>{const r=root.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1;lastInput=performance.now();});

let prev=performance.now(),lastLabel='',mxs=0,mys=0;
const dummy=new THREE.Object3D(),tmp=V(),fogC=new THREE.Color();
const pre=new Set();function L2pre(k){const key=k+(chosen[PRODUCTS[k].id]||'');if(pre.has(key))return;pre.add(key);detailList(k).forEach(s=>getTex(s,()=>{}));}
function wrap(v,size){return((v%size)+size)%size-size/2}
let frameNo=0,visible=true,ftAvg=16,lastAdapt=0,lastShadow=0,firstFrames=0,skip=0;
new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;},{threshold:0}).observe(root);
function setTier(t){TIER=t;const q=TQ[t];PR=Math.min(devicePixelRatio,q.pr);dyn=1;
  sun.shadow.mapSize.set(q.sh,q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}renderer.shadowMap.needsUpdate=true;resize();}
$('q').onclick=()=>{const order=['auto',2,1,0],i=order.indexOf(tierMode);tierMode=order[(i+1)%order.length];setTier(tierMode==='auto'?AUTO_TIER:tierMode);
  $('q').textContent=tierMode==='auto'?'Tự động':TQ[tierMode].label;};
function frame(now){
  requestAnimationFrame(frame);
  if(!visible||document.hidden){prev=now;return;}
  const idle=!journey&&now-lastInput>1500&&firstFrames>4;
  if(idle){skip=(skip+1)%(now-lastInput>8000?3:2);if(skip){return;}}
  const rawDt=now-prev,dt=Math.min(.05,rawDt/1000);prev=now;const tm=now/1000;frameNo++;
  /* độ phân giải động: chỉ đo khi đang bay (lúc đó vẽ mọi khung) */
  if(journey&&rawDt<200){ftAvg+=(rawDt-ftAvg)*.08;
    if(now-lastAdapt>1000&&tierMode==='auto'){if(ftAvg>24&&dyn>.6){dyn=Math.max(.6,dyn-.1);lastAdapt=now;resize();}else if(ftAvg<15&&dyn<1){dyn=Math.min(1,dyn+.05);lastAdapt=now;resize();}}}
  watchCard(now);
  const v=evalCam(now),act=journey?Math.max(0,journey.to):Math.max(0,stop);
  camera.position.copy(v.pos);
  /* chuột rê nhẹ + "thở" khi đứng yên, làm mượt để không giật */
  mxs+=(mx-mxs)*(1-Math.pow(.02,dt));mys+=(my-mys)*(1-Math.pow(.02,dt));
  if(!reduce){const k2=v.moving?.4:1;camera.position.x+=mxs*.22*k2+Math.sin(tm*.35)*.04;camera.position.y+=-mys*.12*k2+Math.sin(tm*.5)*.03;}
  camera.up.copy(UP);camera.lookAt(v.tgt);if(v.roll)camera.rotateZ(v.roll);camera.fov=v.fov;
  const W=VW,H=VH;camera.setViewOffset(W,H,v.vx*W,v.vy*H,W,H);camera.updateMatrixWorld();

  /* môi trường */
  const tod=v.tod,k=sampleK(tod),night=k.night;
  /* ánh sáng môi trường: theo điểm dừng gần nhất (đã tính sẵn) */
  {const key=Math.round(tod*(N-1));if(key!==envKey){const rt=envFor(key);scene.environment=rt.texture;envKey=key;}}
  applySky(k);skyU.time.value=reduce?0:tm;
  SUNV.value.copy(k.dir).transformDirection(camera.matrixWorldInverse);SUNC.value.copy(k.sun).multiplyScalar(k.si*.35);
  sky.position.copy(camera.position);stars.position.copy(camera.position);stars.material.opacity=night;
  fogC.copy(skyU.hor.value);scene.fog.color.copy(fogC);scene.fog.density=k.fog;
  mtns.forEach((m,i)=>m.material.color.copy(fogC).lerp(k.mtn,[.35,.55,.75][i]));
  hemi.color.copy(skyU.top.value);hemi.groundColor.setRGB(.05,.07,.03);hemi.intensity=.15;
  sun.color.copy(k.sun);sun.intensity=k.si;
  sun.target.position.copy(v.tgt);sun.position.copy(v.tgt).addScaledVector(k.dir,80);
  ponds.forEach(p=>{const u=p.material.uniforms;u.time.value=reduce?0:tm*.4;u.sunDirection.value.copy(k.dir);u.sunColor.value.copy(k.sun);u.waterColor.value.copy(fogC).multiplyScalar(.12);const near=p.position.distanceTo(camera.position)<60,real=TQ[TIER].water>0;p.visible=near&&real;p.userData.plain.visible=near&&!real;});
  mists.forEach(m=>{m.material.color.copy(fogC);m.material.opacity=.08-night*.03;});
  mFire.emissiveIntensity=.3+night*12;mChochin.emissiveIntensity=.2+night*10;mChochinR.emissiveIntensity=.15+night*8;
  glowsA.material.opacity=night;glowsB.material.opacity=night;fireflies.material.opacity=night;
  photoMats.forEach(m=>m.uniforms.dim.value=1-night*.08);EXPU.value=k.exp;
  warm.intensity=night*3;warm.position.copy(toW(act,0,4.6,2.6));
  bloom.strength=k.bloom;
  root.classList.toggle('night',night>.55);

  /* giao diện */
  const J=journey,heroOn=J?((J.from<0&&v.t<.12)||(J.to<0&&v.t>.85)):stop<0;
  const cardOn=J?(J.to>=0&&v.t>.9):stop>=0;
  $('hero').classList.toggle('off',!heroOn);$('card').classList.toggle('on',cardOn);$('card').classList.add('close');
  $('count').style.opacity=heroOn?0:1;$('chips').style.opacity=heroOn?0:1;$('note').style.opacity=heroOn?0:1;
  if(!J||v.t>.35||shown<0)showCard(act);
  updateDetail(act,detIdx[act]);
  for(let i=Math.max(0,act-1);i<=Math.min(N-1,act+1);i++)showImg(i,detailList(i)[detIdx[i]]);
  L2pre(act);
  /* nút ‹ › cạnh ảnh khi đứng yên */
  {const show=!J&&stop>=0;['pPrev','pNext'].forEach(id=>$(id).classList.toggle('show',show));
   if(show){const c=closeShot(stop,1),W2=VW,H2=VH,cx=LAY.cx[c.s]*W2,cy=LAY.cy*H2,half=Math.min(c.fw*W2/2+34,LAY.rw[c.s]*W2/2-4);
     const L=narrow?Math.max(30,cx-c.fw*W2/2+30):Math.max(30,cx-half),Rr=narrow?Math.min(W2-30,cx+c.fw*W2/2-30):Math.min(W2-30,cx+half);
     $('pPrev').style.left=L+'px';$('pNext').style.left=Rr+'px';$('pPrev').style.top=$('pNext').style.top=cy+'px';}}
  photoMats.forEach(m=>{const u=m.uniforms;if(u.mixv.value>0)u.mixv.value=Math.max(0,u.mixv.value-dt*2.6);});
  /* tải trước ảnh chi tiết của sản phẩm đang xem */
  const mm=Math.round(12/Math.tan(v.fov*Math.PI/360)),fst=Math.max(1.4,8/(.6+v.ap*2)).toFixed(1),lab=`${v.label} · ${mm}mm f/${fst} · ${TOD(tod)}`;
  if(lab!==lastLabel){$('shotl').textContent=lab;lastLabel=lab;}

  /* chuyển động */
  windU.value=reduce?0:tm;
  const cp=camera.position;
  for(let i=0;i<PC;i++){const d=pd[i];
    if(!reduce){d.y-=d.v*dt;d.x+=Math.sin(tm*.6+d.sw)*d.sa*dt+.25*dt;if(d.y<0)d.y+=13;d.rx+=d.sx*dt;d.ry+=d.sy*dt;}
    dummy.position.set(cp.x+wrap(d.x-cp.x,36),d.y,cp.z+wrap(d.z-cp.z,36));dummy.rotation.set(d.rx,d.ry,0);dummy.scale.setScalar(dummy.position.distanceTo(cp)<(v.moving?2.5:5)?0:d.s);dummy.updateMatrix();falling.setMatrixAt(i,dummy.matrix);}
  falling.instanceMatrix.needsUpdate=true;
  if(night>.01){for(let i=0;i<FC;i++){const f=ffd[i],j=reduce?0:tm;ff[i*3]=v.tgt.x+wrap(f[0]-v.tgt.x+Math.sin(j*.5+f[3])*1.5,30);ff[i*3+1]=f[1]+Math.sin(j*.9+f[3])*.3;ff[i*3+2]=v.tgt.z+wrap(f[2]-v.tgt.z+Math.cos(j*.4+f[3])*1.5,30);}ffG.attributes.position.needsUpdate=true;}

  /* render */
  if(journey||now-lastShadow>450){renderer.shadowMap.needsUpdate=true;lastShadow=now;}
  renderer.setRenderTarget(rtScene);renderer.render(scene,camera);
  const du=dofMat.uniforms;du.tC.value=rtScene.texture;du.tD.value=rtScene.depthTexture;du.near.value=camera.near;du.far.value=camera.far;
  du.focus.value=camera.position.distanceTo(v.tgt);du.ap.value=v.ap*(TIER?9:5)*(VH*PR*dyn/900);
  quad.material=dofMat;renderer.setRenderTarget(rtDof);quad.render(renderer);
  bloom.render(renderer,null,rtDof,dt,false);
  const gu=gradeMat.uniforms;
  /* tia nắng: chỉ khi mặt trời/trăng ở phía trước camera */
  {const sw=camera.position.clone().addScaledVector(k.dir,500),fw=V(0,0,-1).applyQuaternion(camera.quaternion),front=fw.dot(k.dir);
   const on=TQ[TIER].god&&front>.05&&k.god>.01;gu.tG.value=rtGod.texture;gu.godC.value.copy(k.sun).multiplyScalar(on?k.god*Math.min(1,front*3):0);
   if(on){sw.project(camera);godMat.uniforms.sun.value.set(sw.x*.5+.5,sw.y*.5+.5);godMat.uniforms.vis.value=1;godMat.uniforms.tD.value=rtScene.depthTexture;quad.material=godMat;renderer.setRenderTarget(rtGod);quad.render(renderer);}}
  gu.tC.value=rtDof.texture;gu.exposure.value=k.exp;gu.time.value=tm;gu.night.value=night;
  quad.material=gradeMat;renderer.setRenderTarget(rtLdr);quad.render(renderer);
  fxaaMat.uniforms.tDiffuse.value=rtLdr.texture;quad.material=fxaaMat;renderer.setRenderTarget(null);quad.render(renderer);
  if(++firstFrames===4){$('loader').classList.add('done');window.dispatchEvent(new Event('tm3d:ready'));}
}
requestAnimationFrame(frame);
NAV=navigate;SETCOLOR=setColor;

/* Chống đè chữ trên mọi cỡ màn hình: dòng đếm và ghi chú chỉ là thông tin phụ,
   nên tự ẩn khi chạm thẻ sản phẩm hoặc nút lọc (vị trí thẻ phụ thuộc chiều cao màn hình). */
(function(){
  const card=$('card'),chips=$('chips'),side=[$('count'),$('note')];
  const hit=(a,b)=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();
    return x.width>0&&y.width>0&&!(x.right+10<=y.left||y.right+10<=x.left||x.bottom+10<=y.top||y.bottom+10<=x.top);};
  const guard=()=>{
    const cardOn=card&&+getComputedStyle(card).opacity>0.05;
    side.forEach(el=>{
      if(!el)return;
      const bad=(cardOn&&hit(el,card))||(chips&&hit(el,chips));
      el.classList.toggle('tm-ovl',!!bad);
    });
  };
  addEventListener('resize',guard);
  if(window.ResizeObserver&&card)new ResizeObserver(guard).observe(card);
  /* chỉ kiểm tra khi cảnh đang hiện: getBoundingClientRect/getComputedStyle ép trình duyệt tính lại layout */
  setInterval(()=>{if(visible&&!document.hidden)guard();},350);guard();
})();

}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
