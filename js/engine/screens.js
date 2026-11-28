/* screens.js — タイトル / 章選択 / セーブ・ロード / 設定 / ゲーム内メニュー / ゲームオーバー / 章の終わり */
(function (root) {
  'use strict';
  var H = root.HANSHO, UI = H.UI, doc = root.document;
  var $ = UI.$, esc = UI.esc, el = UI.el;
  var KANJI = '〇一二三四五六七八九';
  var slotsReturn = 'title';

  function only(id) {
    ['scr-title', 'scr-chapters', 'scr-slots', 'scr-settings', 'scr-gameover', 'scr-end'].forEach(function (s) { $(s).classList.toggle('hidden', s !== id); });
  }
  function fmtDate(t) {
    var d = new Date(t);
    function z(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '/' + z(d.getMonth() + 1) + '/' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  }
  function confirmBox(msg) {
    return new Promise(function (res) {
      $('cf-msg').textContent = msg;
      $('confirm').classList.remove('hidden');
      function done(v) { $('confirm').classList.add('hidden'); $('cf-yes').onclick = $('cf-no').onclick = null; res(v); }
      $('cf-yes').onclick = function (e) { e.stopPropagation(); H.Sound.se('decide'); done(true); };
      $('cf-no').onclick = function (e) { e.stopPropagation(); H.Sound.se('cancel'); done(false); };
    });
  }

  var S = {
    /* ---------- タイトル ---------- */
    title: function () {
      H.Game.stop();
      UI.screen('title');
      only('scr-title');
      $('t-continue').disabled = !H.Store.hasAnySave();
      H.Sound.bgm('title');
    },
    /* ---------- 章選択 ---------- */
    chapters: function () {
      UI.screen('chapters');
      only('scr-chapters');
      var series = H.Series.get();
      var list = $('ch-list');
      list.innerHTML = '';
      var cleared = Object.keys(series.cleared).length;
      $('ch-series').textContent = '全' + H.registry.list().length + '話　クリア ' + cleared;
      H.registry.list().forEach(function (def) {
        var ok = H.registry.isUnlocked(def, series);
        var coming = def.status !== 'available';
        var cl = series.cleared[def.id];
        var card = el('div', 'ch-card' + (ok ? ' open' : ' locked') + (cl ? ' cleared' : ''));
        card.dataset.id = def.id;
        var status = coming ? '<span class="ch-st coming">近日公開</span>' : !ok ? '<span class="ch-st lock">未解放</span>' : cl ? '<span class="ch-st clear">クリア済み' + (cl.count > 1 ? '（' + cl.count + '回）' : '') + '</span>' : '<span class="ch-st new">プレイできます</span>';
        var extra = '';
        if (def.collect && ok) {
          var got = H.Series.collected(def.collect.set).length;
          extra = '<div class="ch-col">' + esc(def.collect.name) + '　' + got + '／' + def.collect.total + '</div>';
        }
        card.innerHTML = '<div class="ch-no">第' + KANJI[def.no] + '話</div>' +
          '<div class="ch-title">' + (coming ? '「' + esc(def.title) + '」' : '「' + esc(def.title) + '」') + '</div>' +
          '<div class="ch-kicker">' + esc(def.kicker || '') + '</div>' +
          '<div class="ch-syn">' + esc(coming ? (def.teaser || 'この章は、まだ制作中です。') : def.synopsis) + '</div>' + extra + status +
          (ok ? '<button class="tbtn ch-play">' + (cl ? 'もう一度遊ぶ' : 'この章をはじめる') + '</button>' : '');
        if (ok) card.querySelector('.ch-play').addEventListener('click', withNavLock(function (e) { e.stopPropagation(); H.Sound.se('decide'); S.startChapter(def.id); }));
        list.appendChild(card);
      });
    },
    startChapter: function (id) {
      var go = function () {
        H.Sound.bgm(null);
        H.Game.start(id).catch(function (e) { console.error(e); UI.fatal(e); });
      };
      var auto = H.Store.readSlot('auto');
      if (auto && auto.chapter === id) {
        confirmBox('この章の途中のデータ（オートセーブ）があります。最初からはじめますか？\n（つづきは「つづきから」で遊べます）').then(function (y) { if (y) go(); });
      } else go();
    },
    /* ---------- セーブ・ロード ---------- */
    slots: function (kind, from) {
      slotsReturn = from || 'title';
      if (from === 'game') { $('menu').classList.add('hidden'); }
      $('scr-slots').dataset.kind = kind;
      $('sl-title').textContent = kind === 'save' ? 'セーブ' : 'ロード';
      only('scr-slots');
      var list = $('sl-list');
      list.innerHTML = '';
      H.Store.listSlots().forEach(function (s) {
        if (kind === 'save' && s.slot === 'auto') return;
        var d = s.data;
        var b = el('button', 'slot-card' + (d ? '' : ' empty'));
        b.dataset.slot = s.slot;
        var label = s.slot === 'auto' ? 'オートセーブ' : 'スロット ' + s.slot.slice(-1);
        b.innerHTML = '<div class="sl-name">' + label + '</div>' + (d ?
          '<div class="sl-ch">第' + KANJI[d.chapterNo || 0] + '話「' + esc(d.chapterTitle || '') + '」</div><div class="sl-where">' + esc(d.where || '') + '</div><div class="sl-date">' + fmtDate(d.savedAt) + '　心証 ' + (d.life == null ? '-' : d.life) + '</div>'
          : '<div class="sl-ch">― 空き ―</div>');
        b.disabled = kind === 'load' && !d;
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          if (kind === 'save') {
            var doSave = function () { H.Game.save(s.slot); H.Sound.se('get'); S.slots('save', 'game'); UI.toast(label + 'にセーブしました'); };
            if (d) confirmBox(label + 'に上書きしますか？').then(function (y) { if (y) doSave(); }); else doSave();
          } else {
            if (slotLock) return;
            slotLock = true;
            setTimeout(function () { slotLock = false; }, 450);
            H.Sound.se('decide');
            H.Game.load(d).catch(function (err) { console.error(err); UI.fatal(err); });
          }
        });
        list.appendChild(b);
      });
    },
    /* ---------- 設定 ---------- */
    settings: function (from) {
      slotsReturn = from || 'title';
      if (from === 'game') $('menu').classList.add('hidden');
      only('scr-settings');
      var st = H.Settings.get();
      var body = $('st-body');
      body.innerHTML =
        row('BGM 音量', '<input type="range" min="0" max="10" id="s-bgm" value="' + Math.round(st.bgm * 10) + '">') +
        row('効果音 音量', '<input type="range" min="0" max="10" id="s-se" value="' + Math.round(st.se * 10) + '">') +
        row('ミュート', '<label class="sw"><input type="checkbox" id="s-mute"' + (st.muted ? ' checked' : '') + '><span></span></label>') +
        row('文字の速さ', '<input type="range" min="1" max="5" id="s-speed" value="' + st.textSpeed + '">') +
        row('オートの待ち時間', '<input type="range" min="1" max="5" id="s-auto" value="' + st.autoWait + '">') +
        row('未読もスキップする', '<label class="sw"><input type="checkbox" id="s-unread"' + (st.skipUnread ? ' checked' : '') + '><span></span></label>') +
        row('画面の揺れを抑える', '<label class="sw"><input type="checkbox" id="s-motion"' + (st.reduceMotion ? ' checked' : '') + '><span></span></label>') +
        '<p class="st-note">操作：クリック・タップ／Enter・Space で読み進める。R＝法廷記録、L＝ログ、A＝オート、S＝スキップ（Ctrl 長押しでも可）、Esc＝メニュー。尋問中は ←→ で証言を移動。</p>' +
        '<button class="tbtn sub" id="s-reset">シリーズの記録を消去</button>';
      function row(l, c) { return '<div class="st-row"><span>' + l + '</span>' + c + '</div>'; }
      function apply() {
        var o = H.Settings.get();
        H.Sound.setVolume({ bgm: o.bgm, se: o.se, muted: o.muted });
      }
      $('s-bgm').oninput = function () { H.Settings.set('bgm', this.value / 10); apply(); };
      $('s-se').oninput = function () { H.Settings.set('se', this.value / 10); apply(); H.Sound.se('cursor'); };
      $('s-mute').onchange = function () { H.Settings.set('muted', this.checked); apply(); };
      $('s-speed').oninput = function () { H.Settings.set('textSpeed', +this.value); };
      $('s-auto').oninput = function () { H.Settings.set('autoWait', +this.value); };
      $('s-unread').onchange = function () { H.Settings.set('skipUnread', this.checked); };
      $('s-motion').onchange = function () { H.Settings.set('reduceMotion', this.checked); };
      $('s-reset').onclick = function () {
        confirmBox('クリア記録・収集要素・セーブデータをすべて消去しますか？').then(function (y) {
          if (!y) return;
          H.Series.reset(); H.Store.SLOTS.forEach(function (k) { H.Store.deleteSlot(k); });
          UI.toast('消去しました');
        });
      };
    },
    back: function () {
      if (slotsReturn === 'game') { only('__none'); UI.screen('game'); }
      else S.title();
    },
    onScreen: function (name) {
      if (name === 'game') only('__none');
    }
  };

  var navLock = false;
  var slotLock = false;
  function withNavLock(fn) {
    return function () {
      if (navLock) return;
      navLock = true;
      try { fn.apply(this, arguments); } finally {
        setTimeout(function () { navLock = false; }, 450);
      }
    };
  }

  function init() {
    function b(id, f) { $(id).addEventListener('click', function (e) { e.stopPropagation(); H.Sound.unlock(); f(); }); }
    b('t-start', withNavLock(function () { H.Sound.se('decide'); S.chapters(); }));
    b('t-continue', withNavLock(function () { H.Sound.se('decide'); S.slots('load', 'title'); }));
    b('t-settings', function () { H.Sound.se('decide'); S.settings('title'); });
    b('ch-back', function () { H.Sound.se('cancel'); S.title(); });
    b('sl-back', function () { H.Sound.se('cancel'); S.back(); });
    b('st-back', function () { H.Sound.se('cancel'); S.back(); });
    b('m-save', function () { H.Sound.se('decide'); if (H.Game.canSave()) { UI.screen('slots'); S.slots('save', 'game'); } });
    b('m-load', function () { H.Sound.se('decide'); UI.screen('slots'); S.slots('load', 'game'); });
    b('m-settings', function () { H.Sound.se('decide'); UI.screen('settings'); S.settings('game'); });
    b('m-title', function () { confirmBox('タイトルへ戻りますか？（進行はオートセーブされています）').then(function (y) { if (y) { $('menu').classList.add('hidden'); S.title(); } }); });
    b('m-close', function () { $('menu').classList.add('hidden'); });
    b('go-retry', function () { H.Sound.se('decide'); H.Game.retry(); });
    b('go-title', function () { S.title(); });
    b('end-next', function () { H.Sound.se('decide'); S.chapters(); });
    // 音量の初期値
    var o = H.Settings.get();
    H.Sound.setVolume({ bgm: o.bgm, se: o.se, muted: o.muted });
  }
  S.init = init;
  S.confirm = confirmBox;
  H.Screens = S;
})(window);
