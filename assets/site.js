
(function(){
  const toggle=document.querySelector('[data-menu-toggle]');
  const drawer=document.querySelector('[data-mobile-drawer]');
  if(toggle&&drawer){toggle.addEventListener('click',()=>{drawer.classList.toggle('open');toggle.setAttribute('aria-expanded',drawer.classList.contains('open'));});drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.classList.remove('open')))}
  document.querySelectorAll('[data-scroll]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id&&id.startsWith('#')){const el=document.querySelector(id);if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'})}}}));

  const glossaryInput=document.querySelector('[data-glossary-search]');
  if(glossaryInput){
    const terms=[...document.querySelectorAll('[data-term]')], noResults=document.querySelector('[data-no-results]');
    const filter=()=>{const q=glossaryInput.value.trim().toLowerCase();let visible=0;terms.forEach(t=>{const ok=!q||t.textContent.toLowerCase().includes(q);t.style.display=ok?'block':'none';if(ok)visible++});if(noResults)noResults.style.display=visible?'none':'block'};
    glossaryInput.addEventListener('input',filter);
    document.querySelectorAll('[data-letter]').forEach(b=>b.addEventListener('click',()=>{glossaryInput.value=b.dataset.letter==='TUTTI'?'':b.dataset.letter;filter();window.scrollTo({top:document.querySelector('.search-panel').offsetTop,behavior:'smooth'})}));
  }

  const quiz=document.querySelector('[data-master-quiz]');
  if(quiz){
    const questions=[...quiz.querySelectorAll('[data-question]')], bar=document.querySelector('[data-quiz-bar]'), count=document.querySelector('[data-quiz-count]');
    function refresh(){const done=questions.filter(q=>q.querySelector('.answer.selected')).length;if(bar)bar.style.width=(done/questions.length*100)+'%';if(count)count.textContent=done+' / '+questions.length+' risposte'}
    questions.forEach(q=>q.querySelectorAll('.answer').forEach(a=>a.addEventListener('click',()=>{q.querySelectorAll('.answer').forEach(x=>x.classList.remove('selected'));a.classList.add('selected');refresh()})));
    const submit=document.querySelector('[data-submit-quiz]');
    if(submit)submit.addEventListener('click',()=>{let score=0;questions.forEach(q=>{const selected=q.querySelector('.answer.selected');q.classList.add('reviewed');q.querySelectorAll('.answer').forEach(a=>{a.classList.remove('correct','wrong');if(a.dataset.correct==='1')a.classList.add('correct')});if(selected){if(selected.dataset.correct==='1')score++;else selected.classList.add('wrong')}});const box=document.querySelector('[data-score-box]');if(box){const pct=Math.round(score/questions.length*100);box.classList.add('visible');box.innerHTML='<div class="eyebrow" style="color:#bfe0ff">Risultato</div><h2 style="margin:.2em 0">'+score+' / '+questions.length+'</h2><p>'+pct+'% corretto. '+(pct>=80?'Base molto solida: passa agli scenari avanzati.':pct>=60?'Buon punto di partenza: rileggi le spiegazioni delle risposte errate.':'Conviene riprendere i capitoli fondamentali e riprovare senza fretta.')+'</p>';box.scrollIntoView({behavior:'smooth',block:'center'})}});
  }

  const progressRing=document.querySelector('.progress-ring'), progressValue=document.querySelector('.progress-value');
  if(progressRing&&progressValue){const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;const pct=max>0?Math.min(100,Math.round(scrollY/max*100)):0;progressRing.style.background='conic-gradient(var(--blue) '+pct*3.6+'deg,#e5edf6 0)';progressValue.textContent=pct+'%'};addEventListener('scroll',update,{passive:true});update()}

  const chapterQuiz=document.getElementById('checkChapterQuiz');
  if(chapterQuiz){chapterQuiz.addEventListener('click',()=>{const qs=[...document.querySelectorAll('.quiz-q')];let score=0;qs.forEach(q=>{const s=q.querySelector('button.selected');if(s&&s.dataset.correct==='1')score++});const r=document.getElementById('chapterQuizResult');if(r)r.textContent=score+' / '+qs.length});document.querySelectorAll('.quiz-q button').forEach(b=>b.addEventListener('click',()=>{b.parentElement.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')}))}
})();
