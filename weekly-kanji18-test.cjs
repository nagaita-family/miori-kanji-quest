// Regression: 2026-11-29 Muse transcription, upper section only.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const ctx=vm.createContext({window:{},console,document:{
 createElement:()=>({textContent:''}),head:{appendChild(){}},getElementById(){return null}
}});
const run=expression=>vm.runInContext(expression,ctx);
for(const f of ['data-v10.js','data-v11-patch.js','data-packs.js'])run(read(f));
const id='2026-11-29-kanji18-p42';
assert.equal(run('CURRENT_KANJI_PACK_ID'),'2026-12-02-kanji22-p55');
assert.equal(run('ACTIVE_KANJI_PACK_ID'),'2026-12-02-kanji22-p55');
assert.equal(run('KANJI_PACKS.length'),13);
run("CURRENT_KANJI_PACK_ID='2026-11-29-kanji18-p42';useKanjiPack(CURRENT_KANJI_PACK_ID)");
const pack=JSON.parse(run('JSON.stringify(currentKanjiPack())'));
assert.equal(pack.status,'past');
assert.equal(pack.testDate,undefined);
assert.equal(pack.stages.length,10);
assert.equal(pack.schoolTest.length,10);
assert.deepEqual(pack.stages.map(s=>s.answer+(s.okuri||'')),['荷物','守る','役','守番','守','勉強','写真','味','進行','決める']);
assert.deepEqual(pack.schoolTest.map(q=>q.map(s=>s.text).join('')),[
 'にもつをまとめる。','ルールをまもる。','やくわりをはたす。','るすばんをたのまれる。',
 'やきゅうのしゅび。','さんすうのべんきょう。','しゃしんをとる。','スープのあじ。',
 'はなしあいがしんこうする。','よむほんをきめる。'
]);
const lines=pack.schoolTest.map(q=>q.filter(s=>s.lineType));
const expected=[['荷物'],['守る'],['役'],['守番'],['野球','守'],['算数','勉強'],['写真'],['味'],['話し合い','進行'],['読む','本','決める']];
assert.deepEqual(lines.map(q=>q.map(s=>s.answer)),expected);
const targets=lines.flat();
assert.equal(targets.length,15);
assert.equal(targets.filter(s=>s.lineType==='straight').length,11);
assert.deepEqual(targets.filter(s=>s.lineType==='wavy').map(s=>[s.text,s.answer,s.kanji,s.okuri||s.kana]),[
 ['まもる','守る','守','る'],['はなしあい','話し合い','話合','しい'],['よむ','読む','読','む'],['きめる','決める','決','める']
]);
assert.equal(pack.schoolTest[3][0].text,'る');
assert.equal(pack.schoolTest[4].at(-1).text,'び。');
assert.equal(pack.schoolTest[2].at(-1).text,'わりをはたす。');
for(const s of pack.stages){
 assert.equal(s.chars.map(c=>c.char).join(''),s.answer);
 assert.equal(s.readingParts.join(''),s.reading);
 if(s.okuri)assert.ok(s.okuriChoices.includes(s.okuri));
 assert.ok(!(s.before+s.after).includes(s.answer));
}
assert.deepEqual(pack.bonusWords,[]);
assert.match(pack.bonusNote,/下17.*未入手/);
assert.equal(run("kanjiPackById('2026-11-19-kanji14-p31').status"),'past');
assert.equal(run("kanjiTestHistory().find(x=>x.testNo===14).score"),85);
run(read('app-v235-paper-pdf.js'));
const html=ctx.window.weeklyPaperHtmlV235(pack.stages);
assert.equal((html.match(/print-mark straight/g)||[]).length,11);
assert.equal((html.match(/print-mark wavy/g)||[]).length,4);
for(const answer of expected.flat())assert.ok(!html.includes('>'+answer+'<'),'Answer exposed: '+answer);
const index=read('index.html');
assert.ok(index.includes('fix=20261202-kanji22'));
assert.ok(index.includes('week=20261202-kanji22'));
assert.equal(JSON.parse(read('app-version.json')).build,'20261202.1');
console.log('PASS kanji18: 10 upper questions, 15 targets, context, okurigana, old records, A4 and PWA.');
