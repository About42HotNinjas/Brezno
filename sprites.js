// Brezno: slog »slovenski plakat«. Liki, ikone in oba svetova so narisani v kodi (SVG, brez zunanjih slik).
window.BREZNO_SPR=(()=>{
const N="#10243e",N2="#0a1830",M="#1f4a6b",B="#fff4dc",R="#d92f2b",RD="#9c1f2a",O="#ef5a37",Y="#ffc23d",T="#17897f",TD="#0f6a68",S="#7fb3bd",GR="#5d9a4a",GD="#3b7440",L="#a4632f",LD="#6d3d22";
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const f=n=>Math.round(n*10)/10;
const poly=p=>"M"+p.map(q=>f(q[0])+" "+f(q[1])).join("L")+"Z";
const P=(d,fill,x="")=>`<path d="${d}" fill="${fill}" ${x}/>`;
const PP=(p,fill,x)=>P(poly(p),fill,x);
const C=(x,y,r,fill,x2="")=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${x2}/>`;
const G=(x,y,s,c,r=0,sx=1)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${r}) scale(${f(s*100)/100*sx} ${f(s*100)/100})">${c}</g>`;
const line=(d,c,w,x="")=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${x}/>`;
const rect=(x,y,w,h,c)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}"/>`;
const url=s=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
const svg=(w,h,body,vb)=>url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb||`0 0 ${w} ${h}`}" width="${w}" height="${h}">${body}</svg>`);
const smooth=p=>{const n=p.length,g=i=>p[(i+n)%n];let d=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=0;i<n;i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d+"Z"};
const at=(x,y,w,h)=>q=>[x+q[0]*w,y+q[1]*h];

/* ---------- človeška ribica, gleda v levo; ph = faza zamaha telesa ---------- */
function ribica(ph=0,wave=18){
 const len=200,n=30,mid=t=>[28+t*len,62+Math.sin(t*5.4+.5-ph)*wave*(.22+t*.9)];
 const wd=t=>t<.13?13+Math.sin(t/.13*Math.PI*.5)*3.5-(t>.09?(t-.09)*50:0):t<.2?14.5:t<.62?13.5:13.5*(1-(t-.62)/.4)+.6;
 const side=(q,g=1)=>{const a=[];for(let i=0;i<=n;i++){const t=i/n,m=mid(t),e=mid(t+.01),l=Math.hypot(e[0]-m[0],e[1]-m[1]),w=wd(t)*g;a.push([m[0]-(e[1]-m[1])/l*w*q,m[1]+(e[0]-m[0])/l*w*q])}return a};
 const up=side(-1),dn=side(1),h=mid(0),nose=[h[0]-13,h[1]+1],body=smooth([nose,...up,...dn.slice().reverse()]);
 const a=[],b=[];for(let i=16;i<=n;i++){const t=i/n,m=mid(t),e=Math.sin((t-.53)/.47*Math.PI*.62)*17;a.push([m[0],m[1]-e]);b.push([m[0],m[1]+e])}
 const e=mid(1),fin=smooth([...a,[e[0]+16,e[1]-2],...b.reverse()]),belly=smooth([...dn.slice(1,28),...side(.28).slice(3,28).reverse()]);
 const g=mid(.17),sw=Math.sin(ph)*7;
 const gill=(k,l,c)=>{const r=k*Math.PI/180,x=Math.cos(r)*l,y=Math.sin(r)*l,mx=x*.5-y*.18,my=y*.5+x*.18;let s=line(`M0 0Q${f(mx)} ${f(my)} ${f(x)} ${f(y)}`,c,4.4,'stroke-linecap="round"');for(const q of[.45,.68,.9])for(const z of[-1,1]){const bx=x*q+(mx-x*.5)*2*q*(1-q),by=y*q+(my-y*.5)*2*q*(1-q),w=r+z*.9;s+=line(`M${f(bx)} ${f(by)}l${f(Math.cos(w)*l*.27)} ${f(Math.sin(w)*l*.27)}`,c,3,'stroke-linecap="round"')}return s};
 const gills=(as,c)=>as.map((k,i)=>`<g transform="translate(${f(g[0]+i*7-5)} ${f(g[1]+(k<0?-9:9))})">${gill(k+sw*(k<0?1:-1),25,c)}</g>`).join("");
 const leg=(t,dx,c)=>{const m=mid(t),y=m[1]+wd(t)*.7;dx+=Math.sin(ph+t*9)*4;return line(`M${f(m[0])} ${f(y)}q${f(dx*.2)} 8 ${f(dx)} 14M${f(m[0]+dx)} ${f(y+14)}l-6 2M${f(m[0]+dx)} ${f(y+14)}l-1 5M${f(m[0]+dx)} ${f(y+14)}l5 3`,c,5.4,'stroke-linecap="round" stroke-linejoin="round"')};
 return svg(270,124,P(fin,B)+gills([122,96],"#7d1626")+gills([-128,-95,-62],"#a11d2c")+leg(.27,-8,"#e0706c")+leg(.6,8,"#e0706c")+P(body,"#ffc4bb")+P(belly,"#f0857f")+leg(.24,5,"#ffc4bb")+leg(.57,-7,"#ffc4bb")+line(`M${f(nose[0]+3)} ${f(h[1]+5)}q6 5 13 1.5`,N,1.9,'stroke-linecap="round"')+C(h[0]-1,h[1]-4,2.5,N))}

/* ---------- Zlatorog, gleda v desno; k = kot nog, dy = poskok ---------- */
function zlatorog(k=[0,0,0,0],dy=0,nod=0){
 const near="M130 100L154 98C153 122 147 138 148 156L150 184H137L138 158C136 140 128 124 130 100Z",far="M112 100L134 102C139 122 142 140 144 156L147 184H134L133 158C130 140 116 124 112 100Z",hind="M42 96C38 116 53 126 50 141C46 154 48 166 49 184H62C61 168 62 156 67 144C74 130 84 122 82 104Z";
 const leg=(d,hx,px,c,a,dx=0)=>`<g transform="translate(${dx} ${dx?-3:0}) rotate(${a} ${px} 104)">${P(d,c)}${P(`M${hx} 178h14v9h-16Z`,N)}</g>`;
 const body="M38 104C34 88 50 78 74 81C98 84 112 82 123 71C132 62 135 50 139 40L165 50C163 68 161 86 156 100C151 114 140 119 127 118C108 120 86 115 70 121C53 126 42 118 38 104Z",shade="M38 104C50 112 70 104 92 106C116 109 138 106 156 100C151 114 140 119 127 118C108 120 86 115 70 121C53 126 42 118 38 104Z";
 const head="M137 43C134 30 144 21 156 23C168 26 177 38 187 49C192 56 186 63 177 61C166 61 156 60 148 57C141 54 138 50 137 43Z",horn="M146 27C146 8 146 -6 137 -8C128 -9 127 0 130 7C121 2 121 -18 137 -18C155 -18 156 6 156 25Z";
 return svg(230,214,`<g transform="translate(0 ${f(22+dy)})">${leg(far,133.5,124,M,k[1],15)}${leg(hind,48.5,60,M,k[3],15)}${P("M42 98C32 92 26 100 29 112C38 113 43 107 46 102Z",S)}${P(body,B)}${P(shade,S)}${leg(near,136.5,142,B,k[0])}${leg(hind,48.5,60,B,k[2])}${P("M126 72C130 88 126 98 118 106C132 108 146 104 154 92C160 78 160 66 163 56Z",B)}
 <g transform="rotate(${nod} 146 60)">${P(horn,"#c98414",'transform="translate(9 3)"')}${P(horn,Y)}${P("M143 34C133 25 122 25 117 31C124 39 135 42 143 41Z",S)}${P(head,B)}${line("M148 38C158 38 168 46 180 54",M,5.5,'stroke-linecap="round"')}${C(160,37,2.7,N)}${C(185,52,2.8,N)}</g></g>`,"0 -20 230 214")}

const cache={},memo=(k,fn)=>cache[k]||(cache[k]=fn());
const frames=kind=>memo("f"+kind,()=>kind==="goat"?[zlatorog(),...Array.from({length:6},(_,i)=>{const a=i/6*6.283;return zlatorog([Math.sin(a)*24,Math.sin(a+.7)*24,Math.sin(a+3.4)*24,Math.sin(a+4.1)*24],-Math.abs(Math.sin(a))*7,Math.sin(a)*4)})]:Array.from({length:8},(_,i)=>ribica(i/8*6.283)));

/* ---------- ikone stopenj 24 x 24 ---------- */
const I={
drop:P("M12 2C9 7 5 10.500 5 15a7 7 0 0 0 14 0C19 10.500 15 7 12 2Z","#4fb0cf")+P("M12 2C15 7 19 10.500 19 15a7 7 0 0 1-7 7Z","#2d87ad"),
pebble:PP([[2,18],[5,10],[12,6],[19,9],[22,17],[17,21],[6,21]],"#cdb98a")+PP([[12,6],[19,9],[22,17],[17,21],[13,14]],"#9c8558"),
stal:PP([[4,2],[20,2],[12,23]],"#e6cf9f")+PP([[13,2],[20,2],[12,23]],"#b08d5b"),
crystal:PP([[12,1],[19,9],[16,22],[8,22],[5,9]],"#9b86e8")+PP([[12,1],[5,9],[8,22],[11,10]],"#d6cbff")+PP([[12,1],[19,9],[16,22],[14,10]],"#6a52c4"),
olmi:P("M2 13C2 9 6 8 10 9C15 10 18 10 23 13C18 16 14 16 9 16C5 17 2 16 2 13Z","#ff9f9a")+line("M7 9L5 3M9 9L10 3M7 16L5 21M9 16L10 21",RD,2.2,'stroke-linecap="round"')+C(5,12,1,N),
rock:PP([[1,20],[7,7],[11,11],[15,5],[23,20]],"#9fb3bd")+PP([[15,5],[23,20],[13,20],[16,12]],"#6a838f"),
pine:PP([[12,1],[20,12],[17,12],[22,20],[2,20],[7,12],[4,12]],GR)+PP([[12,1],[20,12],[17,12],[22,20],[12,20]],GD)+rect(10.500,20,3,3,LD),
gentian:line("M12 23V14",GD,2.4)+P("M5 3L8.500 6L12 2L15.500 6L19 3L17 12C16 15 8 15 7 12Z","#3f6fe0")+P("M12 2L15.500 6L19 3L17 12C16 14 14 14.500 12 14.500Z","#2a4db0"),
edel:[0,51,103,154,206,257,309].map(a=>P("M12 12C9 9 9.500 4 12 1.500C14.500 4 15 9 12 12Z",a%2?"#d9cba6":"#efe3c2",`transform="rotate(${a} 12 12)"`)).join("")+C(12,12,3.2,Y),
horn:P("M8 22C4 14 5 5 12 3C17 2 20 5 19 9C16 6 13 7 12 10C11 13 12 17 14 21Z",Y)+P("M19 9C16 6 13 7 12 10C11 13 12 17 14 21L11 21.500C9 14 10 6 19 9Z","#c98414"),
miss:C(12,12,10,"#8b97a3")+line("M8 8l8 8M16 8l-8 8","#fff",2.8,'stroke-linecap="round"')};
const icon=n=>memo("i"+n,()=>svg(96,96,I[n],"0 0 24 24"));

/* ---------- motivi ---------- */
const mark=(x,y,r)=>C(x,y,r,R)+C(x,y,r*.56,"#fff");
const nagelj=(x,y,s,rot=0)=>G(x,y,s,line("M0 0C2 -14 -2 -26 0 -40",GD,3)+P("M0 -10C-12 -12 -18 -22 -19 -32C-8 -30 -1 -22 0 -10Z",GR)+P("M0 -4C11 -7 17 -15 18 -25C8 -23 1 -16 0 -4Z",GD)+P("M-6 -50L-4 -38Q0 -34 4 -38L6 -50Z",GD)+P("M-5 -48L-21 -57L-17 -60L-22 -66L-15 -67L-16 -74L-9 -72L-6 -79L0 -74L6 -79L9 -72L16 -74L15 -67L22 -66L17 -60L21 -57L5 -48Z",R)+P("M-3 -49L-11 -62L-5 -61L0 -68L5 -61L11 -62L3 -49Z","#ff7a62"),rot);
const roza=(x,y,s)=>G(x,y,s,[0,72,144,216,288].map(a=>P("M0 0C-8 -4 -8 -15 -3 -16L0 -13L3 -16C8 -15 8 -4 0 0Z","#ff8fa3",`transform="rotate(${a})"`)).join("")+C(0,0,3.4,Y));
const encijan=(x,y,s)=>G(x,y,s,line("M0 0V-10",GD,3)+P("M-10 -26L-5 -22L0 -28L5 -22L10 -26L7 -12C5 -7 -5 -7 -7 -12Z","#3f6fe0"));
const srce=(x,y,s,c,i)=>G(x,y,s,P("M0 14C-18 1 -15 -14 -6 -14C-2 -14 0 -11 0 -8C0 -11 2 -14 6 -14C15 -14 18 1 0 14Z",c)+P("M0 7C-8 0 -7 -7 -3 -7C-1 -7 0 -5 0 -4C0 -5 1 -7 3 -7C7 -7 8 0 0 7Z",i));
const pas=()=>memo("pas",()=>{let s=rect(0,0,156,34,B)+rect(0,0,156,3,R)+rect(0,31,156,3,R);for(let i=0;i<3;i++)s+=srce(i*78,17,.72,R,B);
 for(let i=0;i<2;i++){const x=i*78;s+=line(`M${x+14} 17Q${x+20} 8 ${x+27} 16M${x+64} 17Q${x+58} 26 ${x+51} 18`,R,2)+C(x+15,17,2,N)+C(x+63,17,2,N)+G(x+39,17,1,P("M0 11L-11 -2L-7 -3L-9 -9L-3 -7L0 -12L3 -7L9 -9L7 -3L11 -2Z",i%2?N:R)+P("M0 6L-4 -2L0 -5L4 -2Z",B))}return svg(156,34,s)});
const ZAS=rect(0,0,96,22,"#fff")+rect(0,22,96,22,"#2457a8")+rect(0,44,96,22,R)+P("M12 6H40V28Q40 42 26 48Q12 42 12 28Z",R)+P("M15 6H37V28Q37 40 26 44.500Q15 40 15 28Z","#2457a8")+P("M16 33L20 22L22.500 25L26 14L29.500 25L32 22L36 33Q33 40 26 43Q19 40 16 33Z","#fff");
const zastava=()=>memo("zas",()=>svg(96,66,ZAS));
const stolp=(x,y,s)=>G(x,y,s,rect(-9,-34,18,34,B)+rect(1,-34,8,34,S)+rect(-4,-20,8,20,N)+rect(-9,-36,18,3,N)+P("M-12 -35L0 -52L12 -35Z",R)+P("M0 -52L12 -35H2Z",RD)+line("M0 -50V-80",N,2));
const kozolec=(x,y,s)=>{let b="";for(const[a,c]of[[8,Y],[72,"#e0a02c"]])b+=rect(a,-40,28,32,c);for(let i=0;i<6;i++)b+=rect(2,-46+i*7.4,128,2.6,LD);for(const a of[2,34,66,98,126])b+=rect(a,-54,5,56,L);return G(x,y,s,b+P("M-10 -50L6 -70H126L142 -50Z",RD)+P("M-10 -50L6 -70H20L8 -50Z",R)+rect(-10,-51,152,4,N))};
const cerkev=(x,y,s)=>G(x,y,s,rect(12,-24,38,24,B)+P("M8 -23L18 -40H48L55 -23Z",R)+rect(24,-16,5,9,N)+rect(36,-16,5,9,N)+rect(-6,-50,18,50,B)+rect(5,-50,7,50,S)+rect(-1,-43,6,9,N)+P("M-9 -49C-8 -58 0 -58 1 -66L3 -80L5 -66C6 -58 14 -58 15 -49Z",N)+line("M3 -80V-90M-1 -86H7",N,1.8));
const koca=(x,y,s)=>G(x,y,s,rect(-40,-34,80,34,B)+rect(8,-34,32,34,S)+P("M-50 -32L-30 -58H34L50 -32Z",R)+P("M8 -32L34 -58L50 -32Z",RD)+[-30,-14,16].map(a=>rect(a,-24,9,11,N)+rect(a+1.5,-22.500,6,8,Y)).join("")+rect(0,-22,9,22,LD));
const smreka=(x,y,h,w=h*.36)=>PP([[x-w,y],[x,y-h],[x,y]],M)+PP([[x,y-h],[x+w,y],[x,y]],N);
const oblak=c=>memo("ob"+c,()=>svg(200,72,P("M0 72A24 24 0 0 1 24 44A40 40 0 0 1 96 32A32 32 0 0 1 150 44A25 25 0 0 1 200 72Z",c)));
const crystal=(x,y,s,c,r=0)=>G(x,y,s,P("M-12 0L-17 -26L-9 -44L-1 -26L-2 0Z",c[1])+P("M-9 -44L-8 0H-12L-17 -26Z",c[0])+P("M-4 0L-7 -46L4 -72L15 -44L12 0Z",c[1])+P("M4 -72L-7 -46L-4 0H4Z",c[0])+P("M10 0L11 -20L20 -34L27 -18L22 0Z",c[2]),r);
const zavesa=(x,y,w,l,a,b,c)=>PP([[x-w,y],[x-w*.62,y+l*.62],[x-w*.3,y+l*.5],[x,y+l],[x+w*.34,y+l*.54],[x+w*.66,y+l*.7],[x+w,y]],b)+PP([[x-w,y],[x-w*.62,y+l*.62],[x-w*.4,y]],a)+PP([[x-w*.12,y],[x,y+l],[x+w*.2,y]],a)+PP([[x+w*.5,y],[x+w*.66,y+l*.7],[x+w*.74,y]],c);
const briljant=(x,y,s)=>{let b="",yy=0;for(const[w,h]of[[34,30],[30,28],[31,26],[25,26],[26,24],[19,24],[20,20],[12,20]]){b+=P(`M${-w} ${yy}Q${-w-4} ${yy-h} ${-w*.72} ${yy-h-5}H${w*.72}Q${w+4} ${yy-h} ${w} ${yy}Q${w*.5} ${yy+8} 0 ${yy+3}T${-w} ${yy}Z`,B)+P(`M${w*.15} ${yy+3}Q${w*.3} ${yy-h*.5} ${w*.2} ${yy-h-5}H${w*.72}Q${w+4} ${yy-h} ${w} ${yy}Q${w*.5} ${yy+8} ${w*.15} ${yy+3}Z`,S)+line(`M${-w*.55} ${yy}Q${-w*.6} ${yy-h*.6} ${-w*.45} ${yy-h}`,"#f0d9b0",2.4);yy-=h}return G(x,y,s,b+P(`M-10 ${yy+2}Q0 ${yy-20} 10 ${yy+2}Z`,B))};
const kapnik=(x,y,q,h,a=S,b=M)=>PP([[x-q,y],[x-q*.2,y-h],[x,y]],a)+PP([[x-q*.2,y-h],[x+q,y],[x,y]],b);
const TG=[[0,1],[.07,.84],[.13,.76],[.19,.56],[.235,.44],[.275,.385],[.31,.43],[.345,.36],[.39,.22],[.43,.14],[.46,.05],[.5,0],[.545,.06],[.58,.18],[.63,.3],[.67,.385],[.715,.33],[.75,.37],[.79,.5],[.85,.66],[.92,.8],[1,1]];
const TS=[[[.5,0],[.545,.06],[.58,.18],[.63,.3],[.67,.385],[.63,.5],[.66,.64],[.6,.76],[.63,1],[.47,1],[.52,.8],[.47,.64],[.54,.46],[.49,.32],[.525,.18]],[[.715,.33],[.75,.37],[.79,.5],[.85,.66],[.92,.8],[1,1],[.75,1],[.79,.82],[.73,.66],[.76,.5]],[[.275,.385],[.31,.43],[.345,.36],[.36,.5],[.32,.62],[.36,.78],[.3,1],[.18,1],[.25,.76],[.22,.62],[.29,.52]]];
const TB=[[[.13,.76],[.19,.56],[.2,.7],[.14,.86],[.17,1],[0,1],[.07,.84]],[[.43,.14],[.46,.05],[.465,.2],[.43,.36],[.45,.52],[.4,.7],[.42,.88],[.38,1],[.36,.78],[.4,.56],[.38,.42]]];
const triglav=(x,y,w,h)=>{const m=at(x,y,w,h);return PP(TG.map(m),B)+TB.map(p=>PP(p.map(m),S)).join("")+TS.map(p=>PP(p.map(m),M)).join("")};
const greben=(W,y,h,seed,a,b,dno=900)=>{const q=rnd(seed),p=[],sh=[];let x=-40;while(x<W+40){const w=(52+q()*44)*Math.max(1,W/700),t=y-h*(.45+q()*.55);p.push([x,y-h*q()*.25],[x+w*.55,t]);sh.push([[x+w*.55,t],[x+w,y],[x+w*.7,y+30],[x+w*.42,y+30],[x+w*.62,y-h*.2]]);x+=w}return PP([[-40,y+dno],...p,[W+90,y],[W+90,y+dno]],a)+sh.map(z=>PP(z,b)).join("")};
const zmaj=()=>memo("zm",()=>svg(300,150,P("M10 150C0 96 60 66 130 74C150 40 190 26 214 34L206 12L228 30L236 6L246 32C274 38 292 58 296 76C290 90 262 90 246 88C236 104 232 124 240 150Z","#1d4d63")+P("M60 80L70 52L88 76L104 44L118 74L134 40L144 68L164 36L172 56","#2f6f86")+P("M70 150C90 100 130 96 160 118C130 118 120 134 124 150Z","#143a4e")));

/* ---------- ozadja, ki stojijo za svetom (plasti se z globino prelivajo) ---------- */
const JB=[["#7d2a35","#a83a35","#cf5236","#ee7a3c","#ffae52","#ffd58a"],["#4b2036","#74303a","#9c4038","#c55a3c","#e08548","#f5b266"],["#0c4355","#0f5c69","#167a7f","#2a9c96","#5fc2b2","#a8e0cb"],["#121f4a","#1b2f68","#284588","#3c62a8","#6489c9","#a0b9ea"],["#1c1030","#2e1842","#4a2352","#6d3160","#97476c","#c4677a"],["#04070f","#070c18","#0a1322","#0e1a2e","#12233b","#182d49"]];
const oboki=(cs,W,H,cx,hw,seed)=>{let b=rect(0,0,W,H,cs[0]);cs.slice(1).forEach((c,i)=>{const q=rnd(seed+i),rx=hw*(1.02-i*.15),top=H*(.03+i*.075),ry=H*.36,p=[[cx-rx*1.08,H+40]];for(let k=0;k<=9;k++){const a=Math.PI*(1-k/9);p.push([cx+Math.cos(a)*rx*(.93+q()*.14),top+ry-Math.sin(a)*ry*(.93+q()*.12)])}p.push([cx+rx*1.08,H+40]);b+=PP(p,c)});return b};
const NB=[["#5fb0d0","#86c6dc","#b3dce4","#ffe7b8"],["#3f97c4","#69b3d6","#9dd0e2","#ffeecb"],["#1f5f9c","#3b86bd","#6fb0d4","#b9dcea"]];
function ozadje(id,W,H,cx,hw){
 if(id==="jama")return JB.map((c,i)=>svg(W,H,oboki(c,W,H,cx,hw,31+i*7)));
 const k=Math.min(1.5,Math.max(1,W/500)),tw=Math.min(W*1.3,900),th=tw*.6,tx=cx+Math.min(W*.31,330);
 return{nebo:NB.map((c,i)=>svg(W,H,rect(0,0,W,H,c[0])+[.3,.48,.64].map((q,j)=>P(`M-10 ${H*q+12}Q${W*.23} ${H*q-18+j*6} ${W*.5} ${H*q+4}T${W+10} ${H*q-6}V${H}H-10Z`,c[j+1])).join("")+C(cx-Math.min(W*.36,330),H*.29,26*k,Y))),
  grebeni:svg(W,H,greben(W,H*.66,H*.13,5,"#a5cbd8","#8ab8c9")),triglav:svg(W,H,triglav(tx-tw/2,H*.27,tw,th)+stolp(tx,H*.275,.6*k)+G(tx+1,H*.275-48*k,.16*k,ZAS)+greben(W,H*.74,H*.09,23,"#7fb3bd","#659dac")+P(`M-10 ${H*.76}Q${W*.2} ${H*.68} ${W*.45} ${H*.76}T${W+10} ${H*.73}V${H*2}H-10Z`,T))}}

/* ---------- polica v steni: s = -1 leva, 1 desna; vrne tudi vrh za postavitev predmetov ---------- */
const polica=(s,xw,y,len,h,c,seed)=>{const q=rnd(seed),x=k=>xw-s*len*k;return PP([[xw+s*60,y-6],[x(.2),y-4],[x(.82),y],[x(1),y+h*.1],[x(.9),y+h*.32],[x(.6),y+h*(.5+q()*.15)],[x(.25),y+h*.8],[xw+s*60,y+h]],c[0])+PP([[x(1),y+h*.1],[x(.9),y+h*.32],[x(.6),y+h*.55],[x(.25),y+h*.8],[xw+s*60,y+h],[xw+s*60,y+h*.55],[x(.3),y+h*.34],[x(.7),y+h*.22]],c[1])};
const tabla=(x,y,t)=>`<g transform="translate(${f(x)} ${f(y)})">${PP([[0,0],[12,-12],[74,-12],[74,12],[12,12]],R)}<text x="43" y="5" text-anchor="middle" fill="#fff" font-family="Righteous,sans-serif" font-size="14">${t}</text></g>`;

/* ---------- svet jame: vrne { svg, luci, predmeti } ---------- */
function jama({W,wh,y0,cx,PXM,half,maxd,lab}){
 const Z=m=>m*PXM+y0,q=rnd(4711),WA=266,yw=Z(WA);
 const edge=(s,off,jit,add)=>{const p=[];for(let y=y0-6;y<=wh+40;y+=46)p.push([cx+s*(half(y)+add+(q()-.5)*jit),y+(q()-.5)*14]);return p};
 const stena=(s,p,c)=>PP([[s<0?-20:W+20,y0-6],...p,[s<0?-20:W+20,wh+40]],c);
 let a="",b="",luci="",pred="";
 const E={};for(const s of[-1,1]){const mid=edge(s,0,30,-14),out=edge(s,0,34,16);E[s]=out;a+=stena(s,mid,"url(#jm)");b+=stena(s,out,"url(#jn)");
  for(let i=1;i<out.length-1;i++)if(q()<.55){const[x,y]=out[i],[x2,y2]=out[i+1],w=18+q()*40;b+=PP([[x,y],[x2,y2],[x+s*w,y+20+q()*20]],"url(#js)",`opacity="${f(.5+q()*.5)}"`)}}
 const xw=(s,y)=>cx+s*half(y),pc=["url(#jp)","url(#jn)"],big=W>=600?1.35:1;
 const pol=(m,s,len,h,fn,sd)=>{const y=Z(m),x=xw(s,y);b+=polica(s,x+s*14,y,len*big,h,pc,sd||m);if(fn)fn(x-s*len*big*.5,y,s)};
 const viseci=(m,s,len,n)=>pol(m,s,len,54,(x,y)=>{for(let i=0;i<n;i++){const u=x-s*(len*.36-i*len*.3);b=zavesa(u,y+18,11+q()*7,64+q()*70,M,N,S)+b}});
 // most kot v Škocjanskih jamah
 {const y=Z(44),w=half(y)+26;let s=P(`M${cx-w} ${y}Q${cx} ${y+20} ${cx+w} ${y}V${y+8}Q${cx} ${y+28} ${cx-w} ${y+8}Z`,N2);const n=Math.round(w/11);for(let i=0;i<=n;i++){const x=cx-w+i*2*w/n,t=(x-cx)/w,yy=y+10-10*t*t;s+=line(`M${f(x)} ${f(yy+2)}V${f(yy-16)}`,N2,2.2);if(i%4==2)luci+=`<i class="svetilka" style="left:${f(x)}px;top:${f(yy-22)}px;animation-delay:-${f(q()*3)}s"></i>`}s+=line(`M${cx-w} ${y-15}Q${cx} ${y+5} ${cx+w} ${y-15}`,N2,2.4);a+=s}
 // kapniška dvorana
 viseci(74,-1,92,3);viseci(92,1,96,3);viseci(118,-1,84,3);
 pol(150,1,112,70,(x,y)=>{b+=briljant(x-4,y+2,.72*big)+kapnik(x-44,y+2,9,40)});
 viseci(168,-1,104,3);pol(196,-1,104,60,(x,y)=>{b+=kapnik(x,y+2,15,92)+kapnik(x+26,y+2,10,54)+kapnik(x-24,y+2,10,46)});
 viseci(212,1,92,3);pol(236,1,96,56,(x,y)=>{b+=briljant(x,y+2,.44*big)+kapnik(x-30,y+2,9,48)});
 for(let i=0;i<4;i++)pred+=`<i class="netopir" style="left:${f(cx+(q()-.5)*half(Z(60)))}px;top:${f(Z(56+i*34))}px;animation-delay:-${f(q()*6)}s"></i>`;
 // podzemna reka: od tu naprej smo pod vodo
 const reka=`<rect x="0" y="${f(yw)}" width="${W}" height="${f(wh-yw)}" fill="#1590a0" opacity=".2"/>`;
 pred+=`<i class="val" style="top:${f(yw-13)}px"></i><i class="val drugi" style="top:${f(yw+4)}px"></i>`;
 pol(300,-1,100,60,(x,y)=>{b+=kapnik(x+10,y+2,12,50)});pol(338,1,110,64,(x,y)=>{b+=crystal(x,y+3,.7,["#d7fff4","#6fd8c6","#2a9c96"],-6)});pol(372,-1,92,56);
 // kristalna dvorana
 const K=[["#e3dbff","#9b86e8","#6a52c4"],["#d7fff4","#6fd8c6","#2a9c96"],["#ffe0e6","#ff9fb4","#e0607f"]];
 [[412,1],[446,-1],[478,1],[512,-1],[548,1],[584,-1],[640,1],[690,-1],[742,1]].forEach(([m,s],i)=>pol(m,s,104,62,(x,y)=>{const k=K[m>590?2:i%2],z=(.8+q()*.5)*big;b+=crystal(x,y+4,z,k,-8+q()*16)+crystal(x-s*34,y+5,z*.5,k,10);luci+=`<i class="sij" style="left:${f(x)}px;top:${f(y-30*z)}px;--c:${k[1]};--r:${f(120*z)}px;animation-delay:-${f(q()*4)}s"></i>`}));
 // dom človeške ribice: mladiči
 for(let i=0;i<7;i++)luci+=`<img class="mladic" alt="" src="${frames("olm")[i%8]}" style="left:${f(cx+(q()-.5)*half(Z(680))*1.3)}px;top:${f(Z(612+i*23))}px;width:${f(44+q()*26)}px;animation-delay:-${f(q()*9)}s;animation-duration:${f(8+q()*6)}s">`;
 // neznano dno: tu spi lintver
 {const y=Z(maxd-22),w=Math.min(W*.8,360);b+=PP([[-20,y+34],[cx-w*.6,y+6],[cx,y+18],[cx+w*.6,y+2],[W+20,y+30],[W+20,wh+60],[-20,wh+60]],"#050a14");luci+=`<img class="zmaj" alt="" src="${zmaj()}" style="left:${f(cx-w/2)}px;top:${f(y-w/2+22)}px;width:${f(w)}px">`;luci+=`<i class="oko" style="left:${f(cx+w*.36)}px;top:${f(y-w*.27+22)}px"></i>`}
 for(let m=100;m<=maxd-50;m+=100){const y=Z(m)-20,x=xw(1,y);b+=tabla(Math.min(W-76,x-8),y,lab(m))}
 // površje: Kras
 const h=half(y0)+6,g=y0-26,wd=Math.max(1,W/600);
 const nad=rect(0,-20,W,y0+14,"#86c6dc")+P(`M-10 ${y0-330}Q${W*.25} ${y0-360} ${W*.5} ${y0-336}T${W+10} ${y0-346}V${y0}H-10Z`,"#b3dce4")+C(cx+Math.min(W*.34,320),y0-330,28,Y)+greben(W,y0-120,120,5,"#a5cbd8","#8ab8c9",100)+P(`M-10 ${y0-90}Q${W*.22} ${y0-170} ${W*.5} ${y0-96}T${W+10} ${y0-124}V${y0+10}H-10Z`,T)+cerkev(cx-Math.min(W*.34,300),y0-116,.9)+kozolec(cx+Math.min(W*.1,120),y0-62,.8)+P(`M-10 ${y0-60}Q${W*.3} ${y0-96} ${W*.55} ${y0-58}T${W+10} ${y0-70}V${y0+10}H-10Z`,GR);
 const rob=s=>{const e=s<0?-20:W+20;return PP([[e,g-14],[cx+s*(h+40),g-6],[cx+s*(h-4),g+4],[cx+s*(h-22),g+34],[cx+s*(h+6),y0+60],[e,y0+90]],N)+PP([[e,g-26],[cx+s*(h+40),g-14],[cx+s*(h-8),g+2],[cx+s*(h+10),g+16],[cx+s*(h+60),g+6],[e,g+14]],GD)};
 return{svg:`<svg width="${W}" height="${wh}" viewBox="0 0 ${W} ${wh}"><defs>
 <linearGradient id="jm" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${wh}"><stop offset="0" stop-color="#a82f35"/><stop offset=".16" stop-color="#8a2b3a"/><stop offset=".24" stop-color="#12606a"/><stop offset=".38" stop-color="#0f5260"/><stop offset=".48" stop-color="#26407c"/><stop offset=".62" stop-color="#4a2352"/><stop offset=".78" stop-color="#121a30"/></linearGradient>
 <linearGradient id="jn" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${wh}"><stop offset="0" stop-color="${N}"/><stop offset=".5" stop-color="#0c1a35"/><stop offset=".8" stop-color="#050a14"/></linearGradient>
 <linearGradient id="js" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${wh}"><stop offset="0" stop-color="${M}"/><stop offset=".5" stop-color="#1b3565"/><stop offset=".8" stop-color="#0a1322"/></linearGradient>
 <linearGradient id="jp" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${wh}"><stop offset="0" stop-color="#2c5f80"/><stop offset=".5" stop-color="#294a86"/><stop offset=".62" stop-color="#4a3468"/><stop offset=".8" stop-color="#16243c"/></linearGradient></defs>${nad}${a}${reka}${b}${rob(-1)}${rob(1)}${nagelj(cx-h-26,g-8,.6,-6)}${nagelj(cx+h+22,g-8,.7,8)}</svg>`,luci,predmeti:pred}}

/* ---------- svet gore: greben od Vrat do Aljaževega stolpa ---------- */
function gora({W,wh,cx,PXM,Y,trailX,PK,lab}){
 const q=rnd(2864),vw=Math.min(W,760),hw=m=>m<0?vw*.29-m*W*.012:vw*(.29-.12*Math.min(1,m/PK)),X=m=>cx+trailX(m);
 const meje=[-1,-.62,-.4,.04,.42,.68,1],barve=[B,M,S,M,B,M],zel=[GR,GD,GR,GD,"#6fae55",GD],pts=meje.map((k,i)=>{const p=[];for(let m=-72,j=0;m<PK-6;m+=9,j++){const am=i===0||i===6?.16:.1;p.push([m,X(m)+hw(m)*(k+(j%2?1:-1)*am*(.4+q()*.8)),Y(m+q()*3)])}return p});
 const trak=(i,lo,hi,c,vrh)=>{const l=pts[i].filter(p=>p[0]>=lo&&p[0]<=hi).map(p=>[p[1],p[2]]),d=pts[i+1].filter(p=>p[0]>=lo&&p[0]<=hi).map(p=>[p[1],p[2]]);return PP([...l,vrh,...d.reverse()],c)};
 const vrh=[X(PK),Y(PK)-2];let s="",sp="",luci="",pred="";
 for(let i=0;i<6;i++)s+=trak(i,-80,PK,barve[i],vrh);
 for(let i=0;i<6;i++){const hi=[205,170,232,190,248,212][i],m=pts[i].filter(p=>p[0]<=hi).pop()[0];s+=trak(i,-80,hi,zel[i],[(X(m)+hw(m)*(meje[i]+meje[i+1])/2),Y(m+26)])}
 for(let i=0;i<30;i++){const m=430+q()*(PK-450),k=(q()*2-1)*.8,x=X(m)+hw(m)*k,w=(10+q()*22);s+=PP([[x-w,Y(m)],[x-w*.4,Y(m)-w*.34],[x+w*.7,Y(m)-w*.26],[x+w,Y(m)+2],[x+w*.2,Y(m)+w*.26]],"#fff")}
 const big=W>=600?1.3:1,cz=[GR,GD],cs=[S,M],cb=["#fff",S];
 const pol=(m,s0,len,c,fn)=>{const y=Y(m),x=X(m)+s0*hw(m)*.92;sp=polica(-s0,x-s0*34,y,-(-len-34)*big,64,c,m)+sp;if(fn)fn(x+s0*len*big*.42,y,s0)};
 // pot
 let tr="M";for(let m=-70;m<=PK;m+=2)tr+=`${f(X(m))} ${f(Y(m))} L`;tr=tr.slice(0,-2);
 const pot=line(tr,N,11,'opacity=".28" stroke-linejoin="round"')+line(tr,B,6,'stroke-linejoin="round" stroke-dasharray="14 9"');
 let cab="";for(let m=700;m<PK-3;m+=2)cab+=(m===700?"M":"L")+`${f(X(m)+16)} ${f(Y(m)-10)} `;for(let m=702;m<PK-3;m+=9)s+=line(`M${f(X(m)+16)} ${f(Y(m)-12)}v14`,N,3);
 for(let m=22,i=0;m<PK-20;m+=34,i++){const d=i%2?1:-1;s+=PP([[X(m)+d*38-15,Y(m)+13],[X(m)+d*38-10,Y(m)-12],[X(m)+d*38+11,Y(m)-15],[X(m)+d*38+17,Y(m)+13]],"#fff7e6")+mark(X(m)+d*38,Y(m)-1,8.500)}
 pol(16,-1,96,cz,(x,y)=>{sp+=kozolec(x-62,y+3,.74)});pol(6,1,92,cz,(x,y)=>{sp+=koca(x-6,y+2,.86)+nagelj(x+44,y+2,.5,8)});
 pol(52,1,92,cz,(x,y)=>{sp+=cerkev(x-26,y+2,1)+smreka(x+44,y+2,46)});pol(66,-1,84,cz,(x,y)=>{sp+=smreka(x-22,y+2,74)+smreka(x+10,y+3,52)+smreka(x-48,y+2,44)});
 pol(98,1,78,cz,(x,y)=>{sp+=smreka(x+6,y+2,68)+smreka(x-24,y+2,48)});pol(112,-1,80,cz,(x,y)=>{sp+=nagelj(x,y+2,.8,-6)+nagelj(x-26,y+2,.62,-12)+nagelj(x+24,y+2,.6,8)});
 pol(146,1,78,cz,(x,y)=>{sp+=smreka(x-8,y+2,60)+nagelj(x+26,y+2,.6,8)});pol(166,-1,78,cz,(x,y)=>{sp+=smreka(x,y+2,56)+smreka(x-30,y+2,40)});
 pol(204,1,74,cz,(x,y)=>{sp+=encijan(x-20,y+2,.9)+encijan(x+4,y+2,1.1)+encijan(x+26,y+2,.8)});
 pol(242,-1,74,cs,(x,y)=>{sp+=roza(x,y-10,1)+roza(x-24,y-6,.7)});pol(286,1,70,cs,(x,y)=>{sp+=roza(x,y-10,1.1)+encijan(x+24,y+2,.8)});pol(330,-1,72,cs);pol(376,1,70,cs,(x,y)=>{sp+=roza(x,y-10,.9)});
 pol(428,-1,72,cb);pol(480,1,74,cb);pol(536,-1,78,cb);pol(584,1,80,cb);pol(630,-1,70,cb);
 pol(679,1,104,cb,(x,y)=>{sp+=koca(x-12,y+2,1)+G(x+42,y+2,.8,rect(-9,-30,18,30,B)+P("M-12 -29L0 -46L12 -29Z",R))+line(`M${f(x-52)} ${f(y)}V${f(y-74)}`,N,3);pred+=`<img class="zast" alt="" src="${zastava()}" style="left:${f(x-51)}px;top:${f(y-75)}px;width:32px">`});
 pol(738,-1,60,cb);sp+=polica(1,vrh[0]+40,vrh[1]+2,150*big,70,["#fff",S],9);
 for(let m=100;m<=PK-60;m+=100)sp+=tabla(X(m)+hw(m)*.3,Y(m)-34,lab(m));
 const vz=1.5*big;s+=stolp(vrh[0],vrh[1]+4,vz);pred+=`<img class="zast" alt="" src="${zastava()}" style="left:${f(vrh[0]+1)}px;top:${f(vrh[1]+4-80*vz)}px;width:${f(34*big)}px">`;
 for(const[m,n]of[[230,2],[330,3],[430,3],[540,3],[640,3],[760,2]])for(let i=0;i<n;i++)pred+=`<img class="oblak" alt="" src="${oblak(B)}" style="left:${f((q()<.5?-.12+q()*.22:.72+q()*.3)*W)}px;top:${f(Y(m+q()*50))}px;width:${f(80+q()*110)}px;animation-delay:-${f(q()*20)}s">`;
 for(let i=0;i<5;i++)pred+=`<i class="ptica" style="left:${f(q()*W*.8)}px;top:${f(Y(300+i*90))}px;animation-delay:-${f(q()*9)}s"></i>`;
 const yt=Y(-30);
 const dno=P(`M-10 ${yt}Q${W*.25} ${yt-46} ${W*.5} ${yt-8}T${W+10} ${yt-20}V${wh+40}H-10Z`,GD)+P(`M-10 ${yt+44}Q${W*.3} ${yt+6} ${W*.6} ${yt+44}T${W+10} ${yt+30}V${wh+40}H-10Z`,N)+[.05,.13,.88,.95].map((k,i)=>smreka(W*k,yt+46,90+i*9%22)).join("");
 return{svg:`<svg width="${W}" height="${wh}" viewBox="0 0 ${W} ${wh}">${sp.length?"":""}<g>${sp}</g>${s}${pot}${line(cab,"#c9d6dd",2.4)}${dno}</svg>`,luci,predmeti:pred}}

/* ---------- velika prizora za izbiro sveta 390 x 800 ---------- */
const prizor=id=>memo("p"+id,()=>{const W=390,H=800;
 if(id==="gora")return svg(780,1600,rect(0,0,W,H,"#5fb0d0")+[[162,"#86c6dc"],[284,"#b3dce4"],[380,"#ffe7b8"]].map(([y,c],i)=>P(`M-10 ${y}Q90 ${y-28+i*6} 200 ${y-8}T400 ${y-18}V800H-10Z`,c)).join("")+C(322,196,30,Y)+greben(W,440,96,5,"#8fbccb","#74a6bb")+triglav(-72,224,534,290)+stolp(195,227,.62)+G(195.500,178,.2,ZAS)+P("M-10 470Q70 414 160 462T400 440V800H-10Z",T)+P("M200 470Q300 430 400 440V560H250Z",TD)+[196,218,240,262,330,352,374,394].map((x,i)=>smreka(x,500,48+i*13%26,14)).join("")+cerkev(74,446,.82)+P("M-10 520Q80 470 200 520T400 500V800H-10Z",GR)+P("M150 512Q280 480 400 500V620H180Z",GD)+kozolec(8,572,1.02)+P("M-10 566Q90 552 200 590L400 610V800H-10Z",N),"0 0 390 800");
 const q=rnd(3),jag=(s,x,am,c)=>{const p=[[s<0?-10:W+10,-10]];for(let y=-10;y<=H+20;y+=74)p.push([x+(q()-.5)*2*am,y+q()*24]);p.push([s<0?-10:W+10,H+20]);return PP(p,c)};
 let b=oboki(JB[0],W,H,195,180,31)+jag(-1,78,22,"#a82f35")+jag(1,312,22,"#a82f35");
 b+=P("M60 262Q195 278 330 262V269Q195 285 60 269Z",N)+Array.from({length:13},(_,i)=>{const x=66+i*21.5,t=(x-195)/135,y=270-8*t*t;return line(`M${x} ${f(y+2)}V${f(y-15)}`,N,2)+(i%3==1?C(x,y-19,8,"#ffe9a8",'opacity=".4"')+C(x,y-19,3.6,Y):"")}).join("")+line("M62 249Q195 265 328 249",N,2);
 [[20,34,200],[74,28,152],[126,26,102],[182,30,76],[238,28,88],[292,28,136],[340,30,170],[384,26,210]].forEach(([x,w,l],i)=>b+=zavesa(x,118,w,l,M,N,i%2?S:"#2c5372"));
 return svg(780,1600,b+rect(0,-10,W,130,N)+jag(-1,36,16,N)+jag(1,356,16,N)+P("M0 570H390V800H0Z",T)+P("M400 800V600Q330 566 262 622T220 800Z",N)+briljant(330,612,.8),"0 0 390 800")});
return{icon,frames,pas,oblak,ozadje,svet:{jama,gora},prizor,mark:(r=12)=>svg(r*2,r*2,mark(r,r,r))};
})();
