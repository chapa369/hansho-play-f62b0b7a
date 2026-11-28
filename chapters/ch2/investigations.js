/* ch2/investigations.js — 探偵パートの定義
 *  ホットスポット座標は背景画像（1280x720）に対する割合（%）。rect:[x,y,幅,高さ] か poly:[[x,y],...]。
 *  重なった場合は面積の小さい方が優先される。?debug=1 で範囲を表示できる。
 *  ラベル（label / enter / topics / present）はシナリオ側（scenario_*.js）にある。
 */
(function (H) {
  'use strict';

  // ---------- 場所ごとの共通部品 ----------
  var HS = {
    det: [
      { id: 'acrylic', name: 'アクリル板', rect: [28, 14, 47, 39], label: 'd1_det_acrylic' },
      { id: 'notice', name: '壁の掲示', rect: [4.5, 17.5, 12.5, 24.5], label: 'd1_det_notice' },
      { id: 'chair', name: 'パイプ椅子', poly: [[18, 56], [29, 55], [35, 70], [35, 88], [26, 95], [17, 90]], label: 'd1_det_chair' },
      { id: 'swan', name: '係官の机', rect: [74.5, 38, 15, 12], label: 'd1_det_swan' }
    ],
    terraceDay: [
      { id: 'chair', name: 'オーナー席', poly: [[61, 40], [65, 33], [72, 35], [74, 45], [71, 63], [69, 75], [52, 86], [42, 80], [43, 69], [52, 60], [59, 58]], label: 'd1_ter_chair' },
      { id: 'bottle', name: '倒れた瓶', rect: [57, 76, 18, 16], label: 'd1_ter_bottle' },
      { id: 'screen', name: '竹の衝立', rect: [28.5, 9, 23.5, 52], label: 'd1_ter_screen' },
      { id: 'bath', name: '水風呂と温度計', poly: [[0, 66], [30, 64], [42, 70], [42, 80], [20, 84], [11, 90], [0, 92]], label: 'd1_ter_bath' },
      { id: 'vending', name: '自販機', rect: [86.5, 18, 13.5, 60], label: 'd1_ter_vending' },
      { id: 'door', name: 'STAFF ONLY の扉', rect: [72.5, 12, 10.5, 56], label: 'd1_ter_door' },
      { id: 'evac', name: '避難経路図', rect: [83.2, 13.5, 5.6, 21], label: 'd1_ter_evac' },
      { id: 'sky', name: '空と街並み', rect: [0, 0, 27, 37], label: 'd1_ter_sky' },
      { id: 'bird', name: '手すりの鳥', rect: [52, 7, 6.5, 9.5], label: 'd1_ter_bird' }
    ],
    sauna: [
      { id: 'mat', name: '三段目の左端のマット', poly: [[15, 33], [41, 31], [41.5, 36], [22, 40], [15, 38.5]], label: 'd1_sau_mat' },
      { id: 'gilt', name: '金の座布団と札', rect: [39.5, 18, 17, 15], label: 'd1_sau_gilt' },
      { id: 'stove', name: 'サウナストーブ', rect: [67, 26, 25, 50], label: 'd1_sau_stove' },
      { id: 'bucket', name: '木の桶とひしゃく', rect: [44, 67, 15.5, 29], label: 'd1_sau_bucket' },
      { id: 'thermo', name: '温度計', rect: [90.5, 7.5, 6, 10.5], label: 'd1_sau_thermo' },
      { id: 'board', name: '入口の黒板', poly: [[4.5, 61], [16.5, 59], [19.5, 92], [2.5, 92]], label: 'd1_sau_board' }
    ],
    greenroomBase: [
      { id: 'mirror', name: '鏡台と整髪料', rect: [13.5, 38, 28.5, 32], label: 'd1_gr_mirror' },
      { id: 'rack', name: 'タオル掛け', rect: [38.5, 30, 27, 42], label: 'd1_gr_rack' },
      { id: 'board', name: '掲示板の貼り紙', rect: [14.5, 9, 15, 29], label: 'd1_gr_board' },
      { id: 'holder', name: '空のカードホルダー', rect: [30, 21.5, 4.2, 11.5], label: 'd1_gr_holder' },
      { id: 'kit', name: '救急箱', rect: [58.5, 53.5, 11, 19], label: 'd1_gr_kit' },
      { id: 'back', name: '裏口のドア', rect: [78, 19, 18.5, 67], label: 'd1_gr_back' },
      { id: 'front', name: 'カードリーダー付きの表のドア', rect: [0, 5, 14.5, 92], label: 'd1_gr_front' },
      { id: 'mannequin', name: '棚の上のマネキンの頭', rect: [40, 9.5, 8.5, 17], label: 'd1_gr_mannequin' }
    ]
  };
  function withLabels(list, over) {
    return list.map(function (h) { var c = {}; for (var k in h) c[k] = h[k]; if (over[h.id]) c.label = over[h.id]; return c; });
  }

  H.chapter('ch2', {
    common: {
      presentDefault: 'common_present_default',
      hintDefault: 'common_hint_default',
      miss: [
        '千景> ……ここには、何もない。',
        '文吾> そこは俺も見た。何もなかったよ。',
        '千景> 埃がひとつ。それだけ。',
        '文吾> 腹が減ってくると、何でも手がかりに見えてくるもんだ。',
        '（扇で掌を叩く）……違う。ここじゃない。',
        '文吾> 焦ると、見えるもんも見えなくなる。',
        '千景> 何もない、ということがわかった。それも一歩です。',
        '文吾> 千景。そこは壁だ。\n千景> 知っています。'
      ]
    },

    investigations: {
      /* ================= 探偵パート 1日目 ================= */
      day1: {
        start: 'detention',
        bgm: 'invest',
        exit: { name: '事務所へ戻る（1日目を終える）', to: 'day1_end' },
        ready: {
          cond: {
            evidence: ['autopsy', 'towel', 'photo', 'hat', 'scrap', 'milk', 'vending_log', 'map', 'stool_notice', 'face_towel', 'ban_notice'],
            flags: ['habit_wring', 'hat_rule', 'name_origin', 'kai_alibi', 'kit_seen', 'gel_seen', 'shrine_blocked', 'yagi_lefthand', 'front_door_seen', 'back_door_seen']
          },
          label: 'd1_ready'
        },
        hints: [
          { unless: { flags: ['habit_wring'] }, label: 'd1_hint_habit' },
          { unless: { evidence: ['autopsy', 'towel', 'hat', 'scrap', 'face_towel'] }, label: 'd1_hint_kito' },
          { unless: { evidence: ['photo', 'milk', 'vending_log', 'map'] }, label: 'd1_hint_terrace' },
          { unless: { flags: ['hat_rule', 'yagi_lefthand'], evidence: ['ban_notice'] }, label: 'd1_hint_yagi' },
          { unless: { flags: ['name_origin'] }, label: 'd1_hint_name' },
          { unless: { evidence: ['stool_notice'], flags: ['kit_seen', 'gel_seen', 'shrine_blocked', 'kai_alibi', 'front_door_seen', 'back_door_seen'] }, label: 'd1_hint_greenroom' }
        ],
        hintDone: 'd1_hint_done',
        locations: {
          detention: {
            name: '留置所・面会室', bg: 'detention', enter: 'd1_det_enter', moves: ['terrace', 'sauna', 'greenroom'],
            person: { id: 'konatsu', face: 'timid', faceIf: [{ cond: { flags: ['stageface'] }, face: 'towel' }] },
            hotspots: HS.det,
            topics: [
              { id: 'night', title: '事件の夜', label: 'd1_t_night' },
              { id: 'zero', title: '零点と言われて', label: 'd1_t_zero' },
              { id: 'after', title: '21時18分のあと', label: 'd1_t_after' },
              { id: 'towel', title: 'タオルのこと', label: 'd1_t_towel' },
              { id: 'gondo', title: '会長のこと', label: 'd1_t_gondo' },
              { id: 'master', title: '師匠のこと', label: 'd1_t_master' }
            ],
            present: { default: 'd1_pk_default', map: {
              face_towel: 'd1_pk_facetowel', towel: 'd1_pk_towel', scrap: 'd1_pk_scrap', hat: 'd1_pk_hat', badge: 'd1_pk_badge',
              pf_kai: 'd1_pk_kai', milk: 'd1_pk_milk', pf_yagi: 'd1_pk_yagi', pf_miwa: 'd1_pk_miwa' } },
            miss: ['千景> 係官と目が合った。会釈を返す。']
          },
          terrace: {
            name: '天守・外気浴テラス', bg: 'terrace_day', enter: 'd1_ter_enter', moves: ['detention', 'sauna', 'greenroom'],
            person: { id: 'kito', face: 'normal' },
            hotspots: HS.terraceDay,
            topics: [
              { id: 'case', title: '事件の概要', label: 'd1_k_case' },
              { id: 'victim', title: '被害者', label: 'd1_k_victim' },
              { id: 'scrap', title: '握っていた紙片', label: 'd1_k_scrap' },
              { id: 'bath', title: '水風呂', label: 'd1_k_bath' },
              { id: 'self', title: '鬼頭のこと', label: 'd1_k_self' },
              { id: 'gold', title: 'タオルの金色の粒', label: 'd1_k_gold', cond: { evidence: ['towel'] } }
            ],
            present: { default: 'd1_kp_default', map: {
              hat: 'd1_kp_hat', scrap: 'd1_kp_scrap', milk: 'd1_kp_milk', pf_konatsu: 'd1_kp_konatsu', pf_kai: 'd1_kp_kai',
              towel: 'd1_kp_towel', ban_notice: 'd1_kp_ban', pf_yagi: 'd1_kp_yagi', pf_miwa: 'd1_kp_miwa', badge: 'd1_kp_badge' } },
            miss: ['千景> 冷たい風。手袋を持ってくるべきだった。']
          },
          sauna: {
            name: '天守サウナ室', bg: 'sauna', enter: 'd1_sau_enter', moves: ['detention', 'terrace', 'greenroom'],
            person: { id: 'yagi', face: 'normal' },
            hotspots: HS.sauna,
            topics: [
              { id: 'night', title: '事件の夜', label: 'd1_y_night' },
              { id: 'gondo', title: '会長', label: 'd1_y_gondo' },
              { id: 'debut', title: '初舞台', label: 'd1_y_debut' },
              { id: 'self', title: '八木のこと', label: 'd1_y_self' },
              { id: 'feud', title: '会長との確執', label: 'd1_y_feud' },
              { id: 'mat', title: 'そのマット', label: 'd1_y_mat', cond: { visited: ['sauna:mat'] } }
            ],
            present: { default: 'd1_yp_default', map: {
              hat: 'd1_yp_hat', scrap: 'd1_yp_scrap', towel: 'd1_yp_towel', pf_kai: 'd1_yp_kai', ban_notice: 'd1_yp_ban',
              pf_konatsu: 'd1_yp_konatsu', milk: 'd1_yp_milk' } },
            miss: ['千景> 檜の匂い。火が入っていなくても、これだけは残っている。']
          },
          greenroom: {
            name: '熱波師控室', bg: 'greenroom', enter: 'd1_gr_enter', moves: ['detention', 'terrace', 'sauna'],
            person: { id: 'kai', face: 'normal' },
            hotspots: [{ id: 'shrine', name: '神棚', rect: [61, 1, 17, 25], label: 'd1_gr_shrine' }].concat(HS.greenroomBase),
            topics: [
              { id: 'konatsu', title: 'つむじのこと', label: 'd1_kai_konatsu' },
              { id: 'night', title: 'あの夜のこと', label: 'd1_kai_night' },
              { id: 'gondo', title: '会長', label: 'd1_kai_gondo' },
              { id: 'wind', title: '熱波とは', label: 'd1_kai_wind' },
              { id: 'past', title: '旅芝居の頃', label: 'd1_kai_past', cond: { visited: ['greenroom:mirror'] } }
            ],
            present: { default: 'd1_kaip_default', map: {
              scrap: 'd1_kaip_scrap', towel: 'd1_kaip_towel', hat: 'd1_kaip_hat', stool_notice: 'd1_kaip_stool',
              pf_konatsu: 'd1_kaip_konatsu', face_towel: 'd1_kaip_facetowel', pf_yagi: 'd1_kaip_yagi', pf_miwa: 'd1_kaip_miwa' } },
            miss: ['千景> 整髪料の匂いが強い。舞台裏の匂いだ。']
          }
        }
      },

      /* ================= 探偵パート 2日目 ================= */
      day2: {
        start: 'detention2',
        bgm: 'invest',
        exit: { name: '事務所へ戻る（明日の法廷へ）', to: 'day2_end' },
        ready: {
          cond: {
            evidence: ['staff_log', 'sling', 'hairpin', 'well_mark', 'well_notice', 'uchiwa', 'card_ledger', 'camera_log', 'water_log'],
            flags: ['scrap_updated', 'tachibana_talk', 'miwa_cleared', 'yagi_finger', 'yagi_cleared', 'sling_gold']
          },
          label: 'd2_ready'
        },
        events: [
          { id: 'tachibana', at: 'terrace2', cond: { flags: ['pump_entered'] }, label: 'd2_tachibana' }
        ],
        hints: [
          { unless: { flags: ['staff_door_open'], evidence: ['staff_log'] }, label: 'd2_hint_kito' },
          { unless: { flags: ['scrap_updated'] }, label: 'd2_hint_scrap' },
          { unless: { evidence: ['sling', 'hairpin', 'well_mark', 'well_notice'], flags: ['sling_gold'] }, label: 'd2_hint_pump' },
          { unless: { flags: ['tachibana_talk'] }, label: 'd2_hint_terrace' },
          { unless: { evidence: ['uchiwa'] }, label: 'd2_hint_shrine' },
          { unless: { flags: ['miwa_cleared'], evidence: ['card_ledger', 'camera_log', 'water_log'] }, label: 'd2_hint_miwa' },
          { unless: { flags: ['yagi_cleared', 'yagi_finger'] }, label: 'd2_hint_yagi' }
        ],
        hintDone: 'd2_hint_done',
        locations: {
          detention2: {
            name: '留置所・面会室', bg: 'detention', enter: 'd2_det_enter', moves: ['terrace2', 'greenroom2', 'sauna2', 'manager'],
            person: { id: 'konatsu', face: 'timid' },
            hotspots: withLabels(HS.det, { swan: 'd2_det_turtle', acrylic: 'd2_det_acrylic' }),
            topics: [
              { id: 'confess', title: '自白のこと', label: 'd2_t_confess' },
              { id: 'after', title: '21時18分のあと', label: 'd2_t_after' }
            ],
            present: { default: 'd2_pk_default', map: {
              hairpin: 'd2_pk_hairpin', sling: 'd2_pk_sling', well_mark: 'd2_pk_well', face_towel: 'd2_pk_facetowel', uchiwa: 'd2_pk_uchiwa', pf_kai: 'd2_pk_kai' } },
            miss: ['千景> 係官が、目だけでこちらを気づかっている。']
          },
          terrace2: {
            name: '天守・外気浴テラス', bg: 'terrace_day', enter: 'd2_ter_enter', moves: ['detention2', 'pumproom', 'greenroom2', 'sauna2', 'manager'],
            person: { id: 'kito', face: 'normal' },
            hotspots: withLabels(HS.terraceDay, { door: 'd2_ter_door' }),
            topics: [
              { id: 'scrap', title: '紙片の鑑定結果', label: 'd2_k_scrap' },
              { id: 'staff', title: 'スタッフ扉の記録', label: 'd2_k_staff' },
              { id: 'kito', title: '昨日の法廷', label: 'd2_k_court' }
            ],
            present: { default: 'd1_kp_default', map: {
              staff_log: 'd2_kp_staff', sling: 'd2_kp_sling', uchiwa: 'd2_kp_uchiwa', hat: 'd1_kp_hat', milk: 'd1_kp_milk', card_ledger: 'd2_kp_ledger' } },
            miss: ['千景> 規制線のテープが、風で鳴っている。']
          },
          pumproom: {
            name: '井戸ポンプ室', bg: 'pumproom', enter: 'd2_pump_enter', moves: ['terrace2', 'greenroom2'], cond: { flags: ['staff_door_open'] },
            hotspots: [
              { id: 'well', name: '石の井戸', poly: [[34.5, 59], [42, 55.5], [60, 55.5], [68, 60], [67, 80], [56, 84], [44, 84], [35, 79]], label: 'd2_pu_well' },
              { id: 'pump', name: '手押しポンプ', poly: [[65.5, 45], [71, 30], [77, 31], [89, 45], [89, 49], [80, 49], [78, 68], [70, 68], [70, 50], [65.5, 50]], label: 'd2_pu_pump' },
              { id: 'sling', name: 'ポンプの裏の隙間', rect: [80, 81, 16, 15], label: 'd2_pu_sling' },
              { id: 'poster', name: '壁の張り紙', rect: [26, 14, 7, 21], label: 'd2_pu_poster' },
              { id: 'hairpin', name: '床の水色のもの', rect: [24.5, 86, 9, 9.5], label: 'd2_pu_hairpin' },
              { id: 'door', name: '細く開いた扉', rect: [5, 3, 19, 78], label: 'd2_pu_door' },
              { id: 'nail', name: '壁の釘と丸い跡', rect: [70, 4, 11.5, 21], label: 'd2_pu_nail' },
              { id: 'bulb', name: '裸電球', rect: [52.5, 1, 6, 10], label: 'd2_pu_bulb' }
            ],
            miss: ['千景> 水の音だけがする。……泣くには、いい場所だ。']
          },
          greenroom2: {
            name: '熱波師控室', bg: 'greenroom_day2', enter: 'd2_gr_enter', moves: ['terrace2', 'pumproom', 'detention2', 'sauna2', 'manager'],
            hotspots: [{ id: 'shrine', name: '神棚', rect: [61, 1, 22, 27], label: 'd2_gr_shrine' }].concat(withLabels(HS.greenroomBase, { mirror: 'd2_gr_mirror', kit: 'd2_gr_kit', holder: 'd2_gr_holder', rack: 'd2_gr_rack', board: 'd2_gr_board', back: 'd2_gr_back', front: 'd2_gr_front', mannequin: 'd2_gr_mannequin' })),
            miss: ['千景> 主のいない控室は、思ったより狭い。']
          },
          sauna2: {
            name: '天守サウナ室', bg: 'sauna', enter: 'd2_sau_enter', moves: ['terrace2', 'greenroom2', 'detention2', 'manager'],
            person: { id: 'yagi', face: 'normal' },
            hotspots: withLabels(HS.sauna, { bucket: 'd2_sau_bucket' }),
            topics: [
              { id: 'hand', title: '右手のこと', label: 'd2_y_hand' },
              { id: 'court', title: '昨日の証言', label: 'd2_y_court' }
            ],
            present: { default: 'd1_yp_default', map: { well_mark: 'd2_yp_well', uchiwa: 'd2_yp_uchiwa', water_log: 'd2_yp_water', hat: 'd1_yp_hat', ban_notice: 'd1_yp_ban' } },
            miss: ['千景> 檜の匂い。……八木さんは、今日も三段目の左端だ。']
          },
          manager: {
            name: '湯ノ城・支配人室', bg: 'manager', enter: 'd2_miwa_enter', moves: ['terrace2', 'greenroom2', 'detention2', 'sauna2'], cond: { flags: ['miwa_suspect'] },
            person: { id: 'miwa', face: 'normal', faceIf: [{ cond: { flags: ['miwa_cleared'] }, face: 'relieved' }] },
            hotspots: [
              { id: 'frame', name: '額の写真', rect: [8, 4.5, 23.5, 36.5], label: 'd2_mo_frame' },
              { id: 'lamp', name: '壁の灯り', rect: [39.5, 14.5, 5.5, 13], label: 'd2_mo_lamp' },
              { id: 'plant', name: 'ゴムの木', rect: [49, 16, 16, 46], label: 'd2_mo_plant' },
              { id: 'window', name: '窓', rect: [70, 0, 30, 60], label: 'd2_mo_window' },
              { id: 'sofa', name: '黒革のソファ', rect: [0, 58.5, 31, 26], label: 'd2_mo_sofa' },
              { id: 'table', name: 'ガラスのローテーブル', poly: [[5, 90.5], [28, 82.5], [37, 85], [37, 97], [12, 100], [5, 97]], label: 'd2_mo_table' },
              { id: 'desk', name: '執務机', poly: [[32.5, 64], [50, 62], [82.5, 69], [81, 100], [34, 100]], label: 'd2_mo_desk' },
              { id: 'papers', name: '書類と帳簿の束', rect: [36.5, 57.5, 27, 13.5], label: 'd2_mo_papers' },
              { id: 'ledger', name: 'トレーの帳簿', rect: [58, 67, 11, 8], label: 'd2_mo_ledger' },
              { id: 'pens', name: 'ペン立て', rect: [68.5, 63.5, 5.5, 9.5], label: 'd2_mo_pens' },
              { id: 'chair', name: '黒い椅子', rect: [63.5, 49.5, 11.5, 15], label: 'd2_mo_chair' }
            ],
            topics: [
              { id: 'motive', title: '手帳の「交代」', label: 'd2_m_motive' },
              { id: 'card', title: '支配人用カード', label: 'd2_m_card' },
              { id: 'front', title: '21時から21時40分', label: 'd2_m_front' },
              { id: 'water', title: '水風呂の記録', label: 'd2_m_water' }
            ],
            present: { default: 'd2_mp_default', map: { staff_log: 'd2_mp_staff', vending_log: 'd2_mp_vending', card_ledger: 'd2_mp_ledger', ban_notice: 'd2_mp_ban' } },
            miss: ['千景> 片づいた部屋。書類の角まで、きちんと揃っている。']
          }
        }
      }
    }
  });
})(window.HANSHO);
