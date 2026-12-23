'use strict';
function room(){
 sky('office');
 // parallax: the curtain and the clock move independently of the bookcase
 let bg=A.office,cut=bg.width*.255;
 c.drawImage(bg,0,0,cut,bg.height,-15,-9,334+4*sin(u*1.8),738);
 sp('clock',674,117,145);
 g(674,124);for(let [a,h,w] of [[-1.18+u/43200*T,32,6],[.43+u/3600*T,43,5],[u/60*T,49,3]]){
 line(0,0,sin(a)*h,-cos(a)*h,w,w===3?hot:ink)}
 end()
 for(let i=0;i<20;i++){g();alpha(.25+.24*sin(u+i));rect(140+rand(i)*500+18*sin(i+u),550-((u*13+i*91)%490),5,5,'#ffffdc',2);end()}
}
function desk(x,y,w){
 picture('desk',x,y,w,430,0,.5,0)
}
function grading(){
 let opening=!n,entry=opening?0:n===1?e(0,.6):1;
 let x=mix(349,257,entry),y=511;
 let prep=n===3;
 let who=opening?'grade':n===1?(t<.71?'grade':'frown'):n===2?(t<.72?'frown':'doubt'):'inhale';
 g(640,360,0,1+.05*entry);g(-640,-360);
 room();desk(640,458,1220);
 actor(who,x+(n===2?sin(t*61)*5*hit(.7,1,1.85):0),y,opening?389:382,.04*sin(u*2.8),1+(prep?.08*sin(t*3):0));
 sp('stack',x-230,637,257,0,1);sp('stack',1114,614,324,0,1);sp('paper',470,595,119,.09);
 if(opening){
 g(833,263,-.056,1+.01*sin(u*2));
 title('陈陈老师',0,-80,78,'#fff4be');title('辞职养猪记',0,34,107,'#ffbf3f');
 end();stars(840,236,342,154,7,48);
 g(654,615);rect(-194,-34,388,68,pine,36);txt('点击画面，开始批作业',0,-1,30,milk);end()
 }else{
 if(n===2&&t>.8)sp('sweat',413,325+sin(u*4)*9,62*pop(.81));
 let flip=n===2?hit(0,.22,.52):0;
 let z=n===1?pop(0,.69):1;g(mix(508,846,entry),mix(600,356,entry),-.035+.07*flip,z*(1-.86*flip),z);
 picture('paper',0,0,759,541);
 let formula=n===1?'8＋7＝14':n===2&&t<.22?'8＋7＝14':n===2?'6×7＝67':'1＋1＝11';
 if(!prep||t>.71){
 txt(formula,0,-66,79,'#133d63',6,'#fff2d2');
 if(!prep){
 let p=part(n===1?1.11:1.46,n===1?1.83:2.78),d=n===1?54:88;
 g(125,92,.07);
 let ax=mix(-d,d,min(1,p*2)),bx=mix(d,-d,max(0,p*2-1));
 if(p>0)line(-d,-d,ax,ax,13,hot);
 if(p>.5)line(d,-d,bx,-bx,13,hot);
 if(p<1&&p>0)sp('pen',(p<=.5?ax:bx)+51,(p<=.5?ax:-bx)-60,138,-.16);
 end()
 }}
 end()}
 end();end()
}
function classroom(){
 if(n<3||n===3&&t<1.25){grading();return}
 if(n===3){
 if(t<2.32){
 room();let z=1+e(1.25,1.55)*.24;
 g(640,360,0,z);picture('paper',0,0,1060,674);
 txt('1＋1＝',-150,-11,112,pine,7,milk);
 g(211,0,-.095,1+pop(1.57)*.89);
 txt('11',0,0,127,hot,10,milk);end();end();return}
 if(t<4.1){
 room();g();alpha(e(2.43,3));rays(648,360,'#be2534','#f55722');end()
 g();shake(10*hit(2.32,2.5,3)+6*hit(3,3.45,4.15));
 actor('shock',640,1000,997+98*pop(2.32,.34),.02*sin(45*t),1);
 sp('angry',847,181,115*pop(2.78));floating('smoke',372,249,211,1.21);floating('smoke',869,259,232,1.4);
 end();return}
 let crash=4.7,q=part(crash,6.48),smash=hit(4.56,4.75,5.14);
 g();shake(22*smash);rays(401,342,'#bd2525','#f05627');
 for(let i=0;i<6;i++)sp('fire',75+116*i,654,388+60*sin(u*7+i));
 desk(641,503+smash*22,1274);
 actor(t<crash?'hair':'slam',345,559+smash*34,450-.1*45*smash,.025*sin(u*5),1+hit(4.13,4.5,4.7)*.19-.16*smash);
 sp('stack',1115+410*q,555-436*sin(q*PI)+q*470,302,4*q,1);
 sp('pen',533+690*q,597-577*sin(q*PI)+350*q,162,16*q);
 spray('page',678,584,crash,1.7,15,890,614,183);
 if(t>=4.94&&t<6.65)say(['这数学老师','谁爱当谁当！'],935,249,4.94,66,-1,true,-.04);
 if(t>=6.65){g(935,300,.086,pop(6.65,.4));title('我不干了！',0,0,96,'#ffed92');end()}
 end();return
 }
 if(t<3.1){
 room();desk(332,501+e(1.45,2)*390,951);
 sp('stack',97,609+e(1.45,2)*390,208,0,1);
 if(t<1.84)actor(t<.98?'toss':'cool',410,543,435,-.08*hit(0,.33,.6),1+.08*sin(t*11));
 else travel('go',403+e(1.84,3.1)*740,648,447,t);
 let p=part(0,1.44);sp('book',490+961*p,466-506*sin(PI*p)+p*222,184,p*10);
 if(t<1.84)sp('case',676,911-465*pop(.57,.66),197,.12);
 if(t>1&&t<1.85)stars(396,295,206,151,6,46);
 if(t<2.2)say(['我要回老家','养猪！'],935,202,.96,63,-.93,false,.04);
 for(let i=0;i<7;i++){let r=part(.23+i*.08,3.51+i*.17);sp('page',674+sin(i*9.4+r*6)*667,-120+1000*r,92,r*6+i)}
 }else{
 sky('country');let stride=e(3.1,4.6);travel('run',-120+stride*1060,622,249,t);leaves(12);if(t>4.08)say('出发！',1012,267,4.08,60,-.61,false,-.043);iris(3.1,.34)
 }}
function pasture(){
 if(n===5){
 let p=e(0,2.58),landing=hit(2,2.22,2.56);
 g();shake(6*landing);sky('farm',0,1+.05*p);
 for(let i=0;i<5;i++){
 let x=650*p-112-i*137;
 if(p<1)running(x,552+i*22,83+i*9,t+i*.2,true);
 else pig(x,552+i*22,84+i*9,i===3?'eat':i%2?'face':'pig',0,1,true)
 }
 let x=-132+p*914;
 if(t<2.58)travel('step',x,635,346,t);else{shade(x,640,105);actor('proud',x,633,366,.03,1+.08*hit(2.53,2.68,2.97))}
 let q=pop(1.45,.91);
 if(q>0){g(372,(-192+366*q),-.035,1,1-.11*landing);
 picture('sign',0,0,682,258);txt('陈陈老师的快乐养猪场',0,3,52,'#582918',5,'#ffdc86');end()}
 spray('dust',360,311,2.01,.92,12,418,96,131);
 leaves();say(['终于不用跟数学','打交道了！'],982,135,2.78,47,-.64);end()
 }else{
 sky('dream');let r=e(0,.89);
 for(let i=0;i<6;i++)running(1480-((t*278+i*317)%1840),521+30*(i%3),93,t+i);
 shade(542,650,223);actor((u%3.5)<1?'sip':'relax',534,650,413,.087*sin(u*3));
 for(let i=0;i<7;i++)sp('bag',912+i%4*84,659-floor(i/4)*85,156*pop(.25+i*.31),i%2?.16:-.23,1);
 for(let i=0;i<34;i++){let f=(u*.64+rand(i))%1;
 let x=i%2?rand(i+78)*275:874+rand(i+33)*395;
 picture('coin',x,f*884-89,58*(.1+abs(sin(u*5+i))),60,u+i)}
 stars(498,367,260,202);say('这才是生活啊！',712,136,.73,57,-.84,false,-.05);iris(0,.53,'#fff7bf');
 let dark=e(3.67,4.5);if(dark){g();alpha(dark);tint('#153644');end();if(dark>.32){idx=0;g(640,360,0,pop(3.97,.55));title('一个月后……',0,0,86,'#ffdb7b');end()}}
 }}
function truck(x,y,w,ride,tilt=0,driver=true,load=false){
 g(x,y,tilt,w/1000);shade(0,-2,484,36);
 for(let off of [-263,296])picture('wheel',off,-65,131,131,ride);
 if(!load)rect(-82,-328,535,186,'#84502e',8);
 if(load)for(let i=0;i<7;i++)pig(-41+i*80,-309,127+9*sin(i),'face',.03,1,false,false);
 picture('truck',0,-224,1000,320);
 if(driver){g();c.beginPath();c.roundRect(-212,-337,75,76,7);c.clip();sp('drive',-177,-258,154);end()}
 end()
}
function herd(y=515,count=100){
 for(let i=0;i<count;i++){let row=floor(i/20);pig(15+(i%20)*67+(row%2)*29,y+row*34,62+row*9,(i%7===0?'face':'pig'),.012,1,i%2===0)}
}
function business(){
 let first=n===7;sky('farm',0,1.034);herd(360);
 let progress=first?e(.18,2.47):1,brake=first?hit(1.93,2.32,2.75):0;
 let x=1677-722*progress;
 truck(x,555+(first?3*sin(t*29)*(1-progress):0),742,-progress*14,-.049*brake,first&&t<2.42);
 if(first)spray('dust',1102,564,1.82,1.51,13,340,110,150);
 let bX=first?721+132*e(2.46,3.18):854,bY=first?mix(452,660,e(2.46,3.16))-92*hit(2.46,2.75,3.16):660;
 if(!first||t>2.43){
 shade(bX,656,122);actor(first?(t<3.14?'out':t<3.78?'shades':'boss'):n===8?'order':n===9?'ask':'hmm',bX,bY,first?mix(137,332,e(2.44,3.12)):332,.02*sin(u*5),1-(first?.09*hit(3.12,3.19,3.48):0))
 }
 let happy=(first&&t>=4.96)||n===8||n===9&&t<1.9;
 let pose=happy?'rich':n===9?'panic':n===10?(t<1.42?'show':'point'):'wave';
 let a=happy&&first?hit(4.96,5.25,5.77):0;
 shade(324,650,100);actor(pose,324,651-a*85,382+a*36,.021*sin(5*u),1+.06*a);
 if(happy){stars(316,423,174,152,8,42);for(let i=0;i<6;i++)sp('coin',302+cos(u*2+i)*206,430+sin(u*2+i)*150,47,u*5)}
 if(first){
 if(t<4.98)say(['老板！你这100头猪，','我全要了！'],852,145,3.22,51,.09,true);
 else say('老板大气！',368,119,4.98,69,-.47,false,-.05);iris(0,.5)
 }else if(n===8){
 if(t<1.84)say('不过，你得先告诉我……',737,150,.06,53,.42);
 else say('这些猪每头有多重？',772,143,1.85,58,.39)
 }else if(n===9){
 if(t<2.99){say(['100头加起来','一共有多重？'],683,117,0,49,.78);say('我好安排车来拉！',1040,258,1.48,37,-.72)}
 else {sp('sweat',166,418+16*sin(u*3),64,.16);say(['怎么听着……','有点像数学题？'],467,145,3.12,56,-.37,false,-.03)}
 }else{
 if(t<1.39)say('这还不简单？',399,146,0,58,-.56);
 else say(['小猪们，排好队，','一个一个上！'],496,138,1.42,54,-.59);
 if(t>2.6){idx=0;sky('weigh');queue(e(2.61,3.69),100);actor('point',218,637,348);iris(2.6,.4)}
 }
}

// A single line folds back and forth through the pen. The nearest pig is first.
function queue(q,count=100,turn=0){
 for(let i=count-1;i>=0;i--){
 let row=i<7?0:i<16?1:i<28?2:i<42?3:i<59?4:i<78?5:6;
 let start=[0,7,16,28,42,59,78][row],width=[7,9,12,14,17,19,22][row];
 let h=[129,105,90,75,64,55,45][row];
 let v=(i-start)/(width-1);if(row%2)v=1-v;
 let x=mix(374-row*26,1184,v),y=[656,560,487,422,368,323,285][row];
 let z=clamp(q*1.4-rand(i)*.4);
 let look=turn>0&&(turn*1.35>.29*rand(i)+.6*row/6);
 pig(mix(rand(i+90)*1280,x,z),mix(rand(i+62)*256+358,y,z),h,look?(turn>.74&&turn<.93?'blink':'face'):'pig',0,1,row%2===1&&!look)
 }}
const masses=[1,3,5,7,9,11];
function weighing(){
 sky('weigh');let bad=n===17,i=n-11,x=0,y=0,k='pig',b=1,h=142+11*i;
 let landing=1.17,down=hit(1.11,1.23,1.52);
 if(bad&&t>=1.5&&t<2.83)shake(4.2);
 // Scale and electronic head
 shade(429,618,227,37);
 picture('scale',434,557+14*down,462,173-11*down);
 picture('meter',195,349,316,201);
 let readout=t<1.2?'0':t<1.69?String(1+floor((t*36)%9)):String(masses[i]);
 if(bad&&t>=1.2)readout=t<1.98?'？？？':t<2.78?'ERROR':'';
 if(readout){
 let v=bad&&t>=1.2;
 if(v&&floor(t*12)%2){rect(85,280,220,89,'#872c22',13)}
 txt(readout+(v?'':' kg'),195,329,v?56:59,v?'#ff9876':'#98ffe2');
 }
 if(!bad||t<2.74){
 g(965,204);picture('board',0,0,595,347);
 txt('体重记录（公斤）',0,-70,38,'#75512e');
 for(let j=0;j<6;j++){
 let dx=-188+69*j;
 if(j<i||(j===i&&t>=2.3))txt(String(masses[j]),dx,17,56,pine);
 else txt('·',dx,16,32,'#bb8956')
 }
 if(i>=5&&t>=2.31||bad)txt('…',210,18,37,'#945d2c');
 end()
 }
 for(let j=5;j>=1;j--){
 let xj=617+j*149-32*e(0,.8),yj=580-j*19;
 pig(xj,yj,156-j*8,j===2?'face':'pig',0,1);
 }
 let step=part(.61,landing);
 x=t<.61?mix(984,688,e(0,.55)):mix(688,439,step);
 y=586-70*step-226*sin(PI*step)+12*down;
 if(i&&t<.51)running(439-705*part(0,.51),514+77*t,h*.86,t);
 if(t<.42)running(x,y,h*.8,t);
 else{
 k=t<.61?'bend':t<1.17?'jump':t<1.29?'squish':bad&&t>2.85?'tilt':t>1.53?'face':'pig';
 b=1-.19*hit(.42,.56,.66)+.19*hit(.59,.71,.95)-.17*down;
 pig(x,y,h,k,0,b,false,false)
 }
 if(!bad){
 let showNote=i?1:e(1.65,2.26);if(showNote>0)actor('note',89,1090-284*showNote,351,.067+.048*sin(u*7));
 let f=e(1.72,2.3);
 if(f>0&&f<1)txt(String(masses[i]),mix(195,777+69*i,f),mix(276,221,f)-164*sin(f*PI),60+23*sin(f*PI),hot,9,milk);
 if(t>2.23&&playing)stars(777+69*i,220,42,41,4,26);
 }else{
 if(t>=1.62&&t<3.19){
 for(let a=0;a<6;a++){let dir=a*1.047+sin(t*6)*.14;sp('bolt',193+cos(dir)*166,333+sin(dir)*115,82+sin(t*53+a)*28,dir)}
 sp('bam',206,343,402*hit(2.64,2.84,3.19),.17)
 }
 spray('nut',201,335,2.74,1,13,430,370,66);
 if(t>2.78){floating('smoke',162,282,264,.79);spray('smoke',196,288,2.8,1.58,6,141,245,135)}
 if(t>2.74){
 g(844,154,-.047,pop(2.79));title('电子秤已损坏！',0,0,71,'#fff4b3');end();
 g(509,244,.122,pop(3.11));txt('？',0,0,136,hot,12,milk);end()
 }
 }
 if(n===11&&t<.36){if(t<.23)idx=0;iris(0,.36,'#fff4d5')}
}
function crisis(){
 let zoom=1-e(1.24,3.14);
 if(n===18){
 if(t<4.24){
 g(-248*zoom,-610*zoom,0,1+1.5*zoom);
 sky('weigh');queue(1,94,e(1.73,3.32));actor('wait',1087,328,185);
 shade(207,640,90);
 actor(t<1.38?'stare':'panic',206+(t>2.28?sin(u*54)*4:0),643,339,-.04*hit(1,1.53,1.9),1);
 if(t>2.42)floating('sweat',327,548,202,.9);
 end();
 if(t>1.08&&t<3.7)sp('crow',1310-part(1.08,3.7)*1540,94+19*sin(t*13),86,.18*sin(t*25));
 g();alpha(e(2.94,4.25)*.74);tint('#626176');end()
 }else{
 let z=e(4.25,5.28);
 rays(641,360,'#392d62','#72517c',.07*u);
 g();alpha(.96);for(let i=0;i<17;i++)sp('cloud',i*94-89,696+sin(i+u)*39,226);end();
 let a=hit(4.24,4.45,4.83)+hit(5.32,5.56,5.86)+hit(6.55,6.78,7.22);
 g();shake(14*a);
 shade(640,673,212);
 let size=681-239*z+22*a;
 actor('knees',641,666,size,.026*sin(t*14),1+.076*sin(t*19)*a);
 if(t<5.38){g(292,206,-.155,pop(4.25));title('为什么！！！',0,0,75,'#ffe476');end()}
 else if(t<6.58){g(638,121,-.04,pop(5.37));title('我都已经养猪了！',0,0,97,'#fff5c5');end()}
 else {g(640,112,.01,pop(6.56));title('为什么还是逃不掉数学啊！！！',0,0,78,'#ffcb3c');end()}
 let p=e(6.74,8.24);g();alpha(p*.76);sp('spirit',765+203*p,459-202*p,149+sin(u*4)*8,.13*sin(u*2));end()
 for(let dir of [-1,1])for(let i=0;i<7;i++){let q=(u*1.25+i/7)%1;g();alpha(1-q);sp('sweat',640+dir*(143+404*q),382-375*q+659*q*q,51,dir*1.31);end()}
 end()
 }}else{
 sky('weigh');queue(1,94,1);
 let p=pop(.3,.68);shade(406,685,168);
 actor(t<.33?'knees':t<.87?'wave':'please',409,683,386+113*p,.025*sin(u*4),1-.13*hit(.1,.31,.55));
 spray('dust',388,647,.3,.84,8,233,120,81);
 say(['同学们，','救救陈陈老师吧！'],882,181,1.07,57,-1,false,.052);
 iris(0,.31)
 }}
function challenge(){
 sky('weigh');
 if(n<22){
 let ten=n===21;
 g(640,405,0,ten?1:pop(0,.54));picture('board',0,0,1242,586);
 let right=ten?1064:1053;
 for(let i=0;i<7;i++){
 let x=i===6?right:mix(196,ten?816:909,i/5);
 let start=ten?(i===6?.72:-.6):.28+i*.235;
 let z=pop(start);if(z<=0)continue;
 g(x-640,-54,0,z);let j=i===6&&ten?10:i+1;
 txt('第'+j+'头',0,-83,30,'#74431c');
 pig(0,49,88+i*3,i===6?'tilt':i%2?'face':'pig',0,1,i%2===0,false);
 txt(i<6?masses[i]+'公斤':'？',0,97,i<6?33:72,i===6?hot:pine);end()
 }
 if(ten)txt('…',941-640,36,52,ink);
 end()
 if(ten){
 for(let i=0;i<3;i++){g();alpha(e(.09*i,.37+.09*i)*.56);pig(891+39*i,376,32,'pig',0,1,true,false);end()}
 txt('那第10头呢？',640,84,69,ink,11,milk)
 }else if(t>1.88){
 txt('如果后面的小猪也按照这个规律排列，',640,52,43,ink,9,milk);
 txt('第7头小猪有多重？',640,118,58,hot,9,milk)
 }
 }else{
 if(t<1.8){
 sky('weigh',0,1.12);
 for(let j=0;j<4;j++)for(let i=0;i<11;i++){let h=72+42*j;let x=((2600*t+183*i+j*170)%1996)-300;pig(x,347+j*120,h,'pig',0,1,false)}
 return
 }
 let q=pop(1.75,.75),turn=e(2.55,3.18),last=turn>.53;
 g(640,622,0,q*(1-.39*sin(PI*turn)),q);shade(0,-15,208);pig(0,0,348,last?'face':'pig',.037*sin(u*3),1,false,false);end();
 if(t>2.43){g(648,205,-.036,pop(2.47));rect(-133,-41,266,82,hot,34);txt('第100头',0,-3,50,milk);end()}
 if(t>3.08){
 txt('第100头小猪有多重？',640,82,83,ink,14,milk);
 stars(649,385,238,183,8,42)
 }
 let a=pop(3.66,.59);
 if(a>0){actor('please',1114,971-150*a,396,-.145);say(['总不能让我','一个一个往后加吧？'],1043,318,3.99,37,.4,false,.052)}
 if(t>=3.22){rect(74,609,935,85,'#113f40',28);txt('1、3、5、7、9、11、……、？',539,652,51,'#ffefb4')}
 }
}
function finale(){
 if(t<12.9){
 sky('farm');
 if(t<3.35)truck(971-e(0,3.2)*1530,485,802,-t*10,0,true,true);
 let chair=t<2?'relax':t<3.35?'sip':t<8.13?'phone':t<8.74?'fling':'return';
 let x=t<8.13?416:468;
 shade(x,652,152);
 actor(chair,x,650,chair==='return'?416:361,(t<3.35?.072*sin(t*4):.02*sin(t*10)),1+.055*hit(3.21,3.4,3.73));
 if(t>3.29&&t<4.49)for(let i=0;i<3;i++)sp('bolt',520+i*31,297+sin(t*40+i)*13,46,i*.16);
 if(t>3.9&&t<7.77)say(['喂，陈陈老师，','你还回来教数学吗？'],825,144,3.9,49,-1);
 if(t>6.01)for(let j=0;j<4;j++)sp('ledger',783+(j%2)*193,650-floor(j/2)*127,194*pop(6.03+j*.2),j%2?.06:-.04,1);
 if(t>6.67&&t<8.06){txt('a×b',751,311,44,ink,6,milk,-.08);txt('S＝πr²',969,287,42,ink,6,milk,.11)}
 if(t>=8.13&&t<9.21){let p=part(8.13,9.2);sp('hat',458-649*p,338-304*sin(PI*p),166,-p*9)}
 if(t>=8.65&&t<9.52){g(689,200,-.062,pop(8.68));title('回！',0,0,141);end()}
 if(t>=9.52)say(['养猪要学的数学','比教数学还多！'],832,153,9.52,58,-.82,true);
 iris(0,.42)
 }else{
 sky('country');leaves();let p=e(12.88,15.82);
 if(t<15.51)travel('run',-199+1160*p,614,311,t);
 else actor('return',961,614,316,0,1+.04*sin(t*7));
 if(t>15.34){
 g(627,150,-.04,pop(15.4,.51));title('陈陈老师，重返讲台！',0,0,86);end();
 if(t>16.78){g(454,425,0,pop(16.77));rect(-388,-58,776,116,pine,31);txt('数学，原来就藏在生活里。',0,-1,52,milk);end()}
 }
 iris(12.9,.44)
 }
}
