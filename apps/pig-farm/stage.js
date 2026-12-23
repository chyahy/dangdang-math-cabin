'use strict';
const $=id=>document.getElementById(id),canvas=$('film'),c=canvas.getContext('2d',{alpha:false}),ink='#382032',milk='#fff8db',hot='#cf351c',gold='#ffc536',pine='#163e42',A={};
let n=0,t=0,u=0,idx=0,playing=false,stop=false,continuous=false,ready=false;
const {sin,cos,PI,min,max,floor,abs,pow}=Math,T=2*PI;
const clamp=x=>min(1,max(x,0)),mix=(a,b,x)=>a+(b-a)*x,part=(a,b,v=t)=>clamp((v-a)/(b-a)),smooth=x=>x*x*(3-2*x),e=(a,b,v)=>smooth(part(a,b,v)),hit=(a,b,d,v)=>e(a,b,v)*(1-e(b,d,v)),rand=i=>abs(sin(i*45.23+8)*32547)%1;
function pop(a,d=.38,v=t){let p=part(a,a+d,v)-1;return 1+p*p*(2.64*p+1.64)}
function g(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function alpha(a){c.globalAlpha*=clamp(a)}
function rect(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function tint(col){c.fillStyle=col;c.fillRect(-1200,-900,3800,2600)}
function line(x,y,a,b,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function picture(k,x,y,w,h,r=0,px=.5,py=.5){if(w<=0||h<=0)return;g(x,y,r);c.drawImage(A[k],-w*px,-h*py,w,h);end()}
function sp(k,x,y,h,r=0,ay=.5){picture(k,x,y,h*A[k].width/A[k].height,h,r,.5,ay)}
function shade(x,y,w,h=w*.2){c.fillStyle='#52220642';c.beginPath();c.ellipse(x,y,w,h,0,0,T);c.fill()}
function actor(k,x,y,h,r=0,b=1,flip=false){
 let breathe=1+.009*sin(u*3.6+x*.02);
 g(x,y,r,(flip?-1:1)/Math.sqrt(b*breathe),b*breathe);sp(k,0,0,h,0,1);
 if(k==='shock'||k==='grade'||k==='please'){
 let img=A[k];g(-h*img.width/img.height/2,-h,0,h/img.height);
 if(k==='shock'){
  for(let [ex,ey] of [[141,165],[216,152]]){
   let z=1+3.1*(1-e(2.4,2.73))+.35*hit(2.75,2.83,2.97);
   g(ex,ey,0,z);c.drawImage(img,135,159,12,12,-6,-6,12,12);end()
  }
 }else{
 let blink=hit(0,.069,.17,(u+1.45)%3.51);
 if(blink)for(let [ex,ey,rx,ry,rot] of k==='grade'?[[139,191,27,22,.21],[219,203,25,21,.19]]:[[138,150,24,23,-.18],[204,141,24,22,-.11]]){
  g(ex,ey,rot);c.beginPath();c.ellipse(0,0,rx,ry,0,0,T);c.clip();c.fillStyle='#ffd3ae';c.fillRect(-rx,-ry,rx*2,ry*2*blink);
  c.beginPath();c.moveTo(-rx,-ry+ry*1.67*blink);c.quadraticCurveTo(0,-ry+ry*2.12*blink,rx,-ry+ry*1.67*blink);c.lineWidth=3.2;c.strokeStyle=ink;c.stroke();end()
 }
 }
 end()
 }
 end()
}
const letters=[];
function txt(str,x,y,size,fill=ink,border=0,stroke=milk,rot=0){
 if(!str||c.globalAlpha<.01||size<.5)return;
 let el=letters[idx];if(!el){
 el=document.createElementNS('http://www.w3.org/2000/svg','text');$('words').append(el);letters.push(el);
 el.setAttribute('text-anchor','middle');el.setAttribute('paint-order','stroke');el.setAttribute('stroke-linejoin','round');el.setAttribute('font-weight',900);
 }
 idx++;g(x,y,rot);let {a,b,c:v,d,e:X,f:Y}=c.getTransform();end();
 let at={transform:'matrix('+[a,b,v,d,X,Y].map(k=>(k/1.5).toFixed(4)).join(' ')+')',y:(size*.355).toFixed(1),'font-size':size,fill,stroke:border?stroke:'none','stroke-width':border,opacity:c.globalAlpha};
 for(let k in at)if(el.getAttribute(k)!==String(at[k]))el.setAttribute(k,at[k]);
 el.style.display='';if(el.textContent!==String(str))el.textContent=str
}
function title(s,x,y,size,col=gold,r=0){
 g(x,y,r);txt(s,0,8,size,ink,19,ink);txt(s,0,0,size,col,15,ink);txt(s,0,-1,size,col,3,'#fff3b2');end()
}
function say(lines,x,y,a,size=49,tail=0,red=false,r=0){
 let z=pop(a,.31);if(z<=0)return;
 lines=typeof lines==='string'?[lines]:lines;
 let w=max(...lines.map(l=>Array.from(l).reduce((v,k)=>v+(/[0-9A-Za-z]/.test(k)?.65:1),0)))*size+70,h=lines.length*size*1.25+42;
 g(x,y,r,z);let tx=w*tail*.36,side=Math.sign(tail);
 for(let dy of [9,0]){
 g(0,dy);let col=dy?ink:milk;rect(-w/2,-h/2,w,h,col,32);c.lineWidth=6;c.strokeStyle=ink;c.stroke();
 if(side){c.beginPath();c.moveTo(tx-30,h/2-6);c.lineTo(tx+side*48,h/2+39);c.lineTo(tx+30,h/2-6);c.fill();c.stroke();rect(tx-31,h/2-16,63,14,col)}
 end()}
 let count=Math.ceil((t-a)*25);
 lines.forEach((s,i)=>{txt(s.slice(0,max(0,count)),0,(i-(lines.length-1)/2)*size*1.25,size,red?hot:ink);count-=s.length});
 end()
}
function rays(x,y,color1,color2,angle=u*.25){
 g(x,y,angle);tint(color1);c.fillStyle=color2;
 for(let i=0;i<30;i++){c.rotate(T/30);c.beginPath();c.moveTo(0,0);c.lineTo(1880,-106);c.lineTo(1880,103);c.closePath();c.fill()}
 end()
}
function stars(x,y,w,h,num=8,sz=46){
 for(let i=0;i<num;i++){let a=T*i/num+u*.49;sp('star',x+cos(a)*w,y+sin(a)*h,sz*(.7+.33*sin(u*7+i)),a)}
}
function spray(k,x,y,start,duration,count=10,w=240,h=190,sz=82){
 for(let i=0;i<count;i++){
 let p=part(start+rand(i)*.13,start+duration);if(!p||p===1)continue;
 g();alpha(1-pow(p,3));sp(k,x+(rand(i+14)-.5)*2*w*p,y-h*(.6+rand(i+20))*p+(k==='smoke'?0:h*p*p*.94),sz*(.25+.8*rand(i+4))*pop(0,.26,p),sin(i)*p*5);end()
 }}
function floating(k,x,y,h,rate=1){for(let i=0;i<3;i++){let q=(u*rate+i/3)%1;g();alpha(sin(PI*q));sp(k,x+sin(u*5+i)*23,y-h*q,32+q*90,q);end()}}
function sky(name='farm',dx=0,z=1){
 let w=1310*z,h=738*z;picture(name,640+dx,360,w,h);
 if(name==='office')return;
 g();alpha(.8);
 for(let i=0;i<4;i++)sp('cloud',((u*(8+i*3)+i*435+225)%1700)-220+dx*.6,65+45*(i%2),72+24*(i%3));end()
 if(name==='farm'){
 g(931+dx*1.2,406,0,z);sp('mill',0,0,208,0,1);sp('blades',0,-137,226,u*.69);end()
 }
}
function leaves(num=8){
 for(let i=0;i<num;i++){let a=(u*.07+rand(i))%1;
 sp('leaf',1440-a*1700,85+500*rand(i+24)+88*sin(a*5+i),13+14*rand(i+2),u*2+i)}
}
function pig(x,y,h,k='pig',r=0,b=1,flip=false,ground=y){
 if(x>1280+h*2||x< -h*2)return;
 if(ground!==false)shade(x,ground,h*.45,h*.09);
 if(k==='face'&&(u+x*.005)%3.8<.16)k='blink';
 let p=sin(u*3+x*.1)*.016;
 g(x,y,r+p*(k==='tilt'?4:.7),(flip?-1:1)/(b+p),b+p);
 if(k==='pig'&&h>78){
 let img=A[k];g(-h*img.width/img.height/2,-h,0,h/img.height);
 c.drawImage(img,0,0,247,img.height,0,0,247,img.height);
 c.drawImage(img,247,134,img.width-247,img.height-134,247,134,img.width-247,img.height-134);
 g(246,113,.21*sin(u*8+x));c.drawImage(img,247,60,img.width-247,74,0,-53,img.width-247,74);end();end()
 }else sp(k,0,0,h,0,1);end()
}
function running(x,y,h,s=t,flip=false){let a=s*3%1;pig(x,y-abs(sin(a*PI))*h*.22,h*(.87+.11*sin(a*T)), 'p'+(1+floor(a*4)),0,1,flip,y)}
function travel(k,x,y,h,s){
 let a=s*(k==='run'?4:2.6)%1;
 shade(x,y,h*.28);actor(k+(k==='run'?(a<.5?'1':'2'):[1,2,3,2][floor(a*4)]),x,y-h*.04*abs(sin(a*T)),h,.034*sin(a*T),1+.025*sin(a*T))
}
function shake(s){c.translate(s*sin(t*98),s*cos(t*79))}
function iris(a,d,color=ink){
 let f=1-e(a,a+d);if(f<=0)return;
 g();c.fillStyle=color;c.beginPath();c.rect(-5,-5,1290,730);c.arc(640,360,755*(1-f),0,T);c.fill('evenodd');end()
}
function draw(){
 idx=0;c.setTransform(1.5,0,0,1.5,0,0);c.lineJoin=c.lineCap='round';g();
 if(n<=4)classroom();else if(n<=6)pasture();else if(n<=10)business();else if(n<=17)weighing();else if(n<=19)crisis();else if(n<=22)challenge();else finale();
 end();for(let i=idx;i<letters.length;i++)letters[i].style.display='none';
}
