#!/usr/bin/env node
"use strict";
/**
 * 새 버전 알림용 latest.json을 만든다. Pages 배포 때 실행한다.
 *   node dist/make-latest.js <출력 파일>     (예: node dist/make-latest.js _site/latest.json)
 * 버전은 work/code.js의 APP_VERSION, 날짜·제목·바뀐 점은 CHANGELOG.md 맨 위 절에서 가져온다.
 * 웹앱(code.js)의 getLatestReleaseInfo_가 이 파일을 읽어 교사 화면에 알림을 띄운다.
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

const info = {
  version,
  date,
  title,
  notes,
  releaseUrl: "https://github.com/juzack/MoaFolio/releases/tag/v" + version,
  guideUrl: "https://github.com/juzack/MoaFolio/blob/main/dist/docs/GUIDE.md#19-새-버전으로-바꾸기"
};
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(out, JSON.stringify(info, null, 2) + "\n", "utf8");
console.log("latest.json:", out, "v" + version, notes.length + "개 항목");
