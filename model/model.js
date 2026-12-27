// Brezno: model za presojo odgovorov. Teče v brskalniku, brez interneta in strežnika.
// const M=await BreznoModel.nalozi("model/"); M.presodi("reke","Drtijščica") -> {ime:"Drtijščica",tocno:true} ali null
(function(g){
const norm=s=>String(s).toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const flat=s=>norm(s).replace(/ /g,"");
// razdalja z zamenjavo sosednjih črk (Dornbrek -> Dornberk je ena napaka)
function lev(a,b){const n=a.length,m=b.length;if(Math.abs(n-m)>2)return 9;let q=null,p=[...Array(m+1).keys()];
 for(let i=1;i<=n;i++){const c=[i];for(let j=1;j<=m;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],q[j-2]+1)}q=p;p=c}return p[m]}
function podobno(a,b){const x=norm(a).split(" "),y=norm(b).split(" ");if(x.length!==y.length)return lev(flat(a),flat(b))<=1;
 return x.every((p,i)=>{const q=y[i],m=Math.max(p.length,q.length);return lev(p,q)<=(m<4?0:q.length<10?1:2)})}
function h(s,seed){let x=(2166136261^seed)>>>0;for(let i=0;i<s.length;i++)x=Math.imul(x^s.charCodeAt(i),16777619)>>>0;x^=x>>>15;x=Math.imul(x,2246822507)>>>0;x^=x>>>13;return x>>>0}
// koren besede brez sklonskih končnic: Savo, Savi -> sav; vrabec, vrabca -> vrabc
const NEP={ps:"pes",dreves:"drev",koles:"kol",otroc:"otrok",ocet:"oc",ljud:"clovk",ljudj:"clovk"};
function koren(w){if(w[0]==="p"&&/^ps([aiue]|om|oma|ov|ih)$/.test(w))return"pes";let k=w.length>4?w.replace(/(ov(om|oma|ih)|[aio]ma|ema|[ai]mi|ega|emu|[ie]h|[ieoa]m|ah|[oe]v|mi|[^aeiou]jo)$/,x=>x.endsWith("jo")&&x.length===3?x[0]:""):w;if(k.length<3)k=w;if(k===w)k=w.replace(/[aeiou]$/,"");
 if(k.length<3)return w;if(k.length>4)k=k.replace(/ov$/,"");k=k.replace(/([aeiou]r|[aeiou])j$/,"$1");
 if(NEP[k])return NEP[k];return k.replace(/([bcdfghjklmnprstvz])e([ckljnrmst])$/,(x,a,b,o)=>o>0?a+b:x)}
const korenVsega=s=>norm(s).split(" ").map(koren).join(" ");
const GLAVE={reke:/^(reka|potok) /,gore:/^(gora|hrib|vrh) /,jezera:/^(jezero|jezeru) | jezer(o|a|u)$/,slapovi:/^(slap|slapu|slapovi) | slap(ovi)?$/,gradovi:/^(grad|dvorec|gradu) | grad(u)?$/,jame:/^jama | jam(a|e|i)$/,otoki:/^otok /,osoncje:/^(planet|luna|komet|asteroid) /,avti:/^(avto|znamka) /,kraji:/^(mesto|vas) /,barve:/ barva$/,moska:/^ime /,zenska:/^ime /};
const brezGlave=(c,n)=>{const m=GLAVE[c]?n.replace(GLAVE[c],""):n;return m.length>2?m:n};
const OSEBE=new Set(["pisatelji","sportniki","glasba","moska","zenska"]);
const KAJ={reke:"slovenska reka",gore:"gora v Sloveniji",pisatelji:"slovenski pisatelj ali pesnik",prestolnice:"glavno mesto evropske države",jedi:"slovenska jed",sportniki:"slovenski športnik ali športnica",jezera:"jezero v Sloveniji",afrika:"afriška država",elementi:"kemijski element",regije:"slovenska pokrajina",spanscina:"država, kjer govorijo špansko",glasba:"slovenski glasbenik ali skupina",drevesa:"drevo",ptice:"ptica",instrumenti:"glasbilo",kraji:"slovenski kraj",jame:"jama v Sloveniji",slapovi:"slap v Sloveniji",gradovi:"grad ali dvorec v Sloveniji",evropa:"evropska država",azija:"azijska država",zivali:"žival, ki živi v Sloveniji",sadje:"sadež",zelenjava:"zelenjava",barve:"barva",sporti:"šport",psi:"pasma psa",avti:"avtomobilska znamka",osoncje:"nebesno telo v Osončju",bogovi:"grški ali rimski bog",liki:"lik iz slovenske zgodbe",otoki:"otok v Jadranu",moska:"moško ime",zenska:"žensko ime",cvetlice:"cvetlica",ribe:"riba",zuzelke:"žuželka",zacimbe:"začimba ali zelišče",amerika:"država v Ameriki",poklici:"poklic",oblacila:"oblačilo ali obutev"};
const kratko=o=>{let s=o.replace(/^(je|so) (?=\S)/,"").replace(/^(bil[aoi]?) (?=\S)/,"").replace(/ oz\. .*$/,"").replace(/ ?…$/,"").replace(/[.,;(].*$/,"").trim().split(/\s+/).slice(0,7).join(" ");return s.replace(/( (v|na|z|s|in|iz|od|za|ob|pri|po|do|ki|ali|kot|med|pod|nad|ter|je|se))+$/,"")};
const velika=s=>!s?"":s[0].toUpperCase()+s.slice(1);
// imena se razčlenijo šele ob prvi uporabi kategorije, da se igra hitro odpre
class Tabela{constructor(v,c){this.v=v;this.c=c}
 get m(){if(!this._m){this._m=new Map();for(const x of this.v){const f=flat(x);if(f&&!this._m.has(f))this._m.set(f,x)}}return this._m}
 get d(){if(!this._d){this._d=new Map();for(const f of this.m.keys()){const q=f[0]+f.length;this._d.has(q)?this._d.get(q).push(f):this._d.set(q,[f])}}return this._d}
 get k(){if(!this._k){this._k=new Map();for(const x of this.m.values())for(const n of new Set([norm(x),brezGlave(this.c,norm(x))])){for(const r of[korenVsega(n),korenVsega(n.replace(/(am|em|im|om|ov|ev|ah|ih)([ao])$/,(q,b)=>b+"i"))])if(!this._k.has(r))this._k.set(r,x)}}return this._k}
 podobno(s,trdo){const f=flat(s);let naj=null,nd=9;for(let L=f.length-2;L<=f.length+2;L++)for(const q of this.d.get(f[0]+L)||[]){const e=lev(f,q);if(e<nd&&e<=2&&podobno(s,this.m.get(q))&&!(trdo&&f.at(-1)!==q.at(-1))){naj=this.m.get(q);nd=e}}return naj}}
class Model{
 constructor(txt,bin,igra="",prevodi="",razlage="",pogovorno=""){this.k={};this.g={};this.p={};this.z={};this.b=new Uint8Array(bin);
  // this.k = naučeno znanje (za presodi), this.g = seznami igre in znanje skupaj
  for(const v of txt.split("\n")){const [c,...n]=v.split("|");this.k[c]=new Tabela(n,c)}
  for(const v of igra.split("\n")){const [c,...n]=v.split("|");if(!c)continue;this.g[c]=new Tabela(n,c)}
  for(const [vir,cilj] of[[prevodi,this.p],[pogovorno,this.z]])for(const v of vir.split("\n")){const [c,...n]=v.trim().split("|");if(!c)continue;const q=n.map(x=>x.split("="));cilj[c]={t:new Tabela(q.map(x=>x[0]),""),m:new Map(q)}}
  this.razlage(razlage)}
 // razlage iščemo kar v besedilu; »>« kaže na razlago drugega naslova. Vrne [ime, opis] ali undefined
 razlage(txt){this.rt=txt}
 opis(f){const i=this.rt.indexOf("\n"+f+"=");if(i<0)return;const v=this.rt.slice(i+1,this.rt.indexOf("\n",i+1)).split("="),o=v.slice(2).join("=");
  if(o[0]!==">")return[v[1],o];const c=this.opis(o.slice(1));return c&&[v[1],c[1]]}
 znano(f){const m=this.b.length*8,a=h(f,0),c=(h(f,99)|1)>>>0;for(let i=0;i<5;i++){const p=(a+i*c)%m;if(!(this.b[p>>3]&1<<(p&7)))return false}return true}
 presodi(kat,odgovor){const K=this.k[kat],f=flat(odgovor);if(!K||!f)return null;
  if(K.m.has(f))return{ime:K.m.get(f),tocno:true};
  const z=this.z[kat];if(z&&z.t.m.has(f))return{ime:z.m.get(z.t.m.get(f)),tocno:true};
  if(f.length<5||this.znano(f))return null;
  const p=K.podobno(odgovor,kat==="moska"||kat==="zenska");return p?{ime:p,tocno:false}:null}
 // kratki obliki za igro: prevod {ime} ali null; razlog (do 50 znakov) ali null, če imena ne poznamo
 prevedi(kat,vnos){const r=this.razsodi(kat,vnos);return r.izid==="prevod"?{ime:r.ime}:null}
 sklon(kat,vnos){const r=this.razsodi(kat,vnos);return r.izid==="sklon"?{ime:r.ime}:null}
 zakaj(kat,vnos){const r=this.razsodi(kat,vnos);if(r.izid!=="napacno"||r.razlog==="neznano")return null;let s=r.sporocilo.split(" Tu iščemo:")[0].replace(/\.$/,"");
  if(s.length>50)s=s.slice(0,49).replace(/\s+\S*$/,"").replace(/( (v|na|z|s|in|iz|od|za|ob|pri|po|do|ki|ali|kot|med|pod|nad|najbolj|zelo))+$/,"")+"…";return s}
 // kje drugje poznamo to ime: najprej seznami igre, osebe nazadnje
 drugje(kat,f){const par={moska:"zenska",zenska:"moska"}[kat];if(par)for(const T of[this.g,this.k])if(T[par]&&T[par].m.has(f))return{kat:par,ime:T[par].m.get(f)};
  for(const os of[false,true])for(const T of[this.g,this.k])for(const c in T)if(c!==kat&&OSEBE.has(c)===os&&T[c].m.has(f))return{kat:c,ime:T[c].m.get(f)};return null}
 // dejstva iz tabele za nevronsko mrežo: mreža jih prebere in sama presodi
 dejstva(kat,odgovor){const n=norm(odgovor),f=flat(odgovor),bg=brezGlave(kat,n),T=[this.g[kat],this.k[kat]].filter(Boolean),d=[];let x=null;
  for(const t of T)x=x||t.m.get(f)||t.m.get(bg.replace(/ /g,""));const z=this.z[kat];if(!x&&z&&z.t.m.has(f))x=z.m.get(z.t.m.get(f));
  if(x)d.push("seznam "+x);else{
   for(const t of T)x=x||f.length>3&&t.k.get(korenVsega(bg));if(x)d.push("oblika "+x);
   const P=this.p[kat];if(P&&P.t.m.has(f))d.push("angleško "+P.m.get(P.t.m.get(f)));
   if(!x&&f.length>3){let y=null;for(const t of T)y=y||t.podobno(odgovor);if(y)d.push("podobno "+y)}
   const dr=this.drugje(kat,f);if(dr)d.push("drugje "+KAJ[dr.kat]);
   const o=this.opis(f);if(o)d.push("opis "+kratko(o[1]));
   if(!x&&!dr&&!o&&f.length>4&&this.znano(f))d.push("znana beseda")}
  return d}
 /* Celotna presoja. Vrne {izid, ime?, sporocilo?}:
    pravilno | sklon (drug sklon ali število, ime je pravilno) -> prizna se
    zatipkano | prevod -> ime je predlog, sporocilo je vprašanje za igralca
    napacno -> razlog: "drugje" | "opis" | "neznano", sporocilo pove zakaj */
 razsodi(kat,odgovor){const r=this.razsodi1(kat,odgovor);if(r.izid!=="napacno")return r;
  // »na Triglavu«, »v Kolpi«: brez predloga
  const b=String(odgovor).trim().replace(/^(v|na|pri|iz|z|s|k|h|ob|do|od|po) (?=\S{3})/i,"");const v=[b];
  if(kat==="pisatelji"||kat==="sportniki"||kat==="glasba"||kat==="moska")v.push(b.replace(/^(\S+e)t(a|u|om)(?= |$)/i,"$1").replace(/ (\S+)$/,(x,p)=>" "+velika(koren(norm(p)))),b.replace(/^(\S+e)t(a|u|om)(?= |$)/i,"$1")); // Toneta Pavčka, Jureta
  if(/^\S{2,}ij(a|u|em)$/i.test(b))v.push(b.replace(/j(a|u|em)$/i,"")); // haskija
  if(/^\S{2}[oei]$/.test(b))v.push(b.slice(0,2)+"a"); // oso, Ano
  for(const x of v)if(x!==String(odgovor).trim()){const q=this.razsodi1(kat,x);if(q.izid==="pravilno"||q.izid==="sklon")return{...q,izid:x===b?q.izid:"sklon"}}
  return r}
 razsodi1(kat,odgovor){const n=norm(odgovor),f=n.replace(/ /g,"");if(!f||!KAJ[kat])return{izid:"napacno",razlog:"neznano",sporocilo:"Vpiši odgovor."};
  const T=[this.g[kat],this.k[kat]].filter(Boolean),oseb=OSEBE.has(kat),vn=velika(String(odgovor).trim()),bg=brezGlave(kat,n);
  for(const t of T)for(const x of[f,bg.replace(/ /g,"")])if(t.m.has(x))return{izid:"pravilno",ime:velika(t.m.get(x))};
  const z=this.z[kat],zp=z&&(z.t.m.get(f)||f.length>3&&z.t.k.get(korenVsega(n)));if(zp)return{izid:"pravilno",ime:z.m.get(zp),pogovorno:true};
  const dr=this.drugje(kat,f),par={moska:"zenska",zenska:"moska"}[kat],drugIme=par&&[this.g[par],this.k[par]].some(t=>t&&t.m.has(f)),trdno=dr&&!OSEBE.has(dr.kat);
  if(!drugIme&&!(trdno&&this.g[dr.kat]?.m.has(f)))for(const t of T){const x=t.k.get(korenVsega(bg));if(x&&(f.length>3))return{izid:"sklon",ime:velika(x)}}
  const P=this.p[kat];
  if(P&&P.t.m.has(f)){const en=P.t.m.get(f),sl=velika(P.m.get(en));return{izid:"prevod",ime:sl,sporocilo:`»${vn}« je angleško. Po slovensko: ${sl}.`}}
  const poznano=this.znano(f)||!!this.opis(f);
  if(f.length>=4&&!poznano&&!trdno&&!drugIme){
   if(f.length>4)for(const t of T){const x=t.podobno(odgovor,kat==="moska"||kat==="zenska");if(x)return{izid:"zatipkano",ime:velika(x),sporocilo:`Si mislil: ${velika(x)}?`}}
   const x=P&&P.t.podobno(odgovor);if(x){const sl=velika(P.m.get(x));return{izid:"prevod",ime:sl,sporocilo:`Si mislil: ${sl}? (angleško ${x})`}}}
  const isce=` Tu iščemo: ${KAJ[kat]}.`,o=this.opis(f);
  if(dr&&(drugIme||trdno&&this.g[dr.kat]?.m.has(f)))return{izid:"napacno",razlog:"drugje",kat:dr.kat,sporocilo:`${velika(dr.ime)}: ${KAJ[dr.kat]}.`+isce};
  if(o)return{izid:"napacno",razlog:"opis",sporocilo:`${o[0]} ${o[1]}${/[.…]$/.test(o[1])?"":"."}`+isce};
  if(dr)return{izid:"napacno",razlog:"drugje",kat:dr.kat,sporocilo:`${velika(dr.ime)}: ${KAJ[dr.kat]}.`+isce};
  return{izid:"napacno",razlog:"neznano",sporocilo:`»${vn}« ne poznam, zato ne morem potrditi.`+isce}}
}
const B={Model,KAJ,norm,flat,kratko,
 // razlage.txt (2 MB) se naloži v ozadju; do takrat razsodi() dela brez opisov
 async nalozi(pot=""){const t=x=>fetch(pot+x).then(r=>r.text());const [a,b,c,d,e]=await Promise.all([t("znanje.txt"),fetch(pot+"znana.bin").then(r=>r.arrayBuffer()),t("igra.txt"),t("prevodi.txt"),t("pogovorno.txt")]);const M=new Model(a,b,c,d,"",e);M.opisi=t("razlage.txt").then(x=>M.razlage(x)).catch(()=>{});return M}};
if(typeof module!=="undefined")module.exports=B;else g.BreznoModel=B;
})(typeof window!=="undefined"?window:globalThis);
