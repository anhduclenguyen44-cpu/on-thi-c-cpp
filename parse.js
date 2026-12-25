/* Cú pháp nội dung bài học (b1.js, b2.js, b3.js; b4.js nối thêm bằng Bai)
   @lesson id | tiêu đề | phần | nguồn slide      @lead câu mở đầu
   @basic / @must / @trap / @adv / @quiz          các phần của bài
   ### tiêu đề nhỏ   - gạch đầu dòng   | bảng     **đậm**   §mã§
   <<< … >>>  khối mã. Sau <<< có thể có: c (ngôn ngữ C), x (không chạy thử), e (phải lỗi biên dịch), t (chỉ có khai báo)
   >> kết quả in ra của khối mã ngay trên
   @@tên      mô phỏng tương tác (viz.js)
   @@trace tiêu đề, khối mã, rồi mỗi bước: dòng | bộ nhớ | giải thích | in ra     kết thúc bằng @@end
   ? câu hỏi   = đáp án đúng   - đáp án sai   ! giải thích   % lệnh ẩn chỉ dùng khi kiểm tra */
var LESSONS = [];
function Bai(id, src) { L(src, LESSONS.find(l => l.id === id)); }
function L(src, old) {
  const les = old || { secs: {}, quiz: [] }, lines = src.replace(/^\n/, '').split('\n');
  let sec = null, i = 0, q = null;
  const code = () => {
    const flag = lines[i].slice(3).trim(); i++;
    const out = [];
    while (lines[i] !== '>>>') { if (i >= lines.length) throw Error('thiếu >>> ' + les.id); out.push(lines[i++]); }
    i++;
    return { t: 'code', flag, code: out.join('\n') };
  };
  while (i < lines.length) {
    const s = lines[i];
    if (!s.trim()) { i++; continue; }
    if (s.startsWith('@lesson ')) { [les.id, les.title, les.part, les.src] = s.slice(8).split(' | ').map(x => x.trim()); i++; continue; }
    if (s.startsWith('@lead ')) { les.lead = s.slice(6); i++; continue; }
    if (s.startsWith('@@trace ')) {
      const tr = { t: 'trace', title: s.slice(8), steps: [] }; i++;
      Object.assign(tr, { code: null }, (c => ({ code: c.code, flag: c.flag }))(code()));
      let mem = '';
      while (lines[i] !== '@@end') {
        const [ln, m, note, out] = lines[i++].split(' | ');
        if (m.trim() !== '=') mem = m.trim();
        tr.steps.push({ ln: +ln, mem, note, out: (out || '').replace(/\\n/g, '\n') });
      }
      i++; sec.push(tr); continue;
    }
    if (s.startsWith('@@')) { sec.push({ t: 'viz', name: s.slice(2).trim() }); i++; continue; }
    if (s[0] === '@') { const n = s.slice(1).trim(); sec = n === 'quiz' ? null : (les.secs[n] = []); i++; continue; }
    if (sec === null) {
      if (s.startsWith('? ')) { q = { q: s.slice(2), a: [], id: les.id + '-' + les.quiz.length }; les.quiz.push(q); i++; }
      else if (s.startsWith('<<<')) Object.assign(q, (c => ({ code: c.code, flag: c.flag }))(code()));
      else if (s.startsWith('= ')) { q.a.unshift(s.slice(2)); i++; }
      else if (s.startsWith('- ')) { q.a.push(s.slice(2)); i++; }
      else if (s.startsWith('! ')) { q.why = s.slice(2); i++; }
      else if (s.startsWith('% ')) { q.chk = s.slice(2); i++; }
      else throw Error('dòng lạ trong quiz: ' + s);
      continue;
    }
    if (s.startsWith('<<<')) { sec.push(code()); continue; }
    if (s.startsWith('>> ')) { const c = sec[sec.length - 1]; c.out = (c.out === undefined ? '' : c.out + '\n') + s.slice(3); i++; continue; }
    if (s.startsWith('~ ') || s.startsWith('* ')) { sec.push({ t: s[0] === '~' ? 'no' : 'yes', x: s.slice(2) }); i++; continue; }
    if (s.startsWith('### ')) { sec.push({ t: 'h', x: s.slice(4) }); i++; continue; }
    if (s.startsWith('- ')) { const l = []; while (lines[i] && lines[i].startsWith('- ')) l.push(lines[i++].slice(2)); sec.push({ t: 'ul', l }); continue; }
    if (s[0] === '|') { const r = []; while (lines[i] && lines[i][0] === '|') r.push(lines[i++].slice(1).split(' | ').map(x => x.trim())); sec.push({ t: 'table', r }); continue; }
    sec.push({ t: 'p', x: s }); i++;
  }
  if (old) return;
  les.n = LESSONS.length + 1;
  LESSONS.push(les);
}
if (typeof module !== 'undefined') { globalThis.L = L; globalThis.Bai = Bai; module.exports = LESSONS; }
