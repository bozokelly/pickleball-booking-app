import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {checkAccess,collect,snapshot,prepareGrid} from './sync.mjs';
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
  const safe=[{type:'user',role:'owner',emailAddress:'owner@example.invalid'},{type:'user',role:'writer',emailAddress:'worker@example.invalid'}];
  const expected = createHash('sha256').update('owner@example.invalid').digest('hex');
  checkAccess(safe,'worker@example.invalid',expected);
  assert.throws(()=>checkAccess(safe,'worker@example.invalid'));
  assert.throws(()=>checkAccess([{...safe[0],emailAddress:'other@example.invalid'},safe[1]],'worker@example.invalid',expected));
  assert.throws(()=>checkAccess([...safe,{type:'anyone'}],'worker@example.invalid',expected));
});

test('personal dashboard tabs and bounded expansion before the first snapshot',()=>{
  const tab=(sheetId,title,rowCount)=>({properties:{sheetId,title,gridProperties:{rowCount,columnCount:26}}});
  const summary=tab(0,'Summary',1000);
  const grid=n=>tab(2125924750,'Registrations',n);
  assert.deepEqual(prepareGrid([summary,grid(1000)]),[
    {appendDimension:{sheetId:2125924750,dimension:'ROWS',length:9005}}
  ]);
  assert.deepEqual(prepareGrid([grid(10005),summary]),[]);
  assert.throws(()=>prepareGrid([summary,tab(1,'Registrations',1000)]));
  assert.throws(()=>prepareGrid([summary,tab(2125924750,'Other',1000)]));
  const batch=snapshot([],'now');
  assert.equal(batch.requests[0].updateCells.range.sheetId,2125924750);
  assert.equal(batch.requests.at(-1).updateCells.start.sheetId,0);
});

import {checkDashboard,reportMode} from './sync.mjs';
test('the read-only check is explicit and unknown switches never publish',()=>{
  assert.equal(reportMode([]),'sync');
  assert.equal(reportMode(['--check']),'check');
  assert.throws(()=>reportMode(['--dry-run']));
  assert.throws(()=>reportMode(['--check','--write']));
});
test('reject editor resharing, missing metadata, trashed sheets and human writers',()=>{
  const service='reporter@fixture.iam.gserviceaccount.com';
  const owner='owner@example.invalid';
  const expected=createHash('sha256').update(owner).digest('hex');
  const file={trashed:false,writersCanShare:false,mimeType:'application/vnd.google-apps.spreadsheet',
    permissions:[{type:'user',role:'owner',emailAddress:owner},{type:'user',role:'writer',emailAddress:service}]};
  checkDashboard(file,service,expected);
  for(const change of [{trashed:true},{writersCanShare:true},{writersCanShare:undefined},{mimeType:'text/plain'}])
    assert.throws(()=>checkDashboard({...file,...change},service,expected));
  const user='human@example.invalid';
  assert.throws(()=>checkDashboard({...file,permissions:[file.permissions[0],{...file.permissions[1],emailAddress:user}]},user,expected));
});

import {validateWorker} from './sync.mjs';
test('the worker must be the proposed dedicated project identity, never a human or another project',()=>{
  const key={type:'service_account',project_id:'bookadink-reporting',client_email:'waitlist-sync@bookadink-reporting.iam.gserviceaccount.com'};
  validateWorker(key);
  for (const wrong of [{project_id:'other'},{type:'authorized_user'},{client_email:'other@bookadink-reporting.iam.gserviceaccount.com'}])
    assert.throws(()=>validateWorker({...key,...wrong}));
});
