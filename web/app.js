import {hero} from './hero.js';
hero((T,g)=>{const N=26,m=new T.InstancedMesh(new T.BoxGeometry(.5,1,.5),new T.MeshNormalMaterial({transparent:true,opacity:.8}),N*N),d=new T.Object3D();g.add(m);
return(t,mx)=>{for(let i=0;i<N*N;i++){const x=i%N-N/2,z=(i/N|0)-N/2,h=.3+Math.max(0,Math.sin(x*.45+t)+Math.cos(z*.4+t*.7))*2;d.position.set(x*.65,h/2-4,z*.65);d.scale.y=h;d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.instanceMatrix.needsUpdate=true;g.rotation.set(.45,t*.08+mx,0)}});
const $=id=>document.getElementById(id);let results=[];
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const pick=d=>({name:d.navn,form:d.organisasjonsform?.beskrivelse,industry:d.naeringskode1?.beskrivelse,employees:d.antallAnsatte,address:[...(d.forretningsadresse?.adresse||[]),d.forretningsadresse?.postnummer,d.forretningsadresse?.poststed].filter(Boolean).join(', '),website:d.hjemmeside,registered:d.registreringsdatoEnhetsregisteret,bankrupt:d.konkurs});
const store={get:k=>{try{return JSON.parse(localStorage[k])}catch{return null}},set:(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch{}}};
async function one(n){const url=`https://data.brreg.no/enhetsregisteret/api/enheter/${n}`,base={organisation_number:n,source:url,retrieved_at:new Date().toISOString()};
 if(!/^\d{9}$/.test(n))return{...base,status:'invalid_input'};
 try{const r=await fetch(url);if(r.status===404||r.status===410)return{...base,status:'not_found'};if(!r.ok)return{...base,status:'error',http:r.status};
  const profile=pick(await r.json()),old=store.get('org'+n),changes=old?Object.keys(profile).filter(k=>old[k]!==profile[k]).map(k=>({field:k,before:old[k]??null,after:profile[k]??null})):[];store.set('org'+n,profile);return{...base,status:'ok',profile,changes,first_seen:!old}}catch{return{...base,status:'error'}}}
function card(r){const a=el('article',null,'panel'),p=r.profile;a.append(el('h2',p?p.name:r.organisation_number));
 if(!p){a.append(el('p',{invalid_input:'An organisation number has exactly 9 digits.',not_found:'No company is registered under this number.',error:'The registry did not respond. Try again in a minute.'}[r.status]));return a}
 const dl=el('dl');for(const[k,v]of Object.entries(p)){if(v==null||v==='')continue;dl.append(el('dt',k[0].toUpperCase()+k.slice(1)),el('dd',typeof v==='boolean'?(v?'Yes':'No'):v))}a.append(dl);
 const s=el('a','Source record');s.href=r.source;a.append(s);
 a.append(el('p',r.first_seen?'First look. Saved in this browser for comparison.':r.changes.length?'Changed since last time: '+r.changes.map(c=>`${c.field} from ${c.before} to ${c.after}`).join('; '):'No change since your last look.','chg'));return a}
$('run').onclick=async()=>{const nums=[...new Set($('nums').value.split(/[\n,]+/).map(s=>s.replace(/\s/g,'')).filter(Boolean))].slice(0,20);if(!nums.length){$('status').textContent='Enter at least one number.';return}
 $('run').disabled=true;$('out').replaceChildren();results=[];for(const n of nums){$('status').textContent=`Reading ${n}`;const r=await one(n);results.push(r);$('out').append(card(r))}
 $('status').textContent=`${results.filter(r=>r.status==='ok').length} of ${nums.length} found.`;$('run').disabled=false;$('dl').disabled=false};
$('dl').onclick=()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([results.map(r=>JSON.stringify(r)).join('\n')],{type:'application/x-ndjson'}));a.download='envelopes.jsonl';a.click()};
