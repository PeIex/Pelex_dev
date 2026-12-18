/* PELEX HOME v2 — lavender home screen: glossy orb hero, navy greeting, composer with
   a Pelex Models row, plus button, message field and an arrow that becomes a mic when
   the field is empty. Replaces pelex_redesign.js and pelex_model_picker.js (remove both
   from ADDONS). Light mode only.
   Voice: tap the mic to start recording and tap again to stop and send. Hold the mic
   to start a voice conversation. The app's own voice code must listen for the events
   'pelex:mic-tap' and 'pelex:voice-hold'. */
(function(){
 'use strict';
 if(window.__pxHomeV2)return;
 window.__pxHomeV2=true;

 var GREETING=/^good (morning|afternoon|evening|night)/i;
 var HINT='Tap and hold the arrow for voice. Or tap the mic to start speaking.';
 var HOLD_MS=450;

 function addStyles(){
  if(document.getElementById('pxHomeV2Css'))return;
  var s=document.createElement('style');s.id='pxHomeV2Css';
  s.textContent=
   'body.px-v2{background:linear-gradient(180deg,#f2f4ff 0%,#e4eaff 45%,#cfdcff 100%)!important}'+
   'body.px-v2::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;'+
    'background:radial-gradient(ellipse 60% 30% at 15% 38%,rgba(255,255,255,.75),rgba(255,255,255,0) 70%),radial-gradient(ellipse 55% 26% at 90% 62%,rgba(255,255,255,.6),rgba(255,255,255,0) 70%),radial-gradient(ellipse 80% 18% at 50% 92%,rgba(190,205,255,.6),rgba(190,205,255,0) 70%)}'+
   '.px-v2-hero{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 16px 0;position:relative;z-index:1}'+
   '.px-v2-swoosh{position:absolute;left:-40px;right:-40px;top:34px;height:250px;pointer-events:none;overflow:hidden}'+
   '.px-v2-swoosh::before{content:"";position:absolute;left:0;right:0;top:80px;height:100px;border-radius:50%;'+
    'background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(140,230,255,.75) 30%,rgba(190,150,255,.6) 62%,rgba(255,255,255,0) 100%);filter:blur(5px);transform:rotate(-6deg)}'+
   '.px-v2-swoosh::after{content:"";position:absolute;left:0;right:0;top:40px;height:120px;border-radius:50%;'+
    'border:2px solid rgba(255,255,255,.75);transform:rotate(8deg);opacity:.8}'+
   '.px-v2-orb{position:relative;width:150px;height:150px;max-width:40vw;max-height:40vw;border-radius:50%;margin:6px auto 0;z-index:1;'+
    'background:radial-gradient(circle at 36% 28%,#ffffff 0%,#dfe7ff 8%,#7d92d6 22%,#1f3480 42%,#0a1550 62%,#050b30 80%,#0f2a86 100%);'+
    'box-shadow:0 26px 48px rgba(10,26,107,.30),inset -16px -20px 34px rgba(0,0,0,.40),inset 12px 14px 26px rgba(255,255,255,.45)}'+
   '.px-v2-orb::before{content:"";position:absolute;left:-12%;right:-12%;bottom:4%;height:58%;border-radius:50%;'+
    'background:linear-gradient(90deg,rgba(255,255,255,0),rgba(90,230,255,.9) 25%,rgba(170,120,255,.8) 55%,rgba(255,140,220,.6) 75%,rgba(255,255,255,0));filter:blur(3px);transform:rotate(-8deg)}'+
   '.px-v2-orb::after{content:"";position:absolute;left:18%;top:14%;width:40%;height:22%;border-radius:50%;'+
    'background:radial-gradient(ellipse,rgba(255,255,255,.85),rgba(255,255,255,0) 70%);filter:blur(2px)}'+
   '.px-v2-greet{font-size:clamp(18px,4.6vw,24px);font-weight:700;line-height:1.14;letter-spacing:-.02em;color:#0a1a6b;margin:14px 0 0;max-width:20ch;position:relative;z-index:1}'+
   '.px-v2-composer{position:relative;z-index:1;margin:18px 12px 0;max-width:560px;width:calc(100% - 24px);align-self:center;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.75);border-radius:28px;box-shadow:0 14px 34px rgba(10,26,107,.14);padding:10px 10px 12px;backdrop-filter:blur(8px)}'+
   '.px-v2-models{display:flex;align-items:center;gap:8px;padding:4px 6px 8px;font-size:11px;color:#6672a0}'+
   '.px-v2-models b{color:#0a1a6b;font-weight:700}'+
   '.px-v2-soon{font-size:10px;font-weight:600;background:#e4e9f8;border-radius:999px;padding:3px 8px;color:#6672a0}'+
   '.px-v2-row{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.88);border-radius:999px;padding:6px}'+
   '.px-v2-plus{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#eef2fb;color:#0a1a6b;border:0;font-size:20px;cursor:pointer}'+
   '.px-v2-action{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#0a1a6b;color:#fff;border:0;font-size:16px;cursor:pointer;user-select:none;touch-action:manipulation}'+
   '.px-v2-hint{position:relative;z-index:1;text-align:center;font-size:11px;color:#3b4a8a;margin:12px 18px 18px;line-height:1.5}'+
   'body.px-v2 textarea#in{background:transparent!important;color:#0a1a6b!important}'+
   'body.px-v2 textarea#in::placeholder{color:#8a93b8!important}'+
   '@media(min-width:768px){.px-v2-orb{width:170px;height:170px}.px-v2-greet{font-size:24px}}'+
   '@media(min-width:1024px){.px-v2-orb{width:190px;height:190px}.px-v2-greet{font-size:26px}}';
  document.head.appendChild(s);
  document.body.classList.add('px-v2');
 }

 function findGreeting(){
  var els=document.querySelectorAll('h1,h2,h3,p,div,span');
  for(var i=0;i<els.length;i++){
   if(els[i].children.length)continue;
   if(GREETING.test((els[i].textContent||'').trim()))return els[i];
  }
  return null;
 }

 function fire(name){document.dispatchEvent(new CustomEvent(name));}

 function buildAction(textarea){
  var btn=document.createElement('button');
  btn.type='button';btn.className='px-v2-action';btn.id='pxV2Action';
  var timer=null,held=false;
  function render(){
   var hasText=textarea.value.trim().length>0;
   btn.innerHTML=hasText?'<i class="ti ti-arrow-up" aria-hidden="true"></i>':'<i class="ti ti-microphone" aria-hidden="true"></i>';
   btn.setAttribute('aria-label',hasText?'Send message':'Tap for voice, hold for voice conversation');
  }
  btn.addEventListener('pointerdown',function(){
   held=false;
   if(textarea.value.trim())return;
   timer=setTimeout(function(){held=true;fire('pelex:voice-hold');},HOLD_MS);
  });
  btn.addEventListener('pointerup',function(){
   clearTimeout(timer);
   if(textarea.value.trim()){
    textarea.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
    return;
   }
   if(!held)fire('pelex:mic-tap');
  });
  btn.addEventListener('pointerleave',function(){clearTimeout(timer);});
  textarea.addEventListener('input',render);
  render();
  return btn;
 }

 function arrange(){
  addStyles();
  var ta=document.querySelector('textarea#in')||document.querySelector('textarea');
  var g=findGreeting();
  if(g&&!g.closest('.px-v2-hero')){
   var hero=document.createElement('div');hero.className='px-v2-hero';
   var sw=document.createElement('div');sw.className='px-v2-swoosh';sw.setAttribute('aria-hidden','true');
   hero.appendChild(sw);
   var orb=document.createElement('div');orb.className='px-v2-orb';orb.setAttribute('aria-hidden','true');
   g.parentElement.insertBefore(hero,g);
   hero.appendChild(orb);
   g.classList.add('px-v2-greet');
   hero.appendChild(g);
  }
  if(ta&&!ta.closest('.px-v2-composer')){
   var box=document.createElement('div');box.className='px-v2-composer';
   var models=document.createElement('div');models.className='px-v2-models';
   models.innerHTML='<b><i class="ti ti-sparkles" aria-hidden="true"></i> Pelex Models</b><span>|</span><span style="opacity:.6">Claude, ChatGPT…</span><span class="px-v2-soon">Coming soon</span>';
   var row=document.createElement('div');row.className='px-v2-row';
   var plus=document.createElement('button');plus.type='button';plus.className='px-v2-plus';plus.setAttribute('aria-label','Add image or file');
   plus.innerHTML='<i class="ti ti-plus" aria-hidden="true"></i>';
   var field=ta.parentElement;
   ta.parentElement.parentElement.insertBefore(box,ta.parentElement);
   box.appendChild(models);
   box.appendChild(row);
   row.appendChild(plus);
   row.appendChild(ta);
   row.appendChild(buildAction(ta));
   var hint=document.createElement('p');hint.className='px-v2-hint';hint.textContent=HINT;
   box.parentElement.insertBefore(hint,box.nextSibling);
  }
 }

 var timer=null;
 function schedule(){clearTimeout(timer);timer=setTimeout(arrange,300);}
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrange);else arrange();
 window.addEventListener('load',arrange);
})();