/* ch1/scenario_05_court2.js — 法廷2日目（1月18日）
 *  尋問4 陽太 → 12月20日（賞状） → 尋問5 ふみ → 20年・期限の決まり → 人物をつきつける
 *  → 尋問6・7 誠司 → 古物台帳 → 崩れ → 判決
 */
(function (H) {
  'use strict';
  H.chapter('ch1', {
    crossExams: {
      ce4: {
        title: 'あの夜、蔵で見たもの', witness: 'yota', wrong: 'ce4_wrong', hint: 'ce4_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['watch_photo'] },
        statements: [
          { id: 's1', face: 'ashamed', text: '9時38分、蔵の錠は、掛け金にぶら下がってた。開いたまま。', press: 'ce4_p1' },
          { id: 's2', face: 'panic', text: '中は真っ暗だった。スマホのライトで照らした。', press: 'ce4_p2' },
          { id: 's3', face: 'panic', text: '爺さんは梯子の下に倒れてて、手が、冷たかった。', press: 'ce4_p3' },
          { id: 's4', face: 'ashamed', text: '戸を閉めて、閂を押して、逃げた。……ごめんなさい。', press: 'ce4_p4' },
          { id: 's5', face: 'angry', text: '爺さんは、俺の時計を、とっくに売っちまってたんだ。だから「明日来い」なんて言ったんだ。', press: 'ce4_p5', present: { watch_photo: 'ce4_ok' } }
        ]
      },
      ce5: {
        title: '8時の挨拶', witness: 'fumi', wrong: 'ce5_wrong', hint: 'ce5_hint', bgm: 'court', crossBgm: 'cross',
        wrongMap: { receipt: 'ce5_receipt' },
        basis: { evidence: ['clock'], flags: ['heard_fumi_routine'] },
        statements: [
          { id: 's1', face: 'normal', text: 'あの晩も、いつものように、8時まで帳場におりました。', press: 'ce5_p1' },
          { id: 's1b', hidden: true, face: 'stern', text: '6時過ぎに少し出ましたが、7時前には戻っております。', press: 'ce5_p1b' },
          { id: 's2', face: 'normal', text: '8時に、旦那さまにご挨拶して、裏から帰りました。', press: 'ce5_p2' },
          { id: 's3', face: 'stern', text: '旦那さまは、いつものように、柱時計をお巻きになっておいででした。', press: 'ce5_p3', present: { clock: 'ce5_ok' } },
          { id: 's4', face: 'normal', text: '台帳の赤い字は、わたくしのものでございます。でも、あの「流」は存じません。', press: 'ce5_p4' },
          { id: 's5', face: 'normal', text: '時計のことは、何も存じません。', press: 'ce5_p5' }
        ]
      },
      ce6: {
        title: 'あの晩の伯父', witness: 'seiji', wrong: 'ce6_wrong', hint: 'ce6_hint', bgm: 'tension', crossBgm: 'cross',
        basis: { evidence: ['donto_photo'] },
        statements: [
          { id: 's1', face: 'normal', text: '6時過ぎ、帳場で伯父と少し話しました。「寒気がするから、点火は頼む」と。', press: 'ce6_p1' },
          { id: 's2', face: 'normal', text: '伯父は、帳場の火鉢にあたっていました。', press: 'ce6_p2' },
          { id: 's3', face: 'laugh', text: 'それで僕は法被に着替えて、6時半に月白堂さんへ饅頭を受け取りに行きました。', press: 'ce6_p3' },
          { id: 's4', face: 'normal', text: '蔵には、近づいてもいません。ここ半年、入ったこともない。', press: 'ce6_p4', present: { donto_photo: 'ce6_ok' } },
          { id: 's5', face: 'laugh', text: '台帳のことは、僕にはさっぱりで。', press: 'ce6_p5' }
        ]
      },
      ce7: {
        title: '蔵を出たとき', witness: 'seiji', wrong: 'ce7_wrong', hint: 'ce7_hint', bgm: null, crossBgm: 'pursuit',
        basis: { evidence: ['ticket'], flags: ['heard_fumi_rule'] },
        statements: [
          { id: 's1', face: 'sweat', text: '伯父に呼ばれたのは、時計のことでした。小森くんの時計を、流した、と。', press: 'ce7_p1' },
          { id: 's2', face: 'strained', text: '期限の日だったんですから、伯父が流しても、おかしくないでしょう。', press: 'ce7_p2', present: { ticket: 'ce7_ok' } },
          { id: 's3', face: 'sweat', text: '僕が蔵を出たとき、伯父は梯子の上にいて、電気もついていました。', press: 'ce7_p3' },
          { id: 's4', face: 'strained', text: 'そのあと、誰かが来て、伯父を……。すずちゃんは、鍵を持ってますから。', press: 'ce7_p4' },
          { id: 's5', face: 'strained', text: '時計を盗ったのも、きっと。', press: 'ce7_p5' }
        ]
      }
    },
    choices: {
      c_when: {
        prompt: '平八さんが、二度と出てこなかった蔵に入ったのは――',
        options: [
          { text: '18時過ぎ', to: 'c_when_ok' },
          { text: '20時', to: 'c_when_ng1', wrong: true },
          { text: '21時半', to: 'c_when_ng2', wrong: true }
        ],
        hint: 'c_when_hint',
        basis: { flags: ['heard_gotton', 'heard_haru_six', 'heard_haru_lights'], evidence: ['clock'] }
      },
      c_envelope: {
        prompt: '前掛けの封筒。「時計」と書かれた12万円は、何のための金だったのか。',
        options: [
          { text: '小森さんへの、詫びの金', to: 'c_env_ng1', wrong: true },
          { text: '時計を、自分で買い戻すための金', to: 'c_env_ok' },
          { text: '誠司さんへの、手切れの金', to: 'c_env_ng2', wrong: true }
        ],
        hint: 'c_env_hint',
        basis: { evidence: ['belongings', 'watch_photo'], flags: ['called_mikuni'] }
      }
    },
    presents: {
      p_dec20: {
        prompt: '12月20日、すずさんが蔵から時計を持ち出せなかったことを示すものは？',
        answer: ['certificate'], ok: 'p_dec20_ok', ng: 'p_dec20_ng', hint: 'p_dec20_hint', profiles: false,
        basis: { evidence: ['certificate'] }
      },
      p_kura: {
        prompt: '「旦那さまは、20年、一つも流していない」。それを裏づけるものは？',
        answer: ['kura_items'], ok: 'p_kura_ok', ng: 'p_kura_ng', hint: 'p_kura_hint', profiles: false, cutin: 'takethat',
        basis: { evidence: ['kura_items'] }
      },
      p_rule: {
        prompt: '「流」を書いたのが、丸屋の決まりを知らない人だと示すものは？',
        answer: ['ticket'], ok: 'p_rule_ok', ng: 'p_rule_ng', hint: 'p_rule_hint', profiles: false,
        basis: { evidence: ['ticket'], flags: ['heard_fumi_rule'] }
      },
      p_person: {
        prompt: '18時から18時30分、丸屋にいて、その夜の平八さんが点火に来られないことを、先に知っていた人物は？',
        answer: ['pf_seiji'], ok: 'p_person_ok', ng: 'p_person_ng', hint: 'p_person_hint',
        wrongMap: { pf_suzu: 'p_person_suzu', pf_fumi: 'p_person_fumi', pf_yota: 'p_person_yota', pf_haru: 'p_person_haru' },
        basis: { evidence: ['order_slip'], flags: ['heard_jiro_night', 'heard_haru_six'] }
      },
      p_konaya: {
        prompt: '「月白堂の粉がついた」。それが違うと示すものは？',
        answer: ['order_slip'], ok: 'p_konaya_ok', ng: 'p_konaya_ng', hint: 'p_konaya_hint', profiles: false,
        basis: { evidence: ['order_slip'], flags: ['heard_konaya'] }
      },
      p_ash: {
        prompt: '「どんど焼きの灰がついた」。それが違うと示すものは？',
        answer: ['donto_photo'], ok: 'p_ash_ok', ng: 'p_ash_ng', hint: 'p_ash_hint', profiles: false,
        basis: { evidence: ['donto_photo'] }
      },
      p_jacket: {
        prompt: '「白い汚れなんて、どこででもつく」。法被の背の白が、どこでついたものか示すものは？',
        answer: ['jacket'], ok: 'p_jacket_ok', ng: 'p_jacket_ng', hint: 'p_jacket_hint', profiles: false,
        basis: { evidence: ['jacket'], flags: ['heard_happi_new'] }
      },
      p_light: {
        prompt: '「伯父は梯子の上にいて、電気もついていた」。それがありえないと示すものは？',
        answer: ['scene_photo'], ok: 'p_light_ok', ng: 'p_light_ng', hint: 'p_light_hint', profiles: false,
        basis: { evidence: ['scene_photo'] }
      },
      p_lightman: {
        prompt: '梯子の下に倒れた人は、引き紐に手が届かない。蔵を出るときに電気を消したのは？',
        answer: ['pf_seiji'], ok: 'p_lightman_ok', ng: 'p_lightman_ng', hint: 'p_lightman_hint',
        basis: { flags: ['heard_light_habit'] }
      },
      p_dec20b: {
        prompt: '「時計を盗ったのも、すずちゃんだ」。それが違うと示すものは？',
        answer: ['certificate', 'watch_photo'], ok: 'p_dec20b_ok', ng: 'p_dec20b_ng', hint: 'p_dec20b_hint', profiles: false,
        basis: { evidence: ['certificate', 'watch_photo'] }
      }
    },
    scenario: [`
:court2_start
!where 法廷2日目
!bg court_lobby fade
!caption 1月18日　午前10時\n霞ヶ丘地方裁判所　第1法廷
!bgm court
!court on
!cg gallery
傍聴席は、昨日よりも埋まっていた。
!wait 1400
!cg off
最前列に治郎とハル。その後ろに、喪服の誠司と、喪服のふみ。いちばん後ろの扉の脇に、白いヘルメットを膝に乗せた陽太。
!bg court_wide cut
!gavel
裁判長/normal> 再開します。検察官。
真柴/normal> 検察は、主張を整理します。
真柴/normal> 被害者は20時、帳場で番頭の針谷ふみと挨拶を交わしている。21時38分、小森陽太が、倒れている被害者を見ている。
真柴/sharp> 犯行は、20時から21時38分。この間、被告人は20時30分にどんど焼きを離れ、ひとりで帰宅している。父親は消防団の打ち上げ。被告人を見た者はいない。
真柴/normal> 錠を誰が閉めたかは、もう問題ではありません。
真柴/normal> 証人として、小森陽太を。
!checkpoint
!cross ce4

// ---------- 尋問4：ゆさぶる ----------
:ce4_p1
千景/normal> ……もう一度、伺えますか。錠は、どんなふうに。
陽太/ashamed> 掛け金の輪っかに、錠がひっかけてあった。閂が抜けたまま、ぶらんって。
真柴/sharp> 被害者が中にいるとき、そうしておく習慣があった。弁護人が昨日、そう言いましたね。
千景/normal> 言いました。
真柴/normal> 開いていた錠に、証人は手を触れた。指紋も出ています。
陽太/ashamed> ……触りました。閉めたの、俺です。
!ret
:ce4_p2
千景/normal> 真っ暗。電灯は、ついていなかった。
陽太/panic> ついてなかったっす。引き紐、触ってもいない。スマホのライトだけ。
千景/normal> 21時38分、蔵の電灯は消えていた。
陽太/normal> だから、爺さん、暗い中で何してたんだろうって。……それも、怖かった。
!ret
:ce4_p3
千景/normal> 手が冷たかった。どれくらい。
陽太/panic> 雪みたいに。……生きてる人の手じゃなかった。
真柴/sharp> 冷たい、とは。何分前に倒れたかわかるほどに？
陽太/angry> わかるかよ。……わかんねえよ、そんなの。
真柴/normal> 結構。わからない、と記録してください。
!ret
:ce4_p4
陽太/ashamed> 爺さんに、謝れない。それが、いちばんきつい。
陽太は傍聴席のハルさんに向かって、頭を下げた。
ハル@stay> ……ばか。
裁判長/stern> 傍聴人。
ハル@stay> ……はい。
!ret
:ce4_p5
千景/normal> 時計は、「とっくに」売られていた、と。
陽太/angry> 台帳に「流」が押してあったんでしょ。14日に。で、駅前の時計屋で、売られてた。
陽太/normal> 夕方、爺さん、台帳を指で叩いて「まだ流しとらん」って言ったくせに。
真柴/normal> 被害者は、証人が帰ったあとで、怒って流した。検察はそう見ています。
（「とっくに」。……時計が、いつ店に並んだのか）
!ret
:ce4_wrong
裁判長/stern> 弁護人。証人の話と関係のないものを出さないように。
!damage 10
!ret
:ce4_hint
傍聴席の治郎が、指で、自分のカレンダーをめくるようなしぐさをした。
（陽太さんのスマホの写真。値札の日付は――）
!ret

:ce4_ok
!bgm hansho
千景/objection> 時計が、時計の三國に入荷したのは、12月20日です。
!showev watch_photo
千景/normal> 値札に「入荷12/20」。鎖に、丸屋の荷札が付いたまま。
千景/objection> 期限は1月14日。時計は、流れる3週間以上前に、もう蔵の外にあった。
陽太/panic> ……え。
!showev off
千景/normal> 蔵の2階の棚には、四角く埃の薄い跡がありました。その上にも埃が積もっていた。何週間も前に、持ち出された跡です。
千景/objection> 時計は、流されたのではありません。――盗まれたんです。
!fx bigshake
!ev upd scene_photo dark
陽太/relieved> ……爺さんが、売ったんじゃ、ない。
!bgm pursuit
真柴/sharp> なるほど。では、盗んだのは誰か。
真柴/sharp> 蔵の鍵は2本。1本は被害者が肌身離さず、もう1本は、被告人の首に。
真柴/sharp> 被告人は時計を盗んで売り、それが被害者に知られるのを恐れて、殺した。――動機は、遺言だけではなかった。
!fx shake
!checkpoint
!present p_dec20

:p_dec20_ng
真柴/sharp> それが、12月20日と何の関係が？
!damage 10
!ret
:p_dec20_hint
傍聴席の治郎が、壁の額を指でまっすぐに直すしぐさをした。……三度目だ。
!ret
:p_dec20_ok
!bgm hansho
千景/objection> 12月20日、すずさんは東京にいました。全国和菓子新人コンクールの授賞式です。
!showev certificate
千景/normal> 19日に東京へ発ち、20日の夜に帰っています。お父さまが、駅まで迎えに行っています。
千景/normal> 蔵の鍵は、そのあいだも、すずさんの首にありました。
被告人席から、すずの声がした。
すず/firm@stay> 首から外したことない。お風呂でも。……ホテルのお風呂でも。
!showev off
裁判長/normal> ……記録します。
!fair shift:suzu_dec20
真柴/normal> ……。
真柴は魔法瓶の蓋を外し、生姜湯を一杯注いだ。
!se thermos
真柴/concede> ……結構。被告人が12月20日に時計を持ち出すことはできない。それは認めます。
!bgm tension
真柴/sharp> では、もう1本の鍵。被害者の鍵は、夜は帳場の引き出しに入っていた。
真柴/sharp> 40年、毎日その帳場に座り、台帳に赤い字を入れてきた人がいます。
真柴/normal> 「8時まで帳場にいた」と供述している人が。――証人として、針谷ふみさんを。
!checkpoint
!cross ce5

// ---------- 尋問5：ゆさぶる ----------
:ce5_p1
千景/normal> ……もう一度、伺えますか。あの晩も、いつものように。
ふみ/normal> 40年、同じでございます。朝8時に参りまして、夜8時に失礼いたします。
真柴/normal> 証人は、被害者が生きている姿を最後に見た人です。
ふみ/stern> ……はい。
（「はい」の前に、ほんの少しだけ、間があった）
!ret
:ce5_p1b
千景/normal> 6時過ぎに出て、7時前に戻った。どちらへ。
ふみ/stern> 私用でございます。
千景/normal> 戻ったとき、帳場に平八さんは。
ふみ/normal> ……おいででした。
!ret
:ce5_p2
千景/normal> 8時に、ご挨拶を。どんな言葉で。
ふみ/normal> 「お先に失礼いたします」。旦那さまは「うむ」と。40年、同じでございます。
千景/normal> 裏から帰った。表のシャッターは。
ふみ/stern> 旦那さまが、お下ろしになります。
!ret
:ce5_p3
千景/normal> 柱時計を、巻いていた。確かですか。
ふみ/stern> 8時にシャッター、柱時計、電気。30年、同じ順番でございます。
ふみ/normal> 一度も、違えたことはございません。
真柴/normal> 被害者の几帳面さは、商店街の誰もが知っています。
（30年、同じ順番。……あの晩、ハルさんは、シャッターの音を聞いていない）
!ret
:ce5_p4
千景/normal> 「流」を、ご存じない。
ふみ/stern> 存じません。わたくしは、赤でしか書きません。旦那さまのお書きになったものに、黒で書き足したことは一度もございません。
真柴/sharp> 赤で直せる人は、黒でも書けます。
ふみ/stern> 書けることと、書くことは、違います。
!ret
:ce5_p5
千景/normal> 時計のことは、何も。
ふみ/normal> 帳場のことは存じておりますが、蔵の2階には、旦那さまのお許しなしには上がりません。
ふみ/normal> ……2階のことも、何も存じません。
（何も、のところで、ふみさんの目がわずかに揺れた）
!ret
:ce5_wrong
裁判長/stern> 弁護人。証人の話と関係のないものを。
!damage 10
!ret
:ce5_hint
傍聴席の治郎が、手で、ゆっくりとゼンマイを巻くしぐさをした。……それから、指で「28」と書いた。
!ret
:ce5_receipt
千景/objection> 証人。1月14日の18時12分、あなたは駅前の眼鏡店で、拡大鏡を買っています。
!showev receipt
ふみ/shaken> ……。
!showev off
ふみ/stern> ……6時過ぎに少し出ましたが、7時前には戻っております。
!reveal ce5 s1b
裁判長/normal> 証言に加えてください。
（まだ、8時の話は崩れていない。……崩すのは、時計だ）
!ret

:ce5_ok
千景/objection> 証人。あの晩、柱時計は巻かれていません。
!showev clock
千景/normal> 帳場の柱時計は、1月15日の0時5分で止まっていました。古いゼンマイで、巻いてから28時間ほどで止まる。――あなたが教えてくれたことです。
千景/normal> 0時5分から28時間さかのぼれば、13日の夜8時。最後に巻かれたのは、13日です。
!showev off
千景/normal> そして14日の夜8時、丸屋のシャッターは下りていません。隣のハルさんが、30年で初めてだと言っています。
千景/objection> 30年、一度も違えたことのない順番が、あの晩だけ来なかった。8時に、平八さんは帳場にいなかったんです。
!fx shake
ふみ/shaken> …………。
!amb tick
!wait 1800
ふみは、長いあいだ何も言わなかった。
!amb off
ふみ/shaken> ……旦那さまは、目が、もうお見えにならなくなりかけておりました。
ふみ/normal> 3月で店を閉める、と、あの日の夕方に伺いました。わたくしに、ご相談もなく。
ふみ/normal> 「もう、わしの字を直さんでいい」と。
ふみ/normal> 40年、直してまいりました。わたくしは「勝手になさいまし」と申し上げて、5時45分に、裏から帰りました。
ふみ/normal> 駅前で、明かりのつく拡大鏡を買いました。明日の朝、黙ってお机に置こうと。
!bgm sad
ふみの表情は動かない。眼鏡の縁から、涙が一つだけ落ちた。
ふみ/cry> 最後の日が、喧嘩の日だったと、誰にも知られたくなかった。
ふみ/cry> ……8時にご挨拶した、いつもの日に、しておきたかったのでございます。
真柴/normal> ……その嘘が、何時間をずらしたか、おわかりですか。
ふみ/cry> ……はい。
!pr upd pf_fumi truth
!bgm off fade 1500
千景/normal> 裁判長。あの晩の丸屋を、時間の順に並べます。
!checkpoint
!choice c_when

:c_when_ng1
真柴/sharp> 20時？　証人の「8時の挨拶」は、いま崩れたばかりですが。
!damage 10
!ret
:c_when_ng2
裁判長/stern> 21時半には、小森証人が、倒れている被害者を見ています。
!damage 10
!ret
:c_when_hint
（ハルさんが6時ごろに聞いた、ごとん。そのあと、錠の音は9時40分まで一度もしなかった）
!ret
:c_when_ok
!doc timeline
千景/normal> 18時ちょうど、平八さんは店先で小森さんに「明日来い」と怒鳴っています。元気に。
千景/normal> その直後、18時2分ごろ、蔵の錠が「ごとん」と開いた。平八さんが、自分の鍵で蔵に入った。
千景/normal> 20時、シャッターも柱時計も、いつもの順番が来なかった。
千景/normal> 21時38分、蔵の中は真っ暗で、平八さんは、もう冷たかった。
千景/objection> 平八さんは18時過ぎに蔵に入り、二度と出てこなかったんです。
!doc off
真柴/normal> ……。
真柴/sharp> 時刻が18時から20時に広がっただけです。針谷さんは18時12分に駅前にいた。眼鏡店で確認が取れるでしょう。
真柴/sharp> では、台帳の「流」を押したのは誰です。台帳に触れられるのは、毎日帳場にいたこの人だけでしょう。
!char fumi stern
ふみ/stern> ……旦那さまは、この20年、一つも流しておりません。
真柴/sharp> 証拠は。
!present p_kura

:p_kura_ng
真柴/sharp> それが、20年と何の関係が？
!damage 10
!ret
:p_kura_hint
傍聴席の治郎が、膝の上で、木の箱の蓋をそっと開けるしぐさをした。
!ret
:p_kura_ok
!bgm kura
千景/normal> 丸屋の蔵の2階です。
!cg kura2f
千景/normal> 流れたはずの質草が、荷札をつけたまま並んでいます。札はすべて平八さんの字で「預」。いちばん古い札は20年前。
千景/normal> 押収された台帳にも、この20年、「流」の印は一つもありません。1月14日の、小森さんの欄を除いて。
!cg off
傍聴席が、ざわめいた。最前列の治郎が、目を閉じた。
ふみ/cry> ……ご覧になったのですね。旦那さまの、蔵を。
ふみ/normal> それに、その「1月14日」の字は、旦那さまの字ではございません。旦那さまは、この秋から、こんなに小さくはお書きになれません。
!fair shift:fumi_clear
千景/normal> 「流」を書いた人は、平八さんではない。そして、決まりを知らない人です。
!checkpoint
!present p_rule

:p_rule_ng
裁判長/stern> 弁護人。それは、決まりとは関係がありません。
!damage 10
!ret
:p_rule_hint
（期限の日に、質草は誰のものか。……陽太さんの質札の裏に、刷ってあった）
!ret
:p_rule_ok
!bgm hansho
千景/objection> 小森さんの質札の裏に、丸屋の決まりが刷ってあります。
!showev ticket
千景/normal> 「期限の日まで、元金と利息でお受け出しになれます。期限を過ぎたものは、流れとなります」。
千景/normal> 期限は1月14日。1月14日いっぱいは、時計はまだ小森さんのものです。流れるのは、15日から。
!showev off
千景/objection> 丸屋の人なら、1月14日に「流」とは書きません。ふみさんも、すずさんも、この決まりを知っています。
千景/normal> そして小森さんは、17時55分に台帳を見せられています。そのとき、「流」はなかった。
!bg court_wide cut
!char yota angry right
陽太/angry@stay> なかった！　爺さんが指で叩いたとこ、何もなかった！
裁判長/stern> 傍聴人。
陽太/ashamed@stay> ……すいません。
!char off all
千景/objection> 「流」は、18時より後に、丸屋の帳場で、決まりを知らない人が書いた。平八さんが蔵に入ったあとに。
!fx shake
!bgm tension
真柴/normal> ……。
真柴/sharp> 18時から20時。被告人は、18時45分まで父親と二人で作業場にいたと言う。家族の証言だけです。アリバイにはならない。
!bg court_wide cut
!char jiro angry right
治郎/angry@stay> すずは、焼印を――
裁判長/stern> 傍聴人は、静粛に。
治郎/normal@stay> ……。
治郎は座った。膝の上の拳が、震えていた。
!char off all
千景/normal> 裁判長。18時30分に、平八さんのことを「風邪で寝ている」と言った人がいます。
千景/normal> 30分前に、店先で元気に怒鳴っていた人のことを。
千景/objection> その人は、18時30分の時点で、平八さんがその夜の点火に来られないことを、先に知っていました。
!checkpoint
!present p_person

:p_person_suzu
すず/firm@stay> ……あたし？
千景/normal> 違います。あなたは作業場で、焼印を押していた。離れたら、焼きが揃わない。
!damage 10
!ret
:p_person_fumi
千景/normal> ……違う。ふみさんは18時12分、駅前の眼鏡店にいた。
!damage 10
!ret
:p_person_yota
千景/normal> ……違う。小森さんは18時12分から、ずっと配達の記録がある。
!damage 10
!ret
:p_person_haru
ハル@stay> あたしは窓口から一歩も動かないよ。
千景/normal> ……知っています。
!damage 10
!ret
:p_person_ng
真柴/sharp> その人が、18時から18時30分の丸屋と、何の関係が？
!damage 10
!ret
:p_person_hint
（月岡さんの話。18時30分、店先で饅頭の箱を受け取った人は、何と言った？）
!ret
:p_person_ok
!bgm stop
千景/objection> 丸岡誠司さん。被害者の甥です。
!fair shift:seiji
!wait 2000
傍聴席で、喪服の男が眼鏡を押し上げた。
千景/normal> 月岡さんの注文控えには「18時30分、店先渡し、丸岡様」。そのとき誠司さんは「伯父は風邪で寝てるんで、点火は俺が」と言っています。
千景/normal> 平八さんは毎年、自分でしめ飾りを持って点火に行く人でした。その平八さんが来ないことを、誠司さんは、点火の30分前に、先回りして説明していた。
真柴/normal> ……。
真柴はしばらく、わたしを見ていた。それから、魔法瓶に手を伸ばしかけて、やめた。
真柴/normal> ……証人として、丸岡誠司を。
!checkpoint
!cross ce6

// ---------- 尋問6：ゆさぶる ----------
:ce6_p1
千景/normal> ……もう一度、伺えますか。寒気がする、と。
誠司/normal> 朝から少し咳をしてて。夕方には、寒気がするって。
被告人席から、すずの小さな声がした。
すず/firm@stay> ……朝は、元気だった。咳なんか、してなかった。
誠司/laugh> すずちゃんが帰ったあとで、咳き込んでたんだよ。
真柴/normal> 被告人の発言は、記録に残りません。
裁判長/normal> ……記録には残りませんが、聞こえました。続けてください。
!ret
:ce6_p2
千景/normal> 帳場の火鉢に、あたっていた。何時ごろ。
誠司/normal> 6時……10分くらいですかね。
千景/normal> 隣のハルさんは、18時2分ごろ、蔵の錠が「ごとん」と開く音を聞いています。そのあと、錠の音は21時40分まで一度もしなかった。
誠司/sweat> ……じゃあ、蔵に行く前に、話したんだと思います。時刻なんて、いちいち見てませんから。
（言い直した。……「6時10分」と言ったのは、彼自身だ）
!ret
:ce6_p3
千景/normal> 法被に着替えて、6時半に月白堂へ。
誠司/laugh> 新調した法被ですからね。真っ先に袖を通して。点火の係ですから。
誠司/normal> しめ飾りも、僕が外して持っていきました。伯父の代わりに。
!ret
:ce6_p4
千景/normal> 蔵には、近づいてもいない。
誠司/normal> 蔵は伯父の城でしたから。僕は鍵も持たせてもらえなかった。……居候ですからね。
真柴/normal> 証人の言うとおり、蔵の鍵は2本。証人は持っていません。
!ret
:ce6_p5
誠司/laugh> 算盤も弾けないんですよ、僕。伯父によく怒られました。
!ret
:ce6_wrong
裁判長/stern> 弁護人。
!damage 10
!ret
:ce6_hint
傍聴席の治郎が、自分の背中の、肩甲骨のあたりを、手でぱんぱんと払うしぐさをした。
（どんど焼きの写真。……法被の、後ろ姿）
!ret

:ce6_ok
!bgm hansho
千景/objection> 証人。これは、1月14日19時、どんど焼きの点火の瞬間の写真です。
!cg donto
千景/normal> 松明を持つ町内会の係――あなたの後ろ姿です。今年新調した、紺の法被。
千景/objection> その背中の、肩甲骨のあたり。白く汚れています。
!cg off
!fx shake
誠司/sweat> ……あ、それは。
!bgm pursuit
誠司/laugh> 月白堂さんで、粉がついたんですよ。饅頭を受け取ったときに。和菓子屋さんですから。
!checkpoint
!present p_konaya

:p_konaya_ng
誠司/laugh> ……それが、何か？
!damage 10
!ret
:p_konaya_hint
（月岡さんは言った。打ち粉は、前につく。……それに、誠司さんは、どこで饅頭を受け取った？）
!ret
:p_konaya_ok
千景/objection> 月岡さんの注文控えです。「18時30分、店先渡し」。
!showev order_slip
千景/normal> あなたは作業場に入っていない。打ち粉は作業場の外へは出さない決まりです。
千景/normal> それに、打ち粉は前につきます。手、袖、前掛け。――背中に粉をつけている職人は、いません。
!showev off
誠司/sweat> ……じゃ、じゃあ神社で。どんど焼きの灰ですよ。火のそばにいたんですから。
!checkpoint
!present p_ash

:p_ash_ng
誠司/sweat> ほら、関係ないでしょう。
!damage 10
!ret
:p_ash_hint
（あの写真は、いつ撮られたものだった？）
!ret
:p_ash_ok
千景/objection> もう一度、この写真を。
!cg donto
千景/normal> 19時、点火の瞬間です。松明の火は、まだ竹の山に移っていない。
千景/objection> 灰は、まだ、ありません。
!cg off
!fx shake
誠司/strained> ……白い汚れなんて、どこででもつきますよ。法被なんて、毎年使い回しで――
千景/normal> 今年、新調した法被ですね。真っ先に袖を通した、と。昨日、帳場で、あなたが話してくれました。
誠司/strained> ……。
!checkpoint
!present p_jacket

:p_jacket_ng
誠司/strained> ……ほら。
!damage 10
!ret
:p_jacket_hint
（白いもの。払っても落ちないもの。……わたし自身が、一昨日、それを背中につけて歩いた）
!ret
:p_jacket_ok
!bgm stop
千景/normal> 裁判長。証拠を、もうひとつ。わたしの上着です。
裁判長/surprised> ……弁護人の、上着。
千景/normal> 一昨日、丸屋の蔵で、壁にもたれました。背中です。
わたしは上着を脱いで、背を法廷に向けた。紺の布に、白い跡が、手のひらほど残っている。
千景/normal> クリーニングに出しましたが、落ちませんでした。
裁判長/normal> ……記録しておきます。「弁護人の上着、背面に白色の付着物」。
真柴/surprised@stay> ……出しても落ちなかったの、それ。
千景/normal> 仕上がりは、明日です。
傍聴席の誰かが、こらえきれずに鼻を鳴らした。
誠司だけが、笑わなかった。
!wait 1200
!bgm hansho
千景/objection> 丸屋の蔵の内壁は、漆喰です。もたれれば、背中が白くなる。払っても落ちない。
千景/objection> あなたは19時より前に、あの蔵の中で、壁に背中を打ちつけています。――「蔵には近づいてもいない」は、嘘です。
!fx bigshake
!se vibrate
誠司の胸で、携帯が震えた。誠司は取り出して、電源を切った。
!face seiji strained
誠司/strained> ……行きました。蔵に。伯父に、呼ばれて。
誠司/sweat> でも、伯父は生きてた。……生きてたんです。
!checkpoint
!cross ce7

// ---------- 尋問7：ゆさぶる ----------
:ce7_p1
千景/normal> 呼ばれたのは、時計のこと。
誠司/sweat> 小森くんの時計を、流したって。……それで、少し話を。
真柴/normal> 証人。被害者は、なぜ流したことを、わざわざ証人に。
誠司/sweat> ……さあ。伯父の考えることは。
!ret
:ce7_p2
千景/normal> 期限の日だったから、流しても、おかしくない。
誠司/strained> 期限が来たら流れる。それが質屋でしょう。……僕は、店のことはさっぱりですけど。
傍聴席の最前列で、ふみが顔を上げた。
!ret
:ce7_p3
千景/normal> 梯子の上にいて、電気もついていた。
誠司/sweat> ええ。棚を片付けてました。だから僕は、先に帰ったんです。点火がありますから。
!ret
:ce7_p4
千景/normal> 誰かが来た。
誠司/strained> 2時間半もあったんですよ。鍵を持ってるのは、すずちゃんだけで――
すず/shock@stay> ……誠司さん。
誠司/strained> ……ごめん。でも、そういうことになるでしょう。
!ret
:ce7_p5
誠司/strained> 時計だって、蔵から出せるのは、鍵を持ってる人だけです。
!ret
:ce7_wrong
裁判長/stern> 弁護人。
!damage 10
!ret
:ce7_hint
傍聴席のふみが、膝の上で、赤鉛筆の先を、そっと動かした。……書き直すように。
（期限の日に、質草は、誰のものか）
!ret

:ce7_ok
!bgm hansho
千景/objection> 証人。期限の日に、質草は流れません。
!showev ticket
千景/normal> 「期限の日まで、お受け出しになれます」。期限の日いっぱいは、お客さんのもの。流れるのは翌日から。丸屋の人なら、誰でも知っている決まりです。
!showev off
千景/objection> 「期限が来たら流れる」。――そう思っていたのは、1月14日に「流」を書いた人だけです。
!fx bigshake
誠司/strained> …………。
!bgm pursuit
誠司/sweat> そ、それでも。伯父は梯子の上で、電気もついてた。僕が出たときは、生きてた。
!checkpoint
!present p_light

:p_light_ng
誠司/sweat> ……ほら、関係ない。
!damage 10
!ret
:p_light_hint
（21時38分の蔵。……陽太さんが戸を開けたとき、中は）
!ret
:p_light_ok
千景/objection> 21時38分、小森さんが戸を開けたとき、蔵の中は真っ暗でした。翌朝、すずさんが開けたときも。
!showev scene_photo
千景/normal> 平八さんは、梯子の下に倒れていた。引き紐は、入口の脇です。倒れた人の手は、届きません。
!showev off
千景/objection> 平八さんが梯子の上で、電気をつけたまま落ちたのなら、電気は、ついたままのはずです。
千景/normal> 誰かが、蔵を出るときに、引き紐を引いた。
!checkpoint
!present p_lightman

:p_lightman_ng
千景/normal> ……違う。その人は、蔵の中に入っていない。
!damage 10
!ret
:p_lightman_hint
（帳場で、わたしは3回、暗闇に置き去りにされかけた）
!ret
:p_lightman_ok
!bgm stop
千景/normal> 証人。あなたは帳場で、わたしがいるのに、2度、電気を消しました。
千景/normal> 「部屋を出るときは消せ。伯父に叩き込まれて、体が覚えた」と。
千景/normal> ……あなたは、伯父さんを残したまま、電気を消した。
千景/normal> 癖で。
!wait 2500
誠司/strained> …………。
!cutin mitate
千景/normal> この扇を、梯子だとします。
わたしは白い扇を閉じたまま立て、先を指で押さえた。
千景/normal> 蔵の2階の上り口には、手をかける場所がありません。上がる人は、梯子のいちばん上の段を握るしかない。
千景/normal> ――下から腕を引かれれば、握った手は、離れます。
わたしは、扇の先から指を離した。扇が倒れて、机の上で、こつりと鳴った。
!se kotsu
裁判長/normal> ……扇子は記録に残りませんが、説明は残します。
!bgm pursuit
誠司/broken> じゃ、じゃあ……時計は。時計を盗ったのは、すずちゃんかもしれないでしょう。鍵を持ってるんだから。
!checkpoint
!present p_dec20b

:p_dec20b_ng
誠司/strained> ほら、ほら。
!damage 10
!ret
:p_dec20b_hint
（時計が店に入った日。その日、すずさんは――）
!ret
:p_dec20b_ok
千景/objection> 時計が時計の三國に入ったのは、12月20日。その日、すずさんは東京にいました。鍵は首にかけたまま。
千景/normal> 12月20日に蔵の鍵を使えたのは、帳場の引き出しにある、平八さんの鍵だけです。
千景/normal> 夜、その引き出しの戸締まりをしていたのは――
誠司/broken> 証拠は。
!bgm stop
誠司/broken> 僕が時計を売った証拠が、どこにあるんですか。
!fair shift:seiji_final
!wait 2000
千景/normal> ……裁判長。駅前の時計の三國の、古物台帳を、取り寄せていただけますか。買い取りのときには、売った人の身分証が――
真柴/normal> その必要はありません。
真柴が、立ち上がっていた。
真柴/normal> 昨日の夕方、照会しました。被告人が売った証拠になると思ったので。
!se paper
真柴は書類を一枚、掲げた。
真柴/normal> 「12月20日15時10分。懐中時計、国産、手巻き、丸屋の荷札付き。買取価格6万円」。
真柴/normal> 「売主、丸岡誠司。確認書類、運転免許証」。
!ev add kobutsu
真柴は書類を机に置き、魔法瓶の蓋を外し、湯気の立つ生姜湯を一口飲んだ。
!se thermos
真柴/concede> ……検察の見立ては、間違っていました。
!jump breakdown

// =====================================================
// 崩れ
// =====================================================
:breakdown
!wait 1500
!se vibrate
誠司の喪服の胸で、携帯が震えている。
誠司/broken> ……。
誠司はそれを取り出し、電源を切った。すぐにまた、取り出して見た。もう一度、切った。
誠司は、携帯を証言台の上に置いた。今度は、取り出さなかった。
誠司/broken> ……消せば、静かになると思ったんです。
誠司/broken> 会社の電話も、督促も。伯父の、あの顔も。
千景/normal> 蔵の電気も、ですか。
誠司/quiet> ……出るとき、手が勝手に引き紐を引いてました。伯父が、まだ、そこにいるのに。
!wait 2000
法廷のどこからも、音がしなかった。
!wait 1200
千景/normal> 平八さんの前掛けのポケットに、封筒がありました。表書きは「時計」。中に、12万円。
千景/normal> 時計の三國の値札は、12万円です。
!checkpoint
!choice c_envelope

:c_env_ng1
真柴/normal> 詫び？　被害者は、流していないのに。
!damage 10
!ret
:c_env_ng2
裁判長/stern> 弁護人。表書きは「時計」です。
!damage 10
!ret
:c_env_hint
（時計屋の店主は言った。平八さんは「この値段で、取っといてくれ」と）
!ret
:c_env_ok
!bgm kura
千景/normal> 平八さんは、1月10日に時計屋で、あなたが売った時計を見ています。「この値段で、取っといてくれ」と頼んで。13日に、銀行で12万円をおろしています。
千景/normal> そして14日の夕方、小森さんに言いました。「明日来い。必ず渡す」。
千景/normal> 平八さんは、自分のお金で、時計を買い戻すつもりだったんです。
誠司/quiet> ……あれ、俺にも言ったんです。
誠司/quiet> 蔵で。「明日、一緒に時計屋へ行く。わしが買い戻す。お前は、黙って頭を下げとれ。小森の坊主には、わしの手違いだったと言う」って。
誠司/broken> それから、「蔵は、お前には預けられん。すずに頼んである」って。
!wait 1500
誠司/broken> ……俺は、甥なのに。半年、店の前を掃いて、シャッターを上げて。鍵ひとつ、預けてもらえなかった。
誠司/broken> 梯子を上がる伯父の腕を、つかんだんです。なんで、あの子なんだって。……伯父は、落ちた。
誠司/quiet> 事故だったんです。……でも、俺は、電気を消して、台帳に「流」を押して、法被の背中も見ずに、点火に行った。伯父は風邪だって言って。
誠司/quiet> 錠は、閉めなかった。開いてれば、伯父が一人で落ちたように見えるから。
誠司/quiet> ……朝、閉まってたって聞いて、わけがわからなかった。すずちゃんが疑われて、俺、黙ってた。
!wait 2000
わたしは、扇を閉じたまま、長いあいだ黙っていた。
千景/normal> ……誠司さん。平八さんは、あなたに嘘をつくつもりでした。小森さんにも、商店街の人にも。「わしの手違いだった」と。
千景/normal> その嘘で、あなたを預かるつもりだったんです。……取りに来るまで。
誠司は声を出さずに、うなずいた。眼鏡を外して、顔を、両手で覆った。
!bgm off fade 2500
!wait 2000

// =====================================================
// 判決
// =====================================================
:verdict
!bg court_wide fade
!bgm court
裁判長/normal> 検察官。
真柴/normal> ……検察は、本件公訴の維持について、改めて検討します。丸岡誠司については、別途、捜査を。
裁判長/normal> 結構。
!checkpoint
裁判長/normal> 被告人、月岡すずに対する本件公訴について、判決を言い渡します。
!bgm stop
!amb tick
!wait 2000
!amb off
!bgm hansho
!verdict 無罪
!se murmur
傍聴席のざわめき。治郎は、座ったまま動かなかった。ハルさんが、その大きな背中を平手で叩いた。
陽太がヘルメットを宙に放り、取り落として、拾った。
!cg gallery_empty
傍聴席のいちばん端の席が、空いていた。
!wait 1200
!cg off
!gavel
裁判長/normal> 閉廷します。
!court off
!bg court_defense fade
!char mashiba normal
真柴が、わたしの机に紙コップを置いた。湯気が立っている。
真柴/normal> ……一杯、どうぞ。冷えるでしょう、ここは。
千景> ……いただきます。
生姜の匂いが、鼻の奥に抜けた。
真柴/normal> 次は、こうはいかないわよ。
千景> はい。
真柴/normal> それと。その上着、明日、仕上がるのね。
千景> 仕上がります。
真柴/normal> 落ちてるといいわね。
!char off all
!jump epilogue
`]
  });
})(window.HANSHO);
