'use strict';
function refundEntry(){
 monitor(132,117,627,377);txt('退款金额',441,203,51,teal);
 line(194,259,696,259,3,'#cba276');
 let move=n===63?e(.55,1.34):0,zeros=n===63?1-e(.02,.49):1;
 // Keep the digits 1,8,0 in order. Clear the two cents places before sliding the point.
 for(let i=0;i<3;i++){
 let f=mix([265,327,389][i],[323,422,484][i],move);
 txt('180'[i],f,355,98,ink)
 }
 if(zeros>0){g();fade(zeros);for(let x of [488,550])txt('0',x,355+42*(1-zeros),98,ink);end()}
 dot(mix(438,371,move),381-91*sin(move*PI),12+8*sin(move*PI),move>0&&move<1,move*T);
 txt('元',mix(635,563,move),361,57,teal);
}
function bill(x,y,s=1,r=0){
 g(x,y,r,s);
 box(-233,-142,488,320,21,'#45243866');box(-243,-157,486,319,17,'#fffeec',ink,5);
 txt('退款凭证',0,-95,47,teal);
 line(-208,-44,208,-44,3,'#c9b092');
 txt('1.80元',0,34,98,red);
 for(let i=0;i<43;i++)line(-170+i*8,102,-170+i*8,133,2+4*rnd(i),ink);
 end()
}
function finale(){
 if(n<=61){
 bg('service');
 let slamming=n===54?hit(.27,.53,.83):0;
 g();shake(14*slamming);
 let x=n===54?mix(106,274,e(0,.41)):274;
 let who=n===54?'slam':n===55?'block':n===56?'head':n===57?'slam':n===58?'chen':n<=60?'chen':'happy';
 actor(who,x,630-54*slamming-(n===61?55*hit(.1,.4,.8):0),419,.029*sin(5*u),1-.12*slamming);
 kitty(n===58||n===60||n===61?'type':n===59?'hello':'sorry',1013,608,360,.032*sin(5*u));
 desk(574);sp('pos',812,574,194,0,1);
 if(n<=57){
 let z=n===54?pop(.17,.4):1;
 g(274,592-181*(1-z),-.055,z);box(-148,-52,296,104,9,milk,ink,4);txt('购物小票',0,-21,25,teal);for(let l=0;l<21;l++)line(-93+9*l,2,-93+9*l,31,3+3*rnd(l),ink);end();
 if(n===54)sp('bam',190,544,182*hit(.39,.54,.87))
 }
 if(n===54){say('经过我们班同学的精确计算！',630,126,.31,49,-.68);iris(0,.31)}
 if(n===55)say('这四件商品只需要20元！',641,121,.04,55,-1);
 if(n===56)say('你居然收了我200元！',551,111,.04,57,-.64,true);
 if(n===57){g(594,221,-.07,pop(.01));title('退钱！',0,0,141);end()}
 if(n===58){g(631,131,0,pop(.18));ribbon('200－20＝180（元）',0,0,828,128,teal,milk,71);end()}
 if(n===59)say('非常抱歉，马上为您办理退款！',676,125,.04,49,.9);
 if(n===60)say('看到了吧，学好数学多重要！',618,125,.04,49,-1);
 if(n===61){say('今天多亏了你们！',451,123,.03,53,-.6);ribbon('180.00元',847,628,330,70,teal,milk,46)}
 end();return
 }
 if(n<=63){
 bg('service',1.2);kitty('eyes',1028,640,506,-.028*sin(t*5));desk(578);
 refundEntry();
 if(n===62){let q=e(.6,1.9);arm(1131,532,1074-587*q,540-117*q,128);if(t>1.04)txt('？',820,95,86,red,9,milk)}
 else{let p=hit(0,.18,.61);if(t<.61)arm(1122,525,1120-667*p,520-136*p,128);if(t>1.24)stars(450,346,219,101,7,44)}
 return
 }
 if(n===64){
 bg('service');actor('chen',228,679,399);kitty('slip',997,616,421);desk(557);
 say('先生，已经为您退款……',680,142,.04,58,.65);
 if(t>1.77){g(634,412,-.073,pop(1.77,.44));title('1.80元！',0,0,151);end()}
 return
 }
 if(n===65){
 if(t<1.95){
 bg('service',1.14);actor(t<.48?'happy':t<1?'stare':t<1.61?'wipe':'stare',349,708,585,.094*hit(.3,.7,1.1));
 let q=hit(.39,.86,1.2);bill(857-213*q,379-83*q,.79+q*.08,.062-.23*q)
 }else{
 fill('#2b2438');bill(640,359,1.84+e(1.95,3.33)*.58,-.018)
 }return
 }
 if(n===66){
 rays(630,373,'#af2037','#e6402f');g();shake(14*hit(0,.29,.83));
 actor(t<.57?'crack':'head',635,921,696,.037*sin(28*t));for(let x of [458,805])floating('smoke',x,318,246);
 title('你怎么又把小数点放错地方了！！！',648,113,72,milk,-.038,1172);end();return
 }
 if(n===67){
 bg('aisle',1.13,-79*e(0,1.74));let p=e(.03,1.81);
 let x=101+898*p;kitty(t<.56?'sneak':'race',x,582-abs(sin(p*38))*28,347,.053*sin(p*37));
 actor(sin(p*48)>0?'run1':'run2',x-502,641-abs(sin(p*48))*31,442,.052*sin(p*19));
 for(let i=0;i<10;i++)sp('smoke',x-710-rnd(i)*276,596+43*sin(i*3+p*17),38+82*rnd(i+33));
 if(t>1.43)say('站住！',437,108,1.44,66,.12,true);return
 }
 bg('street',1.09);fill('#11365475');stars(661,142,440,113,12,65);
 actor('block',138,770,359,-.1);kitty('sneak',1145,708,256,.033*sin(u*3));
 g(640,140,-.047,n===68?pop(0,.47):1);title('一点都不能少',0,0,108);end();
 if(n>68||t>.34)ribbon('小数点虽小，作用可不小！',640,292,740,85,teal,milk,50);
 if(n>68||t>.72){
 box(174,381,932,108,34,milk,ink,5);txt('狸花猫还应该退给陈陈老师多少钱？',640,436,51,ink,0,milk,880);
 if(n===68)ribbon('点击核对余额',640,594,365,74,'#8b332b',milk,38);
 else{g(640,591,0,pop(.05,.46));ribbon('180－1.80＝178.20（元）',0,0,782,106,teal,milk,56);end()}
 }
}
