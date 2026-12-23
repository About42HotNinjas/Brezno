// Brezno: risani liki, ikone stopenj in sličice svetov (SVG, brez zunanjih slik).
window.BREZNO_SPR=(()=>{
const url=svg=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
const O="#3a1620",O2="#2a1d14",K="#1f2a33";

/* ---- človeška ribica, gleda levo; 2 sličici za plavanje ---- */
function olm(f){
 const t=f?3:-3,g=f?1.5:-1.5;
 const body=`M12 31C12 23 22 19 34 20C50 22 62 22 80 23C98 24 114 ${26+t*.3} 128 ${28+t*.6}C137 ${29+t} 144 ${30+t} 148 ${31+t}C144 ${33+t} 137 ${34+t} 128 ${35+t*.6}C113 ${38+t*.3} 98 39 80 39C62 39 50 40 34 41C21 42 12 39 12 31Z`;
 const fin=`M100 ${25.5+t*.2}C116 ${22+t*.5} 134 ${24+t} 148 ${31+t}C134 ${38+t} 116 ${41+t*.5} 100 ${38.5+t*.2}Z`;
 const gill=(x,y,dx,dy)=>`<path d="M${x} ${y}q${dx*.5} ${dy*.4} ${dx} ${dy}" stroke="#d9304a" stroke-width="3.6" stroke-linecap="round" fill="none"/><circle cx="${x+dx}" cy="${y+dy}" r="2.4" fill="#ff6f82"/><circle cx="${x+dx*.55-1.5}" cy="${y+dy*.5}" r="1.6" fill="#ff8b9a"/><circle cx="${x+dx*.55+1.5}" cy="${y+dy*.5}" r="1.6" fill="#ff8b9a"/>`;
 const gills=gill(30,24,-5+g,-14)+gill(35,23,0,-15+g)+gill(40,24,5,-12)+gill(30,38,-5+g,14)+gill(35,39,0,15-g)+gill(40,38,5,12);
 const leg=(x,y,a)=>`<path d="M${x} ${y}l${a} 9" stroke="#f39aa4" stroke-width="5" stroke-linecap="round"/><path d="M${x+a} ${y+9}l-3 1M${x+a} ${y+9}l1 3M${x+a} ${y+9}l3 0" stroke="${O}" stroke-width="1.4" stroke-linecap="round"/>`;
 return url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 62">${gills}${leg(48,37,f?-4:3)}${leg(96,37,f?4:-3)}
 <path d="${fin}" fill="#ffc9ce" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>
 <path d="${body}" fill="#ffadb5" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
 <path d="M18 27C24 23 40 23 56 25C76 26 98 27 120 30" stroke="#ffe0e3" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 <path d="M30 38C52 37 80 36 112 34" stroke="#ee8d99" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
 <circle cx="20" cy="29" r="1.4" fill="#c5606f"/><path d="M13 33q4 2 9 1" stroke="${O}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 ${leg(40,40,f?3:-3)}${leg(90,40,f?-3:4)}</svg>`)}

/* ---- Zlatorog, gleda levo; 0 stoji, 1 in 2 korakata ---- */
function goat(f){
 const a=f===0?[0,0,0,0]:f===1?[14,-12,-12,14]:[-12,14,14,-12];
 const leg=(x,ang,c)=>`<g transform="rotate(${ang} ${x} 70)"><path d="M${x} 66V96" stroke="${O2}" stroke-width="9.5" stroke-linecap="round"/><path d="M${x} 66V96" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M${x-4} 97h8" stroke="#22160e" stroke-width="5" stroke-linecap="round"/></g>`;
 return url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 126 114">
 ${leg(52,a[1],"#d9ccb2")}${leg(92,a[3],"#d9ccb2")}
 <path d="M104 46c8-5 13 0 11 6-4 0-8 0-11-2z" fill="#3d2b1f" stroke="${O2}" stroke-width="2" stroke-linejoin="round"/>
 <path d="M38 52C40 38 66 36 88 39C106 41 113 52 108 64C103 74 80 75 60 73C46 72 37 65 38 52Z" fill="#f7f1e3" stroke="${O2}" stroke-width="2.6" stroke-linejoin="round"/>
 <path d="M46 68C62 75 88 75 104 66" stroke="#d8cbb0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <path d="M52 44C66 41 84 41 98 44" stroke="#fffdf6" stroke-width="3" fill="none" stroke-linecap="round"/>
 ${leg(46,a[0],"#f3ecdc")}${leg(86,a[2],"#f3ecdc")}
 <path d="M44 55C36 44 31 35 28 26L42 20C46 29 50 39 54 47Z" fill="#f7f1e3" stroke="${O2}" stroke-width="2.6" stroke-linejoin="round"/>
 <path d="M14 27C14 19 24 14 35 16C43 18 45 24 43 29C39 36 25 38 18 36C14 34 13 31 14 27Z" fill="#fbf8ef" stroke="${O2}" stroke-width="2.6" stroke-linejoin="round"/>
 <path d="M16 32C24 26 33 22 42 20" stroke="#3d2b1f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
 <circle cx="29" cy="23.5" r="2.4" fill="#1b1410"/><circle cx="29.8" cy="22.8" r=".8" fill="#fff"/><circle cx="16.5" cy="30.5" r="1.6" fill="#3a2c22"/>
 <path d="M39 15l11-8-1 12z" fill="#ece2cd" stroke="${O2}" stroke-width="2" stroke-linejoin="round"/>
 <g fill="none" stroke-linecap="round"><path d="M30 16C27 6 31-2 40 0C38 2 35 5 35 13" stroke="${O2}" stroke-width="5"/><path d="M30 16C27 6 31-2 40 0C38 2 35 5 35 13" stroke="#f3c34a" stroke-width="2.6"/><path d="M35 17C34 8 38 2 45 3C43 5 40 8 40 15" stroke="${O2}" stroke-width="5"/><path d="M35 17C34 8 38 2 45 3C43 5 40 8 40 15" stroke="#f7d26a" stroke-width="2.6"/></g>
 </svg>`)}

/* ---- ikone stopenj 24x24 ---- */
const I={
drop:`<path d="M12 2.5C9 7 5.5 10.5 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10.5 15 7 12 2.5Z" fill="#9fd8db" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 13.5c0 2 1 3.4 2.6 4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
pebble:`<path d="M3.5 15.5C3.5 11 8 8 13 8s8 3 7.5 7c-.4 3-4 4.5-8.5 4.5S3.5 18.5 3.5 15.5Z" fill="#d6c9a2" stroke="${K}" stroke-width="1.6"/><path d="M8 11.5c2-1.3 5-1.5 7-.7" stroke="#f4ecd6" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
stal:`<path d="M4 3.5h16L13 21.5h-2Z" fill="#f1e3c0" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 6l3 10" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round"/>`,
crystal:`<path d="M12 2l7 9-7 11-7-11Z" fill="#b9a3ff" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 2v20M5 11h14" stroke="#7c62d6" stroke-width="1.1"/><path d="M12 2l-7 9 7 0Z" fill="#e3dbff"/>`,
olmi:`<path d="M3 12.5c0-2.5 2.5-3.5 5-3.2 4 .4 8 .7 13 1.9-4 1.5-8.5 2.5-13 2.6-2.6.1-5-.3-5-1.3Z" fill="#ffadb5" stroke="${O}" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 9.5l-1.5-4M8.5 9.4l.5-4.4M7 13.6l-1.5 4M8.5 13.6l.5 4.4" stroke="#d9304a" stroke-width="1.6" stroke-linecap="round"/>`,
rock:`<path d="M2.5 19.5L7 9l4 3 3-6 7.5 13.5Z" fill="#b3bec8" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 9l1 4M14 6l-1 6" stroke="#e6ebef" stroke-width="1.4" stroke-linecap="round"/>`,
pine:`<path d="M12 2.5l5 6h-2.5l4 5h-3l4 5H4.5l4-5h-3l4-5H7Z" fill="#86c06c" stroke="#1b2e16" stroke-width="1.5" stroke-linejoin="round"/><path d="M11 18.5h2v3h-2z" fill="#6b4a2b" stroke="#1b2e16" stroke-width="1.2"/>`,
gentian:`<path d="M12 22v-7" stroke="#3f7d3a" stroke-width="2" stroke-linecap="round"/><path d="M12 18c-2-1-4-1-5 0 1.5 1 3.5 1 5 0Z" fill="#3f7d3a"/><path d="M6 3.5l2 2 2-2 2 2 2-2 2 2 2-2-1 7c-.5 3-2.5 4.5-5 4.5s-4.5-1.5-5-4.5Z" fill="#5b8cff" stroke="#10204a" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.5 8.5c.3 2 1 3.2 2.3 3.6" stroke="#b3cbff" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
edel:`<g stroke="#4a4536" stroke-width="1.4" stroke-linejoin="round" fill="#f4efe0">${[0,60,120,180,240,300].map(r=>`<path transform="rotate(${r} 12 12)" d="M12 12c-1.8-2.5-2-6 0-9.5 2 3.5 1.8 7 0 9.5Z"/>`).join("")}</g><circle cx="12" cy="12" r="3.2" fill="#f3c34a" stroke="#4a4536" stroke-width="1.3"/>`,
horn:`<path d="M8 21C5 14 5 6 11 3c4-2 8 0 8 4-2-1.5-4.5-1.5-6 .5-2.5 3-1.5 8 .5 13.5Z" fill="#f3c34a" stroke="#5a3a06" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 17c-1.6-4-1.7-8 .5-11" stroke="#fff0a8" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
miss:`<path d="M6 6l12 12M18 6L6 18" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M6 6l12 12M18 6L6 18" stroke="#ec5563" stroke-width="2.8" stroke-linecap="round"/>`
};
const cache={};
function icon(n){return cache["i"+n]||(cache["i"+n]=url(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${I[n]}</svg>`))}
function frames(kind){return cache["f"+kind]||(cache["f"+kind]=kind==="goat"?[0,1,2].map(goat):[0,1].map(olm))}

/* ---- sličici svetov 160x110 ---- */
function card(id){if(cache["c"+id])return cache["c"+id];
 const svg=id==="jama"?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e4a50"/><stop offset="1" stop-color="#0a1c20"/></linearGradient></defs>
 <rect width="160" height="110" fill="url(#a)"/><path d="M0 0h160v18c-10 6-18 2-26 7s-16-1-26 4-18-2-28 3-18-3-28 1S14 30 0 24Z" fill="#06120f"/><path d="M0 110V92c14-6 24 2 38-3s26 4 42-1 30 5 46 0 22 2 34-2V110Z" fill="#06120f"/>
 ${[[22,24,14],[44,28,20],[70,30,12],[104,30,22],[132,26,14]].map(([x,y,l])=>`<path d="M${x-5} ${y-4}L${x} ${y+l}L${x+5} ${y-4}Z" fill="#e2d3a8" stroke="#3a3020" stroke-width="1.3" stroke-linejoin="round"/>`).join("")}
 <path d="M118 88l6-14 6 14z" fill="#b9a3ff" stroke="#2a1a55" stroke-width="1.3"/><path d="M34 90l4-10 4 10z" fill="#b9a3ff" stroke="#2a1a55" stroke-width="1.3"/>
 <image href="${frames("olm")[0]}" x="22" y="42" width="110" height="46"/></svg>`
 :`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4f8a"/><stop offset="1" stop-color="#a9cbe3"/></linearGradient></defs>
 <rect width="160" height="110" fill="url(#b)"/><circle cx="132" cy="22" r="10" fill="#fff1c9"/>
 <path d="M0 110V78l30-22 18 12 40-48 72 90Z" fill="#8f979e" stroke="#3b444b" stroke-width="1.6" stroke-linejoin="round"/><path d="M88 20l72 90h-40Z" fill="#6d767d"/>
 <path d="M88 20l-14 17 7-2 6 6 6-7 6 3Z" fill="#f4f7fa" stroke="#3b444b" stroke-width="1.3" stroke-linejoin="round"/>
 <rect x="84.5" y="8" width="7" height="12" rx="1" fill="#cbd2d8" stroke="#3b444b" stroke-width="1.2"/><path d="M83 8l5-6 5 6z" fill="#9aa5ad" stroke="#3b444b" stroke-width="1.2"/>
 <path d="M0 110V92c20-6 40 2 60-3s40 4 60 0 30 2 40 0V110Z" fill="#2f5236"/>${[10,22,34].map(x=>`<path d="M${x} 82l7 14H${x-7}Z" fill="#245535" stroke="#13281a" stroke-width="1.2" stroke-linejoin="round"/>`).join("")}
 <image href="${frames("goat")[0]}" x="44" y="50" width="56" height="51"/></svg>`;
 return cache["c"+id]=Promise.resolve(url(svg))}
return{icon,frames,card};
})();
