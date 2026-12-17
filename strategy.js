/* RUSTIK 0.9.2 — municipal, reproducible exploratory model.
   Public release: no transcripts, names of interviewees or private contact data. */
(function(){
 'use strict';
 const d=window.RUSTIK, finite=Number.isFinite, clamp=x=>Math.max(0,Math.min(100,x));
 const profileNames=['Familia','Teletrabajador','Senior','Trabajador/empresa'];
 // Relative weights are taken from the original profile prescriptions; only the
 // five observed functional dimensions are used, without demography (demand proxy).
 const indicators=['Empleo (mínimo municipal)','Educación (distancia)','Sanidad y farmacia (distancia)','Servicios municipales','Conectividad digital'];
 const profileWeights=[[20,20,5,10,5],[10,0,5,10,25],[5,0,25,20,0],[30,0,5,5,0]];
 const proxyWeights=[35,35,20]; // total 90; remaining institutional weight (10) not evaluated
 const round=x=>finite(x)?Math.round(x*100)/100:null;
 const byMunicipality=new Map();
 for(const f of d.demography.entities.features){
  const p=f.properties;
  if(!finite(p.pop2025)||p.pop2025<=0)continue;
  if(!byMunicipality.has(p.municipality))byMunicipality.set(p.municipality,[]);
  byMunicipality.get(p.municipality).push(p);
 }
 const dist=x=>finite(x)&&x>=0?clamp(100*(1-x/10)):null;
 function functionalSignals(p){
  const e=d.economy[p.municipality]||{},c=d.connectivity[p.municipality]||{},m=d.mobility[String(p.code)]||{};
  return [
   finite(e.employeesMin)&&e.employeesMin>=0?clamp(e.employeesMin/10):null,
   dist(m.education),
   finite(dist(m.primary))&&finite(dist(m.pharmacy))?.7*dist(m.primary)+.3*dist(m.pharmacy):null,
   [c.food,c.bank,c.post].every(x=>finite(x)&&x>=0)?100*[c.food,c.bank,c.post].filter(x=>x>0).length/3:null,
   [c.fiber,c.speed100].every(x=>finite(x)&&x>=0&&x<=100)?(c.fiber+c.speed100)/2:null
  ];
 }
 // 272 municipal totals have been crosschecked against inhabited-entity totals.
 // Individual municipality score requires coverage of all positive-weight signals
 // for all residents, preventing comparisons with differently weighted components.
 function functionalAggregate(entities,municipalPopulation,weights){
  const total=weights.reduce((a,b)=>a+b,0), sums=Array(weights.length).fill(0),known=Array(weights.length).fill(0);
  for(const p of entities){
   const sig=functionalSignals(p);
   sig.forEach((v,i)=>{if(finite(v)){known[i]+=p.pop2025;sums[i]+=v*p.pop2025}});
  }
  if(!(municipalPopulation>0)||!total)return {score:null,coverage:0,signals:[],populationCoverage:[]};
  const coverage=100*known.reduce((a,n,i)=>a+Math.min(n,municipalPopulation)*weights[i],0)/(municipalPopulation*total);
  const signals=known.map((n,i)=>n===municipalPopulation?sums[i]/n:null);
  const populationCoverage=known.map(n=>round(100*Math.min(n,municipalPopulation)/municipalPopulation));
  const complete=weights.every((w,i)=>w===0||finite(signals[i]));
  const score=complete?signals.reduce((a,v,i)=>a+(weights[i]?v*weights[i]:0),0)/total:null;
  return {score:round(score),coverage:round(coverage),signals:signals.map(round),populationCoverage};
 }
 // Private interview transcripts were not published; only their territorial
 // research scope is recorded. No finding is interpreted as institutional support.
 const institutionalScope={
  'Juslapeña / Txulapain':{kind:1,label:'Referencia de campo de ámbito local'},
  'Oláibar':{kind:2,label:'Referencia de campo en un núcleo del municipio (Olave / Olabe)'},
  'Arakil':{kind:3,label:'Municipio mencionado en un estudio piloto de vivienda'},
  'Urdiain':{kind:3,label:'Municipio mencionado en un estudio piloto de vivienda'},
  'Irurtzun':{kind:3,label:'Municipio mencionado en un estudio piloto de vivienda'}
 };
 const result={};
 for(const f of d.demography.municipalities.features){
  const p=f.properties,h=d.territorial.housing[p.name]||{},t=d.territorial.municipalities[p.name]||{};
  // Stabilize small denominators using 100 reference inhabitants; fixed
  // provisional thresholds, not a demand forecast or observed migration.
  const rate=finite(p.pop2015)&&p.pop2015>0&&finite(p.pop2025)?100*(p.pop2025-p.pop2015)/(p.pop2015+100):null;
  const demand=finite(rate)?round(clamp(50+2.5*rate)):null;
  const housing=finite(h.potentialScore)?h.potentialScore:null;
  const scope=institutionalScope[p.name]||null;
  const ps=profileWeights.map(weights=>{
   const functional=functionalAggregate(byMunicipality.get(p.name)||[],p.pop2025,weights);
   const v=[functional.score,housing,demand];
   const available=v.map(finite),total=proxyWeights.reduce((a,b)=>a+b,0);
   const observed=proxyWeights.reduce((a,w,i)=>a+(available[i]?w:0),0);
   const known=proxyWeights.reduce((a,w,i)=>a+(available[i]?v[i]*w:0),0);
   return {
    functional, score:available.every(Boolean)?round(known/total):null,
    proxyCoverage:round(100*observed/total), components:available.filter(Boolean).length,
    proxyLow:round(known/total),proxyHigh:round((known+100*(total-observed))/total)
   };
  });
  result[p.name]={
   demandSignal:demand, demandAdjustedGrowth:round(rate), demandDirect:null,
   institutionalEvidence:scope?scope.kind:null, institutionalScope:scope?.label??null,
   institutionalCommitment:null, institutionalPlan:t.planPresent??null,
   profiles:ps
  };
 }
 d.strategy={profileNames,indicators,profileWeights,proxyWeights,municipalities:result};
})();
