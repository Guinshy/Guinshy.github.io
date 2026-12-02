// Personaje, paleta de colores y dibujo del avatar.
let VW=240,VH=160,CX=0,CY=0;const $=i=>document.getElementById(i),T=16,DX=[0,0,-1,1],DY=[1,-1,0,0];
const c=$('cv').getContext('2d'),R=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const PAL={skin:['#f8d5b8','#e8b48a','#c68a5c','#8d5a3b','#5a3825'],hair:['#2b1b12','#6b3f1d','#d9a441','#c1432e','#7a7a8c','#3b6fd6'],
hat:[null,'#d64545','#3d7de0','#2f2f3a','#f2f2f2','#4a9d7a'],shirt:['#3d7de0','#d64545','#4a9d7a','#e0b23a','#8a5cc7','#2f2f3a']};
let CH={sex:0,skin:PAL.skin[0],hair:PAL.hair[0],hat:null,shirt:PAL.shirt[0]};
try{Object.assign(CH,JSON.parse(localStorage.getItem('pq_char')||'{}'))}catch(e){}

function drawChar(k,x,y,d,f,o){
 const r=(col,a,b,w,h)=>{k.fillStyle=col;k.fillRect(x+a,y+b,w,h)},fem=o.sex==1;
 r('rgba(0,0,0,.25)',3,14,10,2);
 r('#2c3050',5,12,3,3-(f==1));r('#2c3050',8,12,3,3-(f==2));
 r(o.shirt,4,7,8,5);
 if(d<2){r(o.skin,3,8,1,3);r(o.skin,12,8,1,3)}else r(o.skin,7,9,2,3);
 r(o.skin,4,1,8,6);
 const h=o.hair;
 if(d==0){r(h,4,1,8,2);r(h,4,3,1,fem?5:2);r(h,11,3,1,fem?5:2);r('#222',5,4,1,2);r('#222',10,4,1,2)}
 else if(d==1)r(h,4,1,8,fem?8:6);
 else{r(h,4,1,8,2);r(h,d==2?8:4,3,4,fem?6:3);r('#222',d==2?5:10,4,1,2)}
 if(o.hat){const q=o.hat;r(q,3,0,10,3);r('rgba(0,0,0,.2)',3,2,10,1);if(d==0)r(q,3,3,10,1);else if(d==2)r(q,1,3,6,1);else if(d==3)r(q,9,3,6,1)}
}
