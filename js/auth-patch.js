// auth-patch.js - đăng nhập Team Lead qua Google Sheet, tự lấy Link + Token, chỉnh hiển thị
// Nạp sau core.js. Hàm kéo báo cáo (pullReportsP0) được định nghĩa trong fix/fix.js.
// Thêm / xóa / cấp lại mật khẩu tài khoản: nút "Thêm" nằm trong accounts.js, nút trong danh sách nằm ở đây.

const CFG_P0 = {
  SHEET_CSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSMJYnJ9kIR3DBgEQOag2Sk4ERaa5g9pRgoktySd2wMTvr8er8dfnt-UK6lsJnnp37SERJFVdV1a4h9/pub?output=csv',
  TOKEN_KEY: 'pm_push_token',
  ADMIN_HASH_KEY: 'pm_admin_hash',
  SALT: 'DAVSON-2026-'
};

// ===== CẤU HÌNH MẶC ĐỊNH - CÓ NGAY KHI MỞ APP, config.json (nếu có) sẽ ghi đè =====
let CFG_AUTO = {
  reportUrl: "https://script.google.com/macros/s/AKfycbwroNbMBO02aibQ7tFZxLKM9Ke1Gbl_OT0icHG8yThfalAVIjDAfX-xpxiX76mPBQI-Iw/exec",
  accountUrl: "https://script.google.com/macros/s/AKfycbyaIg0TSyZ1EuhqFg8fT2EncxAwyinZ2qBVbRPYS3YLKYE07uvwXFaPZvdepdV9gDUf/exec",
  token: "Davson-2026-9f8K2mQ7xZ4pL1w"
};

function saveConfigToStore() {
  try {
    store.set('pm_push_url', CFG_AUTO.reportUrl || '');
    store.set('pm_push_token', CFG_AUTO.token || '');
    store.set('pm_add_account_url', CFG_AUTO.accountUrl || '');
  } catch (e) {}
}
// Lưu ngay để core.js dùng được luôn, không cần đợi fetch
saveConfigToStore();

async function loadConfigAuto() {
  try {
    const res = await fetch('./config.json', { cache: 'no-store' });
    if (res.ok) {
      const j = await res.json();
      if (j.reportUrl) CFG_AUTO = j;
      saveConfigToStore();
    }
  } catch (e) {}
  return CFG_AUTO;
}
loadConfigAuto();

// ===== ẨN 2 Ô LINK + TOKEN - TÌM THEO Ô NHẬP, KHÔNG TÌM THEO TIÊU ĐỀ =====
(function hideLinkTokenInputs() {
  const obs = new MutationObserver(() => {
    const linkInput = [...document.querySelectorAll('input')].find(el => (el.placeholder || '').includes('script.google.com/macros'));
    const tokenInput = [...document.querySelectorAll('input')].find(el => (el.placeholder || '').includes('TOKEN trong Apps Script'));
    if (!linkInput && !tokenInput) return;
    let box = linkInput || tokenInput;
    for (let i = 0; i < 5 && box.parentElement; i++) {
      box = box.parentElement;
      if (box.querySelectorAll('input').length >= 2) break;
    }
    if (!box) return;
    if (linkInput) linkInput.style.display = 'none';
    if (tokenInput) tokenInput.style.display = 'none';
    box.querySelectorAll('label').forEach(lb => {
      if (lb.textContent.includes('Link Web App') || lb.textContent.includes('Mã bảo vệ')) lb.style.display = 'none';
    });
    if (!box.querySelector('[data-auto-config-note]')) {
      const note = document.createElement('div');
      note.setAttribute('data-auto-config-note', '1');
      note.style.cssText = 'padding:10px;border-radius:10px;background:rgba(0,200,100,.15);color:#fff;font-size:13px;margin:10px 0;text-align:center';
      note.textContent = '✅ App đã tự lấy Link + Token từ hệ thống, bạn không cần nhập gì nữa.';
      const btn = box.querySelector(':scope > button');
      if (btn) box.insertBefore(note, btn); else box.appendChild(note);
    }
    box.querySelectorAll('*').forEach(el => {
      if (el.children.length === 0 && el.textContent.includes('chưa nhập link Web App')) {
        el.textContent = '✅ Đã sẵn sàng gửi - App tự lấy Link + Token rồi.';
      }
    });
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();

// ===== LẤY LINK / TOKEN =====
function getTokenP0() { return CFG_AUTO.token || store.get(CFG_P0.TOKEN_KEY, ''); }
function getAddUrlP0() { return CFG_AUTO.accountUrl || store.get('pm_add_account_url', ''); }

function cleanDateP0(d) {
  if (!d) return d;
  const m = String(d).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + '-' + m[2] + '-' + m[3];
  return String(d);
}
function fmtDateVNP0(d) {
  const c = cleanDateP0(d);
  const m = String(c).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[3] + '/' + m[2] + '/' + m[1];
  return c;
}
async function hashWithSaltP0(user, pass) { return await sha256(user, pass + CFG_P0.SALT + user); }
async function hashOldP0(user, pass) { return await sha256(user, pass); }

async function loadAccountsP0() {
  const res = await fetch(CFG_P0.SHEET_CSV, { cache: 'no-store' });
  const rows = csvRows(await res.text());
  if (rows.length < 2) return [];
  const head = rows[0].map(x => String(x || '').trim().toUpperCase());
  const idx = (n) => head.indexOf(n);
  const iUser = idx('USER'), iHash = idx('HASH'), iBlock = idx('BLOCKED');
  const list = [];
  rows.slice(1).forEach(r => {
    const user = (r[iUser] || '').trim();
    if (!user) return;
    const perms = {};
    ['DASH','REPORT','PERF','ORDERS','HARNESS','EXPORT','DEL','HEDIT'].forEach(k => {
      const ii = idx(k);
      if (ii >= 0) perms[k.toLowerCase()] = String(r[ii] || '').trim().toUpperCase() === 'TRUE';
    });
    list.push({ user, hash: String(r[iHash] || '').replace(/[^0-9a-f]/gi, '').toLowerCase().slice(0, 64), blocked: String(r[iBlock] || '').trim().toUpperCase() === 'TRUE', perms });
  });
  window.remoteAccounts = list; accounts = list;
  try { localStorage.setItem('pm_team_accounts', JSON.stringify(list)); } catch (e) {}
  return list;
}

(function hookLoginP0() {
  const oldBtn = document.getElementById('btnLogin');
  if (!oldBtn || oldBtn._pmHooked) return;
  oldBtn._pmHooked = true;
  oldBtn.addEventListener('click', async () => {
    if ((document.body.innerText || '').includes('Thiết lập mật khẩu Admin')) {
      const visPass = [...document.querySelectorAll('input[type="password"]')].filter(el => el.offsetParent !== null && getComputedStyle(el).display !== 'none');
      const p1 = visPass[0]?.value || ''; const p2 = visPass[1]?.value || '';
      const msg2 = document.getElementById('lgMsg');
      if (!p1 || !p2) { if (msg2) msg2.textContent = '❌ Nhập mật khẩu'; return; }
      if (p1 !== p2) { if (msg2) msg2.textContent = '❌ 2 mật khẩu không khớp'; return; }
      const h = await hashWithSaltP0('Admin', p1);
      store.set(CFG_P0.ADMIN_HASH_KEY, h); location.reload(); return;
    }
    const u = (document.getElementById('lgUser')?.value || '').trim();
    const p = document.getElementById('lgPass')?.value || '';
    const msg = document.getElementById('lgMsg');
    const setMsg = (t) => { if (msg) msg.textContent = t; };
    if (!u || !p) return setMsg('❌ Nhập tên tài khoản và mật khẩu');
    if (/^admin$/i.test(u)) {
      const hNew = await hashWithSaltP0('Admin', p); const hOld = await hashOldP0('Admin', p);
      const saved = store.get(CFG_P0.ADMIN_HASH_KEY, '');
      if (hNew !== saved && hOld !== saved) return setMsg('❌ Sai tên tài khoản hoặc mật khẩu');
      if (hNew !== saved) store.set(CFG_P0.ADMIN_HASH_KEY, hNew);
      session = { user: 'Admin', role: 'admin' }; finishLogin(); return;
    }
    let accs = [];
    try { accs = await loadAccountsP0(); } catch (e) { return setMsg('❌ Không tải được Sheet tài khoản.'); }
    const a = accs.find(x => x.user.toLowerCase() === u.toLowerCase());
    if (!a) return setMsg('❌ Tài khoản chưa có. Liên hệ Admin!');
    if (a.blocked) return setMsg('❌ Tài khoản đã bị chặn.');
    const hNew = await hashWithSaltP0(a.user, p); const hOld = await hashOldP0(a.user, p);
    if (hNew !== a.hash && hOld !== a.hash) return setMsg('❌ Sai tên tài khoản hoặc mật khẩu');
    session = { user: a.user, role: 'lead' }; window.__remotePerms = { [a.user]: a.perms }; finishLogin();
  });
})();

// pullReportsP0 do fix/fix.js định nghĩa (gộp báo cáo từ Sheet, không làm mất dữ liệu trên máy)
document.getElementById('btnSync')?.addEventListener('click', () => pullReportsP0(false));

// ===== Nút "Cấp lại MK" / "Xóa" trong danh sách Team Lead lấy từ Sheet =====
(function hookAccountActionsP0() {
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-act]'); if (!btn) return;
    const user = btn.dataset.user; const act = btn.dataset.act;
    const addUrl = getAddUrlP0(); const token = getTokenP0();
    if (!addUrl || !token) { alert('❌ Chưa có Link Taikhoan'); return; }
    if (act === 'del') {
      if (!confirm('Xóa tài khoản ' + user + ' ?')) return;
      const q = new URLSearchParams({ mode: 'deleteAccount', token, user });
      const res = await fetch(addUrl + '?' + q.toString()); const j = await res.json();
      if (j.ok) { alert('✅ Đã xóa ' + user); location.reload(); } else alert('❌ ' + (j.error || 'Không xóa được'));
    }
    if (act === 'reset') {
      const np = prompt('Nhập mật khẩu mới cho ' + user + ':'); if (!np) return;
      const hash = await hashWithSaltP0(user, np);
      const q = new URLSearchParams({ mode: 'updateAccount', token, user, hash });
      const res = await fetch(addUrl + '?' + q.toString()); const j = await res.json();
      if (j.ok) alert('✅ Đã cấp lại mật khẩu mới cho ' + user + '. Mật khẩu mới: ' + np); else alert('❌ ' + (j.error || 'Không cấp lại được'));
    }
  });
})();

(function autoP0() {
  (async () => { try { if (!store.get(CFG_P0.ADMIN_HASH_KEY)) { const h = await hashWithSaltP0('Admin', '12345'); store.set(CFG_P0.ADMIN_HASH_KEY, h); } } catch (e) {} })();
  const _oldFinish = window.finishLogin;
  if (_oldFinish && !_oldFinish._pmAutoPull) {
    const _newFinish = function () { _oldFinish.apply(this, arguments); setTimeout(() => { try { pullReportsP0(false); } catch (e) {} }, 500); };
    _newFinish._pmAutoPull = true; window.finishLogin = _newFinish;
  }
  const st = document.createElement('style');
  st.textContent = '.pm-scroll{max-height:210px!important;overflow-y:auto!important;overflow-x:auto!important;display:block!important;border-radius:10px}.pm-scroll table thead th{position:sticky!important;top:0!important;z-index:2!important;background:#1a2a3a!important}.pm-scroll table tbody tr:nth-child(even){background:rgba(255,255,255,.03)!important}.pm-scroll::-webkit-scrollbar{width:6px;height:6px}.pm-scroll::-webkit-scrollbar-thumb{background:#3a4a5a;border-radius:10px}';
  document.head.appendChild(st);
  function polishP0() {
    document.querySelectorAll('td').forEach(td => { const t = td.textContent.trim(); if (/^\d{4}-\d{2}-\d{2}/.test(t) || t.includes('T17:') || t.includes('T00:') || /^\d{2}T.*\/\d{2}\/\d{4}/.test(t)) td.textContent = fmtDateVNP0(t); });
    document.querySelectorAll('table').forEach(tbl => {
      if (tbl.closest('.pm-scroll')) return; if (tbl.querySelectorAll('tbody tr').length <= 5) return;
      const wrap = document.createElement('div'); wrap.className = 'pm-scroll'; tbl.parentNode.insertBefore(wrap, tbl); wrap.appendChild(tbl);
    });
  }
  const _oldRender = window.renderDashboard;
  if (_oldRender && !_oldRender._pmClean) {
    const _newRender = function () { if (window.reports) window.reports.forEach(r => { if (r && typeof r.date === 'string') r.date = cleanDateP0(r.date); }); _oldRender.apply(this, arguments); setTimeout(polishP0, 100); };
    _newRender._pmClean = true; window.renderDashboard = _newRender;
  }
  let synced = false;
  async function syncSheetToSettingsP0() {
    if (synced) return;
    try {
      const res = await fetch(CFG_P0.SHEET_CSV, { cache: 'no-store' }); const text = await res.text();
      const lines = text.split('\n').slice(1).filter(l => l.trim()); const users = lines.map(l => l.split(',')[0].trim()).filter(Boolean);
      const listBox = [...document.querySelectorAll('*')].find(el => (el.textContent || '').trim() === 'Danh sách Team Lead'); if (!listBox) return;
      const container = listBox.parentElement; if (!container) return;
      [...container.querySelectorAll('*')].forEach(el => { if (el.children.length === 0 && el.textContent.trim() === 'Chưa có tài khoản nào') el.remove(); });
      container.querySelectorAll('[data-pm-sheet-user]').forEach(el => el.remove());
      users.forEach(u => {
        const div = document.createElement('div'); div.setAttribute('data-pm-sheet-user', u);
        div.style.cssText = 'padding:10px 12px;margin-top:8px;border-radius:10px;background:rgba(255,255,255,.06);display:flex;justify-content:space-between;align-items:center;';
        div.innerHTML = '<span><b>' + u + '</b><br><small style="opacity:.7">Từ Sheet Taikhoan</small></span><span><button data-act="reset" data-user="' + u + '" style="margin-right:6px;padding:4px 8px;border-radius:8px;border:0;background:#e8a020;color:#fff;cursor:pointer">Cấp lại MK</button><button data-act="del" data-user="' + u + '" style="padding:4px 8px;border-radius:8px;border:0;background:#c0392b;color:#fff;cursor:pointer">Xóa</button></span>';
        container.appendChild(div);
      }); synced = true;
    } catch (e) {}
  }
  const obs2 = new MutationObserver(() => { if ((document.body.innerText || '').includes('Danh sách Team Lead')) syncSheetToSettingsP0(); });
  obs2.observe(document.body, { childList: true, subtree: true });
})();

// Thiết bị mới chưa có mật khẩu Admin: tự điền 12345 và bấm nút tạo mật khẩu
(function fixSetupLoop() {
  let daTuBam = false;
  const obs = new MutationObserver(() => {
    const btn = [...document.querySelectorAll('button')].find(b => (b.textContent || '').trim() === 'Tạo mật khẩu & vào app');
    if (!btn || daTuBam) return;
    daTuBam = true;
    const inputs = [...document.querySelectorAll('input[type="password"]')].filter(el => el.offsetParent !== null);
    if (inputs.length >= 2) {
      inputs[0].value = '12345';
      inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
      inputs[0].dispatchEvent(new Event('change', { bubbles: true }));
      inputs[1].value = '12345';
      inputs[1].dispatchEvent(new Event('input', { bubbles: true }));
      inputs[1].dispatchEvent(new Event('change', { bubbles: true }));
    }
    setTimeout(() => { btn.click(); }, 800);
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();
