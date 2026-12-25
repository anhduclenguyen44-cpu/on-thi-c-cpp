{
  /* ---------- tiến độ: localStorage + db (đồng bộ giữa các máy) ---------- */
  const KEY = 'et2031-v1'; let P = { q: {}, ex: [] }, ref = null, saveT = 0;
  const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const merge = o => { if (!o) return; for (const k in o.q || {}) if (!P.q[k] || P.q[k].t < o.q[k].t) P.q[k] = { ok: !!o.q[k].ok, t: +o.q[k].t || 0 }; for (const x of o.ex || []) if (!P.ex.some(y => y.t === x.t)) P.ex.push({ t: +x.t || 0, s: +x.s || 0, n: +x.n || 0 }); P.ex.sort((a, b) => a.t - b.t); };
  merge(load(KEY));
  let busy = false, dirty = false;
  const push = async () => { if (!ref) return; if (busy) { dirty = true; return; } busy = true; try { await ref.set(JSON.parse(JSON.stringify(P))); } catch {} busy = false; if (dirty) { dirty = false; push(); } };
  const save = () => { keep(KEY, P); clearTimeout(saveT); saveT = setTimeout(push, 1200); };
  (async () => {
    try {
      if (!window.claude?.use) return;
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const r = db.doc('data/users/' + id + '/progress'); let first = true;
      r.onSnapshot(s => { if (s.metadata?.fromCache) return; const n = JSON.stringify(P); if (s.exists) merge(JSON.parse(JSON.stringify(s.data()))); if (first) { first = false; ref = r; push(); } if (JSON.stringify(P) !== n) { keep(KEY, P); if (route === '') home(); } });
    } catch {}
  })();

  /* ---------- dựng nội dung ---------- */
  const md = s => s.split('§').map((x, i) => i % 2 ? `<code>${esc(x)}</code>` : esc(x)).join('').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const codeBox = c => `<div class="code"><pre>${hl(c.code)}</pre>${c.out !== undefined ? `<div class="out">${esc(c.out)}</div>` : ''}</div>`;
  function blocks(list, host) {
    for (const b of list) host.append(
      b.t === 'trace' ? trace(b) : b.t === 'viz' ? VIZ[b.name]() :
      el(b.t === 'no' || b.t === 'yes' ? `<p class="${b.t}">${md(b.x)}</p>` : b.t === 'h' ? `<h3>${md(b.x)}</h3>` : b.t === 'p' ? `<p>${md(b.x)}</p>` : b.t === 'code' ? codeBox(b) :
        b.t === 'ul' ? `<ul>${b.l.map(x => `<li>${md(x)}</li>`).join('')}</ul>` :
        `<div class="scroll"><table><thead><tr>${b.r[0].map(x => `<th>${md(x)}</th>`).join('')}</tr></thead><tbody>${b.r.slice(1).map(r => `<tr>${r.map(x => `<td>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`));
  }
  // mỗi bẫy: tiêu đề, mã bên trái, "dễ nghĩ / thực ra" bên phải
  function traps(list, host) {
    let art, say;
    for (const b of list) {
      if (b.t === 'h') { art = el('<article></article>'); blocks([b], art); say = null; host.append(art); }
      else if (b.t === 'code') blocks([b], art);
      else { if (!say) { say = el(`<div class="say${art.children.length < 2 ? ' solo' : ''}"></div>`); art.append(say); } blocks([b], say); }
    }
  }
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const QS = Object.fromEntries(LESSONS.flatMap(l => l.quiz.map(q => [q.id, Object.assign(q, { les: l })])));

  // một câu hỏi. ord: thứ tự phương án (0 luôn là đáp án đúng). exam: chỉ ghi nhận, chưa chấm
  function question(q, no, { ord = mix([0, 1, 2, 3]), exam, pick = -1, graded, onpick, link } = {}) {
    const e = el(`<div class="q"><p>${no}. ${md(q.q)}</p>${q.code ? codeBox({ code: q.code }) : ''}<div class="opt">${ord.map((k, i) => `<button data-k="${k}"><span class="o">${'ABCD'[i]}</span><span class="t">${md(q.a[k])}</span></button>`).join('')}</div></div>`);
    const bs = [...e.querySelectorAll('.opt button')];
    const mark = k => {
      bs.forEach(b => { b.disabled = true; b.classList.remove('pick'); if (+b.dataset.k === 0) b.classList.add('right'); else if (+b.dataset.k === k) b.classList.add('bad'); });
      e.append(el(`<div class="why ${k === 0 ? 'y' : ''}"><b>${k === 0 ? 'Đúng.' : k < 0 ? 'Chưa trả lời.' : 'Sai.'}</b> ${md(q.why)}${link ? ` <a href="#${q.les.id}">Xem lại bài ${q.les.n}</a>` : ''}</div>`));
    };
    if (graded) mark(pick); else if (pick >= 0) bs.find(b => +b.dataset.k === pick)?.classList.add('pick');
    e.addEventListener('click', ev => {
      const b = ev.target.closest('.opt button'); if (!b || b.disabled) return; const k = +b.dataset.k;
      if (exam) { bs.forEach(x => x.classList.toggle('pick', x === b)); onpick(k); return; }
      P.q[q.id] = { ok: k === 0, t: Date.now() }; save(); mark(k); onpick?.(k);
    });
    return e;
  }

  /* ---------- các trang ---------- */
  const app = document.getElementById('app'); let route = '', tick = 0;
  const top0 = () => scrollTo({ top: 0, behavior: 'instant' });
  const wrap = (cls, h = '') => { const s = el(`<section class="${cls}"><div class="wrap">${h}</div></section>`); app.append(s); return s.firstElementChild; };
  const dots = l => `<div class="dots" role="img" aria-label="Đúng ${l.quiz.filter(q => P.q[q.id]?.ok).length} trên ${l.quiz.length} câu">${l.quiz.map(q => { const r = P.q[q.id]; return `<span class="${r ? r.ok ? 'y' : 'n' : ''}"></span>`; }).join('')}</div>`;
  const nextLes = () => LESSONS.find(l => l.quiz.some(q => !P.q[q.id])) || LESSONS[0];

  function home() {
    app.innerHTML = ''; const now = new Date(), d = Math.round((new Date(2027, 0, 11) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5), nx = nextLes(), done = Object.keys(P.q).length;
    const all = LESSONS.flatMap(l => l.quiz), ok = all.filter(q => P.q[q.id]?.ok).length;
    app.append(el(`<div class="hero"><div class="wrap"><div><p class="days">${d > 0 ? `Còn ${d} ngày đến buổi thi 11/1/2027` : d === 0 ? 'Hôm nay thi. Bình tĩnh, đọc kỹ từng dòng.' : 'Buổi thi 11/1/2027 đã qua'}</p><h1>Ôn thi Kỹ thuật lập trình C/C++</h1><p>${LESSONS.length} bài theo slide môn học. Mỗi bài có lý thuyết, phần phải nắm vững, bẫy đi thi, phần nâng cao và 12 câu quiz. Bên cạnh là câu 3 của đề 20241, bấm từng bước để xem vì sao hai số không đổi chỗ.</p><div class="row"><a class="btn main" href="#${nx.id}">${done ? 'Học tiếp' : 'Bắt đầu'}: bài ${nx.n}</a><a class="btn" href="#thi-thu">Thi thử 40 câu</a></div></div><div class="hv"></div></div></div>`));
    app.querySelector('.hv').append(trace(LESSONS.find(l => l.id === 'ham').secs.basic.find(b => b.t === 'trace'), 1));
    const w = el('<div class="wrap"></div>'); app.append(w);
    w.append(el(`<div class="key"><span><b>${ok}</b> / ${all.length} câu đã làm đúng</span><span><span class="dots"><span></span></span>chưa làm</span><span><span class="dots"><span class="y"></span></span>đúng</span><span><span class="dots"><span class="n"></span></span>sai, cần ôn lại</span></div>`));
    const parts = [...new Set(LESSONS.map(l => l.part))];
    w.append(el(`<div class="parts" style="padding-top:22px">${parts.map(p => `<div><h2>${esc(p)}</h2>${LESSONS.filter(l => l.part === p).map(l => `<a class="les" href="#${l.id}"><i>${l.n}</i><b>${esc(l.title)}</b>${dots(l)}</a>`).join('')}</div>`).join('')}</div>`));
  }
  function lesson(l) {
    app.innerHTML = '';
    app.append(el(`<div class="head"><div class="wrap"><small>Bài ${l.n}. ${esc(l.part)}. Nguồn: ${esc(l.src)}</small><h1>${esc(l.title)}</h1><p>${md(l.lead)}</p><div class="jump">${[['basic', 'Lý thuyết'], ['must', 'Cần nắm vững'], ['trap', 'Bẫy đi thi'], ['adv', 'Nâng cao'], ['quiz', 'Quiz']].map(([k, t]) => `<button class="btn" data-j="${k}">${t}</button>`).join('')}</div></div></div>`));
    for (const [k, t] of [['basic', 'Lý thuyết'], ['must', 'Lý thuyết cần nắm vững'], ['trap', 'Bẫy đi thi'], ['adv', 'Lý thuyết nâng cao']]) { const w = wrap(k, `<h2>${t}</h2><div class="col" style="margin-top:16px"></div>`); w.parentNode.id = 's-' + k; (k === 'trap' ? traps : blocks)(l.secs[k], w.lastElementChild); }
    const w = wrap('quiz', '<h2>Quiz kiểm tra</h2><p class="sc"></p><div class="col"></div><div class="row" style="margin-top:22px"></div>'); w.parentNode.id = 's-quiz';
    const col = w.querySelector('.col'), sc = w.querySelector('.sc');
    const start = () => { let a = 0, r = 0; const n = l.quiz.length, t = () => sc.textContent = a ? `Đã làm ${a} / ${n}, đúng ${r}.${a === n ? r === n ? ' Trọn vẹn, sang bài tiếp theo được rồi.' : r >= n * .75 ? ' Khá tốt. Đọc lại giải thích ở câu sai.' : ' Nên đọc lại phần cần nắm vững rồi làm lại.' : ''}` : 'Chọn đáp án để xem ngay đúng sai và giải thích. Thứ tự phương án đổi sau mỗi lần làm.'; col.innerHTML = ''; l.quiz.forEach((q, i) => col.append(question(q, i + 1, { onpick: k => { a++; if (k === 0) r++; t(); } }))); t(); };
    start(); const pv = LESSONS[l.n - 2], nx = LESSONS[l.n];
    w.querySelector('.row').innerHTML = `<button class="btn" id="redo">Làm lại quiz</button>${pv ? `<a class="btn" href="#${pv.id}">Bài ${pv.n}</a>` : ''}${nx ? `<a class="btn main" href="#${nx.id}">Bài ${nx.n}: ${esc(nx.title)}</a>` : '<a class="btn main" href="#thi-thu">Thi thử 40 câu</a>'}`;
    w.querySelector('#redo').onclick = () => { start(); w.scrollIntoView(); };
    app.querySelector('.jump').onclick = e => { const j = e.target.dataset.j; if (j) document.getElementById('s-' + j).scrollIntoView(); };
  }
  function notes() {
    app.innerHTML = ''; app.append(el(`<div class="head"><div class="wrap"><h1>Sổ tay cần nắm vững</h1><p>Gom phần quan trọng nhất của ${LESSONS.length} bài vào một trang, để đọc lướt lại vào những ngày cuối.</p><div class="jump">${LESSONS.map(l => `<button class="btn" data-n="${l.n}" title="${esc(l.title)}">${l.n}</button>`).join('')}</div></div></div>`));
    for (const l of LESSONS) { const w = wrap(l.n % 2 ? '' : 'must', `<h2>${l.n}. ${esc(l.title)}</h2><div class="col" style="margin-top:14px"></div><a href="#${l.id}">Mở bài đầy đủ</a>`); w.parentNode.id = 'n' + l.n; blocks(l.secs.must.filter(b => b.t !== 'trace' && b.t !== 'viz'), w.children[1]); }
    app.querySelector('.jump').onclick = e => { const n = e.target.dataset.n; if (n) document.getElementById('n' + n).scrollIntoView(); };
  }
  function trapPage() {
    const n = LESSONS.reduce((s, l) => s + l.secs.trap.filter(b => b.t === 'h').length, 0);
    app.innerHTML = ''; app.append(el(`<div class="head"><div class="wrap"><h1>Bẫy đi thi</h1><p>${n} chỗ dễ bị đánh lừa, gom từ ${LESSONS.length} bài. Che phần "Thực ra", tự đoán kết quả đoạn code rồi mới đọc.</p><div class="jump">${LESSONS.map(l => `<button class="btn" data-n="${l.n}" title="${esc(l.title)}">${l.n}</button>`).join('')}</div></div></div>`));
    for (const l of LESSONS) { const w = wrap('trap', `<h2>${l.n}. ${esc(l.title)}</h2><div class="col"></div><p style="margin:16px 0 0"><a class="btn" href="#${l.id}">Mở bài và làm quiz</a></p>`); w.parentNode.id = 'n' + l.n; traps(l.secs.trap, w.children[1]); }
    app.querySelector('.jump').onclick = e => { const n = e.target.dataset.n; if (n) document.getElementById('n' + n).scrollIntoView(); };
  }
  function review() {
    app.innerHTML = ''; const bad = LESSONS.flatMap(l => l.quiz).filter(q => P.q[q.id] && !P.q[q.id].ok);
    app.append(el(`<div class="head"><div class="wrap"><h1>Ôn câu sai</h1><p>${bad.length ? `Bạn còn ${bad.length} câu làm sai ở lần gần nhất. Làm đúng thì câu đó ra khỏi danh sách này.` : 'Chưa có câu sai nào. Câu bạn làm sai trong quiz và thi thử sẽ tự gom về đây.'}</p></div></div>`));
    const w = wrap('', '<div class="col"></div>'); if (bad.length) bad.forEach((q, i) => w.firstElementChild.append(question(q, i + 1, { link: true }))); else w.append(el(`<a class="btn main" href="#${nextLes().id}">Học bài ${nextLes().n}</a>`));
  }
  const EK = 'et2031-exam', TIME = 75 * 60e3;
  function exam() {
    app.innerHTML = ''; clearInterval(tick); const X = load(EK);
    if (!X || !X.q?.every(x => QS[x.id])) {
      app.append(el(`<div class="head"><div class="wrap"><h1>Thi thử 40 câu, 75 phút</h1><p>Đúng khuôn đề cuối kỳ 20241: trắc nghiệm, phần lớn hỏi kết quả in ra màn hình. Mỗi lượt rút ngẫu nhiên 2 câu từ mỗi bài. Nên làm bằng giấy bút, không chạy thử code.</p><div class="row" style="margin-top:20px"><button class="btn main">Bắt đầu làm bài</button></div></div></div>`));
      app.querySelector('.btn').onclick = () => { keep(EK, { t: Date.now(), q: mix(LESSONS.flatMap(l => mix(l.quiz).slice(0, 2))).map(q => ({ id: q.id, ord: mix([0, 1, 2, 3]), pick: -1 })) }); exam(); top0(); };
      if (P.ex.length) wrap('', `<h2>Các lần thi trước</h2><div class="col" style="margin-top:14px">${P.ex.slice(-10).reverse().map(x => `<div class="les" style="grid-template-columns:150px minmax(0,1fr) 70px"><span>${new Date(x.t).toLocaleDateString('vi-VN')}</span><span style="background:var(--pk);height:18px;border-radius:3px"><span style="display:block;height:100%;border-radius:3px;background:var(--mg);width:${x.s / x.n * 100}%"></span></span><b>${x.s} / ${x.n}</b></div>`).join('')}</div>`);
      return;
    }
    const n = X.q.length;
    if (X.end) {
      const s = X.q.filter(x => x.pick === 0).length, by = {}; X.q.forEach(x => { if (x.pick !== 0) { const l = QS[x.id].les; by[l.n] = (by[l.n] || 0) + 1; } });
      app.append(el(`<div class="head"><div class="wrap"><p class="score" style="margin:0 0 10px">${s} / ${n}</p><h1>${(s / n * 10).toFixed(1).replace('.', ',')} điểm trên thang 10</h1><p>${s === n ? 'Không sai câu nào.' : 'Nên xem lại: ' + Object.keys(by).sort((a, b) => by[b] - by[a] || a - b).slice(0, 6).map(k => `<a href="#${LESSONS[k - 1].id}">bài ${k}</a>${by[k] > 1 ? ' (sai cả 2)' : ''}`).join(', ') + '.'}</p><div class="row" style="margin-top:20px"><button class="btn main">Làm đề khác</button></div></div></div>`));
      app.querySelector('.btn').onclick = () => { keep(EK, null); exam(); top0(); };
      const w = wrap('', '<div class="col"></div>'); X.q.forEach((x, i) => w.firstElementChild.append(question(QS[x.id], i + 1, { ord: x.ord, pick: x.pick, graded: true, link: true }))); return;
    }
    app.append(el('<div class="head"><div class="wrap"><h1>Đề thi thử</h1><p>Bạn đổi đáp án thoải mái trước khi nộp. Rời trang rồi quay lại trên cùng máy này, bài làm vẫn còn và đồng hồ vẫn chạy.</p></div></div>'));
    const w = wrap('', '<div class="col"></div>'), bar = el('<div class="bar"><div class="wrap"><b></b><span></span><button class="btn">Nộp bài</button></div></div>'); app.append(bar);
    const cnt = () => bar.querySelector('span').textContent = `Đã chọn ${X.q.filter(x => x.pick >= 0).length} / ${n}`;
    let sure = false; const bt = bar.querySelector('button');
    const finish = () => { clearInterval(tick); X.end = Date.now(); keep(EK, X); X.q.forEach(x => { if (x.pick >= 0) P.q[x.id] = { ok: x.pick === 0, t: X.end }; }); P.ex.push({ t: X.end, s: X.q.filter(x => x.pick === 0).length, n }); save(); exam(); top0(); };
    X.q.forEach((x, i) => w.firstElementChild.append(question(QS[x.id], i + 1, { ord: x.ord, pick: x.pick, exam: true, onpick: k => { x.pick = k; keep(EK, X); cnt(); sure = false; bt.textContent = 'Nộp bài'; } })));
    bt.onclick = () => { const left = X.q.filter(x => x.pick < 0).length; if (left && !sure) { sure = true; bt.textContent = `Còn ${left} câu trống, vẫn nộp`; return; } finish(); };
    const clock = () => { const r = X.t + TIME - Date.now(); if (r <= 0) return finish(); bar.querySelector('b').textContent = `${Math.floor(r / 6e4)}:${String(Math.floor(r / 1e3) % 60).padStart(2, '0')}`; }; cnt(); tick = setInterval(clock, 1000); clock();
  }
  function go() {
    clearInterval(tick); route = location.hash.slice(1); const l = LESSONS.find(x => x.id === route);
    if (l) lesson(l); else if (route === 'so-tay') notes(); else if (route === 'bay-thi') trapPage(); else if (route === 'cau-sai') review(); else if (route === 'thi-thu') exam(); else { route = ''; home(); }
    document.querySelectorAll('header a + a').forEach(a => a.getAttribute('href').slice(1) === (route || 'bai-hoc') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    top0();
  }
  addEventListener('hashchange', go); go();
}
