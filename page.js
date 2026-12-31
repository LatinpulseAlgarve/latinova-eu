const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce&&window.Lenis){const l=new Lenis({anchors:true});(function r(t){l.raf(t);requestAnimationFrame(r)})(0)}
const target=new Date('2027-05-15T14:00:00+01:00');
function tick(){let s=Math.max(0,(target-Date.now())/1000|0);
document.getElementById('count').innerHTML=[[s/86400,'days'],[s/3600%24,'hours'],[s/60%60,'minutes'],[s%60,'seconds']].map(([v,n])=>`<div><b>${String(v|0).padStart(2,'0')}</b><span>${window.T(n)}</span></div>`).join('')}
tick();setInterval(tick,1000);
