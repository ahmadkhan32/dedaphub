import {mountStudentTool} from './student-ui.mjs';
for(const node of document.querySelectorAll('.dh-student-tool')){
  try{mountStudentTool(node.querySelector('.student-tool'),JSON.parse(node.querySelector('script').textContent),node.dataset.kind);}
  catch{node.querySelector('.student-tool').textContent='Please reload or contact a counsellor.';}
}
for(const form of document.querySelectorAll('.dh-native-form')){
  const country=form.querySelector('[name=country_code]'), search=form.querySelector('[data-country-search]'),dial=form.querySelector('span[data-dial]');
  const options=Array.from(country.options).map(o=>o.cloneNode(true));
  const update=()=>{dial.textContent=country.selectedOptions[0]?.dataset.dial||'International phone';};
  country.addEventListener('change',update);
  search.addEventListener('input',()=>{const selected=country.value, q=search.value.toLowerCase();country.replaceChildren(...options.filter(o=>o.textContent.toLowerCase().includes(q)||o.value===selected).map(o=>o.cloneNode(true)));country.value=selected;update();});
  update();
}
