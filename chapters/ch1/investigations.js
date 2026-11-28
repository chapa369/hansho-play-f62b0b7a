/* ch1/investigations.js — 第一話の探偵パート
 *  mensetsu : 霞ヶ丘署・面会室（すず）
 *  day1     : 月白堂 → 商店街・丸屋の前 → 丸屋・帳場 → 蔵の一階 →（神社）
 *  day2     : 駅裏の待機所 → 月白堂の裏口 → 蔵の二階 / 面会室 / 通夜 → 月白堂（夜）
 *  座標は背景画像（1280x720）に対する割合（%）。背景が差し替わったら ?debug=1 で合わせ直す。
 */
(function (H) {
  'use strict';
  H.chapter('ch1', {
    common: {
      presentDefault: 'common_present_default',
      hintDefault: 'common_hint_default',
      miss: [
        '千景> ……ここには、何もない。',
        '治郎> ……そこは、さっき俺も見た。',
        '千景> 埃がひとつ。それだけ。',
        '治郎> ……焦げ目は、焦ると見えん。',
        '（扇で掌を叩く）……違う。ここじゃない。',
        '治郎> ……順番が違う。',
        '千景> 何もない、ということがわかった。それも一歩です。',
        '治郎> ……壁だ。\n千景> 知っています。'
      ]
    },

    investigations: {
      /* ---------- 面会室（1月16日の朝） ---------- */
      mensetsu: {
        start: 'room', bgm: null,
        exit: { name: '月白堂へ向かう', to: 'mensetsu_leave' },
        ready: { cond: { flags: ['heard_habit', 'heard_suzu_morning', 'heard_suzu_night'] }, label: 'mz_ready' },
        hints: [{ unless: { flags: ['heard_habit', 'heard_suzu_morning', 'heard_suzu_night'] }, label: 'mz_hint' }],
        hintDone: 'mz_hint_done',
        locations: {
          room: {
            name: '霞ヶ丘署・面会室', bg: 'detention', moves: [],
            person: { id: 'suzu', face: 'firm' },
            hotspots: [
              { id: 'acryl', name: 'アクリル板', rect: [28, 14, 47, 39], label: 'mz_acryl' },
              { id: 'notice', name: '面会の注意', rect: [4.5, 17.5, 12.5, 24.5], label: 'mz_notice' },
              { id: 'chair', name: 'パイプ椅子', poly: [[18, 56], [29, 55], [35, 70], [35, 88], [26, 95], [17, 90]], label: 'mz_chair' }
            ],
            topics: [
              { id: 'find', title: '見つけたときのこと', label: 'mz_t_find' },
              { id: 'key', title: '蔵の鍵', label: 'mz_t_key' },
              { id: 'night', title: 'あの晩のこと', label: 'mz_t_night' },
              { id: 'old', title: '旦那さんのこと', label: 'mz_t_old' },
              { id: 'will', title: '遺言のこと', label: 'mz_t_will' },
              { id: 'people', title: '丸屋の人たち', label: 'mz_t_people' },
              { id: 'fan', title: 'その扇子', label: 'mz_t_fan', cond: { flags: ['suzu_saw_fan'] } }
            ],
            present: { default: 'mz_p_default', map: { badge: 'mz_p_badge' } },
            miss: ['すず> ……そこ、何かあるの。\n千景> いえ。']
          }
        }
      },

      /* ---------- 探偵1日目（1月16日） ---------- */
      day1: {
        start: 'gekkaku', bgm: 'machi',
        exit: { name: '月白堂へ戻る（1日目を終える）', to: 'day1_end' },
        ready: {
          cond: {
            evidence: ['monooki_lock', 'certificate', 'order_slip', 'clock', 'lock', 'belongings', 'scene_photo', 'autopsy', 'will', 'reflector', 'jacket', 'ticket', 'donto_photo'],
            flags: ['heard_haru_sound', 'heard_haru_six', 'heard_haru_lights', 'heard_jiro_night', 'heard_konaya', 'heard_light_habit', 'heard_happi_new',
              'heard_fumi_routine', 'heard_fumi_rule', 'saw_bike']
          },
          label: 'd1_ready'
        },
        events: [
          { id: 'yota', at: 'shotengai', cond: { talked: ['shotengai:sound'] }, label: 'd1_yota_come' },
          { id: 'jacket', at: 'shotengai', cond: { visited: ['kura1:wall'] }, label: 'd1_jacket' },
          { id: 'fumi', at: 'choba', cond: { talked: ['choba:night', 'choba:lock'] }, label: 'd1_fumi_come' }
        ],
        hints: [
          { unless: { evidence: ['monooki_lock'] }, label: 'd1_hint_monooki' },
          { unless: { flags: ['heard_jiro_night'] }, label: 'd1_hint_jiro' },
          { unless: { evidence: ['certificate', 'order_slip'] }, label: 'd1_hint_slip' },
          { unless: { flags: ['heard_konaya'] }, label: 'd1_hint_konaya' },
          { unless: { talked: ['shotengai:sound', 'shotengai:six', 'shotengai:lights'], flags: ['heard_haru_sound', 'heard_haru_six', 'heard_haru_lights'], evidence: ['ticket'] }, label: 'd1_hint_haru' },
          { unless: { flags: ['saw_bike'], evidence: ['ticket'] }, cond: { flags: ['yota_came'] }, label: 'd1_hint_bike' },
          { unless: { evidence: ['reflector'] }, label: 'd1_hint_roji' },
          { unless: { evidence: ['donto_photo'] }, label: 'd1_hint_donto' },
          { unless: { evidence: ['clock'], flags: ['heard_light_habit'] }, label: 'd1_hint_clock' },
          { unless: { flags: ['heard_happi_new'] }, label: 'd1_hint_happi' },
          { unless: { flags: ['heard_fumi_routine', 'heard_fumi_rule'] }, label: 'd1_hint_fumi' },
          { unless: { evidence: ['lock', 'belongings', 'jacket', 'autopsy', 'scene_photo', 'will'] }, label: 'd1_hint_kura' }
        ],
        hintDone: 'd1_hint_done',
        locations: {
          gekkaku: {
            name: '月白堂', bg: 'gekkaku', bgm: 'machi',  enter: 'd1_gek_enter', moves: ['shotengai'],
            person: { id: 'jiro', face: 'normal' },
            hotspots: [
              { id: 'cert', name: '壁の賞状', rect: [2, 2, 18, 38], label: 'd1_gek_cert' },
              { id: 'oldlock', name: '壁に掛かった古い錠', rect: [21, 7, 10, 33], label: 'd1_gek_oldlock' },
              { id: 'window', name: '通りに面した窓', rect: [44, 17, 11, 22], label: 'd1_gek_window' },
              { id: 'slip', name: '注文控え', rect: [53, 14, 11, 20], label: 'd1_gek_slip' },
              { id: 'azuki', name: '小豆の桶', rect: [32, 38, 21, 36], label: 'd1_gek_azuki' },
              { id: 'steamer', name: '蒸し器', rect: [54, 34, 13, 15], label: 'd1_gek_steamer' },
              { id: 'kigata', name: '戸棚', rect: [53, 50, 17, 17], label: 'd1_gek_kigata' },
              { id: 'case', name: 'ガラスケース', rect: [0, 53, 44, 45], label: 'd1_gek_case' },
              { id: 'konaya', name: '作業台の打ち粉', rect: [45, 69, 22, 12], label: 'd1_gek_konaya' },
              { id: 'monooki', name: '裏口と物置', rect: [63, 15, 15, 48], label: 'd1_gek_monooki' },
              { id: 'stairs', name: '二階への階段', rect: [78, 0, 22, 72], label: 'd1_gek_stairs' }
            ],
            topics: [
              { id: 'suzu', title: 'すずさんのこと', label: 'd1_gek_t_suzu' },
              { id: 'night', title: 'あの晩のこと', label: 'd1_gek_t_night' },
              { id: 'heihachi', title: '丸屋の旦那', label: 'd1_gek_t_heihachi' },
              { id: 'fee', title: '弁護料', label: 'd1_gek_t_fee' }
            ],
            present: { default: 'd1_gek_p_default', map: { certificate: 'd1_gek_p_cert', monooki_lock: 'd1_gek_p_lock', badge: 'd1_gek_p_badge', jacket: 'd1_gek_p_jacket', reflector: 'd1_gek_p_reflector' } },
            miss: ['治郎> ……そこは、粉の通り道だ。']
          },
          shotengai: {
            name: '霞ヶ丘商店街・丸屋の前', bg: 'shotengai', bgm: 'invest',  enter: 'd1_sho_enter', moves: ['gekkaku', 'choba', 'shrine'],
            person: { id: 'haru', face: 'normal' },
            hotspots: [
              { id: 'nail', name: '丸屋の暖簾と釘', rect: [0, 10, 20, 11], label: 'd1_sho_nail' },
              { id: 'shutter', name: '丸屋のシャッター', rect: [25, 26, 9, 37], label: 'd1_sho_shutter' },
              { id: 'roji', name: '丸屋の東の路地', rect: [33, 38, 12, 16], label: 'd1_sho_roji' },
              { id: 'step', name: '路地の石段', rect: [22, 54, 16, 20], label: 'd1_sho_step' },
              { id: 'lamp', name: '街灯', rect: [60, 0, 5, 62], label: 'd1_sho_lamp' },
              { id: 'board', name: '商店街の掲示板', rect: [64, 34, 12, 30], label: 'd1_sho_board' },
              { id: 'radio', name: 'ハルの窓口とラジオ', rect: [83, 40, 15, 18], label: 'd1_sho_radio' },
              { id: 'bike', name: '陽太の自転車', rect: [41, 54, 18, 20], label: 'd1_sho_bike', cond: { flags: ['yota_came'] } }
            ],
            topics: [
              { id: 'sound', title: 'あの晩の音', label: 'd1_sho_t_sound' },
              { id: 'suzu', title: 'すずちゃん', label: 'd1_sho_t_suzu' },
              { id: 'lights', title: '丸屋の灯り', label: 'd1_sho_t_lights' },
              { id: 'six', title: '6時ごろのこと', label: 'd1_sho_t_six' },
              { id: 'kenta', title: '健太', label: 'd1_sho_t_kenta' },
              { id: 'face', title: 'あんたの顔', label: 'd1_sho_t_face', cond: { talked: ['shotengai:suzu'] } }
            ],
            present: { default: 'd1_sho_p_default', map: { reflector: 'd1_sho_p_reflector', ticket: 'd1_sho_p_ticket', jacket: 'd1_sho_p_jacket', donto_photo: 'd1_sho_p_photo', clock: 'd1_sho_p_clock' } },
            miss: ['ハル> そこはただの電柱だよ。50年前からね。']
          },
          choba: {
            name: '丸屋・帳場', bg: 'choba', bgm: 'invest',  enter: 'd1_cho_enter', moves: ['shotengai', 'kura1'],
            person: { id: 'seiji', face: 'normal' },
            hotspots: [
              { id: 'clock', name: '柱時計', rect: [1, 3, 11, 31], label: 'd1_cho_clock' },
              { id: 'switch', name: '柱のスイッチ', rect: [14, 38, 6, 16], label: 'd1_cho_switch' },
              { id: 'koshi', name: '帳場格子の裏', rect: [1, 46, 14, 14], label: 'd1_cho_koshi' },
              { id: 'desk', name: '帳場格子と机', rect: [22, 53, 18, 16], label: 'd1_cho_desk' },
              { id: 'stamp', name: '日付印', rect: [38, 52, 10, 12], label: 'd1_cho_stamp' },
              { id: 'phone', name: '黒電話', rect: [47, 48, 13, 15], label: 'd1_cho_phone' },
              { id: 'drawer', name: '帳場の引き出し', rect: [52, 64, 11, 22], label: 'd1_cho_drawer' },
              { id: 'hibachi', name: '火鉢', rect: [28, 70, 16, 20], label: 'd1_cho_hibachi' },
              { id: 'safe', name: '金庫', rect: [0, 74, 15, 26], label: 'd1_cho_safe' }
            ],
            topics: [
              { id: 'uncle', title: '伯父のこと', label: 'd1_cho_t_uncle' },
              { id: 'night', title: 'あの晩のこと', label: 'd1_cho_t_night' },
              { id: 'lock', title: '蔵の錠', label: 'd1_cho_t_lock' },
              { id: 'donto', title: 'どんど焼き', label: 'd1_cho_t_donto' },
              { id: 'will', title: '遺言', label: 'd1_cho_t_will' },
              { id: 'phone', title: '電話', label: 'd1_cho_t_phone', cond: { flags: ['seiji_phone'] } },
              { id: 'shop', title: '店のこと', label: 'd1_cho_t_shop' }
            ],
            present: { default: 'd1_cho_p_default', map: { clock: 'd1_cho_p_clock', ticket: 'd1_cho_p_ticket', donto_photo: 'd1_cho_p_photo', will: 'd1_cho_p_will', jacket: 'd1_cho_p_jacket' } },
            miss: ['誠司> あ、そこは……何もないですよ。たぶん。']
          },
          kura1: {
            name: '丸屋・蔵の一階', bg: 'kura1', bgm: 'tension',  enter: 'd1_kura_enter', moves: ['choba'],
            person: { id: 'kenta', face: 'normal' },
            hotspots: [
              { id: 'wall', name: '白い漆喰の壁', rect: [2, 4, 26, 50], label: 'd1_kura_wall' },
              { id: 'ladder', name: '梯子と跳ね戸', rect: [40, 3, 19, 82], label: 'd1_kura_ladder' },
              { id: 'bulb', name: '裸電球と引き紐', rect: [56, 0, 9, 24], label: 'd1_kura_bulb' },
              { id: 'window', name: '明かり取りの窓', rect: [76, 2, 17, 16], label: 'd1_kura_window' },
              { id: 'door', name: '土戸と錠前', rect: [74, 22, 19, 68], label: 'd1_kura_door' },
              { id: 'nagamochi', name: '長持', rect: [7, 61, 37, 26], label: 'd1_kura_nagamochi' },
              { id: 'zori', name: '床の草履', rect: [32, 76, 20, 16], label: 'd1_kura_zori' }
            ],
            topics: [
              { id: 'case', title: '捜査の状況', label: 'd1_kura_t_case' },
              { id: 'autopsy', title: '解剖', label: 'd1_kura_t_autopsy' },
              { id: 'things', title: '所持品', label: 'd1_kura_t_things' },
              { id: 'photo', title: '現場写真', label: 'd1_kura_t_photo' },
              { id: 'will', title: '遺言', label: 'd1_kura_t_will' },
              { id: 'grandma', title: 'ハルさんのこと', label: 'd1_kura_t_grandma' }
            ],
            present: { default: 'd1_kura_p_default', map: { reflector: 'd1_kura_p_reflector', monooki_lock: 'd1_kura_p_lock', clock: 'd1_kura_p_clock' } },
            miss: ['健太> そこは鑑識が全部見ました。……たぶん。']
          },
          shrine: {
            name: '霞ヶ丘神社・どんど焼きの跡', bg: 'shrine', bgm: 'yuki',  enter: 'd1_shr_enter', moves: ['shotengai'],
            hotspots: [
              { id: 'ash', name: '灰の円', rect: [35, 74, 32, 16], label: 'd1_shr_ash' },
              { id: 'notice', name: '石灯籠', rect: [64, 28, 12, 45], label: 'd1_shr_notice' },
              { id: 'ema', name: '絵馬掛け', rect: [79, 36, 17, 26], label: 'd1_shr_ema' }
            ]
          }
        }
      },

      /* ---------- 探偵2日目（1月17日・午後〜夜） ---------- */
      day2: {
        start: 'depot', bgm: 'machi',
        exit: { name: '月白堂へ戻る（明日の法廷へ）', to: 'day2_end' },
        ready: {
          cond: {
            evidence: ['watch_photo', 'app_log', 'kura_items', 'shelf_mark', 'receipt'],
            flags: ['heard_yota_story', 'called_mikuni', 'heard_will2', 'got_big_photo', 'saw_tsuya']
          },
          label: 'd2_ready'
        },
        hints: [
          { unless: { flags: ['heard_yota_story', 'called_mikuni'], evidence: ['watch_photo', 'app_log'] }, label: 'd2_hint_yota' },
          { unless: { evidence: ['kura_items', 'shelf_mark'] }, label: 'd2_hint_kura' },
          { unless: { flags: ['heard_will2'] }, label: 'd2_hint_suzu' },
          { unless: { flags: ['saw_tsuya'] }, label: 'd2_hint_tsuya' },
          { unless: { evidence: ['receipt'] }, cond: { flags: ['saw_tsuya'] }, label: 'd2_hint_receipt' },
          { unless: { flags: ['got_big_photo'] }, label: 'd2_hint_photo' }
        ],
        hintDone: 'd2_hint_done',
        locations: {
          depot: {
            name: '駅裏の配達待機所', bg: 'depot', bgm: 'machi', enter: 'd2_dep_enter', moves: ['back'],
            hotspots: [
              { id: 'vend', name: '自販機', rect: [21, 30, 15, 52], label: 'd2_dep_vend' },
              { id: 'board', name: '待機所の掲示', rect: [37, 32, 14, 24], label: 'd2_dep_board' },
              { id: 'spot', name: '丸椅子', rect: [36, 64, 12, 18], label: 'd2_dep_spot' },
              { id: 'riders', name: '配達バッグの自転車', rect: [51, 50, 22, 33], label: 'd2_dep_riders' }
            ]
          },
          back: {
            name: '月白堂の裏口', bg: 'gekkaku_back', bgm: null,  enter: 'd2_back_enter', moves: ['kura2', 'room2', 'zashiki'],
            person: { id: 'yota', face: 'ashamed' },
            hotspots: [
              { id: 'box', name: '経木の箱', rect: [22, 70, 16, 22], label: 'd2_back_box' },
              { id: 'bike', name: '陽太の自転車', rect: [56, 46, 16, 30], label: 'd2_back_bike' },
              { id: 'snow', name: '路地の雪', rect: [42, 70, 25, 18], label: 'd2_back_snow' }
            ],
            topics: [
              { id: 'watch', title: '親父さんの時計', label: 'd2_back_t_watch' },
              { id: 'evening', title: '6時前のこと', label: 'd2_back_t_evening' },
              { id: 'kura', title: '9時半すぎのこと', label: 'd2_back_t_kura' },
              { id: 'work', title: '配達のこと', label: 'd2_back_t_work' },
              { id: 'tomorrow', title: '明日の法廷', label: 'd2_back_t_tomorrow', cond: { flags: ['heard_yota_story'] } }
            ],
            present: { default: 'd2_back_p_default', map: { reflector: 'd2_back_p_reflector', ticket: 'd2_back_p_ticket', ledger: 'd2_back_p_ledger', belongings: 'd2_back_p_belongings' } },
            miss: ['陽太> そこ、俺がこないだ転んだとこっす。']
          },
          kura2: {
            name: '丸屋・蔵の二階', bg: 'kura2', bgm: 'kura',  enter: 'd2_kura_enter', moves: ['back'],
            person: { id: 'kenta', face: 'troubled' },
            hotspots: [
              { id: 'shelves', name: '棚の預かり物', rect: [0, 2, 25, 40], label: 'd2_kura_shelves' },
              { id: 'kiri', name: '棚の上の箱', rect: [44, 6, 16, 22], label: 'd2_kura_kiri' },
              { id: 'mark', name: '棚の一角', rect: [27, 44, 31, 18], label: 'd2_kura_mark' },
              { id: 'kigata', name: '下段の木箱', rect: [6, 72, 17, 17], label: 'd2_kura_kigata' },
              { id: 'hatch', name: '跳ね戸と梯子の上端', rect: [38, 70, 30, 22], label: 'd2_kura_hatch' }
            ],
            topics: [
              { id: 'items', title: '預かり物', label: 'd2_kura_t_items' },
              { id: 'record', title: '古物の台帳', label: 'd2_kura_t_record' },
              { id: 'suzu', title: 'すず姉のこと', label: 'd2_kura_t_suzu' }
            ],
            present: { default: 'd2_kura_p_default', map: { watch_photo: 'd2_kura_p_watch', ledger: 'd2_kura_p_ledger' } },
            miss: ['健太> 埃、すごいっすね。……すみません、言葉が戻りました。']
          },
          room2: {
            name: '霞ヶ丘署・面会室', bg: 'detention', enter: 'd2_room_enter', bgm: null,  moves: ['back'],
            person: { id: 'suzu', face: 'normal' },
            hotspots: [
              { id: 'acryl', name: 'アクリル板', rect: [28, 14, 47, 39], label: 'd2_room_acryl' }
            ],
            topics: [
              { id: 'kura', title: '蔵の二階', label: 'd2_room_t_kura' },
              { id: 'will', title: '遺言の続き', label: 'd2_room_t_will' },
              { id: 'key', title: '帳場の鍵', label: 'd2_room_t_key' },
              { id: 'dec', title: '12月20日', label: 'd2_room_t_dec' },
              { id: 'fumi', title: 'ふみさんの赤い字', label: 'd2_room_t_fumi' },
              { id: 'kanzashi', title: '簪', label: 'd2_room_t_kanzashi', cond: { flags: ['saw_kanzashi'] } }
            ],
            present: { default: 'd2_room_p_default', map: { kura_items: 'd2_room_p_kura', watch_photo: 'd2_room_p_watch' } },
            miss: ['すず> ……そこ、さっきも見てた。']
          },
          zashiki: {
            name: '丸屋・奥座敷（通夜）', bg: 'zashiki', bgm: null,  enter: 'd2_tsuya_enter', moves: ['back', 'gek_night'],
            cond: { evidence: ['kura_items'], flags: ['heard_will2'] },
            person: { id: 'seiji', face: 'quiet' },
            hotspots: [
              { id: 'altar', name: '仏壇と遺影', rect: [10, 4, 25, 34], label: 'd2_tsuya_altar' },
              { id: 'drawer', name: '仏壇の引き出し', rect: [12, 60, 24, 14], label: 'd2_tsuya_drawer' },
              { id: 'loupe', name: '座卓の上の箱と拡大鏡', rect: [36, 64, 28, 18], label: 'd2_tsuya_loupe' },
              { id: 'fumi', name: 'ふみ', rect: [62, 56, 20, 30], label: 'd2_tsuya_fumi' },
              { id: 'haru', name: 'ハル', rect: [0, 82, 14, 18], label: 'd2_tsuya_haru' },
              { id: 'gate', name: '窓の外', rect: [71, 0, 29, 54], label: 'd2_tsuya_gate' }
            ],
            topics: [
              { id: 'thanks', title: 'お悔やみ', label: 'd2_tsuya_t_thanks' },
              { id: 'tomorrow', title: '明日の法廷', label: 'd2_tsuya_t_tomorrow' },
              { id: 'happi', title: '法被', label: 'd2_tsuya_t_happi' }
            ],
            present: { default: 'd2_tsuya_p_default', map: { donto_photo: 'd2_tsuya_p_photo' } },
            miss: ['（ここで物音を立てるのは、やめておこう）']
          },
          gek_night: {
            name: '月白堂（夜）', bg: 'gekkaku_night', bgm: 'night',  enter: 'd2_gn_enter', moves: ['zashiki'],
            cond: { flags: ['saw_tsuya'] },
            person: { id: 'jiro', face: 'normal' },
            hotspots: [
              { id: 'azuki', name: '小豆の桶', rect: [32, 38, 21, 36], label: 'd2_gn_azuki' },
              { id: 'steamer', name: '蒸し器', rect: [54, 34, 13, 15], label: 'd2_gn_steamer' }
            ],
            topics: [
              { id: 'photo', title: '商店街だより', label: 'd2_gn_t_photo' },
              { id: 'tomorrow', title: '明日のこと', label: 'd2_gn_t_tomorrow' }
            ],
            present: { default: 'd2_gn_p_default', map: {} },
            miss: ['治郎> ……そこは、明日の粉を置く場所だ。']
          }
        }
      }
    }
  });
})(window.HANSHO);
