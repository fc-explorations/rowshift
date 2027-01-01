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
// Vertical runs: four and longer, including the last column.
b=empty();for(let y=H-5;y<H;y++)b[y][W-1]=3;assert.equal(findMatches(b).length,5);
// Squares at the bottom-right edge and overlapping 2×2 squares.
b=empty();for(let y=H-2;y<H;y++)for(let x=W-2;x<W;x++)b[y][x]=4;assert.equal(findMatches(b).length,4);
b=empty();for(let y=0;y<2;y++)for(let x=0;x<3;x++)b[y][x]=2;assert.equal(findMatches(b).length,6);
// A cross has a single shared cell: it must score seven, not eight.
b=empty();for(let k=0;k<4;k++){b[2][k]=1;b[k][2]=1;}assert.equal(findMatches(b).length,7);
// 4×4 solid area overlaps every type; only sixteen distinct cells.
b=empty();for(let y=0;y<4;y++)for(let x=0;x<4;x++)b[y][x]=2;assert.equal(findMatches(b).length,16);
// Diagonal and mixed-color squares cannot clear.
b=empty();for(let k=0;k<4;k++)b[k][k]=1;assert.equal(findMatches(b).length,0);
b=empty();b[0][0]=b[0][1]=b[1][0]=1;b[1][1]=2;assert.equal(findMatches(b).length,0);
// Mode thresholds and a square is not a Match-3 pattern.
b=empty();b[2][0]=b[2][1]=1;assert.equal(findMatches(b,2).length,2);assert.equal(findMatches(b,3).length,0);
b[2][2]=1;assert.equal(findMatches(b,3).length,3);assert.equal(findMatches(b,4).length,0);
b=empty();b[0][0]=b[0][1]=b[1][0]=b[1][1]=1;assert.equal(findMatches(b,3).length,0);assert.equal(findMatches(b,4).length,4);
// Prior matches cannot clear solely by switching thresholds.
b=empty();b[H-1][0]=b[H-1][1]=1;let before=snapshot(b);b[H-1][5]=3;
assert.equal(findMatches(b,2,before).length,0);
before=snapshot(b);b[H-1][2]=1;assert.equal(findMatches(b,2,before).length,3);
// Fresh vertical run and newly formed square after a change.
b=empty();b[H-1][0]=b[H-2][0]=2;before=snapshot(b);b[H-3][0]=2;assert.equal(findMatches(b,3,before).length,3);
b=empty();b[0][0]=b[0][1]=b[1][0]=1;before=snapshot(b);b[1][1]=1;assert.equal(findMatches(b,4,before).length,4);
assert.equal(matchReward(3,3),105);assert.equal(matchReward(4,4),400);assert.equal(matchReward(4,4,2),800);assert.equal(matchReward(5,5),1500);
// Five requires a line, never a 2×2 square.
b=empty();for(let x=0;x<5;x++)b[0][x]=1;assert.equal(findMatches(b,5).length,5);
b[0][4]=0;assert.equal(findMatches(b,5).length,0);
b=empty();for(let y=0;y<5;y++)b[y][0]=2;assert.equal(findMatches(b,5).length,5);
b=empty();b[0][0]=b[0][1]=b[1][0]=b[1][1]=1;assert.equal(findMatches(b,4).length,4);assert.equal(findMatches(b,5).length,0);
console.log('10,000 random pieces plus horizontal, vertical, square, overlap and cascade tests passed.');
`,vm.createContext({assert,console}));
