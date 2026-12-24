
(function(){
var root=document.documentElement,key='hivewiki-theme';
var saved=localStorage.getItem(key);
if(!saved){saved=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
root.setAttribute('data-theme',saved);
document.addEventListener('DOMContentLoaded',function(){
 var tb=document.getElementById('theme-btn');
 function lab(){tb.textContent=root.getAttribute('data-theme')==='dark'?'☀ Light':'☾ Dark';}
 lab();tb.onclick=function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',n);localStorage.setItem(key,n);lab();};
 var mb=document.getElementById('menu-btn');if(mb)mb.onclick=function(){document.body.classList.toggle('nav-open');};
 var cur=document.querySelector('nav.side a.cur');if(cur){var d=cur.closest('details');if(d)d.open=true;cur.scrollIntoView({block:'center'});}
 // search
 var inp=document.getElementById('q'),res=document.getElementById('results'),base=document.body.getAttribute('data-root')||'';
 var idx=(window.WIKI_INDEX||[]).concat(window.WIKI_PRIVATE||[]);var sel=-1;
 function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
 function run(){
  var q=inp.value.trim().toLowerCase();if(!q){res.style.display='none';return;}
  var toks=q.split(/\s+/),out=[];
  for(var i=0;i<idx.length;i++){var e=idx[i],t=e.t.toLowerCase(),x=(e.x||'').toLowerCase(),s=0,ok=true;
   for(var j=0;j<toks.length;j++){var k=toks[j];
    if(t===k)s+=100;else if(t.indexOf(k)===0)s+=60;else if(t.indexOf(k)>=0)s+=40;else if((e.i||'').indexOf(k)>=0)s+=30;else if(x.indexOf(k)>=0)s+=8;else{ok=false;break;}}
   if(ok){if(e.k==='item')s+=2;out.push([s,e]);}}
  out.sort(function(a,b){return b[0]-a[0]||a[1].t.localeCompare(b[1].t);});out=out.slice(0,14);
  res.innerHTML=out.length?out.map(function(o){var e=o[1];return '<a href="'+base+e.u+'">'+(e.g?'<img class="pix" src="'+base+e.g+'" alt="">':'')+'<span>'+esc(e.t)+'<small>'+esc(e.m||'')+' · '+esc(e.k)+(e.c?' · '+esc(e.c):'')+'</small></span></a>';}).join(''):'<a><span>No results</span></a>';
  res.style.display='block';sel=-1;}
 if(inp){inp.addEventListener('input',run);inp.addEventListener('focus',run);
  inp.addEventListener('keydown',function(ev){var as=res.querySelectorAll('a[href]');
   if(ev.key==='ArrowDown'){sel=Math.min(as.length-1,sel+1);}else if(ev.key==='ArrowUp'){sel=Math.max(0,sel-1);}
   else if(ev.key==='Enter'&&as.length){(as[sel>=0?sel:0]).click();return;}else if(ev.key==='Escape'){res.style.display='none';return;}else return;
   as.forEach(function(a,i){a.classList.toggle('sel',i===sel);});ev.preventDefault();});
  document.addEventListener('click',function(ev){if(!ev.target.closest('.search'))res.style.display='none';});
  document.addEventListener('keydown',function(ev){if(ev.key==='/'&&document.activeElement!==inp&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){inp.focus();ev.preventDefault();}});}
 // calculators
 var cc=document.getElementById('cablecalc');
 if(cc&&window.CABLES){
  var sel1=cc.querySelector('[name=cable]'),len=cc.querySelector('[name=len]'),load=cc.querySelector('[name=load]'),out=cc.querySelector('.out');
  for(var n in window.CABLES){var o=document.createElement('option');o.value=n;o.textContent=window.CABLES[n].name;sel1.appendChild(o);}
  function calc(){var c=window.CABLES[sel1.value],L=+len.value||0,P=+load.value||0;
   var eff=Math.pow(1-c.loss,L),sent=P/eff,lost=sent-P,ratio=sent/c.cap;
   var stage=ratio<=1?'normal (never burns)':ratio<=1.5?'warm: burns out in ~30 s':ratio<=3?'hot: burns out in 5-30 s':'critical: burns out in ~1 s';
   if(c.cap>=65536)stage=ratio<=1?'normal':'quench: the segment stops conducting for a while';
   var best=null;for(var m in window.CABLES){var d=window.CABLES[m];if(d.cap>=sent&&(!best||d.rank<window.CABLES[best].rank))best=m;}
   out.innerHTML='Delivered: <b>'+(eff*100).toFixed(2)+' %</b> ('+P+' FE/t arrive, '+sent.toFixed(1)+' FE/t must be sent, <b>'+lost.toFixed(1)+' FE/t lost</b>)<br>Load on the first cable: <b>'+(ratio*100).toFixed(0)+' %</b> of '+c.cap+' FE/t - '+stage+(best?'<br>Cheapest cable that carries it: <b>'+window.CABLES[best].name+'</b>':'<br>No cable carries that much.');}
  [sel1,len,load].forEach(function(e){e.addEventListener('input',calc);});calc();}
 var oc=document.getElementById('crushcalc');
 if(oc&&window.TIERS){
  var t=oc.querySelector('[name=tier]'),n=oc.querySelector('[name=ores]'),o2=oc.querySelector('.out');
  window.TIERS.forEach(function(x,i){var o=document.createElement('option');o.value=i;o.textContent='Level '+x.level+' - '+x.name;t.appendChild(o);});
  function c2(){var x=window.TIERS[t.value],N=+n.value||0,dust=N*x.dust,ticks=N*x.ticks,fe=ticks*x.fe;
   o2.innerHTML=N+' ores → <b>'+dust+' dust</b> in <b>'+(ticks/20).toFixed(0)+' s</b> ('+(ticks/1200).toFixed(1)+' min), using <b>'+fe.toLocaleString()+' FE</b> = '+(fe/32000).toFixed(2)+' coal burned as crusher fuel (1 coal = 32,000 FE)'+(x.fuel?'':' (this level needs cables, not fuel)')+'.';}
  [t,n].forEach(function(e){e.addEventListener('input',c2);});c2();}
});})();
