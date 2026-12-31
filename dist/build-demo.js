"use strict";
/**
 * MoaFolio 브라우저 체험판(시안) 빌드.
 *
 * 저장소 파일(code.js, Index.html 등)은 읽기만 하고 고치지 않는다. 결과는 출력 폴더에만 쓴다.
 *   node dist/build-demo.js [저장소 경로] [출력 폴더]   (Pages 배포: node dist/build-demo.js . _site/demo)
 * 결과: <출력 폴더>/index.html, <출력 폴더>/trial-runtime.js
 *
 * 구조
 *  - work/Index.html 을 tools/local-preview.js 의 renderIndex 와 같은 규칙으로 조립한다.
 *  - tests/gas-mock.js 와 code.js 를 문자열로 심고, 방문자 브라우저의 숨은 iframe 안에서 실행한다.
 *    (fs → 심은 문자열, vm → iframe window + eval, crypto → 동기 SHA-256/HMAC, Buffer → Uint8Array)
 *  - google.script.run 은 같은 탭의 가짜 환경 함수를 setTimeout 으로 비동기 호출하고 결과를 JSON 으로 복사한다.
 */
const fs = require("fs");
const path = require("path");

const REPO = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const OUT = path.resolve(process.argv[3] || path.join(REPO, "_site", "demo"));

function read(rel) {
  return fs.readFileSync(path.join(REPO, rel), "utf8");
}

function sliceBetween(text, startMarker, endMarker, label) {
  const s = text.indexOf(startMarker);
  const e = text.indexOf(endMarker, s + 1);
  if (s < 0 || e < 0) throw new Error("preview-seed.js 에서 " + label + " 부분을 찾지 못했습니다.");
  return text.slice(s, e);
}

// ---------- 1. dist/demo-src/preview-seed.js 에서 체험 데이터 꺼내기 ----------
const preview = read("dist/demo-src/preview-seed.js");
const seedBlock = sliceBetween(preview, "const ADMIN_PASSWORD", "function renderMockCoverSvg", "seedSheets");
const coverBlock = sliceBetween(preview, "function renderMockCoverSvg", "module.exports", "renderMockCoverSvg");
const publicSetText = sliceBetween(preview, "const PUBLIC_FUNCTIONS", "]);", "PUBLIC_FUNCTIONS");
// 잘라 낸 체험 데이터가 제대로 된 코드인지 빌드 때 바로 확인한다(잘못 자르면 브라우저에서야 오류가 난다).
try {
  const sheets = new Function(seedBlock + "\n" + coverBlock + "\nreturn seedSheets();")();
  if (!sheets || !sheets.Boards) throw new Error("seedSheets() 결과에 Boards가 없습니다.");
} catch (e) { throw new Error("preview-seed.js 에서 잘라 낸 체험 데이터가 올바르지 않습니다: " + e.message); }
const publicFunctions = (publicSetText.match(/"([A-Za-z_]+)"/g) || []).map((s) => s.slice(1, -1));
// 웹앱에서 부를 수 있는 함수만 남긴다(관리자 메뉴·시트 트리거 제외).
const WEBAPP_ALLOWED = new Set(["doGet", "doPost", "processClientRequest", "include"]);
const webappFunctions = publicFunctions.filter((n) => WEBAPP_ALLOWED.has(n));
if (!webappFunctions.includes("processClientRequest")) throw new Error("processClientRequest 가 PUBLIC_FUNCTIONS 에 없습니다.");

// ---------- 2. iframe(가짜 서버) 안에서 돌릴 부트스트랩 ----------
// 이 함수는 toString() 으로 iframe 안에서 eval 된다. 바깥 변수를 쓰면 안 된다.
function serverBoot(codeSrc, mockSrc) {
  "use strict";
  var g = self;

  // --- SHA-256 (동기) ---
  var K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);
  function sha256(msg) {
    var len = msg.length;
    var total = ((len + 9 + 63) >> 6) << 6;
    var buf = new Uint8Array(total);
    buf.set(msg);
    buf[len] = 0x80;
    var bitLen = len * 8;
    var dv = new DataView(buf.buffer);
    dv.setUint32(total - 8, Math.floor(bitLen / 0x100000000));
    dv.setUint32(total - 4, bitLen >>> 0);
    var h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    var w = new Uint32Array(64);
    for (var off = 0; off < total; off += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
      for (i = 16; i < 64; i++) {
        var x = w[i - 15], y = w[i - 2];
        var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], gg = h[6], hh = h[7];
      for (i = 0; i < 64; i++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & f) ^ (~e & gg);
        var t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var mj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + mj) | 0;
        hh = gg; gg = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += gg; h[7] += hh;
    }
    var out = new Uint8Array(32);
    var odv = new DataView(out.buffer);
    for (i = 0; i < 8; i++) odv.setUint32(i * 4, h[i]);
    return out;
  }
  function concat(list) {
    var n = 0, i;
    for (i = 0; i < list.length; i++) n += list[i].length;
    var out = new Uint8Array(n), p = 0;
    for (i = 0; i < list.length; i++) { out.set(list[i], p); p += list[i].length; }
    return out;
  }
  function hmacSha256(key, msg) {
    if (key.length > 64) key = sha256(key);
    var k = new Uint8Array(64); k.set(key);
    var ipad = new Uint8Array(64), opad = new Uint8Array(64);
    for (var i = 0; i < 64; i++) { ipad[i] = k[i] ^ 0x36; opad[i] = k[i] ^ 0x5c; }
    return sha256(concat([opad, sha256(concat([ipad, msg]))]));
  }

  // --- Buffer (gas-mock 이 쓰는 만큼만) ---
  function decorate(u8) {
    u8.toString = function (enc) {
      if (enc === "base64") {
        var s = "";
        for (var i = 0; i < this.length; i++) s += String.fromCharCode(this[i]);
        return btoa(s);
      }
      return new TextDecoder("utf-8").decode(this);
    };
    return u8;
  }
  var Buffer = {
    from: function (v, enc) {
      if (typeof v === "string") {
        if (enc === "base64") {
          var clean = v.replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/]/g, "");
          while (clean.length % 4) clean += "=";
          var bin = atob(clean);
          var u = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
          return decorate(u);
        }
        return decorate(new TextEncoder().encode(v));
      }
      return decorate(Uint8Array.from(v));
    },
    alloc: function (n) { return decorate(new Uint8Array(n)); }
  };

  // --- crypto ---
  function hasher(fn, key) {
    var parts = [];
    var api = {
      update: function (data) {
        parts.push(typeof data === "string" ? new TextEncoder().encode(data) : Uint8Array.from(data));
        return api;
      },
      digest: function (enc) {
        var out = decorate(key ? hmacSha256(key, concat(parts)) : sha256(concat(parts)));
        return enc ? out.toString(enc === "hex" ? "hex" : enc) : out;
      }
    };
    return api;
  }
  var cryptoShim = {
    randomUUID: function () {
      if (g.crypto && typeof g.crypto.randomUUID === "function") return g.crypto.randomUUID();
      var b = new Uint8Array(16);
      g.crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      var hx = Array.prototype.map.call(b, function (v) { return (v + 0x100).toString(16).slice(1); }).join("");
      return hx.slice(0, 8) + "-" + hx.slice(8, 12) + "-" + hx.slice(12, 16) + "-" + hx.slice(16, 20) + "-" + hx.slice(20);
    },
    createHash: function (alg) {
      if (String(alg).toLowerCase() !== "sha256") throw new Error("체험판은 sha256 만 지원합니다: " + alg);
      return hasher(sha256);
    },
    createHmac: function (alg, key) {
      if (String(alg).toLowerCase() !== "sha256") throw new Error("체험판은 sha256 만 지원합니다: " + alg);
      return hasher(null, typeof key === "string" ? new TextEncoder().encode(key) : Uint8Array.from(key));
    }
  };

  // --- fs / path / vm ---
  var modules = {
    fs: { readFileSync: function () { return codeSrc; } },
    path: { resolve: function () { return Array.prototype.join.call(arguments, "/"); } },
    crypto: cryptoShim,
    vm: {
      createContext: function (sandbox) {
        Object.keys(sandbox).forEach(function (k) {
          if (g[k] !== sandbox[k]) { try { g[k] = sandbox[k]; } catch (e) { /* 읽기 전용 전역은 건너뛴다 */ } }
        });
        return g;
      },
      runInContext: function (src, ctx) {
        (0, ctx.eval)(src + "\n//# sourceURL=moafolio-code.js");
      }
    }
  };
  function req(name) {
    if (!modules[name]) throw new Error("체험판에 없는 모듈: " + name);
    return modules[name];
  }
  var mod = { exports: {} };
  var factory = (0, g.eval)("(function (require, module, exports, __dirname, Buffer) {\n" + mockSrc + "\n})\n//# sourceURL=gas-mock.js");
  factory(req, mod, mod.exports, "tests", Buffer);
  // 자체 점검: SHA-256("abc")
  var probe = Array.prototype.map.call(sha256(new TextEncoder().encode("abc")), function (v) { return (v + 0x100).toString(16).slice(1); }).join("");
  if (probe !== "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad") throw new Error("SHA-256 자체 점검 실패");
  return mod.exports.createMockGasEnv;
}

// ---------- 3. 방문자 탭에서 도는 런타임 ----------
function pageRuntime(SRC, WEBAPP_FUNCTIONS, serverBootSrc) {
  "use strict";
  // 탭을 닫거나 새로 고치면 데이터가 사라지므로, 이전 체험의 세션·화면 저장도 지운다.
  ["localStorage", "sessionStorage"].forEach(function (name) {
    try {
      var st = window[name];
      Object.keys(st).forEach(function (k) { if (k.indexOf("moafolio") === 0) st.removeItem(k); });
    } catch (e) { /* 저장소가 막혀 있으면 무시 */ }
  });

  /*__SEED_BLOCK__*/
  /*__COVER_BLOCK__*/

  var env = null;
  var win = null;
  var uploads = {}; // 가짜 Drive 파일 ID → blob URL

  function ensureEnv() {
    if (env) return env;
    var ifr = document.createElement("iframe");
    ifr.style.display = "none";
    ifr.setAttribute("aria-hidden", "true");
    ifr.title = "체험판 가짜 서버";
    (document.body || document.documentElement).appendChild(ifr);
    win = ifr.contentWindow;
    var createMockGasEnv = win.eval("(" + serverBootSrc + ")")(SRC.code, SRC.mock);
    var seed = seedSheets();
    seed.Settings.forEach(function (row) { if (row[0] === "App_Title") row[1] = "모아폴리오 체험판"; });
    env = createMockGasEnv({
      sheets: win.JSON.parse(JSON.stringify(seed)),
      serviceUrl: location.href.split(/[?#]/)[0]
    });
    try { env.props.setProperty("FOLDER_ID", "trial-folder"); } catch (e) { /* 선택 */ }
    env.setSessionUsers("", "teacher@example.com");
    return env;
  }

  function dataUrlToBlobUrl(dataUrl, fallbackMime) {
    var m = /^data:([^;,]*)(;base64)?,(.*)$/i.exec(String(dataUrl));
    var mime = (m && m[1]) || fallbackMime || "application/octet-stream";
    var body = m ? m[3] : String(dataUrl);
    var bin = (m && !m[2]) ? decodeURIComponent(body) : atob(body.replace(/[^A-Za-z0-9+/=]/g, ""));
    var u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([u], { type: mime }));
  }

  function rememberUploads(args, before) {
    var list = env.driveUploadedFiles;
    var payload = args && args[0];
    var fileData = payload && typeof payload.fileData === "string" ? payload.fileData : "";
    for (var i = before; i < list.length; i++) {
      var entry = list[i];
      if (!entry || !entry.fileId || !fileData) continue;
      try { uploads[entry.fileId] = dataUrlToBlobUrl(fileData, entry.mime); } catch (e) { /* 표시는 가짜 표지로 대신 */ }
    }
  }

  function callServer(fn, argsJson) {
    if (WEBAPP_FUNCTIONS.indexOf(fn) === -1) throw new Error("Script function not found: " + fn);
    var e = ensureEnv();
    var target = e.ctx[fn];
    if (typeof target !== "function") throw new Error("Script function not found: " + fn);
    var args = win.JSON.parse(argsJson);
    var before = e.driveUploadedFiles.length;
    var result = target.apply(null, Array.isArray(args) ? args : []);
    if (e.driveUploadedFiles.length > before) rememberUploads(args, before);
    return result === undefined ? null : JSON.parse(win.JSON.stringify(result));
  }

  function makeRunner(onSuccess, onFailure, userObject) {
    var base = {
      withSuccessHandler: function (fn) { return makeRunner(fn, onFailure, userObject); },
      withFailureHandler: function (fn) { return makeRunner(onSuccess, fn, userObject); },
      withUserObject: function (o) { return makeRunner(onSuccess, onFailure, o); }
    };
    return new Proxy(base, {
      get: function (target, prop) {
        if (prop in target) return target[prop];
        return function () {
          var argsJson = JSON.stringify(Array.prototype.slice.call(arguments));
          setTimeout(function () {
            var result;
            try {
              result = callServer(String(prop), argsJson);
            } catch (err) {
              if (onFailure) onFailure(new Error(String((err && err.message) || err)), userObject);
              return;
            }
            if (onSuccess) onSuccess(result, userObject);
          }, 15);
        };
      }
    });
  }
  window.google = { script: { run: makeRunner(null, null) } };

  function svgDataUrl(svg) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); }
  window.__moaThumb = function (fileId, width) {
    var id = String(fileId || "");
    try { id = decodeURIComponent(id); } catch (e) { /* 그대로 */ }
    if (uploads[id]) return uploads[id];
    if (!id || id === "broken_img") return "";
    return svgDataUrl(renderMockCoverSvg(id));
  };
  window.__moaPreview = function (fileId) {
    var id = String(fileId || "");
    try { id = decodeURIComponent(id); } catch (e) { /* 그대로 */ }
    return uploads[id] || "about:blank";
  };
  window.__resolveLocalPreviewThumbUrl = window.__moaThumb;
  window.__moaQr = function () {
    return svgDataUrl('<svg xmlns="http://www.w3.org/2000/svg" width="250" height="250"><rect width="250" height="250" fill="#f3f4f6"/>' +
      '<text x="125" y="120" font-size="16" text-anchor="middle" fill="#374151">체험판에서는</text>' +
      '<text x="125" y="145" font-size="16" text-anchor="middle" fill="#374151">QR을 만들지 않습니다</text></svg>');
  };

  window.__moaTrial = {
    adminPassword: ADMIN_PASSWORD,
    setRole: function (role) {
      var e = ensureEnv();
      // 웹앱 인증은 Session 이 아니라 앱 세션(verifyAdmin/logout)으로 정해진다. Session 은 시트 메뉴 확인용이다.
      if (role === "teacher") e.setSessionUsers("teacher@example.com", "teacher@example.com");
      else e.setSessionUsers("", "teacher@example.com");
    },
    sheets: function () {
      var e = ensureEnv(), out = {};
      e.sheets.forEach(function (sheet, name) { out[name] = JSON.parse(win.JSON.stringify(sheet.getDataRange().getValues())); });
      return out;
    },
    uploads: uploads
  };
}

// ---------- 4. 체험판 띠 ----------
const TRIAL_BAR = `
<style id="moa-trial-style">
  :root { --moa-trial-bar-h: 42px; }
  .top-header { top: var(--moa-trial-bar-h, 42px) !important; }
  /* 체험판에는 드라이브가 없어 열 폴더도 없다 */
  #portfolioFolderLink { display: none !important; }
  /* 칸반: 체험판 띠는 문서 흐름 안에 자리를 차지하므로 보드 위 여백은 앱 그대로(머리글 높이) 둔다 */
  /* 담벼락·타임라인·표·학생별에서는 앱이 보드 영역을 화면에 고정(top = 머리글 높이)하므로 체험판 띠 높이만큼 더 내린다 */
  html body #boardContainer:has(.masonry),
  html body #boardContainer:has(.timeline),
  html body #boardContainer:has(.board.table),
  html body #boardContainer:has(.board.students) {
    top: calc(var(--board-header-h, 68px) + var(--moa-trial-bar-h, 42px)) !important;
    height: calc(100vh - var(--board-header-h, 68px) - var(--moa-trial-bar-h, 42px)) !important;
  }
</style>
<div id="moaTrialBar" role="region" aria-label="체험판 안내" style="position:sticky;top:0;z-index:2147483000;display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:7px 14px;background:#1f2937;color:#fff;font:600 13px/1.4 'Noto Sans KR',system-ui,sans-serif">
  <a href="../" style="color:#fff;text-decoration:none;border:1px solid #6b7280;border-radius:999px;padding:4px 12px">← 안내 페이지</a>
  <span>체험판 · 가상 데이터 · 탭을 닫으면 사라집니다</span>
  <span style="flex:1"></span>
  <span id="moaTrialRole" style="font-weight:400;opacity:.8"></span>
  <button type="button" id="moaTrialTeacher" data-role="teacher" style="border:0;border-radius:999px;padding:5px 12px;font:inherit;cursor:pointer">교사로 보기</button>
  <button type="button" id="moaTrialStudent" data-role="student" style="border:0;border-radius:999px;padding:5px 12px;font:inherit;cursor:pointer">학생으로 보기</button>
  <a href="https://docs.google.com/spreadsheets/d/1ycFAnYjYjQ70QcZjQY0D54zXgEMBd8odvYNYQfZRFts/copy" style="color:#fff;background:#2b50ff;text-decoration:none;border-radius:999px;padding:5px 12px">내 드라이브에 사본 만들기</a>
</div>`;

const TRIAL_BAR_SCRIPT = `<script id="moa-trial-bar">
(function () {
  var busy = false;
  function paint() {
    var kind = (typeof currentIdentity !== 'undefined' && currentIdentity) ? currentIdentity.kind : 'guest';
    var role = kind === 'admin' ? 'teacher' : 'student';
    document.getElementById('moaTrialRole').textContent = kind === 'admin' ? '지금: 교사' : (kind === 'student' ? '지금: 학생(로그인)' : '지금: 학생(이름만 적고 참여)');
    ['moaTrialTeacher', 'moaTrialStudent'].forEach(function (id) {
      var b = document.getElementById(id);
      var on = b.getAttribute('data-role') === role;
      b.style.background = on ? '#fbbf24' : '#374151';
      b.style.color = on ? '#111827' : '#fff';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.disabled = busy;
    });
  }
  async function switchRole(role) {
    if (busy) return;
    var kind = currentIdentity.kind;
    if ((role === 'teacher' && kind === 'admin') || (role === 'student' && kind !== 'admin')) return;
    busy = true; paint();
    try {
      window.__moaTrial.setRole(role);
      var boardId = currentBoardId;
      var boardObj = (typeof allBoards !== 'undefined' && Array.isArray(allBoards)) ? allBoards.find(function (b) { return b.Board_ID === boardId; }) : null;
      var boardTitle = (boardObj && (boardObj.Title || boardObj.Board_Name || boardObj.Name)) || ((document.getElementById('headerProjectTitle') || {}).textContent || '').trim();
      var res = role === 'teacher'
        ? await sendGASRequest({ action: 'verifyAdmin', password: window.__moaTrial.adminPassword, guestToken: guestToken })
        : await sendGASRequest({ action: 'logout' });
      if (!res || !res.success) { alert((res && res.message) || '보기를 바꾸지 못했습니다.'); return; }
      clearLobbySnapshot();
      clearBoardSnapshots();
      refreshIdentityUI();
      // 손님(학생) 보기로 바뀌면 앱이 로비로 돌아가므로, 보던 보드를 다시 연다.
      if (boardId && currentBoardId === null) { await enterBoard(boardId, boardTitle); }
      else { await loadData(true); }
    } finally {
      busy = false; paint();
    }
  }
  function syncBarHeight() {
    var bar = document.getElementById('moaTrialBar');
    if (bar) document.documentElement.style.setProperty('--moa-trial-bar-h', bar.offsetHeight + 'px');
  }
  syncBarHeight();
  window.addEventListener('resize', syncBarHeight);
  document.getElementById('moaTrialTeacher').addEventListener('click', function () { switchRole('teacher'); });
  document.getElementById('moaTrialStudent').addEventListener('click', function () { switchRole('student'); });
  window.__moaTrialSwitch = switchRole;
  paint();
  setInterval(function () { if (!busy) paint(); }, 1000);
})();
</script>`;

// ---------- 5. 조립 ----------
function renderIndex() {
  let html = read("work/Index.html");
  let includes = 0;
  html = html.replace(/<\?!=\s*include\('([A-Za-z]+)'\);?\s*\?>/g, (_, name) => { includes++; return read("work/" + name + ".html"); });
  html = html.replace(/<\?=\s*gasUrl\s*\?>/g, "");
  html = html.replace(/<\?=\s*requestedBoardId\s*\?>/g, "");
  html = html.replace(/<\?=\s*requestedJoinKey\s*\?>/g, "");
  if (includes < 2) throw new Error("include 스크립틀릿을 찾지 못했습니다.");
  if (/<\?/.test(html.replace(/"<" \+ "\?"/g, ""))) console.warn("주의: 처리하지 않은 스크립틀릿이 남아 있습니다.");

  // Drive 주소를 가짜 표지/업로드 blob 으로 바꿔 끼운다(구글로 요청이 나가지 않게).
  const counts = { thumb: 0, preview: 0 };
  html = html.replace(/"https:\\\/\\\/drive\.google\.com\/thumbnail\?id=" \+ ([^"\n]+?) \+ "&sz=w(\d+)"/g, (_, v, w) => { counts.thumb++; return `__moaThumb(${v}, ${w})`; });
  html = html.replace(/"https:\\\/\\\/drive\.google\.com\/file\/d\/" \+ (\w+) \+ "\/preview"/g, (_, v) => { counts.preview++; return `__moaPreview(${v})`; });

  // [v1.12.1] 카드 미리보기 주소 검사: 체험판은 Drive 대신 빈 주소·업로드 blob 을 쓰므로 그것도 받는다.
  const cardPreviewPattern = "const CARD_PREVIEW_URL_PATTERN = /^https:\\/\\/drive\\.google\\.com\\/file\\/d\\/[^/]+\\/preview$/;";
  if (!html.includes(cardPreviewPattern)) throw new Error("카드 미리보기 주소 검사를 찾지 못했습니다.");
  html = html.replace(cardPreviewPattern, "const CARD_PREVIEW_URL_PATTERN = /^(about:blank|blob:\\S+)$/;");

  html = html.replace(/<head([^>]*)>/i, (m) => m + '\n  <link rel="icon" href="data:,">\n  <script src="trial-runtime.js"></script>');
  html = html.replace(/<title>[^<]*<\/title>/i, "<title>MoaFolio 체험판</title>");
  html = html.replace(/<body([^>]*)>/i, (m) => m + TRIAL_BAR);
  html = html.replace(/<\/body>/i, TRIAL_BAR_SCRIPT + "\n</body>");
  return { html, counts };
}

function buildRuntime() {
  const SRC = { code: read("work/code.js"), mock: read("dist/demo-src/gas-mock.js") };
  let runtime = pageRuntime.toString()
    .replace("/*__SEED_BLOCK__*/", seedBlock)
    .replace("/*__COVER_BLOCK__*/", coverBlock);
  return "/* MoaFolio 체험판 런타임 (build.js 가 만든 파일. 직접 고치지 마세요) */\n" +
    "(" + runtime + ")(" + JSON.stringify(SRC) + ", " + JSON.stringify(webappFunctions) + ", " +
    JSON.stringify(serverBoot.toString()) + ");\n";
}

fs.mkdirSync(OUT, { recursive: true });
const { html, counts } = renderIndex();
fs.writeFileSync(path.join(OUT, "index.html"), html, "utf8");
fs.writeFileSync(path.join(OUT, "trial-runtime.js"), buildRuntime(), "utf8");
const left = (html.match(/drive\.google\.com\/thumbnail|api\.qrserver\.com/g) || []).length;
if (left > 0) throw new Error("체험판에 Drive·QR 자동 요청 주소가 " + left + "곳 남았습니다. renderIndex()의 주소 교체 규칙을 확인하세요.");
console.log("작업 저장소:", REPO);
console.log("웹앱 호출 허용 함수:", webappFunctions.join(", "));
console.log("Drive 주소 교체:", JSON.stringify(counts), "남은 자동 요청 주소:", left);
console.log("완료:", path.join(OUT, "index.html"));
