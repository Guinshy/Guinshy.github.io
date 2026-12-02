// Mapas, escenarios, edificios, decoraciones y renderizado de objetos.
/* ---- mapas ---- */
const TW=50,TH=22,IW=11,IH=8,tm=new Array(TW*TH).fill(0);
const rect=(x,y,w,h,t)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)tm[j*TW+i]=t};
rect(2,7,22,2,1);rect(12,9,2,6,1);rect(5,14,15,1,1);
B.forEach(b=>{rect(b.x,b.y,b.w=5,b.h=4,3);tm[(b.y+3)*TW+b.x+2]=4});
const XS={1:[5],2:[3,7],3:[3,5,7],4:[2,4,6,8],5:[1,3,5,7,9],8:[1,2,3,4,5,6,7,8]};
B.forEach(b=>{b.om={};const add=(x,y,o)=>{o.x=x;o.y=y;b.om[y*20+x]=o};
 b.items.forEach((it,i)=>add(XS[b.items.length][i],2,{it,k:'item',i}));
 if(b.more)add(9,6,{it:b.more,k:'more'});
 (b.decor||[]).forEach(p=>add(p.x,p.y,{it:p,k:'deco'}));
 (b.npcs||[]).forEach(p=>{const it={n:p.n||'Compañero',t:p.t};add(p.x,p.y,{it,k:'npc',p});if(p.desk!==false)add(p.x,p.y+1,{it,k:'desk'})})});
for(let i=0;i<TW;i++){tm[i]=2;tm[(TH-1)*TW+i]=2}for(let j=0;j<TH;j++){tm[j*TW]=2;tm[j*TW+TW-1]=2}
[[2,10],[2,11],[22,10],[22,12],[23,11],[11,1],[15,1],[10,16],[14,16],[3,15],[21,15],[8,16],[18,16]].forEach(([x,y])=>tm[y*TW+x]=2);
/* punto de inicio: tarima circular (centro 4,18), camino hacia PROYECTOS y anuncio */
const START={x:4,y:18},AD={x:5,y:15,w:3,h:2};
rect(4,9,1,8,1);rect(AD.x,AD.y,AD.w,AD.h,3);
/* ala este: pasillo enmallado (y=7..8) hasta el búnker de tesis, con mecha al lado */
rect(24,7,25,2,1);rect(24,6,14,1,3);rect(24,9,14,1,3);
for(let y=1;y<TH-1;y++)for(let x=24;x<TW-1;x++){if(y>=5&&y<=10)continue;if(y<5&&x>=38&&y>=2)continue;if(((x*7+y*13)%11==0||(x*3+y*5)%17==0)&&tm[y*TW+x]==0)tm[y*TW+x]=2}
for(let y=1;y<TH-1;y++)if(y<6||y>9)tm[y*TW+24]=2;
for(let y=1;y<=6;y++){tm[y*TW+43]=2;tm[y*TW+48]=2}
for(let x=38;x<=48;x++)tm[9*TW+x]=2;
for(let y=10;y<TH-1;y++)tm[y*TW+48]=2;
rect(44,3,4,4,3);
const TOBJ=[{...AD,it:ANUNCIO},{x:24,y:6,w:4,h:1,it:PELIGRO},{x:31,y:9,w:1,h:1,it:ALERTA},{x:31,y:6,w:2,h:1,it:CHICA_MONTAÑA},{x:44,y:3,w:4,h:4,it:MECHA}];

function drawB(b){
 if(b.ext)return EXT[b.ext](b);
 const X=b.x*T,Y=b.y*T,W=b.w*T;
 R(b.c,X,Y,W,32);R(b.d,X,Y+28,W,4);R('rgba(255,255,255,.2)',X,Y,W,3);
 c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#000';c.fillText(b.r,X+W/2+1,Y+20);c.fillStyle='#fff';c.fillText(b.r,X+W/2,Y+19);
 R('#f3e6c8',X,Y+32,W,32);R('#d8c9a4',X,Y+60,W,4);
 R('#8ecae6',X+8,Y+40,16,12);R('#8ecae6',X+W-24,Y+40,16,12);R('#fff',X+15,Y+40,2,12);R('#fff',X+W-17,Y+40,2,12);
 R('#6b3e1e',X+W/2-8,Y+48,16,16);R('#ffd54a',X+W/2+4,Y+56,2,2);
}
const EXT={bunker:b=>{
 const X=b.x*T,Y=b.y*T,t=performance.now()/1000;
 R('rgba(0,0,0,.25)',X+2,Y+60,76,4);
 R('#5b6272',X,Y+36,80,28);R('#7a8296',X,Y+36,80,2);R('#454b59',X,Y+60,80,4);
 R('#8a94a6',X+16,Y+10,48,2);R('#8a94a6',X+10,Y+12,60,2);R('#8a94a6',X+6,Y+14,68,2);R('#8a94a6',X+3,Y+16,74,2);R('#8a94a6',X+2,Y+18,76,18);
 R('#a9b3c4',X+16,Y+10,48,1);R('#a9b3c4',X+10,Y+12,60,1);R('#6b7384',X+66,Y+18,12,18);
 R('#6b7384',X+26,Y+12,1,24);R('#6b7384',X+54,Y+12,1,24);R('#6b7384',X+2,Y+33,76,1);
 for(let i=0;i<6;i++)R('#5a6378',X+8+i*13,Y+31,1,1);
 R('#2c3050',X+34,Y+6,12,4);R('#555e72',X+35,Y+7,10,1);
 R('#555e72',X+68,Y,2,12);R(Math.floor(t*2)%2?'#ff3030':'#661010',X+67,Y-2,4,3);
 R('#222',X+5,Y+21,10,9);R('#4dd4ac',X+6,Y+22,8,7);R('#fff',X+7,Y+23,2,1);
 R('#222',X+65,Y+21,10,9);R('#4dd4ac',X+66,Y+22,8,7);R('#fff',X+67,Y+23,2,1);
 R('#2c3050',X+18,Y+19,44,10);R('#ffd54a',X+18,Y+19,44,1);
 c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#ffd54a';c.fillText(b.r,X+40,Y+27);
 for(let i=0;i<11;i++)R(i%2?'#222':'#ffd54a',X+29+i*2,Y+41,2,2);
 R('#222',X+29,Y+43,22,21);R('#6b7384',X+31,Y+45,18,19);R('#555e72',X+31,Y+50,18,1);R('#555e72',X+31,Y+57,18,1);
 R('#ffd54a',X+37,Y+51,6,6);R('#6b7384',X+39,Y+53,2,2);
 R('#c9a227',X+72,Y+36,2,24);R('#a8841c',X+72,Y+44,2,1);
}};
function drawMushroomMountain(t,showHearts=false){
 const X=28*T,Y=0;
 // Montaña fantástica al fondo, junto a los árboles
 R('#315b3b',X+8,Y+65,128,15);R('#3f7545',X+18,Y+52,108,13);
 R('#4d8950',X+32,Y+39,82,13);R('#5cae4f',X+47,Y+25,52,14);
 R('#78c85b',X+61,Y+14,25,11);R('#a0d96a',X+69,Y+9,12,6);R('#d0e8a0',X+72,Y+8,5,2);
 // Camino de subida
 R('#c9ad79',X+25,Y+62,18,3);R('#c9ad79',X+39,Y+50,17,3);R('#c9ad79',X+54,Y+37,17,3);R('#c9ad79',X+67,Y+24,13,3);
 const mush=(mx,my,cap)=>{R('#f1dfb5',X+mx+4,Y+my+5,3,6);R(cap,X+mx,Y+my+3,11,3);R(cap,X+mx+2,Y+my,7,3);R('#fff6d6',X+mx+3,Y+my+1,2,1);R('#fff6d6',X+mx+7,Y+my+3,2,1)};
 mush(22,58,'#d64545');mush(48,45,'#b65bd6');mush(83,32,'#e0b23a');mush(105,53,'#e879a8');mush(68,15,'#d64545');
 // Chica de piel clara subiendo por la montaña
 const gx=X+57,gy=Y+20,girl={sex:1,skin:'#f8d5b8',hair:'#6b3f1d',hat:null,shirt:'#e879a8'};
 drawChar(c,gx,gy,3,(t*3|0)%2?1:2,girl);
 // Mariposas con alas animadas
 const butterfly=(bx,by,phase,col)=>{const flap=Math.sin(t*8+phase)>0?0:1;R(col,bx-3,by+flap,3,3);R(col,bx+2,by-flap,3,3);R('#5b3b63',bx,by,2,3);R('#fff6d6',bx-2,by+flap,1,1)};
 butterfly(X+35+Math.sin(t*1.4)*3,Y+34,0,'#ff8fb1');butterfly(X+94+Math.sin(t*1.7)*4,Y+19,2,'#6ba8ff');butterfly(X+119+Math.sin(t*1.2)*3,Y+42,4,'#ffd54a');
 // Globo de diálogo
 R('#fff6d6',gx-13,gy-12,49,9);R('#fff6d6',gx-8,gy-4,5,4);R('#5b3b63',gx-13,gy-12,49,1);R('#5b3b63',gx-13,gy-4,49,1);R('#5b3b63',gx-13,gy-12,1,9);R('#5b3b63',gx+35,gy-12,1,9);
 c.font='5px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#5b3b63';c.fillText('HOLA!!!',gx+11,gy-6);
}
function drawEast(t){
 drawMushroomMountain(t);
 for(let x=24;x<38;x++)for(const y of[6,9]){
  const X=x*T,Y=y*T,h=(x*7+y*13)%11,hole=h%4==0,low=h%5==1,y0=low?8:4;
  R('rgba(0,0,0,.18)',X,Y+14,T,2);
  if(x%2==0)R('#555e72',X,Y+1,2,14);
  if(!low)R('#7a8398',X,Y+3,T,1);
  R('#7a8398',X,Y+13,T,1);
  for(let i=0;i<16;i+=3)R('rgba(176,184,200,.8)',X+i,Y+y0,1,13-y0);
  for(let j=y0;j<13;j+=3)R('rgba(176,184,200,.8)',X,Y+j,T,1);
  if(hole){R('#5cae4f',X+4,Y+5,8,6);R('#b0b8c8',X+3,Y+4,1,2);R('#b0b8c8',X+12,Y+10,1,2);R('#b0b8c8',X+4,Y+11,2,1)}
  if(low){R('#b0b8c8',X+2,Y+6,1,2);R('#b0b8c8',X+9,Y+5,1,3)}
 }
 const X0=24*T,Y0=6*T+3;
 for(let i=0;i<32;i++){const k=i%2?'#222':'#ffd54a';R(k,X0+i*2,Y0,2,2);R(k,X0+i*2,Y0+10,2,2)}
 R('#ffd54a',X0,Y0+2,64,8);R('#222',X0,Y0,1,12);R('#222',X0+63,Y0,1,12);
 c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#222';c.fillText('PELIGRO',X0+32,Y0+10);
 const X1=31*T,Y1=9*T;
 R('#555e72',X1+7,Y1+10,2,6);R('#222',X1+2,Y1+1,12,10);R('#ffd54a',X1+3,Y1+2,10,8);R('#222',X1+7,Y1+3,2,4);R('#222',X1+7,Y1+8,2,1);
 const X=44*T,Y=3*T,sw=Math.round(Math.sin(t*2));
 R('rgba(0,0,0,.25)',X+4,Y+58,56,5);
 R('#c9a227',X+2,Y+3,2,58);R('#c9a227',X+60,Y+3,2,58);R('#c9a227',X+2,Y+3,60,2);R('#a8841c',X+2,Y+30,2,2);R('#a8841c',X+60,Y+30,2,2);
 R('#8b5a2b',X+5,Y+52,9,8);R('#6b4423',X+5,Y+55,9,1);R('#ccc',X+20,Y+60,6,1);
 R('#7a8398',X+17,Y+36,10,12);R('#5b6479',X+18,Y+48,8,10);R('#3a3f55',X+15,Y+58,14,4);
 R('#555e72',X+37,Y+36,3,22);R('#555e72',X+45,Y+36,3,22);R('#666e82',X+37,Y+43,11,2);R('#666e82',X+37,Y+51,11,2);R('#3a3f55',X+35,Y+58,15,4);
 R('#5b6479',X+15,Y+30,34,7);R('#7a8398',X+15,Y+30,34,2);
 R('#9aa5b8',X+17,Y+12,30,19);R('#b9c2d2',X+17,Y+12,30,2);
 R('#d64545',X+19,Y+15,11,8);R('#a23030',X+19,Y+21,11,2);
 R('#2a2f45',X+32,Y+14,13,15);R('#4dd4ac',X+34,Y+16,1,10);R('#ffd54a',X+37,Y+16,1,8);R('#ff6b6b',X+40,Y+18,1,8);R((t*3|0)%2?'#5fd35f':'#2f5d4a',X+43,Y+16,2,2);
 R('#2c3050',X+20,Y+25,8,5);R('#8ecae6',X+21,Y+26,6,3);
 R('#555e72',X+28,Y+8,8,4);R('#888',X+32,Y+5,1,4);
 R('#7a8398',X+9,Y+12,9,8);R('#9aa5b8',X+10,Y+20,7,15);R('#5b6479',X+9,Y+35,9,5);
 R('#444',X+47,Y+14,6,7);if((t*4|0)%2)R('#ffd54a',X+51,Y+15,2,2);
 R('#888',X+53,Y+5,1,8+sw);R('#9aa5b8',X+50,Y+13+sw,6,13);R('#5b6479',X+50,Y+26+sw,6,4);
 R('#9aa5b8',X+50,Y+53,8,7);R('#d64545',X+50,Y+53,8,1);R((t*2|0)%2?'#4dd4ac':'#1a3a3a',X+52,Y+55,4,2);
}
function drawStart(t){
 const cx=START.x*T+8,cy=START.y*T+8,circ=(x,y,r,col)=>{for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));R(col,x-w,y+j,w*2,1)}};
 circ(cx,cy+5,24,'rgba(0,0,0,.25)');circ(cx,cy+3,24,'#4a2f17');circ(cx,cy,24,'#6b4423');circ(cx,cy,22,'#a8713a');
 for(let dx=-18;dx<=18;dx+=6){const h=Math.floor(Math.sqrt(21*21-dx*dx));R('#8b5a2b',cx+dx,cy-h,1,h*2)}
 R('rgba(255,255,255,.15)',cx-8,cy-21,16,1);
 [[0,-20],[0,19],[-20,0],[19,0]].forEach(([a,b])=>R('#3a2412',cx+a-1,cy+b-1,2,2));
 const X=AD.x*T,Y=AD.y*T;
 R('rgba(0,0,0,.18)',X+2,Y+30,44,2);
 R('#6b4423',X+8,Y+18,4,13);R('#6b4423',X+36,Y+18,4,13);R('#4a2f17',X+11,Y+18,1,13);R('#4a2f17',X+39,Y+18,1,13);
 R('#2c3050',X,Y,48,20);R('#fff6d6',X+2,Y+2,44,16);R('#d64545',X+2,Y+2,44,8);
 c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#fff';c.fillText('HOLA!',X+24,Y+10);
 R('#bbb',X+5,Y+13,30,1);R('#bbb',X+5,Y+16,22,1);R('#ffd54a',X+38,Y+12,4,4);
 for(let i=0;i<6;i++)R(((t*3|0)+i)%2?'#ffd54a':'#7a5a1a',X+3+i*8,Y,2,2);
 const a=Math.floor(Y-5+Math.sin(t*5)*1.5);R('#ffd54a',X+22,a,5,1);R('#ffd54a',X+23,a+1,3,1);R('#ffd54a',X+24,a+2,1,1);
}
function drawTown(t=0,showHearts=false){
 for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){const t=tm[y*TW+x],X=x*T,Y=y*T,h=(x*7+y*13)%11;
  if(X+T<CX||X>CX+VW||Y+T<CY||Y>CY+VH)continue;
  if(t==1){R('#e3c78d',X,Y,T,T);if(h%3==0)R('#cfb177',X+4,Y+5,2,2);continue}
  R('#5cae4f',X,Y,T,T);if(h%4==0)R('#4a9a40',X+4,Y+6,3,2);if(h==5)R('#ff8fb1',X+9,Y+9,2,2);
  if(t==2){R('#6b4423',X+6,Y+10,4,6);R('#245c2a',X+1,Y+1,14,11);R('#3f8f45',X+3,Y+2,8,6);R('#245c2a',X+3,Y+10,10,2)}}
 B.forEach(drawB);drawStart(t);drawEast(t,showHearts);
}
const hs=(o,t)=>'hsl('+(((t*90+o)%360)|0)+',90%,60%)';
const DECO={
srv:(X,Y,t)=>{R('#1a1d33',X+2,Y,12,16);for(let i=0;i<4;i++){const y=Y+1+i*4;R('#2c3050',X+3,y,10,3);R((t*3+i|0)%2?'#5fd35f':'#2f5d4a',X+4,y+1,1,1);R((t*2+i*1.7|0)%3?'#ffd54a':'#6b4423',X+6,y+1,1,1);R('#555',X+8,y+1,4,1)}},
kb:(X,Y)=>{R('#8b5a2b',X+3,Y+13,2,3);R('#8b5a2b',X+11,Y+13,2,3);R('#f2f2f2',X+1,Y+1,14,12);R('#bbb',X+1,Y+1,14,1);R('#999',X+5,Y+2,1,10);R('#999',X+10,Y+2,1,10);R('#ffd54a',X+2,Y+3,3,3);R('#ff8fb1',X+2,Y+7,3,3);R('#6ba8ff',X+6,Y+3,3,3);R('#4dd4ac',X+11,Y+3,3,3);R('#4dd4ac',X+11,Y+7,3,3)},
rb:(X,Y,t)=>{const bl=(t*2|0)%5==0;R('#9aa5b8',X+4,Y+3,8,6);R(bl?'#9aa5b8':'#4dd4ac',X+5,Y+5,2,2);R(bl?'#9aa5b8':'#4dd4ac',X+9,Y+5,2,2);R('#ffd54a',X+7,Y,2,3);R((t*3|0)%2?'#ff6b6b':'#6b2020',X+7,Y,2,1);R('#6b7a90',X+3,Y+9,10,5);R('#9aa5b8',X+1,Y+9,2,4);R('#9aa5b8',X+13,Y+9,2,4);R('#333',X+4,Y+14,3,2);R('#333',X+9,Y+14,3,2)},
tr:(X,Y)=>{R('#ffd54a',X+4,Y+2,8,6);R('#ffd54a',X+2,Y+3,2,3);R('#ffd54a',X+12,Y+3,2,3);R('#ffd54a',X+7,Y+8,2,4);R('#d9a441',X+5,Y+12,6,2);R('#6b4423',X+4,Y+14,8,2);R('#fff',X+5,Y+3,1,3)},
bb:(X,Y,t)=>{R('#8b5a2b',X,Y+8,16,8);R('#a8713a',X,Y+7,16,2);R('#f2f2f2',X+2,Y+3,8,4);R('#bbb',X+3,Y+4,6,1);R('#bbb',X+3,Y+6,6,1);R('#d64545',X+4,Y+3,1,3);R('#3d7de0',X+7,Y+3,1,3);R((t*3|0)%2?'#ff6b6b':'#6b2020',X+5,Y+2,2,1);R('#2f8f45',X+11,Y+4,4,3);R('#ffd54a',X+12,Y+5,2,1)},
imp:(X,Y,t)=>{R('#2c3050',X+1,Y+12,14,3);R('#d64545',X+2,Y+2,2,11);R('#d64545',X+12,Y+2,2,11);R('#d64545',X+2,Y+2,12,2);R('#ddd',X+5+((t*6)%5|0),Y+5,3,2);R('#4dd4ac',X+5,Y+9,6,3);R('#8b5a2b',X,Y+14,16,2)},
sl:(X,Y)=>{R('rgba(255,246,214,.18)',X-1,Y,18,10);R('#555',X+7,Y+9,2,7);R('#333',X+4,Y+14,8,2);R('#333',X+3,Y+1,10,8);R('#fff6d6',X+4,Y+2,8,6)},
tp:(X,Y,t)=>{R('#333',X+5,Y+10,1,6);R('#333',X+10,Y+10,1,6);R('#333',X+7,Y+9,2,7);R('#222',X+3,Y+3,10,6);R('#555',X+10,Y+4,4,4);R('#8ecae6',X+12,Y+5,1,2);R((t*2|0)%2?'#ff3030':'#661010',X+4,Y+4,1,1)},
mx:(X,Y,t)=>{R('#2c3050',X,Y+8,16,8);R('#3a3f66',X,Y+7,16,2);R('#14141f',X+1,Y-1,8,7);R('#0f3a3a',X+2,Y,6,5);for(let i=0;i<6;i++){const h=1+Math.round((Math.sin(t*6+i*1.3)+1)*1.5);R('#4dd4ac',X+2+i,Y+5-h,1,h)}R('#1a1d33',X+10,Y+5,5,3);R('#ffd54a',X+11,Y+6,1,1);R('#ff6b6b',X+13,Y+6,1,1)},
sp:(X,Y,t)=>{R('#1a1d33',X+3,Y+2,10,14);R('#555',X+6,Y+3,4,3);R((t*8|0)%2?'#555':'#444',X+5,Y+8,6,6);R('#222',X+7,Y+10,2,2)},
mc:(X,Y)=>{R('#333',X+7,Y+8,2,8);R('#333',X+4,Y+14,8,2);R('#ddd',X+4,Y+2,8,6);R('#fff',X+5,Y+3,6,4);R('#222',X+7,Y+4,2,3)},
bk:(X,Y)=>{const cs=['#d64545','#3d7de0','#e0b23a','#4a9d7a','#8a5cc7'];R('#6b4423',X,Y,16,16);R('#4a2f17',X+1,Y+1,14,14);R('#6b4423',X+1,Y+6,14,1);R('#6b4423',X+1,Y+11,14,1);for(let r=0;r<3;r++)for(let i=0;i<6;i++)R(cs[(i+r*2)%5],X+2+i*2,Y+2+r*5,2,r==2?3:4)},
gb:(X,Y)=>{R('#8b5a2b',X+7,Y+11,2,3);R('#8b5a2b',X+4,Y+14,8,2);R('#2f7fd0',X+3,Y+1,10,10);R('#4a9d4a',X+5,Y+3,4,3);R('#4a9d4a',X+9,Y+6,3,3)},
sd:(X,Y)=>{R('#a8713a',X+1,Y+6,14,3);R('#8b5a2b',X+1,Y+9,14,1);R('#6b4423',X+2,Y+10,2,6);R('#6b4423',X+12,Y+10,2,6);R('#fff',X+4,Y+4,8,3);R('#bbb',X+7,Y+4,1,3);R('#ffd54a',X+11,Y+3,1,3)},
ug:(X,Y,t)=>{R('#3a3f66',X,Y+5,48,11);R('#4a5080',X,Y+5,48,2);R('#14141f',X+1,Y-9,46,13);R('#2a1a5e',X+3,Y-8,42,11);R('#4a2a8a',X+3,Y-4,42,3);R('#ff4fa3',X+19,Y-5,10,3);R('#1a1240',X+3,Y-1,42,4);R('#1a1240',X+8,Y-3,8,2);R('#1a1240',X+30,Y-4,10,3);R('#fff',X+3+((t*10)%40|0),Y-7,1,1);R('#fff',X+3+((t*6+17)%40|0),Y-6,1,1);R('#333',X+21,Y+4,6,2);R('#14141f',X+6,Y+8,36,6);R('#222',X+10,Y+9,22,4);R(hs(0,t),X+11,Y+10,20,2);R('#222',X+36,Y+10,3,4);R(hs(120,t),X+37,Y+10,1,1);R(hs(60,t),X,Y+15,48,1)},
u0:()=>{},
pc:(X,Y,t)=>{R('#1a1d33',X+3,Y+1,10,15);R('#2c3050',X+4,Y+2,8,13);R(hs(0,t),X+6,Y+4,4,4);R(hs(180,t),X+6,Y+10,4,4);R('#14141f',X+7,Y+5,2,2);R('#14141f',X+7,Y+11,2,2)},
ch:(X,Y)=>{R('#d64545',X+6,Y,4,2);R('#14141f',X+4,Y+1,8,9);R('#d64545',X+5,Y+2,6,7);R('#d64545',X+3,Y+9,10,3);R('#333',X+7,Y+12,2,2);R('#333',X+4,Y+14,8,2)},
dr:(X,Y,t)=>{R('#6b4423',X,Y+3,16,13);R('#a8713a',X,Y+3,16,2);R('#8b5a2b',X+1,Y+5,14,4);R('#8b5a2b',X+1,Y+10,14,5);R('#ffd54a',X+6,Y+6,4,1);R('#ffd54a',X+6,Y+12,4,1);R(hs(0,t),X+11,Y,3,3)},
bn:(X,Y)=>{R('#7a5cd6',X+4,Y+3,8,3);R('#7a5cd6',X+2,Y+5,12,10);R('#9a7cf0',X+4,Y+5,8,2);R('#5a3fb0',X+2,Y+12,12,3)},
sh:(X,Y)=>{R('#555e72',X,Y,16,16);R('#3d4556',X+1,Y+1,14,14);R('#6b7384',X+1,Y+5,14,1);R('#6b7384',X+1,Y+10,14,1);R('#d64545',X+2,Y+2,3,3);R('#e0b23a',X+6,Y+2,3,3);R('#4a9d7a',X+10,Y+2,3,3);R('#e0b23a',X+3,Y+7,3,3);R('#d64545',X+8,Y+7,3,3);R('#3d7de0',X+2,Y+12,3,3);R('#4a9d7a',X+7,Y+12,3,3);R('#e0b23a',X+11,Y+12,3,3)},
cr:(X,Y)=>{R('#8b5a2b',X+1,Y+6,14,10);R('#a8713a',X+1,Y+6,14,2);R('#6b4423',X+1,Y+11,14,1);R('#6b4423',X+7,Y+6,2,10);R('#a8713a',X+3,Y+1,10,6);R('#6b4423',X+3,Y+4,10,1)},
bl:(X,Y)=>{R('#2f7fd0',X+2,Y+3,12,13);R('#1f5fa0',X+2,Y+6,12,1);R('#1f5fa0',X+2,Y+12,12,1);R('#4a9ae0',X+3,Y+4,2,10);R('#2c3050',X+4,Y+1,8,3)},
bd:(X,Y)=>{R('#555e72',X,Y,2,16);R('#555e72',X+14,Y,2,16);R('#d64545',X+2,Y+3,12,3);R('#f2f2f2',X+2,Y+2,4,2);R('#3d7de0',X+2,Y+10,12,3);R('#f2f2f2',X+2,Y+9,4,2);R('#8b5a2b',X+12,Y+4,1,10)},
rd:(X,Y,t)=>{R('#8b5a2b',X+1,Y+9,14,7);R('#a8713a',X+1,Y+8,14,2);R('#4a5262',X+3,Y+3,10,6);R('#14141f',X+4,Y+4,4,4);R((t*2|0)%2?'#5fd35f':'#2f5d4a',X+10,Y+4,2,1);R('#ccc',X+10,Y+6,2,2);R('#ccc',X+12,Y,1,4)},
lk:(X,Y)=>{R('#6b7384',X+2,Y,12,16);R('#8a94a6',X+3,Y+1,5,14);R('#8a94a6',X+9,Y+1,4,14);R('#333',X+7,Y+7,1,2);R('#555',X+4,Y+3,3,1);R('#555',X+4,Y+5,3,1)},
tb:(X,Y)=>{R('#a8713a',X,Y+6,16,4);R('#8b5a2b',X,Y+10,16,1);R('#6b4423',X+1,Y+11,2,5);R('#6b4423',X+13,Y+11,2,5);R('#fff',X+3,Y+3,5,3);R('#bbb',X+4,Y+4,3,1);R('#d64545',X+11,Y+3,3,3)},
gn:(X,Y,t)=>{R('#4a5262',X+1,Y+4,14,11);R('#e0b23a',X+1,Y+4,14,3);R('#2c3050',X+3,Y+8,6,5);R((t*3|0)%2?'#ff6b6b':'#6b2020',X+11,Y+9,2,2);R('#333',X+11,Y+1,2,4)},
md:(X,Y)=>{R('#bbb',X+6,Y+3,4,1);R('#f2f2f2',X+3,Y+4,10,9);R('#d64545',X+7,Y+6,2,5);R('#d64545',X+5,Y+8,6,2)}
};
const WALL={
proj:t=>{const cs=['#d64545','#3d7de0','#4a9d7a','#8a5cc7'];for(let i=0;i<4;i++){const x=22+i*36;R('#6b4423',x,12,28,16);R('#fff',x+1,13,26,14);R(cs[i],x+1,13,26,3);R('#ccc',x+3,18,10,7);R('#ddd',x+15,18,10,2);R('#ddd',x+15,21,10,2);R('#ddd',x+15,24,6,2)}},
soc:t=>{for(let j=0;j<4;j++)for(let i=0;i<10;i++){const a=(i+j)&1?'#2c2f45':'#383c58';R(a,20+i*4,12+j*4,4,4);R(a,118+i*4,12+j*4,4,4)}
 const on=(t*1.5|0)%2;R('#220808',62,12,52,14);R(on?'#e62117':'#5a1010',63,13,50,12);c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#fff';c.fillText('ON AIR',88,23)},
edu:t=>{R('#8b5a2b',20,12,56,16);R('#2f5d4a',21,13,54,14);R('#e8e8e8',24,16,18,1);R('#e8e8e8',24,19,24,1);R('#e8e8e8',24,22,14,1);R('#ffd54a',62,15,4,3);R('#fff',57,22,3,3);R('#fff',67,22,3,3);R('#ddd',60,18,3,1);R('#ddd',64,18,3,1);R('#d9d9d9',30,26,6,1);
 R('#888',123,9,2,1);R('#2c3050',118,10,12,5);R('#8ecae6',119,12,2,2);R('rgba(255,255,255,.10)',112,15,26,1);
 R('#444',86,16,70,12);R('#0f1626',87,17,68,10);
 for(let i=0;i<4;i++){const y=18+i*2,k=((t*1.5|0)+i)%6,w=[22,34,18,40,28,12][k],ind=[0,4,8,4,0,8][k];R(['#4dd4ac','#ffd54a','#ff8fb1','#6ba8ff'][k%4],89+ind,y,w,1)}},
cert:t=>{for(let x=16;x<160;x+=4)R(hs(x*2,t),x,27,3,1);
 c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle=hs(0,t);c.fillText('LEVEL UP',88,23);
 R('#222',22,11,16,15);R('#2a1a5e',23,12,14,13);R('#ff4fa3',27,15,6,6);R('#ffd54a',29,17,2,2);R('#14141f',23,22,14,3);
 R('#222',138,11,16,15);R('#0f2a2a',139,12,14,13);R('#ddd',141,17,10,5);R('#4dd4ac',142,18,2,2);R('#ff6b6b',148,18,2,2)},
job:t=>{R('#6b4423',22,11,30,17);R('#8ecae6',24,13,12,13);R('#8ecae6',38,13,12,13);R('#fff',28,16,6,2);R('#fff',41,19,6,2);
 R('#333',133,11,16,16);R('#fff',134,12,14,14);const d=new Date(),m=d.getMinutes(),h=d.getHours()%12+m/60;
 const hand=(a,l)=>{for(let k=0;k<=l;k++)R('#222',141+Math.round(Math.sin(a)*k),19-Math.round(Math.cos(a)*k),1,1)};hand(m/60*6.283,6);hand(h/12*6.283,4)},
tesis:t=>{for(let i=0;i<9;i++)R('#3d4556',T+i*16,11,1,15);R('#5b6272',16,26,144,2);R('#8a94a6',16,26,144,1);
 R('#222',24,12,12,12);R('#ffd54a',25,13,10,10);R('#222',29,15,2,5);R('#222',29,21,2,1);
 R('#222',60,11,56,16);R('#0f2a2a',61,12,54,14);for(let i=0;i<9;i++){const h=2+Math.round((Math.sin(t*2+i)+1)*3);R('#4dd4ac',64+i*6,24-h,4,h)}R('#2f5d4a',63,24,50,1);
 R('#555',128,13,10,10);R((t*2|0)%2?'#ff3030':'#661010',130,15,6,6);
 R('#2c3050',142,12,14,12);for(let i=0;i<4;i++)R('#555',143,14+i*3,12,1)}
};
function drawObj(b,o,t){
 const X=o.x*T,Y=o.y*T,i=o.i||0,k=o.k,it=o.it;
 if(k=='npc'){drawChar(c,X,Y-3,0,0,o.p);return}
 if(k=='desk'){R('#2c3050',X+3,Y-7,10,8);R('#5fd35f',X+11,Y-5,1,1);R('#8b5a2b',X,Y+4,16,12);R('#a8713a',X,Y+4,16,2);R('#d9d9d9',X+3,Y+7,10,3);R((t*4|0)%2?'#7fd1ff':'#fff',X+4+((t*8|0)%6),Y+8,2,1);return}
 R('rgba(0,0,0,.18)',X+1,Y+15,14,2);
 if(k=='more'){R('#5a3a1e',X,Y+8,16,8);R('#8b5a2b',X,Y+7,16,2);R('#2c3050',X+2,Y+1,12,8);R('#ffd54a',X+3,Y+2,10,6);R('#2c3050',X+5,Y+4,5,1);R('#2c3050',X+9,Y+3,1,3);R('#2c3050',X+10,Y+4,1,1)}
 else if(k=='deco'&&DECO[it.g]){DECO[it.g](X,Y,t)}
 else if(k=='deco'){const g=it.g;
  if(g=='cm'){R('#2c3050',X+2,Y+1,12,14);R('#d64545',X+3,Y+2,10,3);R('#5fd35f',X+10,Y+3,2,1);R('#888',X+7,Y+6,2,2);R('#1a1d33',X+4,Y+9,8,5);R('#fff',X+6,Y+10,4,3);R('#6b3e1e',X+7,Y+10,2,1);
   if((t*3|0)%2){R('rgba(255,255,255,.7)',X+7,Y+8,1,1)}else{R('rgba(255,255,255,.7)',X+8,Y+7,1,1)}}
  else if(g=='cs'){R('#8b5a2b',X,Y+8,16,8);R('#a8713a',X,Y+7,16,2);R('#fff',X+2,Y+3,3,4);R('#6b3e1e',X+3,Y+4,1,1);R('#fff',X+6,Y+4,3,3);R('#6b3e1e',X+7,Y+5,1,1);R('#2c3050',X+10,Y+2,4,6);R('#6b3e1e',X+11,Y+5,2,3);R('#d64545',X+10,Y+1,4,1)}
  else if(g=='pl'){R('#c0623a',X+4,Y+10,8,6);R('#a04a28',X+4,Y+10,8,1);R('#245c2a',X+3,Y+2,10,9);R('#3f8f45',X+5,Y+3,6,5);R('#4fae56',X+7,Y+4,2,2)}
  else{R('#8ecae6',X+4,Y+1,8,6);R('rgba(255,255,255,.5)',X+5,Y+2,2,4);R('#e8e8e8',X+4,Y+7,8,9);R('#d64545',X+7,Y+9,2,2);R('#bdbdbd',X+4,Y+14,8,2)}}
 else if(b.k=='proj'){const cs=['#ff6b6b','#4dd4ac','#ffd54a','#6ba8ff','#c78bff'];
  R('#2c3050',X+1,Y+1,14,9);R(cs[i%5],X+2,Y+2,12,7);R('#fff',X+3,Y+3,5,1);R('rgba(255,255,255,.6)',X+3,Y+5,8,1);R('rgba(255,255,255,.6)',X+3,Y+7,6,1);R('#fff',X+12,Y+3,1,1);
  R('#7a5230',X+2,Y+10,12,6);R('#a06a3a',X+2,Y+9,12,2)}
 else if(b.k=='soc'){const g=it.g,col=it.col;
  R('#6b4423',X+5,Y+13,6,3);R(col,X+3,Y+1,10,13);R(col,X+2,Y+2,12,11);R('rgba(255,255,255,.25)',X+3,Y+2,10,1);
  if(g=='yt'){R('#fff',X+6,Y+4,1,7);R('#fff',X+7,Y+5,1,5);R('#fff',X+8,Y+6,1,3);R('#fff',X+9,Y+7,1,1)}
  else if(g=='tt'){R('#25f4ee',X+7,Y+3,1,7);R('#fe2c55',X+10,Y+5,1,6);R('#fff',X+8,Y+3,2,7);R('#fff',X+10,Y+3,2,2);R('#fff',X+5,Y+8,4,4)}
  else if(g=='ig'){R('#fff',X+4,Y+3,8,8);R(col,X+5,Y+4,6,6);R('#fff',X+7,Y+6,2,2);R('#fff',X+10,Y+4,1,1)}
  else{R('#fff',X+4,Y+6,2,6);R('#fff',X+4,Y+3,2,2);R('#fff',X+7,Y+6,2,6);R('#fff',X+9,Y+6,3,2);R('#fff',X+11,Y+8,1,4)}}
 else if(b.k=='cert'){const cs=['#d64545','#3d7de0','#4a9d7a','#e0b23a','#8a5cc7','#ff8fb1','#2fb7c9','#f08a3c'];
  R('#6b4423',X,Y,16,16);R('#8b5a2b',X,Y,16,2);R('#4a2f17',X+1,Y+2,14,13);
  R('#fff6d6',X+3,Y+3,10,9);R(cs[i%8],X+3,Y+3,10,2);R('#bbb',X+5,Y+6,6,1);R('#bbb',X+5,Y+8,4,1);R('#ffd54a',X+9,Y+9,3,3);R('#d64545',X+10,Y+12,1,2)}
 else if(b.k=='job'){R('#8a94a6',X+2,Y+2,12,14);R('#a9b3c4',X+3,Y+3,10,6);R('#a9b3c4',X+3,Y+10,10,5);R('#333',X+7,Y+6,2,1);R('#333',X+7,Y+12,2,1);R('#fff',X+6,Y+4,4,1);
  if(it.cv){R('#fff',X+4,Y-1,8,4);R('#bbb',X+5,Y,5,1);R('#d64545',X+10,Y,2,2)}}
 else if(b.k=='tesis'){
  if(it.g=='scr'){R('#2c3050',X,Y+1,16,12);R('#0f2a2a',X+1,Y+2,14,10);R('#4dd4ac',X+3,Y+4,8,1);R('#4dd4ac',X+3,Y+6,10,1);R('#4dd4ac',X+3,Y+8,6,1);R((t*2|0)%2?'#4dd4ac':'#0f2a2a',X+10,Y+8,2,2);R('#555e72',X+6,Y+13,4,2);R('#555e72',X+3,Y+15,10,1)}
  else{R('#1a1d33',X+1,Y+1,14,12);R('#2c3050',X+2,Y+2,12,10);R('#6ba8ff',X+5,Y+3,1,8);R('#4dd4ac',X+4,Y+4,3,2);R('#4dd4ac',X+4,Y+8,3,2);R('#ffd54a',X+6,Y+6,5,1);R('#ffd54a',X+10,Y+5,3,3);R('#555e72',X+6,Y+13,4,2);R('#555e72',X+3,Y+15,10,1)}}
 else{R('#8b5a2b',X+1,Y+1,14,11);R('#2f5d4a',X+2,Y+2,12,9);R('#fff',X+4,Y+4,6,1);R('#fff',X+4,Y+6,8,1);R('#fff',X+4,Y+8,4,1);R('#6b4423',X+1,Y+12,14,4);R('#d64545',X+11,Y+10,3,3)}
 if(k=='item'||k=='more'){const a=Math.floor(Y-3+Math.sin(t*5+o.x)*1.5);R('#ffd54a',X+6,a,5,1);R('#ffd54a',X+7,a+1,3,1);R('#ffd54a',X+8,a+2,1,1)}
}
function drawRoom(t){
 const b=cur(),sk=b.sk||['#e8dcc0','#d4c6a4','#c89a62','#bf8f58','#c0392b','#6b3e1e'];R('#3a3350',0,0,IW*T,IH*T);
 R(sk[0],T,0,9*T,2*T);R(sk[1],T,28,9*T,4);
 for(let y=2;y<7;y++)for(let x=1;x<10;x++)R((x+y)&1?sk[2]:sk[3],x*T,y*T,T,T);
 R(sk[4],5*T+1,7*T,14,T);
 c.font='8px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle=sk[5];c.fillText(b.n,88,9);(WALL[b.k]||(()=>{}))(t);
 Object.values(b.om).sort((p,q)=>p.y-q.y).forEach(o=>drawObj(b,o,t));
}
