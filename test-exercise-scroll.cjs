const assert=require('node:assert/strict');
const {exerciseScrollDelta}=require('./keyboard');
const rect=(top,bottom)=>({top,bottom});
function scroll(card,actions,field,initial=true){return exerciseScrollDelta({card,actions,field,initial,top:10,bottom:400});}
assert.equal(scroll(rect(110,460),rect(370,440),rect(285,330)),100,'entire card fits and aligns at the top');
assert.equal(scroll(rect(60,600),rect(455,580),rect(370,440)),180,'tall question keeps the field and the action row visible');
assert.equal(scroll(rect(40,710),rect(600,680),rect(220,470)),70,'if field and controls cannot fit together, reveal the input first');
assert.equal(scroll(rect(100,480),rect(405,460),rect(300,365),false),0,'ignore the full card once the user starts interacting');
assert.equal(scroll(rect(-118,530),rect(440,490),rect(-20,200),false),-30,'reveal a different field back above the fold');
console.log('Exercise scroll and short viewport fallback: passed');
