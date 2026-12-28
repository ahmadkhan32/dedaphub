import test from 'node:test';
import assert from 'node:assert/strict';
import {annualRange,shortlist,estimateCost,pathwayNote} from '../src/lib/study-tools.mjs';
const fee={currency:'MYR',category:'international',min:30000,max:36000,period:'per_year'};
test('budget uses category, period and explicit uncertainty',()=>{
  const p={slug:'one',level:'bachelor',course:'it',fees:[fee],durationMonths:36};
  const options={level:'bachelor',course:'it',category:'international',budget:32000};
  assert.equal(shortlist([p],options)[0].budgetStatus,'review');
  assert.equal(shortlist([{...p,fees:[]}],options)[0].budgetStatus,'unconfirmed');
  assert.equal(shortlist([p],{...options,category:'malaysian'})[0].budgetStatus,'unconfirmed');
  assert.equal(shortlist([{...p,fees:[fee,fee]}],options)[0].budgetStatus,'unconfirmed');
  assert.equal(annualRange({...fee,period:'per_semester'},36),null);
  assert.deepEqual(annualRange({...fee,period:'total_programme'},36),[10000,12000]);
  assert.match(pathwayNote('0','phd'),/additional/);
});
test('study budget totals exclude inferred semester and programme prices',()=>{
  const input={fee,months:12,monthly:1000,other:2000,manualTuition:null};
  assert.deepEqual(estimateCost(input).total,[44000,50000]);
  assert.equal(estimateCost({...input,fee:{...fee,period:'total_programme'}}),null);
  assert.deepEqual(estimateCost({...input,fee:null,manualTuition:40000}).total,[54000,54000]);
  assert.equal(estimateCost({...input,monthly:-1}),null);
});
