"use strict";

/**
 * MoaFolio 체험 데이터: 로컬 미리보기(tools/local-preview.js)와 체험판 빌더(dist/build-demo.js)가 함께 쓴다.
 * 가상 학급·프로젝트·글과 표지 그림만 있다. 실제 학생 정보는 넣지 않는다.
 * dist/build-demo.js는 아래 코드를 관리자 비밀번호 상수부터 표지 그림 함수 앞까지, 표지 그림 함수부터
 * 내보내기 줄 앞까지 글자 그대로 잘라 브라우저에 넣는다. 순서를 바꾸지 말고, 이 주석에 코드 이름을 그대로 쓰지 말 것.
 */
const PUBLIC_FUNCTIONS = new Set([
  "doGet", "doPost", "processClientRequest", "include", "onOpen", "onEdit",
  "enableTrashAutoCleanupMenu", "disableTrashAutoCleanupMenu", "runTrashAutoCleanup",
  "resetAdminPasswordMenu", "runAutoDeploymentFlow", "migrateDataFromOldSheet",
  "showManualDeploymentGuide", "showTestDeploymentUrlMenu", "showWebAppUrlMenu"
]);

const ADMIN_PASSWORD = "teacher1234";
const STUDENT_PASSWORD = "1234";

function seedSheets() {
  const nowMs = Date.now();
  const minMs = 60 * 1000;
  const hourMs = 60 * minMs;
  const dayMs = 24 * hourMs;
  const now = new Date(nowMs).toISOString();
  const m3 = new Date(nowMs - 3 * minMs).toISOString();
  const h1 = new Date(nowMs - 1 * hourMs).toISOString();
  const d1 = new Date(nowMs - 1 * dayMs).toISOString();
  const d3 = new Date(nowMs - 3 * dayMs).toISOString();
  const d7 = new Date(nowMs - 7 * dayMs).toISOString();
  const d10 = new Date(nowMs - 10 * dayMs).toISOString();
  const d2a = new Date(nowMs - 2 * dayMs - hourMs).toISOString();
  const d2b = new Date(nowMs - 2 * dayMs).toISOString();
  const d1a = new Date(nowMs - 1 * dayMs - hourMs).toISOString();
  const d1b = new Date(nowMs - 1 * dayMs).toISOString();
  return {
    Settings: [
      ["Key", "Value"],
      ["App_Title", "모아폴리오 로컬 미리보기"],
      ["App_Subtitle", "5학년 2반 작품 모음"],
      ["Allow_Student_Signup", "FALSE"],
      ["Admin_Password", ADMIN_PASSWORD],
      ["View_Password", ""],
      ["Upload_Progress_Mode", "BOTTOM_RIGHT"],
      ["Masonry_Layout_Mode", "MASONRY"],
      ["Web_App_URL", ""],
      ["Test_Deployment_URL", ""],
      ["Is_Global_Frozen", "FALSE"]
    ],
    Boards: [
      ["Board_ID", "Board_Name", "Board_Password", "Created_At", "Last_Accessed", "Is_Visible", "Board_Theme", "Default_View", "Default_Sort"],
      ["b_open", "5학년 과학 탐구", "", d10, m3, "TRUE", "clean", "", ""],
      ["b_reading", "우리 반 독서 기록장", "", d7, h1, "TRUE", "pop", "", ""],
      ["b_locked", "수학 문제 만들기 (암호 A1)", "A1", d7, d1, "TRUE", "midnight", "", ""],
      ["b_art", "미술 작품 전시회", "", d10, d3, "TRUE", "classic", "masonry", "desc"],
      ["b_career", "6학년 진로 탐색 (암호 B2)", "B2", d10, d7, "TRUE", "clean", "", ""],
      ["b_hidden", "학급 회의 안건", "", now, "", "FALSE", "pop", "", ""]
    ],
    Topics: [
      ["Board_ID", "Topic_Name", "Timestamp", "Is_Hidden"],
      ["b_open", "1모둠", d10, "FALSE"],
      ["b_open", "2모둠", d10, "FALSE"],
      ["b_open", "3모둠", d7, "FALSE"],
      ["b_reading", "동화책", d7, "FALSE"],
      ["b_reading", "과학책", d7, "FALSE"],
      ["b_reading", "위인전", d7, "FALSE"],
      ["b_reading", "추천 도서", d7, "FALSE"],
      ["b_locked", "비밀 주제", d7, "FALSE"],
      ["b_locked", "심화 문제", d7, "FALSE"],
      ["b_art", "수채화", d10, "FALSE"],
      ["b_art", "판화", d10, "FALSE"],
      ["b_art", "조소", d10, "FALSE"],
      ["b_art", "사진", d10, "FALSE"],
      ["b_art", "디자인", d10, "FALSE"],
      ["b_career", "꿈 발표", d10, "FALSE"],
      ["b_career", "인터뷰", d10, "FALSE"],
      ["b_career", "체험 소감", d10, "FALSE"],
      ["b_hidden", "숨김 주제", now, "FALSE"]
    ],
    Posts: [
      ["Board_ID", "Post_ID", "Topic", "Name", "Content", "File_ID", "File_MimeType", "Timestamp", "Author_ID", "Author_Name", "Sort_Order", "Status", "Approval"],
      ["b_open", "p1", "1모둠", "첫 번째 작품", "학생1이 쓴 글입니다.", "", "", d3, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_open", "p2", "1모둠", "선생님 안내", "교사 글입니다.", "", "", d2a, "teacher_admin", "선생님", 2000000, "Active", "Approved"],
      ["b_open", "p3", "2모둠", "두 번째 작품", "학생2가 쓴 글입니다.", "", "", d2b, "u_student2", "학생2", 1000000, "Active", "Approved"],
      ["b_open", "p5", "1모둠", "강낭콩 싹 관찰", "떡잎이 올라왔어요! 매일 물을 주고 길이를 재고 있습니다.", "img_bean_sprout", "image/jpeg", d1a, "u_student1", "학생1", 3000000, "Active", "Approved"],
      ["b_open", "p6", "2모둠", "물의 순환 스케치", "증발과 응결 과정을 화살표로 정리했습니다.", "img_water_cycle", "image/png", d1b, "u_student2", "학생2", 2000000, "Active", "Approved"],
      ["b_open", "p7", "3모둠", "주간 탐구 정리", "이번 주 실험 결과를 친구들과 나누고 다음 계획을 세웠습니다.", "img_science_lab", "image/jpeg", m3, "teacher_admin", "선생님", 4000000, "Active", "Approved"],
      ["b_open", "p8", "1모둠", "강낭콩 3일째 관찰", "줄기가 2cm 더 자랐어요.", "img_pending_only", "image/jpeg", m3, "u_student1", "학생1", 5000000, "Active", "Pending"],
      ["b_open", "p9", "2모둠", "온도 변화 기록", "아침과 점심 기온을 재어 보았습니다.", "", "", d1b, "u_student2", "학생2", 3000000, "Active", "Pending"],
      ["b_reading", "pr1", "동화책", "어린 왕자 감상", "사막 여우와의 대화가 인상 깊었어요.", "", "", d3, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_reading", "pr2", "과학책", "우주의 신비", "행성의 크기를 비교해 보았습니다.", "", "", d2a, "u_student2", "학생2", 1000000, "Active", "Approved"],
      ["b_reading", "pr3", "위인전", "세종대왕 이야기", "한글 창제 과정을 정리했어요.", "", "", d1a, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_reading", "pr4", "추천 도서", "어린 왕자를 읽고", "그림이 예쁘고 이야기가 따뜻해요.", "img_reading_sunset", "image/jpeg", h1, "u_student2", "학생2", 1000000, "Active", "Approved"],
      ["b_locked", "p4", "비밀 주제", "잠긴 보드의 글", "암호를 통과해야 보입니다.", "img_locked_secret", "image/jpeg", d1, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_locked", "pl2", "심화 문제", "분수의 나눗셈", "서로 만든 문제를 풀어 보세요.", "", "", d1, "u_student2", "학생2", 2000000, "Active", "Approved"],
      ["b_art", "pa1", "수채화", "봄 풍경", "물감 번지기 기법을 써 보았어요.", "img_art_spring", "image/jpeg", d3, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_art", "pa2", "판화", "우리 동네", "고무판화로 찍어 보았습니다.", "", "", d3, "u_student2", "학생2", 1000000, "Active", "Approved"],
      ["b_art", "pa3", "조소", "빛과 그림자 사진", "고양이 모양을 만들었어요.", "img_art_gallery", "image/jpeg", d3, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_career", "pc1", "꿈 발표", "로봇 공학자", "사람을 돕는 로봇을 만들고 싶어요.", "", "", d7, "u_student1", "학생1", 1000000, "Active", "Approved"],
      ["b_career", "pc2", "인터뷰", "내가 되고 싶은 직업", "선생님과 인터뷰한 내용을 정리했어요.", "", "", d7, "u_student2", "학생2", 2000000, "Active", "Pending"]
    ],
    Comments: [
      ["Board_ID", "Post_ID", "Commenter_Name", "Comment_Content", "Timestamp", "Comment_ID", "Author_ID"],
      ["b_open", "p1", "학생2", "멋져요!", now, "c1", "u_student2"]
    ],
    Users: [
      ["User_ID", "User_Name", "Password", "Role", "Created_At"],
      ["u_student1", "학생1", STUDENT_PASSWORD, "Participant", now],
      ["u_student2", "학생2", STUDENT_PASSWORD, "Participant", now]
    ],
    Board_Permissions: [
      ["Permission_ID", "Board_ID", "User_ID", "Permission_Level"]
    ]
  };
}

function renderMockCoverSvg(fileId) {
  const palettes = {
    img_science_lab: ["#8ad4a4", "#3d8b63", "#eaf7ee", "#1d5639"],
    img_bean_sprout: ["#b4e380", "#4f9d5a", "#f2fae8", "#2d6a36"],
    img_water_cycle: ["#89cff0", "#2f6db5", "#e8f6ff", "#174276"],
    img_reading_sunset: ["#ffc89a", "#eb6b56", "#fff2e6", "#9a2d24"],
    img_art_gallery: ["#c5b3ff", "#5c46c9", "#f2eeff", "#2e1f82"],
    img_art_spring: ["#ffd3e0", "#e25d88", "#fff0f5", "#942349"],
    img_locked_secret: ["#4b5e8c", "#1b2442", "#9ec5ff", "#0e1529"]
  };
  const pal = palettes[fileId] || ["#9ec2ff", "#3457d5", "#edf3ff", "#1a2f80"];
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 640 240">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal[0]}"/>
      <stop offset="100%" stop-color="${pal[1]}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="240" fill="url(#g)"/>
  <circle cx="110" cy="68" r="46" fill="${pal[2]}" fill-opacity="0.45"/>
  <path d="M0 190 Q160 110 340 165 T640 140 L640 240 L0 240 Z" fill="${pal[3]}" fill-opacity="0.34"/>
  <path d="M0 215 Q200 155 420 195 T640 175 L640 240 L0 240 Z" fill="${pal[2]}" fill-opacity="0.28"/>
</svg>`;
}

module.exports = { PUBLIC_FUNCTIONS, ADMIN_PASSWORD, STUDENT_PASSWORD, seedSheets, renderMockCoverSvg };
