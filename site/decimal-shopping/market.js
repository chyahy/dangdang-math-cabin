'use strict';
function market(){
 if(!n)return poster();
 if(n<4)return outside();
 if(n<10)return shopping();
 if(n<19)return checkout();
 if(n<25)return disaster();
 if(n<28)return compare();
 askPrice()
}
function leaves(){
 for(let i=0;i<6;i++){let q=(u*.058+rnd(i+9))%1;
 sp('leaf',1285-1340*q,62+493*rnd(i+19)+69*sin(q*12+i),17+10*rnd(i),u*1.3+i)}
}
function poster(){
 bg('street',1.04);leaves();
 fill(grad(0,680,'#3a18321a','#38112129'));
 shade(211,674,168);actor('deal',190,671,458,.025*sin(u*2));
 shade(1092,677,168);kitty('hello',1084,673,380,.023*sin(u*2.3));
 g(647,193,-.055,1+.009*sin(u*2));title('陈陈老师的',0,-93,87,'#fff4ab');
 title('天价购物之旅',0,34,115,'#ffbc42',0,794);end();
 stars(661,156,445,138,9,54);
 for(let [i,k] of items.entries())sp(k,458+i*121,423+11*sin(2*u+i),108+12*sin(i),.19*sin(1.73*u+i));
 ribbon('点击画面，开始购物',650,570,414,80,teal,milk,36);
 txt('按 1 或 2 选章，底部可唤出控制栏',649,647,25,milk,6,ink)
}
function outside(){
 if(n===1){
 let f=e(0,1.68);bg('street',1+.067*f);leaves();
 let x=550-f*245,h=243+f*316;shade(x,582+f*91,h*.26);
 let stride=sin(PI*t*5.6);
 actor(t<1.64?('walk'+(stride>0?1:2)):t<2.46?'hair':'chen',x,582+91*f-(t<1.64?abs(stride)*17:0),h,t<1.64?.047*stride:-.04*hit(1.6,1.8,2.43),1-.075*hit(1.57,1.68,1.9));
 if(t>2.27)sp('spark',380,259,89*hit(2.29,2.53,3.02));
 say(['同学们，今天陈陈老师','心情特别好！'],853,278,1.78,59,-1,false,734);
 iris(0)
 }else if(n===2){
 rays(329,385);let a=hit(.03,.24,.7);
 shower(0,2.4,true);g();shake(7*a);
 actor(t<.22?'chen':'deal',335,686,556+58*a,.09*hit(.04,.14,.32)-.068*a,1-.14*hit(0,.16,.3)+.12*hit(.2,.32,.57));
 if(t<.32)sp('card',462-t*910,444+41*cos(15*t),122*pop(.05,.17),-t*9);
 end();stars(268,439,202,171);
 say(['决定自掏腰包，','请大家吃零食！'],869,267,.5,63,-1);
 }else if(t<3.13){
 rays(381,231);shower(0,3,true);let z=e(0,1.91);g();shake(11*hit(1.89,2.05,2.41));
 actor('high',302,689+z*105,576+z*171,.04*sin(t*2));
 stars(203,131,156,93);
 title('预算高达……',855,207,83,milk,-.058);
 if(t>=1.91){g(884,432,-.09,pop(1.92,.41));title('20元！',0,0,200,'#ec3f22',0,692);end()}end()
 }else{
 let q=e(3.13,3.52);bg('street',1+.38*(1-q));
 actor('oops',640,625,626-q*313,-.034);
 for(let i=0;i<3;i++){let f=part(3.27+.22*i,5.53+.22*i);sp('crow',1390-1570*f,178+i*44+15*sin(t*12+i),81+i*5,.12*sin(t*18))}
 let p=part(3.26,6.4);sp('leaf',823+70*sin(p*10),20+p*633,44,p*8);
 txt('20 元……',902,363,48,ink,7,milk)
 }}
function shopping(){
 let i=min(3,n-4),moving=n<=7,q=moving?e(0,.84):1,d=(i+q)*324;
 for(let j=0;j<2;j++)pic('aisle',640-(d%1280)+1280*j,360,1281,720);
 fill('#24102e20');for(let j=0;j<4;j++)sp('spark',((j*523+2600-d*1.62)%1640)-130,78+j%2*32,38);
 let roll=moving&&t<.74,step=sin(t*14.7),p=part(1.67,2.35),land=moving?hit(2.31,2.42,2.81):0;
 let x=288-81*(1-q),y=666;
 shade(446,668,335);
 actor(roll?(step>0?'push1':'push2'):moving&&t<1.5?'reach':moving?'chen':n===8?'hair':'chen',x,y-(roll?abs(step)*11:0),488,.023*sin(u*3),1+.034*land);
 g(x+241,670+(roll?3*sin(t*44):0),-.052*land,1+.024*land,1-.067*land);
 for(let j=0;j<(moving?i:4);j++)sp(items[j],-56+56*j,-206+(j%2)*20,119,[-.34,.15,-.09,.33][j]);
 pic('cart',0,0,361,292,0,.5,1);
 if(moving&&p===1)sp(items[i],-56+i*56,-206+(i%2)*20,119,[-.34,.15,-.09,.33][i]);end();
 if(moving){
 let z=pop(.52,.52),x0=884;
 if(z>0&&p<1){let px=mix(x0,473+56*i,p),py=mix(311,464+20*(i%2),p)-192*sin(PI*p);
 if(t<1.69){g(px,py,0,z);oval(0,0,154,153,'#fff4c7df',ink,6);stars(0,0,165,144,8);end()}
 sp(items[i],px,py,z*mix(238,119,p),-.18+T*p)}
 if(t>.6){g(934,554,-.041,pop(.62));box(-244,-64,488,128,28,milk,ink,7);txt(goods[i],-120,0,52,teal);txt(prices[i]+'元',98,0,71,red);end()}
 if(t>2.26)stars(534,465,178,141,6,47);
 if(n===4)iris(0,.38)
 }else if(n===8)say(['凭借我多年的','数学教学经验……'],855,208,.18,58,-1);
 else{stars(262,277,141,128);say(['这些东西绝对','不会超过20块钱！'],842,204,.18,62,-1,true)}
}
function desk(y=540){
 box(-15,y,1310,800-y,0,grad(y,720-y,'#227964','#0e4648'),ink,6);
 for(let x=32;x<1240;x+=221)box(x,y+58,196,158,16,null,'#ffdfa450',4);
 box(-16,y-23,1312,56,16,grad(y-23,55,'#fff1b1','#eb924e'),ink,6);
 line(0,y+4,1280,y+4,4,'#ae5b35')
}
function monitor(x,y,w,h){
 box(x+7,y+11,w,h,36,'#0d2533',ink,6);
 box(x,y,w,h,36,grad(y,h,'#7bd7b5','#247373'),ink,6);
 box(x+18,y+18,w-36,h-36,22,'#fffbee','#16353b',5)
}
const slaps=[.45,1.63,2.52,3.12];
function tillScreen(){
 monitor(295,52,577,510);
 txt('商品明细',589,117,41,teal);
 line(345,156,826,156,3,'#cdae82');
 for(let i=0;i<4;i++){
 let a=.5+i*.97;if(n===11&&t<a)continue;
 let y=211+92*i,x=687,swat=n===15,delta=t-slaps[i],s=n===11?pop(a,.29):1;
 let close=swat?e(.03,.27,delta):n>15?1:0;
 g(588,y,0,s);
 sp(items[i],-208,0,68,-.1);txt(goods[i],-90,0,43,ink);txt('元',200,0,36,teal);
 let dx=32-13*close;txt(prices[i][0],99-dx,0,59,ink);txt(prices[i][2],99+dx,0,59,ink);
 if(n<15||swat&&delta<0){let f=n===14||n===13&&t>.82;dot(99+(f?sin(u*10+i)*4:0),17-(f?abs(sin(u*6+i))*10:0),7)}
 end()
 }
}
function flyDots(){
 for(let i=0;i<4;i++){
 let dt=t-slaps[i];if(dt<0)continue;
 let p=part(0,.86,dt),q=part(.86,1.21,dt),j=part(1.21,1.36,dt),x=mix(687,[265,411,567,738][i],p)+(q+j)*12;
 let y=mix(228+92*i,635,p)-190*sin(p*PI)-95*sin(q*PI)-27*sin(j*PI);
 dot(x,y,8+10*e(0,.19,dt),true,dt<1.36?p*T*2+q*T:.16*sin(u*4+i))
 }}
function swat(){
 let best=0,pick=0;for(let [i,start] of slaps.entries()){let a=hit(start-.23,start,start+.29);if(a>best){best=a;pick=i}}
 return [best,pick]
}
function arm(x,y,tx,ty,width=139){
 let distance=Math.hypot(tx-x,ty-y),r=Math.atan2(y-ty,x-tx);
 g(x,y,r);pic('paw',0,0,distance+width*.44,width,0,1,.5);end()
}
function checkout(){
 if(n===10||n===18){
 bg('till');actor(n===10?'chen':t<.37?'deal':'pay',307,690,491,.023*sin(u*3));kitty(n===10?'hello':t<.8?'cat':'type',957,621,438,.033*sin(u*4));
 desk(528);sp('pos',659,461,253);sp('printer',1098,500,148);
 if(n===10){say('您好，欢迎光临！',777,97,.25,57,.81);iris(0)}
 else{let p=e(.39,1.07);if(t>.32&&t<1.25)sp('card',494+208*p,355+47*p,72,.43*p);
 if(t>1.07){g(621,148,-.034,pop(1.1));ribbon('支付成功',0,0,494,131,'#147257',milk,79);end();stars(638,147,263,93)}}
 return}
 let [k,index]=n===15?swat():[0,0],zoom=n===13?hit(.01,1.45,2.23):0;
 bg('till',1.04);g();shake(9*k);
 g(1023,315,0,1+zoom*1.47);c.translate(-1023,-315);
 actor(n===11?'chen':'vanity',157,626,408,.05*sin(u*2));desk(558);
 let which=['scan','type','eyes','crouch',['left','right','both','left'][index],'lick','smug'][n-11];
 if(n===13&&t<.44)which='huh';if(n===15&&k===0)which=t>3.45?'lick':'crouch';
 let wig=n===14?sin(u*13)*.06:0;
 kitty(which,1063-k*62,563-69*k,which==='crouch'?296:405,wig+.04*sin(4*u)-k*.16,1+wig*.64+.08*k);
 sp('pos',1091,562,193);tillScreen();
 if(n===11){
 let j=min(3,floor(t/.97)),f=part(j*.97,j*.97+.94);
 if(t<3.88){sp(items[j],841+f*193,567-70*sin(f*PI),135,.52*f);if(f>.38&&f<.61)line(913,445,944,550,7,'#ff3925')}
 }else if(n===12)say(['今天好像','又帅了一点。'],160,126,.2,37,-.1);
 else if(n===14)say(['这里怎么有','四只小黑虫？'],1059,119,.13,41,-.1);
 else if(n===15){
 if(k>0){let sy=228+92*index;arm(1152,380+index*22,mix(985,684,k),mix(404,sy,k),108);sp('bam',687,sy,127*hit(slaps[index]-.035,slaps[index],slaps[index]+.21))}
 flyDots()
 }else if(n>=16){
 dot(965,617-7*sin(u*3.3),19,true,-.17);
 if(n===16)say('搞定！',1049,103,.14,64,.13);
 else{g(604,623,0,pop(.21));ribbon('22＋44＋56＋78＝200',0,0,760,89,teal,milk,59);end()}
 }
 end();if(n===13)say('嗯？',n===13?868:770,101,.45,65,.6);end()
}
function disaster(){
 if(n===19){
 if(t<.83){bg('till');actor(t<.28?'pay':'sweatman',238,649,417);let z=pop(.02,.33)+e(.35,.83)*.39;g(800,326,-.019,z);monitor(-337,-177,674,354);txt('支付成功',0,-79,58,teal);txt('－200.00元',0,40,111,red,0,milk,596);end();return}
 let q=e(.85,1.73);rays(410,301,'#d63428','#f78543');
 g();shake(hit(.8,1.08,1.49)*18);c.filter='grayscale('+e(1.27,2.4)*100+'%)';
 actor(t<1.1?'stare':'crack',393,988-300*q,1154-644*q,-.04*hit(1.42,1.82,2.45));end();
 let p=e(1.24,2.5);sp('card',593+108*p,409+245*p,81,3*p);g();fade(.78*e(1.62,2.32));sp('ghost',521+91*e(1.7,3.64),317-218*e(1.7,3.64),164,.12*sin(u*4));end();
 if(t>=1.54){g(911,271,-.053,pop(1.54));title('多少？！',0,0,121,milk);end();ribbon('－200.00元',932,464,467,108,milk,red,74)}
 }else if(n===20){
 rays(360,330,'#992036','#e23329');g();shake(17*hit(0,.22,.83));actor('head',319,713,633,.082*sin(t*16)*hit(0,.4,1));g(924,307,-.1,pop(0));title('200？！',0,0,164,gold,0,578);end();end()
 }else if(n<23){
 if(n===21)bg('till');else rays(289,337,'#35194a','#794366');g();shake(n===22?11*hit(.05,.24,.66):0);
 shade(301,671,172);actor('knees',310,671,505,.029*sin(u*6),1+.059*sin(t*18)*hit(0,.35,1));
 if(n===21)say('我买的是巧克力……',843,242,.05,53,-1);
 else{g(886,281,-.064,pop(.04));title('还是巧克力',0,-58,101,milk);title('工厂啊？！',0,93,129,gold);end();for(let side of [-1,1])for(let i=0;i<6;i++){
 let q=(u*1.2+i/6)%1;g();fade(1-q);sp('sweat',306+side*(105+228*q),321-324*q+603*q*q,44,side*1.11);end()}}
 end()
 }else if(n===23){
 bg('till',1.37);kitty('tilt',655,803,610,-.18*hit(.12,.72,1.6));desk(651);
 g(525,118,-.21,pop(.19));txt('？',0,0,135,red,11,milk);end();say('喵？',980,217,.56,77,-1)
 }else{
 bg('till');shade(352,676,169);actor('beg',352,679,501,.034*sin(4*u));say(['同学们，','救救陈陈老师吧！'],840,202,.12,62,-1)
 }}
function receipt(x,label,right=false){
 g(x,354,0,1);box(-231,-239,470,498,25,'#431e345d');box(-235,-258,470,506,23,'#fffcef',ink,5);
 for(let z=-204;z<=204;z+=34)mark(z,244,8,'#dfbf89');
 txt(label,0,-197,49,teal);line(-199,-149,199,-149,3,'#c89857');
 for(let i=0;i<4;i++){
 let y=-94+83*i;sp(items[i],-179,y,62);txt(goods[i],-69,y,36,ink);
 let f=right?(n===25?0:e(.13+i*.19,1.08+i*.19)):1;
 let d=16+13*f;
 txt(prices[i][0],89-d,y,52);txt(prices[i][2],89+d,y,52);txt('元',175,y,35);
 if(f>0){let tx=(i%2===0?-1:1)*(475+120*i)*(1-f),ty=(i<2?-480:410)*(1-f)-128*abs(sin(PI*f*2))*(1-f);
 dot(89+tx,y+15+ty,6+(1-f)*14,f<.85,10*f)}
 }
 end()
}
function compare(){
 if(n===27){
 rays(648,324,'#ffb643','#ffdc79',.1);
 let f=e(.06,.88);
 for(let i=0;i<4;i++)if(t<.9)dot(mix(1024,445+i*130,f),mix(308+83*i,331,f)-169*sin(PI*f+i*.42),15+22*f,true,5*f);
 if(t>.84){
 g(640,303,-.045,pop(.84,.55));title('一点都不能少',0,0,148,'#fffbe0');end();
 let q=part(.92,1.98);dot(404,186-106*abs(sin(q*PI*2))*(1-q),29,true,.12*sin(u*3));stars(625,295,550,145,12);
 ribbon('小数加减法的简便计算',640,489,571,81,teal,milk,42);
 actor('chen',176,854,447,-.09);kitty('tilt',1102,827,385,.13)
 }return}
 bg('till',1.08);fill('#16344366');
 if(n===25)say('到底是哪里出了问题？',640,54,.05,40,0);
 let q=n===25?pop(.38,.58):1;
 g(640,365,0,q);c.translate(-640,-332);receipt(339,'原始价格');receipt(935,n===26?'修正后的价格':'实际结算',true);end();
 if(n===26&&t>1.57){
 let p=hit(1.59,2.03,2.59);
 if(p>0)arm(1399,480,1390-399*p,409,131);
 if(t>1.75){g(0,393*(1-e(1.75,2.09)+e(2.81,3.47)));actor('block',858,795,474);end();say('住手！这可不是小虫子！',608,64,1.91,43,0,true)}
 }}
function equation(){
 box(127,29,1026,218,31,milk,ink,6);
 for(let i=0;i<4;i++){sp(items[i],263+i*205,99,110);txt(prices[i],263+i*205,193,62,ink);if(i!==3)txt('＋',365+i*205,191,57,ink)}
 txt('＝？',1048,192,60,teal)
}
function askPrice(){
 bg('till');equation();
 actor(n===28?'write':n===29?'write':n===30&&t<.55?'write':n===31?'block':'stare',303,784,487,-.016);
 kitty(n===31&&t>1.19?'shades':n===30?'smug':'cat',1005,739,383,.02*sin(u*3));
 desk(641);
 if(n===28)say(['那我原本到底','应该付多少钱呢？'],669,396,.1,46,-1);
 if(n===29||n===30){
 let q=n===29?pop(.04,.58):1;g(557,597,-.035,q);box(-209,-90,418,168,11,'#fffef2','#5f3929',4);
 for(let j=0;j<3;j++)line(-160,-33+43*j,162,-33+43*j,2,'#b7d2d8');
 g(-83+14*sin(t*4),-40,-.87);box(0,-10,162,20,7,gold,ink,3);line(-14,0,-1,0,7,ink);end();end();
 if(n===30){arm(1023,565,1030-486*pop(0,.34),517,109);say('这么简单的题，还要列竖式？',692,338,.36,42,.85)}
 }else if(n===31){
 say('你行你上！',596,373,.1,59,-1,true);
 if(t>1.14)stars(977,461,159,100,6,47);
 if(t>=1.85)ribbon('进入《非整勿扰》  ›',1000,610,395,73,teal,milk,35)
 }}
