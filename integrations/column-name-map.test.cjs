const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const assert = require('node:assert/strict');
const metadata = JSON.parse(fs.readFileSync(__dirname+'/../config/column-renames.json','utf8'));
const source = fs.readFileSync(__dirname+'/column-name-map.gs','utf8');
const context = vm.createContext({});
vm.runInContext(source,context);
const names = context.TICColumnNames;
for(const [table,map] of Object.entries(metadata.physicalNames)) {
  const old = Object.keys(map), readable = Object.values(map);
  assert.equal(new Set(readable).size,readable.length,'Readable physical names must be unique');
  for(const headers of [old,readable,old.map((h,i)=>i%2?readable[i]:h)]) {
    const original=[...headers];
    assert.deepEqual(Array.from(names.headers(table,headers)),old);
    assert.deepEqual(headers,original,'Binding must not mutate supplied native headers');
  }
  for(const [canonical,readableName] of Object.entries(map)) {
    assert.equal(names.preferred(table,canonical),readableName);
    if(canonical!==readableName)
      assert.throws(()=>names.headers(table,[canonical,readableName]),/Duplicate or ambiguous/);
  }
}
assert.deepEqual(Array.from(names.headers('UnconfiguredTable',['FirstName','Notes'])),['FirstName','Notes']);
assert.deepEqual(Array.from(names.headers('Clients',['future-field','',''])),['future-field','','']);
assert.throws(()=>names.headers('Clients',['__proto__','__proto__']),/Duplicate or ambiguous/);
assert.equal(names.preferred('Communications','VoicemailTranscript'),'Voicemail Text');
const summary=metadata.appFields.find(f=>f.table==='Clients'&&f.oldName==='CaseNumbersDisplay');
const related=metadata.appFields.find(f=>f.table==='Clients'&&f.oldName==='Related Cases');
assert.equal(summary.columnName,'Summary of Cases for this TIC Week');
assert.equal(summary.displayName,'Cases for this TIC Week');
assert.equal(related.columnName,'Cases for this TIC Week');
assert.equal(related.displayName,'Cases for this TIC Week');
for(const table of new Set(metadata.appFields.map(f=>f.table))) {
  const planned=metadata.appFields.filter(f=>f.table===table&&f.state!=='retire-app-definition').map(f=>f.columnName.toLowerCase());
  assert.equal(new Set(planned).size,planned.length,'Owning-table app column names must remain unique');
}
for(const name of ['ResearchStatus','ResearchNotes'])
  assert.equal(metadata.appFields.find(f=>f.table==='Cases'&&f.oldName===name).state,'retire-app-definition');
assert.doesNotMatch(source,/SpreadsheetApp|Gmail|PropertiesService|ScriptApp|console\./,'The binder must be pure');

// Exercise the actual ingestion, ledger, history and generation pipelines against
// readable and mixed native headers, including existing retry/deletion tests.
for(const mode of ['1','mixed']) {
  for(const file of ['gmail-phase-two-importer.test.cjs','intake-import-ledger.test.cjs',
                     'identity-review-core.test.js','eligible-cases-adapter.test.cjs','voice-communications.test.cjs']) {
    const result=spawnSync(process.execPath,[path.join(__dirname,file)],{
      env:{...process.env,TIC_TEST_READABLE_HEADERS:mode,TZ:'America/Chicago'},encoding:'utf8'
    });
    assert.equal(result.status,0,file+' ['+mode+']\n'+result.stdout+'\n'+result.stderr);
  }
}
console.log('PASS: approved readable/legacy/mixed headers, ambiguous-column rejection, stable row IDs, actual pipeline retries and deletion suppression, explicit display exception, and retired Case notes/status fields.');
