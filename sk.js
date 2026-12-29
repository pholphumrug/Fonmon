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
  sunset: CP('First Sunset Cape', 5, 91, 32, 0, 'เควสหลักเมืองเซเลสเทีย: ใครขโมยฝน', '#e8785a', '#ffe0a0', 'star', { atk: .06, spd: .04, hp: .05 }, 'ทอจากเย็นวันแรกในรอบสามร้อยปี'),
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
  ninja: ["Peach Pit Dart", "Rotor Shuriken", "Sealed Letter Knife", "Corona Fang"],
  dread: ["Orchard Splitter", "Hull Breaker", "Final Address", "Corona Executioner"],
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
const EXD = { wb_fox: [['c', 'moonp'], ['o', 'kabuto'], ['h', 'kabutoh'], ['h', 'xfoxh'], ['k', 'xfoxk'], ['s', 'xfoxs']], wb_golem: [['c', 'rusth'], ['o', 'stormk'], ['h', 'warhelm'], ['h', 'xgolemh'], ['k', 'xgolemk'], ['s', 'xgolems']], wb_moth: [['c', 'deadl'], ['o', 'countr'], ['h', 'counth'], ['h', 'xmothh'], ['k', 'xmothk'], ['s', 'xmoths']], whale: [['c', 'nimbus'], ['o', 'jarl'], ['h', 'vikingh'], ['h', 'xwhaleh'], ['k', 'xwhalek'], ['s', 'xwhales']], tb_umb: [['h', 'xumbh'], ['k', 'xumbk']], tb_ink: [['h', 'xinkh'], ['k', 'xinkk']], tb_clock: [['h', 'xclockh'], ['k', 'xclockk']] };
for (const L of Object.values(EXD)) for (const [t, k] of L) ({ o: OUTFITS, h: HATS, k: CAPES, s: WSKIN, c: CHARMS })[t][k].ex = 1;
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
// ลานกระจกจุติ: ฉากของจอตัวอย่างสกิล ต้องอยู่ท้ายสุดเสมอ
ROOMS.push({ id: 'stage', n: 'ลานกระจกจุติ', x: 704, z: -358, w: 48, d: 34, hm: 1 });
/*WDAT*/
// ================= อาวุธชุดใหญ่ VER 48: คลาสละ 27 ชิ้น (ทรงใหม่ 20 + ทรงพิเศษ 7) =================
// ช่องของแต่ละชิ้น: [เลเวล, ความหายาก, ราคา, โบนัส, ที่มา]  s = ร้าน  m = มอนสเตอร์  b = บอส  w = บอสโลก
const WX0 = WT.length, WDR = {}, WXS = [
  [3, 1, 300, 0, 's'], [8, 1, 0, 0, 'm', 'snail,sprig,acorn,shroom,bookbite,quill,inkwell'], [9, 2, 0, { hp: .03 }, 'b', 'rootking'], [12, 2, 3400, { crit: .02 }, 's'], [18, 2, 0, { spd: .02 }, 'm', 'candleimp,plant,bee,ladybot,plantx,bookred'], [19, 2, 7600, { hp: .03 }, 's'],
  [24, 3, 0, { crit: .04 }, 'b', 'fernlady'], [26, 2, 13000, { def: .03 }, 's'], [30, 3, 0, { leech: .005 }, 'm', 'rat,crab,puffer,ratx,gull,drumon,mochi,lampfishx'], [36, 3, 26000, { crit: .04 }, 's'], [38, 3, 0, { spd: .03 }, 'm', 'crow,coffin,bone,bonex,wisp,plumbird,nimbee'], [43, 4, 0, { leech: .007, crit: .02 }, 'b', 'undertaker'],
  [48, 3, 0, { cdr: .03 }, 'm', 'luggage,ghost,platclock,ghostx,gear,propbot,snowbot,penguin,skypirate'], [57, 4, 82000, { crit: .05 }, 's'], [60, 4, 0, { def: .04 }, 'm', 'prismbat,geode,golemx,urchin,sentry,letterling,stamper'], [66, 4, 130000, { mpr: .3, cdr: .04 }, 's'], [70, 4, 0, { atk: .03, hp: .03 }, 'b', 'auditor'], [74, 4, 0, { leech: .008 }, 'm', 'cctv,printer,cable,sludge,parasite,valve,moth'],
  [86, 4, 320000, { hp: .06, def: .03 }, 's'], [94, 5, 0, { cdr: .05 }, 'm', 'roomba,clerk,agent,halo,mechax,jelly,coralk,shark,jellyx'],
  [52, 4, 0, { spd: .04, atk: .02 }, 'b', 'conductor'], [84, 5, 0, { crit: .06 }, 'b', 'shadowtailor'], [96, 5, 0, { atk: .05 }, 'b', 'ceo'],
  [35, 5, 0, { crit: .05 }, 'w', 'wb_fox', 'Kitsura'], [50, 5, 0, { def: .05 }, 'w', 'wb_golem', 'Colossus'], [65, 5, 0, { mpr: .4, crit: .03 }, 'w', 'wb_moth', 'Lumen'], [80, 5, 0, { atk: .04, spd: .03 }, 'w', 'whale', 'Nimbus']];
{
  const A = [[1, 0], [6, 14], [10, 21], [16, 36], [22, 48], [28, 64], [33, 74], [40, 94], [47, 107], [54, 129], [63, 149], [70, 168], [76, 183], [80, 196], [88, 225], [98, 244]], at = l => { const i = Math.max(1, A.findIndex(a => a[0] >= l)), [a, b] = A[i - 1], [c, d] = A[i]; return b + (d - b) * (l - a) / (c - a); };
  for (const [lv, r, price, m, k, id, nm] of WXS) { const i = WT.length, w = { lv, atk: Math.round(at(lv) * (r > 4 ? 1.03 : r > 3 ? 1.015 : 1)), r, price, src: k === 's' ? 'ร้านช่างเฟือง' : k === 'w' ? `บอสโลก ${nm}` : k === 'b' ? `${MOBS[id].n} (บอส)` : `มอนสเตอร์เวล ${id.split(',').map(q => MOBS[q].lv).reduce((a, b) => [Math.min(a[0], b), Math.max(a[1], b)], [999, 0]).join('–')}`, look: { v: 6, c: '#fff', m: '#889', o: 0 }, lk: {} }; if (m) w.m = m; WT.push(w); if (k === 'm') for (const q of id.split(',')) WDR[q] = i; if (k === 'b') BWEP[id] = i; if (k === 'w') EXD[id].push(['w', i]); }
}
// ทรงพิเศษของบอส: [คำนำหน้า, ทรง 0/1, สีแสง, สีรอง, สีวัสดุ, เอฟเฟกต์]
const WXF = [['Last Train', 0, '#ffcf6a', '#5ff0e0', '#1c4a55', 'flame'], ['Shadowstitch', 1, '#ff5ab8', '#ffffff', '#2a1f3a', 'void'], ['Gilded', 0, '#ffd23a', '#ff3a4a', '#2a141c', 'holy'], ['Drowned Moon', 1, '#8fc8ff', '#fff4c8', '#e8ecff', 'ice'], ['Colossus', 0, '#ff8a3a', '#ffe08a', '#6a5a5c', 'volt'], ['Dead Light', 1, '#ffd87a', '#c08aff', '#4a2f5a', 'petal'], ['Stormwhale', 0, '#8ff0ff', '#ffffff', '#2a4a88', 'star']];
// ชื่อทรงพิเศษ 2 แบบ | ชื่อทรงใหม่ 10 แบบ | อาวุธ 20 ชิ้น: ชื่อ,ทรง,สีแสง,สีรอง,สีวัสดุ,เครื่องประดับ
const WXD = {
  ninja: ["Fuma Shuriken,Chain Sickle", "คุไนห่วง,ไซคู่,ดาวสี่แฉก,กรงเล็บโค้ง,มีดหมัด,พัดเหล็ก,ลูกดอกขนนก,จักรจันทร์คู่,เข็มเงา,คุไนยันต์ระเบิด",
    ["Practice Kunai,0,#ffd75a,#ff7a5a,#98a4b8", "Festival Fan,5,#ff7ab8,#ffe08a,#f0e4d0", "Kitchen Sai,1,#5fc8ff,#ffd75a,#c8d0e0", "Rooftop Star,2,#ffe04a,#5ff0e0,#7a88b0", "Sparrow Dart,6,#8ad8ff,#ff8a5a,#d8c8a8", "Fishhook Claw,3,#4ae8d8,#ffd75a,#5a88a0", "Firecracker Tag,9,#ff5a4a,#ffe04a,#8a94a8", "Knuckle Katar,4,#ff9a5a,#ffe08a,#a8643a", "Tailor Needles,8,#ff8ade,#c8d0ff,#d0d4e8", "Half Moon Ring,7,#ffe8a0,#8ac8ff,#6a5ab0", "Crow Feather Dart,6,#a8a0ff,#ff5a7a,#2f2c44,4", "Widow Sting Needles,8,#8affc8,#6a5a9a,#e8e0d0,flame", "Clockwork Star,2,#5ff0e0,#ff7a5a,#2f5a6a,cog", "Crimson Fan Dance,5,#ff3a6a,#ffb0c8,#4a1a34,petal", "Prism Katar,4,#8af5ff,#ff8ae8,#7a78c8,gem", "Glacier Sai,1,#8ae8ff,#ffffff,#6a90d0,ice", "Demon Seal Kunai,9,#ff3a4a,#ffd0a0,#241a2a,7", "Hydra Claw,3,#b8ff5a,#ffe04a,#3a6a4a,eye", "Eclipse Ring,7,#ffa53a,#ffe8a0,#3a2560,sun", "Heavenly Silk Kunai,0,#fff0c0,#8ae8ff,#e8ecff,shard"]],
  dread: ["Headsman's Axe,Chain Flail", "ดาบปังตอยักษ์,ดาบเปลวคลื่น,ดาบสองง่าม,ดาบฟันเลื่อย,ดาบฝาโลง,ดาบเพชฌฆาต,ดาบป้ายหลุมศพ,ดาบกอผลึก,ดาบกระดูกสันหลัง,ดาบหักวิญญาณ",
    ["Butcher Shop Special,0,#ff7a5a,#ffd75a,#b8c4d0", "Lumber Mill Saw,3,#ffb04a,#8ad86a,#a89a8a", "Campfire Wave,1,#ff8a3a,#ffe04a,#c86a4a", "Tuning Fork Blade,2,#5fc8ff,#ff8ade,#a8b0d0", "Rock Candy Blade,7,#ff8ade,#8af0ff,#b8a8e0", "Dinosaur Spine,8,#8ae86a,#ffd75a,#a87a4a", "Second Hand Sword,9,#ffe04a,#5ff0e0,#8a94a8", "Doorstop Slab,6,#8ad86a,#ffe08a,#9a9aa8", "Wide Smile,5,#ff6a8a,#ffd75a,#c8ccd8", "Cupboard Door,4,#ffd75a,#5fc8ff,#8a5a3a", "Vampire Pallbearer,4,#ff3a5a,#ffd0a0,#2a1a24,4", "Gravewarden Slab,6,#8affc8,#d0c0ff,#4a4a5a,eye", "Piston Cleaver,0,#5ff0e0,#ffd75a,#2f5a6a,cog", "Roseblood Flamberge,1,#ff4a6a,#ffb0c8,#5a1a34,petal", "Prism Colossus,7,#8af5ff,#ff8ae8,#7a78d0,gem", "Frost Giant Fork,2,#8ae8ff,#ffffff,#5a80c8,ice", "Judge of Sinners,5,#ff3a4a,#ffd0a0,#2a2030,7", "Hydra Backbone,8,#b8ff5a,#ffe04a,#3a6a4a,eye", "Sunset Ripsaw,3,#ffa53a,#ffe8a0,#6a2a3a,sun", "Oath of a Broken King,9,#fff0c0,#c08aff,#d8d0e8,shard"]],
  aegis: ['Lance,Maul', 'โล่กลมหมุดไฟ,โล่ดาวห้าแฉก,ประตูปราการ,กระดองเต่า,โล่หน้าปัด,โล่กลีบบาน,โล่เกล็ดมังกร,โล่หน้าแมว,โล่กระจกสี,โล่จันทร์เสี้ยว',
    ['Pot Lid of Destiny,0,#7de08a,#ffe08a,#c8844a', 'Turtle Buddy,3,#ffd75a,#8ad86a,#4a8a5a', 'Rootbound Door,2,#8aff9a,#ffd75a,#6a8a4a', 'Lucky Alley Cat,7,#ff8ab0,#ffb0c8,#5a5470', 'Sunny Side,5,#ffc83a,#fff0c0,#8a4a2a', 'Star Student,1,#ffe27a,#ff9ad0,#5a6ac8', "Rosaline's Window,8,#5fe08a,#ff8ade,#4a6a4a", 'Tardy Bell Guard,4,#ff7a5a,#5ff0e0,#d8b070', 'Neon Crescent,9,#5ff2ff,#ff5ab8,#4a5a98', 'Tidewyrm Scale,6,#4ae8d8,#fff0c8,#2f7a9a',
      'Graveyard Gate,2,#9aa8ff,#c8f0ff,#4a4a68,4', 'Black Cat Oath,7,#c08aff,#8a5ad0,#2a2438,star', 'Platform Clock,4,#ff5a6a,#ffd75a,#e8e0d0,cog', 'Comet Crest,1,#7ad8ff,#ffffff,#2a3a8a,ice', 'Geode Shellback,3,#ff8ae8,#a8f0ff,#6a5a9a,gem', 'Rose Window,8,#ff5a8a,#ffb04a,#f0e4d8,petal', "Attorney's Sunbloom,5,#ff4a5a,#ffe27a,#2a2030,sun", 'Venom Drake Hide,6,#b8ff5a,#ffe08a,#3a6a4a,eye', 'Moonrise Bulwark,9,#fff0a0,#8ac8ff,#8a78d8,star', 'Halo of the Last Wall,0,#fff4c0,#ffb84a,#f4f0ff,6']],
  magepunk: ['Titan Fist,Drill', 'นวมสายฟ้า,กรงเล็บ,กำปั้นคริสตัล,ลูกตุ้มหนาม,อุ้งเท้าแมว,หมัดลูกสูบ,หมัดแม่เหล็ก,หมัดหัวหมาป่า,สนับดาว,กำไลเพลิง',
    ['Training Mitts,0,#ffe27a,#ff7a5a,#d8504a', 'Stray Paws,4,#ff9ab8,#ffd0a0,#b87a4a', 'Bramble Knuckles,3,#8aff9a,#c8a05a,#6a7a3a', 'Gold Star Knuckles,8,#ffd23a,#ff8ade,#4a5ac0', 'Paper Tiger Claws,1,#fff0c8,#ff6a4a,#d89a4a', 'Steam Piston,5,#ffb04a,#5ff0e0,#a8603a', 'Thorn Queen Claws,1,#7aff8a,#ff8ade,#3a6a4a', 'Scrapyard Magnet,6,#ffe04a,#fff,#d8404a', 'Harbor Hound,7,#5ff0e0,#ffe08a,#3a6a8a', 'Amethyst Rush,2,#c08aff,#ff9ae8,#4a3a6a',
      'Grave Lynx Paws,4,#9aa8ff,#c8c0ff,#2f2a48,4', "Undertaker's Handshake,9,#8affc8,#d8ffe8,#2a2a3a,flame", 'Express Piston,5,#ff5a4a,#ffd75a,#2f6a7a,cog', 'Meteor Shower,8,#ff8a3a,#ffe27a,#2a2a5a,flame', 'Prism Breaker,2,#7af5ff,#ff8ae8,#6a7ae0,gem', 'Polar Magnet,6,#8ae8ff,#ffffff,#4a7ac8,ice', 'Red Ink Reapers,1,#ff3a4a,#ffd0d0,#2a1a24,7', 'Toxic Morningstar,3,#b8ff4a,#ffe04a,#4a5a3a,eye', 'Solar Prominence,9,#ff9a2a,#ffe27a,#7a2a2a,sun', 'Fenrir Unchained,7,#8ac8ff,#ffffff,#e8f0ff,shard']],
  wizard: ['Orrery,Grimoire', 'คทาจันทร์เสี้ยว,ไม้เท้าโคมไฟ,คทาผลึก,คทาวงโคจร,คทางู,คทาปีกนางฟ้า,คทาดาวโบว์,คทาร่ม,คทาเชิงเทียน,คทาดาวเคราะห์',
    ['Wishing Wand,6,#ffd75a,#ff8ade,#c87ab8', 'Rainy Day Staff,7,#5fc8ff,#a8e8ff,#ff7a9a', 'Firefly Lantern,1,#d8ff5a,#ffe08a,#6a7a4a', 'Study Candle,8,#ffb04a,#ffe08a,#a87a3a', 'Noodle Serpent,4,#ffe04a,#ff8a5a,#5aae5a', 'Crescent Homework,0,#ffe08a,#8ac8ff,#4a5a9a', 'Fernlight Crystal,2,#6aff9a,#ffb0e0,#4a7a5a', 'Marble Planet,9,#ff9a5a,#ffe0a0,#7a8ac8', 'Lighthouse Keeper,1,#5ff0ff,#ff7a5a,#3a5a7a', 'Atomic Theory,3,#5fffc0,#ff8ade,#c8a050',
      'Midnight Parasol,7,#8a7aff,#c8d0ff,#3a3060,star', 'Funeral Candelabra,8,#8affd8,#d0c0ff,#2f2a40,4', 'Conductor Serpent,4,#ff5a5a,#ffd75a,#2a6a7a,cog', 'Northern Shard,2,#8ae8ff,#d0b0ff,#5a78c0,ice', 'Prism Orbit,3,#ff8ae8,#8af5ff,#a8a0e0,gem', "Seraph's Errand,5,#8ac8ff,#ffe08a,#e8dcb8,petal", 'Blood Moon Verdict,0,#ff4a5a,#ffd0a0,#3a1a28,7', 'Ringed Giant,9,#b8ff7a,#ffd04a,#4a3a7a,star', 'Supernova Wand,6,#ff8a3a,#fff0a0,#5a2a6a,sun', 'Archangel Requiem,5,#fff0b0,#ffb84a,#f4f0ff,6']],
  witch: ['Cauldron,Hex Doll', 'ไม้กวาดโบว์,ไม้ปัดขนนก,ไม้กวาดจรวด,ไม้กวาดหางแมว,ไม้ถูพื้นเวท,ไม้กวาดรวงข้าว,ไม้กวาดดาวหาง,พู่กันยักษ์,ไม้กวาดคราดเหล็ก,ไม้กวาดใบไม้',
    ['Chore Day Broom,0,#ff9ad0,#ffd0e8,#d8a05a', 'Pumpkin Patch Rake,9,#ff8a3a,#8ad85a,#c8602a', 'Mossy Mop,4,#8aff9a,#5ac87a,#6a8a5a', 'Kitty Tail Broom,3,#ffd75a,#fff0e0,#e08a4a', 'Quill Duster,1,#ffe8c0,#ff8a7a,#7a5a9a', 'Bottle Rocket,2,#ff7a3a,#5fc8ff,#e8e8f4', 'Meadow Sweeper,9,#ffd0f0,#ffe27a,#5ab86a', 'Golden Harvest,5,#ffe08a,#ff7a5a,#e0a83a', 'Harbor Peacock,1,#4ae8d8,#8a7aff,#2f6a8a', 'Graffiti Brush,7,#ff5ab8,#ffe04a,#4a5ac8',
      'Midnight Tomcat,3,#c08aff,#8a5ad0,#2a2438,4', 'Rake of Regrets,8,#9aa8ff,#d0d8ff,#3a3a50,eye', 'Express Rocket,2,#5ff0e0,#ffd75a,#c83a4a,cog', 'Wishing Comet,6,#7ad8ff,#ffb0f0,#5a6ac8,star', 'Prism Mop,4,#ff8ae8,#8af5ff,#c0b8f0,gem', 'Masterpiece,7,#5fa8ff,#ffb84a,#e8dcc8,petal', 'Red Tape Ripper,8,#ff3a4a,#ffd0b0,#2a1a24,7', 'Witchwood Harvest,5,#b8ff5a,#c08aff,#4a5a2a,bloom', 'Phoenix Duster,1,#ff7a2a,#ffe27a,#8a2a2a,flame', 'Tail of the First Comet,6,#fff0a0,#ff9ad8,#f0f0ff,sun']],
  priest: ['Holy Tome,Grand Bell', 'ลูกประคำจันทร์,ลูกประคำเพชร,ประคำไม้พู่,ประคำดวงดาว,กำไลระฆัง,ประคำหัวใจมีปีก,ประคำดอกบัว,ประคำดวงตา,ประคำปีกเทวดา,โซ่กุญแจ',
    ['Grandma Beads,2,#ff6a5a,#ffd75a,#a86a3a', 'Jingle Charm,4,#ffd23a,#ff8a7a,#e8c050', 'Rootwood Rosary,2,#7ad86a,#ffe08a,#6a5a3a', 'Twinkle Rosary,3,#ffe27a,#8ad8ff,#c8c0e8', 'Lost Library Key,9,#5fc8ff,#ffe08a,#c89a4a', 'Puppy Love Rosary,5,#ff6a9a,#ffc0d8,#ffd0e0', 'Lotus of the Greenhouse,6,#ff9ad8,#8ae8a0,#5a9a7a', 'Moonlit Prayer,0,#ffe8a0,#a8c0ff,#5a68a8', 'Lucky Evil Eye,7,#3aa8ff,#ffe08a,#3a68b8', 'Rose Quartz Vow,1,#ff9ad0,#ffe0f0,#d8a0b8',
      'Requiem Bells,4,#a8b0ff,#d8e0ff,#4a4868,4', "Gravekeeper's Crescent,0,#8affd0,#d0ffe8,#2f3044,star", 'Platform Zero Key,9,#5ff0e0,#ff7a5a,#4a6a78,cog', 'Sacred Heart,5,#ff3a5a,#ffd75a,#f0e0c8,sun', 'Prism Reliquary,1,#8af5ff,#ff9ae8,#a8a8e0,gem', 'Snow Lotus Rosary,6,#b8f0ff,#ffffff,#6a98d0,ice', 'All-Seeing Witness,7,#ff4a4a,#ffe0a0,#2a2030,7', 'Constellation Vow,3,#c0a0ff,#ffe27a,#4a3a80,star', 'Wings of Mercy,8,#ffd75a,#ffffff,#e8b0c8,petal', 'First Light Rosary,8,#fff0a8,#ffb84a,#fdf6e8,6']],
  technomancer: ['Drone,Railcannon', 'ค้อนหงอน,ไขควงพลาสมา,ประแจปากจระเข้,เลื่อยวงเดือน,แม่เหล็กยักษ์,ปลั๊กไฟแรงสูง,คอยล์สายฟ้า,อีเต้อเฟือง,กรงเล็บกล,คบเพลิงพลาสมา',
    ['Junior Hammer,0,#ffd75a,#ff7a5a,#8a94a8', 'Pocket Screwdriver,1,#5ff2ff,#ffb04a,#e0604a', 'Root Cutter,3,#8aff9a,#ffe08a,#7a8a5a', 'Fridge Magnet,4,#ffe04a,#5fc8ff,#e04a5a', 'Prospector Pick,7,#5ff0d8,#ff9a5a,#b08a5a', 'Do Not Unplug,5,#ffe04a,#fff,#4a6ac8', 'Greenhouse Shears,8,#7aff9a,#ff9ad0,#4a7a5a', 'Leaky Pipe Wrench,2,#5fc8ff,#ffc04a,#c87a4a', 'Harbor Welder,9,#ffa03a,#5ff0e0,#3a6a8a', 'Backyard Tesla,6,#8ad8ff,#ff8ade,#5a5a8a',
      'Gravedigger Pick,7,#a8b0ff,#8affd0,#4a4a60,4', 'Coffin Nailer,0,#c08aff,#e0d0ff,#33304a,eye', 'Conductor Coil,6,#5ff0e0,#ffd75a,#2f5a6a,cog', 'Laser Buzzsaw,3,#ff4a6a,#8af5ff,#5a6078,sun', 'Prism Driver,1,#ff8ae8,#8af5ff,#9a98e0,gem', 'Cryo Torch,9,#8ae8ff,#d8f8ff,#5a80c8,ice', "Attorney's Plug,5,#ff3a4a,#ffd0a0,#2a2030,shard", 'Hydra Grip,8,#b8ff5a,#ffe04a,#3a6a4a,eye', 'Singularity Magnet,4,#c08aff,#ff8ade,#2a2060,star', 'World Engine Wrench,2,#ffc84a,#8af0ff,#f0e8e0,6']],
  runeblade: ['Twin Blades,Greatsword', 'คาตานะ,เรเปียร์,ดาบโค้ง,ดาบเลื่อยยนต์,ดาบคริสตัล,ดาบเปลวคลื่น,ดาบกุญแจ,ดาบขนนก,ดาบเศษลอย,ดาบปังตอ',
    ['Kitchen Hero,9,#ffd75a,#ff8a7a,#b8c4d8', 'Fencing Club Foil,1,#5fc8ff,#ff8ade,#d8dcf0', 'Vinecutter,2,#8aff9a,#ffe08a,#7a9a6a', 'Dorm Room Key,6,#ffe04a,#5ff0e0,#d89a4a', 'Quillblade,7,#ff9a7a,#ffe0a0,#e8dcc8', 'Rain Street Katana,0,#5ff2ff,#ff5ab8,#9ab0d0', 'Emerald Splitter,4,#5fe88a,#d0ff9a,#4a6a4a', 'Weekend Chainsaw,3,#ff8a3a,#ffe04a,#d85a3a', 'Corsair Tide,2,#4ae8e0,#ffd75a,#3a78a0', 'Dancing Flame,5,#ff7a3a,#ffe27a,#b84a3a',
      'Moonless Katana,0,#c08aff,#8ad8ff,#4a4470,4', "Mourner's Rapier,1,#8affd0,#d0c8ff,#5a5878,petal", 'Express Pass Key,6,#5ff0e0,#ff7a5a,#2f6a7a,cog', 'Feather of Judgement,7,#ffe08a,#8ac8ff,#f0f0ff,wind', 'Prism Edge,4,#ff8ae8,#8af5ff,#6a6ac0,gem', 'Glacier Wave,5,#8ae8ff,#ffffff,#5a88d0,ice', 'Final Notice,9,#ff3a4a,#ffd0b0,#3a2a34,7', 'Hydra Ripper,3,#b8ff5a,#ffe04a,#3a6a4a,eye', 'Fragment of Dawn,8,#ffb03a,#ffe8a0,#7a4a8a,sun', 'Shattered Heaven,8,#fff0c0,#8ae8ff,#e8ecff,shard']],
  necro: ['Soul Lantern,Bone Skull', 'เคียวสองคม,เคียวกระดูก,เคียวปีกค้างคาว,เคียวจันทร์หงาย,เคียวฟันเลื่อย,เคียวขนอีกา,เคียวผลึก,สมอผีสิง,เคียวแมงมุม,เคียวเข็มนาฬิกา',
    ['Lawn Trimmer,4,#ffe04a,#8ad86a,#a8b4c4', 'Chicken Bone,1,#ff8a5a,#ff6a7a,#e8dcc8', 'Rootweaver,8,#8aff9a,#ffd75a,#6a7a4a', 'Batwing Cutter,2,#ff7ab8,#ffe08a,#6a4a9a', 'Bookmark Reaper,5,#ff8a7a,#ffe0a0,#d8c8b0', 'Twin Crescent,0,#5ff2ff,#ff8ade,#8a98c0', 'Garnet Bloom,6,#ff6a8a,#8ae8a0,#5a6a5a', 'Half Past Doom,9,#ff7a5a,#ffd75a,#7a88b0', 'Sunken Anchor,7,#4ae8d8,#ffd75a,#3a6a8a', 'Smiling Moon,3,#ffe08a,#ff8ade,#4a58a0',
      'Murder of Crows,5,#a8a0ff,#ff5a7a,#2f2c44,4', "Undertaker's Spine,1,#8affc8,#6a5a9a,#e8e0d0,flame", 'Terminal Hour,9,#5ff0e0,#ff7a5a,#2f5a6a,cog', 'Vampire Waltz,2,#ff3a6a,#ffb0c8,#4a1a34,petal', 'Prism Harvest,6,#8af5ff,#ff8ae8,#7a78c8,gem', 'Frostfang Saw,4,#8ae8ff,#ffffff,#6a90d0,ice', 'Black Widow,8,#ff3a4a,#ffd0a0,#241a2a,7', 'Leviathan Anchor,7,#b8ff5a,#ffe04a,#2a6a5a,tent', 'Eclipse Smile,3,#ffa53a,#ffe8a0,#3a2560,sun', 'Two Sides of Death,0,#fff0ff,#c08aff,#4a4a6a,shard']],
  hexslinger: ['Longshot,Twin Pistols', 'ลูกโม่ยาว,ปืนลำแสง,ปืนปากแตร,หน้าไม้,ปืนฉีดน้ำ,ลูกซองแฝด,ปืนโทรโข่ง,ปืนคริสตัล,ปืนหัวมังกร,ปืนกลหมุน',
    ['Splash Buddy,4,#5fc8ff,#ffe04a,#ff8a5a', 'Toy Ray Gun,1,#ff6a9a,#ffe04a,#5fd0c8', 'Rootstring Bow,3,#8aff9a,#ffd75a,#7a8a4a', 'New Kid Revolver,0,#ffd75a,#ff7a5a,#8a98b8', 'Shout Cannon,6,#ff8ade,#5ff0e0,#6a5ac0', 'Party Popper,2,#ff5ab8,#ffe04a,#d89a4a', 'Rose Quartz Pistol,7,#ff9ad0,#8ae8a0,#5a8a6a', 'Back Alley Double,5,#ffb04a,#c8d0e0,#6a7088', 'Harbor Blunderbuss,2,#4ae8d8,#ffd75a,#3a6a88', 'Baby Dragon,8,#ff7a3a,#ffe08a,#c8484a',
      'Silver Bolt,3,#a8c0ff,#ffffff,#6a6a90,4', 'Last Will Revolver,0,#8affc8,#d0c0ff,#33304a,eye', 'Ticket Puncher,9,#5ff0e0,#ffd75a,#2f6a7a,cog', 'Star Ranger Blaster,1,#c08aff,#ffe27a,#e8ecff,star', 'Prism Pistol,7,#8af5ff,#ff8ae8,#7a78d0,gem', 'Frost Breaker,5,#8ae8ff,#ffffff,#5a80c8,ice', 'Terms and Conditions,6,#ff3a4a,#ffd0a0,#2a2030,7', 'Acid Soaker,4,#b8ff4a,#ffe04a,#4a6a4a,drop', 'Overtime Gatling,9,#ff8a2a,#ffe27a,#5a3a4a,flame', "Dragon's Last Word,8,#ffd23a,#8af0ff,#e8e0f0,sun"]],
  chrono: ['Hourglass,Time Ring', 'คทานาฬิกาพก,คทานาฬิกาทราย,คทานาฬิกาแดด,คทานกกาเหว่า,คทานาฬิกาปลุก,คทาลูกตุ้ม,คทาฟันเฟือง,คทาข้างขึ้นข้างแรม,คทาเข็มทิศ,คทาเมโทรนอม',
    ['Five More Minutes,4,#ff7a7a,#ffd75a,#5fb8d8', 'Egg Timer,1,#ffb04a,#ffe08a,#c87a4a', 'Garden Sundial,2,#8ad86a,#ffd75a,#a8a890', 'Cuckoo Cottage,3,#5fb8ff,#e8584a,#d8a868', 'Library Metronome,9,#ff8ade,#ffd75a,#7a5a9a', 'Pocket Second,0,#ff6a5a,#ffe08a,#d8b04a', 'Greenhouse Gears,6,#7aff9a,#ffb04a,#5a8a6a', 'Lost Compass,8,#ff5a5a,#ffd75a,#5a78b8', 'Tide Pendulum,5,#4ae8d8,#ffe08a,#3a6a8a', 'Phase Keeper,7,#ffe8a0,#b8c8ff,#6a5ab0',
      'Midnight Alarm,4,#a8a0ff,#ff8ade,#33304a,4', 'Hour of Mourning,1,#8affd0,#d8d0ff,#4a4868,star', 'Conductor Watch,0,#5ff0e0,#ffd75a,#2f6a7a,cog', 'Star Compass,8,#7ad8ff,#ffe27a,#3a3a8a,star', 'Prism Escapement,6,#ff8ae8,#8af5ff,#8a88d8,gem', 'Icicle Second,5,#8ae8ff,#ffffff,#6a90d0,ice', 'Deadline Bird,3,#ff3a4a,#c83a4a,#3a2a34,7', 'Tempo of Decay,9,#b8ff5a,#8a5ad0,#4a5a3a,eye', 'Noon Forever,2,#ffb02a,#ffe8a0,#7a4a2a,sun', 'Every Moon at Once,7,#fff0c0,#c0a0ff,#e0e4ff,6']],
  alchemist: ['Atomizer,Twin Still', 'ขวดทดลอง,ขวดหัวใจ,ขวดหัวกะโหลก,โถถ้วยรางวัล,กาน้ำชา,ชั้นหลอดทดลอง,ระเบิดขวดกลม,ขวดน้ำหอม,โหลเห็ดเรืองแสง,ขวดลูกบาศก์',
    ['Lab Class Beaker,0,#7aff8a,#fff,#c8844a', 'Glowcap Jar,8,#5ff0e0,#8a6a4a,#d89a5a', 'Rootbeer Bomb,6,#c8844a,#ffe04a,#6a8a4a', 'First Crush,1,#ff7ab0,#ffd0e0,#c87aa0', 'Test Day Rack,5,#ffb04a,#5fc8ff,#a87a4a', 'Afternoon Tea,4,#d88a4a,#5fc8a8,#f0e4d0', 'Eau de Greenhouse,7,#7ae89a,#ff9ad0,#5a8a6a', 'Second Place Trophy,3,#5fc8ff,#ff7a5a,#c0c8d8', 'Bottled Tide,9,#4ae8e0,#ffd75a,#3a6a8a', 'Smoke Break,6,#ff8a3a,#ffe27a,#5a6078',
      'Pick Your Poison,2,#b08aff,#5ff0c8,#4a4060,4', 'Funeral Perfume,7,#8affd0,#c8b8ff,#3a3650,petal', 'Dining Car Teapot,4,#5ff0e0,#ffd75a,#c84a4a,cog', 'Broken Heart Tonic,1,#ff3a5a,#ffd75a,#8a2a4a,flame', 'Prism Cube,9,#ff8ae8,#8af5ff,#8a88d8,gem', 'Absolute Zero,0,#8ae8ff,#ffffff,#5a80c8,ice', 'Expired Contract,2,#ff4a4a,#ffd0a0,#2a2030,7', 'Hydra Culture,5,#b8ff5a,#ffe04a,#3a6a4a,eye', 'Champion of Alchemy,3,#ffb02a,#ff5a7a,#f0c040,sun', "Philosopher's Garden,8,#fff0a0,#c08aff,#e0d8f0,6"]],
  synthbard: ['Synthesizer,Violin', 'กีตาร์ไฟฟ้า,แบนโจ,พิณ,ลูท,กีตาร์หัวใจ,กีตาร์สายฟ้า,กีตาร์แมว,กีตาร์ปีก,กีตาร์ลำโพง,กีตาร์ผลึก',
    ['Garage Band,0,#ff6a5a,#ffe04a,#5fc0d8', 'Front Porch Banjo,1,#ff9a5a,#5fc8a8,#a8603a', 'Rootsong Lute,3,#8aff9a,#5ab86a,#8a6a3a', 'Meowlody,6,#ffb0c8,#ff8a5a,#e8a45a', 'Little Harp,2,#ffe08a,#ff8ade,#c8a050', 'Heartstrings,4,#ff6a9a,#ffffff,#d84a7a', 'Wildflower Lute,3,#ff9ad0,#ff9ad0,#5a9a6a', 'Boombox Blues,8,#5ff2ff,#ff5ab8,#4a4a78', 'Sea Shanty Banjo,1,#4ae8d8,#ffd75a,#2f6a8a', 'Thunder Riff,5,#ffe04a,#ffffff,#5a5ac8',
      'Alley Cat Encore,6,#c08aff,#ff8ade,#33304a,4', 'Lullaby for Ghosts,2,#8affd0,#d0c8ff,#4a4868,star', 'Station Announcement,8,#5ff0e0,#ffd75a,#2f6a7a,cog', 'Love Song Overdrive,4,#ff3a5a,#ffd75a,#3a1a3a,flame', 'Prism Resonator,9,#8af5ff,#ff8ae8,#7a78d0,gem', 'White Swan,7,#8ac8ff,#ffe08a,#f0f4ff,ice', 'Cease and Desist,5,#ff3a4a,#ffd0a0,#2a2030,7', 'Venom Strat,0,#b8ff5a,#ffe04a,#3a6a4a,eye', 'Solar Flare Six,9,#ff9a2a,#ffe27a,#7a2a4a,sun', 'Hymn of the Sky Choir,7,#ffe08a,#8ae8ff,#e8d0f0,6']],
  druid: ['Wildwood Bow,Beast Claws', 'กิ่งเห็ด,คทาทานตะวัน,คทาเขากวาง,ไผ่อธิษฐาน,กิ่งกุหลาบ,ยอดเฟิร์นม้วน,กระบองเพชรยิ้ม,บ้านนก,ต้นไม้ผลึก,ทิวลิปโคมไฟ',
    ['Toadstool Twig,0,#fff0d8,#8ad86a,#e0504a', 'Curly Fern,5,#7ae86a,#ffe04a,#4a8a4a', 'Rootling Antlers,2,#8aff9a,#ffd75a,#8a6a44', 'Tanabata Bamboo,3,#5fc86a,#ff6a8a,#7ab84a', 'Birdsong House,7,#ff8a5a,#e8584a,#8ac0d8', 'Hug Me Cactus,6,#ff8ade,#d8804a,#5ab06a', 'Greenhouse Rose,4,#ff5a7a,#d8c08a,#c83a5a', 'Sunny Disposition,1,#ffc83a,#ffe8a0,#7a4a2a', 'Harbor Tulip,9,#4ae8d8,#ffe08a,#3a88a8', 'Amber Fern,5,#ffb04a,#ff6a4a,#8a4a2a',
      'Graveyard Mushroom,0,#8affd0,#8a7ad0,#4a4468,4', 'Stag of Silence,2,#a8b0ff,#e0e8ff,#5a5878,star', 'Platform Birdhouse,7,#5ff0e0,#ffd75a,#c84a4a,cog', 'Midnight Sunflower,1,#8a7aff,#ffd75a,#2a2450,star', 'Prism Sapling,8,#ff8ae8,#8af5ff,#b8a8d8,gem', 'Frost Tulip,9,#8ae8ff,#ffffff,#6a98d8,ice', 'Rose of Red Ink,4,#ff3a4a,#ffd0a0,#7a1a2a,7', 'Venom Cactus,6,#b8ff5a,#c08aff,#4a7a5a,eye', 'Golden Bamboo,3,#ffc83a,#ff5a5a,#d8a83a,sun', 'Heart of the Elder Forest,8,#d0ffa0,#ffe08a,#f0e8d8,bloom']],
};
const WXN = {}; // ชื่อทรงภาษาไทยไว้โชว์ในหน้ารายละเอียด: WXN[คลาส][เลขอาวุธ]
for (const [cl, [f, th, L]] of Object.entries(WXD)) {
  const C = CLASSES[cl], fn = f.split(','), tn = th.split(','), N = WXN[cl] = {}; while (C.w.length < WX0) C.w.push(C.w[C.w.length - 1]);
  L.forEach((s, i) => { const [n, k, c, c2, m, o] = s.split(','), q = o && !isNaN(o) ? +o : o || 0, h = x => x.length === 4 ? '#' + x[1] + x[1] + x[2] + x[2] + x[3] + x[3] : x; C.w[WX0 + i] = n; N[WX0 + i] = tn[+k]; WT[WX0 + i].lk[C.wp] = [+k, h(c), h(c2), h(m), q]; });
  WXF.forEach(([p, f0, c, c2, m, d], i) => { const j = WX0 + 20 + i; C.w[j] = `${p} ${fn[f0]}`; WFTN[j] = f0; WT[j].lk[C.wp] = { f: f0, c, c2, m, d }; });
}
/*/WDAT*/
/*CDAT*/
// ================= ของแต่งตัว VER 52: ชุด หมวก ผ้าคลุม ทรงใหม่ (ราคาในนี้คือราคาขายจริง) =================
const LOOM2 = 'ห้องเสื้อปุยนุ่น'; // ร้านเสื้อของเมืองเหนือเมฆ ขายของที่เมืองแรกไม่มี
{ const G = (g, o) => Object.assign(o, { g }), X = (b, c1, c2, c3, m) => ({ b, c1, c2, c3, ...m }), SK = { lg: '#fbf7f4', bt: '#6a3a2a' }, WM = CP;
  Object.assign(OUTFITS, {
    // ร้านมาดามลูม
    schoolf: G('f', O('Library Crush', 1, 4, 5, 1000, LOOM, X('cardi', '#f4e8da', '#6a4034', '#8a4438', { ...SK, sl: '#f4e8da' }), 'คาร์ดิแกนตัวโปรดกับกระโปรงลายสก็อต ยืมหนังสือแล้วไม่เคยคืนช้า')),
    schoolm: G('m', O('Class President', 1, 4, 5, 1000, LOOM, X('cardi', '#f4e8da', '#6a4034', '#6a4436', { pl: 1, bt: '#6a3a2a' }), 'เสื้อไหมพรมกับเนกไท ได้รับเลือกเพราะไม่มีใครลงแข่ง')),
    nerdf: G('f', O('Straight-A Bookworm', 2, 10, 8, 2900, LOOM, X('cardi', '#ffb8cc', '#ffffff', '#6a3434', SK), 'อ่านคู่มือเกมจบก่อนกดเริ่มเล่นเสมอ')),
    nerdm: G('m', O('Quiz Bowl Captain', 2, 10, 8, 2900, LOOM, X('cardi', '#24346a', '#ffffff', '#7a4a3a', { pl: 1, bt: '#6a3a2a' }), 'กดกริ่งตอบก่อนฟังคำถามจบทุกครั้ง')),
    toasto: O('Breakfast Champion', 2, 12, 9, 3800, LOOM, X('toast', '#ff9a6a', '#5fc8b8', '#7a4a34'), 'นักสู้คนแรกที่ชนะศึกโดยยังเคี้ยวขนมปังไม่หมด'),
    cafeo: O('Midnight Cafe Crew', 2, 16, 12, 6200, LOOM, X('cafe', '#3a2a30', '#e0b04a', '#8a5a48', { sl: '#ffffff', lg: '#5a4048', bt: '#2a2028' }), 'เสิร์ฟกาแฟให้ผีตอนตีสาม ทิปเป็นเหรียญเก่าร้อยปี'),
    skatero: G('f', O('Starlight Skater', 2, 24, 18, 13000, LOOM, X('skater', '#8ad8ff', '#7a8aff', '#4a6ae0'), 'หมุนเร็วจนฝนรอบตัวกลายเป็นวงแหวน')),
    voyagero: G('m', O('Skybound Voyager', 2, 24, 18, 13000, LOOM, X('voyager', '#8a4a2a', '#ffd06a', '#3a4a5a'), 'แจ็กเก็ตหนังของนักบินที่บินหาฝั่งซึ่งไม่มีในแผนที่')),
    admiral: O('Raincoast Admiral', 3, 30, 22, 21000, LOOM, X('admiral', '#1f3a6a', '#ffd75a', '#c8303e'), 'ผู้บัญชาการกองเรือที่แล่นบนน้ำฝน บ่าทองทุกเส้นแลกมาด้วยพายุหนึ่งลูก'),
    illusiono: O('Grand Illusionist', 3, 36, 27, 30000, LOOM, X('illusion', '#3a1f5a', '#ffc84a', '#b8284a'), 'คำว่าหายตัวไม่เคยเป็นแค่กลลวง'),
    storyo: G('f', O('Once-Upon-a-Page Gown', 3, 38, 28, 33000, LOOM, X('story', '#d84a7a', '#ffd06a', '#8a2a5a'), 'ชายกระโปรงคือหน้าหนังสือที่ยังเขียนไม่จบ')),
    liono: G('m', O('Crimson Lion General', 3, 38, 28, 33000, LOOM, X('lion', '#b8502a', '#ffd75a', '#7a2a2a'), 'เกราะแผงคอสิงโต คำรามหนึ่งครั้งศัตรูถอยหนึ่งก้าว')),
    peacocko: G('f', O('Peacock Court Gown', 4, 58, 45, 116000, LOOM, X('peacock', '#1f9a8a', '#ffd75a', '#1f3a8a'), 'ดวงตาบนชายกระโปรงมองเห็นทุกคนที่นินทา')),
    falleno: G('m', O('Fallen Choir Knight', 4, 58, 45, 116000, LOOM, X('fallen', '#2a2438', '#ff5a7a', '#5a1f3a'), 'เคยร้องเพลงบนฟ้า ตอนนี้ร้องอยู่ในสนามรบ')),
    gravelord: O('Graveflame Overlord', 4, 72, 57, 250000, LOOM, X('gravelord', '#2a2a44', '#4ab8ff', '#1c1c34'), 'เกราะกระดูกที่ไฟวิญญาณสีฟ้าไม่ยอมดับ กองทัพเดินตามหลังแม้มองไม่เห็น'),
    // ห้องเสื้อปุยนุ่น เมืองเหนือเมฆ
    tideo: G('f', O('Pearl Tide Siren', 3, 44, 33, 46000, LOOM2, X('tide', '#2f8ad0', '#ffc8e0', '#1f4a9a'), 'เกล็ดมุกจากทะเลที่อยู่เหนือเมฆ')),
    frostmonk: G('m', O('Frost Palm Monk', 3, 44, 33, 46000, LOOM2, X('frostmonk', '#3a7ad8', '#8ff0ff', '#2a3a6a'), 'ฝึกฝ่ามือใต้น้ำตกที่แข็งไปแล้วเจ็ดสิบปี')),
    yakshao: G('m', O('Emerald Yaksha Guardian', 4, 52, 40, 90000, LOOM2, X('yaksha', '#1f8a5a', '#ffc83a', '#7a1f3a'), 'ยักษ์เฝ้าประตูฟ้า ลงกะแล้วยังไม่ยอมถอดเกราะ')),
    neondrg: G('m', O('Neon Dragon Jacket', 4, 64, 50, 158000, LOOM2, X('neondrg', '#1a1630', '#ffc83a', '#2a2a48'), 'มังกรบนหลังเสื้อขยับทุกครั้งที่ฟ้าแลบ')),
    // ร้านแลกของ
    honeyo: G('f', O('Honeycomb Duchess', 3, 40, 31, 0, SKS[15], X('honey', '#ffc83a', '#ff9a2a', '#3a2430'), 'ผึ้งทั้งสวนยอมสาบานตนให้คนที่ใส่ชุดนี้')),
    admiralr: O('Crimson Fleet Commander', 4, 52, 41, 0, SKS[16], X('admiral', '#8a1f2f', '#ffd06a', '#1f1a28'), 'โค้ทแดงของผู้บัญชาการที่ไม่เคยยอมลดธง'),
    fiendv: O('Voidbloom Fiend Lord', 5, 86, 77, 0, SKS[18], X('fiendlord', '#3a1a5a', '#ff4ad0', '#1c1030'), 'หนามทุกแฉกงอกจากคำสัญญาที่ถูกหัก'),
    fiendr: O('Abyss Fiend Lord', 5, 48, 54, 0, WBSRC, X('fiendlord', '#5a1028', '#ff5a2a', '#2a1238'), 'ลาวาไหลอยู่ในรอยแตกของเกราะ และมันกำลังมองคุณอยู่'),
    admiralg: O('Ghost Fleet Admiral', 5, 50, 52, 0, TWS, X('admiral', '#2a5a62', '#7dffd8', '#16323a'), 'กองเรือของเขาจมไปนานแล้ว แต่ยังออกลาดตระเวนทุกคืนฝนตก'),
    dealero: O('Midnight Card Dealer', 4, 30, 31, 0, EVS, X('dealer', '#1f6a4a', '#ffd75a', '#2a2438'), 'แจกไพ่ให้คนกับผีเท่ากัน ไม่เคยโกง แต่ก็ไม่เคยแพ้') });
  Object.assign(HATS, {
    h52bows: G('f', HT('Study Date Bows', 1, 4, 2, 800, LOOM, 'hk_bows', 'โบว์คู่กับแว่นกลม ใส่แล้วเลขง่ายขึ้นนิดหน่อย')), h52book: HT('Floating Homework', 2, 10, 5, 2000, LOOM, 'hk_book', 'การบ้านที่ลอยตามมาจนกว่าจะทำเสร็จ'),
    h52toast: HT('Buttered Toast Hat', 2, 12, 5, 2600, LOOM, 'hk_toast', 'ยังอุ่นอยู่ ห้ามแอบกัด'), h52cake: HT('Strawberry Shortcake Hat', 2, 16, 7, 4400, LOOM, 'hk_cake', 'เดินดี ๆ ครีมหล่นได้'),
    h52avi: HT('Skybound Goggles', 2, 24, 9, 8800, LOOM, 'hk_avi', 'กันลม กันฝน กันแมลงเข้าตา'), h52tri: HT('Admiral Tricorn', 3, 30, 12, 14500, LOOM, 'hk_tri1', 'ขนนกเอียงไปทางที่พายุกำลังมา'),
    h52magic: HT('White Rabbit Top Hat', 3, 36, 14, 21000, LOOM, 'hk_magic', 'กระต่ายในหมวกขอค่าเช่าเป็นแครอท'), h52story: G('f', HT('Storyteller Crown', 3, 38, 15, 23000, LOOM, 'hk_story', 'ปากกาขนนกบนมงกุฎจดทุกอย่างที่คุณพูด')),
    h52lion: G('m', HT('Lion General Helm', 3, 38, 15, 23000, LOOM, 'hk_lion', 'แผงคอตั้งชันเมื่อเจอบอส')), h52pea: G('f', HT('Peacock Diadem', 4, 58, 24, 84000, LOOM, 'hk_pea', 'ขนนกรำแพนเองเวลามีคนชม')),
    h52halo: G('m', HT('Broken Neon Halo', 4, 58, 24, 84000, LOOM, 'hk_halo', 'วงแหวนไฟนีออนที่ดับไปครึ่งหนึ่ง อีกครึ่งยังดื้ออยู่')), h52skull: HT('Graveflame Skull', 4, 72, 31, 175000, LOOM, 'hk_skull', 'เปลวไฟสีฟ้าบนกะโหลก ใช้ต้มมาม่าไม่ได้'),
    h52tide: G('f', HT('Coral Pearl Tiara', 3, 44, 18, 32000, LOOM2, 'hk_tide', 'แนบหูแล้วได้ยินเสียงคลื่นเหนือเมฆ')), h52frost: HT('Icicle Circlet', 3, 44, 18, 32000, LOOM2, 'hk_frost', 'ไม่ละลาย แม้ยืนข้างหม้อราเมน'),
    h52yak: HT('Golden Yaksha Chada', 4, 52, 21, 64000, LOOM2, 'hk_yak', 'เขี้ยวเป็นของแท้ แต่ใจดีกว่าที่เห็น'), h52cap: HT('Dragon Horn Snapback', 4, 64, 27, 110000, LOOM2, 'hk_cap', 'เขาทองงอกทะลุหมวกตั้งแต่วันแรกที่ใส่'),
    h52bee: HT('Beehive Crown', 3, 40, 16, 0, SKS[15], 'hk_bee', 'มีผึ้งสองตัวเฝ้าให้ฟรี'), h52trir: HT('Crimson Tricorn', 4, 52, 21, 0, SKS[16], 'hk_tri2', 'หัวกะโหลกใต้หยดน้ำแดง ธงที่โจรทุกฝูงรู้จัก'),
    h52fiend: HT('Abyss Horn Helm', 5, 48, 23, 0, WBSRC, 'hk_fiend', 'เขาข้างเดียวกับตาที่สาม ตาไหนกะพริบก่อนแพ้'), h52trig: HT('Ghost Fleet Tricorn', 5, 50, 22, 0, TWS, 'hk_tri3', 'เปียกน้ำทะเลตลอดเวลา ทั้งที่ไม่มีทะเล') });
  Object.assign(CAPES, {
    k52knit: WM('Grandma Knit Shawl', 1, 4, 1, 900, LOOM, '#7a4034', '#f4e8da', 'knit', { hp: .02 }, 'คุณยายถักให้ทุกคืนที่ฝนตก'), k52toast: WM('Butter Slice Cape', 2, 12, 3, 3000, LOOM, '#ffdf9a', '#ffe95a', 'toastc', { spd: .03 }, 'หอมเนยทุกครั้งที่ลมพัด'),
    k52anchor: WM('Admiral Anchor Chain', 3, 30, 8, 18000, LOOM, '#24346a', '#a8b4c8', 'anchor', { def: .04 }, 'สมอจริง หนักจริง แต่ดูดีมาก'), k52spiral: WM('Hypnotist Spiral', 3, 36, 10, 26000, LOOM, '#2a1a40', '#ffffff', 'spiral', { mpr: .35 }, 'อย่าจ้องนานเกินสามวินาที'),
    k52hoard: WM('Walking Hoard', 4, 48, 14, 62000, LOOM, '#ffc83a', '#c8303e', 'hoard', { gold: .08 }, 'แบกหีบสมบัติไว้กับตัว จะได้ไม่ต้องกลับไปขุด'), k52fan: WM('Peacock Fan Train', 4, 58, 17, 98000, LOOM, '#1f9a8a', '#ffd75a', 'fan', { crit: .04, hp: .03 }, 'รำแพนเต็มหลัง เดินผ่านประตูต้องเอียงตัว'),
    k52soul: WM('Soulfire Banner', 4, 72, 22, 190000, LOOM, '#1c1c34', '#4ab8ff', 'soulfl', { atk: .05, leech: .008 }, 'เปลวไฟวิญญาณที่กองทัพใช้นำทาง'),
    k52tide: WM('Breaking Wave Mantle', 3, 44, 13, 40000, LOOM2, '#1f7ac8', '#8fe8ff', 'tide', { heal: .07 }, 'คลื่นลูกเดียวที่ซัดตามคุณมาทุกที่'), k52ice: WM('Frozen Wings', 4, 52, 16, 82000, LOOM2, '#3a7ad8', '#8ff0ff', 'icew', { def: .04, spd: .03 }, 'ปีกน้ำแข็งที่ลืมวิธีละลาย'),
    k52neon: WM('Neon Dragon Coil', 4, 64, 20, 130000, LOOM2, '#1a1630', '#ffc83a', 'neon', { atk: .05, crit: .02 }, 'มังกรไฟนีออนที่เลื้อยอยู่บนหลัง'),
    k52honey: WM('Honeycomb Wings', 3, 40, 12, 0, SKS[15], '#ffc83a', '#ff9a2a', 'honeyc', { heal: .05, hp: .03 }, 'ปีกรังผึ้ง หยดน้ำผึ้งทุกก้าว'), k52wheel: WM('Captain Helm Wheel', 4, 52, 16, 0, SKS[16], '#1f3a6a', '#a8703a', 'wheel', { spd: .05 }, 'พังงาเรือที่ยังหมุนหาทิศเหนือ'),
    k52pages: WM('Unwritten Pages', 4, 66, 20, 0, SKS[17], '#a8385a', '#ffd06a', 'pages', { cdr: .04 }, 'กระดาษเปล่าที่รอเรื่องของคุณ'), k52tend: WM('Abyss Tendrils', 5, 48, 19, 0, WBSRC, '#4a1030', '#ff5a2a', 'tendril', { atk: .06, leech: .008 }, 'หนวดจากก้นเหว ชอบจับมือกับคนแปลกหน้า'),
    k52kunai: WM('Nine Blade Fan', 4, 44, 15, 0, TWS, '#2a2440', '#c8d0e8', 'kunai', { crit: .05 }, 'เก้าเล่ม แต่มีคนสาบานว่าเห็นเล่มที่สิบ'), k52cards: WM('Royal Flush Cape', 4, 30, 11, 0, EVS, '#8a1f3a', '#ffd75a', 'cards', { crit: .04 }, 'ไพ่ห้าใบที่ชนะทุกโต๊ะ') });
  for (const [T, r] of [[OUTFITS, /^(schoolf|schoolm|nerdf|nerdm|toasto|cafeo|skatero|voyagero|admiral[rg]?|illusiono|storyo|liono|peacocko|falleno|gravelord|tideo|frostmonk|yakshao|neondrg|honeyo|fiend[rv]|dealero)$/], [HATS, /^h52/], [CAPES, /^k52/]]) for (const k in T) if (r.test(k)) T[k].nw = 52;
  // พาหนะใหม่ (โมเดลอยู่ใน p6_mount2.js)
  Object.assign(MTS, {
    toastm: MT_('Flying Toast', 2, 78000, CREAM, 4.4, ['#ffd88a', '#fff6d8'], 'กรอบนอกนุ่มใน ร่อนลงด้านที่ทาเนยเสมอ'), surf: MT_('Cloud Surfboard', 3, 185000, CREAM, 4.6, ['#6adfff', '#ffffff'], 'คลื่นลูกเดียวที่ไม่เคยซัดถึงฝั่ง ตามคุณไปทุกที่'),
    gecko: MT_('Shadow Gecko', 3, 280000, CREAM, 5, ['#8affd0', '#c86aff'], 'ทักเก้าครั้งแล้วโชคดี เดินบนกำแพงได้แต่ไม่ยอมเดินให้ดู'), carou: MT_('Midnight Carousel', 4, 420000, CREAM, 5.2, ['#ffd75a', '#ff9ad0'], 'หนีออกมาจากสวนสนุกที่ปิดไปแล้ว ไฟยังไม่เคยดับ'),
    ship: MT_('Ghost Pirate Dinghy', 4, 590000, CREAM, 5.6, ['#7dffd8', '#ffd75a'], 'เรือเล็กของกองเรือผี แล่นบนอากาศเพราะไม่มีใครบอกมันว่าทำไม่ได้'), whale: MT_('Constellation Whale', 5, 1500000, CREAM, 6.2, ['#8ab8ff', '#ffe9a0'], 'ลูกวาฬฟ้า พ่นละอองดาวทุกครั้งที่อารมณ์ดี'),
    turtle: MT_('Island Turtle', 4, 0, EVS, 5.6, ['#5fe8c8', '#ffe27a'], 'แบกเกาะทั้งเกาะไว้บนหลัง ประภาคารยังส่องไฟอยู่'), bonest: MT_('Graveflame Steed', 5, 0, WBSRC, 6, ['#4ab8ff', '#bff0ff'], 'ม้าศึกที่ไม่ยอมตายเป็นครั้งที่สอง ไฟวิญญาณลุกแทนแผงคอ') });
  EVXI.push(['v', 'turtle', 620]); for (const k of ['toastm', 'surf', 'gecko', 'carou', 'ship', 'whale', 'turtle', 'bonest']) MTS[k].nw = 52;
  // ชุดเดิม: บอกว่าทรงไหนเหมาะกับใคร (ทุกคนยังใส่ได้ทุกชุด)
  const F = { dress: 1, qipao: 1, gown: 1, hanfu: 1 }, M = { suit: 1, warplate: 1, samurai: 1, count: 1, viking: 1, slayer: 1, overlord: 1, baller: 1, rescue: 1, ronin: 1, muay: 1, biker: 1, ranger: 1, ninja: 1, pirate: 1, siamg: 1, dboss: 1, dragon: 1 };
  for (const k in OUTFITS) { const o = OUTFITS[k]; if (o.g === undefined && o.out) o.g = F[o.out.b] || /^(maid|barista|idol|sailor|thai|star|angel|kimono)$/.test(k) ? 'f' : M[o.out.b] || /^(shogun|marshal|phoenixo)$/.test(k) ? 'm' : ''; }
  // ร้านแลกของสี่แห่งบนฟ้า: ใช้ของดรอปจากแมพนั้น
  SKSH[15].push(['outfit', 'honeyo', 26000, [['nimbee', 22], ['citron', 14], ['nectaria', 1]]], ['hat', 'h52bee', 14000, [['nimbee', 16]]], ['cape', 'k52honey', 18000, [['nimbee', 18], ['plumbird', 10]]]);
  SKSH[16].push(['outfit', 'admiralr', 48000, [['skypirate', 24], ['propbot', 14], ['rustwing', 2]]], ['hat', 'h52trir', 26000, [['skypirate', 18]]], ['cape', 'k52wheel', 34000, [['skypirate', 16], ['boilcrab', 14]]]);
  SKSH[17].push(['cape', 'k52pages', 60000, [['letterling', 18], ['inkblot', 14], ['postmaster', 1]]]);
  SKSH[18].push(['outfit', 'fiendv', 260000, [['eclknight', 24], ['duskjackal', 20], ['solarion', 3]]]);
  EVXI.push(['o', 'dealero', 300], ['k', 'k52cards', 200]);
}
// ---------- อาวุธใหม่คลาสละ 6 ชิ้น: [ชื่อ, ทรง, สีแสง, สีรอง, สีวัสดุ, เครื่องประดับ] ทรง 10 = ทรงใหม่ของ VER 52 ----------
const W52 = WT.length, W52N = { ninja: "คุไนเขี้ยวมังกร", dread: "ดาบยักษ์กะโหลกมังกร", aegis: 'โล่ขนมปังปิ้ง', magepunk: 'อุ้งหนามอสูร', wizard: 'คทาพญานาค', witch: 'ไม้กวาดหัวกะโหลก', priest: 'ประคำหน้ายักษ์', technomancer: 'ค้อนขนมปังปิ้ง', runeblade: 'กริชคด', necro: 'เคียวสมอเรือ', hexslinger: 'ปืนปากบานโจรสลัด', chrono: 'คทาพังงาเรือ', alchemist: 'โถน้ำผึ้ง', synthbard: 'กีตาร์ปีกวี', druid: 'คทาพัดนกยูง' };
{ const BL = '#4ab8ff', AN = ['#ffd75a', '#d83a48', '#3a5aa8', 'anchor'], SK = [BL, '#dfe8f4', '#34345a', 'skullf'], FI = ['#ff6a2a', '#ffc04a', '#6a1834', 'fiend'];
  const S = [[14, 2, 4600, { hp: .02 }, 'ร้านช่างเฟือง'], [28, 3, 16000, { def: .03 }, 'ร้านช่างเฟือง'], [44, 3, 41000, { spd: .03, mpr: .1 }, 'ร้านช่างเฟือง'], [62, 4, 112000, { leech: .006, crit: .02 }, 'ร้านช่างเฟือง'], [80, 4, 255000, { atk: .03, crit: .02 }, 'ร้านช่างเฟือง'], [50, 5, 0, { atk: .04, leech: .006 }, WBSRC]];
  const L = WT.slice(0, W52).filter(w => w.atk && w.lv).sort((a, b) => a.lv - b.lv), at = lv => { let a = L[0], b = L[L.length - 1]; for (const w of L) { if (w.lv <= lv) a = w; else { b = w; break; } } return a.lv === b.lv ? a.atk : a.atk + (b.atk - a.atk) * Math.min(1, Math.max(0, (lv - a.lv) / Math.max(1, b.lv - a.lv))); };
  for (const [lv, r, price, m, src] of S) WT.push({ lv, atk: Math.round(at(lv)), r, price, m, src, nw: 52, look: { v: 6, c: '#fff', m: '#889', o: 0 }, lk: {} });
  const D = {
    ninja: [["Baby Dragon Tooth", 10, "#5ff0a0", "#ffd75a", "#3a8a6a"], ["Deckhand Sai", 1, ...AN], ["Peacock War Fan", 5, "#ffd75a", "#2fd0c0", "#1f7a8a", "pfeath"], ["Graveflame Kunai", 0, ...SK], ["Emperor Dragon Tooth", 10, "#ff5a6a", "#ffe27a", "#8a1a34", "halo"], ["Abyss Fiend Claw", 3, ...FI]],
    dread: [["Drakeskull Claymore", 10, "#ff9a4a", "#ffe0a0", "#7a6a78"], ["Boarding Greatblade", 2, ...AN], ["Honeycomb Cleaver", 0, "#ffc83a", "#ff9a2a", "#8a5a2a", "honey"], ["Graveflame Coffin", 4, ...SK], ["Dragon King Executioner", 10, "#ff4a6a", "#ffe27a", "#3a1a2a", "halo"], ["Abyss Fiend Ripper", 3, ...FI]],
    aegis: [['Golden Crust Aegis', 10, '#ffd83a', '#ff9a5a', '#c67f38'], ['Admiral Bulwark', 0, ...AN], ['Honeycomb Rampart', 6, '#ffc83a', '#ff9a2a', '#8a5a2a', 'honey'], ['Graveflame Gate', 2, ...SK], ['Royal Toast Bastion', 10, '#ff8ade', '#8af5ff', '#8a5ad8', 'halo'], ['Abyss Eye Wall', 8, ...FI]],
    magepunk: [['Fiendling Claws', 10, '#ffb04a', '#fff0d8', '#5a4a8a'], ['Deckhand Haymakers', 5, ...AN], ['Butter Fist', 4, '#ffd83a', '#ffb08a', '#d8904a', 'toast'], ['Graveflame Grasp', 8, ...SK], ['Voidbloom Talons', 10, '#ff4ad0', '#ffc8f4', '#3a1a5a', 'halo'], ['Abyss Fiend Claws', 10, '#ff6a2a', '#ffd08a', '#6a1834', 'fiend']],
    wizard: [['Little Naga Rod', 10, '#5fe8c8', '#ffd75a', '#3a9a7a'], ['Navigator Scepter', 1, ...AN], ['Peacock Oracle', 0, '#ffd75a', '#2fd0c0', '#1f7a8a', 'pfeath'], ['Graveflame Scepter', 0, ...SK], ['Emperor Naga Staff', 10, '#ff5a8a', '#ffe27a', '#d8a02a', 'halo'], ['Abyss Watcher', 1, ...FI]],
    witch: [['Bonfire Broom', 10, '#ff9a4a', '#ff5a5a', '#7a5a4a'], ['Swab the Deck', 0, ...AN], ['Bee Season Broom', 1, '#ffc83a', '#ff9a2a', '#6a4a2a', 'honey'], ['Graveflame Broom', 10, ...SK], ['Midnight Skull Sweeper', 10, '#c86aff', '#ff8af0', '#3a2a6a', 'halo'], ['Abyss Bramble Broom', 0, ...FI]],
    priest: [['Yaksha Prayer Beads', 10, '#ffe27a', '#ffc83a', '#2f9a6a'], ['Sailor Rosary', 0, ...AN], ['Lucky Hand Rosary', 4, '#ffd75a', '#d8304a', '#2f6a4a', 'card'], ['Graveflame Rosary', 8, ...SK], ['Golden Giant Beads', 10, '#8af5ff', '#ffe27a', '#c83a4a', 'halo'], ['Abyss Eye Beads', 7, ...FI]],
    technomancer: [['Toast Hammer', 10, '#ffe27a', '#5fc8b8', '#c8506a'], ['Shipwright Mallet', 0, ...AN], ['Card Shark Wrench', 1, '#ffd75a', '#d8304a', '#2f7a5a', 'card'], ['Graveflame Wrench', 1, ...SK], ['Deluxe Toast Hammer', 10, '#ff8ade', '#8af0ff', '#8a5ad8', 'halo'], ['Abyss Crusher', 0, ...FI]],
    runeblade: [['Rice Field Keris', 10, '#ffd75a', '#d89a3a', '#c8d0dc'], ['Boarding Cutlass', 0, ...AN], ['Royal Flush Saber', 2, '#ffd75a', '#d8304a', '#e8ecf8', 'card'], ['Graveflame Blade', 3, ...SK], ['Moonwater Keris', 10, '#6ae8ff', '#ffe27a', '#8a9af0', 'halo'], ['Abyss Fiend Blade', 4, ...FI]],
    necro: [['Anchor Reaper', 10, '#5ff0e0', '#ffd06a', '#5a7a9a'], ['Twin Tide Scythe', 0, ...AN], ['Peacock Sickle', 1, '#ffd75a', '#2fd0c0', '#1f7a8a', 'pfeath'], ['Graveflame Scythe', 1, ...SK], ['Golden Anchor of the Deep', 10, '#ff8a4a', '#fff0a0', '#d8a02a', 'halo'], ['Abyss Harvest', 0, ...FI]],
    hexslinger: [['Rusty Flintlock', 10, '#ff9a4a', '#ffd06a', '#8a92a8'], ['Admiral Sidearm', 0, ...AN], ['Toaster Blaster', 1, '#ffd83a', '#5fc8b8', '#e8804a', 'toast'], ['Graveflame Pistol', 0, ...SK], ['Ghost Fleet Blunderbuss', 10, '#7dffd8', '#d8fff2', '#2a6a72', 'halo'], ['Abyss Maw', 1, ...FI]],
    chrono: [['Helmsman Hourhand', 10, '#ff5a5a', '#ffd06a', '#9a6238'], ['Eight Bells Clock', 0, ...AN], ['Lucky Seven Hourglass', 1, '#ffd75a', '#d8304a', '#2f7a5a', 'card'], ['Graveflame Hourglass', 1, ...SK], ['Stormwheel of Fate', 10, '#8af0ff', '#ffe27a', '#6a5ad8', 'halo'], ['Abyss Countdown', 0, ...FI]],
    alchemist: [['Honey Pot', 10, '#ffc83a', '#d8904a', '#e8b04a'], ['Captain Teapot', 4, ...AN], ['Toast Jam Jar', 8, '#ff6a8a', '#ffd83a', '#c67f38', 'toast'], ['Graveflame Skull Flask', 2, ...SK], ['Royal Jelly Jar', 10, '#ff8ade', '#ffe27a', '#8a6af0', 'halo'], ['Abyss Reagent Case', 5, ...FI]],
    synthbard: [['Garage Flying V', 10, '#ff8a3a', '#ffe27a', '#c8303e'], ['Shanty Strings', 1, ...AN], ['Peacock Banjo', 1, '#ffd75a', '#2fd0c0', '#1f7a8a', 'pfeath'], ['Graveflame Lute', 0, ...SK], ['Neon Dragon V', 10, '#5cf0ff', '#ff5ab8', '#2a2050', 'halo'], ['Abyss Encore', 0, ...FI]],
    druid: [['Garden Peacock Fan', 10, '#2fd0c0', '#ffd75a', '#2f9a6a'], ['Harbor Signpost', 7, ...AN], ['Beekeeper Branch', 3, '#ffc83a', '#fff0c0', '#8a5a2a', 'honey'], ['Graveflame Fern', 5, ...SK], ['Sapphire Court Fan', 10, '#ff8af0', '#ffe27a', '#3a5ad8', 'halo'], ['Abyss Antlers', 2, ...FI]] };
  for (const cl in CLASSES) { const C = CLASSES[cl], L2 = D[cl]; if (!L2) continue; while (C.w.length < W52) C.w.push(C.w[C.w.length - 1]); L2.forEach(([n, k, c, c2, m, o], i) => { C.w[W52 + i] = n; WT[W52 + i].lk[C.wp] = [k, c, c2, m, o || 0]; (WXN[cl] ||= {})[W52 + i] = k === 10 ? W52N[cl] : WXN[cl][WX0 + WXD[cl][2].findIndex(s => +s.split(',')[1] === k)]; }); }
  // สกินอาวุธใหม่ ใช้ได้ทุกอาชีพ
  const SKN = (n, price, src, c, m, o, d) => ({ n, price, src, c, m, o, d, nw: 52 }), SM = 'ร้านค้า';
  Object.assign(WSKIN, { sktoast: SKN('Buttered Up', 14000, SM, '#ffd83a', '#c67f38', 'toast', 'ขนมปังปิ้งหน้ายิ้มติดอยู่บนอาวุธ หอมจนมอนหันมามอง'), skhoney: SKN('Honey Drip', 20000, SM, '#ffb82a', '#8a5a2a', 'honey', 'รังผึ้งย้อยน้ำผึ้ง มีผึ้งตัวหนึ่งไม่ยอมไปไหน'), skanchor: SKN('Admiral Steel', 34000, SM, '#ffd75a', '#3a5aa8', 'anchor', 'สมอทองบนเหล็กกล้าสีน้ำเงินของกองเรือ'), skpea: SKN('Peacock Plume', 52000, SM, '#ffd75a', '#1f8a8a', 'pfeath', 'ขนนกยูงห้าเส้นกางออกทุกครั้งที่ฟาด'), skhalo: SKN('Fallen Halo', 78000, SM, '#ff5a7a', '#3a3050', 'halo', 'วงแหวนแตกกับปีกสีคืน ของที่ตกลงมาจากฟ้าพร้อมเจ้าของ'), skgrave: SKN('Graveflame', 120000, SM, '#4ab8ff', '#34345a', 'skullf', 'หัวกะโหลกไฟวิญญาณ มองคุณอยู่ตลอดเวลา'), skcard: SKN('Royal Flush', 0, EVS, '#ffd75a', '#1f6a4a', 'card', 'ไพ่สามใบที่ชนะทุกโต๊ะ'), skfiend: SKN('Abyss Fiend', 0, WBSRC, '#ff6a2a', '#6a1834', 'fiend', 'เขาอสูรกับดวงตาที่ไม่เคยหลับ') });
  EVXI.push(['s', 'skcard', 340]);
}
/*/CDAT*/
/*CDAT59*/
// ================= VER 59: ชุดตามภาพของเว็บ + ชุดคิดเอง (นับเป็นราคาขายจริง) =================
{ const G = (g, o) => Object.assign(o, { g }), X = (b, c1, c2, c3, l5, s5, m) => ({ b, c1, c2, c3, l5, s5, sl: c1, ...m }), WM = CP, OF = {
  o59pastel: O('Rainbow Cardigan Day', 1, 4, 5, 1100, LOOM, X('pastel', '#d8c4ff', '#a88af4', '#8ab6e0', 'jeans', 'knit'), 'คาร์ดิแกนหลายสีที่ถักจากไหมเหลือ กลายเป็นตัวที่ทุกคนถามว่าซื้อที่ไหน'),
  o59vknit: O('Bookshop Sweetheart', 1, 8, 7, 2200, LOOM, X('vknit', '#fbf4e6', '#7a4a2e', '#a88058', 'check', null), 'กลิ่นกระดาษเก่ากับกาแฟติดเสื้อมาด้วย'),
  o59trackt: O('Retro Sprint Club', 2, 12, 9, 3900, LOOM, X('trackt', '#24336e', '#e0344a', '#ffffff', 'track', 'track'), 'วอร์มรุ่นคุณพ่อ วิ่งไม่เร็วขึ้นแต่เท่ขึ้น'),
  o59jersey: O('Number Ten', 2, 15, 11, 5600, LOOM, X('jersey10', '#2a5ae0', '#ffffff', '#3a3c44', 'jersey', 'jersey', { sl: null }), 'ตัวหลักของทีมข้างซอย ยิงได้ทุกลูกยกเว้นจุดโทษ'),
  o59dunga: O('Mushroom Picker Dungarees', 2, 18, 13, 7600, LOOM, X('dunga', '#6a9a5a', '#b8783a', '#8a5424', 'cord', 'knit'), 'กระเป๋าใหญ่พอใส่เห็ดกับแมวหนึ่งตัว'),
  o59pdenim: O('Patchwork Denim', 2, 22, 16, 11000, LOOM, X('pdenim', '#6a94c8', '#fff4d8', '#3f649c', 'patch', 'patch'), 'ปะจากยีนส์เจ็ดตัว แต่ละตัวมีเรื่องเล่า'),
  o59trench: O('Rainy Platform Trench', 3, 28, 21, 18500, LOOM, X('trench', '#c8a878', '#6a4a30', '#2e3036', 'black', null), 'โค้ทของคนที่รอรถไฟเที่ยวสุดท้ายทุกคืน'),
  o59shell: O('Ridge Trail Shell', 3, 32, 24, 23500, LOOM, X('shellj', '#5a6238', '#e0702c', '#2c2e34', 'gorp', 'gorp'), 'กันฝนได้ทั้งเมือง เพราะเมืองนี้ฝนไม่เคยหยุด'),
  o59creamb: O('Sunday Cream Blazer', 3, 36, 27, 30000, LOOM, X('creamb', '#f2e6d0', '#b8a084', '#b8a084', 'beige', null), 'ห้ามกินราเมนตอนใส่ตัวนี้'),
  o59dvest: O('Alley Punk Denim', 3, 42, 31, 40000, LOOM, X('dvest', '#7a7e8a', '#c22a38', '#3a3c46', 'punk', 'vest'), 'เสื้อกั๊กยีนส์กับกางเกงลายสก็อต เดินทีซอยทั้งซอยหันมามอง'),
  o59vhunt: O('Crimson Night Hunter', 4, 54, 42, 92000, LOOM, X('vhunt', '#2a2430', '#9a1f34', '#d8dce8', 'gothm', null), 'ลิ่มไม้สี่อันบนสายสะพาย ยังไม่เคยต้องใช้ถึงอันที่ห้า'),
  o59jest: O('Midnight Carnival Jester', 4, 60, 47, 128000, LOOM, X('jesterc', '#5a2a8a', '#e0344a', '#ffd75a', 'jest', 'jest'), 'หัวเราะก่อนมุก แล้วหายไปก่อนจบ'),
  o59mush: O('Mushroom Forest King', 3, 34, 26, 27000, LOOM, X('mushk', '#f4e4c4', '#c8322e', '#5f9a3f', 'cord', null), 'ป่าทั้งป่าเลือกพระราชา แล้วเห็ดชนะขาดลอย'),
  o59techw: O('Cyan Circuit Techwear', 3, 38, 29, 33000, LOOM2, X('techw', '#262a34', '#2fe0e8', '#14171e', 'tech', 'tech'), 'กระเป๋าสิบสองช่อง หาของไม่เจอสักช่อง'),
  o59steam: O('Brasswork Engineer', 3, 40, 30, 36000, LOOM2, X('steamv', '#f0e0c0', '#8a4f28', '#3a2f2c', 'steam', 'poet'), 'ซ่อมได้ทุกอย่างยกเว้นหัวใจ'),
  o59haori: O('Teal Cloud Haori', 3, 44, 33, 45000, LOOM2, X('haori', '#1f7a80', '#e8b45a', '#f0ece4', 'hakama', 'cloud', { sl: '#ffffff' }), 'เมฆทองบนชายเสื้อลอยไปตามลมจริงบนฟ้า'),
  o59puff: O('Silver Orbit Puffer', 3, 46, 35, 52000, LOOM2, X('puffer', '#dfe6f2', '#8a92a4', '#c4cad6', 'puff', 'puff'), 'อุ่นเหมือนกอดก้อนเมฆ และเสียงดังกรอบแกรบเหมือนกัน'),
  o59sakura: O('Sakura Samurai', 4, 50, 39, 74000, LOOM2, X('sakura', '#fbeef2', '#c23a62', '#3a2a4a', 'hakama', null), 'กลีบสุดท้ายร่วงถึงพื้น ก่อนดาบกลับเข้าฝัก'),
  o59avant: O('Monochrome Runway', 4, 53, 41, 88000, LOOM2, X('avantg', '#26262c', '#ffffff', '#1c1c22', 'avant', 'avant'), 'ไม่มีใครรู้ว่าด้านไหนคือด้านหน้า รวมถึงคนออกแบบ'),
  o59pins: O('Pinstripe Syndicate', 4, 56, 44, 104000, LOOM2, X('pinsuit', '#3a3a44', '#b8bcc8', '#16161c', 'pins', 'pins'), 'ประชุมทุกคืนวันศุกร์ วาระเดียวคือขนม'),
  o59dive: O('Abyssal Glow Diver', 4, 58, 45, 116000, LOOM2, X('diver', '#123a48', '#c8862a', '#4affd8', 'tech', 'tech'), 'ลงไปลึกจนปลาต้องถามทางกลับ'),
  o59siam: O('Golden Lai Thai', 4, 62, 48, 142000, LOOM2, X('siamn', '#6a1f4a', '#f0b83a', '#a8782a', null, null), 'ลายกนกทุกเส้นปักด้วยดิ้นทอง ส่องแสงเองตอนฟ้ามืด'),
  o59iceq: G('f', O('Queen of First Snow', 4, 68, 53, 195000, LOOM2, X('iceq', '#d6e8fa', '#ffffff', '#8fc4ea', 'iceb', 'ice', { cf: '#e6f0fb' }), 'หิมะแรกของปีตกตรงที่เธอยืนเสมอ')),
  o59icep: G('m', O('Prince of First Snow', 4, 68, 53, 195000, LOOM2, X('icep', '#c4dcf4', '#ffffff', '#8fc4ea', 'icem', 'icem', { cf: '#e6f0fb' }), 'เย็นชาแค่หน้า ในมือถือโกโก้ร้อน')),
  o59gothq: G('f', O('Crimson Rose Lolita', 4, 70, 55, 220000, LOOM2, X('gothq', '#241c26', '#a01f3c', '#fbf4f6', 'goth', 'goth'), 'ลูกไม้เจ็ดชั้น กุหลาบไม่เคยเหี่ยว และหนามก็ไม่เคยทื่อ')),
  o59gothk: G('m', O('Crimson Rose Count', 4, 70, 55, 220000, LOOM2, X('gothk', '#241c26', '#8f1c36', '#f4eef0', 'gothm', 'gothm'), 'เชิญทุกคนมางานเลี้ยง ยกเว้นพระอาทิตย์')),
  o59cosmo: O('Royal Star Reader', 4, 74, 59, 262000, LOOM2, X('cosmo', '#1f2a66', '#ffd75a', '#3a2a7a', 'black', null), 'เขียนแผนที่ดาวใหม่ทุกคืน เพราะดาวชอบย้ายบ้าน'),
  o59jelly: O('Glass Jellyfish', 4, 76, 61, 285000, LOOM2, X('jelly', '#5a4ac0', '#8affff', '#ff9ae8', 'tech', null, { cf: '#8affff' }), 'ลอยน้ำได้ ลอยฟ้าได้ แต่เดินบันไดลำบากนิดหน่อย') }, HT5 = {
  h59flow: HT('Wildflower Crown', 1, 4, 2, 850, LOOM, 'hk_flow', 'ดอกไม้ห้าสีจากหน้าบ้านห้าหลัง'), h59beret: HT('Bookshop Beret', 1, 8, 4, 1600, LOOM, 'hk_beret', 'ใส่แล้วพูดเรื่องศิลปะได้นานขึ้นสามนาที'),
  h59band: HT('Retro Sweatband', 2, 12, 5, 2600, LOOM, 'hk_band', 'ซับเหงื่อ ซับน้ำฝน ซับน้ำตาหลังแพ้บอส'), h59cap: HT('Street Ten Cap', 2, 15, 6, 4000, LOOM, 'hk_bcap', 'หมวกดำของกัปตันทีมข้างซอย'),
  h59sun: HT('Cool Until Midnight Shades', 2, 22, 9, 7800, LOOM, 'hk_sun', 'คาดไว้บนหัว เพราะฝนตกทั้งวันไม่มีแดดให้กัน'), h59buck: HT('Trail Bucket Hat', 3, 32, 13, 16500, LOOM, 'hk_buck', 'ปีกหมวกรองน้ำฝนได้พอดีหนึ่งแก้ว'),
  h59mush: HT('Royal Mushroom Cap', 3, 34, 13, 18500, LOOM, 'hk_mush', 'มีมงกุฎอยู่บนหมวก และมีหอยทากอยู่ในมงกุฎ'), h59hunt: HT('Night Hunter Hat', 4, 54, 22, 70000, LOOM, 'hk_hunt', 'ปีกหมวกกว้างพอซ่อนรอยยิ้ม'),
  h59jest: HT('Three Bell Jester Hood', 4, 60, 25, 92000, LOOM, 'hk_jest', 'กระดิ่งสามลูก ดังไม่เคยพร้อมกัน'), h59cyg: HT('Cyan Visor Goggles', 3, 38, 15, 23000, LOOM2, 'hk_cyg', 'มองเห็นสัญญาณไวไฟเป็นสีฟ้า'),
  h59brass: HT('Brasswork Goggles', 3, 40, 16, 26000, LOOM2, 'hk_brass', 'เลนส์สองชั้น ชั้นแรกกันควัน ชั้นสองกันคนรู้ว่าง่วง'), h59silv: HT('Chrome Orbit Shades', 3, 46, 18, 37000, LOOM2, 'hk_silv', 'สะท้อนทุกอย่างยกเว้นคำวิจารณ์'),
  h59kasa: HT('Sakura Kasa', 4, 50, 20, 55000, LOOM2, 'hk_kasa', 'หมวกสานของนักดาบที่หยุดดูดอกไม้เสมอ'), h59angl: HT('Anglerfish Dive Helm', 4, 58, 24, 84000, LOOM2, 'hk_angl', 'ไฟล่อเหยื่อ ใช้หากุญแจห้องได้ด้วย'),
  h59mali: HT('Jasmine Gold Chada', 4, 62, 26, 102000, LOOM2, 'hk_mali', 'มาลัยร้อยสดทุกเช้า หอมไปถึงปากซอย'), h59iceh: G('f', HT('First Snow Plume Hat', 4, 68, 29, 142000, LOOM2, 'hk_iceh', 'ขนนกสามเส้นจากนกที่บินผ่านหิมะแรก')),
  h59icec: G('m', HT('First Snow Crown', 4, 68, 29, 142000, LOOM2, 'hk_icec', 'ผลึกห้ายอด ไม่เคยละลาย แม้อยู่ใกล้คนที่ชอบ')), h59gothb: G('f', HT('Rose Garden Bonnet', 4, 70, 30, 158000, LOOM2, 'hk_gothb', 'หมวกใบเล็กบนหมวกใบใหญ่ บนสวนกุหลาบ')),
  h59gothm: G('m', HT('Rose Count Top Hat', 4, 70, 30, 158000, LOOM2, 'hk_gothm', 'ข้างในมีค้างคาวหนึ่งตัว หลับอยู่')), h59orbit: HT('Orbit Diadem', 4, 74, 32, 184000, LOOM2, 'hk_orbit', 'ดาวเคราะห์สี่ดวงโคจรรอบหัว ดวงที่ห้ากำลังมา'),
  h59jely: HT('Jellyfish Bell', 4, 76, 33, 198000, LOOM2, 'hk_jely', 'นุ่มมาก เย็นมาก และแอบหายใจอยู่') }, CP5 = {
  k59fairy: WM('Frost Fairy Wings', 4, 68, 21, 165000, LOOM2, '#b8dcf8', '#5fc0f4', 'fairyw', { spd: .03, mpr: .3 }, 'ปีกบางเหมือนแผ่นน้ำแข็งบนแก้ว กระพือแล้วหิมะโปรย') };
  for (const [T, S] of [[OUTFITS, OF], [HATS, HT5], [CAPES, CP5]]) { for (const k in S) { S[k].nw = 59; if (S[k].g === undefined) S[k].g = ''; } Object.assign(T, S); }
}
/*/CDAT59*/
/*CDAT61*/
// ================= VER 61: ชุดนักเดินทาง (ชื่อเสียง) + ของเทศกาลปีใหม่ + บอสเทศกาล =================
{ const RP = 'ชื่อเสียงรวมทุกแมพ', NY = 'เทศกาลปีใหม่', o = O('Rover of Nineteen Maps', 4, 30, 24, 0, RP, { b: 'rove', c1: '#8a6a44', c2: '#3f6a5a', c3: '#ffd06a', l5: 'gorp', s5: null, sl: '#8a6a44' }, 'รอยปะทุกจุดคือหนึ่งแมพที่เคยเดินผ่าน เจ้าของเดิมไม่เคยหลงทางเลย แค่บางทีถึงช้า');
  o.g = ''; OUTFITS.o61rove = o;
  const H = { h61way: HT('Lanternbrim Explorer Hat', 3, 15, 11, 0, RP, 'hk_way', 'แผนที่เหน็บข้างหมวก ตะเกียงห้อยปีกหมวก เดินกลางคืนได้โดยไม่ต้องถือไฟ'), h61spark: HT('Countdown Cone', 4, 10, 14, 0, NY, 'hk_spark', 'นาฬิกาบนหมวกเดินถูกแค่วันเดียวในหนึ่งปี') };
  const C = { k61pack: CP('Everything I Own', 3, 20, 10, 0, RP, '#b8844a', '#ffd06a', 'pack61', { spd: .02, hp: .03 }, 'ที่นอนหนึ่ง กาน้ำหนึ่ง ธงหนึ่ง ที่เหลือคือของที่ยังไม่รู้ว่าเอามาทำไม'), k61comp: CP('Compass of the Nineteen Roads', 4, 40, 20, 0, RP, '#d89a3a', '#ffd97a', 'comp61', { spd: .04, crit: .03 }, 'เข็มไม่ได้ชี้ทิศเหนือ มันชี้ไปที่ที่เรายังไม่เคยไป'), k61rock: CP('Midnight Rocket Quiver', 4, 10, 13, 0, NY, '#24306e', '#ffd75a', 'rock61', { atk: .02, spd: .02 }, 'ห้านัดสุดท้ายของปี ห้ามยืนใกล้ผ้าม่าน') };
  for (const [T, S] of [[HATS, H], [CAPES, C]]) { for (const k in S) S[k].g = ''; Object.assign(T, S); }
  Object.defineProperty(MOBS, 'fb_toad', { value: mob('Baron Boomtoad', 1, 9, '', 2.3, 6.2, { ag: 1, tw: 1, tr: 3, boss: 1, tl: 6, bk: 3, fs: 1 }), enumerable: false });
}
/*/CDAT61*/
