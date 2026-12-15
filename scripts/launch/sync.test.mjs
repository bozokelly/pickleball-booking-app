import test from 'node:test';
import assert from 'node:assert/strict';
import {checkAccess,collect,snapshot} from './sync.mjs';
const row={name:'=1+2',email:'test@example.invalid',source:'website',device_preference:'both',created_at:'2026-12-15T00:00:00Z',launch_consent_at:'2026-12-15T00:00:00Z',consent_version:'launch-v1',status:'pending'};
test('deduplicated deterministic replacement, formula safety and stale row clearing',async()=>{
  const rows=await collect(async offset=>({count:2,data:[{...row,email:offset+'@example.invalid'}]}));
  const first=snapshot(rows,'now');
  assert.deepEqual(snapshot(rows,'now'),first);
  assert.deepEqual(first.requests[0].updateCells.rows[0].values[0].userEnteredValue,{stringValue:'=1+2'});
  assert.deepEqual(snapshot([],'later').requests[0].updateCells.range,first.requests[0].updateCells.range);
});
test('withdrawn and legacy records never expose contact details or count as pending',()=>{
  for(const change of [{status:'unsubscribed'},{launch_consent_at:null},{consent_version:null}]){
    const payload=JSON.stringify(snapshot([{...row,...change}],'now'));
    assert.doesNotMatch(payload,/test@example|Pending|=1\+2/);
  }
});
test('fail closed on mixed environments, partial pages, duplicate addresses and public sharing',async()=>{
  for (const data of [[{...row,source:'staging_website'}],[],[row,row]]) {
    await assert.rejects(collect(async()=>({count:2,data})));
  }
  const safe=[{type:'user',role:'owner'},{type:'user',role:'writer',emailAddress:'worker@example.invalid'}];
  checkAccess(safe,'worker@example.invalid');
  assert.throws(()=>checkAccess([...safe,{type:'anyone'}],'worker@example.invalid'));
});
