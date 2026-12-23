'use strict';
const cues=[
 ['开场',0],['第一份作业',2.45],['第二份作业',3.05],['最后一道题',7.97],['我不干了',4.6],
 ['快乐养猪场',4.4],['美梦成真',5.48],['大生意来了',6.5],['第一次提问',3.58],['还有个问题',5.15],['排好队',4.05],
 ...Array.from({length:6},(_,i)=>['称重 · 第'+(i+1)+'头',2.58]),
 ['电子秤罢工',4.18],['逃不掉的数学',8.55],['紧急求助',2.76],['第7头',3.4],['第10头',2.15],['第100头',5.84],['结尾彩蛋',19]
];
let timeline,tick=0,lastTime=0,clock={s:0},lastAction=-1e3,hideTimer,started=false;
const stage=$('stage'),bar=$('bar'),mixer=$('mixer');
cues.forEach(([name],i)=>{if(i<23)$('choose').add(new Option((i?i+'　':'')+name,i))});
function ui(){
 document.body.classList.toggle('opening',n===0);
 document.querySelector('.room-back').hidden=window.self!==window.top;
 $('progress').textContent=n===23?'彩蛋':n+' / 22';
 $('choose').value=n===23?'':n;
 $('pause').textContent=stop?'继续':'暂停';
 $('prev').disabled=!n;$('forward').disabled=n>=22||playing&&!stop;
 $('mute').textContent=audio.muted?'开声音':'静音';
 $('auto').setAttribute('aria-pressed',continuous);
 $('auto').textContent=continuous?'停止连称':'连续称重';
 $('full').textContent=document.fullscreenElement?'退出全屏':'全屏';
}
function start(){if(!ready)return;started=true;audio.unlock()}
function jump(i,atEnd=false){
 if(!ready||i<0||i>23)return;
 start();timeline?.kill();n=i;stop=false;lastTime=0;
 let duration=cues[n][1];t=clock.s=atEnd?duration:0;playing=!!duration&&!atEnd;
 if(i<10||i>16)continuous=false;
 if(playing)timeline=gsap.timeline({paused:true}).to(clock,{s:duration,duration,ease:'none'});
 audio.switchTo(i,t,atEnd);ui();draw()
}
function advance(){
 if(stop)return pause();
 if(!playing&&n<22)jump(n+1)
}
function back(){
 continuous=false;
 if(n>0)jump(n===23?22:n-1,true)
}
function pause(){
 if(!ready)return;
 stop=!stop;lastTime=0;audio.suspend(stop);ui()
}
function loop(ms){
 let dt=lastTime?min(.08,(ms-lastTime)/1000):0;
 lastTime=ms;
 if(ready&&!stop&&!document.hidden&&!mixer.open){
 u+=dt;
 if(playing){
 let d=cues[n][1];
 timeline.time(min(d,t+dt));t=clock.s;
 audio.at(t);
 if(t>=d-.00001){
 t=d;playing=false;
 if(continuous&&n>=11&&n<16){jump(n+1)}
 else{if(n===16)continuous=false;ui()}
 }
 }
 draw()
 }
 tick=requestAnimationFrame(loop)
}
function toolbar(){
 if(!ready)return;
 bar.classList.add('on');clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>{if(!bar.matches(':focus-within'))bar.classList.remove('on')},2600)
}
function off(){bar.classList.remove('on');clearTimeout(hideTimer)}
function toggleMute(){audio.muted=!audio.muted;audio.update();ui()}
function switchFull(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}
function auto(){
 if(continuous){continuous=false;ui();return}
 continuous=true;
 if(n<11||n>16||n===16&&!playing)jump(11);
 else if(stop)pause();else if(!playing)advance();
 ui()
}
const actions={prev:back,forward:advance,pause,again:()=>jump(n),reset:()=>jump(0),mute:toggleMute,full:switchFull,egg:()=>jump(23),auto,
 mix:()=>{audio.suspend(true);mixer.showModal()}};
function act(fn){
 if(!ready||mixer.open)return;
 let ms=performance.now();if(ms-lastAction<245)return;
 lastAction=ms;fn()
}
for(let [key,fn] of Object.entries(actions))$(key).onclick=ev=>{ev.currentTarget.blur();act(fn);if(key==='egg'||key==='forward'||key==='auto'||key==='choose')off();else toolbar()};
$('choose').onchange=ev=>{continuous=false;jump(+ev.target.value);ev.target.blur();off()};
$('choose').onblur=toolbar;
$('done').onclick=()=>mixer.close();
mixer.onclose=()=>{lastTime=0;audio.suspend(stop);off()};
document.addEventListener('fullscreenchange',ui);
document.addEventListener('visibilitychange',()=>{lastTime=0;audio.suspend(document.hidden||stop||mixer.open)});
document.addEventListener('keydown',ev=>{
 if(!ready||ev.ctrlKey||ev.metaKey||ev.altKey||ev.repeat||mixer.open||ev.target.tagName==='SELECT'||ev.target.tagName==='INPUT')return;
 const fn={ArrowRight:advance,ArrowLeft:back,Space:advance,KeyF:switchFull,KeyM:toggleMute,KeyP:pause,KeyR:actions.reset,KeyE:actions.egg,KeyC:auto}[ev.code];
 if(fn){ev.preventDefault();if(['Space','ArrowRight','ArrowLeft','KeyE','KeyR'].includes(ev.code))act(fn);else fn();off()}
});
function nearBottom(ev){let b=stage.getBoundingClientRect();return ev.clientY>b.bottom-b.height*.068}
document.addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse'){if(nearBottom(ev)||bar.contains(ev.target))toolbar();else if(ev.clientY<stage.getBoundingClientRect().top+70&&ev.clientX<stage.getBoundingClientRect().left+200)toolbar();else if(!bar.matches(':focus-within')&&ev.target===canvas)off()}});
document.querySelector('.room-back').onpointerenter=toolbar;
canvas.onclick=ev=>{if(nearBottom(ev)){toolbar();return}off();act(advance)};
$('bar').onpointerdown=toolbar;
document.addEventListener('pointerdown',()=>{if(ready)start()},{capture:true});
(async()=>{try{
 let loaded=0;
 await Promise.all(Object.entries(pictures).map(async([name,file])=>{
 let a=A[name]=new Image();a.src=window.embedded?.[name]||'assets/'+file;await a.decode();
 $('veil').textContent='正在准备小剧场　'+Math.round(100*(++loaded)/Object.keys(pictures).length)+'%'
 }));
 await audio.init();ready=true;draw();ui();$('veil').hidden=true;requestAnimationFrame(loop)
}catch(err){console.error(err);$('veil').textContent='素材加载失败，请完整解压后打开 index.html。'}})();
