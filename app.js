const $=selector=>document.querySelector(selector);
const menu=$('.menu'), nav=$('nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label', open?'Close menu':'Open menu');
}
menu.addEventListener('click',()=>toggle(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)});
function tag(name,parent,txt){
  const node=document.createElement(name);parent.append(node);
  if(txt)node.textContent=txt;
  return node;
}
// Small wireframe studies accompany each chapter.
function study(index){
  const P=[], E=[];
  function ring(n,x,y,rx,ry,r=0){
    const start=P.length;
    for(let i=0;i<n;i++){
      const t=i*Math.PI*2/n+r;
      P.push([x+rx*Math.cos(t),y+ry*Math.sin(t)]);
      E.push([start+i,start+(i+1)%n]);
    }
  }
  function join(n){for(let i=0;i<n;i++)E.push([i,i+n])}
  if(index===0){ring(6,82,64,62,55,Math.PI/6);P.push([82,64]);for(let i=0;i<6;i++)E.push([i,6])}
  if(index===1){for(let i=0;i<4;i++){ring(8,82,29+23*i,66,20);if(i)for(let j=0;j<8;j++)E.push([8*i+j,8*i+j-8])}}
  if(index===2){for(let i=0;i<4;i++)ring(4,82,37+i*18,73,28)}
  if(index===3){ring(6,56,64,46,45,-Math.PI/2);ring(6,108,64,46,45,-Math.PI/2);join(6)}
  if(index===4){ring(8,82,64,63,54);ring(8,82,64,31,26,Math.PI/8);join(8);for(let i=0;i<8;i++)E.push([i,8+(i+7)%8])}
  if(index===5){for(let i=0;i<3;i++)ring(3,61+24*i,64,47,57);join(3);E.push([3,6],[4,7],[5,8])}
  return '<svg class="shape" viewBox="0 0 164 128" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" fill="none">'+E.map(([a,b])=>'<path d="M'+P[a]+'L'+P[b]+'"/>').join('')+'</g><g fill="currentColor">'+P.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.4"/>').join('')+'</g></svg>';
}
function rich(parent,text){
  const pattern=/\*\*([^*]+)\*\*/g;
  let last=0, match;
  while((match=pattern.exec(text))){
    if(match.index>last) parent.append(document.createTextNode(text.slice(last,match.index)));
    const strong=document.createElement('strong');
    strong.textContent=match[1];
    parent.append(strong);
    last=match.index+match[0].length;
  }
  if(last<text.length) parent.append(document.createTextNode(text.slice(last)));
}
const chapters=window.sections.map(({title,dek,rows},i)=>{
  const section=tag('section',$('#sections'));section.className='section';
  section.id=title.toLowerCase();section.tabIndex=-1;
  const left=tag('div',section);tag('h2',left,title);
  if(dek) tag('p',left,dek).className='dek';
  left.insertAdjacentHTML('beforeend',study(i));
  const right=tag('div',section);
  rows.forEach(({name,text,url,soon},j)=>{
    const item=tag('details',right);item.open=j===0||Boolean(url);
    const summary=tag('summary',item);
    tag('span',summary,name).className='label';
    if(soon) tag('span',summary,'Coming soon').className='soon';
    if(url&&/^(https:\/\/|mailto:)/.test(url)){
      const p=tag('p',item);
      const link=tag('a',p,url.replace(/^mailto:/,''));link.href=url;
    }else{
      for(const block of String(text||url||'').split(/\n\n+/)){
        const trimmed=block.trim();
        if(trimmed) rich(tag('p',item), trimmed);
      }
    }
  });
  return section;
});
function current(){
  const active=chapters.filter(el=>el.getBoundingClientRect().top<=innerHeight*.41).pop();
  for(const a of document.querySelectorAll('header a[href]')){
    if(active&&a.hash==='#'+active.id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',current,{passive:true});current();
const target=chapters.find(el=>'#'+el.id===location.hash);
if(target)target.scrollIntoView({behavior:'instant'});
