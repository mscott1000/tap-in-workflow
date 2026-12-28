const nativeHeaders = require('./readable-test-headers.cjs');
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = fs.readFileSync(__dirname + '/gmail-phase-two-importer.gs', 'utf8');
const clientHeaders = JSON.parse(fs.readFileSync(__dirname + '/../config/live-schema.snapshot.json')).tables.Clients.headers;
const ledgerHeaders = ['ClientRowID','SourceMessageID','State','RecordedAt'];
const requiredIdentityHeaders = ['ClientID','CurrentClientRowID','FirstName','LastName','ClientStatus'];
function fixture() {
  const clients = [[...clientHeaders]];
  const identities = [[...requiredIdentityHeaders]];
  const ledger = [[...ledgerHeaders]];
  let scans = 0, held = false, calls = 0;
  let fault = null, messages = ['first'];
  const sheet = (rows, name) => ({
    getLastColumn:()=>rows[0].length, getLastRow:()=>rows.length,
    getRange:(r,c,h,w)=>({
      getValues:()=>rows.slice(r-1,r-1+h).map((row,i)=>r+i===1 && c===1 ? nativeHeaders(name,row.slice(c-1,c-1+w)) : row.slice(c-1,c-1+w)),
      setValue:value=>{assert(held);if(fault)fault('set:'+name,{rows,r,c,value});rows[r-1][c-1]=value;}
    }),
    appendRow:row=>{assert(held);if(fault)fault('before:'+name);rows.push([...row]);if(fault)fault('after:'+name);}
  });
  let missingLedger = false;
  const sheets = {Clients:sheet(clients,'Clients'),ClientIdentities:sheet(identities,'ClientIdentities'),IntakeImportLedger:sheet(ledger,'Ledger')};
  const message = id=>({
    getId:()=>id,getSubject:()=> 'Intake Form - Fictional Example',getDate:()=>new Date('2026-10-24T19:00:00Z'),
    getBody:()=>'',getPlainBody:()=> 'Your Name: Fictional Example\nPhone Number: 3145550100\nDate of Birth: 07/17/1996',
    isUnread:()=>{throw Error('No read-state dependency');},markRead:()=>{throw Error('No Gmail writes');}
  });
  // Each execution gets a fresh VM; only mocked Sheet state persists.
  function run() {
    const ctx=vm.createContext({console,Date,Set,Map,Object,
      Utilities:{formatDate:(date,tz)=>new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(date)},
      LockService:{getScriptLock:()=>({tryLock:()=>{assert(!held);held=true;return true;},releaseLock:()=>{held=false;}})},
      SpreadsheetApp:{openById:()=>({getSheetByName:name=>missingLedger&&name==='IntakeImportLedger'?null:sheets[name]}),flush:()=>{if(fault)fault('flush');}},
      GmailApp:{search:(query,start,max)=>{scans++;assert.equal(query,'subject:"Intake Form -" newer_than:3d');return messages.slice(start,start+max).map(id=>({getMessages:()=>[message(id)]}));}},
      runTICIntakeChecks:()=>{assert(!held);calls++;}
    });
    vm.runInContext(fs.readFileSync(__dirname+'/column-name-map.gs','utf8'),ctx);
    vm.runInContext(source,ctx);
    try { ctx.runIngest(); } finally { assert(!held,'Every path releases the script lock'); }
  }
  function oldClient(id) {
    const row=clientHeaders.map(h=>({ClientRowID:'gmail_'+id,ClientID:'intake_gmail_'+id,FirstName:'Fictional',LastName:'Example',DOB:'7-17-1996',PriorTICClient:'Pending'})[h]||'');
    clients.push(row);
  }
  return {clients,identities,ledger,run,oldClient,get scans(){return scans;},get calls(){return calls;},set fault(f){fault=f;},set messages(v){messages=v;},set missingLedger(v){missingLedger=v;}};
}
let f=fixture();f.run();
assert.equal(f.clients.length,2);assert.equal(f.identities.length,2);assert.equal(f.ledger[1][2],'Imported');
f.clients.splice(1,1);f.run();
assert.equal(f.clients.length,1,'A deleted completed Client must stay deleted');
assert.equal(f.identities.length,2,'Deleting a Client must not recreate or erase its identity');
assert.equal(f.ledger.length,2,'A completed message has one durable ledger record');
f.messages=['first','second'];f.run();assert.equal(f.clients.length,2,'A fresh intake still imports');assert.equal(f.ledger.length,3);

f=fixture();f.oldClient('legacy');f.messages=[];f.run();
assert.equal(f.scans,1);assert.equal(f.ledger[1][0],'gmail_legacy');assert.equal(f.ledger[1][2],'Imported');
f.clients.splice(1,1);f.messages=['legacy'];f.run();assert.equal(f.clients.length,1,'Legacy baselined imports stay deleted');

f=fixture();let once=true;
f.fault=step=>{if(once&&step==='before:ClientIdentities'){once=false;throw Error('identity unavailable');}};
assert.throws(()=>f.run(),/identity unavailable/);assert.equal(f.ledger[1][2],'Pending');assert.equal(f.clients.length,1);
f.fault=null;f.run();assert.equal(f.clients.length,2);assert.equal(f.identities.length,2);assert.equal(f.ledger[1][2],'Imported');

f=fixture();once=true;
f.fault=step=>{if(once&&step==='after:Clients'){once=false;throw Error('interrupted after append');}};
assert.throws(()=>f.run(),/interrupted after append/);assert.equal(f.ledger[1][2],'WritingClient');assert.equal(f.clients.length,2);
f.fault=null;f.run();assert.equal(f.clients.length,2,'A persisted interrupted append is repaired without duplication');assert.equal(f.ledger[1][2],'Imported');
f.clients.splice(1,1);f.run();assert.equal(f.clients.length,1);

f=fixture();once=true;
f.fault=step=>{if(once&&step==='after:Clients'){once=false;throw Error('interrupted after append');}};
assert.throws(()=>f.run(),/interrupted after append/);f.clients.splice(1,1);f.fault=null;f.run();
assert.equal(f.clients.length,1,'Deletion before checkpoint recovery must not resurrect the Client');assert.equal(f.ledger[1][2],'ReviewRequired');
f.messages=['first','fresh'];f.run();assert.equal(f.clients.length,2,'Review-held messages do not block fresh mail');assert.equal(f.ledger[1][2],'ReviewRequired');

f=fixture();f.fault=step=>{if(step==='before:Clients')throw Error('append refused');};
assert.throws(()=>f.run(),/append refused/);assert.equal(f.identities.length,2);f.fault=null;f.run();
assert.equal(f.clients.length,1);assert.equal(f.ledger[1][2],'ReviewRequired');
// Explicit recovery of one reviewed synthetic message; identity-first writes remain reusable.
f.ledger[1][2]='Pending';f.run();assert.equal(f.clients.length,2);assert.equal(f.identities.length,2);assert.equal(f.ledger[1][2],'Imported');

f=fixture();f.missingLedger=true;assert.throws(()=>f.run(),/IntakeImportLedger tab missing/);assert.equal(f.scans,0);assert.equal(f.clients.length,1);
f=fixture();f.ledger[0].splice(2,1);assert.throws(()=>f.run(),/Missing IntakeImportLedger column: State/);assert.equal(f.scans,0);
f=fixture();f.ledger.push(['gmail_duplicate','duplicate','Imported','timestamp'],['gmail_duplicate','duplicate','Imported','timestamp']);
assert.throws(()=>f.run(),/Duplicate IntakeImportLedger key/);assert.equal(f.scans,0);
f=fixture();f.ledger.push(['gmail_mismatch','other-message','Imported','timestamp']);assert.throws(()=>f.run(),/Invalid IntakeImportLedger entry/);assert.equal(f.scans,0);
f=fixture();f.ledger.push(['gmail_unknown','unknown','Unexpected','timestamp']);assert.throws(()=>f.run(),/Invalid IntakeImportLedger entry/);assert.equal(f.scans,0);
// A failed write-ahead marker must prevent any Client append.
f=fixture();f.fault=(step,data)=>{if(step==='set:Ledger'&&data.value==='WritingClient')throw Error('ledger unavailable');};
assert.throws(()=>f.run(),/ledger unavailable/);assert.equal(f.clients.length,1);assert.equal(f.ledger[1][2],'Pending');
f.fault=null;f.run();assert.equal(f.clients.length,2);
console.log('PASS: durable deletion suppression, legacy registration, fresh-message import, pending retry, interrupted append recovery, ambiguous deletion holds, explicit retry, and fail-closed ledger validation.');
