// 海上交流事故 • Each cue owns its clock. Only the ambient clock survives a hold.
(() => {
'use strict';
const host=$('theater'), stage=$('scene'), view=$('show'), ctx=view.getContext('2d',{alpha:false});
const {sin,cos,PI,abs,min,max,pow}=Math, ink='#102645',cream='#fff9e2',gold='#ffd13c',red='#e64227';
const tracks=[
 ['开场',0,''],['海上相遇',4.8,'meet'],['发现礁石',1.6,'notice'],['好心提醒',2.5,'shout'],
 ['一阵大风',3.1,'gust'],['听错了',2.8,'rage'],['气急败坏',1.5,'snap'],['满头问号',1.6,'puzzle'],
 ['码头重逢',3.1,'land'],['快跑',4.45,'chase'],['一团烟雾',3.1,'brawl'],['满腹委屈',3.2,'stars'],
 ['下定决心',3.65,'vow'],['反复试验',4.9,'study'],['灵光一闪',2.9,'light'],
 ['再次相遇',4.4,'flags'],['看懂了',2.85,'success'],['旗语',2.9,'finish']
];
let n=0,t=0,sea=0,ready=false,stopped=false,playing=false,last=0,frame,hideTimer;
const art={},sounds={},loads=[];
function images(folder,list,prefix='',format='png'){
 for(const name of list.split(' ')){
  let a=new Image();a.src='assets/'+folder+'/'+name+'.'+format;art[prefix+name]=a;loads.push(a.decode());
 }
}
images('backgrounds','sea dock workshop','','webp');
images('characters/sailor','stand wave shout call puzzled recoil run stride sad wipe fists vow think draw idea flags front blink victory horizontal low diagonal','s');
images('characters/captain','stand wave listen puzzled shock cross anger steam stomp run stride brake arms chart grin thumb','c');
images('ships','boat ship blue red');
images('props','reef cap compass scroll flag desk paper');
images('effects','dust star fire smoke bulb flare foam cloud gull');
for (const name of ['music','surf',...tracks.slice(1).map(row=>row[2])]){
 let a=new Audio();sounds[name]=a;a.preload='auto';a.loop=['music','surf'].includes(name);
 loads.push(new Promise((resolve,reject)=>{
   a.oncanplaythrough=resolve;a.onloadeddata=resolve;a.onerror=()=>reject(Error(name));a.src='assets/audio/'+name+'.mp3';a.load();
   // Mobile browsers can defer audio decoding until the first gesture.
   setTimeout(resolve,6500);
 }));
}
const sat=a=>min(1,max(0,a)),lerp=(a,b,x)=>a+(b-a)*x,progress=(a,b,u=t)=>sat((u-a)/(b-a)),smooth=x=>x*x*(3-2*x);
function E(a,b,u=t){return smooth(progress(a,b,u))}
function bump(a,b,d,u=t){return E(a,b,u)*(1-E(b,d,u))}
function pop(a,d=.38){let x=progress(a,a+d)-1;return 1+x*x*(2.62*x+1.62)}
function group(x=0,y=0,r=0,s=1,sy=s){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,sy)}
function end(){ctx.restore()}
function alpha(v){ctx.globalAlpha*=sat(v)}
function image(key,x,y,w,h,r=0,ax=.5,ay=.5){
 if(!w||!h)return;
 group(x,y,r);ctx.drawImage(art[key],-w*ax,-h*ay,w,h);end()
}
function sprite(key,x,y,h,r=0,foot=.5){
 let a=art[key];image(key,x,y,h*a.naturalWidth/a.naturalHeight,h,r,.5,foot)
}
function text(s,x,y,size,fill=ink,stroke=0,border=cream,align='center'){
 ctx.textBaseline='middle';ctx.textAlign=align;ctx.font='1000 '+size+'px "Microsoft YaHei","Noto Sans SC",sans-serif';
 if(stroke){ctx.lineWidth=stroke;ctx.strokeStyle=border;ctx.strokeText(s,x,y)}
 ctx.fillStyle=fill;ctx.fillText(s,x,y)
}
function title(s,x,y,size){
 text(s,x,y+10,size,ink,20,ink);
 const grad=ctx.createLinearGradient(0,y-size/2,0,y+size/2);
 grad.addColorStop(0,'#fffacf');grad.addColorStop(.48,'#ffe060');grad.addColorStop(1,'#ff9b16');
 text(s,x,y,size,grad,14,ink);
}
function line(d,color,w){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(new Path2D(d))}
function ellipse(x,y,w,h,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,PI*2);ctx.fill()}
function panel(x,y,w,h,color=cream,edge=ink,r=26){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill();
 if(edge){ctx.lineWidth=5;ctx.strokeStyle=edge;ctx.stroke()}
}
function bubble(lines,x,y,start,sz=48,tail=0,ang=0,angry=false){
 const s=pop(start,.29);if(s<.01)return;
 if(!Array.isArray(lines))lines=[lines];
 const w=max(...lines.map(l=>l.length))*sz+60,h=lines.length*sz*1.32+42;
 group(x,y,ang,s);
 const paper=angry?'#fff2b9':'#fffef4';
 group();alpha(.22);panel(-w/2+3,9-h/2,w,h,ink,null,34);end();
 panel(-w/2,-h/2,w,h,paper,ink,34);
 let a=w*tail/2;
 group(a,h/2-1,0,tail<0?-1:1,1);
 const d='M-21 -1 Q-1 25 50 40 Q29 15 21 -2';
 ctx.fillStyle=paper;ctx.fill(new Path2D(d));line(d,ink,5);line('M-21 -4 H21',paper,6);end();
 let available=Math.floor((t-start)*15)+1;
 lines.forEach((s,i)=>{
 let chars=s.slice(0,max(0,available));available-=s.length;
 text(chars,-s.length*sz/2,(i-(lines.length-1)/2)*sz*1.32,sz,angry?'#b22a19':ink,0,null,'left')
 });end()
}
function mark(s,x,y,start,r=.1,sz=92,col=gold){
 let k=pop(start,.29);if(k<=0)return;
 group(x,y+sin(sea*4+x)*4,r,k);text(s,0,0,sz,col,11,ink);end()
}
function rays(x,y,strength,count=32,angle=0){
 group(x,y,angle);alpha(strength);
 for(let i=0;i<count;i++){
 ctx.rotate(2*PI/count);ctx.fillStyle=i%2?'#fff9b8':'#ffb433';
 ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(1600,-70);ctx.lineTo(1600,65);ctx.fill()
 }end()
}
function shadow(x,y,w){ellipse(x,y,w,w*.18,'#301d2d48')}
function actor(key,x,y,h,r=0,s=1,flip=false,breath=true){
 let u=breath?.012*sin(sea*3.5+(key[0]==='s'?0:3)):0;
 group(x,y,r,(flip?-1:1)*(1-u)/Math.sqrt(s),s+u);
 sprite(key,0,0,h,0,1);end()
}
function camera(x,y,zoom,shake=0){
 group(640+shake*sin(88*t),360+shake*sin(107*t),0,zoom);ctx.translate(-x,-y)
}
function backdrop(key,shift=0){
 image(key,640+shift,360,1280+abs(shift)*2,720+abs(shift)*1.13)
}
function whirl(){
 if(t>.88)return;
 let p=progress(0,.88),v=sin(PI*p);
 group();alpha(min(1,v*1.8));sprite('compass',640,360,1720*v,PI*3.5*p);end()
}
function glints(x,y,w,h,k){
 for(let i=0;i<9;i++){let a=i*2.4+sea;let u=sin(sea*3.2+i*3.3)*.36+.63;sprite('star',x+w*cos(a),y+h*sin(a),k*(.44+.64*u),a)}
}
function water(){
 const a=art.sea;ctx.drawImage(a,0,0,1280,720);
 for(let i=0;i<4;i++){
 group();alpha(.74);image('cloud',((i*515+sea*(6+i*2))%1830)-275,75+i*54,290+i*74,92+i*7);end()
 }
 for(let i=0;i<3;i++){
 let x=(sea*(52+i*8)+450+i*243)%1620-155;
 group(x,100+48*i+sin(sea*1.32+i)*14,.1*cos(sea+i),.9,1+.21*sin(sea*6+i));
 sprite('gull',0,0,39-i*5);end()
 }
 // Sample adjacent horizontal strips of the water plane with depth-dependent drift.
 for(let y=384;y<720;y+=6){
 let d=(y-384)/336,dx=(4+d*12)*sin(y*.033+sea*1.14);
 ctx.drawImage(a,29+dx*1.5,(y+sin(y*.05+sea*1.85)*2)*1.5,1860,9.6,0,y,1280,6.4)
 }
}
function spray(x,y,dir,power){
 for(let i=0;i<8;i++){
 let u=(sea*1.28+i/8)%1;
 group();alpha((1-u)*power);ellipse(x+dir*(u*94+sin(i*9)*18),y-sin(PI*u)*(20+i*6),3+4*u,4+5*u,'#ebffff');end()
 }
}
function waves(y,offset,count=5){
 for(let i=0;i<count;i++){
 let x=(i*420+offset+2000)%2000-330;
 group();alpha(.76);image('foam',x,y+9*sin(sea*2+i*6),463,75);end()
 }
}

function boat(right,x,y,pose,wave=0){
 const sign=right?-1:1,u=sea*1.74+(right?2:0),wind=n===4?bump(.03,.69,2.6):0;
 const w=right?493:431,h=right?200:158,roll=.029*sin(u*.76)+.043*wind*sin(t*11);
 group(x,y+sin(u)*7,roll);
 group(-136*sign,27,sign*(.04*sin(u)+wind*.18*cos(t*9)),sign*(1+.074*sin(u*1.2)+.13*wind),1);
 sprite(right?'red':'blue',0,0,right?424:392,0,1);end();
 image(right?'ship':'boat',0,0,w,h,0,.5,right?.25:.3);
 const footX=sign*44,footY=right?35:15;
 shadow(footX,footY,68);
 if(right&&n===5&&t>.47){
  group();alpha(E(.47,.95));
  for(let j=-1;j<=1;j++)sprite('fire',footX+j*89,14,329+sin(sea*13+j*5)*39+(j===0?45:0),j*.15,1);end()
 }
 let stretch=1,r=0;
 if(pose==='wave'){r=sin(sea*8)*.074;stretch+=abs(sin(sea*8))*.029}
 if(pose==='shout'||pose==='call')stretch+=.077*sin(19*t);
 if(pose==='steam'||pose==='anger'){stretch+=.032*sin(32*t);r=.02*sin(42*t)}
 if(pose==='thumb'){r=.12*sin(t*8)*Math.exp(-t);stretch+=.07*sin(t*10)*Math.exp(-t)}
 if(n===2&&!right)stretch+=.13*bump(.33,.58,.93)-.14*bump(.1,.24,.46);
 let jump=wave*22;
 const ht=right?238:pose==='victory'?258:218;
 actor((right?'c':'s')+pose,footX,footY-jump,ht,r,stretch);
 if(right&&n===5&&t>.57){
  for(let j=0;j<6;j++){
   let p=(sea*1.05+j/6)%1;group();alpha((1-p)*E(.57,.83));sprite('smoke',footX+(j%2?1:-1)*(64+33*p),-189-p*122,90*p+32,.16*sin(u+j));end()
  }
 }
 for(let i=-1;i<=1;i++){
 let xx=w*i*.33;group(xx,h*.68+7*sin(sea*3+i),0,sign,1);image('foam',0,0,w*.44,50+12*sin(u+i));end()
 }
 spray(w*.42*sign,h*.42,sign,n===1?1:.42);
 end()
}
function ocean(){
 water();let arrival=n===1?E(.06,3.62):1,reveal=n===2?E(.1,.77):n>2&&n<8?1:0;
 if(n===1&&t<1.75)sprite('gull',lerp(-160,1410,t/1.75),110+55*sin(t*3),105+18*sin(t*11),-.09);
 if(reveal){
 group(711,552,0,reveal);sprite('reef',0,0,176,0,1);image('foam',0,-3,207,43);end()
 }
 const greet=n===1&&t>3.04,said=n===3&&t<1.68;
 let a=greet?'wave':'stand',b=greet?'wave':'stand',jump=0;
 if(n===2)a=t<.35?'stand':'recoil';
 if(n===3){a=said&&sin(t*18)>0?'call':'shout';b=t<.8?'stand':'listen'}
 if(n===4){a='shout';b=t<2.29?'listen':'puzzled'}
 if(n===5){a='stand';b=t<.37?'shock':t<.66?'cross':t<1?'anger':'steam'}
 if(n===6){a='stand';b='anger'}
 if(n===7){a='puzzled';b='cross'}
 if(n>=15){
 a='victory';b='thumb';
 if(n===15){
   let j=[1.04,2.12,3.25].filter(v=>t>=v).length;
   a=['low','horizontal','diagonal','victory'][j];b=t<1.06?'puzzled':'chart';
   jump=abs(sin(PI*progress([.15,1.04,2.12,3.25][j],[.7,1.5,2.6,3.74][j])));
 }else if(n===16)b=t<.54?'chart':t<1.13?'grin':'thumb';
 else if(n===17&&t<1.2)a=t<.4?'low':t<.78?'horizontal':'victory'
 }
 boat(false,lerp(-290,246,arrival),464,a,jump);boat(true,lerp(1590,1032,arrival),435,b);
 waves(686,sea*23);waves(728,-sea*34+214)
}
function wind(){
 const gust=bump(0,.67,2.29);if(!gust)return;
 group();alpha(gust*.84);
 for(let j=0;j<8;j++){
 let x=((t*1290+j*722)%1980)-460;
 group(x,128+j*53,.06*sin(t*7+j),.65+.32*cos(j));
 line('M-120 4 Q24 -40 234 0 Q380 28 371 -32 C361 -82 290 -57 314 -25 Q337 1 460 -34',cream,5);
 line('M-58 16 Q36 -8 186 11',cream,3);end()
 }end()
}
const warning='前面有个大石头！',heard='你就是个大猪头！';
function floatingWords(){
 const blown=n===4;
 for(let i=0;i<8;i++){
  let start=blown?1:progress(.11+i*.102,1.04+i*.102),p=blown?E(i*.055,.98+i*.055):0,q=blown?E(1.18+i*.047,2.08+i*.047):0;
  if(start<=0)continue;
  let x=lerp(349,437+i*56,smooth(start)),y=lerp(312,194,smooth(start))-54*sin(PI*start);
  let jitter=blown?bump(.01,.32,1.26):0;
  if(!q){
    x+=235*p+12*jitter*sin(t*47+10*i);y+=p*(i%2?-319:266)+jitter*15*cos(48*t+i*2);
  }else{x=lerp(490+i*66,546+i*59,q);y=lerp(i%2?-70:378,139,q)}
  group(x,y,(q?1-q:p)*(i%2?-1:1)*2.4,start);
  const opacity=q||1-p;alpha(opacity);
  const s=q?heard[i]:warning[i];if(blown&&opacity<.92)ctx.filter='blur('+Math.round(9*(1-opacity))+'px)';
  text(s,0,0,52,q?'#ffd12c':'#fffefa',11,ink);end()
 }
}
function atSea(){
 let z=1,x=640,y=360,shake=0;
 if(n===2){z=1+.11*E(0,1.57);x=640-36*E(0,1.57)}
 if(n===3){z=1.11-.11*E(0,.73);x=604+36*E(0,.73)}
 if(n===5||n===6||n===7){
 let p=n===5?E(0,.48):1;
 z=1+.76*p;x=640+(n===7?-265:244)*p;y=360-22*p;shake=n===5?bump(.7,1.16,2.24)*8:n===6?bump(.03,.19,.5)*6:0;
 }
 if(n===16){let p=bump(.06,.64,2.85);z=1+.43*p;x=640+161*p;y=360-28*p}
 camera(x,y,z,shake);ocean();
 if(n===2){mark('!',740,304,.55,.14,96);mark('!',371,192,.41,-.12,93)}
 if(n===3&&t<2.38){
 for(let i=0;i<3;i++){
 let p=(sea*1.29+i/3)%1;group(368,319,-.2,.54+p*1.3);alpha(1-p);line('M16 -34 Q49 0 16 34','#fffdee',5);end()
 }
 }
 end();
 if(n===3||n===4){
   if(n===3&&t>1.77){bubble(warning,649,180,1.77,52,-.78)}
   else if(n!==4||t<2.57){wind();floatingWords()}
   if(n===4){mark('?',1131,153,2.28,.19,104);if(t>2.57)bubble(heard,763,117,2.57,50,.76,-.04,true)}
 }
 if(n===5)bubble('什么？！你敢骂我？！',408,146,1.13,50,.76,-.053,true);
 if(n===6)bubble('你给我等着！',476,164,.08,68,.66,.04,true);
 if(n===7)for(let j=0;j<3;j++)mark('?',720+125*j,229-74*sin(j*1.35),.16+.27*j,(j-1)*.28,139,cream);
 if(n===15){if(t<.9)whirl();if(t>1.5&&t<3.8){let u=pop(1.52)*(1-E(3.35,3.78));sprite('scroll',674,306,269*u,.045*sin(sea*2))}}
 if(n===16&&t>1.15)glints(1056,235,173,156,43);
 if(n===17){
  let u=pop(.77,.64);group(640,162,0,u);title('旗语',0,-55,128);text('不用说话，也能传递信息！',0,66,41,cream,10,ink);end();
  if(t>1.17)glints(640,105,222,92,31);
 }
}

function chase(){
 const xT=[0,1.23,1.52,2.76,3.05,4.07,4.45],xx=[466,138,259,1140,919,592,529],yy=[1042,431,269,771,1004,816,780];
 let j=xT.findIndex((v,i)=>t>=v&&t<=xT[i+1]);if(j<0)j=5;
 let u=progress(xT[j],xT[j+1]),r=j%2===1||j===5?smooth(u):u;
 const x=lerp(xx[j],xx[j+1],r),y=lerp(yy[j],yy[j+1],r);
 let turn=(t>1.24&&t<1.52)||(t>2.74&&t<3.05),flip=t>1.39&&t<2.91,dir=flip?1:-1;
 backdrop('dock',60*sin(t*2.35));
 for(let [pos,h] of [[x,44],[y,63]]){
 for(let i=0;i<7;i++){
  let k=(t*1.92+i/7)%1;group();alpha((1-k)*.81);
  sprite('dust',pos-dir*(65+217*k),598-51*k+i%2*11,15+h*k,3*k);end()
 }}
 shadow(y,558,124);shadow(x,608,88);
 let phase=t*26,f=abs(sin(phase)),g=abs(cos(phase));
 actor(turn?'cbrake':sin(phase)>0?'crun':'cstride',y,558-27*g,300,dir*(turn?-.17:.1),.93+.1*g,flip);
 actor(turn?'srecoil':sin(phase)>0?'srun':'sstride',x,606-34*f,232,dir*(turn?-.2:.1),.94+.13*f,turn?!flip:flip);
 let q=E(.02,1.08);if(t<1.1)sprite('cap',445+185*q,366-267*sin(PI*q)-85*q,81*(1-q*.88),q*8);
 if(turn)for(let j=0;j<3;j++){let px=x+(flip?-1:1)*(100+j*36);sprite('star',px,571+j*14,34-j*5,j+t*7)}
}
function fight(){
 let q=pop(.03,.4)*(1-E(2.32,2.91)),cx=641+102*sin(7*t),cy=429-67*abs(sin(8*t));
 camera(640,360,1.044,t<2.43?8*sin(22*t):0);backdrop('dock');
 if(t<.22){actor('sstride',590,603,232);actor('crun',711,558,288,.1,1,false)}
 if(t>2.45){
 let a=E(2.45,3.09);actor('ssad',568,607,241,0,.67+.33*a);actor('cstomp',765+214*a,597-19*abs(sin(t*18)),329,0,1,true)
 }
 if(q>0){
 shadow(cx,612,q*195);group(cx,cy,.13*sin(t*29),q*(1+.09*sin(23*t)),q*(1+.1*cos(23*t)));
 for(let j=0;j<8;j++){
 let a=j*PI/4+t*3.3;sprite('dust',168*cos(a),99*sin(a),228+43*sin(j*9+24*t),a)
 }
 sprite('dust',0,0,420,t*3.48);
 for(let j=0;j<9;j++){
 let a=t*2.36+j*PI*2/9,d=300+52*cos(t*16+j);
 sprite(j===1?'cap':'star',d*1.21*cos(a),d*.72*sin(a),j===1?107:60+16*sin(t*8+j),a*3)
 }
 for(let j=0;j<3;j++)text('!',(j-1)*297,-195+48*sin(t*11+j*7),89,gold,9,ink);
 end()
 }
 end()
}
function sadStars(x,y){
 for(let j=0;j<4;j++){let a=sea*3+j*PI/2;sprite('star',x+114*cos(a),y+28*sin(a),41+9*sin(a),a*2)}
}
function pierScene(){
 if(n===9){chase();return}
 if(n===10){fight();return}
 if(n===8){
 backdrop('dock');
 let alarm=E(2.12,2.44),step=sin(t*15)*E(.72,1.12);
 let cx=1480-438*E(.59,2.76);
 shadow(472,606,92);shadow(cx,609,115);
 actor(t<2.19?'swave':'srecoil',489-23*alarm,605-45*bump(2.1,2.32,2.66),276,.056*sin(t*8),1-.14*bump(2.25,2.62,2.94));
 actor(t>2.67?'carms':step<0?'cstomp':'canger',cx,607-24*abs(step),347,.05*step);
 if(t<2.42){group();alpha(E(.37,.67)*(1-E(2.05,2.42)));text('不久之后，两人上岸了……',640,108,53,cream,11,ink);end()}
 else mark('!',578,279,2.42,.26);
 whirl();return
 }
 if(n===11){
 const u=E(.27,2.86);camera(640-118*u,360+94*u,1+.82*u);backdrop('dock');
 shadow(568,607,101);actor('ssad',568,607,241,0,1+.014*sin(sea*13));
 actor('cstomp',980+440*E(0,1.26),598-16*abs(sin(t*18)),329,.07*sin(t*18),1,true);
 sadStars(568,345);
 for(let j=0;j<2;j++){let a=(sea*1.35+.41*j)%1;group();alpha(.92*(1-a));ellipse(568+(j?1:-1)*(45+9*a),482+a*73,5,8,'#73d5ff');end()}
 end();bubble('我明明是想提醒他呀……',441,127,.98,48,.47,-.04);
 }else{
 camera(522,454,1.82);backdrop('dock');end();
 let stand=E(.42,.79);
 group();alpha(stand);ctx.fillStyle='#b82622';ctx.fillRect(0,0,1280,720);rays(877,448,.91,43,sea*.13);
 for(let j=0;j<8;j++)sprite('fire',j*198,811,308+73*sin(sea*9+j),0,1);end();
 let x=722+180*stand,y=639-82*bump(.41,.69,.99);
 actor(t<.11?'ssad':t<.54?'swipe':t<1.33?'sfists':'svow',x,y,439+94*stand,.03*sin(10*t)*(1-stand),1-.17*bump(.13,.42,.59)+.13*bump(.49,.64,.85)-.08*bump(.75,.94,1.15));
 bubble(['我一定要发明一种','不用喊话，也能在海上','交流的工具！'],377,264,.91,53,.66,-.046,true)
 }
}
function workshop(){
 if(n===13){
 const d=E(1.83,2.37),u=E(2.1,4.32);
 backdrop('workshop',sin(t*1.4)*14);
 let cx=lerp(587,398,d)+u*336+100*sin(u*PI*3);
 let pos=t<.88?'sthink':t<2.14?'sdraw':'sthink';
 actor(pos,cx,491+d*106-abs(sin(t*10))*19*d,364,.046*sin(t*14)*(pos==='sdraw'?1:.22),1, t>2.7&&t<3.36);
 if(t>2.14&&t<4.13)mark('?',cx+115,219,2.2,t*4,85);
 if(t>1.85){let p=E(1.85,2.62);sprite('paper',637+463*p,432+186*p-310*sin(p*PI),89-20*p,p*13)}
 sprite('desk',632+241*d,764,360-37*d,0,1);
 if(t>1.96&&t<3.76)sprite('compass',cx+88,444,113,sin(t*9)*.32);
 if(t<.89)whirl()
 }else{
 backdrop('workshop');let idea=pop(.43),lift=pop(1.31,.47);
 group();alpha(.47-.31*E(.39,.76));ctx.fillStyle='#081c32';ctx.fillRect(0,0,1280,720);end();
 if(idea>0){rays(665,129,.24*idea,19,sea*.17);sprite('flare',660,105,345*idea,sea*.36);sprite('bulb',660,105,137*idea,.11*sin(sea*5))}
 group();alpha(1-E(.36,.55));sprite('bulb',660,137,127);end()
 actor(t<.46?'sthink':t<1.4?'sidea':'sflags',604,588-68*lift,337+12*lift,-.028*sin(sea*6),1+.07*bump(1.4,1.57,1.78));
 sprite('desk',855,772,330,0,1);
 bubble('有办法了！',1011,164,1.78,57,-.65,.067)
 }
}
function opening(){
 water();waves(706,sea*31);
 image('boat',141,680,548,166);image('ship',1130,678,581,174);
 actor('swave',204,662,406,.06*sin(sea*5));actor('cwave',1088,661,401,-.038*sin(sea*6));
 sprite('compass',640,113,116,.08*sin(sea));group(640,273,-.045);title('海上交流事故',0,0,111);end();
 text('课堂情景短剧  ·  虚构故事',640,408,34,cream,8,ink);
 text('点击画面或按空格，逐段推进',640,657,25,cream,6,ink)
}
function renderStory(){
 ctx.setTransform(1.5,0,0,1.5,0,0);ctx.lineCap=ctx.lineJoin='round';
 if(n===0)opening();else if(n<8||n>=15)atSea();else if(n<13)pierScene();else workshop()
}

const music=sounds.music,surf=sounds.surf;
let fx,seqClock={time:0},timeline;
function volume(){
 for(const a of Object.values(sounds))a.muted=muted;
 musicGain();
 surf.volume=n>=13&&n<=14?0:.32;
 $('quiet').textContent=muted?'开声音':'静音'
}
function musicGain(){
 const gain=Number($('gain').value)/100*(n===13&&t>4.15||n===14&&t<.54?0:1);
 if(music.volume!==gain)music.volume=gain
}
function playSound(a){if(a&&a.paused&&!a.ended)a.play().catch(()=>{})}
function hush(){[fx,music,surf].forEach(a=>a?.pause())}
function resumeAudio(){
 if(n&&!stopped&&!host.hidden&&!document.hidden){playSound(music);playSound(surf);if(playing)playSound(fx)}
}
function updateTools(){
 $('progress').textContent=n+' / 17';
 $('advance').disabled=n===17;$('prior').disabled=n===0;
 $('hold').textContent=stopped?'继续':'暂停';
 $('begin').hidden=n!==0;$('cue').hidden=!n||playing&&!stopped;
 $('cue').textContent=stopped?'已暂停  ·  点击继续':n===17?'演出结束  ·  17 / 17':n+' / 17　点击继续  ›';
 $('screen').textContent=document.fullscreenElement?'退出全屏':'全屏';
 $('tools').inert=!n;
}
function go(i){
 if(!ready||i<0||i>=tracks.length)return;
 if(fx)fx.pause();
 n=i;t=0;stopped=false;playing=i>0;
 timeline?.kill();seqClock.time=0;
 if(!n){hush();music.currentTime=surf.currentTime=0;fx=null}
 else{
  fx=sounds[tracks[n][2]];
  if(fx.currentTime>0)fx.currentTime=0;
  timeline=gsap.timeline({paused:true}).to(seqClock,{time:tracks[n][1],duration:tracks[n][1],ease:'none'});
  volume();resumeAudio()
 }
 updateTools();renderStory()
}
function pause(){
 if(!n)return;
 stopped=!stopped;
 if(stopped)hush();else resumeAudio();
 updateTools()
}
function next(){if(stopped)pause();else go(n+1)}
function controls(){
 if(!n)return;stage.classList.add('controls');clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>stage.classList.remove('controls'),2600)
}
function tickStory(ms){
 frame=0;if(host.hidden||!ready||document.hidden)return;
 const dt=min(.075,(ms-(last||ms))/1000);last=ms;
 if(!stopped){
  sea+=dt;
  if(playing){
   timeline.time(min(t+dt,tracks[n][1]));t=seqClock.time;
   if(t>=tracks[n][1]){playing=false;updateTools()}
   if(n===13||n===14)musicGain()
  }
  renderStory()
 }
 frame=requestAnimationFrame(tickStory)
}
function wake(){
 if(!host.hidden&&!document.hidden&&ready){
 last=0;if(!frame)frame=requestAnimationFrame(tickStory);resumeAudio()
 }
}
function show(){
 video.pause();inGame=false;
 for(const id of ['stage','board'])$(id).hidden=true;
 $('movie').classList.remove('on');$('challenge').classList.remove('on');$('drama').classList.add('on');
 host.hidden=false;window.scrollTo(0,0);wake()
}
function hide(){
 host.hidden=true;$('drama').classList.remove('on');hush();cancelAnimationFrame(frame);frame=0
}
window.playhouse={show,hide,volume};
$('drama').onclick=show;
$('prior').onclick=()=>go(n-1);$('advance').onclick=next;
$('begin').onclick=next;$('cue').onclick=()=>n===17&&!stopped?controls():next;
$('hold').onclick=pause;
$('againScene').onclick=()=>go(n);$('resetScene').onclick=()=>go(0);
$('quiet').onclick=()=>$('sound').click();
$('screen').onclick=()=>$('fullscreen').click();
$('gain').oninput=volume;
view.onclick=e=>{
 if(!ready)return;
 if(e.clientY>stage.getBoundingClientRect().bottom-stage.clientHeight*.114&&n&&!stage.classList.contains('controls')){controls();return}
 stage.classList.remove('controls');next()
};
stage.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.clientY>stage.getBoundingClientRect().bottom-stage.clientHeight*.15)controls()});
stage.addEventListener('pointerdown',e=>{if(e.target.closest('#tools'))controls()});
$('tools').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')e.target.blur();controls()});
document.addEventListener('fullscreenchange',()=>{if(ready)updateTools()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();cancelAnimationFrame(frame);frame=0}else wake()});
addEventListener('pagehide',hush);addEventListener('pageshow',wake);
document.addEventListener('keydown',e=>{
 if(host.hidden||e.ctrlKey||e.metaKey||e.altKey||e.repeat||!ready)return;
 if(e.target===$('gain')&&['ArrowLeft','ArrowRight'].includes(e.key))return;
 const keys={Space:next,ArrowRight:next,ArrowLeft:()=>go(n-1),KeyR:()=>go(0),KeyF:()=>$('fullscreen').click(),KeyM:()=>$('sound').click(),KeyP:pause};
 if(keys[e.code]){e.preventDefault();keys[e.code]()}
});
let loaded=0;
Promise.all(loads.map(a=>a.then(()=>{$('loading').textContent='正在装载舞台　'+Math.round(++loaded*100/loads.length)+'%'}))).then(()=>{
 ready=true;$('loading').hidden=true;volume();updateTools();wake()
}).catch(e=>{console.error(e);$('loading').innerHTML='<button class="sun" onclick="location.reload()">重新加载短剧</button>'});
})();
