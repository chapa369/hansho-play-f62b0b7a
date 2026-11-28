/* ch2/scenario_05_court2.js — 法廷2日目（尋問3：つむじ／人物指名／尋問4・5：櫂／最後の反証／崩壊／判決） */
(function (H) {
  'use strict';
  H.chapter('ch2', {
    crossExams: {
      ce3: {
        title: 'わたしが、やりました', witness: 'konatsu', wrong: 'ce3_wrong', hint: 'ce3_hint', bgm: 'sad', crossBgm: 'cross',
        basis: { evidence: ['milk', 'vending_log'] },
        statements: [
          { id: 's1', face: 'timid', text: '二十一時十八分に、逃げました。でも、悔しくて……二十一時二十分に、戻りました。', press: 'ce3_p1' },
          { id: 's2', face: 'timid', text: '会長は椅子にもたれて、顔にタオルをかけて、眠っていらっしゃいました。', press: 'ce3_p2', present: { milk: 'ce3_ok' } },
          { id: 's3', face: 'timid', text: '椅子の脇に、わたしのタオルが落ちていたので……それで、後ろから。', press: 'ce3_p3' },
          { id: 's3b', hidden: true, face: 'cry', text: 'タオルは、二十一時十八分に逃げるとき、落としたものです。……それを、拾って。', press: 'ce3_p3b' },
          { id: 's4', face: 'timid', text: '会長は、ほとんど抵抗なさいませんでした。', press: 'ce3_p4' },
          { id: 's5', face: 'timid', text: 'それから顔を洗って、二十一時二十五分に、控室へ戻りました。', press: 'ce3_p5' }
        ]
      },
      ce4: {
        title: 'あの夜、私は', witness: 'kai', wrong: 'ce4_wrong', hint: 'ce4_hint', bgm: 'court', crossBgm: 'cross',
        basis: { evidence: ['sling', 'map', 'door_log'], flags: ['kit_seen', 'gel_seen', 'back_door_seen'] },
        statements: [
          { id: 's1', face: 'normal', text: '二十時三十分に、右肩を痛めましてね。あの夜の舞台は、弟子に譲りました。', press: 'ce4_p1' },
          { id: 's2', face: 'normal', text: 'それからは、ずっと控室で肩を冷やしていました。入退室の記録にも、出入りはないはずです。', press: 'ce4_p2' },
          { id: 's3', face: 'normal', text: '二十一時三十五分に悲鳴を聞くまで、控室から一歩も出ておりません。', press: 'ce4_p3', present: { sling: 'ce4_ok' } },
          { id: 's4', face: 'normal', text: 'そもそも、この腕で人の首を絞めるなど、できるはずがない。', press: 'ce4_p4' },
          { id: 's5', face: 'normal', text: '会長と最後にお会いしたのは、二十時十五分。舞台の打ち合わせです。それきりです。', press: 'ce4_p5' }
        ]
      },
      ce5: {
        title: 'うちわは、控室を出ていない', witness: 'kai', wrong: 'ce5_wrong', hint: 'ce5_hint', bgm: 'pursuit', crossBgm: 'pursuit',
        basis: { evidence: ['uchiwa', 'milk', 'vending_log'] },
        statements: [
          { id: 's1', face: 'serious', text: 'ああ、そのうちわは俺のだ。おふくろの形見だよ。角が欠けてるのも認める。', press: 'ce5_p1' },
          { id: 's2', face: 'serious', text: '二十時十五分の打ち合わせのとき、会長がこいつを取り上げてな。取り合いになった。', press: 'ce5_p2' },
          { id: 's3', face: 'serious', text: 'そのとき、会長が角を握りちぎっていったんだ。', press: 'ce5_p3' },
          { id: 's4', face: 'serious', text: 'うちわは、そのあとすぐ神棚に上げた。おふくろに、詫びたくてな。', press: 'ce5_p4', present: { milk: 'ce5_ok', vending_log: 'ce5_ok' } },
          { id: 's5', face: 'serious', text: 'あの夜、うちわは一度も控室を出ちゃいない。テラスになんざ、持って出るもんか。', press: 'ce5_p5', present: { milk: 'ce5_ok', vending_log: 'ce5_ok' } }
        ]
      }
    },
    choices: {
      c_name: { prompt: '橘の動機論への反論は？', options: [
        { text: '被告人は井戸のことなど知らない', to: 'c_name_ng1', wrong: true },
        { text: '「つむじ」は師匠がつけた名で、被告人は由来すら知らない', to: 'c_name_ok' },
        { text: '名前が似ているのは偶然です', to: 'c_name_ng2', wrong: true }
      ], basis: { flags: ['name_origin'] } }
    },
    presents: {
      p_who: { prompt: '人物をつきつけろ：あの夜、スタッフ扉を通って控室へ戻ったのは誰か', answer: ['pf_kai'], ok: 'p_who_ok', ng: 'p_who_ng', profiles: true, hint: 'p_who_hint',
        wrongMap: { pf_konatsu: 'p_who_konatsu', pf_yagi: 'p_who_yagi', pf_miwa: 'p_who_miwa' },
        basis: { evidence: ['staff_log', 'card_ledger', 'door_log', 'camera_log', 'water_log'] } },
      p_sling: { prompt: 'つむじが、誰をかばっているのかを示す証拠は？', answer: ['sling'], ok: 'p_sling_ok', ng: 'p_sling_ng', profiles: false, hint: 'p_sling_hint', basis: { flags: ['sling_gold'] } },
      p_uchiwa: { prompt: '櫂がテラスにいたことを示す、彼の持ち物は？', answer: ['uchiwa'], ok: 'p_uchiwa_ok', ng: 'p_uchiwa_ng', profiles: false, hint: 'p_uchiwa_hint' },
      p_scrap: { prompt: 'ちぎれた角は、どこにある？', answer: ['scrap'], ok: 'p_scrap_ok', ng: 'p_scrap_ng', profiles: false, hint: 'p_scrap_hint', basis: { flags: ['scrap_updated'] } },
      p_stool: { prompt: '神棚にうちわを戻せた人物を絞りこむ証拠は？', answer: ['stool_notice'], ok: 'p_stool_ok', ng: 'p_stool_ng', profiles: false, hint: 'p_stool_hint', basis: { flags: ['shrine_blocked'] } }
    },
    scenario: [`
:court2_start
!where 法廷2日目
!bgm off
!fx blackout
!bg court_wide cut
!fx fadein
!caption 二月十八日　午前十時\n霞ヶ丘地方裁判所　第二法廷
!court on
!bgm court
!gavel
裁判長/normal> 開廷します。昨日の被告人の自白について、審理を続けます。
橘/normal> 冒頭に、検察側の立証を補充します。
!showev well_mark
橘/normal> 井戸ポンプ室の古井戸。石の枠に「つむじ湯」の刻印。そして――
!showev scrap right
橘/normal> 被害者の手に残された「む」の一字。
!showev off
橘/normal> 「つむじ湯」。かつてこの地にあった銭湯の名。被告人の名は「つむじ」。
!face tachibana irritated
橘> 被告人には、この井戸と浅からぬ因縁があった。来週に迫った埋め立てを阻止する動機が、被告人にはある。
!choice c_name
:c_name_ng1
!damage 10
橘/irritated> 根拠がありませんね。
!ret
:c_name_ng2
!damage 10
橘/irritated> 偶然で片づけるのは、弁護ではなく祈りです。
!ret
:c_name_ok
千景/objection> 「つむじ」は、師匠がつけた名前です。被告人は、その由来すら知らない。
千景/normal> 面会で、本人がそう言いました。昨日、井戸の刻印を見せたときも――「わたしの名前？」と。
橘/normal> ……では、問いましょう。
橘/normal> その名を与えたのは、誰です。
（……師匠だ）
橘/normal> ――いずれにせよ、被告人は自白している。被告人を、証言台へ。
!checkpoint
!bg court_witness cut
!char konatsu timid
タオルは、裁判長の指示で預かられていた。
裁判長/normal> 被告人。今日は、タオルは置いて話しなさい。
つむじ/timid> ……はい。
!cross ce3

:ce3_p1
千景/normal> ……もう一度、伺えますか。なぜ、戻ったんですか。
つむじ/timid> ……零点、と言われたのが、悔しくて。
!ret
:ce3_p2
千景/normal> 眠っていた？
つむじ/timid> ……寝息も、聞こえた気がします。
!ret
:ce3_p3
千景/normal> 落ちていたタオルを、どうしたんですか。
つむじ/cry> ……拾って……。
!reveal ce3 s3b
!se testimony
（証言が、ひとつ増えた）
!ret
:ce3_p3b
つむじ/cry> ……拾って……。
彼女の声は、だんだん細くなった。
!ret
:ce3_p4
千景/normal> 会長は、紙切れを握りしめていました。抵抗しなかった人が？
つむじ/timid> ……寝ぼけて、何かをつかんだのかも……。
!ret
:ce3_p5
つむじ/timid> ……記録のとおりです。
!ret
:ce3_wrong
裁判長/stern> 弁護人。被告人の自白の、どこに矛盾があるのです。
!damage 10
橘/irritated> 依頼人をかばう気持ちは理解します。理屈がないなら、黙りなさい。
!ret
:ce3_hint
文吾> （小声）眠ってた、ねえ。……テラスに倒れてた瓶、中身はどれくらい残ってた？
!ret

:ce3_ok
!bgm pursuit
千景/objection> 会長は二十一時十九分に、牛乳を買った。
!showev milk
千景/objection> その瓶は、中身を半分残して倒れ、こぼれた牛乳はデッキで凍っていました。会長は、飲んでいる最中に襲われたんです。
千景/tsukkomi> 眠ってなど、いなかった。顔のタオルは、殺したあとで、犯人がかけたものです！
!fx bigshake
!showev off
千景/normal> つむじさん。あなたは、その場を見ていない。見ていないから、「眠っていた」と言えたんです。
つむじ/cry> ……でも……でも、わたしがやったことにしないと……。
!stamp pf_konatsu clear
!sus pf_konatsu alibi 21時18分、自分のカードでスタッフ扉を出て、井戸ポンプ室で泣いていた。自白の内容は現場の事実と合わない。
!bg court_prosecution cut
!char tachibana normal
橘は、黙って――
!cutin white
!face tachibana score
橘/score> ――白だ。被告人の自白は、事実と合わない。
!se fanclose
!face tachibana normal
橘/normal> では、問い直しましょう。二十一時二十分、支配人用のカードでスタッフ扉を通り、二十三分に裏通路へ戻った人物がいる。
橘/normal> 弁護人。あなたは、それが誰だと言うのです。
（扉の記録。貸出簿。表のドアの記録。フロントのカメラ。水位の記録。……全部、そろっている）
!checkpoint
!present p_who

:p_who_konatsu
!damage 10
千景/sweat> ……いいえ、違う。
千景/normal> つむじさんは二十一時十八分に、自分のカードで出ています。二分後だけ、別のカードを使い分ける理由がない。
千景/normal> しかも彼女は、二十一時二十五分に「表の」ドアから控室に入っている。裏から戻った人なら、表から入り直す必要はありません。
!ret
:p_who_yagi
!damage 10
千景/sweat> ……違います。八木さんは、カードを持たない客です。
千景/normal> 水位の記録では、二十一時十三分から三十分まで、一度も水から出ていない。
!ret
:p_who_miwa
!damage 10
千景/sweat> ……違う。三輪支配人は、二十一時十分から四十分まで、フロントのカメラに映り続けている。
千景/normal> そのカードは、彼女の手元にはなかった。
!ret
:p_who_ng
!damage 10
裁判長/stern> 弁護人。その人物が、どうやってカードを手にしたのです。
!ret
:p_who_hint
文吾> （小声）カードは誰の手にあった？　貸出簿だよ。……それに、表のドアの記録で、ずっと控室にいたことになってるのは誰だ。
!ret
:p_who_ok
!bgm off
千景/objection> ……矢代櫂さんです。
!fx bigshake
!bg court_wide cut
!char off all
!se murmur
傍聴席が、どよめいた。
!bg court_defense cut
!char chikage normal
千景/normal> 支配人用のカードは、当日十五時、熱波師控室に貸し出されていました。受取の欄には「矢代」。
千景/normal> 矢代さんは二十時二十分に表のドアから控室に入り、以後二十二時十分まで、表のドアを一度も通っていない。
千景/normal> でも控室には、記録の残らない裏口がある。裏口は裏通路へ。裏通路の先が、スタッフ扉です。
千景/sweat> ……あの夜、スタッフ扉から控室へ戻れたのは、控室にいて、そのカードを持っていた人だけです。
!bg court_witness cut
!char konatsu shock
つむじ/shock> ち、違います！　師匠は……師匠は、そんな……！
!present p_sling

:p_sling_ng
裁判長/stern> 弁護人。それが、被告人の何を示すのです。
!damage 10
!ret
:p_sling_hint
文吾> （小声）昨日、面会で、あの子の顔から血の気が引いたのは、何を見せたときだった？
!ret
:p_sling_ok
!bgm sad
千景/normal> 裏通路の、井戸ポンプ室。あなたが泣いていた場所に、これが落ちていました。
!showev sling
千景/normal> 金色の粒が付いた三角巾が。……指で押しても潰れない、六角形の金ラメ。控室の、整髪料と同じものです。
!showev off
!bg court_witness cut
!char konatsu cry
つむじ/cry> …………。
つむじ/cry> ……二十一時二十三分でした。
つむじ/cry> ポンプ室の扉のすき間から……師匠が。三角巾をしていなくて、何か丸いものを握りしめて……。
つむじ/cry> 肩で息をして、控室のほうへ……。
つむじ/cry> 師匠がやったのかもしれない、って……。だから、わたしが……。
!bg court_wide cut
!char off all
!se murmur
法廷が、ざわめいた。
!bg court_prosecution cut
!char tachibana normal
!se fanclose
橘/normal> 裁判長。検察側は、矢代櫂を証人として召喚します。
千景/normal> ……検察側が、ですか。
橘/normal> 言ったはずです。私が扇を開くのは、事実の前でだけだと。
!checkpoint
!jump kai_entry

// ---------- 矢代櫂、入廷 ----------
:kai_entry
!bgm court
!se door
!se gust
扉が開くと、冷たい外気が流れこんだ。
!bg court_witness cut
!char kai normal
櫂は証言台の前で、左手のタオルを大きく一度回し――
!cutin kaze
深々と、頭を下げた。
櫂/normal> ――風、参ります。
櫂/normal> ……失礼。癖でして。
裁判長/stern> ……証人。法廷では、控えてください。
!cross ce4

:ce4_p1
千景/normal> ……もう一度、伺えますか。
櫂/sad> 師匠として、弟子の晴れ舞台は袖から見たかった。……それも、叶いませんでしたが。
!face kai normal
!ret
:ce4_p2
千景/normal> 控室には、裏口がありますね。
櫂/normal> 井戸の通路に出るだけの、物置のような扉です。誰も使いません。
!ret
:ce4_p3
千景/normal> 一歩も？
櫂/normal> 熱波師は、休むのも仕事のうちでして。
!ret
:ce4_p4
千景/normal> 医師の診断は。
櫂/normal> ……今日、行ってまいりました。結果は、まだ。
!ret
:ce4_p5
櫂/sad> あの方には、最後まで世話になりました。
!face kai normal
!ret
:ce4_wrong
裁判長/stern> 弁護人。証人の言葉と、それと、どう関係があるのです。
!damage 10
!ret
:ce4_hint
文吾> （小声）一歩も出てない人間の持ち物が、出てない場所に落ちてたら……どうなる？
!ret

:ce4_ok
!bgm pursuit
千景/objection> この三角巾は、裏通路の井戸ポンプ室に落ちていました。
!showev sling
千景/objection> 付いている金色の粒は、あなたの整髪料と同じもの。控室の救急箱の三角巾の袋は、二つ開いていた。
千景/tsukkomi> 一枚は、今あなたが巻いているもの。もう一枚は――あの夜、通路で落としたものです！
!fx bigshake
!showev off
!bg court_witness cut
!char kai sweat
!se tension
櫂の流し目が、泳いだ。固めたリーゼントの前髪が、一筋、額に落ちる。
櫂/sweat> ……夜風に当たりたくなりましてね。
櫂/sweat> 井戸のところまで、行っただけです。テラスには、出ておりません。
!sus pf_kai alibi 「控室から一歩も出ていない」は嘘。少なくとも井戸ポンプ室までは出ている（三角巾）。
!checkpoint
!present p_uchiwa

:p_uchiwa_ng
!damage 10
櫂/sweat> ……それが、何か。
!ret
:p_uchiwa_hint
文吾> （小声）神棚の奥にあったろう。昨日、あの人が背中で隠してたやつだ。
!ret
:p_uchiwa_ok
千景/objection> 控室の神棚の奥にあった、このうちわ。
!showev uchiwa
千景/normal> 「つ　じ湯」。……真ん中の一字のところの角が、ちぎれています。
!present p_scrap

:p_scrap_ng
!damage 10
橘/irritated> 弁護人。角の話をしているのです。
!ret
:p_scrap_hint
文吾> （小声）一日目から、ずっと抱えてる紙切れがあったろう。会長の右手に。
!ret
:p_scrap_ok
!showev off
千景/objection> 会長が最期まで握りしめていたのは、この「む」。
!fit uchiwa scrap
千景/tsukkomi> つむじ湯の、「む」です！
!fx bigshake
紙片は、うちわの欠けたところに、ぴたりと重なった。
!bgm breakdown
!bg court_witness cut
!char kai serious
!se drop
櫂は、腕の三角巾を引きはがし、床に叩きつけた。
櫂/serious> ……参ったね、どうも。
櫂/serious> 肩なんざ、とっくに治ってらあ。
芝居の口調が落ち、育ちの下町言葉がのぞいた。
!sus pf_kai alibi 右肩の怪我は偽り（三角巾を自分で外した）。
!checkpoint
!cross ce5

:ce5_p1
櫂/serious> 古いもんでね。……あちこち、くたびれてる。
!ret
:ce5_p2
櫂/serious> あの人は、人が大事にしてるもんほど、手を出したがる。
!ret
:ce5_p3
!bg court_wide cut
!char off all
八木/angry@stay> 会長は催しで、両手を開いて挙げとったぞ！
裁判長/stern> 傍聴席！
!bg court_witness cut
!char kai serious
櫂/serious> ……汗で、手に張りついてたんだろう。
!ret
:ce5_p4
櫂/serious> 高いところなら、おふくろも見てくれる。
!ret
:ce5_p5
櫂/serious> 神棚の前で、誓ってもいい。
!ret
:ce5_wrong
裁判長/stern> 弁護人。うちわが控室を出ていないことと、それと、どう関係が？
!damage 10
!ret
:ce5_hint
文吾> （小声）うちわ、甘い匂いがしたろう。果物と牛乳だ。……その牛乳は、いつ、どこで買われた？
!ret

:ce5_ok
千景/objection> このうちわの、点々としたオレンジ色の染み。甘い匂い。……これは、フルーツ牛乳です。
!showev uchiwa
千景/objection> 会長がその牛乳を買ったのは、二十一時十九分。テラスの自販機で。そして襲われたとき、瓶は倒れて、中身がこぼれた。
!showev off
千景/tsukkomi> 二十時十五分から控室を出ていないはずのうちわに、どうして二十一時十九分のテラスの牛乳がかかっているんですか！
!fx bigshake
!bg court_witness cut
!char kai serious
!fx quake
リーゼントが半分崩れ、片目を覆った。櫂は回そうとしたタオルを取り落とし――それが、自分の首に絡みついた。
櫂/serious> ……なんでだ。
櫂/serious> なんで、そんなところまで……。
!checkpoint
櫂/serious> ……牛乳がかかったのは、認めてやる。
櫂/serious> だがな。そのうちわをテラスへ持ち出して、神棚へ戻したのが、つむじじゃないと、誰に言える。
櫂/serious> あの子だって、控室に出入りしてたんだ！
!present p_stool

:p_stool_ng
!damage 20
櫂/serious> ……ほらな。誰にも言えやしねえ。
!ret
:p_stool_hint
文吾> （小声）神棚は、高かったな。俺が背伸びして、やっと届いた。……昨日、控室の掲示板に、何が貼ってあった？
!ret
:p_stool_ok
千景/objection> 神棚は、床から二メートル十五センチ。
!showev stool_notice
千景/objection> 控室の踏み台は、経費削減で撤去されています。「神棚の清掃は、背の高い者が行うこと」。
千景/normal> つむじさんの背丈は、百五十センチ。手が届くのは――あなただけです。
!showev off
千景/normal> 会長が惜しんで外した、たったひとつの踏み台。
千景/tsukkomi> それが、あなたの最後の逃げ道を、ふさいだんです！
!jump breakdown

// =====================================================
// 崩壊（ブレイクダウン）
// =====================================================
:breakdown
!bgm breakdown
!bg court_witness cut
!char kai breakdown
!fx storm
!cutin kaze
櫂/breakdown> 風、参ります！
櫂/breakdown> 風、参ります――！
櫂はタオルを両手で振り回し、叫ぶように口上を重ねた。法廷に風が渦巻き、書類が舞う。
!bg court_judge cut
!char judge surprised
裁判長は、机にしがみついていた。
!bg court_prosecution cut
!char tachibana shock
!se fan
橘の手から、黒い扇が飛ばされた。
!char off all
!bg court_wide cut
!se drop
扇は床に落ちて――開いた。
!cg fan_back
（黒い扇面に、白い筆の、崩した字。……読める）
（「扇游」。――師匠の、高座名の署名）
（どうして。どうして、師匠の黒扇が……ここに）
!series ch2_fan_signature true
!cg off
!bg court_witness cut
!char kai breakdown
リーゼントは完全に崩れ、濡れた髪が顔を覆っていた。
!bg court_prosecution cut
!char tachibana normal
橘は、無言で扇を拾った。裏を伏せるように持ち直す。そして――
!cutin white
!face tachibana score
橘/score> ――白だ。
橘/score> 弁護人の論証に、検察として、一つだけ付け加える。
橘/score> 被害者の自宅から押収した、手帳です。二月十四日の頁を読み上げます。
!ev add notebook
!doc notebook
橘/score> 「井戸は埋めない。工事は取りやめ。あの水に代わるものはない」
橘/score> 「つむじ湯のおかみには、詫びても詫びきれないことをした。明日、櫂に話す」
!fx calm
!bgm off
!wait 900
風が、ぴたりと止んだ。
!doc off
!caption ――凪
!bg court_witness cut
!char kai sad
櫂は、床に膝をついていた。
橘が、証拠品の欠けたうちわを、無言で彼の前に置いた。
櫂は、それを拾い――自分の顔を、ゆっくりとあおいだ。
!se uchiwa
ぱた。
!se uchiwa
ぱた。
櫂/sad> ……ぬるいな、おふくろ。
櫂/sad> 俺の風は、いつまでたっても……ぬるい。
!bg court_wide cut
!char off all
!bgm shamisen
!if heard_kaibou bd_yagi_heard
八木/sad@stay> ……その、うちわ。お前……ヨネさんとこの……。
!jump bd_yagi
:bd_yagi_heard
八木/sad@stay> ……櫂坊。
八木/sad@stay> お前、ヨネさんとこの……うちわの坊主か。
:bd_yagi
!bg court_witness cut
!char kai sad
櫂/sad> ……八木の親方。
櫂/sad> 三段目、まだ座ってなさるんですね。
!jump confession

:confession
櫂/sad> おふくろの湯は、噂ひとつで潰れました。湯に悪い菌が出た、って噂です。流したのは、あの人だ。
櫂/sad> ……知ったのは、ここで働きはじめて五年目でした。それでも俺は、ここを離れなかった。
櫂/sad> おふくろの井戸の水で、客をあおげる。それだけで、よかったんです。
櫂/sad> あの夜、井戸だけは勘弁してくれと、頭を下げに行きました。控室の裏口から、支配人のカードで。
櫂/sad> あの人は笑った。「噂ひとつで潰れる銭湯が悪い」。おふくろのうちわを「こんな古いもの」と言って……ちぎった。
櫂/sad> ……気がついたら、足もとのタオルを――。
櫂/sad> つむじのタオルでした。
櫂/sad> ……あの子の名前はね、おふくろの湯の名前なんです。小さなつむじ風でいい。人を少しだけ涼しくする風になれ、って。
櫂/sad> ……その子に、俺は。
櫂は、法被の内ポケットから、一枚のカードを出して、証言台に置いた。支配人用、と書いてある。
櫂/sad> あなたに頼んだのは、嘘のない噺をする人だったからです。
櫂/sad> ……誰かに、止めてほしかったのかもしれない。
!bg court_defense cut
!char chikage normal
千景は、扇を閉じたまま、長いあいだ黙っていた。
千景/normal> ……櫂さん。わたしの師匠は、『芝浜』という噺が得意でした。
千景/normal> 女房が、亭主のために嘘をつく噺です。嘘が人を救うこともある、という噺です。
!series ch2_shibahama true
千景/normal> でも、あなたの嘘は、誰も救わなかった。つむじさんも、あなた自身も。
!bg court_witness cut
!char kai sad
櫂/sad> ……ええ。
櫂/sad> ……そうですね。
!bg court_prosecution cut
!char tachibana normal
橘/normal> ……手帳には、もう一行あります。
!doc notebook
橘/normal> 「つむじ。初舞台、零点と言っておく。本当は八十五点。いまは褒める時ではない」
!doc off
!bg court_witness cut
!char kai sad
櫂は、うちわで顔を覆った。
!court off
!jump verdict

:verdict
!bgm court
!bg court_judge cut
!char judge normal
裁判長/normal> ……それでは、判決を言い渡します。
!bg court_wide cut
!char off all
!wait 500
裁判長/normal> 被告人・早瀬小夏に――
!verdict 無罪
!bgm ending
!bg court_wide cut
!se murmur
傍聴席に、拍手が広がった。
!char kito totonotta
鬼頭は、目を閉じて、深く息をついた。
鬼頭/totonotta> ……娘に、今日の話をしてやりてえな。
!char off all
!bg court_judge cut
!char judge fanboy
閉廷のあと。裁判長が、遠慮がちに番組帳を差し出した。
裁判長/fanboy> ……あの。もし、よろしければ。
千景> …………。
千景は少し迷ってから、筆を受け取り――「春日千景」と書いた。
!seriescollect signatures 春日千景
裁判長/fanboy> ……いいお名前だ。
!char off all
!checkpoint
!jump epilogue
`]
  });
})(window.HANSHO);
