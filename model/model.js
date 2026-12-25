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
class Model{
 constructor(txt,bin){this.k={};this.b=new Uint8Array(bin);
  for(const v of txt.split("\n")){const [c,...n]=v.split("|"),m=new Map(),d=new Map();for(const x of n){const f=flat(x);if(!m.has(f)){m.set(f,x);const q=f[0]+f.length;d.has(q)?d.get(q).push(f):d.set(q,[f])}}this.k[c]={m,d}}}
 znano(f){const m=this.b.length*8,a=h(f,0),c=(h(f,99)|1)>>>0;for(let i=0;i<5;i++){const p=(a+i*c)%m;if(!(this.b[p>>3]&1<<(p&7)))return false}return true}
 presodi(kat,odgovor){const K=this.k[kat],f=flat(odgovor);if(!K||!f)return null;
  if(K.m.has(f))return{ime:K.m.get(f),tocno:true};
  if(f.length<5||this.znano(f))return null;
  for(let L=f.length-2;L<=f.length+2;L++)for(const q of K.d.get(f[0]+L)||[])
   if(lev(f,q)<=2&&podobno(odgovor,K.m.get(q))&&!((kat==="moska"||kat==="zenska")&&f.at(-1)!==q.at(-1)))return{ime:K.m.get(q),tocno:false};
  return null}
}
const B={Model,async nalozi(pot=""){const [a,b]=await Promise.all([fetch(pot+"znanje.txt").then(r=>r.text()),fetch(pot+"znana.bin").then(r=>r.arrayBuffer())]);return new Model(a,b)}};
if(typeof module!=="undefined")module.exports=B;else g.BreznoModel=B;
})(typeof window!=="undefined"?window:globalThis);
