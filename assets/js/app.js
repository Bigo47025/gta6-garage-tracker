/* GTA 6 Garage Tracker (unofficial fan project). No build step, no dependencies. */
(() => {
  'use strict';
  const KEY = 'gta6-garage-tracker:v1';
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Number(n).toLocaleString('en-US');
  let DATA = null, V = {}, state = load();
  const F = { q: '', cls: 'all', status: 'all', era: 'all', make: 'all', sort: 'class' };
  function blank() { return { v: 1, status: {}, standout: {}, custom: [] }; }
  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return Object.assign(blank(), s); } catch (e) { /* ignore */ } return blank(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('Could not save in this browser'); } }
  function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2200); }
  const st = (id) => state.status[id] || {};
  const yearOf = (v) => { const m = v.name.match(/^'(\d\d)/); if (m) { const n = +m[1]; return n < 30 ? 2000 + n : 1900 + n; } return v.decade ? parseInt(v.decade, 10) + 5 : 2015; };
  const counts = () => { let s = 0, o = 0, w = 0; for (const v of DATA.vehicles) { const x = st(v.id); if (x.scanned) s++; if (x.owned) o++; if (x.wish) w++; } for (const c of state.custom) { if (c.owned) o++; if (c.wish) w++; } return { s, o, w }; };
  function ring(p, text, label) { const r = 40, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="${esc(label)}"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - Math.min(1, p))).toFixed(2)}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle">${esc(text)}</text></svg>`; }

  function renderKpis() {
    const { s, o, w } = counts(); const so = Object.values(state.standout).reduce((a, n) => a + n, 0);
    $('#kpis').innerHTML = `
      <div class="card kpi"><div class="v">${s}<span class="dim" style="font-size:24px"> / 200</span></div><div class="l">Scanned for 100% (of 277)</div><div class="bar"><i style="width:${Math.min(100, (s / 277) * 100).toFixed(1)}%"></i><span class="mark" style="left:calc(${((200 / 277) * 100).toFixed(1)}% - 1px)" title="100% target"></span></div></div>
      <div class="card kpi"><div class="v">${o}</div><div class="l">In my garage</div></div>
      <div class="card kpi"><div class="v">${w}</div><div class="l">On the wishlist</div></div>
      <div class="card kpi"><div class="v">${so}<span class="dim" style="font-size:24px"> / 280</span></div><div class="l">Standouts found</div></div>`;
  }
  function fillFilters() {
    $('#fClass').innerHTML = '<option value="all">All classes</option>' + [...new Set(DATA.classes.map((c) => c.group))].map((g) => `<optgroup label="${esc(g)}">${DATA.classes.filter((c) => c.group === g).map((c) => `<option value="${esc(c.name)}">${esc(c.name)} (${c.count})</option>`).join('')}</optgroup>`).join('');
    const decs = [...new Set(DATA.vehicles.map((v) => v.decade).filter(Boolean))].sort();
    $('#fEra').innerHTML = '<option value="all">Any era</option>' + decs.map((d) => `<option value="${d}">${d}</option>`).join('');
    const mk = {}; DATA.vehicles.forEach((v) => (mk[v.make] = (mk[v.make] || 0) + 1));
    $('#fMake').innerHTML = '<option value="all">Any make</option>' + Object.keys(mk).sort((a, b) => a.localeCompare(b)).map((m) => `<option value="${esc(m)}">${esc(m)} (${mk[m]})</option>`).join('');
    $('#cvGroup').innerHTML = `<optgroup label="Standout variants">${DATA.standoutGroups.map((g) => `<option value="Standout: ${esc(g.name)}">Standout: ${esc(g.name)}</option>`).join('')}</optgroup><optgroup label="Base classes">${DATA.classes.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}</optgroup><option value="Other">Other</option>`;
  }
  function match(v) {
    const x = st(v.id);
    if (F.cls !== 'all' && v.cls !== F.cls) return false;
    if (F.era !== 'all' && v.decade !== F.era) return false;
    if (F.make !== 'all' && v.make !== F.make) return false;
    if (F.status === 'unscanned' && x.scanned) return false;
    if (F.status === 'scanned' && !x.scanned) return false;
    if (F.status === 'owned' && !x.owned) return false;
    if (F.status === 'wish' && !x.wish) return false;
    if (F.q && !`${v.name} ${v.make} ${v.tag} ${v.cls}`.toLowerCase().includes(F.q.toLowerCase())) return false;
    return true;
  }
  function card(v) {
    const x = st(v.id);
    const pills = [`<span class="pill">${esc(v.cls)}</span>`];
    if (v.tag) pills.push(`<span class="pill info">${esc(v.tag)}</span>`);
    if (v.decade) pills.push(`<span class="pill">${esc(v.era)} ${esc(v.decade)}</span>`);
    return `<div class="veh ${x.owned ? 'own' : ''}" data-id="${esc(v.id)}"><div class="nm">${esc(v.name)}</div><div class="sub">${pills.join('')}</div>
      <div class="acts"><button class="act s" data-k="scanned" aria-pressed="${!!x.scanned}" aria-label="Scanned: ${esc(v.name)}">◎ Scanned</button><button class="act o" data-k="owned" aria-pressed="${!!x.owned}" aria-label="Owned: ${esc(v.name)}">⌂ Owned</button><button class="act w" data-k="wish" aria-pressed="${!!x.wish}" aria-label="Wishlist: ${esc(v.name)}">★ Want</button></div></div>`;
  }
  function renderList() {
    renderKpis();
    let res = DATA.vehicles.filter(match);
    $('#count').textContent = `${res.length} of ${DATA.vehicles.length} base models`;
    if (!res.length) { $('#list').innerHTML = '<p class="empty">No vehicles match. Clear a filter, or add your own on Standouts &amp; custom.</p>'; return; }
    if (F.sort === 'class') {
      $('#list').innerHTML = DATA.classes.map((c) => { const vs = res.filter((v) => v.cls === c.name); if (!vs.length) return ''; const sc = DATA.vehicles.filter((v) => v.cls === c.name && st(v.id).scanned).length; return `<section class="cls"><h2>${esc(c.name)} <span class="pill">${sc}/${c.count} scanned</span></h2><div class="vgrid">${vs.map(card).join('')}</div></section>`; }).join('');
    } else {
      const k = { az: (a, b) => a.name.replace(/^'\d\d /, '').localeCompare(b.name.replace(/^'\d\d /, '')), year: (a, b) => yearOf(a) - yearOf(b) || a.name.localeCompare(b.name), make: (a, b) => a.make.localeCompare(b.make) || a.name.localeCompare(b.name) }[F.sort];
      $('#list').innerHTML = `<div class="vgrid">${res.sort(k).map(card).join('')}</div>`;
    }
  }
  function onAct(e) {
    const b = e.target.closest('.act'); if (!b) return; const id = b.closest('[data-id]').dataset.id; const k = b.dataset.k;
    const x = (state.status[id] ||= {}); x[k] = !x[k]; if (k === 'owned' && x.owned) x.wish = false; if (!x.scanned && !x.owned && !x.wish) delete state.status[id];
    save();
    const cardEl = b.closest('.veh'); cardEl.querySelectorAll('.act').forEach((a) => a.setAttribute('aria-pressed', !!(state.status[id] || {})[a.dataset.k])); cardEl.classList.toggle('own', !!(state.status[id] || {}).owned);
    renderKpis();
    const sec = cardEl.closest('.cls'); if (sec) { const c = DATA.classes.find((c) => c.name === V[id].cls); sec.querySelector('h2 .pill').textContent = `${DATA.vehicles.filter((v) => v.cls === c.name && st(v.id).scanned).length}/${c.count} scanned`; }
    toast(`${V[id].name}: ${{ scanned: 'scanned', owned: 'owned', wish: 'wishlist' }[k]} ${x[k] ? 'on' : 'off'}`);
  }

  function bars(rows) { const max = Math.max(1, ...rows.map((r) => r.max || r.v)); return rows.map((r) => `<div class="brow"><span>${esc(r.l)}</span><div class="bar" role="img" aria-label="${esc(r.l)}: ${r.v}${r.max ? ' of ' + r.max : ''}"><i style="width:${((r.v / (r.max || max)) * 100).toFixed(1)}%"></i></div><span class="num">${r.v}${r.max ? '/' + r.max : ''}</span></div>`).join(''); }
  function renderStats() {
    const { s } = counts();
    $('#scanBig').innerHTML = `<div class="bigscan">${ring(s / 200, Math.min(100, Math.round((s / 200) * 100)) + '%', `${s} of 200 scans`)}<div><div style="font:400 44px/1 var(--display)">${s} / 200</div><p class="muted">${s >= 200 ? 'Target met. The other 77 are for bragging rights.' : `${200 - s} more base model scans for the 100% checklist. Boats and aircraft count too.`}</p></div></div>`;
    $('#byClass').innerHTML = bars(DATA.classes.map((c) => ({ l: c.name, v: DATA.vehicles.filter((v) => v.cls === c.name && st(v.id).scanned).length, max: c.count })));
    const owned = DATA.vehicles.filter((v) => st(v.id).owned);
    const decs = [...new Set(DATA.vehicles.map((v) => v.decade).filter(Boolean))].sort();
    $('#byEra').innerHTML = owned.length ? bars(decs.map((d) => ({ l: d, v: owned.filter((v) => v.decade === d).length }))) : '<p class="empty">Mark some vehicles as owned to see your eras.</p>';
    const mk = {}; owned.forEach((v) => (mk[v.make] = (mk[v.make] || 0) + 1));
    const top = Object.entries(mk).sort((a, b) => b[1] - a[1]).slice(0, 8);
    $('#byMake').innerHTML = top.length ? bars(top.map(([l, v]) => ({ l, v }))) : '<p class="empty">No owned vehicles yet.</p>';
    const wish = [...DATA.vehicles.filter((v) => st(v.id).wish), ...state.custom.filter((c) => c.wish)];
    $('#wishOut').innerHTML = wish.length ? `<ul class="wl">${wish.map((v) => `<li><span>${esc(v.name)}</span><span class="dim small">${esc(v.cls || v.group)}</span></li>`).join('')}</ul>` : '<p class="empty">Tap ★ Want on any vehicle to start a hunt list.</p>';
  }
  function renderStandout() {
    const ex = DATA.standoutExamples;
    const norm = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
    const exFor = (n) => { const k = Object.keys(ex).find((e) => norm(e) === norm(n) || norm(e).startsWith(norm(n).slice(0, 6))); return k ? ex[k] : ''; };
    $('#standouts').innerHTML = DATA.standoutGroups.map((g) => { const e = exFor(g.name); const logged = state.custom.filter((c) => c.group === 'Standout: ' + g.name).length; return `<div class="so"><div><b>${esc(g.name)}</b> <span class="dim small">· ${g.count} in game</span>${e ? `<div class="dim small">e.g. ${esc(e)}</div>` : ''}${logged ? `<div class="small" style="color:var(--teal)">${logged} logged by name</div>` : ''}</div><div class="stepper"><button data-g="${esc(g.name)}" data-d="-1" aria-label="One fewer ${esc(g.name)}">−</button><output>${state.standout[g.name] || 0}/${g.count}</output><button data-g="${esc(g.name)}" data-d="1" aria-label="One more ${esc(g.name)}">+</button></div></div>`; }).join('');
    $('#customList').innerHTML = state.custom.length ? state.custom.map((c) => `<div class="veh ${c.owned ? 'own' : ''}" data-cid="${esc(c.id)}"><div class="nm">${esc(c.name)}</div><div class="sub"><span class="pill">${esc(c.group)}</span>${c.note ? `<span class="dim small">${esc(c.note)}</span>` : ''}</div><div class="acts"><button class="act s" data-ck="scanned" aria-pressed="${!!c.scanned}">◎ Scanned</button><button class="act o" data-ck="owned" aria-pressed="${!!c.owned}">⌂ Owned</button><button class="act w" data-ck="wish" aria-pressed="${!!c.wish}">★ Want</button><button class="act" data-del="1" aria-label="Delete ${esc(c.name)}">✕</button></div></div>`).join('') : '<p class="empty">Nothing added yet.</p>';
  }
  function renderAbout() {
    $('#sourceList').innerHTML = DATA.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a><br><span class="dim small">${esc(s.checked)}</span></li>`).join('');
    const m = DATA.meta;
    $('#confirmList').innerHTML = [m.totals, m.baseNote, m.target, m.standoutNote, 'Not included because no source gives them reliably yet: prices, top speeds, and where each vehicle spawns.'].map((x) => `<li>${esc(x)}</li>`).join('');
  }
  function go(tab) {
    if (!['garage', 'stats', 'standout', 'about'].includes(tab)) tab = 'garage';
    document.querySelectorAll('[role=tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab));
    document.querySelectorAll('[role=tabpanel]').forEach((p) => (p.hidden = p.id !== 'tab-' + tab));
    if (tab === 'garage') renderList(); if (tab === 'stats') renderStats(); if (tab === 'standout') renderStandout();
    if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
    window.scrollTo(0, 0);
  }
  function bind() {
    document.querySelectorAll('[role=tab]').forEach((b) => b.addEventListener('click', () => go(b.dataset.tab)));
    window.addEventListener('hashchange', () => go(location.hash.slice(1)));
    let t; $('#q').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => { F.q = e.target.value.trim(); renderList(); }, 120); });
    [['#fClass', 'cls'], ['#fStatus', 'status'], ['#fEra', 'era'], ['#fMake', 'make'], ['#sort', 'sort']].forEach(([s, k]) => $(s).addEventListener('change', (e) => { F[k] = e.target.value; renderList(); }));
    $('#clearF').addEventListener('click', () => { Object.assign(F, { q: '', cls: 'all', status: 'all', era: 'all', make: 'all', sort: 'class' }); ['#q', '#fClass', '#fStatus', '#fEra', '#fMake', '#sort'].forEach((s, i) => ($(s).value = ['', 'all', 'all', 'all', 'all', 'class'][i])); renderList(); });
    $('#list').addEventListener('click', onAct);
    $('#standouts').addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b) return; const g = DATA.standoutGroups.find((x) => x.name === b.dataset.g); state.standout[g.name] = Math.max(0, Math.min(g.count, (state.standout[g.name] || 0) + Number(b.dataset.d))); save(); b.parentElement.querySelector('output').textContent = `${state.standout[g.name]}/${g.count}`; });
    $('#customList').addEventListener('click', (e) => { const el = e.target.closest('[data-cid]'); if (!el) return; const c = state.custom.find((x) => x.id === el.dataset.cid); const b = e.target.closest('button'); if (!b) return; if (b.dataset.del) { state.custom = state.custom.filter((x) => x !== c); toast('Removed'); } else if (b.dataset.ck) { c[b.dataset.ck] = !c[b.dataset.ck]; } save(); renderStandout(); });
    $('#addV').addEventListener('submit', (e) => { e.preventDefault(); const name = $('#cvName').value.trim(); if (!name) return; state.custom.push({ id: 'custom-' + Date.now().toString(36), name, group: $('#cvGroup').value, owned: $('#cvOwned').checked, scanned: $('#cvScanned').checked, wish: $('#cvWish').checked, note: $('#cvNote').value.trim() }); save(); e.target.reset(); $('#cvOwned').checked = true; renderStandout(); toast('Added to your garage'); });
    $('#exportBtn').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'gta6-garage-tracker', exported: new Date().toISOString(), ...state }, null, 1)], { type: 'application/json' })); a.download = 'gta6-garage.json'; document.body.appendChild(a); a.click(); a.remove(); toast('Garage exported'); });
    $('#importFile').addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (!d || typeof d.status !== 'object') throw 0; state = Object.assign(blank(), { status: d.status, standout: d.standout || {}, custom: Array.isArray(d.custom) ? d.custom : [] }); save(); go('garage'); toast('Garage imported'); } catch (err) { toast('That file is not a garage export'); } e.target.value = ''; });
    $('#resetBtn').addEventListener('click', () => { if (confirm('Reset your whole garage?')) { state = blank(); save(); go('garage'); toast('Reset'); } });
  }
  fetch('data/vehicles.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => {
    DATA = d; V = Object.fromEntries(d.vehicles.map((v) => [v.id, v])); $('#loading').remove(); $('#updated').textContent = d.meta.updated;
    fillFilters(); bind(); renderAbout(); go(location.hash.slice(1) || 'garage');
  }).catch(() => { $('#loading').textContent = 'Could not load the vehicle list. Refresh to try again.'; });
})();
