
(()=>{'use strict';
const META_THEMES={
 classic:{n:'Classic',i:['●','●','●','●'],unlock:'free',cost:0,score:0,tier:'STARTER'},
 fruit:{n:'Fruit Bowl',i:['🍓','🍊','🫐','🍏'],unlock:'score',cost:0,score:5000,tier:'COMMON'},
 ocean:{n:'Ocean',i:['🐠','🐟','🐡','🦀'],unlock:'coins',cost:1200,score:0,tier:'COMMON'},
 traffic:{n:'Traffic',i:['🚗','🚕','🚙','🏎️'],unlock:'score',cost:0,score:15000,tier:'UNCOMMON'},
 gems:{n:'Gems',i:['💎','🔷','🔶','🟣'],unlock:'coins',cost:3000,score:0,tier:'UNCOMMON'},
 space:{n:'Space',i:['🪐','🌎','🌕','☄️'],unlock:'score',cost:0,score:30000,tier:'RARE'},
 neon:{n:'Neon',i:['✦','✚','◆','⬢'],unlock:'coins',cost:5000,score:0,tier:'RARE'},
 retro:{n:'Retro',i:['■','▲','●','◆'],unlock:'score',cost:0,score:45000,tier:'EPIC'},
 candy:{n:'Candy Rush',i:['🍬','🍭','🍫','🧁'],unlock:'coins',cost:7500,score:0,tier:'EPIC'},
 jungle:{n:'Jungle',i:['🐸','🦜','🐒','🦎'],unlock:'score',cost:0,score:60000,tier:'EPIC'},
 storm:{n:'Storm',i:['⚡','🌧️','❄️','🌪️'],unlock:'coins',cost:9000,score:0,tier:'EPIC'},
 lava:{n:'Lava Core',i:['🔥','🌋','☀️','💥'],unlock:'score',cost:0,score:75000,tier:'LEGENDARY'},
 cyber:{n:'Cyber Grid',i:['◈','⬡','✦','▣'],unlock:'coins',cost:12000,score:0,tier:'LEGENDARY'},
 galaxy:{n:'Galaxy',i:['🌌','⭐','🌠','🛸'],unlock:'score',cost:0,score:90000,tier:'LEGENDARY'},
 royal:{n:'Royal',i:['👑','♛','💠','⚜️'],unlock:'coins',cost:16000,score:0,tier:'MYTHIC'},
 void:{n:'The Void',i:['⚫','◉','✹','✦'],unlock:'score',cost:0,score:100000,tier:'MYTHIC'}
};
const META_CH=[
 {id:'burst25',n:'Getting Started',d:'Burst 25 groups.',goal:25,reward:150,key:'groups'},
 {id:'burst75',n:'Pop Habit',d:'Burst 75 groups.',goal:75,reward:300,key:'groups'},
 {id:'burst150',n:'Chain Worker',d:'Burst 150 groups.',goal:150,reward:550,key:'groups'},
 {id:'burst300',n:'Demolition Crew',d:'Burst 300 groups.',goal:300,reward:900,key:'groups'},
 {id:'burst600',n:'Board Breaker',d:'Burst 600 groups.',goal:600,reward:1600,key:'groups'},
 {id:'burst1200',n:'Ripple Machine',d:'Burst 1,200 groups.',goal:1200,reward:3000,key:'groups'},
 {id:'score10',n:'Five Figures',d:'Reach a best score of 10,000.',goal:10000,reward:180,key:'score'},
 {id:'score25',n:'Deep Ripple',d:'Reach a best score of 25,000.',goal:25000,reward:350,key:'score'},
 {id:'score50',n:'Pressure Master',d:'Reach a best score of 50,000.',goal:50000,reward:700,key:'score'},
 {id:'score75',n:'Elite',d:'Reach a best score of 75,000.',goal:75000,reward:1100,key:'score'},
 {id:'score100',n:'Untouchable',d:'Reach a best score of 100,000.',goal:100000,reward:1800,key:'score'},
 {id:'score150',n:'Beyond',d:'Reach a best score of 150,000.',goal:150000,reward:3500,key:'score'},
 {id:'chain2',n:'Double Trouble',d:'Reach a ×2 chain.',goal:2,reward:120,key:'chain'},
 {id:'chain3',n:'Domino Effect',d:'Reach a ×3 chain.',goal:3,reward:260,key:'chain'},
 {id:'chain4',n:'Shockwave',d:'Reach a ×4 chain.',goal:4,reward:500,key:'chain'},
 {id:'chain5',n:'Cataclysm',d:'Reach a ×5 chain.',goal:5,reward:900,key:'chain'},
 {id:'chain6',n:'Aftershock',d:'Reach a ×6 chain.',goal:6,reward:1600,key:'chain'},
 {id:'chain7',n:'Unstable Reality',d:'Reach a ×7 chain.',goal:7,reward:3000,key:'chain'},
 {id:'turn40',n:'Settled In',d:'Survive 40 turns in one game.',goal:40,reward:150,key:'turns'},
 {id:'turn60',n:'Staying Alive',d:'Survive 60 turns in one game.',goal:60,reward:300,key:'turns'},
 {id:'turn80',n:'Pressure Cooker',d:'Survive 80 turns in one game.',goal:80,reward:550,key:'turns'},
 {id:'turn100',n:'Endurance',d:'Survive 100 turns in one game.',goal:100,reward:950,key:'turns'},
 {id:'turn125',n:'Marathon',d:'Survive 125 turns in one game.',goal:125,reward:1700,key:'turns'},
 {id:'turn150',n:'Immortal',d:'Survive 150 turns in one game.',goal:150,reward:3200,key:'turns'},
 {id:'games10',n:'Regular',d:'Finish 10 games.',goal:10,reward:150,key:'games'},
 {id:'games25',n:'Committed',d:'Finish 25 games.',goal:25,reward:320,key:'games'},
 {id:'games50',n:'Dedicated',d:'Finish 50 games.',goal:50,reward:600,key:'games'},
 {id:'games100',n:'Centurion',d:'Finish 100 games.',goal:100,reward:1100,key:'games'},
 {id:'games175',n:'Veteran',d:'Finish 175 games.',goal:175,reward:2000,key:'games'},
 {id:'games300',n:'Ripple Addict',d:'Finish 300 games.',goal:300,reward:3600,key:'games'},
 {id:'moves250',n:'Hands On',d:'Make 250 ripple moves.',goal:250,reward:150,key:'moves'},
 {id:'moves600',n:'Tap Tap Tap',d:'Make 600 ripple moves.',goal:600,reward:330,key:'moves'},
 {id:'moves1250',n:'Manipulator',d:'Make 1,250 ripple moves.',goal:1250,reward:650,key:'moves'},
 {id:'moves2500',n:'Board Controller',d:'Make 2,500 ripple moves.',goal:2500,reward:1200,key:'moves'},
 {id:'moves5000',n:'Five Thousand',d:'Make 5,000 ripple moves.',goal:5000,reward:2200,key:'moves'},
 {id:'moves10000',n:'Ten Thousand Taps',d:'Make 10,000 ripple moves.',goal:10000,reward:4000,key:'moves'},
 {id:'r3_5',n:'Big Bang',d:'Trigger 5 maximum-radius burst ripples.',goal:5,reward:160,key:'radius3'},
 {id:'r3_20',n:'Heavy Hitter',d:'Trigger 20 maximum-radius burst ripples.',goal:20,reward:350,key:'radius3'},
 {id:'r3_50',n:'Wave Maker',d:'Trigger 50 maximum-radius burst ripples.',goal:50,reward:700,key:'radius3'},
 {id:'r3_100',n:'Seismic',d:'Trigger 100 maximum-radius burst ripples.',goal:100,reward:1300,key:'radius3'},
 {id:'r3_250',n:'Tidal Force',d:'Trigger 250 maximum-radius burst ripples.',goal:250,reward:2400,key:'radius3'},
 {id:'r3_500',n:'World Shaker',d:'Trigger 500 maximum-radius burst ripples.',goal:500,reward:4500,key:'radius3'},
 {id:'group5',n:'Five Alive',d:'Burst a group of 5 at once.',goal:5,reward:130,key:'maxGroup'},
 {id:'group6',n:'Six Pack',d:'Burst a group of 6 at once.',goal:6,reward:280,key:'maxGroup'},
 {id:'group7',n:'Lucky Seven',d:'Burst a group of 7 at once.',goal:7,reward:550,key:'maxGroup'},
 {id:'group8',n:'Eight Ball',d:'Burst a group of 8 at once.',goal:8,reward:1000,key:'maxGroup'},
 {id:'group10',n:'Perfect Ten',d:'Burst a group of 10 at once.',goal:10,reward:1900,key:'maxGroup'},
 {id:'group12',n:'Monster Group',d:'Burst a group of 12 at once.',goal:12,reward:3800,key:'maxGroup'},
];
const META_DEFAULT={
 coins:0,theme:'classic',owned:['classic'],groups:0,bestChain:0,claimed:[],lastBest:0,bestTurns:0,
 games:0,totalScore:0,moves:0,radius3:0,maxGroup:0
};
let meta=(()=>{
 try{
   const saved=JSON.parse(localStorage.getItem('rippleMeta')||'{}');
   const merged=Object.assign({},META_DEFAULT,saved);
   if(!Array.isArray(merged.owned))merged.owned=['classic'];
   if(!merged.owned.includes('classic'))merged.owned.unshift('classic');
   if(!Array.isArray(merged.claimed))merged.claimed=[];
   return merged;
 }catch(_){
   return Object.assign({},META_DEFAULT);
 }
})();
function metaSave(){
 localStorage.setItem('rippleMeta',JSON.stringify(meta));
 metaHUD();
}
function metaBest(){
 return Math.max(Number(localStorage.getItem('rippleBest')||0),Number(meta.lastBest)||0);
}
function syncScoreThemeUnlocks(show=false){
 let changed=false;
 const b=metaBest();
 Object.entries(META_THEMES).forEach(([k,t])=>{
   if(t.unlock==='score' && b>=t.score && !meta.owned.includes(k)){
     meta.owned.push(k);
     changed=true;
     if(show)metaToast(t.n+' unlocked!');
   }
 });
 return changed;
}
function metaHUD(){
 syncScoreThemeUnlocks(false);
 const b=document.getElementById('metaBest'),c=document.getElementById('metaCoins');
 if(b)b.textContent=metaBest().toLocaleString();
 if(c)c.textContent=meta.coins.toLocaleString();
 metaPreview();
}
function metaPreview(){
 const e=document.getElementById('metaPreview');if(!e)return;
 const t=META_THEMES[meta.theme]||META_THEMES.classic;
 e.innerHTML=t.i.map((x,k)=>{
   if(meta.theme==='classic')return `<i style="background:${['#56b5ff','#8a6cff','#ff6b83','#35d0b2'][k]}"></i>`;
   return `<i style="background:transparent;box-shadow:none;width:auto;height:auto">${x}</i>`;
 }).join('');
}
function metaToast(s){
 const e=document.getElementById('metaToast');if(!e)return;
 e.textContent=s;e.classList.remove('hidden');
 clearTimeout(metaToast.t);metaToast.t=setTimeout(()=>e.classList.add('hidden'),1700);
}
function metaThemes(){
 const changed=syncScoreThemeUnlocks(true);
 if(changed)localStorage.setItem('rippleMeta',JSON.stringify(meta));

 const h=document.getElementById('metaHeading'),c=document.getElementById('metaContent');
 h.textContent='THEME SHOP';c.innerHTML='';

 Object.entries(META_THEMES).forEach(([k,t])=>{
   const owned=meta.owned.includes(k);
   const selected=meta.theme===k;
   const scoreOK=t.unlock!=='score'||metaBest()>=t.score;
   const canBuy=t.unlock==='coins' && meta.coins>=t.cost;

   const d=document.createElement('div');
   d.className='theme-row'+(selected?' selected':'')+(t.tier==='LEGENDARY'?' legendary':t.tier==='MYTHIC'?' mythic':'');

   let status='';
   let label='';
   let disabled=false;

   if(owned){
     status='Owned';
     label=selected?'SELECTED':'USE';
   }else if(t.unlock==='score'){
     status='Reach '+t.score.toLocaleString()+' best score';
     label='LOCKED';
     disabled=true;
   }else if(t.unlock==='coins'){
     status=t.cost.toLocaleString()+' coins';
     label=canBuy?'BUY':'LOCKED';
     disabled=!canBuy;
   }else{
     status='Included';
     label='USE';
   }

   d.innerHTML=`<div class="theme-tier">${t.tier}</div>
     <div class="theme-icons">${t.i.join(' ')}</div><b>${t.n}</b>
     <small>${status}</small>
     <button class="theme-buy ${(!owned&&canBuy)?'buy':''}" ${disabled?'disabled':''}>${label}</button>`;

   d.querySelector('button').onclick=()=>{
     if(owned){
       meta.theme=k;
     }else if(t.unlock==='coins'&&canBuy){
       meta.coins-=t.cost;
       meta.owned.push(k);
       meta.theme=k;
       metaToast(t.n+' unlocked!');
     }
     metaSave();metaThemes();
   };
   c.appendChild(d);
 });
 document.getElementById('metaModal').classList.remove('hidden');
}
function metaChallengeValue(q){
 if(q.key==='groups')return meta.groups||0;
 if(q.key==='score')return metaBest();
 if(q.key==='chain')return meta.bestChain||0;
 if(q.key==='turns')return meta.bestTurns||0;
 if(q.key==='games')return meta.games||0;
 if(q.key==='moves')return meta.moves||0;
 if(q.key==='radius3')return meta.radius3||0;
 if(q.key==='maxGroup')return meta.maxGroup||0;
 return 0;
}
let metaChallengePage=0;
function metaChallenges(){
 const h=document.getElementById('metaHeading'),c=document.getElementById('metaContent');
 h.textContent='CHALLENGES';c.innerHTML='';
 const perPage=6,pages=Math.ceil(META_CH.length/perPage);
 metaChallengePage=Math.max(0,Math.min(pages-1,metaChallengePage));

 const nav=document.createElement('div');nav.className='challenge-page-nav';
 for(let i=0;i<pages;i++){
   const btn=document.createElement('button');
   btn.textContent=i+1;
   if(i===metaChallengePage)btn.classList.add('active');
   btn.onclick=()=>{metaChallengePage=i;metaChallenges()};
   nav.appendChild(btn);
 }
 c.appendChild(nav);

 META_CH.slice(metaChallengePage*perPage,metaChallengePage*perPage+perPage).forEach(q=>{
   const val=metaChallengeValue(q),done=meta.claimed.includes(q.id),d=document.createElement('div');
   d.className='challenge-row'+(done?' completed':'');
   d.innerHTML=`<b>${done?'✓ ':''}${q.n}</b>
     <small>${q.d} • +${q.reward.toLocaleString()} coins</small>
     <div class="progress"><div style="width:${Math.min(100,val/q.goal*100)}%"></div></div>
     <small>${Math.min(val,q.goal).toLocaleString()} / ${q.goal.toLocaleString()}</small>`;
   c.appendChild(d);
 });
 document.getElementById('metaModal').classList.remove('hidden');
}
function metaCheck(){
 const unlocked=syncScoreThemeUnlocks(true);
 META_CH.forEach(q=>{
   const val=metaChallengeValue(q);
   if(val>=q.goal&&!meta.claimed.includes(q.id)){
     meta.claimed.push(q.id);
     meta.coins+=q.reward;
     metaToast(q.n+' +'+q.reward.toLocaleString()+' coins');
   }
 });
 metaSave();
}
window.addEventListener('DOMContentLoaded',()=>{
 syncScoreThemeUnlocks(false);
 metaSave();
 const hb=document.getElementById('gameHomeBtn');
 if(hb)hb.onclick=()=>document.getElementById('metaHome').classList.remove('hidden');
 document.getElementById('metaPlay').onclick=()=>document.getElementById('metaHome').classList.add('hidden');
 document.getElementById('metaThemes').onclick=metaThemes;
 document.getElementById('metaChallenges').onclick=metaChallenges;
 document.getElementById('metaClose').onclick=()=>document.getElementById('metaModal').classList.add('hidden');
});

const W=8,H=10,$=id=>document.getElementById(id);
const COL=['#56b5ff','#8a6cff','#ff6b83','#35d0b2'];
let board=[],score=0,best=Number(localStorage.getItem('rippleBest')||0),turn=0,ended=false,busy=false,chainCount=0;

function emptyBoard(){return Array.from({length:H},()=>Array(W).fill(null))}
function inb(x,y){return x>=0&&x<W&&y>=0&&y<H}
function countFilled(){return board.flat().filter(v=>v!==null).length}
function occupancy(){return countFilled()/(W*H)}

function reset(){
  board=emptyBoard();score=0;turn=0;ended=false;busy=false;chainCount=0;
  seed(16);$('over').classList.add('hidden');$('message').textContent='Tap a cell. Ripples affect up to 3 blocks away.';render();
}

function seed(n){
  for(let i=0;i<n;i++){
    let tries=120;
    while(tries--){
      const x=Math.floor(Math.random()*W),y=Math.floor(Math.random()*H);
      if(board[y][x]===null){board[y][x]=Math.floor(Math.random()*COL.length);break}
    }
  }
}

function addIncomingDots(){
  const occ=occupancy();
  let n=1;
  // Pressure increases with BOTH run length and board occupancy.
  if(turn>=10 || occ>.48)n=2;
  if(turn>=22 || occ>.68)n=3;
  if(turn>=36 || occ>.82)n=4;

  for(let i=0;i<n;i++){
    let tries=160;
    while(tries--){
      const x=Math.floor(Math.random()*W),y=Math.floor(Math.random()*H);
      if(board[y][x]===null){board[y][x]=Math.floor(Math.random()*COL.length);break}
    }
  }
}

const THEME_FX={
 classic:{mode:'classic',tap:'#eaf2ff'},
 fruit:{mode:'fruit',tap:'#ff7a70'},
 ocean:{mode:'ocean',tap:'#54d9ff'},
 traffic:{mode:'traffic',tap:'#ffd166'},
 gems:{mode:'gems',tap:'#a98cff'},
 space:{mode:'space',tap:'#8e80ff'},
 neon:{mode:'neon',tap:'#35f2d0'},
 retro:{mode:'retro',tap:'#ffd166'},
 candy:{mode:'candy',tap:'#ff7ac8'},
 jungle:{mode:'jungle',tap:'#59e08b'},
 storm:{mode:'storm',tap:'#9fd7ff'},
 lava:{mode:'lava',tap:'#ff6b42'},
 cyber:{mode:'cyber',tap:'#39f2ff'},
 galaxy:{mode:'galaxy',tap:'#bd8cff'},
 royal:{mode:'royal',tap:'#ffd76a'},
 void:{mode:'void',tap:'#7d58ff'}
};
function activeFx(){return THEME_FX[meta.theme]||THEME_FX.classic}
function fxParticleClass(){return 'particle fx-'+activeFx().mode}
function styleFxParticle(p,color,i){
 const mode=activeFx().mode;
 p.className=fxParticleClass();
 p.style.background=color;
 p.style.borderColor=color;
 if(mode==='jungle'){p.textContent='🍃';p.style.background='transparent'}
 if(mode==='storm'){p.textContent='⚡';p.style.background='transparent'}
 if(mode==='galaxy'||mode==='royal'){p.textContent='✦';p.style.background='transparent'}
 if(mode==='candy'){
   const candy=['#ff6b83','#ffd166','#56b5ff','#35d0b2'];
   p.style.background=candy[i%candy.length];
 }
 if(mode==='traffic' && i%2===0)p.style.background='#fff3b0';
 if(mode==='lava' && i%2===0)p.style.background='#ffd166';
 if(mode==='cyber' && i%2===0)p.style.background='#8a6cff';
}
function makeRippleVisual(cx,cy){
  const wrap=$('boardWrap'),b=$('board'),r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
  const cellW=r.width/W,cellH=r.height/H,fx=activeFx();
  const ring=document.createElement('div');
  ring.className='ripple-ring fx-ring-'+fx.mode;
  ring.style.left=(r.left-wr.left+(cx+.5)*cellW)+'px';
  ring.style.top=(r.top-wr.top+(cy+.5)*cellH)+'px';
  ring.style.setProperty('--fx-color',fx.tap);
  wrap.appendChild(ring);
  setTimeout(()=>ring.remove(),520);
}

function makeGroupRippleVisual(cx,cy,radius,color){
  const wrap=$('boardWrap'),b=$('board'),r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
  const cell=Math.min(r.width/W,r.height/H),fx=activeFx();
  const ring=document.createElement('div');
  ring.className='group-ripple-ring fx-ring-'+fx.mode;
  ring.style.left=(r.left-wr.left+cx*(r.width/W))+'px';
  ring.style.top=(r.top-wr.top+cy*(r.height/H))+'px';
  ring.style.setProperty('--group-diameter',(cell*(radius*2+1))+'px');
  ring.style.setProperty('--group-color',color);
  ring.style.setProperty('--fx-color',fx.mode==='void'?'#7d58ff':color);
  wrap.appendChild(ring);

  if(fx.mode==='void'){
    const core=document.createElement('div');
    core.className='void-core';
    core.style.left=ring.style.left;core.style.top=ring.style.top;
    wrap.appendChild(core);
    setTimeout(()=>core.remove(),560);
  }
  setTimeout(()=>ring.remove(),560);
}

function computeBurstRippleMoves(cx,cy,radius){
  const snapshot=board.map(row=>row.slice()),moves=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(snapshot[y][x]===null)continue;

    // Centre is fractional, so use grid-distance from group centre.
    const dx=(x+.5)-cx,dy=(y+.5)-cy;
    const dist=Math.abs(dx)+Math.abs(dy);
    if(dist<.5 || dist>radius+.5)continue;

    let sx=0,sy=0;
    if(Math.abs(dx)>=Math.abs(dy))sx=Math.sign(dx);
    else sy=Math.sign(dy);

    const nx=x+sx,ny=y+sy;
    if(inb(nx,ny)&&snapshot[ny][nx]===null){
      moves.push({x,y,nx,ny,v:snapshot[y][x],dist});
    }
  }
  moves.sort((a,b)=>b.dist-a.dist);
  return moves;
}

function computeRippleMoves(cx,cy){
  const snapshot=board.map(r=>r.slice()),moves=[];

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(snapshot[y][x]===null)continue;
    const dx=x-cx,dy=y-cy;
    const manhattan=Math.abs(dx)+Math.abs(dy);

    // V2 rule: max ripple radius = 3 blocks.
    if(manhattan<1 || manhattan>3)continue;

    let sx=0,sy=0;
    if(Math.abs(dx)>=Math.abs(dy))sx=Math.sign(dx);
    else sy=Math.sign(dy);

    const nx=x+sx,ny=y+sy;
    if(inb(nx,ny) && snapshot[ny][nx]===null){
      moves.push({x,y,nx,ny,v:snapshot[y][x],dist:manhattan});
    }
  }

  // Furthest pieces move first so outward movement feels physical.
  moves.sort((a,b)=>b.dist-a.dist);
  return moves;
}

function applyRippleMoves(moves){
  const usedFrom=new Set(),usedTo=new Set();
  for(const m of moves){
    const a=m.x+','+m.y,b=m.nx+','+m.ny;
    if(usedFrom.has(a)||usedTo.has(b))continue;
    if(board[m.y][m.x]===null || board[m.ny][m.nx]!==null)continue;

    board[m.ny][m.nx]=board[m.y][m.x];
    board[m.y][m.x]=null;
    usedFrom.add(a);usedTo.add(b);
  }
}

function findGroups(){
  const seen=new Set(),groups=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(board[y][x]===null || seen.has(x+','+y))continue;

    const v=board[y][x],q=[[x,y]],g=[];
    seen.add(x+','+y);

    while(q.length){
      const [cx,cy]=q.shift();
      g.push([cx,cy]);

      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nx=cx+dx,ny=cy+dy,k=nx+','+ny;
        if(inb(nx,ny) && board[ny][nx]===v && !seen.has(k)){
          seen.add(k);q.push([nx,ny]);
        }
      }
    }

    // V2: requires FOUR matching connected dots.
    if(g.length>=4)groups.push({cells:g,color:v});
  }
  return groups;
}

function centerOf(group){
  let sx=0,sy=0;
  group.cells.forEach(([x,y])=>{sx+=x+.5;sy+=y+.5});
  return {x:sx/group.cells.length,y:sy/group.cells.length};
}

function animateMerge(group){
  return new Promise(resolve=>{
    const wrap=$('boardWrap'),b=$('board'),r=b.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
    const cw=r.width/W,ch=r.height/H,c=centerOf(group),fx=activeFx();
    const centerX=r.left-wr.left+c.x*cw, centerY=r.top-wr.top+c.y*ch;
    const color=COL[group.color],ghosts=[];

    group.cells.forEach(([x,y])=>{
      const g=document.createElement('div');
      g.className='merge-ghost fx-ghost-'+fx.mode;
      g.style.width=(cw*.58)+'px';g.style.height=(ch*.58)+'px';
      g.style.left=(r.left-wr.left+(x+.5)*cw-cw*.29)+'px';
      g.style.top=(r.top-wr.top+(y+.5)*ch-ch*.29)+'px';

      if(meta.theme==='classic'){
        g.style.background=color;
      }else{
        g.style.background='transparent';
        g.textContent=META_THEMES[meta.theme].i[group.color%META_THEMES[meta.theme].i.length];
        g.style.fontSize=Math.min(cw,ch)*.56+'px';
        g.style.display='grid';g.style.placeItems='center';
      }
      wrap.appendChild(g);ghosts.push(g);
    });

    requestAnimationFrame(()=>{
      ghosts.forEach(g=>{
        g.style.left=(centerX-cw*.29)+'px';
        g.style.top=(centerY-ch*.29)+'px';
        g.style.transform=fx.mode==='void'?'scale(.18) rotate(180deg)':'scale(.55)';
        g.style.opacity='.6';
      });
    });

    setTimeout(()=>{
      ghosts.forEach(g=>g.remove());

      const core=document.createElement('div');
      core.className='burst-core fx-core-'+fx.mode;
      core.style.width=(cw*.82)+'px';core.style.height=(ch*.82)+'px';
      core.style.left=centerX+'px';core.style.top=centerY+'px';
      core.style.background=fx.mode==='void'?'#030309':color;
      core.style.setProperty('--fx-color',color);
      wrap.appendChild(core);

      const count=fx.mode==='fruit'?18:fx.mode==='candy'?20:fx.mode==='void'?14:12;
      for(let i=0;i<count;i++){
        const p=document.createElement('div');
        styleFxParticle(p,color,i);
        p.style.left=(centerX-4)+'px';p.style.top=(centerY-4)+'px';

        const ang=Math.PI*2*i/count + Math.random()*.22;
        let dist=45+Math.random()*55;
        if(fx.mode==='traffic'||fx.mode==='storm')dist+=25;
        if(fx.mode==='void')dist=30+Math.random()*30;
        p.style.setProperty('--dx',Math.cos(ang)*dist+'px');
        p.style.setProperty('--dy',Math.sin(ang)*dist+'px');
        p.style.setProperty('--rot',(Math.random()*240-120)+'deg');
        wrap.appendChild(p);
        setTimeout(()=>p.remove(),600);
      }

      setTimeout(()=>core.remove(),420);
      resolve();
    },230);
  });
}

async function resolveGroups(){
  chainCount=0;
  let total=0;
  let safety=0;

  while(safety++<12){
    const groups=findGroups();
    if(!groups.length)break;

    chainCount++;meta.bestChain=Math.max(meta.bestChain,chainCount);

    // Resolve sequentially so each burst and secondary ripple is readable.
    for(const group of groups){
      // Group may have been altered by an earlier ripple in the same pass.
      const liveCells=group.cells.filter(([x,y])=>board[y][x]===group.color);
      if(liveCells.length<4)continue;

      const liveGroup={cells:liveCells,color:group.color};
      await animateMerge(liveGroup);

      // Recalculate centre from the live group.
      const c=centerOf(liveGroup);

      liveCells.forEach(([x,y])=>{
        if(board[y][x]===group.color)board[y][x]=null;
      });

      const size=liveCells.length;meta.groups++;meta.maxGroup=Math.max(meta.maxGroup||0,size);

      // 4 dots -> radius 1
      // 5-6 dots -> radius 2
      // 7+ dots -> radius 3
      // Never exceeds the agreed 3-block maximum.
      const burstRadius=size>=7?3:size>=5?2:1;if(burstRadius===3)meta.radius3=(meta.radius3||0)+1;

      // Strong visual confirmation, scaled by group size.
      makeGroupRippleVisual(c.x,c.y,burstRadius,COL[group.color]);

      // The burst itself affects nearby dots and can create another group.
      const burstMoves=computeBurstRippleMoves(c.x,c.y,burstRadius);
      applyRippleMoves(burstMoves);

      const sizeBonus=1+(size-4)*.35;
      const chainBonus=1+(chainCount-1)*.55;
      total += Math.round(size*120*sizeBonus*chainBonus);

      render();

      if(navigator.vibrate){
        navigator.vibrate(size>=7?[14,30,20]:size>=5?[10,22,14]:8);
      }

      // Let the secondary ripple be visible before checking cascades.
      await new Promise(r=>setTimeout(r,240));
    }
  }

  if(total>0){
    score+=total;
    if(score>best){best=score;localStorage.setItem('rippleBest',String(best))}
    $('message').innerHTML=(chainCount>1?`<span class="combo-pop">CHAIN ×${chainCount}</span> `:'Burst! ')+'+'+total;
  }

  meta.lastBest=Math.max(meta.lastBest,score);metaCheck();return total;
}

async function tap(x,y){
  if(ended||busy)return;
  busy=true;
  turn++;meta.moves=(meta.moves||0)+1;meta.bestTurns=Math.max(meta.bestTurns||0,turn);

  makeRippleVisual(x,y);

  const moves=computeRippleMoves(x,y);
  applyRippleMoves(moves);
  render();

  await new Promise(r=>setTimeout(r,120));
  await resolveGroups();

  addIncomingDots();
  render();

  await new Promise(r=>setTimeout(r,80));
  await resolveGroups();
  render();

  const occ=occupancy();
  if(occ>=.975){
    ended=true;
    meta.games=(meta.games||0)+1;
    meta.totalScore=(meta.totalScore||0)+score;
    meta.lastBest=Math.max(meta.lastBest,score);
    meta.bestTurns=Math.max(meta.bestTurns||0,turn);
    metaCheck();
    $('final').textContent='Score '+score+' • Best '+best+' • '+turn+' turns';
    $('over').classList.remove('hidden');
  }

  busy=false;
}

function updatePressure(){
  const occ=occupancy(),pct=Math.round(occ*100);
  $('pressureFill').style.width=pct+'%';

  const b=$('board');
  b.classList.remove('pressure-high','pressure-critical');

  if(occ>=.90){
    $('pressureText').textContent='CRITICAL';
    $('pressureText').style.color='#ff5f76';
    b.classList.add('pressure-critical');
  }else if(occ>=.78){
    $('pressureText').textContent='HIGH';
    $('pressureText').style.color='#ffb84d';
    b.classList.add('pressure-high');
  }else if(occ>=.55){
    $('pressureText').textContent='RISING';
    $('pressureText').style.color='#ffd166';
  }else{
    $('pressureText').textContent='LOW';
    $('pressureText').style.color='#35d0b2';
  }
}

function render(){
  const b=$('board');
  b.innerHTML='';

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=document.createElement('div');
    c.className='cell';

    const v=board[y][x];
    if(v!==null){
      const o=document.createElement('div');
      o.className='orb';
      if(meta.theme==='classic'){
        o.style.background=COL[v];
      }else{
        o.textContent=META_THEMES[meta.theme].i[v%META_THEMES[meta.theme].i.length];
        o.style.background='transparent';
        o.style.boxShadow='none';
        o.style.width='100%';
        o.style.aspectRatio='auto';
        o.style.display='grid';
        o.style.placeItems='center';
        o.style.fontSize='clamp(24px,7vw,40px)';
      }
      c.appendChild(o);
    }

    c.addEventListener('click',()=>tap(x,y));
    b.appendChild(c);
  }

  $('score').textContent=score.toLocaleString();
  $('best').textContent=best.toLocaleString();
  $('turn').textContent=turn;
  updatePressure();
}

$('restart').onclick=reset;
$('again').onclick=reset;
reset();

async function setupOffline(){
 const s=$('offlineState');
 if(!('serviceWorker' in navigator)){s.textContent='Unavailable';return;}
 try{
   s.textContent='Preparing…';
   const reg=await navigator.serviceWorker.register('./sw.js?v=71',{scope:'./',updateViaCache:'none'});
   await navigator.serviceWorker.ready;
   try{await reg.update()}catch(_){}
   if(reg.waiting)reg.waiting.postMessage('SKIP_WAITING');
   const shell=['./index.html','./app.js','./style.css','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
   for(const p of shell){try{await fetch(p+'?android-prime=71',{cache:'reload'})}catch(_){}}
   await new Promise(r=>setTimeout(r,1000));
   let ok=true;
   for(const p of shell){
     const hit=await caches.match(new URL(p,location.href).href,{ignoreSearch:true});
     if(!hit){ok=false;break;}
   }
   if(ok){s.textContent='Ready ✓';s.style.color='#35d0b2';}
   else{s.textContent='Open online once';}
 }catch(e){
   console.error('Offline setup failed',e);
   s.textContent='Not ready';
 }
}
window.addEventListener('load',setupOffline);
})();
