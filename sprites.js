// Brezno: pikslasti liki in ikone, narisani v kodi (brez slik).
window.BREZNO_SPR=(()=>{
const grid=(w,h)=>({w,h,a:new Array(w*h).fill(0)});
const put=(g,x,y,v)=>{x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<g.w&&y<g.h)g.a[y*g.w+x]=v};
const get=(g,x,y)=>x>=0&&y>=0&&x<g.w&&y<g.h?g.a[y*g.w+x]:0;
function ell(g,cx,cy,rx,ry,v){for(let y=Math.floor(cy-ry)-1;y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx)-1;x<=cx+rx+1;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)put(g,x,y,v)}}
function line(g,x0,y0,x1,y1,v,t=1){const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))*3+1;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<t;a++)for(let b=0;b<t;b++)put(g,x+a-(t-1)/2,y+b-(t-1)/2,v)}}
function outline(g,v){const o=g.a.slice();for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)if(!get(g,x,y)&&(get(g,x-1,y)||get(g,x+1,y)||get(g,x,y-1)||get(g,x,y+1)))o[y*g.w+x]=v;g.a=o}
function shade(g,from,hl,sh){for(let x=0;x<g.w;x++){let t=-1,b=-1;for(let y=0;y<g.h;y++)if(g.a[y*g.w+x]===from){if(t<0)t=y;b=y}if(t>=0&&b-t>=2){g.a[t*g.w+x]=hl;g.a[b*g.w+x]=sh;if(b-t>=5)g.a[(b-1)*g.w+x]=sh}}}
function canvas(g,pal){const c=document.createElement("canvas");c.width=g.w;c.height=g.h;const x=c.getContext("2d"),d=x.createImageData(g.w,g.h);
 g.a.forEach((v,i)=>{if(!v)return;const h=pal[v];d.data[i*4]=parseInt(h.slice(1,3),16);d.data[i*4+1]=parseInt(h.slice(3,5),16);d.data[i*4+2]=parseInt(h.slice(5,7),16);d.data[i*4+3]=255});x.putImageData(d,0,0);return c}
function str(rows,pal){const h=rows.length,w=Math.max(...rows.map(r=>r.length)),g=grid(w,h),keys=Object.keys(pal),p={};
 rows.forEach((r,y)=>[...r].forEach((ch,x)=>{const k=keys.indexOf(ch);if(k>=0)g.a[y*w+x]=k+1}));keys.forEach((k,i)=>p[i+1]=pal[k]);return canvas(g,p)}

/* ---- human fish (olm), facing left, 2 swim frames ---- */
function olm(f){const g=grid(46,20),cy=10,ph=f*Math.PI;
 const wave=x=>Math.sin(x/6+ph)*Math.min(.9,Math.max(0,(x-12)/14));
 for(let x=9;x<=43;x++){const r=x<30?2.7:2.7-(x-30)*.17,c=cy+wave(x);if(x>=28){for(let y=-r-1.4;y<=r+1.4;y+=.5)put(g,x,c+y,7)}for(let y=-r;y<=r;y+=.5)put(g,x,c+y,2)}
 ell(g,7.5,cy,4.6,3.1,2);ell(g,3.6,cy+.4,2.6,2.2,2);
 const gl=(x0,y0,dx,dy,n)=>{for(let i=0;i<n;i++){const x=x0+dx*i,y=y0+dy*i;put(g,x,y,5);if(i>0&&i%2===0){put(g,x+1,y,6);put(g,x-1,y,6)}}put(g,x0+dx*n,y0+dy*n,6)};
 const s=f?.3:0;gl(9,cy-3,.35+s,-1,4);gl(11,cy-3,.6+s,-1,5);gl(13,cy-3,.9+s,-.9,4);gl(9,cy+3,.35+s,1,4);gl(11,cy+3,.6+s,1,5);gl(13,cy+3,.9+s,.9,4);
 const q=f?2:0;line(g,15,cy+2,14-q,cy+5,2,2);line(g,26,cy+2+wave(26),27+q,cy+5,2,2);
 shade(g,2,3,4);put(g,5,cy-1,4);outline(g,1);
 return canvas(g,{1:"#5e1d2c",2:"#ffaab2",3:"#ffdadd",4:"#e07a88",5:"#e8394d",6:"#ff8a96",7:"#ffc9ce"})}

/* ---- Zlatorog chamois, facing left, 3 frames (0 stand, 1-2 walk) ---- */
function goat(f){const g=grid(42,38),Y=6;
 const legs=f===0?[0,0,0,0]:f===1?[2,-2,-2,2]:[-2,2,2,-2];
 [[16,legs[0]],[29,legs[2]]].forEach(([x,d])=>{line(g,x,Y+19,x+d,Y+29,4,2);put(g,x+d,Y+30,8);put(g,x+d+1,Y+30,8)});
 ell(g,24,Y+15,11.5,6.2,2);ell(g,33.5,Y+13.5,3,3,2);
 line(g,15,Y+13,11,Y+8,2,4);ell(g,9.5,Y+6.5,4.4,3.2,2);ell(g,5.2,Y+8,2.7,2.1,2);
 line(g,12,Y+4,15,Y+2,2,2);
 [[19,legs[1]],[32,legs[3]]].forEach(([x,d])=>{line(g,x,Y+19,x+d,Y+29,2,2);put(g,x+d,Y+30,8);put(g,x+d+1,Y+30,8)});
 shade(g,2,3,4);
 line(g,3.5,Y+9.2,11,Y+5.5,5);put(g,8,Y+6.5,9);put(g,3,Y+7.5,5);
 put(g,36.5,Y+11,5);put(g,37.5,Y+11,5);put(g,37.5,Y+12,5);
 const horn=(x,y)=>{[[0,0],[0,-1],[0,-2],[0,-3],[0,-4],[1,-5],[2,-5],[3,-4],[3,-3]].forEach(([a,b],i)=>put(g,x+a,y+b,i<4?6:7))};
 horn(8,Y+2);horn(10,Y+2.5);
 outline(g,1);
 return canvas(g,{1:"#24170f",2:"#f6f0e2",3:"#ffffff",4:"#cdbd9c",5:"#3d2b1f",6:"#f3c34a",7:"#fff0a0",8:"#1a110b",9:"#f3c34a"})}

/* ---- tier icons 13x13 ---- */
const I={
drop:[["......k......",".....kak.....",".....kak.....","....kaaak....","...kaHaaak...","...kHaaaak...","..kaHaaaaak..","..kaHaaaaak..","..kaaaaaaDk..","..kaaaaaaDk..","...kaaaaDk...","....kDDDk....",".....kkk....."],{k:"#1d3b40",a:"#9fd8db",H:"#ffffff",D:"#5fa8b0"}],
pebble:[[".............",".............",".............","....kkkkk....","..kkaHHaakk..",".kaaHaaaaaak.","kaaaaaaaaaaak","kaaaaaaaaaDak","kaaaaaaaDDDak",".kaaDDDDDDak.","..kkDDDDDkk..","....kkkkk....","............."],{k:"#3a3020",a:"#d6c9a2",H:"#f4ecd6",D:"#a8996f"}],
stal:[["kkkkkkkkkkkkk","kaHaaaaaaaaDk",".kaHaaaaaaDk.",".kaHaaaaaaDk.","..kaHaaaaDk..","..kaHaaaaDk..","...kaHaaDk...","...kaHaaDk...","....kaHDk....","....kaaDk....",".....kDk.....",".....kak.....","......k......"],{k:"#3a3020",a:"#f1e3c0",H:"#fffaf0",D:"#c4b088"}],
crystal:[["......k......",".....kHk.....","....kHHak....","...kHHaaak...","..kHHaaaaDk..",".kHHaaaaaDDk.","kHHaaaaaaDDDk",".kHaaaaaaDDk.","..kaaaaaDDk..","...kaaaaDk...","....kaaDk....",".....kDk.....","......k......"],{k:"#2a1a55",a:"#b9a3ff",H:"#ece6ff",D:"#8064d8"}],
olmi:[["................","................","................","r..r............",".rr.............","r.kkkkkkkkkk....",".kHHHHHHHppkkk..","kpppppppppppppkk",".kSSSSSSSSSSkk..","r.kkk.kk.kkk....","....k....k......","................","................"],{k:"#6b2335",p:"#ffadb1",H:"#ffdadd",S:"#e07a88",r:"#e8394d"}],
rock:[[".............",".............","......kk.....","....kkHak....","...kHHaaak...","..kHaaaaaak..",".kHaaaaaaaDk.",".kaaaaaaaDDk.","kaaaaaaaaDDDk","kaaaaaaaDDDDk",".kkkkkkkkkkk.",".............","............."],{k:"#263039",a:"#b3bec8",H:"#e6ebef",D:"#7d8893"}],
pine:[["......k......",".....kHk.....","....kHgDk....","...kHgggDk...","....kgggk....","...kHgggDk...","..kHgggggDk..","...kggggDk...","..kHgggggDk..",".kHgggggggDk.",".kkkkktkkkkk.",".....ktk.....",".....kkk....."],{k:"#1b2e16",g:"#86c06c",H:"#c3e6a8",D:"#4f8a3e",t:"#6b4a2b"}],
gentian:[["..k.k.k.k.k..",".kbkbkbkbkbk.",".kHbbbbbbbbk.","..kHbbbbbbk..","..kHbbbbbDk..","...kHbbbDk...","...kbbbbDk...","....kbbDk....","....kkkkk....","......g......","...kg.g......","....kgg......","......g......"],{k:"#10204a",b:"#5b8cff",H:"#b3cbff",D:"#2f55c9",g:"#3f7d3a"}],
edel:[[".....kkk.....","....kwwwk....",".kk.kwSwk.kk.","kwwkkwwwkkwwk","kwwwkyyykwwwk",".kkwyyYyywkk.","..kwyYyyywk..",".kkwyyyyywkk.","kwwwkyyykwwwk","kwwkkwwwkkwwk",".kk.kwSwk.kk.","....kwwwk....",".....kkk....."],{k:"#4a4536",w:"#f4efe0",S:"#c9c2ad",y:"#f3c34a",Y:"#fff0a8"}],
horn:[[".............","....kkkk.....","...kHHyyk....","..kHykkyyk...","..kyk..kyk...","..kyk...kk...","..kyk........","..kyyk.......","...kyyk......","....kyyk.....","....kyyyk....","...kyyyyk....","...kkkkkk...."],{k:"#5a3a06",y:"#f3c34a",H:"#fff0a8"}],
miss:[[".............",".kk.......kk.","kRRk.....kRRk",".kRRk...kRRk.","..kRRk.kRRk..","...kRRkRRk...","....kRRRk....","...kRRkRRk...","..kRRk.kRRk..",".kRRk...kRRk.","kRRk.....kRRk",".kk.......kk.","............."],{k:"#2a0a10",R:"#ec5563"}]
};
const cache={};
function icon(name){if(!cache[name]){const [r,p]=I[name];cache[name]=str(r,p).toDataURL()}return cache[name]}
function frames(kind){const k="F"+kind;if(!cache[k])cache[k]=(kind==="goat"?[0,1,2].map(goat):[0,1].map(olm)).map(c=>c.toDataURL());return cache[k]}

/* ---- world cards 64x44 ---- */
function card(id){const k="C"+id;if(cache[k])return cache[k];const W=64,H=44,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.imageSmoothingEnabled=false;
 const px=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
 if(id==="jama"){const bands=["#16343a","#122c31","#0e2428","#0b1d21","#08161a"];bands.forEach((b,i)=>px(0,i*9,W,9,b));
  for(let i=0;i<W;i++){const t=Math.round(6+Math.sin(i/5)*2+Math.sin(i/2.3)),b=Math.round(36+Math.sin(i/6+1)*2);px(i,0,1,t,"#03080a");px(i,b,1,H-b,"#03080a")}
  [[8,6,5],[17,7,7],[27,6,4],[40,7,8],[52,6,5],[58,7,3]].forEach(([a,b,l])=>{for(let j=0;j<l;j++)px(a+(j>l*.6?1:0),b+j,j<l-1?2:1,1,j?"#d8c79c":"#fff2cc")});
  [[12,35,4],[46,34,5],[33,36,3]].forEach(([a,b,l])=>{for(let j=0;j<l;j++)px(a,b-j,2,1,"#b9a982")});
  [[50,30],[20,31]].forEach(([a,b])=>{px(a,b,2,2,"#b9a3ff");px(a,b-1,1,1,"#ece6ff");px(a+2,b+1,1,1,"#8064d8")});
  for(let i=0;i<14;i++)px((i*17)%W,10+(i*7)%22,1,1,"rgba(127,240,216,.5)");
  const o=frames("olm")[0],im=new Image();im.src=o;cache[k]=new Promise(r=>{im.onload=()=>{x.drawImage(im,10,13);r(c.toDataURL())}});return cache[k]}
 else{const sky=["#0d1430","#16244d","#25407a","#36598f","#5579a8","#7fa5c8"];sky.forEach((b,i)=>px(0,i*5,W,5,b));px(0,30,W,14,"#7fa5c8");
  for(let i=0;i<10;i++)px((i*23)%W,(i*5)%14,1,1,"#ffffff");px(50,5,4,4,"#fff1c9");px(49,6,6,2,"#fff1c9");px(51,4,2,6,"#fff1c9");
  const peak=38;for(let i=0;i<W;i++){const h=Math.max(0,30-Math.abs(i-peak)*1.15+Math.sin(i/2)*1.2),top=Math.round(H-6-h);px(i,top,1,H-top,i<peak?"#8f979e":"#6d767d");if(h>20)px(i,top,1,Math.round(h-20)+1,"#eef3f7");}
  for(let i=0;i<W;i++){const t=Math.round(34+Math.sin(i/4)*2);px(i,t,1,H-t,i%3?"#2f5236":"#25432c")}
  for(let i=4;i<26;i+=6){px(i,30,1,1,"#1c4429");px(i-1,31,3,1,"#1c4429");px(i-2,32,5,2,"#245535")}
  const pk=H-6-30;px(peak-1,pk-4,3,4,"#cbd2d8");px(peak-2,pk-5,5,1,"#9aa5ad");px(peak,pk-8,1,3,"#d8dde1");px(peak+1,pk-8,3,1,"#fff");px(peak+1,pk-7,3,1,"#1b55c4");px(peak+1,pk-6,3,1,"#e0262f");
  const o=frames("goat")[0],im=new Image();im.src=o;cache[k]=new Promise(r=>{im.onload=()=>{x.drawImage(im,6,17,21,19);r(c.toDataURL())}});return cache[k]}}
return{icon,frames,card,olm,goat};
})();
