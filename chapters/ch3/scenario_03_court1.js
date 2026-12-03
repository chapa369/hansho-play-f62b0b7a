/* ch3/scenario_03_court1.js — 法廷1日目（4月13日）（B14〜B18）
 *  尋問1 鬼頭「事件の概要」 → 尋問2 千鳥「20時18分の小言」 → 尋問3 千代「源さんの追い出し」 → 真柴の反転
 */
(function (H) {
  'use strict';
  H.chapter('ch3', {
    crossExams: {
      ce1: {
        title: '事件の概要', witness: 'kito', wrong: 'ce1_wrong', hint: 'ce1_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['spare_bachi'], flags: ['heard_suzume_night'] },
        statements: [
          { id: 's1', face: 'normal', text: '小野寺源一は21時6分、奥の楽屋で倒れているのを見つかった。見つけたのは被告人だ。', press: 'ce1_p1' },
          { id: 's2', face: 'normal', text: '凶器は被害者の樫の撥。被告人の指紋が出ている。', press: 'ce1_p2' },
          { id: 's3', face: 'normal', text: '20時51分、被害者は囃子部屋で追い出し太鼓を叩いた。客席の120人が聞いている。', press: 'ce1_p3', present: { spare_bachi: 'ce1_ok' } },
          { id: 's4', face: 'normal', text: '叩き終えると、いつものように自分の撥を撥袋にしまって、奥の楽屋へ一杯やりに行った。', press: 'ce1_p4', present: { spare_bachi: 'ce1_ok' } },
          { id: 's5', face: 'angry', text: '21時の鏡開きの写真に写ってないのは、被害者、被告人、宮地千代の3人だけだ。', press: 'ce1_p5' }
        ]
      },
      ce2: {
        title: '20時18分の小言', witness: 'chidori', wrong: 'ce2_wrong', hint: 'ce2_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['netacho'] },
        statements: [
          { id: 's1', face: 'serious', text: '20時18分、小野寺さんが大部屋で、すずめちゃんを怒鳴ったの。「14日の開口一番は取り消させた」って。', press: 'ce2_p1' },
          { id: 's2', face: 'normal', text: 'すずめちゃんは真っ赤になって、「……殺ってやる」って言ったのよ。あたしは聞いた。', press: 'ce2_p2', present: { netacho: 'ce2_ok' } },
          { id: 's3', face: 'normal', text: 'それから泣いて、楽屋口から飛び出してった。20時20分よ。', press: 'ce2_p3' },
          { id: 's4', face: 'sheepish', text: 'あたしは20時25分に大部屋を出て、ロビーで紙を切ってた。鏡開きまでずっと。', press: 'ce2_p4' },
          { id: 's5', face: 'serious', text: 'すずめちゃんのことは、それっきり見てないわ。悲鳴まで。', press: 'ce2_p5' }
        ]
      },
      ce3: {
        title: '源さんの追い出し', witness: 'chiyo', wrong: 'ce3_wrong', hint: 'ce3_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['hearing_aid'], flags: ['saw_chiyo_lips'] },
        statements: [
          { id: 's1', face: 'normal', text: 'あたしは20時49分に囃子部屋を出て、楽屋口で一服してた。', press: 'ce3_p1' },
          { id: 's2', face: 'normal', text: '20時51分、追い出しが鳴った。源さんの太鼓だよ。', press: 'ce3_p2' },
          { id: 's3', face: 'angry', text: '45年あの人の横で弾いてきた。戸の外からだって、源さんの音は分かる。', press: 'ce3_p3', present: { hearing_aid: 'ce3_ok' } },
          { id: 's3b', hidden: true, face: 'angry', text: '楽屋口の戸は閉まってたけどね、源さんの太鼓は戸なんか通る。', press: 'ce3_p3b', present: { hearing_aid: 'ce3_ok' } },
          { id: 's4', face: 'normal', text: '予備の撥だろうが何だろうが、源さんが叩けば源さんの音さ。', press: 'ce3_p4' },
          { id: 's5', face: 'normal', text: '追い出しのあと、楽屋口を出入りした者はいない。あたしが立ってたんだから。', press: 'ce3_p5' }
        ]
      }
    },
    choices: {
      c1_death: {
        prompt: '被害者の死因は――',
        options: [
          { text: '首を絞められたことによる窒息', to: 'c1_death_ng', wrong: true },
          { text: '後頭部の打撲による脳挫傷', to: 'c1_death_ok' },
          { text: '酒に酔って倒れたことによる事故', to: 'c1_death_ng2', wrong: true }
        ],
        hint: 'c1_death_hint', basis: { evidence: ['autopsy'] }
      },
      c1_spare: {
        prompt: '予備の撥が示すことは――',
        options: [
          { text: '予備の撥は、事件とは関係がない', to: 'c1_spare_ng', wrong: true },
          { text: '被告人が、撥をすり替えた', to: 'c1_spare_ng2', wrong: true },
          { text: '追い出し太鼓は、予備の撥で叩かれた', to: 'c1_spare_ok' }
        ],
        hint: 'c1_spare_hint', basis: { evidence: ['spare_bachi'], flags: ['heard_suzume_night'] }
      },
      c3_chiyo: {
        prompt: '千代の証言で、崩れたのは――',
        options: [
          { text: '追い出しが鳴った時刻', to: 'c3_ng', wrong: true },
          { text: '追い出しを叩いたのが小野寺だという、ただ一つの耳の証言', to: 'c3_ok' },
          { text: '千代のアリバイ', to: 'c3_ng2', wrong: true }
        ],
        hint: 'c3_hint'
      }
    },
    presents: {
      p1_rule: {
        prompt: '小野寺が予備の撥を使わないことを示すのは？（人物）',
        answer: ['pf_suzume', 'pf_chiyo'], ok: 'p1_rule_ok', ng: 'p1_rule_ng', hint: 'p1_rule_hint', profiles: true,
        basis: { flags: ['heard_suzume_bachi', 'heard_chiyo_bachi'] }
      }
    },
    scenario: [`
:court1_start
!where 法廷1日目
!bg court_lobby fade
!bgm stop
!caption 4月13日　午前10時\n霞ヶ丘地方裁判所　第2法廷
!bg court_wide fade
!bgm court
!court on
傍聴席に、霞座の顔が並んでいた。木戸の村瀬さん、紙切りの千鳥さん、ひとつ空けて千代さん。
いちばん後ろの端に、竹皮の包みを膝に置いた大きな背中。
反対の端に、銀髪の男が座っている。黒い扇は、閉じたまま。
!gavel
裁判長/normal> 開廷の前に、記録に残していただきたい。私は30年、霞座に通っております。
裁判長/normal> ……ただし、初日には行っておりません。
!bgm pause 700
裁判長/fanboy> 30年で初めて、初日を逃しました。
真柴/normal> 検察は異議ありません。記録しておいて。
裁判長/normal> ……前日に期日が入りましてな。この事件の、ではありませんよ。
真柴/sharp> お久しぶり、春日さん。今日は扇、最初から出しておいたら？　時間の節約。
千景/normal> ……出しています。
白扇は、もう手の中にあった。
!char mashiba normal
真柴は傍聴席の端を振り返って、小声で言った。
真柴/normal@stay> 橘くん。あなたは今日、ただのお客さん。
!bg court_wide cut
橘/normal@stay> 心得ています。
裁判長/normal> では。白鶴亭すずめ、本名・長谷部葵に対する殺人被告事件の審理を始めます。
真柴/normal> 検察官の真柴です。橘検事は初日の客席にいたので、この件は私が。
真柴/sharp> 被告人は20時18分、被害者から高座の取り消しを告げられ、「殺ってやる」と口走った。
真柴/normal> 被害者は20時51分から54分まで、囃子部屋で追い出し太鼓を叩いた。客席の全員と、三味線の宮地千代が聞いている。
真柴/normal> その後、いつもの習慣で奥の楽屋へ。21時の鏡開きに加わらなかった被告人は、そこで被害者を被害者の撥で殴打し、21時6分、自ら発見者を装った。
真柴/sharp> 凶器に被告人の指紋。現場は、嘘をつきません。
裁判長/normal> 弁護人。まず確かめましょう。
!checkpoint
!choice c1_death

:c1_death_ng
真柴/sharp> 記録は読んできてね。
!damage 10
!ret
:c1_death_ng2
真柴/sharp> 事故なら、私はここにいません。
!damage 10
!ret
:c1_death_hint
（解剖記録。……凶器は、樫の撥だった）
!ret
:c1_death_ok
千景/normal> 後頭部の打撲による脳挫傷。凶器は、被害者の樫の撥です。
裁判長/normal> よろしい。……検察官。証人を。
真柴/normal> 霞ヶ丘署、鬼頭守警部補。
!checkpoint
!cross ce1

// ---------- 尋問1：ゆさぶる ----------
:ce1_p1
千景/normal> ……もう一度、伺えますか。悲鳴を聞いたのは。
鬼頭/normal> 被告人の悲鳴だ。楽屋口の千代さんが――いや。
鬼頭さんは言葉を切って、帽子のつばに手をやった。
鬼頭/normal> 千代さんは、悲鳴は聞いてない。被告人が楽屋口に走り出てくるのを見た、と言ってる。
千景/normal> 楽屋口のすぐ外にいて、悲鳴は聞いていない。
真柴/sharp> 異議あり。高齢の証人が、悲鳴を聞き逃すこともあります。
鬼頭/normal> ……耳が、な。いや、何でもねえ。
（言いかけて、やめた）
!ret
:ce1_p2
千景/normal> 前座は、毎晩、撥を拭きます。
鬼頭/normal> 知ってる。だから、それだけで逮捕したわけじゃねえ。
鬼頭/normal> 殺ってやる、と言った。写真に写ってない。発見者。……積み重ねだ。
真柴/normal> 証拠は、一つずつなら軽い。重ねると重い。
千景/normal> 重ね方を間違えると、崩れます。
真柴/sharp> 崩してみせて。
!ret
:ce1_p3
千景/normal> 120人が聞いた。……120人が、叩いている人を見ましたか。
鬼頭/normal> ……御簾の向こうだ。見ちゃいねえ。
鬼頭/angry> だが、あの太鼓は小野寺さんの太鼓だと、みんな言ってる。初日の追い出しは小野寺さんだと、出番表にもある。
裁判長/normal> 出番表に、そう書いてあった。
鬼頭/normal> 書いてあるとおりに、鳴った。……そういうことです。
（書いてあるとおりに。……それは、誰が叩いたかの答えではない）
!ret
:ce1_p4
千景/normal> 撥を撥袋にしまって、奥へ。
鬼頭/normal> 撥袋は膳の上にあった。片方は袋の中、片方は凶器として遺体の脇だ。
鬼頭/normal> 自分の撥を持って、飲みに行った。……あの人らしい。
真柴/normal> 被害者は撥を肌身離さなかった、と関係者全員が言っています。
!ret
:ce1_p5
千景/normal> 写真に写っていないのは、3人だけ。
鬼頭/angry> 被害者は死んでる。千代さんは楽屋口から動いてないと言ってる。残るのは被告人だ。
!bg court_wide cut
傍聴席で、千代さんが前を向いたまま、膝の上の撥を握った。
!ret
:ce1_wrong
鬼頭/angry> 弁護士さん、それがどうした。
真柴/sharp> 心証は無限ではないのよ。
!damage 10
!ret
:ce1_hint
!bg court_wide cut
傍聴席の後ろで、文吾さんが竹皮の包みを持ち上げて、箸で何かをつまむしぐさをした。
（自分の箸じゃないと、飯がまずい人。……囃子部屋の撥箱）
!ret

:ce1_ok
!bgm hansho
千景/objection> 囃子部屋の撥箱の、予備の撥です。先に、締太鼓の皮の粉が、新しくついている。
!showev spare_bachi left
千景/normal> すずめさんは20時5分、トリの前に、撥箱の撥を全部拭いています。……そのあとで、誰かがこの撥で太鼓を叩いた。
鬼頭/normal> ……そのあと、か。
!cutin mitate
千景/normal> この扇を、予備の撥だとします。
わたしは閉じた白扇の先を、指でなぞった。
千景/normal> 20時10分、トリの出囃子。小野寺さんは、自分の樫の撥で叩いた。千代さんも、それを横で見ています。
千景/normal> それから20時51分まで、霞座の太鼓は一度も鳴っていない。
千景/objection> 粉が新しいのは、この撥で、追い出しが叩かれたからです。
!showev off
!fx shake
!checkpoint
!choice c1_spare
:c1_spare_ng
鬼頭/angry> だといいがな。
!damage 10
!ret
:c1_spare_ng2
真柴/sharp> 被告人がすり替えた？　弁護人が、被告人を疑うの？
!damage 10
!ret
:c1_spare_hint
（20時5分に拭かれた撥に、新しい粉。そのあと太鼓が鳴ったのは――）
!ret
:c1_spare_ok
!bgm cross
千景/normal> 追い出し太鼓は、予備の撥で叩かれました。
鬼頭/normal> ……小野寺さんが、予備を使った。それだけのことだろう。
千景/normal> 小野寺さんは、他人の撥では叩かない人でした。
!checkpoint
!present p1_rule
:p1_rule_ng
真柴/sharp> その人が、何を知っているの？
!damage 10
!ret
:p1_rule_hint
（「予備なんか触ったら、手が腐る」。……そう言っていた人が、二人いた）
!ret
:p1_rule_ok
千景/normal> 「予備なんか触ったら、手が腐る」。小野寺さんの口癖です。被告人も、45年横にいた宮地千代さんも、そう言っている。
千景/normal> 若いころ、撥を忘れて、素手で太鼓を叩いた人です。
!bg court_wide cut
傍聴席で、千代さんが小さくうなずいた。
真柴/normal> 被告人の言うことと、婆さん……失礼、ベテランの言うことね。
真柴/sharp> では、そのベテランに訊きましょう。宮地千代は、あの追い出しは小野寺の音だったと証言します。
裁判長/normal> ……その前に、検察の予定どおり、動機の証人を。
真柴/normal> はい。紙切りの、若竹千鳥さん。
!char off all
!bg court_wide fade
!checkpoint
!cross ce2

// ---------- 尋問2：ゆさぶる ----------
:ce2_p1
千景/normal> ……もう一度、伺えますか。小野寺さんは、何と。
千鳥/serious> 「14日の開口一番は、席亭に言って取り消させた。お前の太鼓は聞いてられん」。
千鳥/normal> いつもの倍、酒くさかったわね。あの人、怒鳴るときは必ず飲んでるのよ。素面じゃ、人を叱れない人だったの。
真柴/normal> 被告人にとって、霞座での初めての高座だった。それを取り上げられた。
千景/normal> 取り上げられた、と被告人が思った。……席亭は、取り消しの話を聞いていないそうです。
真柴/sharp> 思った、で十分。人は、思ったことで動きます。
!ret
:ce2_p2
千景/normal> 「殺ってやる」。確かに、そう聞こえましたか。
千鳥/normal> 聞こえたわよ。こうやって――
千鳥さんは証言台で鋏を構えた。紙はない。空気を、ちょきちょきと切る。
裁判長/stern> 証人。鋏を置いて。
千鳥/sheepish> 手が寂しいのよ。
裁判長/normal> ……置いて。
千鳥/normal> はい。……真っ赤な顔で、低い声で、「やってやる」――いや、「殺ってやる」。
（いま、一度、言い直した）
!ret
:ce2_p3
千景/normal> 楽屋口から、飛び出した。
千鳥/normal> 泣いてね。草履も履かずに、足袋のまま。20時20分。
真柴/sharp> 被告人は警察に「トリのあいだは、ずっと大部屋にいた」と供述していますね。
!bg court_wide cut
被告人席で、すずめが顔を伏せた。
真柴/normal> ずっと、ではなかった。
!ret
:ce2_p4
千景/normal> ずっと、ロビーに。
千鳥/sheepish> ……ずっとよ。お客さんに頼まれて。
千鳥さんの目が、傍聴席のほうへ泳いだ。
真柴/normal> 証人の居場所は、この件には関係ありません。
千景/normal> ……そうですね。今は。
!ret
:ce2_p5
千鳥/serious> あたしだって、あの子が人を殺すなんて思いたくないわよ。あの子の太鼓、悪くないもの。
千鳥/normal> 小野寺さんがあんなに叱るのは、見込みのある子だけなんだから。
!ret
:ce2_wrong
千鳥/serious> それ、あたしに見せてどうするの。
真柴/sharp> 弁護人、紙切りの邪魔をしないで。
!damage 10
!ret
:ce2_hint
（人の言葉は、聞いた人の耳の形になる。……すずめさんは、そのころ、何かを書いていた）
!ret

:ce2_ok
!bgm hansho
千景/objection> 大部屋の、前座の机のネタ帳です。トリの「鶴扇　井戸の茶碗」の下の余白に、すずめさんの字で。
!showev netacho left
千景/objection> 「14日　道灌　やってやる」。
千鳥/sheepish> ……あら。
千景/normal> 取り消された高座を、やってやる。すずめさんが言ったのは、それです。
!bgm pause 800
千鳥/laugh> ……殺ってやる、じゃなくて、やってやる、ね。あたし、紙切りのくせに、耳で字を切っちゃった。
!bg court_wide cut
傍聴席が、小さく笑った。
!showev off
!bgm off fade 2000
真柴/normal> 言葉の綾は認めます。……ですが、被告人は20時20分に大部屋を出た。供述は嘘だった。
!pr upd pf_suzume out
裁判長/normal> 被告人。……いずれ、伺います。
!bg court_wide cut
被告人席のすずめは、右手を握りこんでいた。
!char off all
!bg court_wide fade
!bgm court
真柴/normal> 検察は、宮地千代さんを。
!checkpoint
!cross ce3

// ---------- 尋問3：ゆさぶる ----------
:ce3_p1
千景/normal> 20時49分に、楽屋口へ。
千代/normal> 追い出しに三味線は要らないからね。トリが下りる前に、一服するのが45年の決まりさ。
裁判長/normal> 吸い殻は、5本と記録にあります。
千代/laugh> 5本も吸ったかね。……長かったんだよ、あの晩は。
!ret
:ce3_p2
千景/normal> 20時51分。
千代/normal> 出てけ、出てけ、ってね。いつもの源さんさ。
千代さんは、証言台で、わたしではなく大庭裁判長の口元を見ていた。
!ret
:ce3_p3
千景/normal> ……もう一度、伺えますか。
!char chiyo normal
千代さんは、わたしを見ない。証言台の木目を見ている。
千代/normal> 何だって？
わたしは千代さんのほうへ一歩寄り、正面から言った。
千景/normal> 戸の外から、どうやって分かるんですか。
千代/angry> 分かるもんは分かるんだよ。源さんの太鼓は、腹に来る。樫の撥だからね。
真柴/sharp> 異議あり。弁護人は、45年の耳を疑うんですか。
千代/normal> 何？
!char mashiba sharp
真柴は、千代さんのほうへ向き直って、声を張った。
真柴/sharp> あなたの耳を、疑っているんですって。
千代/angry> 疑いたきゃ疑いな。耳だけは若いんだ。
裁判長/stern> 証人、証言だけを。
千代/normal> はいはい。
!bg court_wide cut
傍聴席の後ろで、文吾さんが小さく首をかしげた。
（真柴さんの一度目は、横を向いた口だった。……二度目は、正面だった）
!reveal ce3 s3b
!ret
:ce3_p3b
千景/normal> 戸は、閉まっていた。
千代/angry> 閉まってたって、源さんの太鼓は通るんだよ。あたしの膝が覚えてる。
千景/normal> 膝が。
千代/normal> ……言葉の綾だよ。
!ret
:ce3_p4
千景/normal> 先ほど、小野寺さんは自分の撥しか使わない人だと。
千代/normal> ……今日はそうだったんだろ。予備を使う日もあるさ。
千景/normal> 45年、一度も使わなかった人が、初日の追い出しにだけ。
千代/angry> 知らないよ。叩いたのは源さんだ。あたしが聞いたんだから。
!ret
:ce3_p5
千代/normal> すずめが飛び出してくるまでね。誰も出入りしてない。
千景/normal> 悲鳴は。
千代/normal> ……顔を見りゃ、わかるさ。悲鳴なんか要らない。
!ret
:ce3_wrong
千代/angry> 何だい、そんなもん。
真柴/sharp> 弁護人。45年の証人に、失礼ですよ。
!damage 10
!ret
:ce3_hint
!bg court_wide cut
傍聴席で、文吾さんが自分の耳を指でとんとん、と叩いた。
（正面から話したときと、横からのとき。……それと、囃子部屋の煙草盆）
!ret

:ce3_ok
!bgm stop
千景/objection> 囃子部屋の煙草盆の引き出しに、これがありました。スイッチは、切ったまま。
!showev hearing_aid left
わたしは証言台の正面に回ってから、言った。
千景/normal> ……千代さん。あの晩、楽屋口に立っていたとき、これは、どこにありましたか。
千代/normal> ……。
!wait 1200
千代/normal> ……引き出しだよ。高座のあいだは、音が割れるからね。
!showev off
千代/cry> 聞こえやしないよ。……もう、1年も前から。
!wait 1500
!bgm sad
千代/cry> 源さんが、撥を高く上げてくれた。それで出だしを合わせてた。膝を太鼓台につけてりゃ、拍は取れる。
千代/cry> ……聞こえないのを、45年聞いてきた音で埋めてたんだ。
千代/angry> その源さんが、席亭に耳のことをばらした。それで、この興行が最後になった。
!pr upd pf_chiyo deaf
!checkpoint
!choice c3_chiyo
:c3_ng
真柴/sharp> 時刻は120人が聞いています。動きません。
!damage 10
!ret
:c3_ng2
裁判長/stern> 弁護人。それは、まだ問うていません。
!damage 10
!ret
:c3_hint
（千代さんの証言が支えていたのは、時刻ではなく、叩いた人の名前だ）
!ret
:c3_ok
千景/normal> 追い出しを叩いたのが小野寺さんだという、ただ一つの耳の証言が、なくなりました。
裁判長/normal> ……証人。あなたは20時49分から、楽屋口に、一人で。
千代/angry> ……あたしが源さんを、とでも？
裁判長/stern> 問うております。
!char chiyo angry
千代さんは答えなかった。傍聴席が、ざわめいた。
!fair shift:chiyo
（耳のことを、ばらされた恨み。楽屋口に、一人。そして、法廷で嘘をついた。……千代さんにも、時間はあった）
!bgm off fade 1500
!char mashiba concede
真柴は黙って魔法瓶の蓋を外し、湯気の立つ生姜湯を、蓋に一杯注いだ。
!se thermos
真柴/concede> ……検察は、追い出しを叩いたのが被害者でなかった可能性を、認めます。
（認めた。真柴さんが）
!char off all

// ---------- 真柴の反転（B18） ----------
!bgm tension
真柴/normal> では、誰が叩いたのか。
真柴/sharp> 弁護人が見つけてくださった予備の撥。鑑識が調べ直しました。皮の粉の上に、新しい指紋がひとつ。
!bgm stop
真柴/sharp> 被告人のものです。
!ev upd spare_bachi prints
真柴/normal> 拭いたときの指紋なら、粉の下に残る。粉の上に残るのは、叩いたあとに触った人の指紋です。……被告人は、追い出しを叩いた。
真柴/sharp> なぜ前座が叩いたのか。20時51分に、被害者が叩けないと知っていたからです。
真柴/sharp> ……すでに、殺していたから。
!fair shift:suzume-drum
真柴/normal> 弁護人。あなたの撥のおかげで、検察の論は一本、太くなりました。ありがとう。
千景/hurt> ……。
裁判長/normal> 被告人。証言台へ。
!char suzume b_normal
すずめが証言台に立った。藍の着物に、黒い角帯。「前座の正装で行きます」と言っていた。
裁判長/normal> あなたは、4月11日の追い出し太鼓を、叩きましたか。
!wait 900
すずめ/b_firm> ……叩いてません。
裁判長/normal> では、あなたの指紋は。
すずめ/b_firm> 撥は、毎晩あたしが拭くんです。……粉の上から、拭いたのかも。
真柴/sharp> 20時5分に拭いた撥の、20時51分以降の粉の上から？
すずめ/b_firm> ……。
裁判長/normal> 本日はこれにて休廷。15日に続行します。
!gavel
!char suzume b_firm
すずめが、証言台の柵を握った。右の掌のつけ根に、赤く破れかけた水ぶくれ。
（……撥だこだ。慣れない細い撥を、思いきり握って叩いた手）
（依頼人が、法廷で嘘をついた。……わたしの見つけた撥が、それを引きずり出した）
!char off all
!court off
!bg black fade
!wait 1200
!jump d2_start
`]
  });
})(window.HANSHO);
