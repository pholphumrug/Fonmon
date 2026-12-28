// ================= รอบ 20: จุติเลเวล 50 สกิลเพิ่มสายละ 2 ท่า (ต่อท้าย index เดิม ห้ามสลับ) =================
const RB = (() => {
  const q = (nm, k, o, d, snd) => ({ nm, k, d, mp: 18, cd: 9, p: 1, r: 3, ...o, snd });
  const L = {
    aegis: [[
      q('Moat of Light', 'field', { mp: 22, cd: 13, p: .95, r: 4.6, dur: 6, hot: .016 }, 'คูน้ำแสงล้อมปราสาท ศัตรูเจ็บ เราฟื้น HP ต่อเนื่อง', 'splash::.7 hum:.1:1.2:.6 chime:.3:1:.5'),
      q("King's Order", 'taunt', { mp: 16, cd: 11, p: 1.8, r: 7.5, def: .4, dur: 6, heal: .08 }, 'มงกุฎยักษ์ลอยเหนือหัว ศัตรูทุกตัวต้องหันมาหาเรา', 'gong::1.1:.6 plate:.1:1.2 choir:.15:.8:.5')], [
      q('Triple Charge', 'dash', { mp: 14, cd: 5, p: 3 }, 'หอกสามเล่มพุ่งนำหน้า เจาะทะลุทั้งแถว', 'swish::1.1 swish:.05:1.3 clang:.18:1.2 slam:.2:1.3:.6'),
      q('War Horn', 'buff', { mp: 20, cd: 20, p: 1.5, atk: .42, spd: .22, dur: 11 }, 'เป่าแตรศึกยักษ์ โจมตีและความเร็วเพิ่ม', 'roar::1.3:.7 power:.06:.8:.6 gong:.2:1.4:.4')]],
    magepunk: [[
      q('Turbo Dash', 'dash', { cd: 4.5, p: 2.9, mp: 14 }, 'ติดท่อไอเสียที่หลัง พุ่งจนพื้นไหม้เป็นทาง', 'steam::1.4:.7 whoosh:.05:1.7 cannon:.18:1.5:.6'),
      q('Piston Barrage', 'storm', { p: 1.15, n: 9, r: 4.6, cd: 10 }, 'ลูกสูบยักษ์เก้าต้นตอกพื้นรัวเป็นจังหวะเครื่องยนต์', 'servo::1 thud:.22:.9 thud:.36:1 thud:.5:1.1 steam:.6:.8:.7')], [
      q('Tesla Cage', 'cage', { p: 4.2, r: 3.8, stun: 1.2, cd: 10 }, 'เสาไฟฟ้าหกต้นขังศัตรู แล้วปล่อยกระแสเข้ากลาง', 'charge::1.2:.6 coil:.1:1.2 zap:.5:.8 zap:.62:1.1 slam:.72:1.2:.6'),
      q('Thunder Dragon', 'wave', { p: 3.7, r: 2.6, cd: 9 }, 'มังกรสายฟ้าเลื้อยไปตามพื้น กัดทุกตัวที่ขวาง', 'roar::1.5:.7 zap:.1:.8 zap:.24:1 quake:.3:1:.6')]],
    wizard: [[
      q('Prism Cannon', 'beam', { p: 4.7, r: 1.6, cd: 9, mp: 20 }, 'ลำแสงรวมสี่ธาตุ ไฟ น้ำแข็ง สายฟ้า ดิน', 'charge::1.7:.5 ray:.2:1.1 ice:.24:1.3:.5 fwoom:.3:1.4:.6'),
      q('Star Library', 'storm', { p: 1.15, n: 10, r: 5, cd: 10 }, 'ตำราเปิดกลางฟ้า ตัวหนังสือร่วงเป็นดาวตก', 'star::1.2:.6 star:.2:1.5:.6 chime:.1:.8:.5 boom:.5:1.4:.7')], [
      q('Void Twins', 'clones', { p: .82, n: 9, cd: 9, mp: 20 }, 'เงาว่างเปล่าเก้าร่างรุมฉีกเป้าหมาย', 'warp::1.2:.6 cut:.15:1.3 cut:.3:1.1 cut:.45:.8'),
      q('Zero Gravity', 'field', { p: 1.05, r: 4.8, dur: 5.5, slow: .5, cd: 12, mp: 22 }, 'พื้นที่ไร้แรงโน้มถ่วง ก้อนหินลอย ศัตรูเดินช้า', 'suck::.6:.8 sub:.1:.7:.8 warp:.3:.6:.6')]],
    witch: [[
      q('Broom Parade', 'wave', { p: 3.4, r: 2.6, cd: 9 }, 'ขบวนไม้กวาดวิ่งกวาดศัตรูเป็นแถว', 'swish::1 swish:.12:1.1 swish:.24:1.2 laugh:.1:1.5:.6'),
      q('Midnight Tea', 'heal', { p: .42, cd: 13, mp: 20 }, 'กาน้ำชาเที่ยงคืนรินให้หนึ่งถ้วย ฟื้น HP 42%', 'pour::1.1 bubble:.2:1.5:.5 meow:.4:1.3:.6 chime:.5:1.2:.5')], [
      q('Frog Rain', 'rain', { p: 1.4, n: 8, r: 5, dot: .3, cd: 10, mp: 20 }, 'กบพิษแปดตัวร่วงจากฟ้า แตะตรงไหนพิษตรงนั้น', 'goo::1.3 pop:.4:.8 goo:.55:1.1 pop:.7:1 goo:.85:.9'),
      q('Toxic Kiss', 'chain', { p: 2.1, n: 6, dot: .35, cd: 8 }, 'จูบพิษส่งต่อกันไปทีละตัว', 'hiss::1.2:.6 pop:.1:1.5 heart:.2:1.4:.6 hiss:.35:.9:.6')]],
    priest: [[
      q('Healing Rain', 'field', { p: .95, r: 5, dur: 7, hot: .022, cd: 13, mp: 22 }, 'ฝนสีทองตกในวงกว้าง ฟื้น HP ต่อเนื่อง', 'harp::.9 choir:.1:1.2:.5 splash:.2:1.6:.4 ting:.5:1.4:.5'),
      q('Wall of Dawn', 'wave', { p: 3.3, r: 2.6, cd: 9 }, 'กำแพงแสงอรุณผุดขึ้นไล่ไปข้างหน้า', 'choir::1.4:.6 whoosh:.05:1.2 ting:.2:1:.5 ting:.35:1.3:.5')], [
      q('Dark Confession', 'cage', { p: 4.2, r: 3.6, stun: 1, cd: 10 }, 'ตู้สารภาพบาปปิดตาย เสียงกระซิบระเบิดออก', 'creak::.7 wail:.2:1:.6 bell:.5:.6:.6 slam:.72:.9:.7'),
      q('Raven Choir', 'bolt', { p: .88, n: 9, cd: 8, leech: .03 }, 'อีกาเงาเก้าตัวบินจิก ดูด HP กลับมา', 'bats::1.1 wail:.05:1.5:.4 bats:.25:1.4 organ:.1:1.3:.4')]],
    technomancer: [[
      q('Drill Convoy', 'wave', { p: 3.5, r: 2.6, cd: 9 }, 'ขบวนสว่านเจาะพื้นผุดขึ้นมาเป็นแถว', 'saw::.8 quake:.1:1.1:.6 anvil:.2:1.3:.5 saw:.35:1.1'),
      q('Assembly Arms', 'orbit', { p: 1.1, r: 3.4, n: 4, dur: 8, cd: 13, mp: 20 }, 'แขนกลสี่ข้างหมุนรอบตัว เชื่อมทุกอย่างที่เข้าใกล้', 'servo::1 servo:.2:1.2 zap:.3:1.3:.6 anvil:.45:1.2:.6')], [
      q('Disco Laser', 'nova', { p: 3.3, r: 5.4, cd: 10 }, 'ลูกบอลดิสโก้ยิงเลเซอร์รอบทิศ', 'laser::1.2 laser:.06:1.5:.7 laser:.12:1.8:.7 synth:.1:1.2:.5'),
      q('Photon Swarm', 'bolt', { p: .8, n: 10, cd: 8 }, 'โฟตอนสิบเม็ดเลี้ยวตามเป้าเอง', 'beep::1.8:.5 laser:.1:2:.5 laser:.2:2.1:.5 laser:.3:2.2:.5 laser:.4:2:.5')]],
    runeblade: [[
      q('Rune Aegis', 'buff', { p: 1.5, def: .42, atk: .22, dur: 10, cd: 19 }, 'รูนหกดวงโคจรคุ้มกัน พร้อมเพิ่มพลังโจมตี', 'chime::1.1 plate:.1:1.3:.6 hum:.15:1.5:.6 ting:.4:1:.6'),
      q('Holy Crescent', 'wave', { p: 3.4, r: 2.8, cd: 8, heal: .06 }, 'คลื่นดาบเสี้ยวจันทร์สีทอง ฟันไปฟื้นไป', 'swish::.8 whoosh:.05:1.3 choir:.1:1.6:.4 ting:.25:1.3:.5')], [
      q('Moonstep', 'dash', { p: 3.1, cd: 4.5, mp: 14 }, 'หายตัวในแสงจันทร์แดง โผล่หลังศัตรูพร้อมรอยฟัน', 'warp::1.6:.5 swish:.05:1.8 cut:.18:1.2 cut:.26:1.5:.7'),
      q('Blood Moon Waltz', 'orbit', { p: 1.1, r: 3.6, n: 6, dur: 7, cd: 13, mp: 20 }, 'ใบมีดจันทร์เสี้ยวหกเล่มเต้นรำรอบตัว', 'swish::1.2 swish:.14:1.4 harp:.05:.6:.5 cut:.4:1.4:.7')]],
    necro: [[
      q('Bone Prison', 'cage', { p: 4.4, r: 3.8, stun: 1.2, cd: 10 }, 'ซี่โครงยักษ์ผุดจากพื้นงับปิดทั้งวง', 'bone::.7 creak:.15:.7 bone:.4:.9 slam:.72:1:.8'),
      q('Ghost Train', 'wave', { p: 3.8, r: 2.6, cd: 9 }, 'รถไฟวิญญาณเที่ยวสุดท้ายวิ่งทับทั้งแถว', 'steam::.7 wail:.05:.8:.6 quake:.15:1.2:.7 whistle:.1:1:.5')], [
      q('Soul Stride', 'dash', { p: 3, cd: 5, mp: 14, leech: .04 }, 'กลายเป็นวิญญาณทะลุร่างศัตรู ดูด HP ติดมือ', 'wail::1.6:.5 whoosh:.05:.9 suck:.18:1.4:.6'),
      q('Grim Lanterns', 'orbit', { p: 1.1, r: 3.4, n: 5, dur: 8, cd: 13, mp: 20, leech: .008 }, 'โคมวิญญาณห้าดวงเผาทุกตัวที่เข้าใกล้', 'fwoom::.8 bell:.1:1.2:.5 wail:.3:1.1:.4 crackle:.2:.8:.6')]],
    hexslinger: [[
      q('Trick Shot', 'chain', { p: 2.3, n: 7, cd: 7 }, 'กระสุนนัดเดียวสะท้อนเหรียญเจ็ดเหรียญ', 'gun::1.3 ricochet:.08:1.2 coin:.1:1.4 ricochet:.24:1.5 ricochet:.4:1.8:.7'),
      q('Smoke Exit', 'dash', { p: 2.8, cd: 5, mp: 14 }, 'ทิ้งระเบิดควันแล้วโผล่อีกฝั่งพร้อมยิงสวน', 'pop::.8 whoosh:.05:1.4 gun:.18:1.2 gun:.26:1.3')], [
      q('Rocket Rodeo', 'storm', { p: 1.2, n: 9, r: 5, cd: 9 }, 'จรวดคาวบอยเก้าลูกบินวนแล้วดิ่งลง', 'missile::1 missile:.12:1.2:.7 boom:.4:1.2 boom:.55:1.4 boom:.7:1.1'),
      q('Pistol Carousel', 'orbit', { p: 1.05, r: 3.8, n: 6, dur: 7, cd: 13, mp: 20 }, 'ปืนหกกระบอกหมุนรอบตัว ยิงไม่หยุด', 'reload::1.2 gun:.2:1.8:.5 gun:.3:1.9:.5 gun:.4:1.8:.5 gun:.5:1.9:.5')]],
    chrono: [[
      q('Second Wind', 'heal', { p: .45, cd: 13, mp: 20 }, 'หมุนเข็มกลับไปตอนยังไม่เจ็บ ฟื้น HP 45%', 'rewind::1.2:.7 tick:.1:1.3 tick:.2:1.4 bloom:.35:1.3:.6'),
      q('Pendulum', 'slash', { p: 4.6, n: 4, cd: 8 }, 'ลูกตุ้มนาฬิกายักษ์แกว่งผ่านสี่รอบ', 'tock::.6 whoosh:.05:.7 tock:.2:.6 whoosh:.24:.8 gong:.4:1.4:.5')], [
      q('Glitch Rift', 'tornado', { p: 1.08, r: 3.2, dur: 5, cd: 12, mp: 20 }, 'รอยแยกเวลากระตุกไปมา ดูดศัตรูเข้าไป', 'glitch::.8 warp:.1:.9 glitch:.3:1.3 sub:.2:1:.5'),
      q('Bullet from Tomorrow', 'beam', { p: 5, r: 1.2, cd: 9, mp: 20 }, 'กระสุนที่จะยิงพรุ่งนี้ โดนตั้งแต่วันนี้', 'rewind::1.8:.5 cannon:.2:1.3:.7 ray:.22:1.6:.6 tick:.4:2:.5')]],
    alchemist: [[
      q('Golden Touch', 'cage', { p: 4, r: 3.8, stun: 1.4, cd: 10 }, 'แตะพื้นครั้งเดียว ทุกอย่างกลายเป็นทองแล้วแตก', 'coins::.7 anvil:.2:1.5:.6 chime:.3:.8:.6 glass:.72:.8:.8'),
      q('Homunculus', 'summon', { mp: 24, cd: 20, p: .85, who: 'bitslime', n: 3, dur: 22 }, 'มนุษย์จิ๋วในขวดสามตัวแตกออกมาช่วยสู้', 'glass::1.3:.7 goo:.1:1.2 pop:.3:1.3 pop:.42:1.5')], [
      q('Sticky Bomb', 'cage', { p: 4.4, r: 3.8, cd: 9 }, 'ระเบิดเหนียวหกลูกแปะรอบวง นับถอยหลังแล้วตูม', 'goo::1.4 tick:.2:1.6 tick:.4:1.7 tick:.58:1.8 boom:.72:1.1 boom:.8:1.4:.7'),
      q('Rocket Flask', 'dash', { p: 3.1, cd: 5, mp: 14 }, 'ขี่ขวดน้ำยาเขย่าแรงดัน พุ่งชนไปเลย', 'cork::.9 steam:.03:1.5 splash:.18:1.1 boom:.2:1.3:.6')]],
    synthbard: [[
      q('Grand Piano Drop', 'storm', { p: 1.25, n: 8, r: 4.8, cd: 10 }, 'แกรนด์เปียโนแปดหลังร่วงลงตามจังหวะ', 'piano::.7 slam:.3:1.4:.6 piano:.42:.8 slam:.56:1.3:.6 piano:.7:.9'),
      q('Lullaby', 'field', { p: .95, r: 5, dur: 7, hot: .02, slow: .4, cd: 13, mp: 22 }, 'เพลงกล่อมใต้แสงจันทร์ ศัตรูช้าลง เราฟื้น HP', 'box::.8 harp:.2:1.1:.6 box:.4:1:.7')], [
      q('Guitar Smash', 'slash', { p: 4.8, n: 3, cd: 8 }, 'ฟาดกีตาร์สามที ที่สุดท้ายพังไปเลย', 'power::1 crash:.12:1.3 power:.2:.8 slam:.28:1.1 feedback:.3:1.2:.5'),
      q('Stage Dive', 'nova', { p: 3.4, r: 5.2, cd: 10 }, 'กระโดดใส่คนดู คลื่นเสียงแตกรอบทิศ', 'roar::1.2:.5 sub:.05:1.1 kick:.08 crash:.1:.9')]],
    druid: [[
      q('Butterfly Swarm', 'bolt', { p: .85, n: 10, cd: 8 }, 'ผีเสื้อเรืองแสงสิบตัวบินไปหาเป้า', 'bird::1.3:.6 leaf:.05:1.6:.6 harp:.1:1.5:.5 bloom:.3:1.6:.5'),
      q('Moon Dew', 'heal', { p: .44, cd: 13, mp: 20 }, 'น้ำค้างแสงจันทร์หยดจากดอกบัว ฟื้น HP 44%', 'splash::1.8:.5 bloom:.1:1.1 harp:.2:.8:.6')], [
      q('Bear Slam', 'nova', { p: 3.4, r: 5, stun: 1, cd: 10 }, 'วิญญาณหมีลุกขึ้นยืนแล้วทุบพื้น', 'roar::.8 slam:.12:.9 quake:.15:.9:.8'),
      q('Hawk Strike', 'rain', { p: 1.5, n: 8, r: 5, cd: 10, mp: 20 }, 'ฝูงเหยี่ยวเหล็กแปดตัวดิ่งลงมาพร้อมกัน', 'bird::.7 swish:.3:1.4 bird:.4:.8:.7 swish:.5:1.5 thud:.6:1.3')]]
  };
  for (const k in L) L[k].forEach((a, i) => a.forEach((s, j) => { s.vid = 13 + i * 2 + j; CLASSES[k].br[i].s.push(s); }));
  return { L };
})();

// ================= ชุด หมวก อาวุธประจำสายจุติ (ได้ตอนจุติ) =================
// w = [ชื่ออาวุธ, สี, สีรอง, เนื้อ, ลวดลาย, ขั้นทรง v หรือ null, ทรงพิเศษ f หรือ null, ของประดับ dc]
const RBS = {
  aegis: [
    { o: 'Citadel Bulwark Plate', od: 'เกราะที่มีหอคอยบนบ่า ยามเฝ้าประตูอยู่ข้างในจริง ๆ', h: 'Battlement Helm', hd: 'ธงบนยอดปลิวเองแม้ไม่มีลม', out: { b: 'citadel', c1: '#e8ecff', c2: '#ffc94a', c3: '#4a5fa8', cape: '#2f5fd8', bk: 'castle' }, hk: 'rb_citadel', w: ['Bastion Gate', '#ffd75a', '#fff6d0', '#4a6ad8', 'sun', 6, null, 'star'], tr: ['#ffd75a', '#8ab8ff', 'star'], fx: 'shield' },
    { o: 'Vanguard War Plate', od: 'รอยบุบทุกรอยอยู่ด้านหน้า ไม่มีด้านหลังเลย', h: 'Winged Vanguard Helm', hd: 'พู่ไฟลุกสูงขึ้นตามจำนวนศัตรู', out: { b: 'vanguard', c1: '#c8323c', c2: '#ffd75a', c3: '#3a1a2a', cape: '#ff7a3a', bk: 'banners' }, hk: 'rb_vanguard', w: ['Lance of First Charge', '#ff5a3a', '#ffe08a', '#8a1f2a', 'flame', 7, 0, 'flame'], tr: ['#ff6a3a', '#ffd75a', 'ember'], fx: 'bolt' }],
  magepunk: [
    { o: 'Overclock Exosuit', od: 'พัดลมระบายความร้อนดังกว่าเสียงหัวใจ', h: 'Twin Antenna Rig', hd: 'รับสัญญาณได้ทุกช่อง รวมถึงช่องที่ไม่มีจริง', out: { b: 'exo', c1: '#ff4fa0', c2: '#5ff2ff', c3: '#2f2456', bk: 'exhaust' }, hk: 'rb_over', w: ['Redline Fists', '#ff4fa0', '#5ff2ff', '#3a2f5a', 'cog', 6, 0, 'star'], tr: ['#ff4fa0', '#5ff2ff', 'spark'], fx: 'gear' },
    { o: 'Stormfront Coat', od: 'ชายโค้ตคือสายฟ้าที่ยังไม่ทันลงพื้น', h: 'Thunderhead Crown', hd: 'ใส่แล้วผมตั้งทุกเส้น', out: { b: 'stormco', c1: '#2f5ac0', c2: '#ffe95a', c3: '#141f3f', cape: '#3f7fff', bk: 'voltw' }, hk: 'rb_storm', w: ['Eye of the Storm', '#ffe95a', '#8ae8ff', '#24407a', 'flame', 7, 1, 'star'], tr: ['#ffe95a', '#8ae8ff', 'spark'], fx: 'bolt' }],
  wizard: [
    { o: 'Four Elements Vestment', od: 'สี่แถบสี่ธาตุ ซักรวมกันไม่ได้เด็ดขาด', h: 'Grand Archmage Hat', hd: 'ดาวบนหมวกขึ้นและตกตรงเวลาทุกคืน', out: { b: 'archrobe', c1: '#f4f0ff', c2: '#f0b429', c3: '#3f5fd8', cape: '#5a7aff', bk: 'four' }, hk: 'rb_arch', w: ['Axis of Four', '#ffe08a', '#ffffff', '#3f5fd8', 'star', 6, null, 'star'], tr: ['#ffe08a', '#8ab8ff', 'star'], fx: 'star' },
    { o: 'Event Horizon Robe', od: 'กระเป๋าลึกมาก ใส่อะไรลงไปไม่เคยได้คืน', h: 'Hollow Hood', hd: 'มองเข้าไปแล้วมีบางอย่างมองกลับ', out: { b: 'voidrobe', c1: '#1f1538', c2: '#b06aff', c3: '#120a24', cape: '#3a1a6a', bk: 'hole' }, hk: 'rb_void', w: ['Singularity Orb', '#b06aff', '#ff8af0', '#1a1230', 'eye', 7, 0, 'star'], tr: ['#b06aff', '#ff8af0', 'star'], fx: 'circle' }],
  witch: [
    { o: 'Coven Queen Gown', od: 'ปักลายแมวสามตัว บางคืนมีสี่', h: 'Crescent Queen Hat', hd: 'มงกุฎสวมทับหมวก เพราะเลือกไม่ได้', out: { b: 'coven', c1: '#7a2fb8', c2: '#ffd75a', c3: '#2a1048', cape: '#4a1a78', bk: 'catmoon' }, hk: 'rb_coven', w: ['Royal Nightbroom', '#ffd75a', '#c98aff', '#4a1a78', 'eye', 6, null, 'star'], tr: ['#c98aff', '#ffd75a', 'star'], fx: 'cat' },
    { o: 'Plague Garden Coat', od: 'เห็ดที่หลังปลูกเอง รดน้ำทุกเช้า', h: 'Beaked Plague Hat', hd: 'ในจะงอยมีดอกไม้หอมกับความลับหนึ่งข้อ', out: { b: 'plague', c1: '#3a5a30', c2: '#b8ff4a', c3: '#1a2a18', cape: '#4a6a1f', bk: 'shroomb' }, hk: 'rb_plague', w: ['Pandemic Cauldron', '#b8ff4a', '#c04aff', '#22301c', 'drop', 7, 0, 'flame'], tr: ['#b8ff4a', '#c04aff', 'ember'], fx: 'leaf' }],
  priest: [
    { o: 'Cathedral Vestment', od: 'ชายกระจกสีส่องพื้นเป็นรุ้งเวลาเดิน', h: 'Radiant Mitre', hd: 'สูงพอให้คำอธิษฐานไม่ต้องไต่ไกล', out: { b: 'vestment', c1: '#ffffff', c2: '#f0b429', c3: '#8ab8ff', cape: '#ffe9a8', bk: 'stained' }, hk: 'rb_mitre', w: ['Bell of First Light', '#ffe08a', '#ffffff', '#f0b429', 'sun', 6, 1, 'star'], tr: ['#fff4c0', '#ffd75a', 'star'], fx: 'cross' },
    { o: 'Midnight Mass Habit', od: 'ขนกาทุกเส้นคือคำสารภาพหนึ่งเรื่อง', h: 'Veil of Thorns', hd: 'หนามชี้ออก ความผิดชี้เข้า', out: { b: 'nightnun', c1: '#2a1d44', c2: '#c04aff', c3: '#150d26', cape: '#4a1a6a', bk: 'ravenw' }, hk: 'rb_veil', w: ['Book of Reversed Psalms', '#c04aff', '#ff7ae0', '#241a3a', 'page', 7, 0, 'star'], tr: ['#8a3ad8', '#ff7ae0', 'petal'], fx: 'cross' }],
  technomancer: [
    { o: 'Master Builder Rig', od: 'พิมพ์เขียวที่เอวคือแบบบ้านในฝัน', h: 'Gear Halo Helmet', hd: 'หมุนเร็วขึ้นเมื่อคิดออก', out: { b: 'architect', c1: '#e8f4f0', c2: '#39e6c8', c3: '#2f4a5a', bk: 'armsb' }, hk: 'rb_arc', w: ['Foreman Drone', '#39e6c8', '#ffb23c', '#e8f4f0', 'cog', 6, 0, 'star'], tr: ['#39e6c8', '#ffb23c', 'spark'], fx: 'gear' },
    { o: 'Prism Lab Coat', od: 'แสงผ่านโค้ตนี้แล้วแตกเป็นเจ็ดสี', h: 'Spectrum Visor', hd: 'มองเห็นสีที่ยังไม่มีชื่อเรียก', out: { b: 'prismco', c1: '#f4f6ff', c2: '#ff4f6a', c3: '#2a2f4a', cape: '#ff8a9a', bk: 'prisms' }, hk: 'rb_laser', w: ['White Dwarf Cannon', '#ff4f6a', '#5ff2ff', '#f4f6ff', 'gem', 6, 1, 'star'], tr: ['#ff4f6a', '#5ff2ff', 'spark'], fx: 'star' }],
  runeblade: [
    { o: 'Oathkeeper Plate', od: 'รูนบนผ้าสว่างขึ้นทุกครั้งที่รักษาคำพูด', h: 'Winged Oath Helm', hd: 'ปีกห้าคู่ แต่บินไม่ได้ ถามแล้ว', out: { b: 'paladin', c1: '#f4f0ff', c2: '#f0b429', c3: '#4a5fa8', cape: '#ffffff', bk: 'runeci' }, hk: 'rb_wing', w: ['Heavensworn', '#8af0ff', '#ffffff', '#f0b429', 'sun', 6, 1, 'star'], tr: ['#8af0ff', '#ffe08a', 'star'], fx: 'sword' },
    { o: 'Bloodmoon Shinobi', od: 'ผ้าพันคอมาถึงก่อนเจ้าของเสมอ', h: 'Red Oni Half Mask', hd: 'อีกครึ่งหนึ่งอยู่กับคนที่แพ้', out: { b: 'phantom', c1: '#23233a', c2: '#ff3a5a', c3: '#0f0f1c', bk: 'redmoon' }, hk: 'rb_oni', w: ['Twin Silent Moons', '#ff3a5a', '#ffb0c0', '#1f1f33', 'shard', 7, 0, 'petal'], tr: ['#ff3a5a', '#5a1a2f', 'petal'], fx: 'fox' }],
  necro: [
    { o: 'Undying Regalia', od: 'ซี่โครงข้างนอกไม่ใช่ของเรา', h: 'Crown of Ghostfire', hd: 'เป่าดับได้ แต่มันจะโกรธ', out: { b: 'lich', c1: '#1f4a44', c2: '#66ffb0', c3: '#0c1a1c', cape: '#2f6a5a', bk: 'bonew' }, hk: 'rb_lich', w: ['Skull of the First King', '#66ffb0', '#eafff2', '#efe8d0', 'eye', 6, 1, 'flame'], tr: ['#66ffb0', '#d8fff0', 'ember'], fx: 'skull' },
    { o: 'Last Harvest Shroud', od: 'โซ่เส้นนี้เคยล่ามกาลเวลา', h: 'Skullface Hood', hd: 'กะโหลกบนหมวกกะพริบตาได้', out: { b: 'reaper', c1: '#1c1a2c', c2: '#8a6bff', c3: '#0c0a16', cape: '#2a1f5a', bk: 'scyths' }, hk: 'rb_reap', w: ['Final Harvest', '#8a6bff', '#d8ccff', '#14141f', 'shard', 7, null, 'star'], tr: ['#8a6bff', '#d8ccff', 'petal'], fx: 'skull' }],
  hexslinger: [
    { o: 'High Noon Duster', od: 'กระสุนสิบสองนัด ใช้จริงนัดเดียว', h: 'Marshal of Nowhere Hat', hd: 'แว่นเล็งเห็นไกลถึงเมื่อวาน', out: { b: 'duster', c1: '#5a3024', c2: '#ff5a3c', c3: '#2a1812', cape: '#7a2a1a', bk: 'scope' }, hk: 'rb_dead', w: ['Seventh Bullet', '#ff5a3c', '#ffcf5a', '#3a2018', 'sun', 6, 0, 'star'], tr: ['#ff8a4a', '#ffcf5a', 'ember'], fx: 'target' },
    { o: 'Arcade Gunner Jacket', od: 'หยอดเหรียญที่ไหล่ขวาเพื่อเล่นต่อ', h: 'Reticle Headset', hd: 'เล็งอัตโนมัติให้ทุกอย่าง แม้แต่ของกิน', out: { b: 'spellj', c1: '#f4f0ff', c2: '#ff7ab8', c3: '#2f3a6a', bk: 'gunfan' }, hk: 'rb_spell', w: ['Player One & Two', '#ff7ab8', '#5ff2ff', '#f4f0ff', 'cog', 6, 1, 'star'], tr: ['#ff7ab8', '#5ff2ff', 'spark'], fx: 'target' }],
  chrono: [
    { o: 'Robe of Every Hour', od: 'นาฬิกาที่ชายผ้าเดินตรงกว่าหอเมือง', h: 'Grand Dial Hat', hd: 'สูงเท่ากับเวลาที่เหลืออยู่', out: { b: 'sage', c1: '#3a4fa8', c2: '#ffe08a', c3: '#f0ecff', bk: 'clockb' }, hk: 'rb_sage', w: ['Hourglass of Mercy', '#ffe08a', '#8ae8ff', '#2a3a7a', 'cog', 6, 0, 'star'], tr: ['#ffe08a', '#8ab8ff', 'star'], fx: 'clock' },
    { o: 'Split Timeline Coat', od: 'ซ้ายคือเมื่อวาน ขวายังโหลดไม่เสร็จ', h: 'Desync Crown', hd: 'สองซีกมาจากคนละอนาคต', out: { b: 'paradox', c1: '#1f1f36', c2: '#ff7ab8', c3: '#5ff2ff', bk: 'shatter' }, hk: 'rb_para', w: ['Loop Without End', '#ff7ab8', '#5ff2ff', '#1a1a2e', 'shard', 7, 1, 'star'], tr: ['#ff7ab8', '#5ff2ff', 'spark'], fx: 'clock' }],
  alchemist: [
    { o: "Philosopher's Robe", od: 'ปักวงแปรธาตุด้วยด้ายทองแท้ที่ทำเอง', h: 'Golden Laurel & Stone', hd: 'หินแดงตรงกลางคือสิ่งที่ทุกคนตามหา', out: { b: 'philos', c1: '#fbf3df', c2: '#f0b429', c3: '#8a4a9a', cape: '#ffd0ec', bk: 'sunci' }, hk: 'rb_philo', w: ['Magnum Opus Still', '#ffd75a', '#ff7ad1', '#f8f0dc', 'sun', 6, 1, 'star'], tr: ['#ffd75a', '#ff7ad1', 'star'], fx: 'flask' },
    { o: 'Demolition Overalls', od: 'ป้าย "ห้ามใกล้ไฟ" ไหม้ไปแล้ว', h: 'Lit Fuse Helmet', hd: 'ไม่ต้องห่วง สายชนวนยาวพอ น่าจะนะ', out: { b: 'bomber', c1: '#ff8a3c', c2: '#ffd23a', c3: '#4a4a60', bk: 'rockets' }, hk: 'rb_bomb', w: ['Oops', '#ff8a3c', '#a6ff5e', '#2a2a3a', 'flame', 7, 0, 'flame'], tr: ['#ff8a3c', '#a6ff5e', 'ember'], fx: 'flask' }],
  synthbard: [
    { o: 'Grand Conductor Tails', od: 'ชายเสื้อเล่นเพลงได้ถ้าสะบัดถูกจังหวะ', h: 'Opening Night Hat', hd: 'โน้ตบนหมวกเปลี่ยนตามเพลงที่คิดในใจ', out: { b: 'maestro', c1: '#f8f4ff', c2: '#f0b429', c3: '#9a3a98', bk: 'pianow' }, hk: 'rb_maes', w: ['Aurora Stradivarius', '#ff5ce0', '#ffe08a', '#c8702a', 'star', 6, 1, 'star'], tr: ['#ff8aea', '#ffe08a', 'star'], fx: 'note' },
    { o: 'Feedback Leathers', od: 'หมุดทุกตัวคือลำโพงจิ๋ว', h: 'Spiked Noise Mohawk', hd: 'เตือนเพื่อนบ้านล่วงหน้าทุกครั้ง', out: { b: 'noise', c1: '#23232e', c2: '#ff3a5a', c3: '#3a0f1f', bk: 'speakb' }, hk: 'rb_noise', w: ['Riot Six-String', '#ff3a5a', '#5cf0ff', '#1a1a22', 'flame', 7, null, 'flame'], tr: ['#ff3a5a', '#5cf0ff', 'spark'], fx: 'note' }],
  druid: [
    { o: 'Eternal Spring Dress', od: 'ผลิใหม่ทุกเช้า กลีบเก่าเอาไปชงชา', h: 'Blossoming Bough Crown', hd: 'มีนกมาขอเช่าอยู่สองครั้งแล้ว', out: { b: 'petalg', c1: '#f4ffe8', c2: '#ffb0dc', c3: '#5fae6a', cape: '#b8f0a8', bk: 'bigbloom' }, hk: 'rb_tree', w: ['Bow of Four Seasons', '#ffb0dc', '#b8ff9a', '#8a6a3a', 'petal', 6, 0, 'petal'], tr: ['#ffb0dc', '#b8ff9a', 'petal'], fx: 'leaf' },
    { o: 'Great Bear Pelt', od: 'หมีให้มาเอง ใส่ไปงานเลี้ยงรุ่นของหมีได้', h: 'Elder Bear Hood', hd: 'บางทีมันหาวแทนเรา', out: { b: 'shaman', c1: '#6a4a30', c2: '#ffae4a', c3: '#3a281c', cape: '#8a5a30', bk: 'bearsp' }, hk: 'rb_bear', w: ['Claws of the First Pack', '#ffae4a', '#ff6a3a', '#5a3a24', 'bloom', 7, 1, 'flame'], tr: ['#ffae4a', '#ff6a3a', 'ember'], fx: 'leaf' }]
};
const RBW = WT.length; // ลำดับอาวุธจุติ (หน้าตาเปลี่ยนตามสายที่จุติอยู่)
WT.push({ lv: BRLV, atk: 126, r: 5, price: 0, src: 'จุติเลเวล ' + BRLV, m: { atk: .04 }, rb: 1, look: { v: 7, c: '#ffd75a', m: '#4a3a7a', o: 'sun' } });
const SETT = '<br>ใส่ครบชุด หมวก และอาวุธจุติสายเดียวกัน โจมตีและ HP +5%';
for (const c in RBS) RBS[c].forEach((s, i) => {
  const id = `rb_${c}${i}`, nm = CLASSES[c].br[i].n; s.id = id;
  OUTFITS[id] = { ...O(s.o, 5, BRLV, 41, 0, `จุติเป็น ${nm}`, s.out, s.od + SETT), tr: s.tr, rb: 1 }; HATS[id] = { ...HT(s.h, 5, BRLV, 22, 0, `จุติเป็น ${nm}`, s.hk, s.hd + SETT), rb: 1 };
  const [n, co, c2, m, o, v, f, dc] = s.w; Object.defineProperty(WSKIN, id, { value: { n, c: co, c2, m, o, v: v ?? 6, f, dc, price: 0, src: 'จุติ', rb: 1 }, enumerable: false });
  if (!CLASSES[c].w[RBW]) CLASSES[c].w[RBW] = n;
});
