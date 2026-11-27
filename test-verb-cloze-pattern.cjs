const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/app.js','utf8');const a=source.indexOf('function clozePattern('),b=source.indexOf('\nfunction ',a+1);
const ctx={shuffle:a=>a};vm.createContext(ctx);vm.runInContext(source.slice(a,b),ctx);
for(const [inf,target,expected] of [['wring','wrung','wr_ng'],['sing','sang','s_ng'],['keep','kept','ke__'],['go','went','w___']])assert.equal(ctx.clozePattern(target,inf),expected,`${inf} → ${target}`);
assert.equal(ctx.clozePattern('put','put')[0],'p','the first letter stays visible when there is no changed part');
console.log('Cloze prompts prioritise changed letters and keep initial letters visible.');
