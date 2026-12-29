// ================= รอบ 22: แผ่นดินเหนือเมฆ เมืองเซเลสเทีย (เขต 14) และ 4 แมพรอบเมือง (15-18) =================
ZONES.push(
  { n: 'เมืองเหนือเมฆ เซเลสเทีย', x: 757, z: 450, d: 'เขตปลอดภัย เมืองที่แดดไม่เคยหมด และฝนไม่เคยมา' },
  { n: 'สวนผลไม้บนเมฆ', x: 520, z: 350, d: 'ผลไม้ออกเป็นดวงดาว แต่ใบเริ่มเหี่ยว · เวล 35–43' },
  { n: 'สุสานเรือเหาะ', x: 995, z: 350, d: 'เรือทุกลำที่ลืมวิธีลอย มานอนรวมกันที่นี่ · เวล 46–55' },
  { n: 'ไปรษณีย์ร้าง', x: 520, z: 544, d: 'จดหมายที่ไม่มีใครเปิด ยังรอคนอ่าน · เวล 60–69' },
  { n: 'วิหารตะวันดับ', x: 995, z: 544, d: 'ดวงอาทิตย์ที่ไม่ได้นอนมาสามร้อยปี · เวล 80–91' });
Object.assign(MOBS, {
  plumbird: mob('Plumbird', 35, 15, 'Star Plum', 2.6, 2.1, { fly: .7, bh: 'leap' }), nimbee: mob('Nimbus Bee', 38, 15, 'Cloud Honey', 2.8, 2, { ag: 1, fly: .9, bh: 'pack' }), citron: mob('Grumpy Citron', 41, 15, 'Sour Peel', 1.9, 2.6, { ag: 1, bh: 'spit', rng: 7 }),
  propbot: mob('Propeller Drone', 46, 16, 'Bent Propeller', 2.4, 2.3, { ag: 1, fly: 1, bh: 'line', rng: 8 }), skypirate: mob('Rust Pirate', 49, 16, 'Pirate Bolt', 2.6, 2.6, { ag: 1, bh: 'charge' }), boilcrab: mob('Boiler Crab', 53, 16, 'Warm Boiler Plate', 1.9, 2.7, { bh: 'guard' }),
  letterling: mob('Ghost Letter', 60, 17, 'Unread Letter', 2.6, 2.1, { ag: 1, fly: .9, bh: 'blink' }), stamper: mob('Angry Stamp', 63, 17, 'Red Wax Seal', 2.1, 2.5, { ag: 1, bh: 'leap' }), inkblot: mob('Ink Blot', 67, 17, 'Living Ink', 2, 2.4, { ag: 1, bh: 'split' }),
  eclknight: mob('Eclipse Knight', 80, 18, 'Eclipse Steel', 2.4, 3, { ag: 1, bh: 'guard' }), sunidol: mob('Cracked Sun Idol', 84, 18, 'Idol Shard', 1.8, 2.9, { ag: 1, fly: .5, bh: 'nova' }), duskjackal: mob('Dusk Jackal', 88, 18, 'Dusk Mane', 3.4, 2.6, { ag: 1, bh: 'pack' }),
  // มินิบอสประจำแมพ
  plumking: mob('Old King Plum', 43, 15, '', 2.2, 3.8, { mini: 1, egg: 3, v: ['plumbird', 330], c: '#ff8ac0', fly: .6 }), firstmate: mob('First Mate Gale', 55, 16, '', 2.3, 4.2, { mini: 1, egg: 3, v: ['skypirate', 150], c: '#8ff0ff' }),
  regmail: mob('Registered Mail', 69, 17, '', 2.4, 3.9, { mini: 1, egg: 4, v: ['letterling', 320], c: '#ff6a5a', fly: .8 }), highidol: mob('High Idol Umbra', 90, 18, '', 1.9, 4.8, { mini: 1, egg: 4, v: ['sunidol', 250], c: '#c88aff', fly: .5 }),
  // บอสประจำแมพ (sk = ระดับความยากเทียบผู้ลงนาม) ชิ้นส่วนบอสใช้แลกของชิ้นใหญ่
  nectaria: mob('Queen Nectaria', 44, 15, 'Royal Nectar', 2.3, 5.2, { boss: 1, sk: 5, c: '#ffc84a', fly: .8, gate: [470, 300] }), rustwing: mob('Captain Rustwing', 56, 16, "Rustwing's Medal", 2.4, 5.4, { boss: 1, sk: 7, c: '#8ff0ff', gate: [1045, 300] }),
  postmaster: mob('The Dead Postmaster', 70, 17, 'Black Postmark', 2.2, 5.4, { boss: 1, sk: 9, c: '#ff6a5a', gate: [470, 594] }), solarion: mob('Solarion, the Sleepless Sun', 92, 18, 'Tear of the Sun', 2.3, 6, { boss: 1, sk: 12, c: '#ffa53a', fly: .5, gate: [1045, 594] }),
});
['nectaria', 'rustwing', 'postmaster', 'solarion'].forEach((k, i) => { const r = { id: k, boss: 1, n: 'ห้องบอส ' + MOBS[k].n, x: 796 + i * 96, z: -230, w: 54, d: 54 }; ROOMS.push(r); MOBS[k].at = [r.x, r.z - 11]; });

const SKS = { 15: 'ร้านแลกของสวนผลไม้บนเมฆ', 16: 'ร้านแลกของสุสานเรือเหาะ', 17: 'ร้านแลกของไปรษณีย์ร้าง', 18: 'ร้านแลกของวิหารตะวันดับ' };
Object.assign(OUTFITS, {
  orchard: O('Orchard Keeper', 3, 37, 29, 0, SKS[15], { b: 'dress', c1: '#fff0dc', c2: '#ff9a8a', c3: '#7aa85a', bk: 'cloudw' }, 'ปีกเมฆช่วยเก็บผลที่อยู่สูง ไม่ต้องใช้บันได'),
  aeronaut: O('Lost Aeronaut', 4, 49, 39, 0, SKS[16], { b: 'jacket', c1: '#8a5236', c2: '#ffc86a', c3: '#33506a', bk: 'propw' }, 'ใบพัดหลังยังหมุน แค่ไม่พาไปไหน'),
  courier: O('Midnight Courier', 4, 64, 53, 0, SKS[17], { b: 'coat', c1: '#2f4a8a', c2: '#ffe0a0', c3: '#c8433a', cape: '#24386a', bk: 'letterw' }, 'ส่งถึงมือทุกฉบับ แม้ผู้รับจะไม่มีมือแล้ว'),
  eclipse: O('Eclipse Vestment', 5, 85, 75, 0, SKS[18], { b: 'armor', c1: '#3a2560', c2: '#ffb03a', c3: '#1a1030', cape: '#7a2f5a', bk: 'eclh' }, 'ข้างหลังมีดวงอาทิตย์ดวงเล็กที่หลับอยู่'),
});
Object.assign(HATS, {
  fruitcrown: HT('Star Fruit Crown', 3, 36, 17, 0, SKS[15], 'fruitcrown', 'สุกแล้วจะร่วง แต่ยังไม่เคยสุก'), aviator: HT('Dead Pilot Cap', 3, 47, 24, 0, SKS[16], 'aviator', 'แว่นสะท้อนท้องฟ้าของวันอื่น'),
  mailcap: HT('Postmaster Cap', 4, 61, 33, 0, SKS[17], 'mailcap', 'มีจดหมายเหน็บอยู่ใบหนึ่ง จ่าหน้าถึงคุณ'), eclcrown: HT('Black Sun Crown', 5, 82, 44, 0, SKS[18], 'eclcrown', 'ร้อนที่ขอบ เย็นตรงกลาง'),
});
Object.assign(CAPES, {
  cloudk: CP('Whipped Cloud Cape', 3, 36, 11, 0, SKS[15], '#fff4ec', '#ffb8c8', 'feather', { hp: .04, heal: .05 }, 'ชิมได้ แต่จะหมดเร็ว'), sailk: CP('Torn Sail Cape', 3, 48, 15, 0, SKS[16], '#c8604a', '#ffe0b0', 'torn', { spd: .05, atk: .02 }, 'รับลมได้ทุกทิศ ยกเว้นทิศกลับบ้าน'),
  letterk: CP('Unsent Letter Cape', 4, 62, 20, 0, SKS[17], '#f4e8d0', '#c8433a', 'stripe', { mpr: .35, cdr: .03 }, 'ลายมือบนผ้าเปลี่ยนไปตามคนที่อ่าน'), eclk: CP('Corona Cape', 5, 84, 28, 0, SKS[18], '#2a1848', '#ffa53a', 'flame', { atk: .06, hp: .04 }, 'ชายผ้าเป็นเปลวที่ขอบสุริยุปราคา'),
  sunset: CP('First Sunset Cape', 5, 91, 32, 0, 'เนื้อเรื่องบทที่ 2: ใครขโมยฝน', '#e8785a', '#ffe0a0', 'star', { atk: .06, spd: .04, hp: .05 }, 'ทอจากเย็นวันแรกในรอบสามร้อยปี'),
});
Object.assign(CHARMS, {
  honeyc: CH('Cloud Honey Jar', 3, 39, { heal: .12, hp: .05 }, 0, SKS[15], 'heart', 'หวานเหมือนตอนฝนเพิ่งหยุด'), windkey: CH('Wind-Up Key', 3, 51, { spd: .06, crit: .04 }, 0, SKS[16], 'gear', 'ไขแล้วหัวใจเดินตรงเวลา'),
  waxc: CH('Unbroken Wax Seal', 4, 65, { cdr: .08, mpr: .5 }, 0, SKS[17], 'star', 'ไม่มีใครกล้าเปิดดูว่าข้างในเขียนอะไร'), coronac: CH('Corona Ring', 5, 87, { atk: .1, hp: .06 }, 0, SKS[18], 'bolt', 'แหวนไฟที่ใส่แล้วไม่ร้อน'),
});
Object.assign(WSKIN, {
  skfruit: { n: 'Starfruit Harvest', price: 0, src: SKS[15], c: '#ff9a7a', m: '#fff0dc', o: 'star', d: 'ฟันแต่ละทีมีผลไม้ดาวร่วงลงมา' }, skwind: { n: 'Clockwork Gale', price: 0, src: SKS[16], c: '#8ff0ff', m: '#c8844a', o: 'star', d: 'เฟืองในด้ามหมุนตามจังหวะก้าว' },
  skink: { n: 'Wet Ink', price: 0, src: SKS[17], c: '#5a7aff', m: '#241c3a', o: 'petal', d: 'เขียนชื่อศัตรูลงบนอากาศก่อนฟัน' }, sksun: { n: 'Black Sun', price: 0, src: SKS[18], c: '#ffa53a', m: '#1a1030', o: 'flame', d: 'คมดาบเป็นขอบของสุริยุปราคา' },
});
// อาวุธประจำแมพ (ดัชนี 20-23) แต่ละแมพมีโบนัสไม่เหมือนกัน
const SKW0 = WT.length;
WT.push(
  { lv: 42, atk: 101, r: 3, price: 0, src: SKS[15], m: { heal: .06, hp: .04 }, look: { v: 4, c: '#ff9a8a', m: '#c8e08a', o: 'fruit' } },
  { lv: 54, atk: 131, r: 4, price: 0, src: SKS[16], m: { spd: .04, crit: .04 }, look: { v: 6, c: '#8ff0ff', m: '#c8844a', o: 'prop' } },
  { lv: 68, atk: 166, r: 4, price: 0, src: SKS[17], m: { cdr: .05, mpr: .3 }, look: { v: 5, c: '#ff6a5a', m: '#fff0d8', o: 'mail' } },
  { lv: 90, atk: 231, r: 5, price: 0, src: SKS[18], m: { atk: .05, crit: .04 }, look: { v: 7, c: '#ffa53a', m: '#3a2560', o: 'ecl' } });
for (const [k, w] of Object.entries({
  aegis: ['Orchard Gate', 'Airship Hull', 'Mailbox Door', 'Eclipse Rampart'], magepunk: ['Fruit Punchers', 'Propeller Fists', 'Stamp Fists', 'Corona Fists'], wizard: ['Starfruit Branch', 'Weathervane Staff', 'Great Quill', 'Sleeping Sun'],
  witch: ['Harvest Broom', 'Airship Rudder', 'Airmail Broom', 'Solar Flare Broom'], priest: ['Honeybead Rosary', 'Rivet Rosary', 'Wax Seal Rosary', 'Prayer to the Sun'], technomancer: ['Fruit Picker', 'Rustwing Wrench', 'Sorting Arm', 'Sun Engine'],
  runeblade: ['Pruning Blade', 'Propeller Blade', 'Letter Opener', 'Black Sun Blade'], necro: ['Orchard Sickle', 'Mast Scythe', 'Last Postscript', 'Harvest of Noon'], hexslinger: ['Seed Shooter', 'Flare Gun', 'Stamp Gun', 'Twin Eclipse'],
  chrono: ['Ripening Clock', 'Wind-Up Heart', 'Delivery Deadline', 'Stopped Noon'], alchemist: ['Nectar Flask', 'Boiler Flask', 'Ink Bottle', 'Bottled Dusk'], synthbard: ['Peel Guitar', 'Turbine Guitar', 'Postcard Guitar', 'Corona Guitar'], druid: ['Mother Branch', 'Windmill Sapling', 'Paper Tree', 'Shadow Bloom'],
})) CLASSES[k].w.push(...w);
// ร้านแลกของประจำแมพแบบ AQW: [ชนิด, รหัส, เครดิต, [[มอน, จำนวน], ...]]
const SKSH = {
  15: [['hat', 'fruitcrown', 4000, [['plumbird', 12]]], ['cape', 'cloudk', 6000, [['nimbee', 14]]], ['charm', 'honeyc', 7000, [['nimbee', 10], ['citron', 8]]], ['outfit', 'orchard', 9000, [['plumbird', 14], ['citron', 12]]], ['wep', SKW0, 14000, [['plumbird', 16], ['nimbee', 16], ['nectaria', 1]]], ['skin', 'skfruit', 12000, [['citron', 14], ['nectaria', 2]]], ['pet', 'cloudlamb', 20000, [['nimbee', 20], ['nectaria', 3]]]],
  16: [['hat', 'aviator', 8000, [['propbot', 12]]], ['cape', 'sailk', 11000, [['skypirate', 14]]], ['charm', 'windkey', 13000, [['propbot', 10], ['boilcrab', 8]]], ['outfit', 'aeronaut', 18000, [['skypirate', 14], ['boilcrab', 12]]], ['wep', SKW0 + 1, 26000, [['propbot', 16], ['skypirate', 16], ['rustwing', 1]]], ['skin', 'skwind', 22000, [['boilcrab', 14], ['rustwing', 2]]], ['pet', 'tindragon', 36000, [['propbot', 20], ['rustwing', 3]]]],
  17: [['hat', 'mailcap', 16000, [['letterling', 12]]], ['cape', 'letterk', 22000, [['letterling', 14]]], ['charm', 'waxc', 26000, [['stamper', 10], ['inkblot', 8]]], ['outfit', 'courier', 36000, [['stamper', 14], ['inkblot', 12]]], ['wep', SKW0 + 2, 52000, [['letterling', 16], ['stamper', 16], ['postmaster', 1]]], ['skin', 'skink', 40000, [['inkblot', 16], ['postmaster', 2]]], ['pet', 'mailowl', 65000, [['letterling', 20], ['postmaster', 3]]]],
  18: [['hat', 'eclcrown', 40000, [['eclknight', 14]]], ['cape', 'eclk', 55000, [['duskjackal', 14]]], ['charm', 'coronac', 60000, [['sunidol', 12], ['duskjackal', 8]]], ['outfit', 'eclipse', 90000, [['eclknight', 16], ['sunidol', 14]]], ['wep', SKW0 + 3, 130000, [['eclknight', 18], ['duskjackal', 18], ['solarion', 2]]], ['skin', 'sksun', 90000, [['sunidol', 16], ['solarion', 2]]], ['pet', 'suncub', 150000, [['duskjackal', 24], ['solarion', 4]]]],
};
// ---------- ชาวเมือง as = เปิดร้านแบบเดียวกับเมืองแรก ----------
{ const N = (id, as, n, role, dx, dz, look) => ({ id, as, n, role, x: 757 + dx * .94, z: 450 + dz * .94, look, t2: 1 });
  NPCS.push(
    N('s_smith', 'smith', 'ช่างปีกเหล็ก', 'อาวุธ / สกิน / ตีบวก', -24.6, -22.2, LK('f', 'bob', '#ff8d3a', '#cf9468', '#2fa36b', { b: 'jacket', c1: '#c8604a', c2: '#ffe0a0', c3: '#4a4a6a' }, 'goggles', { wp: 'wrench', wc: '#ffb25e' })),
    N('s_tailor', 'tailor', 'ปุยนุ่น', 'ชุดและหมวก', -11.8, -29, LK('f', 'drill', '#ffb8dc', '#ffe6d3', '#8a45d8', { b: 'dress', c1: '#ff9ac8', c2: '#fff4ec', c3: '#8a4a7a' }, 'bow')),
    N('s_moon', 'moon', 'แม่หมอเที่ยงวัน', 'เครื่องราง', 11.8, -29, LK('f', 'hime', '#2b2430', '#cf9468', '#d18a1e', { b: 'thai', c1: '#8a5ac8', c2: '#ffe08a', c3: '#3a2560' }, 'flower')),
    N('s_salon', 'salon', 'พี่ลอน', 'แต่งตัวละคร / พาหนะ', 24.6, -22.2, LK('m', 'wavy', '#8ad8ff', '#fbd3b4', '#c23a5e', { b: 'idol', c1: '#ffffff', c2: '#ff9ac0', c3: '#5a4a8a' }, 'none', { wp: 'wrench', wc: '#ffd75a' })),
    N('s_bank', 'bank', 'ท่านเหรียญ', 'ฝาก-ถอนของ', 34, 0, LK('m', 'slick', '#e9e6f2', '#eab88f', '#3a2a3c', { b: 'coat', c1: '#c8902a', c2: '#fff0b8', c3: '#4a3020' }, 'none')),
    N('s_chef', 'chef', 'เชฟไอน้ำ', 'ราเมนเมฆ', 24.6, 22.2, LK('m', 'topknot', '#2b2430', '#eab88f', '#c23a5e', { b: 'kimono', c1: '#c8483f', c2: '#ffe2a0', c3: '#5a2420' }, 'none')),
    N('s_load', 'load', 'น้องบัฟเฟอร์', 'คาเฟ่แมวเมฆ', 11.8, 29, LK('f', 'puff', '#fff0dc', '#ffe6d3', '#35c9c4', { b: 'idol', c1: '#ffd0a8', c2: '#ffffff', c3: '#ff9ab0' }, 'ears')),
    N('s_trainer', 'trainer', 'ครูประจำสาย', 'สอนสกิล / จุติ', -11.8, 29, null),
    N('s_pot', 'pot', 'หมอขวด', 'ขายยา / รับซื้อวัตถุดิบ', -24.6, 22.2, LK('m', 'curly', '#5fbf5a', '#ffe6d3', '#2fa36b', { b: 'coat', c1: '#f4fff4', c2: '#4fc88a', c3: '#2f6a5a' }, 'none')),
    N('s_board', 'board', 'พี่หมุด', 'ใบล่าค่าหัว (ทำซ้ำได้)', -34, 0, LK('m', 'spiky', '#4a7bf0', '#a56b45', '#2f6fd6', { b: 'jacket', c1: '#3fa0b8', c2: '#fff0dc', c3: '#2a3a5a' }, 'phones')),
    N('warp2', 'warp', 'น้องพราย', 'วาร์ปไปทุกที่', 9, 13, LK('f', 'twin', '#ffd27a', '#ffe6d3', '#d18a1e', { b: 'robe', c1: '#fff4e2', c2: '#ffb84a', c3: '#c8604a', cape: '#ffd98a' }, 'halo', { wp: 'staff', wc: '#ffd27a' })),
    N('sunny', 0, 'นายกแดดจ้า', 'นายกเทศมนตรีเมืองเหนือเมฆ', 0, -56, LK('f', 'long', '#ffe08a', '#cf9468', '#d18a1e', { b: 'robe', c1: '#fff8ea', c2: '#ffb84a', c3: '#3fa0b8', cape: '#4fa8c8', bk: 'halo' }, 'crown', { wp: 'staff', wc: '#ffd27a' })),
    N('ticket', 0, 'นายตรวจสุดสาย', 'พนักงานรถไฟผีสถานีปลายทาง', -5, 69, LK('m', 'short', '#c9c2d6', '#b9a7e6', '#3a2a3c', { b: 'coat', c1: '#2f7f8f', c2: '#ffd27a', c3: '#1c3a44' }, 'station')));
  const Z = (id, zi, n, role, dx, dz, look) => ({ id, n, role, x: ZONES[zi].x + dx, z: ZONES[zi].z + dz, look, mg: zi });
  NPCS.push(
    Z('orla', 15, 'โอลา', 'คนสวนรุ่นสุดท้าย / ร้านแลกของ', 62, 22, LK('f', 'braid', '#c98a3c', '#a56b45', '#2fa36b', { b: 'dress', c1: '#fff0dc', c2: '#ff9a8a', c3: '#7aa85a' }, 'fruitcrown')),
    Z('gusto', 16, 'กัสโต', 'คนเฝ้าซากเรือ / ร้านแลกของ', -62, 22, LK('m', 'dread', '#6b4128', '#70452e', '#35c9c4', { b: 'jacket', c1: '#8a5236', c2: '#ffc86a', c3: '#33506a' }, 'aviator', { wp: 'wrench', wc: '#8ff0ff' })),
    Z('penny', 17, 'เพนนี', 'เสมียนที่ไม่ยอมลาออก / ร้านแลกของ', 62, -22, LK('f', 'bob', '#2b2430', '#ffe6d3', '#c23a5e', { b: 'coat', c1: '#2f4a8a', c2: '#ffe0a0', c3: '#c8433a' }, 'mailcap')),
    Z('nox', 18, 'น็อกซ์', 'นักบวชที่เลิกสวด / ร้านแลกของ', -62, -22, LK('m', 'long', '#e9e6f2', '#4a2f24', '#ff4a3a', { b: 'robe', c1: '#3a2560', c2: '#ffb03a', c3: '#1a1030', cape: '#5a3a7a' }, 'none', { wp: 'staff', wc: '#ffa53a' })));
}
// ---------- เนื้อเรื่องบทที่ 2: ใครขโมยฝน (sc1-12 ต่อกันเป็นลูกโซ่) + เควสรองประจำแมพ ----------
{ const S = (pre, fr, q) => Object.assign(q, { ch: 2, pre, fr });
  SIDES.push(
    S(0, 'rang', Qz('sc1', 'ตั๋วใบที่ไม่มีวันหมดอายุ', 35, 'sunny', 'talk', 0, 0, 'รถไฟผีเปิดสายใหม่แล้ว ปลายทางอยู่เหนือเมฆ ขึ้นรถที่ชุมทางรถไฟผี แล้วไปหานายกแดดจ้า', 'ยินดีต้อนรับสู่เซเลสเทีย เมืองที่แดดไม่เคยหมด สวยใช่ไหม แต่ฉันจะบอกความลับ ที่นี่ไม่มีฝนมาสามร้อยปีแล้ว และปีนี้ น้ำค้างก็เริ่มหาย', { g: 9000, x: .6, core: 3 })),
    S('sc1', 'sunny', Qz('sc2', 'สวนที่ลืมรสน้ำ', 36, 'orla', 'kill', 'nimbee', 12, 'ปราบ Nimbus Bee ที่ดูดน้ำค้างจนใบไม้เหี่ยว แล้วไปหาโอลาในสวนผลไม้บนเมฆ', 'ผึ้งพวกนี้เคยกินแค่น้ำหวาน เดี๋ยวนี้กินน้ำค้างหมดทั้งสวน มันกระหายเหมือนพวกเรานั่นแหละ', { g: 10000, x: .9, core: 3 })),
    S('sc2', 'orla', Qz('sc3', 'น้ำผลไม้แก้วสุดท้าย', 40, 'orla', 'mat', 'citron', 10, 'เก็บ Sour Peel จาก Grumpy Citron มาคั้นรดต้นแม่', 'ต้นแม่ผลิใบใหม่หนึ่งใบ ใบเดียวก็ยังดี ขอบใจนะ', { g: 12000, x: .9, hp: 12 })),
    S('sc3', 'orla', Object.assign(Qz('sc4', 'ราชินีที่กระหาย', 43, 'orla', 'kill', 'nectaria', 1, 'ล้ม Queen Nectaria ในรังกลางเมฆ แล้วถามว่าใครเอาฝนไป', 'เธอบอกว่าเห็นเรือเหาะลำหนึ่งมาลากเมฆฝนไปทุกคืน เรือลำนั้นควรตายไปนานแล้ว', { g: 26000, x: 1.2, core: 8 }), { big: 1 })),
    S('sc4', 'orla', Qz('sc5', 'เรือที่ลากเมฆ', 48, 'gusto', 'kill', 'skypirate', 14, 'ปราบ Rust Pirate ในสุสานเรือเหาะ แล้วเอาข่าวไปบอกกัสโต', 'โซ่ที่เท้าพวกมันเปียก ฉันอยู่ที่นี่ยี่สิบปี ไม่เคยเห็นอะไรเปียกเลย', { g: 16000, x: .9, core: 4 })),
    S('sc5', 'gusto', Object.assign(Qz('sc6', 'กัปตันของเรือที่ตายแล้ว', 55, 'gusto', 'kill', 'rustwing', 1, 'ล้ม Captain Rustwing แล้วค้นหาคนที่จ้างเขา', 'ในกระเป๋ามีแต่จดหมายจ้างงาน ไม่มีชื่อผู้ส่ง มีแค่รอยไหม้รูปนิ้วมือ เพนนีที่ไปรษณีย์น่าจะอ่านออก', { g: 42000, x: 1.2, core: 9 }), { big: 1 })),
    S('sc6', 'gusto', Qz('sc7', 'จดหมายไม่มีผู้ส่ง', 60, 'penny', 'kill', 'letterling', 14, 'ปราบ Ghost Letter ที่ไปรษณีย์ร้าง แล้วเอาจดหมายจ้างไปให้เพนนีดู', 'จดหมายแบบนี้มีเป็นพันฉบับ ทุกฉบับเขียนว่า "ขอฝนให้ฉันหน่อย ฉันร้อน" ไม่มีใครเคยตอบเลย', { g: 26000, x: .9, core: 5 })),
    S('sc7', 'penny', Qz('sc8', 'หมึกที่ยังไม่แห้ง', 66, 'penny', 'mat', 'inkblot', 12, 'เก็บ Living Ink จาก Ink Blot มาเทียบกับลายมือในจดหมาย', 'หมึกเดือดอยู่ตลอดเวลา คนเขียนต้องร้อนมาก ร้อนแบบที่ไม่มีคนไหนทนได้', { g: 30000, x: .9, mp: 14 })),
    S('sc8', 'penny', Object.assign(Qz('sc9', 'คนที่ซ่อนจดหมาย', 69, 'penny', 'kill', 'postmaster', 1, 'ล้ม The Dead Postmaster แล้วเปิดตู้จดหมายใบที่เขาเฝ้ามาทั้งชีวิต', 'เขาซ่อนไว้เพราะสงสาร จ่าหน้าผู้ส่งเขียนว่า... "ดวงอาทิตย์"', { g: 70000, x: 1.2, core: 10 }), { big: 1 })),
    S('sc9', 'penny', Qz('sc10', 'คำขอพรเมื่อสามร้อยปีก่อน', 72, 'sunny', 'talk', 0, 0, 'กลับไปถามนายกแดดจ้าว่าเมืองนี้เคยขออะไรไว้', 'ฉันอายที่จะบอก บรรพบุรุษเราขอให้แดดออกตลอดไป แล้วเธอก็รับปาก เธอไม่ได้ตกอีกเลยตั้งแต่วันนั้น ไม่ได้นอนเลยสักคืน', { g: 24000, x: .7 })),
    S('sc10', 'sunny', Qz('sc11', 'ผู้เฝ้าแสง', 82, 'nox', 'kill', 'eclknight', 16, 'ฝ่า Eclipse Knight ในวิหารตะวันดับ ไปหาน็อกซ์', 'อัศวินพวกนี้ไม่ได้กันคนเข้า มันกันไม่ให้เธอออกไปนอน ฉันเลิกสวดวันที่รู้เรื่องนี้', { g: 60000, x: 1, core: 10 })),
    S('sc11', 'nox', Object.assign(Qz('sc12', 'พระอาทิตย์ตกครั้งแรก', 91, 'nox', 'kill', 'solarion', 1, 'สู้กับ Solarion จนเธอยอมหลับตา', 'ดูสิ... ท้องฟ้าเป็นสีส้ม ไม่มีใครในเมืองนี้เคยเห็นมาก่อน แล้วได้ยินไหม ฝนเม็ดแรกตกลงบนหลังคาแล้ว ไม่มีใครขโมยฝนไป มีแค่คนเหนื่อยคนหนึ่งที่ไม่กล้าบอกว่าขอพักบ้าง', { g: 260000, x: 1.8, core: 20, cape: 'sunset' }), { big: 1 })),
    Qz('sy1', 'นกที่ปลอมตัวเป็นลูกพลัม', 35, 'orla', 'kill', 'plumbird', 12, 'ปราบ Plumbird ที่ปลอมเป็นผลไม้บนกิ่ง', 'เมื่อวานฉันกัดไปลูกหนึ่ง มันกัดกลับ', { g: 7000, x: .8, core: 2 }), Qz('sy2', 'ราชาพลัมแห่งสวนเก่า', 42, 'orla', 'kill', 'plumking', 1, 'ล้ม Old King Plum ที่เดินอยู่ในสวนผลไม้บนเมฆ', 'เขาหวงสวนมากกว่าฉันอีก ฉันจะเก็บมงกุฎใบไม้ไว้ให้เขา', { g: 18000, x: 1, core: 6 }),
    Qz('sy3', 'ใบพัดเบอร์เจ็ด', 46, 'gusto', 'mat', 'propbot', 12, 'เก็บ Bent Propeller จาก Propeller Drone', 'เอาไปดัดใหม่ก็ใช้ได้ เรือลำหน้าอาจจะลอยได้จริง ๆ ก็ได้', { g: 13000, x: .8, core: 3 }), Qz('sy4', 'หม้อน้ำเดินได้', 52, 'gusto', 'kill', 'boilcrab', 12, 'ปราบ Boiler Crab', 'ฉันแค่อยากได้น้ำร้อนชงกาแฟ ไม่ได้อยากได้ก้าม', { g: 15000, x: .8, hp: 14 }), Qz('sy5', 'ต้นหนที่ไม่เคยหลงทาง', 54, 'gusto', 'kill', 'firstmate', 1, 'ล้ม First Mate Gale ในสุสานเรือเหาะ', 'เข็มทิศของเขายังชี้กลับบ้านอยู่เลย', { g: 34000, x: 1, core: 8 }),
    Qz('sy6', 'ตราประทับอารมณ์เสีย', 63, 'penny', 'kill', 'stamper', 14, 'ปราบ Angry Stamp', 'มันประทับคำว่า "ปฏิเสธ" ใส่หน้าผากฉันสามรอบแล้ว', { g: 24000, x: .8, core: 5 }), Qz('sy7', 'จดหมายลงทะเบียน', 68, 'penny', 'kill', 'regmail', 1, 'ล้ม Registered Mail ในไปรษณีย์ร้าง', 'ในที่สุดก็มีคนเซ็นรับสักที ฉันรอมาหกสิบปี', { g: 52000, x: 1, core: 10 }),
    Qz('sy8', 'รูปปั้นที่ร้าวข้างใน', 84, 'nox', 'mat', 'sunidol', 14, 'เก็บ Idol Shard จาก Cracked Sun Idol', 'เราปั้นหน้าเธอให้ยิ้มทุกตัว ไม่มีใครถามเธอสักคำ', { g: 48000, x: .8, core: 8 }), Qz('sy9', 'ฝูงที่ล่าตอนพลบค่ำ', 88, 'nox', 'kill', 'duskjackal', 16, 'ล่า Dusk Jackal', 'พวกมันรอเวลาพลบค่ำมาสามร้อยปี เกือบได้เห็นแล้วเชียว', { g: 56000, x: .8, mp: 16 }), Qz('sy10', 'เทวรูปองค์สุดท้าย', 90, 'nox', 'kill', 'highidol', 1, 'ล้ม High Idol Umbra ในวิหารตะวันดับ', 'ตอนมันแตก ข้างในมีเตียงเล็ก ๆ อยู่หลังหนึ่ง มีคนเตรียมไว้ให้เธอตั้งแต่แรก', { g: 120000, x: 1, core: 16 }));
}
Object.assign(RCD.out, { 14: 'warp2', 15: 'orla', 16: 'gusto', 17: 'penny', 18: 'nox' });
Object.assign(RCD.lines, { sunny: 'แดดดีทุกวันใช่ไหมล่ะ... บางทีฉันก็อยากเห็นเงาของก้อนเมฆบ้าง', ticket: 'สถานีนี้ไม่เคยมีในตาราง แต่รถไฟก็มาถึงทุกคืน จะกลับชุมทางก็เดินขึ้นชานชาลาได้เลย', orla: 'ผลที่เรืองแสงกินได้ ผลที่มองกลับมาอย่ากิน', gusto: 'เรือทุกลำที่นี่เคยลอยได้ ฉันก็เหมือนกัน', penny: 'จดหมายถึงคุณเหรอ... ยังไม่มี แต่ฉันจะหาให้นะ', nox: 'เบาเสียงหน่อย เธอเกือบจะหลับแล้ว', warp2: 'อยากลงไปข้างล่าง หรืออยากไปต่อข้างบน บอกมาเลย' });
Object.assign(RCD.lore, {
  14: ['ป้ายต้อนรับ: "เมืองที่แดดออก 109,500 วันติดต่อกัน"', 'ร่มคันหนึ่งในตู้โชว์ ป้ายเขียนว่า "วัตถุโบราณ ไม่ทราบวิธีใช้"', 'สมุดวาดเขียนเด็ก: "หนูวาดฝน ครูบอกว่าหนูวาดผิด"', 'ตารางรถไฟ ช่องเวลามาถึงเขียนว่า "เมื่อมีคนต้องการ"'],
  15: ['ป้ายไม้: "ห้ามรดน้ำ (เพราะไม่มีน้ำ)"', 'สมุดคนสวน: "ปีนี้เก็บได้ 40 ดวง ปีก่อนเก็บได้ 4,000"', 'ตะกร้าใบเล็ก ข้างในมีเมล็ดหนึ่งเม็ดกับโน้ต "ปลูกตอนฝนตกนะ"', 'รอยสลักบนต้นแม่: "คุณยายเล่าว่าฝนมีกลิ่น"'],
  16: ['ล็อกบุ๊กเรือเหาะ: "วันที่ 212 กัปตันบอกว่าเห็นบ้านแล้ว มันคือเมฆรูปบ้าน"', 'ชุดนักบินแขวนไว้เรียบร้อย ในกระเป๋ามีตั๋วรถไฟขากลับ', 'ตะปูเรียงเป็นตัวหนังสือ: "ยังลอยได้ ถ้ามีใครผลัก"', 'ใบสั่งงาน: "ลากเมฆฝน 1 ก้อน ไปส่งที่วิหาร จ่ายเป็นแสงแดด"'],
  17: ['โปสการ์ด: "ที่นี่แดดดีทุกวัน ฉันเบื่อจนอยากร้องไห้"', 'ตู้หมายเลข 300 มีจดหมายอัดแน่น จ่าหน้าถึง "ใครก็ได้"', 'บันทึกนายไปรษณีย์: "ถ้าฉันส่งจดหมายพวกนี้ คนทั้งเมืองจะเกลียดตัวเอง ฉันเลยไม่ส่ง"', 'จดหมายถึงคุณ: "ถ้าอ่านอยู่ แปลว่ามาถึงแล้ว ขอบใจที่มานะ"'],
  18: ['จารึกคำขอพร: "ขอให้แดดออกตลอดไป" ข้างล่างมีรอยน้ำตาไหม้', 'คัมภีร์น็อกซ์ หน้าสุดท้ายขีดทิ้ง เขียนใหม่ว่า "ให้เธอนอนเถอะ"', 'นาฬิกาแดดที่เงาไม่ขยับมาสามร้อยปี', 'หมอนใบหนึ่งปักด้วยด้ายทอง ยังไม่เคยมีใครใช้'] });
RCD.mood.push('#d8b6a4', '#d4c4a0', '#c49a80', '#a29cc8', '#5c2c58'); RCD.hem.push('#fff0dc', '#fff4e0', '#ffe8d0', '#f0f0ff', '#e0c0e8'); RCD.song.push('skyw', 'plum', 'sailor', 'swan', 'duskt');
// ================= ของเฉพาะบอสโลกและบอสดันเจี้ยน: ได้จากการล้มบอสตัวนั้นเท่านั้น =================
const EXS = b => 'บอสโลก: ' + b, EXG = b => 'ดันเจี้ยนเตาหลอมแก่น: ' + b;
Object.assign(HATS, {
  xfoxh: HT('Ninth Tail Mask', 3, 20, 13, 0, EXS('Kitsura'), 'xfox', 'หางที่เก้าหายไป เพราะมันมาอยู่บนหัวคุณ'), xgolemh: HT('Foreman Furnace Helm', 3, 22, 14, 0, EXS('Colossus'), 'xgolem', 'ปล่องยังร้อน อย่าเอามือไปอัง'),
  xmothh: HT('Dead Light Antennae', 3, 24, 14, 0, EXS('Lumen'), 'xmoth', 'ได้ยินเสียงหลอดไฟที่ดับไปแล้ว'), xwhaleh: HT('Storm Whale Hood', 3, 26, 15, 0, EXS('Nimbus'), 'xwhale', 'พ่นน้ำขึ้นฟ้า แล้วฟ้าก็พ่นกลับ'),
  xumbh: HT('Broken Umbrella Hat', 3, 14, 9, 0, EXG('นางพญาร่มร้อยคัน'), 'xumb', 'กันฝนได้ทุกหยด ยกเว้นหยดที่ตกใส่'), xinkh: HT('Spilled Ink Crown', 3, 16, 10, 0, EXG('จิตรกรไร้หน้า'), 'xink', 'ขนนกเขียนชื่อเจ้าของใหม่เองแล้ว'), xclockh: HT('Stopped Clock Hat', 3, 18, 11, 0, EXG('อัศวินนาฬิกาถอยหลัง'), 'xclock', 'ตรงเวลาวันละสองครั้ง'),
});
Object.assign(CAPES, {
  xfoxk: CP('Drowned Moon Mantle', 4, 32, 19, 0, EXS('Kitsura'), '#dfe6ff', '#8fb8ff', 'feather', { crit: .05, spd: .04 }, 'เปียกตลอดเวลา แต่ไม่เคยหนัก'), xgolemk: CP('Rusted Rain Banner', 4, 34, 21, 0, EXS('Colossus'), '#8a4a34', '#ffb03a', 'torn', { hp: .07, def: .03 }, 'ธงของโรงงานที่ไม่มีวันเลิกงาน'),
  xmothk: CP('Queen Dust Wings', 4, 36, 20, 0, EXS('Lumen'), '#f4e0c0', '#6a3a7a', 'mirror', { mpr: .4, cdr: .04 }, 'สะบัดทีหนึ่ง ไฟทั้งถนนกะพริบ'), xwhalek: CP('Thunderhead Cape', 4, 38, 22, 0, EXS('Nimbus'), '#3f6ab0', '#8ff0ff', 'wave', { atk: .05, hp: .03 }, 'ข้างในมีพายุลูกเล็กกำลังโต'),
  xumbk: CP('Upside-Down Rain', 4, 20, 13, 0, EXG('นางพญาร่มร้อยคัน'), '#5a4a9a', '#8fe0ff', 'stripe', { spd: .04, hp: .03 }, 'หยดน้ำบนผ้าไหลขึ้นไปหาคอเสื้อ'), xinkk: CP('Unfinished Page', 4, 22, 14, 0, EXG('จิตรกรไร้หน้า'), '#241a3e', '#6a8aff', 'leaf', { cdr: .04, atk: .02 }, 'บรรทัดสุดท้ายเว้นไว้ให้คุณเขียน'), xclockk: CP('Thirteenth Hour', 4, 24, 15, 0, EXG('อัศวินนาฬิกาถอยหลัง'), '#5a3f6a', '#e8b64a', 'star', { crit: .04, spd: .02 }, 'มีชั่วโมงหนึ่งที่ไม่มีใครนับ'),
});
Object.assign(WSKIN, {
  xfoxs: { n: 'Foxfire Moon', r: 5, price: 0, src: EXS('Kitsura'), c: '#8fc8ff', m: '#f4f2ff', o: 'flame', d: 'ไฟจิ้งจอกสีน้ำเงินที่ไหม้ได้แม้อยู่ใต้น้ำ' }, xgolems: { n: 'Molten Gearheart', r: 5, price: 0, src: EXS('Colossus'), c: '#ff7a2a', m: '#5a4a5a', o: 'flame', d: 'หัวใจเฟืองที่ยังหลอมไม่เสร็จ' },
  xmoths: { n: 'Thousand Lamps', r: 5, price: 0, src: EXS('Lumen'), c: '#ffd87a', m: '#4a2f5a', o: 'star', d: 'ไฟพันดวงที่เลือกมาอยู่กับคุณแทน' }, xwhales: { n: 'Eye of the Storm', r: 5, price: 0, src: EXS('Nimbus'), c: '#8ff0ff', m: '#2a4a88', o: 'star', d: 'เงียบที่สุดตรงกลาง ดังที่สุดตรงคม' },
});
const EXD = { wb_fox: [['o', 'kabuto'], ['h', 'kabutoh'], ['h', 'xfoxh'], ['k', 'xfoxk'], ['s', 'xfoxs']], wb_golem: [['o', 'stormk'], ['h', 'warhelm'], ['h', 'xgolemh'], ['k', 'xgolemk'], ['s', 'xgolems']], wb_moth: [['o', 'countr'], ['h', 'counth'], ['h', 'xmothh'], ['k', 'xmothk'], ['s', 'xmoths']], whale: [['o', 'jarl'], ['h', 'vikingh'], ['h', 'xwhaleh'], ['k', 'xwhalek'], ['s', 'xwhales']], tb_umb: [['h', 'xumbh'], ['k', 'xumbk']], tb_ink: [['h', 'xinkh'], ['k', 'xinkk']], tb_clock: [['h', 'xclockh'], ['k', 'xclockk']] };
for (const L of Object.values(EXD)) for (const [t, k] of L) ({ o: OUTFITS, h: HATS, k: CAPES, s: WSKIN })[t][k].ex = 1;
// ราคาอาวุธ ชุด หมวก ผ้าคลุม เครื่องราง และสกินอาวุธ ขึ้นเท่าตัวทุกร้าน (พาหนะ ทรงผม และยาคงเดิม)
for (const A of [WT, ...[OUTFITS, HATS, CAPES, CHARMS, WSKIN].map(Object.values)]) for (const o of A) if (o.price) o.price *= 2;
for (const L of Object.values(SKSH)) for (const e of L) if (e[0] !== 'pet') e[2] *= 2;

// ของเฉพาะปฏิทินล็อกอินรายวัน
const DLS = 'ล็อกอินรายวัน';
HATS.dlhat = HT('First Light Cloud', 4, 1, 12, 0, DLS, 'dawn', 'เมฆก้อนแรกของเช้า มาถึงก่อนคุณทุกวัน');
CAPES.dlcape = CP('Twenty-Eight Mornings', 5, 1, 18, 0, DLS, '#ffb8a0', '#fff2c0', 'star', { atk: .04, hp: .04, spd: .03 }, 'ทุกเช้าที่คุณกลับมา ถูกเย็บไว้ตรงชายผ้าทีละแถว');
CHARMS.dlcharm = CH('Morning Dew Bell', 4, 1, { exp: .06, spd: .04 }, 0, DLS, 'star', 'เคาะครั้งเดียว ทั้งเมืองลืมตาพร้อมกัน');
WSKIN.dlskin = { n: 'Daybreaker', price: 0, src: DLS, c: '#ffc24a', c2: '#ff8a8a', m: '#fff0dc', f: 1, o: 'star', dc: 'holy', d: 'แสงแรกของวันถูกตีเป็นคมอาวุธ' };
OUTFITS.dlcoat = O('First Light Regalia', 5, 1, 26, 0, DLS, { b: 'seraph', c1: '#fff4e4', c2: '#ffb83a', c3: '#ff8a8a', bk: 'dawnw' }, 'ปีกแสงกางเองเมื่อฟ้าสว่าง ถึงข้างนอกฝนจะยังตก');
MTS.dawnd = MT_('Dawn Pegasus', 5, 0, DLS, 6.4, ['#ffc24a', '#ff9a8a'], 'วิ่งนำหน้าพระอาทิตย์อยู่หนึ่งก้าวเสมอ');
// บ้านของผู้เล่น: ห้องสุดท้ายเสมอ ตัวบ้านสร้างใหม่ทุกครั้งที่เข้า (p9h_house.js)
ROOMS.push({ id: 'home', n: 'บ้านของเรา', x: 704, z: 200, w: 44, d: 48, hm: 1 });
// ร้านเดินเข้าได้ของเมืองเหนือเมฆ (ต่อท้ายเสมอ เลขห้องเดิมต้องไม่ขยับ)
[['smith', 'โรงตีเหล็กช่างปีกเหล็ก', 16, 1.6, 2.4], ['tailor', 'ห้องเสื้อปุยนุ่น', 16, 0, 2.3], ['moon', 'หอดูดาวแม่หมอเที่ยงวัน', 14, 0, 2.4], ['salon', 'สตูดิโอพี่ลอน', 16, 0, 2.4], ['bank', 'ธนาคารท่านเหรียญ', 17, 0, 2.9], ['chef', 'ราเมนเมฆของเชฟไอน้ำ', 15, 0, 2.6], ['load', 'คาเฟ่แมวเมฆ', 15, -1, 2.3], ['trainer', 'สถาบันบนเมฆ', 16, 0, 2.5], ['pot', 'ร้านยาหมอขวด', 15, 0, 2.4], ['board', 'กิลด์นักล่าเหนือเมฆ', 16, 0, 2.4]].forEach(([id, n, w, x, z], i) => { const r = { id: 'k_' + id, n, x: i % 2 ? 728 : 680, z: -148 - (i >> 1) * 44, w, d: id === 'bank' ? 13 : 12, zn: 14 }; ROOMS.push(r); const N = NPCS.find(q => q.id === 's_' + id); N.ox = N.x; N.oz = N.z; N.x = r.x + x; N.z = r.z - r.d / 2 + z; });
