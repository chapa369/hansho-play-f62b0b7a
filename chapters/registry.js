/* registry.js — 章の一覧。新しい章は chapters/chN/ を作り、ここに1件足すだけで遊べる。
 *  id        : 章ID（chapters/<id>/ と同じにする）
 *  no        : 話数（並び順）
 *  title     : 話タイトル
 *  kicker    : 一行の惹句（ネタバレなし）
 *  synopsis  : あらすじ（ネタバレなし）
 *  teaser    : 未制作の章に出す一文
 *  status    : 'available'（遊べる）| 'coming'（近日公開・ロック）
 *  unlock    : { cleared: ['ch2'] } … 解放条件（クリア済みの章ID）
 *  dir/files : 章データのファイル（この順で読み込む）
 *  entry     : 開始ラベル（省略時 'start'）
 *  collect   : 章選択画面に出す収集要素 { set, name, total }
 */
(function (H) {
  'use strict';
  H.registry.add({
    id: 'ch1', no: 1, title: '反証の前座', status: 'available',
    kicker: '1月。商店街の古い蔵で、ひとりの老人が死んだ。',
    teaser: '商店街の古い蔵で、ひとりの老人が死んだ。――春日千景、最初の事件。',
    synopsis: '霞ヶ丘商店街の古い質屋「丸屋」。どんど焼きの夜、主人が蔵の中で死んでいた。逮捕されたのは、蔵の鍵を預かっていた向かいの和菓子屋の19歳の娘。事務所も持たない新米弁護士、春日千景が、当番弁護の電話一本でこの事件を引き受ける。――雪の夜に鳴った錠前の音は、何を閉じたのか。',
    dir: 'chapters/ch1/',
    files: ['assets.js', 'evidence.js', 'investigations.js', 'scenario_01_intro.js', 'scenario_02_day1.js', 'scenario_03_court1.js', 'scenario_04_day2.js', 'scenario_05_court2.js', 'scenario_06_epilogue.js'],
    collect: { set: 'maruya_tags', name: '丸屋の預かり札', total: 6 }
  });
  H.registry.add({
    id: 'ch2', no: 2, title: '反証の凪', status: 'available',
    kicker: '二月の夜。屋上サウナの外気浴の椅子で、ひとりの男が死んでいた。',
    synopsis: '駅前ビルの屋上サウナ「湯ノ城」。外気浴の椅子で休んでいるように見えた会長は、十五分ものあいだ、誰にも気づかれずに死んでいた。逮捕されたのは、その夜はじめて大舞台を任された新人熱波師。彼女の師匠に頭を下げられ、元・落語家の新米弁護士、春日千景が弁護を引き受ける。――あの夜、凍える屋上にいたのは誰だったのか。',
    dir: 'chapters/ch2/',
    files: ['assets.js', 'evidence.js', 'investigations.js', 'scenario_01_intro.js', 'scenario_02_day1.js', 'scenario_03_court1.js', 'scenario_04_day2.js', 'scenario_05_court2.js', 'scenario_06_epilogue.js'],
    collect: { set: 'tsumuji_memories', name: 'つむじ湯の記憶', total: 6 }
  });
  H.registry.add({
    id: 'ch3', no: 3, title: '反証の高座', status: 'available',
    kicker: '4月。3年ぶりに開いた寄席の楽屋で、また人が死ぬ。',
    synopsis: '改装を終えて再開した寄席「霞座」。披露興行の初日、追い出し太鼓が鳴り終わったあと、楽屋の奥でひとりの太鼓打ちが死んでいた。逮捕されたのは、彼に毎晩叱られていた前座の娘。彼女が留置場から指名したのは、3年前に同じ楽屋で前座をしていた弁護士、春日千景だった。――百二十人が聞いたあの太鼓は、誰の手だったのか。',
    teaser: '改装を終えて再開した寄席「霞座」。披露興行の夜、楽屋でひとりの囃子方が死んだ。',
    dir: 'chapters/ch3/',
    files: ['assets.js', 'evidence.js', 'investigations.js', 'scenario_01_intro.js', 'scenario_02_day1.js', 'scenario_03_court1.js', 'scenario_04_day2.js', 'scenario_05_court2.js', 'scenario_06_epilogue.js'],
    collect: { set: 'kasumiza_memories', name: '旧・霞座の名残', total: 6 }
  });
  H.registry.add({
    id: 'ch4', no: 4, title: '反証の芝浜', status: 'coming', unlock: { cleared: ['ch3'] },
    kicker: 'あの夜の嘘を、ひるがえす。',
    teaser: '大晦日。三年前に閉じられた一件が、ふたたび法廷に開かれる。（近日公開）'
  });
})(window.HANSHO);
