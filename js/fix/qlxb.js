// js/fix/qlxb.js - Diem chu y bo day, Ban giao ca, Giao viec, Quan ly nhan vien, Sidebar
// File rieng, chi THEM chuc nang. Du lieu luu tren may (localStorage) va tu dong dong bo neu co qlxbUrl trong config.json
(function qlxb() {
  // >>> DÁN LINK APPS SCRIPT (kết thúc bằng /exec) VÀO ĐÂY MỘT LẦN: Bàn giao ca, Giao việc, Điểm chú ý sẽ tự đồng bộ cho MỌI tài khoản, không cần cấu hình từng máy.
  const QLXB_URL_DEFAULT = 'https://script.google.com/macros/s/AKfycbwSRnBWDeSzQOrIjiEXZOVZU4stQO7mC_ltM95R_7CA76B_CuMVEyLQ7TM3_cegXrs2-Q/exec';
  const EMPAPI_URL_DEFAULT = 'https://script.google.com/macros/s/AKfycbweIqIpj20MFuUWmpnC92siFJCdjnNovPtSJ8WYPdrQUWg78P07TH-9d_9WMGzWPbe-nw/exec'; // >>> DÁN LINK APPS SCRIPT CỦA FILE SHEET NHÂN VIÊN (/exec) VÀO ĐÂY: lưu ảnh nhân viên + theo dõi vắng / thái độ / sáng kiến
  const QLXB_TOKEN_DEFAULT = ''; // chỉ điền nếu trong Apps Script bạn có đặt TOKEN
  const SEED_HN = {"BM4O050":[["Q","Kiểm tra giắc tựa tay trước khi đóng ghế."],["Q","Dây đi qua khớp gập dễ bị kẹp — kiểm tra chiều dài dư."],["B","Nghe tiếng “tách” khi cắm giắc."]],"BM4O055":[["N","Giắc túi khí: không bấm cos lại, kiểm tra khóa giắc 100%."],["Q","Không để dây túi khí lẫn với dây loa / đèn."],["Q","Đối chiếu đúng FPNR BM4O055 và BM4O056 theo vị trí trái / phải."]],"BM4O060":[["Q","Kiểm tra chiều dây đèn cửa, tránh kéo căng khi đóng cửa."],["Q","Đối chiếu FPNR BM4O060 / BM4O061 đúng bên."],["B","Thử sáng đèn sau khi lắp."]],"BM4O070":[["Q","Dây PHUD mảnh — không kéo, không gập góc nhọn."],["Q","Kiểm tra giắc hiển thị trước khi lắp taplo."],["B","Bọc chống xước cho đầu giắc."]],"BM4O090":[["Q","Giắc cảm biến nhỏ — bấm cos đúng cữ, kiểm tra lực kéo."],["Q","Không để dây cảm biến chạm nguồn nhiệt."],["B","Dán nhãn nhánh cảm biến trước khi đóng gói."]],"BM4O110":[["Q","Kiểm tra cực + / − của loa, sai cực gây rè tiếng."],["Q","Giắc loa phải nghe tiếng “tách”."],["B","Dây loa không đi chung bó với dây nguồn lớn."]],"BM4O080":[["Q","Đối chiếu FPNR BM4O080 / BM4O081 theo vị trí."],["Q","Dây taplo nhiều nhánh — tách nhánh trước khi lắp."],["B","Kiểm tra bọc chống ồn trước khi đóng taplo."]],"BM4O120":[["Q","Dây cản trước đi ngoài khoang — kiểm tra bọc chống nước, chống mài."],["Q","Kiểm tra giắc cảm biến / đèn trên cản trước."],["B","Chiều dài dư vừa đủ để tháo cản khi bảo dưỡng."]],"BM4O130":[["Q","Kiểm tra bọc chống nước cho dây cản sau."],["Q","Giắc đèn / cảm biến cản sau phải khóa chắc."],["B","Không để dây chạm mép kim loại sắc."]],"BM4O240":[["Q","Bó dây frontend lớn — tách nhánh theo bản vẽ trước khi lắp."],["Q","Kiểm tra màu dây và chiều dài từng nhánh."],["B","Cố định bó dây, tránh cọ vào khung."]],"BM4O230":[["N","Kiểm tra giắc taplo: đủ pin, nghe tiếng “tách”, không cong chân."],["Q","Đối chiếu bảng màu dây theo rev mới — dây cùng tông dễ nhầm."],["Q","Đo chiều dài nhánh đồng hồ trước khi bọc."]],"BM4O360":[["Q","Dây trần xe dài — đo chiều dài, tránh dư dây gây võng trần."],["Q","Kiểm tra giắc đèn trần và loa trần theo từng FPNR BM4O360–BM4O367."],["B","Bọc chống ồn đúng vị trí trước khi đóng trần."]],"BM4O020":[["Q","Dây ghế sau đi qua khớp gập — kiểm tra không bị kẹp khi gập ghế."],["Q","Đối chiếu FPNR BM4O020 / BM4O021 đúng bên."],["B","Kiểm tra giắc sưởi ghế (nếu có) trước khi đóng gói."]],"BM4O030":[["Q","Dây ghế tài xế nhiều chức năng — tách nhánh chỉnh điện, sưởi, túi khí."],["N","Kiểm tra chiều dài dây đủ cho ray trượt ghế."],["N","Giắc túi khí ghế: kiểm tra khóa 100%, không bấm cos lại."]],"BM4O040":[["N","Đối chiếu FPNR BM4O040–BM4O043 với BOM BM4O340–BM4O351, tránh nhầm ghế tài."],["Q","Kiểm tra chiều dài dây đủ cho ray trượt ghế."],["B","Kiểm tra giắc sưởi / cảm biến ghế trước khi đóng gói."]],"BM4O140":[["Q","Dây bảng điều khiển trung tâm đi sát cần số — kiểm tra không bị kẹp."],["Q","Kiểm tra giắc USB / sạc / nút bấm trung tâm."],["B","Bọc chống ồn đúng vị trí."]],"BM4O190":[["Q","Dây cửa đi qua ống cao su bản lề — kiểm tra bọc chống nước."],["Q","Kiểm tra giắc kính, khóa, loa cửa sau bên phải."],["Q","Đối chiếu FPNR BM4O190 / BM4O191, tránh nhầm cửa trái."]],"BM4O180":[["Q","Dây cửa đi qua ống cao su bản lề — kiểm tra bọc chống nước."],["Q","Kiểm tra giắc kính, khóa, loa cửa sau bên trái."],["Q","Đối chiếu FPNR BM4O180 / BM4O181, tránh nhầm cửa phải."]],"BM4O250":[["Q","Kiểm tra dây cửa: kính, gương, khóa, loa — đủ nhánh theo FPNR BM4O250–BM4O253."],["N","Kiểm tra cos cửa tài xế: bấm đúng cữ, kéo thử không tuột."],["Q","Bọc chống nước tại ống cao su bản lề, không để nước vào giắc."]],"BM4O260":[["Q","Kiểm tra dây cửa: kính, gương, khóa, loa."],["Q","Kiểm tra cos: bấm đúng cữ, kéo thử không tuột."],["Q","Bọc chống nước tại ống cao su bản lề."]],"BM4O340":[["N","Đối chiếu FPNR BM4O040–BM4O043 với BOM BM4O340–BM4O351, tránh nhầm ghế tài."],["Q","Kiểm tra chiều dài dây đủ cho ray trượt ghế."],["B","Kiểm tra giắc sưởi / cảm biến ghế trước khi đóng gói."]]};
  const SEED_CAT = {"BM4O050":["Adapter","ADAPTER MAL","Kết nối tựa tay hàng ghế sau"],"BM4O055":["Adapter","ADAPTER AIRBAG","Túi khí hàng ghế sau"],"BM4O060":["Adapter","ADAPTER LIGHT CARPET RIGHT","Đèn chiếu sáng cửa hông xe"],"BM4O070":["Adapter","ADAPTER PHUD","Bảng thông số hiển thị trên kính chắn gió"],"BM4O090":["Adapter","ADAPTER SOLARSENSOR","Kết nối cảm biến nhiệt độ, độ ẩm"],"BM4O110":["Adapter","ADAPTER AUDIO","Kết nối với loa"],"BM4O080":["Adapter","ADAPTER TOPPERPAD","Tính năng trong khoang taplo"],"BM4O120":["Khác","FRONT BUMPER","Cản trước"],"BM4O130":["Khác","REAR BUMPER","Cản sau"],"BM4O240":["Khác","FRONTEND","Dây điện trước khoang taplo"],"BM4O230":["Khác","COCKPIT","Táp lô"],"BM4O360":["Khác","DACH AUDIO","Trần xe"],"BM4O020":["Ghế","REAR SEAT","Ghế sau"],"BM4O030":["Ghế","SEAT L (DRIVER SEAT)","Ghế tài xế"],"BM4O040":["Ghế","SEAT R (PASSENGER SEAT)","Ghế hành khách"],"BM4O140":["Khác","CENTER CONSOLE","Bảng điều khiển trung tâm (giữa ghế tài và ghế hành khách)"],"BM4O190":["Cửa","REAR DOOR PASSENGER","Cửa sau bên phải"],"BM4O180":["Cửa","REAR DOOR DRIVER","Cửa sau bên trái"],"BM4O250":["Cửa","DRIVER DOOR","Cửa tài xế"],"BM4O260":["Cửa","PASSENGER DOOR","Cửa hành khách"],"BM4O340":["Ghế","SEAT R (PASSENGER SEAT)","Ghế hành khách"]}; // ma: [nhom, ten Anh, ten Viet]
  const GUIDES = [["Sai màu dây","Đối chiếu bảng màu rev mới, tách dây theo nhánh trước khi lắp.","Đoán màu bằng trí nhớ, lắp theo lô cũ.","Dừng chuyền, rà soát lô đang làm, gắn bảng màu ngay tại vị trí làm việc."],["Bấm cos lỏng","Kiểm tra lực bấm 5 mẫu đầu ca, siết đúng cữ khuôn.","Chạy loạt khi chưa kiểm tra lực bấm đầu ca.","Hiệu chỉnh khuôn, kiểm tra lại 100% lô đang làm."],["Sai chiều dài","Đo mẫu đầu chuyền bằng thước chuẩn, đối chiếu rev mới.","Dùng thước cũ đã mòn hoặc nhập nhầm thông số.","Cập nhật thông số máy cắt, đo lại mẫu đầu chuyền."],["Sai đầu nối","Nghe tiếng “tách” khi cắm, kiểm tra số pin trước khi đóng gói.","Để lẫn khay đầu nối, không dán nhãn khay.","Tách khay, dán nhãn màu riêng cho từng loại đầu nối."],["Bọc sai vị trí","Bọc sau khi kiểm tra 100%, căn theo vạch đánh dấu.","Bọc trước khi kiểm tra hoặc không có cữ đánh dấu.","Thêm vạch đánh dấu trên bàn thao tác, kiểm tra lại vị trí bọc."],["Sai thứ tự lắp","Lắp theo thứ tự trong hướng dẫn, cố định nhánh chính trước.","Lắp nhảy bước khi vội.","Làm lại theo checklist thứ tự, kiểm tra chéo trước khi bọc."]]; // [loi, cach dung, cach sai, khac phuc]
  const g = id => document.getElementById(id);
  const ls = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const load = (k, d) => { try { const v = JSON.parse(ls(k)); return v == null ? d : v; } catch (e) { return d; } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toNum = v => { const n = Number(String(v ?? '').trim().replace(',', '.')); return Number.isFinite(n) ? n : 0; };
  const f = (n, d = 0) => Number.isFinite(n) ? n.toLocaleString('vi-VN', { maximumFractionDigits: d }) : '—';
  const nrm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  const fmtD = s => s ? String(s).slice(0, 10).split('-').reverse().join('/') : '';
  const fmtDT = s => { if (!s) return ''; const d = new Date(s); return isNaN(d) ? s : `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} ${fmtD(s)}`; };
  const G = {
    me: () => (typeof session !== 'undefined' && session) ? session.user : '',
    admin: () => typeof isAdmin === 'function' && isAdmin(),
    can: k => typeof can === 'function' ? can(k) : true,
    page: id => typeof canPage === 'function' ? canPage(id) : true,
    accounts: () => typeof accounts !== 'undefined' ? accounts : [],
    emps: () => typeof employees !== 'undefined' ? employees : [],
    reports: () => typeof reports !== 'undefined' && Array.isArray(reports) ? reports : [],
    data: () => typeof data !== 'undefined' && Array.isArray(data) ? data : [],
    dname: c => typeof defName === 'function' ? defName(c) : ''
  };

  /* ---------- Phan quyen: them 3 chuc nang moi vao he thong quyen co san ---------- */
  const NEWP = [['handover', '🤝', 'Bàn giao ca', 'Bàn giao'], ['task', '✅', 'Giao việc', 'Giao việc'], ['emp', '👷', 'Quản lý nhân viên', 'Nhân viên']];
  try {
    NEWP.forEach(([k, , label]) => {
      if (typeof PERM_LIST !== 'undefined' && !PERM_LIST.some(p => p[0] === k)) PERM_LIST.push([k, label]);
      if (typeof PAGE_PERM !== 'undefined') PAGE_PERM[k] = k;
      if (typeof PAGE_ORDER !== 'undefined' && !PAGE_ORDER.includes(k)) PAGE_ORDER.splice(PAGE_ORDER.indexOf('database') >= 0 ? PAGE_ORDER.indexOf('database') : PAGE_ORDER.length, 0, k);
    });
    if (typeof DEF_PERMS !== 'undefined') { DEF_PERMS.handover = true; DEF_PERMS.task = true; DEF_PERMS.emp = false; }
  } catch (e) { console.error('[QLXB] phan quyen', e); }

  /* ---------- Du lieu: luu may + dong bo Apps Script (neu co) ---------- */
  const COLS = ['handover', 'task', 'empnote', 'hnote', 'emptrack', 'empphoto', 'empedit'];
  let db = load('pm_qlxb_v1', {}); COLS.forEach(c => { db[c] = db[c] || {}; });
  let pend = load('pm_qlxb_pend', []);
  let CFGJ = {};
  const save = () => { lsSet('pm_qlxb_v1', JSON.stringify(db)); lsSet('pm_qlxb_pend', JSON.stringify(pend)); };
  const list = c => Object.values(db[c]).filter(r => !r.deleted);
  const mark = (c, i) => { if (!pend.some(p => p.c === c && p.i === i)) pend.push({ c, i }); };
  function put(c, rec) { rec.id = rec.id || uid(); rec.updated = Date.now(); db[c][rec.id] = rec; mark(c, rec.id); save(); sync(); return rec; }
  function del(c, id) { if (!db[c][id]) return; db[c][id] = { id, deleted: true, updated: Date.now() }; mark(c, id); save(); sync(); }
  const url = () => ls('pm_qlxb_url') || CFGJ.qlxbUrl || QLXB_URL_DEFAULT;
  const eurl = () => ls('pm_qlxb_eurl') || CFGJ.qlxbEmpApi || EMPAPI_URL_DEFAULT;
  const apiOf = c => (c === 'emptrack' || c === 'empphoto' || c === 'empedit') ? eurl() : url();
  const tok = () => ls('pm_qlxb_token') || CFGJ.qlxbToken || CFGJ.token || QLXB_TOKEN_DEFAULT;
  function setSync(t, bad) { document.querySelectorAll('.qx-sync').forEach(e => { e.textContent = t; e.style.color = bad ? '#ffd88a' : '#91e3c4'; }); }
  let syncing = false;
  async function sync() {
    if (!url() && !eurl()) { setSync('💾 Chỉ lưu trên máy này — vào Cài đặt → “Đồng bộ Bàn giao ca / Giao việc”, dán link Apps Script (/exec)', true); return; }
    if (syncing || !navigator.onLine) return;
    syncing = true;
    try {
      const keep = []; // mục chưa có link đồng bộ tương ứng: giữ lại, gửi sau
      while (pend.length) {
        const p = pend.shift();
        if (p.c === 'empnote') continue; // đánh giá cũ chỉ lưu trên máy Admin
        const base = apiOf(p.c), rec = db[p.c][p.i];
        if (!base) { keep.push(p); continue; }
        let r;
        try {
          r = await fetch(base, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: tok(), op: 'upsert', collection: p.c, id: p.i, updated: rec ? rec.updated : Date.now(), data: rec }) }).then(x => x.json());
          if (!r.ok) throw new Error(r.error || 'Máy chủ từ chối');
        } catch (e) { pend = [p, ...pend, ...keep]; save(); throw e; }
        if (p.c === 'empphoto' && r.url && rec && db.empphoto[p.i] && db.empphoto[p.i].updated === rec.updated) { // ảnh đã lên Drive: bỏ bản nặng, giữ link
          db.empphoto[p.i] = { ...db.empphoto[p.i], dataUrl: '', url: r.url };
          if (typeof EMPS !== 'undefined' && EMPS[p.i]) { EMPS[p.i].photo = r.url; lsSet('pm_qlxb_emp', JSON.stringify(EMPS)); }
        }
        save();
      }
      pend = keep; save();
      const pull = async (base, key) => {
        const since = Math.max(0, Number(ls(key) || 0) - 60000);
        const j = await fetch(base + '?mode=list&token=' + encodeURIComponent(tok()) + '&since=' + since, { cache: 'no-store' }).then(x => x.json());
        if (!j.ok) throw new Error(j.error || 'Không tải được');
        let mx = Number(ls(key) || 0);
        (j.items || []).forEach(it => {
          mx = Math.max(mx, it.updated || 0);
          if (!db[it.collection] || it.collection === 'empnote') return;
          const cur = db[it.collection][it.id];
          if (!cur || (it.updated || 0) > (cur.updated || 0)) db[it.collection][it.id] = it.data;
        });
        lsSet(key, String(mx)); save();
      };
      if (url()) await pull(url(), 'pm_qlxb_since');
      if (eurl()) await pull(eurl(), 'pm_qlxb_since_e');
      applyEdits();
      setSync('✔ Đã đồng bộ ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
      renderAll();
    } catch (e) { setSync('⚠️ Chưa đồng bộ được: ' + (e.message || 'lỗi mạng') + ' (dữ liệu vẫn lưu trên máy)', true); }
    finally { syncing = false; }
  }

  /* ---------- Giao dien: CSS + 3 trang moi + sidebar ---------- */
  const css = document.createElement('style');
  css.textContent = `.qxp{display:flex;align-items:center;justify-content:center;cursor:pointer}.qxp b{width:54px;height:54px;border-radius:50%;background:var(--blue);border:3px solid #0c1524;color:#fff;font-size:32px;font-weight:400;line-height:48px;text-align:center;margin-top:-24px;box-shadow:0 6px 16px rgba(40,120,229,.55)}.qxp:active b{transform:scale(.94)}.qxm.on{background:#1b3554;color:#fff;font-weight:600}.nav button.qx-hide{display:none!important}.qxm{background:transparent;color:#8c9fb8;min-height:52px;padding:4px 0;border-radius:10px;font-size:11px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}.qxm span{display:block;font-size:19px;margin-bottom:2px;line-height:1}
body.locked #qxSide,body.locked #qxMask{display:none!important}#qxMask{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:1400;display:none}#qxMask.on{display:block}
#qxSide{position:fixed;top:0;bottom:0;right:0;width:min(300px,86vw);z-index:1500;background:#101b2c;border-left:1px solid var(--line);transform:translateX(105%);transition:transform .2s;padding:calc(14px + env(safe-area-inset-top)) 12px calc(14px + env(safe-area-inset-bottom));overflow-y:auto}#qxSide.on{transform:none}
.qx-sh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.qx-sh b{font-size:15px}.qx-sr{display:flex;gap:6px;margin:6px 0}.qx-sr .go{flex:1;text-align:left;background:#1b3554;border:1px solid #3b5575;color:#e5eefc;border-radius:12px;padding:12px;font-size:14px;min-height:46px;display:flex;justify-content:space-between;align-items:center}.qx-sr .go.on{background:var(--blue);border-color:#6fb0ff}.qx-sr .pn{width:46px;background:#16263c;border:1px solid #314762;border-radius:12px;font-size:16px}
.qx-bd{background:#e0524d;color:#fff;border-radius:99px;font-size:11px;padding:1px 7px;font-weight:700}.qx-note{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)}.qx-n{display:flex;gap:8px;align-items:flex-start;margin:6px 0;font-size:13px;line-height:1.35}.qx-n .pill{flex:0 0 auto}.qx-unread{border-color:#e0b341}.qx-bar{height:10px;background:#1b3554;border-radius:99px;overflow:hidden;margin:6px 0}.qx-bar i{display:block;height:100%;background:#2fc894}.qx-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.qx-acts .btn{width:auto;flex:1 1 120px;min-height:40px;font-size:13px}.qx-k{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}.qx-k div{background:rgba(13,27,45,.6);border:1px solid var(--line);border-radius:10px;padding:6px;text-align:center}.qx-k span{display:block;font-size:10px;color:var(--muted)}.qx-k b{font-size:14px}.qx-g{color:#4fe0b0}.qx-b{color:#ff9ca2}.qx-det{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}`;
  document.head.append(css);

  const FPNR_OPT = () => '<datalist id="qxFp">' + G.data().map(r => `<option value="${esc(r.fpnr)}">${esc(r.name)}</option>`).join('') + '</datalist>';
  const fillFp = () => { const w = g('qxFpWrap'); if (w) w.innerHTML = FPNR_OPT(); };
  const F = (l, c) => `<div class="field"><label>${l}</label>${c}</div>`;
  const SHIFTS = '<option>Ca 1</option><option>Ca 2</option><option>Ca 3</option>';
  const PILL = { 'Gấp': 'er', 'Quan trọng': 'wn', 'Bình thường': 'ok', 'Thấp': 'ok', 'Trung bình': 'wn', 'Đã xong': 'ok', 'Đang làm': 'wn', 'Chưa làm': 'er' };
  const pill = t => `<span class="pill ${PILL[t] || 'ok'}">${esc(t)}</span>`;

  function mount() {
    const app = document.querySelector('main.app'); if (!app) return false;
    if (g('handover')) return true;
    const sec = (id, h, p, body) => { const s = document.createElement('section'); s.id = id; s.className = 'page'; s.innerHTML = `<div class="heading"><h1>${h}</h1><p>${p}</p><p class="qx-sync hint" style="margin:4px 0 0"></p></div>${body}`; app.append(s); };
    sec('handover', '🤝 Bàn giao ca', 'Ca trước ghi tình trạng, ca sau đọc và xác nhận đã nhận', `
      <div class="card tc t-rep"><h2>Tạo phiếu bàn giao</h2>
        <div class="row2">${F('Ngày', '<input id="qxHoDate" type="date">')}${F('Khu vực', '<select id="qxHoLine"><option>EAP</option><option>USL</option><option>Chung</option></select>')}
        ${F('Ca giao', '<select id="qxHoFrom">' + SHIFTS + '</select>')}${F('Ca nhận', '<select id="qxHoTo"><option>Ca 2</option><option>Ca 3</option><option>Ca 1</option></select>')}
        ${F('Người giao', '<input id="qxHoBy" type="text">')}${F('Người nhận', '<input id="qxHoRcv" type="text" placeholder="Team Lead ca sau">')}</div>
        <div class="row2">${F('Bộ dây đang làm dở (FPNR)', '<input id="qxHoWip" list="qxFp" autocomplete="off" placeholder="Gõ mã FPNR">')}${F('Số bộ còn lại', '<input id="qxHoQty" type="number" inputmode="numeric" min="0" value="0">')}</div>
        ${F('Tình trạng máy / vật tư / board', '<textarea id="qxHoMach" placeholder="Ví dụ: máy bấm cos số 2 ổn định, dây vàng sọc đen còn ít…"></textarea>')}
        ${F('Vấn đề tồn đọng, việc ca sau cần làm ngay', '<textarea id="qxHoIssue"></textarea>')}
        ${F('Mức độ', '<select id="qxHoUrg"><option>Bình thường</option><option>Quan trọng</option><option>Gấp</option></select>')}
        <button class="btn" id="qxHoSave" type="button">Lưu phiếu bàn giao</button><div class="msg" id="qxHoMsg"></div></div>
      <div class="card tc t-list"><h2>Phiếu bàn giao</h2>${F('Hiển thị', '<select id="qxHoF"><option value="unread">Chưa đọc</option><option value="all">Tất cả</option></select>')}<div id="qxHoList"></div></div><span id="qxFpWrap"></span>`);
    sec('task', '✅ Giao việc', 'Giao việc cho Team Lead và theo dõi tiến độ', `
      <div class="card tc t-ord" id="qxTkForm"><h2>Giao việc mới</h2>
        ${F('Tiêu đề', '<input id="qxTkTitle" type="text" placeholder="Ví dụ: Rà soát 120 bộ BM4O360 sai màu dây">')}
        <div class="row2">${F('Người nhận', '<select id="qxTkTo"></select>')}${F('Khu vực', '<select id="qxTkArea"><option>EAP</option><option>USL</option><option>Chung</option></select>')}
        ${F('Hạn hoàn thành', '<input id="qxTkDue" type="datetime-local">')}${F('Ưu tiên', '<select id="qxTkPri"><option>Trung bình</option><option>Gấp</option><option>Thấp</option></select>')}</div>
        ${F('Bộ dây liên quan (FPNR)', '<input id="qxTkFp" list="qxFp" autocomplete="off">')}${F('Nội dung', '<textarea id="qxTkDesc"></textarea>')}
        <button class="btn" id="qxTkSave" type="button">Giao việc</button><div class="msg" id="qxTkMsg"></div></div>
      <div class="card tc t-list"><h2>Danh sách công việc</h2>${F('Hiển thị', '<select id="qxTkF"><option value="mine">Việc của tôi (chưa xong)</option><option value="open">Tất cả chưa xong</option><option value="all">Tất cả</option></select>')}<div id="qxTkList"></div></div>`);
    sec('emp', '👷 Quản lý nhân viên', 'Lỗi, hiệu suất, điểm mạnh và đánh giá cuối năm', `
      <div class="card tc t-sum"><h2>Tổng nhân viên</h2><div id="qxEmSum"></div><p class="hint" id="qxEmSrc" style="margin:6px 0 0"></p><button class="btn secondary" id="qxEmReload" type="button" style="min-height:40px;margin-top:8px">↻ Cập nhật từ Sheet</button></div>
      <div class="card tc t-sum"><h2>🏢 Sơ đồ tổ chức</h2><div id="qxEmOrg"></div></div>
      <div class="card tc t-sum"><h2>Bộ lọc</h2><div class="row2">${F('Năm', '<select id="qxEmY"></select>')}${F('Ca', '<select id="qxEmS"><option value="">Tất cả ca</option></select>')}
        ${F('Tìm tên / ID', '<input id="qxEmQ" type="search" autocomplete="off" placeholder="Nhập tên hoặc ID nhân viên">')}${F('Khu vực quản lý', '<select id="qxEmA"><option value="">Tất cả khu vực</option></select>')}${F('Sắp xếp', '<select id="qxEmO"><option value="def">Nhiều lỗi nhất</option><option value="abs">Vắng nhiều nhất</option><option value="name">Tên A–Z</option></select>')}</div>
        <div class="hint">Số lỗi lấy từ báo cáo hàng ngày. Vắng nghỉ, thái độ làm việc và sáng kiến do bạn nhập ở từng nhân viên (bấm vào dòng nhân viên để mở) và được lưu vào tab THEO_DOI của Google Sheet nhân viên. Bấm vào ảnh/📷 để cập nhật ảnh nhân viên.</div></div>
      <div id="qxEmList"></div>`);
    return true;
  }

  /* ---------- Bo day: diem chu y + loi hay gap ---------- */
  const LV = { N: ['Nguy hiểm', 'er'], Q: ['Quan trọng', 'wn'], B: ['Lưu ý', 'ok'] };
  function topErr(code) {
    const ks = kidsOf(code).map(r => String(r.fpnr)), has = ks.length ? x => ks.includes(String(x)) : x => String(x || '').startsWith(code), m = {};
    G.reports().filter(r => has(r.fpnr)).forEach(r => (r.defectList || []).forEach(d => { m[d.code] = (m[d.code] || 0) + (Number(d.qty) || 0); }));
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 3);
  }
  const guideFor = code => { const n = nrm(G.dname(code)); return n ? GUIDES.find(x => n.includes(nrm(x[0])) || nrm(x[0]).includes(n)) : null; };
  document.head.append(Object.assign(document.createElement('style'), { textContent: `#qxSide.qx-float{top:10px;bottom:10px;border:1px solid var(--line);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.5);transform:translateX(24px);opacity:0;pointer-events:none;transition:transform .18s,opacity .18s}#qxSide.qx-float.on{transform:none;opacity:1;pointer-events:auto}
.qx-ck{cursor:pointer;padding:9px 8px;border-radius:10px;background:rgba(13,27,45,.5);border:1px solid var(--line);font-size:14px}.qx-ck input{width:22px;height:22px;flex:0 0 auto;accent-color:#2878e5;margin:0}.qx-ck:has(input:checked){opacity:.6}.qx-note .field{margin:6px 0}` }));
  const CK = () => load('pm_qlxb_ck', {});
  const copyTxt = async txt => { try { await navigator.clipboard.writeText(txt); } catch (er) { const ta = document.createElement('textarea'); ta.value = txt; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); } };
  const progTxt = n => { const c = n.querySelectorAll('.qx-ck input:checked').length, all = n.querySelectorAll('.qx-ck').length; n.querySelector('.qx-prog').textContent = `${c}/${all} mục đã hướng dẫn`; };
  document.head.append(Object.assign(document.createElement('style'), { textContent: `.qx-img{display:block;max-width:100%;max-height:180px;border-radius:10px;margin-top:6px;border:1px solid var(--line);cursor:zoom-in}.qx-mk{background:#f2d04b;color:#1b1500;border-radius:4px;padding:0 3px;font-weight:700}.qx-tools{display:block;margin-top:4px;font-size:12px}.qx-tools a{color:#7fb8ff;margin-right:12px}.qx-tx{flex:1;min-width:0;overflow-wrap:anywhere}.qx-edit{margin:8px 0}.qx-prev .qx-img{max-height:140px}` }));
  const fmtT = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark class="qx-mk">$1</mark>');
  const plainT = n => (n.p ? n.p + ': ' : '') + String(n.t || '').replace(/\*\*/g, '') + (n.a ? ' → Khắc phục: ' + String(n.a).replace(/\*\*/g, '') : '');
  let edImg = '', edRow = null;
  const HS = () => isHS(ls('pm_qlxb_notes_url') || (CFGJ && CFGJ.qlxbNotesUrl) || '');
  async function hPost(op, data) {
    const r = await fetch(ls('pm_qlxb_notes_url') || CFGJ.qlxbNotesUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: tok(), op, by: G.me(), ...data }) }).then(x => x.json());
    if (!r.ok) throw new Error(r.error || 'Máy chủ từ chối');
    return r;
  }
  // Du lieu Sheet (neu co) thay the du lieu co san cua bo day do; diem chu y nhap them / da sua luon duoc giu
  function notesOf(code) {
    if (HS()) return ((SHEETN[code] || {}).notes || []).map(n => ({ k: 'c' + hash(n.t || n.a || String(n.row)), l: n.l || 'Q', t: n.t || '', p: n.p, a: n.a, img: n.img, row: n.row })); // chế độ Sheet: chỉ lấy dữ liệu từ Sheet
    const hn = list('hnote').filter(n => n.code === code), byOv = {};
    hn.filter(n => n.ov).forEach(n => { byOv[n.ov] = n; });
    const mapN = n => ({ k: n.id, l: n.l || 'Q', t: n.t || '', p: n.p, a: n.a, img: n.img, id: n.id, ov: n.ov });
    const base = SHEETN[code] && SHEETN[code].notes.length ? SHEETN[code].notes.map(n => ({ k: 'c' + hash(n.t || n.a), l: n.l, t: n.t, p: n.p, a: n.a, img: n.img })) : (SEED_HN[code] || []).map(([l, t, p, a], i) => ({ k: 's' + i, l, t, p, a }));
    // mục đã sửa thay đúng vị trí cũ (không nhảy xuống cuối); mục thêm mới nằm cuối
    return [...base.map(n => byOv[n.k] ? (byOv[n.k].hide ? null : mapN(byOv[n.k])) : n).filter(Boolean), ...hn.filter(n => !n.ov && !n.hide).map(mapN)];
  }
  function editForm(code, n) {
    const o = n || { l: 'Q', p: '', t: '', a: '', img: '' }, ov = n ? (n.id ? (n.ov || '') : n.k) : '';
    return `<div class="qx-edit hcard" data-code="${code}" data-id="${esc(o.id || '')}" data-ov="${esc(ov)}">
      <input type="hidden" data-ed-lv value="${esc(o.l || 'Q')}">
      <div class="field"><label>Vị trí</label><input data-ed-pos placeholder="Ví dụ X148*1S, M293*1B" value="${esc(o.p || '')}"></div>
      <div class="field"><label>Điểm chú ý (hiện phía trên hình)</label><textarea data-ed-tx placeholder="Mỗi ý một dòng, bắt đầu bằng dấu -" style="min-height:90px;font-size:15px">${esc(o.t || '')}</textarea></div>
      <div class="field" style="margin-bottom:2px"><label>Hình ảnh điểm chú ý</label></div>
      <div class="qx-acts"><label class="btn secondary" style="display:flex;align-items:center;justify-content:center;cursor:pointer">📷 Chọn / chụp ảnh<input type="file" accept="image/*" hidden data-ed-file></label><button class="btn secondary" data-ed="url" type="button">🔗 Dán link ảnh</button><button class="btn-del" data-ed="rmimg" type="button">Bỏ ảnh</button></div>
      <div class="qx-prev">${o.img ? `<img class="qx-img" src="${esc(o.img)}">` : ''}</div>
      <div class="field"><label>Hành động khắc phục (hiện phía dưới hình)</label><textarea data-ed-ac placeholder="Cần làm thế nào để không sai…" style="min-height:90px;font-size:15px">${esc(o.a || '')}</textarea></div>
      <div class="qx-acts"><button class="btn secondary" data-ed="hl" type="button">🖍 Tô nổi bật chữ đang bôi đen</button></div>
      <div class="qx-acts"><button class="btn" data-ed="save" type="button">Lưu</button><button class="btn secondary" data-ed="cancel" type="button">Hủy</button></div><div class="msg err qx-edmsg"></div></div>`;
  }

  function noteInner(code) {
    const notes = notesOf(code), errs = topErr(code), can_ = G.can('report');
    const errHtml = errs.length ? `<div style="margin-top:12px"><b style="font-size:13px">📊 Lỗi hay gặp ở bộ dây này (theo báo cáo)</b>${errs.map(([c, q]) => { const gd = guideFor(c);
      return `<div class="hcard" style="margin:6px 0"><div class="hrow"><b>${esc(c)} ${esc(G.dname(c))}</b><span class="pill er">×${f(q)}</span></div>${gd ? `<div class="hint" style="margin:6px 0 0"><span class="qx-g">✔ Làm đúng:</span> ${esc(gd[1])}<br><span class="qx-b">✖ Hay sai:</span> ${esc(gd[2])}<br><b>Khắc phục:</b> ${esc(gd[3])}</div>` : ''}</div>`; }).join('')}</div>` : '';
    const bl = t => String(t || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => /^[-•]\s*/.test(l) ? `<div class="qx-bl"><i></i><span>${fmtT(l.replace(/^[-•]\s*/, ''))}</span></div>` : `<div class="qx-pl">${fmtT(l)}</div>`).join('');
    const card = (n, ix) => `<div class="qx-pt" data-plain="${esc(plainT(n))}"><div class="qx-pt-hd"><span class="qx-pn">${ix + 1}</span>${n.p ? `<span class="qx-pos">📍 ${esc(n.p)}</span>` : ''}${can_ ? `<span class="qx-tools"><a href="#" data-qx-edit="${esc(n.k)}">✏️ sửa</a>${G.admin() ? `<a href="#" data-qx-del="${esc(n.k)}" style="color:#ff9ca2">xóa</a>` : ''}</span>` : ''}</div>${n.t ? `<div class="qx-pt-tx">${bl(n.t)}</div>` : ''}${n.img ? `<img class="qx-pt-img" src="${esc(n.img)}" alt="Hình điểm chú ý" data-qx-zoom loading="lazy">` : (can_ ? '<div class="qx-pt-noimg">📷 Chưa có hình · bấm ✏️ sửa để thêm hình</div>' : '')}${n.a ? `<div class="qx-pt-ac"><div class="qx-pt-ach">💡 Hành động khắc phục / chú ý</div>${bl(n.a)}</div>` : ''}</div>`;
    return `<div class="hrow"><b style="font-size:13px">⚠️ Điểm chú ý khi làm / hướng dẫn</b><span class="cdate">${notes.length} điểm</span></div>` +
      (notes.length ? notes.map(card).join('') : '<div class="hint">Chưa có điểm chú ý.</div>') +
      `<div class="qx-acts"><button class="btn secondary" data-qx-copy type="button">📋 Sao chép phiếu hướng dẫn</button></div>${errHtml}` +
      (can_ ? '<button class="btn secondary" data-qx-new type="button" style="min-height:40px;margin-top:10px">＋ Thêm điểm chú ý</button>' : '');
  }
  function annotate() { // bản đồ xe chỉ hiện vị trí lắp + chức năng; điểm chú ý xem ở Danh mục bên dưới
    const box = g('hInfo'); if (!box) return;
    box.querySelectorAll('.qx-note').forEach(n => n.remove());
  }
  function zoom(src) {
    let z = g('qxLb');
    if (!z) { z = document.createElement('div'); z.id = 'qxLb'; z.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:1800;display:none;align-items:center;justify-content:center;padding:12px'; z.innerHTML = '<img style="max-width:100%;max-height:100%;border-radius:10px" alt="">'; z.addEventListener('click', () => { z.style.display = 'none'; }); document.body.append(z); }
    z.firstChild.src = src; z.style.display = 'flex';
  }
  // Thu nho anh de luu gon (va de dong bo duoc): toi da 640px, uu tien <= 38.000 ky tu
  function shrink(file, big) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(file), im = new Image();
      im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('anh')); };
      im.onload = () => {
        URL.revokeObjectURL(u); let w = Math.min(big ? 1100 : 640, im.naturalWidth), q = big ? .82 : .7, out = '', lim = big ? 380000 : 38000;
        for (let i = 0; i < 10; i++) {
          const h = Math.max(1, Math.round(im.naturalHeight * w / im.naturalWidth)), c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').drawImage(im, 0, 0, w, h); out = c.toDataURL('image/jpeg', q);
          if (out.length <= lim) break; if (q > .4) q -= .1; else w = Math.round(w * .8);
        }
        res(out);
      };
      im.src = u;
    });
  }
  const prevImg = f => { f.querySelector('.qx-prev').innerHTML = edImg ? `<img class="qx-img" src="${esc(edImg)}">` : ''; };
  document.addEventListener('click', async e => {
    const a = e.target.closest('[data-qx-new],[data-qx-edit],[data-qx-del],[data-qx-reset],[data-qx-copy],[data-qx-zoom],[data-ed]'); if (!a) return;
    e.preventDefault();
    if (a.hasAttribute('data-qx-zoom')) { zoom(a.dataset.full || a.src); return; }
    const n = a.closest('.qx-note'); if (!n) return;
    const code = n.dataset.code;
    if (a.hasAttribute('data-qx-new')) { edImg = ''; edRow = null; a.outerHTML = editForm(code); return; }
    if (a.hasAttribute('data-qx-edit')) { const nt = notesOf(code).find(x => x.k === a.dataset.qxEdit); if (nt) { edImg = nt.img || ''; edRow = nt.row ? { row: nt.row, t: nt.t, a: nt.a } : null; a.closest('.qx-pt').outerHTML = editForm(code, nt); } return; }
    if (a.dataset.qxDel !== undefined) {
      const nt = notesOf(code).find(x => x.k === a.dataset.qxDel); if (!nt || !confirm('Xóa điểm chú ý này?')) return;
      if (HS()) {
        try { await hPost('del', { code, row: nt.row, prevT: nt.t, prevA: nt.a }); await loadNotes(false); } catch (er) { alert('❌ ' + (er.message || 'Không xóa được')); }
        redoHarness(); return;
      }
      if (nt.id && !nt.ov) del('hnote', nt.id); else put('hnote', nt.id ? { ...db.hnote[nt.id], hide: true } : { code, ov: nt.k, hide: true, by: G.me() });
      redoHarness(); return;
    }
    if (a.hasAttribute('data-qx-copy')) {
      const title = ((n.closest('.hcard') || n.closest('.qx-ov') || n).querySelector('b') || {}).textContent || code;
      const rows = [...n.querySelectorAll('.qx-pt')].map((r, i) => `${i + 1}. ${r.dataset.plain}`);
      await copyTxt(`PHIẾU HƯỚNG DẪN — ${title}\n${rows.join('\n') || '(chưa có điểm chú ý)'}`);
      const o = a.textContent; a.textContent = '✔ Đã sao chép'; setTimeout(() => { a.textContent = o; }, 1800); return;
    }
    const fm = a.closest('.qx-edit'), ed = a.dataset.ed, msg = fm.querySelector('.qx-edmsg');
    if (ed === 'cancel') redoHarness();
    else if (ed === 'hl') {
      const ta = fm._ta && fm.contains(fm._ta) ? fm._ta : fm.querySelector('[data-ed-tx]'), s = ta.selectionStart, en = ta.selectionEnd;
      if (s === en) { msg.textContent = 'Hãy bôi đen đoạn chữ cần tô trước'; return; }
      msg.textContent = ''; ta.value = ta.value.slice(0, s) + '**' + ta.value.slice(s, en) + '**' + ta.value.slice(en); ta.focus();
    } else if (ed === 'url') { const u = prompt('Dán link ảnh, hoặc đường dẫn ảnh trong dự án (ví dụ img/giac-tui-khi.jpg):', edImg.startsWith('data:') ? '' : edImg); if (u && u.trim()) { edImg = u.trim(); prevImg(fm); } }
    else if (ed === 'rmimg') { edImg = ''; prevImg(fm); }
    else if (ed === 'save') {
      const tx = fm.querySelector('[data-ed-tx]').value.trim(), ac = fm.querySelector('[data-ed-ac]').value.trim(); if (!tx && !ac) { msg.textContent = '❌ Nhập mô tả hoặc hành động khắc phục'; return; }
      if (HS()) {
        msg.textContent = '⌛ Đang lưu lên Google Sheet…';
        try {
          await hPost('save', { code, row: edRow ? edRow.row : 0, prevT: edRow ? edRow.t : '', prevA: edRow ? edRow.a : '', l: fm.querySelector('[data-ed-lv]').value, p: fm.querySelector('[data-ed-pos]').value.trim(), t: tx, a: ac, img: edImg });
          edImg = ''; edRow = null; await loadNotes(false); redoHarness();
        } catch (er) { msg.textContent = '❌ ' + (er.message || 'Không lưu được lên Sheet'); }
        return;
      }
      const rec = { code, l: fm.querySelector('[data-ed-lv]').value, p: fm.querySelector('[data-ed-pos]').value.trim(), t: tx, a: ac, img: edImg, by: G.me() };
      if (fm.dataset.id) rec.id = fm.dataset.id; if (fm.dataset.ov) rec.ov = fm.dataset.ov;
      put('hnote', rec); edImg = ''; redoHarness();
    }
  });
  document.addEventListener('focusin', e => { const t = e.target.closest && e.target.closest('[data-ed-tx],[data-ed-ac]'); if (t) { const f = t.closest('.qx-edit'); if (f) f._ta = t; } });
  document.addEventListener('change', async e => {
    const i = e.target.closest('[data-ed-file]'); if (!i || !i.files[0]) return;
    const fm = i.closest('.qx-edit'); try { edImg = await shrink(i.files[0], HS()); prevImg(fm); } catch (er) { fm.querySelector('.qx-edmsg').textContent = '❌ Không đọc được ảnh này'; } i.value = '';
  });
  document.addEventListener('change', e => {
    const i = e.target.closest('[data-qx-ck]'); if (!i) return;
    const n = i.closest('.qx-note'), all = CK(); (all[n.dataset.code] = all[n.dataset.code] || {})[i.dataset.qxCk] = i.checked;
    lsSet('pm_qlxb_ck', JSON.stringify(all)); progTxt(n);
  });
  function redoHarness() { const b = g('hInfo'); if (b) { b.querySelectorAll('.hcard[data-qx]').forEach(c => { c.querySelector('.qx-note')?.remove(); delete c.dataset.qx; }); annotate(); } renderCat(); renderHov(true); }

  /* ---------- Danh muc bo day (tim ma / ten Anh / ten Viet) + du lieu tu Google Sheets ---------- */
  let SHEETN = load('pm_qlxb_hcsv', {}); // { ma: { grp, en, vn, notes: [{l, p, t}] } }
  let openCat = '', hmode = ls('pm_qlxb_hmode') === 'USL' ? 'USL' : 'EAP';
  const lineOf = code => { const k = kidsOf(code)[0]; return k ? String(k.line || '').toUpperCase() : ''; };
  const isHS = u => /script\.google\.com\/macros\//.test(u || '');
  const NURL = () => ls('pm_qlxb_notes_url') || CFGJ.qlxbNotesUrl || '';
  const hash = s => { let h = 5381; for (const c of String(s)) h = ((h << 5) + h + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  const lvOf = v => { const x = nrm(v); return x.includes('nguy') ? 'N' : x.includes('quan') ? 'Q' : 'B'; };
  const hrRows = () => typeof HR !== 'undefined' && Array.isArray(HR) ? HR : [];
  const codeOfHR = r => (String(r[1]).match(/BM4O\d{3}/) || [])[0];
  const kidsOf = code => { const seen = new Set(); return G.data().filter(r => (String(r.group || '').startsWith(code) || String(r.fpnr).startsWith(code)) && !seen.has(r.fpnr) && seen.add(r.fpnr)); };
  function meta(code) {
    const s = SHEETN[code] || {}, c = SEED_CAT[code] || [], r = hrRows().find(x => codeOfHR(x) === code);
    const en = s.en || c[1] || (r ? String(r[1]).replace(/^\d+_/, '').replace(/_?BM4O\d{3}.*$/i, '').replace(/_/g, ' ') : code);
    return { grp: s.grp || c[0] || 'Khác', en, vn: s.vn || c[2] || (r ? r[2] : ''), loc: r ? r[3] : '' };
  }
  const catCodes = () => [...new Set([...Object.keys(SEED_CAT), ...Object.keys(SHEETN), ...hrRows().map(codeOfHR).filter(Boolean)])].sort();
  function parseNotesCsv(text) {
    if (typeof csvRows !== 'function') throw new Error('Thiếu hàm đọc CSV của app');
    const all = csvRows(text), hi = all.findIndex(r => r.some(x => /^(ma|code)/.test(nrm(x).trim())) && r.some(x => nrm(x).includes('diem chu y')));
    if (hi < 0) throw new Error('Không thấy dòng tiêu đề (cần cột MÃ và ĐIỂM CHÚ Ý)');
    const head = all[hi].map(x => nrm(x).trim()), col = re => head.findIndex(x => re.test(x));
    const c = { code: col(/^(ma|code)/), grp: col(/nhom|group/), en: col(/ten anh|english|^en$/), vn: col(/ten viet|tieng viet|^vn$|mo ta/), lv: col(/muc|level/), pos: col(/vi tri|position/), txt: col(/diem chu y|ghi chu|note|noi dung/), img: col(/^(anh|hinh|image|img)/), act: col(/hanh dong|khac phuc|action/) };
    const out = {};
    all.slice(hi + 1).forEach(r => {
      const code = ((r[c.code] || '').toUpperCase().match(/BM4O\d{3}/) || [])[0]; if (!code) return;
      const o = out[code] || (out[code] = { grp: '', en: '', vn: '', notes: [] }), v = i => i >= 0 ? (r[i] || '').trim() : '';
      o.grp = o.grp || v(c.grp); o.en = o.en || v(c.en); o.vn = o.vn || v(c.vn);
      const tx = v(c.txt), ac = v(c.act); if (tx || ac) o.notes.push({ l: lvOf(v(c.lv)), p: v(c.pos), t: tx, a: ac, img: v(c.img) });
    });
    if (!Object.keys(out).length) throw new Error('Không có dòng dữ liệu hợp lệ');
    return out;
  }
  async function loadNotes(show) {
    const url = NURL(), msg = g('qxNotesMsg'), say = (x, bad) => { if (show && msg) { msg.textContent = x; msg.classList.toggle('err', !!bad); } };
    if (!url) { say('❌ Chưa nhập link CSV', true); return; }
    try {
      if (isHS(url)) {
        const j = await fetch(url + (url.includes('?') ? '&' : '?') + 'mode=notes&token=' + encodeURIComponent(tok()), { cache: 'no-store' }).then(x => x.json());
        if (!j.ok) throw new Error(j.error || 'Không tải được');
        SHEETN = j.notes || {};
      } else {
        const res = await fetch(url, { cache: 'no-store' }); if (!res.ok) throw new Error('HTTP ' + res.status);
        SHEETN = parseNotesCsv(await res.text());
      }
      lsSet('pm_qlxb_hcsv', JSON.stringify(SHEETN));
      say(`✅ Đã đồng bộ ${Object.keys(SHEETN).length} bộ dây từ Google Sheets`); redoHarness();
    } catch (e) { say('❌ ' + (e.message || 'Không tải được') + '. Kiểm tra link CSV đã xuất bản.', true); }
    const i = g('qxNotesInfo'); if (i) i.textContent = Object.keys(SHEETN).length ? `Đang dùng dữ liệu Sheet cho ${Object.keys(SHEETN).length} bộ dây` : 'Chưa có dữ liệu Sheet, đang dùng dữ liệu có sẵn';
  }
  const photoKey = (c, m) => {
    const x = nrm(`${(m && m.en) || ''} ${c}`);
    return /airbag/.test(x) ? 'cut' : /phud/.test(x) ? 'phud' : /solar/.test(x) ? 'sola' : /audio|speaker/.test(x) ? 'loa' : /\bmal\b/.test(x) ? 'ketnoi' : /roof/.test(x) ? 'top' : /carpet|floor/.test(x) ? 'floor' : /rear.?seat/.test(x) ? 'seatB' : /seat/.test(x) ? (/\bvl\b/.test(x) ? 'seatL' : 'seatR') : /door/.test(x) ? (/passenger/.test(x) ? 'doorR' : 'doorL') : /cockpit|miko/.test(x) ? 'cockpit' : /topper/.test(x) ? 'dash' : /rear.?bumper/.test(x) ? 'rear' : /bumper|front/.test(x) ? 'front' : 'explode';
  };
  const PFILE = { phud: 'PHUD', loa: 'loabmw' }; // tên file trong thư mục xe/ (chỉ dùng 1 thư mục ảnh xe)
    const photoImg = (c, m, zm) => { const k = photoKey(c, m); return `<img src="xe/${PFILE[k] || k}.webp" alt="" loading="lazy" decoding="async"${zm ? ' data-qx-zoom' : ''} onerror="this.remove()">`; };
  function hovOf(code) {
    const m = meta(code), n = notesOf(code), ks = kidsOf(code), ln = lineOf(code);
    return `<div class="qx-ov qx-hov"><div class="qx-hov-bar"><button type="button" class="qx-hov-back" data-cat-close aria-label="Đóng">‹</button><div class="qx-hov-t"><b>${code} · ${esc(m.en || '')}</b>${m.vn ? `<small>${esc(m.vn)}</small>` : ''}</div></div>
      <div class="qx-ov-body"><div class="qx-hov-ph">${photoImg(code, m, true)}</div><div class="qx-pc-name">${esc(m.en || code)}</div><div class="qx-pc-sub">${code}${m.vn ? ' · ' + esc(m.vn) : ''}</div>
      <div class="qx-pc-tags"><span>${esc(m.grp || 'Khác')}</span>${ln ? `<span>${esc(ln)}</span>` : ''}<span>${ks.length} FPNR con</span><span>${n.length ? n.length + ' điểm chú ý' : 'Chưa có điểm chú ý'}</span></div>
      ${m.loc ? `<div class="qx-pc-info" style="padding:10px 0 0">📍 ${esc(m.loc)}</div>` : ''}
      ${ks.length ? `<div class="qx-pc-info" style="padding:6px 0 0">FPNR con: ${ks.map(k => esc(k.fpnr)).join(' · ')}</div>` : ''}
      <button class="btn secondary" data-cat-map type="button" style="min-height:42px;margin:12px 0 4px">🗺 Xem vị trí trên xe</button>
      <div class="qx-pd" style="margin:10px 0 0"><div class="qx-note" data-code="${code}">${noteInner(code)}</div></div></div></div>`;
  }
  function renderHov(force) {
    let h = g('qxHov');
    if (!openCat) { if (h) h.remove(); document.body.style.overflow = ''; return; }
    if (!h) { h = document.createElement('div'); h.id = 'qxHov'; document.body.append(h); }
    if (!force && h.dataset.code === openCat && h.querySelector('.qx-edit')) return; // đang soạn: không vẽ lại
    const old = h.querySelector('.qx-ov'), st = old ? old.scrollTop : 0, same = h.dataset.code === openCat;
    h.dataset.code = openCat; h.innerHTML = hovOf(openCat); document.body.style.overflow = 'hidden';
    const ov = h.querySelector('.qx-ov'); if (ov && same) ov.scrollTop = st;
  }
  document.addEventListener('click', e => {
    const h = e.target.closest('#qxHov'); if (!h) return;
    if (e.target.closest('[data-cat-close]')) { openCat = ''; renderCat(); }
    else if (e.target.closest('[data-cat-map]')) {
      const code = h.dataset.code; openCat = ''; renderCat();
      const hq = g('hQ'); if (hq) { hq.value = code; hq.dispatchEvent(new Event('input', { bubbles: true })); const v = g('hv'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
  });
  function renderCat() {
    const box = g('qxCatList'); if (!box) return;
    const q = nrm(g('qxCatQ').value.trim()), fl = g('qxCatF').value;
    const all = catCodes().map(c => ({ c, m: meta(c), n: notesOf(c), ln: lineOf(c) })), noData = !G.data().length, cnt = { EAP: 0, USL: 0 };
    all.forEach(x => { if (cnt[x.ln] !== undefined) cnt[x.ln]++; });
    document.querySelectorAll('#qxHMode button').forEach(b => { b.classList.toggle('on', b.dataset.hm === hmode); b.textContent = `${b.dataset.hm} · ${cnt[b.dataset.hm]}`; });
    const L = all.filter(x => (q || noData || x.ln === hmode) && (!q || nrm(`${x.c} ${x.m.en} ${x.m.vn} ${x.m.grp}`).includes(q)) && (!fl || (fl === 'none' ? !x.n.length : x.n.some(n => n.l === fl))));
    const src = box.parentElement.querySelector('.qx-src'); if (src) src.textContent = HS() ? `Google Sheets · ${Object.values(SHEETN).filter(v => v.notes && v.notes.length).length}/${Object.keys(SHEETN).length} bộ dây đã có điểm chú ý` : Object.keys(SHEETN).length ? `Google Sheets (${Object.keys(SHEETN).length} bộ dây) + bổ sung` : 'Dữ liệu có sẵn + bổ sung';
    const RA = [[1.3, 1.05, 1.2], [1.05, 1.3, 1.15]]; // tỉ lệ cao/rộng so le giữa 2 cột
    const tileH = (x, i) => {
      const lv = 'q', r = RA[i % 2][Math.floor(i / 2) % 3];
      return `<div class="qx-tl qx-ht" data-cat-open="${x.c}" role="button" tabindex="0" style="aspect-ratio:1/${r}"><span class="qx-hph">${photoImg(x.c, x.m)}</span><i class="qx-tl-badge ${x.n.length ? lv : 'z'}">${x.n.length ? '⚠ ' + x.n.length + ' điểm' : 'Chưa có'}</i><div class="qx-tl-info"><b>${x.c}</b><small>${esc(x.m.en || '')}</small></div></div>`;
    };
    box.innerHTML = L.length ? `<div class="hint" style="margin:0 0 8px">${L.length} bộ dây · chạm vào bộ dây để đọc điểm chú ý</div><div class="qx-mas"><div class="qx-mc">${L.filter((_, i) => i % 2 === 0).map((x, k) => tileH(x, k * 2)).join('')}</div><div class="qx-mc qx-mc2">${L.filter((_, i) => i % 2 === 1).map((x, k) => tileH(x, k * 2 + 1)).join('')}</div></div>` : '<div class="empty">Không tìm thấy bộ dây phù hợp</div>';
    renderHov();
  }
  function mountCat() {
    const hs = g('harness'); if (!hs || g('qxCat')) return;
    const c = document.createElement('div'); c.className = 'card tc t-har'; c.id = 'qxCat';
    c.innerHTML = `<h2>📚 Danh mục bộ dây &amp; điểm chú ý</h2><div class="qx-seg" id="qxHMode"><button type="button" data-hm="EAP">EAP</button><button type="button" data-hm="USL">USL</button></div><div class="field"><input id="qxCatQ" type="search" placeholder="Tìm mã BM4Oxxx, tên Anh, tên Việt…" autocomplete="off"></div>
      <div class="row2">${F('Lọc', '<select id="qxCatF"><option value="">Tất cả</option><option value="N">Có điểm Nguy hiểm</option><option value="Q">Có điểm Quan trọng</option><option value="none">Chưa có điểm chú ý</option></select>')}<div class="field"><label>Nguồn dữ liệu</label><div class="hint qx-src" style="margin:12px 0 0"></div></div></div><div id="qxCatList"></div>`;
    const vc = hs.querySelector('.card.t-har:not(#qxCat)'), hd = hs.querySelector('.heading'); if (vc) vc.after(c); else if (hd) hd.after(c); else hs.prepend(c);
    g('qxCatQ').addEventListener('input', renderCat); g('qxCatF').addEventListener('change', renderCat);
    g('qxHMode').addEventListener('click', e => { const b = e.target.closest('[data-hm]'); if (b) { hmode = b.dataset.hm; lsSet('pm_qlxb_hmode', hmode); openCat = ''; renderCat(); } });
    c.addEventListener('click', e => {
      const tl = e.target.closest('[data-cat-open]'); if (tl) { openCat = tl.dataset.catOpen; renderCat(); return; }
      const card = e.target.closest('[data-cat]'); if (!card) return; const code = card.dataset.cat;
      if (e.target.closest('[data-cat-t]')) { openCat = openCat === code ? '' : code; renderCat(); }
      else if (e.target.closest('[data-cat-map]')) { const hq = g('hQ'); if (hq) { hq.value = code; hq.dispatchEvent(new Event('input', { bubbles: true })); const v = g('hv'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
    });
  }
  function fillSet() {
    const a = g('qxSyncUrl'); if (a && !a.value) a.value = url();
    const t = g('qxSyncTok'); if (t && !t.value) t.value = ls('pm_qlxb_token');
    const e = g('qxEmpUrl'); if (e && !e.value) e.value = EURL();
    const e2 = g('qxEmpApi'); if (e2 && !e2.value) e2.value = eurl();
  }
  function mountSettings() {
    const dbp = g('database'); if (!dbp || g('qxSetCard')) return;
    const c = document.createElement('div'); c.className = 'card tc t-set'; c.id = 'qxSetCard';
    c.innerHTML = `<h2>Điểm chú ý bộ dây (Google Sheets)</h2><p class="hint">Khuyên dùng: dán link Apps Script (/exec) của file Sheet “Điểm chú ý bộ dây” (mỗi bộ dây một tab), app tự lấy và có thể sửa / thêm ảnh ngay trong app. Hoặc dùng link CSV, mỗi dòng là một điểm chú ý. Cột: <b>MÃ</b> (BM4O050), <b>NHÓM</b>, <b>TÊN ANH</b>, <b>TÊN VIỆT</b>, <b>MỨC ĐỘ</b> (Nguy hiểm / Quan trọng / Lưu ý), <b>VỊ TRÍ</b>, <b>ĐIỂM CHÚ Ý</b> (mô tả), <b>HÀNH ĐỘNG KHẮC PHỤC</b>, <b>ẢNH</b>. Xuất bản tab đó dạng CSV rồi dán link vào đây. Bộ dây nào có dòng trong Sheet sẽ dùng dữ liệu Sheet thay cho dữ liệu có sẵn.</p>
      ${F('Link điểm chú ý (Apps Script /exec hoặc CSV)', '<input id="qxNotesUrl" type="url" placeholder="https://script.google.com/macros/s/.../exec">')}<button class="btn secondary" id="qxNotesSave" type="button">Lưu &amp; đồng bộ điểm chú ý</button><div class="msg" id="qxNotesMsg" role="status"></div><p class="hint" id="qxNotesInfo"></p>`;
    const np = g('noperm'); if (np && np.parentElement === dbp) dbp.insertBefore(c, np); else dbp.append(c);
    g('qxNotesUrl').value = NURL();
    g('qxNotesSave').addEventListener('click', () => { lsSet('pm_qlxb_notes_url', g('qxNotesUrl').value.trim()); loadNotes(true); });
    const c2 = document.createElement('div'); c2.className = 'card tc t-set'; c2.id = 'qxSetCard2';
    c2.innerHTML = `<h2>Đồng bộ Bàn giao ca / Giao việc (Google Sheets)</h2><p class="hint">Dán link Web App của Apps Script (kết thúc bằng <b>/exec</b>) để mọi tài khoản dùng chung dữ liệu. Để tất cả máy tự có, hãy thêm <b>"qlxbUrl": "link /exec"</b> vào config.json.</p>
      ${F('Link Apps Script (/exec)', '<input id="qxSyncUrl" type="url" placeholder="https://script.google.com/macros/s/.../exec">')}${F('Mã bảo vệ (token) — để trống nếu script không đặt', '<input id="qxSyncTok" type="text" autocomplete="off">')}<button class="btn secondary" id="qxSyncSave" type="button">Lưu &amp; đồng bộ ngay</button><div class="msg" id="qxSyncMsg" role="status"></div>`;
    const c3 = document.createElement('div'); c3.className = 'card tc t-set'; c3.id = 'qxSetCard3';
    c3.innerHTML = `<h2>Nhân viên mở rộng (trang Quản lý nhân viên)</h2><p class="hint">Cột: <b>STT, ID, HỌ VÀ TÊN, GIỚI TÍNH, NĂM SINH, ĐỊA CHỈ, SỐ ĐIỆN THOẠI, NGÀY VÀO CÔNG TY</b>. Thêm cột <b>CA</b> (A / B…), <b>THÁI ĐỘ LÀM VIỆC</b>, <b>SÁNG KIẾN</b> nếu muốn hiện thêm. Xuất bản dạng CSV rồi dán link vào đây (đã điền sẵn link hiện tại).</p>
      ${F('Link CSV nhân viên', '<input id="qxEmpUrl" type="url">')}${F('Link Apps Script của file nhân viên (/exec) — lưu ảnh &amp; theo dõi', '<input id="qxEmpApi" type="url" placeholder="https://script.google.com/macros/s/.../exec">')}<button class="btn secondary" id="qxEmpSave" type="button">Lưu &amp; đồng bộ nhân viên</button><div class="msg" id="qxEmpMsg" role="status"></div><p class="hint" id="qxEmpInfo"></p>`;
    c.after(c2); c2.after(c3);
    fillSet();
    g('qxSyncSave').addEventListener('click', () => {
      lsSet('pm_qlxb_url', g('qxSyncUrl').value.trim()); lsSet('pm_qlxb_token', g('qxSyncTok').value.trim()); lsSet('pm_qlxb_since', '0');
      const m = g('qxSyncMsg'); m.classList.toggle('err', !url()); m.textContent = url() ? '✅ Đã lưu. Đang đồng bộ — xem trạng thái ở đầu trang Bàn giao ca.' : '❌ Chưa nhập link Apps Script';
      sync();
    });
    g('qxEmpSave').addEventListener('click', () => { lsSet('pm_qlxb_emp_url', g('qxEmpUrl').value.trim()); lsSet('pm_qlxb_eurl', g('qxEmpApi').value.trim()); lsSet('pm_qlxb_since_e', '0'); loadEmpSheet(true); sync(); });
  }

  /* ---------- Ban giao ca ---------- */
  function renderHO() {
    if (!g('handover')) return;
    fillFp();
    const all = g('qxHoF').value === 'all';
    const L = list('handover').filter(r => all || !r.read).sort((a, b) => String(b.date).localeCompare(String(a.date)) || b.updated - a.updated);
    g('qxHoList').innerHTML = L.length ? L.map(r => `<div class="hcard${r.read ? '' : ' qx-unread'}"><div class="hrow"><b>${esc(r.from)} → ${esc(r.to)} · ${esc(r.line)}</b>${pill(r.urg)}</div>
      <div class="hc-o">${fmtD(r.date)} · ${esc(r.by || '')}${r.rcv ? ' → ' + esc(r.rcv) : ''}</div>
      ${r.wip ? `<div class="hint" style="margin:6px 0 0">📦 Làm dở: <b>${esc(r.wip)}</b> · còn ${f(r.qty)} bộ</div>` : ''}
      ${r.mach ? `<div class="hint" style="margin:6px 0 0">🛠 ${esc(r.mach)}</div>` : ''}${r.issue ? `<div class="hint" style="margin:6px 0 0;color:#e5eefc">❗ ${esc(r.issue)}</div>` : ''}
      <div class="qx-acts">${r.read ? `<span class="hint" style="margin:0">✔ ${esc(r.readBy || '')} đã đọc ${fmtDT(r.readAt)}</span>` : `<button class="btn" data-ho="read" data-id="${r.id}" type="button">✔ Đã đọc & nhận bàn giao</button>`}
      ${G.admin() ? `<button class="btn-del" data-ho="del" data-id="${r.id}" type="button">Xóa</button>` : ''}</div></div>`).join('') : '<div class="empty">Không có phiếu bàn giao nào</div>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ho]'); if (!b) return;
    const r = db.handover[b.dataset.id]; if (!r) return;
    if (b.dataset.ho === 'del') { if (confirm('Xóa phiếu bàn giao này?')) { del('handover', r.id); renderHO(); renderSide(); } return; }
    put('handover', { ...r, read: true, readBy: G.me(), readAt: new Date().toISOString() }); renderHO(); renderSide();
  });
  function saveHO() {
    const m = g('qxHoMsg'), flash = (t, bad) => { m.textContent = t; m.classList.toggle('err', !!bad); setTimeout(() => { m.textContent = ''; }, 3500); };
    const issue = g('qxHoIssue').value.trim(), mach = g('qxHoMach').value.trim(), wip = g('qxHoWip').value.trim();
    if (!issue && !mach && !wip) return flash('❌ Hãy nhập ít nhất một nội dung bàn giao', true);
    if (g('qxHoFrom').value === g('qxHoTo').value) return flash('❌ Ca giao và ca nhận phải khác nhau', true);
    put('handover', { date: g('qxHoDate').value || today(), line: g('qxHoLine').value, from: g('qxHoFrom').value, to: g('qxHoTo').value, by: g('qxHoBy').value.trim() || G.me(), rcv: g('qxHoRcv').value.trim(), wip, qty: toNum(g('qxHoQty').value), mach, issue, urg: g('qxHoUrg').value, read: false });
    ['qxHoIssue', 'qxHoMach', 'qxHoWip', 'qxHoRcv'].forEach(i => { g(i).value = ''; }); g('qxHoQty').value = 0;
    flash('✅ Đã lưu phiếu bàn giao'); renderHO(); renderSide();
  }

  /* ---------- Giao viec ---------- */
  const overdue = t => t.status !== 'Đã xong' && t.due && new Date(t.due).getTime() < Date.now();
  function renderTK() {
    if (!g('task')) return;
    fillFp();
    const cur = g('qxTkTo').value, names = [...new Set(['Admin', ...G.accounts().map(a => a.user)])];
    g('qxTkTo').innerHTML = names.map(n => `<option>${esc(n)}</option>`).join(''); if (names.includes(cur)) g('qxTkTo').value = cur;
    g('qxTkForm').style.display = (G.admin() || G.can('report')) ? '' : 'none';
    const fl = g('qxTkF').value, me = G.me();
    const L = list('task').filter(t => fl === 'all' || (t.status !== 'Đã xong' && (fl === 'open' || t.to === me)))
      .sort((a, b) => (overdue(b) - overdue(a)) || String(a.due || '9').localeCompare(String(b.due || '9')));
    g('qxTkList').innerHTML = L.length ? L.map(t => `<div class="hcard"><div class="hrow"><b>${esc(t.title)}</b>${pill(t.pri)}</div>
      <div class="hc-o">👤 ${esc(t.to)} · giao bởi ${esc(t.by || '')} · ${esc(t.area)}${t.fp ? ' · ' + esc(t.fp) : ''}</div>
      <div class="hint" style="margin:6px 0 0;${overdue(t) ? 'color:#ff9ca2' : ''}">⏰ Hạn ${fmtDT(t.due) || '—'}${overdue(t) ? ' · QUÁ HẠN' : ''}</div>
      ${t.desc ? `<div class="hint" style="margin:6px 0 0;color:#e5eefc">${esc(t.desc)}</div>` : ''}
      <div class="qx-bar"><i style="width:${t.prog || 0}%"></i></div>
      <div class="row2"><div class="field" style="margin:0"><label>Tiến độ ${f(t.prog || 0)}%</label><input type="range" min="0" max="100" step="5" value="${t.prog || 0}" data-tk="prog" data-id="${t.id}"></div>
      <div class="field" style="margin:0"><label>Trạng thái</label><select data-tk="st" data-id="${t.id}">${['Chưa làm', 'Đang làm', 'Đã xong'].map(s => `<option${t.status === s ? ' selected' : ''}>${s}</option>`).join('')}</select></div></div>
      ${(t.notes || []).slice(-3).map(n => `<div class="hint" style="margin:4px 0 0">💬 ${esc(n.t)} <span style="opacity:.7">— ${esc(n.by)}</span></div>`).join('')}
      <div class="row2" style="margin-top:8px"><input data-tk-note="${t.id}" placeholder="Ghi chú tiến độ…" style="min-height:44px"><button class="btn secondary" data-tk="note" data-id="${t.id}" type="button" style="min-height:44px">Gửi ghi chú</button></div>
      ${(G.admin() || t.by === me) ? `<div class="qx-acts"><button class="btn-del" data-tk="del" data-id="${t.id}" type="button">Xóa</button></div>` : ''}</div>`).join('') : '<div class="empty">Không có công việc nào</div>';
  }
  document.addEventListener('change', e => {
    const el = e.target.closest('[data-tk]'); if (!el || !['prog', 'st'].includes(el.dataset.tk)) return;
    const t = db.task[el.dataset.id]; if (!t) return;
    const n = { ...t };
    if (el.dataset.tk === 'prog') { n.prog = toNum(el.value); if (n.prog >= 100) n.status = 'Đã xong'; else if (n.prog > 0 && n.status === 'Chưa làm') n.status = 'Đang làm'; }
    else { n.status = el.value; if (el.value === 'Đã xong') n.prog = 100; }
    put('task', n); renderTK(); renderSide();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tk]'); if (!b || !['note', 'del'].includes(b.dataset.tk)) return;
    const t = db.task[b.dataset.id]; if (!t) return;
    if (b.dataset.tk === 'del') { if (confirm('Xóa công việc này?')) { del('task', t.id); renderTK(); renderSide(); } return; }
    const inp = document.querySelector(`[data-tk-note="${t.id}"]`), tx = inp.value.trim(); if (!tx) return;
    put('task', { ...t, notes: [...(t.notes || []), { t: tx, by: G.me(), at: Date.now() }] }); renderTK();
  });
  function saveTK() {
    const m = g('qxTkMsg'), title = g('qxTkTitle').value.trim();
    const flash = (t, bad) => { m.textContent = t; m.classList.toggle('err', !!bad); setTimeout(() => { m.textContent = ''; }, 3500); };
    if (!title) return flash('❌ Nhập tiêu đề công việc', true);
    put('task', { title, to: g('qxTkTo').value, area: g('qxTkArea').value, due: g('qxTkDue').value, pri: g('qxTkPri').value, fp: g('qxTkFp').value.trim(), desc: g('qxTkDesc').value.trim(), by: G.me(), status: 'Chưa làm', prog: 0, notes: [] });
    ['qxTkTitle', 'qxTkFp', 'qxTkDesc'].forEach(i => { g(i).value = ''; });
    flash('✅ Đã giao việc'); renderTK(); renderSide();
  }

  /* ---------- Quan ly nhan vien ---------- */
  /* ---------- Danh sach nhan vien tu Google Sheets (ho ten, nam sinh, dia chi, SDT, [ca], [thai do], [sang kien]) ---------- */
  const EMP_CSV_DEF = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vStbjgCmowvOlDqicI6jd9HhqBOSbyoXCgNk3kiYuuyGFw_yrYXupezzdYqmgu-eL0qkHlausHsksHH/pub?output=csv';
  const EURL = () => ls('pm_qlxb_emp_url') || CFGJ.qlxbEmpUrl || EMP_CSV_DEF;
  let EMPS = load('pm_qlxb_emp', {}); // { id: { name, sex, birth, addr, phone, join, shift, att, ini } }
  const shLabel = s => s ? (/^ca\b/i.test(s) ? s : 'Ca ' + s) : 'Chưa xếp ca';
  function parseEmpCsv(text) {
    if (typeof csvRows !== 'function') throw new Error('Thiếu hàm đọc CSV của app');
    const all = csvRows(text), hi = all.findIndex(r => r.some(x => /^id$|^ma nv|^ma so/.test(nrm(x).trim())) && r.some(x => /ho va ten|ho ten/.test(nrm(x))));
    if (hi < 0) throw new Error('Không thấy dòng tiêu đề (cần cột ID và HỌ VÀ TÊN)');
    const head = all[hi].map(x => nrm(x).trim()), col = re => head.findIndex(x => re.test(x));
    const c = { id: col(/^id$|^ma nv|^ma so/), name: col(/ho va ten|ho ten/), sex: col(/gioi tinh/), birth: col(/nam sinh|ngay sinh/), addr: col(/dia chi|que quan/), phone: col(/dien thoai|sdt/), join: col(/ngay vao/), shift: col(/^ca$|^ca lam|^ca /), att: col(/thai do/), ini: col(/sang kien/), title: col(/chuc danh|chuc vu|^vi tri|position|^title|job/), area: col(/khu vuc|bo phan|^area|quan ly|^vung/), photo: col(/hinh anh|^anh$|photo/) };
    const out = {};
    all.slice(hi + 1).forEach(r => {
      const v = i => i >= 0 ? String(r[i] || '').trim() : ''; let id = v(c.id); if (!id && v(c.name)) id = 'n' + hash(nrm(v(c.name))); if (!id) return;
      if (out[id]) id = id + '#' + hash(nrm(v(c.name)));
      out[id] = { name: v(c.name), sex: v(c.sex), birth: v(c.birth), addr: v(c.addr), phone: v(c.phone), join: v(c.join), shift: v(c.shift), att: v(c.att), ini: v(c.ini), title: v(c.title), area: v(c.area), photo: v(c.photo) };
    });
    if (!Object.keys(out).length) throw new Error('Không có dòng nhân viên hợp lệ');
    return out;
  }
  async function loadEmpSheet(show) {
    const msg = g('qxEmpMsg'), say = (x, bad) => { if (show && msg) { msg.textContent = x; msg.classList.toggle('err', !!bad); } };
    try {
      const res = await fetch(EURL(), { cache: 'no-store' }); if (!res.ok) throw new Error('HTTP ' + res.status);
      EMPS = parseEmpCsv(await res.text()); applyEdits();
      say(`✅ Đã đồng bộ ${Object.keys(EMPS).length} nhân viên từ Google Sheets`);
    } catch (e) { say('❌ ' + (e.message || 'Không tải được') + '. Kiểm tra link CSV đã xuất bản.', true); }
    const i = g('qxEmpInfo'); if (i) i.textContent = Object.keys(EMPS).length ? `Đang dùng danh sách Sheet: ${Object.keys(EMPS).length} nhân viên` : 'Chưa có dữ liệu nhân viên từ Sheet';
    renderEMSoft();
  }
  function dg(x) { return String(x || '').replace(/\D/g, '').replace(/^0+/, ''); }
  function shk(x) { return String(x || '').trim().toUpperCase().replace(/^CA\s*/, ''); }
  function applyEdits() {
    Object.values(db.empedit || {}).forEach(e => {
      const s = EMPS[e.id]; if (!s || e.deleted) return;
      const same = shk(s.shift) === shk(e.shift) && String(s.addr || '').trim() === String(e.addr || '').trim() && dg(s.phone) === dg(e.phone);
      if (same && !pend.some(p => p.c === 'empedit' && p.i === e.id)) { delete db.empedit[e.id]; return; } // Sheet đã khớp: bỏ bản tạm
      s.shift = e.shift; s.addr = e.addr; s.phone = e.phone;
    });
    lsSet('pm_qlxb_emp', JSON.stringify(EMPS)); save();
  }
  const ttype = t => { const x = nrm(t); return /team ?lead|leader|^tl$/.test(x) ? 'tl' : /jumper/.test(x) ? 'jp' : /pool|\bpg\b|group|du phong/.test(x) ? 'pg' : /operator|^op$|cong nhan/.test(x) ? 'op' : 'ot'; };
  const roleOf = t => { const x = nrm(t); return /head ?of|^head|giam doc|truong (phong|bo phan)|manager/.test(x) ? 'hd' : /supervisor|giam sat|^sv$|^sup\b/.test(x) ? 'sv' : ttype(t); };
  const nameOfEmp = id => (EMPS[id] || {}).name || (G.emps().find(e => String(e.id) === String(id)) || {}).name || id;
  const roster = () => { const m = new Map(); G.emps().forEach(e => m.set(String(e.id), { shift: e.shift || '', title: e.title || e.role || '' })); Object.entries(EMPS).forEach(([id, s]) => { const o = m.get(id) || {}; m.set(id, { shift: s.shift || o.shift || '', title: s.title || o.title || '' }); }); return [...m.entries()].map(([id, o]) => ({ id, shift: o.shift, title: o.title })); };
  function renderEmSum() {
    const b = g('qxEmSum'); if (!b) return;
    const R = roster(), by = {}, tot = { n: 0, hd: 0, sv: 0, tl: 0, jp: 0, pg: 0, op: 0, ot: 0 };
    R.forEach(r => { const k = shLabel(r.shift), o = by[k] || (by[k] = { n: 0, hd: 0, sv: 0, tl: 0, jp: 0, pg: 0, op: 0, ot: 0 }), t = roleOf(r.title); o.n++; o[t]++; tot.n++; tot[t]++; });
    const keys = Object.keys(by).sort(), hasOt = tot.ot > 0;
    const row = (lab, o, cls) => `<tr class="${cls || ''}"><td>${esc(lab)}</td><td>${f(o.n)}</td><td>${f(o.hd)}</td><td>${f(o.sv)}</td><td>${f(o.tl)}</td><td>${f(o.jp)}</td><td>${f(o.pg)}</td><td>${f(o.op)}</td>${hasOt ? `<td>${f(o.ot)}</td>` : ''}</tr>`;
    b.innerHTML = `<div class="qx-tbw"><table class="qx-tb"><thead><tr><th></th><th>Tổng</th><th>Head of</th><th>Supervisor</th><th>Team Lead</th><th>Jumper</th><th>Poolgroup</th><th>Operator</th>${hasOt ? '<th>Khác</th>' : ''}</tr></thead><tbody>${keys.map(k => row(k, by[k])).join('')}${row('Tổng cộng', tot, 'sum')}</tbody></table></div>${(() => { const tc = {}; R.forEach(r => { const k = (r.title || '').trim() || '(trống)'; tc[k] = (tc[k] || 0) + 1; }); return `<p class="hint" style="margin:6px 0 0">Chức danh đọc từ Sheet: ${Object.entries(tc).sort((a, b) => b[1] - a[1]).map(([k, n]) => esc(k) + ' <b>' + n + '</b>').join(' · ')}</p>`; })()}`;
    renderEmOrg();
    const s = g('qxEmSrc'); if (s) s.textContent = Object.keys(EMPS).length ? `Lấy từ Google Sheets (${Object.keys(EMPS).length} người). Sửa trên Sheet, app tự cập nhật sau vài phút hoặc bấm nút bên dưới.` : 'Chưa có danh sách từ Google Sheets, đang dùng danh sách nhân viên có sẵn trong app';
  }
  function renderEmOrg() {
    const b = g('qxEmOrg'); if (!b) return;
    const R = roster().map(r => ({ ...r, role: roleOf(r.title), name: nameOfEmp(r.id) }));
    const hd = R.filter(r => r.role === 'hd'), sv = R.filter(r => r.role === 'sv'), tl = R.filter(r => r.role === 'tl');
    if (!hd.length && !sv.length && !tl.length) { b.innerHTML = '<p class="hint">Chưa thấy Head of / Supervisor / Team Lead trong cột Chức danh của Sheet.</p>'; return; }
    const node = (r, cls) => `<div class="qx-on ${cls}" data-emp="${esc(r.id)}" data-em="toggle" role="button" tabindex="0"><b>${esc(r.name)}</b><small>${esc(r.title || '')}</small></div>`;
    const ph = (t, cls) => `<div class="qx-on ${cls} ph"><b>${t}</b><small>chưa có trong Sheet</small></div>`;
    const shifts = [...new Set([...sv, ...tl].map(r => r.shift || ''))].sort();
    b.innerHTML = `<div class="qx-org"><div class="qx-org-top">${hd.length ? hd.map(r => node(r, 'hd')).join('') : ph('Head of', 'hd')}</div><div class="qx-stem"></div><div class="qx-org-row">${shifts.map(k => {
      const S = sv.filter(r => (r.shift || '') === k), T = tl.filter(r => (r.shift || '') === k), n = R.filter(r => (r.shift || '') === k).length;
      return `<div class="qx-oc"><div class="qx-och">${esc(shLabel(k))}<i>${n} người</i></div>${S.length ? S.map(r => node(r, 'sv')).join('') : ph('Supervisor', 'sv')}<div class="qx-stem"></div><div class="qx-otl"><div class="qx-otlh">Team Lead (${T.length})</div>${T.map(r => node(r, 'tl')).join('') || '<small class="hint">Chưa có</small>'}</div></div>`;
    }).join('')}</div></div><p class="hint" style="margin:8px 0 0">Bấm vào tên để mở thông tin nhân viên.</p>`;
  }
  const photoUrl = u => { u = String(u || '').trim(); if (!u) return ''; const m = /drive\.google|docs\.google/.test(u) && (u.match(/[?&]id=([\w-]{10,})/) || u.match(/\/d\/([\w-]{10,})/)); return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w400' : u; };
  const infoHtml = x => {
    const s = x.sx || {}, bits = [];
    if (s.birth) bits.push('🎂 ' + esc(s.birth)); if (s.sex) bits.push(esc(s.sex)); if (s.addr) bits.push('📍 ' + esc(s.addr));
    if (s.phone) bits.push(`📞 <a href="tel:${esc(s.phone)}" style="color:#0a6b3d;font-weight:700">${esc(s.phone)}</a>`);
    return bits.length ? `<div class="qx-pc-info">${bits.join(' · ')}</div>` : '';
  };
  let openEmp = '', emLim = 5, emObs = null; const EM_STEP = 5, phSeen = new Set(), staged = {}; // phSeen: ảnh vừa cập nhật trong phiên, luôn hiện
  function empStats(year, line) {
    const m = new Map();
    const get = (id0, nm) => {
      const id = String(id0);
      let o = m.get(id);
      if (!o) { const e = G.emps().find(x => String(x.id) === id) || {}, sx = EMPS[id] || {}; o = { id, sx, name: sx.name || e.name || nm || id, shift: sx.shift || e.shift || '', out: 0, std: 0, mins: 0, def: 0, types: {}, days: new Set(), bl: {} }; m.set(id, o); }
      return o;
    };
    G.emps().forEach(e => get(e.id)); Object.keys(EMPS).forEach(k => get(k));
    G.reports().filter(r => (!year || String(r.date).startsWith(year)) && (!line || r.line === line)).forEach(r => {
      const s = Number(r.basis ? r.std : (r.stdAsm || r.std)) || 0;
      (r.ops || []).forEach(o => { if (!o.emp) return; const x = get(o.emp, o.empName), q = Number(o.qty) || 0; x.out += q; x.mins += Number(o.mins) || 0; x.std += q * s; x.days.add(r.date); });
      (r.defectList || []).forEach(d => { if (!d.emp || d.emp === '?' || d.emp === '—') return; const x = get(d.emp, d.empName), q = Number(d.qty) || 0; x.def += q; x.types[d.code] = (x.types[d.code] || 0) + q; x.bl[r.line || '?'] = (x.bl[r.line || '?'] || 0) + q; x.days.add(r.date); });
    });
    m.forEach(x => { x.eff = x.mins > 0 ? x.std / x.mins * 100 : 0; x.ppm = x.out > 0 ? (x.bl.EAP || 0) / x.out * 1e6 : 0; });
    return [...m.values()];
  }
  function autoNotes(x) {
    const good = [], bad = [];
    if (x.mins >= 480 && x.eff >= 100) good.push(`Hiệu suất ${f(x.eff)}% (đạt từ 100%)`);
    else if (x.mins >= 480 && x.eff > 0 && x.eff < 70) bad.push(`Hiệu suất thấp ${f(x.eff)}%`);
    if (x.out >= 20 && x.def === 0) good.push('Không có lỗi ghi nhận trong kỳ');
    Object.entries(x.types).sort((a, b) => b[1] - a[1]).forEach(([c, q]) => { if (q >= 2) bad.push(`Lặp lại lỗi ${c} ${G.dname(c)} ×${q}`); });
    return { good, bad };
  }
  const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
  const SC = { 5: 'Xuất sắc', 4: 'Tốt', 3: 'Đạt yêu cầu', 2: 'Cần cải thiện', 1: 'Chưa đạt' };
  function summary(x, nt, y) {
    const a = autoNotes(x), ev = (nt.ev || {})[y] || {};
    return [`ĐÁNH GIÁ CUỐI NĂM ${y} — ${x.name} (${x.id}${x.shift ? ', ' + x.shift : ''})`,
      `Sản lượng ghi nhận: ${f(x.out)} bộ | Hiệu suất TB: ${x.eff ? f(x.eff) + '%' : '—'} | Lỗi: ${f(x.def)} (PPM EAP ${f(x.ppm)}) | Số ngày có dữ liệu: ${x.days.size}`,
      `Lỗi theo line: ${Object.entries(x.bl).map(([l, q]) => l + ' ' + f(q)).join(' | ') || '—'}`,
      `Điểm mạnh: ${[...a.good, nt.strengths].filter(Boolean).join('; ') || '—'}`,
      `Cần cải thiện: ${[...a.bad, nt.weak].filter(Boolean).join('; ') || '—'}`,
      `Ghi chép trong năm: ${(nt.log || []).filter(l => String(l.d).startsWith(y)).map(l => `${fmtD(l.d)} ${l.k === 'g' ? '(+)' : '(−)'} ${l.t}`).join(' | ') || '—'}`,
      `Xếp loại: ${ev.s ? stars(ev.s) + ' ' + SC[ev.s] : 'chưa chấm'}${ev.c ? ' — ' + ev.c : ''}`].join('\n');
  }
  const lineTxt = x => Object.keys(x.bl).length ? `<div class="hint" style="margin:0 0 4px">Lỗi theo line: ${Object.entries(x.bl).map(([l, q]) => `<b>${esc(l)}</b> ${f(q)}`).join(' · ')}</div>` : '';
  document.head.append(Object.assign(document.createElement('style'), { textContent: `
.qx-tbw{overflow-x:auto}.qx-tb{width:100%;border-collapse:collapse;font-size:13px}.qx-tb th{color:var(--muted);font-weight:600;font-size:11px;padding:6px 4px;text-align:center}.qx-tb td{padding:9px 4px;text-align:center;border-top:1px solid var(--line)}.qx-tb td:first-child,.qx-tb th:first-child{text-align:left;font-weight:700}.qx-tb tr.sum td{font-weight:800;color:#4fe0b0}
.card.qx-pc{background:#fff;color:#16231d;border:0;border-radius:24px;padding:0 0 14px;overflow:hidden;box-shadow:0 10px 28px rgba(0,0,0,.35);position:relative}
.qx-pc-top{height:78px;background:linear-gradient(135deg,#08994f,#19b86d);clip-path:polygon(0 0,100% 0,100% 38%,0 100%);position:relative}.qx-pc-top::after{content:"";position:absolute;right:-26px;top:-34px;width:120px;height:120px;border-radius:50%;background:#f7c928}
.qx-pc-head{display:flex;gap:14px;align-items:flex-end;padding:0 16px;margin-top:-44px;position:relative}
.qx-ph{position:relative;flex:0 0 auto;width:34%;min-width:112px;max-width:190px;aspect-ratio:3/4;border-radius:22px;border:4px solid #fff;background:#d9f2e4;box-shadow:0 6px 16px rgba(0,0,0,.25)}.qx-ph img{width:100%;height:100%;object-fit:cover;object-position:center 20%;border-radius:18px;display:block}.qx-ph>span{display:grid;place-items:center;width:100%;height:100%;font-size:38px}
.qx-cam{position:absolute;right:-8px;bottom:-8px;width:34px;height:34px;border-radius:50%;background:#f7c928;border:3px solid #fff;display:grid;place-items:center;font-size:15px;cursor:pointer}
.qx-pc-id{flex:1;min-width:0;padding-bottom:2px;cursor:pointer}.qx-pc-name{font-weight:800;font-size:18px;color:#10261b;line-height:1.2;overflow-wrap:anywhere}.qx-pc-sub{font-size:13px;color:#2f6b4d;font-weight:700;margin-top:2px}.qx-pc-tags{margin-top:6px}.qx-pc-tags span{display:inline-block;background:#e0f5ea;color:#0a6b3d;border-radius:99px;padding:2px 10px;font-size:11px;font-weight:700;margin:0 6px 4px 0}
.qx-pc-tg{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:12px;background:rgba(255,255,255,.92);color:#0a6b3d;border:0;font-size:14px;padding:0;z-index:2}
.qx-pc-info{padding:10px 16px 0;font-size:13px;color:#3b4a43;line-height:1.4}
.qx-pt-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 14px 0}.qx-pt-row div{background:#e8f7ee;border-radius:14px;padding:8px 4px;text-align:center}.qx-pt-row span{display:block;font-size:11px;color:#3d7a5a}.qx-pt-row b{font-size:15px;color:#0d2a1c}
.qx-pd{margin:12px 12px 0;padding:12px;background:#101b2c;border-radius:16px;color:#e5eefc}
.qx-mas{display:flex;gap:12px;align-items:flex-start}.qx-mc{flex:1;min-width:0}.qx-mc2{margin-top:30px}
.qx-tl{position:relative;display:block;width:100%;margin:0 0 12px;border-radius:22px;overflow:hidden;background:linear-gradient(160deg,#1f7a63,#0b3d3a);box-shadow:0 8px 20px rgba(0,0,0,.35);cursor:pointer;color:#fff}
.qx-tl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%}
.qx-tl-ph{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;opacity:.7}
.qx-tl::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.65),rgba(0,0,0,0) 55%)}
.qx-tl-badge{position:absolute;z-index:1;left:10px;top:10px;background:rgba(255,255,255,.92);color:#0d2a1c;border-radius:99px;padding:2px 9px;font-size:11px;font-weight:700;font-style:normal;line-height:1.6}
.qx-tl-info{position:absolute;z-index:1;left:12px;right:12px;bottom:10px}.qx-tl-info b{display:block;font-size:14px;line-height:1.2;overflow-wrap:anywhere}.qx-tl-info small{display:block;font-size:11px;opacity:.85;margin-top:2px}
.qx-ov{position:fixed;inset:0;z-index:1000;background:#fff;overflow-y:auto;overscroll-behavior:contain;color:#16231d}
.qx-ov-hero{position:relative;height:min(52vh,420px);background:linear-gradient(160deg,#1f7a63,#0b3d3a);border-radius:0 0 28px 28px;overflow:hidden}
.qx-ov-hero img{width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block}.qx-ov-hero>span{display:grid;place-items:center;height:100%;font-size:80px}
.qx-ov-back{position:absolute;left:14px;top:calc(14px + env(safe-area-inset-top,0px));width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#0a6b3d;font-size:24px;line-height:1;padding:0}
.qx-ov-cam{right:14px;bottom:14px}
.qx-ov-body{padding:16px 16px 40px;max-width:640px;margin:0 auto}
/* màu giống giao diện gốc: nền xanh navy, viền #263951, tiêu đề xanh dương, số xanh lá */
.qx-tl{background:linear-gradient(145deg,#16263c,#111d2e);border:1px solid #263951;border-top:2px solid #4c9aff;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.qx-tl:active{border-color:#4c9aff}
.qx-tl::after{background:linear-gradient(to top,rgba(11,18,32,.92),rgba(11,18,32,0) 60%)}
.qx-tl-ph{color:#5aa0ff;opacity:.55}
.qx-tl-badge{background:#153b35;color:#91e3c4;border:1px solid #286b5d}
.qx-tl-info b{color:#edf4ff}.qx-tl-info small{color:#5aa0ff;opacity:1;font-weight:600}
.qx-ov{background:radial-gradient(circle at 50% 0%,#19365d 0%,transparent 60%),#0b1220;color:#edf4ff}
.qx-ov-hero{background:linear-gradient(145deg,#16263c,#111d2e);border-bottom:1px solid #263951;border-top:3px solid #4c9aff}
.qx-ov-hero>span{color:#5aa0ff;opacity:.55}
.qx-ov-back{background:rgba(11,18,32,.78);color:#cfe2ff;border:1px solid #3b5575}
.qx-cam.qx-ov-cam{background:#2878e5;border:3px solid #0b1220;color:#fff}
.qx-ov .qx-pc-name{color:#edf4ff}.qx-ov .qx-pc-sub{color:#5aa0ff}
.qx-ov .qx-pc-tags span{background:#153b35;color:#91e3c4;border:1px solid #286b5d}
.qx-ov .qx-pc-info{color:#9aacc4}.qx-ov .qx-pc-info a{color:#5aa0ff}
.qx-ov .qx-pt-row div{background:#0d1828;border:1px solid #263951}.qx-ov .qx-pt-row span{color:#9aacc4}.qx-ov .qx-pt-row b{color:#3ee0a0}
.qx-ov .qx-pd{border:1px solid #263951}
/* ảnh chi tiết: vừa màn hình điện thoại, không tràn */
.qx-ov-hero{width:100%;height:auto;min-height:160px;max-height:none;display:flex;align-items:center;justify-content:center;border-radius:0 0 24px 24px;padding:56px 0 14px}
.qx-ov-hero img{width:auto;height:auto;max-width:100%;max-height:60vh;object-fit:contain;object-position:center}
.qx-ov-hero>span{height:160px}
.qx-ph-bar{position:absolute;left:12px;right:60px;bottom:12px;display:flex;gap:8px;z-index:2}
.qx-ph-bar button{flex:1;border:0;border-radius:10px;padding:10px 8px;font-size:14px;font-weight:700;color:#fff;background:#2878e5}
.qx-ph-bar button[data-em=phcancel]{flex:0 0 auto;background:rgba(11,18,32,.85);border:1px solid #3b5575;color:#cfe2ff}
/* điểm chú ý theo mẫu STT / Vị trí / Mô tả / Hành động */
.qx-tx{white-space:pre-line}.qx-no{display:inline-block;font-size:12px;color:#9aacc4;margin-right:4px}
.qx-pos{display:inline-block;background:#16263c;border:1px solid #2f4868;border-radius:8px;padding:1px 8px;font-size:12px;font-weight:700;color:#8fc0ff}
.qx-dsc{display:block;margin-top:3px}
.qx-act{display:block;margin-top:6px;padding:6px 8px;border-left:3px solid #3ee0a0;background:rgba(62,224,160,.08);border-radius:0 8px 8px 0;font-size:13.5px}
/* danh mục bộ dây: ô so le + cửa sổ chi tiết */
.qx-ht .qx-tl-ph{inset:0 0 40% 0;font-size:46px;opacity:.85}
.qx-tl-badge.n{background:#4a1d22;color:#ff9ca2;border:1px solid #8c3a42}.qx-tl-badge.q{background:#3a2c10;color:#ffd88a;border:1px solid #7a5b1e}.qx-tl-badge.b{background:#153b35;color:#91e3c4;border:1px solid #286b5d}.qx-tl-badge.z{background:#1b2a3f;color:#8fa3bd;border:1px solid #2f4868}
.qx-hov{z-index:1300}.qx-hov-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:rgba(11,18,32,.94);border-bottom:1px solid #263951;backdrop-filter:blur(6px)}
.qx-hov-back{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:1px solid #3b5575;background:rgba(11,18,32,.78);color:#cfe2ff;font-size:24px;line-height:1;padding:0}
.qx-hov-t{min-width:0}.qx-hov-t b{display:block;font-size:14px;color:#edf4ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qx-hov-t small{display:block;font-size:11px;color:#8fa3bd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qx-hov-ic{width:76px;height:76px;border-radius:22px;display:grid;place-items:center;font-size:40px;background:linear-gradient(145deg,#16263c,#111d2e);border:1px solid #263951;border-top:3px solid #4c9aff;margin:4px 0 10px}
/* ảnh xe cho ô bộ dây */
.qx-ht .qx-hph{position:absolute;inset:0;display:block;background:linear-gradient(#444851,#262932);overflow:hidden}
.qx-ht .qx-hph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 35%}
.qx-ht::after{background:linear-gradient(to top,rgba(11,18,32,.95),rgba(11,18,32,.55) 28%,rgba(11,18,32,0) 55%)}
.qx-ht .qx-tl-info{left:12px;right:10px;bottom:9px}
.qx-hov-ph{position:relative;width:100%;margin:4px 0 12px;border-radius:18px;overflow:hidden;background:linear-gradient(#444851,#262932);border:1px solid #263951;border-top:3px solid #4c9aff;min-height:90px}
.qx-hov-ph img{display:block;width:100%;height:auto;max-height:340px;object-fit:contain;cursor:zoom-in}
/* thẻ điểm chú ý: thông tin trên hình, hình giữa, hành động khắc phục dưới hình */
.qx-pt{margin:12px 0;padding:12px;border-radius:16px;background:linear-gradient(160deg,#16263c,#111d2e);border:1px solid #263951;border-top:3px solid #f7c928}
.qx-pt-hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.qx-pn{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 8px;border-radius:10px;background:#f7c928;color:#3a2a00;font-weight:800;font-size:16px}
.qx-pt-hd .qx-tools{margin:0 0 0 auto;display:flex;gap:12px}.qx-pt-hd .qx-tools a{margin:0}
.qx-pt-tx{font-size:15px;line-height:1.45;color:#edf4ff}
.qx-bl{display:flex;gap:9px;margin:5px 0}.qx-bl i{flex:0 0 auto;width:9px;height:9px;margin-top:7px;border-radius:50%;background:#4c9aff}.qx-bl span{min-width:0;overflow-wrap:anywhere}.qx-pl{margin:5px 0}
.qx-pt-img{display:block;width:100%;max-height:380px;object-fit:contain;background:#262932;border-radius:14px;border:1px solid #2f4868;margin:10px 0;cursor:zoom-in}
.qx-pt-noimg{margin:10px 0;padding:18px 10px;text-align:center;font-size:12.5px;color:#8fa3bd;border:1px dashed #2f4868;border-radius:14px}
.qx-pt-ac{margin-top:8px;padding:10px 12px;border-radius:14px;background:rgba(62,224,160,.09);border:1px solid rgba(62,224,160,.35);font-size:14.5px;line-height:1.45;color:#edf4ff}
.qx-pt-ach{font-weight:800;color:#3ee0a0;margin-bottom:4px}
.qx-prev .qx-img{width:100%;max-height:240px;object-fit:contain;background:#262932}
/* bảng nhân viên cuộn + sơ đồ tổ chức */
.qx-etw{max-height:min(68vh,620px);overflow:auto;border:1px solid #263951;border-radius:14px;background:#0f1a2b;-webkit-overflow-scrolling:touch}
.qx-et{width:100%;border-collapse:collapse;font-size:13px}
.qx-et th{position:sticky;top:0;z-index:1;background:#16263c;color:#9aacc4;font-size:11px;font-weight:600;text-align:left;padding:8px 8px;border-bottom:1px solid #263951}
.qx-et td{padding:8px;border-top:1px solid #1d2d44;vertical-align:middle}.qx-et td.num,.qx-et th:nth-child(n+3){text-align:center;width:46px}
.qx-er{cursor:pointer}.qx-er:active,.qx-er:hover{background:#16263c}
.qx-en{display:flex;align-items:center;gap:8px;min-width:150px}.qx-en b{display:block;font-size:13px;color:#edf4ff;line-height:1.2}.qx-en small{display:block;font-size:11px;color:#7f93ad}
.qx-av{flex:0 0 auto;width:32px;height:32px;border-radius:50%;background:#16263c;border:1px solid #2f4868;color:#5aa0ff;display:grid;place-items:center;font-size:13px;font-weight:700;overflow:hidden}.qx-av img{width:100%;height:100%;object-fit:cover}
.qx-org{text-align:center}.qx-org-top{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.qx-stem{width:2px;height:14px;background:#3b5575;margin:0 auto}
.qx-org-row{display:flex;gap:8px;align-items:flex-start}
.qx-oc{flex:1;min-width:0;position:relative;padding-top:14px}.qx-oc::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:#3b5575}.qx-oc:first-child::before{left:50%}.qx-oc:last-child::before{right:50%}.qx-oc:only-child::before{display:none}.qx-oc::after{content:"";position:absolute;top:0;left:50%;width:2px;height:14px;background:#3b5575}
.qx-och{font-weight:800;font-size:13px;color:#5aa0ff;margin-bottom:6px}.qx-och i{display:block;font-style:normal;font-weight:500;font-size:11px;color:#7f93ad}
.qx-on{cursor:pointer;background:#16263c;border:1px solid #263951;border-top:3px solid #4c9aff;border-radius:12px;padding:7px 6px;margin:0 auto;max-width:100%}.qx-on b{display:block;font-size:12.5px;color:#edf4ff;line-height:1.2;overflow-wrap:anywhere}.qx-on small{display:block;font-size:10.5px;color:#8fa3bd;margin-top:1px}
.qx-on.hd{border-top-color:#f7c928;min-width:150px}.qx-on.sv{border-top-color:#4c9aff}.qx-on.tl{border-top-color:#3ee0a0;margin:5px 0}.qx-on.ph{cursor:default;opacity:.6;border-style:dashed}
.qx-otl{border:1px dashed #2f4868;border-radius:12px;padding:6px;background:rgba(13,24,40,.5)}.qx-otlh{font-size:11px;color:#9aacc4;font-weight:600}` }));
  const T_ABS = 'Vắng nghỉ', T_ATT = 'Thái độ làm việc', T_INI = 'Sáng kiến';
  const trackOf = (id, y) => list('emptrack').filter(r => String(r.emp) === String(id) && (!y || String(r.date).startsWith(String(y))));
  const absDays = (id, y) => { const td = today(); return trackOf(id, y).filter(r => r.type === T_ABS && String(r.date) <= td).reduce((a, r) => a + (toNum(r.days) || 1), 0); };
  const photoOf = id => { if (staged[id]) return staged[id]; const p = db.empphoto[id]; if (p && !p.deleted && p.dataUrl) return p.dataUrl; return photoUrl((EMPS[id] || {}).photo) || (p && !p.deleted && p.url) || ''; };
  // Không vẽ lại danh sách khi đang gõ dở trong form (đồng bộ nền chạy 30 giây/lần)
  function renderEMSoft() {
    const a = document.activeElement, box = g('qxEmList');
    if (box && ((a && a.closest && a.closest('#qxEmList') && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || [...box.querySelectorAll('[data-f="tx"]')].some(t => t.value.trim()))) return;
    renderEM();
  }
  function renderEM() {
    renderEmSum();
    if (!g('emp')) return;
    const ys = g('qxEmY'); if (!ys.options.length) { const y = new Date().getFullYear(); ys.innerHTML = [y, y - 1, y - 2].map(v => `<option>${v}</option>`).join(''); }
    const aa = g('qxEmA'), ars = [...new Set(Object.values(EMPS).map(e => e.area).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'vi'));
    if (aa && aa.options.length !== ars.length + 1) { const c = aa.value; aa.innerHTML = '<option value="">Tất cả khu vực</option>' + ars.map(s => `<option>${esc(s)}</option>`).join(''); aa.value = ars.includes(c) ? c : ''; }
    const ss = g('qxEmS'), shs = [...new Set(roster().map(e => e.shift).filter(Boolean))].sort();
    if (ss.options.length !== shs.length + 1) { const c = ss.value; ss.innerHTML = '<option value="">Tất cả ca</option>' + shs.map(s => `<option>${esc(s)}</option>`).join(''); ss.value = c; }
    const y = ys.value, q = nrm(g('qxEmQ').value.trim()), sh = ss.value, o = g('qxEmO').value;
    const ar = aa ? aa.value : '';
    const ALL = empStats(y, '');
    let L = ALL.filter(x => (!sh || x.shift === sh) && (!ar || (x.sx || {}).area === ar) && (!q || nrm(x.id + ' ' + x.name).includes(q)));
    L.sort(o === 'abs' ? (a, b) => absDays(b.id, y) - absDays(a.id, y) || b.def - a.def : o === 'name' ? (a, b) => a.name.localeCompare(b.name, 'vi') : (a, b) => b.def - a.def || String(a.name).localeCompare(String(b.name), 'vi'));
    const total = L.length;
    const showPh = !!(q || ar), RA = [[1.3, 1.0, 1.18], [1.0, 1.3, 1.08]]; // tỉ lệ cao/rộng so le giữa 2 cột
    const rowOf = x => {
      const s = x.sx || {}, ph = (showPh || phSeen.has(x.id)) ? photoOf(x.id) : '', ini = (String(x.name).trim().split(/\s+/).pop() || '?').charAt(0).toUpperCase();
      return `<tr class="qx-er" data-emp="${esc(x.id)}" data-em="toggle" role="button" tabindex="0"><td><div class="qx-en"><span class="qx-av">${ph ? `<img src="${esc(ph)}" alt="" loading="lazy" decoding="async">` : esc(ini)}</span><span><b>${esc(x.name)}</b><small>${esc(x.id)}${x.shift ? ' · ' + esc(shLabel(x.shift)) : ''}</small></span></div></td><td>${esc(s.title || '—')}</td><td class="num">${f(x.def)}</td><td class="num">${f(absDays(x.id, y))}</td></tr>`;
    };
    const ox = openEmp ? ALL.find(v => v.id === openEmp) : null;
    const ovOf = x => {
      const s = x.sx || {}, ph = photoOf(x.id), ab = absDays(x.id, y), ini = trackOf(x.id, y).filter(r => r.type === T_INI).length;
      return `<div class="qx-ov" data-emp="${esc(x.id)}"><div class="qx-ov-hero">${ph ? `<img src="${esc(ph)}" alt="" decoding="async">` : '<span>👤</span>'}<button type="button" class="qx-ov-back" data-em="toggle" aria-label="Đóng">‹</button>${staged[x.id] ? '<div class="qx-ph-bar"><button type="button" data-em="phsend">✔ Gửi cập nhật ảnh</button><button type="button" data-em="phcancel">Hủy</button></div>' : ''}<label class="qx-cam qx-ov-cam" title="Cập nhật ảnh">📷<input type="file" accept="image/*" hidden data-emp-file></label></div>
        <div class="qx-ov-body"><div class="qx-pc-name">${esc(x.name)}</div><div class="qx-pc-sub">${esc(s.title || 'Chưa có chức danh')}</div><div class="qx-pc-tags"><span>${esc(x.id)}</span>${x.shift ? `<span>${esc(shLabel(x.shift))}</span>` : ''}${s.area ? `<span>${esc(s.area)}</span>` : ''}</div>
        ${infoHtml(x).replace('class="qx-pc-info"', 'class="qx-pc-info" style="padding:10px 0 0"')}
        <div class="qx-pt-row" style="padding:10px 0 0"><div><span>Vắng năm ${esc(y)}</span><b>${f(ab)} ngày</b></div><div><span>Lỗi</span><b>${f(x.def)}</b></div><div><span>Sáng kiến</span><b>${f(ini)}</b></div></div>
        <div class="qx-pd" style="margin:12px 0 0">${empEditForm(x)}</div>
        <div class="qx-pd" style="margin:12px 0 0">${detail(x, {}, y, {})}</div></div></div>`;
    };
    g('qxEmList').innerHTML = (L.length ? `<div class="hint" style="margin:0 0 6px">${total} nhân viên · lướt trong bảng để xem thêm</div><div class="qx-etw"><table class="qx-et"><thead><tr><th>Nhân viên</th><th>Chức danh</th><th>Lỗi</th><th>Vắng</th></tr></thead><tbody>${L.map(rowOf).join('')}</tbody></table></div>` : '<div class="card empty">Chưa có nhân viên (hãy đồng bộ danh sách nhân viên ở tab Cài đặt)</div>') +
      (ox ? ovOf(ox) : '');
    if (emObs) { emObs.disconnect(); emObs = null; }
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && openEmp) { openEmp = ''; renderEM(); } });
  function empEditForm(x) {
    const s = x.sx || {}, seen = new Map();
    [...roster().map(r => r.shift), x.shift, 'A', 'B'].forEach(k => { if (k && !seen.has(shLabel(k))) seen.set(shLabel(k), k); });
    return `<b style="font-size:13px">✏️ Sửa thông tin (tự cập nhật lên Sheet)</b>
      ${F('Ca làm việc', `<select data-f="es">${[...seen.entries()].sort().map(([lb, k]) => `<option value="${esc(k)}"${shk(k) === shk(x.shift) ? ' selected' : ''}>${esc(lb)}</option>`).join('')}</select>`)}
      ${F('Địa chỉ', `<input data-f="ea" value="${esc(s.addr || '')}" autocomplete="off" placeholder="Địa chỉ nhân viên">`)}
      ${F('Số điện thoại', `<input data-f="ep" type="tel" inputmode="tel" value="${esc(s.phone || '')}" autocomplete="off" placeholder="Ví dụ 0935133125">`)}
      <button class="btn" data-em="edsave" type="button">Lưu &amp; cập nhật Sheet</button><div class="msg err qx-edmsg"></div>`;
  }
  function detail(x, nt, y, ev) {
    const rows = trackOf(x.id, y).sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.updated || 0) - (a.updated || 0));
    const sec = (t, ic, head) => { const L = rows.filter(r => r.type === t); return `<div style="margin:10px 0 4px"><b style="font-size:13px">${ic} ${t} ${head(L)}</b>${L.length ? L.slice(0, 10).map(r => `<div class="hint" style="margin:3px 0;color:#e5eefc">${fmtD(r.date)}${t === T_ABS ? ' · ' + f(toNum(r.days) || 1) + ' ngày' : ''} — ${esc(r.text || '')} <a href="#" data-em="trkdel" data-id="${esc(r.id)}" style="color:#ff9ca2">xóa</a></div>`).join('') : '<div class="hint">Chưa có.</div>'}</div>`; };
    const errs = Object.entries(x.types).sort((a, b) => b[1] - a[1]);
    return `${sec(T_ABS, '🏖', () => `— ${f(absDays(x.id, y))} ngày từ đầu năm`)}${sec(T_ATT, '🙂', L => `(${L.length})`)}${sec(T_INI, '💡', L => `(${L.length})`)}
      <div class="qx-det"><b style="font-size:13px">➕ Nhập theo dõi mới</b>
        <div class="row2">${F('Loại', `<select data-f="tt"><option>${T_ABS}</option><option>${T_ATT}</option><option>${T_INI}</option></select>`)}${F('Ngày', `<input type="date" data-f="td" value="${today()}">`)}</div>
        ${F('Số ngày vắng (chỉ dùng khi chọn Vắng nghỉ)', '<input type="number" data-f="tn" min="0.5" step="0.5" value="1" inputmode="decimal">')}
        ${F('Lý do / nội dung', '<textarea data-f="tx" placeholder="Ví dụ: nghỉ ốm có giấy bác sĩ / đề xuất cải tiến khay đầu nối…"></textarea>')}
        <button class="btn" data-em="trk" type="button">Lưu &amp; đẩy lên Sheet</button><div class="msg err qx-trkmsg"></div></div>
      ${errs.length ? `<div class="qx-det"><b style="font-size:13px">Lỗi theo mã</b>${errs.map(([c, q]) => `<div class="hint" style="margin:4px 0">${esc(c)} ${esc(G.dname(c))} ×${f(q)}</div>`).join('')}</div>` : ''}`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-em]'); if (!b) return;
    e.preventDefault();
    const card = b.closest('[data-emp]'); if (!card) return;
    const id = card.dataset.emp, y = g('qxEmY').value;
    if (b.dataset.em === 'toggle') { openEmp = openEmp === id ? '' : id; renderEM(); return; }
    if (b.dataset.em === 'phsend') {
      if (!staged[id]) return;
      put('empphoto', { id, emp: id, dataUrl: staged[id], url: '', by: G.me() }); phSeen.add(id); delete staged[id];
      toast(eurl() ? '⌛ Đang gửi ảnh lên Sheet…' : '💾 Đã lưu ảnh trên máy (chưa có link Apps Script nhân viên)'); renderEM(); return;
    }
    if (b.dataset.em === 'edsave') {
      const v = k => card.querySelector(`[data-f="${k}"]`).value.trim(), m = card.querySelector('.qx-edmsg');
      const shift = v('es'), addr = v('ea'), phone = v('ep');
      if (phone && !/^[0-9+\s.\-()]{8,16}$/.test(phone)) { m.textContent = '❌ Số điện thoại không hợp lệ'; return; }
      put('empedit', { id, emp: id, name: nameOfEmp(id), shift, addr, phone, by: G.me() });
      const s = EMPS[id] || (EMPS[id] = { name: nameOfEmp(id) }); s.shift = shift; s.addr = addr; s.phone = phone; lsSet('pm_qlxb_emp', JSON.stringify(EMPS));
      toast(eurl() ? '✅ Đã lưu, đang cập nhật lên Sheet' : '💾 Đã lưu trên máy (chưa có link Apps Script nhân viên nên chưa lên Sheet)'); renderEM(); return;
    }
    if (b.dataset.em === 'phcancel') { delete staged[id]; renderEM(); return; }
    if (b.dataset.em === 'trkdel') { if (confirm('Xóa dòng theo dõi này?')) { del('emptrack', b.dataset.id); renderEM(); } return; }
    if (b.dataset.em === 'trk') {
      const v = k => card.querySelector(`[data-f="${k}"]`).value, tx = v('tx').trim(), m = card.querySelector('.qx-trkmsg'), tp = v('tt');
      if (!tx) { m.textContent = '❌ Nhập lý do / nội dung'; return; }
      put('emptrack', { emp: id, name: (EMPS[id] || {}).name || (card.querySelector('.qx-pc-name') || {}).textContent || id, type: tp, date: v('td') || today(), days: tp === T_ABS ? (toNum(v('tn')) || 1) : '', text: tx, by: G.me() });
      toast(eurl() ? '✅ Đã lưu, đang đẩy lên Sheet' : '💾 Đã lưu trên máy (chưa có link Apps Script nhân viên nên chưa lên Sheet)'); renderEM();
    }
  });
  document.addEventListener('change', async e => {
    const i = e.target.closest('[data-emp-file]'); if (!i || !i.files[0]) return;
    const id = i.closest('[data-emp]').dataset.emp;
    try { const out = await shrink(i.files[0]); staged[id] = out; phSeen.add(id); renderEM(); }
    catch (er) { toast('❌ Không đọc được ảnh này'); }
    i.value = '';
  });

  /* ---------- Sidebar + thanh dieu huong ---------- */
  const PAGES = [['dashboard', '📈', 'Dashboard', 'Dashboard'], ['report', '📝', 'Nhập liệu', 'Nhập liệu'], ['perf', '📊', 'Năng suất', 'Năng suất'], ['handover', ...NEWP[0].slice(1)], ['task', ...NEWP[1].slice(1)], ['orders', '📦', 'Đơn hàng', 'Đơn hàng'], ['harness', '🚗', 'Bộ dây', 'Bộ dây'], ['emp', ...NEWP[2].slice(1)], ['database', '⚙️', 'Cài đặt', 'Cài đặt']];
  let pins = load('pm_qlxb_pins2', ['dashboard', 'perf', 'handover']);
  const activeId = () => (document.querySelector('.page.active') || {}).id;
  function badge(id) {
    if (id === 'handover') { const n = list('handover').filter(r => !r.read).length; return n ? `<span class="qx-bd">${n}</span>` : ''; }
    if (id === 'task') { const me = G.me(), n = list('task').filter(t => t.status !== 'Đã xong' && (t.to === me || overdue(t))).length; return n ? `<span class="qx-bd">${n}</span>` : ''; }
    return '';
  }
  function buildNav() {
    const nav = document.querySelector('.nav'); if (!nav) return;
    PAGES.forEach(([id, ic, , short]) => {
      if (nav.querySelector(`button[data-page="${id}"]`)) return;
      const b = document.createElement('button'); b.type = 'button'; b.dataset.page = id; b.innerHTML = `<span>${ic}</span>${short}`;
      b.addEventListener('click', () => showPage(id)); nav.append(b);
    });
    let m = g('qxMenuBtn');
    if (!m) { m = document.createElement('div'); m.id = 'qxMenuBtn'; m.className = 'qxm'; m.setAttribute('role', 'button'); m.tabIndex = 0; m.innerHTML = '<span>☰</span>Menu'; m.addEventListener('click', openSide); nav.append(m); }
    let pl = g('qxPlus');
    if (!pl) { pl = document.createElement('div'); pl.id = 'qxPlus'; pl.className = 'qxp'; pl.setAttribute('role', 'button'); pl.setAttribute('aria-label', 'Nhập nhanh'); pl.tabIndex = 0; pl.innerHTML = '<b>+</b>'; pl.addEventListener('click', qMenu); nav.append(pl); }
    layoutNav();
  }
  // Sap xep thanh duoi: cac tab da ghim chia hai nua, nut + o giua, Menu o cuoi
  function layoutNav() {
    const nav = document.querySelector('.nav'); if (!nav) return;
    const vis = PAGES.map(x => x[0]).filter(id => pins.includes(id) && G.page(id)), half = Math.ceil(vis.length / 2);
    nav.querySelectorAll('button[data-page]').forEach(b => { const i = vis.indexOf(b.dataset.page); b.classList.toggle('qx-hide', i < 0); b.style.order = i < 0 ? 99 : (i < half ? i + 1 : i + 2); });
    const pl = g('qxPlus'), m = g('qxMenuBtn');
    if (pl) pl.style.order = half + 1;
    if (m) { m.style.order = 100; m.classList.toggle('on', !vis.includes(activeId())); }
  }
  function renderSide() {
    renderBell();
    const s = g('qxSide'); if (!s) return;
    s.innerHTML = `<div class="qx-sh"><b>☰ Menu</b><button type="button" class="tg" data-sd="close">✕</button></div><div class="hint">Bấm tên để mở. Bấm 📌 để ghim lên thanh dưới, 📍 để cất vào menu.</div>` +
      PAGES.filter(([id]) => G.page(id)).map(([id, ic, label]) => `<div class="qx-sr"><button type="button" class="go${activeId() === id ? ' on' : ''}" data-sd="go" data-id="${id}"><span>${ic} ${label}</span>${badge(id)}</button><button type="button" class="pn" data-sd="pin" data-id="${id}" aria-label="Ghim">${pins.includes(id) ? '📌' : '📍'}</button></div>`).join('');
  }
  function placeSide() {
    const a = document.querySelector('main.app'), s = g('qxSide'); if (!a || !s) return;
    const r = a.getBoundingClientRect(), wide = window.innerWidth > 760 && r.width > 0;
    s.classList.toggle('qx-float', wide);
    s.style.right = wide ? Math.max(10, Math.round(window.innerWidth - r.right + 10)) + 'px' : '';
  }
  function openSide() { renderSide(); placeSide(); g('qxSide').classList.add('on'); g('qxMask').classList.add('on'); }
  function closeSide() { g('qxSide').classList.remove('on'); g('qxMask').classList.remove('on'); }
  function setupSide() {
    if (g('qxSide')) return;
    const mask = document.createElement('div'); mask.id = 'qxMask'; const s = document.createElement('aside'); s.id = 'qxSide';
    document.body.append(mask, s); mask.addEventListener('click', closeSide); window.addEventListener('resize', placeSide);
    s.addEventListener('click', e => {
      const b = e.target.closest('[data-sd]'); if (!b) return;
      if (b.dataset.sd === 'close') closeSide();
      else if (b.dataset.sd === 'go') { closeSide(); showPage(b.dataset.id); }
      else { const id = b.dataset.id; pins = pins.includes(id) ? pins.filter(p => p !== id) : [...pins, id]; lsSet('pm_qlxb_pins2', JSON.stringify(pins)); buildNav(); renderSide(); }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSide(); });
  }

  /* ---------- Nut + nhap nhanh (bang nho, khong can chuyen tab) ---------- */
  const qcss = document.createElement('style');
  qcss.textContent = `#qxFab{position:fixed;right:14px;bottom:calc(78px + env(safe-area-inset-bottom));z-index:120;width:56px;height:56px;border-radius:50%;background:var(--blue);color:#fff;font-size:32px;line-height:1;box-shadow:0 6px 18px rgba(0,0,0,.45);border:2px solid #6fb0ff;display:grid;place-items:center;padding:0}#qxFab:active{transform:scale(.94)}
body.locked #qxFab,body.locked #qxQMask,body.locked #qxToast{display:none!important}#qxQMask{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:1600;display:none;align-items:flex-end;justify-content:center}#qxQMask.on{display:flex}#qxQ{width:100%;max-width:600px;max-height:90vh;overflow-y:auto;background:#101b2c;border:1px solid var(--line);border-radius:18px 18px 0 0;padding:14px 14px calc(16px + env(safe-area-inset-bottom))}
.qx-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}.qx-tile{background:#1b3554;border:1px solid #3b5575;color:#e5eefc;border-radius:14px;padding:14px 8px;font-size:14px;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}.qx-tile i{font-style:normal;font-size:26px}.qx-tile small{color:var(--muted);font-size:11px}#qxToast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));background:#153b35;border:1px solid #286b5d;color:#91e3c4;padding:10px 16px;border-radius:99px;z-index:1700;font-size:13px;display:none;white-space:nowrap}`;
  document.head.append(qcss);
  const toast = x => { const e = g('qxToast'); e.textContent = x; e.style.display = 'block'; clearTimeout(e._t); e._t = setTimeout(() => { e.style.display = 'none'; }, 2200); };
  const qOpen = (title, body) => { g('qxQ').innerHTML = `<div class="qx-sh"><b>${title}</b><button type="button" class="tg" data-q="close">✕</button></div>${body}`; g('qxQMask').classList.add('on'); fillFp(); };
  const qClose = () => g('qxQMask').classList.remove('on');
  const qErr = x => { const m = g('qqMsg'); if (m) m.textContent = x; };
  function qMenu() {
    const t = [];
    if (G.can('report')) t.push(['rep', '📝', 'Báo cáo ngày', 'mở thẳng form'], ['err', '⚠️', 'Nhập lỗi', 'mở thẳng form']);
    if (G.page('handover')) t.push(['ho', '🤝', 'Bàn giao ca', 'lưu nhanh']);
    if (G.page('task') && (G.admin() || G.can('report'))) t.push(['tk', '✅', 'Giao việc', 'lưu nhanh']);
    qOpen('➕ Nhập nhanh', t.length ? `<div class="qx-tiles">${t.map(([k, i, l, s]) => `<button type="button" class="qx-tile" data-q="${k}"><i>${i}</i>${l}<small>${s}</small></button>`).join('')}</div>` : '<div class="empty">Tài khoản chưa có quyền nhập</div>');
  }
  function qGo(page, head) {
    qClose(); showPage(page);
    setTimeout(() => { const h = [...document.querySelectorAll('#' + page + ' .card > h2')].find(x => x.textContent.includes(head)); (h || document.getElementById(page)).scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
  }
  function qHO() {
    qOpen('🤝 Bàn giao ca nhanh', `<div class="row2">${F('Ca giao', '<select id="qqFrom">' + SHIFTS + '</select>')}${F('Ca nhận', '<select id="qqTo"><option>Ca 2</option><option>Ca 3</option><option>Ca 1</option></select>')}${F('Khu vực', '<select id="qqLine"><option>EAP</option><option>USL</option><option>Chung</option></select>')}${F('Mức độ', '<select id="qqUrg"><option>Bình thường</option><option>Quan trọng</option><option>Gấp</option></select>')}</div>
      <div class="row2">${F('Bộ dây làm dở (FPNR)', '<input id="qqWip" list="qxFp" autocomplete="off">')}${F('Số bộ còn lại', '<input id="qqQty" type="number" inputmode="numeric" min="0" value="0">')}</div>
      ${F('Vấn đề tồn đọng / việc ca sau cần làm', '<textarea id="qqIssue"></textarea>')}<button class="btn" data-q="hoSave" type="button">Lưu bàn giao</button><div class="msg err" id="qqMsg"></div>`);
  }
  function qTK() {
    const names = [...new Set(['Admin', ...G.accounts().map(a => a.user)])];
    qOpen('✅ Giao việc nhanh', `${F('Tiêu đề', '<input id="qqTitle" type="text" autocomplete="off">')}<div class="row2">${F('Người nhận', '<select id="qqTo">' + names.map(n => `<option>${esc(n)}</option>`).join('') + '</select>')}${F('Ưu tiên', '<select id="qqPri"><option>Trung bình</option><option>Gấp</option><option>Thấp</option></select>')}
      ${F('Hạn hoàn thành', '<input id="qqDue" type="datetime-local">')}${F('Khu vực', '<select id="qqArea"><option>EAP</option><option>USL</option><option>Chung</option></select>')}</div>
      ${F('Bộ dây (FPNR, nếu có)', '<input id="qqFp" list="qxFp" autocomplete="off">')}${F('Nội dung', '<textarea id="qqDesc"></textarea>')}<button class="btn" data-q="tkSave" type="button">Giao việc</button><div class="msg err" id="qqMsg"></div>`);
  }
  function setupQuick() {
    if (g('qxQMask')) return;
    const mask = document.createElement('div'); mask.id = 'qxQMask'; mask.innerHTML = '<div id="qxQ" role="dialog" aria-modal="true"></div>';
    const ts = document.createElement('div'); ts.id = 'qxToast';
    document.body.append(mask, ts);
    mask.addEventListener('click', e => {
      if (e.target === mask) return qClose();
      const b = e.target.closest('[data-q]'); if (!b) return;
      const k = b.dataset.q;
      if (k === 'close') qClose(); else if (k === 'rep') qGo('report', 'Ca & bộ dây'); else if (k === 'err') qGo('report', 'Lỗi theo mã lỗi');
      else if (k === 'ho') qHO(); else if (k === 'tk') qTK();
      else if (k === 'hoSave') {
        const issue = g('qqIssue').value.trim(), wip = g('qqWip').value.trim();
        if (!issue && !wip) return qErr('❌ Nhập vấn đề tồn đọng hoặc bộ dây làm dở');
        if (g('qqFrom').value === g('qqTo').value) return qErr('❌ Ca giao và ca nhận phải khác nhau');
        put('handover', { date: today(), line: g('qqLine').value, from: g('qqFrom').value, to: g('qqTo').value, by: G.me(), rcv: '', wip, qty: toNum(g('qqQty').value), mach: '', issue, urg: g('qqUrg').value, read: false });
        qClose(); toast('✅ Đã lưu phiếu bàn giao'); renderAll();
      } else if (k === 'tkSave') {
        const title = g('qqTitle').value.trim(); if (!title) return qErr('❌ Nhập tiêu đề công việc');
        put('task', { title, to: g('qqTo').value, area: g('qqArea').value, due: g('qqDue').value, pri: g('qqPri').value, fp: g('qqFp').value.trim(), desc: g('qqDesc').value.trim(), by: G.me(), status: 'Chưa làm', prog: 0, notes: [] });
        qClose(); toast('✅ Đã giao việc'); renderAll();
      }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') qClose(); });
  }

  /* ---------- Chuong thong bao giao viec: bieu tuong goc man hinh + am thanh khi co viec moi ---------- */
  const bcss = document.createElement('style');
  bcss.textContent = `#qxBell{position:fixed;top:calc(10px + env(safe-area-inset-top));right:12px;z-index:1300;width:44px;height:44px;border-radius:50%;background:#1b3554;border:1px solid #3b5575;color:#fff;font-size:21px;line-height:1;display:grid;place-items:center;padding:0;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)}#qxBell:active{transform:scale(.94)}#qxBell .qx-bd{position:absolute;top:-6px;right:-6px;min-width:18px;text-align:center;box-sizing:border-box}
#qxBell.qx-dock{position:relative;top:auto;right:auto;z-index:auto;width:42px;height:40px;border-radius:12px;font-size:18px;margin-left:auto;margin-right:8px;flex:0 0 auto;box-shadow:none;background:rgba(27,53,84,.9)}
#qxBell.ring{animation:qxRing .9s ease 3;transform-origin:50% 10%}@keyframes qxRing{0%,100%{transform:rotate(0)}20%{transform:rotate(-20deg)}40%{transform:rotate(18deg)}60%{transform:rotate(-12deg)}80%{transform:rotate(8deg)}}
#qxBellPanel{position:fixed;top:calc(62px + env(safe-area-inset-top));right:12px;width:min(380px,calc(100vw - 24px));max-height:70vh;overflow-y:auto;z-index:1450;background:#101b2c;border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.55);padding:12px;display:none}#qxBellPanel.on{display:block}
#qxBellPop{position:fixed;top:calc(62px + env(safe-area-inset-top));right:12px;width:min(340px,calc(100vw - 24px));z-index:1440;background:#2b2410;border:1px solid #e0b341;color:#ffe9a8;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.5);padding:10px 12px;font-size:13px;cursor:pointer;display:none}#qxBellPop.on{display:block}
body.locked #qxBell,body.locked #qxBellPanel,body.locked #qxBellPop{display:none!important}`;
  document.head.append(bcss);
  let bellEl = null;
  const SEEN = () => load('pm_qlxb_seen', {}), ALERTED = () => load('pm_qlxb_alerted', {});
  // Viec moi = giao cho toi (do nguoi khac giao), chua xong, toi chua xem
  const unreadTasks = () => { const me = G.me(); if (!me) return []; const seen = SEEN()[me] || {}; return list('task').filter(t => t.to === me && t.by !== me && t.status !== 'Đã xong' && !seen[t.id]); };
  const openMine = () => { const me = G.me(); return me ? list('task').filter(t => t.to === me && t.status !== 'Đã xong') : []; };
  function markSeen(ids) { const me = G.me(); if (!me || !ids.length) return; const all = SEEN(), m = all[me] = all[me] || {}; ids.forEach(i => { m[i] = 1; }); lsSet('pm_qlxb_seen', JSON.stringify(all)); }
  // Am thanh chuong (Web Audio): trinh duyet chi cho phat sau khi nguoi dung cham/bam vao app it nhat 1 lan
  let actx = null, pendingRing = false;
  function unlockAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === 'suspended') actx.resume().then(() => { if (pendingRing) { pendingRing = false; ding(); } }).catch(() => {});
      else if (pendingRing && actx.state === 'running') { pendingRing = false; ding(); }
    } catch (e) {}
  }
  ['click', 'touchstart', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, { passive: true }));
  function ding() {
    try {
      if (!actx) unlockAudio();
      if (!actx || actx.state !== 'running') return false;
      const t0 = actx.currentTime;
      [[880, 0], [1318.5, .2], [1760, .4], [1318.5, .75], [1760, .95]].forEach(([fr, dl]) => {
        const o = actx.createOscillator(), gn = actx.createGain();
        o.type = 'sine'; o.frequency.value = fr;
        gn.gain.setValueAtTime(.0001, t0 + dl); gn.gain.exponentialRampToValueAtTime(.35, t0 + dl + .02); gn.gain.exponentialRampToValueAtTime(.0001, t0 + dl + .8);
        o.connect(gn); gn.connect(actx.destination); o.start(t0 + dl); o.stop(t0 + dl + .85);
      });
      return true;
    } catch (e) { return false; }
  }
  const bellItem = (t, isNew) => `<div class="hcard${isNew ? ' qx-unread' : ''}"><div class="hrow"><b>${esc(t.title)}</b>${pill(t.pri)}</div>
    <div class="hc-o">👤 giao bởi ${esc(t.by || '')} · ${esc(t.area || '')}${t.fp ? ' · ' + esc(t.fp) : ''}</div>
    <div class="hint" style="margin:6px 0 0;${overdue(t) ? 'color:#ff9ca2' : ''}">⏰ Hạn ${fmtDT(t.due) || '—'}${overdue(t) ? ' · QUÁ HẠN' : ''}</div>
    ${t.desc ? `<div class="hint" style="margin:6px 0 0;color:#e5eefc">${esc(t.desc)}</div>` : ''}
    <div class="qx-acts"><button class="btn" data-bl="go" data-id="${t.id}" type="button">Mở công việc</button>${isNew ? `<button class="btn secondary" data-bl="seen" data-id="${t.id}" type="button">✔ Đã xem</button>` : ''}</div></div>`;
  function renderBellPanel() {
    const p = g('qxBellPanel'); if (!p || !p.classList.contains('on')) return;
    const nw = unreadTasks(), ids = new Set(nw.map(t => t.id));
    const rest = openMine().filter(t => !ids.has(t.id)).sort((a, b) => (overdue(b) - overdue(a)) || String(a.due || '9').localeCompare(String(b.due || '9'))).slice(0, 5);
    p.innerHTML = `<div class="qx-sh"><b>🔔 Thông báo giao việc</b><span><button type="button" class="tg" data-bl="test" title="Thử âm thanh">🔊</button> <button type="button" class="tg" data-bl="close">✕</button></span></div>` +
      (nw.length ? `<div class="hrow"><b style="font-size:13px">Việc mới giao cho bạn (${nw.length})</b><button type="button" class="tg" data-bl="seenall">Đã xem tất cả</button></div>${nw.map(t => bellItem(t, true)).join('')}` : '<div class="hint">Không có việc mới.</div>') +
      (rest.length ? `<b style="font-size:13px;display:block;margin-top:10px">Việc đang chờ bạn</b>${rest.map(t => bellItem(t, false)).join('')}` : '');
  }
  function alertNew(fresh) {
    if (!ding()) pendingRing = true; // chua duoc phep phat -> phat ngay khi nguoi dung cham vao man hinh
    placeBell();
    const b = bellEl; if (b) { b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); }
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
    const t = fresh[0], pop = g('qxBellPop');
    if (pop) {
      pop.innerHTML = `<b>🔔 ${fresh.length > 1 ? fresh.length + ' việc mới được giao' : 'Việc mới được giao'}</b><div style="margin:4px 0 0;color:#fff">${esc(t.title)}</div><div style="margin:2px 0 0;opacity:.85">Từ ${esc(t.by || '')}${t.due ? ' · hạn ' + fmtDT(t.due) : ''}</div><div style="margin:4px 0 0;opacity:.7;font-size:12px">Bấm để xem chi tiết</div>`;
      pop.classList.add('on'); clearTimeout(pop._t); pop._t = setTimeout(() => pop.classList.remove('on'), 9000);
    }
    try { if ('Notification' in window && Notification.permission === 'granted') new Notification('Việc mới được giao', { body: `${t.title} — từ ${t.by || ''}` }); } catch (e) {}
  }
  function checkNewTasks(nw) {
    const me = G.me(), al = ALERTED(), m = al[me] = al[me] || {}, fresh = nw.filter(t => !m[t.id]);
    if (!fresh.length) return;
    fresh.forEach(t => { m[t.id] = 1; }); lsSet('pm_qlxb_alerted', JSON.stringify(al));
    alertNew(fresh);
  }
  function renderBell() {
    const b = bellEl; if (!b) return;
    if (!b.isConnected) document.body.append(b);
    dockBell();
    const me = G.me(); b.style.display = me ? '' : 'none';
    if (!me) { closeBell(); return; }
    const nw = unreadTasks(), bd = b.querySelector('.qx-bd');
    bd.textContent = nw.length > 9 ? '9+' : String(nw.length); bd.style.display = nw.length ? '' : 'none';
    checkNewTasks(nw); renderBellPanel();
  }
  // Gan chuong vao thanh "Admin · Quan tri vien ... Dang xuat" (ngay truoc nut Dang xuat) de khong che thong tin o header.
  // Neu khong tim thay nut Dang xuat thi chuong tro lai la nut noi goc man hinh.
  function dockBell() {
    const b = bellEl; if (!b) return;
    const lo = [...document.querySelectorAll('button')].find(x => !x.closest('#qxSide,#qxBellPanel,#qxQMask') && /đăng xuất/i.test(x.textContent || ''));
    if (lo && lo.parentElement && lo.offsetParent !== null) {
      if (b.nextSibling !== lo) lo.parentElement.insertBefore(b, lo);
      b.classList.add('qx-dock'); b.style.right = '';
    } else if (b.classList.contains('qx-dock')) { document.body.append(b); b.classList.remove('qx-dock'); }
  }
  function placeBell() {
    dockBell();
    const b = bellEl, docked = !!b && b.classList.contains('qx-dock'), a = document.querySelector('main.app');
    let r = '12px', top = '';
    if (a) { const x = a.getBoundingClientRect(); if (window.innerWidth > 760 && x.width > 0) r = Math.max(12, Math.round(window.innerWidth - x.right + 12)) + 'px'; }
    if (docked) { const x = b.getBoundingClientRect(); top = (x.bottom > 30 && x.bottom < window.innerHeight * .6) ? Math.round(x.bottom + 8) + 'px' : 'calc(62px + env(safe-area-inset-top))'; }
    else if (b) b.style.right = r;
    ['qxBellPanel', 'qxBellPop'].forEach(id => { const e = g(id); if (e) { e.style.right = r; e.style.top = top; } });
  }
  function openBell() {
    const p = g('qxBellPanel'), pop = g('qxBellPop'); if (!p) return;
    if (pop) pop.classList.remove('on');
    p.classList.add('on'); placeBell(); renderBellPanel();
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
  }
  function closeBell() { const p = g('qxBellPanel'); if (p) p.classList.remove('on'); }
  function setupBell() {
    if (g('qxBell')) return;
    const b = document.createElement('button'); b.id = 'qxBell'; b.type = 'button'; b.setAttribute('aria-label', 'Thông báo giao việc'); b.innerHTML = '🔔<span class="qx-bd" style="display:none"></span>';
    const p = document.createElement('div'); p.id = 'qxBellPanel';
    const pop = document.createElement('div'); pop.id = 'qxBellPop';
    bellEl = b; document.body.append(b, p, pop);
    window.addEventListener('scroll', () => { if (p.classList.contains('on') || pop.classList.contains('on')) placeBell(); }, { passive: true });
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-bl]');
      if (a) {
        const k = a.dataset.bl;
        if (k === 'close') closeBell();
        else if (k === 'test') { if (!ding()) unlockAudio(); }
        else if (k === 'seenall') { markSeen(unreadTasks().map(t => t.id)); renderBell(); renderSide(); }
        else if (k === 'seen') { markSeen([a.dataset.id]); renderBell(); renderSide(); }
        else if (k === 'go') { markSeen([a.dataset.id]); closeBell(); showPage('task'); renderBell(); }
        return;
      }
      if (e.target.closest('#qxBell')) { if (p.classList.contains('on')) closeBell(); else openBell(); return; }
      if (e.target.closest('#qxBellPop')) { openBell(); return; }
      if (!e.target.closest('#qxBellPanel')) closeBell();
    });
    window.addEventListener('resize', placeBell); placeBell();
    setInterval(renderBell, 5000); // bat duoc ca luc vua dang nhap xong / vua dong bo xong
    renderBell();
  }

  /* ---------- Nang suat USL: nhap so giay cai tren may -> biet chuyen dang chay bao nhieu % ---------- */
  function mountUsl() {
    const pe = g('people'), card = pe && pe.closest('.card'); if (!card || g('qxUsl')) return;
    const d = document.createElement('div'); d.id = 'qxUsl'; d.style.cssText = 'display:none;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)';
    d.innerHTML = `<h3 style="font-size:13px;margin:0 0 6px">⏱ Chạy theo giây cài trên máy (USL)</h3><div class="hint">Nhập số giây board tự chạy một nhịp (một bộ). App tính hiệu suất chuyền theo <b>phút Assembly Board</b> của bộ dây đang chọn, số người và thời gian làm việc ở trên.</div>
      <div class="row2">${F('Giây / bộ cài trên máy', '<input id="qxSec" type="number" inputmode="decimal" min="1" step="1" placeholder="Ví dụ 405">')}${F('Phút board (Assembly)', '<input id="qxBoardMin" readonly>')}</div>
      <div class="result" id="qxUslBox"><div class="muted">Hiệu suất chuyền đang chạy</div><strong id="qxUslEff">—</strong><div class="muted" id="qxUslSt" style="margin-top:6px;font-size:13px">Nhập số giây để tính</div></div>
      <div class="result-grid"><div class="result-item"><span>Sản lượng / ca</span><b id="qxUslSets">—</b></div><div class="result-item"><span>Phút chuẩn làm được</span><b id="qxUslMin">—</b></div><div class="result-item"><span>Giây/bộ để đạt mục tiêu</span><b id="qxUslT">—</b></div><div class="result-item"><span>Chênh lệch so với mục tiêu</span><b id="qxUslD">—</b></div></div>`;
    card.append(d);
    g('qxSec').addEventListener('input', () => { const p = G.data()[Number(g('sel').value)]; if (p) { const m = load('pm_qlxb_sec', {}); m[p.fpnr] = g('qxSec').value; lsSet('pm_qlxb_sec', JSON.stringify(m)); } updUsl(); });
    ['work', 'eff2', 'people', 'basis'].forEach(id => { const e = g(id); if (e) { e.addEventListener('input', updUsl); e.addEventListener('change', updUsl); } });
    const s = g('sel'); if (s) { s.addEventListener('change', () => { restoreSec(); updUsl(); }); new MutationObserver(() => { restoreSec(); updUsl(); }).observe(s, { childList: true }); }
    restoreSec(); updUsl();
  }
  function restoreSec() { const p = G.data()[Number(g('sel').value)], e = g('qxSec'); if (e && p) e.value = (load('pm_qlxb_sec', {})[p.fpnr]) || ''; }
  function updUsl() {
    const box = g('qxUsl'); if (!box) return;
    const p = G.data()[Number(g('sel').value)];
    const show = pmode === 'USL' && umode === 'sec' && p && p.line === 'USL';
    box.style.display = show ? '' : 'none'; if (!show) return;
    const T = toNum(g('qxSec').value), ppl = Math.max(1, toNum(g('people').value)), work = Math.max(0, toNum(g('work').value)), tgt = Math.max(0, toNum(g('eff2').value)), std = Number(p.asm) || 0;
    g('qxBoardMin').value = std ? f(std, 3) + ' phút' : '—';
    const tt = std > 0 && tgt > 0 ? std * 60 / (ppl * tgt / 100) : 0; // giay/bo can cai de dat muc tieu
    g('qxUslT').textContent = tt ? f(tt, 1) + ' giây' : '—';
    const b = g('qxUslBox');
    if (!(T > 0) || !(std > 0)) { b.className = 'result'; g('qxUslEff').textContent = '—'; g('qxUslSt').textContent = std > 0 ? 'Nhập số giây để tính' : 'Bộ dây này chưa có phút Assembly Board'; ['qxUslSets', 'qxUslMin', 'qxUslD'].forEach(i => { g(i).textContent = '—'; }); return; }
    const eff = std * 60 / (T * ppl) * 100, sets = work * 60 / T, ok = tgt > 0 && eff >= tgt;
    b.className = 'result' + (tgt > 0 ? (ok ? ' good' : ' bad') : '');
    g('qxUslEff').textContent = f(eff, 1) + '%';
    g('qxUslSt').textContent = tgt > 0 ? (ok ? `✅ Đạt mục tiêu ${f(tgt, 1)}% (hơn ${f(eff - tgt, 1)}%)` : `❌ Chưa đạt mục tiêu ${f(tgt, 1)}% (thiếu ${f(tgt - eff, 1)}%)`) : `${f(std, 3)} phút × 60 ÷ (${f(T, 1)} giây × ${f(ppl)} người)`;
    g('qxUslSets').textContent = '≈ ' + f(sets, 1) + ' bộ';
    g('qxUslMin').textContent = f(sets * std, 1) + ' phút';
    const dlt = tt ? T - tt : 0;
    g('qxUslD').textContent = tt ? (Math.abs(dlt) < 0.05 ? 'Đúng mục tiêu' : `${f(Math.abs(dlt), 1)} giây ${dlt > 0 ? 'chậm hơn' : 'nhanh hơn'}`) : '—';
  }

  /* ---------- Tab Nang suat: nut chon EAP / USL, chi hien phan can dung ---------- */
  let pmode = ls('pm_qlxb_pmode') === 'USL' ? 'USL' : (ls('pm_qlxb_pmode') === 'EAP' ? 'EAP' : '');
  let umode = ls('pm_qlxb_umode') === 'sec' ? 'sec' : 'target';
  let selObs = null;
  document.head.append(Object.assign(document.createElement('style'), { textContent: `.qx-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:2px 0 12px}.qx-seg button{background:#1b3554;border:1px solid #3b5575;color:#cfe2ff;border-radius:12px;min-height:46px;font-weight:700;font-size:15px}.qx-seg button.on{background:var(--blue);border-color:#6fb0ff;color:#fff}.qx-off{display:none!important}` }));
  // Danh sach bo day chi hien dung Line dang chon (giu nguyen gia tri index cua app)
  function filterSel() {
    const s = g('sel'), d = G.data(); if (!s || !d.length || !pmode) return;
    const want = d.map((r, i) => [r, i]).filter(([r]) => r.line === pmode); if (!want.length) return;
    const prev = s.value;
    s.innerHTML = want.map(([r, i]) => `<option value="${i}">${esc(r.fpnr)} · ${esc(r.name)} (${esc(r.line)})</option>`).join('');
    s.value = want.some(([, i]) => String(i) === prev) ? prev : String(want[0][1]);
    if (selObs) selObs.takeRecords();
    if (s.value !== prev) s.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function applyMode() {
    const s = g('sel'), pe = g('people'); if (!s || !pe || !g('qxMode')) return;
    const c2 = s.closest('.card'), c3 = pe.closest('.card'), isE = pmode === 'EAP', off = (el, on) => { if (el) el.classList.toggle('qx-off', !!on); };
    const fld = id => g(id) && g(id).closest('.field');
    document.querySelectorAll('#qxMode button').forEach(b => b.classList.toggle('on', b.dataset.m === pmode));
    document.querySelectorAll('#qxUMode button').forEach(b => b.classList.toggle('on', b.dataset.u === umode));
    off(fld('sel'), isE); off(fld('pLine'), isE);
    c2.querySelectorAll(':scope > .result').forEach(r => off(r, isE));
    c3.querySelectorAll('.field').forEach(x => { if (!x.contains(g('work')) && !x.contains(g('eff2')) && !x.closest('#qxUsl')) off(x, isE); });
    c3.querySelectorAll(':scope > .result, :scope > .result-grid').forEach(r => off(r, isE || umode === 'sec'));
    off(g('qxUMode'), isE); off(g('eapMulti'), !isE);
    updUsl();
  }
  function setMode(m) { pmode = m; lsSet('pm_qlxb_pmode', m); filterSel(); applyMode(); }
  function setUMode(u) { umode = u; lsSet('pm_qlxb_umode', u); applyMode(); }
  function mountPerf() {
    const s = g('sel'), pe = g('people'); if (!s || !pe || g('qxMode')) return;
    const c2 = s.closest('.card'), c3 = pe.closest('.card'); if (!c2 || !c3) return;
    if (!pmode) pmode = (G.data()[Number(s.value)] || {}).line === 'USL' ? 'USL' : 'EAP';
    const m = document.createElement('div'); m.id = 'qxMode'; m.className = 'qx-seg'; m.innerHTML = '<button type="button" data-m="EAP">EAP</button><button type="button" data-m="USL">USL</button>';
    const u = document.createElement('div'); u.id = 'qxUMode'; u.className = 'qx-seg'; u.innerHTML = '<button type="button" data-u="target">Nhập hiệu suất yêu cầu</button><button type="button" data-u="sec">Nhập giây cài máy</button>';
    c2.querySelector('h2').after(m); c3.querySelector('h2').after(u);
    m.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) setMode(b.dataset.m); });
    u.addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (b) setUMode(b.dataset.u); });
    selObs = new MutationObserver(() => { filterSel(); updUsl(); }); selObs.observe(s, { childList: true });
    filterSel(); applyMode();
  }

  /* ---------- Noi dung & khoi chay ---------- */
  function renderAll() { renderHO(); renderTK(); renderEMSoft(); renderSide(); annotate(); renderCat(); }
  function init() {
    if (!mount()) return;
    g('qxHoDate').value = today(); g('qxHoBy').value = G.me();
    g('qxHoSave').addEventListener('click', saveHO); g('qxTkSave').addEventListener('click', saveTK);
    g('qxHoF').addEventListener('change', renderHO); g('qxTkF').addEventListener('change', renderTK);
    const emRe = () => { emLim = 5; renderEM(); };
    ['qxEmY', 'qxEmS', 'qxEmO', 'qxEmA'].forEach(i => g(i).addEventListener('change', emRe)); g('qxEmQ').addEventListener('input', emRe);
    setupSide(); buildNav(); setupQuick(); setupBell(); mountCat(); mountSettings(); mountUsl(); mountPerf();
    if (typeof window.showPage === 'function' && !window.showPage._qx) {
      const sp = window.showPage;
      window.showPage = function (id) {
        sp.apply(this, arguments);
        const a = activeId(); closeSide();
        if (a === 'handover') { g('qxHoBy').value = g('qxHoBy').value || G.me(); renderHO(); } else if (a === 'task') { markSeen(unreadTasks().map(t => t.id)); renderTK(); } else if (a === 'emp') renderEM(); else if (a === 'harness') annotate();
        renderSide(); layoutNav();
      };
      window.showPage._qx = 1;
    }
    const hi = g('hInfo'); if (hi) new MutationObserver(annotate).observe(hi, { childList: true });
    fetch('./config.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).then(j => { CFGJ = j || {}; sync(); if (g('qxNotesUrl') && !g('qxNotesUrl').value) g('qxNotesUrl').value = NURL(); fillSet(); if (NURL()) loadNotes(false); loadEmpSheet(false); }).catch(() => { sync(); if (NURL()) loadNotes(false); loadEmpSheet(false); });
    setInterval(() => { if (!document.hidden) sync(); }, 30000); setInterval(() => { if (!document.hidden) loadEmpSheet(false); }, 120000);
    window.addEventListener('online', sync); document.addEventListener('visibilitychange', () => { if (!document.hidden) { sync(); loadEmpSheet(false); } });
    g('qxEmReload').addEventListener('click', () => { const b = g('qxEmReload'); b.textContent = '⌛ Đang tải…'; loadEmpSheet(false).then(() => { b.textContent = '✔ Đã cập nhật'; setTimeout(() => { b.textContent = '↻ Cập nhật từ Sheet'; }, 1500); }); sync(); });
    renderAll(); setSync(url() ? '⌛ Đang đồng bộ…' : '💾 Chỉ lưu trên máy này — vào Cài đặt → “Đồng bộ Bàn giao ca / Giao việc”, dán link Apps Script (/exec)', !url());
    console.log('[QLXB] da nap');
  }
  init();
})();
