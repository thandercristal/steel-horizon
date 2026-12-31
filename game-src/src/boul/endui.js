// Boulevard: the pages of endless mode. Choosing a city, what one gets after a wave, and the newspaper at the end.
import { CITY, PICKS, text, choose, endSpec, kindOf, list } from './endless.js';
const pick = a => a[Math.random() * a.length | 0];
export function endUI(App, { el, tap, ICON }) {
  Object.assign(App.prototype, {
    endCard(m) { const b = Math.max(0, ...Object.keys(CITY).map(k => this.o.best['e:' + k] || 0)); tap(el('campb endb', m, `<b>Endless</b><span>${b ? `Your best: ${b} wave${b > 1 ? 's' : ''}` : 'How many waves can you hold?'}</span>`, 'button'), () => this.endless()); },
    endless() {
      const b = this.sheet('Endless'); this.sheetE.classList.add('wide', 'perk'); el('note big', b, 'Every wave is harder than the last. After each one you choose an upgrade. What you lose stays lost.'); const r = el('pk', b);
      for (const k in CITY) { const open = k !== 'cap' || this.cs().at >= 8 || this.o.best['e:cap'], v = this.o.best['e:' + k], e = el('ncard' + (open ? '' : ' shut'), r, open ? `<h3>${CITY[k].n}</h3><p>${CITY[k].d}</p><span class="best">${v ? `Best: ${v} wave${v > 1 ? 's' : ''}` : 'Not played yet'}</span>` : '<h3>?</h3><p>You find this place in the campaign.</p>', 'button'); if (open) tap(e, () => this.playEnd(k)); }
    },
    playEnd(k) { if (k !== this.kind) return this.go2('e:' + k); this.shut(); if (this.N) this.stop(); this.begin('e:' + k); },
    endSpec1(id) { return endSpec(id.slice(2), this.city, this.o.size); },
    // called four times a second while a wave game runs
    waveTick() {
      const N = this.N, c = this.cam, hw = this.cv.width / 2 / c.z + 10, hh = this.cv.height / 2 / c.z / 0.8 + 10; N.eye = [c.x - hw, c.y - hh, c.x + hw, c.y + hh]; const v = N.wv; if (!v.offer || this.paused || N.over || this.sheetE) return;
      this.paused = true; this.fing.clear(); this.path = this.aim = null; this.snd.quiet(); if (this.tool || this.unit || this.car) this.drop(); this.buzz(30); const b = this.sheet(`Wave ${v.w} is over`); this.sheetE.classList.add('wide', 'perk'); b.querySelector('.sx').remove(); el('note big', b, v.w % 5 === 4 ? 'Choose one upgrade. The next wave is a big one.' : 'Choose one upgrade. The next crowd is already on its way.'); const r = el('pk', b);
      for (const k of v.offer) { const P = PICKS[k]; tap(el('ncard', r, `${ICON[P[3]] || ICON.all}<h3>${P[0]}</h3><p>${text(k, N.goalCity)}</p>`, 'button'), () => { choose(N, k); this.shut(); this.resume(); this.tools(); this.toast(`Wave ${v.w}: ${kindOf(v).t.toLowerCase()}, from ${list(v.names)}`); }); }
    },
    endWave(r) {
      this.saveLog(); this.snd.quiet(); const q = this.sp.goal.res || { w: 0, why: '' }, key = this.id, old = this.o.best[key] || 0, rec = q.w > old; if (rec) { this.o.best[key] = q.w; this.save(); } const H1 = q.w < 3 ? q.why : q.w >= 12 ? pick(['They will talk about this night for years', 'Nobody thought it could hold this long']) : q.w >= 7 ? pick(['The city held far longer than anyone hoped', 'Wave after wave, until the morning']) : pick([q.why, 'It held for a while']);
      const show = img => { const h = this.sheetE = el('bsheet end', this.root), p = el('paper', h, `<header>${{ paris: 'La Gazette du Boulevard', tlv: 'The Tel Aviv Morning Paper', cap: 'The Hill Courier' }[this.kind]}</header><h1>${H1}</h1><div class="cols"><figure style="background-image:url(${img})"></figure><table><tr><td>Waves held</td><td>${q.w}</td></tr><tr><td>How it ended</td><td>${q.why.replace(/^The city has lost its trust in the police$/, 'No trust left')}</td></tr><tr><td>People hurt</td><td>${r.hurt}</td></tr><tr><td>Officers hurt</td><td>${r.police}</td></tr><tr><td>Arrests</td><td>${r.arrests}</td></tr><tr><td>The city’s trust</td><td>${r.trust} of 100</td></tr></table></div><footer><b>${q.w}</b><span>${rec ? old ? `New best. It was ${old}` : 'Your first result' : old ? `Your best is ${old}` : 'Hold the first wave to get a result'}</span></footer>`), f = p.querySelector('footer'); tap(el('btn go', f, 'Again', 'button'), () => { this.shut(); this.stop(); this.begin(key); }); tap(el('btn', f, 'Menu', 'button'), () => { this.shut(); this.quit(); }); if (this.hud) this.hud.classList.add('gone'); }; if (this.shotImg && this.shotV > 0) show(this.shotImg); else this.snap1 = show;
    },
  });
}
export { CITY };
