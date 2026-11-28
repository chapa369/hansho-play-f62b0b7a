/* ch2/scenario_01_intro.js — 冒頭（被害者の視点）／春日法律事務所（兄弟子の帰還・依頼） */
(function (H) {
  'use strict';
  H.chapter('ch2', {
    investigations: {
      office: {
        start: 'office', bgm: 'office',
        exit: { name: '留置所へ向かう', to: 'office_leave' },
        ready: { cond: { talked: ['office:request', 'office:kai'] }, label: 'office_ready' },
        hints: [{ unless: { talked: ['office:request', 'office:kai'] }, label: 'office_hint' }],
        hintDone: 'office_hint_done',
        locations: {
          office: {
            name: '春日法律事務所', bg: 'office', moves: [],
            person: { id: 'bungo', face: 'normal' },
            hotspots: [
              { id: 'photo', name: '額の写真', rect: [6, 3, 17.5, 29.5], label: 'of_photo' },
              { id: 'records', name: '机と記録', rect: [29, 44, 20, 24], label: 'of_records' },
              { id: 'lamp', name: 'スタンドライト', rect: [19, 33.5, 10, 26], label: 'of_lamp' },
              { id: 'coat', name: 'コート掛け', rect: [56, 3, 17, 91], label: 'of_coat' },
              { id: 'window', name: '窓', rect: [74, 0, 26, 50], label: 'of_window' },
              { id: 'shelf', name: '書類棚', rect: [75, 50, 25, 50], label: 'of_shelf' },
              { id: 'plant', name: '鉢植えと札', rect: [0, 53, 16.5, 44], label: 'of_plant' }
            ],
            topics: [
              { id: 'years', title: '三年間のこと', label: 'of_t_years' },
              { id: 'request', title: '依頼のこと', label: 'of_t_request' },
              { id: 'kai', title: '矢代櫂', label: 'of_t_kai' }
            ],
            present: { default: 'of_p_default', map: { face_towel: 'of_p_facetowel', badge: 'of_p_badge', pf_kai: 'of_p_kai' } },
            miss: ['文吾> 何を探してる。茶葉なら、棚にもなかったぞ。']
          }
        }
      }
    },
    scenario: [`
:start
!where 冒頭
!bg black cut
!bgm night
!bg terrace black
!wait 600
!fx steam
二月の夜。駅前ビルの屋上。氷点下の風の中に、湯気が白く立ちのぼっている。
遠くで、観覧車の灯がゆっくりと回っている。
？？？> ……今夜の水は、格別だった。
？？？> あの井戸の水は……やはり、代わりがきかん。
!se bottle
瓶の紙蓋を、爪で弾き開ける小さな音。
？？？> ……さて。明日は、あいつに――
!se creak
木の床が、ぎし、と鳴った。足音が、すぐ後ろで止まる。
？？？> ……誰だ。
？？？> ……ああ。お前か。
!fx steam
!bgm off
!wait 900
!fx blackout
!wait 900
!title 反証|第二話「反証の凪」
!jump office_intro

:office_intro
!where 春日法律事務所
!bg office cut
!fx fadein
!bgm office
!caption 二月十五日　午前八時\n霞ヶ丘商店街　和菓子屋「月白堂」二階\n春日法律事務所
階下の和菓子屋から、蒸し饅頭の甘い湯気がのぼってくる。
（先月の事件の記録。綴じ終わる前に、次の朝が来た）
!se knock
!se door
？？？> よう。
千景/normal> ……。
!char bungo normal
!se steps
大柄な男が、戸口いっぱいにふさがって立っていた。坊主頭に、寝ぐせのような一房。黄色いパーカーの胸で、招き猫が手を挙げている。
文吾> ……三年ぶりか。
千景> 三年と二か月です。
千景> ――それは。
文吾> 開業祝い。鮭と昆布と、梅。
千景> ……祝いの品って、普通は花とか。
文吾> 花は食えないだろう。
千景> 食べる前提で祝わないでください。
男――熊谷文吾は返事もせず、勝手に棚を開けて、湯呑みを探しはじめた。
文吾> お前の事務所、急須がないな。
千景> 要りませんから。
文吾> 要るよ。人が来るんだから。
千景> ……三年間、どこにいたんですか。
!face bungo sad
文吾> まあ、いろいろだ。……店を継いだ。おふくろの、おにぎり屋。
（それだけ言って、兄弟子は壁の写真のほうを見なかった）
（白鶴亭鶴吉。わたしが前座だった頃の兄弟子。師匠が亡くなった夜に、姿を消した人）
!face bungo normal
文吾> 調査員が要るなら、雇ってくれ。日当は、おにぎりの材料費でいい。
千景> ……考えておきます。
!se steps
その言葉が終わらないうちに、階段を上がってくる足音がした。
文吾> ほらな。人が来る。
!se door
!fx wind
!se gust
ドアが開いた途端、窓からの風が吹き込み、机の書類が宙に舞った。
!char off all
!char kai normal
金色のリーゼントの男が、舞った一枚を宙でつかみ、そのまま深々と頭を下げた。
!fx calm
櫂> 突然のご無礼を。――矢代櫂と申します。駅前の湯ノ城で、熱波師をしております。
千景> ……どうも。書類、ありがとうございます。
文吾> （小声）芝居がかってるなあ。
!face kai normal
櫂> よく言われます。元は旅役者なもので。
男の右腕は、白い三角巾で吊られていた。
櫂> 昨夜、湯ノ城の屋上で、うちの会長が亡くなりました。
櫂> 今朝、弟子が逮捕されました。人殺しの罪で。……つむじという、二十二の娘です。
櫂> あの子に、そんなことができるはずがない。……どうか。
!se tension
頭を上げない。三角巾の白い布が、小刻みに震えている。
千景> ……顔を上げてください。
千景> どうして、わたしなんですか。開業したばかりで、事件は先月の一件しか扱っていません。
櫂> 前座の頃の、あなたの高座を一度だけ見たことがあるんです。
!face kai sad
櫂> 嘘のない噺だった。……だから、あなたに頼みたかった。
（……前座の頃の、高座）
千景> ……もう、高座には上がっていません。
櫂> 存じております。だから、こうして法律事務所の戸を叩いた。
!face kai normal
櫂> 報酬は、きちんとお支払いします。それと――あの子には、これを。
櫂が机に置いたのは、城のロゴが入った、湯ノ城のフェイスタオルだった。
櫂> あいつは、タオルを持っていないと声が出ないんです。
!ev add face_towel
!pr add pf_kai
!sus pf_kai alibi 本人の話では「20時30分に右肩を痛め、ずっと控室で冷やしていた」。右腕は三角巾で吊っている。
!sus pf_kai motive 見当たらない。会長を「恩人」と呼んでいる。
!pr add pf_gondo
!pr add pf_konatsu
!sus pf_konatsu motive 初舞台を、会長に「零点」と言われた（検察の見立て）。
!sus pf_konatsu chance 21時16分から18分、会長の座る椅子の真後ろにいた。凶器は彼女自身のタオル。
櫂> 私は、店の聴取が残っております。何かあれば、湯ノ城の控室に。
もう一度、深いお辞儀。そして男は、来たときと同じように、静かに出ていった。
!char off all
!se door
!char bungo normal
文吾> ……で。受けるのか。
千景> 話を聞いてから決めます。
（そう言いながら、わたしはもう、タオルを鞄に入れていた）
!where 春日法律事務所（探索）
!jump office_invest

:office_invest
!investigate office

:office_ready
!char bungo normal
千景> ……行きましょう。まずは、本人に会います。
文吾> 留置所だな。腹ごしらえは。
千景> 歩きながらで。
!ret

:office_leave
!bgm off
!fx blackout
!bg detention cut
!jump day1_start

// ---------- 事務所：ホットスポット ----------
:of_photo
額の中に、寄席の楽屋口で撮った写真が一枚。黒い着物に髪を結んだ前座時代のわたしと、白っぽい着物で指を二本立てて笑う鶴吉――文吾が並んでいる。
千景> ……飾った覚えはないんだけど。
文吾> 俺が飾った。
千景> いつの間に。
文吾> お前が下で饅頭を買ってるあいだに。
!ret
:of_records
千景> 先月の事件の記録。綴じ終わる前に、次が来た。
文吾> 弁護士ってのは、ずいぶん紙を食うんだな。
!ret
:of_lamp
千景> 司法試験の勉強も、このライトの下だった。
文吾> 傘が少し曲がってる。……右から光を当てる癖、まだ直ってないのか。
千景> 余計なお世話です。
!ret
:of_coat
千景> 閉館した寄席の席亭が、餞別にくれたもの。……捨てられない物ばかり、増える。
!ret
:of_window
窓の下で、和菓子屋の蒸し器が白い息を吐いている。
文吾> 下の店、蒸し饅頭か。
千景> 朝七時から。匂いで目が覚めます。
文吾> いい職場だ。
!ret
:of_shelf
千景> 依頼の記録は、まだ一冊分しかない。
文吾> 二冊目は、今日から始まるわけだ。
!ret
:of_plant
鉢植えの縁に、木の札が下がっている。文吾の字で「水は週に一度　文吾」。
千景> ……いつの間に。
文吾> 枯れかけてたぞ。
!ret

// ---------- 事務所：話す ----------
:of_t_years
千景> 三年間、どこで何をしていたんですか。
!face bungo sad
文吾> まあ、いろいろだ。
千景> いろいろ、では答えになっていません。
文吾> ……そう急かしなさんな。話す時が来たら、話す。
!face bungo normal
!ret
:of_t_request
千景> 熱波師の弟子の事件。……どう思いますか。
文吾> 熱波師の弟子か。……師匠ってのは、弟子のためなら頭くらい下げるもんだ。
文吾> うちの師匠も、そうだったろう。
千景> ……。
!ret
:of_t_kai
千景> 矢代櫂さん。どう見えました。
!face bungo idea
文吾> 芝居の人だな。お辞儀の角度が、商売人のそれじゃない。
文吾> それと――右腕を吊ってるのに、書類をつかんだのは左手だった。迷いがなかった。
千景> 怪我をすれば、反対の手を使うのは当然では。
文吾> 当然だ。だから覚えておくだけさ。
!face bungo normal
!ret

// ---------- 事務所：つきつける ----------
:of_p_facetowel
文吾> いい手触りだ。いいタオルを使う店は、いい店だよ。
!ret
:of_p_badge
文吾> ……本物か。
!face bungo sad
文吾> 似合ってるよ。
文吾の声が、少しだけ柔らかくなった。
!face bungo normal
!ret
:of_p_kai
文吾> 弟子を信じてる顔だった。……それは、嘘じゃないと思うね。
!ret
:of_p_default
文吾> それを見せられても、俺には茶菓子の話しかできんぞ。
!ret
:office_hint
文吾> 迷ったら「話す」だ。依頼のことと、あの熱波師のこと、まだ聞いてないだろう。
文吾> 「調べる」で部屋を眺めてもいい。お前の部屋だがな。
!ret
:office_hint_done
文吾> 腹ごしらえは済んだ。行こう。「移動」から留置所へ。
!ret

// ---------- 共通 ----------
:common_present_default
千景> これを、見ていただけますか。
……反応は、ない。
（今は、関係がなさそうだ）
!ret
:common_hint_default
文吾> ……まあ、腹ごしらえが先だ。焦らず、ひとつずつだよ。
!ret
`]
  });
})(window.HANSHO);
