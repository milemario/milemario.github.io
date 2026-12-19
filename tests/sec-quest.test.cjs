// Run from the repository root with node tests/sec-quest.test.cjs
const fs = require('node:fs'),
  vm = require('node:vm'),
  assert = require('node:assert/strict');
const html = fs.readFileSync(process.argv[2] || 'security-conversations/index.html', 'utf8');
const code = html.split('<script>')[1].split('</script>')[0];
const sandbox = {
  document: { addEventListener() {} },
  location: { search: '' },
  URLSearchParams,
  assert,
  localStorage: {
    getItem() {
      return null;
    },
    setItem() {},
  },
};
vm.runInNewContext(
  code.slice(0, code.indexOf('function stop()')) +
    `
function openPage(next){page=next}
function stop(){}
function render(){}
function toast(){}
const all=PEOPLE.flatMap(p=>p.prompts);
assert.equal(all.length,38);
for(const q of all){
 assert.equal(new Set(q.options.map(o=>o.fit)).size,3);
 for(const o of q.options)assert.ok(TERMS[o.term]?.full,o.term);
}
for (const version of [1,2,3]){
 const old=fresh();old.version=version;old.started=true;old.player.hp=version===1?80:63;old.player.wallet=76310;
 old.cleared=['bence'];if(version===1)old.player.stats.END=85;
 const now=migrate(old);
 assert.equal(now.player.wallet,76310);
 assert.equal(now.player.hp,version===1?94:63);
 assert.equal(now.cleared[0],'bence');
}
s=fresh();
deposit();assert.equal(player().bank,0);
start('klara');assert.equal(s.mode,'hub');
for(const w of PEOPLE){
 if(w.id==='klara'){assert.equal(s.fieldComplete,true);deposit();assert.equal(player().bank,GOAL)}
 start(w.id);
 for(let i=0;i<w.prompts.length;i++){
  const c=s.current;
  assert.equal(c.index,i);
  if(w.timed){c.timeLeft=7;assert.equal(migrate(s).current.timeLeft,7)}
  choose(c.options.findIndex(x=>x.fit==='strong'));
  assert.equal(s.mode,'feedback');
  s=migrate(s);assert.equal(s.mode,'feedback');
  proceed();
 }
}
assert.equal(s.complete,true);assert.equal(s.log.length,38);
s=fresh();s.player.stats.LCK=8;
start('bence');
for(let i=0;i<7;i++){
 choose(s.current.options.findIndex(x=>x.fit==='poor'));
 proceed();
}
assert.equal(s.report.type,'retreat');assert.equal(s.cleared.length,0);
start('bence');s.role='analyst';useRole();
assert.equal(s.current.options[s.current.crossed].fit,'poor');
const codes=[];
for(let j=0;j<2;j++){
 beginArena('SQ-01234567');const deck=[];
 for(let i=0;i<38;i++){
  deck.push(duel.current.id+'-'+duel.current.index);
  duelAnswer(duel.order.indexOf(0));arenaNext();
 }
 assert.equal(new Set(deck).size,38);
 codes.push(deck.join(','));
}
assert.equal(codes[0],codes[1]);assert.equal(s.current.id,'bence');
const titlesFound=new Set();
for(let i=0;i<729;i++){
 const moves=i.toString(3).padStart(6,'0').split('').map(Number);
 const result=payrollResult({moves});
 assert.ok(result.cost>0&&Number.isFinite(result.cost));
 assert.equal(result.late,result.cost>45);
 titlesFound.add(result.title);
}
assert.equal(titlesFound.size,5);
assert.equal(payrollResult({moves:[0,0,0,0,0,0]}).cost,38);
assert.equal(payrollResult({moves:[0,0,2,0,0,0]}).held,true);
})();`,
  sandbox,
);
console.log('Passed campaign, migration, replay, arena and all 729 classroom paths.');
