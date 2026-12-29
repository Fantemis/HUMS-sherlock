import test from 'node:test';
import assert from 'node:assert/strict';
import {observations,examples,listFor,summary} from './data.js';
test('all sample ids are unique',()=>assert.equal(new Set([...observations,...examples].map(x=>x.id)).size,9));
test('tab lists are distinct',()=>{assert.equal(listFor('detection').length,6);assert.equal(listFor('prediction').length,3);});
test('mission and health counts reflect fixture',()=>{assert.equal(summary(observations,'Mission').total,3);assert.equal(summary(examples,'Health').total,2)});
test('breakdown counts add to total for every tab and group',()=>{for(const data of [observations,examples])for(const group of ['Health','Mission']){const s=summary(data,group);assert.equal(s.total,s.breakdown.reduce((n,b)=>n+b.high+b.medium,0))}});
test('fixtures contain no coordinates',()=>{for(const r of [...observations,...examples])assert.deepEqual(Object.keys(r).sort(),['category','date','group','id','kind','label','severity'])});
