'use strict';
const positions=[207,493,779,1065],tones=['#2088da','#f16532','#f7a01c','#385ccd'];
function hitChoice(x,y){return y<262||y>654?-1:positions.findIndex((a,i)=>i>0&&abs(x-a)<133)}
function theater(lit=-1){
 bg('show');
 for(let i of [-1,1]){
 g(640+i*468,-48,i*(.32+.27*sin(u*.79+i)));
 c.beginPath();c.moveTo(-26,0);c.lineTo(-120,762);c.lineTo(120,762);c.lineTo(26,0);
 paint(grad(0,739,'#ffefb96a','#ffec9d05'));end()
 }
 if(lit>=0){
 fill('#0f072b51');g(positions[lit],0);c.beginPath();c.moveTo(-76,0);c.lineTo(-163,518);c.lineTo(163,518);c.lineTo(76,0);paint(grad(0,530,'#fff5dc26','#fff5b86a'));
 oval(0,514,163,40,'#ffeecd7c');end()
 }
}
function partner(i,x,y,s=1,pose='',walk=0,turn=0,hand=0){
 let color=tones[i],bounce=sin(u*3+i)*.018;
 g(x,y,turn,s,s);shade(0,3,91);g(0,-abs(walk)*15,0,1-bounce,1+bounce);
 for(let d of [-1,1]){
 let fx=d*(39+walk*21),fy=-12-abs(min(0,d*walk))*39;
 line(d*32,-77,fx,fy,14,ink);oval(fx+6*d,fy,25,13,milk,ink,5);oval(fx+6*d,fy-5,24,11,color,ink,4);
 let a=hand===d||pose==='jump',x1=d*(a?122:110),y1=a?-196:-86+d*walk*41+7*sin(4*u+i);
 if(i===1&&pose==='cool'&&d===1){y1=-230;x1=57}
 if(pose==='huh'&&d===1){y1=-161;x1=86}
 c.beginPath();c.moveTo(d*69,-119);c.quadraticCurveTo(d*134,-111,x1,y1);paint(null,ink,11);
 oval(x1,y1,17,20,'#fff4db',ink,4);mark(x1-d*12,y1-6,8,milk)
 }
 box(-89,-218,178,174,57,ink,ink,7);
 box(-89,-224,178,172,55,grad(-220,168,color,ink),ink,5);
 box(-82,-218,164,158,47,color,'#fff7d677',4);
 // A separate face above the value keeps the decimal mark unobstructed.
 let sleepy=i===2&&pose==='sleep',closed=(u+1.17*i)%3.8<.148||pose==='jump'||sleepy;
 for(let d of [-1,1]){
 let ex=d*34,ey=-180;
 if(!closed){
 oval(ex,ey,16,20,'#fffefa',ink,3);oval(ex+(i===3?-3:3),ey+(pose==='huh'?-3:2),9,13,ink);mark(ex+4,ey-4,3.5,'white')
 }else{c.beginPath();c.arc(ex,ey+(sleepy?-4:6),12,sleepy?0:PI,sleepy?PI:T);paint(null,ink,5)}
 line(ex-d*9,-204+(pose==='sad'?-6:0),ex+d*10,-209+(pose==='sad'?9:0),5,ink);
 oval(d*56,-157,11,5,'#ff9d90');
 }
 if(pose==='huh'||sleepy)oval(0,-157,6,8,ink);
 else{c.beginPath();c.arc(0,pose==='sad'?-146:-166,13,pose==='sad'?PI:0,pose==='sad'?T:PI);paint(pose==='jump'?ink:null,ink,4)}
 if(i===0){g(-55,-219,-.26);oval(-14,0,17,11,'#ff6387',ink,4);oval(14,0,17,11,'#ff6387',ink,4);mark(0,0,8,gold);end()}
 if(i===1){g(-6,-218,-.16);oval(-15,-6,31,11,'#682b26',ink,3);oval(12,-11,21,12,'#783128',ink,3);end()}
 if(i===2)sp('spark',63,-221,28,.4);
 if(i===3){line(-72,-207,71,-207,9,'#172556');line(-34,-209,72,-209,4,'#69e5ff')}
 txt(prices[i],0,-105,75,'#fffdf0',6,ink,162);
 end();end()
}
function pluses(){for(let [i,x] of positions.entries())if(i<3)txt('＋',x+143,422,52,milk,8,ink)}
function matchShow(){
 if(n>=47)return board();
 if(n===32&&t<.65){bg('till');equation();actor('block',303,784,487);kitty(t<.24?'shades':'snap',1002,735,389,-.03);desk(641);sp('spark',1134,439,131*hit(.21,.37,.65));return}
 theater(n===37?0:-1);
 if(n<36){
 const q=n===32?e(.58,1.63):1;
 if(q<1)for(let side of [-1,1]){g();c.beginPath();c.rect(side<0?0:640,0,640,720);c.clip();bg('aisle',1,side*q*668);end()}
 if(q>0){
 g(785,236,-.054,n===32?pop(1.03,.53):1);
 title('非整勿扰',0,-32,135,gold);
 ribbon('寻找最佳数学搭档',0,114,540,72,'#862957',milk,46);end();
 let f=n===32?e(1.14,2.57):1;
 actor(n===34?'present':'host',-209+f*469,651-18*abs(sin(f*PI*4)),474,.089*sin(PI*f*5));stars(776,240,346,146);
 if(n===32)shower(1.47,1.66);
 if(n===33)say(['欢迎来到大型数学交友节目','——非整勿扰！'],813,519,0,48,-1);
 if(n===34)say('今天我们的要求非常简单！',809,509,0,51,-1);
 if(n===35)say(['两个小数加起来，正好等于10，','就能成为最佳搭档！'],814,517,.04,45,-1);
 }
 return
 }
 if(n===36||n===37){
 if(n===37)ribbon('首先，有请我们的第一位选手——2.2！',640,136,943,89,'#452169',milk,47);
 else title('选手登场',640,140,76);
 for(let i=0;i<4;i++){
 let p=n===36?e(.14+1.17*i,1.31+1.17*i):1;
 if(p<=0)continue;
 let lost=i===2?hit(.27,.51,.83,p):0,forward=n===37&&i===0?e(.37,1.38):0;
 let x=mix(i===0?-134:1476,positions[i],p)+206*lost,y=538-abs(sin(p*PI*(i===0?2:1)))*(i===0?185:i===3?83:24)+55*forward;
 if(lost)arm(1344,y-107,x+116,y-98,84);
 partner(i,x,y,1+.17*forward,i===1&&p<1?'cool':i===2&&p<.6?'sleep':i===0&&p<1?'jump':'',sin(p*PI*6),i===3?sin(p*T)*.21:lost*.14)
 }
 if(n===37||t>4.55)pluses();return
 }
 if(n>=38&&n<=41){
 const i=n<=39?1:2,question=n===38||n===40;
 let f=question?e(0,1.18):1,launch=i===1?.87:1.39,flight=question?0:part(launch,launch+1.17),run=question||i===1?0:hit(.37,1.26,1.63);
 let answer=((tenths[0]+tenths[i])/10).toFixed(1);
 if(!question){fill('#ef203431');g(1037,163,-.15,pop(.17));for(let d of [-1,1]){line(-54,-54*d,54,54*d,37,milk);line(-54,-54*d,54,54*d,23,red)}end();
 ribbon('配对失败！',640,254,340,76,'#ab2649',milk,45);actor('sigh',1121,723,300,.097*sin(10*t))
 }else say(i===1?'我觉得我们很合适！':'要不，让我试试？',724,261,.37,42,.1);
 title('2.2＋'+prices[i]+'＝'+(question||t<.14?'？':answer),614,114,85,milk,0,800);
 let x=mix(positions[i],736,f)+83*run;
 if(!question){let z=hit(launch-.26,launch+.18,launch+.68);
 if(z>0)pic('spring',744+70*run,587,134,124*z,0,.5,1)}
 partner(0,mix(207,458,f)-251*e(0,.7,flight),569,1,question?'':'huh',sin(f*4*PI));
 let px=mix(x,positions[i],smooth(flight)),py=569-199*sin(PI*flight)+29*hit(.9,1,1.2,flight*1.17);
 partner(i,px,py,1,question?'':flight===1?'sad':'huh',sin(f*4*PI)+run*sin(22*t),-.29*sin(flight*T));
 if(flight===1)stars(px,py-255,99,28,5,38);
 return
 }
 if(n===42){
 ribbon('到底谁才是2.2的最佳搭档？',640,132,850,97,'#462361',milk,55);
 txt(wrong?'再想想，谁和 2.2 正好凑成 10？':'点一位搭档，或按 A、B、C 选择',640,231,38,wrong?'#ffb4a5':milk,6,ink);
 for(let i=0;i<4;i++){let x=positions[i],bad=wrong>0&&i===picked;
 if(i===hover&&i)stars(x,417,127,117,6,34);
 partner(i,x,531,hover===i&&i?1.05:1,bad?'sad':!i?'huh':'',0,bad?sin(wrong*31)*.145:0);
 if(i)ribbon('ABC'[i-1],x,602,97,64,bad?'#9b2849':teal,milk,38)
 }
 return
 }
 if(n===45){
 ribbon('那剩下的两位呢？',640,134,661,92,'#552762',milk,55);
 actor('present',242,663,362);
 for(let i of [1,2]){let x=i===1?579:948;partner(i,x,567,1,'huh',0,(i===1?1:-1)*.065);title('？',x,270+9*sin(u*4+i),75)}
 return
 }
 let second=n===46,a=second?1:0,b=second?2:3;
 let p=n===44?1:e(.13,1.51),cheer=n===44||second&&t>1.58;
 let x=mix(second?579:207,513,p),X=mix(second?948:1065,767,p);
 let lift=cheer?abs(sin(PI*(second?(t-1.58)/.62:t/1.075)))*83:0;
 if(!second&&n===43&&t<.7){g();fade(1-e(.03,.57));for(let i of [1,2])partner(i,positions[i],531);end()}
 partner(a,x,545-lift,1,cheer?'jump':'',sin(p*PI*6),0,p>.78?1:0);
 partner(b,X,545-lift,1,cheer?'jump':'',sin(p*PI*6),0,p>.78?-1:0);
 if(p>.89)sp('spark',640,339-lift,130*hit(1.32,1.55,2.07));
 if(p===1)title(prices[a]+'＋'+prices[b]+'＝10',631,128,88,milk);
 if(cheer){let start=second?1.52:.04;
 g(640,611,0,pop(start));ribbon('配对成功！',0,0,420,84,'#007747',milk,53);
 line(-164,0,-149,15,10,milk);line(-149,15,-120,-19,10,milk);end();
 sp('confetti',188,512,182*pop(start));shower(start,1.73,true);stars(658,340,404,217,10,65)}
}
function board(){
 let q=n===47?e(0,.76):1;
 if(q<1)theater();
 g();fade(q);fill(grad(0,720,'#fff6d8','#f3d88d'));
 box(23,20,1234,680,35,'#fffcf2','#9d542d',6);box(35,32,1210,656,28,null,'#edcb88',3);
 for(let i=0;i<5;i++)line(85,207+105*i,818,207+105*i,2,'#d4e6df');
 line(828,143,828,625,4,'#e5dac3');
 ribbon('购物清单里的巧算',300,80,456,64,teal,milk,38);
 txt(n>=49?'加法交换律  ·  加法结合律':n===48?'加法交换律':'',n>=49?835:690,80,n>=49?40:43,teal);
 end();
 let rowY=i=>158+i*105;
 const order=[0,3,1,2],Xs=[217,379,541,703],col=i=>i===0||i===3?blue:orange;
 let pair=[[949,284],[949,457],[1122,457],[1122,284]];
 for(let i=0;i<4;i++){
 let [x,y]=pair[i];partner(i,mix(positions[i],x,q),mix(549,y,q),mix(1,.61,q),n>=51?'jump':'',sin(q*PI*5));
 }
 if(q<.4)return;
 g();fade(e(.4,1,q));
 for(let i=0;i<4;i++){
 txt(prices[i],Xs[i],rowY(0),54,ink);
 if(i<3)txt('＋',Xs[i]+81,rowY(0),48)
 }
 for(let i=1;i<=min(n-47,4);i++)txt('＝',110,rowY(i),50,ink);
 if(n>=48){
 let p=n===48?e(.28,1.97):1,y=rowY(1);

 if(p>0&&p<1){
 c.beginPath();c.moveTo(703,y);c.quadraticCurveTo(541,y+161,379,y);c.setLineDash([7,10]);paint(null,'#77adda',4);c.setLineDash([])
 }
 g();fade(1-hit(.08,.45,.93,p));for(let i=0;i<3;i++)txt('＋',Xs[i]+81,y,46,ink);end();
 for(let i=0;i<4;i++){
 let x=mix(Xs[i],Xs[order.indexOf(i)],p),v=y+(i===3?80*4*p*(1-p):0);
 txt(prices[i],x,v,54,col(i),6,'#fffcf2')
 }
 }
 if(n>=49){
 let p=n===49?e(.04,1.33):1,y=rowY(2);
 for(let i=0;i<4;i++){let x=mix(Xs[i],[209,338,578,707][i],p);txt(prices[order[i]],x,y,53,col(order[i]))}
 for(let i of [0,1]){let x=mix(i?622:298,i?644:273,p);
 txt('＋',x,y,44,i?orange:blue);
 for(let d of [-1,1]){g();fade(p);txt(d<0?'(' : ')',x+d*(170-46*p),y-4,61,i?orange:blue);end()}
 }
 txt('＋',458,y,47,ink)
 }
 if(n>=50){
 for(let i of [0,1]){let p=n===50?e(.03+i*.56,1.07+i*.56):1,y=rowY(3),x=mix(i?644:273,i?384:216,p);
 if(p<.77){g();fade(1-e(.53,.77,p));let spread=72-44*p;txt(prices[order[2*i]],x-spread,y,48,i?orange:blue);txt('＋',x,y,33*(1-p),ink);txt(prices[order[2*i+1]],x+spread,y,48,i?orange:blue);end()}
 if(p>.55){g(x,y,0,pop(.55,.45,p));txt('10',0,0,59,i?orange:blue);end()}}
 if(n>50||t>1.24)txt('＋',300,rowY(3),46)
 }
 if(n>=51){
 g(216,rowY(4),0,n===51?pop(.06,.6):1);txt('20',0,0,67,teal);end();
 ribbon('应付 20 元',1035,520,285,66,'#176450',milk,40)
 }
 if(n>=52){
 txt('先观察，再配对，',1039,589,34,ink);txt('能凑整的放一堆！',1039,639,34,red)
 }
 if(n===53)txt('小数点，一点都不能少！',533,rowY(4),40,red,0,milk,520);
 end()
}
