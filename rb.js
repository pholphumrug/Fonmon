// ================= รอบ 20: จุติเลเวล 50 สกิลเพิ่มสายละ 2 ท่า (ต่อท้าย index เดิม ห้ามสลับ) =================
const RB = (() => {
  const q = (nm, k, o, d, snd) => ({ nm, k, d, mp: 18, cd: 9, p: 1, r: 3, ...o, snd });
  const L = {
    ninja: [[
      q('Fang Dance', 'slash', { p: 4.8, n: 4, cd: 8 }, 'เขี้ยวมังกรแดงสี่คม ฟันสลับซ้ายขวาไม่มีจังหวะหยุด', 'cut::1.3 swish:.1:1.4 cut:.12:1.5 cut:.24:1.3 slam:.36:1.5:.6'),
      q('Death Mark', 'pillar', { p: 5.2, r: 3, cd: 10 }, 'ประทับตรามรณะไว้บนหัว แล้วตรานั้นก็ทวงหนี้', 'chime::.6:.6 whoosh:.3:.8 boom:.55:1 cut:.6:1.6')], [
      q('Paper Bomb Rain', 'storm', { p: 1.2, n: 9, r: 4.8, cd: 10 }, 'ยันต์ระเบิดเก้าใบปลิวลงมาพร้อมกัน', 'leaf::1.5 fuse:.1:1.4 boom:.35:1.4:.7 boom:.55:1.5:.7 boom:.75:1.3:.8'),
      q('Dragon Shadow Tide', 'wave', { p: 3.4, r: 2.6, cd: 9 }, 'เงามังกรดำพุ่งออกจากใต้เท้า กลืนทุกอย่างในแนว', 'roar::.7:.7 sub:.05:.9 whoosh:.1:.7 boom:.3:1.1:.6')]],
    dread: [[
      q('Blood Moat', 'field', { p: .9, r: 4.8, dur: 7, hot: .018, slow: .3, cd: 13, mp: 22 }, 'คูเลือดรอบตัว ศัตรูช้าลง เรายืนแล้วฟื้น HP', 'splash::.6 bubble:.2:.6 sub:.3:.8:.6'),
      q('Iron Sentence', 'cage', { p: 4.2, r: 4, stun: 1.2, cd: 10 }, 'กรงเหล็กหนามปิดล้อม แล้วหุบเข้าหากัน', 'chain::.6 clang:.15:.7 clang:.4:.6 slam:.8:.7')], [
      q('Void Cleaver', 'wave', { p: 3.8, r: 2.6, cd: 8 }, 'คมดาบแห่งห้วงมืดพุ่งไถลไปกับพื้น', 'whoosh::.6 cut:.1:.7 warp:.15:.6:.7 boom:.35:.9:.7'),
      q('Ruin Cyclone', 'tornado', { p: 1, r: 3, dur: 5, cd: 11, mp: 22 }, 'หมุนดาบจนเกิดพายุ พายุนั้นไม่ยอมหยุดตามเรา', 'wind::.7 swish:.1:.6 swish:.4:.6 roar:.3:.7:.5')]],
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
      q('Trick Shot', 'chain', { p: 2.3, n: 7, cd: 7 }, 'กระสุนนัดเดียวสะท้อนเหรียญเจ็ดเหรียญ', 'gun::1.2 coin:.14:1.2:.7 ricochet:.3:1:.7 coin:.75:1.5:.5'),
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
      q('Homunculus', 'summon', { mp: 24, cd: 20, p: .85, who: 'bitslime', n: 3, dur: 22 }, 'มนุษย์จิ๋วในขวดสามตัวแตกออกมาช่วยสู้', 'glass::1.2:.6 bubble:.2:1:.9 bubble:.65:1.3:.7')], [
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

/*V51<*/// ================= VER 51: จุติแต่ละสายได้สกิลใหม่ 5 ท่า + อัลติใหม่ 1 ท่า (ต่อท้าย index เดิม ห้ามสลับ) =================
(() => {
  const B = {
    leap: { p: 3.5, r: 3.6, cd: 8, mp: 18 }, boomer: { p: 1.9, n: 1, r: 1.7, cd: 8, mp: 18 }, spinray: { p: 1.25, n: 2, r: 6.2, dur: 2.4, cd: 11, mp: 20 }, meteor: { p: 4.6, r: 4.3, cd: 11, mp: 22 },
    mines: { p: 1.15, n: 6, r: 3.6, cd: 10, mp: 20 }, rings: { p: 1.05, n: 4, r: 6.4, cd: 10, mp: 20 }, fan: { p: 3.4, n: 3, r: 2.1, cd: 9, mp: 18 }, march: { p: 3.5, n: 5, r: 1.9, cd: 10, mp: 20 }, mind: { p: 5, r: 2.4, cd: 5, mp: 14 }, grasp: { p: 3.5, r: 3.8, cd: 9, mp: 18 }, grand: { p: 6.5, n: 10, r: 6.5, cd: 26, mp: 36, u: 1 }
  }, q = (nm, k, d, snd, o) => ({ nm, k, d, p: 1, r: 3, cd: 10, mp: 20, ...B[k], ...o, snd });
  const L = {
    ninja: [[
      q('Dragon Descent', 'leap', 'ขึ้นไปบนหลังมังกรแดง แล้วทิ้งตัวลงมาพร้อมเขี้ยว', 'whoosh::1.2 roar:.2:1.1:.5 cut:.5:1.2 slam:.52:1.2', { p: 3.8 }),
      q('Kunai Fan', 'fan', 'กางมือครั้งเดียว คุไนแดงผุดขึ้นเป็นสามแนว', 'swish::1.6 cut:.1:1.6 cut:.2:1.7 cut:.3:1.8', { p: 3.5, dot: .2 }),
      q('Crescent Fuma', 'boomer', 'ดาวกระจายฟูมะแดงบินออกไปแล้ววนกลับมือ', 'swish::.9 whoosh:.1:1.5 cut:.4:1.3 swish:.9:1.1', { p: 2.05 }),
      q('Falling Fang', 'meteor', 'เขี้ยวมังกรยักษ์ปักลงกลางวง', 'whistle::.7:.5 roar:.4:.9:.5 slam:.95:.9 cut:1:.8', { stun: .6 }),
      q('Red Silk Rings', 'rings', 'แพรไหมแดงคลี่ออกเป็นสี่วง คมกว่าที่คิด', 'swish::1.2 harp:.1:.7:.5 cut:.35:1.6 cut:.7:1.7 cut:1:1.8'),
      q('Crimson Dragon Execution', 'grand', 'มังกรแดงทั้งตัวเลื้อยขึ้นจากพื้น พ่นเขี้ยวใส่ไม่หยุด แล้วงับปิดฉาก', 'roar::.6 quake:.2:.8 cut:.7:1.2 cut:.95:1.3 cut:1.2:1.2 cut:1.5:1.4 roar:2:.5 slam:2.45:.6 boom:2.5:.6', { p: 7 })], [
      q('Parade of Shades', 'march', 'เงาห้าร่างวิ่งผ่านสนามเป็นขบวน ไม่มีใครเห็นตัวจริง', 'whoosh::1.5 swish:.1:1.6 swish:.2:1.7 swish:.3:1.6 cut:.4:1.5', { p: 3.6 }),
      q('Paper Bomb Garden', 'mines', 'ยันต์ระเบิดแปดใบวางเรียงเหมือนแปลงดอกไม้', 'leaf::1.4 fuse:.2:1.5 boom:.65:1.4 boom:.78:1.5 boom:.9:1.4', { n: 8, p: .92 }),
      q('Shadow Windmill', 'spinray', 'กังหันดาวกระจายเงาหมุนกวาดรอบตัว', 'whoosh::1 swish:.3:1.3 swish:.6:1.4 swish:.9:1.5 cut:1.2:1.4', { n: 3, p: .88 }),
      q('Ripples of Ink', 'rings', 'หมึกเงากระเพื่อมออกสี่ระลอก มีหน้ากากผุดขึ้นมาดู', 'sub::1.1 splash:.1:.7 splash:.4:.8 splash:.7:.9 splash:1:1', { slow: .3 }),
      q('Swarm of Kunai', 'fan', 'คุไนเงานับร้อยพุ่งขึ้นจากพื้นสามแนว', 'swish::1.8 swish:.08:1.9 cut:.15:1.7 cut:.25:1.8 cut:.35:1.9', { p: 3.6 }),
      q('Ten Thousand Shadows', 'grand', 'เงานินจายักษ์ยืนขึ้นบังทั้งฟ้า แล้วคุไนทุกเล่มก็ตกลงมาพร้อมกัน', 'sub::.6 roar:.3:.6:.6 swish:.7:1.4 swish:.9:1.5 swish:1.1:1.4 swish:1.3:1.6 swish:1.5:1.5 warp:2:.6 boom:2.5:.6', { n: 13, p: 6.9 })]],
    dread: [[
      q('Crimson Landing', 'leap', 'กระโดดลงมาทั้งเกราะ พื้นแตกและเลือดกลับเข้าตัว', 'whoosh::.7 plate:.2:.7 slam:.5:.7 quake:.55:.9:.7', { heal: .05 }),
      q('Blood Tide', 'rings', 'คลื่นเลือดสี่ระลอกซัดออกจากตัว ฟื้น HP ให้เรา', 'splash::.6 sub:.1:.8 splash:.35:.7 splash:.7:.8 splash:1:.9', { heal: .08 }),
      q('Oathbound Knights', 'march', 'อัศวินที่เคยสาบานไว้ลุกขึ้นมาเดินทัพอีกครั้ง', 'stamp::.7 plate:.1:.8 stamp:.25:.7 stamp:.5:.7 slam:.6:1'),
      q('Coffin Drop', 'meteor', 'โลงศพเหล็กร่วงลงมา ใครอยู่ใต้โลงก็อยู่ต่อเลย', 'creak::.6 chain:.3:.6 slam:.95:.6 bell:1:.5:.7', { stun: 1 }),
      q('Chain Reaper', 'spinray', 'โซ่หนามเหวี่ยงรอบตัว ลดดาเมจที่ได้รับ', 'chain::.7 swish:.2:.7 chain:.5:.8 swish:.8:.7 chain:1.1:.8', { def: .2, dur: 5 }),
      q('Cathedral of Blood', 'grand', 'มหาวิหารเลือดผุดขึ้นทั้งหลัง ระฆังตีจนคนสุดท้ายล้ม ฟื้น HP 22%', 'bell::.5 quake:.2:.6 choir:.4:.6 bell:.8:.5 bell:1.2:.5 bell:1.6:.5 splash:2:.5 slam:2.45:.5 boom:2.5:.6', { heal: .22 })], [
      q('Widowmaker', 'boomer', 'ขวานเพชฌฆาตหมุนออกไป แล้วกลับมาพร้อมเสียงร้อง', 'swish::.6 cut:.3:.7 whoosh:.6:.7 thud:.95:.8', { p: 2.05 }),
      q('Black Moon Fan', 'fan', 'จันทร์ดำสามเสี้ยวพุ่งขึ้นจากรอยแยก', 'cut::.7 whoosh:.1:.7 cut:.2:.8 warp:.3:.7', { p: 3.6 }),
      q('Grave Blades', 'mines', 'ดาบหักหกเล่มปักรอ ใครผ่านก็ได้ร่วมหลุม', 'clang::.6 clang:.15:.7 clang:.3:.6 warp:.6:.7 boom:.75:1.1'),
      q('Fallen Star Sword', 'meteor', 'ดาบยักษ์ที่หลอมจากดาวตก ตกลงมาอีกรอบ', 'whistle::.6 whoosh:.4:.6 slam:.95:.6 boom:1:.8', { stun: .7 }),
      q('Abyssal Plunge', 'leap', 'หายลงไปในห้วงมืด แล้วโผล่ลงมาจากฟ้า', 'warp::.6 whoosh:.2:.7 slam:.5:.7 cut:.55:.7', { p: 3.8 }),
      q('Eclipse Greatsword', 'grand', 'อัศวินดำสูงเท่าภูเขาชูดาบบังดวงอาทิตย์ แล้วฟันลงมาทีเดียว', 'gong::.4 sub:.2:.6 warp:.5:.5 cut:.8:.7 cut:1.1:.8 cut:1.4:.7 roar:1.9:.5 slam:2.45:.5 boom:2.5:.5', { p: 7.1 })]],
    aegis: [[
      q('Portcullis Drop', 'meteor', 'ประตูเหล็กของปราสาทร่วงจากฟ้า ทับทุกตัวในวงแล้วมึน', 'chain::.7 creak:.2:.6 slam:.95:.7 clang:1:.8', { stun: 1 }),
      q('Knights of Stone', 'march', 'รูปปั้นอัศวินห้าตนเดินทัพผ่าน ชนศัตรูกระเด็นเป็นแถว', 'stamp::.8 stamp:.25:.8 stamp:.5:.8 plate:.1:1 slam:.6:1.2'),
      q('Bastion Break', 'leap', 'กระโดดลงมาทั้งโล่ พื้นแตกเป็นวงกว้าง', 'whoosh::.8 plate:.3:.8 slam:.5:.8 quake:.55:.9', { def: .2, dur: 5 }),
      q('Rampart Rings', 'rings', 'กำแพงเมืองผุดขึ้นเป็นวงซ้อนกันสี่ชั้น ดันศัตรูออกไป', 'stamp::.7 quake:.3:1:.6 stamp:.35:.8 stamp:.7:.9 stamp:1:1'),
      q('Sunlit Keep', 'buff', 'ป้อมแสงอาทิตย์คลุมตัว ลดดาเมจที่ได้รับ', 'choir::.9 bell:.1:1.1:.6 plate:.2:1.2', { p: 1.5, def: .42, atk: .1, dur: 10, cd: 20 }),
      q('The Eternal City', 'grand', 'เมืองปราสาททั้งเมืองผุดขึ้นจากพื้น ยิงศรยักษ์รัว ๆ แล้วทุบประตูปิดฉาก', 'gong::.6 quake:.2:.7 bell:.5:.7 cannon:.8:1 cannon:1.1:1.1 cannon:1.4:1 slam:2.5:.6 boom:2.55:.7', { heal: .2 })], [
      q('Skyfall Lance', 'leap', 'ขึ้นไปกับหอกแล้วดิ่งลงมา เจาะพื้นเป็นหลุม', 'swish::.9 whoosh:.1:1.4 clang:.5:.9 boom:.52:1', { p: 3.8 }),
      q('Cavalry Call', 'march', 'ทัพม้าศึกห้าตัวควบผ่านสนาม', 'roar::1 stamp:.1:1.2 stamp:.22:1.3 stamp:.34:1.2 stamp:.46:1.3 roar:.3:1.5:.5', { p: 3.7 }),
      q('Homebound Shield', 'boomer', 'ปาโล่ออกไปแล้วมันบินกลับมาเอง โดนทั้งขาไปขากลับ', 'swish::.8 clang:.25:1.2 swish:.6:1 clang:.9:1.3'),
      q('Threefold Charge', 'fan', 'แนวหอกผุดขึ้นสามทิศพร้อมกัน', 'swish::1.2 clang:.1:1 clang:.2:1.1 slam:.3:1.2 clang:.4:1.2', { p: 3.6 }),
      q('Lance Windmill', 'spinray', 'หอกยักษ์สองเล่มหมุนเป็นกังหันรอบตัว', 'whoosh::.7 swish:.3:.9 swish:.6:1 swish:.9:1.1 clang:1.2:1'),
      q('Thousand Lances', 'grand', 'แม่ทัพยักษ์ขี่แสงมาเรียกหอกนับพันเล่มลงจากฟ้า', 'roar::.7 power:.1:.7 swish:.8:1.2 clang:.95:1.2 clang:1.2:1.3 clang:1.5:1.2 slam:2.5:.7 boom:2.55:.8', { p: 6.9 })]],
    magepunk: [[
      q('Rocket Fist', 'boomer', 'ปล่อยหมัดติดจรวดออกไป แล้วมันวนกลับมาต่อที่แขน', 'steam::1.3 missile:.05:1.2 slam:.3:1.4 servo:.9:1.2', { p: 2 }),
      q('Piston Leap', 'leap', 'ลูกสูบดีดตัวลอยแล้วทุบลงมาทั้งแรงดัน', 'servo::.8 steam:.1:1.2 slam:.5:.9 crash:.52:1.1', { p: 3.7 }),
      q('Overheat Rings', 'rings', 'เครื่องร้อนจัด ปล่อยวงไฟฟ้าออกจากตัวสี่ระลอก', 'charge::1.3 zap:.1:.9 zap:.4:1 zap:.7:1.1 zap:1:1.2'),
      q('Scrap Mines', 'mines', 'โปรยเฟืองติดชนวนหกอัน ใครเหยียบก็ระเบิด', 'anvil::1.4:.6 tick:.2:1.6 tick:.4:1.6 boom:.7:1.3 boom:.9:1.4'),
      q('Crank Cannon', 'beam', 'หมุนข้อเหวี่ยงแล้วยิงลำแสงเต็มกำลัง', 'servo::1 charge:.05:1.5 cannon:.2:.9 ray:.22:.9', { p: 4.8, r: 1.5, cd: 9 }),
      q('Mecha Meltdown', 'grand', 'หุ่นยักษ์โผล่จากพื้น ระดมหมัดใส่ แล้วเตาปฏิกรณ์ระเบิด', 'servo::.5 steam:.2:.6 roar:.5:1.2:.6 slam:.8:1 slam:1.1:1.1 slam:1.4:1 charge:1.8:.9 boom:2.5:.6', { p: 6.9 })], [
      q('Thunder Hammer', 'meteor', 'ค้อนสายฟ้ายักษ์ตกลงมา ไฟแลบทั้งวง', 'zap::.6 charge:.2:.9 slam:.95:.8 zap:1:.8 zap:1.1:1', { stun: .8 }),
      q('Arc Saw', 'boomer', 'ใบเลื่อยไฟฟ้าหมุนออกไปแล้ววนกลับ', 'saw::1.2 zap:.2:1.3 saw:.6:1.4', { n: 2, p: 1.15 }),
      q('Volt Stampede', 'march', 'ฝูงกระทิงสายฟ้าวิ่งชนทุกอย่างที่ขวาง', 'roar::1.3:.7 stamp:.1:1 stamp:.25:1.1 zap:.4:.9 stamp:.5:1'),
      q('Volt Wheel', 'spinray', 'แขนสายฟ้าสามแฉกหมุนกวาดรอบตัว', 'coil::1 zap:.2:1 zap:.6:1.1 zap:1:1.2 zap:1.4:1.3', { n: 3, p: .85 }),
      q('Storm Step', 'leap', 'กลายเป็นสายฟ้า พุ่งขึ้นแล้วผ่าลงกลางวง', 'zap::1.4 whoosh:.1:1.6 zap:.5:.6 boom:.52:1.1'),
      q('King of Thunder', 'grand', 'มังกรสายฟ้าโผล่จากเมฆ ผ่าลงมาไม่หยุด แล้วคำรามปิดท้าย', 'roar::.6 zap:.5:.7 zap:.8:.8 zap:1:1 zap:1.25:.9 zap:1.5:.8 roar:2.3:.8 boom:2.5:.7', { p: 6.8 })]],
    wizard: [[
      q('Falling Moon', 'meteor', 'ดึงดวงจันทร์ลงมาทั้งดวง', 'choir::.6 star:.2:.7 suck:.4:.7 boom:.95:.6 quake:1:.7', { p: 4.8 }),
      q('Page Cutter', 'boomer', 'ตำราเวทบินเปิดหน้าไล่บาดศัตรู แล้วกลับมาที่มือ', 'cut::1.6 swish:.1:1.4 cut:.35:1.5 cut:.7:1.6', { n: 2, p: 1.15 }),
      q('Elemental Tides', 'rings', 'วงแหวนไฟ น้ำแข็ง สายฟ้า และดิน ไล่ออกไปทีละธาตุ', 'fwoom::1 ice:.35:1 zap:.7:1 quake:1:1.1', { slow: .3 }),
      q('Rune Stones', 'mines', 'หินจารึกหกก้อนผุดรอบศัตรูแล้วระเบิดเป็นแสง', 'stamp::1.3 chime:.2:.8 chime:.4:1 boom:.7:1.4 chime:.8:1.4'),
      q('Crystal Highway', 'fan', 'แนวผลึกเวทผุดเป็นถนนสามสาย', 'ice::.9 ice:.12:1.1 glass:.25:1.2 ice:.35:1.3', { p: 3.5, slow: .3 }),
      q('The Last Chapter', 'grand', 'ตำรายักษ์เปิดกลางฟ้า อ่านทุกคาถาพร้อมกันจนหน้าสุดท้าย', 'harp::.7 choir:.1:.8 star:.8:1 star:1:1.2 fwoom:1.2:1 zap:1.4:1 ice:1.6:1 boom:2.5:.6 chime:2.6:.7', { p: 6.8 })], [
      q('Dead Star', 'meteor', 'ดาวที่ตายแล้วร่วงลงมา ดูดแสงรอบตัวก่อนระเบิด', 'suck::.5 sub:.3:.6 warp:.5:.5 boom:.95:.5', { p: 4.9 }),
      q('Collapsing Halo', 'rings', 'ขอบหลุมดำขยายออกสี่ชั้น ศัตรูเดินช้าลง', 'warp::.6 sub:.3:.8 warp:.35:.7 warp:.7:.8 warp:1:.9', { slow: .4 }),
      q('Watching Void', 'mines', 'ดวงตาจากความว่างเปล่าหกดวงลืมขึ้น มองใครคนนั้นระเบิด', 'wail::.6:.5 pop:.2:.6 pop:.35:.7 warp:.7:1 boom:.8:1.2'),
      q('Fold Space', 'leap', 'พับอวกาศข้ามไป แล้วคลี่ออกใส่หน้าศัตรู', 'warp::1.4 suck:.2:1.2 warp:.45:.6 boom:.5:.9'),
      q('Dark Lighthouse', 'spinray', 'ลำแสงสีดำสองสายกวาดรอบตัว', 'sub::.7 ray:.1:.6 ray:.6:.7 ray:1.1:.8', { p: 1.3 }),
      q('The Devourer', 'grand', 'ปากจากนอกโลกอ้าขึ้น เคี้ยวทุกอย่างในวงแล้วกลืน', 'suck::.4 growl:.3:.5 warp:.8:.5 bone:1:.8 bone:1.3:.7 bone:1.6:.6 suck:2.2:.6 boom:2.5:.45', { p: 7 })]],
    witch: [[
      q('Cauldron Drop', 'meteor', 'หม้อปรุงยาใบยักษ์คว่ำลงมา น้ำเดือดกระเด็นทั่ว', 'bubble::.7 laugh:.2:1.4:.5 slam:.95:.8 splash:1:.8', { dot: .3 }),
      q('Black Cat Parade', 'march', 'แมวดำห้าตัวเดินตัดหน้า ใครโดนก็โชคร้าย', 'meow::1 meow:.2:1.3 meow:.4:.8 swish:.5:1.2'),
      q('Hat Trick', 'boomer', 'ขว้างหมวกแม่มดออกไป มันงับแล้วกลับมาหัวเรา', 'swish::1.1 laugh:.2:1.6:.6 pop:.35:1.2 swish:.7:1.3'),
      q('Pumpkin Patch', 'mines', 'ฟักทองหน้ายิ้มหกลูกงอกขึ้น แล้วแตกเป็นไฟเขียว', 'pop::.8 pop:.15:.9 laugh:.3:1.2:.5 boom:.7:1.2 fwoom:.8:1.1', { dot: .25 }),
      q('Witching Hour', 'rings', 'เที่ยงคืนตีสี่ครั้ง ทุกครั้งมีวงคำสาปวิ่งออกไป', 'clockbell::.7 clockbell:.33:.7 clockbell:.66:.7 clockbell:1:.6', { weak: .15 }),
      q('Night of a Hundred Witches', 'grand', 'พระจันทร์ใส่หมวกแม่มดลอยขึ้น ฝูงไม้กวาดทิ้งขวดยาทั้งคืน', 'laugh::.8 clockbell:.2:.6 swish:.6:1 swish:.9:1.2 glass:1.1:1 glass:1.4:1.2 laugh:2:.6 boom:2.5:.7', { dot: .4 })], [
      q('Toad King', 'meteor', 'ราชาคางคกกระโดดลงมาทับ พิษกระจายทั้งวง', 'goo::.6 growl:.3:1.3:.6 slam:.95:.8 goo:1:.7', { dot: .35 }),
      q('Rat Tide', 'march', 'ฝูงหนูวิ่งท่วมสนาม แทะทุกอย่างที่ผ่าน', 'bats::1.4 hiss:.1:1.5:.6 bats:.3:1.5 bats:.5:1.4', { n: 7, dot: .3 }),
      q('Spore Mines', 'mines', 'เห็ดพิษหกดอกพองตัวแล้วแตก ควันพิษฟุ้ง', 'pop::.7 bubble:.2:.8 hiss:.6:.8 pop:.7:.6 pop:.85:.7', { dot: .35 }),
      q('Miasma Rings', 'rings', 'ไอพิษแผ่เป็นวงสี่ชั้น ศัตรูอ่อนแรง', 'hiss::.6 goo:.3:.9 hiss:.35:.7 hiss:.7:.8 hiss:1:.9', { weak: .15, dot: .2 }),
      q('Serpent Garden', 'fan', 'งูยักษ์ผุดจากดินเป็นสามแนว ฉกไปข้างหน้า', 'hiss::1 hiss:.12:1.2 cut:.25:.9 hiss:.35:1.1', { dot: .35 }),
      q('The Great Contagion', 'grand', 'หมอหน้ากากอีกายักษ์มาตรวจคนไข้ จ่ายพิษให้ครบทุกโรค', 'organ::.6 bats:.1:1.2 hiss:.6:.6 goo:.9:.8 goo:1.2:.7 goo:1.5:.6 bell:2:.5 boom:2.5:.6', { dot: .45 })]],
    priest: [[
      q('Cathedral Bell', 'meteor', 'ระฆังมหาวิหารหล่นลงมาทั้งใบ กังวานจนมึน', 'choir::1 bell:.2:.8 slam:.95:.9 bell:.97:.4 gong:1:.6', { stun: 1 }),
      q('Dove Procession', 'march', 'ฝูงนกพิราบแสงบินผ่าน ชำระทุกอย่างที่ขวาง', 'bird::1.2 choir:.1:1.3:.6 bird:.3:1.4 ting:.5:1.2', { n: 7, heal: .05 }),
      q('Halo Return', 'boomer', 'วงแหวนเทวดาหมุนออกไปแล้วกลับมาลอยบนหัว', 'ting::1 swish:.1:1.3 chime:.35:1.2 ting:.9:1.4', { n: 2, p: 1.1 }),
      q('Dawn Lighthouse', 'spinray', 'แสงอรุณสองสายกวาดรอบตัว ฟื้น HP ให้เราด้วย', 'choir::1.1 ray:.1:1.2 ray:.6:1.3 ray:1.1:1.4', { heal: .06 }),
      q('Blessing of Dawn', 'buff', 'ปีกแสงกางออก เพิ่มพลังโจมตีและลดดาเมจ', 'harp::1 choir:.1:1.1 bloom:.3:1', { p: 1.5, atk: .24, def: .24, dur: 10, cd: 20 }),
      q('Gate of Heaven', 'grand', 'ประตูสวรรค์เปิดออก อัครเทวดาส่งแสงลงมา ฟื้น HP 30%', 'choir::.7 harp:.1:.7 bell:.5:.8 ray:.8:1 ray:1.1:1.1 ray:1.4:1.2 choir:2:1 boom:2.5:.8 bell:2.55:.5', { heal: .3 })], [
      q('Mind Blast', 'mind', 'ดวงตาจิตเบิกขึ้นหลังศัตรู แล้วระเบิดในหัว เจ็บเดี่ยวหนัก', 'sub::.7 wail:.05:1.1:.35 suck:.2:1.1:.6 boom:.5:1.1 glass:.52:.8:.5', { cd: 3, mp: 11 }),
      q('Whisper Candles', 'mines', 'เทียนดำหกเล่มจุดขึ้นเอง ดับเมื่อไหร่ระเบิดเมื่อนั้น', 'fwoom::1.4 wail:.2:1.3:.5 fwoom:.6:.8 boom:.75:1.1', { leech: .01 }),
      q('Raven Feathers', 'fan', 'ขนนกดำปักเป็นสามแถว ดูด HP กลับมา', 'swish::1.2 cut:.1:1 cut:.2:1.2 cut:.3:1.4', { leech: .04 }),
      q('Eclipse Rings', 'rings', 'เงาคราสแผ่ออกสี่วง ตีแรงขึ้นทุกวง', 'sub::.6 wail:.3:.6:.6 sub:.35:.7 sub:.7:.8 sub:1:.9', { p: 1.15 }),
      q('Grasping Dark', 'grasp', 'เงาของเราไหลไปใต้เท้าศัตรู หนวดมืดผุดขึ้นมารัดแล้วบีบ ศัตรูมึน', 'sub::.6 whoosh:.1:.6:.7 goo:.24:.7 goo:.4:.8:.7 boom:.76:.7 creak:.8:.7:.6', { stun: .8, leech: .02 }),
      q('Total Eclipse', 'grand', 'ดวงอาทิตย์สีดำลอยขึ้น มือเงานับร้อยฉุดทุกอย่างลงไป', 'organ::.5 wail:.3:.5 sub:.7:.6 wail:1:.7 wail:1.4:.6 suck:2:.5 boom:2.5:.5', { leech: .03, p: 7 })]],
    technomancer: [[
      q('Crane Drop', 'meteor', 'เครนปล่อยตู้คอนเทนเนอร์ลงมากลางวง', 'servo::.7 chain:.2:.9 beep:.5:1 slam:.95:.7 crash:1:.8'),
      q('Robot Parade', 'march', 'หุ่นกระป๋องห้าตัวเดินสวนสนาม ชนใครไม่ขอโทษ', 'beep::1 stamp:.1:1.4 beep:.2:1.2 stamp:.3:1.4 beep:.4:1.4 servo:.5:1.2'),
      q('Gear Discus', 'boomer', 'เฟืองยักษ์กลิ้งออกไปแล้วกลิ้งกลับ', 'saw::.8 anvil:.2:1 saw:.6:.9 anvil:.9:1.2', { p: 2 }),
      q('Proximity Bots', 'mines', 'หุ่นจิ๋วหกตัวนั่งรอ ใครเข้าใกล้มันกอดแล้วระเบิด', 'beep::1.5 beep:.15:1.6 beep:.3:1.7 beep:.5:2 boom:.7:1.2'),
      q('Instant Tower', 'pillar', 'พิมพ์ตึกทั้งหลังขึ้นมาใต้เท้าศัตรู', 'servo::1.2 anvil:.2:1 quake:.5:.8 slam:.55:.7', { p: 4.3, r: 3.8, cd: 11, stun: 1 }),
      q('Mega Factory', 'grand', 'โรงงานทั้งโรงประกอบหุ่นยักษ์เสร็จใน 1 วินาที แล้วปล่อยของทั้งสายพาน', 'servo::.6 anvil:.2:.8 anvil:.4:.9 steam:.6:.7 cannon:.9:1 cannon:1.2:1.1 cannon:1.5:1 beep:2.2:.8 boom:2.5:.6')], [
      q('Prism Carousel', 'spinray', 'ปริซึมแยกแสงเป็นสามสีหมุนรอบตัว', 'laser::1 laser:.4:1.1 laser:.8:1.2 laser:1.2:1.3 laser:1.6:1.4', { n: 3, p: .85 }),
      q('Orbital Drop', 'meteor', 'ดาวเทียมหมดอายุตกลงมาตรงเป๊ะ', 'beep::1.8 beep:.3:1.9 beep:.55:2 whistle:.4:.8 boom:.95:.7', { p: 4.8 }),
      q('Neon Pulse', 'rings', 'วงนีออนพุ่งออกจากตัวสี่จังหวะ', 'synth::.8 laser:.05:.8 synth:.33:1 synth:.66:1.2 synth:1:1.4'),
      q('Light Disc', 'boomer', 'จานแสงสองใบเลี้ยวไปคนละทางแล้วกลับมาเจอกัน', 'laser::1.5 swish:.1:1.6 laser:.6:1.7', { n: 2, p: 1.15 }),
      q('Hologram Riders', 'march', 'ทีมมอเตอร์ไซค์โฮโลแกรมบิดผ่านหน้าไป', 'synth::.6 whoosh:.1:1.3 whoosh:.25:1.5 whoosh:.4:1.7', { p: 3.6 }),
      q('Satellite Opera', 'grand', 'กองดาวเทียมเรียงแถวร้องประสานเสียงเป็นเลเซอร์', 'synth::.7 choir:.1:1.4:.6 laser:.8:.8 laser:1:1 laser:1.2:1.2 laser:1.4:1.4 charge:1.9:.8 ray:2.4:.5 boom:2.5:.7', { p: 6.8 })]],
    runeblade: [[
      q('Sword of Judgement', 'meteor', 'ดาบพิพากษาปักลงจากฟ้า แสงพุ่งขึ้นรอบวง', 'choir::.8 swish:.6:.6 clang:.95:.6 boom:.97:.8', { stun: .8 }),
      q('Lion Charge', 'march', 'ราชสีห์ทองห้าตัววิ่งนำหน้า', 'roar::.9 stamp:.15:1.1 roar:.3:1.1:.6 stamp:.4:1.1'),
      q('Sanctuary Rings', 'rings', 'วงแสงศักดิ์สิทธิ์สี่ชั้น ฟันศัตรูและฟื้น HP', 'chime::.8 choir:.1:1.2:.5 chime:.33:.9 chime:.66:1 chime:1:1.1', { heal: .08 }),
      q('Hammer of Oath', 'boomer', 'ค้อนสาบานหมุนออกไปแล้วกลับมาเสมอ', 'swish::.7 slam:.3:1.2 swish:.6:.8 clang:.95:1', { p: 2 }),
      q('Wings of Oath', 'leap', 'กางปีกทองลอยขึ้น แล้วลงมาพร้อมดาบ', 'bird::.7 choir:.1:1.4:.5 clang:.5:.8 boom:.52:1', { heal: .05 }),
      q('The Final Oath', 'grand', 'อัศวินเทพยักษ์ชักดาบ ฟันครั้งเดียวจบทุกคำสาบาน ลดดาเมจ 30%', 'choir::.6 bell:.3:.7 swish:.8:.9 clang:1:1 clang:1.3:1.1 choir:1.8:1 swish:2.35:.5 boom:2.5:.6', { heal: .18, def: .3, dur: 8 })], [
      q('Crimson Fan', 'fan', 'รอยดาบแดงแตกออกเป็นห้าทาง', 'swish::1.4 cut:.05:1 cut:.12:1.2 cut:.2:1.4 cut:.3:1.6', { n: 5, r: 1.8 }),
      q('Phantom Return', 'boomer', 'ดาบเงาสองเล่มบินออกไปแล้วกลับเข้าฝัก', 'warp::1.4 swish:.05:1.5 cut:.3:1.3 cut:.75:1.5', { n: 2, p: 1.2 }),
      q('Moonfall', 'meteor', 'จันทร์แดงตกลงมาผ่ากลางวง', 'harp::.6 wail:.3:.8:.5 cut:.9:.7 boom:.95:.7', { p: 4.8 }),
      q('Blade Carousel', 'spinray', 'ดาบเงายาวสามเล่มหมุนรอบตัวไม่หยุด', 'swish::1 swish:.25:1.1 swish:.5:1.2 swish:.75:1.3 swish:1:1.4 cut:1.3:1.2', { n: 3, p: .9 }),
      q('Red Leap', 'leap', 'โดดผ่านจันทร์ แล้วฟันลงมาเป็นกากบาท', 'whoosh::1.5 cut:.45:.9 cut:.52:1.1 slam:.55:1.2', { p: 3.8 }),
      q('A Hundred Moons', 'grand', 'พระจันทร์แดงเต็มดวงขึ้นด้านหลัง ฟันร้อยครั้งในพริบตา', 'harp::.5 sub:.2:.7 cut:.7:1 cut:.85:1.1 cut:1:1.2 cut:1.15:1.3 cut:1.3:1.4 cut:1.45:1.5 swish:2.3:.5 boom:2.5:.7', { n: 13, p: 7 })]],
    necro: [[
      q('Skull Comet', 'meteor', 'หัวกะโหลกยักษ์ไฟเขียวพุ่งลงมา หัวเราะตลอดทาง', 'laugh::.6 fwoom:.3:.6 bone:.9:.6 boom:.95:.6'),
      q('Bone Legion', 'march', 'กองทหารกระดูกห้าตนลุกขึ้นวิ่งเข้าใส่', 'bone::1 bone:.15:1.1 stamp:.2:1.4 bone:.35:.9 stamp:.45:1.4'),
      q('Coffin Garden', 'mines', 'โลงหกใบผุดขึ้น ฝาเปิดเมื่อไหร่ระเบิดเมื่อนั้น', 'creak::.8 creak:.2:.9 wood:.4:.7 boom:.7:1 bone:.8:1', { leech: .008 }),
      q('Graveyard Frost', 'rings', 'ไอเย็นจากหลุมศพแผ่ออกสี่ชั้น ศัตรูเดินช้า', 'ice::.7 wail:.2:1:.5 ice:.35:.8 ice:.7:.9 ice:1:1', { slow: .4 }),
      q('Soul Lighthouse', 'spinray', 'แสงวิญญาณสองสายกวาดหาคนถัดไป', 'wail::.8 hum:.1:.7 wail:.6:.9:.6 wail:1.1:1:.6', { leech: .006 }),
      q('Throne of Bones', 'grand', 'ราชากะโหลกลุกจากบัลลังก์ สั่งให้หลุมศพทั้งสุสานเปิด', 'organ::.5 bone:.3:.5 laugh:.6:.5 bone:.9:.8 bone:1.2:.7 bone:1.5:.6 gong:2:.5 boom:2.5:.5', { leech: .02 })], [
      q('Returning Scythe', 'boomer', 'เคียวมรณะหมุนออกไปเกี่ยว แล้วกลับมาพร้อมวิญญาณ', 'swish::.6 cut:.3:.8 swish:.6:.7 cut:.85:.9', { p: 2, leech: .015 }),
      q('Death Dive', 'leap', 'ลอยขึ้นเป็นเงาแล้วจามเคียวลงกลางวง', 'wail::1 whoosh:.1:.8 cut:.48:.6 slam:.52:.8', { p: 3.8 }),
      q('Lost Lanterns', 'mines', 'โคมวิญญาณหลงทางหกดวง พาคนที่แตะไปด้วย', 'bell::1.3:.5 wail:.2:1.2:.5 fwoom:.65:1 fwoom:.8:.9', { leech: .008 }),
      q('Reaping Wheel', 'spinray', 'เคียวยาวสองเล่มหมุนเกี่ยวทุกอย่างรอบตัว', 'swish::.6 cut:.3:.7 swish:.6:.7 cut:.9:.8 cut:1.4:.9', { p: 1.35 }),
      q('Grasping Graves', 'fan', 'มือจากหลุมโผล่เป็นสามแถว คว้าขาศัตรูไว้', 'stamp::.7 bone:.12:.8 bone:.25:.9 wail:.3:.7:.6', { stun: .7 }),
      q('Harvest Moon', 'grand', 'ยมทูตยักษ์ยืนใต้จันทร์เต็มดวง เกี่ยวข้าวหนึ่งครั้งหมดทั้งทุ่ง', 'bell::.4 wail:.4:.5 cut:.8:.7 cut:1.1:.8 cut:1.4:.9 bell:2:.4 swish:2.35:.4 boom:2.5:.5', { p: 7.1, leech: .02 })]],
    hexslinger: [[
      q("Fate's Coin", 'meteor', 'โยนเหรียญยักษ์ ออกหัวก็เจ็บ ออกก้อยก็เจ็บ', 'coin::1 coin:.2:1.2 coin:.5:.8 slam:.95:.9 coins:1:.7'),
      q('Dead Hand', 'fan', 'ไพ่ห้าใบปักเป็นห้าทาง มือนี้ไม่มีใครชนะ', 'cut::1.6 swish:.06:1.6 cut:.14:1.7 cut:.22:1.8 cut:.3:1.9', { n: 5, r: 1.8 }),
      q('Six-Gun Waltz', 'spinray', 'หมุนตัวยิงปืนสองกระบอกรอบทิศ', 'gun::1.1 gun:.35:.95 gun:.7:1.1 gun:1.05:.95 clockbell:1.5:1.4:.5', { p: 1.3 }),
      q('Tumbleweed Run', 'march', 'พุ่มหญ้ากลิ้งห้าลูก ดูตลกจนกว่าจะโดน', 'wind::.8 leaf:.1:.7 leaf:.3:.8 thud:.4:1.3 thud:.55:1.4', { slow: .3 }),
      q('Cactus Trap', 'mines', 'กระบองเพชรหกต้นซุ่มรอ แตกเป็นหนามรอบทิศ', 'pop::1.1 pop:.15:1.2 cut:.6:1.6 pop:.7:.9 cut:.8:1.7'),
      q('High Noon', 'grand', 'เข็มนาฬิกาชนเที่ยงตรง ปืนยักษ์ลั่นไกพร้อมดวงอาทิตย์', 'tick::.8 tick:.4:.8 whistle:.5:.9 gun:.8:1 gun:1.05:1 gun:1.3:1 gun:1.55:1 clockbell:2:.7 cannon:2.45:.6 boom:2.5:.7', { p: 7 })], [
      q('Powder Keg', 'meteor', 'ถังดินปืนทั้งถังตกลงมา อย่าถามว่าใครโยน', 'fuse::1 whistle:.3:.8 boom:.95:.7 crackle:1.05:.8'),
      q('Ricochet Disc', 'boomer', 'จานเหล็กเด้งออกไปแล้วเด้งกลับ', 'ricochet::1 clang:.25:1.4 ricochet:.5:1.2 ricochet:.85:1.4', { n: 2, p: 1.15 }),
      q('Bullet Carousel', 'spinray', 'ปืนกลสามกระบอกหมุนยิงรอบตัว', 'gun::1.6 gun:.12:1.6 gun:.24:1.7 gun:.36:1.6 gun:.5:1.7 gun:.7:1.6 gun:.9:1.7 gun:1.2:1.6', { n: 3, p: .85 }),
      q('Toy Tank Parade', 'march', 'รถถังของเล่นห้าคันวิ่งผ่าน กระสุนไม่ใช่ของเล่น', 'servo::1.2 cannon:.2:1.5 cannon:.35:1.6 stamp:.4:1.2 cannon:.5:1.5'),
      q('Rocket Jump', 'leap', 'ยิงจรวดใส่พื้นให้ตัวลอย แล้วลงมาพร้อมอีกลูก', 'missile::1 boom:.05:1.5 whistle:.2:1.1 boom:.5:.9', { p: 3.7 }),
      q('Arsenal Overture', 'grand', 'ปืนกลยักษ์หกลำกล้องบรรเลงเพลงเปิดม่าน แล้วยิงนัดใหญ่ปิดท้าย', 'reload::.7 servo:.3:.8 gun:.7:1.2 gun:.8:1.3 gun:.9:1.2 gun:1:1.3 gun:1.1:1.2 gun:1.25:1.3 gun:1.4:1.2 gun:1.55:1.3 fuse:2:1 cannon:2.45:.5 boom:2.5:.6', { n: 13, p: 6.8 })]],
    chrono: [[
      q('Clocktower Drop', 'meteor', 'หอนาฬิกาหล่นลงมาตรงเวลาพอดี', 'tock::.7 tock:.3:.7 clockbell:.6:.8 slam:.95:.7 clockbell:1:.5', { stun: .8 }),
      q('Pendulum Return', 'boomer', 'ลูกตุ้มทองแกว่งออกไปแล้วแกว่งกลับ', 'whoosh::.7 tock:.3:.8 whoosh:.6:.8 tock:.9:1', { p: 2 }),
      q('Ripple of Hours', 'rings', 'คลื่นเวลาสี่ระลอก ศัตรูช้าลงทุกวง', 'tick::1 bloom:.05:.9 tick:.33:1.1 tick:.66:1.2 tick:1:1.3', { slow: .45 }),
      q('Sweeping Hands', 'spinray', 'เข็มสั้นเข็มยาวกวาดรอบหน้าปัด', 'tick::1 tick:.3:1 tick:.6:1 tick:.9:1 tick:1.2:1 tock:1.5:.8'),
      q('Sand Garden', 'field', 'สวนทรายเวลา เราฟื้น HP ศัตรูเดินช้า', 'sand::.9 harp:.2:.9:.6 sand:.4:1 chime:.5:.9', { p: .95, r: 5, dur: 7, hot: .02, slow: .4, cd: 13, mp: 22 }),
      q("Twelve O'Clock", 'grand', 'นาฬิกายักษ์ตีสิบสองครั้ง แต่ละครั้งคือหนึ่งหมัดของเวลา', 'clockbell::.6 tick:.3:1 clockbell:.7:.7 clockbell:1:.7 clockbell:1.3:.7 clockbell:1.6:.7 rewind:2:.8 gong:2.45:.5 boom:2.5:.7', { n: 12, heal: .15, stun: .5 })], [
      q("Yesterday's Leap", 'leap', 'กระโดดเมื่อวาน ลงพื้นวันนี้', 'rewind::1.4 glitch:.2:1.1 slam:.5:.9 glitch:.55:.8'),
      q('Time Bombs', 'mines', 'ระเบิดเวลาหกลูก ตั้งไว้ก่อนที่จะคิดเสียอีก', 'tick::1.6 tick:.15:1.7 tick:.3:1.8 tick:.45:1.9 boom:.7:1.1', { p: 1.2 }),
      q('Broken Timeline', 'fan', 'เส้นเวลาแตกออกสามทาง ทุกทางเจ็บเหมือนกัน', 'glass::.8 glitch:.1:1 glass:.25:1 glitch:.35:1.3', { p: 3.6 }),
      q('Echo Rings', 'rings', 'เสียงสะท้อนจากอนาคตดังมาก่อนสี่ครั้ง', 'warp::1 rewind:.33:1.2:.6 warp:.66:1.2 rewind:1:1.5:.6', { p: 1.1 }),
      q('Paradox Cube', 'meteor', 'ลูกบาศก์ที่ยังไม่ถูกสร้าง ตกลงมาแล้วเมื่อกี้', 'glitch::.6 servo:.3:1.5 glitch:.6:.9 slam:.95:.8 glass:1:.7', { p: 4.8 }),
      q('Timeline Collapse', 'grand', 'นาฬิกาทรายสองอนาคตชนกัน ทุกความเป็นไปได้ระเบิดพร้อมกัน', 'rewind::.6 glitch:.4:.6 warp:.7:.8 glitch:.95:1 glitch:1.2:1.2 glitch:1.45:1.4 suck:2:.7 glass:2.45:.5 boom:2.5:.6', { p: 7 })]],
    alchemist: [[
      q('Golden Flask', 'meteor', 'ขวดทองใบยักษ์ตกแตก น้ำยาเปลี่ยนทุกอย่างเป็นเจ็บ', 'cork::.7 bubble:.3:.8 glass:.95:.6 splash:.98:.7', { weak: .2 }),
      q('Bubble Rings', 'rings', 'ฟองน้ำยาผุดเป็นวงสี่ชั้น', 'bubble::1 pop:.1:1.2 bubble:.33:1.1 bubble:.66:1.2 bubble:1:1.3', { slow: .3 }),
      q('Elixir Mist', 'heal', 'หมอกน้ำยาสีทอง ฟื้น HP 44%', 'pour::.8 bubble:.2:1.2 bloom:.35:1', { p: .44, cd: 13 }),
      q('Transmute Road', 'fan', 'แตะพื้นแล้วทองคำผุดเป็นสามสาย', 'coins::.8 anvil:.1:1.4:.6 coins:.2:1 chime:.3:1', { stun: .6 }),
      q('Unstable Vials', 'mines', 'ขวดทดลองหกใบที่ไม่ควรวางใกล้กัน', 'glass::1.4 bubble:.2:1.4 bubble:.4:1.6 glass:.7:.9 boom:.75:1.3', { dot: .25 }),
      q('The Red Stone', 'grand', 'ศิลานักปราชญ์ลอยขึ้น แปรธาตุทั้งสนามรบเป็นแสงทอง ฟื้น HP 20%', 'chime::.6 harp:.2:.7 bubble:.6:.8 coins:.9:.9 coins:1.2:1 coins:1.5:1.1 choir:2:.8 boom:2.5:.7 chime:2.6:.6', { heal: .2, weak: .2 })], [
      q('The Big One', 'meteor', 'ระเบิดลูกที่ใหญ่ที่สุดในกระเป๋า', 'fuse::.8 whistle:.2:.6 boom:.95:.45 quake:1:.6', { p: 5, cd: 12 }),
      q('Blast Jump', 'leap', 'จุดระเบิดใต้เท้าตัวเอง คำนวณมาแล้วนิดหน่อย', 'fuse::1.4 boom:.05:1.4 whoosh:.1:1.2 boom:.5:.8', { p: 3.7 }),
      q('Firecracker Rings', 'rings', 'ประทัดจุดเป็นวงสี่ชั้น ดังจนหูอื้อ', 'crackle::1 crackle:.2:1.2 crackle:.4:1.1 crackle:.6:1.3 crackle:.8:1.2 crackle:1:1.4'),
      q('Cluster Mines', 'mines', 'ลูกระเบิดแปดลูกเล็ก ๆ รวมกันไม่เล็ก', 'tick::1.6 tick:.2:1.6 tick:.4:1.8 boom:.65:1.4 boom:.75:1.5 boom:.85:1.6', { n: 8, p: .92 }),
      q('Wind-up March', 'march', 'ระเบิดไขลานห้าตัวเดินดุ๊กดิ๊กเข้าไปหาเพื่อน', 'tick::1.2 servo:.1:1.8:.5 tick:.2:1.3 tick:.35:1.4 boom:.6:1.2'),
      q('Fireworks Finale', 'grand', 'จรวดดอกไม้ไฟยักษ์จุดทั้งลัง ปิดท้ายเต็มท้องฟ้า', 'fuse::.7 whistle:.4:.9 boom:.7:1.5 crackle:.8:1 boom:1:1.4 crackle:1.1:1.2 boom:1.3:1.6 crackle:1.45:1.1 whistle:2:.6 boom:2.5:.5 crackle:2.6:.8', { n: 13, p: 6.9 })]],
    synthbard: [[
      q('Chandelier Drop', 'meteor', 'โคมระย้าโรงละครขาดลงมา ผู้ชมปรบมือ', 'creak::1 chime:.3:.7:.5 glass:.95:.7 crash:.97:.8 chime:1.15:1.2'),
      q('Waltz Rings', 'rings', 'จังหวะวอลซ์สี่ห้อง หมุนออกเป็นวงโน้ต', 'harp::.8 piano:.33:1 harp:.4:1 piano:.66:1.2 piano:1:1.4', { slow: .3 }),
      q('Violin Return', 'boomer', 'ไวโอลินบินไปเดี่ยวหนึ่งท่อน แล้วกลับเข้าวง', 'lute::1.4 swish:.1:1.2 lute:.35:1.6 lute:.7:1.8'),
      q('String Section', 'fan', 'แป้นเปียโนพุ่งขึ้นเป็นสามแนวตามเมโลดี้', 'piano::.8 piano:.1:1 piano:.2:1.2 piano:.3:1.4 harp:.4:1.2'),
      q('Encore', 'heal', 'คนดูขออีกเพลง เราเลยมีแรงต่อ ฟื้น HP 42%', 'clap::1 harp:.1:1.1 bloom:.3:1.1 clap:.4:1.1', { p: .42, cd: 13 }),
      q('Grand Symphony', 'grand', 'พิณทองยักษ์และวงออร์เคสตราเต็มวง บรรเลงจนโน้ตตัวสุดท้าย', 'harp::.6 choir:.2:.9 piano:.6:.8 piano:.85:1 piano:1.1:1.2 harp:1.3:1 piano:1.5:1.4 choir:1.9:1.1 gong:2.45:.7 boom:2.5:.8', { heal: .16, atk: .2, dur: 8 })], [
      q('Amp Drop', 'meteor', 'ตู้แอมป์ยักษ์ร่วงลงเวที เปิดเสียงไว้เต็มแล้ว', 'feedback::.7 power:.3:.7 slam:.95:.8 feedback:1:1', { stun: .7 }),
      q('Crowd Surfer', 'leap', 'โดดลงฝูงชน แรงกระแทกคือเสียงเชียร์', 'roar::1.4:.6 whoosh:.1:1.1 kick:.5:.8 crash:.52:.9', { p: 3.7 }),
      q('Guitar Toss', 'boomer', 'เหวี่ยงกีตาร์ออกไป มันกลับมาพร้อมเสียงแตก', 'power::1.2 swish:.1:.9 crash:.35:1.2 power:.85:1'),
      q('Spotlight Riot', 'spinray', 'สปอตไลต์สามดวงกวาดหาคนไม่โยก', 'synth::.7 kick:.2:1 kick:.5:1 kick:.8:1 kick:1.1:1 synth:1.4:1', { n: 3, p: .88 }),
      q('Amp Avenue', 'fan', 'กำแพงลำโพงพุ่งขึ้นสามแนว เบสสั่นถึงกระดูก', 'sub::.8 kick:.1:.9 kick:.2:1 power:.25:.9 feedback:.4:.8', { p: 3.6 }),
      q('World Tour', 'grand', 'มือร็อกยักษ์ชูขึ้นกลางเวที ไฟ พลุ และเสียงมาครบทุกเมือง', 'power::.6 roar:.2:1.2:.6 kick:.6:1 kick:.8:1 kick:1:1 power:1.1:1 kick:1.3:1 kick:1.5:1 feedback:2:.6 crash:2.45:.6 boom:2.5:.6', { p: 6.9 })]],
    druid: [[
      q('Acorn of Ages', 'meteor', 'ลูกโอ๊กพันปีตกลงมา แล้วงอกทันที', 'leaf::.7 whistle:.3:.7 wood:.95:.6 bloom:1.05:.8'),
      q('Deer Procession', 'march', 'กวางแห่งแสงห้าตัวเดินผ่าน ดอกไม้บานตามรอยเท้า', 'harp::1 leaf:.1:1 stamp:.2:1.5 leaf:.3:1.2 stamp:.4:1.5', { heal: .04 }),
      q('Petal Rings', 'rings', 'กลีบดอกไม้หมุนออกเป็นสี่วง ฟื้น HP ให้เรา', 'bloom::.9 leaf:.1:1.2 bloom:.33:1 bloom:.66:1.1 bloom:1:1.2', { heal: .08 }),
      q('Sunflower Watch', 'spinray', 'ดอกทานตะวันหมุนตามแสง ยิงแดดสองสาย', 'bloom::.7 ray:.2:1.3 ray:.7:1.4 ray:1.2:1.5'),
      q('Seedlings', 'mines', 'เมล็ดหกเมล็ดโตพรวด แล้วบานใส่หน้าศัตรู', 'pop::1.3 leaf:.1:1.3 pop:.2:1.4 bloom:.65:.9 bloom:.8:1.1', { slow: .3 }),
      q('World Tree', 'grand', 'ต้นไม้โลกงอกขึ้นกลางสนาม รากพุ่งไม่หยุด ฟื้น HP 28%', 'quake::.6 leaf:.2:.6 wood:.6:.7 wood:.9:.8 wood:1.2:.9 wood:1.5:.8 harp:1.9:.7 bloom:2.45:.6 boom:2.5:.7', { heal: .28 })], [
      q('Bear Pounce', 'leap', 'โดดไปพร้อมหมีวิญญาณ ตะปบลงมาเต็มสองมือ', 'growl::.8 whoosh:.15:.9 slam:.5:.7 roar:.52:.9', { p: 3.8 }),
      q('Wolf Stampede', 'march', 'ฝูงหมาป่าวิ่งไล่ล่าเป็นขบวน', 'howl::1 stamp:.15:1.4 stamp:.27:1.5 growl:.35:1.3 stamp:.45:1.4', { p: 3.6 }),
      q('Totem Fall', 'meteor', 'เสาโทเท็มบรรพบุรุษปักลงมากลางวง', 'howl::.8 wood:.4:.8 slam:.95:.7 roar:1:.7', { stun: .8 }),
      q('Thorn Road', 'fan', 'หนามป่าแทงขึ้นเป็นสามสาย', 'root::1 cut:.12:1 root:.22:1.1 cut:.33:1.2', { p: 3.5, dot: .2 }),
      q('Hunter Axe', 'boomer', 'ขวานล่าสัตว์หมุนออกไปแล้วกลับมือ', 'swish::.8 cut:.3:.8 swish:.65:.9 thud:.95:1', { p: 2.05 }),
      q('Spirit of the Wild', 'grand', 'วิญญาณหมีดึกดำบรรพ์ลุกขึ้นยืน ตะปบทั้งป่าแล้วคำราม', 'howl::.6 growl:.3:.5 slam:.7:.9 slam:.95:1 slam:1.2:.9 slam:1.5:1 roar:2.1:.5 quake:2.45:.5 boom:2.5:.6', { p: 7 })]]
  };
  // ท่าคู่: ท่าแรกทิ้งรอยไว้ 8 วินาที ท่าที่สองจุดรอยนั้นแรงขึ้น 35% (แนวคิดท่าต่อเนื่องแบบคลาสใน AQW ดัดแปลงเป็นของเรา)
  const PR = { wizard0: ['Crystal Highway', 'Falling Moon', 'แช่แข็ง'], alchemist1: ['Firecracker Rings', 'The Big One', 'ติดไฟ'], hexslinger1: ['Ricochet Disc', 'Powder Keg', 'หมายหัว'], necro1: ['Lost Lanterns', 'Death Dive', 'แผลวิญญาณ'], magepunk1: ['Arc Saw', 'Thunder Hammer', 'ประจุไฟ'], witch1: ['Spore Mines', 'Toad King', 'พิษฝังลึก'], runeblade1: ['Crimson Fan', 'Red Leap', 'รอยจันทร์'], druid1: ['Thorn Road', 'Bear Pounce', 'กลิ่นเลือด'], chrono1: ['Time Bombs', 'Paradox Cube', 'เวลาร้าว'], technomancer1: ['Light Disc', 'Orbital Drop', 'ล็อกเป้า'] };
  for (const k in PR) { const [a, b, n] = PR[k], l = L[k.slice(0, -1)][+k.slice(-1)], x = l.find(s => s.nm === a), y = l.find(s => s.nm === b); x.mk = n; x.d += ` ทิ้งรอย "${n}" ไว้ 8 วินาที`; y.bk = n; y.d += ` แรงขึ้น 35% ใส่ตัวที่มีรอย "${n}"`; }
  { const s = L.hexslinger[0].find(s => s.nm === 'Dead Hand'); s.card = 1; s.d += ' แล้วจั่วไพ่ 1 ใบ แดงตีแรงขึ้น ฟ้าลดดาเมจ เขียวฟื้น HP'; }
  // ตัวคูณจากการวัดดาเมจจริงทุกท่า (~/net/bal51.js + an51.js) ให้ท่าใหม่คุ้มเท่าท่าจุติเดิมของสายเดียวกัน
  const BL = {"Falling Moon":1.31,"Page Cutter":1.77,"Elemental Tides":1.3,"Rune Stones":1.76,"Crystal Highway":1.59,"The Last Chapter":1.58,"Dead Star":1.6,"Collapsing Halo":1.92,"Watching Void":2.37,"Fold Space":1.73,"Dark Lighthouse":1.43,"The Devourer":2.07,"Cauldron Drop":0.76,"Black Cat Parade":1.22,"Hat Trick":1.31,"Pumpkin Patch":0.85,"Witching Hour":0.87,"Night of a Hundred Witches":1.33,"Toad King":1.75,"Rat Tide":2.33,"Spore Mines":1.73,"Miasma Rings":1.48,"Serpent Garden":2.11,"The Great Contagion":1.34,"Fate's Coin":1.42,"Dead Hand":1.74,"Six-Gun Waltz":1.05,"Tumbleweed Run":1.56,"Cactus Trap":1.69,"High Noon":1.28,"Powder Keg":1.65,"Ricochet Disc":2.27,"Bullet Carousel":1.27,"Toy Tank Parade":1.63,"Rocket Jump":1.33,"Arsenal Overture":1.26,"Cathedral Bell":1.67,"Dove Procession":1.79,"Halo Return":2.69,"Dawn Lighthouse":1.46,"Gate of Heaven":1.4,"Mind Blast":1.16,"Whisper Candles":1.89,"Raven Feathers":1.63,"Eclipse Rings":1.24,"Grasping Dark":1.39,"Total Eclipse":1.61,"Portcullis Drop":1.48,"Knights of Stone":1.8,"Bastion Break":1.51,"Rampart Rings":1.57,"The Eternal City":2.1,"Skyfall Lance":1.03,"Cavalry Call":1.36,"Homebound Shield":1.43,"Threefold Charge":1.32,"Lance Windmill":0.88,"Thousand Lances":1.42,"Acorn of Ages":2.12,"Deer Procession":2.68,"Petal Rings":2.1,"Sunflower Watch":1.88,"Seedlings":2.73,"World Tree":1.56,"Bear Pounce":1.15,"Wolf Stampede":1.49,"Totem Fall":1.25,"Thorn Road":1.17,"Hunter Axe":1.41,"Spirit of the Wild":2.25,"Golden Flask":1.33,"Bubble Rings":1.75,"Transmute Road":1.84,"Unstable Vials":1.74,"The Red Stone":1.45,"The Big One":1.5,"Blast Jump":1.47,"Firecracker Rings":1.5,"Cluster Mines":1.62,"Wind-up March":1.62,"Fireworks Finale":1.78,"Clocktower Drop":1.14,"Pendulum Return":1.78,"Ripple of Hours":1.32,"Sweeping Hands":1.2,"Sand Garden":0.6,"Twelve O'Clock":1.7,"Yesterday's Leap":1.82,"Time Bombs":1.82,"Broken Timeline":1.92,"Echo Rings":1.7,"Paradox Cube":1.67,"Timeline Collapse":1.98,"Chandelier Drop":2.43,"Waltz Rings":2.21,"Violin Return":3,"String Section":2.46,"Grand Symphony":1.93,"Amp Drop":1.28,"Crowd Surfer":1.12,"Guitar Toss":1.75,"Spotlight Riot":1.04,"Amp Avenue":1.55,"World Tour":1.72,"Skull Comet":1.13,"Bone Legion":1.63,"Coffin Garden":1.51,"Graveyard Frost":1.32,"Soul Lighthouse":1.07,"Throne of Bones":2.25,"Returning Scythe":1.11,"Death Dive":0.92,"Lost Lanterns":1.06,"Reaping Wheel":0.78,"Grasping Graves":0.97,"Harvest Moon":1.54,"Sword of Judgement":1.1,"Lion Charge":1.72,"Sanctuary Rings":1.34,"Hammer of Oath":1.63,"Wings of Oath":1.46,"The Final Oath":1.49,"Crimson Fan":1.58,"Phantom Return":1.91,"Moonfall":1.51,"Blade Carousel":1.16,"Red Leap":1.49,"A Hundred Moons":1.46,"Crane Drop":1.15,"Robot Parade":1.42,"Gear Discus":1.33,"Proximity Bots":1.29,"Instant Tower":0.64,"Mega Factory":2.15,"Prism Carousel":1.15,"Orbital Drop":1.03,"Neon Pulse":1.33,"Light Disc":2.13,"Hologram Riders":1.66,"Satellite Opera":1.42,"Rocket Fist":1.78,"Piston Leap":1.37,"Overheat Rings":1.37,"Scrap Mines":1.73,"Crank Cannon":0.88,"Mecha Meltdown":1.72,"Thunder Hammer":1.35,"Arc Saw":2.1,"Volt Stampede":1.73,"Volt Wheel":1.23,"Storm Step":1.6,"King of Thunder":1.86};
  for (const k in L) L[k].forEach((a, i) => a.forEach((s, j) => { if (BL[s.nm]) s.p = +(s.p * BL[s.nm]).toFixed(2); s.vid = 17 + i * 6 + j; s.nw = 1; CLASSES[k].br[i].s.push(s); }));
})();/*>V51*/
// ================= ชุด หมวก อาวุธประจำสายจุติ (ได้ตอนจุติ) =================
// w = [ชื่ออาวุธ, สี, สีรอง, เนื้อ, ลวดลาย, ขั้นทรง v หรือ null, ทรงพิเศษ f หรือ null, ของประดับ dc]
const RBS = {
  ninja: [
    { o: 'Red Fang Shozoku', od: 'ปีกมังกรข้างเดียวก็พอ อีกข้างเอาไว้ซ่อนมีด', h: 'Red Fang Hood', hd: 'มังกรบนหน้าผากกะพริบตาให้เฉพาะคนที่จะโดนฟัน', out: { b: 'dasn', c1: '#1a1420', c2: '#ff4a6a', c3: '#4a1a2c', cape: '#8a1a34', bk: 'drgcoil' }, hk: 'rb_dasn', w: ['Fang of the Red Dragon', '#ff4a6a', '#ffd06a', '#2a1a28', 'flame', 7, 1, 'flame'], tr: ['#ff4a6a', '#ffd06a', 'petal'], fx: 'flame' },
    { o: 'Regalia of Shades', od: 'ในชุดนี้มีคนอยู่หลายคน แต่ออกมาทีละคน', h: 'Crown of Shades', hd: 'หน้ากากข้าง ๆ เถียงกันว่าใครเป็นตัวจริง', out: { b: 'dlegion', c1: '#2a1f4a', c2: '#8a6bff', c3: '#1a1030', cape: '#3a2a7a', bk: 'legionb' }, hk: 'rb_dleg', w: ['Shuriken of Ten Thousand', '#8a6bff', '#c8b4ff', '#2a1f4a', 'star', 6, 0, 'star'], tr: ['#8a6bff', '#c8b4ff', 'spark'], fx: 'star' }],
  dread: [
    { o: 'Blood Cathedral Plate', od: 'กระจกโบสถ์ตรงอกเปลี่ยนสีตามจำนวนคนที่เราช่วยไว้', h: 'Blood Crown Helm', hd: 'มงกุฎนี้ไม่ได้รับมา ต้องจ่ายทุกวัน', out: { b: 'bwarden', c1: '#7a1a2c', c2: '#ffb04a', c3: '#2a0a14', cape: '#8a1428', bk: 'bcross' }, hk: 'rb_bward', w: ['Bell of the Blood Oath', '#ff4a5e', '#ffb04a', '#6a1626', 'sun', 7, 1, 'sun'], tr: ['#ff4a5e', '#ffb04a', 'ember'], fx: 'flame' },
    { o: 'Abyss Slayer Plate', od: 'ครึ่งหนึ่งเป็นเกราะ อีกครึ่งเป็นสิ่งที่เกราะกันไว้', h: 'Horn of the Abyss', hd: 'เคยมีสองข้าง อีกข้างแลกกับดาบ', out: { b: 'abyssk', c1: '#2a2438', c2: '#a05aff', c3: '#120a1e', cape: '#2a1450', bk: 'abysb' }, hk: 'rb_abys', w: ['Headsman of the Eclipse', '#a05aff', '#e0c8ff', '#1b1626', 'eye', 7, 0, 'flame'], tr: ['#a05aff', '#5a2aa0', 'ember'], fx: 'void' }],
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
