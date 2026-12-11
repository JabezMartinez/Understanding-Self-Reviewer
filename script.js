(function(){
var app=document.getElementById('app'),EQ='='.repeat(120),screen='home',quiz=null,best={all:-1};
D.chapters.forEach(function(c,i){best[i]=-1;c.q.forEach(function(q){q.ch=i;});});
try{var sv=JSON.parse(localStorage.getItem('selfquiz-best')||'null');if(sv)for(var k in sv)best[k]=sv[k];}catch(e){}
function save(){try{localStorage.setItem('selfquiz-best',JSON.stringify(best));}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function box(h){return '<section class="box"><div class="rule">'+EQ+'</div>'+h+'<div class="rule">'+EQ+'</div></section>';}
function btn(a,v,l,s,cls){return '<button class="btn '+(cls||'')+'" data-a="'+a+'" data-v="'+v+'"><b>'+esc(l)+'</b>'+(s?'<span>'+esc(s)+'</span>':'')+'</button>';}
function total(){var n=0;D.chapters.forEach(function(c){n+=c.q.length;});return n;}
function bt(v){return v>=0?' · best '+v+'%':'';}

function home(){screen='home';var h='<h1>Understanding the Self</h1><p class="muted">Reviewer quiz game · '+total()+' questions · 7 chapters</p><h2>Choose a chapter</h2>';
D.chapters.forEach(function(c,i){h+=btn('chapter',i,'['+(i+1)+'] '+c.title,c.q.length+' questions'+bt(best[i]));});
var n=D.chapters.length;h+='<hr>'+btn('all','','['+(n+1)+'] All chapters','30 mixed questions'+bt(best.all))+btn('trivia','','['+(n+2)+'] Trivia Corner','Read facts from every chapter')+btn('scores','','['+(n+3)+'] Best scores','Saved on this device');
app.innerHTML=box(h);}

function chapter(i){screen='chapter';var c=D.chapters[i],h='<h2>Chapter menu</h2><p>'+esc(c.title)+'</p>'+(best[i]>=0?'<p class="muted">Best score: '+best[i]+'%</p>':'')+'<h2>Choose a section</h2>';
c.sections.forEach(function(s,j){var n=c.q.filter(function(q){return q.s===j;}).length;h+=btn('sec',i+':'+j,'['+(j+1)+'] '+s,n+' questions');});
h+='<h2>Whole chapter ('+c.q.length+' questions)</h2><div class="row">'+btn('whole',i+':5','5 questions')+btn('whole',i+':10','10 questions')+btn('whole',i+':0','All questions')+'</div><hr>'+btn('home','','← Back to main menu');
app.innerHTML=box(h);}

function start(cfg){var n=Math.min(cfg.count,cfg.pool.length);
quiz={cfg:cfg,i:0,score:0,done:false,list:shuf(cfg.pool).slice(0,n).map(function(q){return {t:q.t,o:shuf(q.o),c:q.o[0],ch:q.ch};})};show();}

function show(){screen='quiz';var q=quiz.list[quiz.i],n=quiz.list.length,h='<h2>'+esc(quiz.cfg.title)+'</h2><p class="muted">Question '+(quiz.i+1)+' of '+n+' · Score: '+quiz.score+'</p><div class="prog"><i style="width:'+(quiz.i/n*100)+'%"></i></div><p class="q">'+esc(q.t)+'</p>';
q.o.forEach(function(o,k){var cls='opt',dis='';if(quiz.done){dis=' disabled';if(o===q.c)cls+=' ok';else if(k===quiz.pick)cls+=' bad';}
h+='<button class="btn '+cls+'" data-a="ans" data-v="'+k+'"'+dis+'><b>['+(k+1)+'] '+esc(o)+'</b></button>';});
if(quiz.done){var good=q.o[quiz.pick]===q.c;h+='<p class="fb '+(good?'ok':'bad')+'">'+(good?'✔ Correct!':'✘ Wrong! Correct answer: '+esc(q.c))+'</p><div class="fact"><b>DID YOU KNOW?</b><br>'+esc(quiz.fact)+'</div>'+btn('next','',quiz.i+1<n?'Next question →':'See results');}
h+='<hr>'+btn('quit','','Quit to menu');app.innerHTML=box(h);}

function answer(k){if(quiz.done)return;var q=quiz.list[quiz.i];quiz.done=true;quiz.pick=k;if(q.o[k]===q.c)quiz.score++;
var t=D.trivia[q.ch]||[];quiz.fact=t.length?t[Math.floor(Math.random()*t.length)]:'Keep reviewing!';show();}

function next(){quiz.i++;quiz.done=false;if(quiz.i>=quiz.list.length)result();else show();}

function result(){screen='result';var n=quiz.list.length,pct=n?Math.round(quiz.score*100/n):0,key=quiz.cfg.key;
if(pct>best[key]){best[key]=pct;save();}
var m=pct===100?'PERFECT! You are a Self-Reviewer Master!':pct>=80?'Excellent work! Almost there!':pct>=60?'Good job! A little more review will help.':pct>=40?'Keep studying. You can do it!':'Don’t give up! Review the lesson and try again.';
app.innerHTML=box('<h2>Results</h2><p>'+esc(quiz.cfg.title)+'</p><div class="big">'+quiz.score+' / '+n+' ('+pct+'%)</div><p>'+m+'</p><hr>'+btn('again','','Play again')+btn('back','','← Back'));}

function trivia(){screen='trivia';var h='<h2>Trivia Corner</h2><p class="muted">Pick a chapter</p>';
D.chapters.forEach(function(c,i){h+=btn('triv',i,'['+(i+1)+'] '+c.title,D.trivia[i].length+' facts');});
app.innerHTML=box(h+'<hr>'+btn('home','','← Back to main menu'));}

function triv(i){screen='triv';var h='<h2>Trivia</h2><p>'+esc(D.chapters[i].title)+'</p><ul>';
D.trivia[i].forEach(function(f){h+='<li>'+esc(f)+'</li>';});app.innerHTML=box(h+'</ul><hr>'+btn('trivia','','← Back to trivia')+btn('home','','Main menu'));}

function scores(){screen='scores';var h='<h2>Best scores</h2><p class="muted">Saved in this browser</p><ul>';
D.chapters.forEach(function(c,i){h+='<li>'+esc(c.title)+': <b>'+(best[i]>=0?best[i]+'%':'not played yet')+'</b></li>';});
h+='<li>All chapters mix: <b>'+(best.all>=0?best.all+'%':'not played yet')+'</b></li></ul>';app.innerHTML=box(h+'<hr>'+btn('home','','← Back to main menu'));}

app.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b||b.disabled)return;var a=b.dataset.a,v=b.dataset.v,p;
if(a==='home'||a==='quit')home();
else if(a==='chapter')chapter(+v);
else if(a==='sec'){p=v.split(':');var c=D.chapters[+p[0]];quiz=null;
 start({title:c.sections[+p[1]],pool:c.q.filter(function(q){return q.s===+p[1];}),count:999,key:+p[0],back:'chapter',ch:+p[0]});}
else if(a==='whole'){p=v.split(':');var c2=D.chapters[+p[0]];start({title:c2.title,pool:c2.q,count:+p[1]||999,key:+p[0],back:'chapter',ch:+p[0]});}
else if(a==='all'){var all=[];D.chapters.forEach(function(c){all=all.concat(c.q);});start({title:'All chapters',pool:all,count:30,key:'all',back:'home'});}
else if(a==='ans')answer(+v);
else if(a==='next')next();
else if(a==='again')start(quiz.cfg);
else if(a==='back'){if(quiz.cfg.back==='chapter')chapter(quiz.cfg.ch);else home();}
else if(a==='trivia')trivia();
else if(a==='triv')triv(+v);
else if(a==='scores')scores();
window.scrollTo(0,0);});

document.addEventListener('keydown',function(e){if(screen!=='quiz')return;
if(e.key>='1'&&e.key<='4'&&!quiz.done){answer(+e.key-1);}
else if((e.key==='Enter'||e.key===' ')&&quiz.done){e.preventDefault();next();}});

home();
})();
