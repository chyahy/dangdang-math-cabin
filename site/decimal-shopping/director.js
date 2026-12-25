'use strict';
const scenes=[
['开场',0],
['心情特别好',3.5],['请大家吃零食',2.5],['预算揭晓',6.4],
...goods.map((name,i)=>[name+' · '+prices[i]+'元',2.9]),
// Preserve the scene IDs used by animation and audio cues.
null,null,
['欢迎光临',2.35],['扫码入账',4.6],['照镜子',2.4],['发现黑点',2.25],['准备扑击',2.3],
['拍飞小数点',4.48],['搞定',1.5],['收银合计',1.8],['刷卡付款',2.3],['扣款惊魂',4.1],['多少元',1.45],['巧克力',1.83],['巧克力工厂',2.35],['一脸无辜',2.03],['紧急求助',1.88],['对比清单',2.3],['小数点归位',3.5],['揭示课题',2.25],['原价列式',2.3],['准备列竖式',1.85],['按住笔',1.95],['你行你上',2.25],
['幕布开启',3.15],['主持人登台',2.4],['节目规则',1.55],['凑整目标',2.4],['选手登场',5],['有请 2.2',2.25],['4.4 来试试',1.95],['第一次结果',2.65],['5.6 来试试',1.97],['第二次结果',2.96],['点选搭档',1.95],['击掌',2.2],['配对成功',2.15],['剩下的两位',1.85],['第二对',2.2],['回到原式',2],['加法交换律',2.6],['加法结合律',2.05],['合并两组',1.91],['总金额',1.32],['凑整口诀',1.6],['小数点',1.6],
['拍下小票',1.4],['正确金额',1.1],['实际扣款',1.05],['退钱',.85],['核算退款',1.45],['办理退款',1.28],['数学真重要',1.32],['谢谢你们',1.1],['又见小黑点',1.95],['重新输入',1.64],['退款凭证',2.35],['看清金额',3.95],['又放错了',1.55],['追逐定格',1.94],['课后挑战',1.04],['核对余额',.95]
];
const starts=[1,32,54],ends=[31,53,69],chapterOf=i=>i<32?0:i<54?1:2;
const playlist=scenes.flatMap((scene,id)=>scene?[id]:[]);
const chapters=starts.map((start,i)=>playlist.filter(id=>id>=start&&id<=ends[i]));
const cues={
1:'1.8 merge',2:'0.15 card 0.6 coins',3:'0.16 light 1.93 win 2.1 coins 3.13 off 3.6 crow',
10:'0.3 meow',11:'0.51 scan 1.48 scan 2.45 scan 3.42 scan',12:'0.42 coins',13:'0 off 0.14 suspense',14:'0.65 meow',
15:'0.45 paw 0.5 bounce 1.63 paw 1.68 bounce 2.52 paw 2.57 bounce 3.12 paw 3.17 bounce',
16:'0.27 meow',17:'0.28 keys 1.11 scan',18:'0.26 card 1.06 paid',19:'0 off 0.04 fail 1.04 glass 1.78 fall',20:'0.1 glass',21:'0.1 card',22:'0.1 fall',23:'0.56 meow',24:'0.2 merge',25:'0.2 card',26:'0.2 bounce 0.65 bounce 1.24 bounce 1.92 paw',27:'0.09 merge 0.86 win',28:'0.3 card',29:'0.19 card',30:'0.23 paw 0.61 meow',31:'1.3 light',
32:'0 off 0.25 paw 0.61 stage 0.67 light 1.46 clap',33:'0.2 merge',35:'0.4 paid',36:'0.2 bounce 1.25 light 2.54 fall 3.13 card 3.86 coins',37:'0.14 light',38:'0.13 merge',39:'0.15 fail 0.89 spring',40:'0.13 merge',41:'0.15 fail 1.41 spring',42:'0.15 light',43:'0.05 merge 1.52 paw 1.72 paid',44:'0 pop 0.1 win 0.33 clap',45:'0.3 meow',46:'0.08 merge 1.43 win 1.61 pop',47:'0 off 0.19 card',48:'0.12 merge 1.54 paid',49:'0.43 merge',50:'0.13 merge 0.82 merge',51:'0.21 win',52:'0.15 light',53:'0.05 paid',
54:'0.1 card 0.53 paw',55:'0.2 paid',56:'0.07 fail',57:'0.12 paw',58:'0.02 keys 1.12 scan',59:'0.14 meow',60:'0.17 coins',61:'0.08 keys',62:'0.02 suspense',63:'0.11 paw 0.25 keys 1.31 paid',64:'0.02 card',65:'0 paid 1.9 off',66:'0 glass 0.36 fall',67:'0.06 meow',68:'0.16 merge',69:'0 off 0.16 win'};
for(let j=4;j<=7;j++)cues[j]='0 wheels 0.64 merge 2.32 bounce';
const events=scenes.map((_,j)=>Array.from((cues[j]||'').matchAll(/([.\d]+) (\w+)/g),m=>[+m[1],m[2]]));
let ac,bus={},buf={},voices=new Set(),theme='',music,muted=false,engaged=false;
const panel=$('panel'),mixer=$('mixer');
function volume(){if(ac)for(let k of ['bg','fx'])bus[k].gain.setTargetAtTime(muted?0:$(k).value/100,ac.currentTime,.018)}
function wake(){engaged=true;if(ac&&!stopped&&!document.hidden&&!mixer.open)ac.resume().catch(()=>{})}
function play(key,loop=false){
 if(!buf[key]||!ac)return;
 let v=ac.createBufferSource();v.buffer=buf[key];v.loop=loop;v.connect(bus[loop?'bg':'fx']);v.start();
 if(!loop){voices.add(v);v.onended=()=>voices.delete(v)}return v
}
function setTheme(key){if(key===theme&&key!=='chase')return;music?.stop();theme=key;music=key?play(key,true):null}
function soundAt(a,b,skip=false){
 for(let [s,k] of events[n])if(a<s&&s<=b){if(k==='off'||['shop','stage','chase'].includes(k))setTheme(k==='off'?null:k);else if(!skip)play(k)}
}
function score(){
 if(n===0||n===13||n===14||n===15||n===16||n===17||n>=19&&n<=23||n>=47&&n<54||n>=62&&n<=66||n===69)return null;
 if(n===68)return null;
 return n>=67?'chase':chapterOf(n)===1?'stage':'shop'
}
let tl,clock={time:0},last=0,gate=-500,hideTimer,ready=false;
function updateUI(){
 document.body.classList.toggle('poster',n===0);
 document.querySelector('.room-back').hidden=window.self!==window.top;
 let ch=chapterOf(n);
 $('count').textContent=(chapters[ch].indexOf(n)+1)+' / '+chapters[ch].length;
 $('chapter').selectedIndex=ch;$('jump').value=n;
 $('prev').disabled=n===0;$('next').disabled=!stopped&&(running||n===42||ends.includes(n));
 $('pause').textContent=stopped?'继续':'暂停';$('mute').textContent=muted?'开声音':'静音';
 $('full').textContent=document.fullscreenElement?'退出全屏':'全屏';
 $('next').textContent=n===68?'核对余额':'下一步';
}
function jumpTo(j,settled=false){
 if(!ready||!scenes[j])return;
 n=j;stopped=false;wake();tl?.kill();last=0;wrong=0;hover=-1;
 const d=scenes[n][1];t=clock.time=settled?d:0;running=!settled&&d>0;
 if(running)tl=gsap.timeline({paused:true}).to(clock,{time:d,ease:'none',duration:d});
 for(let v of voices)v.stop();voices.clear();setTheme(score());soundAt(-1,t,settled);
 updateUI();render()
}
function pause(){stopped=!stopped;last=0;stopped?ac?.suspend():wake();updateUI()}
function next(){
 if(stopped)return pause();
 if(running||ends.includes(n)||n===42)return;
 jumpTo(playlist[playlist.indexOf(n)+1])
}
function back(){if(n>0)jumpTo(playlist[playlist.indexOf(n)-1],true)}
function choose(i){
 if(n!==42||running||stopped||wrong>0||i<1||i>3)return;
 if(i===3)jumpTo(43);else{picked=i;wrong=1.28;play('fail');render()}
}
function frame(ms){
 let dt=last?Math.min(.085,(ms-last)/1000):0;last=ms;
 if(!stopped&&!document.hidden&&!mixer.open){
 u+=dt;wrong=Math.max(0,wrong-dt);
 if(running){let d=scenes[n][1],old=t;tl.time(Math.min(d,t+dt));t=clock.time;soundAt(old,t);
 if(t>=d-.00001){t=d;running=false;updateUI()}}
 render()
 }
 requestAnimationFrame(frame)
}
function act(fn){let ms=performance.now();if(!ready||ms-gate<245||mixer.open)return;gate=ms;fn()}
function toolbar(){panel.classList.add('on');clearTimeout(hideTimer);hideTimer=setTimeout(closeBar,3200)}
function closeBar(){panel.classList.remove('on');clearTimeout(hideTimer)}
const actions={prev:back,next,pause,repeat:()=>jumpTo(n),reset:()=>jumpTo(starts[chapterOf(n)]),egg:()=>jumpTo(54),
 mute:()=>{muted=!muted;volume();updateUI()},vol:()=>{ac?.suspend();mixer.showModal()},full:()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}};
for(let [id,fn] of Object.entries(actions))$(id).onclick=ev=>{ev.target.blur();act(fn);if(['mute','pause','full'].includes(id))toolbar();else closeBar()};
for(let i=0;i<3;i++){
 let group=document.createElement('optgroup');group.label=$('chapter').options[i].text;
 if(i===0)group.append(new Option(scenes[0][0],0));
 for(const j of chapters[i])group.append(new Option(scenes[j][0],j));$('jump').append(group)
}
for(let id of ['chapter','jump'])$(id).onchange=ev=>{ev.target.blur();jumpTo(id==='chapter'?starts[ev.target.selectedIndex]:+ev.target.value);closeBar()};
$('ok').onclick=()=>mixer.close();mixer.onclose=()=>{last=0;if(!stopped)wake();closeBar()};
$('bg').oninput=$('fx').oninput=volume;
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)ac?.suspend();else if(engaged)wake()});
document.addEventListener('fullscreenchange',updateUI);
document.addEventListener('keydown',ev=>{
 if(!ready||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey||mixer.open||['SELECT','INPUT'].includes(ev.target.tagName))return;
 let digit=+(ev.code.match(/^(?:Digit|Numpad)([123])$/)?.[1]||0);
 let fn=digit?()=>jumpTo(starts[digit-1]):({KeyE:actions.egg,KeyR:actions.reset,KeyP:pause,KeyM:actions.mute,KeyF:actions.full,ArrowLeft:back,ArrowRight:next,Space:next,KeyA:()=>choose(1),KeyB:()=>choose(2),KeyC:()=>choose(3)})[ev.code];
 if(fn){ev.preventDefault();closeBar();if(['KeyM','KeyF','KeyP'].includes(ev.code))fn();else act(fn)}
});
function point(ev){let b=canvas.getBoundingClientRect();return [(ev.clientX-b.x)*1280/b.width,(ev.clientY-b.y)*720/b.height]}
canvas.onpointermove=ev=>{
 let [x,y]=point(ev);hover=n===42?hitChoice(x,y):-1;
 if(ev.pointerType==='mouse'){if(y>663||(x<210&&y<85))toolbar();else closeBar()}
};
panel.onpointermove=toolbar;
canvas.onclick=ev=>{
 if(!ready)return;let [x,y]=point(ev);if(y>663){toolbar();return}
 closeBar();act(()=>{
 if(stopped)return pause();
 if(running)return;
 if(n===42)return choose(hitChoice(x,y));
 if(n===31){if(x>800&&y>564)jumpTo(32);else toolbar();return}
 if(n===53){toolbar();return}
 if(n===68&&!(y>532&&x>390&&x<890))return;
 next()
 })
};
(async()=>{
 try{
 const entries=Object.entries(files);let count=0;
 ac=window.AudioContext?new AudioContext():null;
 if(ac){for(let id of ['bg','fx']){bus[id]=ac.createGain();bus[id].connect(ac.destination)}volume()}
 await Promise.all(entries.map(async([k,file])=>{
 let src=window.bundle?.[k]||file;
 if(file.endsWith('.mp3')){
 if(ac){const bytes=Uint8Array.from(atob(sounds[k]),a=>a.charCodeAt(0));buf[k.slice(2)]=await ac.decodeAudioData(bytes.buffer)}
 }else{let im=A[k]=new Image();im.src=src;await im.decode()}
 $('load').value=++count/entries.length;
 }));
 ready=true;updateUI();render();$('loading').hidden=true;requestAnimationFrame(frame)
 }catch(err){console.error(err);$('status').textContent='资源加载失败，请刷新页面重试。'}
})();
