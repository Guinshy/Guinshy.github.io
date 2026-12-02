// Estado del juego, movimiento, diálogos, controles y menú.
/* ---- estado ---- */
let S={loc:'town',px:START.x,py:START.y,d:1,mv:false,p:0,alt:0,nx:0,ny:0},F=null,D=null,held=[],playing=false;
const cur=()=>B.find(b=>b.id==S.loc);
const walk=(x,y)=>S.loc=='town'?(x>=0&&y>=0&&x<TW&&y<TH&&tm[y*TW+x]!=2&&tm[y*TW+x]!=3):((x>=1&&x<=9&&y>=3&&y<=6&&!cur().om[y*20+x])||(x==5&&y==7));
function go(loc,x,y,d){F={a:0,ph:0,cb:()=>{S.loc=loc;S.px=x;S.py=y;S.d=d}}}
function arrive(){
 if(S.loc=='town'){if(tm[S.py*TW+S.px]==4){const b=B.find(b=>b.x+2==S.px&&b.y+3==S.py);go(b.id,5,6,1)}}
 else if(S.py==7){const b=cur();go('town',b.x+2,b.y+4,0)}
}
function say(it){D={it,pg:0,txt:it.t[0],pos:0,last:''};$('dlg').style.display='block';$('dn').textContent=it.n}
function showD(){
 const done=D.pos>=D.txt.length,s=D.txt.slice(0,Math.floor(D.pos));
 if(s!==D.last){$('dt').textContent=s;D.last=s}
 const end=done&&D.pg==D.it.t.length-1;
 const da=$('da');da.style.display=done?'block':'none';da.textContent='▼ PRESIONA '+(matchMedia('(pointer:coarse)').matches?'A':'ENTER')+(end?' PARA CERRAR':' PARA CONTINUAR');
 const l=$('dl');l.style.display=end&&D.it.u?'block':'none';if(D.it.u)l.href=D.it.u;
}
function act(){
 if(!playing)return;
 if(D){
  if(D.pos<D.txt.length)D.pos=D.txt.length;
  else if(D.pg<D.it.t.length-1){D.pg++;D.txt=D.it.t[D.pg];D.pos=0;D.last=''}
  else{D=null;$('dlg').style.display='none'}
  return}
 if(S.mv||F)return;
 if(S.loc=='town'){const fx=S.px+DX[S.d],fy=S.py+DY[S.d],o=TOBJ.find(o=>fx>=o.x&&fx<o.x+o.w&&fy>=o.y&&fy<o.y+o.h);if(o)say(o.it);return}
 const o=cur().om[(S.py+DY[S.d])*20+S.px+DX[S.d]];if(o)say(o.it);
}
function update(dt){
 if(F){if(F.ph==0){F.a+=dt*4;if(F.a>=1){F.a=1;F.cb();F.ph=1}}else{F.a-=dt*4;if(F.a<=0)F=null}return}
 if(D){if(D.pos<D.txt.length)D.pos+=dt*40;showD();return}
 if(S.mv){S.p+=dt*72;if(S.p>=16){S.px=S.nx;S.py=S.ny;S.mv=false;S.p=0;S.alt^=1;arrive()}}
 if(!S.mv&&!F){const d=held[held.length-1];
  if(d!==undefined){S.d=d;const nx=S.px+DX[d],ny=S.py+DY[d];if(walk(nx,ny)){S.mv=true;S.p=0;S.nx=nx;S.ny=ny}}}
}
function render(t){
 R('#14101f',0,0,VW,VH);
 const town=S.loc=='town',W=(town?TW:IW)*T,H=(town?TH:IH)*T;
 const ppx=S.px*T+(S.mv?DX[S.d]*S.p:0),ppy=S.py*T+(S.mv?DY[S.d]*S.p:0);
 const cx=W<=VW?-(VW-W)/2:Math.max(0,Math.min(W-VW,ppx+8-VW/2)),cy=H<=VH?-(VH-H)/2:Math.max(0,Math.min(H-VH,ppy+8-VH/2));
 CX=Math.round(cx);CY=Math.round(cy);c.save();c.translate(-CX,-CY);
 town?drawTown(t,!!(D&&D.it===CHICA_MONTAÑA)):drawRoom(t);
 drawChar(c,Math.round(ppx),Math.round(ppy)-3,S.d,S.mv?(S.alt?1:2):0,CH);
 c.restore();
 if(F)R('rgba(0,0,0,'+F.a+')',0,0,VW,VH);
}
let last=0;
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;if(playing)update(dt);render(t/1000);requestAnimationFrame(loop)}

/* ---- entrada ---- */
const KD={ArrowDown:0,s:0,ArrowUp:1,w:1,ArrowLeft:2,a:2,ArrowRight:3,d:3};
const hold=d=>{if(!held.includes(d))held.push(d)},rel=d=>{held=held.filter(x=>x!=d)};
addEventListener('keydown',e=>{if(!playing)return;const k=e.key.length==1?e.key.toLowerCase():e.key;
 if(k in KD){e.preventDefault();hold(KD[k])}else if(['z','x','Enter',' '].includes(k)){e.preventDefault();if(!e.repeat)act()}});
addEventListener('keyup',e=>{const k=e.key.length==1?e.key.toLowerCase():e.key;if(k in KD)rel(KD[k])});
addEventListener('blur',()=>held=[]);
document.querySelectorAll('#pad [data-d]').forEach(b=>{const d=+b.dataset.d;
 b.onpointerdown=e=>{e.preventDefault();hold(d)};['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>rel(d)))});
$('pa').onpointerdown=e=>{e.preventDefault();act()};
document.addEventListener('contextmenu',e=>e.preventDefault());

/* ---- tamaño ---- */
function fit(){
 const s=Math.max(2,Math.ceil(innerWidth/(TW*T)),Math.ceil(innerHeight/(TH*T)));
 VW=Math.ceil(innerWidth/s);VH=Math.ceil(innerHeight/s);
 const cv=$('cv');cv.width=VW;cv.height=VH;c.imageSmoothingEnabled=false;
 const st=$('stage');st.style.width=VW*s+'px';st.style.height=VH*s+'px';st.style.setProperty('--s',s);
}
addEventListener('resize',fit);fit();

/* ---- menús y creador ---- */
const show=id=>{['title','creator'].forEach(i=>$(i).style.display=i==id?'flex':'none');$('menu').style.display=id?'flex':'none'};
const OPT=[['Sexo','sex',[0,1]],['Piel','skin',PAL.skin],['Pelo','hair',PAL.hair],['Gorra','hat',PAL.hat],['Ropa','shirt',PAL.shirt]];
function build(){
 const box=$('opts');box.innerHTML='';
 OPT.forEach(([l,k,v])=>{const row=document.createElement('div');row.className='row';row.innerHTML='<span>'+l+'</span>';
  v.forEach(val=>{const b=document.createElement('button');b.className=(k=='sex'?'b':'sw')+(CH[k]===val?' on':'');
   if(k=='sex')b.textContent=val?'CHICA':'CHICO';else b.style.background=val||'repeating-linear-gradient(45deg,#fff,#fff 4px,#ccc 4px,#ccc 8px)';
   b.onclick=()=>{CH[k]=val;build()};row.appendChild(b)});box.appendChild(row)});
}
let pf=0;const pc=$('pv').getContext('2d');
setInterval(()=>{pf++;pc.clearRect(0,0,16,16);drawChar(pc,0,0,[0,3,1,2][Math.floor(pf/8)%4],[0,1,0,2][pf%4],CH)},150);
$('start').onclick=()=>{build();show('creator')};
$('go').onclick=()=>{try{localStorage.setItem('pq_char',JSON.stringify(CH))}catch(e){}show(null);playing=true;document.body.classList.add('play');say(INTRO)};
show('title');requestAnimationFrame(loop);
