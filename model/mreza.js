// Brezno: nevronska mreža, ki sama presodi odgovor. Potrebuje onnxruntime-web (ort.wasm.min.js) in mapo mreza/.
// const N=await BreznoMreza.nalozi("model/mreza/",ort); await N.presodi("slovenska reka","kolpaa",["podobno Kolpa"])
//   -> {odlocitev:"da"|"popravek"|"prevod"|"ne"|"neznano", besedilo:"Kolpa", p:0.98}
(function(g){
const PRAG=.8,DIM=512,KONEC=1,NEZNAN=3;
class Mreza{
 constructor(ort,k,d,vloz,bes){this.ort=ort;this.k=k;this.d=d;const n=bes.v.length;this.s=new Float32Array(vloz,0,n);this.e=new Int8Array(vloz,n*4);this.v=bes.v;this.i=new Map(bes.v.map((t,i)=>[t,i]));
  this.m=new Map();for(let r=0;r<bes.m.length;r+=3){const q=bes.m[r]*65536+bes.m[r+1];if(!this.m.has(q))this.m.set(q,[r,bes.m[r+2]])}this.w=new Map()}
 // BPE: beseda -> številke kosov
 kosi(w){let z=this.w.get(w);if(z)return z;z=[];for(const c of w){const i=this.i.get(c)??NEZNAN;if(i!==NEZNAN||z.at(-1)!==NEZNAN)z.push(i)}
  for(;;){let naj=1e9,kje=-1,nov;for(let j=0;j<z.length-1;j++){const q=this.m.get(z[j]*65536+z[j+1]);if(q&&q[0]<naj){naj=q[0];kje=j;nov=q[1]}}if(kje<0)break;z.splice(kje,2,nov)}
  if(this.w.size>2000)this.w.clear();this.w.set(w,z);return z}
 zakodiraj(s){return[...s.normalize("NFKC").trim().split(/\s+/).flatMap(w=>this.kosi("\u2581"+w)).slice(0,55),KONEC]}
 vlozi(a){const o=new Float32Array(a.length*DIM);a.forEach((t,r)=>{const s=this.s[t],b=t*DIM;for(let j=0;j<DIM;j++)o[r*DIM+j]=this.e[b+j]*s});return new this.ort.Tensor("float32",o,[1,a.length,DIM])}
 async odgovori(vhod,naj=20){const{h}=await this.k.run({x:this.vlozi(this.zakodiraj(vhod))}),y=[0];let p1=0;
  while(y.length<=naj){const{p}=await this.d.run({y:this.vlozi(y),h}),a=p.data;let m=0;for(let i=1;i<a.length;i++)if(a[i]>a[m])m=i;
   if(y.length===1){let v=0;for(let i=0;i<a.length;i++)v+=Math.exp(a[i]-a[m]);
    // »da«, »popravek« in »prevod« vsi pomenijo, da je ime prepoznala, zato se njihova gotovost sešteje
    const da=this.da??=["da","popravek","prevod"].map(w=>this.kosi("\u2581"+w)[0]);p1=da.includes(m)?da.reduce((s,i)=>s+Math.exp(a[i]-a[m]),0)/v:1/v}if(m===KONEC)break;y.push(m)}
  return{o:y.slice(1).map(t=>this.v[t]).join("").replace(/\u2581/g," ").trim(),p:p1}}
 vhod(kaj,vnos,dejstva){const a=vnos.toLowerCase().trim().split(/\s+/).join(" ").slice(0,48);return`${kaj}: ${a} / ${a.split(" ").map(w=>w.slice(0,1).toUpperCase()+w.slice(1)).join(" ")}`+(dejstva?dejstva.map(x=>" | "+x).join("")||" | ni\u010d":"")}
 async presodi(kaj,vnos,dejstva){const{o,p}=await this.odgovori(this.vhod(kaj,vnos,dejstva)),i=o.indexOf(" ");return{odlocitev:i<0?o:o.slice(0,i),besedilo:i<0?"":o.slice(i+1),p}}
 /* Celotna presoja za igro, enaka oblika kot Model.razsodi(): mreža sodi, tabela M ji da dejstva.
    Tabela je varovalka: ime s seznama vedno velja, predlog mora biti znano ime, razlog mora imeti podlago v dejstvih. */
 async razsodi(M,kat,vnos){const t=M.razsodi(kat,vnos),{KAJ,flat}=g.BreznoModel||require("./model.js");if(t.izid==="pravilno"||!KAJ[kat]||flat(vnos).length<2)return{...t,vir:"seznam"};
  const d=M.dejstva(kat,vnos),r=await this.presodi(KAJ[kat],vnos,d),ime=r.besedilo,znano=[M.g[kat],M.k[kat]].map(q=>q&&q.m.get(flat(ime))).find(Boolean),o={p:r.p,vir:"mreza"},V=vnos.trim(),vn=V.slice(0,1).toUpperCase()+V.slice(1),isce=` Tu iščemo: ${KAJ[kat]}.`,vel=x=>x.slice(0,1).toUpperCase()+x.slice(1);
  if(r.p>=PRAG){// imena, ki ga tabela ne pozna, mreža ne prizna sama: na preizkusih je bilo 7 od 10 takih izmišljenih
   if(znano&&r.odlocitev==="da")return{izid:"pravilno",ime:vel(znano),...o};
   if(znano&&r.odlocitev==="popravek")return{izid:"zatipkano",ime:vel(znano),sporocilo:`Si mislil: ${vel(znano)}?`,...o};
   if(znano&&r.odlocitev==="prevod")return{izid:"prevod",ime:vel(znano),sporocilo:`»${vn}« je angleško. Po slovensko: ${vel(znano)}.`,...o}}
  if((r.p<PRAG||r.odlocitev==="da")&&t.izid!=="napacno")return{...t,vir:"seznam"}; // mreža ni prepričana: velja tabela
  if(r.odlocitev==="ne"&&d.some(x=>/^(drugje|opis) /.test(x)&&x.endsWith(ime)))return{izid:"napacno",razlog:d.includes("drugje "+ime)?"drugje":"opis",sporocilo:`${vn}: ${ime}.`+isce,...o};
  return{izid:"napacno",razlog:"neznano",sporocilo:`»${vn}« ne poznam, zato ne morem potrditi.`+isce,...o}}
}
const B={Mreza,async nalozi(pot,ort){const f=x=>fetch(pot+x).then(r=>{if(!r.ok)throw Error(x+" "+r.status);return r.arrayBuffer()});
 const[k,d,v,b]=await Promise.all([f("kodirnik.onnx"),f("dekodirnik.onnx"),f("vlozitve.bin"),fetch(pot+"besede.json").then(r=>r.json())]);
 const s=x=>ort.InferenceSession.create(new Uint8Array(x),{executionProviders:["wasm"]});return new Mreza(ort,await s(k),await s(d),v,b)}};
if(typeof module!=="undefined")module.exports=B;else g.BreznoMreza=B;
})(typeof window!=="undefined"?window:globalThis);
