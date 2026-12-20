(()=>{
const stage=$('#hero'),cv=$('#field'),ctx=cv.getContext('2d'),button=$('#motion');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let paused=reduce.matches,visible=true,running=0,prev=0,t=0,width,height,nodes=[],edges=[];
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const pointer={x:-500,y:-500,near:0};
let triggered=-20;
stage.addEventListener('pointermove',e=>{
  const b=cv.getBoundingClientRect();pointer.x=e.clientX-b.left;pointer.y=e.clientY-b.top;
});
function leave(){pointer.x=pointer.y=-500}
stage.addEventListener('pointerleave',leave);
stage.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')leave()});
stage.addEventListener('pointerdown',e=>{
  if(paused||e.target.closest('a,button')||t-triggered<.8)return;
  triggered=t;
});
function layout(){
  width=cv.clientWidth;height=cv.clientHeight;
  const dpr=Math.min(devicePixelRatio,2);
  cv.width=width*dpr;cv.height=height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  nodes=[];edges=[];
  let seed=9683;const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const gap=Math.max(69,Math.min(144,width/12.8)), rows=Math.ceil(height/gap)+3,cols=Math.ceil(width/gap)+3;
  for(let i=0;i<cols;i++){
    for(let j=0;j<rows;j++){
      const x=(i-1+rand()*.81)*gap,y=(j-1+rand()*.85)*gap;
      const k=nodes.length;
      nodes.push({x,y,X:x,Y:y,phase:rand()*6.28,size:1+rand()**2*2.25});
      const edge=b=>edges.push({a:nodes[k],b:nodes[b],rate:.11+rand()*.14,start:rand()*6,lit:rand()<.48});
      if(j)edge(k-1);
      if(i)edge(k-rows);
      if(i&&j){
        const other=nodes[k-rows-1],left=nodes[k-rows],above=nodes[k-1];
        if(Math.hypot(other.x-x,other.y-y)<Math.hypot(left.x-above.x,left.y-above.y))edge(k-rows-1);
        else edges.push({a:left,b:above,lit:false});
      }
    }
  }
  frame(0);
}
function dot(x,y,r,a){
  ctx.globalAlpha=a;
  ctx.beginPath();ctx.arc(x,y,r,0,6.284);ctx.fill();
}
function drawNetwork(){
  ctx.clearRect(0,0,width,height);ctx.fillStyle='#111111';ctx.strokeStyle='#595959';
  ctx.lineWidth=.83;
  const compact=width<760;
  for(const n of nodes){
    const dx=pointer.x-n.x,dy=pointer.y-n.y,dist=Math.hypot(dx,dy);
    const proximity=smooth(1-dist/205);
    n.X=n.x+Math.sin(t*.33+n.phase)*16+proximity*dx*.28;
    n.Y=n.y+Math.cos(t*.4+n.phase*2)*19+proximity*dy*.28;
    const u=n.X/width,v=n.Y/height;
    const outer=Math.abs(u-.5)*2;
    let fade=smooth((outer-(compact?.61:.38)+.12*Math.sin(v*10+u*7))/.55);
    fade=Math.max(fade,smooth((Math.abs(v-.49)-.32)*5.8)*.55);
    n.light=fade*(.66+Math.sin(3*u+v*11+t*.22)*.24)+proximity*.32*fade;
  }
  for(const e of edges){
    const a=e.a,b=e.b,light=Math.min(a.light,b.light)*.75+Math.max(a.light,b.light)*.25;
    if(light<.025)continue;
    ctx.globalAlpha=light*.31;ctx.beginPath();ctx.moveTo(a.X,a.Y);ctx.lineTo(b.X,b.Y);ctx.stroke();
    if(e.lit){
      const q=(t*e.rate+e.start)%3;
      if(q<1)dot(a.X+(b.X-a.X)*q,a.Y+(b.Y-a.Y)*q,2,light*.8*Math.sin(q*3.142));
    }
  }
  for(const n of nodes)if(n.light>.02)dot(n.X,n.Y,n.size,Math.min(1,n.light*.93));
  ctx.globalAlpha=1;
}
const arm=$('#arm'),palm=$('#palm'),index=$('#index'),mid=$('#mid'),tip=$('#tip'),curl=$('#curl'),end=$('#end');
const art=$('#art'),layer=$('#transmission');
function element(name,attributes){
  const node=document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [key,value] of Object.entries(attributes))node.setAttribute(key,value);
  layer.appendChild(node);return node;
}
const tracks=['M329 210L265 166 256 140 200 95 130 81','M329 210Q321 234 297 257L214 246 181 166 89 128 63 103 25 128','M256 140L181 166 25 266 25 372','M297 257Q263 285 127 303L25 266','M89 128L134 92 124 59 93 47 64 68 63 103'];
const offsets=[0,0,.35,.18,.84];
const paths=tracks.map((d,i)=>{
  const line=element('path',{d,transform:'translate(-10.445 -78.05) scale(1.205)',stroke:'#bcbcbc','stroke-width':3.6});
  let len=line.getTotalLength();line.setAttribute('stroke-dasharray','44 '+(len+44));
  return {line,len,delay:offsets[i]};
});
const rings=[0,.18].map(()=>element('circle',{cx:386,cy:175,r:10,'stroke-width':1.5,stroke:'#222222'}));
let touch=-20,was=false;
function rotate(el,deg,x,y){el.setAttribute('transform','rotate('+deg+' '+x+' '+y+')')}
function articulate(dt){
  const b=art.getBoundingClientRect(),s=cv.getBoundingClientRect();
  const near=1-smooth((Math.hypot(pointer.x-(b.left-s.left+b.width*.51),pointer.y-(b.top-s.top+b.height*.45))-10)/200);
  pointer.near+=(near-pointer.near)*(1-Math.exp(-6*dt));
  const cycle=(t+1.6)%6.4;
  const extend=smooth(cycle/2.25)*(1-smooth((cycle-2.8)/2.3));
  const age=t-triggered;
  const press=smooth(age/.38)*(1-smooth((age-.7)/.92));
  const reach=Math.max(extend,press,pointer.near),bend=1-reach;
  const hit=reach>.987;
  if((hit&&!was)||(hit&&touch<triggered&&age>.28))touch=t;
  was=hit;
  arm.setAttribute('transform','translate('+(-6.1*reach+7*bend)+' '+(-2.4*reach+3*bend)+')');
  rotate(palm,-3.25*bend,652,347);rotate(index,-4*bend,574,248);
  rotate(mid,-5*bend,511,216);rotate(tip,-6*bend,454,198);
  rotate(curl,-7*bend,478,260);rotate(end,-10*bend,440,299);
  rings.forEach((ring,i)=>{
    const f=clamp((t-touch-i*.18)/1.22);
    ring.setAttribute('r',11+(1-(1-f)**2)*55);
    ring.setAttribute('opacity',f===0?0:(1-f)**2*.55);
  });
  for(const {line,len,delay} of paths){
    const q=(t-touch-delay)*320;
    line.setAttribute('opacity',q<0||q>len+44?0:.9);
    line.setAttribute('stroke-dashoffset',44-q);
  }
}
function frame(dt){articulate(dt);drawNetwork()}
function animate(now){
  const dt=prev?Math.min(.05,(now-prev)/1000):0;
  prev=now;t+=dt;frame(dt);running=requestAnimationFrame(animate);
}
function run(){
  cancelAnimationFrame(running);prev=0;
  button.setAttribute('aria-label',paused?'Play animation':'Pause animation');
  button.classList.toggle('paused',paused);
  if(!paused&&visible&&!document.hidden)running=requestAnimationFrame(animate);
}
button.addEventListener('click',()=>{paused=!paused;run()});
reduce.addEventListener('change',()=>{paused=reduce.matches;run()});
document.addEventListener('visibilitychange',run);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(stage);
new ResizeObserver(layout).observe(cv);
layout();run();
})();
