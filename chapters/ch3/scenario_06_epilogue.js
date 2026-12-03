/* ch3/scenario_06_epilogue.js — エピローグ（4月20日・千秋楽）、楽屋口の橘、任意同行、次回予告（B39〜B42）、追加場面「羽織掛け」 */
(function (H) {
  'use strict';
  H.chapter('ch3', {
    scenario: [`
:epilogue
!where エピローグ
!bg front fade
!bgm yose
!caption 4月20日　霞座　改装披露興行　千秋楽
幟が、春の風で鳴っている。木戸の中に、村瀬さん。その横で、眼鏡の男が胸に札を下げていた。「記録係」。
!char koga proud
古賀/proud> ……録ります。
!char murase laugh right
村瀬/laugh> 出禁にするより、雇ったほうが早い。給料は、要らないそうだ。
古賀/ashamed> 要りません。……一晩も、消したくないので。
!char off all
!bg kyakuseki fade
!amb house
ロビーのポスターは刷り直されていた。囃子の欄の最後の一行。「追い出し太鼓　沢井政吉（作調）」。
!char kakusen normal
鶴扇> 霞座の追い出しは、今日から、政さんの名前に戻します。……小野寺さんが、そう頼みに来るような気がしましてね。
!char off all
!cg senshuraku
開口一番。藍の着物のすずめが、高座の座布団に座った。
すずめの『道灌』は、三つ間違えた。客は、三回とも笑った。
わたしは客席のいちばん後ろの壁際で、立ったまま聞いていた。
!se laugh_house
!wait 1200
!cg off
口上で、鶴扇師匠が千代さんを送った。「霞座45年。今日で、三味線を置かれます」。
千代さんは、客席の拍手を、耳ではなく目で受け取っていた。
!se applause
!ifseries ch1_ukedashi epi_suzu
!jump epi_suzu_done
:epi_suzu
!char suzu normal
客席の中ほどに、和菓子屋の前掛けを外した娘がいた。月白堂の、すずさん。
すず/normal> ……名前、似てる。
!char suzume b_smile right
すずめ/b_smile> あたしのは芸名です。
すず/normal> 知ってる。
!char off all
:epi_suzu_done
!ifseries ch2_noren epi_yagi
!jump epi_yagi_done
:epi_yagi
!char yagi normal
手ぬぐいを頭に載せた老人が、通路の端の席で腕を組んでいた。
八木/normal> 火の入っとらん寄席には、来ん主義だったんだが。……太鼓に、火が入っとった。
!char off all
:epi_yagi_done
!bgm stop
追い出しは、すずめが叩いた。
!se oidashi_ma
出てけ、出てけ。……最後の三つの前で、太鼓は一拍、息を止めた。客が、そこで、息をのんだ。
!amb off
!wait 1500
透さんからの手紙が、事務所に届いていた。短い手紙だった。
「千秋楽の追い出しを、あの客に録っておいてもらえないでしょうか。いつか、親父の墓の前で聞きたいので」。
古賀さんは、録っている。

// ---------- 楽屋口（B40） ----------
!bg alley_night fade
!bgm rakuya
!caption 21時　霞座　裏の路地
路地の出口に、銀髪の男が立っていた。
!char tachibana normal
千景> あなたは、路地から非常階段を見ていた。
橘/quiet> ……。
千景> 3年前も、そうでしたか。
橘> ……。
千景> 答える必要はない、ですか。
橘/normal> 今は。
千景> 黒い扇のことも。
橘> 事実が揃ったら、私から話します。……あなたの兄弟子にも、そう言いました。
!char off all
わたしは、楽屋口のほうを見た。文吾さんが、すずめにおにぎりを渡している。
!char bungo normal
文吾> 千秋楽のあとは、塩気だ。
!char suzume b_smile right
すずめ/b_smile> 泣いてませんってば。
!char off all

// ---------- 任意同行（B41） ----------
!se phone_ring
!bgm stop
わたしの携帯が鳴った。
鬼頭（電話）> ……春日さん。今、霞座か。
鬼頭（電話）> 署に、匿名の封書が届いた。
!doc tip
鬼頭（電話）> 手控え帳の切れ端のコピーが入ってた。一行だけだ。
!doc off
千景> ……破られた、半分。
鬼頭（電話）> 上が、動いた。傷害致死の疑いで、文吾さんに話を聞かなきゃならなくなった。……俺が、行く。
!wait 1500
!se steps
路地の出口に、鬼頭さんの車が止まった。
!char kito cry
鬼頭さんが帽子を脱いで、胸に当てた。
鬼頭/cry> ……俺の手で、連れてくことになるとはな。
!char off all
!char bungo sad
文吾さんは、竹皮の包みをわたしに渡した。
文吾> 梅と昆布。……明日の朝の分だ。
千景/hurt> ……梅は、6月です。
文吾/normal> 去年のだよ。
!char off all
!cg taken
鬼頭さんの手が、文吾さんの肩に置かれた。二つの大きな背中が、路地の明るい出口へ歩いていく。
!amb house
!se oidashi_ma
霞座の中から、遠く、追い出しの太鼓が鳴り終わる。最後の三つの前の、一拍の間。
!se kata
わたしの手の中で、白扇の親骨が、かた、と鳴った。
!amb off
!series ch3_bungo_confession true
!series ch3_memo_half true
!series ch3_kouza true
!series ch3_tachibana_bungo true
!series ch3_tachibana_testified true
!cg off
!bg black fade
!wait 800
!caption 反証　第四話『反証の芝浜』\n――あの夜の嘘を、ひるがえす。
!bgm ending
!credits
!ifcollect epi_haori
!jump after_credits

// ---------- 追加場面「羽織掛け」（旧・霞座の名残を6つ集めた場合） ----------
:epi_haori
!bg lobby_night fade
!bgm title
!caption 追加場面　「羽織掛け」
!char murase normal
村瀬> 事務所のコート掛け、まだ使ってくれてるかい。
千景> はい。
村瀬/sad> あれはね、奥の楽屋の羽織掛けだったんだ。扇游師匠の羽織は、いつもあれに掛かってた。
千景> ……。
村瀬> 閉館のとき、誰に渡そうか迷った。鶴扇さんは、新しくするからいいと言った。……あの大晦日、師匠の羽織を最後にあれへ掛けたのは、前座のあんただったろう。
千景> ……はい。高座から下りた師匠の羽織を、わたしが。
村瀬/normal> 忘れ物は、取りに来るまで預かるのが木戸番だ。……あれは、預けたんだよ。あんたに。
!char off all
!bg front_night fade
木戸の格子越しに、夜の霞座の表が見えた。提灯が、一つずつ消えていく。
!series ch3_haorikake true
!wait 1200
:after_credits
!bgm off
!chapterend
`]
  });
})(window.HANSHO);
