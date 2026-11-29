const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SOUND_CONFIG={volume:.045,pitchVariation:.03,storageKey:'portfolio-click-sound',sounds:{soft:{frequency:760,endFrequency:520,duration:.06,gain:.65},tab:{frequency:980,endFrequency:720,duration:.055,gain:.65},open:{frequency:520,endFrequency:340,duration:.08,gain:.8},close:{frequency:680,endFrequency:380,duration:.075,gain:.75}}};
let soundContext=null,soundEnabled=true;
const soundButton=$('#snd');
try{soundEnabled=localStorage.getItem(SOUND_CONFIG.storageKey)!=='off'}catch(error){console.warn('Preferensi suara tidak dapat dibaca.',error)}
const updateSoundButton=()=>{soundButton.setAttribute('aria-pressed',String(soundEnabled));soundButton.setAttribute('aria-label',`Suara klik: ${soundEnabled?'aktif':'mati'}`);soundButton.textContent=soundEnabled?'🔊':'🔈'};
const setSoundEnabled=enabled=>{soundEnabled=enabled;updateSoundButton();try{localStorage.setItem(SOUND_CONFIG.storageKey,soundEnabled?'on':'off')}catch(error){console.warn('Preferensi suara tidak dapat disimpan.',error)}};
function playSound(type){
 if(!soundEnabled||RM)return;
 const preset=SOUND_CONFIG.sounds[type]||SOUND_CONFIG.sounds.soft;
 const AudioContextClass=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextClass)return;
 soundContext=soundContext||new AudioContextClass();
 if(soundContext.state==='suspended')soundContext.resume().catch(error=>console.warn('AudioContext tidak dapat dilanjutkan.',error));
 const now=soundContext.currentTime,variation=1+(Math.random()*2-1)*SOUND_CONFIG.pitchVariation;
 const oscillator=soundContext.createOscillator(),gain=soundContext.createGain();
 const duration=preset.duration,peak=SOUND_CONFIG.volume*preset.gain;
 oscillator.type='triangle';
 oscillator.frequency.setValueAtTime(preset.frequency*variation,now);
 oscillator.frequency.exponentialRampToValueAtTime(preset.endFrequency*variation,now+duration);
 gain.gain.setValueAtTime(.0001,now);
 gain.gain.exponentialRampToValueAtTime(peak,now+.004);
 gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
 oscillator.connect(gain);gain.connect(soundContext.destination);
 oscillator.start(now);oscillator.stop(now+duration+.005);
}
updateSoundButton();
document.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;const target=e.target.closest('[data-snd]');if(target)playSound(target.dataset.snd)});
document.addEventListener('click',e=>{
 const toggle=e.target.closest('#snd');
 if(toggle){setSoundEnabled(!soundEnabled);if(soundEnabled)playSound('soft');return}
 if(e.detail===0){const target=e.target.closest('[data-snd]');if(target)playSound(target.dataset.snd)}
});
$('#y').textContent=new Date().getFullYear();
const CERTS=[{s:"assets/images/usb2026-live-coding-juara1.jpg",t:"Juara 1 Live Coding",d:"USB 2026",a:"Sertifikat Juara 1 Live Coding USB 2026"},{s:"assets/images/usb2026-pengembangan-bisnis-tik-harapan1.jpg",t:"Juara Harapan 1 Pengembangan Bisnis TIK",d:"USB 2026",a:"Sertifikat Juara Harapan 1 Pengembangan Bisnis TIK USB 2026"},{s:"assets/images/usb2026-menulis-artikel-peserta.jpg",t:"Peserta Menulis Artikel",d:"USB 2026",a:"Sertifikat peserta lomba Menulis Artikel USB 2026"}];
const MUSIC_TRACKS=[{type:'track',id:'3hEfpBHxgieRLz4t3kLNEg'}];
const musicPlayer=$('#music-player'),musicLink=$('#music-link');
if(MUSIC_TRACKS.length){
 const track=MUSIC_TRACKS[0],player=document.createElement('iframe');
 player.className='music-player';player.title='Spotify player';player.loading='lazy';
 player.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
 player.src=`https://open.spotify.com/embed/${encodeURIComponent(track.type)}/${encodeURIComponent(track.id)}?utm_source=generator&theme=0`;
 musicPlayer.append(player);
 musicLink.href=`https://open.spotify.com/${encodeURIComponent(track.type)}/${encodeURIComponent(track.id)}`;
}else{musicLink.hidden=true}
$('#cg').innerHTML=CERTS.map((c,i)=>`<button class="cert" data-i="${i}" data-snd="open"><img src="${c.s}" alt="${c.a}" loading="lazy"><div><b>${c.t}</b><span>${c.d}</span></div></button>`).join('');
const SK=[["Python","python-plain"],["C++","cplusplus-plain"],["Java","java-plain"],["Pascal"],["HTML5","html5-plain"],["CSS3","css3-plain"],["JavaScript","javascript-plain"],["PHP","php-plain"],["MySQL","mysql-plain"],["Oracle SQL","oracle-original"],["Git","git-plain"],["GitHub","github-original"],["XAMPP","xampp-original"],["Linux","linux-plain"],["R","r-plain"],["Figma","figma-plain"]];
$('#tg').innerHTML=SK.map(([n,i])=>`<div class="tk">${i?`<i class="devicon-${i}"></i>`:`<div class="mo">${n[0]}</div>`}${n}</div>`).join('');
// tabs
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button,.pn').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#'+b.dataset.t).classList.add('on')});
// lightbox
const PROJECT_IMAGES=[
 {id:'blue-arena',thumbnail:'assets/images/project-blue-arena-futsal-thumb.jpg',full:'assets/images/project-blue-arena-futsal.jpg',thumbnailWidth:800,thumbnailHeight:363,fullWidth:1917,alt:'Halaman beranda Blue Arena Futsal dengan menu Gallery, Booking, Lapangan Dipesan, dan FAQ'},
 {id:'rental',thumbnail:'assets/images/project-rental-pendakian-thumb.jpg',full:'assets/images/project-rental-pendakian.jpg',thumbnailWidth:800,thumbnailHeight:366,fullWidth:1901,alt:'Halaman beranda aplikasi Rental Alat Pendakian dengan katalog tenda, carrier, dan sleeping bag'},
 {id:'personal-portfolio',thumbnail:'assets/images/project-personal-portfolio-thumb.jpg',full:'assets/images/project-personal-portfolio.jpg',thumbnailWidth:800,thumbnailHeight:362,fullWidth:1905,alt:'Tampilan beranda Personal Portfolio dengan navigasi Home, About, Portfolio, Contact, dan kartu profil developer'}
];
PROJECT_IMAGES.forEach(project=>{
 const button=$(`[data-project-image="${project.id}"]`),image=$('img',button);
 image.sizes='(max-width: 900px) 90vw, 322px';
 image.srcset=`${project.thumbnail} ${project.thumbnailWidth}w, ${project.full} ${project.fullWidth}w`;
 image.src=project.thumbnail;
 image.alt=project.alt;
});
const LIGHTBOX_ITEMS=[...CERTS,...PROJECT_IMAGES.map(project=>({s:project.full,a:project.alt}))];
let li=0;const lb=$('#lb'),lim=$('img',lb),lbStatus=$('.lb-status',lb);
const show=i=>{
 li=(i+LIGHTBOX_ITEMS.length)%LIGHTBOX_ITEMS.length;
 const item=LIGHTBOX_ITEMS[li];
 lb.classList.add('on','loading');
 lim.hidden=false;
 lbStatus.textContent='Memuat gambar…';
 lim.alt=item.a;
 lim.onload=()=>{lb.classList.remove('loading');lbStatus.textContent=''};
 lim.onerror=()=>{lb.classList.remove('loading');lim.hidden=true;lbStatus.textContent='Gambar penuh gagal dimuat.'};
 lim.src=item.s;
 if(lim.complete){if(lim.naturalWidth){lb.classList.remove('loading');lbStatus.textContent=''}else{lim.onerror()}}
 $('.x',lb).focus();
};
document.addEventListener('click',e=>{
 const certificate=e.target.closest('.cert');
 if(certificate)show(+certificate.dataset.i);
 const project=e.target.closest('[data-project-image]');
 if(project){const index=PROJECT_IMAGES.findIndex(item=>item.id===project.dataset.projectImage);if(index<0)throw new Error(`Unknown project image: ${project.dataset.projectImage}`);show(CERTS.length+index)}
});
document.addEventListener('keydown',e=>{
 if((e.key==='Enter'||e.key===' ')&&!e.repeat&&e.target.matches('.cert[role="button"]')){e.preventDefault();playSound('open');show(+e.target.dataset.i)}
 if(!lb.classList.contains('on'))return;
 if(e.key==='Escape'){playSound('close');lb.classList.remove('on')}
 if(e.key==='ArrowRight'){playSound('tab');show(li+1)}
 if(e.key==='ArrowLeft'){playSound('tab');show(li-1)}
});
lb.onclick=e=>{if(e.target===lb||e.target.className==='x')lb.classList.remove('on')};$('.pv',lb).onclick=()=>show(li-1);$('.nx',lb).onclick=()=>show(li+1);
// scrollspy + top button
const secs=$$('main section'),links=$$('.nav a');
addEventListener('scroll',()=>{let cur=secs[0].id;secs.forEach(s=>{if(scrollY>=s.offsetTop-260)cur=s.id});links.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));$('#top').classList.toggle('s',scrollY>500&&cur!=='portfolio')},{passive:true});
// glitch once + count up
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const t=e.target;if(t.classList.contains('glt'))t.classList.add('go');else{const n=+t.dataset.n;let k=0;const it=setInterval(()=>{t.textContent=++k;if(k>=n)clearInterval(it)},300)}}),{threshold:.6});
$$('.glt,[data-n]').forEach(x=>io.observe(x));
// form -> mailto
$('#f').onsubmit=e=>{e.preventDefault();location.href=`mailto:faturrahmansyakib95@gmail.com?subject=${encodeURIComponent($('#s').value||'Pesan dari portofolio')}&body=${encodeURIComponent($('#m').value+'\n\n— '+$('#n').value)}`};
// stars
const cv=$('#stars'),cx=cv.getContext('2d');let S=[];const rs=()=>{cv.width=innerWidth;cv.height=innerHeight;S=Array.from({length:Math.min(140,innerWidth/8)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.3+.2,p:Math.random()*6}))};rs();addEventListener('resize',rs);
(function d(t){cx.clearRect(0,0,cv.width,cv.height);S.forEach(s=>{cx.globalAlpha=.35+.35*Math.sin(t/900+s.p);cx.fillStyle='#cfe0ff';cx.beginPath();cx.arc(s.x,s.y,s.r,0,7);cx.fill()});if(!RM)requestAnimationFrame(d)})(0);
if(!RM)setInterval(()=>{const e=document.createElement('i');e.className='shoot';e.style.left=Math.random()*70+'%';e.style.top=Math.random()*40+'%';document.body.appendChild(e);setTimeout(()=>e.remove(),1500)},4500);
const card=$('#card'),stage=$('#stage'),dragHint=$('#drag-hint');
const BASE_ANGLE=3,ANGLE_LIMIT=25,YAW_LIMIT=12;
let angle=BASE_ANGLE,velocity=0,targetAngle=BASE_ANGLE,yaw=0,targetYaw=0;
let dragging=false,activePointerId=null,animationStarted=false,cardVisible=false;
let animationFrame=0,lastFrameTime=0,hintDismissed=false;
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const stopCardAnimation=()=>{if(animationFrame){cancelAnimationFrame(animationFrame);animationFrame=0}lastFrameTime=0};
const applyCardTransform=()=>{
 const setTransform=()=>{card.style.transform=`translateX(-50%) rotateY(${yaw}deg) rotate(${angle}deg)`};
 setTransform();
 const bounds=card.getBoundingClientRect();
 const fitsViewport=rect=>rect.left>=4&&rect.right<=innerWidth-4&&rect.top>=-4&&rect.bottom<=innerHeight+4;
 if(!fitsViewport(bounds)){
  const requestedAngle=angle,requestedYaw=yaw;
  let low=0,high=1,best=0;
  for(let i=0;i<12;i++){
   const ratio=(low+high)/2;
   angle=BASE_ANGLE+(requestedAngle-BASE_ANGLE)*ratio;
   yaw=requestedYaw*ratio;
   setTransform();
   const candidate=card.getBoundingClientRect();
   if(fitsViewport(candidate)){best=ratio;low=ratio}else high=ratio;
  }
  angle=BASE_ANGLE+(requestedAngle-BASE_ANGLE)*best;
  yaw=requestedYaw*best;
  if(dragging){targetAngle=angle;targetYaw=yaw}
  velocity=0;
  setTransform();
 }
};
const requestCardFrame=()=>{
 if(animationStarted&&cardVisible&&!animationFrame)animationFrame=requestAnimationFrame(animateCard);
};
function animateCard(time){
 animationFrame=0;
 if(!animationStarted||!cardVisible)return;
 const delta=lastFrameTime?Math.min(2,(time-lastFrameTime)/16.667):1;
 lastFrameTime=time;
 if(RM){
  if(dragging){angle=targetAngle;yaw=targetYaw}
 }else if(dragging){
  velocity+=(targetAngle-angle)*.18*delta;
  velocity*=Math.pow(.72,delta);
  angle+=velocity*delta;
  yaw+=(targetYaw-yaw)*Math.min(1,.25*delta);
 }else{
  velocity+=(BASE_ANGLE-angle)*.025*delta;
  velocity*=Math.pow(.86,delta);
  angle+=velocity*delta;
  yaw+=(0-yaw)*Math.min(1,.18*delta);
 }
 angle=clamp(angle,-ANGLE_LIMIT,ANGLE_LIMIT);
 applyCardTransform();
 const settled=RM?!dragging:!dragging&&Math.abs(angle-BASE_ANGLE)<.05&&Math.abs(yaw)<.05&&Math.abs(velocity)<.05;
 if(settled){
  angle=RM?angle:BASE_ANGLE;
  if(!RM){yaw=0;velocity=0;applyCardTransform()}
  lastFrameTime=0;
  return;
 }
 if(dragging&&Math.abs(targetAngle-angle)<.05&&Math.abs(targetYaw-yaw)<.05){
  velocity=0;
  lastFrameTime=0;
  return;
 }
 requestCardFrame();
}
card.addEventListener('pointerdown',event=>{
 if(!event.isPrimary||(event.pointerType==='mouse'&&event.button!==0))return;
 dragging=true;activePointerId=event.pointerId;velocity=0;
 if(!hintDismissed&&dragHint){hintDismissed=true;dragHint.classList.add('is-hidden')}
 card.setPointerCapture(event.pointerId);
 requestCardFrame();
});
card.addEventListener('pointermove',event=>{
 if(!dragging||event.pointerId!==activePointerId)return;
 const stageBounds=stage.getBoundingClientRect();
 const x=(event.clientX-stageBounds.left-stageBounds.width/2)/stageBounds.width;
 targetAngle=clamp(BASE_ANGLE+x*120,-ANGLE_LIMIT,ANGLE_LIMIT);
 const cardBounds=card.getBoundingClientRect();
 targetYaw=clamp((event.clientX-(cardBounds.left+cardBounds.width/2))/(cardBounds.width/2)*YAW_LIMIT,-YAW_LIMIT,YAW_LIMIT);
 requestCardFrame();
});
const releaseCard=event=>{
 if(event.pointerId!==activePointerId)return;
 activePointerId=null;dragging=false;
 if(RM){angle=targetAngle;yaw=targetYaw;velocity=0;applyCardTransform();lastFrameTime=0;stopCardAnimation()}
 else{targetAngle=BASE_ANGLE;targetYaw=0;requestCardFrame()}
};
card.addEventListener('pointerup',releaseCard);
card.addEventListener('pointercancel',releaseCard);
const cardObserver=new IntersectionObserver(entries=>{
 cardVisible=entries[entries.length-1].isIntersecting;
 if(cardVisible)requestCardFrame();else stopCardAnimation();
},{threshold:0});
cardObserver.observe(card);
document.addEventListener('preloader:removed',()=>{animationStarted=true;requestCardFrame()},{once:true});

function initPreloader(){
 const loader=$('#preloader'),value=$('#preloader-value'),track=$('.preloader-track'),progress=$('#preloader-progress'),status=$('#preloader-status');
 const MIN_DURATION=1000,MAX_DURATION=8000,EXIT_DURATION=600,REDUCED_MIN_DURATION=300;
 const SESSION_KEY='portfolio-preloader-seen';
 let seen=false;
 try{seen=sessionStorage.getItem(SESSION_KEY)==='1';sessionStorage.setItem(SESSION_KEY,'1')}catch(error){console.warn('Preferensi preloader tidak dapat disimpan.',error)}
 let finished=false,failSafeTimer=0;
 const removeLoader=()=>{loader.remove();document.body.classList.remove('preloading');document.body.classList.add('preloader-finished');document.dispatchEvent(new Event('preloader:removed'))};
 const finish=animate=>{
  if(finished)return;
  finished=true;
  clearTimeout(failSafeTimer);
  loader.setAttribute('aria-hidden','true');
  if(animate&&!RM){loader.classList.add('is-exiting');setTimeout(removeLoader,EXIT_DURATION)}else removeLoader();
 };
 if(seen){finish(false);return}

 const images=[...document.images].filter(image=>image.getAttribute('src')||image.getAttribute('srcset'));
 const completedImages=new WeakSet();
 let settledImages=0,fontReady=false,windowReady=document.readyState==='complete';
 const total=images.length+2,startedAt=performance.now();
 let displayed=0,lastFrame=startedAt,forcedProgressStart=0,forcedProgressValue=0;
 const render=percent=>{
  const clamped=Math.max(0,Math.min(100,percent)),rounded=Math.floor(clamped);
  value.textContent=String(rounded);
  progress.style.width=`${clamped}%`;
  track.setAttribute('aria-valuenow',String(rounded));
  status.textContent=rounded===100?'Siap':'Memuat assets...';
 };
 const settleImage=(image,failed=false)=>{
  if(completedImages.has(image))return;
  completedImages.add(image);settledImages++;
  if(failed)console.warn('Gambar gagal dimuat saat preloader berjalan.',image.currentSrc||image.src);
 };
 images.forEach(image=>{
  const onComplete=()=>settleImage(image,image.naturalWidth===0);
  if(image.complete){onComplete();return}
  image.addEventListener('load',onComplete,{once:true});
  image.addEventListener('error',onComplete,{once:true});
  image.loading='eager';
  if(image.complete)onComplete();
 });
 if(document.fonts&&document.fonts.ready){
  document.fonts.ready.then(()=>{fontReady=true},error=>{fontReady=true;console.warn('Font tidak selesai dimuat.',error)});
 }else{fontReady=true}
 if(!windowReady)addEventListener('load',()=>{windowReady=true},{once:true});

 const isReady=()=>settledImages===images.length&&fontReady&&windowReady;
 const update=now=>{
  if(finished)return;
  if(forcedProgressStart){
   const fraction=RM?1:Math.min(1,(now-forcedProgressStart)/EXIT_DURATION);
   displayed=forcedProgressValue+(100-forcedProgressValue)*fraction;render(displayed);
   if(fraction>=1){render(100);finish(!RM);return}
   requestAnimationFrame(update);return;
  }
  const elapsed=now-startedAt,target=(settledImages+(fontReady?1:0)+(windowReady?1:0))/total*100;
  const easing=RM?1:1-Math.exp(-Math.max(0,now-lastFrame)/180);
  displayed+=(target-displayed)*easing;
  if(Math.abs(target-displayed)<.1)displayed=target;
  lastFrame=now;render(displayed);
  const minDuration=RM?REDUCED_MIN_DURATION:MIN_DURATION;
  if(isReady()&&elapsed>=minDuration&&displayed>=99.9){render(100);finish(!RM);return}
  requestAnimationFrame(update);
 };
 failSafeTimer=setTimeout(()=>{
  if(RM){render(100);finish(false);return}
  forcedProgressValue=displayed;forcedProgressStart=performance.now();
 },MAX_DURATION-2*EXIT_DURATION);
 requestAnimationFrame(update);
}

initPreloader();