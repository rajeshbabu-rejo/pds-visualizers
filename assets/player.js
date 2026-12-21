const initialLab=document.body.dataset.start;
if(location.protocol==='file:'){ location.replace('https://pds-lab.hrbchand.workers.dev/'+(location.hash||'#'+initialLab)); }else{
// Shared display logic for the offline page and the server-backed player.
function markUnit(index) {
 const second=index>=10;
 const current=second?'Unit II':'Unit I';
 document.body.classList.toggle('unit2',second);
 document.getElementById('unitName').textContent=second?'Parallel Programming Models':'Foundations';
 document.getElementById('footUnit').textContent=current;
 document.querySelectorAll('#unitSwitch a').forEach((a,i)=>{
  if(i===Number(second))a.setAttribute('aria-current','true');
  else a.removeAttribute('aria-current');
 });
 const quick=document.getElementById('unitLink');
 quick.href=second?'#request':'#shared-data';
 quick.textContent=second?'Unit I':'Unit II';
 quick.title=second?'Open Foundations':'Open Parallel Programming Models';
 let part=0;
 for(const el of document.querySelector('#nav').children){
  if(el.tagName==='A')part++;
  el.hidden=(el.tagName==='A'?part>10:part>=10)!==second;
 }
}
function markPart(index,mode,total) {
 if(index>=10)document.getElementById('slides').textContent='Unit II · Part '+(mode+1)+' of '+total;
}
// Playback always stops at a part boundary. Only a deliberate Step changes the lesson.
function stepLabel(partNext,following,isLast){
 const btn=document.getElementById('step');
 btn.disabled=isLast&&!partNext&&!following;
 btn.lastChild.textContent=partNext?'Next part':following?'Next lab':btn.disabled?'End':'Step';
 btn.title=partNext?'Continue to '+partNext:following?'Continue to '+following.nav:btn.disabled?'End of this demonstration':'Next step (→)';
}

;
'use strict';
(()=>{
  const get=id=>document.getElementById(id);
  const {catalog,icons}=JSON.parse(get('catalog').textContent);
  const put=(id,t)=>{get(id).textContent=t};
  const pad=n=>String(n).padStart(2,'0');
  const pressed=(el,v)=>el.setAttribute('aria-pressed',String(v));
  const button=(text,key,n)=>{
    const b=document.createElement('button');
    b.dataset[key]=n;b.textContent=text;
    return b;
  };
  let chapter=0,item,mode=0,position=0,scene,interval,delay,loading,checking,seekEnd=false,settings={};
  const last=()=>scene.frames.length-1;
  function stop(){
    clearInterval(interval);interval=null;
    playLabel();
  }
  function playLabel(){
    const replay=scene&&position===last();
    get('play').innerHTML=interval?icons.pause+'Pause':replay?icons.reset+'Replay':icons.play+'Play';
  }
  function show(n){
    if(!scene)return;
    position=Math.min(last(),Math.max(n,0));
    const frame=scene.frames[position];
    const graphic=document.createElementNS('http://www.w3.org/2000/svg','svg');
    graphic.setAttribute('viewBox','0 0 920 300');
    graphic.setAttribute('role','img');graphic.setAttribute('aria-label',frame.label);
    graphic.innerHTML=scene.defs+frame.svg;
    get('board').replaceChildren(graphic);
    const board=get('board');
    if(frame.focus&&board.scrollWidth>board.clientWidth){
      const x=board.querySelector('svg').getBoundingClientRect().width*frame.focus/920;
      board.scrollLeft=x-board.clientWidth/2+5;
    }
    put('heading',frame.heading);put('detail',frame.detail);put('number',pad(position+1));
    put('position',(position+1)+' / '+scene.frames.length);
    const seek=get('seek');
    seek.max=last();seek.value=position;
    seek.style.setProperty('--progress',100*position/Math.max(1,last())+'%');
    seek.setAttribute('aria-valuetext','Stage '+(position+1)+' of '+scene.frames.length);
    const next=item.chapters&&position===last()&&mode+1<item.modes.length;
    get('back').disabled=position===0&&!(item.chapters&&mode>0);
    stepLabel(next&&item.modes[mode+1],chapter>=10&&!next&&position===last()&&catalog[chapter+1],position===last());
    get('reset').disabled=position===0&&!interval;
    if(position===last())stop();
    playLabel();
  }
  function move(n){
    if(!scene)return;
    if(item.chapters){
      if(n<0&&mode>0)return select(mode-1,true);
      if(n>last()&&mode+1<item.modes.length)return select(mode+1);
      if(n>last()&&chapter>=10&&catalog[chapter+1])return go(chapter+1);
    }
    stop();show(n);
  }
  function play(){
    if(!scene)return;
    if(interval){stop();return}
    if(position===last())show(0);
    interval=setInterval(()=>show(position+1),item.period/Number(get('speed').value));
    get('reset').disabled=false;playLabel();
  }
  function lock(state){
    for(const id of ['play','back','step','seek','reset','speed'])get(id).disabled=state;
    get('board').setAttribute('aria-busy',String(state));
  }
  function schedule(wait=0){
    stop();clearTimeout(delay);loading?.abort();
    const controller=loading=new AbortController();
    scene=null;lock(true);get('retry').hidden=true;
    put('message','Loading the example…');get('notice').hidden=false;
    const q=new URLSearchParams({lab:item.id,mode});
    for(const el of get('options').querySelectorAll('[data-key]'))q.set(el.dataset.key,el.value);
    delay=setTimeout(async()=>{
      const timeout=setTimeout(()=>controller.abort(),15000);
      try{
        const response=await fetch('https://pds-lab.hrbchand.workers.dev/api/scene?'+q,{signal:controller.signal});
        if(!response.ok)throw Error();
        const result=await response.json();
        if(loading!==controller)return;
        scene=result;get('notice').hidden=true;
        lock(false);show(seekEnd?last():0);seekEnd=false;
      }catch{
        if(loading!==controller)return;
        put('message','Could not load this example. Check your connection and try again.');
        get('retry').hidden=false;
      }finally{clearTimeout(timeout)}
    },wait);
  }
  function describe(part){
    checking?.abort();checking=null;put('reason','');
    for(const key of ['intro','example','question'])put(key,part[key]);
    get('concept').innerHTML=part.note;
    const source=document.createElement('a');
    source.href=part.reading[1];source.target='_blank';source.rel='noopener noreferrer';source.textContent=part.reading[0]+' ↗';
    get('sources').replaceChildren(source);
    get('answers').replaceChildren(...part.choices.map((label,k)=>{
      const b=button(label,'answer',k),letter=document.createElement('span');letter.textContent='ABC'[k];b.prepend(letter);return b;
    }));
  }
  function select(n,atEnd=false){
    markPart(chapter,n,item.modes.length);mode=n;seekEnd=atEnd;position=0;
    if(item.chapters)describe(item.chapters[n]);
    [...get('modes').children].forEach((b,i)=>pressed(b,i===mode));
    get('options').innerHTML=item.controls[n];
    for(const el of get('options').querySelectorAll('[data-key]')){
      if(Object.hasOwn(settings,el.dataset.key))el.value=settings[el.dataset.key];
      if(el.type==='range')updateOutput(el);
    }
    get('board').replaceChildren();get('board').scrollLeft=0;
    for(const id of ['heading','number','detail','position'])put(id,'');
    schedule();
  }
  function updateOutput(el){
    const out=el.closest('label').querySelector('output');
    out.textContent=el.value+out.dataset.suffix;
  }
  get('options').oninput=e=>{
    const el=e.target;
    if(!el.dataset.key)return;
    settings[el.dataset.key]=el.value;
    if(el.type==='range')updateOutput(el);
    if(scene)seekEnd=position===last();
    schedule(el.type==='range'?110:0);
  };
  get('answers').onclick=async e=>{
    const b=e.target.closest('button');if(!b)return;
    checking?.abort();
    const controller=checking=new AbortController();
    const q=new URLSearchParams({lab:item.id,answer:b.dataset.answer});
    if(item.chapters){stop();q.set('mode',mode)}
    for(const el of get('answers').children){el.className='';pressed(el,el===b)}
    put('reason','Checking…');
    try{
      const res=await fetch('https://pds-lab.hrbchand.workers.dev/api/check?'+q,{signal:controller.signal});
      if(!res.ok)throw Error();
      const result=await res.json();if(checking!==controller)return;
      b.className=result.correct?'correct':'wrong';
      put('reason',(result.correct?'Correct. ':'Try again. ')+result.feedback);
    }catch{if(checking===controller)put('reason','Check your connection and select an answer again.')}
  };
  function drawer(open){
    document.body.classList.toggle('drawer',open);get('shade').hidden=!open;
    get('menu').setAttribute('aria-expanded',String(open));
    get('menu').setAttribute('aria-label',open?'Hide topics':'Show topics');
    get('menu').innerHTML=open?icons.close:icons.menu;
  }
  function present(){
    drawer(false);
    const on=document.body.classList.toggle('present');
    pressed(get('present'),on);
    get('present').innerHTML=(on?icons.shrink:icons.expand)+'<span>'+(on?'Exit view':'Present')+'</span>';
    get('present').setAttribute('aria-label',on?'Exit presentation':'Presentation view');
    window.scrollTo(0,0);
  }
  function openTopic(){
    get('handbook').close();get('magnified').close();drawer(false);checking?.abort();checking=null;settings={};
    chapter=Math.max(0,catalog.findIndex(row=>row.id===(location.hash.slice(1)||initialLab)));
    markUnit(chapter);item=catalog[chapter];
    document.body.classList.toggle('guided',!!item.chapters);
    document.title=item.title+' · '+get('lab-name').textContent;
    document.querySelectorAll('nav a').forEach((el,j)=>{
      if(j===chapter)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
    });
    put('unit','Lab '+pad(chapter+1)+' / '+catalog.length);put('slides',item.slides);
    put('title',item.title);
    if(!item.chapters)describe(item);
    get('prevLab').disabled=chapter===0;get('nextLab').disabled=chapter===catalog.length-1;
    put('continue',catalog[chapter+1]?'Next · '+catalog[chapter+1].nav:'Revisit Unit II');
    get('continue').insertAdjacentHTML('beforeend',icons.arrow);
    get('modes').replaceChildren(...item.modes.map((label,k)=>button(label,'mode',k)));
    select(0);window.scrollTo(0,0);
  }
  function go(n){if(catalog[n])location.hash=catalog[n].id}
  get('modes').onclick=e=>{const b=e.target.closest('button');if(b)select(+b.dataset.mode)};
  get('board').onclick=e=>{
    if(!scene)return;
    const cell=e.target.closest('[data-mode]');
    if(cell)select(+cell.dataset.mode);else if(e.target.closest('[data-advance]'))move(position+1);
  };
  get('retry').onclick=()=>schedule();
  get('reset').onclick=()=>move(0);get('step').onclick=()=>move(position+1);get('back').onclick=()=>move(position-1);
  get('play').onclick=play;get('speed').onchange=()=>{if(interval){stop();play()}};
  get('seek').oninput=e=>move(e.target.valueAsNumber);
  get('prevLab').onclick=()=>go(chapter-1);get('nextLab').onclick=()=>go(chapter+1);
  get('continue').onclick=()=>go(chapter+1<catalog.length?chapter+1:10);
  get('present').onclick=present;
  get('menu').onclick=()=>drawer(get('shade').hidden);get('shade').onclick=()=>drawer(false);
  get('nav').onclick=e=>{if(e.target.closest('a'))drawer(false)};
  get('guide').onclick=()=>{stop();get('handbook').showModal()};
  get('exitGuide').onclick=()=>get('handbook').close();
  get('goals').onclick=e=>{if(e.target.closest('a'))get('handbook').close()};
  const studio=document.querySelector('.studio');
  get('zoom').onclick=()=>{put('zoomtitle',item.title);get('largecontent').append(studio);get('zoom').hidden=true;get('magnified').showModal()};
  get('shut').onclick=()=>get('magnified').close();
  get('magnified').onclose=()=>{document.querySelector('.titlebar').after(studio);get('zoom').hidden=false};
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||get('handbook').open)return;
    if(e.key==='Escape'&&!get('magnified').open){
      if(!get('shade').hidden)drawer(false);else if(document.body.classList.contains('present'))present();
      return;
    }
    if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    const key=e.key.toLowerCase();
    if(key==='arrowright'||key==='arrowleft'){e.preventDefault();move(position+(key==='arrowright'?1:-1))}
    else if(key==='k')play();else if(key==='r')move(0);else if(key==='p'&&!get('magnified').open)present();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('hashchange',openTopic);openTopic();
})();

}
