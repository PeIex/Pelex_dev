/* PELEX HOME V2 — integrations only. The supplied pelex_home_v2.js stays unchanged. */
(function(){
 'use strict';
 function init(){
  var plus=document.querySelector('.px-v2-plus');
  var file=document.getElementById('file');
  var attach=document.getElementById('attach');
  var box=document.querySelector('.px-v2-composer');
  var row=document.querySelector('.px-v2-row');
  var action=document.getElementById('pxV2Action');
  var mic=document.getElementById('mic');
  var talk=document.getElementById('talk');
  var legacySend=document.getElementById('send');
  var field=document.querySelector('#v-chat .field');
  if(!box||!row||!action||box.dataset.pxV2Wired)return;
  box.dataset.pxV2Wired='1';

  /* Keep Pelex's real attachment preview and upload input; only change their trigger. */
  if(attach&&attach.parentElement!==box)box.insertBefore(attach,row);
  if(plus&&file){
   plus.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();file.click()});
  }

  /* The custom composer owns the visible action control. Retain the original app handlers
     by forwarding the two documented events to the existing recording/live-voice controls. */
  document.addEventListener('pelex:mic-tap',function(){
   if(!mic)return;
   if(recIsRecording()) { mic.click(); return; }
   mic.click();
  });
  document.addEventListener('pelex:voice-hold',function(){
   if(talk)talk.click();
  });
  function recIsRecording(){return !!(window.rec&&window.rec.state==='recording')}

  /* Hide the old duplicate controls while preserving their handlers and upload input. */
  if(field){
   field.style.display='none';
   var label=field.querySelector('label[aria-label="Attach an image or document"]');
   if(label)label.style.display='none';
   if(mic)mic.style.display='none';
   if(legacySend)legacySend.style.display='none';
  }
  if(talk)talk.style.display='none';

  /* Keep greeting/orb home-only: once a real message is rendered, let the existing chat
     take over and restore the hero when the conversation is cleared. */
  var chat=document.getElementById('chat');
  function syncHome(){
   var hasMessages=!!(chat&&chat.querySelector('.msg'));
   var hero=document.querySelector('.px-v2-hero');
   if(hero)hero.hidden=hasMessages;
   var hint=document.querySelector('.px-v2-hint');
   if(hint)hint.hidden=hasMessages;
  }
  if(chat){
   new MutationObserver(syncHome).observe(chat,{childList:true,subtree:true});
   syncHome();
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
 new MutationObserver(function(){init()}).observe(document.documentElement,{childList:true,subtree:true});
})();