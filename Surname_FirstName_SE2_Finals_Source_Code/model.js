const Lab = (() => {
 function initial(){return {equipment:[['EQ001','Keyboard',10],['EQ002','Mouse',15],['EQ003','HDMI Cable',5],['EQ004','Projector',3],['EQ005','Headset',8]].map(([id,name,total])=>({id,name,total,available:total})),transactions:[]};}
 function borrow(state,name,studentId,equipmentId,quantity){
  name=name.trim(); studentId=studentId.trim();
  if(!name) throw Error('Student name is required.');
  if(!studentId) throw Error('Student ID is required.');
  if(!Number.isSafeInteger(quantity)||quantity<1) throw Error('Enter a positive whole quantity.');
  const item=state.equipment.find(e=>e.id===equipmentId);
  if(!item) throw Error('Select valid equipment.');
  if(quantity>item.available) throw Error('Insufficient stock.');
  const tx={id:state.transactions.length+1,name,studentId,equipmentId,quantity,status:'Borrowed'};
  item.available-=quantity;state.transactions.push(tx);return tx;
 }
 function returnItem(state,id){const tx=state.transactions.find(t=>t.id===id);if(!tx)throw Error('Transaction not found.');if(tx.status==='Returned')throw Error('Item already returned.');const item=state.equipment.find(e=>e.id===tx.equipmentId);item.available+=tx.quantity;tx.status='Returned';return tx;}
 return {initial,borrow,returnItem};
})();
if(typeof module!=='undefined')module.exports=Lab;
