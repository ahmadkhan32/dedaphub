import {levels,qualifications,periods,money,shortlist,estimateCost,pathwayNote} from './study-tools.mjs';

const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=v=>{try{const u=new URL(v,location.origin);return (u.origin===location.origin||u.protocol==='https:')&&!u.username&&!u.password?esc(u.href):'#'}catch{return '#'}};
const anchor=(url,label,cls='')=>'<a class="'+esc(cls)+'" href="'+safe(url)+'">'+esc(label)+'</a>';
const opt=(value,label)=>'<option value="'+esc(value)+'">'+esc(label)+'</option>';
const select=(name,label,options)=>'<label>'+esc(label)+'<select name="'+name+'">'+options.map(([v,l])=>opt(v,l)).join('')+'</select></label>';
const textInput=(name,label,attrs)=>'<label>'+esc(label)+'<input name="'+name+'" '+attrs+'></label>';
const form=(inner,label)=>'<form class="tool-form">'+inner+'<div class="tool-action"><button class="tool-primary" type="submit">'+label+'</button></div></form><div class="tool-results" aria-live="polite"></div>';
const shortDate=f=>esc(f.academicYear)+' · '+esc(f.verifiedAt);
const feeText=f=>money(f.min,f.currency)+(f.min===f.max?'':' – '+money(f.max,f.currency))+' '+periods[f.period];
const feesHtml=fees=>fees.length?fees.map(f=>'<div class="tool-fee"><strong>'+esc(feeText(f))+'</strong><small>'+shortDate(f)+' · '+anchor(f.sourceUrl,'Official source')+'</small></div>').join(''):'<p class="tool-muted">Published fee not verified for this selection. Ask for the university’s schedule.</p>';
const levelOptions=[['','Any study level'],...Object.entries(levels)];
const catOptions=[['international','International student'],['malaysian','Malaysian student']];
const titleProgramme=p=>esc(p.name)+'<small>'+esc(p.universityName)+'</small>';
const call=(data,message)=>anchor(data.whatsapp+'?text='+encodeURIComponent(message),'Discuss with a counsellor','tool-primary');
function details(p){return '<dl class="tool-dl"><dt>Duration</dt><dd>'+esc(p.durationMonths?p.durationMonths+' months':'Confirm duration')+'</dd><dt>Academic entry</dt><dd>'+esc(p.entry||'Confirm qualification and subject requirements with the university.')+'</dd><dt>English</dt><dd>'+esc(p.english||'Check accepted English tests or exemptions.')+'</dd><dt>Intakes</dt><dd>'+esc(p.intakes.join(' · ')||'Confirm availability')+'</dd><dt>Scholarships</dt><dd>'+(p.awards?.length?p.awards.map(a=>a.source?anchor(a.source,a.name):esc(a.name)).join('<br>'):'Check eligibility and opening dates with the university.')+'</dd></dl>';}
function programmeCard(p,data){
  const statuses={within:'Within the tuition budget estimate',review:'Budget may need review',unconfirmed:'Budget cannot be confirmed',above:'Above the tuition budget estimate'};
  return '<article class="tool-result"><h3>'+titleProgramme(p)+'</h3>'+(statuses[p.budgetStatus]?'<span class="tool-tag">'+statuses[p.budgetStatus]+'</span>':'')+feesHtml(p.fees)+ (p.priced?'<small>Annual tuition comparison: '+esc(money(p.priced[0]))+(p.priced[0]===p.priced[1]?'':' – '+esc(money(p.priced[1])))+' (estimate if whole-programme fee).</small>':'')+details(p)+'<div class="tool-links">'+anchor(p.href,'Programme details')+(p.source?anchor(p.source,'Official entry information'):'')+call(data,'Hello Dedap Hub, I would like to check eligibility for '+p.name+' at '+p.universityName+'.')+'</div></article>';
}
const topics = [
  {id:'eligibility',pattern:/eligib|admission|fsc|a.level|marks|qualification|داخل|اہلیت|dakhla|number|degree/i,labels:['Check your eligibility','اپنی اہلیت چیک کریں','Apni eligibility check karein'],answers:['Select your study level and subject to shortlist programmes. The university confirms exact subject grades and English conditions.','اپنی تعلیم اور مضمون منتخب کریں۔ حتمی داخلے کی شرائط یونیورسٹی سے تصدیق کریں۔','Apni qualification aur subject select karein. University se exact marks aur English requirements confirm karein.']},
  {id:'cost',pattern:/cost|fee|budget|expense|kharch|fees|فیس|خرچ/i,labels:['Plan study costs','تعلیمی اخراجات معلوم کریں','Study costs check karein'],answers:['Use the cost planner with published tuition and your own living-cost estimates. Confirm separate charges with the institution.','فیس اور رہائش کے تخمینے سے بجٹ بنائیں۔ اضافی اخراجات کی تصدیق کریں۔','Official fee aur apne living expenses se budget banayein. Extra charges university se confirm karein.']},
  {id:'scholarships',pattern:/scholarship|wazifa|وظیفہ|اسکالر/i,labels:['Find scholarships','اسکالرشپ تلاش کریں','Scholarships dekhein'],answers:['Review award eligibility, coverage, deadlines and official award sources. Availability and selection vary.','اسکالرشپ کی اہلیت، آخری تاریخ اور سرکاری ذرائع دیکھیں۔','Scholarship ki eligibility, coverage aur deadline official source se check karein.']},
  {id:'visa',pattern:/visa|emgs|passport|ویزا/i,labels:['Student visa guidance','طالب علم ویزا رہنمائی','Student visa guide'],answers:['Review the visa guidance and confirm document requirements with EMGS and your institution. Admission and visa approval are separate decisions.','ویزا کے لیے EMGS اور یونیورسٹی سے دستاویزات کی تصدیق کریں۔','Visa documents EMGS aur university se confirm karein. Admission aur visa approval alag decisions hain.']},
  {id:'intakes',pattern:/intake|deadline|semester|kab|تاریخ|کب/i,labels:['Check intake dates','داخلے کی تاریخیں دیکھیں','Intake dates dekhein'],answers:['See published intake guides. Confirm whether your programme has places and check its exact application deadline.','داخلے کی تاریخ اور آخری مہلت یونیورسٹی سے معلوم کریں۔','University se programme ki intake availability aur application deadline confirm karein.']},
  {id:'compare',pattern:/compar|universit|best|compare|یونیورسٹی/i,labels:['Compare programmes','پروگراموں کا موازنہ کریں','Programmes compare karein'],answers:['Choose two or three programmes and compare published fees, study duration and entry requirements side by side.','دو یا تین پروگرام منتخب کرکے فیس اور داخلے کی شرائط کا موازنہ کریں۔','Do ya teen programmes ki fees, duration aur requirements compare karein.']},
];
export function mountStudentTool(root,data,kind){
  if(!root)return ()=>{};
  const links=data.links;
  const picks=data.programmes;
  const options=[['','Choose a programme'],...picks.map(p=>[p.slug,p.universityName+' — '+p.name])];
  const find=slug=>picks.find(p=>p.slug===slug);
  const contents={
    eligibility:()=>form(select('country','Country or territory',data.countries.map(c=>[c.iso,c.name]))+select('qualification','Highest qualification',qualifications.map((l,i)=>[i,l]))+textInput('marks','Marks / CGPA (optional)','maxlength="30" placeholder="e.g. 75% or 3.2/4"')+select('level','Study level',levelOptions)+select('course','Field of study',[['','All fields'],...data.courses.map(c=>[c.slug,c.name])])+select('category','Student category',catOptions)+select('type','University type',[['','All universities'],['public','Public'],['private','Private'],['branch_campus','Branch campus']])+textInput('budget','Annual tuition budget (MYR, optional)','type="number" min="1" max="10000000" step="1" placeholder="e.g. 30000"'),'Find my study options'),
    compare:()=>form(select('first','First programme',options)+select('second','Second programme',options)+select('third','Third programme (optional)',options)+select('category','Student category',catOptions),'Compare programmes'),
    cost:()=>form(select('programme','Programme (optional)',options)+select('category','Student category',catOptions)+textInput('months','Budget period (months)','type="number" required min="1" max="120" value="12"')+textInput('monthly','Your monthly living budget (MYR)','type="number" required min="0" max="100000000" step=".01" placeholder="Rent, food, transport"')+textInput('other','Other costs for this period (MYR)','type="number" required min="0" max="100000000" step=".01" value="0"')+textInput('manual','Your tuition estimate for entire selected period (MYR)','type="number" min="0" max="100000000" step=".01" placeholder="Use if no comparable annual fee"'),'Calculate my budget'),
    guide:()=>form(select('language','Language',[['0','English'],['1','Urdu'],['2','Roman Urdu']])+textInput('question','What would you like to know?','maxlength="250" required placeholder="e.g. Malaysia fees after FSc"'),'Find guidance')
  };
  root.innerHTML=contents[kind]?.()||'';
  const el=root.querySelector('form'),out=root.querySelector('.tool-results');
  if(!el)return ()=>{};
  if(kind==='eligibility'){const country=el.elements.country;if([...country.options].some(o=>o.value==='PK'))country.value='PK';el.elements.level.value='bachelor';el.elements.qualification.value='1';}
  const pre=new URLSearchParams(location.search);
  if(pre.get('programme') && find(pre.get('programme')) && el.elements.programme)el.elements.programme.value=pre.get('programme');
  let lastResults=[],visible=6;
  function renderResults(){out.innerHTML='<h2>'+lastResults.length+' programme options</h2><div class="tool-result-grid">'+lastResults.slice(0,visible).map(p=>programmeCard(p,data)).join('')+'</div>'+(visible<lastResults.length?'<button type="button" class="tool-primary tool-more">Show more programmes</button>':'');}
  const submit=ev=>{
    ev.preventDefault();const v=Object.fromEntries(new FormData(el));out.innerHTML='';
    if(kind==='eligibility'){
      lastResults=shortlist(picks,v);visible=6;
      renderResults();
      const intro=document.createElement('p');intro.className='tool-note';intro.textContent=pathwayNote(v.qualification,v.level)+' These are study options, not confirmed eligibility. Unknown fees are included and labelled. Marks and qualification must be reviewed individually.';out.prepend(intro);
      if(!lastResults.length)out.insertAdjacentHTML('beforeend','<p>No programmes match. Change the filters or '+anchor(links.contact,'request help')+'.</p>');
      out.insertAdjacentHTML('beforeend','<p>'+anchor(links.contact,'Request a personal assessment','tool-primary')+'</p>');
    }else if(kind==='compare'){
      const choices=[...new Set([v.first,v.second,v.third].filter(Boolean))].map(find).filter(Boolean);
      if(choices.length<2){out.textContent='Choose at least two different programmes.';return;}
      out.innerHTML='<h2>Programme comparison</h2><div class="tool-result-grid">'+choices.map(p=>programmeCard({...p,fees:p.fees.filter(f=>f.category===v.category)},data)).join('')+'</div><p class="tool-note">Compare the same currency, academic year and fee period. Confirm extra charges and qualifications directly.</p>';
    }else if(kind==='cost'){
      const p=find(v.programme),fees=p?.fees.filter(f=>f.category===v.category)||[],fee=fees.length===1?fees[0]:null;
      const result=estimateCost({fee,months:Number(v.months),monthly:Number(v.monthly),other:Number(v.other),manualTuition:v.manual===''?null:Number(v.manual)});
      out.innerHTML=feesHtml(fees);
      if(!result){out.insertAdjacentHTML('beforeend','<p class="tool-note">Enter your own tuition estimate for this period. A whole-programme fee or semester fee cannot be treated as an annual fee.</p>');return;}
      const range=a=>esc(money(a[0]))+(a[0]===a[1]?'':' – '+esc(money(a[1])));
      out.insertAdjacentHTML('beforeend','<div class="tool-result"><h3>Estimated budget for '+esc(v.months)+' months</h3><dl class="tool-dl"><dt>Tuition estimate</dt><dd>'+range(result.tuition)+'</dd><dt>Living costs</dt><dd>'+esc(money(result.living))+'</dd><dt>Other costs entered</dt><dd>'+esc(money(result.extras))+'</dd><dt>Estimated total</dt><dd><strong>'+range(result.total)+'</strong></dd></dl><p class="tool-note">Planning only. Annual tuition is prorated at its published rate, with no assumed future fee changes or additional charges. Check the official invoice and visa/accommodation costs.</p>'+call(data,'Hello Dedap Hub, please help me check the study budget for '+(p?.name||'my preferred programme')+'.')+'</div>');
    }else if(kind==='guide'){
      const q=String(v.question),i=Number(v.language)||0;
      const matches=topics.filter(t=>t.pattern.test(q));
      const selected=matches.length?matches:topics.slice(0,2);
      out.innerHTML='<div class="tool-result" '+(i===1?'dir="rtl" lang="ur"':'')+'>'+selected.map(t=>'<h3>'+esc(t.labels[i])+'</h3><p>'+esc(t.answers[i])+'</p>'+anchor(links[t.id],t.labels[i],'tool-primary')).join('')+'<p>'+anchor(links.contact,['Ask a human counsellor','مشیر سے رابطہ کریں','Counsellor se baat karein'][i],'tool-link')+'</p></div>';
    }
  };
  const more=ev=>{if(ev.target.closest('.tool-more')){visible+=6;const old=out.querySelector('.tool-note');renderResults();if(old)out.prepend(old);}};
  el.addEventListener('submit',submit);
  out.addEventListener('click',more);
  return ()=>{el.removeEventListener('submit',submit);out.removeEventListener('click',more);};
}
