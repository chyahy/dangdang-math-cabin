'use strict';
// Original procedural score. All samples are synthesized once, before the stage opens.
const audio=(()=>{
 let ctx,main,bgm,theme='',offset=0,previous=-1,events=[],active=new Set(),groups={},buf={},muted=false;
 const names={music:'背景音乐',turn:'翻页',mark:'红笔',crack:'镜片碎裂',thud:'拍桌与落地',zip:'转场',bird:'鸟鸣',pig:'小猪',coins:'金币',horn:'卡车喇叭',brake:'刹车',ding:'电子秤',error:'故障',bang:'卡通爆炸',crow:'乌鸦',phone:'手机铃声',pop:'对白',steps:'脚步',fall:'滑音'};
 const music=['office','fields','glory','trouble','epic','ending'];
 const starts=['','office','office','office','','fields','glory','fields','fields','fields','fields','fields','fields','fields','fields','fields','fields','fields','','fields','fields','fields','fields','ending'];
 const cue={
 1:[[0,'turn'],[1.1,'mark'],[1.47,'mark']],
 2:[[0,'turn'],[.77,'pop'],[1.48,'mark'],[2.15,'mark']],
 3:[[.73,'turn'],[1.22,''],[1.57,'thud'],[2.31,'crack'],[3.03,'error'],[4.18,'zip'],[4.7,'thud'],[4.76,'bang'],[5.2,'turn'],[6.65,'thud']],
 4:[[0,'zip'],[.54,'thud'],[1.06,'coins'],[1.85,'steps'],[2.52,'steps'],[3.08,'fields'],[3.11,'bird'],[3.5,'steps'],[4.1,'pop']],
 5:[[0,'bird'],[.6,'pig'],[1.51,'zip'],[2.03,'thud'],[2.79,'pop']],
 6:[[0,'zip'],[.24,'coins'],[1.15,'coins'],[1.85,'pig'],[2.45,'coins'],[3.6,''],[4.14,'pop']],
 7:[[0,'horn'],[1.8,'brake'],[2.95,'thud'],[3.39,'pop'],[4.92,'coins'],[5.4,'coins']],
 8:[[0,'pop'],[1.79,''],[1.87,'ding']],
 9:[[0,'pop'],[1.58,'pop'],[1.92,''],[1.94,'fall'],[3.14,'trouble']],
 10:[[0,'ding'],[1.46,'pop'],[2.57,'zip'],[2.85,'pig'],[3.35,'pig']],
 17:[[0,'steps'],[.62,'pig'],[1.15,'thud'],[1.22,''],[1.27,'error'],[1.95,'error'],[2.76,'bang'],[3.18,'pop']],
 18:[[1.1,'crow'],[2.09,'crow'],[3.15,'fall'],[4.23,'epic'],[4.24,'thud'],[5.38,'thud'],[6.58,'bang'],[7.33,'zip']],
 19:[[.23,'zip'],[1.11,'pop']],20:[[0,'turn'],[.64,'ding'],[1.75,'pig']],21:[[0,'pop']],22:[[0,'zip'],[1.77,'thud'],[2.5,'pig'],[3.21,'ding'],[4,'pop']],
 23:[[0,'horn'],[1.15,'pig'],[2.37,'bird'],[3.27,'phone'],[4,''],[6.01,'turn'],[6.81,'turn'],[8.12,'zip'],[8.65,'ending'],[8.73,'thud'],[9.53,'pop'],[12.86,'zip'],[13.12,'steps'],[14,'steps'],[14.85,'steps'],[15.38,'coins'],[16.91,'ding']]
 };
 function synth(){
 const sr=24000;
 let pcm,seed=827,noise=()=>2*((seed=seed*16807%2147483647)/2147483647)-1;
 function make(id,seconds,fn){
 let b=ctx.createBuffer(1,Math.ceil(seconds*sr),sr);pcm=b.getChannelData(0);fn();
 for(let i=0;i<pcm.length;i++)pcm[i]=Math.tanh(pcm[i]);buf[id]=b
 }
 function sound(at,d,a,b,v,type='bell',decay=3){
 let angle=0,lo=0;
 for(let i=0,k=Math.round(at*sr);i<d*sr&&k<pcm.length;i++,k++){
 let t=i/sr,p=t/d,f=a+(b-a)*p;
 angle+=T*f*(type==='pig'?1+.055*sin(105*t):1)/sr;
 let z=sin(angle);
 if(type==='noise'){lo+=min(.93,f/sr*5)*(noise()-lo);z=lo*2.5}
 if(type==='reed')z+=.38*sin(2*angle)+.22*sin(3*angle)+.13*sin(5*angle);
 if(type==='bell')z+=.25*sin(angle*2.005)+.17*sin(angle*3.03);
 if(type==='pig')z=(z+.5*sin(angle*2)+.27*sin(angle*4))*(.62+.3*sin(t*72))+.05*noise();
 pcm[k]+=v*z*Math.exp(-decay*p)*min(1,t/.006,(d-t)/.032)
 }}
 const ping=(at,f,d=.55,v=.49)=>sound(at,d,f,f,v);
 make('turn',.42,()=>{sound(0,.29,400,2700,.28,'noise');sound(.16,.25,3600,400,.23,'noise')});
 make('mark',.39,()=>{sound(0,.31,7100,1800,.32,'noise',2);sound(.025,.29,930,510,.15,'reed')});
 make('crack',.91,()=>{sound(0,.12,8400,2300,.55,'noise');for(let i=0;i<22;i++)ping(rand(i)*.32,1250+rand(i+38)*4210,.39,.125)});
 make('thud',.51,()=>{sound(0,.47,142,38,.95,'reed',7);sound(0,.25,6900,220,.57,'noise',8)});
 make('zip',.54,()=>{sound(0,.47,280,1870,.33,'noise',1);sound(0,.44,240,1120,.15,'bell',2)});
 make('bird',1.12,()=>{for(let j=0;j<3;j++){sound(j*.28,.145,1820+j*220,3390,.215,'sine',1);sound(.13+j*.28,.126,3390,2220,.13)}});
 make('pig',.61,()=>{for(let j of [0,.25]){sound(j,.099,355,740,.37,'pig',.27);sound(j+.091,.19,718,234,.43,'pig',2)}});
 make('coins',1.13,()=>[1340,1800,2160,2740,2220,3190].forEach((v,i)=>ping(.098*i,v,.45,.23)));
 make('horn',.96,()=>{for(let j of [0,.32])for(let f of [292,367])sound(j,j?.46:.2,f,f-9,.34,'reed',.54)});
 make('brake',.82,()=>{sound(0,.74,2800,510,.32,'noise',1);sound(.04,.61,1390,250,.21,'pig',1)});
 make('ding',.64,()=>{ping(0,1198,.32,.32);ping(.089,1790,.51,.33)});
 make('error',.75,()=>{for(let i=0;i<7;i++){sound(i*.098,.09,240+rand(i)*730,77,.38,'reed',.5);sound(i*.09,.08,3300,900,.24,'noise')}});
 make('bang',.84,()=>{sound(0,.8,1700,80,.82,'noise',5);sound(.017,.43,250,41,.72,'reed',4)});
 make('crow',.54,()=>{sound(0,.4,473,239,.32,'pig',1);sound(0,.38,534,333,.29,'reed',2)});
 make('phone',1.42,()=>[880,1318,1108,1318,880,1318,1108,1318].forEach((v,i)=>ping(i*.133,v,.21,.39)));
 make('pop',.21,()=>sound(0,.18,332,980,.43,'sine',4));
 make('steps',.68,()=>{for(let j of [0,.18,.35,.52])sound(j,.135,225,70,.41,'reed',5)});
 make('fall',1.06,()=>sound(0,1,588,75,.39,'reed',1.3));
 const melodies=[
 [0,4,7,12,9,7,4,2,5,9,12,16,14,9,5,2,4,7,11,14,12,7,4,0,2,5,7,9,7,5,2,-1],
 [7,9,12,16,14,12,9,7,4,7,9,12,9,7,5,4,2,4,7,11,12,11,7,5,4,5,7,9,7,4,2,4],
 [12,16,19,21,19,16,12,9,11,14,17,19,17,14,11,7],
 [0,3,0,-1,0,6,5,3,-2,1,4,1,0,-4,-5,-1],
 [0,0,7,7,8,8,7,3,5,5,3,3,2,2,-1,-1],
 [7,4,7,12,11,9,7,4,5,9,12,17,16,14,12,9]];
 music.forEach((key,l)=>{
 let score=melodies[l],d=[.235,.265,.205,.307,.298,.213][l],f=i=>261.626*2**(i/12);
 make(key,d*score.length,()=>score.forEach((pitch,i)=>{
 let at=d*i,root=[0,5,7,0][floor(i/8)]-24;
 if(!(i%4)){sound(at,d*2,f(root),f(root),.46,'reed',2.9);sound(at,d*2,f(root+7),f(root+7),.18)}
 if(i%4===2){ping(at,f(root+12),.28,.28);ping(at,f(root+19),.29,.2)}
 if(l===4&&i%2)return;
 if(i%8!==7||l===3)sound(at,l===4?.57:.29,f(pitch),f(pitch),.32,l===4||l===3?'reed':'bell',l===4?.69:3.4);
 if(i%2===1)sound(at,.09,6200,2400,.056,'noise',5)
 }))
 })
 }
 function play(id,loop=false){
 if(!ctx)return;let a=ctx.createBufferSource();a.buffer=buf[id];a.loop=loop;a.connect(groups[loop?'music':id]);a.start();
 if(!loop){active.add(a);a.onended=()=>active.delete(a)}return a
 }
 function set(id){if(id===theme)return;bgm?.stop();theme=id;bgm=id?play(id,true):null}
 function at(position,skip=false){
 for(let [s,k] of events)if(s>previous&&s<=position){
 if(!k||music.includes(k))set(k);else if(!skip)play(k)}
 previous=position
 }
 function suspend(on){if(!ctx)return;if(on)ctx.suspend().catch(()=>{});else if(started&&!document.hidden&&!mixer.open)ctx.resume().catch(()=>{})}
 return {get muted(){return muted},set muted(v){muted=v},
 init(){
 if(!window.AudioContext)return;
 ctx=new AudioContext();main=ctx.createGain();main.connect(ctx.destination);main.gain.value=.68;
 for(let [id,label] of Object.entries(names)){
 let node=groups[id]=ctx.createGain();node.connect(main);let input=document.createElement('input');
 input.type='range';input.max=100;input.value=id==='music'?19:51;
 input.oninput=()=>node.gain.value=input.value/100;input.oninput();
 let el=document.createElement('label');el.append(label,input);$('sliders').append(el)
 }
 synth()
 },
 switchTo(i,s,skip){for(let a of active)a.stop();active.clear();previous=-1;
 events=cue[i]|| (i>=11&&i<=16?[[0,'steps'],[.56,'pig'],[1.16,'thud'],[1.68,'ding'],[2.26,'pop']]:[]);
 set(starts[i]);at(s,skip);suspend(false)
 },at,suspend,unlock(){if(!stop)suspend(false)},update(){if(main)main.gain.value=muted?0:.68}}
})();
