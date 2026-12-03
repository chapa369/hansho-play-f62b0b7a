/* ch3/scenario_05_court2.js — 法廷2日目（4月15日）（B29〜B38）
 *  尋問4 古賀 → すずめの証言 → どん底 → 人物をつきつける（橘） → 橘の証言 → 人物をつきつける（透）
 *  → 最終尋問 沢井透「トリの40分」（5段：倉庫 → 楽屋口 → 便所 → 動機 → 傷） → 崩れ → 判決 → 番組帳
 */
(function (H) {
  'use strict';
  var MA = { bgm: 'ma', crossBgm: 'ma' };
  function fin(o) { Object.keys(MA).forEach(function (k) { o[k] = MA[k]; }); o.witness = 'toru'; o.wrong = o.wrong || 'ce5_wrong'; return o; }
  H.chapter('ch3', {
    crossExams: {
      ce4: {
        title: 'あの夜の録音', witness: 'koga', wrong: 'ce4_wrong', hint: 'ce4_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['koga_rec'], flags: ['heard_kakusen_adlib'] },
        statements: [
          { id: 's1', face: 'normal', text: '僕は上手の三列目で、初日の夜席を、一番太鼓から鏡開きまで録りました。', press: 'ce4_p1' },
          { id: 's2', face: 'proud', text: '20時51分の追い出しは、小野寺さんじゃなかった。……今は、そう思います。', press: 'ce4_p2' },
          { id: 's3', face: 'proud', text: 'トリの最中は、静かなもんでした。鶴扇師匠の『井戸の茶碗』、いい出来で。', press: 'ce4_p3', present: { koga_rec: 'ce4_ok' } },
          { id: 's4', face: 'normal', text: '途中でアドリブがあって、客席が笑ったくらいです。', press: 'ce4_p4', present: { koga_rec: 'ce4_ok' } },
          { id: 's5', face: 'normal', text: '隣の席の人が途中で立ちましたけど、それくらいです。', press: 'ce4_p5' }
        ]
      },
      ce5a: fin({
        title: 'トリの40分', hint: 'ce5a_hint',
        basis: { evidence: ['koga_rec'], flags: ['heard_chiyo_misu', 'heard_toru_tori'] },
        statements: [
          { id: 's1', face: 'normal', text: 'トリの出囃子を吹いたあと、20時15分に2階の倉庫へ上がりました。', press: 'ce5a_p1', present: { pf_chiyo: 'ce5a_ok', koga_rec: 'ce5a_ok' } },
          { id: 's2', face: 'normal', text: '鏡開きの樽の横で、明日の口上の笛を直していました。', press: 'ce5a_p2', present: { dandori: 'ce5a_ok' } },
          { id: 's3', face: 'normal', text: '20時45分にロビーへ下りた。それまで、誰にも会っていません。', press: 'ce5a_p3' },
          { id: 's4', face: 'smile', text: '追い出しは、源さんのいつもの手でした。ロビーで聞いた。', press: 'ce5a_p4' },
          { id: 's5', face: 'normal', text: 'この手の傷は、21時2分、木槌が入ったとき、樽の箍で切ったものです。', press: 'ce5a_p5' }
        ]
      }),
      ce5b: fin({
        title: 'トリの40分（二）', hint: 'ce5b_hint',
        basis: { flags: ['tachibana_testified'] },
        statements: [
          { id: 's1', face: 'tense', text: '……記憶違いでした。囃子部屋を出たのは、20時29分ごろです。', press: 'ce5b_p1' },
          { id: 's2', face: 'tense', text: '楽屋口の外で、煙草を吸っていました。路地の空気が吸いたくて。', press: 'ce5b_p2', present: { pf_tachibana: 'ce5b_ok' } },
          { id: 's3', face: 'normal', text: 'それから2階に上がって、45分にロビーへ。', press: 'ce5b_p3' }
        ]
      }),
      ce5c: fin({
        title: 'トリの40分（三）', hint: 'ce5c_hint',
        basis: { flags: ['heard_chidori_truth'] },
        statements: [
          { id: 's1', face: 'tense', text: '……便所です。腹の具合が悪くて。', press: 'ce5c_p1', present: { pf_chidori: 'ce5c_ok', koga_rec: 'ce5c_ok' } },
          { id: 's2', face: 'tense', text: '楽屋の便所に、しばらく。言いにくいことでしょう。', press: 'ce5c_p2', present: { pf_chidori: 'ce5c_ok' } }
        ]
      }),
      ce5d: fin({
        title: 'トリの40分（四）', hint: 'ce5d_hint',
        basis: { evidence: ['masa_tape', 'bangumi'], flags: ['heard_murase_kizuchi'] },
        statements: [
          { id: 's1', face: 'tense', text: '……2階へ上がった。内階段で。倉庫にいたのは本当だ。', press: 'ce5d_p1' },
          { id: 's2', face: 'normal', text: '奥の楽屋の前は通ったかもしれない。だが、源さんを殺す理由がない。あの人は恩人だ。', press: 'ce5d_p2', present: { masa_tape: 'ce5d_ok' } },
          { id: 's3', face: 'smile', text: '源さんの太鼓で育ったようなもんです。', press: 'ce5d_p3' }
        ]
      }),
      ce5e: fin({
        title: 'トリの40分（五）', hint: 'ce5e_hint', wrong: 'ce5e_wrong',
        basis: { evidence: ['photo_kagami', 'dandori'], flags: ['heard_murase_kagami', 'heard_toru_hand'] },
        statements: [
          { id: 's1', face: 'tense', text: 'この手は、樽の箍で切ったんです。21時2分、木槌が入ったときに。', press: 'ce5e_p1', present: { photo_kagami: 'ce5e_ok' } },
          { id: 's2', face: 'tense', text: '撥には、前座の指紋しか出ていないでしょう。', press: 'ce5e_p2' },
          { id: 's3', face: 'tense', text: '俺は、奥の楽屋には入っていない。', press: 'ce5e_p3' }
        ]
      })
    },
    choices: {
      c4_time: {
        prompt: 'では、小野寺が倒れたのは――',
        options: [
          { text: '20時51分の追い出しのあと', to: 'c4_ng', wrong: true },
          { text: '20時32分', to: 'c4_ok' },
          { text: '20時10分ごろ', to: 'c4_ng2', wrong: true }
        ],
        hint: 'c4_hint', basis: { evidence: ['koga_rec', 'koga_rec2'] }
      },
      c5d_name: {
        prompt: 'テープのラベルの「沢井政吉」は、誰か――',
        options: [
          { text: '小野寺の弟子', to: 'c5d_name_ng', wrong: true },
          { text: '沢井透の父', to: 'c5d_name_ok' },
          { text: '宮地千代の夫', to: 'c5d_name_ng2', wrong: true }
        ],
        hint: 'c5d_name_hint'
      },
      c5d_why: {
        prompt: '20時51分、透が木槌を落として「誰が叩いてる」と言ったのは――',
        options: [
          { text: '父の手が聞こえて、驚いたから', to: 'c5d_why_ng', wrong: true },
          { text: '小野寺が叩けないことを、知っていたから', to: 'c5d_why_ok' },
          { text: '樽の箍で、手を切ったから', to: 'c5d_why_ng2', wrong: true }
        ],
        hint: 'c5d_why_hint'
      },
      c5e_hand: {
        prompt: '割れた猪口の血が誰のものか、確かめるには――',
        options: [
          { text: '鑑定の照合を待つ', to: 'c5e_ng', wrong: true },
          { text: '撥の指紋を取り直す', to: 'c5e_ng2', wrong: true },
          { text: '証人に、右手の手ぬぐいをほどいてもらう', to: 'c5e_ok' }
        ],
        hint: 'c5e_hint'
      }
    },
    presents: {
      p4_wall: {
        prompt: 'その音が奥の楽屋からだと示すのは？', answer: ['koga_rec2'], ok: 'p4_wall_ok', ng: 'p4_wall_ng', hint: 'p4_wall_hint', profiles: false,
        basis: { evidence: ['koga_rec2'] }
      },
      p_tachi: {
        prompt: '20時32分、被告人を見ていたかもしれない人物は？', answer: ['pf_tachibana'], ok: 'p_tachi_ok', ng: 'p_tachi_ng', hint: 'p_tachi_hint', profiles: true,
        basis: { flags: ['saw_stairs', 'heard_koga_neighbor', 'suzume_saw_silver'] }
      },
      p_toru: {
        prompt: 'トリの40分、所在を確かめられない者は？', answer: ['pf_toru'], ok: 'p_toru_ok', ng: 'p_toru_ng', hint: 'p_toru_hint', profiles: true,
        basis: { flags: ['heard_toru_tori', 'heard_kakusen_komado', 'heard_chidori_truth'] }
      },
      p5d_credit: {
        prompt: '政吉の手が、別の人の名前で刷られていた証拠は？', answer: ['bangumi'], ok: 'p5d_credit_ok', ng: 'p5d_credit_ng', hint: 'p5d_credit_hint', profiles: false,
        basis: { evidence: ['bangumi'] }
      },
      p5d_knew: {
        prompt: '20時51分、透が「誰が叩いてる」と言ったことを示すのは？', answer: ['pf_murase', 'pf_toru'], ok: 'p5d_knew_ok', ng: 'p5d_knew_ng', hint: 'p5d_knew_hint', profiles: true,
        basis: { flags: ['heard_murase_kizuchi'] }
      },
      p5e_komo: {
        prompt: '「菰を外すときに切った」を崩すのは？', answer: ['dandori'], ok: 'p5e_komo_ok', ng: 'p5e_komo_ng', hint: 'p5e_komo_hint', profiles: false,
        basis: { evidence: ['dandori'] }
      }
    },
    scenario: [`
:court2_start
!where 法廷2日目
!bg court_lobby fade
!bgm stop
!caption 4月15日　午前10時\n霞ヶ丘地方裁判所　第2法廷
!bg court_wide fade
!bgm court
!court on
!gavel
真柴/normal> 弁護人は昨夕、高座に上がったそうですね。
千景/normal> 代演です。
真柴/sharp> 木戸の外で、裁判長らしき方を見たという話も。
裁判長/surprised> （咳払い）……記録には。
!bgm pause 700
真柴/normal> 残しません。
真柴/sharp> 落語のことは、話さない人じゃなかったの？
千景/normal> ……昨日、話しました。一席だけ。
真柴/normal> 結構。では、検察の論を。被告人は追い出しを叩いた。粉の上の指紋がそれを示す。被害者は20時51分より前に殺されていた。
裁判長/normal> 弁護人。
千景/normal> 弁護側は、証人を申請します。古賀鉄平さん。……初日の夜、客席にいた人です。
!checkpoint
!char koga normal
真柴/sharp> 異議あり。この証人の証拠は、違法な録音です。
裁判長/normal> 録音の是非は、別の場所で問いましょう。ここで問うのは、音です。
古賀/ashamed> ……録ってません。
裁判長/stern> 証人。
古賀/ashamed> 録りました。
!char off all
!cross ce4

// ---------- 尋問4：ゆさぶる ----------
:ce4_p1
千景/normal> ……もう一度、伺えますか。なぜ、録るんです。
古賀/ashamed> 録ってたのは、僕のためです。寄席の音は、その晩で消えるから。
古賀/normal> 同じ噺家の同じ噺でも、二度と同じには鳴らない。消えたら、もう、誰も確かめられない。
真柴/sharp> 規則を破る理由にはなりません。
古賀/ashamed> ……はい。
裁判長/normal> 証人。その晩の音は、消えずに残っているのですね。
古賀/proud> 1秒も欠けずに。
!ret
:ce4_p2
古賀/proud> 小野寺さんの追い出しは、よその寄席で30回録ってます。最後の三つの前に間があったのは、あの晩だけです。
真柴/normal> 検察も、そこはすでに認めています。叩いたのは被告人。
古賀/normal> ……はい。
!ret
:ce4_p3
古賀/proud> 客席で物音なんか、咳くらいです。鶴扇師匠の間は、客が息を止めるくらい、静かで。
千景/normal> 静か。
古賀/normal> 静かでした。……あ、でも、便所の水の音が二回。霞座名物の。
!bg court_wide cut
傍聴席で、千鳥さんが顔を伏せた。
!ret
:ce4_p4
古賀/proud> 「おや、楽屋で誰か転びましたかな。小判の音にしちゃ、重い」。ウケました。
古賀/normal> 師匠の、ああいうとっさの一言が好きなんです。録ってないと、聞き逃すんですよ、ああいうのは。
!ret
:ce4_p5
古賀/normal> 銀髪の、白い背広の人です。20時25分に立って、追い出しの途中で戻ってきました。
!bg court_wide cut
傍聴席の端で、橘検事は動かなかった。
古賀/normal> 上着の肩が、少し冷たかったんです。外に出てたんだと思います。
!flag heard_koga_neighbor
!ret
:ce4_wrong
古賀/shock> えっ、それ、何ですか。
真柴/sharp> 弁護人。証人を混乱させないで。
!damage 10
!ret
:ce4_hint
!bg court_wide cut
傍聴席の文吾さんが、自分の膝を、どすん、と一度叩いた。
（静かな客席の、静かじゃない1秒。……アドリブの直前）
!ret

:ce4_ok
!bgm hansho
千景/objection> 20時32分7秒。アドリブの直前に、この音が入っています。
!se thud_wall
古賀/shock> ……あ。それ、僕、ずっと鶴扇師匠の張り扇か何かだと。
千景/normal> 鶴扇師匠のアドリブは「楽屋で誰か転びましたか」。師匠は、楽屋の奥から音がしたと聞いて、そう言ったんです。
!checkpoint
真柴/sharp> 待った！　楽屋は物の多いところ。どこで何が倒れたか、わかるものですか。
!present p4_wall
:p4_wall_ng
真柴/sharp> それで、壁の向こうがわかるの？
!damage 10
!ret
:p4_wall_hint
（昨日の高座。……同じ席で、同じ壁）
!ret
:p4_wall_ok
!bgm hansho
千景/objection> 昨日、わたしは同じ高座に上がりました。奥の楽屋で、人が一人、鏡台の脇の壁に体を当てた。同じ席で録った音です。
!se thud_wall
!wait 900
!se thud_wall
裁判長/normal> ……同じに聞こえますな。
真柴/normal> 同じ音に聞こえる、と言えば同じです。
（認めてはいない。生姜湯は、注がれない）
!checkpoint
!choice c4_time
:c4_ng
真柴/sharp> では、あの音は何だったの。
!damage 10
!ret
:c4_ng2
裁判長/stern> 20時10分は、トリが上がった時刻です。録音には、まだ何もありません。
!damage 10
!ret
:c4_hint
（音と、アドリブ。……録音の時刻）
!ret
:c4_ok
!bgm cross
千景/normal> 20時32分です。小野寺さんは、そのとき、奥の楽屋で倒れた。
裁判長/normal> 被害者は20時32分に倒れた。……では、追い出しを叩いたのは。
!fair shift:time-2032
千景/normal> 被告人です。被告人に、話させてください。
!char off all
!bg court_wide fade

// ---------- すずめの証言（B31） ----------
!bgm sad
!char suzume b_normal
すずめが証言台に立った。藍の着物に、黒い角帯。右手を、もう隠していない。
すずめ/b_firm> 20時20分、師匠に叱られて、非常階段の3階で泣いてました。泣きながら、『道灌』の稽古をしてました。
すずめ> 20時47分に下りました。20時50分にトリが下りて、追い出しが鳴らなくて。囃子部屋は、空でした。
!cg oidashi
!se oidashi_ma
すずめ/b_normal> 師匠の撥はなかったので、予備で叩きました。……師匠に教わった手で。
!cg off
すずめ/b_cry> 新聞に、名人の最後の追い出しって。……師匠に、残してあげたかった。だから、叩いてないって言いました。ごめんなさい。
!pr upd pf_suzume drum

// ---------- 真柴の反撃とどん底（B32） ----------
真柴/normal> 被告人の誠実さには、敬意を払います。
真柴/sharp> ……20時32分。被告人は、どこにいたのでしたか。
すずめ/b_normal> 非常階段の、3階に。
真柴/sharp> 誰か、それを見ていた人は。
すずめ> ……。
真柴/sharp> 20時20分に大部屋を出た被告人を、次に見た人はいない。奥の楽屋は、大部屋から廊下で十歩。
真柴/sharp> 被告人には、20時32分に被害者を殴り、非常階段で泣き、20時51分に何食わぬ顔で追い出しを叩く時間がある。
真柴/normal> しかも被告人は、この法廷で二度、嘘をついた。大部屋のこと。追い出しのこと。
!bgm off fade 2000
!wait 2000
裁判長/stern> ……弁護人。ほかに、主張は。
!wait 4000
すずめ/b_cry> 姉さん。……もういいです。
千景/hurt> ……。
すずめ/b_cry> あたしが叩いて、あたしが嘘ついた。それで十分でしょ。……あたしがやったってことで、いいです。
裁判長/surprised> 被告人。それは。
すずめ/b_firm> いいんです。前座が一人いなくなっても、木戸は開きますから。
!char chikage hurt
!se kata
わたしの手の中で、閉じた白扇の親骨が、かた、と鳴った。法廷のどこからも、音がしない。
!bg court_wide cut
傍聴席で、文吾さんが立ち上がりかけて、座った。竹皮の包みを握る手が白い。
!wait 2500
（非常階段の3階。……3年前、わたしはあそこで泣いていた。誰にも見られていないと思っていた）
（泣いている前座は、路地の出口から、まっすぐ見える）
（……すずめさんは言った。下の路地に、銀色の頭。古賀さんは言った。隣の銀髪が、20時25分に立った）
!checkpoint
!present p_tachi
:p_tachi_ng
裁判長/stern> 弁護人。その人が、20時32分に何を見たと？
!damage 20
!ret
:p_tachi_hint
!bg court_wide cut
傍聴席の文吾さんが、空いた隣の席を指さして、それから天井を見上げた。
（隣の席の、銀髪。……見上げていた人）
!ret
:p_tachi_ok
!bgm stop
千景/normal> 裁判長。証人を申請します。……傍聴席の、橘宗一郎検事を。
!bg court_wide cut
傍聴席がざわめいた。真柴さんが振り返る。
橘検事は、長く黙っていた。それから、立ち上がった。証言台まで、歩いてくる。
!char tachibana quiet
橘> 4月11日、私は客席の上手三列目にいた。20時25分に席を立ち、外へ出た。20時28分から20時42分まで、霞座の裏の路地にいた。
橘> 非常階段の3階の踊り場に、前座の娘がいた。泣いていた。それから、何かを繰り返しつぶやいていた。……『道灌』だった。七重八重、のところで、三度つかえていた。
橘/normal> 20時42分に、私は路地を出た。その間、娘は一度も階段を下りていない。楽屋口からも、裏口からも、誰も出てこなかった。
!pr upd pf_tachibana testimony
!flag tachibana_testified
真柴/sharp> 橘くん。なぜ、路地に。
橘/normal> 答える必要はない。
真柴/sharp> 検事が、事件の夜に、現場の裏の路地で、14分。
橘/quiet> 嘘をつかないことと、すべてを話すことは、別です。
!wait 1500
!char mashiba concede
真柴は魔法瓶の蓋を外し、注いで、一口飲んだ。
!se thermos
真柴/concede> ……あなたが嘘をつかないことは、地検の全員が知っている。
橘/quiet> 私は、あの晩、事実を見ていた。見ていたのに、それが事実になる場所を知らなかった。……遅れて、申し訳ない。
橘検事は、被告人席に向かって、頭を下げた。
!char suzume b_cry
すずめ/b_cry> ……あの、銀色の頭。
橘/normal> 上から見えましたか。
すずめ/b_normal> ずっと、こっち見てました。
橘/quiet> ……そうでしたか。
!fair shift:suzume-clear
!char off all
!bgm hansho
裁判長/normal> 被告人は20時28分から42分まで、非常階段にいた。……では、20時32分に奥の楽屋にいたのは、誰か。
千景/normal> 鶴扇師匠は、高座の上。録音が、声を途切れずに残しています。
千景/normal> 千代さんは、囃子部屋の小窓。鶴扇師匠が、トリのあいだ一度も消えなかったと言っています。
千景/normal> 千鳥さんは、楽屋の便所。20時31分と36分の水の音が、録音にあります。村瀬さんは、木戸。古賀さんは、客席で録音を。
千景/normal> そして、被告人と橘検事は、互いを見ていた。
!checkpoint
!present p_toru
:p_toru_ng
真柴/sharp> その人の居場所は、もう確かめられています。
!damage 10
!ret
:p_toru_hint
（トリの間、2階の倉庫に一人でいた、と言った人）
!ret
:p_toru_ok
!bgm stop
千景/normal> 笛の、沢井透さんです。20時15分から45分まで、2階の倉庫に一人でいた、と。
!fair shift:toru
真柴/normal> ……検察は、沢井透を証人として呼びます。確かめるのは、検察の仕事ですから。
!char off all
!bg court_wide fade
!wait 800

// =====================================================
// 最終尋問：沢井透「トリの40分」
// =====================================================
!char toru normal
透は証言台に立つと、一礼して、帯から古い錦の笛袋を抜き、証言台に置いた。右手には、白い手ぬぐい。
透> 源さんの太鼓で育ったようなもんです。
!checkpoint
!cross ce5a

// ---------- R1 ----------
:ce5a_p1
千景/normal> ……もう一度、伺えますか。20時15分に、倉庫へ。
透/normal> 出囃子を吹き終わって、すぐ。鶴扇さんのマクラが始まったころです。
透> 口上の「寿」の笛が、高い音で少しかすれるんで。明日までに直したかった。
真柴/normal> 笛方としては、自然な行動です。
!ret
:ce5a_p2
千景/normal> 樽の横で。
透/normal> 鏡開きの樽が、倉庫にあったんです。その横に座って。
透/smile> 樽の匂いの中で笛を吹くと、木の音がするんですよ。
!ret
:ce5a_p3
透/normal> 45分に下りて、樽を台に載せるのを手伝いました。村瀬さんと。
透> それまでは、一人です。倉庫ってのは、そういう場所です。
!ret
:ce5a_p4
透/smile> ロビーで聞きました。出てけ、出てけ。……源さんの、いつもの手でした。
透さんは言葉を区切るたびに、短く息を吸った。
!ret
:ce5a_p5
透/normal> 木槌が入ったときに、手をついたら。笛吹きが手を切るなんて、親父に怒られる。
!ret
:ce5_wrong
透/smile> ……そうでしょう。
透さんは、少しだけ落ち着きを取り戻したように見えた。
真柴/sharp> 弁護人。最後の尋問で、的を外さないで。
!damage 10
!ret
:ce5a_hint
!bg court_wide cut
傍聴席の文吾さんが、両手でたらいの中を回すしぐさをした。
（婆さんは目で覚えてる。……御簾が揺れたのは、高座の、どのしぐさのとき）
!ret
:ce5a_ok
!bgm stop
千景/objection> トリのあいだ、囃子部屋で、千代さんは高座のしぐさを見ていました。御簾が揺れたのは、高木様が仏様を洗うしぐさのとき。
千景/objection> 古賀さんの録音で、そのしぐさは20時29分。……あなたは、20時29分まで、千代さんの横にいた。
千景/normal> それに、あなたの言う「樽の横」には、20時20分から、もう樽はありません。村瀬さんが一人で下ろしています。
透/tense> ……。
!bgm ma
!checkpoint
!cross ce5b

// ---------- R2 ----------
:ce5b_p1
透/tense> 記憶違いです。囃子部屋は暗いし、噺は長い。時計なんか見ません。
!ret
:ce5b_p2
透/tense> 楽屋口の外は、路地の風が入る。喉を冷ましたかったんです。笛吹きの癖です。
!ret
:ce5b_p3
透/normal> 吸い終わって、内階段で2階へ。倉庫で手を……笛を、直して。
（いま、「手を」と言いかけた）
!ret
:ce5b_hint
（路地に、20時28分から42分まで、誰が立っていたか。……わたしは、もう知っている）
!ret
:ce5b_ok
!bgm stop
千景/objection> 路地には、20時28分から42分まで、橘検事が立っていました。楽屋口からも、裏口からも、誰も出てこなかった。
!bg court_wide cut
傍聴席の端で、橘検事は動かなかった。
透/breath> ……。
透さんの息つぎが、一つ増えた。
!bgm ma
!checkpoint
!cross ce5c

// ---------- R3 ----------
:ce5c_p1
透/tense> 言わせないでくださいよ。……腹の具合が悪かったんです。
!ret
:ce5c_p2
透/tense> 楽屋の便所に、しばらく。それだけです。
!ret
:ce5c_hint
（紙切りの姐さんの、腹具合。……楽屋の便所は、一つ）
!ret
:ce5c_ok
!bgm stop
千景/objection> 楽屋の便所は一つです。20時26分から36分まで、そこには――
!bg court_wide cut
千鳥/laugh@stay> あたしよ！　腹を下してたのは！
!bgm pause 600
!bg court_wide cut
傍聴席が笑った。裁判長が木槌を持ち上げて、下ろさなかった。透さんだけが、笑わなかった。
裁判長/stern> 傍聴席。……記録には、残します。
!bg court_wide cut
千鳥/sheepish@stay> 残すの！？
千景/normal> 誰も戸を叩かなかった、と千鳥さんは言っています。録音にも、20時31分と36分に水の音がある。
透/breath> ……2階へ、上がった。内階段で。倉庫にいたのは、本当だ。
真柴/sharp> 証人。覚えていない、で通る時間ではありません。
!bgm ma
!checkpoint
!cross ce5d

// ---------- R4 ----------
:ce5d_p1
透/tense> 内階段は、奥の楽屋の襖の前を通ります。……通ったかもしれない。だが、それだけだ。
!ret
:ce5d_p2
透/normal> 源さんは、俺の親父の弟子でした。親父が倒れて、源さんが継いだ。……恩人の弟子を、殺す理由がない。
!ret
:ce5d_p3
透/smile> 口が悪くて、酒くさくて。でも、源さんが叩くと、客が帰りたがらなかった。
!ret
:ce5d_hint
!bg court_wide cut
傍聴席で、文吾さんが古い何かを耳に当てるしぐさをした。
（古い店の古い味。……名前が書いてあった）
!ret
:ce5d_ok
!bgm ma
千景/objection> 霞座の木戸に、古いテープがありました。20年前の、霞座の追い出しです。
!se oidashi_tape
!char toru tense
最後の三つの前で、古い太鼓が、一拍、息を止めた。証言台で、透さんの唇がかすかに動いた。同じところで、息を止めていた。
!showev masa_tape left
千景/normal> ラベルには、名前があります。
!checkpoint
!choice c5d_name
:c5d_name_ng
真柴/sharp> 根拠は？
!damage 10
!ret
:c5d_name_ng2
裁判長/stern> 証人の家族の話を、推測でしてはいけません。
!damage 10
!ret
:c5d_name_hint
（「親父も、20年前まで、ここで鳴り物を」。……沢井という名）
!ret
:c5d_name_ok
!showev off
千景/normal> 沢井政吉。……あなたのお父さんです。
透/tense> ……。
千景/normal> 霞座の追い出しは、もとは政吉さんの手だった。最後の三つの前に、一拍の間がある手。
千景/normal> 小野寺さんが継いでから、その間がなくなった。
!checkpoint
!present p5d_credit
:p5d_credit_ng
透/smile> ……それが、何か。
!damage 10
!ret
:p5d_credit_hint
（ロビーのポスター。囃子の欄）
!ret
:p5d_credit_ok
千景/objection> 初日の番組です。「追い出し太鼓　小野寺源一（作調）」。
透/tense> ……刷ってあるだろう。小野寺源一、作調。
透/tense> 親父の名前は、どこにもない。
!bg court_wide cut
傍聴席が、静まった。
千景/normal> 20時51分の追い出しには、政吉さんの間がありました。百二十人は、小野寺さんの追い出しだと思って聞いていた。
千景/normal> でも、一人だけ、違うことを言った人がいます。
!checkpoint
!present p5d_knew
:p5d_knew_ng
真柴/sharp> その人が、追い出しのとき何を？
!damage 10
!ret
:p5d_knew_hint
（木戸の村瀬さんが、ロビーで聞いた一言）
!ret
:p5d_knew_ok
千景/objection> 村瀬さんが聞いています。追い出しの最中に、あなたは樽の横で木槌を落とし、真っ青になって言った。「……誰が叩いてる」。
!checkpoint
!choice c5d_why
:c5d_why_ng
千景/sweat> ……いいえ。父の手に驚いたなら、「誰が」とは言わない。百二十人は、小野寺さんだと思っていた。
!damage 10
!ret
:c5d_why_ng2
裁判長/stern> 手を切ったのは21時2分だと、証人は言っています。20時51分ではない。
!damage 10
!ret
:c5d_why_hint
（百二十人が小野寺さんの音だと思っていたとき、一人だけ「誰が」と訊いた）
!ret
:c5d_why_ok
千景/objection> 小野寺さんが叩けないことを、あなたは知っていたからです。
千景/objection> 20時51分、小野寺さんは、もう奥の楽屋で倒れていた。……それを知っていたのは、倒れさせた人だけです。
!fx shake
透/breath> ……。
透/tense> だが、それで俺が殴った証拠になるか。……撥には、前座の指紋しかない。
!bgm ma
!checkpoint
!cross ce5e

// ---------- R5 ----------
:ce5e_p1
透/tense> 木槌が入ったとき、とっさに樽に手をついて。……箍の継ぎ目が、ささくれていた。
!ret
:ce5e_p2
透/tense> 鑑識が調べたんでしょう。前座と、源さんの指紋だけだ。
!ret
:ce5e_p3
透/tense> 襖の前を通っただけです。……入っていない。
!ret
:ce5e_wrong
透/smile> ……そうでしょう。
真柴/sharp> 弁護人。最後の一歩で、足を滑らせないで。
!damage 20
!ret
:ce5e_hint
!bg court_wide cut
傍聴席で、文吾さんが両手を胸の前で四角く構えた。シャッターを押すしぐさ。
（写真の、樽の蓋）
!ret
:ce5e_ok
!bgm stop
千景/objection> ロビーの記念写真です。村瀬さんが撮った。21時1分。木槌を入れる前に。
!showev photo_kagami left
千景/objection> 樽の蓋は、まだ割られていない。……そして、写真の右端のあなたの右手には、もう、手ぬぐいが巻いてある。
透/breath> ……菰を、外すときに。先に、切ったんだ。
!showev off
!checkpoint
!present p5e_komo
:p5e_komo_ng
透/smile> ……そうでしょう。
!damage 20
!ret
:p5e_komo_hint
（村瀬さんの段取り帳。菰を外したのは）
!ret
:p5e_komo_ok
千景/objection> 鏡開きの段取り帳です。「20時20分、樽を倉庫から下ろす、村瀬。菰を外す、村瀬」。あなたが手伝ったのは、20時45分からです。
透/breath> ……。
真柴/normal> 裁判長。検察から、一つ。
真柴さんが、書類を一枚、書記官に渡した。
真柴/normal> 被告人の罪を固めるために、検察が取り寄せた鑑定書です。奥の楽屋の割れた猪口の破片。……血が二種類。一つは被害者。もう一つは、男性一人。被告人のものではありません。
!ev add kantei
!ev upd choko kantei
真柴/sharp> 検察は、事実を出します。……それがどちらを指していても。
!cutin mitate
千景/normal> この扇を、樫の撥だとします。
わたしは右手に白扇を握り、その上から、左手で手ぬぐいを巻くように覆った。
千景/normal> 猪口を握りつぶして切った手に、手ぬぐいを巻く。その手で撥を握れば、指紋は残らない。……撥の握りの革が、一か所だけ、布でこすったように光っていたのは、そのためです。
!checkpoint
!choice c5e_hand
:c5e_ng
真柴/normal> 照合は、対照の試料がなければできません。
!damage 20
!ret
:c5e_ng2
裁判長/stern> 撥の指紋は、すでに記録にあります。
!damage 20
!ret
:c5e_hint
（いま、確かめられるものが、証言台の上にある）
!ret
:c5e_ok
千景/objection> その話は、筋が通りません。
!fx shake
千景/normal> ……沢井さん。その手ぬぐいを、ほどいてください。
!jump toru_break

// =====================================================
// 崩れ（第14章）
// =====================================================
:toru_break
!bgm stop
!char toru tense
透は右手を、袖に入れた。
裁判長/stern> 証人。
!char toru breath
透さんは胸に左手を当てた。息が、続かない。
透/breath> ……樽の、……箍で。
!wait 2500
長い沈黙のあとで、透さんは手ぬぐいをほどいた。
掌に、三日月の形の傷。猪口の縁の形だった。
!char toru quiet
透/quiet> ……猪口を、握りつぶしたんです。源さんが、笑ったから。
!wait 1500
透/quiet> 親父が倒れたのは、20年前です。源さんは親父の弟子でした。……源さんが継いで、半年で、番組に名前が刷られた。小野寺源一、作調。
透> 間を抜いたんです。最後の三つの前の、一拍。親父の手は、そこで客が息をのむ。源さんの手は、そこを詰めて、客を早く帰す。テレビに出たのは、そっちでした。
透> 親父は、何も言わなかった。翌年、死にました。
透> あの晩、奥で源さんが鶴扇さんの燗酒を飲んでた。親父の名前を出したら、笑われた。「政さんの手は、俺が直してやったから客に受けた。看板は俺だ」。
透/breath> 気がついたら、猪口を握りつぶしてた。手ぬぐいを巻いた。……膳の上に、源さんの撥袋があった。
透/quiet> 階段で倉庫に上がって、手を押さえてた。45分に、ロビーへ下りた。……そしたら、追い出しが鳴った。
透> 親父の手でした。間があった。……源さんは、奥で死んでるのに。誰が、親父の手を。
!wait 1500
透/quiet> ……あの晩の、追い出し。もう一度、聞かせてもらえませんか。
!char judge normal
裁判長は、しばらく黙っていた。それから、うなずいた。
!bg court_wide cut
傍聴席の古賀さんが、震える指で録音機の再生を押した。
!se oidashi_ma
出てけ、出てけ、と軽い太鼓が法廷に鳴る。
!char toru quiet
最後の三つの前の、一拍の間。透さんは、その間で、深く息を吐いた。
!wait 3000
裁判長/normal> ……被告人。何か、言いたいことがあるようですね。
!bg court_wide cut
被告人席のすずめが、許しを得て、証言台の横へ進み出た。
!char suzume b_cry
すずめ/b_cry> ……師匠は、あの間が叩けなかったんです。
!bgm title
すずめ/b_normal> 酒で手がふるえて。間を置くと、次の一打が乱れる。だから抜いた。……夜中の稽古場で、あたしに教えるとき、師匠は自分では叩かなかった。口で、こう。
すずめは、証言台の柵を指で叩いた。三つの前で、止まる。
すずめ/b_normal> 「ここで、息を一つ捨てる。いちばんいい音は、そのあとに来る」。
透/quiet> ……それは、笛の。
すずめ/b_cry> 「これは政さんの手だ。俺のじゃねえ。客の前で叩くな。……いつか、政さんの名前で叩ける日が来たら、お前が叩け」。
!wait 2500
透/quiet> ……源さんは、親父の手を。
透/quiet> 盗んだんじゃない。……預かってたのか。
!wait 2000
千景/normal> 小野寺さんは、客の前では、嘘の手を叩いていました。本当の手は、前座にだけ預けた。
千景/normal> その前座が、あの晩、客の前で、本当の手を叩いたんです。……あなたが聞いたのは、それです。
!char toru quiet
透さんはうなずいた。証言台の笛袋を、両手で持った。
!bgm off fade 2000
!char mashiba concede
真柴さんが、魔法瓶の蓋を外して、生姜湯を注いだ。湯気が立った。真柴さんは、それを飲まずに、蓋を閉めた。
!se thermos
真柴/concede> ……今日のは、苦い。
!char off all
!wait 1000

// ---------- 判決（B37） ----------
!bg court_judge fade
!bgm court
裁判長/normal> 被告人、白鶴亭すずめ、本名・長谷部葵。
裁判長/normal> 本件について、当法廷は――
!bgm stop
!wait 2000
!verdict 無罪
!se verdict
!bgm hansho
裁判長/normal> 被告人に、無罪を言い渡します。
!gavel
!bg court_wide fade
傍聴席で、鬼頭さんが目を閉じて、深く息をついた。
鬼頭/totonotta@stay> ……娘に、メールしてみるか。鬼の顔のやつで。
!court off

// ---------- 閉廷後（B38） ----------
:court2_after
!bg corridor fade
!bgm office
!char suzume b_smile left
!char chikage normal right
すずめ/b_smile> 姉さん、あたし、14日の高座。
千景> 代わりに上がりました。
すずめ> 知ってます。古賀さんが録ってたって。
千景> ……あの人は、何でも録っています。
すずめ/b_normal> 聞かせてもらいます。言い間違い、いくつありました？
千景> 二つです。
すずめ/b_smile> 勝った、と思ってます？
千景> 思っています。
!char bungo normal center
文吾さんが、二人のあいだに竹皮の包みを差し出した。
文吾> 泣いたあとは、塩気だ。
すずめ/b_normal> 泣いてませんけど。
文吾/idea> 法廷で三回泣いてたぞ。
すずめ/b_cry> ……数えないでくださいよ。
!char off all
!char judge fanboy
裁判長/fanboy> 弁護人。……これは、裁判官としてではなく。
大庭裁判長が、袂から番組帳を出した。
!doc bancho
千景> ……木戸の外にて。
裁判長/normal> 中に入っては、筋が通りませんからな。
!bgm pause 700
千景> わたしの台詞です。
裁判長/fanboy> 拝借しました。……ここに、ひとつ。
!doc off
わたしは筆を取った。手が、一度止まった。それから、「白鶴亭ちかげ」と書いた。
千景> これが、最後です。
裁判長/normal> ……では、大事に預かります。
裁判長/normal> 30年分ですからな。……3年前の大晦日の頁など、いまだに開けません。
!seriescollect signatures 白鶴亭ちかげ
!series ch3_tachibana_testified true
!char off all
!bgm off fade 1500
!jump epilogue
`]
  });
})(window.HANSHO);
