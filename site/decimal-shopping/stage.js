'use strict';
// Logical film frame 1280 × 720, rasterised at 1.5×. Prices are integer tenths.
const $=id=>document.getElementById(id),canvas=$('film'),c=canvas.getContext('2d',{alpha:false}),A={};
const goods=['棒棒糖','饼干','果汁','巧克力'],items=['candy','cookie','juice','choco'],tenths=[22,44,56,78],prices=tenths.map(x=>(x/10).toFixed(1)),total=tenths.reduce((a,b)=>a+b),refund=total-total/10;
const {PI,sin,cos,abs,min,max,floor,sqrt}=Math,T=2*PI,ink='#311e35',milk='#fff8df',gold='#ffca42',red='#ca3028',teal='#104b4c',blue='#1556ae',orange='#bf4a08';
let n=0,t=0,u=0,running=false,stopped=false,hover=-1,wrong=0,picked=0;
const clamp=x=>min(1,max(0,x)),part=(a,b,v=t)=>clamp((v-a)/(b-a)),smooth=x=>x*x*(3-2*x),e=(a,b,v)=>smooth(part(a,b,v)),hit=(a,b,d,v)=>e(a,b,v)*(1-e(b,d,v)),mix=(a,b,q)=>a+(b-a)*q,rnd=i=>abs(sin(i*39.315+5)*17931)%1;
function pop(a=0,d=.36,v=t){let s=part(a,a+d,v)-1;return max(0,1+s*s*(2.5*s+1.5))}
function g(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function fade(v){c.globalAlpha*=clamp(v)}
function shake(z){c.translate(z*sin(t*92),z*cos(t*141))}
function fill(color){c.fillStyle=color;c.fillRect(-50,-50,1380,820)}
function grad(y,h,a,b){let q=c.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function paint(color,stroke,w){if(color){c.fillStyle=color;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}}
function box(x,y,w,h,r,col,line,b=4){c.beginPath();c.roundRect(x,y,w,h,r);paint(col,line,b)}
function line(x,y,X,Y,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);paint(null,col,w)}
function oval(x,y,w,h,col,s,b=3){c.beginPath();c.ellipse(x,y,w,h,0,0,T);paint(col,s,b)}
function mark(x,y,h,col){oval(x,y,h,h,col)}
function shade(x,y,w){oval(x,y,w,w*.16,'#45102448')}
function pic(k,x,y,w,h,r=0,ax=.5,ay=.5){if(h<=0||w<=0)return;g(x,y,r);c.drawImage(A[k],-w*ax,-h*ay,w,h);end()}
function sp(k,x,y,h,r=0,ay=.5){pic(k,x,y,h*A[k].width/A[k].height,h,r,.5,ay)}
function txt(s,x,y,size,col=ink,b=0,edge=milk,limit=1500,weight=900){
 if(!size||s===undefined)return;
 c.font=weight+' '+size+'px "Microsoft YaHei","PingFang SC",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
 if(b){c.strokeStyle=edge;c.lineWidth=b;c.strokeText(s,x,y+size*.035,limit)}
 c.fillStyle=col;c.fillText(s,x,y+size*.035,limit)
}
function title(s,x,y,size,col=gold,rot=0,w=1200){
 g(x,y,rot);txt(s,0,8,size,ink,19,ink,w);txt(s,0,0,size,col,14,ink,w);txt(s,0,-2,size,col,2,'#fff4ad',w);end()
}
function ribbon(s,x,y,w,h=67,bg=teal,col=milk,size=36){
 box(x-w/2,y-h/2+5,w,h,h*.48,ink);box(x-w/2,y-h/2,w,h,h*.48,bg,ink,3);
 txt(s,x,y-1,size,col,0,null,w-32)
}
function say(lines,x,y,start=0,size=48,tail=-1,accent=false,maxWidth=1110){
 if(t<=start)return;
 if(typeof lines==='string')lines=[lines];
 const w=min(maxWidth,64+max(...lines.map(s=>[...s].reduce((a,v)=>a+(/[A-Za-z0-9.]/.test(v)?.62:1),0)))*size),h=lines.length*size*1.25+40;
 g(x,y,-.018*tail,pop(start,.32));let a=tail*w*.29;
 for(let dy of [8,0]){g(0,dy);let color=dy?ink:milk;
 box(-w/2,-h/2,w,h,31,color,ink,5);
 if(tail){c.beginPath();c.moveTo(a-30,h/2-5);c.lineTo(a+tail*47,h/2+36);c.lineTo(a+27,h/2-5);paint(color,ink,5);c.fillStyle=color;c.fillRect(a-31,h/2-15,60,12)}
 end()}
 let l=Math.ceil((t-start)*27);lines.forEach((s,i)=>{txt(s.slice(0,max(0,l)),0,(i-(lines.length-1)/2)*size*1.25,size,accent?red:ink,0,null,w-45);l-=s.length});end()
}
function rays(x,y,a='#fba831',b='#ffdd5e',rate=.25){
 fill(a);g(x,y,u*rate);for(let j=0;j<27;j++){c.rotate(T/27);c.beginPath();c.moveTo(0,0);c.lineTo(1600,-87);c.lineTo(1600,87);paint(b)}end()
}
function bg(name,zoom=1,x=0,y=0){pic(name,640+x,360+y,1318*zoom,742*zoom)}
function stars(x,y,w,h,count=9,sz=44){
 for(let i=0;i<count;i++){let a=i*T/count+u*.47;sp('spark',x+w*cos(a),y+h*sin(a),sz*(.69+.36*sin(u*5+i)),a)}
}
function shower(start,life=2,coins=false){
 for(let i=0;i<66;i++){let q=part(start+rnd(i)*.74,start+life+rnd(i)*.72);if(q<=0||q>=1)continue;
 let x=1280*rnd(i+166)+55*sin(i+q*5),y=-69+860*q*q;
 if(coins&&i%3===0)pic('coin',x,y,51*(.07+abs(sin(q*12+i))),50,i+u*2);
 else{g(x,y,7*q+i);box(-7,-15,14,28*(.17+abs(sin(9*q+i))),2,['#e95773','#fff6aa','#44d1b9','#f7b33b','#8cd4ff'][i%5]);end()}
 }}
function floating(k,x,y,h){for(let i=0;i<3;i++){let a=(u*.91+i/3)%1;g();fade(sin(a*PI));sp(k,x+sin(u*3+i)*37,y-h*a,40+a*93,a);end()}}
function iris(start=.01,d=.46,color=ink){
 let r=e(start,start+d);if(r>=1)return;c.beginPath();c.rect(-20,-20,1320,760);c.arc(640,340,790*r,0,T);c.fillStyle=color;c.fill('evenodd')
}
function dot(x,y,r=13,eyes=false,angle=0){
 g(x,y,angle);mark(0,0,r,'#191421');if(eyes){for(let i of [-1,1]){oval(i*r*.32,-r*.08,r*.24,r*.34,'white');mark(i*r*.32+r*.08,-r*.06,r*.115,ink)}}end()
}
function actor(k,x,y,h,r=0,b=1,flip=false){
 const a=1+.009*sin(u*3.6+x*.025),im=A[k],w=im.width*h/im.height;
 g(x,y,r,(flip?-1:1)/sqrt(b*a),b*a);
 g(-w/2,-h,0,h/im.height);if(k==='cat'||k==='eyes'||k==='crouch'){
 let part=k==='crouch',ex=part?215:183,ey=part?146:175;
 let body=new Path2D();body.rect(0,0,im.width,im.height);
 let cut=new Path2D();cut.rect(ex,part?0:ey,im.width-ex,part?ey:im.height-ey-53);
 body.addPath(cut);g();c.clip(body,'evenodd');c.drawImage(im,0,0);end();
 let dy=part?140:285;g(ex,dy,k==='eyes'?0:(part?.07:.1)*sin(u*(part?10:4)));c.translate(-ex,-dy);c.clip(cut);c.drawImage(im,0,0);end()
 }else c.drawImage(im,0,0);details(k,im);end();end()
}
function details(k,im){
 const blink=hit(0,.064,.163,(u+.63)%3.65);
 if(k==='eyes'||k==='stare'){
 const cat=k==='eyes',grow=cat?e(.41,1.31):1-e(.57,.96);
 for(let [x,y] of cat?[[70,114],[146,114]]:[[114,117],[158,106]]){
 let size=cat?13+8*grow:3+10*grow;
 mark(x,y,size,'#21151d');mark(x+size*.23,y-size*.36,size*.26,'white')
 }}
 const faces={cat:[[66,115,21,20,-.17,'#fcdfbc'],[140,103,21,20,-.2,'#fcdfbc']],eyes:[[70,114,22,24,0,'#f1ddc6'],[146,114,22,24,0,'#f1ddc6']],chen:[[160,286,44,37,-.2,'#ffd0ad'],[286,255,43,36,-.22,'#ffd0ad']],hello:[[238,237,57,46,-.14,'#fff1df'],[396,207,52,45,-.17,'#fff1df']]};
 if(faces[k]&&blink){for(let [x,y,w,h,rot,tone] of faces[k]){
 g(x,y,rot);c.beginPath();c.ellipse(0,0,w,h,0,0,T);c.clip();c.fillStyle=tone;c.fillRect(-w,-h,w*2,h*2*blink);
 c.beginPath();c.moveTo(-w,-h+1.61*h*blink);c.quadraticCurveTo(0,-h+2*h*blink,w,-h+1.61*h*blink);paint(null,ink,w*.12);end()
 }}
}
function kitty(k,x,y,h,r=0,b=1,flip=false){actor(k,x,y,h,r,b,flip)}
function render(){
 c.setTransform(1.5,0,0,1.5,0,0);c.lineCap=c.lineJoin='round';g();
 if(n<32)market();else if(n<54)matchShow();else finale();
 end();
 if(stopped){box(20,20,69,58,18,'#0a2233e8');for(let x of [41,59])box(x,35,9,28,4,milk)}
}
