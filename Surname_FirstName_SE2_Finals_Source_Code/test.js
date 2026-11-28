const Lab=require('./model');const assert=require('node:assert/strict');const s=Lab.initial();let tx;let failures=0;function test(id,fn){try{console.log(id+' PASS | '+fn());}catch(e){failures++;console.log(id+' FAIL | '+e.message);}} // log only after fn completes
 test('TC-01',()=>{tx=Lab.borrow(s,'Sample Student','2026-001','EQ001',2);assert.equal(s.equipment[0].available,8);return 'Keyboard stock: 10 to 8';});
 test('TC-02',()=>{assert.throws(()=>Lab.borrow(s,'Sample Student','2026-001','EQ002',20),/Insufficient stock/);assert.equal(s.equipment[1].available,15);return 'Insufficient stock; mice remain 15';});
 test('TC-03',()=>{Lab.returnItem(s,tx.id);assert.equal(s.equipment[0].available,10);assert.equal(tx.status,'Returned');return 'Keyboard stock: 8 to 10; Returned';});
 test('TC-04',()=>{assert.throws(()=>Lab.borrow(s,'','2026-001','EQ001',1),/Student name is required/);return 'Student name is required.';});
 test('TC-05',()=>{assert.throws(()=>Lab.returnItem(s,tx.id),/already returned/);assert.equal(s.equipment[0].available,10);return 'Item already returned; stock remains 10';});
 test('Extra',()=>{for(const q of [0,-1,1.5,NaN])assert.throws(()=>Lab.borrow(s,'Sample','01','EQ001',q),/positive whole/);return 'Invalid quantities rejected';});process.exitCode=failures?1:0;
