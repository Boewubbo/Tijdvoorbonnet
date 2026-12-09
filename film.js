'use strict';
const openingFilm='Bob-in-weer-en-wind.mp4';
const films=[
  {wind:openingFilm, zon:'assets/clan-zon-verhaal.mp4', regen:'assets/clan-regen-verhaal.mp4', bewolkt:'assets/clan-bewolkt-verhaal.mp4'},
  {wind:'assets/rood-wind-verhaal.mp4', zon:'assets/rood-zon-verhaal.mp4', regen:'assets/rood-regen-verhaal.mp4', bewolkt:'assets/rood-bewolkt-verhaal.mp4'},
  {wind:'assets/jacht-wind-verhaal.mp4', zon:'assets/jacht-zon-verhaal.mp4', regen:'assets/jacht-regen-verhaal.mp4', bewolkt:'assets/jacht-bewolkt-verhaal.mp4'}
];
const player=document.getElementById('film');
const pauseButton=document.getElementById('pauseFilm');
const replayButton=document.getElementById('replay');
let clipEvents=null;
function filmIsActive(){return clipEvents!==null;}
function replayLabel(kind, ready=false){
  replayButton.dataset.ready=String(ready);
  replayButton.setAttribute('aria-label',(ready?'Speel ':'Herhaal ')+(kind==='verhaal'?'Bobs verhaal':'de weerscène'));
  replayButton.title=replayButton.getAttribute('aria-label');
}
function stopFilm(){
  clipEvents?.abort();clipEvents=null;
  player.pause();player.hidden=true;pauseButton.hidden=true;
}
function startFilm(hatIndex,sky,caption,finish,paused=false){
  const events=new AbortController();
  clipEvents=events;
  const on=(type,fn)=>player.addEventListener(type,fn,{signal:events.signal});
  function finished(ok,error){
    if(clipEvents!==events)return;
    clipEvents=null;events.abort();pauseButton.hidden=true;
    // Keep the decoded final frame visible while the matching share poster loads.
    if(!ok){player.pause();player.hidden=true;}
    finish(ok,error);
  }
  on('error',()=>finished(false,player.error));on('ended',()=>finished(true));
  function controls(){
    pauseButton.dataset.paused=String(player.paused);
    pauseButton.setAttribute('aria-label',player.paused?'Speel de film verder':'Pauzeer de film');
    pauseButton.title=pauseButton.getAttribute('aria-label');
  }
  function reveal(){player.hidden=false;pauseButton.hidden=false;controls();}
  function sync(){
    caption.textContent=player.currentTime<.85?bonnetAdvice:'';
  }
  on('playing',reveal);on('pause',controls);on('timeupdate',sync);
  if(paused)on('loadeddata',reveal);
  pauseButton.addEventListener('click',()=>{
    if(player.paused)player.play().catch(err=>finished(false,err));
    else player.pause();
  },{signal:events.signal});
  player.muted=true;
  const weather=sky==='verhaal'?'wind':sky==='sneeuw'?'bewolkt':sky;
  player.src=films[hatIndex][weather];
  player.preload='auto';player.load();
  caption.textContent=bonnetAdvice;
  if(!paused)player.play().catch(err=>finished(false,err));
}

