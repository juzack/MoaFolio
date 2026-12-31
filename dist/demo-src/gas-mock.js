"use strict";

/**
 * Node.js 모의 GAS(Google Apps Script) 런타임 환경.
 * 외부 패키지 없이 Node 내장 모듈(fs, path, vm, crypto)만 사용합니다.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

function stripLeadingQuote(v) {
  if (typeof v === "string" && v.startsWith("'")) {
    return v.slice(1);
  }
  return v;
}

function bufToSignedBytes(buf) {
  const arr = new Array(buf.length);
  for (let i = 0; i < buf.length; i++) {
    arr[i] = buf[i] > 127 ? buf[i] - 256 : buf[i];
  }
  return arr;
}

function signedBytesToBuffer(arr) {
  const buf = Buffer.alloc(arr.length);
  for (let i = 0; i < arr.length; i++) {
    const b = arr[i];
    if (typeof b !== "number" || !Number.isInteger(b) || b < -128 || b > 127) {
      throw new Error("GAS Byte[] signed range violation (-128..127): " + b);
    }
    buf[i] = b & 0xff;
  }
  return buf;
}

class MockRange {
  constructor(sheet, row, col, numRows, numCols) {
    this._sheet = sheet;
    this._row = row;
    this._col = col;
    this._numRows = numRows;
    this._numCols = numCols;
  }

  getSheet() {
    return this._sheet;
  }

  getRow() {
    return this._row;
  }

  getNumRows() {
    return this._numRows;
  }

  getValues() {
    if (this._sheet && typeof this._sheet._onRead === "function") {
      this._sheet._onRead(this._sheet._name);
    }
    const result = [];
    for (let r = 0; r < this._numRows; r++) {
      const rowArr = [];
      const srcRow = this._sheet._rows[this._row - 1 + r] || [];
      for (let c = 0; c < this._numCols; c++) {
        const val = srcRow[this._col - 1 + c];
        rowArr.push(val === undefined ? "" : val);
      }
      result.push(rowArr);
    }
    return result;
  }

  // 실제 Range.createTextFinder 중 앱이 쓰는 만큼만(matchCase·matchEntireCell·findAll).
  createTextFinder(text) {
    const range = this;
    const opts = { entire: false, matchCase: false };
    const finder = {
      matchCase(v) { opts.matchCase = Boolean(v); return finder; },
      matchEntireCell(v) { opts.entire = Boolean(v); return finder; },
      findAll() {
        const target = String(text);
        const vals = range.getValues();
        const out = [];
        for (let r = 0; r < vals.length; r++) {
          for (let c = 0; c < vals[r].length; c++) {
            let cell = String(vals[r][c]);
            let want = target;
            if (!opts.matchCase) { cell = cell.toLowerCase(); want = want.toLowerCase(); }
            const hit = opts.entire ? cell === want : cell.indexOf(want) !== -1;
            if (hit) out.push(new MockRange(range._sheet, range._row + r, range._col + c, 1, 1));
          }
        }
        return out;
      }
    };
    return finder;
  }

  getValue() {
    const vals = this.getValues();
    return vals[0] ? vals[0][0] : "";
  }

  getFormulas() {
    if (this._sheet && typeof this._sheet._onRead === "function") {
      this._sheet._onRead(this._sheet._name);
    }
    const result = [];
    for (let r = 0; r < this._numRows; r++) {
      const rowArr = [];
      const srcRow = this._sheet._formulas[this._row - 1 + r] || [];
      for (let c = 0; c < this._numCols; c++) {
        const f = srcRow[this._col - 1 + c];
        rowArr.push(typeof f === "string" ? f : "");
      }
      result.push(rowArr);
    }
    return result;
  }

  getFormula() {
    const forms = this.getFormulas();
    return forms[0] ? forms[0][0] : "";
  }

  setFormula(formula, displayValue) {
    const targetRowIdx = this._row - 1;
    const targetColIdx = this._col - 1;
    while (this._sheet._rows.length <= targetRowIdx) this._sheet._rows.push([]);
    while (this._sheet._formulas.length <= targetRowIdx) this._sheet._formulas.push([]);
    while (this._sheet._rows[targetRowIdx].length <= targetColIdx) this._sheet._rows[targetRowIdx].push("");
    while (this._sheet._formulas[targetRowIdx].length <= targetColIdx) this._sheet._formulas[targetRowIdx].push("");
    this._sheet._rows[targetRowIdx][targetColIdx] = displayValue === undefined ? "" : displayValue;
    this._sheet._formulas[targetRowIdx][targetColIdx] = String(formula || "");
  }

  setValues(values) {
    if (this._sheet && typeof this._sheet._onBeforeWrite === "function") {
      this._sheet._onBeforeWrite({
        sheetName: this._sheet._name,
        op: "setValues",
        row: this._row,
        col: this._col,
        numRows: values.length,
        values
      });
    }
    for (let r = 0; r < values.length; r++) {
      const targetRowIdx = this._row - 1 + r;
      while (this._sheet._rows.length <= targetRowIdx) {
        this._sheet._rows.push([]);
      }
      while (this._sheet._formulas.length <= targetRowIdx) {
        this._sheet._formulas.push([]);
      }
      for (let c = 0; c < values[r].length; c++) {
        const targetColIdx = this._col - 1 + c;
        while (this._sheet._rows[targetRowIdx].length <= targetColIdx) {
          this._sheet._rows[targetRowIdx].push("");
        }
        while (this._sheet._formulas[targetRowIdx].length <= targetColIdx) {
          this._sheet._formulas[targetRowIdx].push("");
        }
        const raw = values[r][c];
        if (raw && typeof raw === "object" && Object.prototype.hasOwnProperty.call(raw, "formula")) {
          this._sheet._rows[targetRowIdx][targetColIdx] = raw.value === undefined ? "" : stripLeadingQuote(raw.value);
          this._sheet._formulas[targetRowIdx][targetColIdx] = String(raw.formula || "");
        } else if (typeof raw === "string" && raw.startsWith("=")) {
          this._sheet._rows[targetRowIdx][targetColIdx] = "";
          this._sheet._formulas[targetRowIdx][targetColIdx] = raw;
        } else {
          this._sheet._rows[targetRowIdx][targetColIdx] = stripLeadingQuote(raw);
          this._sheet._formulas[targetRowIdx][targetColIdx] = "";
        }
      }
    }
  }

  setValue(value) {
    this.setValues([[value]]);
  }
}

class MockSheet {
  constructor(name, initialRows, onRead, hooks) {
    this._name = name;
    this._rows = [];
    this._formulas = [];
    for (const row of (initialRows || [])) {
      const valRow = [];
      const formRow = [];
      for (const cell of row) {
        if (cell && typeof cell === "object" && Object.prototype.hasOwnProperty.call(cell, "formula")) {
          valRow.push(cell.value === undefined ? "" : stripLeadingQuote(cell.value));
          formRow.push(String(cell.formula || ""));
        } else {
          valRow.push(stripLeadingQuote(cell));
          formRow.push("");
        }
      }
      this._rows.push(valRow);
      this._formulas.push(formRow);
    }
    this._onRead = onRead || null;
    this._hooks = hooks || null;
  }

  get _onBeforeWrite() {
    return this._hooks ? this._hooks.onBeforeWrite : null;
  }

  get _onBeforeDeleteRows() {
    return this._hooks ? this._hooks.onBeforeDeleteRows : null;
  }

  getName() {
    return this._name;
  }

  getLastRow() {
    return this._rows.length;
  }

  getLastColumn() {
    let maxCol = 0;
    for (const row of this._rows) {
      if (row.length > maxCol) maxCol = row.length;
    }
    return maxCol;
  }

  getDataRange() {
    const rows = Math.max(1, this.getLastRow());
    const cols = Math.max(1, this.getLastColumn());
    return new MockRange(this, 1, 1, rows, cols);
  }

  getRange(row, col, numRows, numCols) {
    // 'N:M' 행 전체 표기(예: "1:1")도 받는다. 실제 시트처럼 열 끝까지(여기서는 마지막 열까지).
    if (typeof row === "string") {
      const m = /^(\d+):(\d+)$/.exec(row.trim());
      if (!m) throw new Error("mock getRange: 지원하지 않는 범위 " + row);
      const r1 = Number(m[1]);
      const r2 = Number(m[2]);
      return new MockRange(this, r1, 1, r2 - r1 + 1, Math.max(1, this.getLastColumn()));
    }
    return new MockRange(this, row, col, numRows || 1, numCols || 1);
  }

  /** 여러 범위에 같은 값을 쓰는 RangeList 중 setValue만. 'A2' 또는 'A2:A5'(한 열) 표기를 받는다. */
  getRangeList(a1List) {
    const ranges = a1List.map((a1) => {
      const m = /^([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/.exec(a1);
      if (!m || (m[3] && m[3] !== m[1])) throw new Error("mock getRangeList: 지원하지 않는 범위 " + a1);
      const col = m[1].split("").reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
      const last = Number(m[4] || m[2]);
      return this.getRange(Number(m[2]), col, last - Number(m[2]) + 1, 1);
    });
    return {
      setValue(value) {
        ranges.forEach((range) => range.setValues(range.getValues().map(() => [value])));
      }
    };
  }

  appendRow(rowValues) {
    if (typeof this._onBeforeWrite === "function") {
      this._onBeforeWrite({
        sheetName: this._name,
        op: "appendRow",
        row: this._rows.length + 1,
        col: 1,
        numRows: 1,
        values: [rowValues]
      });
    }
    this._rows.push(rowValues.map(stripLeadingQuote));
    this._formulas.push(rowValues.map(() => ""));
  }

  deleteRow(rowIndex) {
    if (typeof this._onBeforeDeleteRows === "function") {
      this._onBeforeDeleteRows({
        sheetName: this._name,
        op: "deleteRow",
        startRow: rowIndex,
        howMany: 1
      });
    }
    this._rows.splice(rowIndex - 1, 1);
    this._formulas.splice(rowIndex - 1, 1);
  }

  deleteRows(startRow, howMany) {
    if (typeof this._onBeforeDeleteRows === "function") {
      this._onBeforeDeleteRows({
        sheetName: this._name,
        op: "deleteRows",
        startRow,
        howMany
      });
    }
    this._rows.splice(startRow - 1, howMany);
    this._formulas.splice(startRow - 1, howMany);
  }

  clearContents() {
    this._rows = [];
    this._formulas = [];
  }
}

function createMockGasEnv(options) {
  const opts = options || {};
  const sheets = new Map();

  const initialSheets = opts.sheets || {
    Settings: [
      ["Key", "Value"],
      ["App_Title", "모아폴리오"],
      ["Allow_Student_Signup", "TRUE"],
      ["Admin_Password", "secret1234"],
      ["View_Password", ""],
      ["Upload_Progress_Mode", "BOTTOM_RIGHT"],
      ["Masonry_Layout_Mode", "MASONRY"],
      ["Web_App_URL", ""],
      ["Test_Deployment_URL", ""],
      ["Is_Global_Frozen", "FALSE"]
    ],
    Boards: [
      ["Board_ID", "Board_Name", "Board_Password", "Created_At", "Last_Accessed", "Is_Visible"],
      ["b1", "테스트 보드", "", "2026-01-01T00:00:00.000Z", "", "TRUE"]
    ],
    Topics: [
      ["Board_ID", "Topic_Name", "Timestamp"],
      ["b1", "주제1", "2026-01-01T00:00:00.000Z"]
    ],
    Posts: [
      ["Board_ID", "Post_ID", "Topic", "Name", "Content", "File_ID", "File_MimeType", "Timestamp", "Author_ID", "Author_Name", "Sort_Order"]
    ],
    Comments: [
      ["Board_ID", "Post_ID", "Commenter_Name", "Comment_Content", "Timestamp", "Comment_ID", "Author_ID"]
    ],
    Users: [
      ["User_ID", "User_Name", "Password", "Role", "Created_At"]
    ],
    Board_Permissions: [
      ["Permission_ID", "Board_ID", "User_ID", "Permission_Level"]
    ]
  };

  let sheetReadCount = 0;
  const sheetReadsByName = {};
  const sheetHooks = { onBeforeWrite: null, onBeforeDeleteRows: null };
  const onSheetRead = (name) => {
    sheetReadCount++;
    sheetReadsByName[name] = (sheetReadsByName[name] || 0) + 1;
  };

  for (const [name, rows] of Object.entries(initialSheets)) {
    sheets.set(name, new MockSheet(name, rows, onSheetRead, sheetHooks));
  }

  const uiAlerts = [];
  const uiDialogs = [];
  const toasts = [];
  let promptResponse = { button: "OK", text: "" };
  let alertResponse = "OK";
  let sheetUiAvailable = opts.sheetUiAvailable !== false;
  let activeSpreadsheetEnabled = opts.activeSpreadsheet !== null;
  let activeUserEmail = opts.activeUserEmail !== undefined ? opts.activeUserEmail : "owner@example.com";
  let effectiveUserEmail = opts.effectiveUserEmail !== undefined ? opts.effectiveUserEmail : "owner@example.com";

  const mockUi = {
    Button: { OK: "OK", CANCEL: "CANCEL", YES: "YES", NO: "NO" },
    ButtonSet: { OK: "OK", OK_CANCEL: "OK_CANCEL", YES_NO: "YES_NO" },
    createMenu(title) {
      const items = [];
      const menu = {
        _title: title,
        _items: items,
        addItem(label, fnName) {
          items.push({ label, fnName });
          return menu;
        },
        addSeparator() {
          items.push({ separator: true });
          return menu;
        },
        addToUi() {
          mockUi._menus.push(menu);
        }
      };
      return menu;
    },
    _menus: [],
    prompt() {
      return {
        getSelectedButton() { return promptResponse.button; },
        getResponseText() { return promptResponse.text; }
      };
    },
    alert(title, message) {
      uiAlerts.push({ title, message });
      return alertResponse;
    },
    showModalDialog(htmlOutput, title) {
      uiDialogs.push({
        title: title,
        html: htmlOutput && typeof htmlOutput.getContent === "function" ? htmlOutput.getContent() : ""
      });
    },
    showSidebar() {}
  };

  const mockSpreadsheet = {
    getId() { return "mock-sheet-id"; },
    getSheetByName(name) { return sheets.get(name) || null; },
    insertSheet(name) {
      const s = new MockSheet(name, [], onSheetRead, sheetHooks);
      sheets.set(name, s);
      return s;
    },
    toast(message, title, timeoutSeconds) {
      toasts.push({ message, title, timeoutSeconds });
    }
  };

  const SpreadsheetApp = {
    getActiveSpreadsheet() { return activeSpreadsheetEnabled ? mockSpreadsheet : null; },
    openById() { return mockSpreadsheet; },
    flush() {},
    getUi() {
      if (!sheetUiAvailable) {
        throw new Error("Cannot call SpreadsheetApp.getUi() from this context.");
      }
      return mockUi;
    }
  };

  // CacheService 모의 객체 (TTL 지원 + put 경합 주입 훅)
  const cacheStore = new Map();
  let nowOffsetMs = 0;
  let cacheConfig = { onBeforePut: null };
  function getNow() {
    return Date.now() + nowOffsetMs;
  }

  const scriptCache = {
    get(key) {
      const item = cacheStore.get(key);
      if (!item) return null;
      if (item.expiresAt !== null && getNow() >= item.expiresAt) {
        cacheStore.delete(key);
        return null;
      }
      return item.value;
    },
    put(key, value, expirationInSeconds) {
      if (typeof cacheConfig.onBeforePut === "function") {
        cacheConfig.onBeforePut({ key, value: String(value), expirationInSeconds });
      }
      const ttl = expirationInSeconds === undefined ? 600 : Number(expirationInSeconds);
      cacheStore.set(key, {
        value: String(value),
        expiresAt: getNow() + ttl * 1000
      });
    },
    putAll(values, expirationInSeconds) {
      Object.keys(values || {}).forEach((k) => scriptCache.put(k, values[k], expirationInSeconds));
    },
    getAll(keys) {
      const out = {};
      (keys || []).forEach((k) => {
        const v = scriptCache.get(k);
        if (v !== null) out[k] = v;
      });
      return out;
    },
    remove(key) {
      cacheStore.delete(key);
    },
    removeAll(keys) {
      (keys || []).forEach(key => cacheStore.delete(key));
    },
    _clearAll() {
      cacheStore.clear();
    },
    _rawStore: cacheStore
  };

  const CacheService = {
    getScriptCache() { return scriptCache; }
  };

  // PropertiesService 모의 객체 (호출 횟수 추적)
  // 시트 파일 자체는 아래 getFileById가 일부러 실패하므로, 시트를 만든 때(2025-01-01)는 저장된 값으로 준다.
  const propsStore = new Map(Object.entries(Object.assign({ SHEET_CREATED: "mock-sheet-id|1735689600000" }, opts.properties || {})));
  const propsCounters = {
    getProperty: 0,
    setProperty: 0,
    byKey: {}
  };

  const scriptProperties = {
    getProperty(key) {
      propsCounters.getProperty++;
      propsCounters.byKey[key] = (propsCounters.byKey[key] || 0) + 1;
      return propsStore.has(key) ? propsStore.get(key) : null;
    },
    setProperty(key, value) {
      propsCounters.setProperty++;
      propsStore.set(key, String(value));
    },
    deleteProperty(key) {
      propsStore.delete(key);
    },
    _store: propsStore
  };

  const PropertiesService = {
    getScriptProperties() { return scriptProperties; }
  };

  // LockService 모의 객체 (비재진입 스크립트 잠금 + 실패 주입 + 경합 훅 지원)
  // [v1.17.0] 문서 잠금(댓글 줄)은 스크립트 잠금과 따로 잡힌다. 잡은 순서는 lockStats.order에 남는다.
  const lockHeld = { script: false, document: false };
  const lockStats = {
    tryLockCalls: 0,
    tryLockFailures: 0,
    nestedLockAttempts: 0,
    order: []
  };
  let lockConfig = {
    failAll: false,
    failCount: 0,
    failDocument: false,
    documentLockNull: false,
    onBeforeTryLock: null,
    onAfterRelease: null
  };

  function makeLock(kind) {
      let ownHold = false;
      return {
        tryLock(timeoutMs) {
          lockStats.tryLockCalls++;
          if (typeof lockConfig.onBeforeTryLock === "function") {
            const hook = lockConfig.onBeforeTryLock;
            hook({ timeoutMs, callIndex: lockStats.tryLockCalls, kind });
          }
          if (lockHeld[kind]) {
            lockStats.nestedLockAttempts++;
            lockStats.tryLockFailures++;
            return false;
          }
          if (kind === "document" && lockConfig.failDocument) {
            lockStats.tryLockFailures++;
            return false;
          }
          if (lockConfig.failAll) {
            lockStats.tryLockFailures++;
            return false;
          }
          if (lockConfig.failCount > 0) {
            lockConfig.failCount--;
            lockStats.tryLockFailures++;
            return false;
          }
          lockHeld[kind] = true;
          ownHold = true;
          lockStats.order.push("+" + kind);
          return true;
        },
        releaseLock() {
          if (ownHold) {
            ownHold = false;
            lockHeld[kind] = false;
            lockStats.order.push("-" + kind);
            // 잡은 잠금이 모두 풀렸을 때만 알린다(두 잠금을 잡는 쓰기는 마지막 해제 뒤).
            if (!lockHeld.script && !lockHeld.document && typeof lockConfig.onAfterRelease === "function") {
              const hook = lockConfig.onAfterRelease;
              hook({ tryLockCalls: lockStats.tryLockCalls });
            }
          }
        },
        hasLock() {
          return ownHold;
        }
      };
  }

  const LockService = {
    getScriptLock() { return makeLock("script"); },
    getDocumentLock() { return lockConfig.documentLockNull ? null : makeLock("document"); }
  };

  // Utilities 모의 객체 (GAS signed byte[] 및 Byte[]/String 오버로드 엄격 재현)
  const Utilities = {
    DigestAlgorithm: { SHA_256: "SHA_256" },
    sleep() {},
    Charset: { UTF_8: "UTF_8" },
    // 날짜 서식(yyyy MM dd HH mm만). 시간대는 Asia/Seoul(+9)만 지원한다.
    formatDate(date, tz, pattern) {
      const d = new Date(date.getTime() + (tz === "Asia/Seoul" ? 9 * 3600000 : 0));
      const p2 = (n) => String(n).padStart(2, "0");
      return String(pattern)
        .replace("yyyy", d.getUTCFullYear()).replace("MM", p2(d.getUTCMonth() + 1)).replace("dd", p2(d.getUTCDate()))
        .replace("HH", p2(d.getUTCHours())).replace("mm", p2(d.getUTCMinutes()));
    },
    getUuid() {
      return crypto.randomUUID();
    },
    computeDigest(algo, value) {
      if (algo !== "SHA_256") throw new Error("Unsupported digest: " + algo);
      const valBuf = Array.isArray(value)
        ? signedBytesToBuffer(value)
        : Buffer.from(String(value), "utf8");
      const buf = crypto.createHash("sha256").update(valBuf).digest();
      return bufToSignedBytes(buf);
    },
    computeHmacSha256Signature(value, key) {
      let valBuf;
      let keyBuf;
      if (Array.isArray(value) && Array.isArray(key)) {
        valBuf = signedBytesToBuffer(value);
        keyBuf = signedBytesToBuffer(key);
      } else if (typeof value === "string" && typeof key === "string") {
        valBuf = Buffer.from(value, "utf8");
        keyBuf = Buffer.from(key, "utf8");
      } else {
        throw new Error("Invalid Utilities.computeHmacSha256Signature argument types");
      }
      const buf = crypto.createHmac("sha256", keyBuf).update(valBuf).digest();
      return bufToSignedBytes(buf);
    },
    base64Decode(str) {
      return bufToSignedBytes(Buffer.from(String(str), "base64"));
    },
    newBlob(data, mime, name) {
      const text = typeof data === "string" ? data : "";
      const byteArr = Array.isArray(data)
        ? data.slice()
        : bufToSignedBytes(Buffer.from(String(data), "utf8"));
      return {
        bytes: byteArr,
        text: text,
        mime: mime || "application/octet-stream",
        name: name || "",
        getBytes() {
          return byteArr.slice();
        },
        getDataAsString() {
          return text || signedBytesToBuffer(byteArr).toString("utf8");
        },
        setName(n) {
          this.name = String(n || "");
          return this;
        }
      };
    }
  };

  const ContentService = {
    MimeType: { JSON: "application/json" },
    createTextOutput(text) {
      return {
        _content: String(text),
        _mime: "text/plain",
        setMimeType(m) { this._mime = m; return this; },
        getContent() { return this._content; }
      };
    }
  };

  const driveCreatedFolders = [];
  const driveUploadedFiles = [];
  const driveCopiedFiles = [];
  const driveTrashedFiles = [];
  // [v1.7.0] 첨부 파일 공유 바꾸기 기록: { fileId, access, permission } (체험판은 실제로 바꾸지 않음)
  const driveSharingCalls = [];
  const createdDocs = [];
  let driveConfig = { onMakeCopy: null, onCopySetSharing: null };

  function makeMockFolder(folderName, hasParent) {
    return {
      getId() { return "mock-folder-" + String(folderName || "root"); },
      getName() { return String(folderName || "root"); },
      getParents() {
        if (!hasParent) return { hasNext() { return false; } };
        let yielded = false;
        return {
          hasNext() { return !yielded; },
          next() { yielded = true; return makeMockFolder("MoaFolio_Space", false); }
        };
      },
      // 내보내기 폴더만 만든 것을 기억한다(첨부 폴더 시험은 늘 새로 만드는 것을 전제로 한다).
      getFoldersByName(name) {
        let left = String(name) === "MoaFolio_Exports" && driveCreatedFolders.includes("MoaFolio_Exports");
        return { hasNext() { return left; }, next() { left = false; return makeMockFolder(name, false); } };
      },
      createFolder(subName) {
        driveCreatedFolders.push(String(subName));
        return makeMockFolder(subName, false);
      },
      setSharing() {},
      createFile(blob) {
        const mime = (blob && blob.mime) ? blob.mime : "image/png";
        const name = (blob && blob.name) ? blob.name : "mock-file";
        const size = (blob && Array.isArray(blob.bytes)) ? blob.bytes.length : 0;
        const text = (blob && typeof blob.text === "string") ? blob.text : "";
        const entry = { folder: String(folderName), name, mime, size, text, shared: false };
        driveUploadedFiles.push(entry);
        const fileId = "mock-file-id-" + driveUploadedFiles.length;
        entry.fileId = fileId;
        return {
          setSharing() { entry.shared = true; },
          getId() { return fileId; },
          getName() { return name; },
          getUrl() { return "https://drive.google.com/file/d/" + fileId + "/view"; },
          getMimeType() { return mime; }
        };
      }
    };
  }

  const DriveApp = {
    Access: { ANYONE_WITH_LINK: "ANYONE_WITH_LINK", PRIVATE: "PRIVATE" },
    Permission: { VIEW: "VIEW", EDIT: "EDIT", NONE: "NONE" },
    getFolderById() {
      return makeMockFolder("MoaFolio_Files", true);
    },
    getFileById(fileId) {
      const fid = String(fileId || "");
      if (fid === "mock-sheet-id" || !fid) {
        throw new Error("Mock DriveApp.getFileById");
      }
      return {
        getId() { return fid; },
        getName() { return "file_" + fid; },
        getDateCreated() { return new Date("2026-01-01T00:00:00Z"); },
        getMimeType() { return "image/png"; },
        getUrl() { return "https://drive.google.com/file/d/" + fid + "/view"; },
        getBlob() {
          return {
            bytes: [0x89, 0x50, 0x4e, 0x47],
            mime: "image/png",
            name: "file_" + fid
          };
        },
        getAs(targetMime) {
          const outMime = targetMime || "application/pdf";
          return {
            bytes: [0x25, 0x50, 0x44, 0x46],
            mime: outMime,
            name: "file_" + fid + ".pdf",
            setName(n) { this.name = String(n || ""); return this; }
          };
        },
        makeCopy(copyName, targetFolder) {
          if (typeof driveConfig.onMakeCopy === "function") {
            driveConfig.onMakeCopy({ from: fid, name: copyName, folder: targetFolder && targetFolder.getName ? targetFolder.getName() : "" });
          }
          const newId = "mock-copy-id-" + (driveCopiedFiles.length + 1);
          const entry = {
            from: fid,
            fileId: newId,
            name: String(copyName || ("copy_" + fid)),
            folder: targetFolder && typeof targetFolder.getName === "function" ? targetFolder.getName() : "",
            shared: false
          };
          driveCopiedFiles.push(entry);
          return {
            getId() { return newId; },
            getName() { return entry.name; },
            getMimeType() { return "image/png"; },
            getUrl() { return "https://drive.google.com/file/d/" + newId + "/view"; },
            setSharing() {
              if (typeof driveConfig.onCopySetSharing === "function") {
                driveConfig.onCopySetSharing({ from: fid, fileId: newId });
              }
              entry.shared = true;
            }
          };
        },
        setTrashed(flag) {
          if (flag) driveTrashedFiles.push(fid);
        },
        setSharing(access, permission) {
          driveSharingCalls.push({ fileId: fid, access: String(access), permission: String(permission) });
        }
      };
    },
    getRootFolder() { throw new Error("Mock DriveApp.getRootFolder"); }
  };

  const DocumentApp = {
    ParagraphHeading: {
      TITLE: "TITLE",
      HEADING1: "HEADING1",
      HEADING2: "HEADING2"
    },
    create(name) {
      const docEntry = {
        id: "mock-doc-id-" + (createdDocs.length + 1),
        name: String(name || ""),
        paragraphs: [],
        images: [],
        saved: false
      };
      createdDocs.push(docEntry);
      return {
        getId() { return docEntry.id; },
        getBody() {
          return {
            appendParagraph(text) {
              const p = { text: String(text || ""), heading: null };
              docEntry.paragraphs.push(p);
              return {
                setHeading(h) { p.heading = h; return this; }
              };
            },
            appendImage(blob) {
              const img = {
                width: 800,
                height: 600,
                blob,
                getWidth() { return this.width; },
                getHeight() { return this.height; },
                setWidth(w) { this.width = w; return this; },
                setHeight(h) { this.height = h; return this; }
              };
              docEntry.images.push(img);
              return img;
            }
          };
        },
        saveAndClose() { docEntry.saved = true; }
      };
    }
  };

  const HtmlService = {
    XFrameOptionsMode: { ALLOWALL: "ALLOWALL" },
    createTemplateFromFile() {
      return { evaluate() { return { setTitle() { return this; }, setXFrameOptionsMode() { return this; }, addMetaTag() { return this; } }; } };
    },
    createHtmlOutput(html) {
      return { setWidth() { return this; }, setHeight() { return this; }, setTitle() { return this; }, getContent() { return html; } };
    },
    createHtmlOutputFromFile(name) {
      const files = opts.htmlFiles || {};
      const text = files[name] !== undefined ? files[name] : "MoaFolio-File: " + name + " " + (/^const APP_VERSION = "([0-9.]+)";/m.exec(source) || [])[1];
      return { getContent() { return text; } };
    }
  };

  let serviceUrl = opts.serviceUrl !== undefined ? opts.serviceUrl : "https://script.google.com/macros/s/mock/exec";
  const Session = {
    getActiveUser() {
      return {
        getEmail() { return activeUserEmail; }
      };
    },
    getEffectiveUser() {
      return {
        getEmail() { return effectiveUserEmail; }
      };
    }
  };
  const projectTriggers = [];
  let triggerSeq = 0;
  const ScriptApp = {
    getService() { return { getUrl() { return serviceUrl; } }; },
    getScriptId() { return "mock-script-id"; },
    getOAuthToken() { return "mock-oauth-token"; },
    getProjectTriggers() {
      return projectTriggers.slice();
    },
    deleteTrigger(trigger) {
      const uid = trigger && typeof trigger.getUniqueId === "function" ? trigger.getUniqueId() : null;
      const idx = projectTriggers.findIndex((t) => t.getUniqueId() === uid);
      if (idx !== -1) projectTriggers.splice(idx, 1);
    },
    newTrigger(handlerName) {
      const fnName = String(handlerName || "");
      const builder = {
        timeBased() { return builder; },
        everyDays() { return builder; },
        atHour() { return builder; },
        create() {
          triggerSeq++;
          const uid = "trig_" + triggerSeq + "_" + crypto.randomUUID().slice(0, 8);
          const trig = {
            getUniqueId() { return uid; },
            getHandlerFunction() { return fnName; }
          };
          projectTriggers.push(trig);
          return trig;
        }
      };
      return builder;
    }
  };

  const urlFetchCalls = [];
  let urlFetchHandler = null;
  const UrlFetchApp = {
    fetch(url, params) {
      const urlStr = String(url);
      urlFetchCalls.push({ url: urlStr, params: params || {} });
      if (typeof urlFetchHandler === "function") {
        const res = urlFetchHandler(urlStr, params || {});
        if (res && typeof res.getResponseCode === "function") {
          return res;
        }
        const statusCode = res && res.code !== undefined ? Number(res.code) : 200;
        const headersObj = (res && res.headers) ? res.headers : { "Content-Type": "text/html; charset=utf-8" };
        const bodyStr = res && res.content !== undefined ? String(res.content) : "";
        return {
          getResponseCode() { return statusCode; },
          getContentText() { return bodyStr; },
          getAllHeaders() { return headersObj; },
          getHeaders() { return headersObj; }
        };
      }
      if (urlStr.startsWith("https://is.gd/create.php")) {
        return {
          getResponseCode() { return 200; },
          getContentText() { return JSON.stringify({ shorturl: "https://is.gd/mockshort" }); },
          getAllHeaders() { return { "Content-Type": "application/json" }; },
          getHeaders() { return { "Content-Type": "application/json" }; }
        };
      }
      return {
        getResponseCode() { return 200; },
        getContentText() { return "{}"; },
        getAllHeaders() { return { "Content-Type": "application/json" }; },
        getHeaders() { return { "Content-Type": "application/json" }; }
      };
    }
  };

  const sandbox = {
    SpreadsheetApp,
    CacheService,
    PropertiesService,
    LockService,
    Utilities,
    ContentService,
    DriveApp,
    DocumentApp,
    HtmlService,
    ScriptApp,
    Session,
    UrlFetchApp,
    MimeType: { PDF: "application/pdf" },
    console,
    Date,
    Math,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    RegExp,
    Error,
    Set,
    Map,
    isNaN,
    parseInt,
    parseFloat,
    encodeURIComponent,
    decodeURIComponent
  };

  const codePath = path.resolve(__dirname, "..", "..", "work", "code.js");
  const source = fs.readFileSync(codePath, "utf8");
  const context = vm.createContext(sandbox);
  vm.runInContext(source, context, { filename: "code.js" });

  function callPost(payload) {
    const res = context.doPost({
      postData: { contents: JSON.stringify(payload) }
    });
    return JSON.parse(res.getContent());
  }

  function callClient(payload) {
    return context.processClientRequest(payload);
  }

  function setSheetCell(sheetName, rowIndex, colIndex, value) {
    const s = sheets.get(sheetName);
    s.getRange(rowIndex, colIndex).setValue(value);
  }

  function triggerOnEdit(sheetName, rowIndex, colIndex) {
    const s = sheets.get(sheetName);
    context.onEdit({
      range: s.getRange(rowIndex || 2, colIndex || 2)
    });
  }

  return {
    ctx: context,
    sheets,
    cache: scriptCache,
    props: scriptProperties,
    propsCounters,
    lockStats,
    setLockConfig(cfg) {
      lockConfig = Object.assign({ failAll: false, failCount: 0, failDocument: false, documentLockNull: false, onBeforeTryLock: null, onAfterRelease: null }, cfg || {});
    },
    setCacheConfig(cfg) {
      cacheConfig = Object.assign({ onBeforePut: null }, cfg || {});
    },
    setSheetConfig(cfg) {
      sheetHooks.onBeforeWrite = cfg && typeof cfg.onBeforeWrite === "function" ? cfg.onBeforeWrite : null;
      sheetHooks.onBeforeDeleteRows = cfg && typeof cfg.onBeforeDeleteRows === "function" ? cfg.onBeforeDeleteRows : null;
    },
    setSheetUiAvailable(val) {
      sheetUiAvailable = Boolean(val);
    },
    ui: mockUi,
    uiAlerts,
    uiDialogs,
    toasts,
    setSessionUsers(activeEmail, effectiveEmail) {
      activeUserEmail = activeEmail !== undefined ? activeEmail : "";
      effectiveUserEmail = effectiveEmail !== undefined ? effectiveEmail : "";
    },
    setServiceUrl(url) {
      serviceUrl = url !== undefined ? url : "";
    },
    driveCreatedFolders,
    driveUploadedFiles,
    driveCopiedFiles,
    driveTrashedFiles,
    driveSharingCalls,
    createdDocs,
    setDriveConfig(cfg) {
      driveConfig = Object.assign({ onMakeCopy: null, onCopySetSharing: null }, cfg || {});
    },
    projectTriggers,
    urlFetchCalls,
    setUrlFetchHandler(fn) {
      urlFetchHandler = typeof fn === "function" ? fn : null;
    },
    getSheetReadCount() { return sheetReadCount; },
    sheetReadsByName,
    setPromptResponse(button, text) {
      promptResponse = { button, text };
    },
    setAlertResponse(button) {
      alertResponse = button;
    },
    advanceTimeMs(ms) {
      nowOffsetMs += ms;
    },
    callPost,
    callClient,
    setSheetCell,
    triggerOnEdit
  };
}

module.exports = { createMockGasEnv };
