(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// partículas douradas
const cv=$('#sparks'),cx=cv.getContext('2d');let W,H,ps=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}
addEventListener('resize',size);size();
for(let i=0;i<(innerWidth<600?35:70);i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,v:Math.random()*.25+.05,a:Math.random()*6});
(function draw(t){cx.clearRect(0,0,W,H);
 for(const p of ps){if(!reduce){p.y-=p.v;p.x+=Math.sin(t/3000+p.a)*.15;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}}
  cx.globalAlpha=.25+.5*Math.abs(Math.sin(t/1500+p.a));cx.fillStyle='#d9b87c';cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
 requestAnimationFrame(draw)})(0);
// reveal ao rolar
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.6});
const observe=()=>$$('.lines p,.reveal,#constel').forEach(el=>io.observe(el));
const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('#letter p').forEach((p,i)=>setTimeout(()=>{p.style.opacity=1;p.style.transform='none'},reduce?0:i*1800));lio.disconnect()}}),{threshold:.25});
// abrir
$('#open').onclick=()=>{$('#story').hidden=false;document.body.classList.remove('locked');observe();lio.observe($('#letter'));buildNav();
 setTimeout(()=>$('#c2').scrollIntoView({behavior:reduce?'auto':'smooth'}),50)};
// constelações (pintinhas)
const NS='http://www.w3.org/2000/svg',sv=$('#constel');
const groups=[[[60,70],[95,55],[120,90],[85,115]],[[230,40],[270,70],[300,50],[330,95],[290,120]],[[110,200],[150,230],[200,215],[245,245],[300,215],[340,235]]];
groups.forEach(g=>{const l=document.createElementNS(NS,'polyline');l.setAttribute('points',g.map(p=>p.join(',')).join(' '));l.setAttribute('class','l');
 let len=0;g.forEach((p,i)=>{if(i)len+=Math.hypot(p[0]-g[i-1][0],p[1]-g[i-1][1])});l.style.setProperty('--len',len+5);sv.append(l);
 g.forEach(p=>{const c=document.createElementNS(NS,'circle');c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]);c.setAttribute('r',3.5);c.style.animationDelay=Math.random()*3+'s';
  c.onclick=()=>{c.classList.remove('pop');void c.getBBox();c.classList.add('pop')};sv.append(c)})});
// cartões
const msgs=[['as pintinhas','sou fascinado por elas. eu reparo, eu olho, eu gosto. n tem muito o q explicar, é isso.'],
['o jeitinho','tem um jeitinho seu q é só seu. e eu gosto de cada pedacinho dele.'],
['as manias','as suas manias fazem parte de vc, e eu gosto de tudo q faz parte de vc.'],
['o sorriso','quando vc sorri, o meu dia melhora. simples assim.'],
['a personalidade','vc é vc, inteirinha. e é exatamente isso q eu gosto.'],
['os momentos simples','nss, os momentos mais simples do seu lado viram os meus favoritos.'],
['vc ser vc','eu n queria q vc fosse diferente em nada. eu gosto de vc exatamente como vc é.']];
msgs.forEach(([t,m])=>{const b=document.createElement('button');b.className='card';b.setAttribute('aria-label',t);
 b.innerHTML=`<div class="in2"><div class="f">${t}</div><div class="b">${m}</div></div>`;b.onclick=()=>b.classList.toggle('flip');$('#cards').append(b)});
// navegação + progresso
function buildNav(){const n=$('#nav');n.innerHTML='';$$('.chapter').forEach(s=>{const b=document.createElement('button');b.setAttribute('aria-label',s.dataset.title);b.innerHTML=`<span>${s.dataset.title}</span>`;b.onclick=()=>s.scrollIntoView({behavior:reduce?'auto':'smooth'});b._s=s;n.append(b)})}
buildNav();
const upd=()=>{const h=document.documentElement;$('#progress').style.width=(scrollY/(h.scrollHeight-innerHeight||1)*100)+'%';
 let cur=0;$$('.chapter').forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight/2)cur=i});$$('#nav button').forEach((b,i)=>b.classList.toggle('on',i===cur))};
addEventListener('scroll',upd,{passive:true});upd();
// convite
const A={dom:'domingo então ♡ já tô ansioso. depois a gente combina certinho, mas vai ser bom, eu sei.',seg:'segunda então ♡ vai ser uma ótima forma de começar a semana. depois a gente acerta os detalhes.',out:'sem problema nenhum, meu bem. a gente combina outro dia, do jeito q for melhor pra vc. o convite continua de pé ♡'};
const L={dom:'domingo',seg:'segunda',out:'outro dia, a gente combina'};
$$('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;$$('.day').forEach(d=>d.classList.toggle('on',d===b));
 $('#answer').textContent=A[k];const z=$('#zap');z.hidden=false;z.href='https://wa.me/?text='+encodeURIComponent('quero sim ♡ '+L[k])});
$('#top').onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});
// surpresinhas escondidas
const egg=$('#egg'),secrets=['achou uma estrelinha escondida ♡','sabia q vc ia mexer em tudo, sua curiosa','essa aqui é só pra dizer: oi, minha gata','n tem nada demais aqui. só eu gostando de vc.'];
let ei=0;['#c2','#c5','#c7'].forEach((id,i)=>{const s=$(id),b=document.createElement('button');b.className='sk';b.setAttribute('aria-label','estrelinha escondida');
 b.style.left=[12,82,8][i]+'%';b.style.top=[18,70,85][i]+'%';b.onclick=()=>{egg.textContent=secrets[ei++%secrets.length];egg.classList.add('show');setTimeout(()=>egg.classList.remove('show'),3200)};s.append(b)});
})();
