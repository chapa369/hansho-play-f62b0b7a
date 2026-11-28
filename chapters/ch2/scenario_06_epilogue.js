/* ch2/scenario_06_epilogue.js — エピローグ（八十五点／黒扇／兄弟子の沈黙／次回予告）、追加場面「暖簾」、推理の記録 */
(function (H) {
  'use strict';
  H.chapter('ch2', {
    scenario: [`
:epilogue
!where エピローグ
!bgm off
!fx blackout
!bg lobby cut
!fx fadein
!bgm ending
被告人控室。窓から、二月の薄い日が差しこんでいる。
!char konatsu timid
つむじは、手帳の写しを胸に抱いていた。閉廷のあと、橘検事が黙って置いていったものだという。
つむじ/timid> ……零点じゃ、なかった。
つむじ/cry> 八十五点、って……。会長、一度も、そんなこと……。
膝の上には、角の欠けたうちわ。証拠調べのあとで、彼女に預けられた。
つむじ/timid> 師匠が、持っていてくれって。
つむじ/timid> ……直して、いつか、これで天守に立ちます。
!char off all
!char yagi normal
八木/normal> 井戸は残すと、支配人が言うとった。会長の手帳のとおりにな。
八木/sad> ヨネさんの水だ。……わしの三段目もな。
!char off all
!char bungo normal
文吾が、包みをひとつ、つむじに渡した。
文吾> 泣いたあとは、塩気だ。
!char off all
!char konatsu timid
つむじ/timid> ……ありがとう、ございます。
つむじは、包みを両手で受け取って――初めて、笑った。
!char off all
!fx blackout
!bgm off
!bg corridor cut
!fx fadein
!bgm tension
裁判所の廊下は、もう薄暗かった。
!char tachibana normal
橘が、待っていた。黒い扇は、閉じたまま。
橘/normal> 春日弁護人。……見えましたね。扇の裏の名が。
千景> ……扇游。師匠の署名です。
千景> それは、師匠の黒扇ですね。
橘/normal> ええ。三年前のあの夜、楽屋から消えた一本です。
千景> なぜ、あなたが。
橘/normal> それを話すには、まだ事実が足りない。
橘/normal> ……ひとつだけ。あの夜のことを知りたければ、あなたの兄弟子に訊きなさい。
橘/normal> 熊谷文吾が、楽屋を出たあと、どこで何を見たのかを。
!se steps
!char off all
橘は、扇を開かずに立ち去った。
!char bungo sad
廊下の端で、文吾が立ち止まっていた。おにぎりの包みを持った手が、下がったまま。
千景> ……文吾さん。
文吾> ……先に、帰っててくれ。
!char off all
!fx blackout
!bgm off
!bg office_night cut
!fx fadein
!bgm sad
夜の事務所。誰もいない部屋に、文吾がひとり、額の写真の前に立っていた。
!char bungo sad
文吾> ……師匠。
文吾> 俺はまだ、あいつに言えません。
!char off all
!fx blackout
!bgm off
!wait 800
!caption 反証　第三話『反証の高座』\n――三年ぶりに開いた寄席の楽屋で、また人が死ぬ。
!series ch2_cleared_epilogue true
!credits
!ifcollect noren
!jump after_credits

// ---------- 追加場面「暖簾」（つむじ湯の記憶を6片すべて集めた場合） ----------
:noren
!bg well_water cut
!fx fadein
!bgm shamisen
!caption 追加場面　「暖簾」
!char yagi sad
八木> ……二十年前の、つむじ湯の最後の夜のことだ。
八木> ヨネさんは、最後の客の子どもを、いつもどおりうちわであおいでおった。「ほら、風をあげよう」とな。
八木> 番台の脇に、旅先から届いた絵葉書が一枚、立ててあった。
八木> 「母さん、俺も、人を喜ばせる商売を覚えたよ」。
八木> ……下手くそな字だった。ヨネさんは、それを、ずっと見とった。
!char off all
!se drip
井戸の水面が、静かに揺れている。
!se water
!series ch2_noren true
!fx blackout
!wait 600
:after_credits
!bgm off
!deducelog
!chapterend
`]
  });
})(window.HANSHO);
