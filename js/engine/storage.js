/* storage.js — localStorage を使うセーブ / シリーズ進行データ / 設定 / 既読管理
 *  キー:
 *    hansho.save.v1.slot1..3 / hansho.save.v1.auto   … 章のセーブデータ（スロット3＋オート）
 *    hansho.series.v1                                 … 章をまたぐシリーズ進行データ
 *    hansho.settings.v1                               … 設定（音量・文字速度など）
 *    hansho.read.v1.<章ID>                            … 既読行（スキップ用）
 */
(function (root) {
  'use strict';
  var H = root.HANSHO;
  var PREFIX = 'hansho.';
  var SLOT_KEYS = ['auto', 'slot1', 'slot2', 'slot3'];
  var mem = {}; // localStorage が使えない環境のための退避先

  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }
  function rawGet(k) { var s = ls(); try { return s ? s.getItem(k) : (k in mem ? mem[k] : null); } catch (e) { return mem[k] || null; } }
  function rawSet(k, v) { var s = ls(); try { if (s) s.setItem(k, v); else mem[k] = v; } catch (e) { mem[k] = v; } }
  function rawDel(k) { var s = ls(); try { if (s) s.removeItem(k); delete mem[k]; } catch (e) { delete mem[k]; } }
  function getJSON(k) { var v = rawGet(k); if (!v) return null; try { return JSON.parse(v); } catch (e) { return null; } }
  function setJSON(k, o) { rawSet(k, JSON.stringify(o)); }

  /* ---------- セーブデータ ---------- */
  function slotKey(slot) { return PREFIX + 'save.v' + H.SAVE_VERSION + '.' + slot; }
  /** 古い版のセーブデータを今の版に合わせる（版を上げたらここに変換を足す） */
  function migrate(o) {
    if (!o || typeof o !== 'object') return null;
    if (o.version === H.SAVE_VERSION) return o;
    // 例: if (o.version === 0) { ...; o.version = 1; }
    return null;
  }
  var Store = {
    SLOTS: SLOT_KEYS.slice(),
    readSlot: function (slot) { return migrate(getJSON(slotKey(slot))); },
    writeSlot: function (slot, data) { data.version = H.SAVE_VERSION; data.slot = slot; setJSON(slotKey(slot), data); },
    deleteSlot: function (slot) { rawDel(slotKey(slot)); },
    listSlots: function () { return SLOT_KEYS.map(function (k) { return { slot: k, data: Store.readSlot(k) }; }); },
    hasAnySave: function () { return SLOT_KEYS.some(function (k) { return !!Store.readSlot(k); }); }
  };

  /* ---------- シリーズ進行データ ---------- */
  var SERIES_KEY = PREFIX + 'series.v1';
  function blankSeries() { return { version: 1, cleared: {}, flags: {}, collect: {}, playtime: {}, updatedAt: 0 }; }
  var Series = {
    /** 全体を取得（読み取り専用のつもりで使う） */
    get: function () {
      var o = getJSON(SERIES_KEY);
      if (!o || o.version !== 1) o = blankSeries();
      ['cleared', 'flags', 'collect', 'playtime'].forEach(function (k) { if (!o[k]) o[k] = {}; });
      return o;
    },
    _put: function (o) { o.updatedAt = Date.now(); setJSON(SERIES_KEY, o); return o; },
    isCleared: function (chId) { return !!Series.get().cleared[chId]; },
    markCleared: function (chId, info) {
      var o = Series.get();
      var prev = o.cleared[chId];
      o.cleared[chId] = { at: Date.now(), count: (prev && prev.count || 0) + 1, info: info || (prev && prev.info) || null };
      return Series._put(o);
    },
    getFlag: function (key) { return Series.get().flags[key]; },
    setFlag: function (key, value) { var o = Series.get(); o.flags[key] = value === undefined ? true : value; return Series._put(o); },
    /** 収集要素：集合 set に id を追加。追加された（初めて）なら true */
    collect: function (set, id) {
      var o = Series.get();
      var arr = o.collect[set] || (o.collect[set] = []);
      if (arr.indexOf(id) >= 0) return false;
      arr.push(id); Series._put(o); return true;
    },
    collected: function (set) { return (Series.get().collect[set] || []).slice(); },
    reset: function () { rawDel(SERIES_KEY); }
  };

  /* ---------- 設定 ---------- */
  var SETTINGS_KEY = PREFIX + 'settings.v1';
  var DEFAULTS = { bgm: 0.6, se: 0.8, muted: false, textSpeed: 3, autoWait: 3, skipUnread: false, reduceMotion: false };
  var Settings = {
    get: function () { var o = getJSON(SETTINGS_KEY) || {}; var r = {}; Object.keys(DEFAULTS).forEach(function (k) { r[k] = (k in o) ? o[k] : DEFAULTS[k]; }); return r; },
    set: function (k, v) { var o = Settings.get(); o[k] = v; setJSON(SETTINGS_KEY, o); return o; }
  };

  /* ---------- 既読 ---------- */
  var readCache = {};
  var Read = {
    _load: function (ch) {
      if (readCache[ch]) return readCache[ch];
      var s = rawGet(PREFIX + 'read.v1.' + ch) || '';
      var set = {};
      s.split(',').forEach(function (x) { if (x) set[x] = 1; });
      return (readCache[ch] = set);
    },
    has: function (ch, key) { return !!Read._load(ch)[key]; },
    mark: function (ch, key) {
      var set = Read._load(ch);
      if (set[key]) return;
      set[key] = 1;
      rawSet(PREFIX + 'read.v1.' + ch, Object.keys(set).join(','));
    }
  };

  H.Store = Store; H.Series = Series; H.Settings = Settings; H.Read = Read;
})(typeof window !== 'undefined' ? window : globalThis);
