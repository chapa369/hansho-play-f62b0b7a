/* ch3/assets.js — 第三話の素材対応表（すべて assets/ch3/ 以下。第一話・第二話の素材は使わない）
 *  立ち絵：assets/ch3/chars/<file>_<表情>.webp　背景：assets/ch3/bg/bg_<id>.webp　CG：assets/ch3/cg/<id>.webp
 *  企画書（design-ch3.md §17）の名前との対応は ep3-notes/asset-map.md
 */
(function (H) {
  'use strict';
  var NIGHT = 'brightness(.42) saturate(.55) hue-rotate(195deg)';
  var DUSK = 'brightness(.72) saturate(.8) sepia(.15)';
  var C = 'ch3/chars/';
  function ch(name, file, faces, crop, extra) {
    var o = { name: name, dir: C, file: file, faces: faces, crop: crop, voice: 'mid' };
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }
  H.chapter('ch3', {
    /* courtSlide：法廷で話者の席へカメラを横スライド／objectionStop：正解でBGMを止める／localMiss：何もない所の文言を場所ごとに毎回 */
    features: { courtSlide: true, objectionStop: true, localMiss: true, courtSeatCam: true },
    assets: {
      base: 'assets/',
      hero: 'chikage',
      hint: { label: '文吾に相談', short: '相談' },
      chars: {
        chikage: ch('千景', 'chikage', ['normal', 'objection', 'sweat', 'tsukkomi', 'sad', 'hurt'], [427, 199, 340], { full: '春日千景', seat: 'court_defense' }),
        bungo: ch('文吾', 'bungo', ['normal', 'idea', 'sad', 'shock', 'confess'], [316, 204, 340], { full: '熊谷文吾', voice: 'low' }),
        tachibana: ch('橘', 'tachibana', ['normal', 'irritated', 'shock', 'quiet'], [382, 200, 340], { full: '橘宗一郎', voice: 'low', seat: 'court_witness' }),
        kito: ch('鬼頭', 'kito', ['normal', 'angry', 'smile', 'cry', 'totonotta'], [365, 207, 340], { full: '鬼頭守', voice: 'low', seat: 'court_witness' }),
        judge: ch('裁判長', 'judge', ['normal', 'stern', 'surprised', 'fanboy'], [400, 228, 340], { full: '大庭周平', voice: 'old', seat: 'court_judge', aliases: ['大庭'] }),
        mashiba: ch('真柴', 'mashiba', ['normal', 'sharp', 'concede', 'surprised'], [382, 204, 340], { full: '真柴志乃', seat: 'court_prosecution' }),
        // すずめは2着：a_＝面会室の灰色のパーカー、b_＝法廷の藍の着物
        suzume: ch('すずめ', 'suzume', ['a_normal', 'a_laugh', 'a_down', 'b_normal', 'b_firm', 'b_cry', 'b_smile'], [265, 201, 340], { full: '白鶴亭すずめ', voice: 'high', seat: 'court_witness', scale: 0.92 }),
        kakusen: ch('鶴扇', 'kakusen', ['normal', 'laugh', 'cold', 'worried'], [305, 222, 340], { full: '白鶴亭鶴扇', voice: 'low', seat: 'court_witness' }),
        chiyo: ch('千代', 'chiyo', ['normal', 'laugh', 'angry', 'cry'], [294, 212, 340], { full: '宮地千代', voice: 'old', seat: 'court_witness', scale: 0.88 }),
        toru: ch('透', 'toru', ['normal', 'smile', 'tense', 'breath', 'quiet'], [366, 205, 340], { full: '沢井透', voice: 'low', seat: 'court_witness', aliases: ['沢井'] }),
        murase: ch('村瀬', 'murase', ['normal', 'laugh', 'sad', 'surprised'], [307, 215, 340], { full: '村瀬喜代治', voice: 'old', seat: 'court_witness', scale: 0.9 }),
        chidori: ch('千鳥', 'chidori', ['normal', 'laugh', 'sheepish', 'serious'], [275, 198, 340], { full: '若竹千鳥', voice: 'high', seat: 'court_witness' }),
        koga: ch('古賀', 'koga', ['normal', 'proud', 'ashamed', 'shock'], [274, 211, 340], { full: '古賀鉄平', seat: 'court_witness' }),
        suzu: ch('すず', 'suzu', ['normal'], [218, 206, 340], { full: '月岡すず' }),
        yagi: ch('八木', 'yagi', ['normal'], [358, 214, 340], { full: '八木善吉', voice: 'old' })
      },
      bgs: {
        black: { color: '#000' },
        white: { color: '#f4f2ec' },
        office: { file: 'ch3/bg/bg_office.webp', name: '春日法律事務所' },
        office_night: { file: 'ch3/bg/bg_office.webp', filter: NIGHT, name: '春日法律事務所（夜）' },
        detention: { file: 'ch3/bg/bg_detention.webp', name: '霞ヶ丘署・面会室', overlays: [
          { text: '面会の注意\n一、差し入れは係官を通すこと\n一、仕切り板に触れないこと\n一、面会は20分以内', x: 17, y: 15, w: 13, size: 10, color: '#2c3036', font: 'serif' }
        ] },
        front: { file: 'ch3/bg/bg_front.webp', name: '霞座' },
        front_night: { file: 'ch3/bg/bg_front.webp', filter: NIGHT, name: '霞座（夜）' },
        alley: { file: 'ch3/bg/bg_alley.webp', name: '霞座・裏の路地' },
        alley_night: { file: 'ch3/bg/bg_alley.webp', filter: NIGHT, name: '霞座・裏の路地（夜）' },
        stairs: { file: 'ch3/bg/bg_stairs.webp', name: '非常階段・3階の踊り場' },
        stairs_night: { file: 'ch3/bg/bg_stairs.webp', filter: 'brightness(.4) saturate(.5) hue-rotate(200deg)', name: '非常階段（夜）' },
        oobeya: { file: 'ch3/bg/bg_oobeya.webp', name: '楽屋・大部屋', overlays: [
          { text: '4月11日　夜席\n16:50　一番太鼓\n18:30　披露口上\n20:10　トリ　鶴扇\n20:50　追い出し　小野寺\n21:00　鏡開き', x: 6, y: 7, w: 24, size: 12, color: '#2a1d12', font: 'serif', style: 'line-height:1.5;' }
        ] },
        oku: { file: 'ch3/bg/bg_oku.webp', name: '奥の楽屋' },
        oku_dark: { file: 'ch3/bg/bg_oku.webp', filter: 'brightness(.3) saturate(.35)', name: '' },
        hayashi: { file: 'ch3/bg/bg_hayashi.webp', name: '囃子部屋' },
        kyakuseki: { file: 'ch3/bg/bg_kyakuseki.webp', name: '霞座・客席', overlays: [
          { text: '鶴扇', x: 69.6, y: 33, size: 24, color: '#1d140b', font: 'brush', vertical: true }
        ] },
        kyakuseki_dusk: { file: 'ch3/bg/bg_kyakuseki.webp', filter: DUSK, name: '霞座・客席', overlays: [
          { text: 'ちかげ', x: 69.6, y: 32, size: 20, color: '#1d140b', font: 'brush', vertical: true }
        ] },
        lobby: { file: 'ch3/bg/bg_lobby.webp', name: '霞座・ロビーと木戸', overlays: [
          { text: '白鶴亭一門\n霞座\n改装披露興行', x: 19.5, y: 8, w: 12, size: 10, color: '#3a2412', font: 'serif', style: 'text-align:center;line-height:1.4;' }
        ] },
        lobby_night: { file: 'ch3/bg/bg_lobby.webp', filter: NIGHT, name: '霞座・木戸（夜）' },
        sekitei: { file: 'ch3/bg/bg_sekitei.webp', name: '霞座・席亭室', overlays: [
          { text: '扇　游', x: 44, y: 6.5, size: 18, color: '#e9d79c', font: 'brush' }
        ] },
        yatai: { file: 'ch3/bg/bg_yatai.webp', name: 'おでんの屋台' },
        lobby_court: { file: 'ch3/bg/bg_court_lobby.webp', name: '被告人控室' },
        court_lobby: { file: 'ch3/bg/bg_court_lobby.webp', name: '裁判所' },
        corridor: { file: 'ch3/bg/bg_court_wide.webp', filter: 'brightness(.42) saturate(.5)', name: '裁判所の廊下' },
        court_wide: { file: 'ch3/bg/bg_court_wide.webp', name: '法廷' },
        court_defense: { file: 'ch3/bg/bg_court_defense.webp', name: '法廷・弁護側', fgClip: 'inset(66% 0 0 0)' },
        court_prosecution: { file: 'ch3/bg/bg_court_prosecution.webp', name: '法廷・検察側', fgClip: 'inset(73.3% 0 0 0)' },
        court_witness: { file: 'ch3/bg/bg_court_witness.webp', name: '法廷・証言台', fgClip: 'polygon(28.9% 41.4%, 70.7% 41.4%, 70.7% 100%, 28.9% 100%)', charDy: -13 },
        court_judge: { file: 'ch3/bg/bg_court_judge.webp', name: '法廷・裁判官席', fgClip: 'inset(73% 0 0 0)' }
      },
      cgs: {
        onodera: 'ch3/cg/onodera.webp',
        kagamibiraki: 'ch3/cg/kagamibiraki.webp',
        memo: 'ch3/cg/memo.webp',
        stairs_then: 'ch3/cg/stairs_then.webp',
        kouza: 'ch3/cg/kouza.webp',
        oidashi: 'ch3/cg/oidashi.webp',
        fan_back: 'ch3/cg/fan_back.webp',
        taken: 'ch3/cg/taken.webp',
        senshuraku: 'ch3/cg/senshuraku.webp'
      }
    }
  });
})(window.HANSHO);
