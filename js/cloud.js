// LIMIT 웹판 · 학생 계정과 서버 저장 (Firebase: 로그인 + Firestore, SDK 없이 REST로 부른다)
// 학생은 아이디와 비밀번호만 쓴다. 아이디는 안에서 '아이디@limit-game.example.com' 꼴의 주소로 바뀐다(실제 메일은 쓰지 않는다).
// 저장은 saves/{아이디} 문서 한 장. 규칙에서 본인만 읽고 쓸 수 있게 막는다.
(function () {
  'use strict';
  var CFG = { apiKey: 'AIzaSyDMGvZuiYqk6DZ8Z_d8pgeU913d4lXu-j4', projectId: 'limit-game' };
  var DOM = '@limit-game.example.com', SK = 'limit-web-acct';
  var AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:', TOK = 'https://securetoken.googleapis.com/v1/token', FS = 'https://firestore.googleapis.com/v1/projects/' + CFG.projectId + '/databases/(default)/documents/';
  var ses = null;
  try { var t0 = JSON.parse(localStorage.getItem(SK) || 'null'); if (t0 && typeof t0.id === 'string' && /^[a-z0-9_]{3,16}$/.test(t0.id) && typeof t0.rt === 'string') ses = { id: t0.id, rt: t0.rt, it: typeof t0.it === 'string' ? t0.it : '', exp: +t0.exp || 0 }; } catch (e) { ses = null; }
  function keep() { try { if (ses) localStorage.setItem(SK, JSON.stringify(ses)); else localStorage.removeItem(SK); } catch (e) { } }
  function err(code, msg) { var e = new Error(msg || code); e.code = code; return e; }
  var MSG = {
    EMAIL_EXISTS: '이미 있는 아이디입니다. 다른 아이디를 골라 주세요.', INVALID_LOGIN_CREDENTIALS: '아이디 또는 비밀번호가 맞지 않습니다.', EMAIL_NOT_FOUND: '아이디 또는 비밀번호가 맞지 않습니다.', INVALID_PASSWORD: '아이디 또는 비밀번호가 맞지 않습니다.',
    WEAK_PASSWORD: '비밀번호는 6자 이상이어야 합니다.', TOO_MANY_ATTEMPTS_TRY_LATER: '시도가 너무 많았습니다. 잠시 뒤에 다시 해 주세요.', USER_DISABLED: '사용이 중지된 계정입니다. 선생님께 말씀해 주세요.',
    NET: '서버에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요. 계속 안 되면 로그인 없이 시작할 수 있습니다.', BAD_ID: '아이디는 영문 소문자, 숫자, 밑줄(_)로 3~16자입니다.', BAD_PW: '비밀번호는 6자 이상이어야 합니다.', RELOGIN: '다시 로그인해 주세요.', DENIED: '권한이 없습니다.'
  };
  function say(e) { return MSG[e && e.code] || ('문제가 생겼습니다. 잠시 뒤에 다시 해 주세요. (' + String((e && e.code) || '알 수 없음').slice(0, 40) + ')'); }
  function call(url, opt) {
    var ctl = window.AbortController ? new AbortController() : null, tm = ctl && !opt.keepalive ? setTimeout(function () { ctl.abort(); }, 15000) : null;
    if (ctl) opt.signal = ctl.signal;
    return fetch(url, opt).then(function (r) {
      clearTimeout(tm);
      return r.text().then(function (t) { var j = null; try { j = t ? JSON.parse(t) : {}; } catch (e) { j = {}; } if (r.ok) return j; var er = (j && j.error) || {}, m = String(er.message || ''), c = /^[A-Z][A-Z0-9_]+(\s|:|$)/.test(m) ? m.split(/[\s:]/)[0] : (er.status || ('HTTP_' + r.status)); throw err(c, m || c); });
    }, function () { clearTimeout(tm); throw err('NET'); });
  }
  function post(path, body) { return call(AUTH + path + '?key=' + CFG.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
  function normId(id) { return String(id || '').trim().toLowerCase(); }
  function enter(id, r) { ses = { id: id, rt: r.refreshToken, it: r.idToken, exp: Date.now() + (+r.expiresIn || 3600) * 1000 }; keep(); return id; }
  function signUp(id, pw) {
    id = normId(id); if (!/^[a-z0-9_]{3,16}$/.test(id)) return Promise.reject(err('BAD_ID')); if (String(pw).length < 6) return Promise.reject(err('BAD_PW'));
    return post('signUp', { email: id + DOM, password: String(pw), returnSecureToken: true }).then(function (r) { return enter(id, r); });
  }
  function signIn(id, pw) {
    id = normId(id); if (!/^[a-z0-9_]{3,16}$/.test(id)) return Promise.reject(err('BAD_ID')); if (!pw) return Promise.reject(err('INVALID_PASSWORD'));
    return post('signInWithPassword', { email: id + DOM, password: String(pw), returnSecureToken: true }).then(function (r) { return enter(id, r); });
  }
  function signOut() { ses = null; keep(); }
  var refreshing = null;
  function token() {
    if (!ses) return Promise.reject(err('RELOGIN'));
    if (ses.it && ses.exp - Date.now() > 120000) return Promise.resolve(ses.it);
    if (refreshing) return refreshing;
    var my = ses;
    refreshing = call(TOK + '?key=' + CFG.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(my.rt) }).then(function (r) {
      refreshing = null; if (ses !== my) throw err('RELOGIN');
      ses.it = r.id_token; ses.rt = r.refresh_token || ses.rt; ses.exp = Date.now() + (+r.expires_in || 3600) * 1000; keep(); return ses.it;
    }, function (e) {
      refreshing = null;
      if (e.code !== 'NET' && /TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN|INVALID_GRANT|MISSING_REFRESH_TOKEN/.test(e.code + ' ' + e.message)) { if (ses === my) signOut(); throw err('RELOGIN'); }
      throw e;
    });
    return refreshing;
  }
  function changePw(oldPw, newPw) {
    if (!ses) return Promise.reject(err('RELOGIN')); if (String(newPw).length < 6) return Promise.reject(err('BAD_PW'));
    var id = ses.id;
    return signIn(id, oldPw).then(function () { return post('update', { idToken: ses.it, password: String(newPw), returnSecureToken: true }); }).then(function (r) { if (r.idToken) enter(id, r); return true; });
  }
  function val(v) { return v === undefined || v === null ? undefined : v.stringValue !== undefined ? v.stringValue : v.integerValue !== undefined ? +v.integerValue : v.doubleValue !== undefined ? +v.doubleValue : v.booleanValue !== undefined ? !!v.booleanValue : undefined; }
  function plain(doc) { var o = {}, f = (doc && doc.fields) || {}; for (var k in f) o[k] = val(f[k]); return o; }
  function fields(o) {
    var f = {};
    for (var k in o) { var v = o[k]; if (typeof v === 'string') f[k] = { stringValue: v }; else if (typeof v === 'boolean') f[k] = { booleanValue: v }; else if (typeof v === 'number' && isFinite(v)) f[k] = { integerValue: String(Math.round(v)) }; }
    return { fields: f };
  }
  /* 내 저장 읽기: 없으면 null */
  function pull() {
    if (!ses) return Promise.reject(err('RELOGIN')); var id = ses.id;
    return token().then(function (t) { return call(FS + 'saves/' + id, { headers: { Authorization: 'Bearer ' + t } }); }).then(function (d) { return plain(d); }, function (e) { if (e.code === 'NOT_FOUND' || e.code === 'HTTP_404') return null; if (e.code === 'PERMISSION_DENIED') throw err('DENIED'); throw e; });
  }
  /* 내 저장 쓰기(문서를 통째로 바꾼다). 페이지를 떠날 때는 keepalive로 보낸다(64KB까지만 된다). */
  function push(o, leaving) {
    if (!ses) return Promise.reject(err('RELOGIN')); var id = ses.id, body = JSON.stringify(fields(o));
    function send(t) { return call(FS + 'saves/' + id, { method: 'PATCH', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: body, keepalive: !!leaving && body.length < 60000 }); }
    if (leaving && ses.it && ses.exp - Date.now() > 5000) return send(ses.it);
    return token().then(send).catch(function (e) { if (e.code === 'PERMISSION_DENIED') throw err('DENIED'); throw e; });
  }
  /* 교사용: 모든 학생의 요약(규칙에서 교사 계정만 허락한다) */
  function list() {
    if (!ses) return Promise.reject(err('RELOGIN')); var out = [];
    function page(tok, n) {
      return token().then(function (t) { return call(FS + 'saves?pageSize=300' + ['ch', 'node', 'chalk', 'solved', 'cleared', 'av', 't'].map(function (k) { return '&mask.fieldPaths=' + k; }).join('') + (tok ? '&pageToken=' + encodeURIComponent(tok) : ''), { headers: { Authorization: 'Bearer ' + t } }); }).then(function (r) {
        (r.documents || []).forEach(function (d) { var o = plain(d); o.id = String(d.name || '').split('/').pop(); out.push(o); });
        if (r.nextPageToken && n < 20) return page(r.nextPageToken, n + 1); return out;
      });
    }
    return page('', 0).catch(function (e) { if (e.code === 'PERMISSION_DENIED') throw err('DENIED'); throw e; });
  }
  function canList() {
    if (!ses) return Promise.resolve(false);
    return token().then(function (t) { return call(FS + 'saves?pageSize=1&mask.fieldPaths=ch', { headers: { Authorization: 'Bearer ' + t } }); }).then(function () { return true; }, function () { return false; });
  }
  window.__CL = { id: function () { return ses ? ses.id : null; }, signUp: signUp, signIn: signIn, signOut: signOut, changePw: changePw, pull: pull, push: push, list: list, canList: canList, say: say };
})();
