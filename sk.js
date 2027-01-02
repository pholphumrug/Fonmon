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
/*CDAT62*/
// ================= VER 62: แผ่นดินเถ้าทอง นครเถ้าทอง (เขต 19) และ 4 แมพรอบเมือง (20-23) =================
// ทะเบียนเมือง: เขตเมือง, คำนำหน้าห้องร้าน, คำนำหน้าคนขาย, คนวาร์ป, ชื่อสั้น, เควสแรก, สี
const TWD = { 14: { z: 14, r: 'k_', n: 's_', warp: 'warp2', nm: 'เซเลสเทีย', ch: 2, q1: 'sc1', c: '#ffd27a', d: '#e8871c' }, 19: { z: 19, r: 'a_', n: 'e_', warp: 'warp3', nm: 'นครเถ้าทอง', ch: 3, q1: 'at1', c: '#ffb84a', d: '#a8501c' } }, twOf = z => z < 14 ? 0 : 14 + ((z - 14) / 5 | 0) * 5, twD = z => TWD[twOf(z)] || null, twR = id => Object.values(TWD).find(t => id.startsWith(t.r)) || null, twN = id => Object.values(TWD).find(t => id.startsWith(t.n)) || null;
ZONES.push(
  { n: 'นครเถ้าทอง', x: 0, z: 952, d: 'เขตปลอดภัย เมืองใต้ต้นไม้ทองที่ไหม้ไปครึ่งต้น' },
  { n: 'ทุ่งรวงทองไหม้', x: -238, z: 950, d: 'ข้าวสุกพร้อมกันทั้งทุ่งในคืนที่ไฟมา ไม่มีใครได้เกี่ยว · เวล 60–69' },
  { n: 'ป่ารากทอง', x: -122, z: 758, d: 'รากของต้นไม้ทองโผล่ขึ้นมาหายใจ และมันจำคนเดินผ่านได้ · เวล 70–79' },
  { n: 'สุสานอัศวินเถ้า', x: 122, z: 758, d: 'ดาบทุกเล่มปักไว้เพื่อรอเจ้าของกลับมาหยิบ · เวล 80–89' },
  { n: 'บัลลังก์เพลิงหลับ', x: 238, z: 950, d: 'ไฟใต้หินยังหายใจอยู่ อย่าปลุกคนที่นั่งตรงกลาง · เวล 90–99' });
Object.assign(MOBS, {
  cinhare: mob('Cinder Hare', 60, 20, 'Smoldering Tuft', 3.2, 2.1, { ag: 1, bh: 'leap' }), strawsen: mob('Straw Sentinel', 64, 20, 'Burnt Straw', 2, 2.9, { ag: 1, bh: 'guard' }), embwisp: mob('Ember Wisp', 67, 20, 'Wisp Ember', 2.7, 2, { ag: 1, fly: .9, bh: 'spit', rng: 8 }),
  ambhound: mob('Amber Hound', 70, 21, 'Amber Fang', 3.3, 2.5, { ag: 1, bh: 'pack' }), rootwalk: mob('Root Walker', 73, 21, 'Golden Root', 1.9, 3.1, { ag: 1, bh: 'charge' }), barkmask: mob('Bark Mask Dancer', 77, 21, 'Splintered Mask', 2.6, 2.6, { ag: 1, bh: 'blink' }),
  ashsquire: mob('Ash Squire', 80, 22, 'Ashen Crest', 2.4, 2.8, { ag: 1, bh: 'guard' }), bonecour: mob('Bone Courser', 83, 22, 'Hollow Hoof', 3.4, 3, { ag: 1, bh: 'charge' }), tollmonk: mob('Toll Monk', 87, 22, 'Cracked Bell', 1.9, 2.8, { ag: 1, bh: 'nova' }),
  magmite: mob('Magmite', 90, 23, 'Molten Shell', 2.2, 2.4, { ag: 1, bh: 'split' }), chainward: mob('Chainwarden', 93, 23, 'Oath Chain', 2.2, 3.2, { ag: 1, bh: 'line', rng: 8 }), cinwyrm: mob('Cinder Wyrm', 96, 23, 'Wyrm Coal', 2.6, 3, { ag: 1, fly: .5, bh: 'spit', rng: 9 }),
  harvestr: mob('The Last Harvester', 68, 20, '', 2.3, 4.4, { mini: 1, kin: 'strawsen', egg: 4, c: '#ffb84a' }), eldburl: mob('Elder Burl', 78, 21, '', 1.9, 4.8, { mini: 1, kin: 'rootwalk', egg: 4, c: '#ffd86a' }),
  nameless: mob('Sir Nameless', 88, 22, '', 2.4, 4.4, { mini: 1, kin: 'ashsquire', egg: 4, c: '#8ab8ff' }), kilnheart: mob('Kilnheart', 98, 23, '', 1.9, 4.9, { mini: 1, kin: 'magmite', egg: 4, c: '#ff7a2a' }),
  granary: mob('Granary Colossus', 69, 20, 'Seed of the First Field', 2, 6.2, { boss: 1, sk: 9, c: '#ffb03a', gate: [-288, 900] }), rootmom: mob('Mother of Roots', 79, 21, 'Heartwood', 2, 6, { boss: 1, sk: 10, c: '#ffd86a', gate: [-172, 708] }),
  cinderv: mob('Marshal Cinderveil', 89, 22, "Marshal's Ember", 2.5, 5.6, { boss: 1, sk: 12, c: '#8ab8ff', gate: [172, 708] }), aurelan: mob('King Aurelan, the Unburnt', 99, 23, 'Crown Splinter', 2.3, 6.2, { boss: 1, sk: 14, c: '#ff8a2a', gate: [288, 900] }),
});
['granary', 'rootmom', 'cinderv', 'aurelan'].forEach((k, i) => { const r = { id: k, boss: 1, n: 'ห้องบอส ' + MOBS[k].n, x: 796 + i * 96, z: -338, w: 54, d: 54 }; ROOMS.push(r); MOBS[k].at = [r.x, r.z - 11]; });
Object.assign(SKS, { 20: 'ร้านแลกของทุ่งรวงทองไหม้', 21: 'ร้านแลกของป่ารากทอง', 22: 'ร้านแลกของสุสานอัศวินเถ้า', 23: 'ร้านแลกของบัลลังก์เพลิงหลับ' });
const LOOM3 = 'ห้องเสื้อแม่ผ้าคลุม'; // ร้านเสื้อของนครเถ้าทอง
{ const X = (b, c1, c2, c3, l5, s5, m) => ({ b, c1, c2, c3, l5, s5, sl: c1, ...m }), W3 = 'เควสเมืองนครเถ้าทอง: ใครเผาต้นไม้ทอง';
  const OF = {
    o62reap: O('Last Harvest Reaper', 4, 62, 50, 0, SKS[20], X('reap62', '#5a3a28', '#e8b448', '#a83a2a', 'crow62', null), 'รวงข้าวบนไหล่ยังสุกอยู่ คนใส่ไม่เคยหิวแต่เหงาบ่อย'),
    o62gold: O('Boughs of the Golden Tree', 4, 72, 60, 0, SKS[21], X('goldp', '#f4ead0', '#d89a2a', '#b8862a', 'beige', null), 'ใบไม้ทุกใบเก็บจากกิ่งฝั่งที่รอดไฟ'),
    o62vigil: O('Vigil of the Ash Knight', 5, 82, 73, 0, SKS[22], X('vigil62', '#8a8c9c', '#3a4a8a', '#c8a050', 'gothm', null), 'เกราะที่ยืนเฝ้าสุสานมาร้อยปี ยังอุ่นอยู่ข้างใน'),
    o62ember: O('Emberforged Regalia', 5, 92, 84, 0, SKS[23], X('emberk', '#5a5058', '#e0a030', '#ff9a2a', 'gothm', null), 'รอยร้าวบนเกราะคือแผนที่ของคืนที่ไฟไหม้'),
    o62noble: O('Gilded Dusk Court', 4, 66, 52, 176000, LOOM3, X('noble62', '#5a1f34', '#f0c050', '#f6ead0', 'court62', null), 'งานเลี้ยงคืนสุดท้ายของวัง เพลงยังไม่ทันจบ'),
    o62crow: O('Ashfeather Wanderer', 4, 76, 62, 290000, LOOM3, X('crow62', '#2c2a36', '#8a3a2a', '#c8a878', 'crow62', null), 'ขนกาทุกเส้นเปื้อนเถ้า ฝนห้าเมืองยังล้างไม่ออก') };
  const HT6 = {
    h62straw: HT('Reaper Straw Hat', 4, 61, 27, 0, SKS[20], 'hk_strw62', 'ปีกหมวกไหม้ไปข้างหนึ่ง อีกข้างยังมีดอกข้าว'), h62twig: HT('Golden Twig Circlet', 4, 71, 31, 0, SKS[21], 'hk_twig', 'งอกใบใหม่ปีละหนึ่งใบ'),
    h62helm: HT('Nameless Greathelm', 5, 81, 38, 0, SKS[22], 'hk_nmls62', 'ชื่อข้างในถูกขูดออก แต่ลายมือสวยมาก'), h62crown: HT('Crown of Embers', 5, 91, 44, 0, SKS[23], 'hk_ember', 'ร้อนเสมอ และหนักขึ้นทุกครั้งที่มีคนคุกเข่า'),
    h62mask: HT('Half-Gilt Masquerade', 4, 66, 28, 120000, LOOM3, 'hk_mask62', 'ครึ่งหนึ่งยิ้ม อีกครึ่งจำไม่ได้ว่ายิ้มทำไม'), h62crow: HT('Ash Crow Hood', 4, 76, 33, 205000, LOOM3, 'hk_crow62', 'มีอีกาตัวหนึ่งเกาะมาด้วย ไม่คิดค่าโดยสาร') };
  const CP6 = {
    k62sheaf: CP('Harvest Sheaf Bundle', 4, 62, 20, 0, SKS[20], '#e8b448', '#8a4a2a', 'sheaf62', { hp: .05, gold: .05 }, 'มัดรวงข้าวกับเคียวคู่ แบกทั้งทุ่งไว้บนหลัง'), k62amber: CP('Amber Leaf Wings', 4, 73, 23, 0, SKS[21], '#ffb83a', '#fff0b0', 'amber62', { heal: .06, mpr: .35 }, 'ใบไม้โปร่งแสงเจ็ดใบ มีแมลงโบราณหลับอยู่ใบหนึ่ง'),
    k62tomb: CP('Seven Swords Vigil', 5, 83, 27, 0, SKS[22], '#c8ccd8', '#8ab8ff', 'tomb62', { atk: .05, def: .04 }, 'ดาบเจ็ดเล่มของคนที่ไม่ได้กลับ ลอยตามไปทุกสนาม'), k62chain: CP('Molten Oath Chains', 5, 93, 31, 0, SKS[23], '#4a3438', '#ff7a2a', 'chain62', { atk: .06, crit: .03 }, 'โซ่ที่ล่ามพระราชาไว้ ขาดออกมาสี่เส้น'),
    k62bough: CP('Half-Burnt Bough', 5, 98, 34, 0, W3, '#d89a2a', '#ffe48a', 'twig', { atk: .06, hp: .06, spd: .03 }, 'กิ่งหนึ่งไหม้ อีกกิ่งผลิใบ ทั้งสองกิ่งเป็นต้นเดียวกัน'),
    k62velv: CP('Knight Mantle of the Court', 4, 66, 21, 142000, LOOM3, '#7a1f34', '#f0c050', 'mantle62', { def: .05, hp: .02 }, 'ขนเฟอร์ขาวรอบคอ เข็มกลัดยังติดตราของราชสำนัก') };
  for (const [T, S] of [[OUTFITS, OF], [HATS, HT6], [CAPES, CP6]]) { for (const k in S) { S[k].nw = 62; S[k].g = ''; } Object.assign(T, S); }
  Object.assign(CHARMS, { c62seed: CH('Seed of Tomorrow', 4, 63, { gold: .08, hp: .05 }, 0, SKS[20], 'leaf', 'เมล็ดเดียวที่ไม่ไหม้ มันร้อนนิด ๆ ตอนกลางคืน'), c62amb: CH('Fly in Amber', 4, 74, { heal: .1, cdr: .05 }, 0, SKS[21], 'gem', 'แมลงข้างในกะพริบตาทุกเที่ยงคืน'), c62bell: CH('Bell Without a Tongue', 5, 84, { def: .07, hp: .06 }, 0, SKS[22], 'bell', 'ตีแล้วไม่ดัง แต่ทุกคนหันมามอง'), c62coal: CH('Coal That Remembers', 5, 94, { atk: .08, crit: .04 }, 0, SKS[23], 'flame', 'อุ่นมือได้ทั้งชีวิต ห้ามเป่า') });
  const SN = (n, z, c, m, o, d) => ({ n, price: 0, src: SKS[z], c, m, o, d, nw: 62 });
  Object.assign(WSKIN, { sk62wheat: SN('Golden Wheatfall', 20, '#ffc84a', '#b8742a', 'wheat62', 'รวงข้าวทองงอกรอบอาวุธ ฟันแล้วเมล็ดร่วงเป็นประกาย'), sk62root: SN('Rootbound Amber', 21, '#ffb03a', '#8a6236', 'root62', 'รากทองรัดอำพันก้อนใหญ่ไว้แน่น'), sk62grave: SN('Graveknight Oath', 22, '#8ab8ff', '#a8a8ba', 'knight62', 'หมวกเกราะไร้หน้ากับปีกดาบสองข้าง ตาเรืองสีน้ำเงิน'), sk62king: SN('Sovereign Ember', 23, '#ff7a2a', '#3a2a30', 'crown62', 'มงกุฎเพลิงลอยเหนืออาวุธ เถ้าร่วงขึ้นฟ้า') });
}
// อาวุธประจำแมพ 4 ชิ้นต่อคลาส
const SKW2 = WT.length;
WT.push({ lv: 67, atk: 164, r: 4, price: 0, src: SKS[20], nw: 62, m: { hp: .05, leech: .005 }, look: { v: 4, c: '#ffc84a', m: '#a8743a', o: 'wheat62' } }, { lv: 77, atk: 189, r: 4, price: 0, src: SKS[21], nw: 62, m: { cdr: .04, mpr: .35 }, look: { v: 5, c: '#ffb03a', m: '#8a6a3a', o: 'root62' } }, { lv: 87, atk: 226, r: 5, price: 0, src: SKS[22], nw: 62, m: { def: .04, crit: .04 }, look: { v: 6, c: '#8ab8ff', m: '#b0b0c2', o: 'knight62' } }, { lv: 97, atk: 252, r: 5, price: 0, src: SKS[23], nw: 62, m: { atk: .06, crit: .04 }, look: { v: 7, c: '#ff7a2a', m: '#4a343a', o: 'crown62' } });
for (const [k, w] of Object.entries({
  aegis: ['Barn Door of the Last Field', 'Rootplate Aegis', 'Gate of Unmarked Graves', 'Throneguard Rampart'], magepunk: ['Threshing Fists', 'Amberclaw Gauntlets', 'Bell Ringer Fists', 'Kiln Hammers'], wizard: ['Wheatstalk Staff', 'Amber Heart Staff', 'Candle for the Fallen', 'Scepter of the Unburnt'],
  witch: ['Cinder Straw Broom', 'Goldroot Besom', 'Mourning Bell Broom', 'Broom of the Burning Court'], priest: ['Seedcorn Rosary', 'Resin Tear Rosary', 'Knell Rosary', 'Prayer Before the Fire'], technomancer: ['Combine Wrench', 'Sap Pump Wrench', 'Gravewright Tool', 'Foundry King Wrench'],
  runeblade: ['Harvest Moon Blade', 'Barkbiter', 'Oath of Ash', 'Last Light of Aurelan'], necro: ['The Field Remembers', 'Sickle of Slow Roots', 'Procession Scythe', "King's Funeral"], hexslinger: ['Scarecrow Repeater', 'Resin Slinger', 'Tombstone Twins', 'Ember Court Revolver'],
  ninja: ['Chaff Cutter', 'Thorn of Gold', 'Silent Bell Knife', 'Cinder Throne Kunai'], dread: ['Scythe-Edge Claymore', 'Heartwood Cleaver', 'Nameless Greatsword', 'Kingsburner'], chrono: ['Harvest Hourglass', 'Ring Count Clock', 'Midnight Knell', 'The Night It Burned'],
  alchemist: ['Barley Spirits', 'Bottled Sunroot', 'Incense of Ash', 'Molten Crown Flask'], synthbard: ['Hayloft Fiddle', 'Hollow Trunk Lute', 'Requiem in Steel', 'Anthem of the Burnt King'], druid: ['Sheaf Mother', 'Goldroot Antler', 'Gravebloom Branch', 'Bough of Two Seasons'] })) { const C = CLASSES[k]; while (C.w.length < SKW2) C.w.push(C.w[C.w.length - 1]); w.forEach((n, i) => { C.w[SKW2 + i] = n; }); }
Object.assign(SKSH, {
  20: [['hat', 'h62straw', 30000, [['cinhare', 16]]], ['cape', 'k62sheaf', 42000, [['strawsen', 16]]], ['charm', 'c62seed', 50000, [['embwisp', 12], ['cinhare', 10]]], ['outfit', 'o62reap', 76000, [['strawsen', 20], ['embwisp', 14]]], ['wep', SKW2, 95000, [['cinhare', 18], ['strawsen', 18], ['granary', 1]]], ['skin', 'sk62wheat', 80000, [['embwisp', 18], ['granary', 2]]], ['pet', 'strawchk', 110000, [['strawsen', 24], ['granary', 3]]]],
  21: [['hat', 'h62twig', 44000, [['rootwalk', 16]]], ['cape', 'k62amber', 60000, [['ambhound', 18]]], ['charm', 'c62amb', 70000, [['ambhound', 12], ['barkmask', 10]]], ['outfit', 'o62gold', 105000, [['rootwalk', 20], ['barkmask', 16]]], ['wep', SKW2 + 1, 135000, [['ambhound', 20], ['rootwalk', 18], ['rootmom', 2]]], ['skin', 'sk62root', 110000, [['barkmask', 18], ['rootmom', 2]]], ['pet', 'ambfawn', 165000, [['ambhound', 26], ['rootmom', 4]]]],
  22: [['hat', 'h62helm', 66000, [['ashsquire', 18]]], ['cape', 'k62tomb', 88000, [['bonecour', 18]]], ['charm', 'c62bell', 100000, [['tollmonk', 14], ['ashsquire', 10]]], ['outfit', 'o62vigil', 155000, [['ashsquire', 22], ['tollmonk', 16]]], ['wep', SKW2 + 2, 205000, [['bonecour', 22], ['tollmonk', 18], ['cinderv', 2]]], ['skin', 'sk62grave', 160000, [['ashsquire', 20], ['cinderv', 3]]], ['pet', 'tombpup', 240000, [['bonecour', 28], ['cinderv', 4]]]],
  23: [['hat', 'h62crown', 96000, [['magmite', 20]]], ['cape', 'k62chain', 125000, [['chainward', 20]]], ['charm', 'c62coal', 140000, [['cinwyrm', 14], ['magmite', 12]]], ['outfit', 'o62ember', 230000, [['chainward', 24], ['cinwyrm', 18]]], ['wep', SKW2 + 3, 330000, [['chainward', 24], ['cinwyrm', 22], ['aurelan', 2]]], ['skin', 'sk62king', 240000, [['cinwyrm', 22], ['aurelan', 3]]], ['pet', 'kilnsal', 360000, [['magmite', 30], ['aurelan', 5]]]],
});
// ---------- ชาวเมือง ----------
{ const N = (id, as, n, role, dx, dz, look) => ({ id, as, n, role, x: dx, z: 952 + dz, look, t2: 1, tw: 19 });
  NPCS.push(
    N('e_smith', 'smith', 'ช่างถ่าน', 'อาวุธ / สกิน / ตีบวก', -20.0, 38.5, LK('m', 'mohawk', '#c8482a', '#a56b45', '#ff9a3a', { b: 'jacket', c1: '#3a2f34', c2: '#ff8a3a', c3: '#5a4a48' }, 'goggles', { wp: 'wrench', wc: '#ff8a3a' })),
    N('e_tailor', 'tailor', 'แม่ผ้าคลุม', 'ชุดและหมวก', -27.4, -5.0, LK('f', 'long', '#8a2a3a', '#eab88f', '#c23a5e', { b: 'gown', c1: '#7a1f34', c2: '#f0c050', c3: '#f6ead0' }, 'h62mask')),
    N('e_moon', 'moon', 'หมอทราย', 'เครื่องราง', 28.0, -44.0, LK('m', 'long', '#e9e6f2', '#70452e', '#d18a1e', { b: 'robe', c1: '#3a3a78', c2: '#ffc84a', c3: '#e8d8b0' }, 0, { wp: 'staff', wc: '#ffc84a' })),
    N('e_salon', 'salon', 'คุณหน้ากาก', 'แต่งตัวละคร / พาหนะ', -28.0, -44.0, LK('f', 'hime', '#f0d8a0', '#ffe6d3', '#8a45d8', { b: 'dress', c1: '#fff4e4', c2: '#e8b040', c3: '#c87a8a' }, 'h62mask')),
    N('e_bank', 'bank', 'เฒ่าโล่ทอง', 'ฝาก-ถอนของ', 27.4, -5.0, LK('m', 'slick', '#c9c2d6', '#eab88f', '#3a2a3c', { b: 'armor', c1: '#c8a050', c2: '#fff0b0', c3: '#5a3a2a' }, 0)),
    N('e_chef', 'chef', 'ป้าหม้อเหล็ก', 'สตูหม้อใหญ่', 20.0, 39.5, LK('f', 'topknot', '#6b4128', '#cf9468', '#2fa36b', { b: 'barista', c1: '#f4e4c8', c2: '#a8482a', c3: '#5a3a2a' }, 0)),
    N('e_load', 'load', 'เซอร์หลับใน', 'โรงพักอัศวิน', 20.0, 51.6, LK('m', 'short', '#d8b070', '#ffe6d3', '#4a7bf0', { b: 'armor', c1: '#b8bccc', c2: '#c8a050', c3: '#a83a34' }, 'h62helm')),
    N('e_trainer', 'trainer', 'ครูประจำสาย', 'สอนสกิล / จุติ', 27.4, 4.2, null),
    N('e_pot', 'pot', 'ยายยางไม้', 'ขายยา / รับซื้อวัตถุดิบ', -20.0, 50.6, LK('f', 'bob', '#e9e6f2', '#cf9468', '#d18a1e', { b: 'robe', c1: '#6a7a3a', c2: '#ffc04a', c3: '#4a3a24' }, 'h62twig')),
    N('e_board', 'board', 'พรานเขาหัก', 'ใบล่าค่าหัว (ทำซ้ำได้)', -27.4, 4.2, LK('m', 'dread', '#3a2a24', '#70452e', '#2fa36b', { b: 'viking', c1: '#5a4a3a', c2: '#c8a878', c3: '#8a3a2a' }, 0, { wp: 'gun', wc: '#ff9a4a' })),
    N('warp3', 'warp', 'น้องเถ้า', 'วาร์ปไปทุกที่', 9.0, 13.0, LK('f', 'twin', '#c8c4d0', '#ffe6d3', '#ff8a3a', { b: 'robe', c1: '#4a4450', c2: '#ff9a3a', c3: '#e8d8b0', cape: '#6a5a5a' }, 'halo', { wp: 'staff', wc: '#ff9a3a' })),
    N('evara', 0, 'เอวารา', 'ผู้สำเร็จราชการนครเถ้าทอง', 3.0, -55.0, LK('f', 'long', '#f4e4b8', '#ffe6d3', '#d18a1e', { b: 'goldp', c1: '#f4ead0', c2: '#d89a2a', c3: '#b8862a', cape: '#8a2a34' }, 'h62twig', { wp: 'staff', wc: '#ffd86a' })),
    N('coach3', 0, 'สารถีไร้หน้า', 'รถม้าโครงกระดูก สถานีปลายทาง', -7.5, 66.0, LK('m', 'short', '#2a2430', '#b9a7e6', '#5fd8ff', { b: 'coat', c1: '#2a2430', c2: '#8ab8ff', c3: '#4a3a4a', cape: '#1c1824' }, 'h62crow')));
  NPCS.push({ id: 'coach1', n: 'สารถีไร้หน้า', role: 'รถม้าโครงกระดูกไปนครเถ้าทอง', x: 9.6, z: 93, look: NPCS[NPCS.length - 1].look });
  const Z = (id, zi, n, role, dx, dz, look) => ({ id, n, role, x: ZONES[zi].x + dx, z: ZONES[zi].z + dz, look, mg: zi });
  NPCS.push(
    Z('ruang', 20, 'ลุงรวง', 'คนเฝ้ายุ้งคนสุดท้าย / ร้านแลกของ', 62, 22, LK('m', 'curly', '#c9c2d6', '#a56b45', '#6b4128', { b: 'reap62', c1: '#5a3a28', c2: '#e8b448', c3: '#a83a2a' }, 'h62straw')),
    Z('ampan', 21, 'อำพัน', 'คนฟังเสียงราก / ร้านแลกของ', 22, 62, LK('f', 'braid', '#e8a83a', '#cf9468', '#2fa36b', { b: 'dress', c1: '#f4e4c0', c2: '#c88a2a', c3: '#6a7a3a' }, 'h62twig')),
    Z('rakang', 22, 'พี่ระฆัง', 'คนตีระฆังสุสาน / ร้านแลกของ', -22, 62, LK('m', 'wavy', '#4a4a68', '#eab88f', '#4a7bf0', { b: 'vigil62', c1: '#8a8c9c', c2: '#3a4a8a', c3: '#c8a050' }, 0, { wp: 'staff', wc: '#8ab8ff' })),
    Z('calix', 23, 'คาลิกซ์', 'ช่างดับไฟของราชสำนัก / ร้านแลกของ', -62, -22, LK('f', 'bob', '#c8482a', '#70452e', '#ff9a3a', { b: 'coat', c1: '#4a3438', c2: '#ff9a3a', c3: '#2a2024' }, 'goggles')));
}
// ---------- เควสของนครเถ้าทอง: ใครเผาต้นไม้ทอง ----------
{ const S = (pre, fr, q) => Object.assign(q, { ch: 3, pre, fr }), B = q => Object.assign(q, { big: 1 });
  SIDES.push(
    S(0, 'coach1', Qz('at1', 'จดหมายเชิญสีเถ้า', 60, 'evara', 'talk', 0, 0, 'มีรถม้าโครงกระดูกมาจอดที่ตรอกนีออน สารถีไม่มีหน้าแต่มีจดหมายถึงคุณ ขึ้นรถไปนครเถ้าทอง แล้วไปหาเอวาราใต้ต้นไม้ทอง', 'จดหมายฉบับนั้นฉันเขียนไว้นานแล้ว ก่อนที่มือจะสั่น ต้นไม้ทองไหม้ไปครึ่งต้นในคืนเดียว พระราชาหายไปในคืนเดียวกัน คนทั้งเมืองเชื่อว่าท่านเผามันเอง ฉันอยากรู้ว่าทำไม', { g: 22000, x: .5, core: 5 })),
    S('at1', 'evara', Qz('at2', 'กระต่ายที่คาบไฟ', 61, 'ruang', 'kill', 'cinhare', 14, 'ปราบ Cinder Hare ในทุ่งรวงทองไหม้ แล้วไปหาลุงรวงที่เฝ้ายุ้ง', 'คืนนั้นกระต่ายทั้งทุ่งวิ่งหนีมาทางนี้ ขนติดไฟทุกตัว มันหนีมาจากต้นไม้ ไม่ใช่วิ่งเข้าไปหา จำไว้นะ', { g: 26000, x: .8, core: 5 })),
    S('at2', 'ruang', Qz('at3', 'ฟางที่ยังยืนเฝ้า', 65, 'ruang', 'mat', 'strawsen', 12, 'เก็บ Burnt Straw จาก Straw Sentinel มาให้ลุงรวงดูรอยไหม้', 'รอยไหม้มาจากข้างใน ข้าวพวกนี้เน่าก่อนไหม้ มีอะไรกินรากมันอยู่ก่อนแล้ว', { g: 30000, x: .8, core: 6 })),
    S('at3', 'ruang', B(Qz('at4', 'ยุ้งที่ลุกขึ้นเดิน', 68, 'ruang', 'kill', 'granary', 1, 'ล้ม Granary Colossus ที่กลืนยุ้งข้าวทั้งหลังไว้ในท้อง', 'ในท้องมันมีรากสีดำ รากของต้นไม้ทองเอง ไปถามคนที่ฟังเสียงรากเป็นเถอะ เธอชื่ออำพัน', { g: 78000, x: 1.1, core: 12 }))),
    S('at4', 'ruang', Qz('at5', 'เสียงจากใต้ดิน', 71, 'ampan', 'kill', 'ambhound', 16, 'ฝ่าฝูง Amber Hound ในป่ารากทอง ไปหาอำพัน', 'แนบหูสิ ได้ยินไหม รากมันหิว มันกินความทรงจำของคนที่เดินผ่าน ฉันลืมชื่อแม่ไปแล้วเมื่อปีก่อน', { g: 36000, x: .8, core: 6 })),
    S('at5', 'ampan', Qz('at6', 'หน้ากากของคนที่ถูกลืม', 76, 'ampan', 'mat', 'barkmask', 14, 'เก็บ Splintered Mask จาก Bark Mask Dancer หน้ากากทุกใบเคยเป็นใบหน้าของใครสักคน', 'ใบนี้ฉันจำได้ เป็นช่างทำขนมหน้าวัง ทั้งเมืองลืมเขาหมดแล้ว แต่เปลือกไม้ยังจำอยู่', { g: 42000, x: .8, core: 7 })),
    S('at6', 'ampan', B(Qz('at7', 'แม่ของรากทั้งปวง', 78, 'ampan', 'kill', 'rootmom', 1, 'ล้ม Mother of Roots แล้วถามว่าเธอกินอะไรอยู่ในคืนที่ไฟไหม้', 'เธอบอกว่ากำลังจะกินคนทั้งเมือง แต่มีชายคนหนึ่งจุดไฟขวางไว้ เขามากับอัศวินร้อยคน ไปถามคนตีระฆังที่สุสาน', { g: 110000, x: 1.1, core: 14 }))),
    S('at7', 'ampan', Qz('at8', 'ร้อยดาบที่ปักรอ', 81, 'rakang', 'kill', 'ashsquire', 16, 'ปราบ Ash Squire ในสุสานอัศวินเถ้า แล้วไปหาพี่ระฆัง', 'พวกเขาถือคบไฟเข้าไปเองทั้งร้อยคน ไม่มีใครถูกบังคับ ฉันตีระฆังส่งพวกเขา แล้วก็ยังไม่ได้หยุดตีเลย', { g: 50000, x: .8, core: 8 })),
    S('at8', 'rakang', B(Qz('at9', 'จอมทัพใต้ผ้าคลุมเถ้า', 88, 'rakang', 'kill', 'cinderv', 1, 'ล้ม Marshal Cinderveil แล้วฟังคำสั่งสุดท้ายที่เขายังเฝ้าอยู่', 'คำสั่งสุดท้ายคือ ห้ามบอกใครว่าพระราชายังมีชีวิต เอวาราต้องรู้เรื่องนี้ก่อนใคร', { g: 150000, x: 1.1, core: 16 }))),
    S('at9', 'rakang', Qz('at10', 'คนที่ต้องได้ยินก่อนใคร', 89, 'evara', 'talk', 0, 0, 'กลับไปบอกเอวาราที่นครเถ้าทองว่าพระราชายังมีชีวิต', 'ท่านจุดไฟเองเพื่อให้รากหยุดกินพวกเรา แล้วเก็บไฟที่เหลือไว้ในตัว จะได้ไม่ลามมาถึงเมือง... พี่ชายฉันเป็นแบบนี้เสมอ ไม่เคยบอกใครว่าเจ็บ ไปหาคาลิกซ์ที่บัลลังก์ บอกท่านว่าฉันไม่โกรธ', { g: 60000, x: .5, core: 8 })),
    S('at10', 'evara', Qz('at11', 'โซ่ที่ท่านสั่งให้ล่าม', 93, 'calix', 'kill', 'chainward', 18, 'ฝ่า Chainwarden บนบัลลังก์เพลิงหลับ ไปหาคาลิกซ์', 'โซ่พวกนี้ฉันตีเองตามคำสั่ง ท่านกลัวว่าวันหนึ่งจะลุกขึ้นมาแล้วไหม้ทุกคนที่รัก ตอนนี้ท่านจำชื่อตัวเองไม่ได้แล้ว', { g: 70000, x: .9, core: 10 })),
    S('at11', 'calix', B(Qz('at12', 'กษัตริย์ผู้ไม่ยอมไหม้', 98, 'evara', 'kill', 'aurelan', 1, 'ปล่อย King Aurelan จากไฟที่เขาแบกไว้คนเดียว แล้วกลับไปหาเอวารา', 'ท่านยิ้มไหมตอนท้าย... ดูสิ กิ่งฝั่งที่ไหม้แตกใบใหม่ใบหนึ่ง เล็กมาก แต่ฉันเห็น ไม่มีใครเผาต้นไม้ทองหรอก มีแต่คนที่รักมันมากพอจะยอมเสียมันไปครึ่งหนึ่ง', { g: 340000, x: 1.6, core: 26, cape: 'k62bough' }))),
    Qz('ay1', 'ไฟดวงเล็กที่หลงทาง', 66, 'ruang', 'kill', 'embwisp', 14, 'ปราบ Ember Wisp ก่อนมันจะจุดแปลงสุดท้าย', 'บางดวงก็แค่อยากอุ่น แต่ข้าวฉันไม่รู้เรื่องด้วย', { g: 26000, x: .7, core: 5 }), Qz('ay2', 'คนเกี่ยวข้าวคนสุดท้าย', 67, 'ruang', 'kill', 'harvestr', 1, 'ล้ม The Last Harvester ที่ยังเกี่ยวข้าวไหม้ไม่ยอมหยุด', 'เขาเป็นเพื่อนฉันเอง ขอบใจที่บอกเขาว่างานเสร็จแล้ว', { g: 60000, x: 1, core: 9 }),
    Qz('ay3', 'ไม้ที่เดินกลับบ้าน', 73, 'ampan', 'kill', 'rootwalk', 14, 'หยุด Root Walker ที่เดินมุ่งหน้าเข้าเมือง', 'มันแค่จะกลับไปหาต้นแม่ แต่บ้านคนขวางทางอยู่ทั้งแถว', { g: 34000, x: .7, core: 6 }), Qz('ay4', 'เขี้ยวอำพัน', 72, 'ampan', 'mat', 'ambhound', 14, 'เก็บ Amber Fang จาก Amber Hound', 'เอาไปทำกระพรวนแขวนคอหมาตัวที่ยังใจดี', { g: 33000, x: .7, core: 6 }), Qz('ay5', 'ผู้เฒ่าปมไม้', 77, 'ampan', 'kill', 'eldburl', 1, 'ล้ม Elder Burl ในป่ารากทอง', 'วงปีของเขานับได้เก้าร้อย ฉันจะนับต่อให้', { g: 82000, x: 1, core: 11 }),
    Qz('ay6', 'ม้าที่ยังวิ่งกลับมารับ', 83, 'rakang', 'kill', 'bonecour', 14, 'ปราบ Bone Courser', 'มันวิ่งวนหาคนขี่ทุกคืน คืนนี้ให้มันได้พักเถอะ', { g: 46000, x: .7, core: 7 }), Qz('ay7', 'ระฆังที่ร้าว', 86, 'rakang', 'mat', 'tollmonk', 14, 'เก็บ Cracked Bell จาก Toll Monk', 'เอามาหล่อใหม่ได้หนึ่งใบ เสียงจะไม่เหมือนเดิม แต่ก็ยังเป็นเสียง', { g: 48000, x: .7, core: 7 }), Qz('ay8', 'อัศวินที่ไม่มีใครจำชื่อ', 87, 'rakang', 'kill', 'nameless', 1, 'ล้ม Sir Nameless ในสุสานอัศวินเถ้า', 'เราจะสลักชื่อให้เขาใหม่ คุณช่วยตั้งให้หน่อยสิ', { g: 112000, x: 1, core: 13 }),
    Qz('ay9', 'เปลือกหินที่ยังเดือด', 91, 'calix', 'mat', 'magmite', 16, 'เก็บ Molten Shell จาก Magmite', 'เอาไปทำกระเบื้องกันไฟ แจกทั้งเมืองก่อนฤดูแล้ง', { g: 62000, x: .7, core: 8 }), Qz('ay10', 'มังกรในกองถ่าน', 96, 'calix', 'kill', 'cinwyrm', 14, 'ปราบ Cinder Wyrm', 'มันไม่ได้ร้าย มันแค่หนาว ใคร ๆ ก็อยากอยู่ใกล้ไฟ', { g: 68000, x: .7, core: 9 }), Qz('ay11', 'หัวใจของเตาเผา', 97, 'calix', 'kill', 'kilnheart', 1, 'ล้ม Kilnheart บนบัลลังก์เพลิงหลับ', 'เตานี้หลอมมงกุฎให้พระราชาเจ็ดองค์ องค์สุดท้ายไม่ยอมใส่', { g: 150000, x: 1, core: 15 }));
}
Object.assign(RCD.out, { 19: 'warp3', 20: 'ruang', 21: 'ampan', 22: 'rakang', 23: 'calix' });
Object.assign(RCD.lines, { evara: 'ถ้าเงยหน้าแล้วเห็นใบทองร่วง อธิษฐานได้หนึ่งข้อ ฉันใช้ของฉันไปแล้ว', coach3: 'ม้าพวกนี้ไม่กินหญ้า มันกินระยะทาง จะกลับตรอกนีออนก็ขึ้นมาเลย', coach1: 'ฉันไม่มีหน้า แต่จำหน้าคุณได้ นครเถ้าทองรออยู่ปลายทาง', ruang: 'ข้าวไหม้ก็ยังเป็นข้าว ฉันก็เลยยังเป็นชาวนา', ampan: 'เดินเบา ๆ นะ รากกำลังฟังอยู่', rakang: 'หนึ่งครั้งสำหรับหนึ่งชื่อ วันนี้ตีไปเก้าสิบเก้าแล้ว', calix: 'อย่าใส่รองเท้าคู่โปรดมาที่นี่', warp3: 'เถ้าลอยไปได้ทุกที่ คุณก็เหมือนกัน' });
Object.assign(RCD.lore, {
  19: ['แผ่นหินหน้าโถง: "เมืองนี้ปลูกไว้ใต้ต้นไม้ ไม่ใช่ต้นไม้ปลูกไว้ในเมือง"', 'ผ้าคลุมเด็กตัวเล็กแขวนอยู่ ปักชื่อ "ออเรลัน กับ เอวารา"', 'บันทึกยาม: "คืนนั้นไม่มีเสียงร้องเลยสักคน มีแต่เสียงไม้แตก"', 'รายการเมนูโรงเตี๊ยม: "สตูเถ้า (ไม่มีเถ้า)"'],
  20: ['สมุดบัญชียุ้ง: "ข้าวเต็มทุกหลัง ไม่มีใครมาเอา"', 'ป้ายหุ่นไล่กา: "ห้ามคุยด้วยหลังมืด"', 'เคียวเก่าสลักว่า "ของพ่อ แล้วก็ของฉัน"', 'ก้อนดินไหม้มีรอยเท้ากระต่ายเรียงเป็นวง'],
  21: ['เปลือกไม้มีรอยสลักชื่อหลายร้อยชื่อ ครึ่งหนึ่งเลือนไปแล้ว', 'หน้ากากใบเล็กยิ้มอยู่ ข้างหลังเขียนว่า "จำฉันหน่อย"', 'บันทึกอำพัน: "วันนี้ลืมคำว่า ฝน ไปครึ่งวัน"', 'หยดยางไม้แข็งตัว ข้างในมีแหวนวงหนึ่ง'],
  22: ['ป้ายหลุม: "อาสาสมัครคนที่ 1"', 'ป้ายหลุม: "อาสาสมัครคนที่ 100 (ขอมาแทนพี่ชาย)"', 'คำสั่งบนกระดาษไหม้: "คบไฟคนละดวง ห้ามเหลียวหลัง"', 'ระฆังใบเล็กมีโน้ต: "ถ้าหยุดตี พวกเขาจะคิดว่าเราลืม"'],
  23: ['โซ่ทุกเส้นมีตรา "ตีตามคำขอ ไม่ใช่คำสั่ง"', 'ภาพวาดไหม้ครึ่งหนึ่ง เด็กสองคนนั่งใต้ต้นไม้ทอง', 'บันทึกคาลิกซ์: "วันนี้ท่านถามว่าท่านชื่ออะไร ฉันตอบไม่ทัน"', 'พื้นหินอุ่นเหมือนมีใครเพิ่งลุกไป'] });
RCD.mood.push('#c8a078', '#c89058', '#b89048', '#7a7a94', '#5a2a24'); RCD.hem.push('#ffe8c0', '#ffe0b0', '#fff0b8', '#c8d0f0', '#ffc0a0'); RCD.song.push('ashen', 'wheat', 'roots', 'knell', 'throne');
// ร้านเดินเข้าได้ 10 ร้าน (ต่อท้ายเสมอ)
[['smith', 'โรงหลอมปากสิงห์', 16, 1.6, 2.4], ['tailor', LOOM3, 16, 0, 2.3], ['moon', 'หอนาฬิกาทราย', 14, 0, 2.4], ['salon', 'บ้านหน้ากากทอง', 16, 0, 2.4], ['bank', 'คลังโล่ทอง', 17, 0, 2.9], ['chef', 'โรงเตี๊ยมหม้อเหล็ก', 15, 0, 2.6], ['load', 'โรงพักอัศวิน', 15, -1, 2.3], ['trainer', 'สำนักดาบปักฟ้า', 16, 0, 2.5], ['pot', 'ร้านยาขวดอำพัน', 15, 0, 2.4], ['board', 'กิลด์เขาอสูร', 16, 0, 2.4]].forEach(([id, n, w, x, z], i) => { const r = { id: 'a_' + id, n, x: i % 2 ? 728 : 680, z: [-126, -170, -214, -258, -302][i >> 1], w, d: id === 'bank' ? 13 : 12, zn: 19 }; ROOMS.push(r); const N = NPCS.find(q => q.id === 'e_' + id); N.ox = N.x; N.oz = N.z; N.x = r.x + x; N.z = r.z - r.d / 2 + z; });
/*/CDAT62*/
/*CDAT63*/
// ================= VER 63: ของจากบอสโหมดนรก =================
{ const HB = 'บอสโหมดนรก'; const h = HT('Crown of Seven Embers', 5, 60, 26, 0, HB, 'hk_hell', 'ถ่านเจ็ดก้อนไม่เคยดับพร้อมกัน ถ้าวันไหนดับครบ แปลว่าเจ้าของตายแล้ว'), c = CP('Chain of the Seven Seals', 5, 60, 30, 0, HB, '#3a1a24', '#ff7a2a', 'seal63', { atk: .05, hp: .04 }, 'โซ่เส้นนี้เคยล่ามเตาไว้ ตอนนี้มันเลือกมาล่ามกับเราแทน');
  h.g = c.g = ''; HATS.h63horn = h; CAPES.k63seal = c; h.ex = c.ex = 1; EXD.hell = [['h', 'h63horn'], ['k', 'k63seal']]; }
/*/CDAT63*/
/*CDAT64*/
// ================= VER 64: แผ่นดินใต้คลื่น นครแก้วใต้คลื่น (เขต 24) และ 4 แมพรอบเมือง (25-28) =================
TWD[24] = { z: 24, r: 'g_', n: 'u_', warp: 'warp4', nm: 'นครแก้วใต้คลื่น', ch: 4, q1: 'gt1', c: '#6fe8ff', d: '#1c7ca8' };
ZONES.push(
  { n: 'นครแก้วใต้คลื่น', x: 752, z: 952, d: 'เขตปลอดภัย เมืองในโดมแก้วที่เป่าด้วยเสียงเพลง' },
  { n: 'สวนปะการังเรืองแสง', x: 514, z: 950, d: 'ปะการังทุกกิ่งเคยร้องเพลง ตอนนี้มันแค่เรืองแสง · เวล 80–84' },
  { n: 'ป่าสาหร่ายร้อยชั้น', x: 630, z: 758, d: 'สาหร่ายสูงจนลืมว่าผิวน้ำอยู่ทางไหน · เวล 85–89' },
  { n: 'สุสานเรือแก้ว', x: 874, z: 758, d: 'เรือร้อยลำที่จมลงมาอย่างสุภาพ จอดเรียงกันเป็นแถว · เวล 90–94' },
  { n: 'ร่องลึกไร้เสียง', x: 990, z: 950, d: 'ตะโกนเท่าไรก็ไม่ได้ยินตัวเอง มีบางอย่างกำลังนอน · เวล 95–100' });
Object.assign(MOBS, {
  lanshrimp: mob('Lantern Shrimp', 80, 25, 'Glow Whisker', 3, 2, { ag: 1, bh: 'spit', rng: 8 }), corcrab: mob('Coral Crab', 82, 25, 'Coral Claw', 2.2, 2.6, { ag: 1, bh: 'guard' }), bubpuff: mob('Bubble Puffer', 84, 25, 'Puffer Spine', 2.4, 2.4, { ag: 1, fly: .8, bh: 'nova' }),
  mirhorse: mob('Mirror Seahorse', 85, 26, 'Mirror Scale', 3, 2.7, { ag: 1, fly: .5, bh: 'blink' }), kelpstr: mob('Kelp Strangler', 87, 26, 'Knotted Kelp', 2, 3, { ag: 1, bh: 'line', rng: 8 }), drifman: mob('Drift Manta', 89, 26, 'Manta Ribbon', 3.4, 2.9, { ag: 1, fly: 1.1, bh: 'charge' }),
  drowndk: mob('Drowned Deckhand', 90, 27, 'Brass Button', 2.4, 2.8, { ag: 1, bh: 'pack' }), bottlimp: mob('Bottle Imp', 92, 27, 'Corked Whisper', 3, 2.2, { ag: 1, bh: 'spit', rng: 9 }), anchorg: mob('Anchor Golem', 94, 27, 'Rusted Link', 1.9, 3.4, { ag: 1, bh: 'charge' }),
  glasseel: mob('Glass Eel', 95, 28, 'Clear Marrow', 3.3, 2.7, { ag: 1, fly: .6, bh: 'line', rng: 9 }), abangler: mob('Abyss Angler', 97, 28, 'Dead Lantern', 2.5, 3, { ag: 1, fly: .7, bh: 'leap' }), deepsuit: mob('Hollow Diver', 99, 28, 'Pressure Valve', 2.1, 3.3, { ag: 1, bh: 'nova' }),
  reefback: mob('Old Reefback', 84, 25, '', 1.9, 4.8, { mini: 1, kin: 'corcrab', egg: 4, c: '#ff8ab0' }), kelpdad: mob('Grandfather Kelp', 89, 26, '', 2, 4.9, { mini: 1, kin: 'kelpstr', egg: 4, c: '#7ae08a' }),
  firstbarn: mob('First Mate Barnacle', 94, 27, '', 2.3, 4.5, { mini: 1, kin: 'drowndk', egg: 4, c: '#8fe0d0' }), lidless: mob('The Lidless', 99, 28, '', 2.2, 4.7, { mini: 1, kin: 'abangler', egg: 4, c: '#a08aff' }),
  corcantor: mob('The Coral Cantor', 84, 25, 'First Note', 2, 6, { boss: 1, sk: 9, c: '#ff8ab0', gate: [464, 900] }), medusar: mob('Medusa Regina', 89, 26, 'Bell of the Tide', 2.4, 6.2, { boss: 1, sk: 11, c: '#b8a0ff', gate: [580, 708] }),
  hollowgl: mob('Captain Hollowglass', 94, 27, 'Captain\'s Heart', 2.4, 5.8, { boss: 1, sk: 12, c: '#7af0e0', gate: [924, 708] }), nerissa: mob('Nerissa, the Quiet Leviathan', 100, 28, 'Pearl of Silence', 2.2, 6.6, { boss: 1, sk: 14, c: '#5a9aff', gate: [1040, 900] }),
});
['corcantor', 'medusar', 'hollowgl', 'nerissa'].forEach((k, i) => { const r = { id: k, boss: 1, n: 'ห้องบอส ' + MOBS[k].n, x: 1180, z: [-338, -230, -138, -46][i], w: 54, d: 54 }; ROOMS.push(r); MOBS[k].at = [r.x, r.z - 11]; });
Object.assign(SKS, { 25: 'ร้านแลกของสวนปะการังเรืองแสง', 26: 'ร้านแลกของป่าสาหร่ายร้อยชั้น', 27: 'ร้านแลกของสุสานเรือแก้ว', 28: 'ร้านแลกของร่องลึกไร้เสียง' });
const LOOM4 = 'ห้องเสื้อฟองคลื่น'; // ร้านเสื้อของนครแก้วใต้คลื่น
{ const X = (b, c1, c2, c3, l5, s5, m) => ({ b, c1, c2, c3, l5, s5, sl: c1, ...m }), W4 = 'เควสเมืองนครแก้วใต้คลื่น: ใครปิดเสียงทะเล';
  const OF = {
    o64reef: O('Reefsong Raiment', 4, 81, 66, 0, SKS[25], X('reef64', '#ff8a9a', '#fff0e0', '#3ac8c0', 'tide64', null), 'กิ่งปะการังบนบ่ายังโตอยู่ ปีละเท่าเล็บมือ'),
    o64jelly: O('Gown of the Hundredth Bell', 5, 86, 75, 0, SKS[26], X('jelly64', '#5a4ab0', '#c8b0ff', '#8af0ff', 'tide64', null), 'ชายผ้าลอยเองแม้ไม่มีน้ำ อย่าให้แมวเห็น'),
    o64capt: O('Admiral of Sunken Glass', 5, 91, 83, 0, SKS[27], X('capt64', '#1f4a5a', '#e8c070', '#8af0e0', 'capt64', null), 'กระดุมทองแปดเม็ด หายไปหนึ่ง กัปตันบอกว่าแลกกับเพลงไปแล้ว'),
    o64abyss: O('Mantle of the Quiet Deep', 5, 97, 92, 0, SKS[28], X('abyss64', '#1c2048', '#5a9aff', '#c8f4ff', 'capt64', null), 'ใส่แล้วเสียงฝีเท้าหายไป คนข้างหลังตกใจทุกที'),
    o64pearl: O('Pearl Diver Silks', 4, 83, 68, 380000, LOOM4, X('pearl64', '#fff6f0', '#8ad8e8', '#f0b8c8', 'tide64', null), 'เย็บด้วยด้ายหอยมุก ซักได้เฉพาะคืนน้ำขึ้น'),
    o64glass: O('Glassblower Longcoat', 4, 88, 74, 470000, LOOM4, X('blow64', '#2a5a7a', '#ffb05a', '#d8f4ff', 'capt64', null), 'กระเป๋าหน้าอกมีแก้วหลอมอุ่น ๆ อยู่หนึ่งหยด') };
  const HT6 = {
    h64coral: HT('Coral Tiara', 4, 80, 34, 0, SKS[25], 'hk_coral64', 'เงียบ ๆ แล้วแนบหู จะได้ยินโน้ตตัวแรก'), h64bell: HT('Medusa Bell Hat', 5, 86, 40, 0, SKS[26], 'hk_bell64', 'หนวดเรืองแสงไม่ต่อยเจ้าของ ส่วนคนอื่นไม่รับประกัน'),
    h64tric: HT('Hollowglass Tricorne', 5, 91, 44, 0, SKS[27], 'hk_tric64', 'เรือลำเล็กบนหมวกยังแล่นอยู่ และยังหาท่าไม่เจอ'), h64angl: HT('Anglerlight Cowl', 5, 97, 49, 0, SKS[28], 'hk_angl64', 'โคมส่องทางให้ แต่ชอบส่องไปทางที่หิว'),
    h64shell: HT('Nautilus Bonnet', 4, 82, 35, 235000, LOOM4, 'hk_naut64', 'หอยข้างในย้ายออกแล้ว ทิ้งจดหมายขอบคุณไว้'), h64dive: HT('Brass Bubble Helm', 4, 87, 39, 300000, LOOM4, 'hk_dive64', 'ลมหายใจข้างในกลิ่นเหมือนขนมปังเมื่อวาน') };
  const CP6 = {
    k64fan: CP('Sea Fan Mantle', 4, 81, 26, 0, SKS[25], '#ff7a9a', '#fff0d8', 'fan64', { heal: .07, hp: .04 }, 'พัดปะการังสองแผ่น พัดแล้วได้กลิ่นน้ำขึ้น'), k64ray: CP('Manta Ribbon Wings', 5, 87, 29, 0, SKS[26], '#4a5ac8', '#8af0ff', 'ray64', { spd: .04, atk: .04 }, 'ปีกกระเบนโปร่งแสง ร่อนได้ในความฝันเท่านั้น'),
    k64ship: CP('Ship in a Bottle', 5, 92, 32, 0, SKS[27], '#8af0e0', '#e8c070', 'ship64', { def: .06, gold: .05 }, 'คลื่นในขวดสูงตามอารมณ์คนสะพาย'), k64tail: CP('Leviathan Tailfins', 5, 98, 35, 0, SKS[28], '#2a3a9a', '#7ac8ff', 'levi64', { atk: .06, cdr: .03 }, 'ครีบคู่ของสิ่งที่ใหญ่เกินจะหันกลับมามอง'),
    k64song: CP('The Returned Song', 5, 99, 36, 0, W4, '#6fe8ff', '#fff0b0', 'song64', { atk: .06, hp: .06, cdr: .03 }, 'โน้ตแก้วเจ็ดตัวที่ทะเลคืนให้ ดังเบา ๆ เวลาเจ้าของหลับ'),
    k64net: CP('Pearl Net Shawl', 4, 83, 27, 260000, LOOM4, '#e8f4f0', '#f0b8c8', 'net64', { hp: .04, mpr: .3 }, 'ตาข่ายจับได้แค่ไข่มุก ปลาทุกตัวรู้กันหมดแล้ว') };
  for (const [T, S] of [[OUTFITS, OF], [HATS, HT6], [CAPES, CP6]]) { for (const k in S) { S[k].nw = 64; S[k].g = ''; } Object.assign(T, S); }
  Object.assign(CHARMS, { c64note: CH('Bottled High Note', 4, 82, { heal: .11, mpr: .4 }, 0, SKS[25], 'bell', 'เปิดฝาทีไร แก้วในบ้านแตกทุกใบ'), c64pearl: CH('Pearl That Blinks', 5, 87, { hp: .09, def: .05 }, 0, SKS[26], 'gem', 'มันกะพริบเฉพาะตอนที่เราไม่มอง'), c64comp: CH('Compass to Nowhere', 5, 92, { crit: .06, gold: .06 }, 0, SKS[27], 'star', 'เข็มชี้ไปหาคนที่คิดถึงเรา'), c64hush: CH('A Spoonful of Silence', 5, 98, { atk: .09, cdr: .05 }, 0, SKS[28], 'drop', 'วางไว้ข้างหมอน เพื่อนบ้านจะเลิกเจาะผนัง') });
  const SN = (n, z, c, m, o, d) => ({ n, price: 0, src: SKS[z], c, m, o, d, nw: 64 });
  Object.assign(WSKIN, { sk64reef: SN('Reef in Full Bloom', 25, '#ff7a9a', '#e8c8a8', 'reef64', 'ปะการังบานรอบอาวุธ มีปลาการ์ตูนย้ายเข้ามาอยู่แล้ว'), sk64jelly: SN('Regina\'s Parasol', 26, '#b8a0ff', '#5a4aa0', 'jelly64', 'แมงกะพรุนแก้วกางร่มเหนืออาวุธ หนวดลู่ตามแรงเหวี่ยง'), sk64ship: SN('Hollowglass Figurehead', 27, '#7af0e0', '#b08a4a', 'ship64', 'นางเรือแก้วกางปีกนำทาง ใบเรือขาดแต่ยังกินลม'), sk64levi: SN('Leviathan\'s Hush', 28, '#5a9aff', '#2a2f60', 'levi64', 'หัวเลวีอาธานงับแสงไว้ ฟันแล้วเสียงรอบตัวหายไปหนึ่งวินาที') });
}
// อาวุธประจำแมพ 4 ชิ้นต่อคลาส
const SKW3 = WT.length;
WT.push({ lv: 84, atk: 212, r: 4, price: 0, src: SKS[25], nw: 64, m: { heal: .05, hp: .05 }, look: { v: 4, c: '#ff8aa8', m: '#d8b090', o: 'reef64' } }, { lv: 89, atk: 233, r: 5, price: 0, src: SKS[26], nw: 64, m: { cdr: .05, mpr: .35 }, look: { v: 5, c: '#b8a0ff', m: '#5a4a9a', o: 'jelly64' } }, { lv: 94, atk: 246, r: 5, price: 0, src: SKS[27], nw: 64, m: { def: .05, crit: .04 }, look: { v: 6, c: '#7af0e0', m: '#a88448', o: 'ship64' } }, { lv: 99, atk: 260, r: 5, price: 0, src: SKS[28], nw: 64, m: { atk: .06, cdr: .04 }, look: { v: 7, c: '#5a9aff', m: '#30386a', o: 'levi64' } });
for (const [k, w] of Object.entries({
  aegis: ['Reefwall', 'Tidebell Bulwark', 'Porthole of the Last Watch', 'Leviathan Scale'], magepunk: ['Coral Knuckles', 'Jellyshock Gloves', 'Bilge Pump Fists', 'Trench Pressers'], wizard: ['Staff of the First Note', 'Moonjelly Staff', 'Lighthouse Keeper', 'Scepter of the Quiet'],
  witch: ['Sea Fan Broom', 'Drifting Bell Broom', 'Mast of a Ghost Ship', 'Besom of Black Water'], priest: ['Polyp Rosary', 'Tidebell Rosary', 'Message Bottle Rosary', 'Nine Silent Pearls'], technomancer: ['Reef Drill Wrench', 'Bubble Valve Wrench', 'Shipwright Wrench', 'Depth Gauge Wrench'],
  runeblade: ['Coralcutter', 'Ribbon of the Manta', 'Hollowglass Cutlass', 'Edge of No Echo'], necro: ['Branch of Pale Coral', 'Stinger Sickle', 'Drowned Bell Scythe', 'Ribs of the Deep'], hexslinger: ['Pistol Shrimp', 'Stingray Rifle', 'Ghost Fleet Broadside', 'Harpoon of Whispers'],
  ninja: ['Urchin Needle', 'Kelpline Knife', 'Boarding Hook Kunai', 'Unheard'], dread: ['Reefbreaker', 'Heavy Tide', 'Anchor of Hollowglass', 'Trenchsplitter'], chrono: ['Polyp Year Clock', 'Moon Tide Dial', 'Captain\'s Last Watch', 'The Hour Under Water'],
  alchemist: ['Bottled Reef', 'Jellylight Flask', 'Rum of the Hundredth Ship', 'Ink of the Leviathan'], synthbard: ['Conch Horn Guitar', 'Medusa Strings', 'Shanty of Broken Glass', 'Song Without Sound'], druid: ['Garden Below', 'Hundred Kelp Knot', 'Driftwood Oath', 'Root of the Trench'] })) { const C = CLASSES[k]; while (C.w.length < SKW3) C.w.push(C.w[C.w.length - 1]); w.forEach((n, i) => { C.w[SKW3 + i] = n; }); }
Object.assign(SKSH, {
  25: [['hat', 'h64coral', 62000, [['lanshrimp', 18]]], ['cape', 'k64fan', 80000, [['corcrab', 18]]], ['charm', 'c64note', 92000, [['bubpuff', 14], ['lanshrimp', 10]]], ['outfit', 'o64reef', 145000, [['corcrab', 22], ['bubpuff', 16]]], ['wep', SKW3, 185000, [['lanshrimp', 20], ['corcrab', 20], ['corcantor', 2]]], ['skin', 'sk64reef', 150000, [['bubpuff', 20], ['corcantor', 3]]], ['pet', 'coralhog', 220000, [['lanshrimp', 28], ['corcantor', 4]]]],
  26: [['hat', 'h64bell', 74000, [['mirhorse', 18]]], ['cape', 'k64ray', 98000, [['drifman', 18]]], ['charm', 'c64pearl', 108000, [['mirhorse', 14], ['kelpstr', 12]]], ['outfit', 'o64jelly', 175000, [['drifman', 22], ['kelpstr', 18]]], ['wep', SKW3 + 1, 235000, [['kelpstr', 22], ['mirhorse', 20], ['medusar', 2]]], ['skin', 'sk64jelly', 185000, [['drifman', 20], ['medusar', 3]]], ['pet', 'otterp', 270000, [['kelpstr', 28], ['medusar', 4]]]],
  27: [['hat', 'h64tric', 92000, [['drowndk', 20]]], ['cape', 'k64ship', 122000, [['bottlimp', 20]]], ['charm', 'c64comp', 132000, [['anchorg', 14], ['bottlimp', 12]]], ['outfit', 'o64capt', 215000, [['drowndk', 24], ['anchorg', 16]]], ['wep', SKW3 + 2, 295000, [['anchorg', 22], ['drowndk', 22], ['hollowgl', 2]]], ['skin', 'sk64ship', 225000, [['bottlimp', 22], ['hollowgl', 3]]], ['pet', 'hermitb', 320000, [['drowndk', 30], ['hollowgl', 4]]]],
  28: [['hat', 'h64angl', 115000, [['abangler', 20]]], ['cape', 'k64tail', 150000, [['glasseel', 22]]], ['charm', 'c64hush', 165000, [['deepsuit', 16], ['abangler', 12]]], ['outfit', 'o64abyss', 270000, [['glasseel', 26], ['deepsuit', 18]]], ['wep', SKW3 + 3, 380000, [['deepsuit', 24], ['abangler', 24], ['nerissa', 2]]], ['skin', 'sk64levi', 280000, [['glasseel', 24], ['nerissa', 3]]], ['pet', 'babylevi', 420000, [['abangler', 32], ['nerissa', 5]]]],
});
// ---------- ชาวเมือง ----------
{ const N = (id, as, n, role, dx, dz, look) => ({ id, as, n, role, x: 752 + dx, z: 952 + dz, look, t2: 1, tw: 24 });
  NPCS.push(
    N('u_smith', 'smith', 'ป้าเตาแก้ว', 'อาวุธ / สกิน / ตีบวก', 63.8, -31.2, LK('f', 'topknot', '#ff9a5a', '#a56b45', '#ff9a3a', { b: 'blow64', c1: '#2a5a7a', c2: '#ffb05a', c3: '#d8f4ff' }, 'goggles', { wp: 'wrench', wc: '#ffb05a' })),
    N('u_tailor', 'tailor', 'มาดามฟอง', 'ชุดและหมวก', 19.8, 25.3, LK('f', 'wavy', '#8ae8f0', '#ffe6d3', '#2fa3a3', { b: 'pearl64', c1: '#fff6f0', c2: '#8ad8e8', c3: '#f0b8c8' }, 'h64shell')),
    N('u_moon', 'moon', 'ปู่มุกจันทร์', 'เครื่องราง', -37.3, -22.0, LK('m', 'long', '#e9e6f2', '#cf9468', '#8a45d8', { b: 'robe', c1: '#3a3a88', c2: '#c8f4ff', c3: '#f0b8c8' }, 0, { wp: 'staff', wc: '#c8f4ff' })),
    N('u_salon', 'salon', 'คุณนวลหอย', 'แต่งตัวละคร / พาหนะ', 20.0, -1.2, LK('f', 'hime', '#f0b8c8', '#ffe6d3', '#c23a5e', { b: 'dress', c1: '#ffd8e0', c2: '#8ad8e8', c3: '#fff6f0' }, 'h64coral')),
    N('u_bank', 'bank', 'ท่านปูเก็บทรัพย์', 'ฝาก-ถอนของ', 26.2, 17.4, LK('m', 'slick', '#c8482a', '#eab88f', '#3a2a3c', { b: 'suit', c1: '#a83a34', c2: '#ffd86a', c3: '#fff0dc' }, 0)),
    N('u_chef', 'chef', 'เชฟหมึกแปดมือ', 'ซุปทะเลร้อน ๆ', -3.1, 62.6, LK('m', 'mohawk', '#a05ad0', '#b9a7e6', '#5fd8ff', { b: 'barista', c1: '#fff6f0', c2: '#3a8aa8', c3: '#2a3a5a' }, 0)),
    N('u_load', 'load', 'น้องเกลียวคลื่น', 'หอพักหอยสังข์', -58.2, 26.9, LK('m', 'curly', '#f0d8a0', '#ffe6d3', '#4a7bf0', { b: 'hoodie', c1: '#5ac8d8', c2: '#fff6f0', c3: '#2a5a7a' }, 0)),
    N('u_trainer', 'trainer', 'ครูประจำสาย', 'สอนสกิล / จุติ', 68.3, -23.8, null),
    N('u_pot', 'pot', 'หมอพะยูน', 'ขายยา / รับซื้อวัตถุดิบ', -53.6, 32.8, LK('f', 'bob', '#7a8aa8', '#cf9468', '#2fa36b', { b: 'robe', c1: '#8ab0c8', c2: '#c8f4e0', c3: '#4a6a7a' }, 0)),
    N('u_board', 'board', 'พรานฉมวก', 'ใบล่าค่าหัว (ทำซ้ำได้)', -16.5, 63.7, LK('m', 'dread', '#2a3a4a', '#70452e', '#4a7bf0', { b: 'capt64', c1: '#2f5a4a', c2: '#e8c070', c3: '#8af0e0' }, 0, { wp: 'gun', wc: '#7af0e0' })),
    N('warp4', 'warp', 'น้องฟอง', 'วาร์ปไปทุกที่', 6.0, 20.4, LK('f', 'twin', '#8af0ff', '#ffe6d3', '#4a7bf0', { b: 'robe', c1: '#2a6a9a', c2: '#6fe8ff', c3: '#e8fbff', cape: '#1c4a7a' }, 'halo', { wp: 'staff', wc: '#6fe8ff' })),
    N('lumis', 0, 'ลูมิส', 'ผู้ดูแลประภาคารแก้ว', 3.0, -52.6, LK('f', 'long', '#e8fbff', '#ffe6d3', '#4a7bf0', { b: 'pearl64', c1: '#e8f8ff', c2: '#3aa8d8', c3: '#ffd86a', cape: '#1c5a8a' }, 'h64coral', { wp: 'staff', wc: '#8af0ff' })),
    N('sub4', 0, 'กัปตันไข่มุก', 'เรือดำน้ำแก้ว ท่าปลายทาง', -6.0, 66.0, LK('f', 'braid', '#f0f4ff', '#cf9468', '#2fa3a3', { b: 'capt64', c1: '#24507a', c2: '#ffd86a', c3: '#8af0e0', cape: '#143a5a' }, 'h64tric')));
  NPCS.push({ id: 'sub1', n: 'กัปตันไข่มุก', role: 'เรือดำน้ำแก้วไปนครแก้วใต้คลื่น', x: -15, z: 94.5, look: NPCS[NPCS.length - 1].look });
  const Z = (id, zi, n, role, dx, dz, look) => ({ id, n, role, x: ZONES[zi].x + dx, z: ZONES[zi].z + dz, look, mg: zi });
  NPCS.push(
    Z('karang', 25, 'น้องกะรัง', 'คนสวนปะการัง / ร้านแลกของ', 62, 22, LK('f', 'bob', '#ff8a9a', '#ffe6d3', '#2fa3a3', { b: 'reef64', c1: '#ff8a9a', c2: '#fff0e0', c3: '#3ac8c0' }, 'h64coral')),
    Z('sarai', 26, 'ครูสาหร่าย', 'คนนับชั้นของป่า / ร้านแลกของ', 22, 62, LK('m', 'long', '#4a9a6a', '#cf9468', '#d18a1e', { b: 'robe', c1: '#2f6a4a', c2: '#a8e88a', c3: '#8af0ff' }, 0, { wp: 'staff', wc: '#a8e88a' })),
    Z('borah', 27, 'ต้นหนโบรา', 'คนเดียวที่ว่ายกลับมา / ร้านแลกของ', -22, 62, LK('m', 'wavy', '#c9c2d6', '#a56b45', '#4a7bf0', { b: 'capt64', c1: '#5a3a3a', c2: '#e8c070', c3: '#8af0e0' }, 'h64tric')),
    Z('anles', 28, 'ดร.อันเลส', 'นักฟังความเงียบ / ร้านแลกของ', -62, -22, LK('f', 'short', '#2a3a6a', '#eab88f', '#5fd8ff', { b: 'abyss64', c1: '#1c2048', c2: '#5a9aff', c3: '#c8f4ff' }, 'goggles')));
}
// ---------- เควสของนครแก้วใต้คลื่น: ใครปิดเสียงทะเล ----------
{ const S = (pre, fr, q) => Object.assign(q, { ch: 4, pre, fr }), B = q => Object.assign(q, { big: 1 });
  SIDES.push(
    S(0, 'sub1', Qz('gt1', 'เรือที่ไม่มีเสียง', 80, 'lumis', 'talk', 0, 0, 'กัปตันไข่มุกจอดเรือดำน้ำแก้วไว้นอกประตูใต้ของตรอกนีออน ลงเรือไปนครแก้วใต้คลื่น แล้วไปหาลูมิสที่ประภาคาร', 'โดมแก้วของเมืองนี้เป่าขึ้นด้วยเสียงเพลงของทะเล แก้วมันต้องได้ยินเพลงทุกคืน ไม่งั้นจะร้าว สามเดือนก่อนทะเลเงียบไปทั้งผืน ฉันนับรอยร้าวมาทุกคืน เมื่อคืนนี้มีเก้าสิบเก้ารอย', { g: 40000, x: .5, core: 8 })),
    S('gt1', 'lumis', Qz('gt2', 'กุ้งที่ยังเปิดไฟรอ', 80, 'karang', 'kill', 'lanshrimp', 16, 'ปราบ Lantern Shrimp ในสวนปะการังเรืองแสง แล้วไปหาน้องกะรัง', 'กุ้งพวกนี้เปิดไฟเรียกเพลงกลับมา เรียกจนดุไปหมด เมื่อก่อนสวนนี้ร้องประสานเสียงกันทุกเย็นเลยนะ', { g: 48000, x: .8, core: 8 })),
    S('gt2', 'karang', Qz('gt3', 'เสียงที่ติดอยู่ในก้าม', 82, 'karang', 'mat', 'corcrab', 14, 'เก็บ Coral Claw จาก Coral Crab มาให้น้องกะรังแนบหูฟัง', 'ได้ยินไหม มีโน้ตเหลืออยู่ครึ่งตัว เหมือนโดนใครดึงออกไปกลางเพลง ดึงเบา ๆ ด้วยนะ ไม่ใช่กระชาก', { g: 52000, x: .8, core: 8 })),
    S('gt3', 'karang', B(Qz('gt4', 'นักร้องนำของแนวปะการัง', 84, 'karang', 'kill', 'corcantor', 1, 'ล้ม The Coral Cantor ที่พยายามร้องเพลงทั้งที่ไม่มีเสียง', 'เขาบอกว่าเพลงไหลลงข้างล่าง ผ่านป่าสาหร่ายไปทุกคืน ไปถามครูสาหร่ายสิ แกนับทุกอย่างที่ลอยผ่าน', { g: 125000, x: 1.1, core: 15 }))),
    S('gt4', 'karang', Qz('gt5', 'กระจกที่จำเสียงได้', 86, 'sarai', 'kill', 'mirhorse', 16, 'ปราบ Mirror Seahorse ในป่าสาหร่ายร้อยชั้น แล้วไปหาครูสาหร่าย', 'เก้าสิบแปด เก้าสิบเก้า... เธอมาพอดี เพลงผ่านตรงนี้ทุกคืนตอนตีสาม ลงไปทางสุสานเรือ มันไม่ได้ถูกขโมย มันเดินตามใครบางคนไป', { g: 56000, x: .8, core: 9 })),
    S('gt5', 'sarai', Qz('gt6', 'ปมที่ผูกไว้กันลืม', 88, 'sarai', 'mat', 'kelpstr', 14, 'เก็บ Knotted Kelp จาก Kelp Strangler ทุกปมคือหนึ่งคืนที่เงียบ', 'เก้าสิบปม แปลว่าเก้าสิบคืนพอดี คืนแรกตรงกับวันครบร้อยปีของเมืองนี้ แปลกดีไหมล่ะ', { g: 60000, x: .8, core: 9 })),
    S('gt6', 'sarai', B(Qz('gt7', 'ราชินีระฆังหนึ่งร้อยใบ', 89, 'sarai', 'kill', 'medusar', 1, 'ล้ม Medusa Regina ผู้เก็บเสียงระฆังไว้ในตัว', 'เธอว่ามีสัญญาฉบับหนึ่ง คนก่อตั้งเมืองยืมเสียงของลูกเรือที่จมมาเป่าโดม สัญญาว่าจะคืนในร้อยปี ลองไปถามคนที่ว่ายกลับมาคนเดียวดู', { g: 155000, x: 1.1, core: 17 }))),
    S('gt7', 'sarai', Qz('gt8', 'ลูกเรือที่ยังเข้าเวร', 91, 'borah', 'kill', 'drowndk', 18, 'ปราบ Drowned Deckhand ในสุสานเรือแก้ว แล้วไปหาต้นหนโบรา', 'พวกเขาเป็นเพื่อนฉันทั้งลำ ร้องเพลงเก่งที่สุดในทะเล พอเสียงถูกยืมไป ก็นอนไม่หลับกันเลยร้อยปี ใครจะหลับลงโดยไม่มีเพลงกล่อม', { g: 66000, x: .8, core: 10 })),
    S('gt8', 'borah', B(Qz('gt9', 'กัปตันที่ไม่ยอมลงจากเรือ', 94, 'borah', 'kill', 'hollowgl', 1, 'ล้ม Captain Hollowglass แล้วขออ่านสัญญาในอกแก้วของเขา', 'นี่ไง ลายเซ็นผู้ก่อตั้ง... นามสกุลเดียวกับลูมิส สัญญาครบกำหนดเมื่อเก้าสิบคืนก่อน เอาไปให้เธอดูเถอะ เบามือหน่อยนะ', { g: 190000, x: 1.1, core: 19 }))),
    S('gt9', 'borah', Qz('gt10', 'สัญญาหนึ่งร้อยปี', 95, 'lumis', 'talk', 0, 0, 'เอาสัญญากลับไปให้ลูมิสที่นครแก้วใต้คลื่น', 'ยายทวดฉันเป็นคนเซ็น... แปลว่าไม่มีใครขโมยอะไรเลย ทะเลแค่มาทวงของคืน แต่ถ้าโดมไม่มีเพลง คนทั้งเมืองจะจม ขอฉันคุยกับคนที่มาทวงได้ไหม เธออยู่ก้นร่องลึก ดร.อันเลสฟังเธอมาหลายเดือนแล้ว', { g: 70000, x: .5, core: 10 })),
    S('gt10', 'lumis', Qz('gt11', 'ข้างล่างไม่มีคำว่าดัง', 97, 'anles', 'kill', 'abangler', 18, 'ฝ่า Abyss Angler ในร่องลึกไร้เสียง ไปหาดร.อันเลส', 'ชู่ว... เธอชื่อเนริสซา เธอไม่ได้กลืนเพลงหรอก เธอกอดมันไว้ รอบตัวเธอมีลูกเรือหลับอยู่เต็มไปหมด หลับสนิทเป็นครั้งแรกในร้อยปี', { g: 78000, x: .9, core: 11 })),
    S('gt11', 'anles', B(Qz('gt12', 'เพลงกล่อมของเลวีอาธาน', 99, 'lumis', 'kill', 'nerissa', 1, 'เข้าไปคุยกับ Nerissa, the Quiet Leviathan ถ้าเธอตื่นมาตกใจ ก็คงต้องสู้ก่อน แล้วกลับไปหาลูมิส', 'เธอยอมแบ่งแล้ว กลางวันทะเลร้องให้โดม กลางคืนทะเลร้องให้คนที่หลับ ส่วนพวกเราจะร้องเพลงของเราเองเติมช่วงที่เหลือ ฟังสิ ทั้งเมืองกำลังซ้อมอยู่ เพี้ยนกันทุกคนเลย แต่แก้วไม่ร้าวเพิ่มสักรอย', { g: 420000, x: 1.6, core: 30, cape: 'k64song' }))),
    Qz('gy1', 'ปลาปักเป้าขี้ตกใจ', 83, 'karang', 'kill', 'bubpuff', 15, 'ปราบ Bubble Puffer ก่อนมันจะพองจนสวนพัง', 'มันตกใจเสียงตัวเองน่ะ พอไม่มีเพลงกลบ ทุกอย่างก็ฟังดูน่ากลัวไปหมด', { g: 46000, x: .7, core: 7 }), Qz('gy2', 'ปูเฒ่าแบกแนวปะการัง', 84, 'karang', 'kill', 'reefback', 1, 'ล้ม Old Reefback ที่แบกแนวปะการังทั้งแนวไว้บนหลัง', 'แกหลังเสียมาหลายปีแล้ว ฉันแบ่งปะการังลงกระถางให้แล้วนะ', { g: 96000, x: 1, core: 12 }),
    Qz('gy3', 'ริบบิ้นของกระเบน', 88, 'sarai', 'mat', 'drifman', 14, 'เก็บ Manta Ribbon จาก Drift Manta', 'เอาไว้ผูกบอกทางขึ้นผิวน้ำ มีคนหลงอยู่ชั้นเจ็ดสิบตั้งแต่ปีก่อน', { g: 54000, x: .7, core: 8 }), Qz('gy4', 'เกล็ดกระจก', 86, 'sarai', 'mat', 'mirhorse', 14, 'เก็บ Mirror Scale จาก Mirror Seahorse', 'ส่องแล้วเห็นตัวเองตอนอารมณ์ดี เหมาะกับห้องน้ำโรงเรียน', { g: 52000, x: .7, core: 8 }), Qz('gy5', 'คุณปู่ของป่า', 89, 'sarai', 'kill', 'kelpdad', 1, 'ล้ม Grandfather Kelp', 'แกผูกปมเองแล้วแก้ไม่ออกมาสี่สิบปี ขอบใจที่ช่วย', { g: 118000, x: 1, core: 13 }),
    Qz('gy6', 'เสียงกระซิบในขวด', 92, 'borah', 'mat', 'bottlimp', 15, 'เก็บ Corked Whisper จาก Bottle Imp', 'จดหมายถึงบ้านของลูกเรือทั้งนั้น ฉันจะส่งให้ครบทุกขวด', { g: 62000, x: .7, core: 9 }), Qz('gy7', 'สมอที่ลุกขึ้นเดิน', 94, 'borah', 'kill', 'anchorg', 14, 'ปราบ Anchor Golem', 'สมอมีหน้าที่อยู่นิ่ง ๆ แต่ตัวนี้มันเบื่อ ฉันเข้าใจมันนะ', { g: 66000, x: .7, core: 9 }), Qz('gy8', 'ต้นเรือเพรียงเกาะ', 94, 'borah', 'kill', 'firstbarn', 1, 'ล้ม First Mate Barnacle ในสุสานเรือแก้ว', 'เขาติดหนี้ฉันสามเหรียญ ช่างมันเถอะ ถือว่าหมดกัน', { g: 142000, x: 1, core: 15 }),
    Qz('gy9', 'ปลาไหลที่มองทะลุ', 96, 'anles', 'mat', 'glasseel', 16, 'เก็บ Clear Marrow จาก Glass Eel', 'หยดลงแว่นแล้วเห็นเสียงได้ สีของความเงียบคือน้ำเงินเข้ม ถ้าสงสัย', { g: 72000, x: .7, core: 10 }), Qz('gy10', 'ชุดดำน้ำที่ไม่มีคน', 99, 'anles', 'kill', 'deepsuit', 15, 'ปราบ Hollow Diver', 'ข้างในว่างเปล่า แต่ยังเปิดก๊อกอากาศไว้ เผื่อเจ้าของกลับมา', { g: 78000, x: .7, core: 10 }), Qz('gy11', 'ตาที่ไม่เคยหลับ', 99, 'anles', 'kill', 'lidless', 1, 'ล้ม The Lidless ในร่องลึกไร้เสียง', 'มันเฝ้าทุกคนนอนมาตลอด คืนนี้ให้มันนอนบ้าง', { g: 176000, x: 1, core: 17 }));
}
Object.assign(RCD.out, { 24: 'warp4', 25: 'karang', 26: 'sarai', 27: 'borah', 28: 'anles' });
Object.assign(RCD.lines, { lumis: 'ถ้าได้ยินเสียงแก้วลั่นเบา ๆ ไม่ต้องตกใจ ถ้าดังมาก ค่อยตกใจ', sub4: 'จะกลับตรอกนีออนก็ขึ้นเรือมาเลย ที่นั่งริมหน้าต่างว่างทุกที่', sub1: 'เรือแก้วลำนี้ไม่เคยรั่ว เคยแค่ร้องไห้ นครแก้วใต้คลื่นอยู่ข้างล่างนี้เอง', karang: 'อย่าเหยียบนะ นั่นนักร้องเสียงโซปราโน', sarai: 'ชั้นที่หนึ่งร้อยไม่มีอยู่จริง ฉันนับผิดเมื่อสิบปีก่อนแล้วอายไม่กล้าบอก', borah: 'ฉันว่ายกลับมาได้เพราะลืมของไว้ พอถึงฝั่งก็ลืมว่าลืมอะไร', anles: '...  อ้อ ขอโทษ ฉันพูดในใจอีกแล้ว', warp4: 'ฟองลอยขึ้นเสมอ แต่ถ้าขอดี ๆ มันไปทางอื่นก็ได้' });
Object.assign(RCD.lore, {
  24: ['ป้ายใต้ประภาคาร: "เมืองนี้ยืมเสียงมาสร้าง โปรดใช้อย่างเกรงใจ"', 'แก้วน้ำใบหนึ่งติดป้าย "ห้ามเคาะ เดี๋ยวคนอื่นเคาะตาม"', 'สมุดของลูมิส: "รอยที่เก้าสิบเก้ารูปร่างเหมือนโน้ตตัวซอล"', 'เมนูเชฟหมึก: "ซุปทะเล (ไม่มีใครที่เรารู้จัก)"'],
  25: ['กระถางใบเล็กเขียนว่า "เสียงอัลโต ห้ามรดน้ำเค็มเกิน"', 'ตารางซ้อม: "ทุ่มตรง ยกเว้นคืนที่ฉลามจองเวที"', 'โน้ตเพลงบนหิน บรรทัดสุดท้ายว่างไว้', 'เปลือกหอยแนบหูแล้วไม่ได้ยินอะไรเลย'],
  26: ['รอยขีดบนก้านสาหร่าย: "ชั้น 98 ชั้น 99 ชั้น ..."', 'ริบบิ้นเส้นหนึ่งเขียนว่า "ขึ้นทางนี้" ลูกศรชี้ลง', 'กระดิ่งแก้วใบเล็กไม่มีลูกตุ้ม', 'ปมใหญ่มีป้าย "ห้ามแก้ ของปู่"'],
  27: ['สมุดปูมเรือ: "วันที่ 36,500 อากาศชื้นเหมือนเดิม"', 'ขวดแก้ว: "ถึงแม่ ผมนอนไม่ค่อยหลับ แต่สบายดี"', 'ป้ายเรือถูกขัดจนเงาทุกลำ มีผ้าขี้ริ้วพาดไว้', 'รายชื่อลูกเรือร้อยคน ข้างหลังมีวงเล็บ (เสียงดี)'],
  28: ['เครื่องวัดเสียงชี้ที่ศูนย์ แล้วเลยศูนย์ลงไปอีก', 'บันทึกดร.อันเลส: "คืนนี้เธอฮัมเพลงโดยไม่รู้ตัว ฉันแกล้งไม่ได้ยิน"', 'หมอนใบเล็กร้อยใบวางเรียงกันบนทราย', 'ป้ายเก่า: "โปรดถอดรองเท้า มีคนหลับ"'] });
RCD.mood.push('#5ab8d8', '#6ac8d0', '#3a9a8a', '#4a8aa0', '#1c2a5a'); RCD.hem.push('#d8f8ff', '#e0fff8', '#d0ffe0', '#d8f4f0', '#a8b8ff'); RCD.song.push('glassea', 'polyps', 'kelpw', 'shanty', 'hush');
// ร้านเดินเข้าได้ 10 ร้าน (ต่อท้ายเสมอ)
[['smith', 'โรงเป่าแก้ว', 16, 1.6, 2.4], ['tailor', LOOM4, 16, 0, 2.3], ['moon', 'หอไข่มุกพยากรณ์', 14, 0, 2.4], ['salon', 'บ้านหอยเชลล์', 16, 0, 2.4], ['bank', 'คลังปูทอง', 17, 0, 2.9], ['chef', 'ครัวหมึกแปดมือ', 15, 0, 2.6], ['load', 'หอพักหอยสังข์', 15, -1, 2.3], ['trainer', 'โรงฝึกกระดูกวาฬ', 16, 0, 2.5], ['pot', 'ร้านยาแมงกะพรุน', 15, 0, 2.4], ['board', 'กิลด์ฉมวกทอง', 16, 0, 2.4]].forEach(([id, n, w, x, z], i) => { const r = { id: 'g_' + id, n, x: i % 2 ? 728 : 680, z: [-82, -38, 98, 146, 54][i >> 1], w, d: id === 'bank' ? 13 : 12, zn: 24 }; ROOMS.push(r); const N = NPCS.find(q => q.id === 'u_' + id); N.ox = N.x; N.oz = N.z; N.x = r.x + x; N.z = r.z - r.d / 2 + z; });
/*/CDAT64*/
/*CDAT65*/
// ================= VER 65: บอสลับกลางคืน และของนักล่าสมบัติ =================
Object.defineProperty(MOBS, 'vesper', { value: { n: 'Vesper, Who Folds the Night', lv: 20, zone: 0, mat: '', spd: 2.5, size: 6.2, boss: 1, L: 0, wb: 1, nv: 1, ag: 1, fly: .5, c: '#8ab0ff' }, enumerable: false });
ROOMS.push({ id: 'vesper', boss: 1, nt: 1, n: 'ห้องที่พับกลางคืนเก็บไว้', x: 1180, z: 60, w: 54, d: 54 });
{ const NB = 'บอสลับ Vesper', TM = 'หีบจากแผนที่สมบัติ', ex = o => { o.g = ''; o.ex = 1; o.nw = 65; return o; };
  HATS.h65night = ex(HT('Hat of the Folded Hour', 5, 20, 14, 0, NB, 'hk_night65', 'พับจากกลางคืนตอนตีสามครึ่ง ใครใส่แล้วหาวตลอดทาง'));
  CAPES.k65fold = ex(CP('Midnight Origami Wings', 5, 20, 12, 0, NB, '#38439c', '#f0c860', 'fold65', { atk: .04, spd: .04 }, 'กางออกคือปีก พับเก็บคือกระดาษหนึ่งแผ่น ห้ามใส่กระเป๋าหลังตอนซักผ้า'));
  WSKIN.sk65fold = { r: 5, n: 'Scissors of the Last Quarter', price: 0, src: NB, c: '#ffe9a8', m: '#38439c', c2: '#8ab0ff', o: 'fold65', d: 'กรรไกรที่ใช้ตัดพระจันทร์ให้เป็นเสี้ยวทุกเดือน', nw: 65, ex: 1 };
  HATS.h65map = ex(HT('Cartographer\'s Tricorne', 4, 10, 8, 0, TM, 'hk_map65', 'ในม้วนแผนที่ข้างหมวก มีแผนที่ของหมวกใบนี้'));
  CAPES.k65dig = ex(CP('Digger\'s Rucksack', 4, 10, 6, 0, TM, '#8a5230', '#e8b84a', 'dig65', { gold: .08, hp: .03 }, 'พลั่วเล่มนี้เจอทองมาแล้วสามครั้ง เจอท่อประปาอีกสิบเก้าครั้ง'));
  WSKIN.sk65dig = { r: 4, n: 'X Marks the Spot', price: 0, src: TM, c: '#c8344a', m: '#a8b8c8', c2: '#e8b84a', o: 'dig65', d: 'แผนที่บอกทาง เข็มทิศบอกทิศ ส่วนพลั่วบอกให้เหนื่อย', nw: 65, ex: 1 };
  EXD.vesper = [['h', 'h65night'], ['k', 'k65fold'], ['s', 'sk65fold']]; EXD.tmap = [['h', 'h65map'], ['k', 'k65dig'], ['s', 'sk65dig']]; }
/*/CDAT65*/
/*CDAT67*/
// ================= VER 67: ร้านแต่ละเมืองขายของของตัวเอง =================
// ของเดิมย้ายร้านตามเลเวลและธีม (ชื่อร้านใน src คือร้านที่ขาย ตาราง LMZ ใน game.js บอกว่าร้านนั้นอยู่เมืองไหน)
{ const T = [['ร้านมาดามลูม', LOOM2, LOOM3, LOOM4], ['ร้านยายจันทร์', 'หอดูดาวแม่หมอเที่ยงวัน', 'หอนาฬิกาทราย', 'หอไข่มุกพยากรณ์']], band = l => l < 40 ? 0 : l < 60 ? 1 : l < 80 ? 2 : 3;
  for (const O of [OUTFITS, HATS, CAPES]) for (const k in O) { const o = O[k]; if (o.price && o.src === T[0][0]) o.src = T[0][band(o.lv)]; }
  for (const k in CHARMS) { const o = CHARMS[k]; if (o.price && o.src === T[1][0]) o.src = T[1][o.lv < 36 ? 0 : o.lv < 60 ? 1 : o.lv < 80 ? 2 : 3]; }
  const put = (O, src, ks) => { for (const k of ks.split(' ')) if (O[k]) O[k].src = src; };
  put(WSKIN, 'โรงตีเหล็กช่างปีกเหล็ก', 'ocean skhoney skpea winterc moonr starw solarf'); put(WSKIN, 'โรงหลอมปากสิงห์', 'gilded crimson skgrave skhalo voidt inkd'); put(WSKIN, 'โรงเป่าแก้ว', 'skanchor jade dragonj');
  put(MTS, 'สตูดิโอพี่ลอน', 'surf cloud carou'); put(MTS, 'บ้านหน้ากากทอง', 'gecko fox dragon'); put(MTS, 'บ้านหอยเชลล์', 'koi ship whale'); }
// ของใหม่ VER 67: ผ้าคลุมและหมวกที่ขยับได้ เรืองแสงได้ แต่ละเมืองมีของตัวเอง
Object.assign(CAPES, {
  c67glitch: CP('Signal Loss Cape', 3, 22, 6, 12000, 'ร้านมาดามลูม', '#16203a', '#3ff2ff', 'glitch67', { spd: .04 }, 'ผ้าคลุมที่โหลดไม่ครบ เศษสัญญาณกะพริบรอบตัวตลอดเวลา'),
  c67fate: CP('Orbit of Fate', 4, 30, 9, 26000, 'ร้านมาดามลูม', '#3a2470', '#ffd76a', 'fate67', { crit: .03 }, 'ไพ่หกใบโคจรรอบตัว เปิดใบไหนก็ได้ใบเดิม'),
  c67eclipse: CP('Eclipse Halo', 4, 46, 13, 62000, LOOM2, '#140a26', '#ffc860', 'eclipse67', { atk: .04, mpr: .1 }, 'ดวงอาทิตย์ดับลอยอยู่หลังไหล่ แสงขอบหมุนช้าๆ'),
  c67seraph: CP('Sixfold Seraph Wings', 5, 56, 17, 98000, LOOM2, '#fff6dc', '#f0c04a', 'seraph67', { heal: .06, spd: .04 }, 'ปีกหกข้างกระพือไม่พร้อมกัน เดินเร็วยิ่งกระพือแรง'),
  c67wisp: CP('Soulfire Mantle', 4, 62, 19, 125000, LOOM3, '#1c2440', '#5fd0ff', 'wisp67', { atk: .05, leech: .01 }, 'เปลวไฟวิญญาณสีฟ้าลอยขึ้นจากไหล่ ไม่ร้อน แต่หนาว'),
  c67sigil: CP('Ashen Rune Sigil', 4, 68, 21, 160000, LOOM3, '#4a3a38', '#ff8a5a', 'sigil67', { cdr: .04, atk: .03 }, 'วงอักขระสองชั้นหมุนสวนทางกันอยู่กลางหลัง'),
  c67shade: CP('Guardian Shade', 5, 74, 23, 230000, LOOM3, '#2a1648', '#c08aff', 'shade67', { def: .04, hp: .05 }, 'เงาผู้พิทักษ์ยืนซ้อนอยู่ข้างหลัง ตาเรืองแสงตอนเราไม่ได้มอง'),
  c67voidw: CP('Void Drake Wings', 5, 78, 24, 290000, LOOM3, '#2a1648', '#e9a8ff', 'voidw67', { atk: .06, crit: .02 }, 'ปีกมังกรจากรอยแยก เส้นเลือดบนปีกเรืองแสงสีม่วง'),
  c67fin: CP('Glass Fin Sails', 4, 82, 26, 360000, LOOM4, '#8fe8ff', '#ffffff', 'fin67', { spd: .05, mpr: .2 }, 'ครีบแก้วใสสี่แฉกโบกตามน้ำ มีฟองลอยตามหลัง'),
  c67flag: CP('Tidebreaker Banner', 5, 88, 28, 480000, LOOM4, '#0f4a5c', '#ffd76a', 'flag67', { atk: .05, buff: .05 }, 'ธงเรือสมอทองปักหลัง โบกสะบัดตลอดแม้อยู่ใต้น้ำ')
});
Object.assign(HATS, {
  h67holo: HT('Hologram Crown', 3, 26, 9, 12000, 'ร้านมาดามลูม', 'hk_holo67', 'มงกุฎแสงห้าแฉกลอยเหนือหัว ไฟดับเมื่อไหร่ก็หายเมื่อนั้น'),
  h67card: HT("Dealer's Crooked Hat", 3, 32, 11, 19000, 'ร้านมาดามลูม', 'hk_card67', 'หมวกทรงสูงเอียงๆ ของเจ้ามือ มีไพ่ใบสำคัญเสียบไว้'),
  h67wing: HT('Skywing Helm', 4, 48, 19, 60000, LOOM2, 'hk_wing67', 'หมวกเกราะทองติดปีกขนนก ปลายปีกเป็นประกาย'),
  h67sunr: HT('Sunray Circlet', 4, 54, 21, 78000, LOOM2, 'hk_sunr67', 'รัดเกล้ารัศมีอาทิตย์ แสงหมุนอยู่หลังหัว'),
  h67horn: HT('Cinderhorn Helm', 4, 62, 26, 120000, LOOM3, 'hk_horn67', 'หมวกเหล็กปิดหน้า เขาคู่ติดไฟตลอดเวลา'),
  h67cowl: HT('Hollow Cowl', 4, 68, 28, 150000, LOOM3, 'hk_cowl67', 'ฮู้ดที่มองเข้าไปเห็นแต่ความมืดกับตาเรืองแสงสองดวง'),
  h67rune: HT('Runelord Crest', 5, 76, 32, 240000, LOOM3, 'hk_rune67', 'หมวกยอดทองของเจ้าแห่งอักขระ ตราแดงกลางหน้าผากหมุนไม่หยุด'),
  h67krak: HT('Kraken Crest Helm', 4, 82, 36, 370000, LOOM4, 'hk_krak67', 'หมวกเกราะมีหนวดคราเคนม้วนอยู่บนยอด ปุ่มดูดเรืองแสงเป็นจังหวะ'),
  h67manta: HT('Manta Ray Hood', 5, 88, 38, 470000, LOOM4, 'hk_manta67', 'กระเบนราหูเกาะหัว จุดบนปีกเรืองแสงทีละจุด')
});
Object.assign(WSKIN, {
  sk67rev: { n: 'Rev Chainblade', price: 60000, src: 'ร้านค้า', c: '#ff5a2a', c2: '#ffe27a', m: '#3a3f4a', o: 'flame', d: 'เครื่องยนต์ติดด้าม ฟันเลื่อยวิ่งรอบใบ ควันพ่นตลอดเวลา', nw: 67 },
  sk67flag: { n: 'Ashflag Reaper', price: 210000, src: 'โรงหลอมปากสิงห์', c: '#c0283a', c2: '#ffd76a', m: '#2a2630', o: 'crown62', d: 'ธงศึกขาดวิ่นของกองทัพที่ไม่ยอมแพ้ ผูกไว้กับคมเหล็กดำ', nw: 67 },
  sk67lure: { n: 'Abyss Lantern', price: 260000, src: 'โรงเป่าแก้ว', c: '#7ff0ff', c2: '#fff6a0', m: '#16305a', o: 'levi64', d: 'ปลาตกเบ็ดก้นเหวคาบอาวุธไว้ ตะเกียงบนหัวแกว่งล่อเหยื่อ', nw: 67 }
});
Object.assign(CHARMS, {
  ch67vial: CH('Stormglass Vial', 3, 44, { spd: .06, crit: .04 }, 66000, 'หอดูดาวแม่หมอเที่ยงวัน', 'flask', 'พายุลูกเล็กหมุนอยู่ในขวด เขย่าแล้วฟ้าแลบ'),
  ch67anch: CH('Cloud Anchor', 3, 52, { def: .05, hp: .05 }, 98000, 'หอดูดาวแม่หมอเที่ยงวัน', 'shield', 'สมอที่ทิ้งลงบนเมฆแล้วไม่หลุด'),
  ch67bell: CH('Cinder Bell Chime', 4, 66, { def: .05, hp: .07 }, 220000, 'หอนาฬิกาทราย', 'bell', 'เศษระฆังยักษ์ที่แตก เคาะแล้วยังอุ่น'),
  ch67root: CH('Gilded Root Knot', 4, 72, { heal: .1, mpr: .3 }, 280000, 'หอนาฬิกาทราย', 'leaf', 'ปมรากไม้ทองที่ยังไม่ไหม้ งอกเพิ่มปีละปม'),
  ch67coin: CH('Oathkeeper Coin', 4, 76, { atk: .07, leech: .015 }, 330000, 'หอนาฬิกาทราย', 'gem', 'เหรียญคำสาบานของอัศวินเถ้า หัวก้อยออกหัวเสมอ'),
  ch67pearl: CH('Tidecaller Pearl', 4, 82, { mpr: .5, cdr: .06 }, 420000, 'หอไข่มุกพยากรณ์', 'drop', 'ไข่มุกที่ได้ยินเสียงน้ำขึ้นน้ำลงอยู่ข้างใน'),
  ch67scale: CH('Leviathan Scale', 5, 86, { def: .07, hp: .09 }, 500000, 'หอไข่มุกพยากรณ์', 'shield', 'เกล็ดเดียวก็หนักเท่าโล่ทั้งใบ'),
  ch67shell: CH('Siren Shell Whistle', 4, 88, { buff: .1, heal: .1 }, 520000, 'หอไข่มุกพยากรณ์', 'note', 'เป่าแล้วเพื่อนทั้งทีมฮึดขึ้น ปลาก็ว่ายมาฟัง'),
  ch67comp: CH('Abyss Compass', 5, 92, { crit: .08, spd: .05 }, 600000, 'หอไข่มุกพยากรณ์', 'gear', 'เข็มชี้ลงล่างเสมอ ยิ่งลึกยิ่งแม่น')
});
/*/CDAT67*/
/*NPC69*/
// ================= VER 69: พ่อค้าแลกของแยกจากคนให้เควส แมพละ 1 คน + เมืองละ 1 คน =================
{ for (const n of NPCS) if (n.mg) { n.role = n.role.replace(' / ร้านแลกของ', ''); delete n.mg; }
  const M = (id, zi, n, x, z, look, say) => { NPCS.push({ id, n, role: 'ร้านแลกของประจำแมพ', x, z, look, mg: zi }); RCD.lines[id] = say; };
  M('mg15', 15, 'ป้าบ๊วย', 587.4, 367.4, LK('f', 'bun', '#8a4a5a', '#cf9468', '#6b4128', { b: 'dress', c1: '#c84a6a', c2: '#ffe08a', c3: '#5a8a3a' }, 'kasa'), 'ชั่งด้วยใจ ไม่ต้องใช้ตาชั่ง แต่ถ้าขาดลูกเดียวป้ารู้นะ');
  M('mg16', 16, 'เจ้าน็อต', 940, 372.1, LK('m', 'spiky', '#c8602a', '#eab88f', '#35c9c4', { b: 'overall', c1: '#4a6a8a', c2: '#ffb84a', c3: '#5a3a2a' }, 'goggles', { wp: 'wrench', wc: '#ffc86a' }), 'เศษเหล็กของนาย คือปีกของฉันในวันหน้า');
  M('mg17', 17, 'พี่พัสดุ', 588.8, 523, LK('m', 'slick', '#3a2a24', '#ffe6d3', '#2f6fd6', { b: 'cardi', c1: '#b8863a', c2: '#fff0dc', c3: '#3a4a7a' }, 'cap'), 'ของตีกลับไม่มีเจ้าของ ก็เลยเอามาแลกกันดีกว่าทิ้ง');
  M('mg18', 18, 'อาภา', 939.9, 523, LK('f', 'hime', '#2a1a3a', '#a56b45', '#ffb03a', { b: 'gown', c1: '#c8582a', c2: '#ffd27a', c3: '#3a2050' }, 'moonh'), 'พระอาทิตย์ดับไปแล้ว แต่ของของท่านยังอุ่นอยู่เลย');
  M('mg20', 20, 'ย่าฟาง', -169.2, 973.2, LK('f', 'braid', '#e9e6f2', '#a56b45', '#6b4128', { b: 'poncho', c1: '#c88a3a', c2: '#fff0c8', c3: '#7a3a2a' }, 'lompok'), 'เอาของจากทุ่งมาให้ย่า ย่าจะถักของดีๆ ให้หลานเอง');
  M('mg21', 21, 'ตายาง', -113, 819.6, LK('m', 'dread', '#5a6a3a', '#70452e', '#e8a83a', { b: 'shaman', c1: '#6a4a2a', c2: '#ffc84a', c3: '#4a7a4a' }, 'shroom'), 'ยางไม้ก้อนนี้อายุมากกว่าเมืองเธออีก แลกดีๆ ล่ะ');
  M('mg22', 22, 'เฮียโครง', 106.8, 821, LK('m', 'mohawk', '#d8d4e4', '#b9a7e6', '#7af0ff', { b: 'duster', c1: '#3a3a4a', c2: '#a8b0d8', c3: '#8a3a4a' }, 'warhelm'), 'เกราะพวกนี้เจ้าของไม่ใช้แล้ว เขาอนุญาตแล้วด้วย ฉันถามมา');
  M('mg23', 23, 'เจ๊ถ่านแดง', 164.3, 923.3, LK('f', 'mohawk', '#ff5a2a', '#a56b45', '#ffd24a', { b: 'biker', c1: '#2a2024', c2: '#ff5a2a', c3: '#8a8c9c' }, 'flamec'), 'ของร้อนต้องแลกเร็ว ช้ากว่านี้มือไหม้');
  M('mg25', 25, 'น้าหอยสังข์', 582.8, 973.2, LK('m', 'wavy', '#5ad8d0', '#ffe6d3', '#ff8a9a', { b: 'sailor', c1: '#3a8ac8', c2: '#fff0e0', c3: '#ff9a8a' }, 'crabh'), 'แนบหูฟังราคาได้เลย หอยไม่เคยโกหก');
  M('mg26', 26, 'จ๋อม', 658.7, 818.2, LK('f', 'twin', '#3a8a5a', '#cf9468', '#8af0c0', { b: 'diver', c1: '#1f5a4a', c2: '#a8f08a', c3: '#e8c070' }, 'frog'), 'ในป่านี้ของลอยมาเองทุกวัน ฉันแค่คว้าให้ทัน');
  M('mg27', 27, 'ลุงขวดโหล', 852.2, 813, LK('m', 'curly', '#8a6a5a', '#eab88f', '#2fa3a3', { b: 'pinsuit', c1: '#4a5a6a', c2: '#c8f0e8', c3: '#8a5a3a' }, 'hk_tri1'), 'เรือทุกลำที่จม ฉันมีฉบับย่อไว้ในขวดหมดแล้ว');
  M('mg28', 28, 'แม่หมึก', 928.2, 921, LK('f', 'long', '#3a1a5a', '#b9a7e6', '#5fffe0', { b: 'coven', c1: '#1a1438', c2: '#8a5aff', c3: '#5fe8ff' }, 'octo'), 'พูดเบาๆ นะ ของพวกนี้หลับอยู่');
  const T = (id, z0, n, x, z, look, say, o) => { NPCS.push({ id, n, role: 'ร้านแลกของประจำเมือง', x, z, look, sw: z0, ...o }); RCD.lines[id] = say; };
  T('swap', 0, 'เจ๊สลับ', 2.6, 19.9, LK('f', 'bob', '#ff5aa8', '#eab88f', '#8a45d8', { b: 'dealer', c1: '#3a1a4a', c2: '#ffc83a', c3: '#ff4a8a' }, 'hk_card67'), 'เหรียญอะไรก็รับ ยกเว้นเหรียญโปรยทาน');
  T('s_swap', 14, 'พี่ตาชั่ง', 757.2, 466.6, LK('m', 'wavy', '#ffe8b0', '#cf9468', '#4a7bf0', { b: 'vknit', c1: '#8ac8f0', c2: '#ffffff', c3: '#ffb84a' }, 'beanie'), 'ของจากสี่แมพรอบเมือง เอามาแลกกับผมได้หมด ไม่ต้องเดินไกล', { t2: 1 });
  T('e_swap', 19, 'อาแปะเหรียญ', 8.3, 956, LK('m', 'topknot', '#e9e6f2', '#eab88f', '#c83a2a', { b: 'hanfu', c1: '#6a1f2a', c2: '#e8b448', c3: '#2a2024' }, 0), 'ไฟไหม้เมืองได้ แต่ไหม้ราคาของอาแปะไม่ได้', { t2: 1, tw: 19 });
  T('u_swap', 24, 'มาดามไข่มุกดำ', 764.8, 973.2, LK('f', 'puff', '#1a2438', '#70452e', '#8af0ff', { b: 'qipao', c1: '#14284a', c2: '#c8f0ff', c3: '#e8c070' }, 'jelly'), 'ไข่มุกดำหายากกว่าความจริงใจ แต่ที่นี่มีทั้งสองอย่าง', { t2: 1, tw: 24 }); }
/*/NPC69*/
/*CDAT70*/
// ================= VER 70: พาหนะเพิ่มทุกเมือง (rq = [เมือง, แรงค์ที่ต้องมี]) =================
{ const S2 = 'สตูดิโอพี่ลอน', S3 = 'บ้านหน้ากากทอง', S4 = 'บ้านหอยเชลล์', M = (k, n, r, price, src, sc, tr, d, rq) => { MTS[k] = { ...MT_(n, r, price, src, sc, tr, d), nw: 70 }; if (rq) MTS[k].rq = rq; };
  M('ramen', 'Midnight Ramen Bowl', 3, 360000, CREAM, 5, ['#ffd86a', '#ff6a4a'], 'น้ำซุปไม่เคยหก แต่หิวทุกครั้งที่ขี่');
  M('neoncat', 'Neon Alley Cat', 4, 620000, CREAM, 5.4, ['#4affea', '#ff6ae0'], 'แมวเจ้าถิ่นตัวจริง ยอมให้ขี่เฉพาะคนที่มันจำหน้าได้', [0, 3]);
  M('lion', 'Rain Dancing Lion', 5, 1600000, CREAM, 5.8, ['#ff4a5a', '#ffd35a'], 'เชิดได้ทั้งคืน กลองดังมาจากไหนไม่มีใครรู้', [0, 5]);
  M('balloon', 'Stargazer Airship', 3, 380000, S2, 5.8, ['#ffe9a8', '#b89aff'], 'ลอยช้า ๆ ให้ดาวได้มองคุณบ้าง');
  M('sheep', 'Thunder Sheep', 4, 520000, S2, 5, ['#ffe04a', '#ffffff'], 'ขนฟูเพราะไฟฟ้าสถิต ห้ามจับตอนฝนตก');
  M('griffin', 'Starguard Griffin', 5, 1300000, S2, 5.8, ['#ffd76a', '#ffffff'], 'องครักษ์ปีกทองของเซเลสเทีย รับคำสั่งจากคนสำคัญเท่านั้น', [14, 4]);
  M('sunch', 'Chariot of the Sun', 5, 2200000, S2, 6.4, ['#ffd23a', '#fff6c8'], 'ยืมพระอาทิตย์มาสองล้อ คืนก่อนเช้า', [14, 5]);
  M('ewolf', 'Cinder Wolf', 4, 640000, S3, 5.2, ['#ff7a2a', '#ffd86a'], 'เกิดจากกองไฟกองสุดท้ายที่ไม่ยอมดับ');
  M('throne', 'Walking Throne', 4, 880000, S3, 5.4, ['#ffb84a', '#c8b8ff'], 'ราชาไม่อยู่แล้ว แท่นบัลลังก์เลยออกไปเดินเล่นเอง', [19, 3]);
  M('wyvern', 'Ashwing Wyvern', 5, 1500000, S3, 6.2, ['#ff8a3a', '#5a4a58'], 'กางปีกทีเถ้าปลิวทั้งถนน', [19, 4]);
  M('naga', 'Golden Flame Naga', 5, 2600000, S3, 6.8, ['#ffd35a', '#6affc8'], 'ขึ้นมาจากแม่น้ำใต้เมือง เพราะได้ยินชื่อเสียงของคุณ', [19, 5]);
  M('subm', 'Bubble Submarine', 4, 700000, S4, 5.4, ['#c8f4ff', '#8ae0ff'], 'ดำบนบกก็ได้ แค่ต้องเชื่อว่ามีน้ำ');
  M('seahorse', 'Neon Seahorse', 4, 950000, S4, 5.2, ['#5affea', '#ff8ae8'], 'หางเป็นสปริง อารมณ์เป็นดิสโก้', [24, 3]);
  M('nautil', 'Pearl Nautilus', 5, 1600000, S4, 5.6, ['#fff0fa', '#a8e8ff'], 'ถอยหลังเก่งกว่าเดินหน้า แต่ไม่เคยหลงทาง', [24, 4]);
  M('levia', 'Abyss Leviathan', 5, 3000000, S4, 7, ['#4ae0ff', '#a06aff'], 'เจ้าแห่งห้วงลึกที่ยอมก้มหัวให้ตำนานของเมืองเท่านั้น', [24, 5]); }
// ของแรงค์เมือง: หมวกและผ้าคลุมต้อง "คนสำคัญ" (4) ชุดและสกินอาวุธต้อง "ตำนานประจำถิ่น" (5)
{ const T = [[0, 'ร้านมาดามลูม', 'ร้านค้า', 35], [14, LOOM2, 'โรงตีเหล็กช่างปีกเหล็ก', 58], [19, LOOM3, 'โรงหลอมปากสิงห์', 78], [24, LOOM4, 'โรงเป่าแก้ว', 92]], X = (b, c1, c2, c3) => ({ b, c1, c2, c3, l5: b, s5: b, sl: c1 });
  const A = (O, k, o, i, r) => { O[k] = Object.assign(o, { nw: 70, rq: [T[i][0], r] }); };
  A(HATS, 'h70oni', HT('Neon Oni Kabuto', 5, 35, 14, 180000, T[0][1], 'hk_oni70', 'หมวกซามูไรหลอดนีออน หน้ากากยักษ์ปิดเต็มหน้า ตรอกทั้งตรอกหลีกทางให้'), 0, 4);
  A(CAPES, 'c70sign', CP('Mantle of a Thousand Signs', 5, 35, 11, 220000, T[0][1], '#171a34', '#ff4fd8', 'sign70', { spd: .05, crit: .03 }, 'ป้ายไฟของร้านที่ปิดไปแล้วลอยตามหลัง ชายผ้าคือเมืองยามดึก'), 0, 4);
  A(OUTFITS, 'o70shog', O('Midnight Neon Shogun', 5, 35, 28, 420000, T[0][1], X('shog70', '#20233a', '#3ff2ff', '#ff4fd8'), 'เกราะแลกเกอร์ดำร้อยเชือกนีออน ทุกก้าวมีวงน้ำฝนเรืองแสง'), 0, 5);
  A(WSKIN, 'sk70neon', { n: 'Neon Dragonfang', price: 380000, src: T[0][2], c: '#ff4fd8', c2: '#3ff2ff', m: '#262a44', o: 'star', d: 'หัวมังกรหลอดไฟกับป้ายร้านที่กะพริบไม่พร้อมกัน แสงวิ่งขึ้นใบตลอดเวลา' }, 0, 5);
  A(HATS, 'h70orr', HT('Orrery Crown', 5, 58, 24, 300000, T[1][1], 'hk_orr70', 'มงกุฎวงโคจร ดาวเคราะห์สามดวงหมุนรอบหัวจริง ๆ'), 1, 4);
  A(CAPES, 'c70aur', CP('Aurora Train', 5, 58, 18, 360000, T[1][1], '#3a8ac8', '#8affd8', 'aur70', { heal: .06, mpr: .25 }, 'แสงเหนือสามสายปลิวจากไหล่ ไม่มีลมก็ยังพลิ้ว'), 1, 4);
  A(OUTFITS, 'o70reg', O('Regent of the Star Court', 5, 58, 46, 640000, T[1][1], X('reg70', '#fffaf2', '#e8b84a', '#1c2468'), 'เสื้อคลุมขาวทอง ซับในเป็นท้องฟ้าจริง กลุ่มดาวเรียงตัวรอบคนใส่'), 1, 5);
  A(WSKIN, 'sk70astro', { n: 'Astrolabe of Dawn', price: 560000, src: T[1][2], c: '#8ab8ff', c2: '#ffe28a', m: '#e8b84a', o: 'gem', d: 'วงแหวนดาราศาสตร์สามชั้นหมุนสวนกัน กลุ่มดาวบนใบกะพริบทีละดวง' }, 1, 5);
  A(HATS, 'h70flam', HT('Crown of the Last Flame', 5, 78, 35, 480000, T[2][1], 'hk_flam70', 'มงกุฎหนามไหม้ของราชาองค์สุดท้าย ไฟบนยอดไม่เคยดับ'), 2, 4);
  A(CAPES, 'c70phx', CP('Phoenix Tailfeathers', 5, 78, 26, 560000, T[2][1], '#c8301e', '#ffb02a', 'phx70', { atk: .06, leech: .01 }, 'หางฟีนิกซ์เจ็ดเส้นรำแพนอยู่ข้างหลัง สะเก็ดไฟลอยขึ้นตลอด'), 2, 4);
  A(OUTFITS, 'o70emp', O('Ashen Emperor', 5, 78, 64, 980000, T[2][1], X('emp70', '#4a3e44', '#e8b040', '#a81f24'), 'เกราะที่ไหม้จนแตกเป็นลาวา ชายผ้าแดงยังติดไฟอยู่'), 2, 5);
  A(WSKIN, 'sk70heart', { n: 'Cinderheart Furnace', price: 860000, src: T[2][2], c: '#ff5a1e', c2: '#ffd86a', m: '#3a2e34', o: 'crown62', d: 'หัวใจเตาหลอมเต้นอยู่ในกรงเหล็ก ลาวาไหลขึ้นตามใบทุกจังหวะ' }, 2, 5);
  A(HATS, 'h70cor', HT('Abyssal Coral Antlers', 5, 92, 43, 640000, T[3][1], 'hk_cor70', 'เขาปะการังเรืองแสงงอกจากมงกุฎไข่มุก ปลาตัวเล็กชอบมาวนเล่น'), 3, 4);
  A(CAPES, 'c70moon', CP('Moontide Mantle', 5, 92, 32, 760000, T[3][1], '#1c86a4', '#a8f4ff', 'moon70', { hp: .06, cdr: .04 }, 'คลื่นวงใหญ่กับฝูงปลาแสงว่ายวนรอบตัว น้ำไม่เคยหกสักหยด'), 3, 4);
  A(OUTFITS, 'o70tide', O('Sovereign of the Tides', 5, 92, 76, 1400000, T[3][1], X('tide70', '#0f3a58', '#f0c86a', '#5ad0e8'), 'ชายผ้าเป็นคลื่นสามชั้น ไข่มุกกลางอกเต้นตามน้ำขึ้นน้ำลง'), 3, 5);
  A(WSKIN, 'sk70pearl', { n: 'Moonpearl Tide', price: 1200000, src: T[3][2], c: '#5ad0f0', c2: '#ffd0ea', m: '#1c5a80', o: 'levi64', d: 'หอยมุกอ้าหุบเองช้า ๆ มีปลาว่ายอยู่ในใบน้ำ' }, 3, 5); }
// ยาพิเศษประจำเมือง: hp/mp = สัดส่วนที่ฟื้น, m = พลังที่ได้ 10 นาที (มีฤทธิ์ได้ทีละขวด ไม่ชนกับอาหาร)
const ELX = {
  rush: { rq: [0, 4], n: 'Neon Rush Tonic', m: { spd: .06, cdr: .02 }, p: 6, c: '#3ff2ff', d: 'ซ่าจนเดินเร็วกว่าฝน' },
  hp2: { rq: [0, 5], n: 'Rainmaker Crimson', hp: .46, cd: 11, p: 5, c: '#ff4a6a', d: 'ยาหม้อสูตรลับของป้าหม้อ ให้เฉพาะคนที่ป้ารัก' },
  star: { rq: [14, 4], n: 'Starcaller Philter', m: { crit: .03, mpr: .1 }, p: 7, c: '#ffd86a', d: 'ดาวหนึ่งดวงละลายในน้ำค้าง ตาคมขึ้นทันที' },
  mp2: { rq: [14, 5], n: 'Skylight Draught', mp: .68, cd: 11, p: 5, c: '#7ab0ff', d: 'ท้องฟ้าตอนตีห้าบรรจุขวด' },
  stone: { rq: [19, 4], n: 'Stoneash Brew', m: { def: .04, hp: .03 }, p: 7, c: '#c0a898', d: 'ฝืดคอเหมือนกลืนกำแพง แล้วก็ทนเหมือนกำแพง' },
  blood: { rq: [19, 5], n: 'Emberblood', m: { atk: .04 }, p: 9, c: '#ff6a1e', d: 'อุ่นตั้งแต่คำแรก ร้อนตั้งแต่คำที่สอง' },
  tide: { rq: [24, 4], n: 'Fortune of the Tide', m: { exp: .05, gold: .05 }, p: 9, c: '#4ae0c8', d: 'น้ำขึ้นให้รีบตัก ช่วงนี้น้ำขึ้นทั้งวัน' },
  pearl: { rq: [24, 5], n: 'Pearl Elixir', hp: .36, mp: .36, cd: 12, p: 8, c: '#ffc8ee', d: 'ไข่มุกละลายหนึ่งเม็ด ฟื้นทั้ง HP และ MP ในอึกเดียว' }
};
/*/CDAT70*/
/*W80*/
// ---------- VER 80: อาวุธทรงพิเศษวางขายในร้าน คลาสละ 6 ชิ้น (ทรงพิเศษ 2 แบบของแต่ละคลาส แบบละ 3 ชิ้น) มีท่าตีปกติเฉพาะตัวเหมือนของบอส ----------
// ต่อท้ายสุดเสมอ ห้ามแทรกกลาง เพราะเซฟจำอาวุธเป็นเลขลำดับ
const W80 = WT.length; {
  const S = [[12, 2, 3900, { crit: .02 }], [22, 2, 9800, { hp: .03 }], [34, 3, 24000, { cdr: .02 }], [46, 3, 52000, { spd: .03 }], [60, 4, 105000, { crit: .04, mpr: .1 }], [74, 4, 190000, { atk: .03, def: .03 }]];
  const F = [['Apprentice', 0, '#8fe07a', '#fff2b0', '#8a6a48', 'petal'], ['Moonpetal', 1, '#c9a8ff', '#fff0fa', '#5a4a88', 'star'], ['Brasswork', 0, '#ffb84a', '#5ff0e0', '#8a6a3a', 'volt'], ['Tidecaller', 1, '#5fd0ff', '#e8fbff', '#2a5a88', 'ice'], ['Starforged', 0, '#ffe27a', '#ff9ad0', '#3a3460', 'holy'], ['Emberglass', 1, '#ff7a3a', '#ffe08a', '#5a1a24', 'flame']];
  const L = WT.slice(0, W80).filter(w => w.atk && w.lv && w.price).sort((a, b) => a.lv - b.lv), at = lv => { let a = L[0], b = L[L.length - 1]; for (const w of L) { if (w.lv <= lv) a = w; else { b = w; break; } } return a.lv === b.lv ? a.atk : a.atk + (b.atk - a.atk) * Math.min(1, Math.max(0, (lv - a.lv) / Math.max(1, b.lv - a.lv))); };
  S.forEach(([lv, r, price, m], i) => { WT.push({ lv, atk: Math.round(at(lv)), r, price, m, src: 'ร้านช่างเฟือง', nw: 80, look: { v: 6, c: '#fff', m: '#889', o: 0 }, lk: {} }); WFTN[W80 + i] = F[i][1]; });
  for (const cl in WXD) { const C = CLASSES[cl], fn = WXD[cl][0].split(','); while (C.w.length < W80) C.w.push(C.w[C.w.length - 1]); F.forEach(([p, f0, c, c2, m, d], i) => { C.w[W80 + i] = `${p} ${fn[f0]}`; WT[W80 + i].lk[C.wp] = { f: f0, c, c2, m, d }; }); }
}
/*/W80*/

/*MOON86*/
// ================= VER 86 นครคมจันทร์ =================
ZONES.push(
  { n: 'นครคมจันทร์', x: 0, z: 1196, d: 'เขตปลอดภัย เมืองริมผาใต้พระจันทร์ที่ถูกฟันขาดครึ่ง' },
  { n: 'ป่าไผ่กระซิบ', x: -238, z: 1200, d: 'ไผ่ทุกลำกระซิบชื่อคนที่เดินหลงทาง · เวล 45–48' },
  { n: 'ทะเลสาบจันทร์จม', x: -122, z: 1392, d: 'จันทร์อีกครึ่งหนึ่งนอนอยู่ใต้ผิวน้ำ · เวล 49–52' },
  { n: 'หุบเขากลองสายฟ้า', x: 122, z: 1392, d: 'เสียงกลองดังก่อนฟ้าผ่าเสมอ · เวล 53–56' },
  { n: 'ศาลเจ้าหมื่นเสา', x: 238, z: 1200, d: 'เสาแดงหมื่นต้นเรียงไปจนสุดราตรี · เวล 57–60' });
TWD[29] = { z: 29, r: 'j_', n: 'v_', warp: 'warp5', nm: 'นครคมจันทร์', ch: 5, q1: 'jt1', c: '#ffb85a', d: '#3a2f7a' };
Object.assign(MOBS, {
  kasaimp: mob('Kasa Imp', 45, 30, 'Oiled Paper', 2.7, 2.1, { bh: 'leap' }), sprout86: mob('Lantern Sprout', 46, 30, 'Warm Wick', 1.9, 2.2, { ag: 1, bh: 'spit', rng: 8 }), leafman: mob('Leaf Mantis', 48, 30, 'Green Edge', 2.9, 2.7, { ag: 1, bh: 'line', rng: 7 }),
  mirlady: mob('Mirror Maiden', 49, 31, 'Silver Sliver', 2.3, 2.6, { ag: 1, fly: .4, bh: 'blink' }), papheron: mob('Paper Heron', 50, 31, 'Folded Feather', 3, 2.7, { fly: .9, bh: 'charge' }), kappan: mob('Moonbowl Kappa', 52, 31, 'Bowl of Moonwater', 2.2, 2.5, { ag: 1, bh: 'guard' }),
  thwease: mob('Thunder Weasel', 53, 32, 'Static Fur', 3.5, 2.3, { ag: 1, bh: 'pack' }), ashihol: mob('Hollow Ashigaru', 54, 32, 'Empty Kabuto', 2.3, 2.7, { ag: 1, bh: 'charge' }), taikogo: mob('War Drum Golem', 56, 32, 'Cracked Drumskin', 1.8, 3.2, { ag: 1, bh: 'nova' }),
  torikit: mob('Vermilion Kitsune', 57, 33, 'Vermilion Ember', 3.3, 2.6, { ag: 1, bh: 'spit', rng: 9 }), sevronin: mob('Severed Ronin', 58, 33, 'Broken Oathblade', 2.5, 2.8, { ag: 1, bh: 'line', rng: 8 }), komainu: mob('Stone Komainu', 60, 33, 'Guardian Pebble', 2, 3.2, { ag: 1, bh: 'guard' }),
  bamoni: mob('Bamboo Oni', 48, 30, '', 2.1, 4.3, { mini: 1, kin: 'leafman', egg: 3, c: '#a8f08a' }), ferryman: mob('Half Moon Ferryman', 52, 31, '', 2.1, 4.4, { mini: 1, kin: 'mirlady', egg: 3, c: '#a8c8ff' }),
  ninebann: mob('Nine-Banner Captain', 56, 32, '', 2.4, 4.5, { mini: 1, kin: 'ashihol', egg: 3, c: '#ffd84a' }), gatengu: mob('Gate Tengu', 60, 33, '', 2.5, 4.5, { mini: 1, kin: 'torikit', egg: 3, c: '#ff8a7a', fly: .5 }),
  umbmatr: mob('The Umbrella Matron', 48, 30, 'Moon Shard of Rain', 2.3, 5, { boss: 1, sk: 6, c: '#ff7a8a', gate: [-290, 1160] }), mizukim: mob('Lady Mizuki, Mirror of the Lake', 52, 31, 'Moon Shard of Water', 2.7, 4, { boss: 1, sk: 7, c: '#a8d0ff', gate: [-172, 1436] }),
  raijog: mob('General Raijo, the Thunder Drum', 56, 32, 'Moon Shard of Thunder', 2.3, 5, { boss: 1, sk: 7, c: '#ffe04a', gate: [172, 1436] }), kagetora: mob('Kagetora, the Moon-Cutter', 60, 33, 'Moon Shard of the Blade', 2.9, 3.6, { boss: 1, sk: 8, c: '#cfe0ff', gate: [290, 1160] }),
});
['umbmatr', 'mizukim', 'raijog', 'kagetora'].forEach((k, i) => { const r = { id: k, boss: 1, n: 'ห้องบอส ' + MOBS[k].n, x: 1276, z: [-338, -230, -138, -46][i], w: 54, d: 54 }; ROOMS.push(r); MOBS[k].at = [r.x, r.z - 11]; });
Object.assign(SKS, { 30: 'ร้านแลกของป่าไผ่กระซิบ', 31: 'ร้านแลกของทะเลสาบจันทร์จม', 32: 'ร้านแลกของหุบเขากลองสายฟ้า', 33: 'ร้านแลกของศาลเจ้าหมื่นเสา' });
const LOOM5 = 'ห้องเสื้อร่มแดง'; // ร้านเสื้อของนครคมจันทร์
// โอกาสดรอปของบอสนครคมจันทร์ (%): ชิ้นชุด 8 ไข่ 6 พาหนะ 5
const BDR86 = { umbmatr: { s: 8, p: ['bambtanu', 6] }, mizukim: { s: 8, v: ['skiff86', 5] }, raijog: { s: 8, v: ['drum86', 5] }, kagetora: { s: 8, v: ['blade86', 5], p: ['halfhare', 6] } };
Object.assign(BSET, { umbmatr: ['o86para', 'h86para', 'k86para'], mizukim: ['o86still', 'h86still', 'k86still'], raijog: ['o86drum', 'h86drum', 'k86drum'], kagetora: ['o86cut', 'h86cut', 'k86cut'] });
Object.assign(MTS, { wagasa86: MT_('Giant Paper Parasol', 4, 620000, 'เรือนปิ่นทอง', 5, ['#ff8a96', '#ffe6b0'], 'ร่มกระดาษยักษ์หมุนช้า ๆ ยืนบนยอดร่มแล้วฝนตกใส่คนอื่นแทน'), lantra86: MT_('Lantern Raft', 4, 900000, 'เรือนปิ่นทอง', 5.2, ['#ffc46a', '#ff8a5a'], 'แพไม้ไผ่ที่โคมหกดวงช่วยกันพยุง หิ่งห้อยตามมาเอง'), fan86: MT_('Folding Fan of the Tide', 5, 1700000, 'เรือนปิ่นทอง', 5.4, ['#ffe6a0', '#8ab0ff'], 'พัดทองกางกว้างสามเมตร โบกครั้งเดียวข้ามหุบเขา') });
MTS.lantra86.rq = [29, 3]; MTS.fan86.rq = [29, 5]; for (const k of ['wagasa86', 'lantra86', 'fan86']) MTS[k].nw = 86;
Object.assign(MTS, { skiff86: MT_('Crescent Skiff', 5, 0, 'Lady Mizuki, Mirror of the Lake (บอส)', 5.4, ['#bcd8ff', '#ffe6a8'], 'เรือพระจันทร์เสี้ยว ลอยบนแสงของตัวเอง ไม่ต้องใช้น้ำ'), drum86: MT_('Storm Drum', 5, 0, 'General Raijo, the Thunder Drum (บอส)', 5.4, ['#ffe04a', '#8ab8ff'], 'กลองศึกลอยได้ ทุกก้าวคือเสียงฟ้าร้องเบา ๆ'), blade86: MT_('Moonblade', 5, 0, 'Kagetora, the Moon-Cutter (บอส)', 6.2, ['#e8f0ff', '#8aa8ff'], 'ดาบใหญ่ที่เคยตัดพระจันทร์ ตอนนี้ให้เรายืนบนสันดาบ') });
{ const X = (b, c1, c2, c3, m) => ({ b, c1, c2, c3, sl: c1, l5: b, s5: b, cf: c2, lg: '#2a2438', ...m }), BS = k => MOBS[k].n + ' (บอส)', W5 = 'เควสเมืองนครคมจันทร์: เช้าที่หายไป';
  const OF = {
    o86para: O('Thousand Parasols', 5, 46, 45, 0, BS('umbmatr'), X('para86', '#b8324a', '#fff0dc', '#e8b85a'), 'ชายผ้าซ้อนกันเหมือนร่มที่หุบรอฝน เดินในฝนแล้วไม่เปียกสักหยด'),
    o86still: O('Stillwater Court', 5, 50, 49, 0, BS('mizukim'), X('still86', '#2f4a8a', '#dfeaff', '#9ad8ff'), 'ผ้าเงาเหมือนผิวน้ำ เงาในผ้าขยับช้ากว่าคนใส่หนึ่งจังหวะ'),
    o86drum: O('Thunderdrum Vanguard', 5, 54, 53, 0, BS('raijog'), X('drum86', '#3a3a5a', '#ffd84a', '#c8452f'), 'เกราะหนังกลอง หัวใจเต้นแรงเมื่อไร ฟ้าก็ร้องตาม'),
    o86cut: O('The Moon-Cutter', 5, 58, 58, 0, BS('kagetora'), X('cutter86', '#1c2038', '#e8eeff', '#8aa8ff'), 'ชุดของคนที่ฟันครั้งเดียวแล้วเก็บดาบไปหนึ่งพันคืน'),
    o86lant: O('Lanternwright', 4, 45, 37, 64000, LOOM5, X('lant86', '#c8622a', '#ffe6b0', '#3a4a6a'), 'ผ้ากันเปื้อนช่างทำโคม กระเป๋าหน้ายังมีหิ่งห้อยหนึ่งตัว'),
    o86tea: O('Night Tea Host', 4, 52, 42, 92000, LOOM5, X('tea86', '#4a6a4a', '#f4e8cc', '#c89ab8'), 'รินชาโดยไม่มองถ้วย เพราะมัวมองพระจันทร์'),
    o86fire: O('Firework Maker', 4, 58, 47, 124000, LOOM5, X('fire86', '#4a2f6a', '#ff8a5a', '#8af0e0'), 'เขม่าที่แก้มคือเครื่องหมายของงานที่ดี'),
    o86gate: O('Warden of the Half Moon', 5, 56, 52, 560000, LOOM5, X('ward86', '#5a2a4a', '#f0d8a0', '#a8b8ff', {}), 'เวรยามบนสะพานแดง เฝ้าพระจันทร์ไม่ให้ใครฟันอีกครึ่ง') };
  OF.o86gate.rq = [29, 5];
  const HT8 = {
    h86para: HT('Parasol Crown', 5, 46, 24, 0, BS('umbmatr'), 'hk_para86', 'ร่มจิ๋วเก้าคันบนผม หมุนเองเวลาฝนใกล้มา'), h86still: HT('Moonwater Diadem', 5, 50, 27, 0, BS('mizukim'), 'hk_still86', 'หยดน้ำหยดเดียวลอยค้างกลางหน้าผาก ไม่เคยตก'),
    h86drum: HT('Storm Horn Helm', 5, 54, 29, 0, BS('raijog'), 'hk_drum86', 'เขาสองข้างมีสายฟ้าเส้นเล็กวิ่งข้ามไปมา'), h86cut: HT('Half-Moon Kasa', 5, 58, 32, 0, BS('kagetora'), 'hk_cut86', 'หมวกสานขาดครึ่งใบ รอยตัดเรียบจนสะท้อนแสง'),
    h86lant: HT('Firefly Lantern Pin', 4, 46, 22, 48000, LOOM5, 'hk_lant86', 'โคมกระดาษดวงจิ๋วปักข้างหู หิ่งห้อยอยู่ฟรี'), h86fox: HT('Festival Half Mask', 4, 51, 25, 66000, LOOM5, 'hk_fox86', 'หน้ากากครึ่งหน้า อีกครึ่งให้คนเดา'), h86fire: HT('Sparkler Bandana', 4, 57, 28, 88000, LOOM5, 'hk_fire86', 'ประกายไฟที่ปลายผ้าไม่ร้อน แต่ก็อย่าเข้าใกล้ดินปืน'),
    h86ward: HT('Crest of the Red Bridge', 5, 56, 31, 300000, LOOM5, 'hk_ward86', 'หมวกเวรยามสะพานแดง จันทร์เสี้ยวบนหน้าผากหันตามพระจันทร์จริงเสมอ') };
  HT8.h86ward.rq = [29, 4];
  const CP8 = {
    k86para: CP('Rain of Parasols', 5, 46, 17, 0, BS('umbmatr'), '#c8384a', '#ffe8c8', 'para86', { hp: .05, def: .03 }, 'ร่มแดงสามคันกางตามหลัง กันฝนให้เจ้าของเท่านั้น'), k86still: CP('Train of the Drowned Moon', 5, 50, 19, 0, BS('mizukim'), '#4a6ac8', '#dff0ff', 'still86', { cdr: .04, mpr: .3 }, 'น้ำทั้งผืนลอยตามหลัง มีพระจันทร์เสี้ยวอยู่ในนั้น'),
    k86drum: CP('Ring of Nine Drums', 5, 54, 21, 0, BS('raijog'), '#e8b83a', '#8ab8ff', 'drum86', { atk: .05, crit: .02 }, 'กลองเล็กเก้าใบเรียงเป็นวง ตีเองเวลาเจ้าของโกรธ'), k86cut: CP('The Severed Moon', 5, 58, 23, 0, BS('kagetora'), '#e8eeff', '#6a88e0', 'cutter86', { atk: .05, spd: .04 }, 'พระจันทร์ครึ่งดวงลอยกลางหลัง รอยตัดยังสว่าง'),
    k86dawn: CP('First Morning', 5, 60, 25, 0, W5, '#ffb86a', '#ff8ab0', 'dawn86', { atk: .05, hp: .06, exp: .05 }, 'เช้าแรกในรอบหนึ่งพันสองร้อยสี่คืน พับเก็บได้ ไม่ยับ'), k86nore: CP('Noren Mantle', 4, 49, 16, 62000, LOOM5, '#3a4a8a', '#fff0dc', 'noren86', { gold: .05, hp: .03 }, 'ผ้าม่านหน้าร้าน แขวนแล้วแปลว่าเปิด'),
    k86ward: CP('Banners of the Night Watch', 5, 56, 22, 340000, LOOM5, '#8a2a3c', '#f0d8a0', 'ward86', { def: .05, cdr: .03 }, 'ธงเวรยามสองผืนไขว้หลัง ใครเห็นก็รู้ว่าคืนนี้ผ่านสะพานได้อย่างปลอดภัย') };
  CP8.k86ward.rq = [29, 4];
  for (const [T, S] of [[OUTFITS, OF], [HATS, HT8], [CAPES, CP8]]) { for (const k in S) { S[k].nw = 86; S[k].g = ''; } Object.assign(T, S); }
  Object.assign(CHARMS, { c86whis: CH('Whispering Bamboo Flute', 4, 46, { crit: .05, spd: .03 }, 0, SKS[30], 'bell', 'เป่าแล้วได้ยินชื่อตัวเอง ห้ามขานรับ'), c86mirr: CH('Mirror That Blinks Late', 4, 50, { cdr: .06, mpr: .35 }, 0, SKS[31], 'gem', 'เงาในกระจกยิ้มช้ากว่าเราเสมอ'), c86tail: CH('Bottled Thunderclap', 5, 54, { atk: .07, crit: .03 }, 0, SKS[32], 'bolt', 'เขย่าก่อนใช้ แล้วนับหนึ่งถึงสาม'), c86oath: CH('Oath of the Cut Moon', 5, 58, { atk: .06, hp: .06 }, 0, SKS[33], 'star', 'เศษพระจันทร์ชิ้นเล็กที่สุด ยังคมอยู่') });
  const SN = (n, z, c, m, o, d) => ({ n, price: 0, src: SKS[z], c, m, o, d, nw: 86 });
  Object.assign(WSKIN, { sk86para: SN('Paper Parasol Bloom', 30, '#ff7a8a', '#e8b85a', 'para86', 'ร่มกระดาษบานซ้อนบนอาวุธ กลีบไผ่ปลิวตามคม'), sk86still: SN('Twin Moons on Water', 31, '#a8d0ff', '#4a68b8', 'still86', 'พระจันทร์กับเงาของมันวนรอบคม หยดน้ำไม่เคยตกถึงพื้น'), sk86drum: SN('Raijo\'s Nine Drums', 32, '#ffe04a', '#4a4a78', 'drum86', 'กลองเล็กเรียงเป็นวงหลังคม สายฟ้าวิ่งเชื่อมทุกใบ'), sk86moon: SN('The Single Stroke', 33, '#e8eeff', '#5a78d8', 'moon86', 'พระจันทร์ถูกฟันขาดครึ่งลอยบนคม รอยแยกส่องแสง'),
    sk86gate: { ...SN('Gate of a Thousand Pillars', 33, '#e0483a', '#f0c860', 'moon86', 'เสาโทริอิแดงตั้งบนอาวุธ เชือกฟางกับกระดาษขาวปลิวเองโดยไม่ต้องมีลม'), price: 480000, src: 'โรงตีดาบจันทร์ผ่า', rq: [29, 5] } });
  Object.assign(ELX, { sake: { rq: [29, 4], n: 'Night Tea of the Cliffs', m: { cdr: .03, mpr: .15 }, p: 7, c: '#8ad8a0', d: 'ชาที่ชงใต้พระจันทร์ครึ่งดวง ดื่มแล้วใจนิ่ง มือไว' }, moon: { rq: [29, 5], n: 'Moonblade Sake', m: { atk: .03, crit: .02 }, p: 9, c: '#a8c0ff', d: 'สาเกที่มีเงาพระจันทร์ติดอยู่ก้นขวด คนยังไม่ทันรินก็รู้สึกคม' } });
}
// อาวุธประจำแมพ 4 ชิ้นต่อคลาส
const SKW5 = WT.length;
WT.push({ lv: 47, atk: 114, r: 4, price: 0, src: SKS[30], nw: 86, m: { spd: .04, crit: .04 }, look: { v: 4, c: '#ff8a96', m: '#c89a5a', o: 'para86' } }, { lv: 51, atk: 125, r: 4, price: 0, src: SKS[31], nw: 86, m: { cdr: .04, mpr: .3 }, look: { v: 5, c: '#a8d0ff', m: '#5a70b0', o: 'still86' } }, { lv: 55, atk: 136, r: 5, price: 0, src: SKS[32], nw: 86, m: { crit: .05, atk: .02 }, look: { v: 6, c: '#ffe04a', m: '#4a4a70', o: 'drum86' } }, { lv: 59, atk: 148, r: 5, price: 0, src: SKS[33], nw: 86, m: { atk: .05, hp: .04 }, look: { v: 7, c: '#e8eeff', m: '#39406a', o: 'moon86' } });
for (const [k, w] of Object.entries({
  aegis: ['Closed Umbrella Wall', 'Lake Gate', 'Face of the War Drum', 'The Uncut Half'], magepunk: ['Bamboo Snappers', 'Rippling Palms', 'Drumstick Fists', 'Moonsplitter Gauntlets'], wizard: ['Parasol Staff', 'Staff of the Second Moon', 'Mallet of Nine Storms', 'Staff of the Last Night'],
  witch: ['Bamboo Rake Broom', 'Heron Feather Broom', 'Broom of the Storm Yard', 'Shrine Sweeper'], priest: ['Beads of Falling Rain', 'Rosary of Still Water', 'Nine Small Drums', 'Ten Thousand Prayers'], technomancer: ['Umbrella Rib Wrench', 'Tide Lock Wrench', 'Drum Tuner', 'Hinge of the Sky'],
  runeblade: ['Whisper of Bamboo', 'Mizuki\'s Left Hand', 'Flash Before Thunder', 'Heir of the Moon-Cutter'], necro: ['Lantern of the Lost', 'Reflection Reaper', 'Scythe of Hollow Armour', 'Crescent Left Behind'], hexslinger: ['Bamboo Popper', 'Moon Skipper', 'Three Counts Rifle', 'Shot Through Ten Gates'],
  ninja: ['Umbrella Needle', 'Drowned Hairpin', 'Static Kunai', 'The Quiet Stroke'], dread: ['Splitter of Groves', 'Lakebreaker', 'Raijo\'s Drumstick', 'Night Unsheathed'], chrono: ['Hour of Small Rain', 'Two Moons Dial', 'Three Beat Clock', 'The 1,204th Night'],
  alchemist: ['Bottled Drizzle', 'Flask of Moonwater', 'Thunder Sake', 'Ink of the Severed Sky'], synthbard: ['Bamboo Biwa', 'Shamisen of the Lake', 'Taiko Amplifier', 'Song Before Morning'], druid: ['Whispering Culm', 'Willow That Bows', 'Lightning Pine', 'Root of the First Gate'] })) { const C = CLASSES[k]; while (C.w.length < SKW5) C.w.push(C.w[C.w.length - 1]); w.forEach((n, i) => { C.w[SKW5 + i] = n; }); }
Object.assign(SKSH, {
  30: [['charm', 'c86whis', 30000, [['kasaimp', 14], ['sprout86', 10]]], ['wep', SKW5, 52000, [['leafman', 18], ['kasaimp', 14], ['umbmatr', 2]]], ['skin', 'sk86para', 46000, [['sprout86', 18], ['umbmatr', 4]]], ['hat', 'h86para', 40000, [['umbmatr', 12]]], ['cape', 'k86para', 40000, [['umbmatr', 12]]], ['outfit', 'o86para', 70000, [['umbmatr', 18]]], ['pet', 'bambtanu', 90000, [['umbmatr', 24]]]],
  31: [['charm', 'c86mirr', 36000, [['mirlady', 14], ['papheron', 10]]], ['wep', SKW5 + 1, 66000, [['kappan', 18], ['papheron', 16], ['mizukim', 2]]], ['skin', 'sk86still', 56000, [['mirlady', 18], ['mizukim', 4]]], ['hat', 'h86still', 48000, [['mizukim', 12]]], ['cape', 'k86still', 48000, [['mizukim', 12]]], ['outfit', 'o86still', 84000, [['mizukim', 18]]], ['mount', 'skiff86', 160000, [['mizukim', 30]]]],
  32: [['charm', 'c86tail', 44000, [['thwease', 14], ['ashihol', 12]]], ['wep', SKW5 + 2, 82000, [['taikogo', 18], ['ashihol', 18], ['raijog', 2]]], ['skin', 'sk86drum', 68000, [['taikogo', 16], ['raijog', 4]]], ['hat', 'h86drum', 56000, [['raijog', 12]]], ['cape', 'k86drum', 56000, [['raijog', 12]]], ['outfit', 'o86drum', 98000, [['raijog', 18]]], ['mount', 'drum86', 180000, [['raijog', 30]]]],
  33: [['charm', 'c86oath', 52000, [['torikit', 16], ['komainu', 10]]], ['wep', SKW5 + 3, 98000, [['sevronin', 20], ['komainu', 16], ['kagetora', 2]]], ['skin', 'sk86moon', 80000, [['sevronin', 18], ['kagetora', 4]]], ['hat', 'h86cut', 64000, [['kagetora', 12]]], ['cape', 'k86cut', 64000, [['kagetora', 12]]], ['outfit', 'o86cut', 112000, [['kagetora', 18]]], ['mount', 'blade86', 200000, [['kagetora', 30]]], ['pet', 'halfhare', 120000, [['kagetora', 24]]]],
});
// ---------- ชาวเมือง ----------
{ const N = (id, as, n, role, dx, dz, look) => ({ id, as, n, role, x: dx, z: 1196 + dz, look, t2: 1, tw: 29 });
  NPCS.push(
    N('v_smith', 'smith', 'ช่างดาบเทมปุ', 'อาวุธ / สกิน / ตีบวก', 53, -4.5, LK('m', 'topknot', '#c9c2d6', '#a56b45', '#ff9a3a', { b: 'fire86', c1: '#3a2f34', c2: '#ff8a3a', c3: '#c8c8d8' }, 0, { wp: 'wrench', wc: '#ff8a3a' })),
    N('v_tailor', 'tailor', 'แม่นายร่มแดง', 'ชุดและหมวก', -68, -3.5, LK('f', 'hime', '#2a2238', '#ffe6d3', '#c23a5e', { b: 'para86', c1: '#b8324a', c2: '#fff0dc', c3: '#e8b85a' }, 'h86para')),
    N('v_moon', 'moon', 'โหรเสี้ยวจันทร์', 'เครื่องราง', 38, 67.5, LK('m', 'long', '#dfe6ff', '#eab88f', '#8a45d8', { b: 'still86', c1: '#3a3a88', c2: '#dfeaff', c3: '#c8b0ff' }, 0, { wp: 'staff', wc: '#c8d8ff' })),
    N('v_salon', 'salon', 'พี่ปิ่นทอง', 'แต่งตัวละคร / พาหนะ', -56.5, 30, LK('f', 'odango', '#8a2a3a', '#ffe6d3', '#d18a1e', { b: 'tea86', c1: '#c85a7a', c2: '#fff0e0', c3: '#ffd86a' }, 'h86fox')),
    N('v_bank', 'bank', 'ตาเฒ่าลูกคิด', 'ฝาก-ถอนของ', -56.5, 48, LK('m', 'slick', '#c9c2d6', '#eab88f', '#3a2a3c', { b: 'lant86', c1: '#4a3a2a', c2: '#ffd86a', c3: '#6a2a3a' }, 0)),
    N('v_chef', 'chef', 'เฮียหาบเร่', 'ก๋วยเตี๋ยวริมผา', -38, 25, LK('m', 'bun', '#3a2a24', '#cf9468', '#5a3a1a', { b: 'lant86', c1: '#c8452f', c2: '#fff4e0', c3: '#2a3a5a' }, 'h86fire')),
    N('v_load', 'load', 'แม่ชาน้ำตก', 'โรงน้ำชาพักค้างคืน', -25, -7.5, LK('f', 'lowpony', '#5a4a6a', '#ffe6d3', '#2fa36b', { b: 'tea86', c1: '#4a6a4a', c2: '#f4e8cc', c3: '#c89ab8' }, 0)),
    N('v_trainer', 'trainer', 'ครูประจำสาย', 'สอนสกิล / จุติ', 79, -5.5, null),
    N('v_pot', 'pot', 'หมอน้ำเต้า', 'ขายยา / รับซื้อวัตถุดิบ', -50, -4.5, LK('f', 'bob', '#4a7a5a', '#cf9468', '#2fa36b', { b: 'tea86', c1: '#3a6a5a', c2: '#e8f4d8', c3: '#8ad0a0' }, 0)),
    N('v_board', 'board', 'นายป้ายไม้', 'ใบล่าค่าหัว (ทำซ้ำได้)', 70, 19, LK('m', 'dread', '#3a2a3c', '#a56b45', '#4a7bf0', { b: 'ward86', c1: '#4a3a5a', c2: '#f0d8a0', c3: '#a8b8ff' }, 0)),
    N('warp5', 'warp', 'น้องจันทร์เสี้ยว', 'แผนที่และวาร์ป', 28, 3, LK('f', 'twin', '#ffe08a', '#ffe6d3', '#4a7bf0', { b: 'still86', c1: '#4a3a8a', c2: '#ffe8b0', c3: '#ffb85a' }, 'h86lant', { wp: 'staff', wc: '#ffd86a' })),
    N('orin', 0, 'โอริน', 'คนเฝ้าโคม', -8, 9, LK('f', 'braid', '#3a2a3c', '#ffe6d3', '#d18a1e', { b: 'lant86', c1: '#c8622a', c2: '#ffe6b0', c3: '#3a4a6a' }, 'h86lant', { wp: 'staff', wc: '#ffb85a' })),
    N('play86', 0, 'ครูหุ่นเงา', 'นายโรงหนังตะลุง', 44, 28, LK('m', 'afro', '#2a2238', '#70452e', '#ff9a3a', { b: 'fire86', c1: '#4a2f6a', c2: '#ffb86a', c3: '#8af0e0' }, 'h86fox')));
  const Z = (id, zi, n, role, dx, dz, look) => ({ id, n, role, x: ZONES[zi].x + dx, z: ZONES[zi].z + dz, look, mg: zi });
  NPCS.push(
    Z('takeo', 30, 'ลุงไผ่เฒ่า', 'คนตัดไผ่ / ร้านแลกของ', 62, 14, LK('m', 'topknot', '#e9e6f2', '#a56b45', '#2fa36b', { b: 'lant86', c1: '#4a6a3a', c2: '#e8dcae', c3: '#8a5a3a' }, 'h86cut', { wp: 'scythe', wc: '#a8f08a' })),
    Z('nagi', 31, 'นากิ', 'คนพายเรือ / ร้านแลกของ', 22, -62, LK('f', 'sbob', '#5a78b8', '#ffe6d3', '#4a7bf0', { b: 'still86', c1: '#2f4a8a', c2: '#dfeaff', c3: '#9ad8ff' }, 0, { wp: 'staff', wc: '#a8d0ff' })),
    Z('dorn', 32, 'พลทหารหูตึง', 'คนนับเสียงฟ้า / ร้านแลกของ', -22, -62, LK('m', 'short', '#6a5a4a', '#cf9468', '#d18a1e', { b: 'drum86', c1: '#4a4a6a', c2: '#ffd84a', c3: '#c8452f' }, 0)),
    Z('hisui', 33, 'ฮิซุย', 'ผู้ดูแลเสาแดง / ร้านแลกของ', -62, 14, LK('f', 'longm', '#2a2238', '#ffe6d3', '#2fa3a3', { b: 'ward86', c1: '#c8384a', c2: '#fff4f0', c3: '#a8b8ff' }, 0, { wp: 'beads', wc: '#ff9a8a' })));
}
// ---------- เควสของนครคมจันทร์: เช้าที่หายไป ----------
{ const S = (pre, fr, q) => Object.assign(q, { ch: 5, pre, fr }), B = q => Object.assign(q, { big: 1 });
  SIDES.push(
    S(0, 'warp5', Qz('jt1', 'โคมคืนที่ 1,204', 45, 'orin', 'talk', 0, 0, 'เพิ่งมาถึงนครคมจันทร์ ไปทักโอรินคนเฝ้าโคมที่เชิงสะพานแดง', 'มาถึงตอนกลางคืนเหรอ ไม่แปลกหรอก ที่นี่กลางคืนตลอด หนึ่งพันสองร้อยสี่คืนแล้ว ตั้งแต่มีคนฟันพระจันทร์ขาดครึ่ง เช้าก็ไม่เคยมาอีกเลย', { g: 9000, x: .5, core: 3 })),
    S('jt1', 'orin', Qz('jt2', 'ร่มที่ไม่ยอมหุบ', 45, 'takeo', 'kill', 'kasaimp', 14, 'ปราบ Kasa Imp ในป่าไผ่กระซิบ แล้วไปหาลุงไผ่เฒ่า', 'ร่มพวกนี้เคยเป็นของชาวเมืองทั้งนั้น คืนที่จันทร์โดนฟัน มันกางเองพร้อมกันทั้งเมือง เหมือนรู้ว่าจะมีอะไรตกลงมา', { g: 16000, x: .8, core: 4 })),
    S('jt2', 'takeo', Qz('jt3', 'ไส้โคมที่ยังอุ่น', 46, 'takeo', 'mat', 'sprout86', 12, 'เก็บ Warm Wick จาก Lantern Sprout มาให้ลุงไผ่เฒ่า', 'อุ่นแบบนี้ไม่ใช่ไฟ มันคือแดด แดดเช้าวันสุดท้ายซ่อนอยู่ในไส้โคม มีคนเก็บเช้าไว้เป็นชิ้น ๆ แล้วฝากไว้ทั่วเมือง', { g: 17000, x: .8, core: 4 })),
    S('jt3', 'takeo', B(Qz('jt4', 'แม่ใหญ่พันร่ม', 48, 'takeo', 'kill', 'umbmatr', 1, 'ล้ม The Umbrella Matron ในลานร่มกลางป่า', 'แม่ใหญ่ไม่ได้ร้าย แกกางร่มพันคันบังเมืองไว้ เพราะคืนนั้นพระจันทร์ทั้งดวงกำลังหล่นใส่พวกเรา ครึ่งที่โดนฟันออกไป ตกลงทะเลสาบทางโน้น', { g: 46000, x: 1.1, core: 9 }))),
    S('jt4', 'takeo', Qz('jt5', 'เงาที่ยิ้มช้า', 49, 'nagi', 'kill', 'mirlady', 14, 'ปราบ Mirror Maiden ริมทะเลสาบจันทร์จม แล้วไปหานากิ', 'ครึ่งดวงนั้นยังสว่างอยู่ใต้น้ำ เงาของทุกคนที่เคยชะโงกดูเลยติดอยู่ในนั้น ฉันก็ติดอยู่คนหนึ่ง เธอผมยาวกว่าฉัน', { g: 20000, x: .8, core: 5 })),
    S('jt5', 'nagi', Qz('jt6', 'ชามใส่แสงจันทร์', 51, 'nagi', 'mat', 'kappan', 12, 'เก็บ Bowl of Moonwater จาก Moonbowl Kappa', 'กัปปะตักแสงไปเลี้ยงกันเอง มันว่าพระจันทร์หนัก หนักเพราะแบกเช้าของทั้งเมืองไว้ พอไม่มีใครยอมปล่อย มันก็เลยค่อย ๆ จม', { g: 21000, x: .8, core: 5 })),
    S('jt6', 'nagi', B(Qz('jt7', 'กระจกของทะเลสาบ', 52, 'nagi', 'kill', 'mizukim', 1, 'ล้ม Lady Mizuki, Mirror of the Lake ผู้เฝ้าจันทร์ใต้น้ำ', 'เธอคืนเงาให้ทุกคนแล้ว ของฉันด้วย เธอบอกว่าคนฟันจันทร์ชื่อคาเงโทระ ฟันเสร็จก็เดินขึ้นศาลเจ้าหมื่นเสา ไม่เคยลงมาอีก', { g: 56000, x: 1.1, core: 10 }))),
    S('jt7', 'nagi', Qz('jt8', 'เกราะที่ไม่มีใครใส่', 54, 'dorn', 'kill', 'ashihol', 16, 'ปราบ Hollow Ashigaru ในหุบเขากลองสายฟ้า แล้วไปหาพลทหารหูตึง', 'หา? พูดดัง ๆ หน่อย! อ๋อ เกราะพวกนี้เหรอ เดินตามเสียงกลองท่านนายพลทุกคืน ตียามสุดท้ายก่อนเช้า ตีซ้ำอยู่ยามเดียว เพราะเช้าไม่มาสักที!', { g: 24000, x: .8, core: 5 })),
    S('jt8', 'dorn', B(Qz('jt9', 'ยามสุดท้ายก่อนเช้า', 56, 'dorn', 'kill', 'raijog', 1, 'ล้ม General Raijo, the Thunder Drum ให้กลองหยุดพัก', 'เงียบ... เงียบแล้ว ท่านบอกว่าท่านตีกลองไล่ฝันร้าย กลัวคนในเมืองตื่นมาเห็นว่าไม่มีเช้า ท่านฝากไม้กลองนี้ไปให้เด็กเฝ้าโคม', { g: 66000, x: 1.1, core: 12 }))),
    S('jt9', 'dorn', Qz('jt10', 'โคมหนึ่งพันดวง', 56, 'orin', 'talk', 0, 0, 'เอาไม้กลองกลับไปให้โอรินที่เชิงสะพานแดง', 'ฉันเข้าใจแล้ว จันทร์หนักเพราะมีคนแบกเช้าไว้คนเดียว ถ้าคาเงโทระเก็บดาบ จันทร์ครึ่งที่เหลือจะหล่น แต่ถ้าทั้งเมืองลอยโคมขึ้นไปพยุงล่ะ ไปบอกเขาที ว่าวางดาบได้แล้ว', { g: 20000, x: .5, core: 5 })),
    S('jt10', 'orin', Qz('jt11', 'คนที่ฟันไม่ขาด', 58, 'hisui', 'kill', 'sevronin', 16, 'ปราบ Severed Ronin ที่ศาลเจ้าหมื่นเสา แล้วไปหาฮิซุย', 'พวกนี้ขึ้นมาขอเรียนดาบ แล้วโดนฟันทิ้งแค่คำสาบาน เขาไม่ฆ่าใครเลยนะ ยืนอยู่บนนั้น ยันดาบค้ำพระจันทร์ไว้ มาหนึ่งพันสองร้อยสี่คืนแล้ว', { g: 28000, x: .9, core: 6 })),
    S('jt11', 'hisui', B(Qz('jt12', 'เช้าแรก', 60, 'orin', 'kill', 'kagetora', 1, 'สู้กับ Kagetora, the Moon-Cutter ให้เขายอมวางดาบ แล้วกลับไปหาโอริน', 'เขาเก็บดาบแล้ว... ดูสิ โคมทั้งเมืองลอยขึ้นไปพร้อมกัน จันทร์ไม่หล่น ขอบฟ้าตรงนั้นมันสีอะไรน่ะ ฉันลืมชื่อสีนี้ไปแล้ว อรุณสวัสดิ์นะ อรุณสวัสดิ์ทุกคน', { g: 160000, x: 1.6, core: 24, cape: 'k86dawn' }))),
    Qz('jy1', 'ตั๊กแตนใบไผ่', 48, 'takeo', 'mat', 'leafman', 12, 'เก็บ Green Edge จาก Leaf Mantis', 'คมกว่ามีดฉันอีก เอาไว้ตัดผม', { g: 15000, x: .7, core: 4 }), Qz('jy2', 'ยักษ์ในกอไผ่', 48, 'takeo', 'kill', 'bamoni', 1, 'ล้ม Bamboo Oni ในป่าไผ่กระซิบ', 'มันแค่หาที่นอนเงียบ ๆ ไผ่ดันกระซิบทั้งคืน', { g: 34000, x: 1, core: 7 }), Qz('jy3', 'ค่ามัดจำร่ม', 46, 'takeo', 'mat', 'kasaimp', 12, 'เก็บ Oiled Paper จาก Kasa Imp', 'ซ่อมร่มให้แม่ใหญ่สักสิบคัน แกจะได้ไม่ต้องกางเอง', { g: 14000, x: .7, core: 4 }),
    Qz('jy4', 'นกที่พับผิดรอย', 50, 'nagi', 'kill', 'papheron', 14, 'ปราบ Paper Heron เหนือทะเลสาบจันทร์จม', 'รอยพับที่ปีกซ้ายผิด มันเลยบินวนเป็นวงกลม ฉันพับใหม่ให้แล้ว', { g: 17000, x: .7, core: 5 }), Qz('jy5', 'คนแจวเรือเที่ยวสุดท้าย', 52, 'nagi', 'kill', 'ferryman', 1, 'ล้ม Half Moon Ferryman', 'แกเป็นครูฉันเอง สอนทุกอย่างยกเว้นวิธีเลิกพาย', { g: 40000, x: 1, core: 8 }),
    Qz('jy6', 'ขนไฟฟ้าสถิต', 53, 'dorn', 'mat', 'thwease', 14, 'เก็บ Static Fur จาก Thunder Weasel', 'เอามาอุดหู! ไม่ได้ช่วยให้ได้ยิน แต่ผมฟูดี!', { g: 19000, x: .7, core: 5 }), Qz('jy7', 'กลองที่เดินได้', 56, 'dorn', 'kill', 'taikogo', 12, 'ปราบ War Drum Golem', 'หนังกลองดีทั้งนั้น ฉันจะทำหมอน!', { g: 21000, x: .7, core: 5 }), Qz('jy8', 'ธงผืนที่สิบ', 56, 'dorn', 'kill', 'ninebann', 1, 'ล้ม Nine-Banner Captain', 'ผืนที่สิบเขาเขียนว่า "กลับบ้าน" ไม่เคยได้ชักขึ้นเลย', { g: 48000, x: 1, core: 9 }),
    Qz('jy9', 'ไฟจิ้งจอกแดง', 57, 'hisui', 'mat', 'torikit', 14, 'เก็บ Vermilion Ember จาก Vermilion Kitsune', 'ใช้ทาเสาแทนสีได้ เสาต้นที่หนึ่งหมื่นยังไม่ได้ทา', { g: 23000, x: .7, core: 6 }), Qz('jy10', 'สิงโตที่ลืมคู่', 60, 'hisui', 'kill', 'komainu', 12, 'ปราบ Stone Komainu', 'ตัวอ้าปากกับตัวหุบปากต้องอยู่คู่กัน ตัวนี้จำหน้าคู่ไม่ได้แล้ว', { g: 25000, x: .7, core: 6 }), Qz('jy11', 'ยามประตูบนฟ้า', 60, 'hisui', 'kill', 'gatengu', 1, 'ล้ม Gate Tengu ที่ศาลเจ้าหมื่นเสา', 'เขาถามรหัสผ่านทุกคน แต่ลืมรหัสไปเองตั้งนานแล้ว', { g: 56000, x: 1, core: 10 }));
}
Object.assign(RCD.out, { 29: 'warp5', 30: 'takeo', 31: 'nagi', 32: 'dorn', 33: 'hisui' });
Object.assign(RCD.lines, { orin: 'โคมดวงนี้จุดต่อจากดวงเมื่อวาน ถึงจะไม่มีเมื่อวานจริง ๆ ก็เถอะ', play86: 'เงาสนุกที่สุดตอนที่ไฟดวงเดียว ที่นี่เลยแสดงได้ทั้งปี', warp5: 'อยากไปไหนชี้บนแผนที่ได้เลย พระจันทร์ครึ่งเดียวก็ส่องทางพอ', takeo: 'ถ้าไผ่เรียกชื่อ อย่าขานรับนะ มันจำแม่น', nagi: 'พายข้ามพระจันทร์ระวังกระเพื่อม เดี๋ยวแตก', dorn: 'หา? ได้ยินชัดเลย! เมื่อกี้ว่าอะไรนะ!', hisui: 'เสาที่นี่มีเก้าพันเก้าร้อยเก้าสิบเก้าต้น อย่าบอกใคร' });
Object.assign(RCD.lore, {
  30: ['กระดาษพันลำไผ่: "ถ้าได้ยินชื่อตัวเอง อย่าขานรับ ไผ่แค่ซ้อมพูด"', 'ร่มเก่าคันหนึ่งกางทิ้งไว้ ใต้ร่มแห้งสนิท ทั้งที่ฝนเพิ่งหยุด', 'รอยเท้าเดินวนรอบกอไผ่สามรอบ แล้วหายไป', 'ป้ายไม้: "ทางออกอยู่ทางที่ไผ่เงียบ"'],
  31: ['กระจกบานเล็กลอยมาติดฝั่ง เงาในนั้นยิ้มช้ากว่าคุณหนึ่งจังหวะ', 'สมุดคนพายเรือ: "คืนนี้พายข้ามจันทร์ไปสองรอบ มันเย็นกว่าที่คิด"', 'ปิ่นปักผมเงินปักอยู่กลางโขดหิน ไม่มีสนิมแม้แต่น้อย', 'คำจารึกริมน้ำ: "ผู้ที่เห็นเงาตนเองไม่ขยับตาม จงถอยออกมา"'],
  32: ['หนังกลองขาดผืนหนึ่ง ยังสั่นเบา ๆ ทุกครั้งที่ฟ้าแลบ', 'บันทึกทหาร: "ท่านนายพลตีกลองเรียกเรา เราจึงกลับมา แม้จะตายไปแล้ว"', 'หินก้อนนี้ไหม้เป็นรูปฝ่ามือ', 'ป้ายเตือน: "นับหนึ่งถึงสามหลังเสียงกลอง แล้วย้ายที่ยืน"'],
  33: ['เสาต้นนี้มีรอยฟันเพียงรอยเดียว ตัดผ่านไปถึงต้นถัดไปอีกเก้าต้น', 'คำอธิษฐานบนแผ่นไม้: "ขอให้เช้ามาสักวัน"', 'ตะเกียงหินดับเอง แล้วติดเอง ไม่มีลม', 'จารึกที่ฐานเสา: "ข้าฟันจันทร์เพื่อให้เมืองได้หลับ ไม่ได้ขอให้ใครเข้าใจ"'] });
RCD.lore[29] = ['ป้ายหัวสะพาน: "ห้ามวิ่งชนจันทร์ในน้ำ เหลืออยู่แค่ครึ่งเดียว"', 'เทียนเล่มหนึ่งเขียนว่า "จุดต่อจากเล่มที่แล้ว คืนที่ 1,204"', 'สมุดช่างโคม: "ลูกค้าถามหาโคมสีเช้า ยังทำไม่ได้"', 'เสาใต้สะพานมีรอยสลัก: "ใครเจอห้องนี้ อย่าบอกเมีย"'];
RCD.mood.push('#3a4488', '#3a7a68', '#5a78b8', '#5a5498', '#8a4458'); RCD.hem.push('#c8ccff', '#c0f0dc', '#d0e0ff', '#ccc4ff', '#ffd0d0'); RCD.song.push('halfmoon', 'bamboo', 'mirrorl', 'thunderv', 'tenthou');
// ร้านเดินเข้าได้ 10 ร้าน (ต่อท้ายเสมอ)
[['smith', 'โรงตีดาบจันทร์ผ่า', 16, 1.6, 2.4], ['tailor', LOOM5, 16, 0, 2.3], ['moon', 'หอโหรจันทร์เสี้ยว', 14, 0, 2.4], ['salon', 'เรือนปิ่นทอง', 16, 0, 2.4], ['bank', 'คลังลูกคิดทอง', 17, 0, 2.9], ['chef', 'ครัวหาบเร่ริมผา', 15, 0, 2.6], ['load', 'โรงน้ำชาริมน้ำตก', 15, -1, 2.3], ['trainer', 'โรงฝึกดาบไม้ไผ่', 16, 0, 2.5], ['pot', 'ร้านยาน้ำเต้า', 15, 0, 2.4], ['board', 'ศาลาป้ายภารกิจ', 16, 0, 2.4]].forEach(([id, n, w, x, z], i) => { const r = { id: 'j_' + id, n, x: i % 2 ? 1388 : 1340, z: -320 + (i >> 1) * 44, w, d: id === 'bank' ? 13 : 12, zn: 29 }; ROOMS.push(r); const N = NPCS.find(q => q.id === 'v_' + id); N.ox = N.x; N.oz = N.z; N.x = r.x + x; N.z = r.z - r.d / 2 + z; });

/*MOON88*/
// ================= VER 88: ของขายประจำร้านในนครคมจันทร์ =================
// อาวุธของโรงตีดาบจันทร์ผ่า คลาสละ 6 ชิ้น (ทรงประจำคลาสแต่งใหม่ 3 ทรงพิเศษ 3) · ต่อท้ายสุดเสมอ ห้ามแทรกกลาง เพราะเซฟจำอาวุธเป็นเลขลำดับ
const SM5 = 'โรงตีดาบจันทร์ผ่า', W88 = WT.length; {
  const B = WT.filter(w => w.atk && w.lv && w.price).sort((a, b) => a.lv - b.lv), at = lv => { let a = B[0], b = B[B.length - 1]; for (const w of B) { if (w.lv <= lv) a = w; else { b = w; break; } } return a.lv === b.lv ? a.atk : a.atk + (b.atk - a.atk) * Math.min(1, Math.max(0, (lv - a.lv) / Math.max(1, b.lv - a.lv))); };
  // [เลเวล, ระดับ, ราคา, ออปชัน, ชื่อนำ, ทรงพิเศษ (หรือ null), c, c2, m, ลาย]
  const S = [[42, 3, 26000, { spd: .03 }, 'Falling Maple', null, '#ff7a3a', '#ffd06a', '#8a3a24', 'mapl88'], [45, 3, 34000, { crit: .03 }, 'Night Market', 0, '#ffc46a', '#ff5a6e', '#3a3468', 'star'], [49, 4, 48000, { mpr: .15, cdr: .02 }, 'Upstream Koi', null, '#ff5a4a', '#fff4ea', '#3a78b8', 'koi88'],
    [53, 4, 66000, { crit: .03, spd: .03 }, 'Silver Rain', 1, '#cfe0ff', '#8aa8ff', '#39406a', 'ice'], [57, 4, 88000, { hp: .05, def: .02 }, 'Evening Bell', null, '#8ae0c8', '#ffe08a', '#a87a3a', 'bell88'], [60, 4, 112000, { atk: .03, crit: .02 }, 'Tempu\'s Own', 0, '#ff6a3a', '#ffe8a0', '#22263f', 'flame']];
  const NN = { aegis: 'Bulwark', magepunk: 'Gauntlets', wizard: 'Staff', witch: 'Broom', priest: 'Beads', technomancer: 'Wrench', runeblade: 'Blade', necro: 'Scythe', hexslinger: 'Rifle', ninja: 'Kunai', dread: 'Greatsword', chrono: 'Dial', alchemist: 'Flask', synthbard: 'Lute', druid: 'Branch' };
  S.forEach(([lv, r, price, m, , f, c, c2, mm, o], i) => { WT.push({ lv, atk: Math.round(at(lv)) + 1, r, price, m, src: SM5, nw: 88, ...(f == null ? { look: { v: [4, 5, 6][i >> 1], c, m: mm, o } } : { look: { v: 6, c: '#fff', m: '#889', o: 0 }, lk: {} }) }); if (f != null) WFTN[W88 + i] = f; });
  for (const cl in CLASSES) { const C = CLASSES[cl]; if (!C.w) continue; const fn = WXD[cl]?.[0].split(','); while (C.w.length < W88) C.w.push(C.w[C.w.length - 1]); S.forEach(([, , , , p, f, c, c2, m, d], i) => { C.w[W88 + i] = `${p} ${f == null || !fn ? NN[cl] || 'Arm' : fn[f]}`; if (f != null) WT[W88 + i].lk[C.wp] = { f, c, c2, m, d }; }); }
}
{ const SN = (n, price, c, m, o, d) => ({ n, price, src: SM5, c, m, o, d, nw: 88 });
  Object.assign(WSKIN, { sk88mapl: SN('Autumn That Stayed', 92000, '#ff7a3a', '#8a3a24', 'mapl88', 'ใบเมเปิลเกาะคมไม่ยอมร่วง ฟันทีไรใบใหม่แตกทุกที'), sk88koi: SN('Koi Against the Current', 128000, '#ff5a4a', '#3a78b8', 'koi88', 'ปลาคาร์ปสองตัวว่ายทวนคม ไม่เคยถึงปลายสักที'),
    sk88wist: SN('Wisteria After Rain', 168000, '#b89aff', '#4a6a4a', 'wist88', 'พวงวิสทีเรียห้อยจากด้าม หยดฝนยังค้างอยู่ทุกดอก'), sk88fan: SN('Dancer\'s Gold Fan', 210000, '#ffd06a', '#b8324a', 'fan88', 'พัดทองกางทับอาวุธ นักรำบอกว่าห้ามปิดพัดก่อนเพลงจบ'), sk88bell: SN('Bell That Counts Nights', 260000, '#8ae0c8', '#a87a3a', 'bell88', 'ระฆังสำริดคราบเขียว ตีแล้วนับให้ว่าคืนที่เท่าไร') }); }
{ const X = (b, c1, c2, c3) => ({ b, c1, c2, c3, sl: c1, l5: b, s5: b, cf: c2, lg: '#2a2438' }), MN = 'หอโหรจันทร์เสี้ยว';
  const OF = {
    o88dye: O('Indigo Dyer', 3, 43, 35, 58000, LOOM5, X('dye86', '#2a4a9a', '#eaf2ff', '#6ab0e0'), 'มือเป็นสีครามถึงข้อศอก ล้างไม่ออกมาสามฤดูแล้ว'),
    o88kabu: O('Kabuki Understudy', 4, 49, 40, 82000, LOOM5, X('kabu86', '#c8283a', '#fff4e4', '#2a8a6a'), 'จำบทได้ทุกตัวละคร รอแค่คืนที่ใครสักคนป่วย'),
    o88smit: O('Ember Swordsmith', 4, 55, 45, 110000, LOOM5, X('smit86', '#5a3428', '#f0e0c8', '#ff8a3a'), 'ผ้ากันเปื้อนหนังมีรูไหม้เล็ก ๆ ทุกรูคือดาบหนึ่งเล่ม') };
  const HT8 = { h88dye: HT('Dyer\'s Knotted Cloth', 3, 43, 20, 40000, LOOM5, 'hk_dye88', 'ผ้าครามมัดย้อมผูกปมข้าง ลายไม่เคยซ้ำสองผืน'), h88mapl: HT('Maple Crown', 4, 48, 23, 56000, LOOM5, 'hk_mapl88', 'ใบเมเปิลเก้าใบเรียงเป็นมงกุฎ แดงทุกฤดู'), h88cran: HT('Thousand Crane Pin', 4, 54, 27, 76000, LOOM5, 'hk_cran88', 'นกกระดาษสามตัวบนผม อีกเก้าร้อยเก้าสิบเจ็ดตัวยังพับไม่เสร็จ'), h88kabu: HT('Lion Dance Mane', 4, 59, 29, 98000, LOOM5, 'hk_kabu88', 'แผงขนแดงของสิงโตเวที สะบัดครั้งเดียวคนดูลุกทั้งโรง') };
  const CP8 = { k88scro: CP('Scroll of Night Rain', 3, 44, 14, 46000, LOOM5, '#fff4dc', '#b8324a', 'scro88', { mpr: .15, cdr: .02 }, 'ม้วนภาพฝนที่ยังวาดไม่จบ หมึกไหลลงเองตอนฝนตก'), k88mapl: CP('Maple Wind', 4, 50, 17, 68000, LOOM5, '#ff6a3a', '#ffc85a', 'mapl88', { spd: .04, crit: .02 }, 'ลมฤดูใบไม้ร่วงที่เดินตามหลัง กวาดใบไม้มาให้เรื่อย ๆ'),
    k88wist: CP('Wisteria Fall', 4, 55, 19, 88000, LOOM5, '#a88aff', '#dfc8ff', 'wist88', { hp: .04, mpr: .15 }, 'พวงวิสทีเรียห้าสายห้อยลงมา หอมเฉพาะตอนกลางคืน'), k88koi: CP('Koi Streamers', 4, 59, 21, 108000, LOOM5, '#ff5a4a', '#3a78d8', 'koi88', { atk: .03, hp: .04 }, 'ธงปลาคาร์ปสามตัว ว่ายอยู่ในลมที่คนอื่นมองไม่เห็น') };
  for (const [T, S] of [[OUTFITS, OF], [HATS, HT8], [CAPES, CP8]]) { for (const k in S) { S[k].nw = 88; S[k].g = ''; } Object.assign(T, S); }
  Object.assign(CHARMS, { c88bean: CH('Bag of Seven Beans', 3, 41, { hp: .07, def: .03 }, 42000, MN, 'leaf', 'โปรยถั่วไล่ผี เหลือเจ็ดเม็ดพอดีทุกครั้งที่นับ'), c88slip: CH('Half Lucky Fortune', 3, 45, { drop: .2, gold: .2 }, 58000, MN, 'star', 'เซียมซีขาดครึ่ง อีกครึ่งเขียนว่าอะไรไม่มีใครรู้'), c88fish: CH('Wooden Prayer Fish', 4, 49, { heal: .1, mpr: .3 }, 82000, MN, 'note', 'เคาะหนึ่งครั้งใจสงบ เคาะสองครั้งเพื่อนบ้านตื่น'),
    c88comb: CH('Comb of the Night Bride', 4, 53, { spd: .06, cdr: .05 }, 110000, MN, 'gem', 'หวีกระดองที่หวีผมใครก็ได้ผมเงาเหมือนน้ำ'), c88guard: CH('Tempu\'s Sword Guard', 4, 57, { atk: .06, def: .04 }, 150000, MN, 'shield', 'กระบังดาบเล่มแรกที่ช่างเทมปุตี บิ่นหนึ่งที่'), c88incs: CH('Incense of Long Nights', 4, 60, { crit: .06, leech: .01 }, 190000, MN, 'flame', 'ธูปที่ไม่เคยหมดดอก เพราะเมืองนี้ยังไม่เคยเช้า') });
  Object.assign(MTS, { terr88: MT_('Moon Viewing Terrace', 4, 760000, 'เรือนปิ่นทอง', 5.1, ['#ffd88a', '#b8e0a0'], 'ชานบ้านลอยได้ ปูเสื่อใหม่ มีต้นสนจิ๋วกับโคมหนึ่งดวง'), bell88: MT_('Bronze Evening Bell', 5, 1250000, 'เรือนปิ่นทอง', 5.3, ['#8ae0c8', '#ffe08a'], 'ระฆังวัดใบใหญ่ลอยเหนือพื้น ทุกก้าวสั่นเป็นวงเสียง') });
  for (const k of ['terr88', 'bell88']) MTS[k].nw = 88; }
/*/MOON88*/
/*EYE89*/ // ตาแยกชาย/หญิง: ช่องที่สาม 'f' เฉพาะหญิง 'm' เฉพาะชาย ไม่มี = ใช้ได้ทั้งคู่ (วาดคนละแบบ)
{ for (const e of EYES) if (['big', 'kid', 'kitty', 'lash', 'liner', 'teary', 'heart', 'flower', 'spark'].includes(e[0])) e[2] = 'f';
  EYES.push(['hero', 'ตาพระเอก', 'm'], ['hawk', 'ตาเหยี่ยว', 'm'], ['stern', 'ตาเข้ม', 'm'], ['calm', 'ตาสุขุม', 'm'], ['narrow', 'ตาหรี่', 'm'], ['wolf', 'ตาหมาป่า', 'm'], ['scar', 'ตารอยแผล', 'm'], ['mad', 'ตาคลั่ง', 'm'], ['abyss', 'ตาอเวจี', 'm'], ['flame', 'ตาเพลิง', 'm']); }
