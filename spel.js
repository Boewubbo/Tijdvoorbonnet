'use strict';
const byId = id => document.getElementById(id);
const portrait = byId('portrait'), stage = byId('stage');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const hats = [
  {name:'Cameron', dry:'assets/clan-droog-start.webp', wet:'assets/clan-regen-start.webp', windy:'assets/clan-wind-start.webp', worn:{wind:'assets/clan-wind-slot.webp', zon:'assets/clan-zon-slot.webp', regen:'assets/clan-regen-slot.webp', bewolkt:'assets/clan-bewolkt-slot.webp'}},
  {name:'Ancient', dry:'assets/rood-droog-start.webp', wet:'assets/rood-regen-start.webp', windy:'assets/rood-wind-start.webp', worn:{wind:'assets/rood-wind-slot.webp', zon:'assets/rood-zon-slot.webp', regen:'assets/rood-regen-slot.webp', bewolkt:'assets/rood-bewolkt-slot.webp'}},
  {name:'Lochiel', dry:'assets/jacht-droog-start.webp', wet:'assets/jacht-regen-start.webp', windy:'assets/jacht-wind-start.webp', worn:{wind:'assets/jacht-wind-slot.webp', zon:'assets/jacht-zon-slot.webp', regen:'assets/jacht-regen-slot.webp', bewolkt:'assets/jacht-bewolkt-slot.webp'}}
];
const poses = {
  wind:{alt:'Bob houdt de bonnet vast op zijn hoofd en trekt één wenkbrauw op.'},
  regen:{alt:'Bob glimlacht met zijn bonnet op onder de luifel.'},
  bewolkt:{alt:'Bob kijkt vanuit de schaduw met een scheve grijns de camera in.'},
  zon:{alt:'Bob tuurt met zijn hand boven zijn ogen naar het zonlicht.'}
};
const bonnetAdvice='Bonnet op, Bob.';
const scenarios={
  wind:{pose:'wind'},
  zon:{pose:'zon'},
  bewolkt:{pose:'bewolkt'},
  regen:{pose:'regen'},
  sneeuw:{pose:'bewolkt'}
};

const demos = {
  bewolkt:{name:'Aberdeen',temp:12,wind:10,humidity:77,code:3,line:'Grijze lucht boven de berken. Ik hou ’m lekker op.'},
  wind:{name:'Haarlem',temp:9,wind:38,humidity:74,code:3,line:'Jawel. Maar hou ’m even vast op de fiets.'},
  regen:{name:'Edinburgh',temp:11,wind:12,humidity:92,code:53,line:'Het regent. Met je bonnet op kun je onder de luifel schuilen.'},
  zon:{name:'Haarlem',temp:24,wind:6,humidity:58,code:0,line:'Prima weer. Nu heb ik ook nog schaduw.'}
};
function sceneFor(hat,kind){return scenarios[kind==='verhaal'?'wind':kind];}
function setResultScene(kind){
  const scene=sceneFor(selected,kind);
  result={...result,pose:scene.pose};
  byId('line').textContent=result.line;
}
let selected=0, sky='bewolkt', result=null, pending=null, gesture=null;
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
function pose(key){
  const shot=poses[key];
  portrait.src=hats[selected].worn[key];
  portrait.alt=shot.alt;stage.dataset.pose=key;
}
function air(kind,count=0){
  const frag=document.createDocumentFragment();
  if(!motion.matches && kind){
    for(let i=0;i<count;i++){
      const mark=document.createElement('i');mark.className='particle '+kind;
      const duration=kind==='rain'?.6+Math.random()*.55:kind==='leaf'?1.5+Math.random()*1.8:3+Math.random()*3;
      mark.style.setProperty('--x',(Math.random()*108)+'%');
      mark.style.setProperty('--time',duration+'s');
      mark.style.setProperty('--delay',(-Math.random()*duration)+'s');frag.append(mark);
    }
  }
  stage.querySelector('.particles').replaceChildren(frag);
}
function setFirstPose(kind){
  const hat=hats[selected];
  if(kind==='regen'){
    portrait.src=hat.wet;portrait.alt='Bob staat met natte krullen en zijn bonnet in zijn handen onder de luifel.';
  }else if(kind==='wind' || kind==='verhaal'){
    portrait.src=hat.windy;portrait.alt='Bob staat blootshoofds in het bos.';
  }else{
    portrait.src=hat.dry;portrait.alt='Bob kijkt naar de bonnet in zijn handen.';
  }
  byId('filmDescription').textContent=portrait.alt;
  stage.dataset.pose='bloot';
}
function play(kind=sky,explicit=false,paused=false){
  stopFilm();sky=kind;byId('scene').dataset.sky=kind;
  const scene=sceneFor(selected,kind),caption=byId('sceneLabel');
  setFirstPose(kind);air();
  stage.dataset.clip=kind;
  caption.textContent=bonnetAdvice;
  if(motion.matches && !explicit){replayLabel(kind,true);return;}
  replayLabel(kind);
  if(kind==='sneeuw')air('snow',22);
  startFilm(selected,kind,caption,(ended,error)=>{
    if(!ended){
      setFirstPose(kind);air();replayLabel(kind,true);
      caption.textContent=error?.name==='NotAllowedError'?bonnetAdvice:'De film kon niet starten. Probeer het nog eens.';
      return;
    }
    pose(scene.pose);caption.textContent='';byId('filmDescription').textContent=portrait.alt;replayLabel(kind);
  },paused);
}

motion.addEventListener('change',()=>{if(!pending)play();});
replayButton.addEventListener('click',()=>{if(!pending)play(sky,true);});
function selectHat(i){
  const next=(i+hats.length)%hats.length;
  if(next===selected)return;
  const paused=filmIsActive() && !player.hidden && player.paused;
  selected=next;warmPictures(hats[selected]);
  document.querySelectorAll('[data-cap]').forEach((button,j)=>button.setAttribute('aria-pressed',String(j===selected)));
  if(pending)return;
  const kind=sky==='verhaal'?'wind':sky;
  if(result)setResultScene(kind);
  play(kind,false,paused);
}
document.querySelectorAll('[data-cap]').forEach((b,i)=>b.onclick=()=>selectHat(i));
stage.onpointerdown=e=>{gesture=[e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);};
stage.onpointercancel=()=>{gesture=null;};
stage.onpointerup=e=>{
  if(!gesture)return;
  const dx=e.clientX-gesture[0],dy=e.clientY-gesture[1];gesture=null;
  if(Math.abs(dx)>40 && Math.abs(dx)>1.4*Math.abs(dy)) selectHat(selected+(dx<0?1:-1));
};
function classify(w,condition){
  if(condition.type==='snowy')return 'sneeuw';
  if(['rainy','stormy'].includes(condition.type))return 'regen';
  if(w.wind>=25)return 'wind';
  return condition.type==='sunny'?'zon':'bewolkt';
}
function reset(){
  pending?.abort();pending=null;result=null;stopFilm();sky='bewolkt';
  stage.dataset.clip='stil';
  replayLabel(sky,true);
  setFirstPose('bewolkt');air();byId('sceneLabel').textContent=bonnetAdvice;
  byId('scene').dataset.sky=sky;byId('result').hidden=true;
  byId('status').textContent='';byId('shareStatus').textContent='';
  document.querySelectorAll('[data-demo]').forEach(b=>b.setAttribute('aria-pressed','false'));
}
function show(w,demoKey){
  const condition=getWeatherCondition(w.code), kind=classify(w,condition);
  const type=getWindVerdict(w.wind,getTemperatureVerdict(w.temp,condition.type));
  result={
    label:(demoKey?'Voorbeeld · ':'')+w.name,
    line:w.line||pick(weatherVerdicts[type]||weatherVerdicts.cloudy), isDemo:Boolean(demoKey),
    measure:Math.round(w.temp)+' °C  ·  '+condition.text+'  ·  '+Math.round(w.wind)+' km/u  ·  '+Math.round(w.humidity)+'% RV',
  };
  byId('where').textContent=result.label;byId('answer').textContent='Bonnetweer? Ja!';
  setResultScene(kind);byId('measure').textContent=result.measure;
  byId('quote').textContent=pick(burnsQuotes);byId('share').hidden=false;byId('poetry').hidden=false;
  byId('result').hidden=false;byId('status').textContent='';
  if(demoKey)document.querySelector('[data-demo="'+demoKey+'"]').setAttribute('aria-pressed','true');
  play(kind);
}
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{reset();show(demos[b.dataset.demo],b.dataset.demo);});
async function json(url,signal){
  const response=await fetch(url,{signal});
  if(!response.ok)throw Error('Weerbron onbereikbaar');
  return response.json();
}
document.querySelector('form').onsubmit=async e=>{
  e.preventDefault();reset();
  const place=byId('place').value.trim();
  if(!place){byId('status').textContent='Vul een plaatsnaam in.';return;}
  if(document.activeElement===byId('place'))byId('place').blur();
  const task=new AbortController();pending=task;
  const timeout=setTimeout(()=>task.abort(),10000);
  byId('status').textContent='Weerbericht ophalen…';
  try{
    const geo=await json('https://geocoding-api.open-meteo.com/v1/search?count=1&language=nl&format=json&name='+encodeURIComponent(place),task.signal);
    if(pending!==task)return;
    const spot=geo.results?.[0];
    if(!spot){byId('status').textContent='Bob kan die plaats niet vinden. Probeer een andere naam.';return;}
    const fields='temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m';
    const query=new URLSearchParams({latitude:spot.latitude,longitude:spot.longitude,current:fields,timezone:'auto'});
    const {current}=await json('https://api.open-meteo.com/v1/forecast?'+query,task.signal);
    if(!current || !fields.split(',').every(k=>Number.isFinite(current[k])))throw Error('Onvolledig bericht');
    if(pending!==task || task.signal.aborted)return;
    clearTimeout(timeout);
    byId('status').textContent='';
    const weather={name:[spot.name,spot.country].filter(Boolean).join(', '),temp:current.temperature_2m,wind:current.wind_speed_10m,humidity:current.relative_humidity_2m,code:current.weather_code};
    if(spot.country_code==='GB' && /^(Engeland|England)$/i.test(spot.admin1)){
      weather.line='Och… ten zuiden van de grens draagt een echte Cameron ’m stiekem toch.';
    }
    show(weather);
  }catch{if(pending===task)byId('status').textContent='Het weerbericht is even onbereikbaar. Probeer opnieuw of kies een voorbeeld.';}
  finally{clearTimeout(timeout);if(pending===task)pending=null;}
};
function warmPictures(hat){for(const src of Object.values(hat.worn)){const img=new Image();img.src=src;}}
warmPictures(hats[selected]);
play('verhaal');


