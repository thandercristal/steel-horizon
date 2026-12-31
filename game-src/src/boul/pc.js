// Boulevard on a computer: keys, mouse, size of the buttons, and the short code that carries the campaign from one device to another.
// On a phone nothing here changes anything, except that the code can be read and typed in there too.
import { LEVELS, PERKS, offer } from './campaign.js';
export const PC = (() => { try { return !window.Android && matchMedia('(hover:hover) and (pointer:fine)').matches; } catch (e) { return false; } })();
// one taps on a phone and clicks on a computer
export const say = PC ? t => typeof t === 'string' ? t.replace(/Draw with one finger where/g, 'Draw where').replace(/\bTap\b/g, 'Click').replace(/\btap\b/g, 'click').replace(/\btaps\b/g, 'clicks') : t : t => t;
// ---------- the code: 12 letters and digits. PERKS only ever grows at the end, or old codes stop to work ----------
const AB = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', PK = ['line', 'team', 'tank', 'van', 'shield', 'boots', 'eye', 'name', 'voice', 'medic'];
const sum = b => { let h = 7n; for (let i = 0n; i < 52n; i += 4n) h = (h * 33n + (b >> i & 15n) + 1n) & 0xffffn; return (h ^ h >> 8n) & 255n; };
export function toCode(c) { let b = 0n; const put = (v, n) => { b = b << BigInt(n) | BigInt(Math.max(0, Math.min(2 ** n - 1, v | 0))); }; put(1, 3); put(c.at, 4); put(c.offer && c.offer.length ? 1 : 0, 1); for (let i = 0; i < 12; i++) put(c.stars[i] || 0, 2); for (const k of PK) put(c.perks[k] || 0, 2); b = b << 8n | sum(b); let s = ''; for (let i = 55n; i >= 0n; i -= 5n) s += AB[Number(b >> i & 31n)]; return s.match(/.{4}/g).join('-'); }
export function fromCode(t) {
  const s = String(t).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); if (s.length !== 12) return null; let b = 0n; for (const q of s) { const i = AB.indexOf(q); if (i < 0) return null; b = b << 5n | BigInt(i); } const ck = b & 255n; b >>= 8n; if (sum(b) !== ck) return null;
  let p = 52n; const get = n => { p -= BigInt(n); return Number(b >> p & (1n << BigInt(n)) - 1n); }; if (get(3) !== 1) return null; const c = { at: get(4), stars: [], perks: {}, offer: null, fail: {} }, of = get(1); for (let i = 0; i < 12; i++) c.stars[i] = get(2); for (const k of PK) { const v = get(2); if (v > PERKS[k][2]) return null; if (v) c.perks[k] = v; } if (c.at > LEVELS.length) return null; c.stars.length = Math.min(c.at, 12); if (of) { const o = offer(c.perks); c.offer = o.length ? o : null; } return c;
}
const KEYS = [['W A S D or arrows', 'Move over the city'], ['Right mouse button', 'Hold and drag to move the map, also while you draw'], ['Mouse wheel', 'Closer or further away'], ['1 to 9, 0, - and =', 'The buttons at the bottom'], ['Right click or Esc', 'Put the tool away'], ['Space or P', 'Pause'], ['X', 'Game speed'], ['M', 'See the whole city'], ['Enter', 'The yellow button'], ['F', 'Full screen']];
export function pcUI(App, { el, tap }) {
  const P = App.prototype, tools0 = P.tools, N12 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='];
  Object.assign(P, {
    codes() {
      const b = this.sheet('Move your campaign'), c = this.cs(), code = toCode(c); el('note big', b, c.at ? 'This code holds your levels, stars and upgrades. Type it in on the other device, in Settings.' : 'You have not finished a level here yet. If you have played on another device, open Settings there and type its code in below.');
      if (c.at) { const r = el('prow', b), t = el('code', r, code, 'b'); tap(el('btn', r, 'Copy', 'button'), e => { const done = () => { e.target.textContent = 'Copied'; }, old = () => { const a = document.createElement('textarea'); a.value = code; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (x) { void x; } a.remove(); }; try { navigator.clipboard.writeText(code).then(done, old); } catch (x) { old(); } }); void t; }
      const r = el('prow', b), i = el('codein', r, '', 'input'); i.placeholder = 'Code from the other device'; i.maxLength = 20; i.autocapitalize = 'characters'; i.autocomplete = 'off'; i.spellcheck = false; const m = el('note', b, 'Best results of single nights and saved setups stay on their own device.');
      const go = () => { const n = fromCode(i.value); if (!n) { m.textContent = 'This code is not right. Check every letter and digit.'; m.classList.add('bad'); return; } const put = () => { this.o.camp = n; this.o.learn = 1; this.save(); this.shut(); this.camp(); }; if (!c.at) return put(); const q = this.sheet('Use this code?'); el('note big', q, `The campaign on this device is at level ${Math.min(c.at + 1, 12)}. The code is at level ${Math.min(n.at + 1, 12)} and replaces it.`); const w = el('mrow', q); tap(el('btn', w, 'Use the code', 'button'), put); tap(el('btn go', w, 'Keep mine', 'button'), () => this.shut()); };
      tap(el('btn go', r, 'Use it', 'button'), go); i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') go(); if (e.key === 'Escape') i.blur(); });
    },
    tools() { tools0.call(this); if (!PC || !this.eB) return; [...this.eB.querySelectorAll('.tool')].forEach((e, i) => { if (N12[i]) e.dataset.n = N12[i]; }); this.cv.style.cursor = this.N && this.tool ? 'crosshair' : ''; },
    keysSheet() { const b = this.sheet('Keys and mouse'), t = el('ktab', b); for (const [k, d] of KEYS) { el('', t, k, 'b'); el('', t, d, 'span'); } },
    full() { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().then(() => { navigator.keyboard && navigator.keyboard.lock && navigator.keyboard.lock(['Escape']).catch(() => { }); }).catch(() => { }); } catch (e) { void e; } },
    // held keys move the map a little faster the further away one is
    pcMove(dt) { const h = this.held; if (!h || !h.size || !this.N || this.paused) return; const q = (a, b) => (h.has(a) || h.has(b) ? 1 : 0), x = q('KeyD', 'ArrowRight') - q('KeyA', 'ArrowLeft'), y = q('KeyS', 'ArrowDown') - q('KeyW', 'ArrowUp'); if (!x && !y) return; const v = this.cw * 0.62 * this.k / this.cam.z * dt / (x && y ? 1.41 : 1); this.to = null; this.cam.x += x * v; this.cam.y += y * v / 0.8; this.did && (this.did.pan += 6); this.keep(); },
    escape() { const s = this.sheetE; if (s) { const x = s.querySelector('.sx'); if (x) x.click(); return; } if (this.inCamp) return this.leaveCamp(); if (!this.N || this.N.over || this.paused) return; if (this.manI >= 0) return this.closeMan(); if (this.path) { this.path = null; this.fing.clear(); return; } if (this.tool || this.unit || this.car || this.fen) return this.drop(); this.pause(); },
    drop() { this.only = null; this.raidU = null; this.setTool(null); },
    pcStart() {
      if (!PC) return; this.root.classList.add('pc'); const h = this.held = new Set(); addEventListener('blur', () => h.clear()); addEventListener('contextmenu', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
      addEventListener('keyup', e => h.delete(e.code)); addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const c = e.code, play = this.N && !this.paused && !this.sheetE;
        if (/^(Key[WASD]|Arrow)/.test(c)) { h.add(c); if (this.N) e.preventDefault(); return; } if (e.repeat) { if (c === 'Space' || c === 'Enter') e.preventDefault(); return; } const F = document.activeElement; if (F && F.blur && c !== 'Tab') F.blur();
        if (c === 'Space' || c === 'KeyP') { e.preventDefault(); if (!this.N || this.N.over) return; if (!this.paused) this.pause(); else if (this.sheetE) this.escape(); return; }
        if (c === 'Escape') { e.preventDefault(); return this.escape(); } if (c === 'KeyF') return this.full();
        if (c === 'Enter' || c === 'NumpadEnter') { e.preventDefault(); const p = this.sheetE || this.root.querySelector('.brief') || this.eB, b = p && p.querySelector('.btn.go, .tool.go'); if (b) b.click(); return; }
        if (this.sheetE && /^Digit[1-3]$/.test(c)) { const q = this.sheetE.querySelectorAll('.pk .ncard:not(.shut)')[+c[5] - 1]; if (q) q.click(); return; }
        if (!play) return; const n = c.startsWith('Digit') || /^Numpad\d$/.test(c) ? (+c.slice(-1) + 9) % 10 : c === 'Minus' ? 10 : c === 'Equal' ? 11 : -1; if (n >= 0) { const b = this.eB.querySelectorAll('.tool')[n]; if (b) b.click(); return; }
        const R = this.hud.querySelectorAll('.bright .rb'); if (c === 'KeyX' && !this.planning) R[0].click(); if (c === 'KeyM') R[1].click();
      });
    },
  });
}
