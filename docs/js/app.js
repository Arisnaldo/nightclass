(function(){
'use strict';

/* ---------- helpers ---------- */
function $(s,el){return (el||document).querySelector(s)}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function norm(s){return String(s).toLowerCase().trim().replace(/[‘’´]/g,"'").replace(/[.,!?]/g,'').replace(/\s+/g,' ')}
function rand(a){return a[Math.floor(Math.random()*a.length)]}

/* ---------- icons ---------- */
var ICONS=window.NC_ICONS;
function stars(n,total){var h='';for(var i=0;i<(total||3);i++){h+=ICONS.star.replace('{c}',i<n?'on':'')}return h}

/* ---------- content ---------- */
var LEVELS=NC_DATA.levels;
var LESSONS=NC_DATA.lessons;

function vis(w){return w.num?'<span class="nm">'+esc(w.e)+'</span>':(w.e?esc(w.e):'<span class="tx">'+esc(w.pt)+'</span>')}
function phrase(q){
  if(q.t==='order')return q.words.join(' ');
  return [q.pre,q.answer,q.post].filter(Boolean).join(' ').replace(/\s+([.!?,])/g,'$1');
}

/* ---------- storage ---------- */
var KEY='nightclass-v1', cloudId=null, cloudMsg='Sincronizando estrelas…';
try{
  var activeId=localStorage.getItem('nc-test-active');
  var activeSession=JSON.parse(localStorage.getItem('nc-test-auth'));
  if(activeId&&activeId===activeSession?.user?.id){
    cloudId=activeId;KEY='nightclass-test:'+cloudId;
  }
}catch(e){}
function fresh(){return {done:{},open:{},mute:false,err:{}}}
function load(){
  try{var r=localStorage.getItem(KEY);if(r){var o=JSON.parse(r);var f=fresh();for(var k in f){if(o&&o[k]!==undefined)f[k]=o[k]}return f}}catch(e){}
  return fresh();
}
var S=load();
function save(){try{if(cloudId&&cloudId!==localStorage.getItem('nc-test-active'))return;localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

/* ---------- revisão de erros ---------- */
function errKey(q){
  if(q.ek)return q.ek;
  return q.word?'w:'+q.word.en:phraseKey(sess.L,q);
}
function phraseKey(L,q){return 'i:'+L.id+':'+(q.t==='order'?q.words.join(' '):q.pre+'|'+q.answer)}
var currentItems={};
LESSONS.forEach(function(L){
  (L.items||[]).forEach(function(q){currentItems[phraseKey(L,q)]=q});
});
function recWord(w){
  if(!S.err)S.err={};
  var k='w:'+w.en,o=S.err[k]||{w:w,n:0};o.n++;S.err[k]=o;save();
}
function recItem(q){
  if(!S.err)S.err={};
  var k=errKey(q),c=Object.assign({},q);delete c.retried;delete c.ek;
  var o=S.err[k]||{q:c,n:0};o.n++;S.err[k]=o;save();
}
function reviewKeys(){
  return Object.keys(S.err||{}).filter(function(k){return S.err[k].w||currentItems[k]});
}
function errCount(){return reviewKeys().length}

/* ---------- modo misturado (prévia) ---------- */
var MIX_MIN=10;   /* lições concluídas para liberar */
var MIX_SIZE=12;  /* exercícios por rodada */
var MIX_FORCE=/[?&]mix\b/.test(location.search); /* PRÉVIA: abra o site com ?mix para testar sem desbloquear. Apague esta linha e o "||MIX_FORCE" quando terminar. */
function startMix(){
  var ls=LESSONS.filter(function(L){return S.done[L.id]});
  if(ls.length<MIX_MIN&&!MIX_FORCE)return;
  if(!ls.length)ls=LESSONS.slice(0,5);
  var order=shuffle(ls),queue=[];
  for(var i=0;i<MIX_SIZE;i++){
    var L=order[i%order.length],q;
    if(L.kind==='words'){
      q={t:'pick',word:rand(L.words),pool:L.words,reverse:Math.random()<0.5};
    }else{
      q=Object.assign({},rand(L.items));
      q.ek=phraseKey(L,q);
    }
    queue.push(q);
  }
  sess={L:{id:'mix',title:'Modo misturado',kind:'mix',words:[]},mix:true,phase:'quiz',li:0,queue:queue,qi:0,base:queue.length,mistakes:0,firstTry:0,answered:false,sel:null,bank:[],ans:[],opts:[]};
  renderQ();
}
function startReview(){
  var keys=reviewKeys();if(!keys.length)return;
  keys=shuffle(keys).sort(function(a,b){return S.err[b].n-S.err[a].n}).slice(0,10);
  var queue=[];
  keys.forEach(function(k,i){
    var o=S.err[k];
    if(o.w){
      var group=LESSONS.find(function(L){
        return L.words&&L.words.some(function(w){return w.en===o.w.en&&w.pt===o.w.pt});
      });
      queue.push({t:'pick',word:o.w,ek:k,reverse:!group||i%2===0,pool:group?group.words:LESSONS[0].words});
    }else{queue.push(Object.assign({},currentItems[k],{ek:k}))}
  });
  queue=shuffle(queue);
  sess={L:{id:'review',title:'Revisão de erros'},review:true,phase:'quiz',li:0,queue:queue,qi:0,base:queue.length,mistakes:0,firstTry:0,answered:false,sel:null,bank:[],ans:[],opts:[]};
  renderQ();
}

/* ---------- speech ---------- */
var curUtt=null,voiceEn=null,sayWarned=false,toastT=0;
function pickVoice(){
  try{
    var vs=speechSynthesis.getVoices()||[];
    var en=vs.filter(function(v){return /^en[-_]US/i.test(v.lang)});
    if(!en.length)en=vs.filter(function(v){return /^en/i.test(v.lang)});
    var pref=['Samantha','Alex','Daniel','Karen','Google US English'],pick=null;
    for(var k=0;k<pref.length&&!pick;k++)pick=en.filter(function(v){return v.name.indexOf(pref[k])===0})[0]||null;
    voiceEn=pick||en[0]||null;
  }catch(e){}
}
try{
  if('speechSynthesis' in window){
    pickVoice();
    if(speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',pickVoice);
    else speechSynthesis.onvoiceschanged=pickVoice;
  }
}catch(e){}
function toast(msg){
  var t=$('#toast');
  if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}
  t.textContent=msg;t.className='toast on';
  clearTimeout(toastT);toastT=setTimeout(function(){t.className='toast'},5000);
}
function sayWarn(msg){if(sayWarned)return;sayWarned=true;toast(msg)}
function sayTTS(t){
  if(!('speechSynthesis' in window)){sayWarn('Este navegador não tem voz para ler as palavras em inglês.');return}
  try{
    if(!voiceEn)pickVoice();
    if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;u.volume=1;
    if(voiceEn)u.voice=voiceEn;
    var started=false;
    u.onstart=function(){started=true};
    u.onend=function(){started=true};
    u.onerror=function(e){
      var c=e&&e.error;
      if(c==='canceled'||c==='interrupted')return;
      sayWarn('A voz não tocou ('+(c||'erro')+'). Confira o volume e o modo silencioso do aparelho.');
    };
    curUtt=u;
    if(speechSynthesis.paused)speechSynthesis.resume();
    speechSynthesis.speak(u);
    setTimeout(function(){
      if(!started)sayWarn('A voz não respondeu neste aparelho. Confira o volume e o modo silencioso; se continuar, tente abrir o site direto no navegador.');
    },2200);
  }catch(e){sayWarn('Não foi possível tocar a voz neste aparelho.')}
}

/* Pronúncia: toca um arquivo de áudio gravado (audio/<palavra>.mp3). Se o arquivo não existir
   ou o aparelho recusar, usa a voz do sistema (sayTTS). */
var AUDIO_BASE='audio/',wordAudio={},curAudio=null;
function slugOf(t){return String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
function b64Url(b64){
  var bin=atob(b64),u=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}));
}
function wordEl(t){
  var k=slugOf(t);
  if(wordAudio[k])return wordAudio[k];
  var m=window.NC_AUDIO,url=(m&&m[k])?b64Url(m[k]):AUDIO_BASE+k+'.mp3';
  var a=new Audio(url);a.preload='auto';wordAudio[k]=a;return a;
}
function say(t,synth){
  try{if(curAudio)curAudio.pause()}catch(e){}
  try{if('speechSynthesis' in window&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()}catch(e){}
  if(synth){sayTTS(t);return}
  var a,failed=false;
  var fb=function(){if(failed)return;failed=true;sayTTS(t)};
  try{a=wordEl(t)}catch(e){fb();return}
  curAudio=a;
  a.onerror=fb;
  try{
    a.muted=false;a.currentTime=0;
    var p=a.play();
    if(p&&p.catch)p.catch(fb);
  }catch(e){fb()}
}

/* ---------- success chime (Web Audio, no files) ---------- */
function chime(){NCSound.chime(S.mute)}
function buzz(){NCSound.buzz(S.mute)}
function sndLabel(){return (S.mute?ICONS.mute:ICONS.speaker)+(S.mute?'Mudo':'Som')}

/* Céu decorativo. Redesenha só quando a janela muda de tamanho. */
function drawSky(){
  var canvas=$('#sky');
  var ctx=canvas&&canvas.getContext('2d');
  if(!ctx)return;
  var scale=Math.min(window.devicePixelRatio||1,2),width=innerWidth,height=innerHeight;
  canvas.width=width*scale;
  canvas.height=height*scale;
  ctx.scale(scale,scale);
  var count=Math.round(width*height/15500);
  for(var i=0;i<count;i++){
    ctx.fillStyle='rgba(235,232,225,'+(.15+Math.random()*.4)+')';
    ctx.beginPath();
    ctx.arc(Math.random()*width,Math.random()*height,.35+Math.random()*.8,0,2*Math.PI);
    ctx.fill();
  }
}

/* ---------- state ---------- */
var app=$('#app');
var studyPaths=$('#paths-heading')?.parentElement.outerHTML || '';
var studyGuide=$('#study-guide')?.outerHTML || '';
var sess=null;
var openLv={};
var linkedLevel=Number(new URLSearchParams(location.search).get('nivel'));
if(LEVELS.some(function(lv){return lv.n===linkedLevel}))openLv[linkedLevel]=true;
else linkedLevel=0;
function idx(id){for(var i=0;i<LESSONS.length;i++)if(LESSONS[i].id===id)return i;return -1}
function unlocked(i){return i===0||!!S.done[LESSONS[i-1].id]||!!(S.open&&S.open[LESSONS[i].level])}
function firstOf(n){for(var i=0;i<LESSONS.length;i++)if(LESSONS[i].level===n)return i;return 0}
function nextLesson(){for(var i=0;i<LESSONS.length;i++){if(!S.done[LESSONS[i].id]&&unlocked(i))return LESSONS[i]}return null}

/* ---------- home ---------- */
function footer(){
  return '<footer class="foot"><nav aria-label="Rodapé"><a href="como-funciona.html">Como funciona</a><a href="vocabulario.html">Vocabulário</a><a href="frases.html">Frases</a><a href="blog.html">Blog</a><a href="sobre.html">Sobre</a><a href="contato.html">Contato</a><a href="privacidade.html">Privacidade</a><a href="doar.html" class="apoie">Apoie o projeto</a></nav></footer>';
}
var justReset=false;
function resetHtml(ask){
  if(ask)return '<p><b>Apagar o progresso das lições?</b> Você vai apagar as estrelas, os níveis liberados e a lista de revisão deste navegador.</p>'+
    '<div class="reset-row"><button class="ghost" data-act="reset-no">Cancelar</button><button class="cta danger-cta" data-act="reset-yes">Sim, apagar tudo</button></div>';
  return '<p>'+(justReset?'<b>Progresso zerado.</b> Você pode recomeçar do Nível 1.':'Quer recomeçar do zero? Isso apaga o progresso das lições neste navegador.')+'</p>'+
    '<button class="ghost danger" data-act="reset-ask">Zerar progresso</button>';
}
function home(followLink){
  sess=null;
  var nx=nextLesson();
  var current=nx||LESSONS[LESSONS.length-1];
  var word=current.kind==='words'?current.words[0]:null;
  var example=word||current.example;
  var nd=Object.keys(S.done).length,ne=errCount();
  var h='<header class="top"><a class="brand" href="index.html"><img src="img/icon.svg" width="30" height="30" alt="">Nightclass</a>'+
    '<button class="pill snd nc-header-sound" data-act="snd" aria-pressed="'+(S.mute?'false':'true')+'" aria-label="Som de acerto">'+sndLabel()+'</button>'+
    '<nav class="top-nav" aria-label="Material de estudo"><a href="vocabulario.html">Vocabulário</a><a href="frases.html">Frases</a><a href="ingles-do-zero-em-7-dias.html">Guia de 7 dias</a><a href="complete-o-dialogo.html">Jogo</a><a href="anatomia.html">Anatomia 3D</a><a href="estados-unidos.html">Estados dos EUA</a><a href="bandeiras.html">Bandeiras</a></nav></header>';
  h+='<main><section class="hero"><div>'+
    '<h1>Inglês <em>do zero</em></h1>'+
    '<p class="lede">Comece com uma palavra, ouça a pronúncia e use o que aprendeu em uma conversa. São 100 lições gratuitas, sem cadastro.</p>'+
    '<div class="hero-actions">'+(nx?'<button class="cta" data-start="'+nx.id+'">'+(nd?'Continuar a estudar':'Começar a primeira lição')+'</button>':'<a class="cta" href="#licoes">Rever as lições</a>')+
    '<a class="quiet-link" href="'+(ne?'#revisao':'como-funciona.html')+'">'+(ne?'Revisar erros':'Como funciona')+'</a>'+
    '<a class="quiet-link" style="color:var(--accent)" href="premium.html">'+(cloudId?'Meu painel':'Nightclass Premium')+'</a>'+
    '</div></div>'+
    '<div class="hero-sample"><p class="sample-label">'+(nx?(nd?'Próxima lição':'Primeira lição')+' · '+esc(nx.title):'Você concluiu as 100 lições')+'</p>'+
    '<div class="sample-body">'+(word?'<span class="sample-picture" aria-hidden="true">'+vis(word)+'</span>':'')+
    '<div class="sample-text"><strong lang="en">'+esc(example.en)+'</strong><span>'+esc(example.pt)+'</span></div>'+
    '<button class="icon-btn sample-audio" data-act="play-example" data-text="'+esc(example.en)+'"'+(word?'':' data-synth')+' aria-label="Ouvir '+esc(example.en)+'">'+ICONS.speaker+'</button></div></div></section>';
  h+=studyPaths;
  h+='<section id="licoes" class="map" aria-labelledby="map-title"><div class="map-head"><h2 id="map-title" tabindex="-1">Lições</h2>'+
    '<p>'+nd+' de '+LESSONS.length+' concluídas</p></div>';
  if(nx&&(!followLink||!linkedLevel))openLv[nx.level]=true;
  LEVELS.forEach(function(lv){
    var ids=[],doneN=0;
    LESSONS.forEach(function(L,i){if(L.level===lv.n){ids.push(i);if(S.done[L.id])doneN++}});
    var isOpen=!!openLv[lv.n],locked=!unlocked(firstOf(lv.n));
    h+='<section class="level" id="nivel-'+lv.n+'"><h3 class="level-h"><button class="lvbtn" data-lv="'+lv.n+'" aria-expanded="'+(isOpen?'true':'false')+'" aria-controls="lv'+lv.n+'">'+
      '<span class="mono">Nível '+lv.n+'</span><span class="lvname">'+esc(lv.name)+'</span>'+
      '<span class="lvcount">'+(locked?ICONS.lock:'')+doneN+'/'+ids.length+'</span><span class="chev" aria-hidden="true"></span></button></h3>'+
      '<div class="lvbody" id="lv'+lv.n+'"'+(isOpen?'':' hidden')+'><p class="lvblurb">'+esc(lv.blurb)+'</p>'+
      (locked?'<button class="ghost lvopen" data-open="'+lv.n+'">Já sei este nível, liberar</button>':'')+
      '<div class="grid">';
    ids.forEach(function(i){
      var L=LESSONS[i],open=unlocked(i),n=S.done[L.id]||0;
      var meta=L.kind==='words'?L.words.length+' palavras':L.items.length+' exercícios';
      h+='<button class="lesson'+(nx===L?' current':'')+'" data-start="'+L.id+'"'+(open?'':' disabled')+'>'+
        '<span class="em" aria-hidden="true">'+esc(L.icon)+'</span>'+
        '<span class="lesson-copy"><strong>'+esc(L.title)+'</strong><span class="meta">'+meta+'</span></span>'+
        '<span class="starrow"'+(n?' aria-label="'+n+' de 3 estrelas"':' aria-hidden="true"')+'>'+stars(n)+'</span>'+
        (nx===L?'<span class="lesson-arrow" aria-hidden="true">→</span>':
        (!open?'<span class="lk">'+ICONS.lock+'</span>':''))+'</button>';
    });
    h+='</div></div></section>';
  });
  h+='</section>';
  if(ne)h+='<section class="review" id="revisao"><div><h2>Revisão de erros</h2><p>'+ne+(ne===1?' item para rever':' itens para rever')+'</p></div><button class="ghost" data-act="review">Revisar</button></section>';
  if(nd>=MIX_MIN||MIX_FORCE)h+='<section class="review"><div><h2>Modo misturado</h2><p>'+MIX_SIZE+' exercícios de lições que você já fez</p></div><button class="ghost" data-act="mix">Misturar</button></section>';
  else h+='<section class="review lock"><div><h2>'+ICONS.lock+'Modo misturado</h2><p>Conclua '+MIX_MIN+' lições para liberar · '+nd+'/'+MIX_MIN+'</p></div></section>';
  if(cloudId)h+='<p class="saved" id="nc-cloud-status" role="status">'+cloudMsg+'</p>'+studyGuide+'</main>';
  else h+='<p class="saved">Seu progresso nas lições fica salvo neste navegador.</p><section class="reset" id="resetbox">'+resetHtml(false)+'</section>'+studyGuide+'</main>';
  justReset=false;
  h+=footer();
  app.innerHTML=h;
  if(window.NCNavigation)window.NCNavigation.mount(app.querySelector('header.top'));
  var target=followLink&&(linkedLevel?$('#nivel-'+linkedLevel):location.hash==='#licoes'&&$('#licoes'));
  if(target)target.scrollIntoView();else window.scrollTo(0,0);
}

/* ---------- lesson flow ---------- */
function buildWordQuiz(L){
  return shuffle(L.words).map(function(w,i){
    return {t:'pick',word:w,pool:L.words,reverse:i>=3};
  });
}
function startLesson(id){
  var L=LESSONS[idx(id)];if(!L)return;
  var queue=L.kind==='words'?buildWordQuiz(L):L.items.map(function(x){return Object.assign({},x)});
  sess={L:L,phase:L.kind==='words'?'learn':'example',li:0,queue:queue,qi:0,base:queue.length,mistakes:0,firstTry:0,answered:false,sel:null,bank:[],ans:[],opts:[]};
  window.scrollTo(0,0);
  if(sess.phase==='learn')renderLearn();else renderExample();
}
function topbar(p,label){
  var pc=Math.round(p*100);
  return '<div class="lbar"><button class="icon-btn" data-act="exit" aria-label="Sair da lição">'+ICONS.x+'</button>'+
    '<div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pc+'"><i style="width:'+pc+'%"></i></div>'+
    '<span class="mono">'+label+'</span></div>';
}
function renderLearn(){
  var L=sess.L,i=sess.li,w=L.words[i],last=i===L.words.length-1;
  app.innerHTML='<main class="lesson-screen">'+topbar((i+1)/L.words.length,(i+1)+'/'+L.words.length)+
   '<section class="learn"><h1 class="screen-title" tabindex="-1">'+esc(L.title)+'</h1>'+
   '<div class="exercise-card word-card"><div class="stage" aria-hidden="true"><div class="orb"></div><div class="big-emoji">'+vis(w)+'</div></div>'+
   '<button class="say" data-act="say" aria-label="Ouvir '+esc(w.en)+'"><span class="en" lang="en">'+esc(w.en)+'</span>'+ICONS.speaker+'</button>'+
   '<p class="pt">'+esc(w.pt)+'</p></div>'+
   '<div class="nav-row"><button class="ghost" data-act="prev"'+(i===0?' disabled':'')+'>Voltar</button>'+
   '<button class="cta" data-act="next">'+(last?'Começar exercícios':'Próxima palavra')+'</button></div></section></main>';
  $('.screen-title').focus({preventScroll:true});
}
function renderExample(){
  var L=sess.L;
  app.innerHTML='<main class="lesson-screen">'+topbar(0,'Exemplo')+
   '<section class="learn"><h1 class="screen-title" tabindex="-1">'+esc(L.title)+'</h1>'+
   '<div class="exercise-card example-card"><p class="example-tip">'+esc(L.tip)+'</p>'+
   '<div class="sample-body"><div class="sample-text"><strong lang="en">'+esc(L.example.en)+'</strong><span>'+esc(L.example.pt)+'</span></div>'+
   '<button class="icon-btn sample-audio" data-act="play-example" data-text="'+esc(L.example.en)+'" data-synth aria-label="Ouvir o exemplo em inglês">'+ICONS.speaker+'</button></div></div>'+
   '<button class="cta" data-act="next">Começar exercícios</button></section></main>';
  $('.screen-title').focus({preventScroll:true});
}
function cur(){return sess.queue[sess.qi]}
function renderQ(){
  if(sess.qi>=sess.queue.length){finish();return}
  var q=cur();sess.answered=false;sess.sel=null;sess.ans=[];sess.bank=[];sess.opts=[];
  var b='',title='';
  var tb=topbar(sess.qi/sess.queue.length,(sess.qi+1)+'/'+sess.queue.length);
  if(q.t==='pick'){
    var others=shuffle(q.pool.filter(function(x){return x.en!==q.word.en&&x.e!==q.word.e})).slice(0,2);
    sess.opts=shuffle([q.word].concat(others));
    title=q.reverse?'Como se diz em inglês?':(q.word.num?'Qual é o número?':'Qual imagem combina?');
    b=(q.reverse?
      '<div class="pick-prompt"><div class="big-emoji" aria-hidden="true">'+vis(q.word)+'</div>'+ (q.word.e?'<p class="pt">'+esc(q.word.pt)+'</p>':'')+'</div>':
      '<div class="center"><button class="say" data-act="say" aria-label="Ouvir '+esc(q.word.en)+'"><span class="en" lang="en">'+esc(q.word.en)+'</span>'+ICONS.speaker+'</button></div>')+
      '<div class="picks">'+sess.opts.map(function(o,i){
        return '<button class="pick'+(q.reverse?' tx':'')+'" data-act="pick" data-i="'+i+'"'+
          (q.reverse?' lang="en"':' aria-label="'+esc(o.num?o.e:o.pt)+'"')+'>'+
          (q.reverse?esc(o.en):vis(o))+'</button>';
      }).join('')+'</div>';
  }else if(q.t==='fill'&&q.mode==='type'){
    title='Digite a palavra que falta';
    b='<div class="sentence" lang="en">'+sentenceWithBlank(q,'<input id="ans" class="blank-in" style="width:'+Math.max(5,q.answer.length+2)+'ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Palavra que falta" lang="pt-BR">')+'</div>'+
      '<p class="ptline">'+esc(q.pt)+'</p><p class="hintline" id="hintline" aria-live="polite"></p>'+
      '<div class="actions"><button class="ghost" data-act="hint">Dica</button><button class="cta" data-act="check">Verificar</button></div>';
  }else if(q.t==='fill'){
    title='Escolha o que falta';
    sess.opts=shuffle(q.options);
    b='<div class="sentence" lang="en">'+sentenceWithBlank(q,'<span class="blank" id="blank">&nbsp;</span>')+'</div>'+
      '<p class="ptline">'+esc(q.pt)+'</p>'+
      '<div class="opts" lang="en">'+sess.opts.map(function(o,i){return '<button class="opt" data-act="opt" data-i="'+i+'" aria-pressed="false">'+esc(o)+'</button>'}).join('')+'</div>'+
      '<div class="actions"><button class="cta" data-act="check" id="chk" disabled>Verificar</button></div>';
  }else if(q.t==='order'){
    title='Monte a frase em inglês';
    b='<p class="ptline">'+esc(q.pt)+'</p>'+
      '<div class="ansrow" id="ansrow" aria-live="polite"></div><div class="bank" id="bank" lang="en"></div>'+
      '<div class="actions"><button class="cta" data-act="check" disabled>Verificar</button></div>';
  }
  app.innerHTML='<main class="lesson-screen">'+tb+'<section class="q"><h1 class="screen-title" tabindex="-1">'+title+'</h1>'+
    '<div class="exercise-card" id="q">'+b+'</div></section></main>';
  if(q.t==='order'){
    var bank=q.words.map(function(w,i){return {w:w,i:i}}),tries=0,same=true;
    var sh=bank;
    while(same&&tries<8){sh=shuffle(bank);same=sh.every(function(x,k){return x.w===bank[k].w});tries++}
    sess.bank=sh;paintOrder();
  }
  $('.screen-title').focus({preventScroll:true});
}
function sentenceWithBlank(q,blank){
  var spaceAfter=q.post&&!/^[.!?,]/.test(q.post)?' ':'';
  return (q.pre?esc(q.pre)+' ':'')+blank+spaceAfter+esc(q.post);
}
function paintOrder(){
  var used={},fresh=sess.fresh;sess.fresh=-1;
  sess.ans.forEach(function(a){used[a.i]=1});
  $('#ansrow').innerHTML=sess.ans.length?sess.ans.map(function(a){return '<button class="chip'+(a.i===fresh?' new':'')+'" data-act="chipdel" data-i="'+a.i+'">'+esc(a.w)+'</button>'}).join(''):'<span class="ph">Toque nas palavras abaixo</span>';
  $('#bank').innerHTML=sess.bank.map(function(b){return '<button class="chip'+(used[b.i]?' used':'')+'" data-act="chipadd" data-i="'+b.i+'"'+(used[b.i]?' disabled aria-hidden="true" tabindex="-1"':'')+'>'+esc(b.w)+'</button>'}).join('');
  $('[data-act="check"]').disabled=sess.ans.length<sess.bank.length;
}
function shakeEl(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
function showFb(ok,msg){
  var old=$('#fb');if(old)old.remove();
  var d=document.createElement('div');d.id='fb';d.className='fb '+(ok?'good':'bad');d.setAttribute('role','status');
  d.innerHTML='<div class="fb-in"><div class="fb-t"><strong>'+(ok?'Correto':'Veja a resposta')+'</strong><span>'+esc(msg)+'</span></div><button class="cta" data-act="continue">Continuar</button></div>';
  app.appendChild(d);
  var b=$('[data-act="continue"]',d);if(b)b.focus();
  if(!ok)shakeEl($('#q'));
}
function conclude(ok,msg){
  var q=cur();sess.answered=true;
  if(ok){
    if(!q.retried)sess.firstTry++;
    if(sess.review&&!q.retried&&S.err){delete S.err[errKey(q)];save()}
    chime();
  }else{
    buzz();
    sess.mistakes++;
    if(q.word)recWord(q.word);else recItem(q);
    if(!q.retried)sess.queue.push(Object.assign({},q,{retried:true}));
  }
  showFb(ok,msg);
}
function check(){
  if(!sess||sess.answered||sess.phase!=='quiz')return;
  var q=cur(),ok=false,msg='';
  if(q.t==='fill'&&q.mode==='type'){
    var bi=$('#ans'),bv=norm(bi.value);
    if(!bv){shakeEl(bi);bi.focus();return}
    var okset=[q.answer].concat(q.alt||[]).map(norm);
    ok=okset.indexOf(bv)>-1;
    msg=phrase(q);
    bi.classList.add(ok?'ok':'bad');bi.readOnly=true;
  }else if(q.t==='fill'){
    if(sess.sel===null)return;
    ok=sess.opts[sess.sel]===q.answer;msg=phrase(q);
    $('#blank').classList.add(ok?'ok':'bad');
    $$('.opt').forEach(function(o){o.disabled=true});
  }else if(q.t==='order'){
    if(sess.ans.length<q.words.length)return;
    var given=sess.ans.map(function(a){return a.w}).join(' ');
    ok=[phrase(q)].concat(q.alts||[]).some(function(s){return norm(s)===norm(given)});
    msg=ok?given:phrase(q);
    $('#ansrow').classList.add(ok?'ok':'bad');
    $$('#q .chip').forEach(function(c){c.disabled=true});
  }
  var chk=$('[data-act="check"]');if(chk)chk.disabled=true;
  conclude(ok,msg);
}
function hint(){
  var q=cur(),el=$('#hintline');if(!el||sess.answered)return;
  el.textContent=q.answer.length+' letras · começa com "'+q.answer[0]+'"';
}
function finish(){
  var L=sess.L,total=sess.base,rv=!!(sess.review||sess.mix);
  var mistakes=sess.mistakes,n=mistakes===0?3:(mistakes<=2?2:1);
  if(!rv)S.done[L.id]=Math.max(S.done[L.id]||0,n);
  save();
  if(!rv&&cloudId)window.dispatchEvent(new Event('nc-finish'));
  var nxI=idx(L.id)+1,nx=rv?null:LESSONS[nxI];
  var titles=sess.mix?['Mistura concluída','Mistura concluída','Mistura perfeita']:rv?['Revisão concluída','Revisão concluída','Revisão perfeita']:['Lição concluída','Muito bem','Lição perfeita'];
  app.innerHTML='<main class="lesson-screen">'+topbar(1,'Fim')+
   '<section class="result"><p class="kicker">'+esc(L.title)+'</p>'+
   '<h1 class="screen-title" tabindex="-1">'+titles[n-1]+'</h1><div class="bigstars" aria-label="'+n+' de 3 estrelas">'+stars(n)+'</div>'+
   (sess.review?'<p class="lede">'+(errCount()?'Ainda há '+errCount()+' para rever.':'Você acertou tudo o que estava na lista.')+'</p>':'')+
   '<p class="result-score"><b>'+sess.firstTry+'/'+total+'</b> acertos de primeira</p>'+
   '<div class="actions">'+(nx?'<button class="cta" data-start="'+nx.id+'">Próxima: '+esc(nx.title)+'</button>':'')+
   '<button class="ghost" data-act="exit">Voltar ao mapa</button></div></section></main>';
  window.scrollTo(0,0);
  $('.screen-title').focus({preventScroll:true});
}

/* ---------- events ---------- */
app.addEventListener('click',function(e){
  var lb=e.target.closest('[data-lv]');
  if(lb){
    var ln=lb.getAttribute('data-lv');openLv[ln]=!openLv[ln];
    lb.setAttribute('aria-expanded',openLv[ln]?'true':'false');
    var lbody=document.getElementById('lv'+ln);if(lbody)lbody.hidden=!openLv[ln];
    return;
  }
  var o=e.target.closest('[data-open]');
  if(o){
    var level=o.getAttribute('data-open');
    S.open[level]=true;save();home();
    $('#nivel-'+level).scrollIntoView();
    $('[data-lv="'+level+'"]').focus({preventScroll:true});
    return;
  }
  var s=e.target.closest('[data-start]');
  if(s&&!s.disabled){startLesson(s.getAttribute('data-start'));return}
  var b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  var act=b.getAttribute('data-act');
  if(act==='exit'){home();$('#map-title').focus({preventScroll:true});return}
  if(act==='reset-ask'){var rb=$('#resetbox');rb.innerHTML=resetHtml(true);var no=$('[data-act="reset-no"]',rb);if(no)no.focus();return}
  if(act==='reset-no'){$('#resetbox').innerHTML=resetHtml(false);return}
  if(act==='reset-yes'){var m=S.mute;S=fresh();S.mute=m;save();openLv={};justReset=true;home();return}
  if(act==='snd'){S.mute=!S.mute;save();b.innerHTML=sndLabel();b.setAttribute('aria-pressed',S.mute?'false':'true');if(!S.mute)chime();return}
  if(act==='review'){startReview();return}
  if(act==='mix'){startMix();return}
  if(act==='play-example'){
    say(b.getAttribute('data-text'),b.hasAttribute('data-synth'));
    return;
  }
  if(!sess)return;
  if(act==='say'){
    if(sess.phase==='learn')say(sess.L.words[sess.li].en);
    else{var q=cur();if(q&&q.word)say(q.word.en)}
    return;
  }
  if(act==='prev'){if(sess.li>0){sess.li--;renderLearn()}return}
  if(act==='next'){
    if(sess.phase==='learn'&&sess.li<sess.L.words.length-1){sess.li++;renderLearn()}
    else{sess.phase='quiz';renderQ()}
    return;
  }
  if(act==='hint'){hint();return}
  if(act==='check'){check();return}
  if(act==='continue'){sess.qi++;renderQ();window.scrollTo(0,0);return}
  if(sess.answered)return;
  if(act==='pick'){
    var i=+b.getAttribute('data-i'),q2=cur(),ok=sess.opts[i].en===q2.word.en;
    b.classList.add(ok?'ok':'bad');
    if(!ok){
      var rightI=sess.opts.findIndex(function(o){return o.en===q2.word.en});
      $$('.pick')[rightI].classList.add('ok');
    }
    $$('.pick').forEach(function(p){p.disabled=true});
    conclude(ok,q2.word.en+' · '+q2.word.pt);
    return;
  }
  if(act==='opt'){
    var k=+b.getAttribute('data-i');sess.sel=k;
    $$('.opt').forEach(function(o,n){o.classList.toggle('sel',n===k);o.setAttribute('aria-pressed',String(n===k))});
    $('#blank').textContent=sess.opts[k];
    var c=$('#chk');if(c)c.disabled=false;
    return;
  }
  if(act==='chipadd'){
    var id=+b.getAttribute('data-i'),it=sess.bank.filter(function(x){return x.i===id})[0];
    if(it&&!sess.ans.some(function(a){return a.i===id})){
      sess.ans.push(it);sess.fresh=id;paintOrder();
      ($('[data-act="chipadd"]:not(:disabled)')||$('[data-act="check"]')).focus();
    }
    return;
  }
  if(act==='chipdel'){
    var id2=+b.getAttribute('data-i');
    sess.ans=sess.ans.filter(function(a){return a.i!==id2});paintOrder();
    $('[data-act="chipadd"][data-i="'+id2+'"]').focus();
    return;
  }
});
app.addEventListener('keydown',function(e){
  if(e.key!=='Enter')return;
  if(e.target.id==='ans'){
    e.preventDefault();check();
  }
});

drawSky();
window.addEventListener('resize',drawSky);
home(true);
if(cloudId){
  window.addEventListener('nc-cloud',function(e){
    if(e.detail.id===cloudId){
      Object.keys(e.detail.done).forEach(function(k){S.done[k]=Math.max(S.done[k]||0,e.detail.done[k])});
      cloudMsg='Estrelas sincronizadas. A lista de erros fica neste aparelho.';
      if(!sess&&!justReset)home();
    }else cloudMsg='Sincronização pausada. Confira a conexão e a conta no painel.';
    var status=$('#nc-cloud-status');if(status)status.textContent=cloudMsg;
  });
  import('./premium-sync.js').catch(function(){window.dispatchEvent(new CustomEvent('nc-cloud',{detail:{error:true}}))});
  var redo=new URLSearchParams(location.search).get('praticar');
  if(redo&&S.done[redo]&&idx(redo)>=0)startLesson(redo);
}
window.addEventListener('storage',function(e){if(e.key==='nc-test-active'&&cloudId!==e.newValue)location.reload()});
})();
