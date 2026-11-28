const $=id=>document.getElementById(id);
let state=JSON.parse(localStorage.getItem('lab-equipment-v1')||'null')||Lab.initial();
const save=()=>localStorage.setItem('lab-equipment-v1',JSON.stringify(state));
function cell(row,value){const td=row.insertCell();td.textContent=value;return td;}
function render(){const total=state.equipment.reduce((s,e)=>s+e.total,0),available=state.equipment.reduce((s,e)=>s+e.available,0);$('stats').replaceChildren();for(const [label,num] of [['Total equipment',total],['Available',available],['Borrowed',total-available]]){const div=document.createElement('div'),strong=document.createElement('strong');div.textContent=label;strong.textContent=num;div.append(strong);$('stats').append(div);}
 $('inventory').replaceChildren();$('equipment').replaceChildren();for(const e of state.equipment){const row=$('inventory').insertRow();[e.id,e.name,e.total,e.available,e.total-e.available].forEach(v=>cell(row,v));const option=new Option(`${e.name} (${e.available} available)`,e.id);$('equipment').add(option);}
 $('transactions').replaceChildren();if(!state.transactions.length){const td=cell($('transactions').insertRow(),'No transactions recorded.');td.colSpan=7;}
 for(const t of [...state.transactions].reverse()){const row=$('transactions').insertRow();const item=state.equipment.find(e=>e.id===t.equipmentId);[String(t.id).padStart(3,'0'),t.name,t.studentId,item.name,t.quantity].forEach(v=>cell(row,v));cell(row,t.status).className=t.status==='Returned'?'status returned':'status';const action=cell(row,'');const b=document.createElement('button');b.textContent=t.status==='Returned'?'Returned':'Return item';b.disabled=t.status==='Returned';b.onclick=()=>{try{Lab.returnItem(state,t.id);save();render();message('Equipment returned successfully.');}catch(e){message(e.message);}};action.append(b);}}
function message(text){$('message').textContent=text;}
function page(id){for(const s of document.querySelectorAll('main section'))s.hidden=s.id!==id;for(const b of document.querySelectorAll('nav button'))b.classList.toggle('active',b.dataset.page===id);message('');}
for(const b of document.querySelectorAll('nav button'))b.onclick=()=>page(b.dataset.page);
$('loan').onsubmit=e=>{e.preventDefault();try{Lab.borrow(state,$('student').value,$('sid').value,$('equipment').value,Number($('quantity').value));save();e.target.reset();render();page('records');message('Borrowing transaction recorded.');}catch(e){message(e.message);}};
render();page('dashboard');
