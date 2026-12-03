/* interp.js — シナリオ・インタプリタ（状態管理・尋問・探偵パート・セーブ）
 * DOMには触らない。画面への命令はすべて HANSHO.UI を通す（node のテストではスタブに差し替える）。
 */
(function (root) {
  'use strict';
  var H = root.HANSHO;
  var STOP = 'stop';
  var CH = null, st = null, gen = 0, mode = 'idle';
  var UI = function () { return H.UI; };
  var Sound = function () { return H.Sound; };
  var POSITIONS = ['left', 'center', 'right'];

  function L(id) {
    var i = CH.labels[id];
    if (i === undefined) throw new Error('[' + CH.id + '] ラベルが見つかりません: ' + id);
    return i;
  }

  function newState() {
    var ini = CH.initial || {};
    return {
      version: H.SAVE_VERSION, chapter: CH.id, pc: 0, life: CH.maxLife,
      evidence: (ini.evidence || []).slice(), evDesc: {}, evName: {},
      profiles: (ini.profiles || []).slice(), prDesc: {},
      flags: {}, revealed: {}, stack: [],
      bg: null, chars: {}, faces: {}, court: false, bgm: null, weather: null,
      cross: null, invest: null, checkpoint: null, collected: [],
      cg: null, doc: null, showev: null, where: '',
      suspects: {}, deductions: {}, seenProfiles: {}, amb: null
    };
  }

  /* ---------- 画面の組み立て ---------- */
  function bgInfo(key) {
    var d = CH.bgs[key];
    if (!d) throw new Error('[' + CH.id + '] 背景IDがありません: ' + key);
    return { key: key, src: d.file ? CH.path(d.file) : null, color: d.color || '#000', filter: d.filter || null,
      overlays: d.overlays || [], fgClip: d.fgClip || null, charDy: d.charDy || 0, name: d.name || '' };
  }
  function charInfo(slot) {
    if (!slot) return null;
    var c = CH.chars[slot.id];
    if (!c) throw new Error('[' + CH.id + '] キャラIDがありません: ' + slot.id);
    return { id: slot.id, face: slot.face, src: CH.charSrc(slot.id, slot.face), scale: c.scale || 1, y: c.y || 0, x: c.x || 0, name: c.name };
  }
  function renderChars(anim) {
    var out = {};
    POSITIONS.forEach(function (p) { out[p] = charInfo(st.chars[p]); });
    UI().setChars(out, anim || 'auto');
  }
  function setBg(key, modeName) { st.bg = key; UI().setBg(bgInfo(key), modeName || 'cut'); }
  function feat(k) { return !!(CH && CH.features && CH.features[k]); }
  /* 法廷のカメラ：席の並び（左→右）。courtSlide が有効な章だけ、席の移動方向へ素早く横スライドする */
  var SEAT_ORDER = { court_defense: 0, court_judge: 1, court_witness: 1.5, court_wide: 1, court_prosecution: 2 };
  function seatMode(from, to) {
    if (!feat('courtSlide')) return 'cut';
    var a = SEAT_ORDER[from], b = SEAT_ORDER[to];
    if (a === undefined || b === undefined || a === b) return 'cut';
    return b > a ? 'slide-r' : 'slide-l';
  }
  function posOf(id) { for (var i = 0; i < POSITIONS.length; i++) { var s = st.chars[POSITIONS[i]]; if (s && s.id === id) return POSITIONS[i]; } return null; }

  function evItem(id, kind) {
    if (kind === 'profile') {
      var p = CH.profiles[id]; if (!p) return null;
      var sus = null;
      if (p.suspect && feat('suspectFile')) {
        var sd = (st && st.suspects && st.suspects[id]) || {};
        sus = { motive: sd.motive || '？', chance: sd.chance || '？', alibi: sd.alibi || '？', stamp: sd.stamp || null, fresh: sd.fresh || {} };
      }
      return { id: id, kind: 'profile', name: p.name, desc: st && st.prDesc[id] || p.desc, suspect: sus,
        isNew: !!(st && sus && Object.keys(sus.fresh).length),
        img: p.image ? CH.path(p.image) : null, face: p.char ? { src: CH.charSrc(p.char, p.face || 'normal'), crop: (CH.chars[p.char] || {}).crop || null } : null };
    }
    var e = CH.evidence[id]; if (!e) return null;
    return { id: id, kind: 'evidence', name: (st && st.evName[id]) || e.name, desc: (st && st.evDesc[id]) || e.desc,
      img: e.paper ? null : CH.path(e.image || ('evidence/' + id + '.webp')), paper: e.paper || null, overlays: e.overlays || [],
      sound: e.sound || null };
  }
  function recordData() {
    if (!st || !CH) return { evidence: [], profiles: [], collect: null };
    var col = null;
    if (CH.collectibles) {
      col = { name: CH.collectibles.name, total: Object.keys(CH.collectibles.items).length,
        items: Object.keys(CH.collectibles.items).map(function (k) {
          var it = CH.collectibles.items[k], got = st.collected.indexOf(k) >= 0;
          return { id: k, got: got, title: got ? it.title : '？？？', text: got ? it.text : '' };
        }) };
    }
    return {
      evidence: st.evidence.map(function (id) { return evItem(id, 'evidence'); }),
      profiles: st.profiles.map(function (id) { return evItem(id, 'profile'); }),
      collect: col
    };
  }

  function applyVisual() {
    UI().reset();
    if (st.bg) setBg(st.bg, 'cut');
    renderChars('cut');
    UI().showLife(st.court);
    UI().setLife(st.life, CH.maxLife, false);
    UI().cg(st.cg ? CH.path(CH.cgs[st.cg] || ('cg/' + st.cg + '.webp')) : null);
    UI().doc(st.doc ? CH.docs[st.doc] : null);
    UI().showEv(st.showev ? evItem(st.showev.id, 'evidence') : null, st.showev ? st.showev.pos : null);
    UI().weather(st.weather);
    Sound().wind(st.weather === 'storm' ? 0.9 : st.weather === 'wind' ? 0.4 : 0);
    if (Sound().amb) Sound().amb(st.amb || null);
    Sound().bgm(st.bgm);
    if (UI().setHintLabel) UI().setHintLabel((CH.assets && CH.assets.hint) || null);
  }

  /* ---------- セーブ ---------- */
  function snapshot() {
    return {
      version: H.SAVE_VERSION, chapter: CH.id, chapterNo: CH.def.no, chapterTitle: CH.def.title,
      savedAt: Date.now(), where: st.where || '', life: st.life, ref: CH.refOf(st.pc), pc: st.pc, st: H.clone(st)
    };
  }
  function autosave() { try { H.Store.writeSlot('auto', snapshot()); } catch (e) { } }

  /* ---------- 台詞 ---------- */
  function speakerVisual(c) {
    var ch = CH.chars[c.who];
    if (!ch) return null;
    var face = c.face || st.faces[c.who] || 'normal';
    if (c.face) st.faces[c.who] = c.face;
    if (st.court && ch.seat && !c.stay && !st.cg) {
      if (st.bg !== ch.seat) setBg(ch.seat, seatMode(st.bg, ch.seat));
      var only = st.chars.center && st.chars.center.id === c.who && !st.chars.left && !st.chars.right;
      if (!only) { st.chars = { center: { id: c.who, face: face } }; renderChars('cut'); }
      else if (st.chars.center.face !== face) { st.chars.center.face = face; renderChars('face'); }
      return 'center';
    }
    var pos = posOf(c.who);
    if (pos && c.face && st.chars[pos].face !== c.face) { st.chars[pos].face = c.face; renderChars('face'); }
    return pos;
  }

  async function waitAdvance(g, read) {
    for (;;) {
      var a = await UI().waitAdvance({ read: read });
      if (g !== gen) return false;
      if (!a || a.type === 'advance') return true;
    }
  }

  async function doSay(c, i, g) {
    var ch = c.who ? CH.chars[c.who] : null;
    var pos = (ch && !c.think) ? speakerVisual(c) : null;
    var name = c.think ? '' : (c.name || (ch ? ch.name : ''));
    var key = CH.refOf(i), read = H.Read.has(CH.id, key);
    autosave();
    mode = 'say';
    await UI().say({ name: name, text: c.text, think: !!c.think, cls: c.cls || '', voice: ch ? ch.voice : (c.name ? 'mid' : 'none'), talk: pos, read: read });
    if (g !== gen) return;
    await waitAdvance(g, read);
    if (g !== gen) return;
    H.Read.mark(CH.id, key);
    mode = 'busy';
  }

  /* ---------- 尋問 ---------- */
  function visible(ceId, s) { return !s.hidden || !!st.revealed[ceId + ':' + s.id]; }
  function visList(ceId, ce) { return ce.statements.filter(function (s) { return visible(ceId, s); }); }
  function nextVis(ceId, ce, i, dir) {
    var n = ce.statements.length;
    for (var k = 1; k <= n; k++) {
      var j = i + dir * k;
      if (j < 0 || j >= n) return i;
      if (visible(ceId, ce.statements[j])) return j;
    }
    return i;
  }
  function firstVis(ceId, ce) { for (var i = 0; i < ce.statements.length; i++) if (visible(ceId, ce.statements[i])) return i; return 0; }
  function lastVis(ceId, ce) { for (var i = ce.statements.length - 1; i >= 0; i--) if (visible(ceId, ce.statements[i])) return i; return 0; }
  function showWitness(ce, s) {
    var w = CH.chars[ce.witness];
    if (w.seat && st.bg !== w.seat) setBg(w.seat, seatMode(st.bg, w.seat));
    var face = s.face || 'normal';
    if (!(st.chars.center && st.chars.center.id === ce.witness && st.chars.center.face === face && !st.chars.left && !st.chars.right)) {
      var same = st.chars.center && st.chars.center.id === ce.witness;
      st.chars = { center: { id: ce.witness, face: face } };
      renderChars(same ? 'face' : 'cut');
    }
  }

  async function doCross(c, i, g) {
    var ce = CH.crossExams[c.id];
    if (!ce) throw new Error('尋問がありません: ' + c.id);
    var w = CH.chars[ce.witness];
    if (!st.cross || st.cross.id !== c.id) {
      st.cross = null;
      autosave();
      UI().setMode('none');
      mode = 'busy';
      await UI().banner('証言開始', ce.title);
      if (g !== gen) return;
      if (ce.bgm !== undefined) { st.bgm = ce.bgm; Sound().bgm(ce.bgm); }
      for (var k = 0; k < ce.statements.length; k++) {
        var s0 = ce.statements[k];
        if (!visible(c.id, s0)) continue;
        showWitness(ce, s0);
        mode = 'say';
        await UI().say({ name: w.name, text: s0.text, cls: 'testimony', voice: w.voice, talk: 'center', read: true });
        if (g !== gen) return;
        if (!(await waitAdvance(g, false))) return;
      }
      mode = 'busy';
      await UI().banner('尋問開始', ce.title);
      if (g !== gen) return;
      if (ce.crossBgm !== undefined) { st.bgm = ce.crossBgm; Sound().bgm(ce.crossBgm); }
      st.cross = { id: c.id, idx: firstVis(c.id, ce) };
    }
    if (st.cross.after === 'next') {
      if (st.cross.idx !== lastVis(c.id, ce)) st.cross.idx = nextVis(c.id, ce, st.cross.idx, 1);
      delete st.cross.after;
    }
    for (;;) {
      var idx = st.cross.idx;
      var s = ce.statements[idx];
      var vl = visList(c.id, ce);
      UI().crossTitle(ce.title, (vl.indexOf(s) + 1) + '/' + vl.length);
      showWitness(ce, s);
      autosave();
      UI().setMode('cross', { canPrev: idx !== firstVis(c.id, ce), hint: !!ce.hint });
      mode = 'cross';
      var typed = UI().say({ name: w.name, text: s.text, cls: 'testimony', voice: w.voice, talk: 'center', read: true, keep: true });
      var a = await UI().wait();
      if (g !== gen) return;
      await typed;
      if (a.type === 'advance' || a.type === 'next') {
        if (idx === lastVis(c.id, ce)) {
          st.cross.idx = firstVis(c.id, ce);
          UI().setMode('none');
          mode = 'say';
          await UI().say({ name: '', text: ce.loopText || '（証言は、ここまでだ。……もう一度、頭から聞き直そう）', think: true, voice: 'none', read: true });
          if (!(await waitAdvance(g, true))) return;
        } else st.cross.idx = nextVis(c.id, ce, idx, 1);
      } else if (a.type === 'prev') {
        if (idx !== firstVis(c.id, ce)) st.cross.idx = nextVis(c.id, ce, idx, -1);
      } else if (a.type === 'press') {
        UI().setMode('none'); mode = 'busy';
        st.cross.after = 'next';
        await UI().cutin('holdit', CH.assets.hero, {});
        if (g !== gen) return;
        st.stack.push(i);
        return L(s.press);
      } else if (a.type === 'present') {
        UI().setMode('none'); mode = 'busy';
        var target = s.present && s.present[a.id];
        if (target && feat('objectionStop')) { st.bgm = null; Sound().bgm(null); }
        await UI().cutin('objection', CH.assets.hero, { correct: !!target, item: evItem(a.id, CH.evidence[a.id] ? 'evidence' : 'profile') });
        if (g !== gen) return;
        if (target) { st.cross = null; UI().crossTitle(null); return L(target); }
        st.stack.push(i);
        return L((ce.wrongMap && ce.wrongMap[a.id]) || ce.wrong);
      } else if (a.type === 'hint' && ce.hint) {
        UI().setMode('none'); mode = 'busy';
        st.stack.push(i);
        return L(ce.hint);
      }
    }
  }

  /* ---------- つきつけ（尋問以外）・選択肢 ---------- */
  async function doPresent(c, i, g) {
    var p = CH.presents[c.id];
    if (!p) throw new Error('つきつけ定義がありません: ' + c.id);
    autosave();
    mode = 'busy';
    await UI().say({ name: '', text: '[r]' + p.prompt + '[/r]', voice: 'none', read: true, cls: 'prompt' });
    if (g !== gen) return;
    UI().setMode('present', { prompt: p.prompt, profiles: p.profiles !== false, hint: !!p.hint });
    mode = 'present';
    for (;;) {
      var a = await UI().wait();
      if (g !== gen) return;
      if (a.type === 'present') {
        UI().setMode('none'); mode = 'busy';
        var okP = p.answer.indexOf(a.id) >= 0;
        if (okP && feat('objectionStop') && p.cutin !== 'none') { st.bgm = null; Sound().bgm(null); }
        if (p.cutin !== 'none') { await UI().cutin(p.cutin || 'takethat', CH.assets.hero, { correct: okP, item: evItem(a.id, CH.evidence[a.id] ? 'evidence' : 'profile') }); if (g !== gen) return; }
        if (okP) return L(p.ok);
        st.stack.push(i);
        return L((p.wrongMap && p.wrongMap[a.id]) || p.ng);
      }
      if (a.type === 'hint' && p.hint) { UI().setMode('none'); mode = 'busy'; st.stack.push(i); return L(p.hint); }
    }
  }

  async function doChoice(c, i, g) {
    var d = CH.choices[c.id];
    if (!d) throw new Error('選択肢定義がありません: ' + c.id);
    autosave();
    mode = 'busy';
    if (d.prompt) { await UI().say({ name: '', text: '[y]' + d.prompt + '[/y]', voice: 'none', read: true, cls: 'prompt' }); if (g !== gen) return; }
    UI().showChoices(d.options.map(function (o) { return { text: o.text }; }), { hint: !!d.hint });
    mode = 'choice';
    var a;
    for (;;) {
      a = await UI().wait();
      if (g !== gen) return;
      if (a.type === 'choice' && d.options[a.index]) break;
      if (a.type === 'hint' && d.hint) { UI().hideChoices(); mode = 'busy'; st.stack.push(i); return L(d.hint); }
    }
    mode = 'busy';
    UI().hideChoices();
    var o = d.options[a.index];
    if (o.wrong) st.stack.push(i);
    return L(o.to);
  }

  /* ---------- 探偵パート ---------- */
  function locDef(def, id) { var l = def.locations[id]; if (!l) throw new Error('場所がありません: ' + id); return l; }
  function personOf(loc) {
    var p = loc.person;
    if (!p || !H.testCond(p.cond, st)) return null;
    var face = p.face || 'normal';
    (p.faceIf || []).forEach(function (f) { if (H.testCond(f.cond, st)) face = f.face; });
    return { id: p.id, face: face };
  }
  function applyLoc(loc, anim) {
    if (st.bg !== loc.bg) setBg(loc.bg, anim ? 'fade' : 'cut');
    var p = personOf(loc);
    var want = p ? { center: p } : {};
    if (JSON.stringify(want) !== JSON.stringify(st.chars)) {
      var sameId = p && st.chars.center && st.chars.center.id === p.id && !st.chars.left && !st.chars.right;
      st.chars = want; renderChars(sameId ? 'face' : 'auto');
    }
    if (p) st.faces[p.id] = p.face;
    st.where = loc.name;
  }
  function investView(def, loc) {
    var inv = st.invest;
    var p = personOf(loc);
    var moves = (loc.moves || []).filter(function (m) { var l = def.locations[m]; return l && H.testCond(l.cond, st); })
      .map(function (m) { return { id: m, name: def.locations[m].name, isNew: !inv.entered[m] }; });
    if (inv.ready && def.exit) moves.push({ id: '__exit', name: def.exit.name, isExit: true });
    return {
      id: def.id || inv.id, locId: inv.loc, locName: loc.name,
      person: p ? (CH.chars[p.id].name) : null,
      topics: p ? (loc.topics || []).filter(function (t) { return H.testCond(t.cond, st); })
        .map(function (t) { return { id: t.id, title: t.title, isNew: !inv.talked[inv.loc + ':' + t.id] }; }) : [],
      hotspots: (loc.hotspots || []).filter(function (h) { return H.testCond(h.cond, st); })
        .map(function (h) { return { id: h.id, rect: h.rect || null, poly: h.poly || null, name: h.name || '', checked: !!inv.visited[inv.loc + ':' + h.id] }; }),
      canPresent: !!(p && loc.present), moves: moves, ready: inv.ready, hint: true
    };
  }
  var missCache = {};
  function missScript(s) { return missCache[s] || (missCache[s] = H.compileScript([s], CH.speakers)); }
  async function playMiss(loc, g) {
    var inv = st.invest;
    var common = CH.common.miss || [];
    var s;
    if (feat('localMiss')) {
      /* 章スイッチ localMiss（第三話）：場所ごとの文言を毎回優先する。
       * miss の要素は文字列か { text, unless, cond }。unless を満たした（＝その物を調べ終えた）行は出さない。
       * 出せる行がなければ、unless のない行 → 共通の文言の順に使う */
      var pool = (loc.miss || []).filter(function (m) {
        if (typeof m === 'string') return false;
        return (!m.unless || !H.testCond(m.unless, st)) && H.testCond(m.cond, st) && m.unless;
      });
      if (!pool.length) pool = (loc.miss || []).filter(function (m) { return typeof m === 'string' || (!m.unless && H.testCond(m.cond, st)); });
      if (!pool.length) pool = common;
      var pk = 'missLoc:' + inv.loc, n = inv[pk] || 0;
      inv[pk] = n + 1;
      s = pool[n % pool.length];
      if (s && typeof s === 'object') s = s.text;
      inv.miss++;
    } else {
      var useLoc = loc.miss && loc.miss.length && (inv.miss % 3 === 0 || !common.length);
      var list = useLoc ? loc.miss : common;
      s = list[(useLoc ? Math.floor(inv.miss / 3) : inv.miss) % list.length];
      inv.miss++;
    }
    var cmds = missScript(s);
    for (var k = 0; k < cmds.length; k++) {
      var c = cmds[k];
      if (c.t !== 'say') continue;
      var ch = c.who ? CH.chars[c.who] : null;
      var pos = (ch && !c.think) ? speakerVisual(c) : null;
      mode = 'say';
      await UI().say({ name: c.think ? '' : (c.name || (ch ? ch.name : '')), text: c.text, think: !!c.think, voice: ch ? ch.voice : 'none', talk: pos, read: true });
      if (g !== gen) return;
      if (!(await waitAdvance(g, true))) return;
    }
    mode = 'busy';
  }
  function pickHint(def) {
    var hs = def.hints || [];
    for (var k = 0; k < hs.length; k++) if (!H.testCond(hs[k].unless, st) && H.testCond(hs[k].cond, st)) return hs[k].label;
    /* hintDone は進行条件を満たしたときだけ。足りないのに「もういい」と出さない */
    var inv = st.invest;
    var ready = !def.ready || (inv && inv.ready) || H.testCond(def.ready.cond, st);
    if (!ready) return def.hintRemain || (CH.common && CH.common.hintDefault) || def.hintDone;
    return def.hintDone || (CH.common && CH.common.hintDefault);
  }

  async function doInvest(c, i, g) {
    var def = CH.investigations[c.id];
    if (!def) throw new Error('探偵パートの定義がありません: ' + c.id);
    if (!st.invest || st.invest.id !== c.id) {
      st.invest = { id: c.id, loc: def.start, visited: {}, talked: {}, entered: {}, events: {}, presented: {}, ready: false, miss: 0 };
      if (def.bgm !== undefined) { st.bgm = def.bgm; Sound().bgm(def.bgm); }
    }
    var inv = st.invest;
    var loc = locDef(def, inv.loc);
    var first = !inv.entered[inv.loc];
    applyLoc(loc, inv.justMoved);
    // 場所ごとのBGM（loc.bgm を書いた場所だけ。省略時は今鳴っている曲のまま）
    var wantBgm = loc.bgm;
    if (wantBgm !== undefined && st.bgm !== wantBgm) { st.bgm = wantBgm; Sound().bgm(wantBgm); }
    if (inv.justMoved) { delete inv.justMoved; await UI().locName(loc.name); if (g !== gen) return; }
    if (first) {
      inv.entered[inv.loc] = true;
      if (loc.enter) { st.stack.push(i); return L(loc.enter); }
    }
    var evs = def.events || [];
    for (var k = 0; k < evs.length; k++) {
      var ev = evs[k];
      if (inv.events[ev.id] || (ev.at && ev.at !== inv.loc) || !H.testCond(ev.cond, st)) continue;
      inv.events[ev.id] = true;
      st.stack.push(i);
      return L(ev.label);
    }
    if (!inv.ready && def.ready && H.testCond(def.ready.cond, st)) {
      inv.ready = true;
      if (def.ready.label) { st.stack.push(i); return L(def.ready.label); }
    }
    autosave();
    mode = 'invest';
    var view = investView(def, loc);
    UI().invest(view);
    for (;;) {
      var a = await UI().wait();
      if (g !== gen) return;
      if (a.type === 'hotspot') {
        var hs = null;
        (loc.hotspots || []).forEach(function (h) { if (h.id === a.id && H.testCond(h.cond, st)) hs = h; });
        if (!hs) continue;
        inv.visited[inv.loc + ':' + hs.id] = true;
        UI().invest(null); mode = 'busy';
        st.stack.push(i);
        return L(hs.label);
      }
      if (a.type === 'miss') { UI().invest(null); mode = 'busy'; await playMiss(loc, g); return i; }
      if (a.type === 'move') {
        if (a.id === '__exit') {
          if (!inv.ready) continue;
          UI().invest(null); mode = 'busy';
          st.invest = null;
          return L(def.exit.to);
        }
        if (!view.moves.some(function (m) { return m.id === a.id; })) continue;
        UI().invest(null); mode = 'busy';
        inv.loc = a.id; inv.justMoved = true;
        return i;
      }
      if (a.type === 'talk') {
        var t = null;
        (loc.topics || []).forEach(function (x) { if (x.id === a.id && H.testCond(x.cond, st)) t = x; });
        if (!t || !personOf(loc)) continue;
        inv.talked[inv.loc + ':' + t.id] = true;
        UI().invest(null); mode = 'busy';
        st.stack.push(i);
        return L(t.label);
      }
      if (a.type === 'present') {
        if (!loc.present || !personOf(loc)) continue;
        var lbl = (loc.present.map || {})[a.id] || loc.present.default || CH.common.presentDefault;
        inv.presented[inv.loc + ':' + a.id] = true;
        UI().invest(null); mode = 'busy';
        st.stack.push(i);
        return L(lbl);
      }
      if (a.type === 'hint') { UI().invest(null); mode = 'busy'; st.stack.push(i); return L(pickHint(def)); }
    }
  }

  /* ---------- 進行 ---------- */
  async function gameOver() {
    mode = 'gameover';
    Sound().bgm(null); Sound().wind(0); if (Sound().amb) Sound().amb(null);
    if (st.checkpoint) {
      var cp = H.clone(st.checkpoint); cp.life = CH.maxLife; cp.checkpoint = H.clone(st.checkpoint);
      var snap = snapshot(); snap.st = cp; snap.pc = cp.pc; snap.ref = CH.refOf(cp.pc); snap.life = cp.life;
      try { H.Store.writeSlot('auto', snap); } catch (e) { }
    }
    await UI().sleep(500);
    UI().screen('gameover');
  }

  async function exec(c, i, g) {
    switch (c.t) {
      case 'label': return;
      case 'jump': return L(c.to);
      case 'call': st.stack.push(i + 1); return L(c.to);
      case 'ret':
        if (!st.stack.length) throw new Error('ret: 戻り先がありません (pc=' + i + ' ' + CH.refOf(i) + ')');
        return st.stack.pop();
      case 'say': await doSay(c, i, g); return;
      case 'bg':
        setBg(c.id, c.mode || 'fade');
        /* courtSeatCam（第三話）：法廷で背景を変えたら、その席に属さない立ち絵を消す（席でない背景では全部消す） */
        if (feat('courtSeatCam') && st.court && !st.cg) {
          var keep = {};
          POSITIONS.forEach(function (p) { var sl = st.chars[p], d = sl && CH.chars[sl.id]; if (d && d.seat === c.id) keep[p] = sl; });
          if (JSON.stringify(keep) !== JSON.stringify(st.chars)) { st.chars = keep; renderChars('cut'); }
        }
        if (c.mode === 'black' || c.mode === 'fade') await UI().sleep(c.mode === 'black' ? 700 : 350);
        return;
      case 'char':
        if (!c.id) { if (c.pos === 'all') st.chars = {}; else delete st.chars[c.pos]; renderChars('auto'); return; }
        /* courtSeatCam（第三話）：法廷で席のある人物を出したら、その席へカメラを振り、席にはその人物1人だけを中央に置く */
        var cdef = CH.chars[c.id];
        if (feat('courtSeatCam') && st.court && !st.cg && cdef && cdef.seat) {
          if (st.bg !== cdef.seat) setBg(cdef.seat, seatMode(st.bg, cdef.seat));
          var only1 = st.chars.center && st.chars.center.id === c.id && !st.chars.left && !st.chars.right;
          st.chars = { center: { id: c.id, face: c.face } }; st.faces[c.id] = c.face;
          renderChars(only1 ? 'face' : 'cut');
          return;
        }
        var cur = posOf(c.id);
        if (cur && cur !== c.pos) delete st.chars[cur];
        var same = st.chars[c.pos] && st.chars[c.pos].id === c.id;
        st.chars[c.pos] = { id: c.id, face: c.face }; st.faces[c.id] = c.face;
        renderChars(same ? 'face' : 'auto');
        return;
      case 'face': {
        var p = posOf(c.id);
        st.faces[c.id] = c.face;
        if (p) { st.chars[p].face = c.face; renderChars('face'); }
        return;
      }
      case 'choice': return doChoice(c, i, g);
      case 'present': return doPresent(c, i, g);
      case 'cross': return doCross(c, i, g);
      case 'investigate': return doInvest(c, i, g);
      case 'reveal': st.revealed[c.ce + ':' + c.stmt] = true; return;
      case 'evidence':
      case 'profile': {
        var isEv = c.t === 'evidence';
        var list = isEv ? st.evidence : st.profiles;
        var id = c.add || c.update;
        var def = (isEv ? CH.evidence : CH.profiles)[id];
        if (!def) throw new Error((isEv ? '証拠品' : '人物') + 'がありません: ' + id);
        var msg;
        if (c.add) {
          if (list.indexOf(id) >= 0) return;
          list.push(id);
          msg = isEv ? '証拠品を法廷記録にファイルした。' : '人物ファイルを法廷記録に加えた。';
        } else {
          var up = def.updates && def.updates[c.key];
          if (!up) throw new Error('更新内容がありません: ' + id + ' / ' + c.key);
          if (up.desc) (isEv ? st.evDesc : st.prDesc)[id] = up.desc;
          if (up.append) { var dm = isEv ? st.evDesc : st.prDesc; dm[id] = (dm[id] || def.desc) + '\n' + up.append; }
          if (up.name && isEv) st.evName[id] = up.name;
          if (list.indexOf(id) < 0) list.push(id);
          msg = isEv ? '証拠品のデータを更新した。' : '人物ファイルを更新した。';
        }
        autosave();
        Sound().se('get');
        mode = 'popup';
        UI().popupEvidence(evItem(id, isEv ? 'evidence' : 'profile'), msg, !c.add);
        await waitAdvance(g, true);
        if (g !== gen) return;
        UI().hidePopup();
        mode = 'busy';
        return;
      }
      case 'flag': st.flags[c.set] = c.value; return;
      case 'if': return (!!st.flags[c.flag] !== !!c.not) ? L(c.to) : undefined;
      case 'ifev': return ((st.evidence.indexOf(c.id) >= 0) !== !!c.not) ? L(c.to) : undefined;
      case 'ifcollect': {
        var total = CH.collectibles ? Object.keys(CH.collectibles.items).length : 0;
        return st.collected.length >= (c.min || total) && total ? L(c.to) : undefined;
      }
      case 'ifseries': return H.Series.getFlag(c.flag) ? L(c.to) : undefined;
      case 'damage':
        Sound().se('damage'); UI().shake(true); UI().flash('red');
        st.life = Math.max(0, st.life - c.amount);
        UI().setLife(st.life, CH.maxLife, true);
        await UI().sleep(900);
        if (st.life <= 0) { await gameOver(); return STOP; }
        return;
      case 'checkpoint': { var cp = H.clone(st); cp.checkpoint = null; cp.pc = i + 1; st.checkpoint = cp; autosave(); return; }
      case 'court': st.court = !!c.on; UI().showLife(st.court); if (!c.on) UI().crossTitle(null); return;
      case 'fx':
        if (c.kind === 'shake' || c.kind === 'bigshake') { Sound().se('shock'); UI().shake(c.kind === 'bigshake'); await UI().sleep(c.kind === 'bigshake' ? 500 : 300); return; }
        if (c.kind === 'flash') { Sound().se('flash'); UI().flash(); await UI().sleep(250); return; }
        if (c.kind === 'wind' || c.kind === 'storm') { st.weather = c.kind; UI().weather(c.kind); Sound().wind(c.kind === 'storm' ? 0.9 : 0.4); return; }
        if (c.kind === 'calm') { st.weather = null; UI().weather(null); Sound().wind(0); return; }
        await UI().fx(c.kind, c.arg);
        return;
      case 'cutin':
        if (c.kind === 'suspect' && !feat('suspectCutin')) return;
        mode = 'busy'; await UI().cutin(c.kind, c.who || CH.assets.hero, {}); return;
      case 'se': Sound().se(c.id); return;
      case 'bgm': st.bgm = c.id || null; Sound().bgm(st.bgm, c.fade ? { fade: c.fade } : null); return;
      case 'bgmctl':
        if (c.op === 'duck' && Sound().duck) Sound().duck(c.v);
        else if (c.op === 'unduck' && Sound().duck) Sound().duck(1);
        else if (c.op === 'pause' && Sound().pause) Sound().pause(c.ms);
        return;
      case 'amb': st.amb = c.id; if (Sound().amb) Sound().amb(c.id); return;
      case 'fair': return;
      case 'caption': mode = 'caption'; UI().clearText(); await UI().caption(c.text); mode = 'busy'; return;
      case 'titlecard': mode = 'caption'; UI().clearText(); await UI().titlecard(c.main, c.sub); mode = 'busy'; return;
      case 'wait': await UI().sleep(c.ms); return;
      case 'where': st.where = c.text; return;
      case 'cg': st.cg = c.id; UI().cg(c.id ? CH.path(CH.cgs[c.id] || ('cg/' + c.id + '.webp')) : null); await UI().sleep(c.id ? 600 : 300); return;
      case 'doc': st.doc = c.id; UI().doc(c.id ? CH.docs[c.id] : null); return;
      case 'showev': st.showev = c.id ? { id: c.id, pos: c.pos } : null; UI().showEv(c.id ? evItem(c.id, 'evidence') : null, c.pos); if (c.id) Sound().se('page'); return;
      case 'fit': mode = 'busy'; await UI().fit(evItem(c.base, 'evidence'), evItem(c.piece, 'evidence')); return;
      case 'verdict':
        mode = 'busy'; UI().clearText(); await UI().verdict(c.text); if (g !== gen) return;
        mode = 'say'; await waitAdvance(g, true); UI().hideVerdict(); mode = 'busy'; return;
      case 'collect': {
        var col = CH.collectibles;
        if (!col || !col.items[c.id]) throw new Error('収集要素がありません: ' + c.id);
        if (st.collected.indexOf(c.id) >= 0) return;
        st.collected.push(c.id);
        H.Series.collect(col.set, c.id);
        Sound().se('memory');
        UI().toast('〈' + col.name + '〉　' + col.items[c.id].title + '　（' + st.collected.length + '／' + Object.keys(col.items).length + '）');
        return;
      }
      case 'series': H.Series.setFlag(c.flag, c.value); return;
      case 'seriescollect': H.Series.collect(c.set, c.id); return;
      case 'sus': {
        if (!feat('suspectFile')) return;
        var pd = CH.profiles[c.id];
        if (!pd || !pd.suspect) throw new Error('容疑者ファイルがありません: ' + c.id);
        if (['motive', 'chance', 'alibi'].indexOf(c.field) < 0) throw new Error('容疑者ファイルの欄が不正: ' + c.field);
        var sd = st.suspects[c.id] || (st.suspects[c.id] = { fresh: {} });
        sd[c.field] = c.text; sd.fresh = sd.fresh || {}; sd.fresh[c.field] = true;
        if (st.profiles.indexOf(c.id) < 0) st.profiles.push(c.id);
        Sound().se('page');
        UI().toast('容疑者ファイルに書き足した：' + pd.name.replace(/（.*/, '') + '（' + { motive: '動機', chance: '機会', alibi: 'アリバイ' }[c.field] + '）');
        return;
      }
      case 'stamp': {
        if (!feat('suspectFile')) return;
        var pd2 = CH.profiles[c.id];
        if (!pd2 || !pd2.suspect) throw new Error('容疑者ファイルがありません: ' + c.id);
        var sd2 = st.suspects[c.id] || (st.suspects[c.id] = { fresh: {} });
        sd2.stamp = c.stamp; sd2.fresh = sd2.fresh || {}; sd2.fresh.stamp = true;
        if (c.stamp) {
          mode = 'busy';
          Sound().se(c.stamp === 'clear' ? 'stamp' : 'taiko');
          await UI().stamp(evItem(c.id, 'profile'), c.stamp);
        }
        return;
      }
      case 'deduce': {
        if (!feat('deduce')) return;
        var dd = CH.data.deduce;
        if (!dd) throw new Error('deduce の定義がありません');
        autosave();
        mode = 'deduce';
        UI().deduce({ n: c.n, prompt: dd.prompt, options: dd.options.map(function (o) {
          return { id: o.id, name: CH.chars[o.char].name, src: CH.charSrc(o.char, o.face || 'normal'), crop: CH.chars[o.char].crop || null, fallback: o.char };
        }) });
        var da;
        for (;;) { da = await UI().wait(); if (g !== gen) return; if (da.type === 'deduce' && dd.options.some(function (o) { return o.id === da.id; })) break; }
        UI().deduce(null);
        mode = 'busy';
        st.deductions[c.n] = da.id;
        H.Series.setFlag(CH.id + '_deduce' + c.n, da.id);
        st.stack.push(i + 1);
        return L(dd.label.replace('{n}', c.n).replace('{id}', da.id));
      }
      case 'deducelog': {
        if (!feat('deduce')) return;
        var dl = CH.data.deduce;
        var ns = Object.keys(dl.moments).map(Number).sort();
        var culprit = dl.culprit, firstHit = null, hits = 0;
        var rows = ns.map(function (n) {
          var id = st.deductions[n] || null;
          if (id === culprit) { hits++; if (firstHit === null) firstHit = n; }
          var o = dl.options.filter(function (x) { return x.id === id; })[0];
          return { n: n, moment: dl.moments[n], who: o ? CH.chars[o.char].name : '（記録なし）', hit: id === culprit };
        });
        var verdict = hits === ns.length ? dl.comments.all : firstHit !== null ? dl.comments['first' + firstHit] : dl.comments.none;
        mode = 'credits';
        await UI().deduceLog({ rows: rows, firstHit: firstHit === null ? null : dl.moments[firstHit], verdict: verdict, culpritName: CH.chars[dl.culpritChar].name });
        mode = 'busy';
        return;
      }
      case 'credits': mode = 'credits'; UI().clearText(); await UI().credits(CH.credits); mode = 'busy'; return;
      case 'chapterend':
        H.Series.markCleared(CH.id, { collected: st.collected.length });
        try { H.Store.deleteSlot('auto'); } catch (e) { }
        Sound().bgm(null); Sound().wind(0); if (Sound().amb) Sound().amb(null);
        mode = 'ended';
        UI().screen('chapterend', { no: CH.def.no, title: CH.def.title });
        return STOP;
      default: throw new Error('未知のコマンド: ' + c.t + ' (pc=' + i + ')');
    }
  }

  async function loop(g) {
    while (g === gen) {
      var i = st.pc, c = CH.script[i];
      if (H.trace) H.trace(i, c, st);
      if (!c) throw new Error('[' + CH.id + '] スクリプトの終端に到達しました (pc=' + i + ')');
      var next = await exec(c, i, g);
      if (g !== gen) return;
      if (next === STOP) return;
      st.pc = (typeof next === 'number') ? next : i + 1;
    }
  }
  function startLoop() {
    var g = ++gen;
    UI().screen('game');
    applyVisual();
    mode = 'busy';
    loop(g).catch(function (e) {
      if (root.console) root.console.error(e && e.stack ? e.stack : String(e));
      if (UI().fatal) UI().fatal(e);
    });
  }

  var Game = {
    /** 章を最初から始める */
    start: function (chId) {
      return Promise.resolve(H.compiled(chId) || H.loadChapter(chId)).then(function (ch) {
        CH = ch; st = newState(); st.pc = L(ch.def.entry || 'start'); startLoop();
      });
    },
    /** セーブデータから再開する */
    load: function (data) {
      if (!data || !data.st) return Promise.reject(new Error('セーブデータが壊れています'));
      return Promise.resolve(H.compiled(data.chapter) || H.loadChapter(data.chapter)).then(function (ch) {
        CH = ch; st = H.clone(data.st);
        st.pc = ch.pcOf(data.ref, data.pc);
        startLoop();
      });
    },
    retry: function () {
      if (!st || !st.checkpoint) { return Game.start(CH.id); }
      var cp = H.clone(st.checkpoint);
      cp.life = CH.maxLife;
      cp.checkpoint = H.clone(st.checkpoint);
      st = cp;
      startLoop();
      return Promise.resolve();
    },
    stop: function () { gen++; mode = 'idle'; Sound().bgm(null); Sound().wind(0); if (Sound().amb) Sound().amb(null); if (UI().reset) UI().reset(); },
    save: function (slot) { if (!st || !CH) return false; H.Store.writeSlot(slot, snapshot()); return true; },
    canSave: function () { return !!st && ['say', 'cross', 'invest', 'choice', 'present', 'popup'].indexOf(mode) >= 0; },
    recordData: recordData,
    evItem: function (id, kind) { return evItem(id, kind); },
    state: function () { return st; },
    mode: function () { return mode; },
    chapter: function () { return CH; },
    investView: function () {
      if (!st || !st.invest || mode !== 'invest') return null;
      var def = CH.investigations[st.invest.id];
      return investView(def, def.locations[st.invest.loc]);
    },
    markProfileSeen: function (id) { if (st && st.suspects && st.suspects[id]) st.suspects[id].fresh = {}; },
    crossInfo: function () {
      if (!st || !st.cross || mode !== 'cross') return null;
      var ce = CH.crossExams[st.cross.id];
      var s = ce.statements[st.cross.idx];
      return { id: st.cross.id, idx: st.cross.idx, stmt: s.id, answers: Object.keys(s.present || {}),
        visible: visList(st.cross.id, ce).map(function (x) { return x.id; }) };
    }
  };
  H.Game = Game;
})(typeof window !== 'undefined' ? window : globalThis);
