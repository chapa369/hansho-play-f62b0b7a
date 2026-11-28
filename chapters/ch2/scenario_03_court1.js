/* ch2/scenario_03_court1.js — 法廷1日目（尋問1：鬼頭／尋問2：八木／つむじの自白）
 *  basis: その正解を導くのに必要な手がかり（フェアプレイ検査で「その時点までに必ず画面に出ているか」を確かめる）
 */
(function (H) {
  'use strict';
  H.chapter('ch2', {
    crossExams: {
      ce1: {
        title: '事件の概要', witness: 'kito', wrong: 'ce1_wrong', hint: 'ce1_hint', bgm: 'court', crossBgm: 'cross',
        basis: { flags: ['hat_rule'], evidence: ['hat'] },
        statements: [
          { id: 's1', face: 'normal', text: '被害者・権藤剛三は二十一時三十五分、外気浴テラスのオーナー席で、死んでいるのが見つかった。', press: 'ce1_p1' },
          { id: 's2', face: 'normal', text: '死因は、首を絞められたことによる窒息。凶器は被告人の熱波用のタオルだ。', press: 'ce1_p2' },
          { id: 's3', face: 'normal', text: '遺体の冷え方から、死亡推定時刻は二十一時から二十一時二十分と出ている。', press: 'ce1_p3' },
          { id: 's4', face: 'normal', text: '被害者は催しのあと、水風呂には入らず、まっすぐオーナー席へ向かった。遺体はどこも濡れていなかった。', press: 'ce1_p4', present: { hat: 'ce1_ok' } },
          { id: 's5', face: 'angry', text: 'つまり二十一時十七分、椅子の後ろに立っていた被告人にしか、犯行はできない。', press: 'ce1_p5' }
        ]
      },
      ce2: {
        title: '水風呂から見たもの', witness: 'yagi', wrong: 'ce2_wrong', hint: 'ce2_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['vending_log'] },
        statements: [
          { id: 's1', face: 'normal', text: 'わしは二十一時十三分から二十一時三十分まで、水風呂におった。十七分。いつもどおりだ。', press: 'ce2_p1' },
          { id: 's2', face: 'smug', text: '水風呂の縁に腰かければ、衝立の向こうのオーナー席が見える。', press: 'ce2_p2' },
          { id: 's3', face: 'normal', text: '二十一時十七分、あの娘が会長の後ろに立って、タオルを頭の高さでぴんと張った。', press: 'ce2_p3' },
          { id: 's4', face: 'angry', text: 'そして、ぎゅうっと絞った。あれは、首を絞めとったに違いない。', press: 'ce2_p4' },
          { id: 's5', face: 'normal', text: '二十一時十八分、娘は泣きながら走っていった。それきり会長は、身じろぎひとつせんかった。', press: 'ce2_p5', present: { vending_log: 'ce2_ok' } },
          { id: 's5b', hidden: true, face: 'angry', text: 'わしは、ずっと見とった。一度も目を離しとらん。', press: 'ce2_p5b', present: { vending_log: 'ce2_ok' } }
        ]
      }
    },
    choices: {
      c_cause: { prompt: '裁判長「弁護人。被害者の死因は？」', options: [
        { text: '頭部の打撲', to: 'c_cause_ng', wrong: true },
        { text: '溺死', to: 'c_cause_ng', wrong: true },
        { text: '頸部圧迫による窒息', to: 'c_cause_ok' }
      ], basis: { evidence: ['autopsy'] } },
      c_ce1: { prompt: '被害者が水風呂に入っていたことで、何が変わる？', options: [
        { text: '被害者が作法を守らない人物だとわかる', to: 'c_ce1_ng1', wrong: true },
        { text: '死亡推定時刻の前提が崩れる', to: 'c_ce1_ok' },
        { text: '被害者の体調が悪かったとわかる', to: 'c_ce1_ng2', wrong: true }
      ], basis: { evidence: ['autopsy'], flags: ['hat_rule'] } },
      c_wring: { prompt: '証人が見た「絞める」動作の正体は？', options: [
        { text: '首を絞めていた', to: 'c_wring_ng1', wrong: true },
        { text: 'タオルを絞っていた（被告人の癖）', to: 'c_wring_ok' },
        { text: '体を拭いていた', to: 'c_wring_ng2', wrong: true }
      ], basis: { flags: ['habit_wring'] } },
      c_where: { prompt: '21時18分から25分まで、被告人はどこにいた？', options: [
        { text: 'まっすぐ控室に戻った', to: 'c_where_ng1', wrong: true },
        { text: '化粧室にいた', to: 'c_where_ng2', wrong: true },
        { text: 'わからない。本人に訊くしかない', to: 'c_where_ok' }
      ], basis: { evidence: ['door_log'] } }
    },
    presents: {
      p_autopsy: { prompt: '被害者が自分で牛乳を飲んだことを示す証拠は？', answer: ['autopsy'], ok: 'p_autopsy_ok', ng: 'p_autopsy_ng', profiles: false, hint: 'p_autopsy_hint' },
      p_voice: { prompt: 'つむじに、声を取り戻させるには？', answer: ['face_towel'], ok: 'p_voice_ok', ng: 'p_voice_ng', profiles: false, cutin: 'none' }
    },
    scenario: [`
:court1_start
!where 法廷1日目
!bgm off
!fx blackout
!bg court_lobby cut
!fx fadein
!caption 二月十六日　午前十時\n霞ヶ丘地方裁判所　第二法廷
!bg court_wide fade
!bgm court
!court on
傍聴席は、思っていたより埋まっていた。湯ノ城の常連らしい顔が、何人も見える。
!gavel
裁判長/normal> これより、早瀬小夏の公判を開廷します。
裁判長/normal> 弁護人。……失礼ながら、白鶴亭の、ちかげさんでは。扇游師匠のお弟子の。
千景/normal> ……昔の話です。
裁判長/fanboy> 前座で上がられた『道灌』、覚えておりますよ。声がよく通って――私、寄席の番組帳を三十年分つけておりましてな。もしよろしければ、ここにひとつ、白鶴亭ちかげと――
千景/sweat> ……もう、その名前では書けません。
橘/normal> 裁判長。
裁判長/surprised> こ、これは失礼。……ん、ごほん。開廷します。
!pr add pf_tachibana
橘/normal> 検察側、準備完了しています。
銀色の髪を低く結んだ男が、白い三つ揃いの肩に黒い羽織を掛けて立っていた。手には、閉じたままの黒い扇。
橘/normal> 弁護人。三年ぶり――
橘は言いかけて、扇を閉じ直した。
!se fanclose
橘/normal> ……失礼。初対面でしたね。
千景/normal> ……どこかで、お会いしましたか。
橘/normal> いいえ。人違いです。
（三年ぶり。……三年前、わたしが高座を降りた年だ）
橘/normal> 冒頭陳述を。
橘/normal> 被告人は、初舞台を零点と評された。そして二十一時十七分、自らのタオルで被害者を絞殺した。目撃者がいる。
!face tachibana irritated
橘> ――弁護人、証拠に語らせなさい。情は要らない。
!choice c_cause

:c_cause_ng
!damage 10
橘/irritated> 記録くらいは、読んできてほしいものですね。
!ret
:c_cause_ok
千景/normal> 頸部圧迫による窒息です。首には、タオルの繊維が残っていました。
裁判長/normal> よろしい。では、最初の証人を。
橘/normal> 霞ヶ丘署、鬼頭守警部補。
!checkpoint
!cross ce1

// ---------- 尋問1：ゆさぶる ----------
:ce1_p1
千景/normal> ……もう一度、伺えますか。見つかったときの様子を。
鬼頭/normal> 顔にタオルをかけて、寝椅子にもたれていた。客はみんな、休んでいると思って通り過ぎた。
鬼頭/cry> ……無理もない。俺だって、あそこにいたら、そう思ったろう。
!ret
:ce1_p2
千景/normal> 凶器が被告人のタオルだというのは、確かですか。
鬼頭/normal> 被告人自身が、自分のタオルだと認めている。祖母さんの刺繍入りだ。
!ret
:ce1_p3
千景/normal> 冷え方から、時刻を。
鬼頭/normal> 外は氷点下三度。遺体は外気で冷えた。解剖医は、そこから逆算した。
!ret
:ce1_p4
千景/normal> 水風呂には、入っていない？
鬼頭/normal> サウナのあとに水風呂に入らないなんて、本当の好き者のすることじゃない。……会長らしいといえば、らしいが。
（……本当に、入っていないのか）
!ret
:ce1_p5
千景/normal> 被告人にしか、犯行はできない。
鬼頭/angry> 目撃者もいる。このあと、証言台に立つ。
!ret
:ce1_wrong
裁判長/stern> 弁護人。それが、この証言と何の関係があるのですか。
!damage 10
橘/irritated> 思いつきで法廷を止めないでいただきたい。
!ret
:ce1_hint
文吾> （小声）帽子だよ、千景。爺さんが言ってたろう。あの会長は、どうやって水風呂に入る？
文吾> それに、刑事さんは「どこも濡れていなかった」と言った。どこも、ってのは本当かね。
!ret

// ---------- 尋問1：正解 ----------
:ce1_ok
!bgm off
千景/objection> 刑事さん、この帽子は凍って、板のようになっています。
!showev hat
千景/objection> フェルトは水を吸う。体は風で乾いても、帽子は濡れたまま凍るんです。
千景/tsukkomi> ――会長は、水風呂に入っていた。帽子をかぶったまま。
!fx shake
鬼頭/angry> ……帽子のまま、だと。
!showev off
!bg court_wide cut
!char off all
!se murmur
八木/angry@stay> そうだ！　あの男は、いつもそうだ！
裁判長/stern> 傍聴席、静粛に。
裁判長/normal> ……ですが、ふむ。それは、聞き捨てなりませんな。
!choice c_ce1
:c_ce1_ng1
!damage 10
橘/irritated> 事実ですが、この審理には関係がない。
!ret
:c_ce1_ng2
!damage 10
裁判長/stern> 根拠のない推測は控えなさい。
!ret
:c_ce1_ok
!bgm cross
!cutin mitate
千景/normal> ご覧ください。
千景は閉じた扇を水平に構え、ゆっくりと下ろした。
千景/normal> 十六度の井戸水に浸かり、そのまま氷点下の外へ出た体は、一気に冷えます。
千景/objection> 冷え方から逆算すれば、"実際より早く死んだ"ように見えるんです。
鬼頭/totonotta> …………。
鬼頭は目を閉じて、深く息をついた。
鬼頭/totonotta> ……井戸水は、芯まで冷やす。俺が、自分で言ってたことだ。
鬼頭/cry> ……俺の目は、節穴だな。
橘/normal> ……解剖医に、再計算を求めます。
!fx blackout
!wait 700
!fx fadein
!ev upd autopsy v2
裁判長/normal> 死亡推定時刻は、二十一時から二十一時四十分。……時刻の幅が、二十分広がりましたな。
橘/normal> 結構。では、時刻を目で見た証人に語ってもらいましょう。
!checkpoint
!jump ce2_intro

// ---------- 尋問2 ----------
:ce2_intro
!bgm court
!bg court_witness cut
!char yagi normal
八木は証言台の前で、巻いたマットを床に広げようとしていた。
裁判長/stern> 証人、そこは座るところではありません。
八木/normal> わしは、立って話すのが苦手でな。
裁判長/normal> ……では、手短に。
!cross ce2

:ce2_p1
千景/normal> 十七分も？
八木/smug> 若い者は三分で上がる。根性がない。
!ret
:ce2_p2
千景/normal> 衝立は百七十センチあります。
八木/normal> 首を伸ばせば、見える。
!ret
:ce2_p3
千景/normal> どんなタオルでしたか。
八木/normal> 青い線の入った、大きなタオルだ。
!ret
:ce2_p4
千景/normal> ……首に掛かっているところは、見えましたか。
八木/normal> ……衝立の陰だ。
八木/angry> だが、タオルが絞られるのは見た！
（首に掛かっているところは、見ていない）
!ret
:ce2_p5
千景/normal> ……もう一度、伺えますか。そのあとの会長は。
八木/angry> 身じろぎひとつせん。年寄りの目を甘く見るな。
!reveal ce2 s5b
!se testimony
（証言が、ひとつ増えた）
!ret
:ce2_p5b
千景/normal> 一度も？
八木/angry> 一度もだ。
!ret
:ce2_wrong
裁判長/stern> 弁護人。証人の目と、それと、どう関係があるのです。
!damage 10
橘/irritated> 老人の証言をかき回して、楽しいですか。
!ret
:ce2_hint
文吾> （小声）身じろぎひとつしなかった人間が、何かを買えるかね。……テラスの自販機、覚えてるか。
!ret

:ce2_ok
!bgm pursuit
千景/objection> 二十一時十九分、会長のリストバンドで、テラスの自販機からフルーツ牛乳が買われています。
!showev vending_log
千景/objection> 自販機は、席から十メートル。「身じろぎひとつしなかった」人に、買えるはずがない！
!fx bigshake
!showev off
八木/sad> …………。
千景/normal> 証人。水風呂で潜るのは、作法としていかがなものでしょう。
八木/normal> …………。
!bg court_wide cut
!char off all
鬼頭（傍聴席）> ……（咳払い）
!bg court_witness cut
!char yagi sad
八木/sad> ……わしのは、潜っとるんじゃない。頭を冷やしとるんだ。
千景/normal> 同じことです。
八木/sad> ……二十一時十九分から、一分ほど。頭まで浸かっとった。
八木/sad> そのあとは……目を閉じとった。衝立の向こうは、見とらん。
!cutin holdit tachibana
橘/irritated> 待った。
橘/normal> 記録が示すのは、被害者のリストバンドが使われたことだけです。
橘/normal> 被告人が戻り、被害者のリストバンドで牛乳を買い、生きているように偽装した可能性は、消えていない。
!present p_autopsy

:p_autopsy_ng
裁判長/stern> 弁護人。それでは、被害者が自分で飲んだことになりませんな。
!damage 10
!ret
:p_autopsy_hint
文吾> （小声）買ったのが誰でも、飲んだのは誰だ。……腹の中は、嘘をつかない。
!ret
:p_autopsy_ok
千景/objection> 解剖記録です。胃の内容物――乳飲料が少量。死の直前に飲んだもの。
!showev autopsy
千景/normal> ……ご覧ください。
!showev off
!cutin mitate
千景/normal> この扇を、牛乳の瓶だとします。
千景は扇を傾け、口元へ運んだ。
千景/normal> 会長は二十一時十九分、この瓶を買い、ここで飲んでいた。そこへ――
!se drop
扇が手から滑り、床で乾いた音を立てた。
!bgm off
!bg court_wide cut
!char off all
法廷が、静まりかえる。
橘/irritated> ……弁護人。ここは寄席ではない。
千景/normal> 存じています。ですが、話は目で見たほうが早い。
!bg court_prosecution cut
!char tachibana normal
橘はしばらく黙っていた。それから――
!cutin white
!face tachibana score
!bgm court
橘/score> ――白だ。
橘/score> 被害者は、二十一時十九分に生きていた。そして被告人は、二十一時十八分に立ち去っている。それは認めよう。
（開いた扇の内側は、真っ白だった）
!face tachibana normal
!se fanclose
裁判長/normal> では、証人が見た「絞める」動作は、何だったのか。
!choice c_wring

:c_wring_ng1
!damage 10
橘/irritated> それなら、弁護人は今、何を立証したのです。
!ret
:c_wring_ng2
!damage 10
裁判長/stern> 外気浴の席で、体を拭く？　証人は「絞った」と言っていますぞ。
!ret
:c_wring_ok
!bgm cross
千景/objection> つむじさんは、緊張すると、タオルを固く絞る癖があります。
千景/normal> 零点と言われた瞬間、彼女が絞っていたのは、会長の首ではない。自分のタオルです。
!bg court_wide cut
!char off all
!se murmur
傍聴席が、ざわめいた。
!sus pf_konatsu chance 21時16分〜18分に会長の後ろにいたが、そのとき絞っていたのは自分のタオル（癖）。21時19分、会長はまだ生きていた。
!jump court1_turn

// ---------- 橘の反撃（八木へ、そして7分の空白） ----------
:court1_turn
!bg court_prosecution cut
!char tachibana normal
!se fanclose
橘は扇を閉じた。
橘/normal> では、その後です。
橘/normal> 被告人が席を離れた二十一時十八分から、控室に入る二十一時二十五分まで。……控室の表のドアの記録を、提出します。
!ev add door_log
橘/normal> 被告人の入室は二十一時二十五分。矢代櫂は二十時二十分に入り、以後二十二時十分まで出入りなし。
橘/normal> 七分の空白。証人は二十一時十九分から水に潜り、その後は目を閉じていた。被告人が戻って犯行に及ぶ時間は、十分にある。
!face tachibana irritated
橘> ――そして、もうひとつ。
橘> その七分、目を閉じていたと言う証人自身は、何をしていたのか。
橘> 証人は、会長から出入り禁止を言い渡されていた。動機もある。そして、現場から数メートルの場所に、誰にも見られずにいた。
!bg court_witness cut
!char yagi angry
八木/angry> な……わしを疑うか！
!cutin suspect yagi
!stamp pf_yagi warn
!sus pf_yagi alibi 21時19分から1分ほど水に潜り、そのあとは目を閉じていた（本人）。衝立の向こうは見ていない。それを確かめた者はいない。
橘/normal> 検察は、事実の側に立つ。被告人か、証人か。いずれにせよ、その七分を明らかにしなければならない。
裁判長/normal> 弁護人。二十一時十八分から二十五分まで、被告人はどこにいたのですか。
!checkpoint
!choice c_where

:c_where_ng1
!damage 20
橘/irritated> 記録と食い違います。表のドアの記録は二十一時二十五分。七分、どこにいたのかを訊いているのです。
!ret
:c_where_ng2
!damage 10
裁判長/stern> 化粧室で七分ですか。……それだけでは説明になりませんな。
!ret
:c_where_ok
千景/sweat> ……わかりません。本人に、訊くしかありません。
橘/normal> 結構。被告人を、証言台へ。
!bgm off
!bg court_witness cut
!char konatsu timid
つむじは、ふだんの顔のまま、証言台に立った。
唇が、震えている。声が、出ない。
つむじ/timid> ……………………。
裁判長/normal> 被告人。……話せますか。
つむじ/timid> ……っ……。
文吾> （小声）……千景。タオルだ。
!present p_voice

:p_voice_ng
つむじは、小さく首を振るだけだった。
（それじゃない。……あの子が声を出せるのは）
!ret
:p_voice_ok
!se paper
千景は弁護人席を立ち、湯ノ城のフェイスタオルを、係官に手渡した。
裁判長/normal> ……よろしいでしょう。
つむじが、タオルを両手で受け取る。
!face konatsu towel
背筋が伸び、目が上がった。
つむじ/towel> ――お答えします。
千景/normal> 話してください。あなたが、本当に見たことを。
つむじ/towel> …………。
つむじ/towel> ……わたしが、殺しました。
!fx flash
!bgm off
!bg court_wide cut
!char off all
!wait 600
法廷が、凍りついた。
橘の扇を持つ手が、止まる。裁判長の木槌が、空中で止まっている。
千景/sweat> …………。
!bg court_witness cut
!char konatsu towel
つむじ/towel> 二十一時二十分に戻って、落ちていたわたしのタオルで。……わたしが、やりました。
!bg court_witness cut
八木/angry@stay> ば……馬鹿を言うな、娘！
!gavel
裁判長/stern> ……静粛に！
裁判長/normal> ……本日はこれにて休廷とします。明日、被告人の自白について審理します。
!court off
!bg court_wide cut
!char off all
退廷していくつむじは、一度も、こちらを見なかった。
（タオルを渡したのは、わたしだ）
!fx blackout
!bgm sad
!bg office_night cut
!fx fadein
!where 春日法律事務所（夜）
!char bungo sad
千景> ……依頼人に、自白させてしまった。
文吾> させたんじゃない。あの子が選んだんだ。
千景> 何のために。
文吾> かばってる顔だった。……俺は、ああいう顔を知ってる。
千景> ……誰の顔ですか。
文吾> さあな。
（兄弟子は、写真立てのほうを見なかった）
!char off all
（つむじさんは、誰かをかばっている。……証言が崩れた八木さんか。それとも――）
!deduce 2
!checkpoint
!jump day2_start

// ---------- 推理の分かれ道 ② ----------
:ded2_konatsu
千景> 自白したのは、本人です。……それでも、自白の中身はまだ何ひとつ確かめていない。
文吾> 本当にやった人間は、あんなふうに震えないもんだがな。
!ret
:ded2_yagi
千景> 橘検事が言った通りです。八木さんは目を閉じていた。その七分を、誰も見ていない。
千景> つむじさんが「わたしがやった」と叫んだのは、八木さんが疑われた直後でした。
文吾> 爺さんは、あの子の風を「悪くない」と言った、ただ一人の客だそうだしな。
!ret
:ded2_miwa
千景> 三輪支配人。今日の法廷には、一度も名前が出なかった。……出なさすぎる。
文吾> 静かな人間ほど、記録の外にいるもんだ。
!ret
:ded2_kai
千景> 自白の前、つむじさんは師匠の名前を、一度も口にしなかった。
千景> ……依頼人を疑うのは、筋が悪い。でも、あの子がかばえる相手は、そう多くない。
文吾> ……ああ。腹の底の勘ってのは、大事にしな。
!ret
`]
  });
})(window.HANSHO);
