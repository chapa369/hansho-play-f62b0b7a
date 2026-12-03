/* ch3/investigations.js — 第三話の探偵パート（design-ch3.md §9・§10・§12）
 *  office : 事務所（4月12日の朝）
 *  day1   : 面会室 → 霞座（路地・大部屋・奥の楽屋・囃子部屋・客席・ロビー）
 *  day2   : 面会室 → 霞座（客席・ロビー・席亭室・大部屋・囃子部屋・非常階段）
 *  day2b  : 面会室（4月14日の夜）
 *  座標は背景（1280x720）に対する割合（%）。必須の物は幅12%×高さ16%以上、y＋高さ≦82、重ならない。
 *  外れの文言（miss）は features.localMiss で場所ごとに毎回出る。unless の物を調べ終えると、その行は出なくなる。
 *  相談は目標ごとに3段（ぼんやり→場所→物の名前）。下の HINTS 表から hints とラベルを組み立てる。
 */
(function (H) {
  'use strict';
  /* ---------- 相談の3段を組み立てる ---------- */
  var hintScript = [];
  function buildHints(prefix, who, targets) {
    var hints = [];
    targets.forEach(function (t) {
      var base = prefix + '_h_' + t.id;
      [3, 2, 1].forEach(function (n) {
        var h = { unless: t.unless, label: base + '_' + n };
        if (n > 1) h.cond = { flags: [base + '_' + (n - 1)] };
        hints.push(h);
        hintScript.push(':' + base + '_' + n + '\n!flag ' + base + '_' + n + '\n' + t.lv[n - 1].split('\n').map(function (l) { return /^（/.test(l) ? l : who ? who + '> ' + l : '（' + l + '）'; }).join('\n') + '\n!ret');
      });
    });
    return hints;
  }
  function miss(locId, list) { return list.map(function (m) { return m.hs ? { unless: { visited: m.hs.map(function (h) { return locId + ':' + h; }) }, text: m.text } : m.text; }); }

  var PH = '文吾（電話）';

  H.chapter('ch3', {
    common: {
      presentDefault: 'common_present_default',
      hintDefault: 'common_hint_default',
      miss: [
        '千景> ……ここには、何もない。',
        '（扇で掌を叩く）……違う。ここじゃない。',
        '千景> 何もない、ということがわかった。それも一歩です。'
      ]
    },

    investigations: {
      /* ---------- 事務所（4月12日の朝） ---------- */
      office: {
        start: 'office', bgm: 'office',
        exit: { name: '霞ヶ丘署へ向かう', to: 'of_leave' },
        ready: { cond: { evidence: ['invitation'], flags: ['heard_lastnight'] }, label: 'of_ready' },
        hints: buildHints('of', '文吾', [
          { id: 'desk', unless: { evidence: ['invitation'] }, lv: ['机の上ばっかり見てるな。……下は見たか', '机だ。引き出しが、指一本ぶん開いてる', '机の引き出し。金色の水引が、はみ出してるぞ'] },
          { id: 'talk', unless: { flags: ['heard_lastnight'] }, lv: ['……俺に、何か訊きたいことがあるんじゃないのか', '昨夜の話だ。お互い、どこにいたのか', '「昨夜のこと」を、俺に訊いてみな'] }
        ]),
        hintDone: 'of_hint_done',
        locations: {
          office: {
            name: '春日法律事務所', bg: 'office', moves: [],
            person: { id: 'bungo', face: 'normal' },
            hotspots: [
              { id: 'desk', name: '机と引き出し', rect: [17, 56, 28, 26], label: 'of_desk' },
              { id: 'photo', name: '額と写真', rect: [14, 1, 22, 31], label: 'of_photo' },
              { id: 'coat', name: 'コート掛け', rect: [51, 3, 15, 72], label: 'of_coat' },
              { id: 'window', name: '窓', rect: [74, 0, 24, 45], label: 'of_window' },
              { id: 'plant', name: '鉢植えと札', rect: [1, 63, 15, 19], label: 'of_plant' }
            ],
            topics: [
              { id: 'lastnight', title: '昨夜のこと', label: 'of_t_lastnight' },
              { id: 'sannen', title: '3年前のこと', label: 'of_t_sannen' }
            ],
            present: { default: 'of_p_default', map: { invitation: 'of_p_invite', badge: 'of_p_badge' } },
            miss: miss('office', [
              { hs: ['desk'], text: '千景> 棚の上より、手もとのほうが気になる。' },
              { hs: ['desk'], text: '文吾> 引き出しってのは、閉め忘れたやつから中身がのぞくもんだ。' },
              { text: '文吾> ……電話、鳴らないな。' },
              { text: '千景> 桜の花びら。窓に、まだ一枚。' }
            ])
          }
        }
      },

      /* ---------- 探偵1日目（4月12日） ---------- */
      day1: {
        start: 'mensetsu', bgm: null,
        exit: { name: '事務所へ戻る（1日目を終える）', to: 'd1_end' },
        ready: {
          cond: {
            evidence: ['autopsy', 'map', 'scene_photo', 'bachi', 'bachibukuro', 'choko', 'spare_bachi', 'hearing_aid', 'netacho', 'deban', 'bangumi', 'photo_kagami'],
            flags: ['heard_suzume_night', 'heard_suzume_bachi', 'saw_stairs', 'saw_ashtray', 'heard_chidori_scold', 'heard_chidori_lobby', 'heard_chiyo_bachi', 'saw_chiyo_lips',
              'saw_misu', 'saw_kamite', 'heard_toru_tori', 'heard_toru_hand', 'heard_murase_kagami', 'heard_kakusen_adlib', 'saw_oku_bolt', 'saw_toko', 'heard_kito_gaiyou']
          },
          label: 'd1_ready'
        },
        events: [
          { id: 'kakusen', at: 'lobby', cond: { flags: ['heard_murase_kagami'] }, label: 'd1_ev_kakusen' }
        ],
        hints: buildHints('d1', PH, [
          { id: 'mz', unless: { flags: ['heard_suzume_night', 'heard_suzume_bachi'] },
            lv: ['あの子、よくしゃべるが、肝心の話はまだだろう', '面会室で、あの晩の段取りを、頭から聞いてみな', '「あの夜のこと」と「小野寺の師匠」。二つとも、まだ聞いてないぞ'] },
          { id: 'alley', unless: { flags: ['saw_stairs', 'saw_ashtray'] },
            lv: ['外にも、見るもんがある', '裏の路地だ。上と、楽屋口の脇', '非常階段と、楽屋口の脇の吸い殻入れ'] },
          { id: 'oobeya', unless: { flags: ['heard_chidori_scold', 'heard_chidori_lobby'], evidence: ['netacho', 'deban'] },
            lv: ['前座の仕事場は、前座の机だ。飯を炊く人間は、釜を見る', '大部屋。左の壁と、低い机。それと紙切りの姐さんの話', '前座の机のネタ帳、壁の出番表。千鳥さんには「20時18分の小言」と「トリの間」を'] },
          { id: 'hayashi', unless: { flags: ['heard_chiyo_bachi', 'saw_chiyo_lips', 'saw_misu'], evidence: ['spare_bachi', 'hearing_aid'] },
            lv: ['箸だってな、自分の箸じゃないと飯がまずいって人がいる', '囃子部屋だ。撥のしまい場所と、婆さんの座布団の周り。御簾もな', '撥箱の棚、千代さんの煙草盆、御簾と小窓。千代さんには「源さんの撥」と「トリの間」を'] },
          { id: 'kyaku', unless: { flags: ['saw_kamite', 'heard_toru_tori', 'heard_toru_hand'] },
            lv: ['客席の側からも、楽屋を考えてみな', '客席。高座の右の壁。それと、笛の人の話', '上手の壁と出入口。透さんには「トリの間」と「右手」を'] },
          { id: 'lobby', unless: { flags: ['heard_murase_kagami', 'heard_kakusen_adlib'], evidence: ['bangumi', 'photo_kagami'] },
            lv: ['木戸の爺さんは、何でも覚えてる顔をしてた', 'ロビーだ。壁に貼ってあるもんと、床の真ん中の樽', '番組のポスター、記念写真。村瀬さんには「鏡開き」を'] },
          { id: 'oku', unless: { flags: ['saw_oku_bolt', 'saw_toko', 'heard_kito_gaiyou'], evidence: ['scene_photo', 'bachi', 'bachibukuro', 'choko', 'autopsy', 'map'] },
            lv: ['……奥は、俺は入らん。だが、お前は入らなきゃならん', '奥の楽屋。四隅を見てこい。鏡台、膳、裏口、床の間', '鏡台と、膳の猪口と、裏口の閂と、床の間。鬼頭さんには「事件の概要」'] }
        ]),
        hintDone: 'd1_hint_done',
        hintRemain: 'd1_hint_remain',
        locations: {
          mensetsu: {
            name: '霞ヶ丘署・面会室', bg: 'detention', bgm: null, enter: 'mz_enter', moves: ['alley'],
            person: { id: 'suzume', face: 'a_normal' },
            hotspots: [
              { id: 'acryl', name: '仕切り板の通話穴', rect: [42, 38, 13, 18], label: 'mz_acryl' },
              { id: 'notice', name: '壁の掲示', rect: [16, 10, 15, 26], label: 'mz_notice' },
              { id: 'guard', name: '係官の机', rect: [56, 40, 34, 40], label: 'mz_guard' },
              { id: 'chair', name: 'パイプ椅子', rect: [9, 52, 20, 30], label: 'mz_chair' }
            ],
            topics: [
              { id: 'night', title: 'あの夜のこと', label: 'mz_t_night' },
              { id: 'onodera', title: '小野寺の師匠', label: 'mz_t_onodera' },
              { id: 'shimei', title: '指名の理由', label: 'mz_t_shimei' },
              { id: 'kouza', title: '高座のこと', label: 'mz_t_kouza' },
              { id: 'prints', title: '撥の指紋', label: 'mz_t_prints', cond: { talked: ['mensetsu:night'] } }
            ],
            present: { default: 'mz_p_default', map: { invitation: 'mz_p_invite', badge: 'mz_p_badge', spare_bachi: 'mz_p_spare', netacho: 'mz_p_netacho', bachi: 'mz_p_bachi' } },
            miss: ['係官> ……そちら側には、何もありませんよ。', '千景> 係官と目が合った。会釈を返す。']
          },
          alley: {
            name: '霞座・裏の路地', bg: 'alley', bgm: 'rakuya', enter: 'al_enter', moves: ['mensetsu', 'oobeya', 'lobby'], cond: { flags: ['heard_suzume_night'] },
            person: { id: 'bungo', face: 'sad' },
            hotspots: [
              { id: 'stairs', name: '非常階段', poly: [[27, 0], [64, 0], [64, 26], [49, 26], [49, 80], [27, 80]], label: 'al_stairs' },
              { id: 'backdoor', name: '奥の楽屋の裏口', rect: [13, 24, 13, 58], label: 'al_backdoor' },
              { id: 'gakuya', name: '楽屋口', rect: [49, 28, 16, 50], label: 'al_gakuya' },
              { id: 'ashtray', name: '楽屋口の脇の木箱と吸い殻入れ', rect: [66, 49, 13, 33], label: 'al_ashtray' },
              { id: 'poster', name: '塀のポスター', rect: [88, 28, 12, 20], label: 'al_poster' },
              { id: 'mouth', name: '路地の出口', rect: [80, 52, 12, 30], label: 'al_mouth' }
            ],
            topics: [
              { id: 'hairanai', title: '入らないのか', label: 'al_t_hairanai' },
              { id: 'kasumiza', title: '霞座', label: 'al_t_kasumiza' },
              { id: 'suzume', title: 'すずめ', label: 'al_t_suzume' }
            ],
            present: { default: 'al_p_default', map: { badge: 'al_p_badge', invitation: 'al_p_invite', photo_kagami: 'al_p_photo' } },
            miss: miss('alley', [
              { hs: ['stairs'], text: '千景> 足もとより、上だ。……見上げるのが、怖いだけだ。' },
              { hs: ['ashtray'], text: '千景> 楽屋口の、すぐ脇。誰かが長く立っていた気配がする。' },
              { text: '文吾> そこは、俺がさっき見た。何もない。' }
            ])
          },
          oobeya: {
            name: '楽屋・大部屋', bg: 'oobeya', bgm: 'yose', enter: 'ob_enter', moves: ['alley', 'hayashi', 'oku'],
            person: { id: 'chidori', face: 'normal' },
            hotspots: [
              { id: 'rack', name: '衣桁と着物', rect: [2, 42, 15, 40], label: 'ob_rack' },
              { id: 'deban', name: '壁の出番表', rect: [3, 2, 29, 36], label: 'ob_deban' },
              { id: 'kyodai', name: '鏡台の列', rect: [46, 45, 25, 28], label: 'ob_kyodai' },
              { id: 'desk', name: '前座の机', rect: [18, 60, 27, 22], label: 'ob_desk' },
              { id: 'pillar', name: '柱', rect: [72, 0, 13, 82], label: 'ob_pillar' },
              { id: 'cha', name: '茶箪笥', rect: [85, 37, 15, 45], label: 'ob_cha' }
            ],
            topics: [
              { id: 'scold', title: '20時18分の小言', label: 'ob_t_scold' },
              { id: 'tori', title: 'トリの間の千鳥さん', label: 'ob_t_tori' },
              { id: 'onodera', title: '小野寺さん', label: 'ob_t_onodera' },
              { id: 'nakairi', title: '中入りのこと', label: 'ob_t_nakairi' }
            ],
            present: { default: 'ob_p_default', map: { netacho: 'ob_p_netacho', badge: 'ob_p_badge', hearing_aid: 'ob_p_hearing' } },
            miss: miss('oobeya', [
              { hs: ['desk'], text: '千鳥> あら、床なんか見て。前座の仕事は、もっと低いとこにあるわよ。' },
              { hs: ['deban'], text: '千景> この部屋で気になるのは、まだ左の壁だ。' },
              { text: '千鳥> はい、あんたの影。……切ってあげようか。' }
            ])
          },
          oku: {
            name: '奥の楽屋', bg: 'oku', bgm: null, enter: 'ok_enter', moves: ['oobeya'],
            person: { id: 'kito', face: 'normal' },
            hotspots: [
              { id: 'haori', name: '衣桁と鶴扇の羽織', rect: [0, 15, 22, 67], label: 'ok_haori' },
              { id: 'toko', name: '床の間と、火鉢のあった場所', rect: [22, 15, 20, 45], label: 'ok_toko' },
              { id: 'kyodai', name: '鏡台と、倒れていた場所', rect: [42, 48, 16, 34], label: 'ok_kyodai' },
              { id: 'zen', name: '膳（銅壺・徳利・猪口）', rect: [59, 58, 23, 24], label: 'ok_zen' },
              { id: 'ura', name: '裏口と閂', rect: [82, 5, 18, 77], label: 'ok_ura' }
            ],
            topics: [
              { id: 'gaiyou', title: '事件の概要', label: 'ok_t_gaiyou' },
              { id: 'taiho', title: 'すずめの逮捕', label: 'ok_t_taiho' },
              { id: 'choko', title: '二つの猪口', label: 'ok_t_choko' },
              { id: 'absent', title: '写真に写っていない人', label: 'ok_t_absent' },
              { id: 'hand', title: '右手の傷の男', label: 'ok_t_hand' }
            ],
            present: { default: 'ok_p_default', map: { spare_bachi: 'ok_p_spare', netacho: 'ok_p_netacho', hearing_aid: 'ok_p_hearing', badge: 'ok_p_badge' } },
            miss: miss('oku', [
              { hs: ['toko'], text: '千景> ……あそこを、見ないようにしている。左の奥を。' },
              { hs: ['zen'], text: '千景> 鏡台の右。低い台の上に、まだ何かある。' },
              { hs: ['ura'], text: '千景> この部屋の出口は、襖だけだろうか。右の壁を見ていない。' },
              { text: '鬼頭> ……そこは、もう鑑識が這いつくばった。' }
            ])
          },
          hayashi: {
            name: '囃子部屋', bg: 'hayashi', bgm: 'yose', enter: 'hy_enter', moves: ['oobeya', 'kyakuseki'],
            person: { id: 'chiyo', face: 'normal' },
            hotspots: [
              { id: 'bachibako', name: '撥箱の棚', rect: [6, 7, 25, 22], label: 'hy_bachibako' },
              { id: 'taiko', name: '太鼓台', rect: [5, 37, 25, 45], label: 'hy_taiko' },
              { id: 'misu', name: '御簾と小窓', rect: [34, 15, 27, 67], label: 'hy_misu' },
              { id: 'chiyo', name: '千代の座（三味線と煙草盆）', rect: [62, 34, 22, 48], label: 'hy_chiyo' },
              { id: 'fu', name: '出囃子の譜', rect: [70, 14, 13, 18], label: 'hy_fu' },
              { id: 'renji', name: '廊下側の連子窓', rect: [87, 7, 13, 75], label: 'hy_renji' }
            ],
            topics: [
              { id: 'bachi', title: '源さんの撥', label: 'hy_t_bachi' },
              { id: 'oidashi', title: '追い出し', label: 'hy_t_oidashi' },
              { id: 'tori', title: 'トリの間', label: 'hy_t_tori' },
              { id: 'intai', title: '引退', label: 'hy_t_intai' }
            ],
            present: { default: 'hy_p_default', map: { hearing_aid: 'hy_p_hearing', spare_bachi: 'hy_p_spare', badge: 'hy_p_badge' } },
            miss: miss('hayashi', [
              { hs: ['bachibako'], text: '千景> 太鼓より上。撥は、ふだんどこにしまう。' },
              { hs: ['chiyo'], text: '千代> あんた、人の座布団の周りをうろうろして。……用があるなら、そこの煙草盆の――いや、何でもない。' },
              { hs: ['misu'], text: '千景> この部屋は、高座の側を向いている。……その向こうが見える場所がある。' },
              { text: '千代> 何？' }
            ])
          },
          kyakuseki: {
            name: '霞座・客席', bg: 'kyakuseki', bgm: 'yose', enter: 'ky_enter', moves: ['hayashi', 'lobby'],
            person: { id: 'toru', face: 'normal' },
            hotspots: [
              { id: 'blind', name: '下手の御簾', rect: [2, 3, 20, 52], label: 'ky_blind' },
              { id: 'kouza', name: '高座と座布団', rect: [24, 22, 40, 38], label: 'ky_kouza' },
              { id: 'mekuri', name: 'めくり台', rect: [65, 24, 12, 36], label: 'ky_mekuri' },
              { id: 'kamite', name: '上手の壁と出入口', rect: [80, 3, 18, 72], label: 'ky_kamite' },
              { id: 'seat', name: '上手三列目の席', rect: [56, 62, 22, 20], label: 'ky_seat' }
            ],
            topics: [
              { id: 'tori', title: 'トリの間', label: 'ky_t_tori' },
              { id: 'hand', title: '右手', label: 'ky_t_hand' },
              { id: 'onodera', title: '源さん', label: 'ky_t_onodera' },
              { id: 'sannen', title: '3年前', label: 'ky_t_sannen' },
              { id: 'fue', title: '笛', label: 'ky_t_fue' }
            ],
            present: { default: 'ky_p_default', map: { spare_bachi: 'ky_p_spare', netacho: 'ky_p_netacho', badge: 'ky_p_badge', photo_kagami: 'ky_p_photo' } },
            miss: miss('kyakuseki', [
              { hs: ['kamite'], text: '千景> 高座の右手。あの壁の裏に、何がある。' },
              { text: '千景> 客のいない客席は、思ったより狭い。' }
            ])
          },
          lobby: {
            name: '霞座・ロビーと木戸', bg: 'lobby', bgm: 'yose', enter: 'lb_enter', moves: ['kyakuseki', 'alley'],
            person: { id: 'murase', face: 'normal' },
            hotspots: [
              { id: 'kido', name: '木戸', rect: [1, 46, 22, 36], label: 'lb_kido' },
              { id: 'poster', name: '番組のポスター', rect: [17, 2, 17, 43], label: 'lb_poster' },
              { id: 'taru', name: '鏡開きの樽', rect: [38, 44, 20, 30], label: 'lb_taru' },
              { id: 'photo', name: '掲示板の記念写真', rect: [38, 9, 20, 33], label: 'lb_photo' },
              { id: 'stairs', name: '2階への階段', rect: [60, 0, 19, 77], label: 'lb_stairs' },
              { id: 'geta', name: '古い下足箱', rect: [81, 7, 19, 75], label: 'lb_geta' }
            ],
            topics: [
              { id: 'kagami', title: '鏡開き', label: 'lb_t_kagami' },
              { id: 'absent', title: '写真に写っていない人', label: 'lb_t_absent' },
              { id: 'heikan', title: '閉館のこと', label: 'lb_t_heikan' }
            ],
            present: { default: 'lb_p_default', map: { photo_kagami: 'lb_p_photo', badge: 'lb_p_badge', invitation: 'lb_p_invite' } },
            miss: miss('lobby', [
              { hs: ['poster', 'photo'], text: '村瀬> 壁に貼ったものは、みんな見ていくんだがね。木戸の上の、左の壁から。' },
              { hs: ['taru'], text: '千景> 床の真ん中に、昨夜の名残がある。' },
              { text: '村瀬> 下足札なら、まだ数えてる途中だよ。' }
            ])
          }
        }
      },

      /* ---------- 探偵2日目（4月13日の午後） ---------- */
      day2: {
        start: 'mensetsu2', bgm: null,
        exit: { name: '署の裏の屋台へ（2日目の夜）', to: 'd2_night' },
        ready: {
          cond: {
            evidence: ['koga_rec', 'masa_tape', 'dandori'],
            flags: ['heard_suzume_request', 'heard_koga_contents', 'heard_koga_neighbor', 'heard_koga_30', 'saw_koga_seat', 'heard_murase_oidashi', 'heard_murase_kizuchi',
              'heard_kakusen_komado', 'saw_sekitei_window', 'heard_chidori_truth', 'heard_chiyo_misu']
          },
          label: 'd2_ready'
        },
        events: [
          { id: 'name', at: 'sekitei', cond: { talked: ['sekitei:komado'] }, label: 'sk_ev_name' }
        ],
        hints: buildHints('d2', PH, [
          { id: 'mz', unless: { flags: ['heard_suzume_request'] }, lv: ['あの子、何か頼みたそうな顔をしてたな', '面会室で、高座の話を', 'すずめの「高座の頼み」を聞いてやれ'] },
          { id: 'koga', unless: { evidence: ['koga_rec'], flags: ['heard_koga_contents', 'heard_koga_neighbor', 'heard_koga_30', 'saw_koga_seat'] },
            lv: ['橘の旦那、わざわざ席の話をしに来たんだろう', '客席の、上手の三列目。録音の兄さんがいる', '古賀さんに「録音」「録音の中身」「隣の客」「小野寺さんの追い出し」。それと、席そのもの'] },
          { id: 'murase', unless: { evidence: ['masa_tape', 'dandori'], flags: ['heard_murase_oidashi', 'heard_murase_kizuchi'] },
            lv: ['古い店には、古い味の記録が残ってるもんだ', '木戸の爺さんだ。昔の追い出しと、鏡開きの段取り', '村瀬さんに「霞座の追い出し」「古いテープ」「木槌」「段取り」'] },
          { id: 'sekitei', unless: { flags: ['heard_kakusen_komado', 'saw_sekitei_window'] },
            lv: ['高座の上からは、何が見えてたんだろうな', '2階の席亭室だ。鶴扇師匠に、高座から見えたもんを', '鶴扇師匠に「トリの間の小窓」。それと、席亭室の窓'] },
          { id: 'chidori', unless: { flags: ['heard_chidori_truth'] }, lv: ['紙切りの姐さん、ロビーの話で目が泳いでたな', '大部屋の千鳥さんに、もう一回', '千鳥さんに「本当のところ」を'] },
          { id: 'chiyo', unless: { flags: ['heard_chiyo_misu'] }, lv: ['婆さんは耳じゃなく、目で覚えてる', '囃子部屋の千代さんに、正面から', '千代さんに「透さんが出ていったとき」を'] }
        ]),
        hintDone: 'd2_hint_done',
        hintRemain: 'd2_hint_remain',
        locations: {
          mensetsu2: {
            name: '霞ヶ丘署・面会室', bg: 'detention', bgm: null, enter: 'm2_enter', moves: ['kyakuseki2'],
            person: { id: 'suzume', face: 'a_down' },
            hotspots: [
              { id: 'acryl', name: '仕切り板の通話穴', rect: [42, 38, 13, 18], label: 'm2_acryl' },
              { id: 'guard', name: '係官の机', rect: [56, 40, 34, 40], label: 'm2_guard' }
            ],
            topics: [
              { id: 'request', title: '高座の頼み', label: 'm2_t_request' },
              { id: 'hand', title: '掌の水ぶくれ', label: 'm2_t_hand' }
            ],
            present: { default: 'm2_p_default', map: { shinbun: 'm2_p_shinbun', spare_bachi: 'm2_p_spare', badge: 'mz_p_badge' } },
            miss: ['係官> ……そちら側には、何もありませんよ。']
          },
          kyakuseki2: {
            name: '霞座・客席', bg: 'kyakuseki', bgm: 'yose', enter: 'k2_enter', moves: ['mensetsu2', 'lobby2', 'hayashi2'],
            person: { id: 'koga', face: 'normal' },
            hotspots: [
              { id: 'blind', name: '下手の御簾', rect: [2, 3, 20, 52], label: 'ky_blind' },
              { id: 'kouza', name: '高座と座布団', rect: [24, 22, 40, 38], label: 'ky_kouza' },
              { id: 'kamite', name: '上手の壁と出入口', rect: [80, 3, 18, 72], label: 'ky_kamite' },
              { id: 'seat', name: '上手三列目の席', rect: [56, 62, 22, 20], label: 'k2_seat' }
            ],
            topics: [
              { id: 'rec', title: '録音', label: 'k2_t_rec' },
              { id: 'contents', title: '録音の中身', label: 'k2_t_contents', cond: { talked: ['kyakuseki2:rec'] } },
              { id: 'neighbor', title: '隣の客', label: 'k2_t_neighbor', cond: { talked: ['kyakuseki2:rec'] } },
              { id: 'thirty', title: '小野寺さんの追い出し', label: 'k2_t_thirty', cond: { talked: ['kyakuseki2:rec'] } }
            ],
            present: { default: 'k2_p_default', map: { koga_rec: 'k2_p_rec', badge: 'k2_p_badge', hearing_aid: 'k2_p_hearing' } },
            miss: miss('kyakuseki2', [
              { hs: ['seat'], text: '古賀> そ、そこは僕の席じゃありません。右の、三列目は。' },
              { text: '千景> 客のいない客席は、思ったより狭い。' }
            ])
          },
          lobby2: {
            name: '霞座・ロビーと木戸', bg: 'lobby', bgm: 'yose', moves: ['kyakuseki2', 'sekitei'],
            person: { id: 'murase', face: 'normal' },
            hotspots: [
              { id: 'kido', name: '木戸', rect: [1, 46, 22, 36], label: 'l2_kido' },
              { id: 'poster', name: '番組のポスター', rect: [17, 2, 17, 43], label: 'lb_poster' },
              { id: 'taru', name: '鏡開きの樽', rect: [38, 44, 20, 30], label: 'lb_taru' },
              { id: 'geta', name: '古い下足箱', rect: [81, 7, 19, 75], label: 'lb_geta' }
            ],
            topics: [
              { id: 'oidashi', title: '霞座の追い出し', label: 'l2_t_oidashi' },
              { id: 'tape', title: '古いテープ', label: 'l2_t_tape', cond: { talked: ['lobby2:oidashi'] } },
              { id: 'kizuchi', title: '木槌', label: 'l2_t_kizuchi' },
              { id: 'dandori', title: '段取り', label: 'l2_t_dandori' },
              { id: 'benjo', title: '便所', label: 'l2_t_benjo' }
            ],
            present: { default: 'lb_p_default', map: { photo_kagami: 'l2_p_photo', masa_tape: 'l2_p_tape', badge: 'lb_p_badge' } },
            miss: miss('lobby2', [{ text: '村瀬> 下足札なら、まだ数えてる途中だよ。' }])
          },
          sekitei: {
            name: '霞座・席亭室', bg: 'sekitei', bgm: 'yose', enter: 'sk_enter', moves: ['lobby2'],
            person: { id: 'kakusen', face: 'normal' },
            hotspots: [
              { id: 'portrait', name: '扇游の写真', rect: [4, 1, 16, 37], label: 'sk_portrait' },
              { id: 'gaku', name: '名跡の額', rect: [36, 2, 28, 16], label: 'sk_gaku' },
              { id: 'desk', name: '机', rect: [43, 56, 40, 26], label: 'sk_desk' },
              { id: 'window', name: '窓', rect: [83, 0, 15, 53], label: 'sk_window' },
              { id: 'shelf', name: '祝儀袋の棚', rect: [0, 43, 27, 39], label: 'sk_shelf' }
            ],
            topics: [
              { id: 'komado', title: 'トリの間の小窓', label: 'sk_t_komado' },
              { id: 'chiyo', title: '千代さんの引退', label: 'sk_t_chiyo' },
              { id: 'sawai', title: '沢井さん', label: 'sk_t_sawai' },
              { id: 'kouza', title: '14日の開口一番', label: 'sk_t_kouza' }
            ],
            present: { default: 'sk_p_default', map: { badge: 'sk_p_badge', photo_kagami: 'sk_p_photo' } },
            miss: miss('sekitei', [
              { hs: ['window'], text: '千景> この部屋で、外とつながっているのはどこだ。' },
              { text: '鶴扇> 何か、お探しで。' }
            ])
          },
          oobeya2: {
            name: '楽屋・大部屋', bg: 'oobeya', bgm: 'yose', moves: ['hayashi2', 'stairs3'],
            person: { id: 'chidori', face: 'sheepish' },
            hotspots: [
              { id: 'desk', name: '前座の机', rect: [18, 60, 27, 22], label: 'o2_desk' },
              { id: 'pillar', name: '柱', rect: [72, 0, 13, 82], label: 'ob_pillar' }
            ],
            topics: [
              { id: 'truth', title: '本当のところ', label: 'o2_t_truth' },
              { id: 'irokomo', title: '色物', label: 'o2_t_irokomo' }
            ],
            present: { default: 'ob_p_default', map: { netacho: 'o2_p_netacho', badge: 'ob_p_badge' } },
            miss: miss('oobeya2', [{ text: '千鳥> はい、あんたの影。……今日は切らないわよ。' }])
          },
          hayashi2: {
            name: '囃子部屋', bg: 'hayashi', bgm: 'yose', moves: ['kyakuseki2', 'oobeya2'],
            person: { id: 'chiyo', face: 'normal' },
            hotspots: [
              { id: 'taiko', name: '太鼓台', rect: [5, 37, 25, 45], label: 'hy_taiko' },
              { id: 'misu', name: '御簾と小窓', rect: [34, 15, 27, 67], label: 'h2_misu' },
              { id: 'renji', name: '廊下側の連子窓', rect: [87, 7, 13, 75], label: 'h2_renji' }
            ],
            topics: [
              { id: 'misu', title: '透さんが出ていったとき', label: 'h2_t_misu' },
              { id: 'gen', title: '源さんの合図', label: 'h2_t_gen' }
            ],
            present: { default: 'hy_p_default', map: { hearing_aid: 'h2_p_hearing', badge: 'hy_p_badge' } },
            miss: miss('hayashi2', [{ text: '千代> 何？　……ああ、正面から言いな。' }])
          },
          stairs3: {
            name: '非常階段・3階の踊り場', bg: 'stairs', bgm: 'rakuya', moves: ['oobeya2'],
            hotspots: [
              { id: 'door', name: '3階の非常扉', rect: [21, 5, 15, 40], label: 'st_door' },
              { id: 'rail', name: '手すり', rect: [2, 47, 55, 35], label: 'st_rail' },
              { id: 'view', name: '下の路地', rect: [58, 55, 24, 27], label: 'st_view' },
              { id: 'window', name: '一つ下の階の窓', rect: [83, 12, 15, 40], label: 'st_window' }
            ],
            miss: ['千景> 風が強い。……ここは、長くいる場所じゃない。']
          }
        }
      },

      /* ---------- 4月14日の夜、面会室 ---------- */
      day2b: {
        start: 'mensetsu3', bgm: null,
        exit: { name: '面会を終える', to: 'm3_leave' },
        ready: { cond: { flags: ['suzume_confessed', 'suzume_saw_silver', 'heard_kouza_talk'] }, label: 'm3_ready' },
        hints: buildHints('m3', null, [
          { id: 'talk', unless: { flags: ['heard_kouza_talk'] }, lv: ['……まずは、今日の高座の話からだ。文吾さんなら、そう言う', '高座の話を、すずめさんに', '「今日の高座」を、話そう'] },
          { id: 'confess', unless: { flags: ['suzume_confessed', 'suzume_saw_silver'] }, lv: ['あの子の手の水ぶくれ。……撥だこだ、と文吾さんは言っていた', 'あの晩の追い出しの音を、すずめさんに突きつける', '古賀さんの録音か、政さんのテープか、予備の撥を見せる'] }
        ]),
        hintDone: 'm3_hint_done',
        locations: {
          mensetsu3: {
            name: '霞ヶ丘署・面会室', bg: 'detention', bgm: null, moves: [],
            person: { id: 'suzume', face: 'a_down' },
            hotspots: [
              { id: 'acryl', name: '仕切り板の通話穴', rect: [42, 38, 13, 18], label: 'm3_acryl' },
              { id: 'guard', name: '係官の机', rect: [56, 40, 34, 40], label: 'm2_guard' }
            ],
            topics: [
              { id: 'kouza', title: '今日の高座', label: 'm3_t_kouza' }
            ],
            present: { default: 'm3_p_default', map: { koga_rec: 'm3_p_confess', masa_tape: 'm3_p_confess', spare_bachi: 'm3_p_confess', koga_rec2: 'm3_p_rec2' } },
            miss: ['係官> ……そちら側には、何もありませんよ。']
          }
        }
      }
    },
    scenario: hintScript
  });
})(window.HANSHO);
