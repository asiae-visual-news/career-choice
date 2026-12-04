(()=>{
const target=document.getElementById('career-choice'), script=document.currentScript;
if(!target||!script||target.dataset.loaded)return;target.dataset.loaded='1';
const url=new URL('index.html?v=3',script.src), frame=document.createElement('iframe');
frame.title='청년들의 달라진 직장관';frame.src=url.href;frame.setAttribute('scrolling','no');
frame.style.cssText='display:block;width:100%;border:0;margin:0;padding:0;height:1000px;background:#a8e1e5';
target.style.cssText='display:block!important;position:relative!important;max-width:none!important;margin:0!important;padding:0!important;overflow:visible!important;box-sizing:border-box!important';
function align(){let p=target.parentElement;while(p&&p!==document.body){const s=getComputedStyle(p);if(['hidden','clip'].includes(s.overflowX)){p.style.setProperty('overflow-x','visible','important');if(['hidden','clip'].includes(s.overflowY))p.style.setProperty('overflow-y','visible','important')}p=p.parentElement}target.style.left='0px';target.style.width=document.documentElement.clientWidth+'px';target.style.left=-target.getBoundingClientRect().left+'px';init()}
function init(){frame.contentWindow?.postMessage({type:'career-v2-init',viewport:window.innerHeight},url.origin)}
window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==url.origin||e.data?.type!=='career-v2-height')return;const h=Number(e.data.height);if(Number.isFinite(h)&&h>0&&h<200000)frame.style.height=Math.ceil(h)+'px'});
frame.addEventListener('load',init);target.appendChild(frame);window.addEventListener('resize',align,{passive:true});align();[300,1000,2500,5000].forEach(t=>setTimeout(align,t));
})();
