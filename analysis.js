/* RUSTIK 1.0 · Municipal analysis. */
(function(){
"use strict";
const d=window.RUSTIK,areas={"4":11.10763,"59":64.57931,"198":11.0978,"181":96.02086,"222":23.13599,"119":26.843,"127":8.39556,"133":7.29547,"143":10.43141,"196":9.14453,"901":1.39069,"258":1.0802,"16":1.90838,"34":4.32112,"37":5.73334,"71":26.70647,"90":26.1296,"102":23.82136,"73":14.38924,"140":16.93895,"256":21.31404,"252":39.22038,"174":8.94293,"82":47.04838,"21":5.07287,"95":26.91744,"111":43.40599,"113":43.41672,"115":21.23865,"116":8.72969,"63":11.99975,"81":23.82641,"134":30.97743,"147":8.44809,"210":38.82842,"211":15.09484,"187":7.99724,"264":5.64907,"33":8.18281,"83":2.20312,"112":21.1697,"129":15.01148,"178":59.38196,"184":3.3726,"225":6.41106,"240":15.08109,"221":8.60426,"265":11.86406,"3":20.90381,"55":6.86636,"85":13.63768,"123":37.94024,"162":6.86842,"245":20.60978,"126":42.3953,"148":4.98577,"253":5.08943,"19":13.13203,"186":23.99568,"138":11.03296,"130":9.90857,"46":8.44095,"13":46.83405,"52":6.07246,"69":85.27451,"168":22.16007,"170":2.80376,"172":22.50353,"188":15.71765,"203":27.97997,"209":91.69286,"263":18.0631,"175":14.39433,"135":46.52355,"177":4.42475,"182":6.42878,"228":21.70022,"30":16.80287,"39":5.98701,"79":14.11982,"25":52.50557,"26":17.90192,"212":12.66539,"47":25.44794,"48":2.95266,"61":7.35113,"66":40.23287,"243":11.42119,"68":63.14687,"229":5.62172,"94":19.25582,"234":11.86243,"110":56.28901,"230":17.68923,"145":16.58028,"146":14.75601,"43":11.0589,"173":10.91224,"7":8.35496,"907":5.10696,"154":19.4313,"100":10.3844,"192":40.08077,"45":14.04647,"18":24.09178,"197":7.10822,"223":14.86853,"9":47.94717,"131":52.02518,"44":11.69967,"233":3.82312,"89":9.44783,"244":10.46143,"12":36.26473,"204":11.25017,"11":43.00375,"159":56.89629,"150":96.22492,"80":33.31966,"185":115.02835,"247":58.19248,"137":27.97612,"216":68.34194,"904":3.52203,"213":8.99623,"190":4.4099,"125":18.02422,"160":8.78748,"231":12.80586,"35":12.26751,"96":8.7612,"32":66.42386,"70":18.44895,"27":14.31235,"151":21.31226,"257":23.59239,"246":9.22598,"183":19.74236,"24":13.30091,"199":23.46044,"31":12.0189,"122":3.8237,"58":19.23182,"217":50.13978,"220":34.27144,"179":33.40437,"195":82.31229,"101":34.04844,"51":22.37092,"10":26.80499,"124":54.05204,"75":3.68828,"56":16.57422,"8":18.62327,"54":38.7529,"166":32.77193,"205":42.33978,"239":7.54139,"2":14.66456,"249":49.8535,"155":19.02425,"200":48.02406,"103":46.55094,"259":16.63341,"14":8.80278,"87":3.91206,"139":49.97633,"905":5.42181,"167":39.30228,"76":46.47264,"92":144.2812,"99":13.20041,"248":44.6579,"49":82.31458,"38":66.89612,"93":29.26965,"165":77.95907,"97":15.3916,"91":41.80254,"78":36.69416,"236":96.57423,"232":215.6823,"903":2.68908,"226":10.32944,"53":13.1347,"171":60.11676,"242":59.42298,"255":13.13704,"144":107.76607,"149":58.33021,"22":30.23782,"156":65.23998,"132":59.60535,"241":141.58563,"260":93.44859,"176":13.37698,"152":97.96594,"108":67.1421,"906":5.61667,"106":22.04229,"261":22.22176,"67":97.28407,"251":78.48475,"250":35.41896,"207":21.22431,"60":2.1529,"262":14.14593,"180":6.26596,"238":18.54899,"77":81.07111,"117":91.35107,"72":37.33983,"1":4.95344,"908":6.61776,"189":19.61675,"17":61.5009,"153":55.19945,"105":43.22717,"114":10.25629,"157":45.675,"29":57.19491,"224":71.21941,"219":13.30751,"235":111.88192,"36":55.18873,"86":53.5012,"6":77.41201,"50":370.91873,"57":36.15661,"41":9.5771,"20":39.43243,"128":147.41151,"164":26.08068,"158":90.7172,"201":25.09453,"227":98.28999,"142":77.20093,"118":42.23336,"23":40.54193,"109":44.75297,"208":29.01838,"28":146.35617,"40":26.65028,"98":149.14917,"88":48.28877,"237":37.34341,"194":36.97838,"202":88.30797,"215":21.06375,"42":33.3002,"104":115.01275,"15":51.52732,"84":33.02088,"254":46.79959,"64":27.29325,"169":28.58106,"107":52.67257,"163":21.64491,"191":84.02927,"65":80.72434,"5":21.1326,"193":40.67055,"902":26.01503,"136":31.36436,"62":35.74016,"141":17.96073,"121":24.58487,"206":39.69975,"161":12.89323,"120":76.82008,"214":14.27576,"74":41.36686};
const finite=Number.isFinite, round=(v,n=2)=>finite(v)?Number(v.toFixed(n)):null;
const normalized=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
const residents=new Map(),featureByCode=new Map();
for(const f of d.demography.entities.features){
 const p=f.properties;if(!residents.has(p.municipality))residents.set(p.municipality,[]);residents.get(p.municipality).push(p);
}
function weighted(entities,pop,source,key){
 let sum=0,known=0;
 for(const p of entities){const v=source[String(p.code)]?.[key];if(finite(v)&&v>=0&&p.pop2025>0){known+=p.pop2025;sum+=v*p.pop2025}}
 return {value:known===pop&&pop>0?round(sum/known):null,observed:known>0?round(sum/known):null,coverage:pop>0?round(100*known/pop):null};
}
const rows=[];
for(const f of d.demography.municipalities.features){
 const p=f.properties,t=d.territorial.municipalities[p.name]||{},h=d.housing[p.name]||{},x=d.territorial.housing[p.name]||{},c=d.connectivity[p.name]||{},e=d.economy[p.name]||{},s=d.strategy.municipalities[p.name],code=String(t.munCode),a=areas[code];
 const ents=residents.get(p.name)||[];
 const trip={};
 for(const k of ['driveEdu','driveHealth','driveSpecial','drivePharm','driveIndustry'])trip[k]=weighted(ents,p.pop2025,d.driving,k);
 let busKnown=0,busNear=0;
 for(const q of ents){const v=d.bus[String(q.code)]?.busDistance;if(q.pop2025>0&&finite(v)&&v>=0){busKnown+=q.pop2025;if(v<=1)busNear+=q.pop2025}}
 const busAccess=p.pop2025>0&&busKnown===p.pop2025?round(100*busNear/p.pop2025):null;
 rows.push({
  code,name:p.name,pop2015:p.pop2015,pop2025:p.pop2025,growth:p.growth,change:p.change,area:a??null,density:finite(a)&&a>0?round(p.pop2025/a):null,
  entities:ents.length,inhabited:ents.filter(v=>v.pop2025>0).length,
  stock:h.stock??null,main22:h.main22??null,other22:h.other22??null,otherPct:h.otherPct??null,ineTotal:h.ineTotal??null,vacant:h.vacant??null,vacantPct:h.vacantPct??null,lowUse:h.lowUse??null,sporadic:h.sporadic??null,
  rent:h.rent??null,rentM2:h.rentM2??null,starts25:x.starts25??null,finishes25:x.finishes25??null,housingScore:x.potentialScore??null,
  fiber:c.fiber??null,speed100:c.speed100??null,food:c.food??null,bank:c.bank??null,post:c.post??null,establishments:e.establishments??null,employeesMin:e.employeesMin??null,empRate:e.empRate??null,
  trip,driveHealth:trip.driveHealth.value,driveEdu:trip.driveEdu.value,driveIndustry:trip.driveIndustry.value,busAccess,busCoverage:p.pop2025>0?round(100*busKnown/p.pop2025):null,
  demandSignal:s.demandSignal,demandAdjustedGrowth:s.demandAdjustedGrowth,profiles:s.profiles,institutionalEvidence:s.institutionalEvidence,institutionalScope:s.institutionalScope,
  planPresent:t.planPresent??null,planType:t.planType??null,planDate:t.planDate??null,planUrl:t.planUrl??null,planNew:t.planNew??null,planGrowth:t.planGrowth??null,qualifiedPct:t.qualifiedPct??null,
  greenInfra:t.greenInfra??null,greenPerCapita:t.greenPerCapita??null,equipPerCapita:t.equipPerCapita??null,urbanPct:t.urbanPct??null,
  flood10Pct:t.flood10Pct??null,flood100Pct:t.flood100Pct??null,flood500Pct:t.flood500Pct??null,flowPct:t.flowPct??null,dphPct:t.dphPct??null,naturalPct:t.naturalPct??null,bufferPct:t.bufferPct??null,firePct:t.firePct??null
 });
 featureByCode.set(code,f);
}
const byCode=new Map(rows.map(r=>[r.code,r]));
const profiles=d.strategy.profileNames;
const fieldGroups=[
 {title:'Población y ruralidad',fields:[
  {id:'popMin',key:'pop2025',op:'min',label:'Habitantes mín.',min:0},
  {id:'popMax',key:'pop2025',op:'max',label:'Habitantes máx.',min:0},
  {id:'densityMax',key:'density',op:'max',label:'Densidad máx. (hab./km²)',min:0},
  {id:'growthMin',key:'growth',op:'min',label:'Crecimiento 2015–25 mín. (%)'}
 ]},
 {title:'Vivienda y puntuación',fields:[
  {id:'oppMin',key:'opportunity',op:'min',label:'Opportunity Score mín.',min:0,max:100},
  {id:'covMin',key:'coverage',op:'min',label:'Cobertura del proxy mín. (%)',min:0,max:100},
  {id:'fitMin',key:'functional',op:'min',label:'Adecuación funcional mín.',min:0,max:100},
  {id:'demandMin',key:'demandSignal',op:'min',label:'Dinamismo demográfico mín.',min:0,max:100},
  {id:'vacantMin',key:'vacant',op:'min',label:'Viviendas vacías INE mín.',min:0},
  {id:'vacantPctMin',key:'vacantPct',op:'min',label:'Vacías INE mín. (%)',min:0,max:100},
  {id:'otherPctMin',key:'otherPct',op:'min',label:'No principales mín. (%)',min:0,max:100}
 ]},
 {title:'Servicios y accesibilidad',fields:[
  {id:'fiberMin',key:'fiber',op:'min',label:'Fibra FTTH mín. (%)',min:0,max:100},
  {id:'healthMax',key:'driveHealth',op:'max',label:'Atención primaria máx. (min)',min:0},
  {id:'eduMax',key:'driveEdu',op:'max',label:'Educación máx. (min)',min:0},
  {id:'industryMax',key:'driveIndustry',op:'max',label:'Polígono industrial máx. (min)',min:0},
  {id:'busMin',key:'busAccess',op:'min',label:'Residentes a ≤1 km de parada mín. (%)',min:0,max:100},
  {id:'employmentMin',key:'employeesMin',op:'min',label:'Asalariados mínimos (cota DENA)',min:0}
 ]},
 {title:'Contexto urbanístico y ambiental',fields:[
  {id:'floodMax',key:'flood100Pct',op:'max',label:'Superficie T100 máx. (%)',min:0,max:100},
  {id:'natureMax',key:'naturalPct',op:'max',label:'Superficie RENA máx. (%)',min:0,max:100}
 ]}
];
const fields=fieldGroups.flatMap(g=>g.fields);
function withProfile(row,i){
 const r=row.profiles[i]||row.profiles[0];
 return {...row,profile:profiles[i]||profiles[0],opportunity:r.score,coverage:r.proxyCoverage,functional:r.functional.score,functionalCoverage:r.functional.coverage,components:r.components,low:r.proxyLow,high:r.proxyHigh,signals:r.functional.signals,signalsCoverage:r.functional.populationCoverage};
}
function classify(row,filters){
 const failed=[],missing=[];
 if(filters.municipalityCode?row.code!==filters.municipalityCode:filters.name&&!normalized(row.name).includes(normalized(filters.name)))failed.push('Nombre');
 for(const f of fields){
  const limit=filters[f.id];if(!finite(limit))continue;
  const v=row[f.key];
  if(!finite(v)){missing.push(f.label);continue}
  if(f.op==='min'?v<limit:v>limit)failed.push(f.label);
 }
 if(filters.plan==='yes'||filters.plan==='no'){
  if(!finite(row.planPresent))missing.push('Planeamiento');
  else if((row.planPresent===1)!==(filters.plan==='yes'))failed.push('Planeamiento');
 }
 if(filters.evidence==='yes'&&!finite(row.institutionalEvidence))missing.push('Referencia institucional');
 return {status:failed.length?'excluded':missing.length?'pending':'match',failed,missing};
}
function search(filters,i,sort='score'){
 const outcome={match:[],pending:[],excluded:[]};
 for(const raw of rows){const row=withProfile(raw,i),result=classify(row,filters);outcome[result.status].push({...row,...result})}
 const sorters={
  score:(a,b)=>{if(finite(a.opportunity)!==finite(b.opportunity))return finite(a.opportunity)?-1:1;return finite(a.opportunity)?b.opportunity-a.opportunity:0;},
  coverage:(a,b)=>b.coverage-a.coverage,
  name:(a,b)=>a.name.localeCompare(b.name,'es'),
  population:(a,b)=>a.pop2025-b.pop2025,
  vacancy:(a,b)=>{if(finite(a.vacant)!==finite(b.vacant))return finite(a.vacant)?-1:1;return finite(a.vacant)?b.vacant-a.vacant:0;}
 };
 for(const k of ['match','pending','excluded'])outcome[k].sort((a,b)=>(sorters[sort]||sorters.score)(a,b)||a.name.localeCompare(b.name,'es'));
 return outcome;
}
function csvCell(v){
 if(v==null||typeof v==='number'&&!finite(v))return '';
 let s=typeof v==='number'?String(v).replace('.',','):String(v);
 // Neutralize formula prefixes in text fields, not actual numeric values.
 if(typeof v!=='number'&&/^[=+\-@\t\r]/.test(s))s="'"+s;
 return '"'+s.replace(/"/g,'""')+'"';
}
function csv(records,columns){
 return '\ufeff'+[columns.map(x=>csvCell(x[1])).join(';'),...records.map(r=>columns.map(([k])=>csvCell(r[k])).join(';'))].join('\r\n');
}
d.analysis={rows,byCode,featureByCode,profiles,fieldGroups,fields,withProfile,classify,search,csv,normalized};
})();
/* Browser controls, kept separate from the reproducible municipal model. */
if(typeof document!=='undefined') (function(){
'use strict';
const a=window.RUSTIK.analysis, $=id=>document.getElementById(id), modal=$('municipalAnalysis'), finite=Number.isFinite;
const esc2=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nfmt=(v,dec=1)=>finite(v)?v.toLocaleString('es-ES',{maximumFractionDigits:dec}):'N/D';
const val=(v,unit='',dec=1)=>finite(v)?nfmt(v,dec)+(unit?' '+unit:''):'N/D';
const texts={match:'Coincide',pending:'Pendiente de verificar',excluded:'No cumple',compare:'Comparación',ficha:'Municipio seleccionado'};
const evidenceLabel=r=>r.institutionalScope||'N/D · sin referencia disponible';
const planLabel=r=>r.planPresent===1?'Aprobación registrada':r.planPresent===0?'Sin aprobación registrada':'N/D';
const sorted=[...a.rows].sort((x,y)=>x.name.localeCompare(y.name,'es'));
let chosen=[],result=null,filters={},profileIndex=0,municipalLayer=null,activeTab='Search',fichaCode=null,page=0;
const pageSize=50;
let selectedMunicipality=null,suggestions=[],activeSuggestion=-1;
const nameInput=$('maName'),nameMenu=$('maNameMenu'),nameOptions=$('maNameOptions'),nameHint=$('maNameHint');
const opts=sorted.map(r=>'<option value="'+esc2(r.code)+'">'+esc2(r.name)+'</option>').join('');
$('maProfile').innerHTML=a.profiles.map((n,i)=>'<option value="'+i+'">'+esc2(n)+'</option>').join('');
$('maMunicipality').innerHTML='<option value="">Selecciona un municipio…</option>'+opts;
$('maFilterGroups').innerHTML=a.fieldGroups.map((g,i)=>'<details '+(i===0||i===1?'open':'')+'><summary>'+esc2(g.title)+'</summary><div class="ma-field-grid">'+g.fields.map(f=>'<label for="ma_'+f.id+'">'+'<span class="ma-field-label">'+esc2(f.label)+'</span><input type="number" step="any" id="ma_'+f.id+'" '+(finite(f.min)?'min="'+f.min+'" ':'')+(finite(f.max)?'max="'+f.max+'" ':'')+'placeholder="Sin filtro"></label>').join('')+(i===3?'<label for="maPlan"><span class="ma-field-label">Planeamiento</span><select id="maPlan"><option value="">Sin filtro</option><option value="yes">Aprobación registrada</option><option value="no">Sin aprobación registrada</option></select></label><label for="maEvidence"><span class="ma-field-label">Referencia institucional</span><select id="maEvidence"><option value="">Sin filtro</option><option value="yes">Con referencia documentada</option></select></label>':'')+'</div></details>').join('');
$('maCompareSlots').innerHTML=Array.from({length:4},(_,i)=>'<label for="maSlot'+i+'">Municipio '+(i+1)+'<select id="maSlot'+i+'"><option value="">Sin seleccionar</option>'+opts+'</select></label>').join('');
const slots=Array.from({length:4},(_,i)=>$('maSlot'+i));
function syncCompare(){
 for(let i=0;i<4;i++){const sel=slots[i];sel.value=chosen[i]||'';for(const opt of sel.options)opt.disabled=!!opt.value&&chosen.includes(opt.value)&&opt.value!==sel.value}
 $('maCompareCount').textContent=chosen.length;
}
function setTab(tab){
 if(tab!=='Search')hideSuggestions();
 activeTab=tab;
 for(const k of ['Search','Compare','Ficha']){$('ma'+k).hidden=k!==tab;$('maTab'+k).setAttribute('aria-selected',String(k===tab))}
 if(tab==='Search'&&!result)run();
 if(tab==='Compare')renderCompare();
 if(tab==='Ficha')renderFicha();
 if(modal.open)modal.scrollTop=0;
}
function open(tab='Search'){if(!modal.open)modal.showModal();setTab(tab)}
function addCode(code){
 if(!a.byCode.has(code))return 'Municipio no disponible.';
 if(chosen.includes(code))return 'Ya está en el comparador.';
 if(chosen.length>=4)return 'Máximo de cuatro municipios. Elimina uno en Comparar.';
 chosen.push(code);syncCompare();renderCompare();renderResults();return 'Añadido al comparador.';
}
function removeCode(code){chosen=chosen.filter(x=>x!==code);syncCompare();renderCompare();renderResults()}
function toggleCode(code){if(chosen.includes(code)){removeCode(code);return 'Municipio retirado del comparador.'}return addCode(code)}
slots.forEach((s,i)=>s.onchange=()=>{
 const next=s.value,prev=chosen[i];
 if(next&&chosen.includes(next)&&next!==prev){syncCompare();return}
 if(prev){if(next)chosen[i]=next;else chosen.splice(i,1)}else if(next&&chosen.length<4)chosen.push(next);
 syncCompare();renderCompare();renderResults();
});
function hideSuggestions(){
 nameMenu.hidden=true;nameInput.setAttribute('aria-expanded','false');nameInput.removeAttribute('aria-activedescendant');activeSuggestion=-1;suggestions=[];
}
function renderSuggestions(){
 const q=a.normalized(nameInput.value.trim());
 if(!q){hideSuggestions();return}
 const matches=sorted.filter(r=>a.normalized(r.name).includes(q));
 // Prefer names beginning with the typed text; the rest retain alphabetical order.
 matches.sort((x,y)=>Number(a.normalized(y.name).startsWith(q))-Number(a.normalized(x.name).startsWith(q)));
 suggestions=matches.slice(0,10);activeSuggestion=-1;nameInput.removeAttribute('aria-activedescendant');
 nameOptions.innerHTML=suggestions.map((r,i)=>'<div id="maNameOption'+i+'" class="ma-name-option" role="option" aria-selected="false" data-suggestion="'+i+'">'+esc2(r.name)+'</div>').join('');
 nameHint.textContent=matches.length===0?'No se han encontrado municipios.':matches.length>10?'Escribe más caracteres para acotar '+matches.length+' coincidencias.':'';
 nameMenu.hidden=false;nameInput.setAttribute('aria-expanded','true');
}
function highlightSuggestion(index){
 activeSuggestion=index;
 for(let i=0;i<suggestions.length;i++)$('maNameOption'+i).setAttribute('aria-selected',String(i===index));
 const id='maNameOption'+index;nameInput.setAttribute('aria-activedescendant',id);
 $(id).scrollIntoView?.({block:'nearest'});
}
function chooseSuggestion(i){
 const r=suggestions[i];if(!r)return;
 nameInput.value=r.name;selectedMunicipality=r;hideSuggestions();run();
}
nameInput.addEventListener('input',()=>{selectedMunicipality=null;renderSuggestions()});
nameInput.addEventListener('focus',()=>{if(!selectedMunicipality)renderSuggestions()});
nameInput.addEventListener('blur',hideSuggestions);
nameInput.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!nameMenu.hidden){e.preventDefault();e.stopPropagation();hideSuggestions();return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  if(nameMenu.hidden)renderSuggestions();
  if(!suggestions.length)return;
  e.preventDefault();
  const next=activeSuggestion===-1?(e.key==='ArrowDown'?0:suggestions.length-1):(activeSuggestion+(e.key==='ArrowDown'?1:-1)+suggestions.length)%suggestions.length;
  highlightSuggestion(next);return;
 }
 if(e.key==='Enter'&&!nameMenu.hidden&&activeSuggestion>=0){e.preventDefault();chooseSuggestion(activeSuggestion)}
});
nameOptions.addEventListener('pointerdown',e=>{if(e.target.closest('[data-suggestion]'))e.preventDefault()});
nameOptions.addEventListener('click',e=>{const el=e.target.closest('[data-suggestion]');if(el)chooseSuggestion(Number(el.dataset.suggestion))});
function readFilters(){
 const f={name:nameInput.value.trim(),plan:$('maPlan').value,evidence:$('maEvidence').value};
 if(selectedMunicipality&&selectedMunicipality.name===f.name)f.municipalityCode=selectedMunicipality.code;
 for(const item of a.fields){
  const el=$('ma_'+item.id);
  if(el.validity&&el.validity.badInput)throw Error('Introduce un número válido para '+item.label+'.');
  if(el.value.trim()==='')continue;
  const v=Number(el.value);
  if(!finite(v)||(finite(item.min)&&v<item.min)||(finite(item.max)&&v>item.max))throw Error('Valor no válido para '+item.label+'.');
  f[item.id]=v;
 }
 if(finite(f.popMin)&&finite(f.popMax)&&f.popMin>f.popMax)throw Error('La población mínima no puede superar a la máxima.');
 return f;
}
function criteriaText(f){
 const out=[];
 if(f.name)out.push((f.municipalityCode?'municipio: ':'nombre: ')+f.name);
 for(const i of a.fields)if(finite(f[i.id]))out.push(i.label+' '+nfmt(f[i.id],2));
 if(f.plan)out.push('planeamiento '+(f.plan==='yes'?'con aprobación':'sin aprobación')+' registrado');
 if(f.evidence)out.push('referencia institucional documentada');
 return out.join(' · ')||'Sin filtros';
}
function refreshApplied(){page=0;result=a.search(filters,profileIndex,$('maSort').value);renderResults()}
function run(){
 try{hideSuggestions();const next=readFilters();if(JSON.stringify(next)!==JSON.stringify(filters)&&municipalLayer)clearMap();filters=next;$('maError').textContent='';refreshApplied();return true}
 catch(e){$('maError').textContent=e.message;return false}
}
function renderResults(){
 if(!result)return;
 $('maMatches').textContent=result.match.length;$('maPending').textContent=result.pending.length;$('maExcluded').textContent=result.excluded.length;
 $('maFilterSummary').textContent=criteriaText(filters)+' · Perfil: '+a.profiles[profileIndex]+'.';
 const tableRows=(arr,group)=>arr.map(r=>{
  const selected=chosen.includes(r.code);
  return '<tr class="'+(group==='pending'?'ma-pending-row':'')+'"><td><button class="ma-name-button" type="button" data-ficha="'+esc2(r.code)+'">'+esc2(r.name)+'</button>'+(group==='pending'?'<small>Falta: '+esc2(r.missing.join(', '))+'</small>':'')+'</td><td>'+nfmt(r.pop2025,0)+'</td><td>'+nfmt(r.density)+'</td><td>'+nfmt(r.vacant,0)+'</td><td>'+nfmt(r.functional)+'</td><td><b>'+nfmt(r.opportunity)+'</b></td><td>'+val(r.coverage,'%')+'</td><td><button class="ma-add" type="button" data-choose="'+esc2(r.code)+'" aria-label="'+(selected?'Retirar ':'Comparar ')+esc2(r.name)+'">'+(selected?'✓ Añadido':'+ Comparar')+'</button></td></tr>';
 }).join('');
 const total=result.match.length+result.pending.length,lastPage=Math.max(0,Math.ceil(total/pageSize)-1);
 page=Math.max(0,Math.min(page,lastPage));
 const start=page*pageSize,end=Math.min(total,start+pageSize),parts={match:result.match.slice(start,end),pending:result.pending.slice(Math.max(0,start-result.match.length),Math.max(0,end-result.match.length))};
 $('maPagination').hidden=total===0;
 $('maPageText').textContent=total?'Mostrando '+(start+1)+'–'+end+' de '+total+' municipios · mapa y CSV: sin límite de página':'';
 $('maPrev').disabled=page===0;$('maNext').disabled=page===lastPage;
 const group=(key,label)=>!parts[key].length?'':'<tr class="ma-group-row '+(key==='pending'?'ma-group-pending':'')+'"><td colspan="8">'+label+' ('+result[key].length+')</td></tr>'+tableRows(parts[key],key);
 $('maResults').innerHTML='<table class="ma-table"><thead><tr><th>Municipio</th><th>Hab. 2025</th><th>Hab./km²</th><th>Vacías INE</th><th>Funcional</th><th>Opportunity</th><th>Cobertura</th><th>Selección</th></tr></thead><tbody>'+group('match','Coinciden con los criterios')+group('pending','Pendientes de verificar')+'</tbody></table>'+(result.match.length+result.pending.length===0?'<p class="ma-note">No quedan municipios con los filtros introducidos.</p>':'');
}
$('maResults').addEventListener('click',e=>{
 const f=e.target.closest('button[data-ficha]'),c=e.target.closest('button[data-choose]');
 if(f){showFicha(f.dataset.ficha);return}
 if(c){const msg=toggleCode(c.dataset.choose);$('maActionStatus').textContent=msg;}
});
$('maForm').addEventListener('submit',e=>{e.preventDefault();run()});
$('maSort').onchange=refreshApplied;
$('maPrev').onclick=()=>{if(page>0){page--;renderResults()}};
$('maNext').onclick=()=>{if(result&&page<Math.ceil((result.match.length+result.pending.length)/pageSize)-1){page++;renderResults()}};
$('maRural').onclick=()=>{$('ma_popMax').value='5000';$('ma_densityMax').value='100';run()};
$('maReset').onclick=()=>{
 nameInput.value='';selectedMunicipality=null;hideSuggestions();$('maPlan').value='';$('maEvidence').value='';a.fields.forEach(f=>$('ma_'+f.id).value='');run();clearMap();
};
function syncProfile(index){
 if(index===profileIndex||!a.profiles[index])return;
 profileIndex=index;$('maProfile').value=String(index);
 if(result)refreshApplied();if(activeTab==='Compare')renderCompare();if(activeTab==='Ficha')renderFicha();
 if(municipalLayer){clearMap();$('maActionStatus').textContent='Perfil cambiado: vuelve a mostrar los resultados en el mapa.'}
}
$('maProfile').onchange=()=>{const index=Number($('maProfile').value)||0;syncProfile(index);strategyProfile.value=String(profileIndex);applyStrategyProfile();if(mode.value==='opportunity')drawDemo()};
function showFicha(code){
 if(!a.byCode.has(code))return;
 fichaCode=code;$('maMunicipality').value=code;$('maFichaStatus').textContent='';open('Ficha');
}
$('maMunicipality').onchange=()=>{fichaCode=$('maMunicipality').value||null;$('maFichaStatus').textContent='';renderFicha()};
function clearMap(){
 if(municipalLayer){map.removeLayer(municipalLayer);municipalLayer=null}
 $('maMapStatusBox').hidden=true;
}
function drawMap(records,tag){
 clearMap();
 if(!records.length){return false}
 const state=new Map(records.map(r=>[r.code,r.status||tag]));
 const features=records.map(r=>a.featureByCode.get(r.code)).filter(Boolean);
 if(!features.length)return false;
 modal.close();
 // Municipal background and the selected Opportunity profile.
 mode.value='opportunity';strategyProfile.value=String(profileIndex);applyStrategyProfile();switchMode();
 if(typeof clearSearchLayer==='function')clearSearchLayer();
 municipalLayer=L.geoJSON({type:'FeatureCollection',features},{
  pane:'municipalSelection',
  style:f=>{const code=String(f.properties.munCode),status=state.get(code),pending=status==='pending';return {color:pending?'#b78227':'#00796a',weight:pending?2.3:3,opacity:1,fillColor:pending?'#e7b95d':'#49a99b',fillOpacity:pending?.10:.17,dashArray:pending?'6 5':null};},
  onEachFeature:(f,l)=>{
   const code=String(f.properties.munCode),status=state.get(code),r=a.withProfile(a.byCode.get(code),profileIndex);
   l.bindTooltip(esc2(f.properties.name)+' · '+esc2(texts[status]||tag));
   l.on('click',()=>showFicha(code));
  }
 }).addTo(map);
 const b=municipalLayer.getBounds();if(b.isValid())map.fitBounds(b,{padding:[24,24],maxZoom:12});
 const pend=records.filter(r=>r.status==='pending').length;
 $('maMapStatus').innerHTML='<span style="color:#00796a;font-weight:700">━ '+(records.length-pend)+' seleccionados</span>'+(pend?'<span style="color:#996917;font-weight:700">┄ '+pend+' pendientes</span>':'')+'<br>Perfil: '+esc2(a.profiles[profileIndex])+'. Pulsa un perímetro para abrir su ficha.';
 $('maMapStatusBox').hidden=false;
 return true;
}
map.createPane('municipalSelection');map.getPane('municipalSelection').style.zIndex=445;
$('maClearMap').onclick=clearMap;
$('maShowMap').onclick=()=>{if(!run())return;const r=[...result.match,...($('maIncludePending').checked?result.pending:[])];if(!drawMap(r,'match'))$('maError').textContent='No hay resultados para mostrar.'};
$('maCompareMap').onclick=()=>{if(!drawMap(chosen.map(c=>a.withProfile(a.byCode.get(c),profileIndex)),'compare'))$('maCompareStatus').textContent='Selecciona al menos un municipio.'};
$('maFichaMap').onclick=()=>{if(!fichaCode||!drawMap([a.withProfile(a.byCode.get(fichaCode),profileIndex)],'ficha'))$('maFichaStatus').textContent='Selecciona un municipio.'};
const groups=[
 {title:'Modelo estratégico',metrics:[
  ['opportunity','Opportunity Score (0–100)',''],['coverage','Cobertura del proxy','%'],['components','Señales completas (de 3)',''],['low','Límite inferior del proxy',''],['high','Límite superior del proxy',''],
  ['functional','Adecuación funcional por perfil',''],['functionalCoverage','Cobertura funcional','%'],['housingScore','Potencial de vacancia',''],['demandSignal','Dinamismo demográfico','']
 ]},
 {title:'Demografía y ruralidad',metrics:[
  ['pop2025','Habitantes 2025',''],['pop2015','Habitantes 2015',''],['growth','Variación 2015–25','%'],['change','Cambio de habitantes',''],['area','Superficie municipal','km²'],['density','Densidad','hab./km²'],['entities','Entidades de población',''],['inhabited','Núcleos habitados','']
 ]},
 {title:'Vivienda',metrics:[
  ['stock','Parque residencial 2022',''],['main22','Principales 2022',''],['other22','No principales 2022',''],['otherPct','No principales 2022','%'],['vacant','Vacías INE 2021',''],['vacantPct','Vacías INE 2021','%'],['lowUse','Bajo consumo INE 2021',''],['sporadic','Uso esporádico INE 2021',''],['starts25','Iniciadas 2025',''],['finishes25','Terminadas 2025','']
 ]},
 {title:'Servicios, empleo y conectividad',metrics:[
  ['fiber','FTTH (% hogares)','%'],['speed100','100 Mbps (% hogares)','%'],['food','Comercios alimentación',''],['bank','Establecimientos bancarios',''],['post','Actividades postales',''],['establishments','Establecimientos DENA 2026',''],['employeesMin','Asalariados mínimos DENA 2026',''],['empRate','Asalariados mínimos por mil hab.','']
 ]},
 {title:'Accesibilidad de residentes',metrics:[
  ['driveHealth','Atención primaria (media estimada)','min'],['driveEdu','Educación (media estimada)','min'],['driveIndustry','Polígono industrial (media estimada)','min'],['busAccess','Residentes a ≤1 km de parada GTFS','%']
 ]},
 {title:'Urbanismo y entorno',metrics:[
  ['planPresent','Aprobación de planeamiento',''],['planType','Instrumento',''],['planDate','Fecha aprobación',''],['planNew','Viviendas previstas',''],['qualifiedPct','Suelo calificado','%'],['greenInfra','Infraestructura verde','%'],['greenPerCapita','Zonas verdes por habitante','m²/hab.'],['equipPerCapita','Equipamientos por habitante','m²/hab.']
 ]},
 {title:'Alertas cartográficas',metrics:[
  ['flood10Pct','Inundabilidad T10','%'],['flood100Pct','Inundabilidad T100','%'],['flood500Pct','Inundabilidad T500','%'],['flowPct','Flujo preferente','%'],['dphPct','DPH cartográfico','%'],['naturalPct','RENA','%'],['bufferPct','Zonas periféricas de protección','%'],['firePct','Incendios históricos 2019–23','%']
 ]},
 {title:'Contexto institucional',metrics:[['institutionalScope','Referencia de trabajo de campo',''],['institutionalCommitment','Compromiso institucional',''],['demandDirect','Demanda residencial efectiva','']]}
];
function metricValue(r,k,u){
 if(k==='planPresent')return planLabel(r);
 if(k==='institutionalScope')return evidenceLabel(r);
 if(['planType','planDate'].includes(k))return r[k]||'N/D';
 if(k.startsWith('drive')&&r.trip[k]){
  let trip=r.trip[k];return val(trip.value,u)+(finite(trip.coverage)?' · '+nfmt(trip.coverage)+' % cobertura':'');
 }
 return val(r[k],u,['flood10Pct','flood100Pct','flood500Pct','flowPct','dphPct','naturalPct','bufferPct','firePct'].includes(k)?4:1);
}
function getCompare(){return chosen.map(c=>a.withProfile(a.byCode.get(c),profileIndex))}
function renderCompare(){
 syncCompare();
 const rr=getCompare();
 $('maCompareStatus').textContent=rr.length<2?'Selecciona al menos dos municipios para comparar.':rr.length+' municipios · '+a.profiles[profileIndex]+'.';
 if(!rr.length){$('maComparison').innerHTML='';return}
 $('maComparison').innerHTML='<table class="ma-table ma-comparison"><thead><tr><th>Indicador municipal</th>'+rr.map(r=>'<th><button class="ma-name-button" type="button" data-ficha="'+esc2(r.code)+'">'+esc2(r.name)+'</button></th>').join('')+'</tr></thead><tbody>'+groups.map(g=>'<tr class="ma-group-row"><td colspan="'+(rr.length+1)+'">'+esc2(g.title)+'</td></tr>'+g.metrics.map(([k,l,u])=>'<tr><td>'+esc2(l)+'</td>'+rr.map(r=>'<td>'+esc2(metricValue(r,k,u))+'</td>').join('')+'</tr>').join('')).join('')+'</tbody></table>';
}
$('maComparison').addEventListener('click',e=>{const b=e.target.closest('button[data-ficha]');if(b)showFicha(b.dataset.ficha)});
$('maCompareClear').onclick=()=>{chosen=[];syncCompare();renderCompare();renderResults()};
function section(g,r){
 let note='';
 if(g.title==='Modelo estratégico')note='El proxy requiere 3/3 señales. El intervalo es matemático, no estadístico; cobertura del 100 % del proxy no significa modelo completo.';
 if(g.title==='Vivienda')note='No principales no equivale a vacías. Los datos de parque (Nastat) y vacancia (INE) proceden de años y universos distintos; no se suman.';
 if(g.title==='Accesibilidad de residentes')note='Medias de tiempos de carretera ponderadas por población 2025 de los núcleos; N/D si falta algún residente. La proximidad a una parada no acredita frecuencia.';
 if(g.title==='Servicios, empleo y conectividad')note='Indicadores municipales; establecimientos no garantizan la prestación in situ. Asalariados: cota inferior, no puestos vacantes.';
 if(g.title==='Alertas cartográficas')note='Porcentajes del municipio intersectados por las capas disponibles; cero no confirma ausencia de riesgo. No sumar ni extrapolar a una parcela.';
 if(g.title==='Contexto institucional')note='Referencia de trabajo de campo, sin compromiso comprobado. No se puntúa ni se presume desinterés.';
 return '<section class="ma-ficha-section"><h3>'+esc2(g.title)+'</h3><dl>'+g.metrics.map(([k,l,u])=>'<div><dt>'+esc2(l)+'</dt><dd>'+esc2(metricValue(r,k,u))+'</dd></div>').join('')+'</dl>'+(note?'<p>'+esc2(note)+'</p>':'')+(g.title==='Urbanismo y entorno'&&typeof r.planUrl==='string'&&r.planUrl.startsWith('https://administracionelectronica.navarra.es/')?'<p><a target="_blank" rel="noopener" href="'+esc2(r.planUrl)+'">Consultar instrumento en SIUN</a></p>':'')+'</section>';
}
function renderFicha(){
 if(!fichaCode||!a.byCode.has(fichaCode)){$('maFichaBody').innerHTML='<p class="ma-muted">Selecciona un municipio en el desplegable o en los resultados.</p>';return}
 const r=a.withProfile(a.byCode.get(fichaCode),profileIndex);
 const cards=[['Opportunity Score',r.opportunity,'/100'],['Cobertura del proxy',r.coverage,'%'],['Potencial de vacancia',r.housingScore,'/100'],['Dinamismo demográfico',r.demandSignal,'/100']];
 const pending=[];if(!finite(r.functional))pending.push('adecuación funcional');if(!finite(r.housingScore))pending.push('vacancia INE desagregada');if(!finite(r.demandSignal))pending.push('dinamismo demográfico');
 const observations=[];
 if(finite(r.functional))observations.push('Adecuación funcional del perfil: '+nfmt(r.functional)+' de 100 (proxy).');
 if(finite(r.vacant))observations.push(nfmt(r.vacant,0)+' viviendas clasificadas como vacías en 2021; no acredita oferta disponible.');
 if(finite(r.fiber))observations.push('Cobertura FTTH municipal: '+val(r.fiber,'%')+' de hogares.');
 const checks=[];
 if(r.planPresent===0)checks.push('No consta aprobación definitiva en los datos INFOTU.');
 if(finite(r.flood100Pct)&&r.flood100Pct>0)checks.push('Existe superficie municipal cartografiada con inundabilidad T100 ('+val(r.flood100Pct,'%',4)+'); consultar la parcela.');
 if(finite(r.naturalPct)&&r.naturalPct>0)checks.push('Existe superficie RENA ('+val(r.naturalPct,'%',4)+'); consultar compatibilidad del uso.');
 if(!r.institutionalScope)checks.push('Sin referencia institucional territorial disponible.');
 checks.push('Verificar estado, titularidad, disponibilidad y demanda efectiva.');
 const reading='<section class="ma-ficha-section ma-reading"><h3>Lectura estratégica</h3>'+(observations.length?'<p>'+esc2(observations.join(' '))+'</p>':'<p>Sin señales funcionales o inmobiliarias suficientes.</p>')+'<ul>'+checks.map(x=>'<li>'+esc2(x)+'</li>').join('')+'</ul></section>';
 $('maFichaBody').innerHTML='<div class="ma-ficha-title"><h2>'+esc2(r.name)+'</h2><p>'+esc2(r.profile)+' · '+nfmt(r.pop2025,0)+' habitantes · '+val(r.density,'hab./km²')+'</p></div><div class="ma-metric-cards">'+cards.map(([l,v,u])=>'<div><span>'+esc2(l)+'</span><strong>'+esc2(val(v,u))+'</strong></div>').join('')+'</div>'+
 '<p class="ma-note">'+(pending.length?'Pendiente de datos para el score: '+esc2(pending.join(', '))+'. Intervalo teórico '+nfmt(r.low)+'–'+nfmt(r.high)+'.':'Tres señales completas del modelo exploratorio. No acredita viabilidad inmobiliaria ni acuerdo institucional.')+' Demanda efectiva, conservación, disponibilidad de los inmuebles y colaboración deben verificarse.</p>'+reading+'<div class="ma-ficha-grid">'+groups.map(g=>section(g,r)).join('')+'</div>';
}
$('maFichaAdd').onclick=()=>{$('maFichaStatus').textContent=fichaCode?addCode(fichaCode):'Selecciona un municipio.'};
$('maFichaPrint').onclick=()=>{if(!fichaCode){$('maFichaStatus').textContent='Selecciona un municipio.';return}document.body.classList.add('ma-print');try{window.print()}finally{document.body.classList.remove('ma-print')}};
const exportsCols=[['code','Código municipal IDENA'],['name','Municipio'],['profile','Perfil'],...groups.flatMap(g=>g.metrics.map(([k,n,u])=>[k,n+(u?' ('+u+')':'')])),['driveHealthCoverage','Cobertura tiempo atención primaria (%)'],['driveEduCoverage','Cobertura tiempo educación (%)'],['driveIndustryCoverage','Cobertura tiempo polígono (%)'],['busCoverage','Cobertura distancia a parada (%)']];
function exportRows(rr,filename,extra=[]){
 const flat=rr.map(r=>({...r,driveHealthCoverage:r.trip.driveHealth.coverage,driveEduCoverage:r.trip.driveEdu.coverage,driveIndustryCoverage:r.trip.driveIndustry.coverage,missingText:r.missing?.join(' | ')||'',statusText:texts[r.status]||'',criteria:criteriaText(filters),institutionalCommitment:null,demandDirect:null}));
 const csv=a.csv(flat,[...extra,...exportsCols]),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('maExport').onclick=()=>{if(!run())return;const rr=[...result.match,...($('maIncludePending').checked?result.pending:[])];if(!rr.length){$('maError').textContent='No hay resultados para exportar.';return}exportRows(rr,'RUSTIK_municipios_candidatos.csv',[['statusText','Estado'],['missingText','Criterios pendientes'],['criteria','Filtros aplicados']])};
$('maCompareExport').onclick=()=>{const rr=getCompare();if(!rr.length){$('maCompareStatus').textContent='Selecciona municipios.';return}exportRows(rr,'RUSTIK_comparativa_municipal.csv')};
$('maFichaExport').onclick=()=>{if(!fichaCode){$('maFichaStatus').textContent='Selecciona un municipio.';return}exportRows([a.withProfile(a.byCode.get(fichaCode),profileIndex)],'RUSTIK_ficha_'+fichaCode+'.csv')};
$('maClose').onclick=()=>{hideSuggestions();modal.close()};
modal.addEventListener('close',hideSuggestions);
$('maTabSearch').onclick=()=>setTab('Search');$('maTabCompare').onclick=()=>setTab('Compare');$('maTabFicha').onclick=()=>setTab('Ficha');
$('openMunicipalAnalysis').onclick=()=>open(activeTab);
// Expose a narrow test surface for deterministic control logic, without private data.
for(const el of [$('demoDetail'),$('map')])el.addEventListener('click',e=>{const b=e.target.closest?.('button[data-ma-ficha]');if(b){e.preventDefault();e.stopPropagation();showFicha(b.dataset.maFicha)}},true);
window.RUSTIK.analysisUI={run,showFicha,getCompare,drawMap,clearMap,syncProfile,getResult:()=>result,getChosen:()=>[...chosen]};
syncCompare();
})();
