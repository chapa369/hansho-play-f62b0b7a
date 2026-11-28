/* ch2/assets.js — 第二話の素材対応表
 *  chars : ゲーム内の人物ID → 立ち絵ファイル（assets/chars/<file>_<表情>.webp）
 *          seat = 法廷で話すときに切り替わる背景ID / crop = 人物ファイル用の顔の切り抜き [中心x, 中心y, 一辺]（元画像px）
 *  bgs   : 背景ID → ファイル（assets/ からの相対）。overlays = 画像の上に重ねて描く文字（割合座標）。fgClip = 机など手前に出す部分
 *  cgs   : CG ID → ファイル
 *  章専用の素材は base を 'assets/ch2/' にするか、file に 'ch2/…' と書けば分けて置ける。
 */
(function (H) {
  'use strict';
  H.chapter('ch2', {
    assets: {
      base: 'assets/',
      hero: 'chikage',
      chars: {
        chikage: { name: '千景', full: '春日千景', file: 'tsukasa', voice: 'mid', seat: 'court_defense', crop: [370, 300, 340],
          faces: ['normal', 'objection', 'sweat', 'tsukkomi'] },
        bungo: { name: '文吾', full: '熊谷文吾', file: 'bon', voice: 'low', scale: 1.0, crop: [430, 260, 390],
          faces: ['normal', 'idea', 'sad', 'shock'] },
        tachibana: { name: '橘', full: '橘宗一郎', file: 'rei', voice: 'low', seat: 'court_prosecution', crop: [420, 210, 350],
          faces: ['normal', 'score', 'irritated', 'shock'] },
        kito: { name: '鬼頭', full: '鬼頭守', file: 'kitou', voice: 'low', seat: 'court_witness', crop: [400, 250, 400],
          faces: ['normal', 'cry', 'angry', 'totonotta'] },
        judge: { name: '裁判長', full: '大庭周平', file: 'judge', voice: 'old', seat: 'court_judge', aliases: ['大庭'], crop: [400, 270, 380],
          faces: ['normal', 'surprised', 'stern', 'fanboy'] },
        konatsu: { name: 'つむじ', full: '早瀬小夏（つむじ）', file: 'tsumuji', voice: 'high', seat: 'court_witness', aliases: ['小夏'], scale: 0.95, crop: [270, 300, 380],
          suspectFace: 'timid', faces: ['timid', 'towel', 'cry', 'shock'] },
        kai: { name: '櫂', full: '矢代櫂', file: 'typhoon', voice: 'mid', seat: 'court_witness', crop: [430, 240, 400],
          faces: ['normal', 'sweat', 'serious', 'breakdown', 'sad'] },
        yagi: { name: '八木', full: '八木善吉', file: 'genji', voice: 'old', seat: 'court_witness', crop: [380, 230, 370],
          faces: ['normal', 'angry', 'smug', 'sad'] },
        miwa: { name: '三輪', full: '三輪恭子', file: 'miwa', voice: 'high', seat: 'court_witness', crop: [285, 250, 360],
          faces: ['normal', 'nervous', 'angry', 'relieved'] }
      },
      bgs: {
        black: { color: '#000' },
        white: { color: '#f4f2ec' },
        office: { file: 'bg/bg_office.webp', name: '春日法律事務所', overlays: [
          { text: '水は週に一度\n文吾', x: 10.9, y: 86.2, size: 9, color: '#3a2c1c', vertical: true, rotate: -6, font: 'serif' }
        ] },
        office_night: { file: 'bg/bg_office.webp', filter: 'brightness(.42) saturate(.55) hue-rotate(195deg)', name: '春日法律事務所（夜）' },
        detention: { file: 'bg/bg_detention.webp', name: '留置所・面会室', overlays: [
          { text: '面会の注意\n一、差し入れは係官を通すこと\n一、仕切り板に触れないこと\n一、面会は二十分以内', x: 5.9, y: 20.5, w: 10.4, size: 11, color: '#2c3036', font: 'serif' }
        ] },
        terrace: { file: 'bg/bg_terrace.webp', name: '天守・外気浴テラス（夜）', overlays: [
          { text: 'STAFF ONLY', x: 74.6, y: 15.4, w: 5.4, size: 11, cls: 'sign' }
        ] },
        terrace_day: { file: 'bg/bg_terrace_day.webp', name: '天守・外気浴テラス', overlays: [
          { text: 'STAFF ONLY', x: 74.6, y: 15.4, w: 5.4, size: 11, cls: 'sign' },
          { text: '避難経路図', x: 84.0, y: 15.0, size: 9, color: '#3a3020', font: 'serif' }
        ] },
        sauna: { file: 'bg/bg_sauna.webp', name: '天守サウナ室', overlays: [
          { text: '本日 21:00\n天守アウフグース\n熱波師\n[r]櫂[/r] → つむじ', x: 6.4, y: 64.5, w: 10.5, size: 15, cls: 'chalk', rotate: -2 },
          { text: '八木', x: 22.6, y: 32.2, size: 17, color: '#1d140b', font: 'brush', rotate: -4, opacity: .85 },
          { text: '御\n席', x: 50.9, y: 20.2, w: 4.3, h: 8.6, size: 15, cls: 'gilt' }
        ] },
        greenroom: { file: 'bg/bg_greenroom.webp', name: '熱波師控室', overlays: [
          { text: 'お知らせ\n踏み台\n撤去', x: 16.9, y: 14.6, w: 4.3, size: 10, cls: 'paperlabel', font: 'serif', style: 'background:rgba(232,222,196,.92);text-align:center;line-height:1.3;padding:.3em .1em;' },
          { text: '支配人室', x: 30.6, y: 22.5, w: 3.0, h: 9.5, size: 8, cls: 'holder' }
        ] },
        greenroom_day2: { file: 'bg/bg_greenroom_day2.webp', name: '熱波師控室', overlays: [
          { text: 'お知らせ\n踏み台\n撤去', x: 16.9, y: 14.6, w: 4.3, size: 10, cls: 'paperlabel', font: 'serif', style: 'background:rgba(232,222,196,.92);text-align:center;line-height:1.3;padding:.3em .1em;' },
          { text: '支配人室', x: 30.6, y: 22.5, w: 3.0, h: 9.5, size: 8, cls: 'holder' },
          { text: '病院へ行きます。\nつむじを、どうか\nよろしく。　――櫂', x: 18.8, y: 44, w: 10.5, size: 10.5, color: '#7a1c18', font: 'serif', rotate: -3 }
        ] },
        pumproom: { file: 'bg/bg_pumproom.webp', name: '井戸ポンプ室', overlays: [
          { text: 'お知らせ\n2月20日\n井戸埋め\n立て工事\n権藤湯\nグループ', x: 26.8, y: 16, w: 5.4, size: 10, cls: 'paperlabel', font: 'serif', style: 'background:rgba(214,205,182,.9);text-align:center;line-height:1.3;' },
          { text: 'つむじ湯　井戸　昭和三十二年', x: 41.5, y: 71.5, size: 15, cls: 'engrave', rotate: 1 }
        ] },
        manager: { file: 'bg/bg_manager.webp', name: '湯ノ城・支配人室' },
        lobby: { file: 'bg/bg_court_lobby.webp', name: '被告人控室' },
        corridor: { file: 'bg/bg_court_wide.webp', filter: 'brightness(.42) saturate(.5)', name: '裁判所の廊下' },
        court_lobby: { file: 'bg/bg_court_lobby.webp', name: '被告人控室' },
        court_wide: { file: 'bg/bg_court_wide.webp', name: '法廷' },
        court_defense: { file: 'bg/bg_court_defense.webp', name: '法廷・弁護側', fgClip: 'inset(69% 0 0 0)' },
        court_prosecution: { file: 'bg/bg_court_prosecution.webp', name: '法廷・検察側', fgClip: 'inset(74% 0 0 0)' },
        court_witness: { file: 'bg/bg_court_witness.webp', name: '法廷・証言台', fgClip: 'polygon(29% 45%, 70.5% 45%, 70.5% 100%, 29% 100%)', charDy: -6 },
        court_judge: { file: 'bg/bg_court_judge.webp', name: '法廷・裁判官席', fgClip: 'inset(72% 0 0 0)' },
        pump_dark: { file: 'bg/bg_pumproom.webp', filter: 'brightness(.35) saturate(.4)', name: '' },
        well_water: { file: 'bg/bg_pumproom.webp', filter: 'brightness(.5) blur(2px) hue-rotate(10deg)', name: '' }
      },
      cgs: { fan_back: 'cg/fan_back.webp', key_visual: 'cg/key_visual.webp', victim: 'cg/victim_shishido.webp' }
    }
  });
})(window.HANSHO);
