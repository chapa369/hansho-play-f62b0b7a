/* ch1/assets.js — 第一話の素材対応表
 *  立ち絵：assets/chars/<file>_<表情>.webp（新規の人物は差し替え待ち。無いあいだは影絵で代用される）
 *  背景・CG：assets/bg/ , assets/cg/（新規は差し替え待ち。無いあいだは場所の名前を出した仮の背景）
 *  pendingArt: true … 画像が未配置でもチェックをエラーにせず、警告で一覧を出す
 */
(function (H) {
  'use strict';
  var NIGHT = 'brightness(.42) saturate(.55) hue-rotate(195deg)';
  var DUSK = 'brightness(.72) saturate(.8) sepia(.15)';
  H.chapter('ch1', {
    features: { courtSlide: true, objectionStop: true },
    assets: {
      base: 'assets/',
      hero: 'chikage',
      pendingArt: true,
      hint: { label: '月岡さんに相談', short: '相談' },
      chars: {
        chikage: { name: '千景', full: '春日千景', file: 'tsukasa', voice: 'mid', seat: 'court_defense', crop: [370, 300, 340],
          faces: ['normal', 'objection', 'sweat', 'tsukkomi'] },
        suzu: { name: 'すず', full: '月岡すず', file: 'suzu', voice: 'mid', seat: 'court_witness', crop: [430, 260, 360],
          faces: ['normal', 'firm', 'down', 'shock', 'smile'] },
        jiro: { name: '治郎', full: '月岡治郎', file: 'jiro', voice: 'low', aliases: ['月岡'], crop: [430, 250, 400],
          faces: ['normal', 'offer', 'moved', 'angry', 'smile'] },
        seiji: { name: '誠司', full: '丸岡誠司', file: 'seiji', voice: 'mid', seat: 'court_witness', crop: [430, 250, 380],
          faces: ['normal', 'laugh', 'sweat', 'strained', 'broken', 'quiet'] },
        fumi: { name: 'ふみ', full: '針谷ふみ', file: 'fumi', voice: 'old', seat: 'court_witness', crop: [430, 230, 360],
          faces: ['normal', 'stern', 'shaken', 'cry'] },
        yota: { name: '陽太', full: '小森陽太', file: 'yota', voice: 'mid', seat: 'court_witness', crop: [430, 250, 380],
          faces: ['normal', 'angry', 'panic', 'ashamed', 'relieved'] },
        haru: { name: 'ハル', full: '福井ハル', file: 'haru', voice: 'old', seat: 'court_witness', scale: 0.9, crop: [430, 300, 380],
          faces: ['normal', 'sharp', 'angry', 'soft'] },
        kenta: { name: '健太', full: '福井健太', file: 'kenta', voice: 'mid', seat: 'court_witness', crop: [430, 230, 360],
          faces: ['normal', 'troubled', 'shock', 'firm'] },
        mashiba: { name: '真柴', full: '真柴志乃', file: 'mashiba', voice: 'mid', seat: 'court_prosecution', crop: [430, 250, 380],
          faces: ['normal', 'sharp', 'concede', 'surprised'] },
        washio: { name: '裁判長', full: '鷲尾静', file: 'washio', voice: 'old', seat: 'court_judge', aliases: ['鷲尾'], crop: [430, 250, 360],
          faces: ['normal', 'stern', 'surprised'] },
        // カメオ（既存の立ち絵）
        oba: { name: '老判事', full: '老判事', file: 'judge', voice: 'old', crop: [400, 270, 380], faces: ['normal'] },
        kito: { name: '大柄な男', full: '大柄な男', file: 'kitou', voice: 'low', crop: [400, 250, 400], faces: ['normal'] }
      },
      bgs: {
        black: { color: '#000' },
        white: { color: '#f4f2ec' },
        barassoc: { file: 'bg/bg_court_lobby.webp', filter: 'brightness(.95) saturate(.55) hue-rotate(160deg)', name: '霞ヶ丘弁護士会館・当番待機室' },
        police_hall: { file: 'bg/bg_detention.webp', filter: 'brightness(.5) saturate(.4)', name: '霞ヶ丘署・廊下' },
        detention: { file: 'bg/bg_detention.webp', name: '霞ヶ丘署・面会室', overlays: [
          { text: '面会の注意\n一、差し入れは係官を通すこと\n一、仕切り板に触れないこと\n一、面会は20分以内', x: 5.9, y: 20.5, w: 10.4, size: 11, color: '#2c3036', font: 'serif' }
        ] },
        gekkaku: { file: 'bg/bg_gekkaku.webp', name: '月白堂', overlays: [
          { text: '賞　状\n\n奨励賞\n月岡すず殿\n\n全国和菓子新人コンクール\n12月20日', x: 3.6, y: 5.6, w: 13.6, size: 11.5, color: '#3a2a16', font: 'serif', style: 'text-align:center;line-height:1.35;' }
        ] },
        gekkaku_night: { file: 'bg/bg_gekkaku.webp', filter: NIGHT, name: '月白堂（夜）', overlays: [
          { text: '賞　状\n\n奨励賞\n月岡すず殿\n\n全国和菓子新人コンクール\n12月20日', x: 3.6, y: 5.6, w: 13.6, size: 11.5, color: '#3a2a16', font: 'serif', style: 'text-align:center;line-height:1.35;' }
        ] },
        gekkaku_back: { file: 'bg/bg_gekkaku_back.webp', filter: DUSK, name: '月白堂の裏口' },
        shotengai: { file: 'bg/bg_shotengai.webp', name: '霞ヶ丘商店街・丸屋の前' },
        shotengai_night: { file: 'bg/bg_shotengai.webp', filter: NIGHT, name: '霞ヶ丘商店街（夜）' },
        choba: { file: 'bg/bg_choba.webp', name: '丸屋・帳場' },
        choba_dark: { file: 'bg/bg_choba.webp', filter: 'brightness(.12) saturate(.3)', name: '' },
        kura1: { file: 'bg/bg_kura1.webp', name: '丸屋・蔵の一階' },
        kura1_dark: { file: 'bg/bg_kura1.webp', filter: 'brightness(.25) saturate(.3)', name: '' },
        kura2: { file: 'bg/bg_kura2.webp', name: '丸屋・蔵の二階' },
        shrine: { file: 'bg/bg_shrine.webp', name: '霞ヶ丘神社・どんど焼きの跡' },
        depot: { file: 'bg/bg_depot.webp', name: '駅裏の配達待機所' },
        zashiki: { file: 'bg/bg_zashiki.webp', filter: 'brightness(.8) saturate(.75)', name: '丸屋・奥座敷（通夜）' },
        office_ch1: { file: 'bg/bg_office_ch1.webp', name: '月白堂の二階' },
        office_ch1_night: { file: 'bg/bg_office_ch1.webp', filter: NIGHT, name: '月白堂の二階（夜）' },
        lobby: { file: 'bg/bg_court_lobby.webp', name: '被告人控室' },
        court_lobby: { file: 'bg/bg_court_lobby.webp', name: '裁判所' },
        corridor: { file: 'bg/bg_court_wide.webp', filter: 'brightness(.42) saturate(.5)', name: '裁判所の廊下' },
        court_wide: { file: 'bg/bg_court_wide.webp', name: '法廷' },
        court_defense: { file: 'bg/bg_court_defense.webp', name: '法廷・弁護側', fgClip: 'inset(69% 0 0 0)' },
        court_prosecution: { file: 'bg/bg_court_prosecution.webp', name: '法廷・検察側', fgClip: 'inset(74% 0 0 0)' },
        court_witness: { file: 'bg/bg_court_witness.webp', name: '法廷・証言台', fgClip: 'polygon(29% 45%, 70.5% 45%, 70.5% 100%, 29% 100%)', charDy: -6 },
        court_judge: { file: 'bg/bg_court_judge.webp', name: '法廷・裁判官席', fgClip: 'inset(72% 0 0 0)' }
      },
      cgs: {
        heihachi: 'cg/cg_heihachi.webp',
        kura2f: 'cg/cg_kura2f.webp',
        donto: 'cg/cg_donto.webp',
        gallery: 'cg/cg_gallery_ch1.webp',
        gallery_empty: 'bg/bg_court_wide.webp',
        letter: 'cg/cg_letter.webp',
        fan_rib: 'cg/cg_fan_rib.webp'
      }
    }
  });
})(window.HANSHO);
