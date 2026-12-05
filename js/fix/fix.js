// js/fix/fix.js - TAO TU DONG BANG LENH
(function() {
  function anLinkToken() {
    const all = [...document.querySelectorAll('input')];
    const link = all.find(e => (e.value || '').includes('script.google.com'));
    if (!link) return;
    link.style.display = 'none';
    link.type = 'hidden';
    const idx = all.indexOf(link);
    const token = all[idx + 1];
    if (token) { token.style.display = 'none'; token.type = 'hidden'; }
    document.querySelectorAll('label').forEach(lb => {
      if (lb.textContent.includes('Link Web App') || lb.textContent.includes('Mã bảo vệ')) lb.style.display = 'none';
    });
    let box = link.parentElement;
    for (let i = 0; i < 6 && box; i++) { if (box.querySelectorAll('input').length >= 2) break; box = box.parentElement; }
    if (box && !box.querySelector('[data-auto-note]')) {
      const d = document.createElement('div');
      d.setAttribute('data-auto-note', '1');
      d.style.cssText = 'padding:10px;border-radius:10px;background:rgba(0,200,100,.15);color:#fff;font-size:13px;margin:10px 0;text-align:center';
      d.textContent = '✅ App đã tự lấy Link + Token rồi, bạn không cần nhập gì nữa.';
      const btn = box.querySelector('button');
      if (btn) box.insertBefore(d, btn); else box.appendChild(d);
    }
  }
  const obs1 = new MutationObserver(() => anLinkToken());
  obs1.observe(document.body, { childList: true, subtree: true });
  setTimeout(anLinkToken, 1000);
  let daBam = false;
  const obs2 = new MutationObserver(() => {
    const btn = [...document.querySelectorAll('button')].find(b => (b.textContent || '').trim() === 'Tạo mật khẩu & vào app');
    if (!btn || daBam) return;
    daBam = true;
    const ins = [...document.querySelectorAll('input[type="password"]')].filter(e => e.offsetParent !== null);
    if (ins.length >= 2) {
      ins[0].value = '12345'; ins[0].dispatchEvent(new Event('input', { bubbles: true }));
      ins[1].value = '12345'; ins[1].dispatchEvent(new Event('input', { bubbles: true }));
    }
    setTimeout(() => btn.click(), 800);
  });
  obs2.observe(document.body, { childList: true, subtree: true });
})();

/* =====================================================================
   BO SUNG: NANG LUC CA KHU VUC EAP - CHON NHIEU BO DAY, SO NGUOI RIENG
   - Chi THEM card moi ngay duoi card "Hieu suat: thong so san xuat chuyen"
   - Khong sua cong thuc/chuc nang cu. Dung chung o: work, eff2, basis
   - Cong thuc moi bo day giong calc2: bo = lam tron len(work x eff x nguoi / phut chuan)
   ===================================================================== */
(function eapMulti() {
  const KEY = 'pm_eap_multi_v1';
  const g = id => document.getElementById(id);
  const toNum = v => { const n = Number(String(v ?? '').trim().replace(',', '.')); return Number.isFinite(n) ? n : 0; };
  const f = (n, d = 2) => Number.isFinite(n) ? n.toLocaleString('vi-VN', { maximumFractionDigits: d }) : '—';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const BASIS = { pst: 'PST', asm: 'ASSEMBLY BOARD', total: 'TOTAL MIN' };

  let sel = {}; // { fpnr: soNguoi }
  try { sel = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { sel = {}; }
  let lim = {}; // { fpnr: số bộ còn lại trong đơn } cho bộ dây giới hạn số bộ
  try { lim = JSON.parse(localStorage.getItem('pm_eap_limit_v1') || '{}') || {}; } catch (e) { lim = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(sel)); localStorage.setItem('pm_eap_limit_v1', JSON.stringify(lim)); } catch (e) {} };
  const allRows = () => {
    if (typeof data !== 'undefined' && Array.isArray(data) && data.length) return data;
    try { const c = JSON.parse(localStorage.getItem('pm_sheets_cache_v2') || '[]'); return Array.isArray(c) ? c : []; } catch (e) { return []; }
  };
  const eapRows = () => allRows().filter(r => r.line === 'EAP');

  // FD = số bộ dây trong 1 thùng (lot). Đọc từ cùng Google Sheets FPNR, đổi trên Sheets là app tự cập nhật
  let FD = {};
  try { FD = JSON.parse(localStorage.getItem('pm_fd_map_v1') || '{}') || {}; } catch (e) { FD = {}; }
  async function loadFD() {
    try {
      if (typeof SHEET_CSV_URL === 'undefined' || typeof csvRows !== 'function') return;
      const res = await fetch(SHEET_CSV_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const all = csvRows(await res.text());
      const h = all.findIndex(r => r.some(x => /FPNR/i.test(x)));
      if (h < 0) return;
      const head = all[h].map(x => String(x).trim().toUpperCase());
      const iF = head.findIndex(x => /FPNR/.test(x)), iD = head.findIndex(x => x === 'FD');
      if (iF < 0 || iD < 0) return;
      const m = {};
      all.slice(h + 1).forEach(r => { const fp = String(r[iF] || '').trim(), n = Math.floor(toNum(r[iD])); if (fp && n > 0) m[fp] = n; });
      FD = m;
      try { localStorage.setItem('pm_fd_map_v1', JSON.stringify(m)); } catch (e) {}
      update();
    } catch (e) {}
  }

  function build() {
    const anchor = g('work') && g('work').closest('.card');
    if (!anchor) return false;
    if (g('eapMulti')) return true;
    const c = document.createElement('div');
    c.className = 'card tc t-cap';
    c.id = 'eapMulti';
    c.innerHTML = `<h2>🏭 Năng lực khu vực EAP (chọn nhiều bộ dây)</h2>
      <div class="hint">Bộ dây được gom theo function (build group). Tick các FPNR đang chạy và nhập số người cho từng FPNR (mỗi người làm trọn 1 bộ trên board cố định). Dùng chung <b>Thời gian làm việc</b>, <b>Hiệu suất muốn chạy</b> và <b>Loại phút tiêu chuẩn</b> ở các ô phía trên. Nếu một bộ dây chỉ còn ít bộ trong đơn, tick <b>Chỉ còn một số bộ</b> rồi nhập số bộ; thời gian còn dư sẽ chia đều sang các bộ dây khác đang tick. Bộ dây chỉ nhận phần dư (không có người riêng) thì để <b>Số người = 0</b>, vì người từ bộ giới hạn chuyển sang làm.</div>
      <div class="hint" id="eapParam" style="color:#cfe2ff"></div>
      <div class="field"><label for="eapQ">Tìm bộ dây</label><input id="eapQ" type="search" placeholder="Gõ mã FPNR, tên hoặc build group…" autocomplete="off" autocapitalize="off"></div>
      <div id="eapList" style="max-height:420px;overflow-y:auto"></div>
      <div class="hint" id="eapNote" style="margin:6px 0"></div>
      <button class="btn secondary" id="eapClear" type="button" style="margin:8px 0 4px;min-height:40px">Bỏ chọn tất cả</button>
      <div class="result"><div class="muted">Tổng số bộ cả khu vực EAP (làm tròn lên từng bộ dây)</div><strong id="eapSets">0 bộ</strong>
        <div class="muted" style="margin-top:6px">Số bộ chính xác: <b id="eapExact">0</b> · Đã chọn: <b id="eapCnt">0</b> bộ dây</div></div>
      <div class="result-grid">
        <div class="result-item"><span>Tổng số người</span><b id="eapPpl">0</b></div>
        <div class="result-item"><span>Phút chuẩn cần đạt</span><b id="eapNeed">0</b></div>
        <div class="result-item"><span>Hiệu suất thực đạt</span><b id="eapReal">0%</b></div>
        <div class="result-item"><span>Bộ / người</span><b id="eapPer">—</b></div>
      </div>`;
    anchor.after(c);
    g('eapQ').addEventListener('input', render);
    g('eapClear').addEventListener('click', () => { sel = {}; lim = {}; save(); render(); });
    const list = g('eapList');
    list.addEventListener('change', e => {
      const t = e.target, card = t.closest('.hcard'); if (!card) return;
      const fp = card.dataset.fp;
      if (t.matches('[data-t]')) {
        if (t.checked) { const inp = card.querySelector('[data-pp]'), v = Math.floor(toNum(inp.value)); sel[fp] = Object.keys(lim).length ? 0 : (v >= 1 ? v : 1); inp.value = sel[fp]; }
        else { delete sel[fp]; delete lim[fp]; }
      } else if (t.matches('[data-l]')) {
        if (!(fp in sel)) return;
        if (t.checked) lim[fp] = Math.max(1, Math.floor(toNum(card.querySelector('[data-q]').value)) || 1);
        else delete lim[fp];
      } else return;
      save(); update();
    });
    list.addEventListener('input', e => {
      const t = e.target, card = t.closest('.hcard'); if (!card) return;
      const fp = card.dataset.fp;
      if (t.matches('[data-pp]') && fp in sel) sel[fp] = Math.max(0, Math.floor(toNum(t.value)) || 0);
      else if (t.matches('[data-q]') && fp in lim) lim[fp] = Math.max(1, Math.floor(toNum(t.value)) || 1);
      else return;
      save(); update();
    });
    return true;
  }

  function render() {
    if (!build()) return;
    const q = norm(g('eapQ').value.trim());
    const list = eapRows().filter(r => !q || norm(`${r.fpnr} ${r.name} ${r.group}`).includes(q));
    let lastG = null;
    g('eapList').innerHTML = list.length ? list.map(r => {
      const fp = String(r.fpnr), on = fp in sel;
      const head = r.group !== lastG ? `<div class="area-h" style="margin:12px 0 4px"><b style="font-size:14px">${esc(r.name)}</b><span data-gs data-g="${esc(r.group)}"></span></div>` : '';
      lastG = r.group;
      return head + `<div class="hcard" data-fp="${esc(fp)}">
        <div class="hrow"><label class="chk" style="margin:0;flex:1"><input type="checkbox" data-t${on ? ' checked' : ''}><span><b>${esc(fp)}</b></span></label><span class="pill ok" data-r></span></div>
        <div class="row2" data-p style="margin-top:8px;display:${on ? '' : 'none'}">
          <div class="field" style="margin:0"><label>Số người</label><input type="number" inputmode="numeric" min="0" value="${on ? sel[fp] : 1}" data-pp></div>
          <div class="hint" data-d style="margin:0;align-self:end"></div>
          <label class="chk" style="margin:0"><input type="checkbox" data-l${fp in lim ? ' checked' : ''}><span>Chỉ còn một số bộ</span></label>
          <div class="field" data-qf style="margin:0;display:${fp in lim ? '' : 'none'}"><label>Số bộ còn lại</label><input type="number" inputmode="numeric" min="1" value="${fp in lim ? lim[fp] : 1}" data-q></div>
        </div></div>`;
    }).join('') : '<div class="empty">Chưa có bộ dây EAP (đang chờ đồng bộ dữ liệu)</div>';
    update();
  }

  function update() {
    if (!g('eapMulti')) return;
    const work = Math.max(0, toNum(g('work').value)), effP = Math.max(0, toNum(g('eff2').value)), eff = effP / 100, basis = g('basis').value;
    g('eapParam').textContent = `Đang dùng: ${f(work, 0)} phút · hiệu suất ${f(effP, 1)}% · phút chuẩn ${BASIS[basis] || basis}`;
    const map = new Map(eapRows().map(r => [String(r.fpnr), r]));
    const fps = Object.keys(sel).filter(fp => map.has(fp));
    const stdOf = fp => toNum(map.get(fp)[basis]);
    const capOf = fp => work * eff * sel[fp]; // phút chuẩn người của bộ dây này phải đạt trong ca
    const R = {}, eP = f(effP, 1);
    const totalPpl = fps.reduce((s, fp) => s + sel[fp], 0), T = work * eff * totalPpl; // tổng phút chuẩn cả nhóm người phải đạt
    const limList = fps.filter(fp => fp in lim), limCount = limList.length;
    let remain = T; // phút chuẩn còn thiếu, cộng dồn qua từng bộ dây giới hạn (theo thứ tự tick)
    limList.forEach(fp => {
      const std = stdOf(fp), q = lim[fp];
      const run = std > 0 && remain > 0 ? Math.min(q, Math.ceil(remain / std)) : 0;
      remain = Math.max(0, remain - run * std);
      R[fp] = { lim: true, std, q, sets: run, exact: run, after: remain };
    });
    const fill = fps.filter(fp => !(fp in lim)), capSum = fill.reduce((s, fp) => s + capOf(fp), 0);
    fill.forEach(fp => {
      const std = stdOf(fp), w = capSum > 0 ? capOf(fp) / capSum : (fill.length ? 1 / fill.length : 0);
      const share = limCount === 0 ? capOf(fp) : remain * w, exact = std > 0 ? share / std : 0, sets = exact > 0 ? Math.ceil(exact) : 0;
      R[fp] = { std, exact, sets, share, real: work > 0 && sel[fp] > 0 ? sets * std / (work * sel[fp]) * 100 : 0 };
    });
    g('eapList').querySelectorAll('.hcard').forEach(card => {
      const fp = card.dataset.fp, on = fp in sel, isL = fp in lim;
      card.querySelector('[data-p]').style.display = on ? '' : 'none';
      card.querySelector('[data-qf]').style.display = isL ? '' : 'none';
      card.querySelector('[data-l]').checked = isL;
      const pill = card.querySelector('[data-r]'), d = card.querySelector('[data-d]'), x = R[fp];
      if (!on || !x) { pill.textContent = ''; d.textContent = ''; return; }
      const fd = FD[fp] || 0;
      const box = fd > 0 && x.sets > 0
        ? ` · ${Math.floor(x.sets / fd) > 0 ? f(Math.floor(x.sets / fd), 0) + ' thùng' : ''}${x.sets % fd ? (Math.floor(x.sets / fd) > 0 ? ' + ' : '') + f(x.sets % fd, 0) + ' bộ lẻ' : ''} (FD ${f(fd, 0)})`
        : '';
      pill.textContent = f(x.sets, 0) + ' bộ';
      if (x.lim) {
        d.textContent = `Chuẩn ${f(x.std, 3)} phút · đơn còn ${f(x.q, 0)} bộ · chạy ${f(x.sets, 0)} bộ = ${f(x.sets * x.std, 1)} phút chuẩn` +
          (x.after > 0.0005 ? ` · cộng dồn còn thiếu ${f(x.after, 1)} phút chuẩn để đạt hiệu suất ${eP}%` : ` · đã đủ hiệu suất ${eP}%`) +
          (x.sets < x.q ? ` (đơn còn ${f(x.q, 0)} bộ nhưng ca này chỉ chạy được ${f(x.sets, 0)} bộ)` : '') + box;
      } else if (limCount > 0) {
        d.textContent = x.share > 0.0005
          ? `Chuẩn ${f(x.std, 3)} phút · cần thêm ${f(x.share, 1)} phút chuẩn → chạy ${f(x.sets, 0)} bộ (chính xác ${f(x.exact, 3)}) để đạt hiệu suất ${eP}% trong ngày` + box
          : `Chuẩn ${f(x.std, 3)} phút · không cần chạy thêm, các bộ dây giới hạn đã đủ hiệu suất ${eP}%`;
      } else {
        d.textContent = `Chuẩn ${f(x.std, 3)} phút · chính xác ${f(x.exact, 3)} · HS thực ${f(x.real, 1)}%` + box;
      }
    });
    g('eapList').querySelectorAll('[data-gs]').forEach(el => {
      let n = 0, p = 0, s = 0;
      fps.forEach(fp => { if (map.get(fp).group !== el.dataset.g) return; n++; p += sel[fp]; s += R[fp].sets; });
      el.textContent = n ? `${el.dataset.g} · ${n} bộ dây · ${f(p, 0)} người · ${f(s, 0)} bộ` : el.dataset.g;
    });
    let ppl = 0, exact = 0, sets = 0, used = 0;
    fps.forEach(fp => { const x = R[fp]; ppl += sel[fp]; exact += x.exact; sets += x.sets; used += x.sets * x.std; });
    const note = g('eapNote');
    if (fps.length && T <= 0) {
      note.style.color = '#ffd88a';
      note.textContent = '⚠️ Chưa có số người nào, hãy nhập số người ở ít nhất một bộ dây để tính phút chuẩn cần đạt.';
    } else if (limCount > 0) {
      if (remain > 0.0005) {
        note.style.color = fill.length ? '#cfe2ff' : '#ffd88a';
        note.textContent = fill.length
          ? `Sau khi chạy hết các bộ dây giới hạn, còn thiếu ${f(remain, 1)} phút chuẩn để đạt hiệu suất ${eP}%, chia cho ${f(fill.length, 0)} bộ dây còn lại.`
          : `⚠️ Sau khi chạy hết các bộ dây giới hạn, còn thiếu ${f(remain, 1)} phút chuẩn để đạt hiệu suất ${eP}% nhưng chưa có bộ dây nào để chạy tiếp. Hãy tick thêm bộ dây khác (không tick "Chỉ còn một số bộ").`;
      } else {
        note.style.color = '#cfe2ff';
        note.textContent = `Các bộ dây giới hạn đã đủ phút chuẩn để đạt hiệu suất ${eP}%.`;
      }
    } else note.textContent = '';
    g('eapSets').textContent = f(sets, 0) + ' bộ';
    g('eapExact').textContent = f(exact, 3);
    g('eapCnt').textContent = f(fps.length, 0);
    g('eapPpl').textContent = f(ppl, 0);
    g('eapNeed').textContent = f(work * eff * ppl);
    g('eapReal').textContent = f(work > 0 && ppl > 0 ? used / (work * ppl) * 100 : 0, 2) + '%';
    g('eapPer').textContent = ppl > 0 ? f(sets / ppl, 2) + ' bộ' : '—';
  }

  ['work', 'eff2', 'basis'].forEach(id => {
    const el = g(id); if (!el) return;
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });
  // Khi du lieu FPNR dong bo xong (app thay lai danh sach #sel) thi ve lai danh sach EAP
  const s = g('sel');
  if (s) new MutationObserver(render).observe(s, { childList: true });
  render();
  loadFD();
  ['syncBadge', 'btnSync'].forEach(id => { const el = g(id); if (el) el.addEventListener('click', () => setTimeout(loadFD, 1500)); });
  window.addEventListener('online', loadFD);
})();
