const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const scripts=[...html.matchAll(/<script(?:[^>]*?)>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
for(const s of scripts)new vm.Script(s);
vm.runInContext(scripts[0]+`
let seed=347319;
const rng=()=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
assert.equal(H,26); assert.equal(W,10);
for(let i=0;i<10000;i++){
 const p=randomPiece(rng),d=dimensions(p),b=empty(),q={x:3,y:4,cells:p};
 assert(connected(p));assert(d.w<=4&&d.h<=4);
 for(let j=0;j<d.h;j++)for(const sign of [-1,1]){
  const r=shiftRow(b,q,j,sign);
  if(r){assert(connected(r.cells));assert(dimensions(r.cells).w<=4);assert(valid(b,r));assert.equal(r.cells.length,p.length);}
 }
 let r=q;for(let j=0;j<4;j++){r=rotate(b,r);assert(r);assert(connected(r.cells));assert(valid(b,r));}
 assert.equal(JSON.stringify(r.cells.map(p=>[p.x,p.y,p.c]).sort()),JSON.stringify(q.cells.map(p=>[p.x,p.y,p.c]).sort()));
}
let b=empty();b[H-1]=[1,1,1,1,0,2,2,2,2,2];assert.equal(findMatches(b).length,9);
b=empty();b[10][1]=1;b[13][1]=2;while(gravityStep(b)){}assert.equal(b[H-2][1],1);assert.equal(b[H-1][1],2);
assert.equal(ghostY(empty(),{x:0,y:0,cells:[{x:0,y:0,c:1}]}),H-1);
let p={x:3,y:2,cells:[{x:0,y:0,c:1},{x:1,y:0,c:1},{x:0,y:1,c:2}]};assert(shiftRow(empty(),p,1,1));assert.equal(shiftRow(empty(),p,1,-1),null);
b=empty();b[3][4]=3;assert.equal(shiftRow(b,p,1,1),null);
b=empty();b[H-1]=[1,1,1,1,0,0,0,0,0,0];b[H-2][0]=2;b[H-3][1]=2;b[H-4][2]=2;b[H-5][3]=2;
for(const {x,y} of findMatches(b))b[y][x]=0;while(gravityStep(b)){}assert.equal(findMatches(b).length,4);
console.log('10,000 deterministic random pieces and rule tests passed.');
`,vm.createContext({assert,console}));
