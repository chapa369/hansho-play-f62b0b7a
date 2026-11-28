/* main.js — 起動。URLパラメータ: ?debug=1（ホットスポット可視化） ?fast=1（自動テスト用の高速モード） */
(function (root) {
  'use strict';
  var H = root.HANSHO, UI = H.UI;
  var q = root.location.search;
  UI.debug = /[?&]debug=1/.test(q);
  UI.fast = /[?&]fast=1/.test(q);
  if (UI.debug) document.body.classList.add('debug');

  UI.init();
  UI.investInit();
  H.Screens.init();
  H.Screens.title();

  /* ---------- 自動テスト・デバッグ用フック ---------- */
  root.__game = {
    H: H,
    setFast: function (b) { UI.fast = !!b; },
    getState: function () {
      var st = H.Game.state(), ch = H.Game.chapter();
      return {
        screen: UI.currentScreen(), mode: H.Game.mode(), uiMode: UI.mode(),
        pc: st ? st.pc : -1, ref: st && ch ? ch.refOf(st.pc) : null, cmd: st && ch ? ch.script[st.pc] : null,
        life: st ? st.life : null, maxLife: ch ? ch.maxLife : null,
        text: UI.currentText(), speaker: UI.currentName(),
        cross: H.Game.crossInfo(), invest: H.Game.investView(), investSub: UI.investSub(),
        evidence: st ? st.evidence.slice() : [], profiles: st ? st.profiles.slice() : [],
        flags: st ? st.flags : {}, deductions: st ? st.deductions : {}, collected: st ? st.collected.slice() : [],
        bg: st ? st.bg : null, chars: st ? st.chars : null, recordOpen: UI.recordOpen(), chapter: ch ? ch.id : null,
        hasCheckpoint: !!(st && st.checkpoint)
      };
    },
    /** その時点の正解（自動プレイ用）。present: つきつけ定義、choice: 選択肢定義 */
    answerFor: function () {
      var st = H.Game.state(), ch = H.Game.chapter();
      if (!st || !ch) return null;
      var c = ch.script[st.pc];
      if (!c) return null;
      if (c.t === 'present') return { kind: 'present', answer: ch.presents[c.id].answer.slice() };
      if (c.t === 'choice') return { kind: 'choice', options: ch.choices[c.id].options.map(function (o) { return { text: o.text, wrong: !!o.wrong }; }) };
      if (c.t === 'deduce') return { kind: 'deduce', options: ch.data.deduce.options.map(function (o) { return o.id; }) };
      return null;
    }
  };
})(window);
