/* ============ EDIT THIS PART ============ */
const NAME = "Olakunle";
const FROM = "Okhai";   // your name or nickname

/* The 4 romantic riddles that lock the page. "answers" are lowercase spellings you'll accept. */
const RIDDLES = [
  { q:"I beat without being told, skip when you smile, and race when you walk in. What am I?",
    answers:["heart","a heart","my heart","the heart"],
    hint:"Put your hand on your chest.",
    reward:"Yes, the heart. Mine did something funny when we started talking." },
  { q:"The more of me you give away, the more of me you have. Everyone wants me, and few people find me. What am I?",
    answers:["love","a crush","feelings"],
    hint:"Four letters. The most famous feeling there is.",
    reward:"Love. Handle it gently and it only grows." },
  { q:"No wand, no spell, yet one day we started talking and everything felt different. What was it?",
    answers:["magic","magical","it was magic","just like magic"],
    hint:"Abracadabra. It starts with an M.",
    reward:"Magic. That is exactly what it felt like." },
  { q:"I'm the first thought when I wake up and the last one before I sleep. Who am I thinking about?",
    answers:["you","me","olakunle","kunle"],
    hint:"Look in the mirror.",
    reward:"You. It was always going to be you." }
];

/* Optional photos. Put the files in the photos folder and list them here. Leave empty for none. */
const PHOTOS = [
  { src:"photos/1.jpg", caption:"My Luna" },
  { src:"photos/2.jpg", caption:"May this year taste as sweet as you are." },
];

/* Drawn cards (no photos needed). Change the captions as you like. */
const CARDS = [

  { art:"pot",   cap:"Keep cooking up good things." },
  { art:"frame", cap:"Some moments deserve a frame." },
  { art:"bag",   cap:"Here's to a year full of good surprises." },
  { art:"star",  cap:"You light up more than just your own day." },
  { art:"heart", cap:"Someone is smiling because of you." }
];

const LETTER_TITLE = "Heart Symphony - by Okhai";
const LETTER = [
  `The cool sounds of instruments do play,
  Warming my heart full of display,
  The colors visible in all shades of grey
  Like his smile doth take me away`,

  `A picture of him i painted,
  In my head, he looks never tainted
  His face as godly as the moon who never drifted,
  my heart flutters seeing his smile, as radiant as morning dew`,

  `His flowery scent trails, a love note sweet,
  As perfect as the perfume that we meet,
  Each kiss on the lips, he gives with care,
  Tender, soaring, beyond compare.`,

  `His eyes, like stars on a clear night sky,
  Shine bright with love, and catch my sigh,
  His touch, a gentle breeze that soothes my soul,
  With him my heart beats in perfect role`
];
/* ============ END EDIT ============ */

/* floating doodle background */
(function(){
  const ids=['cake','bag','frame','pot','star','heart'],r=(a,b)=>a+Math.random()*(b-a);let h='';
  for(let i=0;i<36;i++){const s=r(44,100)|0;
    h+=`<svg viewBox="0 0 64 64" style="left:${r(-3,95).toFixed(1)}%;top:${r(-3,95).toFixed(1)}%;width:${s}px;height:${s}px;--dx:${r(-70,70)|0}px;--dy:${r(-90,90)|0}px;--r0:${r(-25,25)|0}deg;--r1:${r(-35,35)|0}deg;--t:${r(7,16).toFixed(1)}s;--d:-${r(0,14).toFixed(1)}s"><use href="#${ids[i%6]}"/></svg>`}
  document.getElementById('bg').innerHTML=h;
})();

const app=document.getElementById('app'),song=document.getElementById('song'),snd=document.getElementById('snd');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
let step=0,muted=false;

function startMusic(){
  song.volume=.85;
  song.play().then(()=>snd.classList.remove('hide')).catch(()=>{});
}
song.addEventListener('error',()=>snd.classList.add('hide'));
snd.onclick=()=>{muted=!muted;if(muted){song.pause();snd.textContent='♪ Music off'}else{song.play();snd.textContent='♪ Music on'}};

function lockIcon(state){
  const open=state==='on';
  return `<svg viewBox="0 0 24 24" class="${state}"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="${open?'M8 11V8a4 4 0 017.4-2':'M8 11V8a4 4 0 018 0v3'}"/></svg>`;
}
const locks=()=>`<div class="locks" aria-label="Locks">${RIDDLES.map((_,i)=>lockIcon(i<step?'on':i===step?'now':'')).join('')}</div>`;

function welcome(){
  app.innerHTML=`<div class="mid"><h1>Hey <span class="name">${esc(NAME)}</span></h1>
  <p>Someone made you a little something for your birthday. Four locks stand in the way, and each one has a riddle. Ready?</p>
  <button id="go">Open your surprise</button></div>`;
  document.getElementById('go').onclick=()=>{startMusic();show()};
}

function show(){
  if(step>=RIDDLES.length)return opened();
  const c=RIDDLES[step];
  app.innerHTML=`${locks()}<h2>Lock ${step+1} of ${RIDDLES.length}</h2><div class="riddle">${esc(c.q)}</div>
  <input id="ans" placeholder="Type your answer" autocomplete="off" autocapitalize="none" enterkeyhint="go">
  <div class="msg" id="msg" role="alert"></div><button id="chk">Unlock</button>
  <button class="ghost" id="hb">Need a hint?</button><div class="hint" id="hint"></div>`;
  const inp=document.getElementById('ans');
  const check=()=>{
    if(c.answers.map(norm).includes(norm(inp.value)))reward();
    else{document.getElementById('msg').textContent='Not quite. Try again.';inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake')}
  };
  document.getElementById('chk').onclick=check;
  inp.onkeydown=e=>{if(e.key==='Enter')check()};
  document.getElementById('hb').onclick=function(){document.getElementById('hint').textContent=c.hint;this.classList.add('hide')};
}

function reward(){
  const c=RIDDLES[step];step++;
  app.innerHTML=`${locks()}<div class="mid"><p class="reward">${esc(c.reward)}</p><button id="nx">${step>=RIDDLES.length?'Open the last lock':'Next lock'}</button></div>`;
  document.getElementById('nx').onclick=show;
}

function opened(){
  app.innerHTML=`${locks()}<div class="mid"><h1>Every lock is open.</h1><p>Come on in, <span class="name" style="font-size:24px">${esc(NAME)}</span>.</p><button id="in">Enter</button></div>`;
  confetti();
  document.getElementById('in').onclick=collage;
}

function collage(){
  const rots=[-4,3,-2,5,-5,2,-3,4,-1,3];
  const photos=PHOTOS.map(p=>`<div class="pol"><div class="pic"><img src="${esc(p.src)}" alt="${esc(p.caption||'')}" onerror="this.closest('.pol').remove()"></div><div class="cap">${esc(p.caption||'')}</div></div>`);
  const cards=CARDS.map(c=>`<div class="pol"><div class="pic"><svg viewBox="0 0 64 64"><use href="#${c.art}"/></svg></div><div class="cap">${esc(c.cap)}</div></div>`);
  const all=[...photos,...cards].map((h,i)=>h.replace('class="pol"',`class="pol" style="--rot:${rots[i%rots.length]}deg"`)).join('');
  app.innerHTML=`<div class="hero"><small>Today belongs to</small><h1><span class="name">${esc(NAME)}</span></h1><small>Happy birthday!</small></div>
  <div class="board">${all}</div>
  <div class="letter"><h2>${esc(LETTER_TITLE)}</h2>${LETTER.map(l=>`<p>${esc(l)}</p>`).join('')}<p style="margin:0;color:var(--soft)">From ${esc(FROM)}</p></div>
  <div class="wish" id="wish"><p style="margin:0 0 6px;color:var(--ink)">Make a wish, then tap the candle.</p>
   <svg viewBox="0 0 64 64" id="cdl" role="button" tabindex="0" aria-label="Blow out the candle"><path d="M10 56h44M12 56V40h40v16M12 48c6 4 8-4 14 0s8-4 14 0 8-4 12 0M18 40V30h28v10"/><path d="M32 30V20"/><path class="flame" d="M32 20c-4-4 0-8 0-12 0 4 4 8 0 12z" fill="#e0b64f" stroke="#e0b64f"/></svg>
   <p id="wm" style="margin:0;min-height:28px;color:var(--ink)"></p></div>`;
  window.scrollTo(0,0);
  const w=document.getElementById('wish'),c=document.getElementById('cdl');
  const blow=()=>{if(w.classList.contains('out'))return;w.classList.add('out');document.getElementById('wm').textContent='Wish made. I hope it comes true.';confetti()};
  c.onclick=blow;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blow()}};
  confetti();
}

function confetti(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const cv=document.getElementById('fx'),x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
  const cols=['#6c7bd9','#e0b64f','#1d1d22','#a9b4f0', '#ff0505'];
  const P=Array.from({length:120},()=>({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.5,w:6+Math.random()*6,h:10+Math.random()*8,v:2+Math.random()*3,r:Math.random()*6,s:(Math.random()-.5)*.2,c:cols[Math.random()*4|0]}));
  let f=0;(function t(){x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.y+=p.v;p.r+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});if(++f<260)requestAnimationFrame(t);else x.clearRect(0,0,cv.width,cv.height)})();
}
welcome();
