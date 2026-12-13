#!/usr/bin/env node
"use strict";
/**
 * 새 버전 알림용 latest.json을 만든다. Pages 배포 때 실행한다.
 *   node dist/make-latest.js <출력 파일>     (예: node dist/make-latest.js _site/latest.json)
 * 버전은 work/code.js의 APP_VERSION, 날짜·제목·바뀐 점은 CHANGELOG.md 맨 위 절에서 가져온다.
 * 웹앱(code.js)의 getLatestReleaseInfo_가 이 파일을 읽어 교사 화면에 알림을 띄운다.
 * 확인 주기·중지(원격 조절, v1.3.1 이상 사본에 적용)는 dist/update-check.json에서 가져온다.
 *   intervalHours: 확인 주기(시간). 사본이 6~168 사이로 자른다.
 *   enabled: false면 확인을 멈춘다(사본은 7일에 한 번 이 설정만 다시 읽는다).
 *   stopAtVersion: "X.Y.Z" 이상인 사본은 확인을 멈춘다. 빈 값이면 쓰지 않는다.
 * update.files: 자동 업데이트(시트 메뉴 "새 버전으로 업데이트")가 내려받을 파일 5개의 주소와 sha256.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const out = process.argv[2];
if (!out) { console.error("사용: node dist/make-latest.js <출력 파일>"); process.exit(1); }

const vm = fs.readFileSync(path.join(ROOT, "work", "code.js"), "utf8").match(/^const APP_VERSION = "(\d+\.\d+\.\d+)";/m);
if (!vm) { console.error("work/code.js에서 APP_VERSION을 찾지 못했습니다."); process.exit(1); }
const version = vm[1];
const changelog = fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8").replace(/\r\n/g, "\n");
const lines = changelog.split("\n");
const start = lines.findIndex((l) => l.startsWith("## v" + version + " ") || l === "## v" + version);
if (start < 0) { console.error("CHANGELOG.md에 '## v" + version + "' 절이 없습니다."); process.exit(1); }

// "## v1.3.0 — 2026-12-13 · 제목"
const head = lines[start].replace(/^##\s+v\S+\s*/, "").replace(/^[—-]\s*/, "");
const m = head.match(/^(\d{4}-\d{2}-\d{2})\s*[·-]?\s*(.*)$/);
const date = m ? m[1] : "";
const title = (m ? m[2] : head).trim();

// 절 안의 "### 바뀐 것" 아래 글머리표(없으면 절의 첫 글머리표들)
const section = [];
for (let i = start + 1; i < lines.length && !lines[i].startsWith("## "); i++) section.push(lines[i]);
let from = section.findIndex((l) => /^###\s*바뀐 것/.test(l));
const pick = [];
for (let i = from >= 0 ? from + 1 : 0; i < section.length; i++) {
  const l = section[i];
  if (from >= 0 && l.startsWith("### ")) break;
  if (/^- /.test(l)) pick.push(l.slice(2));
}
const clean = (t) => t.replace(/<\/?b>/g, "").replace(/\*\*/g, "").replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim();
const notes = pick.slice(0, 3).map(clean).map((t) => (Array.from(t).length > 160 ? Array.from(t).slice(0, 159).join("") + "…" : t));

// 원격 조절 설정
let check = { intervalHours: 24, enabled: true, stopAtVersion: "" };
const cfgPath = path.join(ROOT, "dist", "update-check.json");
if (fs.existsSync(cfgPath)) {
  const c = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
  const h = Number(c.intervalHours);
  if (!(h >= 6 && h <= 168)) { console.error("update-check.json intervalHours는 6~168 사이여야 합니다: " + c.intervalHours); process.exit(1); }
  if (typeof c.enabled !== "boolean") { console.error("update-check.json enabled는 true/false여야 합니다."); process.exit(1); }
  const stop = String(c.stopAtVersion || "");
  if (stop && !/^\d+\.\d+\.\d+$/.test(stop)) { console.error("update-check.json stopAtVersion은 X.Y.Z 또는 빈 값이어야 합니다."); process.exit(1); }
  check = { intervalHours: h, enabled: c.enabled, stopAtVersion: stop };
}

// 자동 업데이트(2단계)용 파일 목록. 주소는 그 버전 태그의 공개 저장소 원본, sha256은 파일 바이트 그대로.
// Pages 배포는 공개 저장소(LF)에서 돌므로, 여기서 잰 값이 raw.githubusercontent.com이 주는 파일과 같다.
const crypto = require("crypto");
const UPDATE_FILES = ["code.js", "Index.html", "JavaScript.html", "Stylesheet.html", "appsscript.json"];
const update = {
  files: UPDATE_FILES.map((name) => ({
    name,
    url: "https://raw.githubusercontent.com/juzack/MoaFolio/v" + version + "/work/" + name,
    sha256: crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "work", name))).digest("hex")
  }))
};

const info = {
  version,
  date,
  title,
  notes,
  releaseUrl: "https://github.com/juzack/MoaFolio/releases/tag/v" + version,
  guideUrl: "https://github.com/juzack/MoaFolio/blob/main/dist/docs/GUIDE.md#19-새-버전으로-바꾸기",
  check,
  update
};
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(out, JSON.stringify(info, null, 2) + "\n", "utf8");
console.log("latest.json:", out, "v" + version, notes.length + "개 항목");
