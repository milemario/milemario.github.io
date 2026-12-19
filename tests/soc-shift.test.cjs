// Run with Node.js from the repository root or next to a downloaded HTML copy.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync(process.argv[2] || 'soc-shift/index.html', 'utf8');
const engine = html.split('<script>')[1].split(/const \$\s*=/)[0];
const context = {};
vm.runInNewContext(engine + ';this.api={caseSpecs,scenario,assess,sourceActions}', context);
const { caseSpecs, scenario, assess, sourceActions } = context.api;
for (const c of caseSpecs) {
  for (let n = 0; n < 100; n++) {
    const code = n ? 'TEST-' + n : '';
    const g = scenario(c, code);
    assert.deepEqual(g, scenario(c, code));
    assert.equal(g.rows.length, c.count);
    assert.equal(new Set(g.rows.map((r) => r.id)).size, c.count);
    const keyIds = new Set();
    let last = 0;
    for (const row of g.rows) {
      const time = Date.parse(row.line.slice(0, 20));
      assert.ok(time >= last, row.line);
      last = time;
      if (Object.values(c.fixed).includes(row.line)) keyIds.add(row.id);
      else assert.ok(sourceActions[row.src].includes(row.action));
      for (const field of row.fields) {
        if (/^(ip|host)=/.test(field)) assert.match(field, /^(ip|host)=(\d{1,3}\.){3}\d{1,3}$/);
      }
    }
    assert.equal(keyIds.size, Object.keys(c.fixed).length);
    if (!n) for (const id of keyIds) assert.equal(g.rows[+id.slice(1) - 1].line, c.fixed[+id.slice(1)]);
    const slots = g.questions.map((q) => q.options.findIndex((o) => o[0] === q.answer));
    assert.ok(new Set(slots).size >= 3);
    for (const q of g.questions) for (const id of q.groups.flat()) assert.ok(keyIds.has(id));
    for (const claim of g.claims) assert.ok(keyIds.has(claim.proof));
    const s = {
      answers: g.questions.map((q) => q.answer),
      verdicts: g.claims.map((q) => q.verdict),
      decision: c.correctDecision,
      cites: [...g.questions.map((q) => q.groups.map((list) => list[0])), ...g.claims.map((t) => [t.proof])],
    };
    assert.equal(assess(c, g, s).total, 100);
    s.cites[0] = [g.questions[0].groups[0].at(-1)];
    assert.equal(assess(c, g, s).total, 100);
    s.cites[0].push('E001');
    assert.ok(assess(c, g, s).total < 100);
    s.cites[4] = ['E001'];
    assert.equal(assess(c, g, s).scores[2], 12);
    s.cites = g.questions.map(() => g.rows.map((r) => r.id)).concat([[], [], []]);
    assert.ok(assess(c, g, s).scores[1] < 1);
    s.answers = [];
    s.decision = '';
    s.verdicts = [];
    s.cites = s.cites.map(() => []);
    assert.equal(assess(c, g, s).total, 0);
  }
  console.log(c.id, 'OK');
}
