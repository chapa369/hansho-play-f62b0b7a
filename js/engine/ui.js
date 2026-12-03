/* ui.js — 画面描画・演出・入力。インタプリタ（interp.js）からの命令で動く。 */
(function (root) {
  'use strict';
  var H = root.HANSHO;
  var doc = root.document;
  function $(id) { return doc.getElementById(id); }
  function el(tag, cls, html) { var e = doc.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function show(e, on) { (typeof e === 'string' ? $(e) : e).classList.toggle('hidden', !on); }

  var UI = { fast: false, debug: false };
  var waiter = null, advWaiter = null, advTimer = null;
  var typing = null;
  var curScreen = 'title', curText = '', curName = '';
  var autoOn = false, skipOn = false;
  var backlog = [];
  var layoutMode = 'land';

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, UI.fast ? Math.min(ms, 5) : ms); }); }
  UI.sleep = sleep;
  UI.esc = esc;
  UI.el = el;
  UI.$ = $;

  /* ================= レイアウト（16:9 を拡大縮小、縦画面は下にHUD） ================= */
  UI.layout = function () {
    var vw = root.innerWidth, vh = root.innerHeight;
    var frame = $('frame'), hud = $('hud'), panel = $('port-panel');
    var portrait = vh > vw * 1.12;
    var s;
    doc.body.classList.toggle('port', portrait);
    doc.body.classList.toggle('land', !portrait);
    var crop = 0, panning = false;
    if (portrait) {
      s = vw / 1280;
      // 会話中は画面を大きく（左右を少し切る）。探偵パートの選択中は背景全体が見える幅。
      // 「調べる」中は高さ方向に大きく表示し、左右はドラッグ／◀▶でパンする。
      var full = doc.body.classList.contains('investing');
      var exam = doc.body.classList.contains('examining');
      var left;
      if (exam) {
        s = Math.max(s, Math.min(vh * 0.56, vw * 1.5) / 720);
        var maxPan = Math.max(0, 1280 * s - vw);
        UI.pan = Math.max(0, Math.min(1, UI.pan));
        left = -maxPan * UI.pan;
        UI.panMax = maxPan;
        panning = maxPan > 1;
      } else {
        if (!full) {
          var want = Math.min(vh * 0.44, (vw / 1280) * 720 / 0.62);
          s = Math.max(s, want / 720);
          crop = Math.max(0, (1280 - vw / s) / 2);
        }
        left = -crop * s;
      }
      frame.style.transform = 'scale(' + s + ')';
      frame.style.left = Math.round(left) + 'px'; frame.style.top = '0px';
      panel.style.top = Math.round(720 * s) + 'px';
      if (hud.parentNode !== panel) panel.appendChild(hud);
      layoutMode = 'port';
    } else {
      s = Math.min(vw / 1280, vh / 720);
      frame.style.transform = 'scale(' + s + ')';
      frame.style.left = Math.round((vw - 1280 * s) / 2) + 'px';
      frame.style.top = Math.round((vh - 720 * s) / 2) + 'px';
      if (hud.parentNode !== frame) frame.appendChild(hud);
      layoutMode = 'land';
    }
    doc.body.classList.toggle('small', !portrait && s < 0.72);
    var pu = $('panui');
    if (pu) {
      pu.classList.toggle('hidden', !panning);
      if (panning) {
        var sh = Math.round(720 * s);
        pu.style.height = sh + 'px';
        var th = vw / (1280 * s);
        var ind = pu.querySelector('#pan-ind i');
        ind.style.width = (th * 100) + '%';
        ind.style.left = (UI.pan * (1 - th) * 100) + '%';
        $('pan-l').disabled = UI.pan <= 0.001;
        $('pan-r').disabled = UI.pan >= 0.999;
      }
    }
    doc.documentElement.style.setProperty('--s', s);
    doc.documentElement.style.setProperty('--crop', Math.round(crop) + 'px');
    doc.body.classList.toggle('cropped', crop > 0);
    doc.documentElement.style.setProperty('--stage-h', Math.round(720 * s) + 'px');
    UI.scale = s;
  };
  UI.layoutMode = function () { return layoutMode; };
  UI.pan = 0.5; UI.panMax = 0;
  /** 縦画面の「調べる」で、表示位置を 0（左端）〜1（右端）に動かす */
  UI.setPan = function (p) { UI.pan = Math.max(0, Math.min(1, p)); UI.layout(); };
  UI.panBy = function (dxPx) { if (UI.panMax > 0) UI.setPan(UI.pan + dxPx / UI.panMax); };

  /* ================= 入力 ================= */
  function modalOpen() {
    return ['record', 'backlog', 'menu', 'confirm', 'dlog'].some(function (id) { return !$(id).classList.contains('hidden'); }) || curScreen !== 'game';
  }
  UI.modalOpen = modalOpen;
  UI.wait = function () { return new Promise(function (res) { waiter = res; }); };
  UI.emit = function (a) {
    if (a.type === 'advance') {
      if (typing) { typing.finish(); return; }
      if (advWaiter) { var aw = advWaiter; advWaiter = null; clearTimeout(advTimer); aw.res(a); return; }
    } else if (typing) typing.finish();
    if (!waiter) return;
    var w = waiter; waiter = null; w(a);
  };
  UI.waitAdvance = function (o) {
    return new Promise(function (res) { advWaiter = { res: res, read: !!(o && o.read) }; scheduleAuto(); });
  };
  function settings() { return H.Settings.get(); }
  function scheduleAuto() {
    clearTimeout(advTimer);
    if (!advWaiter || typing) return;
    var st = settings();
    if (skipOn) {
      if (advWaiter.read || st.skipUnread) { advTimer = setTimeout(function () { if (!modalOpen()) UI.emit({ type: 'advance' }); else scheduleAuto(); }, UI.fast ? 0 : 45); return; }
      setSkip(false);
    }
    if (autoOn) {
      var d = 900 + curText.length * 55 * (st.autoWait / 3) + st.autoWait * 250;
      advTimer = setTimeout(function () { if (!modalOpen()) UI.emit({ type: 'advance' }); else scheduleAuto(); }, UI.fast ? 5 : d);
    }
  }
  function setAuto(on) { autoOn = !!on; $('btn-auto').classList.toggle('on', autoOn); if (autoOn) setSkip(false, true); scheduleAuto(); }
  function setSkip(on, quiet) { skipOn = !!on; $('btn-skip').classList.toggle('on', skipOn); if (skipOn && !quiet) { autoOn = false; $('btn-auto').classList.remove('on'); } if (typing && skipOn) typing.finish(); scheduleAuto(); }
  UI.setAuto = setAuto; UI.setSkip = setSkip;
  UI.isAuto = function () { return autoOn; }; UI.isSkip = function () { return skipOn; };

  function advanceInput() { if (modalOpen()) return; H.Sound.unlock(); UI.emit({ type: 'advance' }); }
  UI.advanceInput = advanceInput;

  /* ================= テキスト ================= */
  function parseMarkup(text) {
    var segs = [], re = /\[(r|b|g|y)\]([\s\S]*?)\[\/\1\]/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) segs.push({ c: '', s: text.slice(last, m.index) });
      segs.push({ c: m[1], s: m[2] });
      last = re.lastIndex;
    }
    if (last < text.length) segs.push({ c: '', s: text.slice(last) });
    return segs;
  }
  UI.plain = function (text) { return parseMarkup(text || '').map(function (s) { return s.s; }).join(''); };
  function markupHTML(text) { return parseMarkup(text || '').map(function (sg) { return sg.c ? '<span class="' + sg.c + '">' + esc(sg.s) + '</span>' : esc(sg.s); }).join('').replace(/\n/g, '<br>'); }
  UI.markupHTML = markupHTML;

  UI.say = function (o) {
    if (typing) typing.cancel();
    var tEl = $('text'), nb = $('namebox');
    tEl.className = (o.cls || '') + (o.think ? ' think' : '');
    tEl.innerHTML = '';
    curName = o.name || '';
    curText = UI.plain(o.text || '');
    if (o.name) { nb.textContent = o.name; show(nb, true); } else show(nb, false);
    show('next-ind', false);
    if (!o.keep || !backlog.length || backlog[backlog.length - 1].text !== o.text) {
      backlog.push({ name: o.name || '', text: o.text || '', think: !!o.think, cls: o.cls || '' });
      if (backlog.length > 300) backlog.shift();
    }
    talking(o.talk || null);
    var segs = parseMarkup(o.text || '');
    var spans = segs.map(function (sg) { var sp = el('span', sg.c); tEl.appendChild(sp); return sp; });
    var si = 0, ci = 0, count = 0, timer = null;
    var speed = [55, 40, 28, 16, 6][(settings().textSpeed || 3) - 1] || 28;
    return new Promise(function (res) {
      var done = false;
      function finish() {
        if (done) return; done = true;
        clearTimeout(timer);
        segs.forEach(function (sg, i) { spans[i].innerHTML = esc(sg.s).replace(/\n/g, '<br>'); });
        talking(null);
        show('next-ind', true);
        typing = null;
        res();
        scheduleAuto();
      }
      function tick() {
        if (done) return;
        if (si >= segs.length) { finish(); return; }
        var sg = segs[si];
        if (ci >= sg.s.length) { si++; ci = 0; tick(); return; }
        var ch = sg.s[ci++];
        if (ch === '\n') spans[si].appendChild(doc.createElement('br')); else spans[si].appendChild(doc.createTextNode(ch));
        if (ch !== ' ' && ch !== '　' && ch !== '\n' && (count++ % 2 === 0) && o.voice !== 'none') H.Sound.se('blip', o.voice);
        var d = /[。！？]/.test(ch) ? speed * 5 : /[…―]/.test(ch) ? speed * 2 : /[、，]/.test(ch) ? speed * 3 : speed;
        timer = setTimeout(tick, d);
      }
      typing = { finish: finish, cancel: function () { done = true; clearTimeout(timer); typing = null; res(); } };
      if (UI.fast || (skipOn && (o.read || settings().skipUnread))) finish(); else tick();
    });
  };
  UI.currentText = function () { return curText; };
  UI.currentName = function () { return curName; };
  UI.clearText = function () { $('text').innerHTML = ''; show('namebox', false); show('next-ind', false); curText = ''; curName = ''; };
  UI.backlog = function () { return backlog; };

  /* ================= 背景 ================= */
  var bgFront = 'bg-a', curBg = null;
  function overlayHTML(list) {
    return (list || []).map(function (o) {
      var st = 'left:' + o.x + '%;top:' + o.y + '%;';
      if (o.w) st += 'width:' + o.w + '%;';
      if (o.h) st += 'height:' + o.h + '%;';
      if (o.size) st += 'font-size:' + o.size + 'px;';
      if (o.color) st += 'color:' + o.color + ';';
      if (o.bg) st += 'background:' + o.bg + ';';
      if (o.rotate) st += 'transform:rotate(' + o.rotate + 'deg);';
      if (o.opacity) st += 'opacity:' + o.opacity + ';';
      if (o.style) st += o.style;
      return '<div class="ovl ' + (o.cls || '') + (o.vertical ? ' vert' : '') + (o.font ? ' f-' + o.font : '') + '" style="' + st + '">' + markupHTML(o.text) + '</div>';
    }).join('');
  }
  UI.overlayHTML = overlayHTML;
  UI.setBg = function (info, modeName) {
    $('weather').querySelectorAll('.steam').forEach(function (n) { n.remove(); });
    var key = info.key + '|' + (info.filter || '');
    if (curBg === key) return;
    curBg = key;
    var nextId = bgFront === 'bg-a' ? 'bg-b' : 'bg-a';
    var nx = $(nextId), cur = $(bgFront);
    nx.style.backgroundColor = info.color || '#000';
    nx.style.backgroundImage = info.src ? 'url("' + info.src + '")' : 'none';
    nx.style.filter = info.filter || '';
    nx.innerHTML = overlayHTML(info.overlays);
    nx.classList.remove('bg-missing'); nx.removeAttribute('data-name');
    if (info.src) {
      // 背景の画像がまだ無いとき（差し替え待ち）は、場所の名前を出した仮の背景にする
      (function (layer, src, name, k) {
        var probe = new Image();
        probe.onerror = function () { if (layer.dataset.key === k) { layer.classList.add('bg-missing'); layer.setAttribute('data-name', name || ''); } };
        probe.src = src;
      })(nx, info.src, info.name, info.key);
    }
    nx.dataset.key = info.key;
    var fade = (modeName === 'fade' || modeName === 'black') && !UI.fast;
    nx.style.transition = fade ? 'opacity .45s ease' : 'none';
    cur.style.transition = fade ? 'opacity .45s ease' : 'none';
    nx.style.zIndex = 2; cur.style.zIndex = 1;
    if (fade) { nx.style.opacity = 0; void nx.offsetWidth; nx.style.opacity = 1; }
    else { nx.style.opacity = 1; cur.style.opacity = 0; }
    if (fade) setTimeout(function () { if (bgFront === nextId) cur.style.opacity = 0; }, 470);
    bgFront = nextId;
    $('chars').style.transform = info.charDy ? 'translateY(' + info.charDy + '%)' : '';
    var fg = $('fg');
    if (info.fgClip && info.src) {
      fg.style.backgroundImage = 'url("' + info.src + '")'; fg.style.filter = info.filter || '';
      fg.style.clipPath = fg.style.webkitClipPath = info.fgClip; fg.style.display = 'block';
    } else fg.style.display = 'none';
    if ((modeName === 'slide-l' || modeName === 'slide-r') && !UI.fast) {
      // 法廷のカメラ：話者の席へ素早く横に振る（第一話のみ。章の features.courtSlide）
      var stg = $('stage');
      stg.classList.remove('whip-l', 'whip-r'); void stg.offsetWidth;
      stg.classList.add(modeName === 'slide-l' ? 'whip-l' : 'whip-r');
      clearTimeout(UI._whipT); UI._whipT = setTimeout(function () {
        stg.classList.remove('whip-l', 'whip-r');
        /* 一部のモバイルブラウザで animation-fill や filter が残って画面が黒くなるのを防ぐ */
        ['bg', 'fg'].forEach(function (id) { var e = $(id); if (e) e.style.filter = ''; });
      }, 260);
    }
    if (modeName === 'black' && !UI.fast) { var f = $('fade'); f.style.transition = 'none'; f.style.opacity = 1; void f.offsetWidth; f.style.transition = 'opacity .6s'; f.style.opacity = 0; }
  };
  UI.currentBg = function () { var e = $(bgFront); return e ? e.dataset.key : null; };

  /* ================= 立ち絵（高さ基準・中央揃え） ================= */
  var shown = { left: null, center: null, right: null };
  UI.setChars = function (map, anim) {
    var count = ['left', 'center', 'right'].filter(function (p) { return map[p]; }).length;
    ['left', 'center', 'right'].forEach(function (pos) {
      var slot = doc.querySelector('#chars .slot[data-pos="' + pos + '"]');
      var c = map[pos], prev = shown[pos];
      slot.classList.toggle('multi', count > 1);
      if (!c) {
        if (prev) {
          var old = slot.firstChild;
          if (old && anim !== 'cut' && !UI.fast) { old.classList.add('leave'); setTimeout(function () { if (old.parentNode === slot && !shown[pos]) slot.innerHTML = ''; }, 260); }
          else slot.innerHTML = '';
        }
        shown[pos] = null; return;
      }
      var key = c.id + ':' + c.face;
      if (prev && prev.key === key) return;
      var sameChar = prev && prev.id === c.id;
      var box = slot.firstChild;
      if (!sameChar || !box || box.classList.contains('leave')) {
        slot.innerHTML = '';
        box = el('div', 'spr');
        box.dataset.id = c.id;
        slot.appendChild(box);
        if (anim !== 'cut' && anim !== 'face' && !UI.fast) { box.classList.add('enter'); }
      }
      box.style.setProperty('--sc', c.scale || 1);
      box.style.setProperty('--dy', (c.y || 0) + '%');
      box.style.setProperty('--dx', (c.x || 0) + '%');
      var img = box.querySelector('img');
      if (!img) { img = el('img'); img.alt = c.name || ''; img.draggable = false; box.appendChild(img); }
      img.onerror = function () { box.classList.add('missing'); box.setAttribute('data-name', c.name || c.id); };
      img.onload = function () { box.classList.remove('missing'); };
      img.src = c.src;
      shown[pos] = { id: c.id, key: key };
    });
  };
  function talking(pos) {
    ['left', 'center', 'right'].forEach(function (p) {
      var s = doc.querySelector('#chars .slot[data-pos="' + p + '"]');
      s.classList.toggle('speaking', p === pos);
    });
    if (pos) {
      var s2 = doc.querySelector('#chars .slot[data-pos="' + pos + '"] .spr');
      if (s2 && !UI.fast) { s2.classList.remove('bob'); void s2.offsetWidth; s2.classList.add('bob'); }
    }
  }
  UI.talking = talking;

  /* ================= リセット ================= */
  UI.reset = function () {
    curBg = null;
    ['bg-a', 'bg-b'].forEach(function (id) { var e = $(id); e.style.backgroundImage = 'none'; e.style.backgroundColor = '#000'; e.innerHTML = ''; e.style.opacity = 0; });
    $('fg').style.display = 'none';
    shown = { left: null, center: null, right: null };
    doc.querySelectorAll('#chars .slot').forEach(function (s) { s.innerHTML = ''; s.className = 'slot'; });
    UI.clearText();
    UI.setMode('none');
    UI.crossTitle(null);
    UI.hideChoices();
    UI.hidePopup();
    UI.cg(null); UI.doc(null); UI.showEv(null); UI.weather(null);
    if (UI.invest) UI.invest(null);
    if (UI.deduce) UI.deduce(null);
    show('caption', false); show('verdict', false); show('cutin', false);
    $('fade').style.transition = 'none'; $('fade').style.opacity = 0;
    $('stage').classList.remove('dim', 'storm', 'shake', 'bigshake', 'quake');
    show('fatal', false); show('stampfx', false); show('popup', false);
  };

  /* ================= 演出 ================= */
  UI.shake = function (big) {
    var s = $('stage');
    s.classList.remove('shake', 'bigshake'); void s.offsetWidth;
    s.classList.add(big ? 'bigshake' : 'shake');
  };
  UI.flash = function (color) {
    var f = $('flash'); f.className = color === 'red' ? 'red' : ''; void f.offsetWidth; f.classList.add('on');
  };
  UI.fx = function (kind) {
    var f = $('fade'), stg = $('stage');
    switch (kind) {
      case 'blackout': f.style.background = '#000'; f.style.transition = UI.fast ? 'none' : 'opacity .8s'; f.style.opacity = 1; return sleep(850);
      case 'whiteout': f.style.background = '#fff'; f.style.transition = UI.fast ? 'none' : 'opacity .6s'; f.style.opacity = 1; return sleep(650);
      case 'fadein': f.style.transition = UI.fast ? 'none' : 'opacity .9s'; f.style.opacity = 0; return sleep(900);
      case 'steam': {
        var w = $('weather'); var s = el('div', 'steam'); w.appendChild(s);
        H.Sound.se('steam');
        setTimeout(function () { s.remove(); }, 4200);
        return sleep(1400);
      }
      case 'dim': stg.classList.add('dim'); return sleep(300);
      case 'undim': stg.classList.remove('dim'); return sleep(300);
      case 'quake': stg.classList.remove('quake'); void stg.offsetWidth; stg.classList.add('quake'); return sleep(1200);
      default: return Promise.resolve();
    }
  };
  UI.weather = function (kind) {
    var w = $('weather'), stg = $('stage');
    w.querySelectorAll('.pt').forEach(function (p) { p.remove(); });
    stg.classList.toggle('storm', kind === 'storm');
    if (!kind) return;
    var n = kind === 'storm' ? 18 : 8;
    for (var i = 0; i < n; i++) {
      var p = el('div', 'pt ' + (i % 3 === 0 ? 'w-paper' : i % 3 === 1 ? 'w-streak' : 'w-leaf'));
      p.style.top = (Math.random() * 90) + '%';
      p.style.animationDuration = ((kind === 'storm' ? 0.7 : 1.8) + Math.random() * (kind === 'storm' ? 0.8 : 1.6)) + 's';
      p.style.animationDelay = (-Math.random() * 2) + 's';
      p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      w.appendChild(p);
    }
  };

  function fanSVG(white, open) {
    var ribs = '', n = 13, i;
    for (i = 0; i < n; i++) {
      var a = -75 + i * (150 / (n - 1));
      ribs += '<line x1="200" y1="210" x2="' + (200 + Math.sin(a * Math.PI / 180) * 175).toFixed(1) + '" y2="' + (210 - Math.cos(a * Math.PI / 180) * 175).toFixed(1) + '" stroke="' + (white ? '#c9c1ad' : '#333') + '" stroke-width="2"/>';
    }
    return '<svg class="fan' + (open ? ' open' : '') + '" viewBox="0 0 400 230"><path d="M200 210 L' + (200 - 169) + ' ' + (210 - 45) + ' A175 175 0 0 1 ' + (200 + 169) + ' ' + (210 - 45) + ' Z" fill="' + (white ? '#fbf8f0' : '#16161a') + '" stroke="' + (white ? '#d8cfb8' : '#000') + '" stroke-width="3"/>' + ribs +
      '<path d="M200 210 L' + (200 - 62) + ' ' + (210 - 17) + ' A64 64 0 0 1 ' + (200 + 62) + ' ' + (210 - 17) + ' Z" fill="' + (white ? '#e9e2cf' : '#222') + '"/><circle cx="200" cy="210" r="7" fill="#777"/></svg>';
  }
  /* ---------- 「異議あり！」「待った！」「くらえ！」 ----------
   *  筆で書いたような字（SVG のフィルタで墨のにじみ・かすれを付ける）を、扇の地紙を裂いたような
   *  ギザギザの吹き出しに入れる。本家の画像・音声は使わない（字の処理・吹き出し・音はすべてオリジナル）。
   *  手順（ms）：0 BGMを下げる＋撥の音 → 0-90 フラッシュ → 40-160 吹き出しが拡大して着地、字を筆の向きになぞる
   *              → 40-400 揺れ → 1150-1300 吹き出しが墨のように縮んで消える → 1300-1800 間（何も動かない）
   */
  var CUT_TEXT = { objection: '異議あり！', holdit: '待った！', takethat: 'くらえ！' };
  function rnd(seed) { var x = Math.sin(seed * 12.9898) * 43758.5453; return x - Math.floor(x); }
  function tornBubble(w, h, seed, spikes) {
    // 不規則なギザギザ：外周に沿って、長さのまちまちな裂け目を置く
    var pts = [], cx = w / 2, cy = h / 2, n = spikes;
    for (var i = 0; i < n; i++) {
      var a0 = i / n * Math.PI * 2, a1 = (i + 0.5) / n * Math.PI * 2;
      var rOut = 1 + rnd(seed + i) * 0.16, rIn = 0.78 + rnd(seed + i * 3.1) * 0.1;
      pts.push((cx + Math.cos(a0) * cx * rOut * 0.98).toFixed(1) + ',' + (cy + Math.sin(a0) * cy * rOut * 0.98).toFixed(1));
      pts.push((cx + Math.cos(a1) * cx * rIn).toFixed(1) + ',' + (cy + Math.sin(a1) * cy * rIn).toFixed(1));
    }
    return pts.join(' ');
  }
  function brushText(txt, w, h, size, color, seed) {
    var chars = txt.split(''), n = chars.length, gap = size * 1.0, x0 = w / 2 - (n - 1) * gap / 2;
    return chars.map(function (c, i) {
      var rot = (rnd(seed + i * 7) - 0.5) * 14, dy = (rnd(seed + i * 11) - 0.5) * size * 0.16, sc = 0.92 + rnd(seed + i * 5) * 0.2;
      var isMark = c === '！';
      return '<text x="' + (x0 + i * gap - (isMark ? size * 0.12 : 0)).toFixed(1) + '" y="' + (h / 2 + size * 0.36 + dy).toFixed(1) + '" text-anchor="middle" font-size="' + (size * sc * (isMark ? 1.05 : 1)).toFixed(1) +
        '" transform="rotate(' + rot.toFixed(1) + ' ' + (x0 + i * gap).toFixed(1) + ' ' + (h / 2).toFixed(1) + ')" fill="' + color + '">' + esc(c) + '</text>';
    }).join('');
  }
  function brushCutHTML(kind, rival, seed) {
    var txt = CUT_TEXT[kind], wide = kind === 'holdit';
    var W = wide ? 1100 : 1000, Hh = wide ? 380 : 440;
    var paper = rival ? '#24232a' : '#f2e9d3', edge = rival ? '#e9e4d6' : '#15110d';
    var ink = rival ? '#f4efe2' : '#17120e', seal = rival ? '#7d8796' : '#b8231a';
    var size = txt.length > 4 ? 148 : 172;
    var id = 'b' + seed;
    var splat = '';
    for (var i = 0; i < 9; i++) {
      var a = rnd(seed + i * 13) * Math.PI * 2, r = 0.55 + rnd(seed + i * 17) * 0.5;
      splat += '<circle cx="' + (W / 2 + Math.cos(a) * W * 0.5 * r).toFixed(0) + '" cy="' + (Hh / 2 + Math.sin(a) * Hh * 0.55 * r).toFixed(0) + '" r="' + (3 + rnd(seed + i) * 11).toFixed(1) + '" fill="' + edge + '" opacity=".8"/>';
    }
    return '<div class="bubble2 ' + (wide ? 'wide' : '') + '"><svg viewBox="-60 -60 ' + (W + 120) + ' ' + (Hh + 120) + '">' +
      '<defs>' +
        '<filter id="' + id + 'r" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="' + (seed % 97) + '"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>' +
        '<filter id="' + id + 'i" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="' + (seed % 89) + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/>' +
          '<feTurbulence type="fractalNoise" baseFrequency=".02 .3" numOctaves="2" seed="' + (seed % 71) + '" result="s"/><feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.62" result="m"/>' +
          '<feComposite in="d" in2="m" operator="in"/></filter>' +
        '<clipPath id="' + id + 'c"><rect class="reveal" x="-60" y="-60" width="' + (W + 120) + '" height="' + (Hh + 120) + '"/></clipPath>' +
      '</defs>' +
      '<g filter="url(#' + id + 'r)">' + splat +
        '<polygon points="' + tornBubble(W, Hh, seed, wide ? 22 : 18) + '" fill="' + paper + '" stroke="' + edge + '" stroke-width="16" stroke-linejoin="miter"/>' +
        (rival ? '' : '<path d="M' + (W * 0.17) + ' ' + (Hh * 0.74) + ' Q' + (W * 0.5) + ' ' + (Hh * 0.62) + ' ' + (W * 0.83) + ' ' + (Hh * 0.7) + '" stroke="' + seal + '" stroke-width="' + (Hh * 0.07) + '" stroke-linecap="round" fill="none" opacity=".75"/>') +
      '</g>' +
      '<g clip-path="url(#' + id + 'c)" filter="url(#' + id + 'i)" font-weight="900" font-family="Noto Serif CJK JP, Hiragino Mincho ProN, Yu Mincho, BIZ UDPMincho, serif" stroke="' + ink + '" stroke-width="5" stroke-linejoin="round">' +
        brushText(txt, W, Hh, size, ink, seed) +
      '</g></svg></div>';
  }
  var cutSeed = 1;
  UI.cutin = function (kind, who, opt) {
    var c = $('cutin');
    var ms = 950;
    opt = opt || {};
    c.className = 'cut-' + kind;
    if (CUT_TEXT[kind]) {
      var ch0 = H.Game.chapter();
      var rival = who && ch0 && who !== ch0.assets.hero;
      var holdit = kind === 'holdit';
      var reduce = !!(H.Settings && H.Settings.get().reduceMotion) || !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
      var html = brushCutHTML(kind, rival, cutSeed++);
      if (kind === 'takethat' && opt.item) html = '<div class="slamcard">' + (opt.item.kind === 'profile' ? profileImgHTML(opt.item, 'big') : evImgHTML(opt.item, 'big')) + '</div>' + html;
      c.innerHTML = html;
      c.classList.add('oj');
      // 音：BGM を下げ（待った！は30%、それ以外は0）、撥の音
      H.Sound.duck(holdit ? 0.3 : 0, holdit ? 0.08 : 0);
      H.Sound.se('bachi', holdit ? 'low' : 'hi');
      if (kind === 'takethat') H.Sound.se('paper_slam');
      // フラッシュと揺れ
      var f = $('flash'); f.className = ''; void f.offsetWidth; f.classList.add(reduce ? 'oj-soft' : 'oj');
      if (!UI.fast) {
        var stg = $('stage'), amp = reduce ? 0 : (holdit ? 8 : (layoutMode === 'port' ? 8 : (kind === 'takethat' ? 10 : 14)));
        if (amp) setTimeout(function () { stg.style.setProperty('--amp', amp + 'px'); stg.classList.remove('ojshake'); void stg.offsetWidth; stg.classList.add('ojshake'); setTimeout(function () { stg.classList.remove('ojshake'); }, 380); }, 40);
      }
      show(c, true);
      var gap = holdit ? 300 : 500;
      return sleep(1300).then(function () {
        show(c, false); c.innerHTML = ''; c.className = '';
        if (holdit) H.Sound.duck(1, 0.2);
        return sleep(gap);
      }).then(function () { if (!holdit) H.Sound.duck(1, 0); });
    } else if (kind === 'white') {
      c.innerHTML = '<div class="white-bg"></div>' + fanSVG(true, true) + '<div class="white-txt">――白だ</div>';
      H.Sound.se('fan'); ms = 1800;
    } else if (kind === 'kaze') {
      c.innerHTML = '<div class="kaze-arc"></div><div class="kaze-txt">――風、参ります</div>';
      H.Sound.se('gust'); ms = 1700;
    } else if (kind === 'mitate') {
      c.innerHTML = '<div class="mitate-bg"></div>' + fanSVG(true, false) + '<div class="mitate-txt">見立て</div>';
      H.Sound.se('fanclose'); ms = 1300;
    } else if (kind === 'suspect') {
      var ch = H.Game.chapter();
      var src = who && ch.chars[who] ? ch.charSrc(who, (ch.chars[who].suspectFace || 'normal')) : '';
      c.innerHTML = '<div class="sus-bg"></div><div class="sus-fig"><img src="' + src + '" alt="" onerror="this.parentNode.classList.add(\'missing\')"></div><div class="sus-txt">疑</div><div class="sus-name">' + esc(who && ch.chars[who] ? ch.chars[who].full || ch.chars[who].name : '') + '</div>';
      H.Sound.se('suspect'); ms = 1900;
    } else {
      c.innerHTML = '<div class="plain-cut">' + esc(kind) + '</div>';
    }
    show(c, true);
    return sleep(ms).then(function () { show(c, false); c.innerHTML = ''; });
  };

  UI.banner = function (top, title) {
    var c = $('caption');
    c.className = 'banner';
    c.innerHTML = '<div><span class="b-top">〜 ' + esc(top) + ' 〜</span><b class="b-title">' + esc(title) + '</b></div>';
    show(c, true);
    H.Sound.se('testimony');
    return sleep(1500).then(function () { show(c, false); });
  };
  UI.caption = function (text) {
    var c = $('caption');
    c.className = 'cap';
    c.innerHTML = '<div>' + markupHTML(text) + '</div>';
    show(c, true);
    return Promise.race([sleep(2600), UI.waitAdvance({ read: true })]).then(function () { advWaiter = null; clearTimeout(advTimer); show(c, false); });
  };
  UI.titlecard = function (main, sub) {
    var c = $('caption');
    c.className = 'titlecard';
    c.innerHTML = '<div><div class="tc-main">' + esc(main) + '</div><div class="tc-sub">' + esc(sub) + '</div></div>';
    show(c, true);
    return Promise.race([sleep(4200), sleep(900).then(function () { return UI.waitAdvance({ read: true }); })]).then(function () { advWaiter = null; clearTimeout(advTimer); show(c, false); });
  };
  UI.verdict = function (text) {
    var v = $('verdict');
    v.innerHTML = text.split('').map(function (ch, i) { return '<span style="animation-delay:' + (i * 0.35) + 's">' + esc(ch) + '</span>'; }).join('');
    show(v, true);
    H.Sound.se('gavel');
    setTimeout(function () { H.Sound.se('verdict'); }, UI.fast ? 1 : 900);
    return sleep(1400 + text.length * 350);
  };
  UI.hideVerdict = function () { show('verdict', false); };
  var toastTimer = null;
  UI.toast = function (text) {
    var t = $('toast');
    var d = el('div', 'tst', esc(text));
    t.appendChild(d);
    setTimeout(function () { d.classList.add('out'); setTimeout(function () { d.remove(); }, 500); }, UI.fast ? 50 : 3200);
  };

  /* ---------- 心証ゲージ・尋問タイトル ---------- */
  UI.showLife = function (on) { show('life', on); };
  UI.setLife = function (v, max, anim) {
    var p = Math.max(0, v / max * 100);
    var bar = doc.querySelector('#life .gauge i'), ghost = doc.querySelector('#life .gauge b');
    bar.style.width = p + '%';
    if (!anim) ghost.style.width = p + '%'; else setTimeout(function () { ghost.style.width = p + '%'; }, 500);
    $('life').classList.toggle('low', p <= 30);
  };
  UI.crossTitle = function (title, pos) {
    var c = $('crosstitle');
    if (!title) { show(c, false); return; }
    c.innerHTML = '<span>' + esc(title) + '</span><em>' + esc(pos || '') + '</em>';
    show(c, true);
  };

  /* ---------- CG・証拠表示・文書 ---------- */
  UI.cg = function (src) {
    var c = $('cg');
    if (!src) { c.classList.remove('on'); setTimeout(function () { if (!c.classList.contains('on')) c.style.backgroundImage = 'none'; }, 400); return; }
    c.style.backgroundImage = 'url("' + src + '")';
    c.classList.remove('cg-missing');
    var probe = new Image(); probe.onerror = function () { if (c.style.backgroundImage.indexOf(src) >= 0) c.classList.add('cg-missing'); }; probe.src = src;
    void c.offsetWidth; c.classList.add('on');
  };
  function evImgHTML(item, cls) {
    if (!item) return '';
    if (item.paper) {
      var p = item.paper;
      return '<div class="paper ' + (cls || '') + ' ' + (p.style || '') + '"><div class="pp-title">' + esc(p.title || '') + '</div>' +
        (p.lines || []).map(function (l) { return '<div class="pp-line">' + markupHTML(l) + '</div>'; }).join('') + '</div>';
    }
    return '<div class="evimg ' + (cls || '') + '" data-name="' + esc(item.name || '') + '"><img src="' + item.img + '" alt="" draggable="false" onerror="this.parentNode.classList.add(\'missing\')">' + overlayHTML(item.overlays) + '</div>';
  }
  UI.evImgHTML = evImgHTML;
  function profileImgHTML(item, cls) {
    if (item.img) return '<div class="pfimg photo ' + (cls || '') + '"><img src="' + item.img + '" alt=""></div>';
    if (item.face) return '<div class="pfimg ' + (cls || '') + '" data-crop="' + (item.face.crop ? item.face.crop.join(',') : '') + '"><img src="' + item.face.src + '" alt="" onload="HANSHO.UI.cropFace(this)" onerror="this.parentNode.classList.add(\'missing\')"></div>';
    return '<div class="pfimg missing ' + (cls || '') + '"></div>';
  }
  UI.profileImgHTML = profileImgHTML;
  /** 立ち絵の顔のあたりを正方形に切り抜く。crop = [中心x, 中心y, 一辺]（元画像のpx） */
  UI.cropFace = function (img) {
    var box = img.parentNode, c = (box.getAttribute('data-crop') || '').split(',').map(Number);
    var W = img.naturalWidth, Hh = img.naturalHeight;
    if (!W) return;
    if (c.length < 3 || !c[2]) c = [W / 2, Hh * 0.2, Hh * 0.3];
    var size = c[2];
    img.style.width = (W / size * 100) + '%';
    img.style.left = (-(c[0] - size / 2) / size * 100) + '%';
    img.style.top = (-(c[1] - size / 2) / size * 100) + '%';
  };
  UI.showEv = function (item, pos) {
    var s = $('showev');
    if (!item) { s.className = ''; s.innerHTML = ''; return; }
    s.className = 'on ' + (pos || 'left');
    s.innerHTML = evImgHTML(item);
  };
  UI.doc = function (d) {
    var e = $('doc');
    if (!d) { show(e, false); e.innerHTML = ''; return; }
    e.className = 'doc-' + (d.style || 'note');
    e.innerHTML = '<div class="doc-title">' + esc(d.title || '') + '</div>' + (d.lines || []).map(function (l) { return '<p>' + markupHTML(l) + '</p>'; }).join('');
    show(e, true);
  };
  UI.fit = function (base, piece) {
    var c = $('cutin');
    c.className = 'cut-fit';
    c.innerHTML = '<div class="fit-dim"></div><div class="fit-base">' + evImgHTML(base) + '</div><div class="fit-piece">' + evImgHTML(piece) + '</div>';
    show(c, true);
    setTimeout(function () { H.Sound.se('drop'); UI.flash(); }, UI.fast ? 1 : 1500);
    return sleep(2600).then(function () { show(c, false); c.innerHTML = ''; });
  };

  /* ---------- 証拠品の入手・容疑者ファイルの印 ---------- */
  UI.popupEvidence = function (item, msg, isUpdate) {
    var p = $('popup');
    var img = item.kind === 'profile' ? profileImgHTML(item, 'big') : evImgHTML(item, 'big');
    p.innerHTML = '<div class="pop-win' + (isUpdate ? ' upd' : '') + '"><div class="pop-img">' + img + '</div><div class="pop-txt"><div class="pop-kind">' + (isUpdate ? '更新' : (item.kind === 'profile' ? '人物' : '証拠品')) + '</div>' +
      '<div class="pop-name">' + esc(item.name) + '</div><div class="pop-desc">' + esc(item.desc) + '</div><div class="pop-msg">' + esc(msg) + '</div></div></div>';
    show(p, true);
    UI.clearText();
    show('next-ind', true);
  };
  UI.hidePopup = function () { show('popup', false); $('popup').innerHTML = ''; };
  UI.stamp = function (item, kind) {
    var s = $('stampfx');
    s.innerHTML = '<div class="stamp-card">' + profileImgHTML(item, 'big') + '<div class="stamp-name">' + esc(item.name) + '</div><div class="stamp ' + kind + '">' + (kind === 'clear' ? '晴れ' : '要注意') + '</div></div>';
    show(s, true);
    return sleep(1700).then(function () { show(s, false); s.innerHTML = ''; });
  };

  /* ---------- 相談ボタンの文言（章ごと。assets.hint = { label, short }） ---------- */
  var hintLabel = { label: '文吾に相談', short: '相談' };
  UI.setHintLabel = function (h) {
    hintLabel = { label: (h && h.label) || '文吾に相談', short: (h && h.short) || '相談' };
    var ib = doc.querySelector('#investbar [data-act="hint"] b'); if (ib) ib.textContent = hintLabel.label;
    var ch = $('btn-cross-hint'); if (ch) { ch.textContent = hintLabel.short; ch.title = hintLabel.label; }
    var ph = $('btn-present-hint'); if (ph) { ph.textContent = hintLabel.short; ph.title = hintLabel.label; }
  };
  UI.hintLabel = function () { return hintLabel; };

  /* ---------- 選択肢 ---------- */
  UI.showChoices = function (list, opt) {
    var c = $('choices');
    c.innerHTML = '';
    list.forEach(function (o, i) {
      var b = el('button', 'choice', esc(o.text));
      b.addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('decide'); UI.emit({ type: 'choice', index: i }); });
      c.appendChild(b);
    });
    if (opt && opt.hint) {
      var h = el('button', 'choice hintc', esc(hintLabel.label + 'する'));
      h.addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('decide'); UI.emit({ type: 'hint' }); });
      c.appendChild(h);
    }
    show(c, true);
    show('next-ind', false);
  };
  UI.hideChoices = function () { show('choices', false); $('choices').innerHTML = ''; };

  /* ---------- 推理の分かれ道 ---------- */
  UI.deduce = function (d) {
    var c = $('deduce');
    if (!d) { show(c, false); c.innerHTML = ''; return; }
    c.innerHTML = '<div class="dd-head"><span class="dd-no">推理の分かれ道 ' + ['', '①', '②', '③', '④'][d.n] + '</span><span class="dd-q">' + esc(d.prompt) + '</span></div><div class="dd-list"></div>';
    var list = c.querySelector('.dd-list');
    d.options.forEach(function (o) {
      var b = el('button', 'dd-opt');
      b.innerHTML = '<div class="pfimg" data-crop="' + (o.crop ? o.crop.join(',') : '') + '"><img src="' + o.src + '" alt="" onload="HANSHO.UI.cropFace(this)" onerror="this.parentNode.classList.add(\'missing\')"></div><span>' + esc(o.name) + '</span>';
      b.dataset.id = o.id;
      b.addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('decide'); UI.emit({ type: 'deduce', id: o.id }); });
      list.appendChild(b);
    });
    show(c, true);
    UI.clearText();
    $('text').innerHTML = '<span class="y">' + esc(d.prompt) + '</span>';
  };
  UI.deduceLog = function (d) {
    var c = $('dlog');
    c.innerHTML = '<div class="dl-win"><h3>あなたの推理の記録</h3><table>' + d.rows.map(function (r) {
      return '<tr class="' + (r.hit ? 'hit' : '') + '"><th>' + esc(r.moment) + '</th><td>' + esc(r.who) + (r.hit ? '<em>◎</em>' : '') + '</td></tr>';
    }).join('') + '</table><p class="dl-first">' + (d.firstHit ? '初めて' + esc(d.culpritName) + 'を疑ったのは：<b>' + esc(d.firstHit) + '</b>' : esc(d.culpritName) + 'を疑うことは、最後までなかった。') + '</p>' +
      '<div class="dl-verdict">' + markupHTML(d.verdict) + '</div><button class="tbtn" id="dl-ok">つづける</button></div>';
    show(c, true);
    return new Promise(function (res) {
      $('dl-ok').addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('decide'); show(c, false); res(); });
      if (UI.fast) setTimeout(function () { show(c, false); res(); }, 10);
    });
  };

  /* ---------- クレジット ---------- */
  UI.credits = function (lines) {
    var c = $('credits'), roll = c.querySelector('.cr-roll');
    roll.innerHTML = (lines || []).map(function (l) {
      if (l === '') return '<div class="cr-gap"></div>';
      if (l[0] === '#') return '<div class="cr-h">' + esc(l.slice(1)) + '</div>';
      return '<div class="cr-l">' + esc(l) + '</div>';
    }).join('');
    show(c, true);
    var dur = UI.fast ? 30 : Math.max(14000, lines.length * 900);
    roll.style.animation = 'none'; void roll.offsetWidth;
    roll.style.animation = 'roll ' + dur + 'ms linear forwards';
    H.Sound.bgm('ending');
    return new Promise(function (res) {
      var done = false;
      function fin() { if (done) return; done = true; show(c, false); c.removeEventListener('click', skip); res(); }
      function skip() { if (Date.now() - t0 > 1200) fin(); }
      var t0 = Date.now();
      c.addEventListener('click', skip);
      setTimeout(fin, dur + 400);
    });
  };

  /* ---------- 入力モード（尋問・つきつけ） ---------- */
  var curMode = 'none', modeOpt = {};
  UI.setMode = function (m, opt) {
    curMode = m; modeOpt = opt || {};
    show('crossbar', m === 'cross');
    show('presentbar', m === 'present');
    if (m === 'cross') {
      $('btn-prev').disabled = !modeOpt.canPrev;
      show('btn-cross-hint', !!modeOpt.hint);
    }
    if (m === 'present') {
      show('btn-present-hint', !!modeOpt.hint);
      if (!UI.fast) setTimeout(function () { if (curMode === 'present') UI.openRecord({ present: true, prompt: modeOpt.prompt, profiles: modeOpt.profiles }); }, 350);
    }
    doc.body.classList.toggle('m-cross', m === 'cross');
    doc.body.classList.toggle('m-present', m === 'present');
  };
  UI.mode = function () { return curMode; };

  /* ================= 法廷記録 ================= */
  var recTab = 'ev', recSel = {}, recOpt = {};
  UI.openRecord = function (opt) {
    recOpt = opt || {};
    H.Sound.se('page');
    show('record', true);
    show('rec-prompt', !!recOpt.prompt);
    $('rec-prompt').textContent = recOpt.prompt || '';
    var data = H.Game.recordData();
    show('tab-co', !!data.collect);
    $('tab-pr').disabled = recOpt.present && recOpt.profiles === false;
    if (recOpt.present && recOpt.profiles === false) recTab = 'ev';
    renderRecord();
  };
  UI.closeRecord = function () { show('record', false); if (recOpt.onClose) { var f = recOpt.onClose; recOpt = {}; f(); } };
  UI.recordOpen = function () { return !$('record').classList.contains('hidden'); };
  function renderRecord() {
    var data = H.Game.recordData();
    ['ev', 'pr', 'co'].forEach(function (t) { $('tab-' + t).classList.toggle('on', recTab === t); });
    var grid = $('rec-grid'), det = $('rec-detail');
    grid.innerHTML = ''; det.innerHTML = '';
    if (recTab === 'co') {
      var co = data.collect;
      grid.className = 'co';
      det.innerHTML = '<div class="co-head">' + esc(co.name) + '　' + co.items.filter(function (x) { return x.got; }).length + '／' + co.total + '</div>' +
        co.items.map(function (it, i) { return '<div class="co-item ' + (it.got ? 'got' : '') + '"><b>' + (i + 1) + '. ' + esc(it.title) + '</b><span>' + esc(it.text) + '</span></div>'; }).join('');
      show('rec-present', false);
      return;
    }
    grid.className = '';
    var list = recTab === 'ev' ? data.evidence : data.profiles;
    if (!list.length) { det.innerHTML = '<p class="empty">まだ何もない。</p>'; show('rec-present', false); return; }
    var sel = recSel[recTab];
    if (!list.some(function (x) { return x.id === sel; })) sel = recSel[recTab] = list[0].id;
    list.forEach(function (it) {
      var b = el('button', 'rec-item' + (it.id === sel ? ' sel' : '') + (it.isNew ? ' new' : ''));
      b.innerHTML = (it.kind === 'profile' ? profileImgHTML(it, 'icon') : evImgHTML(it, 'icon')) + '<span>' + esc(it.name.replace(/（.*$/, '')) + '</span>';
      b.dataset.id = it.id;
      b.addEventListener('click', function (e) {
        e.stopPropagation(); H.Sound.se('cursor');
        if (recSel[recTab] === it.id && recOpt.present && layoutMode === 'port') { return; }
        recSel[recTab] = it.id; renderRecord();
      });
      grid.appendChild(b);
    });
    var cur = list.filter(function (x) { return x.id === sel; })[0];
    if (cur.kind === 'profile' && cur.suspect) H.Game.markProfileSeen(cur.id);
    var sus = '';
    if (cur.suspect) {
      var s = cur.suspect;
      sus = '<div class="sus-file">' + [['motive', '動機'], ['chance', '機会'], ['alibi', 'アリバイ']].map(function (f) {
        return '<div class="sus-row' + (s.fresh[f[0]] ? ' fresh' : '') + '"><b>' + f[1] + '</b><span>' + esc(s[f[0]]) + '</span></div>';
      }).join('') + (s.stamp ? '<div class="stamp small ' + s.stamp + '">' + (s.stamp === 'clear' ? '晴れ' : '要注意') + '</div>' : '') + '</div>';
    }
    det.innerHTML = '<div class="det-img">' + (cur.kind === 'profile' ? profileImgHTML(cur, 'big') : evImgHTML(cur, 'big')) + '</div>' +
      '<div class="det-txt"><div class="det-name">' + esc(cur.name) + '</div><div class="det-desc">' + esc(cur.desc) + '</div>' + sus +
      (cur.sound ? '<button class="det-listen" type="button">▶ 聴く</button>' : '') + '</div>';
    /* 音のある証拠品（第三話の録音・テープ）：聴くボタン。音が出なくても説明文で遊べる */
    var lb = det.querySelector('.det-listen');
    if (lb) lb.addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se(cur.sound); });
    show('rec-present', !!recOpt.present);
  }
  UI.recordSelect = function (tab, id) { recTab = tab; recSel[tab] = id; renderRecord(); };
  function presentSelected() {
    var id = recSel[recTab];
    if (!id || !recOpt.present) return;
    H.Sound.se('decide');
    var cb = recOpt.onPresent;
    recOpt = {};
    show('record', false);
    if (cb) cb(id); else UI.emit({ type: 'present', id: id });
  }
  UI.presentSelected = presentSelected;

  /* ================= バックログ ================= */
  UI.openLog = function () {
    var l = $('log-list');
    l.innerHTML = backlog.slice(-120).map(function (b) {
      return '<div class="lg ' + (b.think ? 'think' : '') + ' ' + b.cls + '">' + (b.name ? '<b>' + esc(b.name) + '</b>' : '') + '<span>' + markupHTML(b.text) + '</span></div>';
    }).join('');
    show('backlog', true);
    l.scrollTop = l.scrollHeight;
  };

  /* ================= 画面切り替え ================= */
  UI.screen = function (name, data) {
    curScreen = name;
    doc.body.classList.toggle('ingame', name === 'game');
    ['scr-title', 'scr-chapters', 'scr-slots', 'scr-settings', 'scr-gameover', 'scr-end'].forEach(function (id) { show(id, false); });
    if (name !== 'game') { show('record', false); show('backlog', false); show('menu', false); }
    if (name === 'gameover') show('scr-gameover', true);
    if (name === 'chapterend') { $('end-no').textContent = '第' + '〇一二三四五六七八九'[data.no] + '話'; $('end-title').textContent = '「' + data.title + '」'; show('scr-end', true); }
    if (H.Screens && H.Screens.onScreen) H.Screens.onScreen(name, data);
  };
  UI.currentScreen = function () { return curScreen; };
  UI.fatal = function (e) {
    var f = $('fatal');
    f.textContent = 'エラーが発生しました：' + (e && e.message ? e.message : e);
    show(f, true);
  };

  /* ================= 入力の配線 ================= */
  UI.init = function () {
    UI.layout();
    root.addEventListener('resize', UI.layout);
    root.addEventListener('orientationchange', function () { setTimeout(UI.layout, 200); });
    function hudClick(e) {
      if (e.target.closest('button') || e.target.closest('#investlist') || e.target.closest('#examinebar')) return;
      if (doc.body.classList.contains('examining')) return;
      advanceInput();
    }
    $('stage').addEventListener('click', function (e) { if (doc.body.classList.contains('examining')) return; hudClick(e); });
    $('hud').addEventListener('click', hudClick);
    $('port-panel').addEventListener('click', function (e) { if (e.target === $('port-panel')) hudClick(e); });
    function btn(id, f) { $(id).addEventListener('click', function (e) { e.stopPropagation(); H.Sound.unlock(); f(e); }); }
    btn('btn-next', function () { H.Sound.se('cursor'); UI.emit({ type: 'next' }); });
    btn('btn-prev', function () { H.Sound.se('cursor'); UI.emit({ type: 'prev' }); });
    btn('btn-press', function () { UI.emit({ type: 'press' }); });
    btn('btn-present', function () { UI.openRecord({ present: true, prompt: 'どの証言に、何をつきつける？', profiles: true }); });
    btn('btn-cross-hint', function () { H.Sound.se('decide'); UI.emit({ type: 'hint' }); });
    btn('btn-open-present', function () { UI.openRecord({ present: true, prompt: modeOpt.prompt, profiles: modeOpt.profiles }); });
    btn('btn-present-hint', function () { H.Sound.se('decide'); UI.emit({ type: 'hint' }); });
    btn('btn-record', function () { UI.openRecord({}); });
    btn('btn-log', function () { UI.openLog(); });
    btn('btn-auto', function () { H.Sound.se('cursor'); setAuto(!autoOn); });
    btn('btn-skip', function () { H.Sound.se('cursor'); setSkip(!skipOn); });
    btn('btn-menu', function () { H.Sound.se('page'); show('menu', true); $('m-save').disabled = !H.Game.canSave(); });
    btn('tab-ev', function () { recTab = 'ev'; H.Sound.se('cursor'); renderRecord(); });
    btn('tab-pr', function () { recTab = 'pr'; H.Sound.se('cursor'); renderRecord(); });
    btn('tab-co', function () { recTab = 'co'; H.Sound.se('cursor'); renderRecord(); });
    btn('rec-close', function () { H.Sound.se('cancel'); UI.closeRecord(); });
    btn('rec-present', presentSelected);
    btn('log-close', function () { show('backlog', false); });
    ['record', 'backlog', 'menu'].forEach(function (id) {
      $(id).addEventListener('click', function (e) { if (e.target === $(id)) { if (id === 'record') UI.closeRecord(); else show(id, false); } });
    });
    $('stage').addEventListener('wheel', function (e) { if (e.deltaY < 0 && curScreen === 'game' && !modalOpen()) UI.openLog(); }, { passive: true });
    doc.addEventListener('keydown', function (e) {
      if (curScreen !== 'game') return;
      if (e.key === 'Escape') {
        if (!$('record').classList.contains('hidden')) { UI.closeRecord(); return; }
        if (!$('backlog').classList.contains('hidden')) { show('backlog', false); return; }
        if (!$('menu').classList.contains('hidden')) { show('menu', false); return; }
        $('btn-menu').click(); return;
      }
      if (modalOpen()) { if (e.key === 'Enter' && UI.recordOpen() && recOpt.present) presentSelected(); return; }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (curMode === 'present') return; advanceInput(); }
      else if (e.key === 'ArrowRight' && curMode === 'cross') UI.emit({ type: 'next' });
      else if (e.key === 'ArrowLeft' && curMode === 'cross') UI.emit({ type: 'prev' });
      else if (e.key === 'r' || e.key === 'R') UI.openRecord(curMode === 'cross' ? { present: true, prompt: 'どの証言に、何をつきつける？' } : {});
      else if (e.key === 'l' || e.key === 'L') UI.openLog();
      else if (e.key === 'a' || e.key === 'A') setAuto(!autoOn);
      else if (e.key === 's' || e.key === 'S') setSkip(!skipOn);
      else if (e.key === 'Control') setSkip(true, false);
    });
    doc.addEventListener('keyup', function (e) { if (e.key === 'Control' && skipOn) setSkip(false); });
  };

  H.UI = UI;
})(window);
