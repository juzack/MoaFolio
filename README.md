# MoaFolio (모아폴리오)

[![최신 버전](https://img.shields.io/github/v/release/juzack/MoaFolio?label=%EB%B2%84%EC%A0%84)](https://github.com/juzack/MoaFolio/releases)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![안내 페이지](https://img.shields.io/badge/%EC%95%88%EB%82%B4%20%ED%8E%98%EC%9D%B4%EC%A7%80-GitHub%20Pages-222222?logo=github)](https://juzack.github.io/MoaFolio/)

학생 작품을 갤러리처럼 모아 보여 주는 학급용 디지털 포트폴리오입니다. 구글 시트 하나와 내 구글 드라이브만으로 동작하며, 별도 서버나 유료 서비스가 필요 없습니다.

[![MoaFolio 안내 페이지 — 눌러서 열기](dist/docs/images/guide-preview.jpg)](https://juzack.github.io/MoaFolio/)

<b>[📖 안내 페이지 열기](https://juzack.github.io/MoaFolio/)</b> · 그림을 누르면 처음 설정, 첫 수업까지의 실제 화면, 데이터 주권 안내를 볼 수 있습니다.

<b>[사본 만들기](https://docs.google.com/spreadsheets/d/1ycFAnYjYjQ70QcZjQY0D54zXgEMBd8odvYNYQfZRFts/copy)</b> · <b>[사용 설명서](dist/docs/GUIDE.md)</b>

## 무엇을 할 수 있나요

- 프로젝트(보드)를 여러 개 만들고, 그 안의 주제(모둠·단원·차시 등) 칸에 학생 작품을 모읍니다. 주제는 여러 개를 한 번에 만들 수 있습니다.
- 학생은 주소나 QR로 들어와 어느 보기에서나 [+ 올리기]로 사진·PDF·동영상·링크를 올리고, 댓글과 좋아요로 서로 피드백합니다. 내가 쓴 글에는 "내 글" 표시가 붙습니다.
- 칸반·담벼락·타임라인 보기, 검색, 글자 크기·밝기 조절, 전자칠판용 교실 화면, 휴대폰 화면을 지원합니다.
- 발표 모드: 작품 하나를 화면 가득 띄우고 사진 확대·축소, 이전·다음 넘기기를 합니다. 칸반에서는 다음 주제로 이어서 발표합니다. [전시]를 켜면 작품이 자동으로 넘어갑니다.
- 학생 가입 없이 이름만 적고 참여하거나, 학생별 로그인(학생 등록·임시 비밀번호)을 쓸 수 있습니다.
- 글 승인 후 게시, 활동 마감, 입장 암호, 링크로만 열기, 보기 링크와 참여 링크 나누기로 수업 상황에 맞게 운영합니다.
- 학생별 작품을 PDF 포트폴리오로 묶어 저장합니다. 지운 항목은 휴지통에서 골라 한 번에 되살립니다.

| 담벼락 보기 | 발표 모드 |
|---|---|
| <img src="dist/docs/images/feature-board-masonry.jpg" alt="담벼락 보기"> | <img src="dist/docs/images/feature-present-mode.jpg" alt="발표 모드"> |

## 데이터 주권: 학급 기록의 주인은 선생님

- <b>내 계정 안에만 저장</b>: 프로젝트·글·댓글은 사본 시트에, 사진·파일은 내 드라이브의 MoaFolio 폴더에 저장됩니다. 외부 서버나 데이터베이스가 없습니다.
- <b>개발자도 볼 수 없음</b>: 사본은 원본과 연결되지 않은 선생님 소유의 파일입니다. 데이터를 개발자에게 보내는 기능도, 이용 통계 수집도 없습니다.
- <b>학생 정보는 최소한으로</b>: 학생은 구글 계정 없이 참여해 학생 이메일을 모으지 않습니다. 학생 로그인을 쓸 때도 이름과 비밀번호뿐이고, 비밀번호는 해시로 저장합니다.
- <b>열람·내려받기·삭제도 선생님이</b>: 시트를 열면 기록이 그대로 보이고, 엑셀·CSV나 포트폴리오 PDF로 내려받습니다. 끝낼 때는 시트와 폴더를 지우면 됩니다.

올린 사진·파일은 화면에 보이도록 "링크가 있는 사용자 보기"로 공유되어, 파일 주소를 아는 사람은 열 수 있습니다. 글을 지우면 그 첨부의 링크 공유는 꺼지고, 휴지통에서 복구하면 다시 켜집니다(v1.7.0부터).

외부와 주고받는 것은 화면 부품·글꼴 내려받기(jsDelivr, Google Fonts), 학생이 붙인 링크의 미리보기, 주소 줄이기(is.gd, 교사가 일반 보기 링크를 열 때만), 며칠에 한 번 새 버전 정보(latest.json) 읽어 오기뿐입니다. 학생 개인정보 처리는 소속 학교의 지침도 함께 따라 주세요.

## 상용 서비스와 비교: 장점과 감수할 점

<b>장점</b>
- 기록이 업체 서버가 아닌 선생님 드라이브·시트에 남고, 서비스가 끝나도 사본은 그대로입니다.
- 무료이고 프로젝트 수 제한이 없습니다(구글 계정 용량 안에서).
- 발표 모드는 브라우저 전체 화면으로 띄우고 ← → 로 넘기며 사진을 최대 6배 확대합니다. 칸반·담벼락·타임라인 보기와 테마 4종이 있습니다.

<b>감수할 점</b>
- 다른 학생 글은 새로고침 없이 보통 3~20초 안에 나타납니다. 상용 서비스의 즉시 반영보다 늦고, 누를 때마다 구글 서버를 거쳐 잠깐 기다립니다.
- 파일은 한 번에 20MB까지이고 사진은 가로 1200px로 줄여 저장합니다. 동영상은 YouTube 링크를 권합니다.
- 전용 앱 없이 웹 화면만 있습니다. 한 학급(30명 안팎) 규모에 맞춰 만들었습니다.
- 처음 설정에 15분 정도 걸리고, 새 버전은 직접 바꿔야 합니다.

자세한 비교표는 [안내 페이지](https://juzack.github.io/MoaFolio/#compare)에 있습니다.

## 시작하기 (처음 한 번, 15분 정도)

<b>1. 사본 만들기</b> — <b>[MoaFolio 사본 만들기](https://docs.google.com/spreadsheets/d/1ycFAnYjYjQ70QcZjQY0D54zXgEMBd8odvYNYQfZRFts/copy)</b>를 열고 <b>[사본 만들기]</b>를 누릅니다. 내 드라이브에 "MoaFolio의 사본" 시트가 생기고, 잠시 뒤 메뉴 줄 끝에 <b>[MoaFolio]</b> 메뉴가 나타납니다(안 보이면 새로고침).

<b>2. 관리자 비밀번호 정하기</b> — <b>[MoaFolio] → 1단계: 관리자 비밀번호 정하기</b>. 처음에는 구글 권한 승인이 먼저 나옵니다. 승인이 끝나면 비밀번호 입력 창이 바로 뜹니다. 이 비밀번호로 웹앱에서 교사 로그인을 합니다.

<b>3. 웹앱 배포하기</b> — <b>[MoaFolio] → 2단계: 웹앱 배포 안내 (권장)</b> 창의 1~6단계를 따라 합니다. 편집기에서 <b>[배포] → [새 배포]</b>를 누르면 설정이 이미 맞춰져 있으니 <b>[배포]</b>만 누르고, <b>[액세스 승인]</b>으로 권한 승인을 한 번 더 합니다. 마지막으로 웹 앱 URL을 복사해 안내 창에 붙여 넣고 <b>[저장]</b>합니다.

<b>4. 확인</b> — 시크릿 창에서 그 주소를 열어 MoaFolio 첫 화면이 보이면 끝입니다. 주소는 <b>[MoaFolio] → 웹앱 주소 보기·공유</b>에서 언제든 다시 볼 수 있습니다.

<details>
<summary><b>권한 승인 따라 하기 (그림 5장, 누르면 펼쳐집니다)</b></summary>

권한 승인은 1단계 때 한 번, 웹앱 배포 때 한 번 나옵니다. 순서는 같습니다.

> <b>안심하세요.</b> "Google에서 인증하지 않은 앱" 경고는 구글의 별도 심사를 받지 않은 프로그램이면 누구에게나 나오는 정상 절차입니다. 지금 승인하는 것은 방금 만든 <b>내 사본 안의 프로그램</b>이고, 개발자 자리에는 내 이메일이 보입니다. 학교·회사 계정은 화면이 다르거나 관리자가 막아 두었을 수 있습니다.

<b>① "승인 필요" → [확인]</b> (배포 때는 <b>[액세스 승인]</b>)

<img src="dist/docs/images/setup-03-auth-required.jpg" width="420" alt="승인 필요">

<b>② "Google에서 인증하지 않은 앱" → 밑줄 링크 MoaFolio(안전하지 않음) 앱으로 이동</b> (링크가 안 보이면 먼저 <b>고급</b>)

<img src="dist/docs/images/setup-04-auth-unverified.jpg" width="380" alt="인증하지 않은 앱">

<b>③ "MoaFolio 서비스로 로그인" → [계속]</b>

<img src="dist/docs/images/setup-05-auth-signin.jpg" width="380" alt="서비스로 로그인">

<b>④ 모두 선택 → 맨 아래 [계속]</b>

<img src="dist/docs/images/setup-06-auth-consent-1.jpg" width="380" alt="모두 선택"> <img src="dist/docs/images/setup-07-auth-consent-2.jpg" width="380" alt="계속">

화면이 영어로 나오면 <b>Go to MoaFolio (unsafe)</b> → <b>Continue</b> → <b>Select all</b> → <b>Continue</b> 순서입니다.

</details>

배포 단계마다 그림이 있는 자세한 안내는 [사용 설명서 1부](dist/docs/GUIDE.md#1부-처음-설정-한-번만)에 있습니다.

## 설정을 마친 뒤: 첫 수업까지

| 순서 | 할 일 | 자세히 |
|---|---|---|
| 1 | 웹앱 오른쪽 위 <b>[교사 로그인]</b> → 관리자 비밀번호 | [5장](dist/docs/GUIDE.md#5-교사-로그인) |
| 2 | <b>새 프로젝트 만들기</b> 카드 → [빈 프로젝트]에서 이름 적고 [만들기] → 새 프로젝트로 바로 들어감 | [6장](dist/docs/GUIDE.md#6-새-프로젝트-만들기) |
| 3 | <b>[첫 주제 만들기]</b>로 주제(칸) 만들기. 한 줄에 하나씩 쓰면 여러 개를 한 번에 | [7장](dist/docs/GUIDE.md#7-주제-만들기) |
| 4 | <b>[교사] → 환경 설정</b>에서 학생 참여 방식(가입 없이 / 등록한 학생만 / 직접 가입) 정하기 | [8장](dist/docs/GUIDE.md#8-학생-참여-방식-정하기) |
| 5 | 프로젝트의 <b>공유</b> 버튼(또는 로비 카드 ··· → <b>공유·QR</b>) → QR 코드나 주소를 학생에게. 보기와 글쓰기를 나누려면 <b>보기 링크 따로 만들기</b>를 켬 | [9장](dist/docs/GUIDE.md#9-학생에게-주소-나눠-주기) |
| 6 | 학생은 주제 아래 <b>[작품 올리기]</b>나 오른쪽 아래 <b>[+ 올리기]</b>로 작품 올리기 | [11장](dist/docs/GUIDE.md#11-학생이-작품-올리기) |

<img src="dist/docs/images/use-04-new-project.jpg" width="49%" alt="새 프로젝트 만들기"> <img src="dist/docs/images/use-09-new-post.jpg" width="49%" alt="작품 올리기">

승인 후 게시, 발표 모드, 포트폴리오 PDF, 휴지통, 프로젝트 복제 같은 기능은 [사용 설명서](dist/docs/GUIDE.md)에 그림과 함께 정리했습니다.

## 권한은 왜 필요한가요?

| 권한 | 쓰는 곳 |
|---|---|
| 스프레드시트 보기·수정 | 프로젝트, 글, 댓글, 설정을 이 시트에 저장 |
| 드라이브 파일 보기·관리 | 학생이 올린 사진·파일을 내 드라이브의 MoaFolio 폴더에 저장, 휴지통 정리 |
| 문서 만들기 | 학생별 작품 모음 PDF를 만들 때 임시 문서 생성(만든 뒤 휴지통으로 이동) |
| 외부 서비스 연결 | 글에 붙인 링크의 미리보기(제목·그림) 가져오기, 공유 주소 줄이기(is.gd, 교사가 누를 때만), 새 버전 확인 |
| 시트 안 메뉴·대화상자 표시 | [MoaFolio] 메뉴와 배포 안내 창 |
| 트리거 관리 | 휴지통 자동 정리를 켤 때 |
| 이메일 주소 보기 | 시트 주인(교사)인지 확인 |

학생 작품과 기록은 내 시트와 드라이브 밖으로 보내지 않습니다. 위 표의 링크 미리보기는 학생이 붙인 주소의 공개 페이지를 읽어 오는 것이고, 주소 줄이기는 교사가 일반 보기 링크를 줄일 때만 그 주소를 is.gd에 보냅니다. 손님 참여 링크는 어떤 외부 서비스에도 보내지 않습니다. 공유 창의 QR 그림은 v1.6.0부터 브라우저 안에서 직접 만듭니다.

권한을 끊으려면 [Google 계정 → 보안 → 서드 파티 앱 및 서비스](https://myaccount.google.com/connections)에서 MoaFolio를 찾아 액세스 권한을 삭제합니다.

## 새 버전으로 바꾸기

새 버전이 나오면 교사 화면 오른쪽 아래에 알림이 뜹니다(v1.3.0부터). 바뀐 내용과 옮기는 방법은 [CHANGELOG.md](CHANGELOG.md)에 버전별로 적어 둡니다.

바꾸는 방법: `work/` 폴더의 파일 5개를 스크립트 편집기에 붙여 넣습니다. 그중 `appsscript.json`은 처음에 숨겨져 있어 보이게 켜야 합니다. 코드를 바꾼 뒤에는 <b>[배포] → [배포 관리] → 연필 → 버전 '새 버전' → [배포]</b>로 올리면 학생용 주소가 그대로 유지됩니다. [새 배포]를 만들면 주소가 바뀌니 주의하세요. 자세한 순서는 [사용 설명서 19절](dist/docs/GUIDE.md#19-새-버전으로-바꾸기)에 있습니다.

## 문의와 업데이트

- <b>오류 제보·질문</b>: [Issues](https://github.com/juzack/MoaFolio/issues)에 남겨 주세요. 다른 선생님도 같은 답을 볼 수 있습니다. 학생 이름 같은 개인정보는 적지 마세요.
- <b>새 버전 알림 받기</b>: 이 저장소 오른쪽 위 <b>Watch → Custom → Releases</b>를 체크하면 새 버전이 나올 때 메일로 알려 줍니다. 바뀐 점은 [CHANGELOG.md](CHANGELOG.md)와 [Releases](https://github.com/juzack/MoaFolio/releases)에 있습니다.
- <b>이메일 문의</b>: juzack@jbedu.kr (GitHub를 쓰지 않는 경우)

개발자는 선생님의 사본과 데이터에 접근할 수 없습니다. 학생 글 삭제나 계정 문제는 각 학급의 선생님이 웹앱이나 시트에서 직접 처리합니다.

## 파일

| 파일 | 내용 |
|---|---|
| `work/code.js` | 서버 코드 (Apps Script 편집기에서는 `code.gs`) |
| `work/Index.html`, `work/JavaScript.html`, `work/Stylesheet.html` | 웹앱 화면 |
| `work/appsscript.json` | 앱 설정 |
| `dist/docs/` | 사용 설명서와 화면 그림 |
| `dist/guide/` | 안내 페이지와 체험판 |

사본 만들기 대신 직접 설치하려면 새 구글 시트에서 <b>확장 프로그램 → Apps Script</b>를 열고, `work/` 폴더의 위 파일을 같은 이름으로 만들어 붙여넣습니다(`code.js`는 `code.gs`, HTML 파일은 확장자 없이 `Index`, `JavaScript`, `Stylesheet`). [clasp](https://github.com/google/clasp)를 쓰면 `work/`를 `rootDir`로 두고 `clasp push`로 올릴 수 있습니다.

## 라이선스

Apache License 2.0입니다. 자세한 내용은 [LICENSE](LICENSE)와 [NOTICE](NOTICE)에 있습니다.

- 누구나 자유롭게 쓰고, 고치고, 다시 나눌 수 있습니다. 상업적 이용도 됩니다.
- 다시 나눌 때는 LICENSE와 NOTICE를 함께 넣고, 고친 파일에는 고쳤다는 표시를 남겨 주세요. 내 사본을 고쳐 쓰기만 할 때는 지킬 것이 없습니다.
- "MoaFolio"이라는 이름은 원본을 가리킬 때만 씁니다. 고친 판을 원본처럼 내놓지 말아 주세요.

### 외부 구성 요소

웹앱 화면이 실행될 때 아래 구성 요소를 CDN에서 불러옵니다. 이 저장소에는 들어 있지 않으며, 각자의 라이선스를 따릅니다.

| 구성 요소 | 쓰는 곳 | 라이선스 |
|---|---|---|
| [morphdom](https://github.com/patrick-steele-idem/morphdom) | 화면 부분 갱신 | MIT |
| [SortableJS](https://github.com/SortableJS/Sortable) | 끌어서 순서 바꾸기 | MIT |
| [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR) (Google Fonts) | 글꼴 | SIL Open Font License 1.1 |
