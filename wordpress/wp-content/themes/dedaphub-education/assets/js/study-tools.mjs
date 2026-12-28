// Public catalogue only. Published prices are selected by programme, category and period.
export const levels = {
  foundation: 'Foundation', diploma: 'Diploma', bachelor: "Bachelor’s", masters: "Master’s", phd: 'PhD'
};
export const qualifications = ['Secondary school / Matric / O-Level', 'HSSC / FSc / A-Level', 'Foundation / Diploma', 'Bachelor’s degree', 'Master’s degree', 'Other / unsure'];
export const periods = {per_year:'per year', per_semester:'per semester', total_programme:'whole programme'};
export const money = (n, currency='MYR')=>new Intl.NumberFormat('en-MY',{style:'currency',currency,maximumFractionDigits:2}).format(n);
export function annualRange(f, months) {
  if (!f || f.currency !== 'MYR' || !(f.min>0) || !(f.max>=f.min)) return null;
  if(f.period==='per_year') return [f.min,f.max];
  if(f.period==='total_programme' && months>0) return [f.min*12/months,f.max*12/months];
  return null;
}
export function shortlist(programmes, picks) {
  const budget = Number(picks.budget);
  return programmes.filter(p=>(!picks.level||p.level===picks.level)&&(!picks.course||p.course===picks.course)&&(!picks.type||p.type===picks.type))
    .map(p=>{
      const fees=p.fees.filter(f=>f.category===picks.category);
      // Treat conflicting or multiple academic schedules conservatively. No automatic cheapest-fee choice.
      const priced=fees.length===1?annualRange(fees[0],p.durationMonths):null;
      const budgetStatus= !budget?'not_set': !priced?'unconfirmed':priced[1]<=budget?'within':priced[0]>budget?'above':'review';
      return {...p,fees,priced,budgetStatus};
    }).sort((a,b)=>({within:0,review:1,unconfirmed:2,above:3,not_set:0}[a.budgetStatus]-{within:0,review:1,unconfirmed:2,above:3,not_set:0}[b.budgetStatus]));
}
export function estimateCost({fee,months,monthly,other,manualTuition}) {
  const values=[months,monthly,other];if(values.some(v=>!Number.isFinite(v)||v<0)||months<1||months>120) return null;
  let range=null;
  if(fee && fee.currency==='MYR' && fee.period==='per_year' && fee.min>0 && fee.max>=fee.min) range=[fee.min*months/12,fee.max*months/12];
  else if (manualTuition!==null && Number.isFinite(manualTuition)&&manualTuition>=0)range=[manualTuition,manualTuition];
  // A whole-programme amount cannot be used as a first-year price. Never assume semesters per year.
  if(!range)return null;
  const living=monthly*months, extras=other;
  return {tuition:range,living,extras,total:range.map(n=>n+living+extras)};
}
export function pathwayNote(qualification, level) {
  const suggested=[['foundation','diploma'],['foundation','diploma','bachelor'],['bachelor'],['masters'],['phd'],Object.keys(levels)][Number(qualification)]||[];
  return suggested.includes(level)||!level?'Compare the university’s exact qualification, subject grades and English conditions.':'Your selected study level may require an additional qualification. Ask the university to check your pathway.';
}
