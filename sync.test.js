const test=require('node:test'),assert=require('node:assert');
const{mergeList}=require('./sync.js');
const t=(id,x)=>({id,x});
test('keeps additions from both devices',()=>{
 assert.deepEqual(mergeList([],[t(1,'a')],[t(2,'b')],true).map(i=>i.id),[1,2])});
test('a deletion is not undone',()=>{
 assert.deepEqual(mergeList([t(1,'a')],[],[t(1,'a')],false),[])});
test('a one-sided edit wins over an older copy',()=>{
 assert.equal(mergeList([t(1,'a')],[t(1,'a')],[t(1,'b')],true)[0].x,'b')});