/* core.js — 名前空間 / 章レジストリ / 章データのローダー / シナリオDSLのコンパイラ / 条件判定
 * DOMに依存しない（node の vm でも読み込める）。
 */
(function (root) {
  'use strict';
  var H = root.HANSHO = root.HANSHO || {};
  H.VERSION = '1.0.0';
  H.SAVE_VERSION = 1;
  H.log = function () { if (root.console) root.console.log.apply(root.console, arguments); };

  /* ================= 章レジストリ ================= */
  var chapters = [];
  H.registry = {
    /** 章を1つ登録する。 def: {id, no, title, kicker, synopsis, status:'available'|'coming', dir, files:[], unlock:{cleared:[]}, entry} */
    add: function (def) {
      if (!def || !def.id) throw new Error('registry.add: id がありません');
      for (var i = 0; i < chapters.length; i++) if (chapters[i].id === def.id) throw new Error('registry.add: 章IDが重複: ' + def.id);
      def.status = def.status || 'available';
      def.files = def.files || [];
      def.unlock = def.unlock || {};
      def.entry = def.entry || 'start';
      chapters.push(def);
      chapters.sort(function (a, b) { return a.no - b.no; });
    },
    list: function () { return chapters.slice(); },
    get: function (id) { for (var i = 0; i < chapters.length; i++) if (chapters[i].id === id) return chapters[i]; return null; },
    /** 遊べるか（制作済み かつ 解放条件を満たす） */
    isUnlocked: function (def, series) {
      if (!def || def.status !== 'available') return false;
      var need = (def.unlock && def.unlock.cleared) || [];
      for (var i = 0; i < need.length; i++) if (!(series && series.cleared && series.cleared[need[i]])) return false;
      return true;
    }
  };

  /* ================= 章データの登録 =================
   * 各章のファイルは HANSHO.chapter('ch2', { ... }) を呼ぶ。同じキーは浅くマージ、scenario は連結。
   */
  var parts = {};
  var chapterSources = {};
  H.chapter = function (id, part) {
    /* 同じファイルが二重注入されても scenario を連結しない */
    var src = '';
    try {
      var cur = root.document && root.document.currentScript;
      if (cur && cur.src) src = String(cur.src).replace(/[?#].*$/, '');
    } catch (e) { }
    if (src) {
      var seen = chapterSources[id] || (chapterSources[id] = {});
      if (seen[src]) return parts[id] || (parts[id] = { scenario: [] });
      seen[src] = true;
    }
    var p = parts[id] || (parts[id] = { scenario: [] });
    Object.keys(part).forEach(function (k) {
      if (k === 'scenario') { p.scenario = p.scenario.concat(part.scenario); return; }
      var v = part[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && p[k] && typeof p[k] === 'object' && !Array.isArray(p[k])) {
        Object.keys(v).forEach(function (kk) { p[k][kk] = v[kk]; });
      } else p[k] = v;
    });
    return p;
  };
  H.chapterParts = function (id) { return parts[id] || null; };

  /* ================= ローダー（<script>タグ注入。file:// でも動く） ================= */
  var loaded = {};
  var loading = {};
  var chapterLoads = {};
  /* 公開版のブラウザキャッシュ避け。index.html の ?v= と揃える */
  var CACHE_V = '20261203ch3';
  function loadScript(src) {
    if (loaded[src]) return Promise.resolve();
    if (loading[src]) return loading[src];
    loading[src] = new Promise(function (res, rej) {
      var url = src + (src.indexOf('?') >= 0 ? '&' : '?') + 'v=' + CACHE_V;
      var s = root.document.createElement('script');
      s.src = url; s.async = false;
      s.onload = function () { loaded[src] = true; delete loading[src]; res(); };
      s.onerror = function () { delete loading[src]; rej(new Error('読み込みに失敗: ' + src)); };
      root.document.head.appendChild(s);
    });
    return loading[src];
  }
  H.loadChapter = function (id) {
    if (compiled[id]) return Promise.resolve(compiled[id]);
    if (chapterLoads[id]) return chapterLoads[id];
    var def = H.registry.get(id);
    if (!def) return Promise.reject(new Error('章が登録されていません: ' + id));
    if (def.status !== 'available') return Promise.reject(new Error('この章はまだ遊べません: ' + id));
    var p = Promise.resolve();
    def.files.forEach(function (f) { p = p.then(function () { return loadScript(def.dir + f); }); });
    chapterLoads[id] = p.then(function () { return H.compileChapter(id); }, function (e) {
      delete chapterLoads[id];
      throw e;
    });
    return chapterLoads[id];
  };

  /* ================= 章の組み立て ================= */
  var compiled = {};
  H.compileChapter = function (id) {
    if (compiled[id]) return compiled[id];
    var def = H.registry.get(id);
    var d = parts[id];
    if (!d) throw new Error('章データがありません: ' + id);
    var assets = d.assets || {};
    var speakers = {};
    var chars = assets.chars || {};
    Object.keys(chars).forEach(function (cid) {
      speakers[cid] = cid;
      (chars[cid].aliases || []).concat([chars[cid].name]).forEach(function (a) { speakers[a] = cid; });
    });
    speakers.__hero = assets.hero || null;
    var script = H.compileScript(d.scenario, speakers);
    var labels = {};
    script.forEach(function (c, i) {
      if (c.t === 'label') {
        if (labels[c.id] !== undefined) throw new Error('[' + id + '] ラベルが重複: ' + c.id);
        labels[c.id] = i;
      }
    });
    var ch = {
      id: id, def: def, data: d, assets: assets, script: script, labels: labels, speakers: speakers,
      chars: chars, bgs: assets.bgs || {}, cgs: assets.cgs || {},
      evidence: d.evidence || {}, profiles: d.profiles || {}, crossExams: d.crossExams || {},
      presents: d.presents || {}, choices: d.choices || {}, investigations: d.investigations || {},
      docs: d.docs || {}, collectibles: d.collectibles || null, credits: d.credits || [],
      maxLife: d.maxLife || 100, initial: d.initial || {}, common: d.common || {},
      // 章ごとの機能スイッチ（省略時はすべてオフ）
      //   suspectFile: 容疑者ファイル（動機・機会・アリバイ欄、晴れ／要注意の印）  suspectCutin: 疑惑のカットイン
      //   deduce: 推理の分かれ道と「推理の記録」  courtSlide: 法廷で話者の席へカメラを横スライド
      //   objectionStop: つきつけが正解のとき、カットインの前にBGMを止める（逆転曲はシナリオ側で鳴らす）
      //   localMiss: 何もない所の文言を場所ごとに毎回（第三話）　courtSeatCam: 法廷で !char の人物の席へカメラを振り、!bg で席違いの立ち絵を消す（第三話）
      features: d.features || {}
    };
    // 位置参照：「直前のラベル＋オフセット」。シナリオを編集してもセーブ・既読がずれにくい
    var lastLabel = [], cur = '__top', curAt = 0;
    script.forEach(function (c, i) { if (c.t === 'label') { cur = c.id; curAt = i; } lastLabel[i] = [cur, i - curAt]; });
    ch.refOf = function (pc) { var r = lastLabel[pc]; return r ? r[0] + '+' + r[1] : String(pc); };
    ch.pcOf = function (ref, fallback) {
      if (typeof ref !== 'string') return fallback;
      var m = /^(.*)\+(\d+)$/.exec(ref);
      if (!m) return fallback;
      var base = m[1] === '__top' ? 0 : labels[m[1]];
      if (base === undefined) return fallback;
      var pc = base + parseInt(m[2], 10);
      return pc < script.length ? pc : fallback;
    };
    ch.path = function (rel) {
      if (!rel) return '';
      if (/^(\.|\/|[a-z]+:)/.test(rel)) return rel;
      var base = assets.base || 'assets/';
      /* http(s) ではページのディレクトリからの絶対パスにする（末尾スラッシュ無しやサブパス公開で相対パスが外れるのを防ぐ） */
      try {
        var loc = root.location;
        if (loc && loc.protocol !== 'file:') {
          var dir = loc.pathname || '/';
          if (/\/[^/]+\.html?$/i.test(dir)) dir = dir.replace(/\/[^/]+$/, '/');
          else if (dir.charAt(dir.length - 1) !== '/') dir += '/';
          base = dir + base;
        }
      } catch (e) { }
      return base + rel;
    };
    ch.charSrc = function (cid, face) {
      var c = chars[cid]; if (!c) return '';
      return ch.path((c.dir || 'chars/') + (c.file || cid) + '_' + (face || 'normal') + '.webp');
    };
    compiled[id] = ch;
    return ch;
  };
  H.compiled = function (id) { return compiled[id] || null; };

  /* ================= シナリオDSL =================
   * scenario は「文字列ブロック」か「コマンドオブジェクト」の配列。
   * 文字列ブロックの1行が1コマンド:
   *   :ラベル名                       ラベル
   *   !コマンド 引数...                コマンド（下の CMD を参照）
   *   名前> テキスト                   台詞（名前は assets.chars の name / aliases / ID）
   *   名前/表情> テキスト              表情を変えて台詞
   *   名前/表情@stay> テキスト         法廷でもカメラを切り替えない
   *   （テキスト）                     主人公の心の声
   *   それ以外                         地の文（名前なし）
   *   // ...                           コメント
   * 名前が assets.chars に無い場合は、その名前だけを表示する（例：係官> ...）。
   * テキスト中の \n は改行。[r]赤[/r] [b]青[/b] [g]緑[/g] [y]金[/y] で色。
   */
  var CMD = {
    bg: function (a) { return { t: 'bg', id: a[0], mode: a[1] || null }; },
    char: function (a) { return a[0] === 'off' ? { t: 'char', id: null, pos: a[1] || 'all' } : { t: 'char', id: a[0], face: a[1] || 'normal', pos: a[2] || 'center' }; },
    face: function (a) { return { t: 'face', id: a[0], face: a[1] }; },
    se: function (a) { return { t: 'se', id: a[0] }; },
    /* !bgm <id> [fade <ms>] / !bgm off [fade <ms>] / !bgm stop（即停止）
     * !bgm duck <0〜1> / !bgm unduck（音量を一時的に下げる・戻す） / !bgm pause <ms>（一拍止めて同じ曲を頭から） */
    bgm: function (a) {
      if (a[0] === 'duck') return { t: 'bgmctl', op: 'duck', v: a[1] === undefined ? 0.3 : parseFloat(a[1]) };
      if (a[0] === 'unduck') return { t: 'bgmctl', op: 'unduck' };
      if (a[0] === 'pause') return { t: 'bgmctl', op: 'pause', ms: parseInt(a[1], 10) || 500 };
      var id = (a[0] === 'off' || a[0] === 'stop' || !a[0]) ? null : a[0];
      var c = { t: 'bgm', id: id };
      if (a[1] === 'fade') c.fade = parseInt(a[2], 10) || 1000;
      return c;
    },
    /* !amb snow|morning|room|tick|off … 環境音（連続音） */
    amb: function (a) { return { t: 'amb', id: (a[0] === 'off' || !a[0]) ? null : a[0] }; },
    /* !fair <キー> … フェアプレイ検査の目印（画面には何も出ない。check-scenario が根拠を確かめる） */
    fair: function (a) { return { t: 'fair', key: a[0] }; },
    fx: function (a) { return { t: 'fx', kind: a[0], arg: a[1] }; },
    wait: function (a) { return { t: 'wait', ms: parseInt(a[0], 10) || 500 }; },
    cutin: function (a) { return { t: 'cutin', kind: a[0], who: a[1] || null }; },
    ev: function (a) { return a[0] === 'add' ? { t: 'evidence', add: a[1] } : { t: 'evidence', update: a[1], key: a[2] }; },
    pr: function (a) { return a[0] === 'add' ? { t: 'profile', add: a[1] } : { t: 'profile', update: a[1], key: a[2] }; },
    flag: function (a) { return { t: 'flag', set: a[0], value: a[1] === undefined ? true : (a[1] === 'false' ? false : a[1]) }; },
    unflag: function (a) { return { t: 'flag', set: a[0], value: false }; },
    'if': function (a) { return { t: 'if', flag: a[0], to: a[1] }; },
    ifnot: function (a) { return { t: 'if', flag: a[0], to: a[1], not: true }; },
    ifev: function (a) { return { t: 'ifev', id: a[0], to: a[1] }; },
    ifnotev: function (a) { return { t: 'ifev', id: a[0], to: a[1], not: true }; },
    ifcollect: function (a) { return { t: 'ifcollect', to: a[0], min: a[1] ? parseInt(a[1], 10) : null }; },
    ifseries: function (a) { return { t: 'ifseries', flag: a[0], to: a[1] }; },
    jump: function (a) { return { t: 'jump', to: a[0] }; },
    call: function (a) { return { t: 'call', to: a[0] }; },
    ret: function () { return { t: 'ret' }; },
    court: function (a) { return { t: 'court', on: a[0] !== 'off' }; },
    checkpoint: function () { return { t: 'checkpoint' }; },
    damage: function (a) { return { t: 'damage', amount: parseInt(a[0], 10) || 10 }; },
    caption: function (a, rest) { return { t: 'caption', text: rest }; },
    title: function (a, rest) { var p = rest.split('|'); return { t: 'titlecard', main: p[0], sub: p[1] || '' }; },
    cg: function (a) { return { t: 'cg', id: a[0] === 'off' ? null : a[0] }; },
    showev: function (a) { return { t: 'showev', id: a[0] === 'off' ? null : a[0], pos: a[1] || 'left' }; },
    fit: function (a) { return { t: 'fit', base: a[0], piece: a[1] }; },
    doc: function (a) { return { t: 'doc', id: a[0] === 'off' ? null : a[0] }; },
    verdict: function (a, rest) { return { t: 'verdict', text: rest }; },
    collect: function (a) { return { t: 'collect', id: a[0] }; },
    series: function (a) { return { t: 'series', flag: a[0], value: a[1] === undefined ? true : a[1] }; },
    seriescollect: function (a) { return { t: 'seriescollect', set: a[0], id: a.slice(1).join(' ') }; },
    credits: function () { return { t: 'credits' }; },
    chapterend: function () { return { t: 'chapterend' }; },
    cross: function (a) { return { t: 'cross', id: a[0] }; },
    present: function (a) { return { t: 'present', id: a[0] }; },
    choice: function (a) { return { t: 'choice', id: a[0] }; },
    investigate: function (a) { return { t: 'investigate', id: a[0] }; },
    reveal: function (a) { return { t: 'reveal', ce: a[0], stmt: a[1] }; },
    where: function (a, rest) { return { t: 'where', text: rest }; },
    gavel: function () { return { t: 'se', id: 'gavel' }; },
    sus: function (a) { return { t: 'sus', id: a[0], field: a[1], text: a.slice(2).join(' ') }; },
    stamp: function (a) { return { t: 'stamp', id: a[0], stamp: a[1] === 'none' ? null : a[1] }; },
    deduce: function (a) { return { t: 'deduce', n: parseInt(a[0], 10) }; },
    deducelog: function () { return { t: 'deducelog' }; }
  };
  H.DSL_COMMANDS = Object.keys(CMD);

  var SAY_RE = /^([^\s>]{1,16}?)(?:\/([a-z0-9_]+))?(@stay)?>\s?(.*)$/;
  function fixText(s) { return s.replace(/\\n/g, '\n'); }

  H.compileScript = function (list, speakers) {
    var out = [];
    (function walk(items) {
      items.forEach(function (it) {
        if (Array.isArray(it)) { walk(it); return; }
        if (typeof it !== 'string') { out.push(it); return; }
        it.split('\n').forEach(function (raw) {
          var line = raw.trim();
          if (!line || line.indexOf('//') === 0) return;
          if (line[0] === ':') { out.push({ t: 'label', id: line.slice(1).trim() }); return; }
          if (line[0] === '!') {
            var body = line.slice(1).trim();
            var sp = body.indexOf(' ');
            var name = sp < 0 ? body : body.slice(0, sp);
            var rest = sp < 0 ? '' : body.slice(sp + 1).trim();
            var f = CMD[name];
            if (!f) throw new Error('未知のDSLコマンド: !' + name + '  (' + line + ')');
            var c = f(rest ? rest.split(/\s+/) : [], rest);
            c.src = line;
            out.push(c);
            return;
          }
          var m = SAY_RE.exec(line);
          if (m) {
            var who = speakers[m[1]] || null;
            var c2 = { t: 'say', who: who, text: fixText(m[4]) };
            if (!who) c2.name = m[1];
            if (m[2]) c2.face = m[2];
            if (m[3]) c2.stay = true;
            out.push(c2);
            return;
          }
          if (/^（[\s\S]*）$/.test(line)) { out.push({ t: 'say', who: speakers.__hero || null, think: true, text: fixText(line) }); return; }
          out.push({ t: 'say', who: null, text: fixText(line) });
        });
      });
    })(list);
    return out;
  };

  /* ================= 条件判定 =================
   * cond: { flags:[], notFlags:[], evidence:[], notEvidence:[], visited:['loc:hs'], talked:['loc:topic'], any:[cond...] }
   */
  H.testCond = function (cond, st) {
    if (!cond) return true;
    var f = st.flags || {}, ev = st.evidence || [], inv = st.invest || {};
    var i;
    if (cond.flags) for (i = 0; i < cond.flags.length; i++) if (!f[cond.flags[i]]) return false;
    if (cond.notFlags) for (i = 0; i < cond.notFlags.length; i++) if (f[cond.notFlags[i]]) return false;
    if (cond.evidence) for (i = 0; i < cond.evidence.length; i++) if (ev.indexOf(cond.evidence[i]) < 0) return false;
    if (cond.notEvidence) for (i = 0; i < cond.notEvidence.length; i++) if (ev.indexOf(cond.notEvidence[i]) >= 0) return false;
    if (cond.visited) for (i = 0; i < cond.visited.length; i++) if (!(inv.visited && inv.visited[cond.visited[i]])) return false;
    if (cond.talked) for (i = 0; i < cond.talked.length; i++) if (!(inv.talked && inv.talked[cond.talked[i]])) return false;
    if (cond.any) { var ok = false; for (i = 0; i < cond.any.length; i++) if (H.testCond(cond.any[i], st)) { ok = true; break; } if (!ok) return false; }
    return true;
  };

  H.clone = function (o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); };
})(typeof window !== 'undefined' ? window : globalThis);
