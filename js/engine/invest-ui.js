/* invest-ui.js — 探偵パートの画面（調べる／移動／話す／つきつける／相談）
 *  ・PC：背景の上で虫眼鏡カーソル。ホットスポットに重なるとカーソルが変わり、レンズが光る。クリックで調べる。
 *  ・タッチ：タップした場所にマーカー → 「ここを調べる」かマーカーをもう一度タップで決定。
 *  ・?debug=1：ホットスポットの範囲と名前を常に表示し、カーソル位置の座標（%）を出す。
 */
(function (root) {
  'use strict';
  var H = root.HANSHO, UI = H.UI, doc = root.document;
  var $ = UI.$, el = UI.el, esc = UI.esc;
  var view = null, sub = 'menu', marker = null;

  function show(id, on) { $(id).classList.toggle('hidden', !on); }

  /* ---------- 当たり判定（矩形 or 多角形、割合座標。重なったら面積の小さい方を優先） ---------- */
  function inPoly(x, y, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }
  function area(h) {
    if (h.rect) return h.rect[2] * h.rect[3];
    var a = 0, p = h.poly;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) a += (p[j][0] + p[i][0]) * (p[j][1] - p[i][1]);
    return Math.abs(a / 2);
  }
  function center(h) {
    if (h.rect) return [h.rect[0] + h.rect[2] / 2, h.rect[1] + h.rect[3] / 2];
    var sx = 0, sy = 0; h.poly.forEach(function (p) { sx += p[0]; sy += p[1]; });
    return [sx / h.poly.length, sy / h.poly.length];
  }
  function hitTest(x, y, list) {
    var best = null, ba = Infinity;
    (list || []).forEach(function (h) {
      var hit = h.rect ? (x >= h.rect[0] && x <= h.rect[0] + h.rect[2] && y >= h.rect[1] && y <= h.rect[1] + h.rect[3]) : inPoly(x, y, h.poly);
      if (hit) { var a = area(h); if (a < ba) { ba = a; best = h; } }
    });
    return best;
  }
  H.hitTest = hitTest; H.hsCenter = center;

  function pct(e) {
    var r = $('stage').getBoundingClientRect();
    return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100];
  }

  /* ---------- 表示 ---------- */
  function renderHotspots() {
    var layer = $('hotspots');
    layer.querySelectorAll('.hs-check,.hs-dbg').forEach(function (n) { n.remove(); });
    if (!view) return;
    view.hotspots.forEach(function (h) {
      if (h.checked) {
        var c = center(h), m = el('div', 'hs-check', '✓');
        m.style.left = c[0] + '%'; m.style.top = c[1] + '%';
        layer.appendChild(m);
      }
      if (UI.debug) {
        var d;
        if (h.rect) {
          d = el('div', 'hs-dbg', '<span>' + esc(h.id) + '</span>');
          d.style.left = h.rect[0] + '%'; d.style.top = h.rect[1] + '%'; d.style.width = h.rect[2] + '%'; d.style.height = h.rect[3] + '%';
        } else {
          d = el('div', 'hs-dbg poly');
          d.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="' + h.poly.map(function (p) { return p.join(','); }).join(' ') + '"/></svg><span style="left:' + center(h)[0] + '%;top:' + center(h)[1] + '%">' + esc(h.id) + '</span>';
        }
        layer.appendChild(d);
      }
    });
  }
  function setSub(s) {
    var wasExam = doc.body.classList.contains('examining');
    sub = s;
    var inv = !!view;
    doc.body.classList.toggle('examining', inv && s === 'examine');
    var was = doc.body.classList.contains('investing');
    doc.body.classList.toggle('investing', inv);
    if (was !== inv && UI.layoutMode() === 'port') UI.layout();
    show('investbar', inv && s === 'menu');
    show('examinebar', inv && s === 'examine');
    show('investlist', inv && (s === 'move' || s === 'talk'));
    show('hotspots', inv && (s === 'examine' || UI.debug));
    show('textbox', !inv || s === 'none');
    hideMarker();
    if (inv && s === 'examine' && !wasExam) UI.pan = 0.5;
    if (UI.layoutMode() === 'port' && wasExam !== (inv && s === 'examine')) UI.layout();
    if (inv && s === 'examine') { renderHotspots(); }
    var lens = $('hs-lens'); lens.className = '';
  }
  function hideMarker() { marker = null; $('hs-marker').classList.add('hidden'); $('examinebar').querySelector('.go').classList.add('hidden'); $('examinebar').querySelector('.msg').textContent = '気になるところを調べる'; }

  UI.invest = function (v) {
    view = v;
    var ln = $('locname');
    if (!v) { setSub('none'); show('textbox', true); ln.classList.add('hidden'); var was = doc.body.classList.contains('investing'); doc.body.classList.remove('investing', 'examining'); show('hotspots', false); if (was && UI.layoutMode() === 'port') UI.layout(); return; }
    ln.textContent = v.locName; ln.classList.remove('hidden');
    UI.clearText();
    var bar = $('investbar');
    bar.querySelector('[data-act="talk"]').disabled = !v.person || !v.topics.length;
    bar.querySelector('[data-act="present"]').disabled = !v.canPresent;
    bar.querySelector('[data-act="talk"]').classList.toggle('new', v.topics.some(function (t) { return t.isNew; }));
    bar.querySelector('[data-act="move"]').classList.toggle('new', v.moves.some(function (m) { return m.isNew || m.isExit; }));
    bar.querySelector('[data-act="move"]').classList.toggle('exit', v.moves.some(function (m) { return m.isExit; }));
    bar.querySelector('[data-act="examine"]').classList.toggle('new', v.hotspots.some(function (h) { return !h.checked; }));
    setSub('menu');
    renderHotspots();
  };
  UI.investView = function () { return view; };
  UI.investSub = function () { return sub; };
  UI.locName = function (name) {
    var ln = $('locname');
    ln.textContent = name; ln.classList.remove('hidden');
    ln.classList.remove('pop'); void ln.offsetWidth; ln.classList.add('pop');
    H.Sound.se('steps');
    return UI.sleep(700);
  };

  function openList(kind) {
    var box = $('investlist'), items = box.querySelector('.items');
    box.querySelector('.ttl').textContent = kind === 'move' ? '移動先' : (view.person + 'と話す');
    items.innerHTML = '';
    var list = kind === 'move' ? view.moves : view.topics;
    list.forEach(function (it) {
      var b = el('button', 'li' + (it.isNew ? ' new' : '') + (it.isExit ? ' exit' : ''), '<span>' + esc(it.name || it.title) + '</span>');
      b.dataset.id = it.id;
      b.addEventListener('click', function (e) {
        e.stopPropagation(); H.Sound.se('decide');
        UI.emit({ type: kind === 'move' ? 'move' : 'talk', id: it.id });
      });
      items.appendChild(b);
    });
    setSub(kind);
  }

  function act(a) {
    if (!view) return;
    H.Sound.unlock();
    if (a === 'examine') { H.Sound.se('decide'); setSub('examine'); }
    else if (a === 'move' || a === 'talk') { H.Sound.se('decide'); openList(a); }
    else if (a === 'present') {
      H.Sound.se('decide');
      UI.openRecord({ present: true, prompt: view.person + 'に、何を見せる？', profiles: true,
        onPresent: function (id) { UI.emit({ type: 'present', id: id }); } });
    } else if (a === 'hint') { H.Sound.se('decide'); UI.emit({ type: 'hint' }); }
  }
  UI.investAct = act;

  function examineAt(x, y) {
    if (!view || sub !== 'examine') return;
    var h = hitTest(x, y, view.hotspots);
    H.Sound.se('decide');
    if (h) UI.emit({ type: 'hotspot', id: h.id });
    else UI.emit({ type: 'miss', x: x, y: y });
  }
  UI.examineAt = examineAt;

  function setMarker(x, y) {
    var h = hitTest(x, y, view.hotspots);
    marker = { x: x, y: y };
    var m = $('hs-marker');
    m.style.left = x + '%'; m.style.top = y + '%';
    m.className = h ? 'on' : '';
    var bar = $('examinebar');
    bar.querySelector('.go').classList.remove('hidden');
    bar.querySelector('.msg').textContent = h ? (h.checked ? '調べた場所' : '何かありそうだ') : 'ここを調べる？';
    H.Sound.se('cursor');
  }

  function init() {
    var stage = $('stage'), lens = $('hs-lens');
    var lastPointer = 'mouse';
    stage.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType || 'mouse'; }, true);
    stage.addEventListener('pointermove', function (e) {
      if (!view || sub !== 'examine' || e.pointerType === 'touch') return;
      var p = pct(e);
      var h = hitTest(p[0], p[1], view.hotspots);
      lens.className = h ? 'on' + (h.checked ? ' done' : '') : '';
      stage.classList.toggle('hs-hover', !!h);
      if (UI.debug) { $('examinebar').querySelector('.msg').textContent = 'x ' + p[0].toFixed(1) + '%  y ' + p[1].toFixed(1) + '%' + (h ? '  → ' + h.id : ''); }
    });
    // 縦画面の「調べる」：横ドラッグでパン（しきい値を超えたらドラッグ扱いにして、タップ＝印を置く と区別する）
    var drag = null, suppressUntil = 0, DRAG_PX = 10;
    stage.addEventListener('pointerdown', function (e) {
      if (!view || sub !== 'examine' || UI.layoutMode() !== 'port' || !(UI.panMax > 0)) return;
      drag = { x: e.clientX, y: e.clientY, pan: UI.pan, moved: false, id: e.pointerId };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > DRAG_PX && Math.abs(dx) > Math.abs(e.clientY - drag.y)) drag.moved = true;
      if (drag.moved) { UI.setPan(drag.pan - dx / UI.panMax); e.preventDefault(); }
    });
    function endDrag(e) { if (!drag) return; if (drag.moved) suppressUntil = Date.now() + 250; drag = null; }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    $('pan-l').addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('cursor'); UI.panBy(-root.innerWidth * 0.6); });
    $('pan-r').addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('cursor'); UI.panBy(root.innerWidth * 0.6); });
    stage.addEventListener('click', function (e) {
      if (!view || sub !== 'examine') return;
      e.stopPropagation();
      if (Date.now() < suppressUntil) return;
      var p = pct(e);
      var coarse = lastPointer === 'touch' || lastPointer === 'pen';
      if (!coarse) { examineAt(p[0], p[1]); return; }
      if (marker && Math.abs(marker.x - p[0]) < 6 && Math.abs(marker.y - p[1]) < 8) { examineAt(marker.x, marker.y); return; }
      setMarker(p[0], p[1]);
    }, true);
    $('investbar').querySelectorAll('.ib').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); act(b.dataset.act); });
    });
    $('examinebar').querySelector('.back').addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('cancel'); setSub('menu'); });
    $('examinebar').querySelector('.go').addEventListener('click', function (e) { e.stopPropagation(); if (marker) examineAt(marker.x, marker.y); });
    $('investlist').querySelector('.back').addEventListener('click', function (e) { e.stopPropagation(); H.Sound.se('cancel'); setSub('menu'); });
  }
  UI.investInit = init;
})(window);
