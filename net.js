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
  let off0 = 0; F.onValue(R('.info/serverTimeOffset'), s => { off0 = s.val() || 0; });
  N.now = () => Date.now() + off0;
  F.onValue(R('.info/connected'), s => { const v = !!s.val(); if (v === N.up) return; N.up = v; if (!v && N.rid) { drop(); } ping('up', v); });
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
  function drop() { subs.forEach(f => f()); zSub.forEach(f => f()); subs = []; zSub = []; zk = null; bk = null; const was = N.rid; N.rid = null; N.k = -1; if (was) ping('left'); }
  function watch(rid, k) { // บัญชีเดียวกันเปิดอีกหน้าต่าง: ให้หน้าต่างใหม่ได้ช่องไป หน้าต่างเก่าหยุดส่ง
    let t0; subs.push(F.onValue(R(`s/${rid}/${k}/t`), s => { const t = s.val(); if (t0 === undefined) { t0 = t; return; } if (t === t0 || N.rid !== rid || !N.up) return; const z = zk, b = bk; for (const p of [`s/${rid}/${k}`, `i/${rid}/${k}`, z && `z/${rid}/${z}/${k}`, b && `b/${rid}/${b[0]}/${b[1]}`]) if (p) quiet(F.onDisconnect(R(p)).cancel()); drop(); ping('dup'); }, () => { })); }
  async function take(rid) { // จองที่ว่าง: กติกาในฐานข้อมูลยอมให้จองได้เฉพาะช่องที่ว่างจริง ห้องจึงไม่มีทางเกิน 5 คน
    const s = (await late(F.get(R('s/' + rid)))).val() || {}; for (let k = 0; k < CAP; k++) if (s[k]?.u === user.uid) await quiet(F.remove(R(`s/${rid}/${k}`)));
    for (let k = 0; k < CAP; k++) { if (s[k] && s[k].u !== user.uid) continue; const r = R(`s/${rid}/${k}`); try { await late(F.onDisconnect(r).remove()); await late(F.set(r, { u: user.uid, t: F.serverTimestamp() })); return k; } catch (e) { quiet(F.onDisconnect(r).cancel()); if (e?.code === 'unavailable') throw e; } } return -1;
  }
  N.join = async code => { // '' = จัดห้องให้, มีรหัส = ห้องเพื่อน
    if (!user || !N.up) return 'off'; const my = ++jb; const L = code ? ['f' + code] : Array.from({ length: ROOMS }, (_, i) => 'p' + (i + 1)); const old = N.rid; if (code && old === L[0]) return ''; if (old) await N.leave();
    try { for (const rid of L) { const k = await take(rid); if (my !== jb) { if (k >= 0) quiet(F.remove(R(`s/${rid}/${k}`))); return 'busy'; } if (k < 0) continue; N.rid = rid; N.k = k; N.why = ''; F.onDisconnect(R(P('i'))).remove(); if (info) quiet(F.set(R(P('i')), info));
      const put = s => +s.key !== N.k && ping('info', +s.key, s.val()); subs = listen(R('i/' + rid), { onChildAdded: put, onChildChanged: put, onChildRemoved: s => +s.key !== N.k && ping('info', +s.key, null) }); watch(rid, k); ping('join'); return ''; } } catch (e) { return N.why = /permission/i.test(`${e?.code} ${e?.message}`) ? 'rules' : 'off'; } return N.why = 'full'; };
  N.leave = async () => { if (!N.rid) return; const rid = N.rid, k = N.k, z = zk, b = bk; drop(); const w = [F.remove(R(`i/${rid}/${k}`))]; if (z) w.push(F.remove(R(`z/${rid}/${z}/${k}`))); if (b) w.push(F.remove(R(`b/${rid}/${b[0]}/${b[1]}`))); await quiet(late(Promise.all(w.map(quiet)), 2500)); await quiet(late(F.remove(R(`s/${rid}/${k}`)), 2500)); };
  N.info = s => { if (s === info) return; info = s; if (N.rid) quiet(F.set(R(P('i')), s)); };
  // ช่องส่งตำแหน่ง: ฟังเฉพาะย่านที่ตัวเองอยู่
  N.zone = z => { if (!N.rid || z === zk) return; const rid = N.rid; zSub.forEach(f => f()); zSub = []; if (zk) { const r = R(`z/${rid}/${zk}/${N.k}`); quiet(F.remove(r)); quiet(F.onDisconnect(r).cancel()); } zk = z; ping('clear'); if (!z) return; quiet(F.onDisconnect(R(`z/${rid}/${z}/${N.k}`)).remove()); const t0 = zk, put = n => s => { if (zk === t0 && +s.key !== N.k) { N.in = (N.in || 0) + 1; ping('st', +s.key, s.val(), n); } }; zSub = listen(R(`z/${rid}/${z}`), { onChildAdded: put(1), onChildChanged: put(0), onChildRemoved: s => zk === t0 && +s.key !== N.k && ping('st', +s.key, null, 0) }); };
  N.send = s => { if (N.rid && zk) { N.out++; quiet(F.set(R(`z/${N.rid}/${zk}/${N.k}`), s)); } };
  // ห้องบอส: k ขึ้นต้น s = บอสเนื้อเรื่อง (2 คน), w = บอสโลก (4 คน)
  N.peek = async k => { if (!N.rid) return {}; try { return (await late(F.get(R(`b/${N.rid}/${k}`)), 5000)).val() || {}; } catch (e) { return {}; } };
  N.claim = async (k, cap) => { if (!N.rid) return -1; const rid = N.rid; for (let i = 0; i < cap; i++) { const r = R(`b/${rid}/${k}/${i}`); try { await late(F.onDisconnect(r).remove(), 5000); await late(F.set(r, String(N.k)), 5000); bk = [k, i]; return i; } catch (e) { quiet(F.onDisconnect(r).cancel()); if (e?.code === 'unavailable') return -1; } } return -1; };
  N.free = () => { if (!bk || !N.rid) return; const r = R(`b/${N.rid}/${bk[0]}/${bk[1]}`); bk = null; quiet(F.remove(r)); quiet(F.onDisconnect(r).cancel()); };
  addEventListener('pagehide', () => { if (N.rid) quiet(N.leave()); });
})();
