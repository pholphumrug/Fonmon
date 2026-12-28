// ================= รอบ 21: เกาะทางใต้ 3 เกาะ (เขต 11-13) มอนสเตอร์ เควส ของสวมใส่ =================
ZONES.push(
  { n: 'เกาะโคมลอย', x: -240, z: 500, d: 'งานวัดที่ไม่เคยเลิก โคมทุกดวงยังรอเจ้าของ · เวล 23–33' },
  { n: 'เกาะหิมะนีออน', x: 0, z: 500, d: 'สวนสนุกที่หนาวจนเวลาหยุดเดิน · เวล 47–57' },
  { n: 'แนวปะการังพายุ', x: 240, z: 500, d: 'ก้นทะเลที่ลอยขึ้นมาหาฟ้าผ่า · เวล 94–100' });
Object.assign(MOBS, {
  lampfish: mob('Lantern Koi', 23, 11, 'Floating Wick', 2.2, 2.1, { fly: .8, bh: 'charge', cape: 'lampk' }), drumon: mob('Drum Imp', 26, 11, 'Drum Skin', 2, 2.2, { ag: 1, bh: 'nova', outfit: 'oyukata' }),
  mochi: mob('Angry Mochi', 29, 11, 'Sticky Rice Paste', 2, 2.3, { bh: 'leap', chd: 'dangoc' }), lampfishx: mob('Golden Koi', 32, 11, 'Golden Scale', 2.8, 2.4, { v: ['lampfish', 335], ag: 1, fly: .8, bh: 'pack', cape: 'lampk' }),
  snowbot: mob('Rusty Snowbot', 47, 12, 'Frozen Screw', 1.9, 2.5, { ag: 1, bh: 'spit', rng: 7, outfit: 'oparka' }), penguin: mob('Courier Penguin', 50, 12, 'Lost Parcel', 3, 2, { bh: 'pack', chd: 'snowc' }),
  yeti: mob('Neon Yeti', 53, 12, 'Neon Fur', 2.2, 3.2, { ag: 1, bh: 'guard', cape: 'frostk' }), snowbotx: mob('Blizzard Bot', 56, 12, 'Blizzard Core', 2.4, 2.8, { v: ['snowbot', 60], ag: 1, bh: 'rain3', rng: 8, outfit: 'oparka' }),
  jelly: mob('Storm Jelly', 94, 13, 'Storm Tentacle', 2, 2.8, { ag: 1, fly: 1, bh: 'rain3', rng: 8, cape: 'abyssk' }), coralk: mob('Coral Knight', 96, 13, 'Living Coral', 2.4, 3.1, { ag: 1, bh: 'guard', outfit: 'oabyss' }),
  shark: mob('Thunder Shark', 98, 13, 'Thunder Fin', 3.4, 2.9, { ag: 1, fly: .7, bh: 'charge', chd: 'finc' }), jellyx: mob('Abyss Jelly', 100, 13, 'Abyss Pearl', 2.4, 3.1, { v: ['jelly', 300], ag: 1, fly: 1, bh: 'blink', cape: 'abyssk' }),
  // มินิบอสเกาะ: ไม่มีกุญแจ แต่ทิ้งไข่สัตว์เลี้ยงแน่นอน
  lampking: mob('Lantern King', 33, 11, '', 2.1, 3.4, { mini: 1, egg: 2, v: ['lampfish', 345], c: '#ffb04a', fly: .6 }), alphayeti: mob('Alpha Yeti', 57, 12, '', 2.1, 4.8, { mini: 1, egg: 3, v: ['yeti', 20], c: '#8fe8ff' }), coralking: mob('Old King Coral', 100, 13, '', 2.1, 4.6, { mini: 1, egg: 4, v: ['coralk', 330], c: '#ff7ad1' }),
});
Object.assign(OUTFITS, {
  oyukata: O('Lantern Yukata', 3, 26, 21, 0, 'Drum Imp', { b: 'kimono', c1: '#a8303e', c2: '#ffd07a', c3: '#3a1a2a', pat: 1, bk: 'ribbon' }, 'ชายผ้าติดไฟโคม แต่ไม่ร้อน'),
  oparka: O('Aurora Parka', 3, 48, 36, 0, 'Rusty Snowbot', { b: 'coat', c1: '#e8f6ff', c2: '#ff7ad8', c3: '#3a4f8a', cape: '#8fd8ff' }, 'ซับในเป็นแสงเหนือของจริง'),
  oabyss: O('Abyss Coral Plate', 5, 96, 86, 0, 'Coral Knight', { b: 'armor', c1: '#5a4aa8', c2: '#ff8aa8', c3: '#1f1a4a', cape: '#2f8aa8', bk: 'void' }, 'เกราะที่โตเองทุกปี ปีละหนึ่งนิ้ว'),
});
Object.assign(CAPES, {
  lampk: CP('Lantern Koi Cape', 3, 24, 9, 0, 'Lantern Koi', '#e0703a', '#ffe09a', 'royal', { gold: .06, spd: .03 }, 'หางปลาโบกเองเวลาวิ่ง'),
  frostk: CP('Yeti Fur Cape', 3, 52, 16, 0, 'Neon Yeti', '#dcecff', '#8fe8ff', 'leaf', { hp: .06, def: .03 }, 'อุ่นจนลืมว่าฝนตก'),
  abyssk: CP('Storm Tide Cape', 5, 94, 26, 0, 'Storm Jelly', '#4a2fa0', '#5ff2ff', 'stripe', { atk: .06, crit: .04 }, 'มีฟ้าผ่าเล็ก ๆ อยู่ในรอยพับ'),
});
Object.assign(CHARMS, {
  dangoc: CH('Lucky Dango', 3, 27, { heal: .1, hp: .05 }, 0, 'Angry Mochi', 'heart', 'กินไม่ได้ แต่ดูแล้วอิ่มใจ'),
  snowc: CH('Stopped Snow Globe', 3, 49, { cdr: .07, def: .04 }, 0, 'Courier Penguin', 'star', 'หิมะข้างในตกขึ้น'),
  finc: CH('Thunder Fin Pendant', 5, 97, { atk: .1, crit: .05 }, 0, 'Thunder Shark', 'bolt', 'ครีบยังกระตุกเป็นจังหวะฟ้าร้อง'),
});
NPCS.push(
  { id: 'lantern', n: 'ลุงโคม', role: 'คนจุดโคมคนสุดท้าย', x: -229.5, z: 411, look: LK('m', 'bun', '#e9e6f2', '#cf9468', '#d18a1e', { b: 'thai', c1: '#a8303e', c2: '#ffd07a', c3: '#4a1a2a' }, 'none', { wc: '#ffb04a' }) },
  { id: 'nival', n: 'นิวาล', role: 'ช่างซ่อมสวนสนุก', x: 10.5, z: 411, look: LK('f', 'twin', '#4a7bf0', '#ffe6d3', '#2f6fd6', { b: 'coat', c1: '#e8f6ff', c2: '#ff7ad8', c3: '#3a4f8a' }, 'phones', { wp: 'wrench', wc: '#8fe8ff' }) },
  { id: 'coraline', n: 'กัปตันคอรา', role: 'นักล่าพายุ', x: 250.5, z: 411, look: LK('f', 'wavy', '#ff6fae', '#a56b45', '#8a45d8', { b: 'armor', c1: '#4a3a8a', c2: '#5ff2ff', c3: '#1f1a4a', cape: '#7a3ad0' }, 'none', { wp: 'sword', wc: '#c88aff' }) });
SIDES.push(
  Qz('i1', 'โคมที่หนีเจ้าของ', 23, 'lantern', 'kill', 'lampfish', 12, 'ปราบ Lantern Koi บนเกาะโคมลอย', 'แสงกลับมาอยู่กับที่แล้ว คืนนี้คนจะหาทางกลับบ้านเจอ', { g: 4000, x: .8, core: 2 }), Qz('i2', 'หนังกลองผืนใหม่', 26, 'lantern', 'mat', 'drumon', 10, 'เก็บ Drum Skin จาก Drum Imp', 'ตึง! ฟังสิ เสียงเดิมเป๊ะ ลุงไม่ได้ยินมายี่สิบปี', { g: 5000, x: .8, hp: 10 }),
  Qz('i3', 'ขนมไหว้ที่โกรธ', 29, 'lantern', 'kill', 'mochi', 12, 'ปราบ Angry Mochi', 'เหนียวหนึบดี เอาไปวางหิ้งได้แล้ว ขอบใจนะหลาน', { g: 6200, x: .8, core: 3 }), Qz('i4', 'ราชาแห่งโคม', 32, 'lantern', 'kill', 'lampking', 1, 'ล้ม Lantern King ที่เดินอยู่บนเกาะโคมลอย', 'มันแค่อยากให้มีคนมองเห็น ลุงจะแขวนมันไว้ดวงบนสุด', { g: 12000, x: 1, core: 5 }),
  Qz('i5', 'หุ่นหิมะสนิมขึ้น', 47, 'nival', 'kill', 'snowbot', 12, 'ปราบ Rusty Snowbot บนเกาะหิมะนีออน', 'พวกมันแค่รอให้สวนเปิด เดี๋ยวฉันอัปเดตปฏิทินให้เอง', { g: 14000, x: .8, core: 4 }), Qz('i6', 'พัสดุที่ส่งไม่ถึง', 50, 'nival', 'mat', 'penguin', 12, 'เก็บ Lost Parcel จาก Courier Penguin', 'มีกล่องหนึ่งส่งถึงฉัน จากตัวฉันเองเมื่อสิบปีก่อน', { g: 16000, x: .8, mp: 12 }),
  Qz('i7', 'ขนแกะก็ไม่ใช่', 53, 'nival', 'mat', 'yeti', 12, 'เก็บ Neon Fur มาอุดรอยรั่วของชิงช้าสวรรค์', 'อุ่นแล้วก็เรืองแสงด้วย ประหยัดค่าไฟไปอีก', { g: 18000, x: .8, core: 5 }), Qz('i8', 'หมุนอีกครั้ง', 56, 'nival', 'kill', 'alphayeti', 1, 'ล้ม Alpha Yeti บนเกาะหิมะนีออน', 'ชิงช้าสวรรค์ขยับแล้ว! แค่นิดเดียว แต่มันขยับ!', { g: 34000, x: 1, core: 8 }),
  Qz('i9', 'ฝูงพายุ', 94, 'coraline', 'kill', 'jelly', 14, 'ปราบ Storm Jelly ในแนวปะการังพายุ', 'ท้องฟ้าโล่งขึ้นหนึ่งนิ้ว ฉันเอาหนึ่งนิ้วนั้นแหละ', { g: 60000, x: .8, core: 10 }), Qz('i10', 'เกราะที่ยังหายใจ', 96, 'coraline', 'mat', 'coralk', 14, 'เก็บ Living Coral จาก Coral Knight', 'เอาไปปลูกคืนนะ อีกร้อยปีคงเป็นอัศวินที่ดีกว่านี้', { g: 66000, x: .8, hp: 16 }),
  Qz('i11', 'ครีบสายฟ้า', 98, 'coraline', 'kill', 'shark', 16, 'ล่า Thunder Shark', 'เรือฉันจะแล่นเร็วเท่าฟ้าผ่า ขอบใจเพื่อนยาก', { g: 72000, x: .8, core: 12 }), Qz('i12', 'กษัตริย์ใต้ฟ้าร้อง', 100, 'coraline', 'kill', 'coralking', 1, 'ล้ม Old King Coral ในแนวปะการังพายุ', 'พันปีที่มันครองทะเล เธอใช้เวลาแค่บ่ายเดียว', { g: 140000, x: 1, core: 20 }));
const RCD = {
  out: { 11: 'lantern', 12: 'nival', 13: 'coraline' },
  lines: { lantern: 'โคมลอยขึ้นฟ้าได้ เพราะมันไม่เก็บความเสียใจไว้ข้างใน', nival: 'อย่าเลียราวเหล็กนะ ฉันพูดจากประสบการณ์', coraline: 'ถ้าได้ยินฟ้าร้องใต้เท้า แปลว่ามันเห็นเธอแล้ว วิ่ง' },
  lore: {
    11: ['ป้ายแขวนโคม: "ขอให้ฝนหยุดสักวันเถอะ แม่อยากตากผ้า"', 'ตั๋วเล่นเกมปาเป้า ใช้ไปแล้วเก้าใบ เหลือใบเดียวเขียนว่า "ไว้มากับพ่อ"', 'สมุดของลุงโคม: "คืนนี้จุด 412 ดวง มีเจ้าของมารับ 0 ดวง"', 'ไม้กลองหัก สลักว่า "ตีให้ดังพอ แล้วคนที่หลงทางจะได้ยิน"'],
    12: ['แผ่นพับสวนสนุก: "เปิดวันแรก! ฟรีไอศกรีมจนกว่าหิมะจะหยุดตก"', 'ถุงมือข้างเดียวแข็งติดราวชิงช้าสวรรค์ ที่นั่งหมายเลข 7', 'บันทึกช่าง: "เครื่องทำหิมะพังวันที่ 3 แต่ไม่มีใครบอกให้มันหยุด"', 'รูปถ่ายครอบครัวเพนกวินส่งของ ด้านหลังเขียนว่า "ส่งครบทุกชิ้น แล้วค่อยกลับ"'],
    13: ['เศษแผนที่เดินเรือ มีคนเขียนทับว่า "ตรงนี้เคยลึกสามพันเมตร"', 'ขวดปิดผนึก ข้างในมีเสียงฟ้าร้องหนึ่งครั้ง', 'สมุดกัปตันคอรา: "ไล่ตามพายุลูกเดิมมา 11 ปี วันนี้มันหันมามองฉัน"', 'กระดูกวาฬสลักชื่อเรือ 27 ลำ ลำสุดท้ายยังไม่มีวันที่'] },
  mood: ['#5a3340', '#2f4a86', '#3a2466'], hem: ['#ffe0b8', '#e0f0ff', '#dcc4ff'], song: ['carol', 'jingle', 'bumble'],
};
// ร้านแลกเหรียญบอสโลก
const WBSRC = 'ร้านแลกเหรียญบอสโลก';
Object.assign(OUTFITS, { wbcoat: O('Worldbreaker Regalia', 5, 40, 52, 0, WBSRC, { b: 'armor', c1: '#4a2f9a', c2: '#ffd23a', c3: '#2a1454', cape: '#b8304e', bk: 'halo' }, 'ตัดจากธงของทุกเมืองที่บอสโลกเคยเหยียบ') });
Object.assign(CAPES, { wbcape: CP('Moonthief Cape', 4, 30, 18, 0, WBSRC, '#2a2a5a', '#8fb8ff', 'royal', { atk: .04, spd: .04 }, 'ซับในเป็นพระจันทร์ที่ Kitsura ขโมยมา') });
Object.assign(CHARMS, { wbcharm: CH('Last Lamp of Lumen', 4, 30, { crit: .05, hp: .06 }, 0, WBSRC, 'star', 'ดวงเดียวที่ไม่ยอมบินตามเธอไป') });
Object.assign(WSKIN, { wbskin: { n: 'Rusted Colossus', price: 0, src: WBSRC, c: '#ffa53a', m: '#8a4a34', o: 'flame', d: 'ยังอุ่นจากเตาในอกของหุ่นยักษ์' } });
