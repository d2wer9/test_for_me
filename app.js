const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
let done,right,Q=window.POOL||window.NEW;
function update(){
  const n=Q.length;
  $('score').textContent=`Отвечено ${done} из ${n}, верно ${right}`;
  $('line').style.width=done/n*100+'%';
  $('result').textContent=done===n?`Тест пройден: ${right} из ${n} (${Math.round(right/n*100)}%)`:'';
}
function start(){
  done=right=0;$('quiz').replaceChildren();
  shuffle(Q).forEach(([text,correct,...wrong],i)=>{
    const card=el('section','');card.style.animationDelay=Math.min(i,6)*70+'ms';card.append(el('h2',`${i+1}. ${text}`));
    shuffle([correct,...wrong]).forEach(answer=>{
      const b=el('button',answer,'answer');
      b.onclick=()=>{
        card.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.textContent===correct)x.classList.add('good')});
        done++;
        if(answer===correct)right++;else b.classList.add('bad');
        update();
      };
      card.append(b);
    });
    $('quiz').append(card);
  });
  update();
}
if($('quiz')){
  $('reset').onclick=()=>{
    $('quiz').classList.add('out');$('reset').disabled=true;
    setTimeout(()=>{scrollTo({top:0,behavior:'smooth'});$('quiz').classList.remove('out');$('reset').disabled=false;start()},300);
  };
  start();
}else{
  [['Вопросы из пула',window.POOL,''],['Придуманные ИИ',window.NEW,'Придуманы ИИ на основе уже существующих вопросов и лекций.']].forEach(([title,data,note],k)=>{
    const d=el('details','');d.open=!k;d.append(el('summary',`${title} (${data.length})`));
    const head=d.firstChild,box=el('div','','fold');d.append(box);
    if(note)box.append(el('p',note));
    data.forEach(([q,c],i)=>{const s=el('section','');s.append(el('h2',`${i+1}. ${q}`),el('p',c));box.append(s)});
    let anim,opening=d.open;
    head.onclick=e=>{
      if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
      e.preventDefault();
      const from=d.open?box.getBoundingClientRect().height:0;
      if(anim)anim.cancel();
      opening=!opening;d.open=true;
      const to=opening?box.scrollHeight:0;
      anim=box.animate([{height:from+'px',opacity:from?1:0},{height:to+'px',opacity:to?1:0}],{duration:450,easing:'ease'});
      anim.onfinish=()=>{d.open=opening};
    };
    $('list').append(d);
  });
}
