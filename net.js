/* Fonmon ออนไลน์: ล็อกอิน เซฟ ห้องเล่น และรับส่งข้อมูลผ่าน Firebase (แพ็กฟรี)
   ถ้าไม่มีค่า FM_CFG หรือโหลด Firebase ไม่ได้ เกมจะเล่นคนเดียวได้ตามปกติ */
(() => {
  const C = window.FM_CFG, F = window.FB; if (!C || !F || !C.apiKey || !C.databaseURL) return;
  const LOCAL = /^(localhost|127\.0\.0\.1|fon\.test)$/.test(location.hostname), EMU = LOCAL && window.FM_EMU;
  const app = F.initializeApp(C), au = F.getAuth(app), db = F.getDatabase(app), R = p => F.ref(db, p);
  if (EMU) { F.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
  const ROOMS = 20, CAP = 5, late = (p, ms = 9000) => Promise.race([p, new Promise((_, n) => setTimeout(() => n({ code: 'unavailable' }), ms))]);
  const N = window.FM_NET = { st: 'wait', uid: null, rid: null, k: -1, up: false, off: 0, why: '', cap: CAP, on: {}, out: 0 };
  const ping = (k, ...a) => { try { N.on[k]?.(...a); } catch (e) { console.warn('net', k, e); } };
  // ---------- ล็อกอิน ----------
  let user, uRes; const ready = new Promise(r => { uRes = r; });
  F.onAuthStateChanged(au, u => { user = u; N.uid = u ? u.uid : null; uRes(); ping('user', !!u); });
  N.ready = late(ready, 7000).catch(() => { });
  N.login = async () => { try { const g = new F.GoogleAuthProvider(); g.setCustomParameters({ prompt: 'select_account' }); await F.signInWithPopup(au, g); return ''; } catch (e) { return String(e?.code || e); } };
  if (LOCAL) N.fake = id => F.signInWithCredential(au, F.GoogleAuthProvider.credential(JSON.stringify({ sub: id, email: id + '@example.test', email_verified: true })));
  N.logout = async () => { await N.leave(); await F.signOut(au); };
  // ---------- สถานะการเชื่อมต่อ ----------
  let off0 = 0; const xUp = v => { const X = N.soc; if (X && v && X.ok) X.here(N.rid || ''); }; F.onValue(R('.info/serverTimeOffset'), s => { off0 = s.val() || 0; });
  N.now = () => Date.now() + off0;
  F.onValue(R('.info/connected'), s => { const v = !!s.val(); if (v === N.up) return; N.up = v; if (!v && N.rid) { drop(); } xUp(v); ping('up', v); });
  // พักการเชื่อมต่อเมื่อซ่อนหน้าไว้นาน จะได้ไม่กินที่ของคนอื่น
  let hidT = 0, slept = false; document.addEventListener('visibilitychange', () => { clearTimeout(hidT); if (document.hidden) hidT = setTimeout(async () => { slept = true; await N.leave(); F.goOffline(db); }, 24e4); else if (slept) { slept = false; F.goOnline(db); } });
  // ---------- เซฟ: อ่านเฉพาะหัวก่อน ถ้าเลขรุ่นไม่เปลี่ยนไม่ต้องโหลดตัวเซฟ ----------
  // 1 บัญชีมี 5 ช่อง: ช่อง 0 อยู่ที่เดิม (เซฟเก่าใช้ต่อได้) ช่อง 1-4 อยู่ใน c/1-4 ส่วน l/0-4 คือข้อมูลย่อไว้วาดหน้าเลือกตัวละคร
  const sv = {}, SL = [0, 1, 2, 3, 4], at = i => `u/${user.uid}` + (i ? '/c/' + i : ''), bad = e => /permission/i.test(`${e?.code} ${e?.message}`);
  window.FM_REF = async (i = 0) => {
    await late(ready, 8000).catch(() => { }); if (!user) return null; const u = at(i), l = `u/${user.uid}/l/${i}`; let ls = null;
    return {
      async get() {
        const m = (await late(F.get(R(u + '/m')))).val(); if (!m) { sv[i] = null; return { exists: false }; }
        const c = sv[i]; if (!c || c.rev !== m.rev || c.dev !== m.dev) { const [j, b] = await Promise.all(['/j', '/b'].map(k => late(F.get(R(u + k)), 15000))); sv[i] = { ...m, j: j.val() || '', b: b.val() || null }; }
        return { exists: true, data: () => ({ ...sv[i] }) };
      },
      async set(d) {
        const m = { rev: d.rev, dev: String(d.dev), at: d.at }, w = { m, j: d.j }, c = sv[i]; if ((c?.b || null) !== (d.b || null) || !c) w.b = d.b || null;
        try { await late(F.update(R(u), w), 12000); } catch (e) { throw { code: bad(e) ? 'invalid_argument' : 'unavailable' }; }
        sv[i] = { ...m, j: d.j, b: d.b || null };
      },
      async sum(s) { if (s === ls) return; try { await late(F.set(R(l), s)); ls = s; } catch (e) { } },
      async del(sid) { await late(F.update(R(u), { m: null, j: null, b: null }), 12000); sv[i] = null; try { await late(F.set(R(l), 'x:' + (sid || ''))); } catch (e) { } }
    };
  };
  // รายชื่อตัวละครของบัญชี: อ่านแค่หัวกับข้อมูลย่อ ไม่โหลดเซฟเต็ม
  N.slots = async () => { const [l, ...m] = await Promise.all([late(F.get(R(`u/${user.uid}/l`))), ...SL.map(i => late(F.get(R(at(i) + '/m'))))]); const L = l.val() || {}; return SL.map(i => ({ m: m[i].val(), l: typeof L[i] === 'string' ? L[i] : '' })); };
  // ---------- ห้อง ----------
  let subs = [], zSub = [], zk = null, bk = null, info = '', jb = 0; const P = (a, b) => `${a}/${N.rid}/${b ?? N.k}`;
  const quiet = p => p.catch(() => { }), listen = (r, o) => { const L = []; for (const k in o) L.push(F[k](r, o[k], () => { })); return L; };
  function drop() { subs.forEach(f => f()); zSub.forEach(f => f()); subs = []; zSub = []; zk = null; bk = null; const was = N.rid; N.rid = null; N.k = -1; if (was) { ping('left'); X.here(''); } }
  function watch(rid, k) { // บัญชีเดียวกันเปิดอีกหน้าต่าง: ให้หน้าต่างใหม่ได้ช่องไป หน้าต่างเก่าหยุดส่ง
    let t0; subs.push(F.onValue(R(`s/${rid}/${k}/t`), s => { const t = s.val(); if (t0 === undefined) { t0 = t; return; } if (t === t0 || N.rid !== rid || !N.up) return; const z = zk, b = bk; for (const p of [`s/${rid}/${k}`, `i/${rid}/${k}`, `z/${rid}/pt/${k}`, z && `z/${rid}/${z}/${k}`, b && `b/${rid}/${b[0]}/${b[1]}`]) if (p) quiet(F.onDisconnect(R(p)).cancel()); drop(); ping('dup'); }, () => { })); }
  async function take(rid) { // จองที่ว่าง: กติกาในฐานข้อมูลยอมให้จองได้เฉพาะช่องที่ว่างจริง ห้องจึงไม่มีทางเกิน 5 คน
    const s = (await late(F.get(R('s/' + rid)))).val() || {}; for (let k = 0; k < CAP; k++) if (s[k]?.u === user.uid) await quiet(F.remove(R(`s/${rid}/${k}`)));
    for (let k = 0; k < CAP; k++) { if (s[k] && s[k].u !== user.uid) continue; const r = R(`s/${rid}/${k}`); try { await late(F.onDisconnect(r).remove()); await late(F.set(r, { u: user.uid, t: F.serverTimestamp() })); return k; } catch (e) { quiet(F.onDisconnect(r).cancel()); if (e?.code === 'unavailable') throw e; } } return -1;
  }
  N.join = async code => { // '' = จัดห้องให้, มีรหัส = ห้องเพื่อน
    if (!user || !N.up) return 'off'; const my = ++jb; const L = code ? [code[0] === '@' ? code.slice(1) : 'f' + code] : Array.from({ length: ROOMS }, (_, i) => 'p' + (i + 1)).sort((a, b) => (a === N.skip) - (b === N.skip)); /* ตัวละครใหม่: ห้องที่ตัวก่อนหน้าอยู่เป็นตัวเลือกสุดท้าย */ const old = N.rid; if (code && old === L[0]) return ''; if (old) await N.leave();
    try { for (const rid of L) { const k = await take(rid); if (my !== jb) { if (k >= 0) quiet(F.remove(R(`s/${rid}/${k}`))); return 'busy'; } if (k < 0) continue; N.rid = rid; N.k = k; N.why = ''; F.onDisconnect(R(P('i'))).remove(); if (info) quiet(F.set(R(P('i')), info));
      const put = s => +s.key !== N.k && ping('info', +s.key, s.val()); subs = listen(R('i/' + rid), { onChildAdded: put, onChildChanged: put, onChildRemoved: s => +s.key !== N.k && ping('info', +s.key, null) }); const pp = s => +s.key !== N.k && ping('pt', +s.key, s.val()); subs.push(...listen(R(`z/${rid}/pt`), { onChildAdded: pp, onChildChanged: pp })); quiet(F.onDisconnect(R(`z/${rid}/pt/${k}`)).remove()); ptL = ''; watch(rid, k); ping('join'); X.here(rid); return ''; } } catch (e) { return N.why = /permission/i.test(`${e?.code} ${e?.message}`) ? 'rules' : 'off'; } return N.why = 'full'; };
  N.leave = async () => { if (!N.rid) return; const rid = N.rid, k = N.k, z = zk, b = bk; drop(); const w = [F.remove(R(`i/${rid}/${k}`)), F.remove(R(`z/${rid}/pt/${k}`))]; if (z) w.push(F.remove(R(`z/${rid}/${z}/${k}`))); if (b) w.push(F.remove(R(`b/${rid}/${b[0]}/${b[1]}`))); await quiet(late(Promise.all(w.map(quiet)), 2500)); await quiet(late(F.remove(R(`s/${rid}/${k}`)), 2500)); };
  N.info = s => { if (s === info) return; info = s; if (N.rid) quiet(F.set(R(P('i')), s)); };
  // ข้อมูลปาร์ตี้: อยู่ย่านไหน ตรงไหน เลือดเท่าไร ส่งให้ทั้งห้องแบบห่าง ๆ (ใช้วาดบนแผนที่และแถบเลือดเพื่อน)
  let ptL = ''; N.pty = s => { if (!N.rid || s === ptL) return; ptL = s; N.out++; quiet(F.set(R(`z/${N.rid}/pt/${N.k}`), s)); };
  // ช่องส่งตำแหน่ง: ฟังเฉพาะย่านที่ตัวเองอยู่
  N.zone = z => { if (!N.rid || z === zk) return; const rid = N.rid; zSub.forEach(f => f()); zSub = []; if (zk) { const r = R(`z/${rid}/${zk}/${N.k}`); quiet(F.remove(r)); quiet(F.onDisconnect(r).cancel()); } zk = z; ping('clear'); if (!z) return; quiet(F.onDisconnect(R(`z/${rid}/${z}/${N.k}`)).remove()); const t0 = zk, put = n => s => { if (zk === t0 && +s.key !== N.k) { N.in = (N.in || 0) + 1; ping('st', +s.key, s.val(), n); } }; zSub = listen(R(`z/${rid}/${z}`), { onChildAdded: put(1), onChildChanged: put(0), onChildRemoved: s => zk === t0 && +s.key !== N.k && ping('st', +s.key, null, 0) }); };
  N.send = s => { if (N.rid && zk) { N.out++; quiet(F.set(R(`z/${N.rid}/${zk}/${N.k}`), s)); } };
  // ห้องบอส: k ขึ้นต้น s = บอสเนื้อเรื่อง, w = บอสโลก · กฎในฐานข้อมูลให้ช่องละ 2 (s) หรือ 4 (w) ต่อหนึ่งชื่อ VER 85 ต่อชื่อเพิ่มเป็น k_1, k_2 จนครบจำนวนคนที่ต้องการ ไม่ต้องแก้กฎ
  const bSz = k => k[0] === 's' ? 2 : 4, bPt = (k, i) => { const z = bSz(k), c = Math.floor(i / z); return [k + (c ? '_' + c : ''), i % z]; };
  N.peek = async (k, cap = 5) => { if (!N.rid) return {}; const z = bSz(k), o = {}; (await Promise.all(Array.from({ length: Math.ceil(cap / z) }, async (_, c) => { try { return (await late(F.get(R(`b/${N.rid}/${bPt(k, c * z)[0]}`)), 5000)).val() || {}; } catch (e) { return {}; } }))).forEach((v, c) => { for (const i in v) o[c * z + +i] = v[i]; }); return o; };
  N.claim = async (k, cap) => { if (!N.rid) return -1; const rid = N.rid; for (let i = 0; i < cap; i++) { const q = bPt(k, i), r = R(`b/${rid}/${q[0]}/${q[1]}`); try { await late(F.onDisconnect(r).remove(), 5000); await late(F.set(r, String(N.k)), 5000); bk = q; return i; } catch (e) { quiet(F.onDisconnect(r).cancel()); if (e?.code === 'unavailable') return -1; } } return -1; };
  N.free = () => { if (!bk || !N.rid) return; const r = R(`b/${N.rid}/${bk[0]}/${bk[1]}`); bk = null; quiet(F.remove(r)); quiet(F.onDisconnect(r).cancel()); };
  // ---------- เพื่อน บ้าน และการเทรด (แต่ละอย่างมีกฎในฐานข้อมูลคุมว่าใครอ่านเขียนได้) ----------
  const X = N.soc = { ok: null, code: '', me: '', fr: new Map(), rq: new Map(), rid: '' }, U = () => user.uid, wr = p => late(p, 9000).then(() => '', e => bad(e) ? 'rules' : 'off'), one = async p => { try { return (await late(F.get(R(p)))).val(); } catch (e) { return undefined; } }, CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', rnd = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => CH[b % 32]).join('');
  let sSub = [], sOn = 0, my = '', myP = '', fSub = new Map();
  X.here = r => { X.rid = r; if (!sOn || !X.ok || !N.up) return; const o = R(`p/${U()}/o`); quiet(F.onDisconnect(o).remove()); quiet(F.set(o, r || '-')); };
  X.start = async () => { // เรียกครั้งเดียวหลังเริ่มเล่น แล้วเรียกซ้ำได้เมื่อหลุดก่อนเสร็จ
    if (!user || !N.up || sOn || X.busy) return; X.busy = 1; try {
      let c = (await late(F.get(R(`p/${U()}/c`)))).val(); for (let i = 0; !c && i < 5; i++) { const n = rnd(6); try { await late(F.update(R('/'), { [`n/${n}`]: U(), [`p/${U()}/c`]: n })); c = n; } catch (e) { if (i > 2 || e?.code === 'unavailable') throw e; } }
      X.code = c; X.ok = true; sOn = 1; X.here(N.rid || ''); if (my) X.info(my, 1); const u = U();
      sSub = [...listen(R('q/' + u), { onChildAdded: s => { X.rq.set(s.key, { t: s.val() }); X.look(s.key, X.rq).then(() => ping('soc', 'q', s.key)); }, onChildRemoved: s => { X.rq.delete(s.key); ping('soc', 'q'); } }),
        ...listen(R('f/' + u), { onChildAdded: s => { const f = { t: s.val(), o: null }; X.fr.set(s.key, f); X.look(s.key, X.fr).then(() => ping('soc', 'f', s.key)); let first = 1; if (fSub.size < 60) fSub.set(s.key, F.onValue(R(`p/${s.key}/o`), v => { const w = f.o; f.o = v.val(); if (!first && !w && f.o) ping('soc', 'on', s.key); else ping('soc', 'f'); first = 0; }, () => { })); }, onChildRemoved: s => { X.fr.delete(s.key); fSub.get(s.key)?.(); fSub.delete(s.key); ping('soc', 'f'); } }),
        ...listen(R('v/' + u), { onChildAdded: s => ping('soc', 'v', s.key, s.val()), onChildChanged: s => ping('soc', 'v', s.key, s.val()), onChildRemoved: s => ping('soc', 'vx', s.key) })]; ping('soc', 'ok');
    } catch (e) { X.ok = bad(e) ? false : null; X.wt = Date.now(); ping('soc', 'ok'); } finally { X.busy = 0; } };
  X.look = async (u, M) => { const v = await one(`p/${u}/i`), o = M?.get(u); if (o && typeof v === 'string') { o.i = v; o.at = Date.now(); } return v; };
  X.info = (s, f) => { my = s; if (!sOn || !X.ok || s === myP && !f) return; myP = s; quiet(F.set(R(`p/${U()}/i`), s)); };
  X.who = async k => { const v = await one(`s/${N.rid}/${k}/u`); return typeof v === 'string' ? v : null; };
  X.find = async c => { const v = await one('n/' + c); return v === undefined ? 'off' : v; };
  X.ask = u => wr(F.set(R(`q/${u}/${U()}`), F.serverTimestamp())); X.asked = async u => !!await one(`q/${u}/${U()}`);
  X.yes = u => wr(F.update(R('/'), { [`f/${U()}/${u}`]: F.serverTimestamp(), [`f/${u}/${U()}`]: F.serverTimestamp(), [`q/${U()}/${u}`]: null }));
  X.no = u => wr(F.remove(R(`q/${U()}/${u}`))); X.bye = u => wr(F.update(R('/'), { [`f/${U()}/${u}`]: null, [`f/${u}/${U()}`]: null }));
  // บ้าน: h ตัวบ้านเต็ม, g ข้อมูลย่อกับยอดไลก์ไว้เรียงอันดับ, k ใครไลก์ใคร
  X.hid = i => `${U()}_${i}`; X.hPub = (i, s, n) => wr(F.update(R('/'), { [`h/${U()}/${i}`]: s, [`g/${U()}_${i}/n`]: n, [`g/${U()}_${i}/t`]: F.serverTimestamp() }));
  X.hGet = async id => { const i = id.lastIndexOf('_'), [h, c, k] = await Promise.all([one(`h/${id.slice(0, i)}/${id.slice(i + 1)}`), one(`g/${id}/c`), one(`k/${id}/${U()}`)]); return { h, c: c || 0, me: !!k }; };
  X.hRaw = id => { const i = id.lastIndexOf('_'); return one(`h/${id.slice(0, i)}/${id.slice(i + 1)}`); };
  X.hLike = (id, on) => wr(F.update(R('/'), { [`k/${id}/${U()}`]: on ? true : null, [`g/${id}/c`]: F.increment(on ? 1 : -1) })); X.likes = async i => +await one(`g/${U()}_${i}/c`) || 0;
  X.hTop = async by => { try { const s = await late(F.get(F.query(R('g'), F.orderByChild(by), F.limitToLast(30)))), L = []; s.forEach(c => { L.unshift({ id: c.key, ...c.val() }); }); return L; } catch (e) { return bad(e) ? 'rules' : 'off'; } };
  X.hOne = async id => { const v = await one('g/' + id); return v ? { id, ...v } : null; };
  // เทรด: t/{รหัส} มีของสองฝั่ง เลขรุ่นของแต่ละฝั่ง และคำยืนยันที่ผูกกับเลขรุ่น ยืนยันตรงกันเมื่อไรถือว่าตกลง แก้อะไรไม่ได้อีก
  X.tNew = async u => { const id = rnd(16), e = await wr(F.set(R('t/' + id), { a: U(), b: u, ra: 0, rb: 0 })); if (e) return { e }; const q = R(`v/${u}/${U()}`); quiet(F.onDisconnect(q).remove()); const f = await wr(F.set(q, id)); return f ? { e: f } : { id }; };
  X.tInv = (u, mine) => quiet(F.remove(R(mine ? `v/${u}/${U()}` : `v/${U()}/${u}`))); X.tGet = id => one('t/' + id);
  X.tOn = (id, f) => F.onValue(R('t/' + id), s => f(s.val()), () => f(null));
  X.tUp = (id, o) => wr(F.update(R('t/' + id), o)); X.tDel = id => quiet(F.remove(R('t/' + id)));
  addEventListener('pagehide', () => { if (N.rid) quiet(N.leave()); });
})();
