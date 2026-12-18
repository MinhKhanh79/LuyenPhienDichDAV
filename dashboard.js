import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://gozeqyopwseznfhsapri.supabase.co';
const SUPABASE_KEY = 'sb_publishable_v4RZxrAImK3DqAW-w7DXnA_RfQ6ar2k';

const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fmtDate = iso => {
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  } catch (_) { return iso; }
};

const MODE_LABEL = {
  exam: 'Thi thật',
  chunk: 'Chunk',
  full: 'Full',
  simul: 'Simultaneous'
};

const UIo = () => window.UI;
const openEl = el => UIo() ? UIo().open(el) : (el.hidden = false);
const closeEl = el => UIo() ? UIo().close(el) : (el.hidden = true, Promise.resolve());
const askConfirm = async opts => UIo() ? UIo().confirm(opts) : window.confirm(opts.message || opts.title);
const sleep = ms => new Promise(r => setTimeout(r, ms));

let currentUser = null;
let currentProfile = null;
let saveSettingsTimer = 0;
let readyResolve = null;
const readyPromise = new Promise(r => { readyResolve = r; });

function injectStyles() {
  if (document.getElementById('dash-styles')) return;
  const style = document.createElement('style');
  style.id = 'dash-styles';
  style.textContent = `
    .auth-gate{
      position:fixed;inset:0;z-index:200;
      background:rgba(0,0,0,0.45);
      backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
      display:flex;align-items:center;justify-content:center;padding:20px;
    }
    .auth-card{
      width:100%;max-width:410px;
      background:var(--surface);color:var(--fg);
      border-radius:var(--r-card);box-shadow:0 24px 64px rgba(0,0,0,0.28);
      padding:26px 26px 24px;
    }
    .auth-title{margin:0;font-size:21px;font-weight:700;letter-spacing:-0.02em}
    .auth-sub{margin:4px 0 18px;font-size:13px;color:var(--mut)}
    .auth-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
    .auth-field label{font-size:12.5px;font-weight:500;color:var(--mut)}
    .auth-err{
      background:var(--err-soft);color:var(--err);
      border-radius:10px;padding:9px 12px;font-size:12.5px;margin-bottom:12px;
    }
    .auth-ok{
      background:var(--acc-soft);color:var(--acc);
      border-radius:10px;padding:9px 12px;font-size:12.5px;margin-bottom:12px;
    }
    .dash-box{
      width:100%;max-width:860px;max-height:88vh;overflow-y:auto;
      background:var(--surface);color:var(--fg);
      border-radius:var(--r-card);box-shadow:0 24px 64px rgba(0,0,0,0.28);
      padding:24px 26px 28px;
    }
    .dash-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:18px;flex-wrap:wrap}
    .dash-hd h2{margin:0;font-size:22px;font-weight:700;letter-spacing:-0.025em}
    .dash-user{font-size:13px;color:var(--mut);margin-top:3px}
    .dash-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px}
    .dash-kpi-item{background:var(--surface-2);border:0.5px solid var(--bd);border-radius:14px;padding:14px 16px}
    .dash-kpi-item .k{font-size:12px;color:var(--mut)}
    .dash-kpi-item .v{font-size:22px;font-weight:600;margin-top:3px;font-variant-numeric:tabular-nums}
    .dash-toolbar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;align-items:center}
    .dash-sess{
      border:0.5px solid var(--bd);border-radius:14px;background:var(--surface-2);
      margin-bottom:12px;overflow:hidden;
    }
    .dash-sess summary{
      list-style:none;cursor:pointer;padding:13px 16px;
      display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;
      font-size:14px;font-weight:600;
    }
    .dash-sess summary::-webkit-details-marker{display:none}
    .dash-sess-meta{font-size:12px;font-weight:400;color:var(--mut);font-variant-numeric:tabular-nums}
    .dash-sess-body{padding:0 16px 16px;border-top:0.5px solid var(--bd)}
    .dash-turn{
      margin-top:12px;padding:12px;border-radius:12px;
      background:var(--surface);border:0.5px solid var(--bd);
    }
    .dash-turn-hd{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:var(--mut);margin-bottom:8px;flex-wrap:wrap}
    .dash-turn-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    @media(max-width:700px){.dash-turn-grid{grid-template-columns:1fr}}
    .dash-empty{text-align:center;color:var(--mut);font-size:14px;padding:28px 0;animation:fadeIn .3s ease backwards}
    .dash-kpi-item{animation:riseIn .45s var(--ease-out) backwards;transition:transform .2s var(--ease-out),border-color .2s}
    .dash-kpi-item:hover{transform:translateY(-2px);border-color:var(--bd-strong)}
    .dash-kpi-item:nth-child(2){animation-delay:.05s}
    .dash-kpi-item:nth-child(3){animation-delay:.1s}
    .dash-kpi-item:nth-child(4){animation-delay:.15s}
    .dash-sess{transition:border-color .2s,box-shadow .2s}
    .dash-sess:hover{border-color:var(--bd-strong)}
    .dash-sess[open]{box-shadow:var(--shadow-card)}
    .dash-sess summary{transition:background .15s}
    .dash-sess summary:hover{background:var(--seg-bg)}
    @keyframes itemOut{to{opacity:0;transform:translateX(14px) scale(.98)}}
    .dash-sess.removing,.dash-turn.removing{animation:itemOut .24s ease forwards;pointer-events:none}
    #loginForm:not([hidden]),#signupForm:not([hidden]),#authMsg:not([hidden]){animation:riseIn .32s var(--ease-out) backwards}
    .auth-card .btn-primary:disabled{opacity:.55}
  `;
  document.head.appendChild(style);
}

function injectModals() {
  if (document.getElementById('authGate')) return;

  const authEl = document.createElement('div');
  authEl.id = 'authGate';
  authEl.className = 'auth-gate';
  authEl.hidden = true;
  authEl.innerHTML = `
    <div class="auth-card" role="dialog" aria-modal="true" aria-labelledby="authTitle">
      <h2 class="auth-title" id="authTitle">Luyện Phiên dịch (Beta)</h2>
      <p class="auth-sub">Đăng nhập để lưu lịch sử luyện và đồng bộ cài đặt cá nhân.</p>
      <div class="seg full" style="margin-bottom:16px" id="authTabs">
        <button type="button" data-tab="login" class="active">Đăng nhập</button>
        <button type="button" data-tab="signup">Đăng ký</button>
      </div>
      <div id="authMsg" hidden></div>

      <form id="loginForm">
        <div class="auth-field">
          <label for="loginId">Email hoặc Username</label>
          <input class="ctrl-text" id="loginId" type="text" autocomplete="username" required placeholder="vd: minhkhanh hoặc ban@email.com">
        </div>
        <div class="auth-field">
          <label for="loginPw">Mật khẩu</label>
          <input class="ctrl-text" id="loginPw" type="password" autocomplete="current-password" required placeholder="Nhập mật khẩu">
        </div>
        <button class="btn-primary" id="loginSubmit" type="submit" style="width:100%;margin-top:6px">Đăng nhập</button>
      </form>

      <form id="signupForm" hidden>
        <div class="auth-field">
          <label for="suEmail">Email</label>
          <input class="ctrl-text" id="suEmail" type="email" autocomplete="email" required placeholder="ban@email.com">
        </div>
        <div class="auth-field">
          <label for="suUser">Username</label>
          <input class="ctrl-text" id="suUser" type="text" autocomplete="username" minlength="3" maxlength="24" pattern="[a-zA-Z0-9._-]+" required placeholder="vd: minhkhanh_dav">
        </div>
        <div class="auth-field">
          <label for="suPw">Mật khẩu (tối thiểu 6 ký tự)</label>
          <input class="ctrl-text" id="suPw" type="password" autocomplete="new-password" minlength="6" required placeholder="Nhập mật khẩu">
        </div>
        <button class="btn-primary" id="signupSubmit" type="submit" style="width:100%;margin-top:6px">Tạo tài khoản</button>
      </form>
    </div>
  `;
  document.body.appendChild(authEl);

  const dashEl = document.createElement('div');
  dashEl.id = 'dashboardModal';
  dashEl.className = 'modal-backdrop';
  dashEl.hidden = true;
  dashEl.innerHTML = `
    <div class="dash-box" role="dialog" aria-modal="true" aria-labelledby="dashTitle">
      <div class="dash-hd">
        <div>
          <h2 id="dashTitle">Dashboard cá nhân</h2>
          <div class="dash-user" id="dashUserInfo">Đang tải...</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn-quiet" id="dashClose" type="button">Đóng</button>
        </div>
      </div>

      <div class="dash-kpi" id="dashKpi"></div>

      <div class="dash-toolbar">
        <select class="ctrl-select" id="dashModeFilter" style="border:0.5px solid var(--bd-strong);border-radius:9px;padding:6px 24px 6px 10px;text-align:left;text-align-last:left;color:var(--fg)">
          <option value="all">Tất cả chế độ</option>
          <option value="exam">Thi thật</option>
          <option value="chunk">Chunk</option>
          <option value="full">Full</option>
          <option value="simul">Simultaneous</option>
        </select>
        <input class="ctrl-text" id="dashSearch" type="text" placeholder="Tìm theo đề gốc hoặc transcript..." style="flex:1;min-width:200px">
        <button class="btn-quiet" id="dashRefresh" type="button">Tải lại</button>
      </div>

      <div id="dashList"><div class="dash-empty">Đang tải lịch sử...</div></div>
    </div>
  `;
  document.body.appendChild(dashEl);

  // Auth tabs
  const msgEl = document.getElementById('authMsg');
  const setAuthMsg = (txt, isOk = false) => {
    if (!txt) { msgEl.hidden = true; return; }
    msgEl.className = isOk ? 'auth-ok' : 'auth-err';
    msgEl.textContent = txt;
    msgEl.hidden = false;
  };

  document.getElementById('authTabs').querySelectorAll('button').forEach(btn => {
    btn.onclick = () => {
      document.getElementById('authTabs').querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const isLogin = btn.dataset.tab === 'login';
      document.getElementById('loginForm').hidden = !isLogin;
      document.getElementById('signupForm').hidden = isLogin;
      setAuthMsg('');
    };
  });

  // Login submit (ho tro ca email va username)
  document.getElementById('loginForm').onsubmit = async e => {
    e.preventDefault();
    setAuthMsg('');
    const btn = document.getElementById('loginSubmit');
    const rawId = document.getElementById('loginId').value.trim();
    const password = document.getElementById('loginPw').value;
    btn.disabled = true;
    try {
      let email = rawId;
      if (!rawId.includes('@')) {
        const { data, error } = await sb.rpc('get_email_by_username', { p_username: rawId });
        if (error) throw error;
        if (!data) throw new Error('Không tìm thấy username này.');
        email = data;
      }
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      document.getElementById('loginPw').value = '';
    } catch (err) {
      setAuthMsg(err.message || 'Đăng nhập thất bại.');
    } finally {
      btn.disabled = false;
    }
  };

  // Signup submit
  document.getElementById('signupForm').onsubmit = async e => {
    e.preventDefault();
    setAuthMsg('');
    const btn = document.getElementById('signupSubmit');
    const email = document.getElementById('suEmail').value.trim();
    const username = document.getElementById('suUser').value.trim();
    const password = document.getElementById('suPw').value;
    btn.disabled = true;
    try {
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { username } }
      });
      if (error) throw error;
      if (data.session) {
        setAuthMsg('Tạo tài khoản thành công.', true);
      } else {
        setAuthMsg('Đã tạo tài khoản. Vui lòng kiểm tra email để xác nhận trước khi đăng nhập.', true);
      }
    } catch (err) {
      setAuthMsg(err.message || 'Đăng ký thất bại.');
    } finally {
      btn.disabled = false;
    }
  };

  // Dashboard actions
  const closeDash = () => closeEl(dashEl);
  document.getElementById('dashClose').onclick = closeDash;
  dashEl.addEventListener('click', e => { if (e.target === dashEl) closeDash(); });
  document.getElementById('dashRefresh').onclick = () => loadAndRenderDashboard();
  document.getElementById('dashModeFilter').onchange = () => renderFilteredSessions();
  document.getElementById('dashSearch').oninput = () => renderFilteredSessions();
  document.addEventListener('keydown', e => {
    if (dashEl.hidden) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); closeDash(); }
    else if (e.code === 'Space') { e.stopImmediatePropagation(); }
  }, true);
}

let cachedSessions = [];

async function fetchProfile() {
  if (!currentUser) { currentProfile = null; return null; }
  const { data } = await sb.from('profiles').select('id, username, email, created_at').eq('id', currentUser.id).maybeSingle();
  currentProfile = data || {
    id: currentUser.id,
    username: currentUser.user_metadata?.username || currentUser.email?.split('@')[0] || 'user',
    email: currentUser.email || ''
  };
  const label = document.getElementById('dashBtnLabel');
  if (label) label.textContent = currentProfile.username;
  return currentProfile;
}

function updateAuthUI() {
  const gate = document.getElementById('authGate');
  if (!gate) return;
  if (currentUser) {
    closeEl(gate);
    document.body.style.overflow = '';
    if (readyResolve) { readyResolve(currentUser); readyResolve = null; }
  } else {
    openEl(gate);
    document.body.style.overflow = 'hidden';
    const dm = document.getElementById('dashboardModal');
    if (dm && !dm.hidden) closeEl(dm);
    const label = document.getElementById('dashBtnLabel');
    if (label) label.textContent = 'Tài khoản';
  }
}

async function loadAndRenderDashboard() {
  if (!currentUser) return;
  const infoEl = document.getElementById('dashUserInfo');
  const listEl = document.getElementById('dashList');
  if (!currentProfile) await fetchProfile();
  infoEl.textContent = `@${currentProfile.username} - ${currentProfile.email}`;
  listEl.innerHTML = '<div class="dash-empty">Đang tải lịch sử...</div>';

  const { data: sessions, error } = await sb
    .from('practice_sessions')
    .select('*, practice_turns(*)')
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    listEl.innerHTML = `<div class="dash-empty" style="color:var(--err)">Lỗi tải dữ liệu: ${esc(error.message)}</div>`;
    return;
  }

  cachedSessions = (sessions || []).map(s => ({
    ...s,
    practice_turns: (s.practice_turns || []).sort((a, b) => a.turn_idx - b.turn_idx)
  }));

  renderKpi(cachedSessions);
  renderFilteredSessions();
}

function renderKpi(sessions) {
  const totalSessions = sessions.length;
  const totalTurns = sessions.reduce((a, s) => a + (s.total_turns || s.practice_turns.length || 0), 0);
  const totalSpeak = sessions.reduce((a, s) => a + Number(s.total_speak_sec || 0), 0);
  const reacts = sessions.map(s => s.avg_react_sec).filter(x => x != null).map(Number);
  const avgReact = reacts.length ? (reacts.reduce((a, b) => a + b, 0) / reacts.length).toFixed(1) + 's' : '-';
  const minSpeak = Math.floor(totalSpeak / 60);
  const secSpeak = Math.round(totalSpeak % 60);

  document.getElementById('dashKpi').innerHTML = `
    <div class="dash-kpi-item"><div class="k">Tổng buổi luyện</div><div class="v">${totalSessions}</div></div>
    <div class="dash-kpi-item"><div class="k">Tổng lượt đã dịch</div><div class="v">${totalTurns}</div></div>
    <div class="dash-kpi-item"><div class="k">Tổng thời gian nói</div><div class="v">${minSpeak}p ${secSpeak}s</div></div>
    <div class="dash-kpi-item"><div class="k">Phản ứng TB</div><div class="v">${avgReact}</div></div>
  `;
}

function renderFilteredSessions() {
  const listEl = document.getElementById('dashList');
  const mode = document.getElementById('dashModeFilter').value;
  const q = document.getElementById('dashSearch').value.trim().toLowerCase();

  const filtered = cachedSessions.filter(s => {
    if (mode !== 'all' && s.mode !== mode) return false;
    if (!q) return true;
    if ((s.source_text || '').toLowerCase().includes(q)) return true;
    return s.practice_turns.some(t =>
      (t.src_text || '').toLowerCase().includes(q) ||
      (t.transcript || '').toLowerCase().includes(q)
    );
  });

  if (!filtered.length) {
    listEl.innerHTML = '<div class="dash-empty">Chưa có buổi luyện nào khớp bộ lọc.</div>';
    return;
  }

  listEl.innerHTML = filtered.map(s => {
    const turnsHtml = s.practice_turns.map(t => {
      const dir = t.tgt_lang === 'en' ? 'VI -> EN' : 'EN -> VI';
      const reactTxt = t.react_sec == null ? '?' : Number(t.react_sec).toFixed(1) + 's';
      const ratio = t.listen_sec > 0 ? ` (${(Number(t.speak_sec) / Number(t.listen_sec)).toFixed(2)}x)` : '';
      return `
        <div class="dash-turn" data-turn-id="${t.id}">
          <div class="dash-turn-hd">
            <span>#${t.turn_idx} - ${esc(t.label)} - ${dir} (${esc(t.transcript_source)})</span>
            <span>
              Phản ứng ${reactTxt} - Nói ${Number(t.speak_sec).toFixed(1)}s / Nghe ${Number(t.listen_sec).toFixed(1)}s${ratio}
              <button class="btn-text" type="button" data-del-turn="${t.id}" style="color:var(--err);padding:2px 6px">Xóa</button>
            </span>
          </div>
          <div class="dash-turn-grid">
            <div>
              <div class="col-lbl"><span>Đề gốc</span></div>
              <pre class="src-quote">${esc(t.src_text)}</pre>
            </div>
            <div>
              <div class="col-lbl">
                <span>Transcript (${esc((t.tgt_lang || 'vi').toUpperCase())})</span>
                <button class="btn-text" type="button" data-save-turn="${t.id}" style="padding:2px 6px">Lưu sửa</button>
              </div>
              <textarea class="edit-tr" data-ta-turn="${t.id}">${esc(t.transcript)}</textarea>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <details class="dash-sess">
        <summary>
          <span>${esc(MODE_LABEL[s.mode] || s.mode)} - ${fmtDate(s.created_at)}</span>
          <span class="dash-sess-meta">
            ${s.total_turns} lượt - Nói ${Number(s.total_speak_sec || 0).toFixed(1)}s - PƯ ${s.avg_react_sec == null ? '-' : Number(s.avg_react_sec).toFixed(1) + 's'}
            <button class="btn-text" type="button" data-del-sess="${s.id}" style="color:var(--err);padding:2px 6px;margin-left:6px">Xóa buổi</button>
          </span>
        </summary>
        <div class="dash-sess-body">${turnsHtml || '<div class="dash-empty">Không có lượt nào.</div>'}</div>
      </details>
    `;
  }).join('');

  listEl.querySelectorAll('[data-del-sess]').forEach(btn => {
    btn.onclick = async e => {
      e.preventDefault();
      e.stopPropagation();
      const ok = await askConfirm({
        title: 'Xóa buổi luyện?',
        message: 'Toàn bộ các lượt dịch trong buổi này sẽ bị xóa vĩnh viễn và không thể khôi phục.',
        confirmText: 'Xóa buổi', danger: true
      });
      if (!ok) return;
      const id = btn.dataset.delSess;
      const { error } = await sb.from('practice_sessions').delete().eq('id', id);
      if (error) { btn.textContent = 'Lỗi'; return; }
      const row = btn.closest('.dash-sess');
      if (row) { row.classList.add('removing'); await sleep(240); }
      cachedSessions = cachedSessions.filter(s => String(s.id) !== String(id));
      renderKpi(cachedSessions);
      renderFilteredSessions();
    };
  });

  listEl.querySelectorAll('[data-del-turn]').forEach(btn => {
    btn.onclick = async () => {
      const ok = await askConfirm({
        title: 'Xóa lượt dịch?',
        message: 'Lượt dịch này sẽ bị xóa vĩnh viễn và không thể khôi phục.',
        confirmText: 'Xóa lượt', danger: true
      });
      if (!ok) return;
      const id = btn.dataset.delTurn;
      const { error } = await sb.from('practice_turns').delete().eq('id', id);
      if (error) { btn.textContent = 'Lỗi'; return; }
      const row = btn.closest('.dash-turn');
      if (row) { row.classList.add('removing'); await sleep(240); row.remove(); }
      cachedSessions.forEach(s => {
        s.practice_turns = s.practice_turns.filter(t => String(t.id) !== String(id));
      });
      renderKpi(cachedSessions);
    };
  });

  listEl.querySelectorAll('[data-save-turn]').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.dataset.saveTurn;
      const ta = listEl.querySelector(`[data-ta-turn="${id}"]`);
      if (!ta) return;
      btn.textContent = 'Đang lưu...';
      const { error } = await sb.from('practice_turns')
        .update({ transcript: ta.value, updated_at: new Date().toISOString() })
        .eq('id', id);
      btn.textContent = error ? 'Lỗi' : 'Đã lưu';
      setTimeout(() => { btn.textContent = 'Lưu sửa'; }, 1200);
    };
  });
}

async function init() {
  injectStyles();
  injectModals();

  const { data: { session } } = await sb.auth.getSession();
  currentUser = session?.user || null;
  if (currentUser) await fetchProfile();
  updateAuthUI();

  sb.auth.onAuthStateChange(async (_event, session2) => {
    currentUser = session2?.user || null;
    if (currentUser) await fetchProfile();
    else currentProfile = null;
    updateAuthUI();
  });
}

init();

window.AppAccount = {
  ready: () => readyPromise,
  getUser: () => currentUser,
  getProfile: () => currentProfile,
  supabase: sb,
  signInWithGoogle: async () => {
    const redirectTo = 'https://luyenphiendichdav.minhkhanh-personal.workers.dev/app.html';
    // Nếu muốn đăng nhập xong quay lại trang chủ hiện "Xin chào, [tên]" thì đổi thành:
    // const redirectTo = 'https://luyenphiendichdav.minhkhanh-personal.workers.dev/';
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo }
    });
    if (error) throw error;
  },
  signOut: async () => { await sb.auth.signOut(); },
  openDashboard: async () => {
    if (!currentUser) { updateAuthUI(); return; }
    openEl(document.getElementById('dashboardModal'));
    await loadAndRenderDashboard();
  },
  loadSettings: async () => {
    if (!currentUser) return null;
    const { data } = await sb.from('user_settings').select('*').eq('user_id', currentUser.id).maybeSingle();
    return data || null;
  },
  saveSettings: (payload) => {
    if (!currentUser) return;
    clearTimeout(saveSettingsTimer);
    saveSettingsTimer = setTimeout(async () => {
      await sb.from('user_settings').upsert({
        user_id: currentUser.id,
        ...payload,
        updated_at: new Date().toISOString()
      });
    }, 350);
  },
  createSession: async ({ mode, sourceText }) => {
    if (!currentUser) return null;
    const { data, error } = await sb.from('practice_sessions')
      .insert({ user_id: currentUser.id, mode, source_text: sourceText || '' })
      .select('id')
      .single();
    if (error) { console.warn('[Supabase] createSession:', error); return null; }
    return data.id;
  },
  saveTurn: async (sessionId, r) => {
    if (!currentUser || !sessionId) return null;
    const { data, error } = await sb.from('practice_turns')
      .insert({
        session_id: sessionId,
        user_id: currentUser.id,
        turn_idx: r.idx,
        label: r.label,
        tgt_lang: r.tgtLang,
        src_text: r.chunks.map(c => c.t).join(' '),
        transcript: r.liveTranscript || '',
        transcript_source: r.source || 'Web Speech',
        react_sec: r.react,
        speak_sec: r.took || 0,
        listen_sec: r.src || 0,
        vi_fallback: !!r.viFallback
      })
      .select('id')
      .single();
    if (error) { console.warn('[Supabase] saveTurn:', error); return null; }
    return data.id;
  },
  updateTurnTranscript: async (turnId, transcript, source) => {
    if (!currentUser || !turnId) return;
    const patch = { transcript, updated_at: new Date().toISOString() };
    if (source) patch.transcript_source = source;
    await sb.from('practice_turns').update(patch).eq('id', turnId);
  },
  finalizeSession: async (sessionId, { totalTurns, totalSpeakSec, avgReactSec, firstAudioWaitSec, firstAudioMode }) => {
    if (!currentUser || !sessionId) return;
    await sb.from('practice_sessions').update({
      total_turns: totalTurns,
      total_speak_sec: totalSpeakSec,
      avg_react_sec: avgReactSec,
      first_audio_wait_sec: firstAudioWaitSec,
      first_audio_mode: firstAudioMode || ''
    }).eq('id', sessionId);
  }
};
