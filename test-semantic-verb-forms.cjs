const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=fs.readFileSync(__dirname+'/app.js','utf8');
function source(name){const s=app.indexOf('function '+name+'('),e=app.indexOf('\nfunction ',s+1);assert.ok(s>=0&&e>s);return app.slice(s,e)}
const ctx={semanticGroup:id=>id==='meaning-motion'?{id}:null};vm.createContext(ctx);vm.runInContext(source('folderModes'),ctx);
assert.ok(Array.from(ctx.folderModes('meaning-motion')).includes('verbForms'),'semantic training must practise V2 and V3');
assert.ok(!Array.from(ctx.folderModes('ordinary')).includes('verbForms'),'ordinary dictionary stays unchanged');
const semantic=app.slice(app.indexOf('function renderQFolder('),app.indexOf('\nfunction checkFolderCurrent('));
assert.match(semantic,/q\.mode==='verbForms'/);assert.match(semantic,/writeTask\(/);
assert.match(source('checkFolderCurrent'),/accepted\(a\.v2,\s*[^)]*\.past\).*accepted\(a\.v3,\s*[^)]*\.part\)/);
assert.match(source('decodeStudySession'),/'verbForms'/);
const v={id:'verb_vocabulary_7',verbNumber:7,word:'begin'},saved={folderId:'meaning-motion',wordStudy:true,index:0,items:[{v:{id:v.id},custom:true,mode:'customListen'}]};
const old={state:{customFolders:{f:{}}},visibleFolderWords:()=>[v],verbs:[]};vm.createContext(old);vm.runInContext(source('decodeStudySession'),old);
const restored=old.decodeStudySession(saved);assert.equal(restored.items.length,2);assert.equal(restored.items[1].mode,'verbForms');assert.equal(saved.items.length,1,'old saved session is not mutated');
const again=old.decodeStudySession({...saved,semanticFormsV1:true});assert.equal(again.items.length,1,'upgraded sessions are not expanded repeatedly');
console.log('Semantic word study includes both irregular forms.');
