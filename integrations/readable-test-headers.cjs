// Test-only adapter: model real Sheet header text without changing fixture data/keys.
const fs = require('node:fs');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(__dirname+'/column-name-map.gs','utf8'),context);
module.exports = function nativeHeaders(table, headers) {
  const mode = process.env.TIC_TEST_READABLE_HEADERS;
  return headers.map((header,index)=>mode==='1' || (mode==='mixed' && index%2===0)
    ? context.TICColumnNames.preferred(table,header) : header);
};
