/* SkyKit QA — headless jsdom, no external resources. */
/* Seed expectations (hand-verified, Sun 6 Dec 2026, IST):
   Moon: new moon 9 Dec 2026 -> on 6 Dec age ~26.4-26.8d, ~9-11% lit, "Waning Crescent"
   (exact % drifts through the evening, so QA checks a range, not a fixed number).
   Dec 9 age 29.36 -> 0.0% (new). Dec 13 age 3.83 -> 15.7%. Dec 14 age 4.83 -> 24.1%.
   Dec 17 age 7.83 -> 54.7% (just past first quarter). Dec 23 age 13.83 -> 99.0%.
   Exact full instant is 24 Dec ~06:58 IST, so the "next full" stat reads 24 Dec;
   the event is listed 23 Dec (the night the supermoon rises full).
   Geminid peak: Mon 14 Dec 2026, 7:30 PM IST (14:00 UTC). From 6 Dec ~21:18 IST -> 7 days 22h.
   Next event from 6 Dec: New Moon, 9 Dec -> "In 3 days".
   Planets 4; events 10; constellations 6; escapes 4; gear 3; guides 6; bring-list 8.
   Seed log: 1 entry (5 Dec, Nandi Hills, 12 meteors). Streak from seeds: 1 night.
   Meteor counter: tap -> 1; save night -> log gains 1 entry, total meteors 13, counter back to 0.
   Remove samples -> 0 log entries, total meteors 0.
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

let pass = 0, fail = 0;
function t(name, cond, extra){
  if(cond){ pass++; }
  else { fail++; console.log('FAIL: ' + name + (extra !== undefined ? ' — ' + extra : '')); }
}
function eq(name, got, want){
  t(name, got === want, 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
}

const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/skykit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc
});
const { window } = dom;
const { document } = window;
const q = s => document.querySelector(s);
const qa = s => Array.from(document.querySelectorAll(s));

/* --- intro / coach --- */
t('intro present', !!q('#intro'));
t('intro title SkyKit', q('#intro h1') && q('#intro h1').textContent === 'SkyKit');
q('#introSkip').click();
t('intro hides after skip', q('#intro').classList.contains('hide'));
q('#tourBtn').click();
t('coach shows on tour button', q('#coach').classList.contains('show'));
eq('coach step 1 title', q('#coachTitle').textContent, 'Welcome to SkyKit');
q('#coachNext').click();
eq('coach step 2 title', q('#coachTitle').textContent, 'Count meteors, keep a log');
q('#coachNext').click();
eq('coach step 3 title', q('#coachTitle').textContent, 'Everything stays on your device');
q('#coachNext').click();
t('coach closes on last step', !q('#coach').classList.contains('show'));

/* --- tonight / moon (computed) --- */
eq('moon phase tonight', q('#moonPhase').textContent, 'Waning Crescent');
var illumNum = parseInt((q('#moonIllum').textContent.match(/(\d+)% lit/) || [0, -1])[1], 10);
t('moon illum in waning-crescent range', illumNum >= 7 && illumNum <= 12, q('#moonIllum').textContent);
t('moon age ~26.4-26.8d', /26\.[3-8] days old/.test(q('#moonIllum').textContent), q('#moonIllum').textContent);
t('moon dial path drawn', (q('#moonLit').getAttribute('d') || '').length > 10);
t('top chip moon', /Waning Crescent/.test(q('#topMoon').textContent));
t('verdict mentions dark skies', /Dark skies tonight/.test(q('#tonightVerdict').textContent));
eq('countdown days to peak', q('#cdD').textContent, '7');
t('countdown hours ~22', +q('#cdH').textContent >= 20 && +q('#cdH').textContent <= 23, q('#cdH').textContent);
t('countdown secs ticking field', /^\d{2}$/.test(q('#cdS').textContent));
t('stat moon % matches dial', q('#statMoon').textContent === illumNum + '%', q('#statMoon').textContent);
t('stat moon sub has new + full', /New Moon.*9 Dec/.test(q('#statMoonSub').textContent) && /Full.*24 Dec/.test(q('#statMoonSub').textContent), q('#statMoonSub').textContent);
t('stat next is New Moon in 3 days', q('#statNext').textContent === 'In 3 days' && /New Moon/.test(q('#statNextSub').textContent), q('#statNext').textContent + ' / ' + q('#statNextSub').textContent);
eq('stat meteors seen seeded', q('#statSeen').textContent, '12');

/* --- planets --- */
eq('planet cards', qa('#planetRail .pcard').length, 4);
t('Venus card present', /Venus/.test(q('#planetRail').textContent));
t('Saturn card mentions rings', /rings/.test(q('#planetRail').textContent));
t('Jupiter card mentions Regulus', /Regulus/.test(q('#planetRail').textContent));
t('Mars card mentions orange', /orange/.test(q('#planetRail').textContent));
t('Mercury note present', /Mercury is lost/.test(document.body.textContent));

/* --- events --- */
eq('event entries', qa('#eventSpine .ev').length, 10);
t('Geminids peak event present', /Geminids — peak night/.test(q('#eventSpine').textContent));
t('Supermoon event present', /Full Cold Supermoon/.test(q('#eventSpine').textContent));
t('Solstice event present', /Winter solstice/.test(q('#eventSpine').textContent));
t('first event is New Moon 9 Dec', /New Moon/.test(qa('#eventSpine .ev')[0].textContent) && /9/.test(qa('#eventSpine .ev')[0].textContent));
var remBtn = qa('.remind-btn')[0];
remBtn.click();
remBtn = qa('.remind-btn')[0]; /* renderEvents rebuilds the DOM on toggle */
t('reminder button toggles on', remBtn.classList.contains('on') && remBtn.textContent === 'Reminder set');
remBtn.click();
remBtn = qa('.remind-btn')[0];
t('reminder button toggles off', !remBtn.classList.contains('on') && remBtn.textContent === 'Remind me');

/* --- meteor watch / bring list --- */
eq('bring items', qa('#bringList li').length, 8);
t('bring starts 0 of 8', /0 of 8 packed/.test(q('#bringText').textContent));
var box = q('[data-bring="0"]');
box.checked = true; box.dispatchEvent(new window.Event('change', {bubbles:true}));
t('bring 1 of 8 after check', /1 of 8 packed/.test(q('#bringText').textContent));
eq('meteor counter starts 0', q('#meteorCount').textContent, '0');
q('#meteorTap').click();
eq('meteor counter 1 after tap', q('#meteorCount').textContent, '1');
q('#meteorTap').click();
eq('meteor counter 2 after tap', q('#meteorCount').textContent, '2');
q('#saveNight').click();
eq('counter resets after save', q('#meteorCount').textContent, '0');
eq('log entries after save', qa('#logList .log-item').length, 2);
eq('total meteors after save', q('#statSeen').textContent, '14');
q('#resetNight').click();
eq('counter still 0 after reset', q('#meteorCount').textContent, '0');

/* --- constellations --- */
eq('constellation cards', qa('#constGrid .ccard').length, 6);
qa('#constGrid .ccard')[0].click();
t('sheet opens on card click', q('#sheet').classList.contains('show'));
eq('sheet title Orion', q('#sheetTitle').textContent, 'Orion, the Hunter');
t('sheet has steps', qa('#sheetBody ol li').length >= 4);
t('sheet has tip', /Tip:/.test(q('#sheetBody').textContent));
q('#sheetClose').click();
t('sheet closes', !q('#sheet').classList.contains('show'));

/* --- escapes / gear / guides --- */
eq('escape cards', qa('#escapeGrid .ecard').length, 4);
t('Nandi Hills escape present', /Nandi Hills/.test(q('#escapeGrid').textContent));
t('Coorg escape present', /Coorg/.test(q('#escapeGrid').textContent));
eq('gear cards', qa('#gearGrid .gcard').length, 3);
t('binoculars marked best start', /Best place to start/.test(q('#gearGrid').textContent));
eq('guide accordions', qa('#guideList .acc').length, 6);
var gBtn = qa('#guideList .acc button')[0];
gBtn.click();
t('guide accordion opens', qa('#guideList .acc')[0].classList.contains('open'));
t('guide answer visible text', /pinpoint/.test(qa('#guideList .acc')[0].textContent));

/* --- log: add + remove samples + streak --- */
eq('seed log entries', qa('#logList .log-item').length, 2); /* 1 seed + 1 saved night */
t('streak line shows 2 nights', /Streak: 2 nights/.test(q('#streakLine').textContent), q('#streakLine').textContent);
q('#logDate').value = '2026-12-04';
q('#logPlace').value = 'Terrace, BTM Layout';
q('#logSaw').value = 'Pleiades and Saturn';
q('#logMeteors').value = '3';
q('#addLog').click();
eq('log entries after add', qa('#logList .log-item').length, 3);
eq('total meteors after add', q('#statSeen').textContent, '17');
var delBtn = q('[data-del]');
delBtn.click();
eq('log entries after delete one', qa('#logList .log-item').length, 2);
q('#removeSamples').click();
eq('log entries after remove samples', qa('#logList .log-item').length, 1);
eq('total meteors after remove samples', q('#statSeen').textContent, '3');

/* --- copy summary path (jsdom fallback) --- */
t('copy summary button exists', !!q('#copySummary'));
q('#copySummary').click();
t('copy did not throw', true);

/* --- misc --- */
t('hero photo present', !!q('.hero img.bg'));
t('flatlay band present', !!q('.band img'));
t('no pictographic emoji in body text', !/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(document.body.textContent));
t('no lorem ipsum', !/lorem/i.test(document.body.textContent));
t('erase-all button present', !!q('#eraseAll'));
t('no uncaught js errors', errors.length === 0, errors.join(' | '));

console.log('\nQA: ' + pass + ' passed, ' + fail + ' failed');
if(errors.length) console.log('ERRORS: ' + errors.join('\n'));
process.exit(fail || errors.length ? 1 : 0);
