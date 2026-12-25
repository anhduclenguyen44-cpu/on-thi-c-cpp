// Mô phỏng: bộ chạy từng dòng lệnh (trace) và các công cụ tương tác nhỏ
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const KW = 'auto|bool|break|case|catch|char|class|const|continue|default|delete|do|double|else|enum|extern|false|float|for|friend|if|inline|int|long|namespace|new|noexcept|operator|override|private|protected|public|return|short|sizeof|static|string|struct|switch|template|this|throw|true|try|typedef|union|unsigned|using|vector|virtual|void|while|NULL';
const RX = new RegExp('(//[^\\n]*|/\\*[\\s\\S]*?\\*/)|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|(^[ \\t]*#\\w+)|\\b(' + KW + ')\\b', 'gm');
const hl = s => { let o = '', p = 0; s.replace(RX, (m, c, t, d, k, i) => { o += esc(s.slice(p, i)) + `<span class="${c ? 'c' : t ? 's' : d ? 'd' : 'k'}">${esc(m)}</span>`; p = i + m.length; }); return o + esc(s.slice(p)); };
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };

/* ---------- vẽ bộ nhớ ---------- */
function cellHTML(key, raw, prev, extra = '') {
  const v = raw.trim(); let c = 'bx', t = v;
  if (v.startsWith('->')) { c += ' ptr'; t = '●'; }
  else if (v.startsWith('@')) { c += ' ref'; t = 'là ' + v.slice(1); }
  else if (v === '†') { c += ' gone'; t = 'đã hủy'; }
  else if (v === '??') t = 'rác';
  if (prev && prev[key] !== v) c += ' new';
  return `<div class="${c}" data-k="${esc(key)}" data-v="${esc(v)}" ${extra}>${esc(t)}</div>`;
}
function memHTML(mem, prev, vals) {
  return mem.split(/\s*#\s*/).map(f => {
    const m = f.match(/^(.*?):(?:\s+|$)([\s\S]*)$/); if (!m) return '';
    const vars = m[2].split(/;\s*/).filter(x => x.trim()).map(v => {
      const e = v.indexOf('='), n = v.slice(0, e).trim(), x = v.slice(e + 1).trim(), key = m[1] + '.' + n;
      const put = (k, r) => { vals[k] = r.trim(); return cellHTML(k, r, prev); };
      let h;
      if (x[0] === '[') h = `<div class="arr" data-k="${esc(key)}">` + x.slice(1, -1).split(',').map((r, i) => `<div class="cell">${put(key + '[' + i + ']', r)}<small>${i}</small></div>`).join('') + '</div>';
      else if (x === '{}') h = `<div class="bx" data-k="${esc(key)}">đối tượng</div>`;
      else if (x[0] === '{') h = `<div class="arr" data-k="${esc(key)}">` + x.slice(1, -1).split(',').map(r => { const j = r.indexOf(':'); return `<div class="cell">${put(key + '.' + r.slice(0, j), r.slice(j + 1))}<small>${esc(r.slice(0, j))}</small></div>`; }).join('') + '</div>';
      else h = put(key, x);
      return `<div class="v"><span class="nm">${esc(n)}</span>${h}</div>`;
    }).join('');
    return `<div class="fr"><em>${esc(m[1])}</em><div>${vars}</div></div>`;
  }).join('');
}
function arrows(box) {
  const old = box.querySelector('svg'); if (old) old.remove();
  const B = box.getBoundingClientRect(), all = [...box.querySelectorAll('[data-k]')]; let p = '', cnt = {};
  for (const s of all) {
    const v = s.dataset.v || ''; if (!v.startsWith('->')) continue;
    const t = v.slice(2), to = all.find(e => e.dataset.k === t) || all.find(e => e.dataset.k.endsWith('.' + t)); if (!to) continue;
    const a = s.getBoundingClientRect(), b = to.getBoundingClientRect(), k = cnt[t] = (cnt[t] || 0) + 1;
    const x1 = a.left + a.width / 2 - B.left, x2 = Math.min(b.left + b.width - 8, b.left + b.width / 2 + (k - 1) * 11) - B.left;
    let d;
    if (Math.abs(a.top - b.top) < 26) { const y1 = a.bottom - B.top, y2 = b.bottom - B.top + 2, q = Math.max(y1, y2) + 17 + k * 5; d = `M${x1} ${y1 - 12}V${y1}C${x1} ${q} ${x2} ${q} ${x2} ${y2}`; }
    else { const dn = b.top > a.top, y1 = (dn ? a.bottom - 12 : a.top + 12) - B.top, y2 = (dn ? b.top - 2 : b.bottom + 2) - B.top, m = (y1 + y2) / 2; d = `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`; }
    p += `<path d="${d}" fill="none" stroke="var(--pen)" stroke-width="2.2" marker-end="url(#mui)"/>`;
  }
  if (p) box.insertAdjacentHTML('beforeend', `<svg aria-hidden="true"><defs><marker id="mui" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--pen)"/></marker></defs>${p}</svg>`);
}
function trace(t, start = 0) {
  const n = t.steps.length;
  const e = el(`<div class="viz" tabindex="-1"><h4>${esc(t.title)}</h4><div class="tr"><div class="src"><pre>${hl(t.code).split('\n').map((l, i) => `<div data-n="${i + 1}">${l || ' '}</div>`).join('')}</pre></div>
  <div><div class="mem"></div></div></div><div class="note" aria-live="polite"></div><div class="con"></div>
  <div class="ctl"><button class="btn" data-a="0">Lùi</button><button class="btn main" data-a="1">Bước tiếp</button><button class="btn" data-a="p">Tự chạy</button><button class="btn" data-a="r">Về đầu</button><span></span></div></div>`);
  const mem = e.querySelector('.mem'), src = e.querySelectorAll('.src pre>div'), note = e.querySelector('.note'), con = e.querySelector('.con'), btn = a => e.querySelector(`[data-a="${a}"]`);
  let i = start, timer = null, w = 0;
  const stop = () => { clearInterval(timer); timer = null; btn('p').textContent = 'Tự chạy'; };
  function show() {
    const s = t.steps[i], pv = {}, now = {}; if (i) memHTML(t.steps[i - 1].mem, null, pv);
    mem.innerHTML = memHTML(s.mem, i ? pv : null, now); arrows(mem);
    src.forEach((d, j) => d.classList.toggle('on', j + 1 === s.ln));
    const on = src[s.ln - 1], sc = on.closest('.src'); if (sc.scrollHeight > sc.clientHeight) sc.scrollTop = on.offsetTop - 60;
    note.textContent = s.note; con.textContent = t.steps.slice(0, i + 1).map(x => x.out).join('');
    btn('0').disabled = !i; btn('1').disabled = i === n - 1; e.querySelector('.ctl span').textContent = `Bước ${i + 1} / ${n}`;
    if (i === n - 1) stop();
  }
  const go = d => { i = Math.max(0, Math.min(n - 1, i + d)); show(); };
  e.addEventListener('click', ev => { const a = ev.target.dataset.a; if (a === undefined) return;
    if (a === 'p') { if (timer) return stop(); if (i === n - 1) i = -1; go(1); btn('p').textContent = 'Dừng'; timer = setInterval(() => e.isConnected ? go(1) : stop(), 2600); return; }
    stop(); if (a === 'r') { i = 0; show(); } else go(a === '1' ? 1 : -1); });
  e.addEventListener('keydown', ev => { const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (d) { ev.preventDefault(); stop(); go(d); } });
  const ro = new ResizeObserver(() => { const nw = mem.clientWidth; if (!nw || nw === w) return; w = nw; mem.style.minHeight = 0; let h = 0; for (const s of t.steps) { mem.innerHTML = memHTML(s.mem, null, {}); h = Math.max(h, mem.offsetHeight); } mem.style.minHeight = h + 'px'; show(); });
  show(); ro.observe(mem); return e;
}

/* ---------- công cụ tương tác ---------- */
const box = (title, inner) => el(`<div class="viz"><h4>${title}</h4><div class="in">${inner}</div></div>`);
const bin = (v, n = 8) => (v >>> 0).toString(2).padStart(n, '0').slice(-n);
const hex = v => '0x' + (v & 255).toString(16).toUpperCase().padStart(2, '0');
const bitBtns = (v, k) => `<div class="bits">${[...bin(v)].map((b, i) => `<button data-b="${k},${7 - i}" class="${b === '1' ? 'on' : ''}" aria-label="bit ${7 - i} bằng ${b}">${b}</button>`).join('')}</div>`;
const VIZ = {
  overflow() {
    const e = box('Một dãy 8 bit, hai cách đọc. Bấm vào từng bit để đổi', '<div class="z"></div><div class="row" style="margin-top:12px"><button class="btn" data-d="1">Cộng 1</button><button class="btn" data-d="-1">Trừ 1</button></div><p class="big"></p>'); let v = 127;
    const d = () => { const s = v > 127 ? v - 256 : v; e.querySelector('.z').innerHTML = bitBtns(v, 0); e.querySelector('.big').innerHTML = `<code>unsigned char</code> đọc là <b>${v}</b><br><code>char</code> (có dấu) đọc là <b>${s}</b>${v > 127 ? `, vì bit đầu là 1 nên trừ đi 256` : ''}<br><span style="font-size:15px;color:var(--soft)">${v === 128 ? '127 + 1 thành −128: số có dấu 8 bit đã tràn.' : v === 0 ? 'Đây cũng là nơi 255 + 1 quay về.' : 'Thử cộng 1 từ 127, rồi thử tới 255.'}</span>`; };
    e.addEventListener('click', x => { const b = x.target.dataset; if (b.b) v ^= 1 << b.b.split(',')[1]; else if (b.d) v = (v + +b.d) & 255; else return; d(); }); d(); return e;
  },
  print() {
    const L = [['%d', 42], ['%5d', 42], ['%-5d', 42], ['%05d', 42], ['%x', 255], ['%o', 8], ['%c', 65], ['%.2f', 3.14159], ['%8.3f', 3.14159], ['%f', 2.5], ['%-8.1f', 2.75]];
    const out = { '%d': '42', '%5d': '   42', '%-5d': '42   ', '%05d': '00042', '%x': 'ff', '%o': '10', '%c': 'A', '%.2f': '3.14', '%8.3f': '   3.142', '%f': '2.500000', '%-8.1f': '2.8     ' };
    const e = box('printf in ra từng cột như thế nào', `<div class="row"><label for="pf">Định dạng và giá trị</label><select id="pf">${L.map(([f, v]) => `<option value="${f}">printf("${f}", ${v})</option>`).join('')}</select></div><div class="grid" style="margin-top:16px"></div><p class="big"></p>`);
    const why = { '%d': 'In vừa đủ chữ số.', '%5d': 'Tối thiểu 5 cột, căn phải nên thêm khoảng trắng bên trái.', '%-5d': 'Dấu trừ: căn trái.', '%05d': 'Điền số 0 vào chỗ trống bên trái.', '%x': '255 trong hệ 16.', '%o': '8 trong hệ 8.', '%c': 'In ký tự có mã 65.', '%.2f': 'Hai chữ số thập phân, có làm tròn.', '%8.3f': 'Rộng 8 cột tính cả dấu chấm, 3 chữ số thập phân, làm tròn 3.14159 thành 3.142.', '%f': 'Mặc định luôn 6 chữ số thập phân.', '%-8.1f': 'Căn trái trong 8 cột, 1 chữ số thập phân.' };
    const s = e.querySelector('select'), d = () => { e.querySelector('.grid').innerHTML = [...out[s.value]].map(c => `<span class="${c === ' ' ? 'pad' : ''}">${c === ' ' ? '␣' : c}</span>`).join(''); e.querySelector('.big').textContent = why[s.value]; };
    s.value = '%8.3f'; s.onchange = d; d(); return e;
  },
  bits() {
    let a = 12, b = 10; const e = box('Bàn tính bit. Bấm từng bit hoặc đổi toán tử', `<div class="row"><label for="bop">Toán tử</label><select id="bop"><option value="&">a & b</option><option value="|">a | b</option><option value="^">a ^ b</option><option value="~">~a (8 bit)</option><option value="<<">a << 1</option><option value=">>">a >> 1</option></select></div><div class="z"></div>`);
    const s = e.querySelector('select'), d = () => { const o = s.value, one = '~<<>>'.includes(o), r = ({ '&': a & b, '|': a | b, '^': a ^ b, '~': ~a, '<<': a << 1, '>>': a >> 1 })[o], rr = r & 255, val = v => `<code>${v}</code> <code>${hex(v)}</code>`;
      e.querySelector('.z').innerHTML = `<div class="br"><b>a</b>${bitBtns(a, 'a')}<span>${val(a)}</span></div>` + (one ? '' : `<div class="br"><b>b</b>${bitBtns(b, 'b')}<span>${val(b)}</span></div>`) + `<div class="br"><b>Kết quả</b><div class="bits">${[...bin(rr)].map(x => `<span class="${x === '1' ? 'on' : ''}">${x}</span>`).join('')}</div><span>${o === '~' ? `<code>~${a}</code> kiểu int là <code>${r}</code>` : o === '<<' ? `int: <code>${r}</code>${r > 255 ? ', nếu chỉ giữ 8 bit thì còn <code>' + rr + '</code>' : ''}` : val(rr)}</span></div>`; };
    e.addEventListener('click', x => { const q = x.target.dataset.b; if (!q) return; const [k, i] = q.split(','); if (k === 'a') a ^= 1 << i; else b ^= 1 << i; d(); }); s.onchange = d; d(); return e;
  },
  row() {
    let i = 1, j = 2; const N = 4, e = box('int m[3][4]: bấm một phần tử để thấy nó nằm ở đâu trong bộ nhớ', '<p><b>Ta hình dung</b></p><div class="z" style="display:grid;gap:5px"></div><p style="margin-top:16px"><b>Bộ nhớ thật: một dãy liền nhau</b></p><div class="grid y"></div><p class="big"></p>');
    const d = () => { e.querySelector('.z').innerHTML = [0, 1, 2].map(r => `<div class="grid">${[0, 1, 2, 3].map(c => `<button data-i="${r}" data-j="${c}" class="${r === i && c === j ? 'hot' : ''}">${r},${c}</button>`).join('')}</div>`).join(''); e.querySelector('.y').innerHTML = Array.from({ length: 12 }, (_, k) => `<span class="${k === i * N + j ? 'hot' : Math.floor(k / N) === i ? '' : 'dim'}">${Math.floor(k / N)},${k % N}</span>`).join(''); e.querySelector('.big').innerHTML = `<code>m[${i}][${j}]</code> là phần tử thứ ${i} × 4 + ${j} = <b>${i * N + j}</b>, cách đầu mảng <b>${(i * N + j) * 4}</b> byte.`; };
    e.addEventListener('click', x => { const q = x.target.dataset; if (q.i) { i = +q.i; j = +q.j; d(); } }); d(); return e;
  },
  cstr() {
    const base = [...'BACHKHOA'], n = 12; let s; const e = box('char s[12] = "BACHKHOA". Bấm một ô để ghi \'\\0\' vào đó', '<div class="grid"></div><p class="big"></p><button class="btn">Khôi phục</button>');
    const reset = () => s = Array.from({ length: n }, (_, i) => base[i] || '\0'), d = () => { const k = s.indexOf('\0'), len = k < 0 ? n : k; e.querySelector('.grid').innerHTML = s.map((c, i) => `<button data-i="${i}" class="${i === k ? 'hot' : k >= 0 && i > k ? 'dim' : ''}">${c === '\0' ? '\\0' : c}</button>`).join(''); e.querySelector('.big').innerHTML = `<code>printf("%s", s)</code> in ra <b>${s.slice(0, len).join('') || '(không gì cả)'}</b><br><code>strlen(s)</code> = <b>${len}</b>, còn <code>sizeof(s)</code> vẫn là <b>12</b>`; };
    e.addEventListener('click', x => { if (x.target.dataset.i) s[x.target.dataset.i] = '\0'; else if (x.target.className === 'btn') reset(); else return; d(); }); reset(); d(); return e;
  },
  ptr() {
    let k = 2; const T = { char: 1, short: 2, int: 4, double: 8 }, e = box('Cộng con trỏ nhảy bao nhiêu byte?', `<div class="row"><label for="pt">Kiểu phần tử</label><select id="pt">${Object.keys(T).map(t => `<option>${t}</option>`).join('')}</select><button class="btn" data-d="-1">p--</button><button class="btn" data-d="1">p++</button></div><div class="grid" style="margin-top:16px"></div><p class="big"></p>`), s = e.querySelector('select'); s.value = 'int';
    const d = () => { const z = T[s.value]; e.querySelector('.grid').innerHTML = Array.from({ length: 6 }, (_, i) => `<span class="${i === k ? 'hot' : ''}" style="min-width:64px">a[${i}]<br>${1000 + i * z}</span>`).join(''); e.querySelector('.big').innerHTML = `p đang chứa địa chỉ <b>${1000 + k * z}</b>. <code>p - a</code> = <b>${k}</b> phần tử, tức ${k * z} byte.<br><code>p + 1</code> là địa chỉ ${1000 + (k + 1) * z}, vì <code>sizeof(${s.value})</code> = ${z}.<br><span style="font-size:15px;color:var(--soft)">Địa chỉ 1000 chỉ là số minh họa.</span>`; };
    e.addEventListener('click', x => { if (x.target.dataset.d) { k = Math.max(0, Math.min(5, k + +x.target.dataset.d)); d(); } }); s.onchange = d; d(); return e;
  },
  fib() {
    const e = box('Cây lời gọi của fib(n)', '<label for="fn">n = <b class="nn"></b></label><br><input id="fn" type="range" min="1" max="6" value="4"><div class="scroll"></div><p class="big"></p>'), r = e.querySelector('input');
    const d = () => { const N = +r.value; let x = 0, c = 0, o = '', l = ''; const go = (n, y) => { c++; let px; if (n < 2) px = x++ * 46 + 24; else { const a = go(n - 1, y + 1), b = go(n - 2, y + 1); px = (a + b) / 2; for (const q of [a, b]) l += `<path d="M${px} ${y * 54 + 24}L${q} ${y * 54 + 78}" stroke="var(--mg)" stroke-width="1.6"/>`; } o += `<circle cx="${px}" cy="${y * 54 + 24}" r="18" fill="${n < 2 ? 'var(--ink)' : 'var(--paper)'}" stroke="var(--mg)" stroke-width="1.8"/><text x="${px}" y="${y * 54 + 29}" text-anchor="middle" font-size="15" font-weight="600" fill="${n < 2 ? 'var(--bg)' : 'var(--ink)'}">${n}</text>`; return px; }; go(N, 0);
      const f = [0, 1, 1, 2, 3, 5, 8][N], w = x * 46 + 4, h = Math.max(N, 1) * 54; e.querySelector('.nn').textContent = N; e.querySelector('.scroll').innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Cây lời gọi fib(${N})">${l}${o}</svg>`; e.querySelector('.big').innerHTML = `fib(${N}) = <b>${f}</b>, cần <b>${c}</b> lời gọi hàm. Nút tô đặc là điểm dừng (n &lt; 2).`; };
    r.oninput = d; d(); return e;
  },
  pad() {
    const S = { char: 1, short: 2, int: 4, double: 8 }; let F = ['char', 'double', 'char', 'int']; const e = box('sizeof của struct: đổi thứ tự hoặc kiểu để thấy byte đệm', '<div class="row f"></div><div class="grid" style="margin-top:16px;gap:3px"></div><p class="big"></p>');
    const d = () => { let o = 0, cells = [], mx = 1; F.forEach((t, i) => { const z = S[t]; mx = Math.max(mx, z); while (o % z) { cells.push(-1); o++; } for (let k = 0; k < z; k++, o++) cells.push(i); }); while (o % mx) { cells.push(-1); o++; } const sum = F.reduce((a, t) => a + S[t], 0), N = 'abcd';
      e.querySelector('.f').innerHTML = F.map((t, i) => `<label for="pd${i}">${N[i]}: <select id="pd${i}" data-i="${i}">${Object.keys(S).map(k => `<option ${k === t ? 'selected' : ''}>${k}</option>`).join('')}</select></label>`).join('') + '<button class="btn">Sắp từ lớn đến nhỏ</button>';
      e.querySelector('.grid').innerHTML = cells.map(c => `<span style="min-width:34px;min-height:36px" class="${c < 0 ? 'pad' : c % 2 ? 'hot' : ''}">${c < 0 ? '·' : N[c]}</span>`).join('');
      e.querySelector('.big').innerHTML = `Tổng các thành phần: ${sum} byte. Byte đệm (ô nét đứt): ${o - sum}. <code>sizeof</code> = <b>${o}</b>`; };
    e.addEventListener('change', x => { F[x.target.dataset.i] = x.target.value; d(); }); e.addEventListener('click', x => { if (x.target.className === 'btn') { F.sort((a, b) => S[b] - S[a]); d(); } }); d(); return e;
  },
  access() {
    const L = ['public', 'protected', 'private'], e = box('Thành phần của cha biến thành gì?', `<div class="row"><label for="ac">class B :</label><select id="ac">${L.map(x => `<option>${x}</option>`).join('')}</select><label>A</label></div><table style="margin-top:14px"><thead><tr><th>Trong A</th><th>Trong B thành</th><th>Hàm của B dùng được?</th><th>main dùng qua B?</th></tr></thead><tbody></tbody></table>`), s = e.querySelector('select');
    const d = () => { const k = L.indexOf(s.value); e.querySelector('tbody').innerHTML = L.map((m, i) => { const r = L[Math.max(i, k)], hid = i === 2; return `<tr><td><code>${m}</code></td><td>${hid ? 'bị ẩn' : `<b>${r}</b>`}</td><td>${hid ? 'Không' : 'Có'}</td><td>${!hid && r === 'public' ? '<b>Có</b>' : 'Không'}</td></tr>`; }).join(''); }; s.onchange = d; d(); return e;
  },
  vt() {
    let v = true, c = 'Cat'; const e = box('Pet *p = new …;  p->say();', '<div class="row"><button class="btn main" data-v="1"></button><button class="btn" data-c="1"></button></div><div class="scroll" style="margin-top:14px"></div><p class="big"></p>');
    const B = (x, y, w, t, u, on) => `<rect x="${x}" y="${y}" width="${w}" height="56" rx="6" fill="${on ? 'var(--pk)' : 'var(--paper)'}" stroke="${on ? 'var(--mg)' : 'var(--ink)'}" stroke-width="${on ? 2.5 : 1.5}"/><text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-weight="600" font-size="15" fill="var(--ink)">${t}</text><text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" font-size="13" fill="var(--soft)">${u}</text>`;
    const A = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="var(--pen)" stroke-width="2.5" marker-end="url(#mv)"/>`;
    const d = () => { const cat = c === 'Cat', say = cat ? 'miao' : 'gruh'; e.querySelector('[data-v]').textContent = v ? 'Bỏ virtual' : 'Thêm virtual'; e.querySelector('[data-c]').textContent = `Đổi đối tượng thành ${cat ? 'Dog' : 'Cat'}`;
      e.querySelector('.scroll').innerHTML = `<svg style="width:100%;min-width:520px;max-width:760px;display:block" viewBox="0 0 660 222" role="img" aria-label="Đường đi của lời gọi hàm"><defs><marker id="mv" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--pen)"/></marker></defs>` + B(4, 80, 104, 'p', 'kiểu Pet*', 1) + B(160, 80, 126, 'đối tượng', 'thật là ' + c, v) + (v ? B(340, 80, 124, 'vtable', 'của lớp ' + c, 1) + A(108, 108, 158, 108) + A(286, 108, 338, 108) : '') + B(520, 6, 134, 'Pet::say', 'in "..."', !v) + B(520, 83, 134, 'Cat::say', 'in "miao"', v && cat) + B(520, 160, 134, 'Dog::say', 'in "gruh"', v && !cat) + (v ? A(464, 108, 518, cat ? 111 : 188) : A(56, 80, 518, 34)) + '</svg>';
      e.querySelector('.big').innerHTML = v ? `Có <code>virtual</code>: đi theo đối tượng thật qua bảng hàm ảo, in ra <b>${say}</b>.` : 'Không có <code>virtual</code>: trình biên dịch chỉ nhìn kiểu của p là <code>Pet*</code>, luôn gọi <b>Pet::say</b>, in ra <b>...</b>'; };
    e.addEventListener('click', x => { if (x.target.dataset.v) v = !v; else if (x.target.dataset.c) c = c === 'Cat' ? 'Dog' : 'Cat'; else return; d(); }); d(); return e;
  },
  vec() {
    let a = [4, 2, 6], cap = 4, msg = 'Vector có 3 phần tử, đang giữ chỗ cho 4.'; const e = box('vector lớn lên như thế nào', '<div class="row"><button class="btn main" data-a="p">push_back</button><button class="btn" data-a="o">pop_back</button><button class="btn" data-a="i">insert(begin()+1, 9)</button><button class="btn" data-a="e">erase(begin())</button></div><div class="grid" style="margin-top:16px"></div><p class="big"></p>');
    const d = () => { e.querySelector('.grid').innerHTML = Array.from({ length: cap }, (_, i) => i < a.length ? `<span>${a[i]}</span>` : '<span class="pad">·</span>').join(''); e.querySelector('.big').innerHTML = `<code>size()</code> = <b>${a.length}</b>, <code>capacity()</code> = <b>${cap}</b><br><span style="font-size:15.5px">${msg}</span>`; e.querySelector('[data-a=p]').disabled = a.length > 15; };
    const grow = () => { if (a.length === cap) { cap = Math.max(1, cap * 2); return ' Hết chỗ: xin vùng nhớ mới gấp đôi, chép tất cả sang. Iterator cũ hỏng.'; } return ''; };
    e.addEventListener('click', x => { const k = x.target.dataset.a; if (!k) return; let g; if (k === 'p') { g = grow(); a.push(a.length * 3 % 10 + 1); msg = 'Thêm vào cuối.' + g; } if (k === 'i') { if (a.length < 1 || a.length > 15) return; g = grow(); a.splice(1, 0, 9); msg = 'Các phần tử từ chỉ số 1 phải lùi lại một ô.' + g; } if (k === 'o') { if (!a.length) return; a.pop(); msg = 'Bỏ phần tử cuối. Capacity không giảm.'; } if (k === 'e') { if (!a.length) return; a.shift(); msg = 'Mọi phần tử phía sau dồn lên một ô.'; } d(); }); d(); return e;
  }
};
